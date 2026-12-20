# Macau Family Trip App (PWA v4) · 澳門聖誕親子遊

Offline-ready bilingual mobile web app for **Sat, Dec 26 – Mon, Dec 28, 2026** (Artyzen Grand Lapa Macau, Conf `#1800032213`).

## 4-Tab Structure
1. **Itinerary (`行程`):** Day 1–3 timeline, progress tracker, smart alerts, and explicit **transportation options** (Walk / Bus / Taxi / Cable Car / Coach) between every stop — tapping any option opens the route in **Amap (`高德地圖`)** using GCJ-02 converted coordinates.
2. **Places (`地點`):** Searchable directory of all 19 stops (Hotel, Sites, Food, Events) with bilingual descriptions, opening hours, **Dec 26–28 Macao Science Center Planetarium (`天文館`) showtimes & floor guide (`G01–G13`)**, gotchas, copyable Chinese names, Maps links, and one-tap expense logging.
3. **Reference Library (`資料庫`):** Pre-seeded confirmed hotel booking (`#1800032213`), editable booking wallet with **offline QR / ticket screenshot uploads** (auto-resized for `localStorage`), fullscreen QR viewer, official links, and bus/emergency survival cards.
4. **Expenses (`開支`):** HKD/MOP tracker (pre-loaded with Artyzen Grand Lapa `HK$2,677.23`) where every expense can be linked to a **Related Place** (`相關地點`) and exported to CSV.

## Proximity / "Near Me" Feature
- Tap **Nearby Alerts: OFF** below the header to turn on live GPS proximity detection (`enableHighAccuracy: true`).
- When you are within a place's radius (~180–320m), the app shows a green **You're near [Place]!** banner, optionally fires a browser notification/vibration, and (when enabled) auto-opens that place's card in **Places**.
- **Test from home:** Tap **🧪 Test** below the header and choose any stop from the dropdown to simulate being right next to it (or open `index.html#places&sim=macao-science-center`).
- *Note:* Pure web PWAs only evaluate proximity while the app is open or resumed — iOS Safari does not support closed-app background geofencing without a native wrapper.

## Shared Family Sync (Secret GitHub Gist)
- Tap **Sync** in the top-right header to sync **everything** — **Expenses**, **Bookings (including QR screenshots)**, and **Visited checkmarks** — across both phones using a **secret GitHub Gist**.
- **One-time setup:** Create a Classic GitHub Personal Access Token (`Settings → Developer settings → Personal access tokens → Tokens (classic)`) with **only the `gist` scope** enabled. Paste it in **Sync**, leave Gist ID blank, and tap **Save & Sync Now** to auto-create your private secret Gist.
- **Spouse setup:** Tap **Copy Spouse Setup Link** in Sync Settings and send it privately to your spouse (e.g. WhatsApp). When opened on their phone, the app strips the token from the URL bar and asks to confirm connecting.
- Offline edits queue locally and merge conflict-free by timestamp once back online.

## Editing Trip Data
All stops, GPS coordinates, showtimes, bookings, and links live in one file: `trip-data.js`.

## Running Locally
- Open `index.html` directly, or serve locally via:
  ```bash
  python3 -m http.server 8000 --directory "/Users/dennis/Desktop/Macau Trip/trip-app"
  ```
- To install on iPhone/Android (for offline caching), host on HTTPS (e.g. GitHub Pages / Netlify) and tap **Add to Home Screen**.
