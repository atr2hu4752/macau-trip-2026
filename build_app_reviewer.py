#!/usr/bin/env python3
"""
Idempotently inject the live Macau Family Trip PWA (scoped styles.css, index.html
body split into scroll body & fixed overlays, trip-data.js, and app.js) into the
interactive click-to-comment reviewer artifact and local backup copy.
"""

from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
INDEX_HTML = HERE / "index.html"
STYLES_CSS = HERE / "styles.css"
DATA_JS = HERE / "trip-data.js"
APP_JS = HERE / "app.js"

ARTIFACT_HTML = Path("/Users/dennis/.gemini/antigravity/brain/3fd70651-8686-43a9-a788-4dd09607c496/app_reviewer.html")
LOCAL_COPY_HTML = HERE / "app_reviewer.html"

CSS_START = "/* __APP_CSS_START__ */"
CSS_END = "/* __APP_CSS_END__ */"
SCROLL_START = "<!-- __APP_SCROLL_BODY_START__ -->"
SCROLL_END = "<!-- __APP_SCROLL_BODY_END__ -->"
OVERLAY_START = "<!-- __APP_FIXED_OVERLAYS_START__ -->"
OVERLAY_END = "<!-- __APP_FIXED_OVERLAYS_END__ -->"
JS_START = "/* __APP_JS_START__ */"
JS_END = "/* __APP_JS_END__ */"


def scope_css(raw_css: str, prefix: str = ".app-stage") -> str:
    css = re.sub(r"/\*.*?\*/", "", raw_css, flags=re.S)
    out_rules = []
    for m in re.finditer(r"([^{}]+)\{([^{}]*)\}", css):
        sel_str = m.group(1).strip()
        body = m.group(2).strip()
        if not sel_str or not body:
            continue
        selectors = [s.strip() for s in sel_str.split(",") if s.strip()]
        scoped = []
        for sel in selectors:
            if sel == ":root":
                mapped = prefix
            elif sel == "*":
                mapped = f"{prefix} *, {prefix} *::before, {prefix} *::after"
            elif sel in ("html", "body"):
                mapped = prefix
            elif sel.startswith("body "):
                mapped = f"{prefix} {sel[5:].strip()}"
            elif sel.startswith("html "):
                mapped = f"{prefix} {sel[5:].strip()}"
            else:
                mapped = f"{prefix} {sel}"
            if mapped not in scoped:
                scoped.append(mapped)
        if scoped:
            out_rules.append(f"{', '.join(scoped)} {{ {body} }}")
    return "\n  ".join(out_rules)


def split_body(index_html: str) -> tuple[str, str]:
    m = re.search(r"<body[^>]*>(.*)</body>", index_html, flags=re.S)
    assert m, "Could not find <body>...</body> in index.html"
    body = m.group(1)

    # Remove external script tags for trip-data.js and app.js
    body = re.sub(r'<script\s+src=["\']\./(?:trip-data|app)\.js["\']\s*></script>', "", body)

    nav_idx = body.find('<nav class="bottom-nav"')
    assert nav_idx != -1, 'Could not find <nav class="bottom-nav" in index.html'

    scroll_body = body[:nav_idx].strip()
    fixed_overlays = body[nav_idx:].strip()
    assert 'id="modal-backdrop"' in fixed_overlays, "Expected #modal-backdrop in fixed overlays"
    assert 'id="toast"' in fixed_overlays, "Expected #toast in fixed overlays"
    return scroll_body, fixed_overlays


def replace_block(src: str, start: str, end: str, content: str) -> str:
    assert start in src and end in src, f"Missing markers: {start} ... {end}"
    block = f"{start}\n{content}\n{end}"
    return re.sub(
        re.escape(start) + r".*?" + re.escape(end),
        lambda _: block,
        src,
        count=1,
        flags=re.S,
    )


def main() -> None:
    index_html = INDEX_HTML.read_text(encoding="utf-8")
    styles_css = STYLES_CSS.read_text(encoding="utf-8")
    data_js = DATA_JS.read_text(encoding="utf-8")
    app_js = APP_JS.read_text(encoding="utf-8")

    scoped_css = scope_css(styles_css, ".app-stage")
    scroll_body, fixed_overlays = split_body(index_html)

    # Prevent literal </script> inside JS from closing the HTML script tag
    combined_js = (data_js + "\n\n" + app_js).replace("</script>", "<\\/script>").replace("</SCRIPT>", "<\\/SCRIPT>")

    reviewer = ARTIFACT_HTML.read_text(encoding="utf-8")
    updated = replace_block(reviewer, CSS_START, CSS_END, f"  {scoped_css}")
    updated = replace_block(updated, SCROLL_START, SCROLL_END, scroll_body)
    updated = replace_block(updated, OVERLAY_START, OVERLAY_END, fixed_overlays)
    updated = replace_block(updated, JS_START, JS_END, combined_js)

    ARTIFACT_HTML.write_text(updated, encoding="utf-8")
    LOCAL_COPY_HTML.write_text(updated, encoding="utf-8")
    print(
        f"OK: Built app_reviewer.html ({len(updated):,} bytes) — "
        f"scoped CSS: {len(scoped_css):,} bytes, JS: {len(combined_js):,} bytes."
    )


if __name__ == "__main__":
    main()
