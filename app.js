/* ============================================================
 * MACAU FAMILY TRIP PWA — INTERACTIVE APP LOGIC (v4)
 * 4 Tabs: Itinerary • Places • Reference Library • Expenses
 * Includes QR Screenshot Upload (Offline) & Proximity Alerts
 * ============================================================ */

(function () {
  const DATA = window.TRIP_DATA;
  const STORAGE_KEYS = {
    visited: "macau_visited_v4",
    bookings: "macau_bookings_v4",
    expenses: "macau_expenses_v4",
    geo: "macau_geo_v4",
    sync: "macau_sync_v4",
    tombstones: "macau_tombstones_v4"
  };

  const ICONS = {
    clock: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    bus: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="14" rx="3"/><line x1="4" y1="11" x2="20" y2="11"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/></svg>',
    walk: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="5" r="1.8"/><path d="M12 9l-2 5 3 2v5M10 14l-3 7M12 10l4 2"/></svg>',
    car: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l2-5h10l2 5"/><rect x="3" y="13" width="18" height="6" rx="2"/><circle cx="7.5" cy="16" r="1"/><circle cx="16.5" cy="16" r="1"/></svg>',
    cable: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="5" x2="21" y2="9"/><line x1="12" y1="7" x2="12" y2="11"/><rect x="6" y="11" width="12" height="9" rx="2"/></svg>',
    nav: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
    alert: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><circle cx="12" cy="17" r="0.6" fill="currentColor"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><circle cx="12" cy="8" r="0.6" fill="currentColor"/></svg>',
    radar: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9 9 0 0 0 0 13M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>'
  };

  const MODE_ICONS = {
    walk: ICONS.walk,
    bus: ICONS.bus,
    taxi: ICONS.car,
    cable: ICONS.cable,
    coach: ICONS.bus
  };

  const CAT_LABELS = {
    hotel: { en: "Hotel", zh: "酒店" },
    site: { en: "Sites", zh: "景點" },
    food: { en: "Food", zh: "餐飲" },
    event: { en: "Events", zh: "活動" }
  };

  /* -------------------- State -------------------- */
  let state = {
    activeTab: "itinerary",
    activeDay: "day1",
    expandedStopIds: new Set(["d1-hotel", "d1-1", "d1-5"]),
    expandedPlaceIds: new Set(["macao-science-center"]),
    placesSearch: "",
    placesCat: "all",
    libraryFilter: "all",
    visited: loadJson(STORAGE_KEYS.visited, {}),
    bookings: loadJson(STORAGE_KEYS.bookings, null),
    expenses: loadJson(STORAGE_KEYS.expenses, null),
    tombstones: loadJson(STORAGE_KEYS.tombstones, { bookings: {}, expenses: {} }),
    sync: loadJson(STORAGE_KEYS.sync, {
      token: "",
      gistId: "",
      filename: "macau-trip-sync.json",
      lastSyncedAt: 0,
      dirty: false
    }),
    syncInFlight: false,
    syncLastPullAttempt: 0,
    syncError: "",
    openSyncOnLoad: false,
    pendingSyncInvite: null,
    geoPrefs: loadJson(STORAGE_KEYS.geo, {
      enabled: false,
      autoOpen: true,
      simPlaceId: ""
    }),
    currentCoords: null, // { lat, lng, isSim, simPlaceId }
    watchId: null,
    notifiedPlaceIds: new Set(),
    dismissedNearbyId: null,
    highlightedPlaceId: null,
    editingBookingQrData: null,
    editingBookingPdfData: null,
    editingBookingPdfName: ""
  };

  if (!Array.isArray(state.bookings) || state.bookings.length === 0) {
    state.bookings = structuredClone(DATA.library.bookings).map((b) => ({ ...b, updatedAt: 0 }));
    saveJson(STORAGE_KEYS.bookings, state.bookings);
  } else {
    state.bookings = state.bookings.map((b) => ({ ...b, updatedAt: Number(b.updatedAt) || 0 }));
  }
  if (!Array.isArray(state.expenses) || state.expenses.length === 0) {
    state.expenses = structuredClone(DATA.expenses).map((ex) => ({ ...ex, updatedAt: 0 }));
    saveJson(STORAGE_KEYS.expenses, state.expenses);
  } else {
    state.expenses = state.expenses.map((ex) => ({ ...ex, updatedAt: Number(ex.updatedAt) || 0 }));
  }
  if (!state.tombstones || typeof state.tombstones !== "object") {
    state.tombstones = { bookings: {}, expenses: {} };
  }
  if (!state.tombstones.bookings) state.tombstones.bookings = {};
  if (!state.tombstones.expenses) state.tombstones.expenses = {};
  if (!state.sync.filename) state.sync.filename = "macau-trip-sync.json";

  function mergeSeededDefaults(list, seeds, tombstones, insertAfterMap = {}) {
    let changed = false;
    const byId = new Map(list.map((item) => [item.id, item]));
    const next = list.map((item) => ({ ...item, updatedAt: Number(item.updatedAt) || 0 }));
    for (const seed of seeds) {
      if (tombstones && tombstones[seed.id]) continue;
      if (!byId.has(seed.id)) {
        const entry = { ...structuredClone(seed), updatedAt: 0 };
        const afterId = insertAfterMap[seed.id];
        const afterIdx = afterId ? next.findIndex((x) => x.id === afterId) : -1;
        if (afterIdx >= 0) next.splice(afterIdx + 1, 0, entry);
        else next.push(entry);
        byId.set(seed.id, entry);
        changed = true;
      } else {
        const idx = next.findIndex((x) => x.id === seed.id);
        if (idx >= 0 && next[idx].updatedAt === 0) {
          const cur = next[idx];
          const refreshed = { ...structuredClone(seed), updatedAt: 0 };
          if (cur.qrImage || "qrImage" in seed) refreshed.qrImage = cur.qrImage || seed.qrImage || "";
          if (cur.pdfData || "pdfData" in seed) refreshed.pdfData = cur.pdfData || seed.pdfData || "";
          if (cur.pdfName || "pdfName" in seed) refreshed.pdfName = cur.pdfName || seed.pdfName || "";
          if (JSON.stringify(cur) !== JSON.stringify(refreshed)) {
            next[idx] = refreshed;
            changed = true;
          }
        }
      }
    }
    return { list: next, changed };
  }

  {
    const mb = mergeSeededDefaults(state.bookings, DATA.library.bookings, state.tombstones.bookings, {
      "bk-insurance": "bk-hotel"
    });
    if (mb.changed) {
      state.bookings = mb.list;
      saveJson(STORAGE_KEYS.bookings, state.bookings);
    }
    const me = mergeSeededDefaults(state.expenses, DATA.expenses, state.tombstones.expenses, {
      "exp-insurance": "exp-hotel"
    });
    if (me.changed) {
      state.expenses = me.list;
      saveJson(STORAGE_KEYS.expenses, state.expenses);
    }
  }

  function normVisitedEntry(v) {
    if (v && typeof v === "object" && "val" in v) {
      return { val: Boolean(v.val), ts: Number(v.ts) || 0 };
    }
    return { val: Boolean(v), ts: v ? 1 : 0 };
  }
  function isStopVisited(id) {
    return normVisitedEntry(state.visited[id]).val;
  }
  function setStopVisited(id, val) {
    state.visited[id] = { val: Boolean(val), ts: Date.now() };
    saveJson(STORAGE_KEYS.visited, state.visited);
    markDirtyAndScheduleSync();
  }

  const placeMap = new Map([...(DATA.places || []), ...(DATA.transitPoints || [])].map((p) => [p.id, p]));
  const placesOnlySet = new Set((DATA.places || []).map((p) => p.id));

  const A46_KEYS = {
    homeSeq: "macau_trip_a46_home_seq_v1",
    hzmbSeq: "macau_trip_a46_hzmb_seq_v1"
  };
  const WEATHER_CACHE_KEY = "macau_trip_weather_cache_v1";
  const weatherState = {
    cache: loadJson(WEATHER_CACHE_KEY, null), // { data, fetchedAt }
    loading: false,
    error: ""
  };
  const a46State = {
    homeSeq: Math.max(1, Number(loadJson(A46_KEYS.homeSeq, 1)) || 1),
    hzmbSeq: Math.max(1, Number(loadJson(A46_KEYS.hzmbSeq, 2)) || 2),
    lastFetchAt: 0,
    etaCache: null, // raw array from route-eta/A46/1
    error: "",
    loading: false,
    fetchedAt: 0
  };

  /* -------------------- Helpers -------------------- */
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      showToast("Storage full — try a smaller QR image");
      return false;
    }
  }
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }
  function copyText(text, label) {
    if (!text) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`Copied ${label || text}`),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }
  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(`Copied ${label || text}`);
  }
  function alertIcon(type) {
    if (type === "showtime") return ICONS.star;
    if (type === "dress" || type === "full" || type === "warning") return ICONS.alert;
    if (type === "hours") return ICONS.clock;
    return ICONS.info;
  }
  function formatMoney(num) {
    return Number(num || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }
  function haversineMeters(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(a));
  }
  function wgs84ToGcj02(lat, lng) {
    const a = 6378245.0;
    const ee = 0.00669342162296594323;
    const PI = Math.PI;
    if (lng < 72.004 || lng > 137.8347 || lat < 0.8293 || lat > 55.8271) {
      return { lat, lng };
    }
    function transformLat(x, y) {
      let ret = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
      ret += ((20.0 * Math.sin(6.0 * x * PI) + 20.0 * Math.sin(2.0 * x * PI)) * 2.0) / 3.0;
      ret += ((20.0 * Math.sin(y * PI) + 40.0 * Math.sin((y / 3.0) * PI)) * 2.0) / 3.0;
      ret += ((160.0 * Math.sin((y / 12.0) * PI) + 320.0 * Math.sin((y * PI) / 30.0)) * 2.0) / 3.0;
      return ret;
    }
    function transformLng(x, y) {
      let ret = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
      ret += ((20.0 * Math.sin(6.0 * x * PI) + 20.0 * Math.sin(2.0 * x * PI)) * 2.0) / 3.0;
      ret += ((20.0 * Math.sin(x * PI) + 40.0 * Math.sin((x / 3.0) * PI)) * 2.0) / 3.0;
      ret += ((150.0 * Math.sin((x / 12.0) * PI) + 300.0 * Math.sin((x / 30.0) * PI)) * 2.0) / 3.0;
      return ret;
    }
    let dLat = transformLat(lng - 105.0, lat - 35.0);
    let dLng = transformLng(lng - 105.0, lat - 35.0);
    const radLat = (lat / 180.0) * PI;
    let magic = Math.sin(radLat);
    magic = 1 - ee * magic * magic;
    const sqrtMagic = Math.sqrt(magic);
    dLat = (dLat * 180.0) / (((a * (1 - ee)) / (magic * sqrtMagic)) * PI);
    dLng = (dLng * 180.0) / ((a / sqrtMagic) * Math.cos(radLat) * PI);
    return { lat: +(lat + dLat).toFixed(6), lng: +(lng + dLng).toFixed(6) };
  }
  const IS_IOS = /iPad|iPhone|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const IS_ANDROID = /Android/i.test(navigator.userAgent);
  const IS_MOBILE = IS_IOS || IS_ANDROID;

  function linkAttrs(url, forceSameWindowOnMobile = false) {
    if (!url || url === "#") return "";
    if (!/^https?:\/\//i.test(url)) return "";
    if (forceSameWindowOnMobile && IS_MOBILE) return "";
    return 'target="_blank" rel="noopener"';
  }
  function buildAmapPlaceUrl(point) {
    if (!point) return "#";
    const gcj = wgs84ToGcj02(point.lat, point.lng);
    const label = point.nameZh || point.nameEn;
    if (IS_IOS) {
      return `iosamap://viewMap?sourceApplication=MacauTrip&poiname=${encodeURIComponent(label)}&lat=${gcj.lat}&lon=${gcj.lng}&dev=0`;
    }
    if (IS_ANDROID) {
      return `androidamap://viewMap?sourceApplication=MacauTrip&poiname=${encodeURIComponent(label)}&lat=${gcj.lat}&lon=${gcj.lng}&dev=0`;
    }
    return `https://uri.amap.com/marker?position=${gcj.lng},${gcj.lat}&name=${encodeURIComponent(label)}&src=macau-trip&callnative=1`;
  }
  function buildAmapRouteUrl(fromPoint, toPoint, mode, useCurrentOrigin = false) {
    if (!toPoint) return "#";
    if (!fromPoint && !useCurrentOrigin) return buildAmapPlaceUrl(toPoint);
    const toGcj = wgs84ToGcj02(toPoint.lat, toPoint.lng);
    const toLabel = toPoint.nameZh || toPoint.nameEn;
    let amapMode = "car";
    let t = 0;
    if (mode === "walk" || mode === "cable") { amapMode = "walk"; t = 2; }
    else if (mode === "bus" || mode === "coach") { amapMode = "bus"; t = 1; }
    if (!fromPoint && useCurrentOrigin) {
      if (IS_IOS) {
        return `iosamap://path?sourceApplication=MacauTrip&dlat=${toGcj.lat}&dlon=${toGcj.lng}&dname=${encodeURIComponent(toLabel)}&dev=0&t=${t}`;
      }
      if (IS_ANDROID) {
        return `amapuri://route/plan/?sourceApplication=MacauTrip&dlat=${toGcj.lat}&dlon=${toGcj.lng}&dname=${encodeURIComponent(toLabel)}&dev=0&t=${t}`;
      }
      return `https://uri.amap.com/navigation?to=${toGcj.lng},${toGcj.lat},${encodeURIComponent(toLabel)}&mode=${amapMode}&policy=0&src=macau-trip&callnative=1`;
    }
    const fromGcj = wgs84ToGcj02(fromPoint.lat, fromPoint.lng);
    const fromLabel = fromPoint.nameZh || fromPoint.nameEn;
    if (IS_IOS) {
      return `iosamap://path?sourceApplication=MacauTrip&slat=${fromGcj.lat}&slon=${fromGcj.lng}&sname=${encodeURIComponent(fromLabel)}&dlat=${toGcj.lat}&dlon=${toGcj.lng}&dname=${encodeURIComponent(toLabel)}&dev=0&t=${t}`;
    }
    if (IS_ANDROID) {
      return `amapuri://route/plan/?sourceApplication=MacauTrip&slat=${fromGcj.lat}&slon=${fromGcj.lng}&sname=${encodeURIComponent(fromLabel)}&dlat=${toGcj.lat}&dlon=${toGcj.lng}&dname=${encodeURIComponent(toLabel)}&dev=0&t=${t}`;
    }
    return `https://uri.amap.com/navigation?from=${fromGcj.lng},${fromGcj.lat},${encodeURIComponent(fromLabel)}&to=${toGcj.lng},${toGcj.lat},${encodeURIComponent(toLabel)}&mode=${amapMode}&policy=0&src=macau-trip&callnative=1`;
  }
  function buildUberUrl(toPoint) {
    if (!toPoint) return "#";
    const nick = toPoint.nameEn || toPoint.nameZh || "Macau";
    const addr = toPoint.nameZh ? `${toPoint.nameEn}, ${toPoint.nameZh}, Macau` : `${nick}, Macau`;
    return `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=${toPoint.lat}&dropoff[longitude]=${toPoint.lng}&dropoff[nickname]=${encodeURIComponent(nick)}&dropoff[formatted_address]=${encodeURIComponent(addr)}`;
  }
  function getDistanceToPlace(place) {
    if (!state.currentCoords || !place) return null;
    if (state.currentCoords.isSim && state.currentCoords.simPlaceId === place.id) {
      return 35;
    }
    return Math.round(
      haversineMeters(state.currentCoords.lat, state.currentCoords.lng, place.lat, place.lng)
    );
  }
  function formatDistance(meters) {
    if (meters == null) return "";
    if (meters < 1000) return `${meters}m`;
    return `${(meters / 1000).toFixed(1)} km`;
  }
  function findNearestWithinRadius() {
    if (!state.currentCoords) return null;
    let best = null;
    for (const p of DATA.places) {
      const dist = getDistanceToPlace(p);
      const radius = p.radiusM || DATA.meta.defaultRadiusM || 300;
      if (dist != null && dist <= radius) {
        if (!best || dist < best.dist) {
          best = { place: p, dist };
        }
      }
    }
    return best;
  }

  /* -------------------- Route / Hash Parsing -------------------- */
  function parseInitialRoute() {
    const params = new URLSearchParams(window.location.search);
    const rawHash = (window.location.hash || "").replace(/^#/, "");
    let hashTab = "";
    let hashSim = "";
    const hashParams = {};

    if (rawHash) {
      const parts = rawHash.split("&");
      hashTab = parts[0];
      for (const part of parts.slice(1)) {
        const eq = part.indexOf("=");
        if (eq > 0) {
          const k = part.slice(0, eq);
          const v = decodeURIComponent(part.slice(eq + 1));
          hashParams[k] = v;
          if (k === "sim" && v) hashSim = v;
        }
      }
    }

    // Handle one-tap spouse sync invite link & immediately scrub token from URL bar
    if (hashTab === "sync" && hashParams.gist && hashParams.token) {
      state.pendingSyncInvite = {
        gistId: hashParams.gist.trim(),
        token: hashParams.token.trim(),
        filename: (hashParams.file || "macau-trip-sync.json").trim()
      };
      state.activeTab = "itinerary";
      history.replaceState(null, "", "#itinerary");
      return;
    }

    if (hashTab === "sync-settings") {
      state.openSyncOnLoad = true;
      state.activeTab = "itinerary";
      return;
    }

    const simFromUrl = params.get("sim") || hashSim;
    const validTabs = new Set(["itinerary", "places", "library", "expenses", "weather"]);
    if (validTabs.has(hashTab)) {
      state.activeTab = hashTab;
    }
    if (hashParams.day && /^day[123]$/.test(hashParams.day)) {
      state.activeDay = hashParams.day;
    }

    if (simFromUrl && placeMap.has(simFromUrl)) {
      state.geoPrefs.simPlaceId = simFromUrl;
      state.geoPrefs.autoOpen = true;
      const p = placeMap.get(simFromUrl);
      state.currentCoords = { lat: p.lat, lng: p.lng, isSim: true, simPlaceId: p.id };
      saveJson(STORAGE_KEYS.geo, state.geoPrefs);
    } else if (state.geoPrefs.simPlaceId && placeMap.has(state.geoPrefs.simPlaceId)) {
      const p = placeMap.get(state.geoPrefs.simPlaceId);
      state.currentCoords = { lat: p.lat, lng: p.lng, isSim: true, simPlaceId: p.id };
    }
  }

  /* -------------------- Header -------------------- */
  function renderHeader() {
    document.getElementById("hdr-title").textContent = DATA.meta.titleEn;
    document.getElementById("hdr-sub").textContent = DATA.meta.datesShortEn || "Dec 26–28, 2026";
    const metaEl = document.getElementById("hdr-meta");
    metaEl.innerHTML = `
      <span class="meta-chip">${esc(DATA.meta.hotel.nameEn)}</span>
      <button type="button" class="meta-chip meta-chip-link" data-open-booking-doc="bk-hotel">#${esc(DATA.meta.hotel.confirmation)} PDF ↗</button>
    `;
    const bkBtn = metaEl.querySelector('[data-open-booking-doc]');
    if (bkBtn) {
      bkBtn.addEventListener("click", () => openBookingDocument(bkBtn.dataset.openBookingDoc));
    }
  }

  /* -------------------- Proximity Bar & Simulation -------------------- */
  function populatePlaceSelects() {
    const groups = { hotel: [], site: [], food: [], event: [] };
    DATA.places.forEach((p) => {
      if (groups[p.category]) groups[p.category].push(p);
    });

    const buildOptGroups = () =>
      Object.entries(groups)
        .map(([cat, list]) => {
          if (!list.length) return "";
          const label = `${CAT_LABELS[cat].en} · ${CAT_LABELS[cat].zh}`;
          const opts = list
            .map((p) => `<option value="${esc(p.id)}">${esc(p.nameEn)} (${esc(p.nameZh)})</option>`)
            .join("");
          return `<optgroup label="${esc(label)}">${opts}</optgroup>`;
        })
        .join("");

    // Simulation dropdown
    const simSel = document.getElementById("sim-place-select");
    simSel.innerHTML = `<option value="">— Pick a place to simulate —</option>${buildOptGroups()}`;
    simSel.value = state.geoPrefs.simPlaceId || "";

    // Expense related place dropdown
    const expSel = document.getElementById("exp-place");
    expSel.innerHTML = `<option value="">General / Transport · 一般／交通</option>${buildOptGroups()}`;
  }

  function updateNotifStateLabel() {
    const el = document.getElementById("geo-notif-state");
    if (!("Notification" in window)) {
      el.textContent = "Notifications unavailable in this browser";
      return;
    }
    const perm = Notification.permission;
    if (perm === "granted") el.textContent = "✓ Browser alerts allowed";
    else if (perm === "denied") el.textContent = "✗ Blocked in browser settings";
    else el.textContent = "Not enabled yet";
  }

  function renderGeoUI(autoFocus = false) {
    const toggle = document.getElementById("btn-geo-toggle");
    const statusText = document.getElementById("geo-status-text");
    const chkAuto = document.getElementById("chk-auto-open");
    chkAuto.checked = state.geoPrefs.autoOpen !== false;

    toggle.classList.remove("on", "sim");
    if (state.geoPrefs.simPlaceId) {
      const p = placeMap.get(state.geoPrefs.simPlaceId);
      toggle.classList.add("sim");
      statusText.textContent = `Simulated: ${p ? p.nameEn.split("(")[0].trim() : "Active"}`;
    } else if (state.geoPrefs.enabled) {
      toggle.classList.add("on");
      statusText.textContent = "Nearby Alerts: ON";
    } else {
      statusText.textContent = "Nearby Alerts: OFF";
    }

    updateNotifStateLabel();
    evaluateProximity(autoFocus);
  }

  function startGeoWatch() {
    if (!("geolocation" in navigator)) {
      showToast("Geolocation not supported on this device");
      return;
    }
    if (state.watchId != null) return;
    state.watchId = navigator.geolocation.watchPosition(
      (pos) => {
        if (!state.geoPrefs.simPlaceId) {
          state.currentCoords = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            isSim: false
          };
          evaluateProximity(state.geoPrefs.autoOpen && document.visibilityState === "visible");
          if (state.activeTab === "places") renderPlaces();
        }
      },
      (err) => {
        showToast(`GPS unavailable (${err.message})`);
      },
      { enableHighAccuracy: true, maximumAge: 15000, timeout: 12000 }
    );
  }

  function stopGeoWatch() {
    if (state.watchId != null && "geolocation" in navigator) {
      navigator.geolocation.clearWatch(state.watchId);
      state.watchId = null;
    }
    if (!state.geoPrefs.simPlaceId) {
      state.currentCoords = null;
    }
  }

  function evaluateProximity(autoFocus = false) {
    const banner = document.getElementById("nearby-banner");
    const hit = findNearestWithinRadius();

    if (!hit) {
      banner.classList.remove("show");
      banner.innerHTML = "";
      state.highlightedPlaceId = null;
      return;
    }

    const { place, dist } = hit;
    const isSim = Boolean(state.currentCoords?.isSim);
    const shortName = place.nameEn.split(" (")[0];

    if (state.dismissedNearbyId !== place.id) {
      banner.innerHTML = `
        <div class="nb-top">
          <div>
            <div class="nb-kicker">${ICONS.radar} ${isSim ? "Near You · 模擬定位" : "Near You · 已到達附近"}</div>
            <div class="nb-title">${esc(shortName)} (~${esc(formatDistance(dist))})</div>
            <div class="nb-sub">${esc(place.nameZh)} · ${esc(place.hours)}</div>
          </div>
          <button class="nb-dismiss" id="nb-dismiss-btn" type="button" aria-label="Dismiss">×</button>
        </div>
        <div class="nb-actions">
          <button class="nb-btn nb-btn-light" id="nb-open-place" type="button">Open Details</button>
          <button class="nb-btn nb-btn-ghost" id="nb-log-exp" type="button">Log Expense</button>
        </div>
      `;
      banner.classList.add("show");

      document.getElementById("nb-dismiss-btn").addEventListener("click", () => {
        state.dismissedNearbyId = place.id;
        banner.classList.remove("show");
      });
      document.getElementById("nb-open-place").addEventListener("click", () => {
        jumpToPlace(place.id, true);
      });
      document.getElementById("nb-log-exp").addEventListener("click", () => {
        openExpenseForPlace(place.id);
      });
    }

    // Trigger notification & vibration once per place per session
    if (!state.notifiedPlaceIds.has(place.id) && !isSim) {
      state.notifiedPlaceIds.add(place.id);
      if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
      if ("Notification" in window && Notification.permission === "granted") {
        try {
          new Notification(`Near ${shortName} (~${formatDistance(dist)})`, {
            body: `${place.nameZh} — ${place.hours}`,
            icon: "./icon.svg"
          });
        } catch {
          // Silently ignore if restricted in standalone mode
        }
      }
    }

    if (autoFocus && state.geoPrefs.autoOpen) {
      state.highlightedPlaceId = place.id;
      jumpToPlace(place.id, true, false);
    }
  }

  /* -------------------- Navigation Helpers -------------------- */
  function switchTab(tab, updateHash = true) {
    state.activeTab = tab;
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tab}`));
    if (updateHash) {
      const simPart = state.geoPrefs.simPlaceId ? `&sim=${encodeURIComponent(state.geoPrefs.simPlaceId)}` : "";
      history.replaceState(null, "", `#${tab}${simPart}`);
    }
    if (tab === "itinerary") renderItinerary();
    if (tab === "places") renderPlaces();
    if (tab === "library") renderLibrary();
    if (tab === "expenses") renderExpenses();
    if (tab === "weather") {
      renderWeather();
      fetchWeather(false);
    }
    maybeBackgroundPull();
  }

  function jumpToPlace(placeId, highlight = false, scroll = true) {
    if (!placeMap.has(placeId)) return;
    state.placesCat = "all";
    state.placesSearch = "";
    const searchEl = document.getElementById("places-search");
    if (searchEl) searchEl.value = "";
    document.querySelectorAll("#places-filters .filter-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.cat === "all");
    });
    state.expandedPlaceIds.add(placeId);
    if (highlight) state.highlightedPlaceId = placeId;
    switchTab("places", true);

    setTimeout(() => {
      const card = document.querySelector(`.place-card[data-place-id="${CSS.escape(placeId)}"]`);
      if (card && scroll) {
        card.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
  }

  function openExpenseForPlace(placeId) {
    const place = placeMap.get(placeId);
    switchTab("expenses", true);
    const sel = document.getElementById("exp-place");
    const daySel = document.getElementById("exp-day");
    const catSel = document.getElementById("exp-category");
    const amtEl = document.getElementById("exp-amount");
    const descEl = document.getElementById("exp-desc");

    if (sel) sel.value = placeId;
    if (place) {
      if (place.defaultDay) daySel.value = place.defaultDay;
      if (place.category === "food") catSel.value = "Dining";
      else if (place.category === "hotel") catSel.value = "Lodging";
      else if (place.category === "site") catSel.value = "Tickets";
      else catSel.value = "Other";
      if (!descEl.value) descEl.placeholder = `e.g. ${place.nameEn.split(" (")[0]}`;
    }
    setTimeout(() => {
      document.getElementById("expense-form-card").scrollIntoView({ behavior: "smooth", block: "start" });
      amtEl.focus();
    }, 60);
  }

  /* -------------------- LWB Bus A46 Schedule & Live ETA -------------------- */
  function buildA46EtaStripHtml(dir) {
    if (a46State.loading) {
      return `<span class="a46-eta-muted">Loading live A46 arrival times…</span>`;
    }
    if (a46State.error) {
      return `<span class="a46-eta-muted">${esc(a46State.error)} — showing offline timetable below.</span>`;
    }
    if (!a46State.etaCache) {
      return `<span class="a46-eta-muted">${navigator.onLine ? "Tap <strong>↻ ETA</strong> for live arrival times (HK Gov API)." : "Offline — showing reference timetable below."}</span>`;
    }
    const targetSeq = dir === "O" ? a46State.homeSeq : a46State.hzmbSeq;
    const rows = a46State.etaCache
      .filter((r) => r.dir === dir && Number(r.seq) === Number(targetSeq) && r.eta)
      .sort((a, b) => Number(a.eta_seq) - Number(b.eta_seq))
      .slice(0, 3);
    if (!rows.length) {
      return `<span class="a46-eta-muted">No upcoming departures right now — check timetable below.</span>`;
    }
    const nowMs = Date.now();
    const pills = rows
      .map((r) => {
        const dt = new Date(r.eta);
        const hh = String(dt.getHours()).padStart(2, "0");
        const mm = String(dt.getMinutes()).padStart(2, "0");
        const diffMin = Math.round((dt.getTime() - nowMs) / 60000);
        const rel = diffMin <= 0 ? "Now" : `${diffMin}m`;
        const isSched = /scheduled|原定/i.test(`${r.rmk_en || ""} ${r.rmk_tc || ""}`);
        return `<span class="a46-eta-pill${isSched ? " sched" : ""}">${hh}:${mm} (${rel})${isSched ? " · sch" : ""}</span>`;
      })
      .join("");
    const ageTime = a46State.fetchedAt ? new Date(a46State.fetchedAt) : null;
    const ageStr = ageTime
      ? `${String(ageTime.getHours()).padStart(2, "0")}:${String(ageTime.getMinutes()).padStart(2, "0")}`
      : "";
    return `${pills}${ageStr ? `<span class="a46-eta-muted">Updated ${ageStr}</span>` : ""}`;
  }

  function renderA46WidgetHtml(dir) {
    const sched = DATA.meta.a46Schedule;
    if (!sched) return "";
    const isOut = dir === "O";
    const ttTitle = isOut ? (sched.outboundTitle || "Morning Departures") : (sched.inboundTitle || "Departures from Airport (After 16:00)");
    const fallbackTimes = isOut
      ? ["05:30", "06:25", "06:55", "07:25", "07:55", "08:25", "08:55", "09:25", "09:55", "10:30", "11:10", "11:50"]
      : ["16:15", "16:55", "17:35", "18:05", "18:35", "19:05", "19:45", "20:25", "21:05", "21:45", "22:25", "23:05", "00:00"];
    const times = isOut
      ? (Array.isArray(sched.outboundTimes) && sched.outboundTimes.length ? sched.outboundTimes : fallbackTimes)
      : (Array.isArray(sched.inboundTimes) && sched.inboundTimes.length ? sched.inboundTimes : fallbackTimes);
    const noteEn = isOut ? sched.outboundNoteEn : sched.inboundNoteEn;
    const noteZh = isOut ? sched.outboundNoteZh : sched.inboundNoteZh;
    const stopControl = isOut
      ? `<div class="a46-stop-row">
          <label for="a46-stop-O">Board:</label>
          <select id="a46-stop-O" class="a46-stop-select" data-action="a46-stop">
            ${(sched.outboundStops || [])
              .map(
                (st) =>
                  `<option value="${st.seq}" ${Number(st.seq) === Number(a46State.homeSeq) ? "selected" : ""}>${esc(st.nameEn)} · ${esc(st.nameZh)}</option>`
              )
              .join("")}
          </select>
        </div>`
      : `<div class="a46-board-lbl">Board: HZMB HK Port · 港珠澳大橋香港口岸 → Sha Tin / Fo Tan</div>`;

    return `
      <div class="a46-box" data-a46-dir="${dir}">
        <div class="a46-head">
          <div class="a46-title">LWB A46 <span>· ${isOut ? "To HZMB HK Port" : "To Sha Tin / Fo Tan"} · ${esc(sched.fareAdult)}</span></div>
          <button type="button" class="a46-refresh" data-action="a46-refresh" ${a46State.loading ? "disabled" : ""}>${a46State.loading ? "Loading…" : "↻ ETA"}</button>
        </div>
        ${stopControl}
        <div class="a46-eta-row" id="a46-eta-${dir}">${buildA46EtaStripHtml(dir)}</div>
        <details class="a46-tt" open>
          <summary><span>${esc(ttTitle)}</span><span>▾</span></summary>
          <div class="a46-times-grid">
            ${(times || []).map((tm) => `<span class="a46-time-chip">${esc(tm)}</span>`).join("")}
          </div>
          <div class="a46-tt-note">${esc(noteEn)}<br>${esc(noteZh)}</div>
        </details>
      </div>`;
  }

  function updateA46EtaDom() {
    ["O", "I"].forEach((d) => {
      const el = document.getElementById(`a46-eta-${d}`);
      if (el) el.innerHTML = buildA46EtaStripHtml(d);
    });
    document.querySelectorAll('[data-action="a46-refresh"]').forEach((btn) => {
      btn.disabled = a46State.loading;
      btn.textContent = a46State.loading ? "Loading…" : "↻ ETA";
    });
  }

  async function resolveA46HzmbInboundSeq() {
    try {
      const res = await fetch("https://data.etabus.gov.hk/v1/transport/kmb/route-stop/A46/inbound/1");
      if (!res.ok) return;
      const json = await res.json();
      const stops = (json.data || []).slice(0, 5);
      for (const item of stops) {
        const sRes = await fetch(`https://data.etabus.gov.hk/v1/transport/kmb/stop/${item.stop}`);
        if (!sRes.ok) continue;
        const sJson = await sRes.json();
        const name = `${sJson.data?.name_en || ""} ${sJson.data?.name_tc || ""}`;
        if (/HZMB|HONG KONG PORT|港珠澳大橋/i.test(name)) {
          a46State.hzmbSeq = Number(item.seq);
          saveJson(A46_KEYS.hzmbSeq, a46State.hzmbSeq);
          break;
        }
      }
    } catch (_) {}
  }

  async function fetchA46LiveEta(force = false) {
    if (!navigator.onLine) {
      a46State.error = "Offline";
      updateA46EtaDom();
      if (force) showToast("Offline — showing A46 timetable");
      return;
    }
    if (a46State.loading) return;
    if (!force && a46State.etaCache && Date.now() - a46State.lastFetchAt < 30000) return;
    a46State.loading = true;
    a46State.error = "";
    a46State.lastFetchAt = Date.now();
    updateA46EtaDom();
    try {
      if (!loadJson(A46_KEYS.hzmbSeq, null)) {
        await resolveA46HzmbInboundSeq();
      }
      const res = await fetch("https://data.etabus.gov.hk/v1/transport/kmb/route-eta/A46/1");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      a46State.etaCache = Array.isArray(json.data) ? json.data : [];
      a46State.fetchedAt = Date.now();
      a46State.error = "";
      if (force) showToast("A46 ETA updated ✓");
    } catch (_) {
      a46State.error = "Live ETA unavailable";
      if (force) showToast("Could not load live A46 ETA");
    } finally {
      a46State.loading = false;
      updateA46EtaDom();
    }
  }

  /* -------------------- TAB 1: ITINERARY -------------------- */
  function renderItinerary() {
    const pillsEl = document.getElementById("day-pills");
    pillsEl.innerHTML = DATA.days
      .map(
        (d) => `
      <button class="day-pill ${d.id === state.activeDay ? "active" : ""}" data-day="${d.id}" type="button">
        <span class="dp-top">${esc(d.labelEn)} • ${esc(d.dateShort)}</span>
        <span class="dp-sub">${esc(d.weekdayEn)} / ${esc(d.weekdayZh)}</span>
      </button>`
      )
      .join("");

    pillsEl.querySelectorAll(".day-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeDay = btn.dataset.day;
        renderItinerary();
      });
    });

    const day = DATA.days.find((d) => d.id === state.activeDay) || DATA.days[0];
    const total = day.stops.length;
    const done = day.stops.filter((s) => isStopVisited(s.id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById("day-overview").innerHTML = `
      <div class="do-head">
        <div class="do-area">${esc(day.areaEn)} · ${esc(day.areaZh)}</div>
        <div class="do-count">✓ ${done} / ${total}</div>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    `;

    document.getElementById("alerts-box").innerHTML = (day.alerts || [])
      .map(
        (a) => `
      <div class="alert-item ${esc(a.type)}">
        <span class="alert-icon">${alertIcon(a.type)}</span>
        <div>
          ${a.textEn ? `<div>${esc(a.textEn)}</div>` : ""}
          ${a.textZh ? (a.textEn ? `<span class="alert-zh">${esc(a.textZh)}</span>` : `<div>${esc(a.textZh)}</div>`) : ""}
        </div>
      </div>`
      )
      .join("");

    const listEl = document.getElementById("stops-list");
    listEl.innerHTML = day.stops
      .map((s, idx) => {
        const place = placeMap.get(s.placeId);
        const isVisited = isStopVisited(s.id);
        const isExpanded = state.expandedStopIds.has(s.id);
        const dist = getDistanceToPlace(place);

        let fromPoint = null;
        if (!s.noRoute) {
          if (s.fromOrigin && DATA.meta[s.fromOrigin]) {
            fromPoint = DATA.meta[s.fromOrigin];
          } else if (s.fromPlaceId) {
            fromPoint = placeMap.get(s.fromPlaceId) || null;
          } else if (idx > 0) {
            fromPoint = placeMap.get(day.stops[idx - 1].placeId) || null;
          }
        }

        const transportHtml = (s.transportOptions || []).length
          ? `<div class="transport-strip">
              ${s.transportOptions
                .map((t) => {
                  const optFrom = t.useCurrentOrigin
                    ? null
                    : (t.fromPlaceId ? (placeMap.get(t.fromPlaceId) || null) : fromPoint);
                  const optTo = t.toPlaceId ? (placeMap.get(t.toPlaceId) || place) : place;
                  const amapUrl = buildAmapRouteUrl(optFrom, optTo, t.mode, Boolean(t.useCurrentOrigin));
                  const chip = `<a class="tr-chip" href="${esc(amapUrl)}" ${linkAttrs(amapUrl)} title="Open route in Amap app (高德地圖)">${MODE_ICONS[t.mode] || ICONS.nav}<span>${esc(t.textEn)}</span><span class="tr-amap">高德 ↗</span></a>`;
                  if (t.mode === "taxi" && optTo) {
                    const uberUrl = buildUberUrl(optTo);
                    return `<span class="tr-taxi-pair">${chip}<a class="tr-uber-btn" href="${esc(uberUrl)}" ${linkAttrs(uberUrl, true)} title="Open Uber app with destination set">Uber ↗</a></span>`;
                  }
                  return chip;
                })
                .join("")}
            </div>`
          : "";

        const a46Html = s.a46Widget ? renderA46WidgetHtml(s.a46Widget) : "";

        const badgesHtml = (s.badges || [])
          .map((b) =>
            b.bookingId
              ? `<button type="button" class="badge ${esc(b.type)} badge-link" data-open-booking-doc="${esc(b.bookingId)}">${esc(b.labelEn)} ↗</button>`
              : `<span class="badge ${esc(b.type)}">${esc(b.labelEn)}</span>`
          )
          .join("");

        const amapPlaceUrl = place ? buildAmapPlaceUrl(place) : "#";
        const hasPlaceDetails = Boolean(place && placesOnlySet.has(place.id));
        const displayTitleEn = s.titleOverrideEn || (place ? place.nameEn : s.placeId);
        const displayTitleZh = s.titleOverrideZh || (place ? place.nameZh : "");

        const isLast = idx === day.stops.length - 1;
        const dotCls = isVisited ? "done" : s.kind === "hotel" ? "hotel" : s.kind === "transit" ? "transit" : "";

        return `
      <div class="tl-item ${isVisited ? "done" : ""}">
        <div class="tl-rail">
          <span class="tl-dot ${dotCls}">${isVisited ? ICONS.check : esc(s.order)}</span>
          ${isLast ? "" : '<span class="tl-line"></span>'}
        </div>
        <article class="stop-card ${isVisited ? "visited" : ""} ${s.kind === "hotel" ? "hotel-card" : ""} ${isExpanded ? "expanded" : ""}" data-id="${esc(s.id)}">
          <div class="stop-head" data-action="toggle">
            <div class="stop-main">
              <div class="stop-title-en">${esc(displayTitleEn)}</div>
              <div class="stop-title-zh">${esc(displayTitleZh)}</div>
              <div class="stop-meta-row">
                ${s.timeHint ? `<span class="time-chip">${ICONS.clock} ${esc(s.timeHint)}</span>` : ""}
                ${dist != null ? `<span class="badge dist">${esc(formatDistance(dist))}</span>` : ""}
                ${badgesHtml}
              </div>
            </div>
            <button class="visit-btn ${isVisited ? "checked" : ""}" data-action="visit" type="button" aria-label="Mark visited">${isVisited ? ICONS.check : ""}</button>
          </div>
          ${transportHtml}
          ${a46Html}
          <div class="stop-details">
            ${s.notesEn ? `<div class="stop-notes">${esc(s.notesEn)}${s.notesZh ? `<span class="zh">${esc(s.notesZh)}</span>` : ""}</div>` : ""}
            <div class="stop-actions">
              ${hasPlaceDetails ? `<button class="btn btn-primary btn-sm" data-action="place" data-place-id="${esc(place.id)}" type="button">Details</button>` : ""}
              ${place ? `<a class="btn btn-outline btn-sm" href="${esc(amapPlaceUrl)}" ${linkAttrs(amapPlaceUrl)} title="Open in Amap app">${ICONS.nav} Maps</a>` : ""}
              ${hasPlaceDetails ? `<button class="btn btn-pine btn-sm" data-action="expense" data-place-id="${esc(place.id)}" type="button">Log Expense</button>` : ""}
            </div>
          </div>
        </article>
      </div>`;
      })
      .join("");

    listEl.querySelectorAll('[data-action="a46-refresh"]').forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        fetchA46LiveEta(true);
      });
    });
    listEl.querySelectorAll('[data-action="a46-stop"]').forEach((sel) => {
      sel.addEventListener("change", (e) => {
        e.stopPropagation();
        a46State.homeSeq = Math.max(1, Number(e.target.value) || 1);
        saveJson(A46_KEYS.homeSeq, a46State.homeSeq);
        updateA46EtaDom();
        if (!a46State.etaCache && navigator.onLine) fetchA46LiveEta(false);
      });
    });
    if (day.stops.some((s) => s.a46Widget) && navigator.onLine) {
      fetchA46LiveEta(false);
    }

    listEl.querySelectorAll(".stop-card").forEach((card) => {
      const id = card.dataset.id;
      card.querySelector('[data-action="toggle"]').addEventListener("click", (e) => {
        if (e.target.closest('[data-action="visit"]') || e.target.closest('[data-open-booking-doc]')) return;
        if (state.expandedStopIds.has(id)) state.expandedStopIds.delete(id);
        else state.expandedStopIds.add(id);
        card.classList.toggle("expanded");
      });
      card.querySelectorAll('[data-open-booking-doc]').forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          openBookingDocument(btn.dataset.openBookingDoc);
        });
      });
      card.querySelector('[data-action="visit"]').addEventListener("click", (e) => {
        e.stopPropagation();
        const nextVal = !isStopVisited(id);
        setStopVisited(id, nextVal);
        renderItinerary();
        showToast(nextVal ? "Marked visited! ✓" : "Unmarked");
      });
      const placeBtn = card.querySelector('[data-action="place"]');
      if (placeBtn) {
        placeBtn.addEventListener("click", () => jumpToPlace(placeBtn.dataset.placeId, false));
      }
      const expBtn = card.querySelector('[data-action="expense"]');
      if (expBtn) {
        expBtn.addEventListener("click", () => openExpenseForPlace(expBtn.dataset.placeId));
      }
    });
  }

  /* -------------------- TAB 2: PLACES -------------------- */
  function renderPlaces() {
    const q = state.placesSearch.trim().toLowerCase();
    const filtered = DATA.places.filter((p) => {
      if (state.placesCat !== "all" && p.category !== state.placesCat) return false;
      if (!q) return true;
      const hay = [
        p.nameEn,
        p.nameZh,
        p.district,
        p.hours,
        p.introEn,
        p.introZh,
        p.usefulInfoEn,
        p.usefulInfoZh,
        ...(p.showtimes || []).map((s) => `${s.date} ${s.time} ${s.titleEn} ${s.titleZh}`),
        ...(p.zones || []).map((z) => `${z.floor} ${z.nameEn} ${z.nameZh}`),
        ...(p.gotchas || []).map((g) => `${g.en} ${g.zh}`)
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    // If GPS/sim active, sort nearest first within the filtered list
    if (state.currentCoords) {
      filtered.sort((a, b) => (getDistanceToPlace(a) ?? 999999) - (getDistanceToPlace(b) ?? 999999));
    }

    document.getElementById("places-count").textContent =
      `Showing ${filtered.length} of ${DATA.places.length} places${state.currentCoords ? " • Sorted by distance" : ""}`;

    const listEl = document.getElementById("places-list");
    if (!filtered.length) {
      listEl.innerHTML = `<div class="qr-empty">No matching places found. Try clearing the search or filter.</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((p) => {
        const isExpanded = state.expandedPlaceIds.has(p.id);
        const isHighlighted = state.highlightedPlaceId === p.id;
        const dist = getDistanceToPlace(p);
        const catInfo = CAT_LABELS[p.category] || { en: p.category, zh: "" };

        const showtimesHtml = (p.showtimes || []).length
          ? `<div class="sub-block-title">Showtimes &amp; Schedule · 場次時間表</div>
             <table class="showtime-tbl">
               <tbody>
                 ${p.showtimes
                   .map(
                     (st) => `
                   <tr class="${st.status === "full" ? "full-row" : ""}">
                     <td class="st-time">${esc(st.time)}<span class="st-date">${esc(st.date)}</span></td>
                     <td><strong>${esc(st.titleEn)}</strong><span class="st-zh">${esc(st.titleZh)}</span></td>
                   </tr>`
                   )
                   .join("")}
               </tbody>
             </table>`
          : "";

        const zonesHtml = (p.zones || []).length
          ? `<div class="sub-block-title">Key Zones &amp; Floor Guide · 展廳樓層指南</div>
             <div class="zone-list">
               ${p.zones
                 .map(
                   (z) => `
                 <div class="zone-row">
                   <div class="zone-floor">${esc(z.floor)}</div>
                   <div><strong>${esc(z.nameEn)}</strong><span class="zone-zh">${esc(z.nameZh)}</span></div>
                 </div>`
                 )
                 .join("")}
             </div>`
          : "";

        const gotchasHtml = (p.gotchas || []).length
          ? `<div class="sub-block-title">Good to Know · 注意事項</div>
             <div class="gotcha-list">
               ${p.gotchas
                 .map(
                   (g) => `<div class="gotcha-item">${esc(g.en)}<span class="zh">${esc(g.zh)}</span></div>`
                 )
                 .join("")}
             </div>`
          : "";

        return `
      <article class="place-card ${isExpanded ? "expanded" : ""} ${isHighlighted ? "nearby-highlight" : ""}" data-place-id="${esc(p.id)}">
        <div class="place-head" data-action="toggle">
          <div class="place-head-left">
            <div class="badge-row" style="margin-top:0;margin-bottom:5px">
              <span class="badge cat-${esc(p.category)}">${esc(catInfo.en)} · ${esc(catInfo.zh)}</span>
              ${dist != null ? `<span class="badge dist">${esc(formatDistance(dist))} away</span>` : ""}
              ${p.defaultDay ? `<span class="badge" style="background:var(--bg);color:var(--ink-2)">${esc(p.defaultDay)}</span>` : ""}
              ${(p.showtimes || []).length ? `<span class="badge showtime">${p.showtimes.length} Shows</span>` : ""}
            </div>
            <div class="place-title-en">${esc(p.nameEn)}</div>
            <div class="place-title-zh">${esc(p.nameZh)}</div>
            <div class="place-hours">${ICONS.clock} ${esc(p.hours)}</div>
          </div>
          <span class="place-chevron">${ICONS.chev}</span>
        </div>
        <div class="place-details">
          <p class="intro-en">${esc(p.introEn)}</p>
          <p class="intro-zh">${esc(p.introZh)}</p>
          <div class="info-block">
            <strong>Useful Info · 實用資訊</strong><br>
            ${esc(p.usefulInfoEn)}
            <span class="zh">${esc(p.usefulInfoZh)}</span>
          </div>
          ${showtimesHtml}
          ${zonesHtml}
          ${gotchasHtml}
          <div class="stop-actions">
            <a class="btn btn-primary btn-sm" href="${esc(buildAmapPlaceUrl(p))}" ${linkAttrs(buildAmapPlaceUrl(p))} title="Open in Amap app">${ICONS.nav} Maps</a>
            <button class="btn btn-pine btn-sm" data-action="expense" type="button">Log Expense</button>
            <button class="btn btn-outline btn-sm" data-action="copy-zh" type="button">${ICONS.copy} 中文名</button>
            ${p.extUrl ? `<a class="btn btn-outline btn-sm" href="${esc(p.extUrl)}" target="_blank" rel="noopener">Official ↗</a>` : ""}
          </div>
        </div>
      </article>`;
      })
      .join("");

    listEl.querySelectorAll(".place-card").forEach((card) => {
      const id = card.dataset.placeId;
      const p = placeMap.get(id);
      card.querySelector('[data-action="toggle"]').addEventListener("click", () => {
        if (state.expandedPlaceIds.has(id)) state.expandedPlaceIds.delete(id);
        else state.expandedPlaceIds.add(id);
        card.classList.toggle("expanded");
      });
      card.querySelector('[data-action="expense"]').addEventListener("click", () => openExpenseForPlace(id));
      card.querySelector('[data-action="copy-zh"]').addEventListener("click", () => copyText(p.nameZh, p.nameZh));
    });
  }

  /* -------------------- TAB 3: REFERENCE LIBRARY -------------------- */
  function renderLibrary() {
    const filter = state.libraryFilter;
    const container = document.getElementById("library-content");
    const confirmedCount = state.bookings.filter((b) => b.status === "confirmed").length;
    const qrItems = state.bookings.filter((b) => Boolean(b.qrImage));

    let html = "";

    if (filter === "all" || filter === "bookings") {
      html += `
        <div class="booking-stats">
          <div class="stat-card"><div class="label">Total</div><div class="value">${state.bookings.length}</div></div>
          <div class="stat-card confirmed"><div class="label">Confirmed</div><div class="value">${confirmedCount}</div></div>
          <div class="stat-card tobook"><div class="label">QR Saved</div><div class="value">${qrItems.length}</div></div>
        </div>
        <div class="lib-section-label"><span>Bookings &amp; Confirmations · 預訂資料</span></div>
      `;

      html += state.bookings
        .map(
          (b) => `
        <article class="booking-card ${esc(b.status)}" data-id="${esc(b.id)}">
          <div class="bk-top">
            <div>
              <div class="bk-title">${esc(b.titleEn)}</div>
              ${b.titleZh ? `<div class="bk-zh">${esc(b.titleZh)}</div>` : ""}
            </div>
            <span class="status-pill ${esc(b.status)}">${b.status === "confirmed" ? "✓ Confirmed" : "To Book"}</span>
          </div>
          <div class="bk-meta">${esc(b.category)} • ${esc(b.datetime || "Time TBD")} • <strong>${esc(b.costLabel || "")}</strong></div>
          ${
            b.ref
              ? `<div class="ref-box">
                  <div>
                    <div class="ref-label">Confirmation # 確認編號</div>
                    <div class="ref-value">${esc(b.ref)}</div>
                  </div>
                  <button class="btn btn-primary btn-sm" data-action="copy" data-ref="${esc(b.ref)}" type="button">Copy</button>
                </div>`
              : ""
          }
          ${
            b.qrImage
              ? `<div class="qr-preview-row">
                  <img src="${b.qrImage}" alt="QR Code" class="qr-thumb" data-action="view-qr">
                  <div style="flex:1;min-width:0">
                    <div style="font-size:12px;font-weight:700;color:var(--ink)">QR / Ticket Saved Offline</div>
                    <div style="font-size:11px;color:var(--muted)">Tap image to show fullscreen at gate</div>
                  </div>
                  <button class="btn btn-primary btn-sm" data-action="view-qr" type="button">View</button>
                </div>`
              : ""
          }
          ${
            b.pdfData
              ? `<div class="qr-preview-row">
                  <div style="flex:1;min-width:0">
                    <div style="font-size:12px;font-weight:700;color:var(--ink)">📄 PDF Saved Offline</div>
                    <div style="font-size:11px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(b.pdfName || "booking.pdf")}</div>
                  </div>
                  <button class="btn btn-primary btn-sm" data-action="view-pdf" type="button">View PDF</button>
                </div>`
              : ""
          }
          ${b.notes ? `<div class="bk-notes">${esc(b.notes)}</div>` : ""}
          <div class="bk-actions">
            <button class="btn btn-outline btn-sm" data-action="edit" type="button">Edit / QR</button>
            ${b.placeId ? `<button class="btn btn-outline btn-sm" data-action="place" data-place-id="${esc(b.placeId)}" type="button">${ICONS.pin} Place</button>` : ""}
            ${b.url ? `<a class="btn btn-primary btn-sm" href="${esc(b.url)}" target="_blank" rel="noopener">Open Link ↗</a>` : ""}
          </div>
        </article>`
        )
        .join("");
    }

    if (filter === "qr") {
      html += `<div class="lib-section-label"><span>Offline QR Code Wallet · 離線二維碼</span></div>`;
      if (qrItems.length) {
        html += `<div class="qr-grid">
          ${qrItems
            .map(
              (b) => `
            <div class="qr-tile" data-id="${esc(b.id)}" data-action="view-qr">
              <img src="${b.qrImage}" alt="${esc(b.titleEn)} QR">
              <div class="qr-tile-name">${esc(b.titleEn)}</div>
            </div>`
            )
            .join("")}
        </div>`;
      } else {
        html += `<div class="qr-empty">
          <strong>No QR codes saved yet.</strong><br>
          Tap <strong>Edit / QR</strong> on any booking (or <strong>+ Add</strong>) to upload ticket screenshots for offline gate scanning!
        </div>`;
      }
    }

    if (filter === "all" || filter === "links") {
      html += `<div class="lib-section-label"><span>Useful Official Links · 實用連結</span></div>`;
      html += DATA.library.links
        .map(
          (l) => `
        <a class="link-card" href="${esc(l.url)}" target="_blank" rel="noopener">
          <div class="link-ico">${ICONS.link}</div>
          <div class="link-main">
            <div class="link-title">${esc(l.titleEn)}</div>
            <div class="link-zh">${esc(l.titleZh)}</div>
            <div class="link-desc">${esc(l.descEn)}</div>
          </div>
          <span class="link-arr">↗</span>
        </a>`
        )
        .join("");

      const linkifyPhones = (escapedStr) =>
        escapedStr.replace(/(\+85[23]\s?\d{4}\s?\d{4})/g, (m) => {
          const tel = m.replace(/\s+/g, "");
          return `<a href="tel:${tel}" style="color:var(--primary);font-weight:700;text-decoration:none">${m}</a>`;
        });
      html += `<div class="lib-section-label"><span>Quick Survival Reference · 旅途速查卡</span></div>`;
      html += DATA.library.survivalCards
        .map(
          (c) => `
        <div class="survival-card">
          <div class="sv-title">${esc(c.titleEn)}</div>
          <div class="sv-zh">${esc(c.titleZh)}</div>
          <ul>${c.lines.map((line) => `<li>${linkifyPhones(esc(line))}</li>`).join("")}</ul>
        </div>`
        )
        .join("");
    }

    container.innerHTML = html;

    container.querySelectorAll('[data-action="copy"]').forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.dataset.ref, `#${btn.dataset.ref}`));
    });
    container.querySelectorAll('[data-action="edit"]').forEach((btn) => {
      const id = btn.closest(".booking-card").dataset.id;
      btn.addEventListener("click", () => openBookingModal(id));
    });
    container.querySelectorAll('[data-action="view-qr"]').forEach((el) => {
      const card = el.closest("[data-id]");
      el.addEventListener("click", () => {
        const b = state.bookings.find((x) => x.id === card.dataset.id);
        if (b?.qrImage) openQrViewer(b);
      });
    });
    container.querySelectorAll('[data-action="view-pdf"]').forEach((el) => {
      const card = el.closest("[data-id]");
      el.addEventListener("click", () => openBookingDocument(card.dataset.id));
    });
    container.querySelectorAll('[data-action="place"]').forEach((btn) => {
      btn.addEventListener("click", () => jumpToPlace(btn.dataset.placeId, false));
    });
  }

  function resizeImageToDataUrl(file, maxDim = 720, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function dataUrlToBlob(dataUrl, fallbackType = "application/pdf") {
    const parts = String(dataUrl).split(",");
    if (parts.length < 2) return null;
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : fallbackType;
    const bstr = atob(parts[1]);
    const u8 = new Uint8Array(bstr.length);
    for (let i = 0; i < bstr.length; i++) u8[i] = bstr.charCodeAt(i);
    return new Blob([u8], { type: mime });
  }

  function openPdfViewer(booking) {
    const blob = dataUrlToBlob(booking.pdfData, "application/pdf");
    if (!blob) {
      showToast("Could not read saved PDF");
      return;
    }
    const blobUrl = URL.createObjectURL(blob);
    const fname = booking.pdfName || `${booking.id}.pdf`;
    document.getElementById("modal-title").textContent = `${booking.titleEn} • PDF`;
    document.getElementById("modal-body").innerHTML = `
      <div style="display:flex;flex-direction:column;gap:10px">
        <div style="font-size:12px;color:var(--muted);word-break:break-all">📄 ${esc(fname)}${booking.ref ? ` • Ref #${esc(booking.ref)}` : ""}</div>
        <div style="display:flex;gap:8px">
          <a class="btn btn-primary btn-sm" style="flex:1;justify-content:center" href="${esc(blobUrl)}" target="_blank" rel="noopener">Open Booking PDF ↗</a>
          <a class="btn btn-outline btn-sm" style="flex:1;justify-content:center" href="${esc(blobUrl)}" download="${esc(fname)}">Download</a>
        </div>
        <iframe src="${esc(blobUrl)}" title="Booking PDF preview" style="width:100%;height:52vh;border:1px solid #E5E5EA;border-radius:12px;background:#FFFFFF"></iframe>
        <button class="btn btn-outline" style="width:100%" id="btn-close-pdf" type="button">Done</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.add("open");
    document.getElementById("btn-close-pdf").addEventListener("click", closeModal);
  }

  function openBookingDocument(bookingId) {
    const b = state.bookings.find((x) => x.id === bookingId);
    if (b?.pdfData) {
      const blob = dataUrlToBlob(b.pdfData, "application/pdf");
      if (blob) {
        const blobUrl = URL.createObjectURL(blob);
        const win = window.open(blobUrl, "_blank", "noopener");
        if (!win) openPdfViewer(b);
        return;
      }
      openPdfViewer(b);
      return;
    }
    if (b?.url && !/google\.com\/maps/i.test(b.url)) {
      window.open(b.url, "_blank", "noopener");
      return;
    }
    if (b?.qrImage) {
      openQrViewer(b);
      return;
    }
    openBookingModal(bookingId);
    showToast("Attach your booking PDF or paste its link here");
  }

  function openQrViewer(booking) {
    document.getElementById("modal-title").textContent = booking.titleEn;
    document.getElementById("modal-body").innerHTML = `
      <div style="text-align:center">
        <img src="${booking.qrImage}" alt="Ticket QR Code" class="qr-full-img">
        ${booking.ref ? `<div style="font-size:15px;font-weight:800;color:var(--ink);margin-bottom:6px">Ref: ${esc(booking.ref)}</div>` : ""}
        <div style="font-size:12px;color:var(--muted);margin-bottom:10px">${esc(booking.datetime || "")}</div>
        <button class="btn btn-primary" style="width:100%" id="btn-close-qr" type="button">Done</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.add("open");
    document.getElementById("btn-close-qr").addEventListener("click", closeModal);
  }

  function openBookingModal(bookingId) {
    const existing = bookingId ? state.bookings.find((b) => b.id === bookingId) : null;
    const isNew = !existing;
    const b = existing || {
      id: "bk-" + Date.now(),
      placeId: "",
      titleEn: "",
      titleZh: "",
      category: "Attraction",
      status: "to_book",
      ref: "",
      datetime: "",
      costLabel: "",
      url: "",
      notes: "",
      qrImage: "",
      pdfData: "",
      pdfName: ""
    };

    state.editingBookingQrData = b.qrImage || "";
    state.editingBookingPdfData = b.pdfData || "";
    state.editingBookingPdfName = b.pdfName || "";

    const placeOpts = DATA.places
      .map((p) => `<option value="${esc(p.id)}" ${b.placeId === p.id ? "selected" : ""}>${esc(p.nameEn)}</option>`)
      .join("");

    document.getElementById("modal-title").textContent = isNew ? "Add Booking / QR" : "Edit Booking & QR";
    document.getElementById("modal-body").innerHTML = `
      <form id="booking-form" class="form-grid">
        <div class="form-group full">
          <label>Title (EN)</label>
          <input name="titleEn" required value="${esc(b.titleEn)}" placeholder="e.g. Macao Science Center Tickets">
        </div>
        <div class="form-group full">
          <label>Title (中文 optional)</label>
          <input name="titleZh" value="${esc(b.titleZh || "")}" placeholder="e.g. 澳門科學館門票">
        </div>
        <div class="form-group full">
          <label>Related Place (optional)</label>
          <select name="placeId"><option value="">None / General</option>${placeOpts}</select>
        </div>
        <div class="form-group">
          <label>Status</label>
          <select name="status">
            <option value="confirmed" ${b.status === "confirmed" ? "selected" : ""}>✓ Confirmed</option>
            <option value="to_book" ${b.status === "to_book" ? "selected" : ""}>To Book</option>
          </select>
        </div>
        <div class="form-group">
          <label>Category</label>
          <select name="category">
            ${["Hotel", "Insurance", "Transport", "Attraction", "Show", "Dining", "Other"]
              .map((c) => `<option ${b.category === c ? "selected" : ""}>${c}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group full">
          <label>Confirmation / Ref #</label>
          <input name="ref" value="${esc(b.ref || "")}" placeholder="e.g. 1800032213">
        </div>
        <div class="form-group">
          <label>Date / Time Slot</label>
          <input name="datetime" value="${esc(b.datetime || "")}" placeholder="Dec 27, 14:00">
        </div>
        <div class="form-group">
          <label>Cost Label</label>
          <input name="costLabel" value="${esc(b.costLabel || "")}" placeholder="MOP 300">
        </div>
        <div class="form-group full">
          <label>Booking PDF / Ticket Link (URL or path)</label>
          <input name="url" type="text" value="${esc(b.url || "")}" placeholder="https://... or ./hotel-booking.pdf">
        </div>
        <div class="form-group full">
          <label>Booking PDF (Offline, max 1.5 MB)</label>
          <input id="bk-pdf-input" type="file" accept=".pdf,application/pdf" style="background:#FFF">
          <div id="bk-pdf-preview" style="margin-top:6px">
            ${
              state.editingBookingPdfData
                ? `<div class="qr-preview-row">
                    <div style="flex:1;min-width:0;font-size:11.5px;color:var(--ink);font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">📄 ${esc(state.editingBookingPdfName || "booking.pdf")}</div>
                    <button type="button" class="btn btn-danger-outline btn-sm" id="btn-remove-pdf">Remove</button>
                  </div>`
                : ""
            }
          </div>
        </div>
        <div class="form-group full">
          <label>QR / Ticket Screenshot (Offline)</label>
          <input id="bk-qr-input" type="file" accept="image/*" style="background:#FFF">
          <div id="bk-qr-preview" style="margin-top:6px">
            ${
              state.editingBookingQrData
                ? `<div class="qr-preview-row">
                    <img src="${state.editingBookingQrData}" class="qr-thumb" alt="QR preview">
                    <div style="flex:1;font-size:11.5px;color:var(--muted)">Saved image ready</div>
                    <button type="button" class="btn btn-danger-outline btn-sm" id="btn-remove-qr">Remove</button>
                  </div>`
                : ""
            }
          </div>
        </div>
        <div class="form-group full">
          <label>Notes</label>
          <textarea name="notes" rows="2" placeholder="Gate tips, ID needed, socks rule...">${esc(b.notes || "")}</textarea>
        </div>
        <div class="form-group full" style="display:flex;flex-direction:row;gap:8px;margin-top:4px;">
          <button type="submit" class="btn btn-pine" style="flex:1">Save Booking</button>
          ${!isNew ? `<button type="button" id="btn-delete-bk" class="btn btn-danger-outline">Delete</button>` : ""}
        </div>
      </form>
    `;

    document.getElementById("modal-backdrop").classList.add("open");

    const bindRemoveQr = () => {
      const rmBtn = document.getElementById("btn-remove-qr");
      if (rmBtn) {
        rmBtn.addEventListener("click", () => {
          state.editingBookingQrData = "";
          document.getElementById("bk-qr-preview").innerHTML = "";
        });
      }
    };
    bindRemoveQr();

    document.getElementById("bk-qr-input").addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await resizeImageToDataUrl(file, 640, 0.78);
        state.editingBookingQrData = dataUrl;
        document.getElementById("bk-qr-preview").innerHTML = `
          <div class="qr-preview-row">
            <img src="${dataUrl}" class="qr-thumb" alt="QR preview">
            <div style="flex:1;font-size:11.5px;color:var(--emerald-ink);font-weight:700">✓ Image resized &amp; ready</div>
            <button type="button" class="btn btn-danger-outline btn-sm" id="btn-remove-qr">Remove</button>
          </div>`;
        bindRemoveQr();
      } catch {
        showToast("Could not read image file");
      }
    });

    const bindRemovePdf = () => {
      const rmBtn = document.getElementById("btn-remove-pdf");
      if (rmBtn) {
        rmBtn.addEventListener("click", () => {
          state.editingBookingPdfData = "";
          state.editingBookingPdfName = "";
          document.getElementById("bk-pdf-preview").innerHTML = "";
        });
      }
    };
    bindRemovePdf();

    document.getElementById("bk-pdf-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 1.5 * 1024 * 1024) {
        e.target.value = "";
        showToast("PDF too large (max 1.5 MB) — paste a Drive/iCloud link instead");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        state.editingBookingPdfData = String(reader.result || "");
        state.editingBookingPdfName = file.name || "booking.pdf";
        document.getElementById("bk-pdf-preview").innerHTML = `
          <div class="qr-preview-row">
            <div style="flex:1;min-width:0;font-size:11.5px;color:var(--emerald-ink);font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">✓ ${esc(state.editingBookingPdfName)}</div>
            <button type="button" class="btn btn-danger-outline btn-sm" id="btn-remove-pdf">Remove</button>
          </div>`;
        bindRemovePdf();
      };
      reader.onerror = () => showToast("Could not read PDF file");
      reader.readAsDataURL(file);
    });

    document.getElementById("booking-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const updated = {
        id: b.id,
        placeId: fd.get("placeId") || "",
        titleEn: fd.get("titleEn").trim(),
        titleZh: fd.get("titleZh").trim(),
        status: fd.get("status"),
        category: fd.get("category"),
        ref: fd.get("ref").trim(),
        datetime: fd.get("datetime").trim(),
        costLabel: fd.get("costLabel").trim(),
        url: fd.get("url").trim(),
        notes: fd.get("notes").trim(),
        qrImage: state.editingBookingQrData || "",
        pdfData: state.editingBookingPdfData || "",
        pdfName: state.editingBookingPdfName || "",
        updatedAt: Date.now()
      };
      if (isNew) state.bookings.push(updated);
      else state.bookings = state.bookings.map((x) => (x.id === b.id ? updated : x));
      delete state.tombstones.bookings[b.id];
      saveJson(STORAGE_KEYS.tombstones, state.tombstones);
      if (saveJson(STORAGE_KEYS.bookings, state.bookings)) {
        markDirtyAndScheduleSync();
        closeModal();
        renderLibrary();
        showToast("Booking saved ✓");
      }
    });

    const delBtn = document.getElementById("btn-delete-bk");
    if (delBtn) {
      delBtn.addEventListener("click", () => {
        state.bookings = state.bookings.filter((x) => x.id !== b.id);
        state.tombstones.bookings[b.id] = Date.now();
        saveJson(STORAGE_KEYS.tombstones, state.tombstones);
        saveJson(STORAGE_KEYS.bookings, state.bookings);
        markDirtyAndScheduleSync();
        closeModal();
        renderLibrary();
        showToast("Booking deleted");
      });
    }
  }

  function closeModal() {
    document.getElementById("modal-backdrop").classList.remove("open");
  }

  /* -------------------- TAB 4: EXPENSES -------------------- */
  function renderExpenses() {
    const rate = DATA.meta.mopPerHkd || 1.03;
    let totalHkd = 0;
    let totalMop = 0;
    let prebookedHkd = 0;
    let ontripHkd = 0;
    const byCat = {};

    state.expenses.forEach((ex) => {
      const amt = Number(ex.amount) || 0;
      const eqHkd = ex.currency === "MOP" ? amt / rate : amt;
      if (ex.currency === "MOP") totalMop += amt;
      else totalHkd += amt;
      if (ex.prebooked) prebookedHkd += eqHkd;
      else ontripHkd += eqHkd;
      byCat[ex.category] = (byCat[ex.category] || 0) + eqHkd;
    });

    const combinedHkd = prebookedHkd + ontripHkd;

    document.getElementById("budget-hero").innerHTML = `
      <div class="bh-label">Total Logged (HKD Equivalent) · 總開支</div>
      <div class="bh-total">HK$${formatMoney(combinedHkd)}</div>
      <div class="bh-sub">Raw: HK$${formatMoney(totalHkd)} + MOP ${formatMoney(totalMop)} (1 HKD ≈ ${rate} MOP)</div>
      <div class="bh-grid">
        <div class="bh-cell"><div class="lbl">Pre-booked 預訂</div><div class="val">HK$${formatMoney(prebookedHkd)}</div></div>
        <div class="bh-cell"><div class="lbl">On-Trip 旅途消費</div><div class="val">HK$${formatMoney(ontripHkd)}</div></div>
      </div>
    `;

    const catEntries = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
    document.getElementById("cat-breakdown").innerHTML = catEntries.length
      ? catEntries
          .map(([cat, val]) => {
            const pct = combinedHkd ? Math.max(4, Math.round((val / combinedHkd) * 100)) : 0;
            return `
          <div class="cat-row">
            <div class="cat-row-top"><span>${esc(cat)}</span><span>HK$${formatMoney(val)} (${Math.round((val / combinedHkd) * 100)}%)</span></div>
            <div class="cat-bar"><div class="cat-bar-fill" style="width:${pct}%"></div></div>
          </div>`;
          })
          .join("")
      : `<div style="font-size:12px;color:var(--muted)">No expenses yet.</div>`;

    const listEl = document.getElementById("expenses-list");
    listEl.innerHTML = state.expenses
      .slice()
      .reverse()
      .map((ex) => {
        const eq = ex.currency === "MOP" ? `≈ HK$${formatMoney(ex.amount / rate)}` : "";
        const place = ex.placeId ? placeMap.get(ex.placeId) : null;
        return `
      <div class="expense-item" data-id="${esc(ex.id)}">
        <div style="min-width:0">
          <div class="exp-desc">${esc(ex.desc)}</div>
          <div class="exp-meta">${esc(ex.day)} • ${esc(ex.category)}${ex.prebooked ? " • Pre-booked" : ""}</div>
          ${
            place
              ? `<button class="exp-place-btn" data-place-id="${esc(place.id)}" type="button">${ICONS.pin} ${esc(place.nameEn.split(" (")[0])}</button>`
              : `<span class="exp-meta" style="display:inline-block;margin-top:3px">General / Transport</span>`
          }
        </div>
        <div class="exp-right">
          <div class="exp-amt">${esc(ex.currency)} ${formatMoney(ex.amount)}</div>
          ${eq ? `<div class="exp-sub">${eq}</div>` : ""}
          <button class="exp-del" data-action="del" type="button">Delete</button>
        </div>
      </div>`;
      })
      .join("");

    listEl.querySelectorAll('[data-action="del"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.closest(".expense-item").dataset.id;
        state.expenses = state.expenses.filter((x) => x.id !== id);
        state.tombstones.expenses[id] = Date.now();
        saveJson(STORAGE_KEYS.tombstones, state.tombstones);
        saveJson(STORAGE_KEYS.expenses, state.expenses);
        markDirtyAndScheduleSync();
        renderExpenses();
        showToast("Expense removed");
      });
    });
    listEl.querySelectorAll(".exp-place-btn").forEach((btn) => {
      btn.addEventListener("click", () => jumpToPlace(btn.dataset.placeId, false));
    });
  }

  function exportCsv() {
    const rate = DATA.meta.mopPerHkd || 1.03;
    const rows = [["Day", "Category", "Place", "Description", "Currency", "Amount", "HKD_Equivalent", "Prebooked"]];
    state.expenses.forEach((ex) => {
      const eq = ex.currency === "MOP" ? ex.amount / rate : ex.amount;
      const place = ex.placeId ? placeMap.get(ex.placeId) : null;
      const placeName = place ? `${place.nameEn} (${place.nameZh})` : "General / Transport";
      rows.push([
        ex.day,
        ex.category,
        `"${placeName.replace(/"/g, '""')}"`,
        `"${String(ex.desc).replace(/"/g, '""')}"`,
        ex.currency,
        ex.amount,
        eq.toFixed(2),
        ex.prebooked ? "Yes" : "No"
      ]);
    });
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Macau-Trip-Expenses-2026.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("CSV downloaded ✓");
  }

  /* -------------------- TAB 5: WEATHER -------------------- */
  const WX_ICONS = {
    sun: (sz = 20) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
    moon: (sz = 20) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    partlyCloudy: (sz = 20) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M17.66 6.34l1.41-1.41"/><path d="M16 12a4 4 0 0 0-7.5-1.9"/><path d="M17.5 19H7a4 4 0 0 1-.8-7.92A5.5 5.5 0 0 1 16.5 13h1a3 3 0 0 1 0 6z"/></svg>`,
    cloud: (sz = 20) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H7a4.5 4.5 0 0 1-.9-8.9A6 6 0 0 1 17.5 11a3.5 3.5 0 0 1 0 8z"/></svg>`,
    fog: (sz = 20) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 14H7a4 4 0 0 1-.8-7.92A5.5 5.5 0 0 1 16.5 8h1a3 3 0 0 1 0 6z"/><path d="M4 18h16M7 21h10"/></svg>`,
    rain: (sz = 20) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 15H7a4 4 0 0 1-.8-7.92A5.5 5.5 0 0 1 16.5 9h1a3 3 0 0 1 0 6z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/></svg>`,
    storm: (sz = 20) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 15H7a4 4 0 0 1-.8-7.92A5.5 5.5 0 0 1 16.5 9h1a3 3 0 0 1 0 6z"/><polyline points="13 15 10 19 13 19 11 23"/></svg>`
  };

  function getWmoInfo(code, isDay = 1) {
    const c = Number(code);
    if (c === 0) return { en: "Clear Sky", zh: "晴朗", icon: isDay ? "sun" : "moon" };
    if (c === 1) return { en: "Mainly Clear", zh: "大致天晴", icon: isDay ? "sun" : "moon" };
    if (c === 2) return { en: "Partly Cloudy", zh: "部分時間有陽光", icon: isDay ? "partlyCloudy" : "cloud" };
    if (c === 3) return { en: "Overcast", zh: "多雲", icon: "cloud" };
    if (c === 45 || c === 48) return { en: "Foggy", zh: "有霧", icon: "fog" };
    if (c >= 51 && c <= 57) return { en: "Drizzle", zh: "微雨", icon: "rain" };
    if (c >= 61 && c <= 67) return { en: "Rain", zh: "有雨", icon: "rain" };
    if (c >= 80 && c <= 82) return { en: "Rain Showers", zh: "驟雨", icon: "rain" };
    if (c >= 95) return { en: "Thunderstorm", zh: "雷暴", icon: "storm" };
    return { en: "Cloudy", zh: "多雲", icon: "cloud" };
  }

  function formatWxDayLabel(isoDate, todayIso) {
    if (isoDate === todayIso) return "Today · 今日";
    const dt = new Date(`${isoDate}T12:00:00+08:00`);
    const wkEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][dt.getDay()];
    const wkZh = ["週日", "週一", "週二", "週三", "週四", "週五", "週六"][dt.getDay()];
    const mo = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][dt.getMonth()];
    return `${wkEn}, ${mo} ${dt.getDate()} · ${wkZh}`;
  }

  function renderWxDayRow(isoDate, idx, daily, scaleMin, scaleSpan, tripDayMap, todayIso) {
    const tMin = Math.round(daily.temperature_2m_min[idx]);
    const tMax = Math.round(daily.temperature_2m_max[idx]);
    const rain = Number(daily.precipitation_probability_max?.[idx] ?? 0);
    const info = getWmoInfo(daily.weather_code[idx], 1);
    const leftPct = Math.max(0, Math.min(100, ((daily.temperature_2m_min[idx] - scaleMin) / scaleSpan) * 100));
    const widthPct = Math.max(8, Math.min(100 - leftPct, ((daily.temperature_2m_max[idx] - daily.temperature_2m_min[idx]) / scaleSpan) * 100));
    const tripBadge = tripDayMap[isoDate]
      ? `<span class="wx-trip-badge">${esc(tripDayMap[isoDate])}</span>`
      : "";
    return `
      <div class="wx-day-row">
        <div class="wx-day-left">
          <div class="wx-day-title"><span>${esc(formatWxDayLabel(isoDate, todayIso))}</span>${tripBadge}</div>
          <div class="wx-day-sub">${esc(info.en)} · ${esc(info.zh)}</div>
        </div>
        <div class="wx-day-mid">
          ${WX_ICONS[info.icon](20)}
          <span class="wx-rain-mini">${rain >= 10 ? `${Math.round(rain)}%` : ""}</span>
        </div>
        <div class="wx-day-right">
          <span class="wx-t-lo">${tMin}°</span>
          <div class="wx-range-track"><div class="wx-range-fill" style="left:${leftPct.toFixed(1)}%;width:${widthPct.toFixed(1)}%"></div></div>
          <span class="wx-t-hi">${tMax}°</span>
        </div>
      </div>`;
  }

  function renderWeather() {
    const container = document.getElementById("weather-content");
    if (!container) return;
    const refBtn = document.getElementById("btn-weather-refresh");
    if (refBtn) {
      refBtn.disabled = weatherState.loading;
      refBtn.textContent = weatherState.loading ? "Loading…" : "↻ Refresh";
    }

    const cached = weatherState.cache;
    if (!cached?.data) {
      container.innerHTML = `<div class="wx-empty">${
        weatherState.loading
          ? "Loading Macau forecast from Open-Meteo…"
          : weatherState.error
          ? `Could not load weather (${esc(weatherState.error)}). Tap <strong>↻ Refresh</strong> when online.`
          : "Tap <strong>↻ Refresh</strong> to load live Macau weather."
      }</div>`;
      return;
    }

    const data = cached.data;
    const cur = data.current || {};
    const hourly = data.hourly || {};
    const daily = data.daily || {};
    const curInfo = getWmoInfo(cur.weather_code, cur.is_day);
    const updatedDt = new Date(cached.fetchedAt || Date.now());
    const updStr = `${String(updatedDt.getHours()).padStart(2, "0")}:${String(updatedDt.getMinutes()).padStart(2, "0")}`;
    const updBadge = `${navigator.onLine ? "Updated" : "Offline cache"} ${updStr}`;

    // Find current hour index inside hourly.time
    const curHourKey = String(cur.time || "").slice(0, 13);
    let startIdx = (hourly.time || []).findIndex((t) => String(t).slice(0, 13) === curHourKey);
    if (startIdx < 0) startIdx = 0;
    const hourlyHtml = (hourly.time || [])
      .slice(startIdx, startIdx + 24)
      .map((tStr, i) => {
        const idx = startIdx + i;
        const hh = String(tStr).slice(11, 13) || "00";
        const isNow = i === 0;
        const hInfo = getWmoInfo(hourly.weather_code?.[idx], hourly.is_day?.[idx] ?? 1);
        const temp = Math.round(hourly.temperature_2m?.[idx] ?? 0);
        const rain = Math.round(hourly.precipitation_probability?.[idx] ?? 0);
        return `
          <div class="wx-hour-item${isNow ? " now" : ""}">
            <span class="wx-hr-time">${isNow ? "Now" : `${hh}:00`}</span>
            <span class="wx-hr-ico">${WX_ICONS[hInfo.icon](18)}</span>
            <span class="wx-hr-temp">${temp}°</span>
            <span class="wx-hr-rain${rain < 15 ? " empty" : ""}">${rain >= 15 ? `${rain}%` : "0%"}</span>
          </div>`;
      })
      .join("");

    // Global min/max across available daily forecast for temperature range bars
    const allMins = (daily.temperature_2m_min || []).filter((v) => v != null);
    const allMaxs = (daily.temperature_2m_max || []).filter((v) => v != null);
    const scaleMin = allMins.length ? Math.min(...allMins) : 10;
    const scaleMax = allMaxs.length ? Math.max(...allMaxs) : 25;
    const scaleSpan = Math.max(4, scaleMax - scaleMin);

    const todayIso = (daily.time || [])[0] || "";
    const tripDayMap = {
      "2026-12-26": "Day 1",
      "2026-12-27": "Day 2",
      "2026-12-28": "Day 3"
    };

    const rollingDates = (daily.time || []).slice(0, 3);
    const rollingHtml = rollingDates
      .map((d, idx) => renderWxDayRow(d, idx, daily, scaleMin, scaleSpan, tripDayMap, todayIso))
      .join("");

    const sunrise = daily.sunrise?.[0] ? String(daily.sunrise[0]).slice(11, 16) : "";
    const sunset = daily.sunset?.[0] ? String(daily.sunset[0]).slice(11, 16) : "";

    // Show highlighted Trip Days (Dec 26–28) card while pre-trip (any trip date outside rolling 3 days)
    const tripIndices = (daily.time || [])
      .map((d, idx) => ({ d, idx }))
      .filter((x) => Boolean(tripDayMap[x.d]));
    const anyTripOutsideRolling = tripIndices.some((x) => x.idx >= 3);

    let tripCardHtml = "";
    if (tripIndices.length > 0 && anyTripOutsideRolling) {
      const minTrip = Math.min(...tripIndices.map((x) => daily.temperature_2m_min[x.idx]));
      const maxRain = Math.max(...tripIndices.map((x) => Number(daily.precipitation_probability_max?.[x.idx] ?? 0)));
      const tipCls = maxRain >= 50 ? " warn" : "";
      const tipTextEn =
        maxRain >= 50
          ? `Rain risk (${Math.round(maxRain)}%) during your trip — pack compact umbrellas/raincoats for outdoor stops.`
          : minTrip <= 15
          ? `Chilly mornings/evenings (low ~${Math.round(minTrip)}°C) — layer light jackets for Fisherman’s Wharf & evening light shows.`
          : `Mild winter weather (low ~${Math.round(minTrip)}°C) — light layers for daytime & a thin jacket after dusk.`;
      tripCardHtml = `
        <div class="card wx-trip-card" id="wx-trip-days">
          <div class="card-title">
            <span>Trip Days • Dec 26–28 · 行程三天</span>
            <span class="wx-trip-pill">Pre-trip Preview</span>
          </div>
          <div class="wx-day-list">
            ${tripIndices
              .map(({ d, idx }) => renderWxDayRow(d, idx, daily, scaleMin, scaleSpan, tripDayMap, todayIso))
              .join("")}
          </div>
          <div class="wx-tip${tipCls}">${esc(tipTextEn)}</div>
        </div>`;
    }

    container.innerHTML = `
      <div class="wx-hero" id="wx-hero">
        <div class="wx-hero-top">
          <span class="wx-loc">Macau Peninsula · 澳門半島</span>
          <span class="wx-updated">${esc(updBadge)}</span>
        </div>
        <div class="wx-hero-main">
          <div>
            <div class="wx-temp-now">${Math.round(cur.temperature_2m ?? 0)}°</div>
            <div class="wx-cond-block">
              <div class="wx-cond-en">${esc(curInfo.en)}</div>
              <div class="wx-cond-zh">${esc(curInfo.zh)}</div>
            </div>
          </div>
          <div class="wx-hero-icon">${WX_ICONS[curInfo.icon](36)}</div>
        </div>
        <div class="wx-stats-grid">
          <div class="wx-stat"><div class="wx-stat-lbl">Feels Like</div><div class="wx-stat-val">${Math.round(cur.apparent_temperature ?? cur.temperature_2m ?? 0)}°C</div></div>
          <div class="wx-stat"><div class="wx-stat-lbl">Humidity</div><div class="wx-stat-val">${Math.round(cur.relative_humidity_2m ?? 0)}%</div></div>
          <div class="wx-stat"><div class="wx-stat-lbl">Wind</div><div class="wx-stat-val">${Math.round(cur.wind_speed_10m ?? 0)} km/h</div></div>
          <div class="wx-stat"><div class="wx-stat-lbl">Rain</div><div class="wx-stat-val">${Number(cur.precipitation ?? 0).toFixed(1)} mm</div></div>
        </div>
      </div>

      <div class="card" id="wx-hourly">
        <div class="card-title"><span>Next 24 Hours · 未來24小時</span></div>
        <div class="wx-hourly-strip">${hourlyHtml}</div>
      </div>

      <div class="card" id="wx-rolling-3d">
        <div class="card-title"><span>3-Day Forecast · 未來三日預報</span></div>
        <div class="wx-day-list">${rollingHtml}</div>
        ${sunrise || sunset ? `<div class="wx-day-meta-strip">${sunrise ? `<span>Sunrise 日出 <strong>${esc(sunrise)}</strong></span>` : ""}${sunset ? `<span>Sunset 日落 <strong>${esc(sunset)}</strong></span>` : ""}</div>` : ""}
      </div>

      ${tripCardHtml}

      <div class="wx-foot">
        <span>Data: Open-Meteo (cached offline)</span>
        <a href="https://www.smg.gov.mo/en" target="_blank" rel="noopener">Macau SMG Warnings ↗</a>
      </div>
    `;
  }

  async function fetchWeather(force = false) {
    if (!navigator.onLine) {
      if (force) showToast("Offline — showing cached forecast");
      renderWeather();
      return;
    }
    if (weatherState.loading) return;
    if (!force && weatherState.cache?.fetchedAt && Date.now() - weatherState.cache.fetchedAt < 15 * 60 * 1000) {
      return;
    }
    weatherState.loading = true;
    weatherState.error = "";
    renderWeather();
    try {
      const basePlace = DATA.places[0] || { lat: 22.1947, lng: 113.5567 };
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${basePlace.lat}&longitude=${basePlace.lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,precipitation_probability,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset&timezone=Asia%2FMacau&forecast_days=7`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      weatherState.cache = { data, fetchedAt: Date.now() };
      saveJson(WEATHER_CACHE_KEY, weatherState.cache);
      weatherState.error = "";
      if (force) showToast("Weather updated ✓");
    } catch (err) {
      weatherState.error = err?.message || "Network error";
      if (force) showToast("Could not refresh weather");
    } finally {
      weatherState.loading = false;
      renderWeather();
    }
  }

  /* -------------------- SECRET GITHUB GIST SYNC -------------------- */
  function isSyncConfigured() {
    return Boolean(state.sync.token && state.sync.gistId);
  }
  function formatTimeAgo(ts) {
    if (!ts) return "Never";
    const sec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (sec < 15) return "Just now";
    if (sec < 60) return `${sec}s ago`;
    const min = Math.floor(sec / 60);
    if (min < 60) return `${min}m ago`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr}h ago`;
    return new Date(ts).toLocaleDateString();
  }
  function updateSyncPill() {
    const pill = document.getElementById("btn-sync-open");
    const txt = document.getElementById("sync-pill-text");
    if (!pill || !txt) return;
    pill.classList.remove("off", "synced", "syncing", "pending", "error");
    if (!isSyncConfigured()) {
      pill.classList.add("off");
      txt.textContent = "Sync";
    } else if (state.syncInFlight) {
      pill.classList.add("syncing");
      txt.textContent = "Syncing…";
    } else if (state.syncError) {
      pill.classList.add("error");
      txt.textContent = "Retry";
    } else if (state.sync.dirty || !navigator.onLine) {
      pill.classList.add("pending");
      txt.textContent = "Pending";
    } else {
      pill.classList.add("synced");
      txt.textContent = "Synced";
    }
  }
  function buildSyncPayload() {
    const visitedNorm = {};
    Object.keys(state.visited || {}).forEach((k) => {
      visitedNorm[k] = normVisitedEntry(state.visited[k]);
    });
    return {
      version: 1,
      updatedAt: Date.now(),
      visited: visitedNorm,
      bookings: state.bookings,
      expenses: state.expenses,
      tombstones: state.tombstones
    };
  }
  function gistHeaders(token) {
    return {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    };
  }
  function mergeVisited(localV, remoteV) {
    const out = {};
    const keys = new Set([...Object.keys(localV || {}), ...Object.keys(remoteV || {})]);
    keys.forEach((k) => {
      const a = normVisitedEntry(localV?.[k]);
      const b = normVisitedEntry(remoteV?.[k]);
      out[k] = b.ts > a.ts ? b : a;
    });
    return out;
  }
  function mergeCollection(localList, remoteList, localTombs, remoteTombs, sortMode) {
    const tombs = {};
    const tKeys = new Set([...Object.keys(localTombs || {}), ...Object.keys(remoteTombs || {})]);
    tKeys.forEach((k) => {
      tombs[k] = Math.max(Number(localTombs?.[k]) || 0, Number(remoteTombs?.[k]) || 0);
    });
    const byId = new Map();
    const ingest = (item) => {
      if (!item || !item.id) return;
      const upd = Number(item.updatedAt) || 0;
      const prev = byId.get(item.id);
      if (!prev || upd > (Number(prev.updatedAt) || 0)) {
        byId.set(item.id, { ...item, updatedAt: upd });
      }
    };
    (localList || []).forEach(ingest);
    (remoteList || []).forEach(ingest);

    const list = [];
    byId.forEach((item, id) => {
      const tombTs = tombs[id] || 0;
      if (tombTs && tombTs >= (Number(item.updatedAt) || 0)) return;
      list.push(item);
    });

    if (sortMode === "expenses") {
      list.sort((a, b) => {
        if (Boolean(a.prebooked) !== Boolean(b.prebooked)) return a.prebooked ? -1 : 1;
        return (Number(a.updatedAt) || 0) - (Number(b.updatedAt) || 0) || String(a.id).localeCompare(String(b.id));
      });
    }
    return { list, tombs };
  }
  function canonicalSnapshot(visited, bookings, expenses, tombstones) {
    const vKeys = Object.keys(visited || {}).sort();
    const vObj = {};
    vKeys.forEach((k) => (vObj[k] = normVisitedEntry(visited[k])));
    const sortById = (arr) =>
      [...(arr || [])].sort((a, b) => String(a.id).localeCompare(String(b.id)));
    return JSON.stringify({
      visited: vObj,
      bookings: sortById(bookings),
      expenses: sortById(expenses),
      tombstones: {
        bookings: Object.fromEntries(Object.entries(tombstones?.bookings || {}).sort()),
        expenses: Object.fromEntries(Object.entries(tombstones?.expenses || {}).sort())
      }
    });
  }
  async function createSecretGist(token, filename) {
    const res = await fetch("https://api.github.com/gists", {
      method: "POST",
      headers: gistHeaders(token),
      body: JSON.stringify({
        description: "Macau Family Trip 2026 Sync Data",
        public: false,
        files: {
          [filename]: {
            content: JSON.stringify(buildSyncPayload(), null, 2)
          }
        }
      })
    });
    if (!res.ok) {
      const msg = res.status === 401 ? "Invalid token or missing 'gist' permission (401)." : `GitHub API error (${res.status}).`;
      throw new Error(msg);
    }
    const data = await res.json();
    return data.id;
  }
  async function fetchGistData(cfg) {
    const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(cfg.gistId)}`, {
      method: "GET",
      headers: gistHeaders(cfg.token),
      cache: "no-store"
    });
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) throw new Error("Token rejected (check 'gist' scope).");
      if (res.status === 404) throw new Error("Secret Gist ID not found (404).");
      throw new Error(`Failed to fetch Gist (${res.status}).`);
    }
    const gist = await res.json();
    const file = gist.files?.[cfg.filename];
    if (!file) return null;
    let content = file.content || "";
    if (file.truncated && file.raw_url) {
      const rawRes = await fetch(file.raw_url, { cache: "no-store" });
      if (!rawRes.ok) throw new Error("Failed to download full Gist file.");
      content = await rawRes.text();
    }
    if (!content.trim()) return null;
    return JSON.parse(content);
  }
  async function pushGistData(cfg, payload) {
    const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(cfg.gistId)}`, {
      method: "PATCH",
      headers: gistHeaders(cfg.token),
      body: JSON.stringify({
        files: {
          [cfg.filename]: {
            content: JSON.stringify(payload, null, 2)
          }
        }
      })
    });
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) throw new Error("Token lacks write access ('gist' scope).");
      throw new Error(`Failed to update Gist (${res.status}).`);
    }
  }
  async function syncWithGist({ silent = false, forcePush = false } = {}) {
    if (!isSyncConfigured()) {
      updateSyncPill();
      return;
    }
    if (!navigator.onLine) {
      state.syncError = "";
      updateSyncPill();
      if (!silent) showToast("Offline — queued for sync");
      return;
    }
    if (state.syncInFlight) return;
    state.syncInFlight = true;
    state.syncLastPullAttempt = Date.now();
    state.syncError = "";
    updateSyncPill();

    try {
      const remote = await fetchGistData(state.sync);
      let shouldPush = Boolean(state.sync.dirty || forcePush || !remote);

      if (remote) {
        const remoteSnap = canonicalSnapshot(remote.visited, remote.bookings, remote.expenses, remote.tombstones);
        const mergedVisited = mergeVisited(state.visited, remote.visited);
        const mergedB = mergeCollection(
          state.bookings,
          remote.bookings,
          state.tombstones.bookings,
          remote.tombstones?.bookings,
          "bookings"
        );
        const mergedE = mergeCollection(
          state.expenses,
          remote.expenses,
          state.tombstones.expenses,
          remote.tombstones?.expenses,
          "expenses"
        );
        const mergedTombs = { bookings: mergedB.tombs, expenses: mergedE.tombs };
        const mergedSnap = canonicalSnapshot(mergedVisited, mergedB.list, mergedE.list, mergedTombs);

        state.visited = mergedVisited;
        state.bookings = mergedB.list;
        state.expenses = mergedE.list;
        state.tombstones = mergedTombs;

        saveJson(STORAGE_KEYS.visited, state.visited);
        saveJson(STORAGE_KEYS.bookings, state.bookings);
        saveJson(STORAGE_KEYS.expenses, state.expenses);
        saveJson(STORAGE_KEYS.tombstones, state.tombstones);

        if (mergedSnap !== remoteSnap) shouldPush = true;
      }

      if (shouldPush) {
        await pushGistData(state.sync, buildSyncPayload());
      }

      state.sync.dirty = false;
      state.sync.lastSyncedAt = Date.now();
      saveJson(STORAGE_KEYS.sync, state.sync);

      if (state.activeTab === "itinerary") renderItinerary();
      if (state.activeTab === "library") renderLibrary();
      if (state.activeTab === "expenses") renderExpenses();
      if (!silent) showToast("Synced with Secret Gist ✓");
    } catch (err) {
      state.syncError = err?.message || "Sync failed.";
      if (!silent) showToast(state.syncError);
    } finally {
      state.syncInFlight = false;
      updateSyncPill();
    }
  }
  function markDirtyAndScheduleSync() {
    if (!isSyncConfigured()) return;
    state.sync.dirty = true;
    saveJson(STORAGE_KEYS.sync, state.sync);
    updateSyncPill();
    clearTimeout(markDirtyAndScheduleSync._t);
    markDirtyAndScheduleSync._t = setTimeout(() => {
      syncWithGist({ silent: true });
    }, 900);
  }
  function maybeBackgroundPull() {
    if (!isSyncConfigured() || !navigator.onLine || state.syncInFlight) return;
    const elapsed = Date.now() - state.syncLastPullAttempt;
    if (state.sync.dirty || elapsed > 20000) {
      syncWithGist({ silent: true });
    }
  }
  function buildSpouseSetupLink() {
    const base = `${location.origin}${location.pathname}`;
    return `${base}#sync&gist=${encodeURIComponent(state.sync.gistId)}&token=${encodeURIComponent(state.sync.token)}&file=${encodeURIComponent(state.sync.filename || "macau-trip-sync.json")}`;
  }
  function openSyncModal() {
    const connected = isSyncConfigured();
    const visitedCount = Object.keys(state.visited || {}).filter((k) => isStopVisited(k)).length;
    const statusLabel = !connected
      ? "Not Connected"
      : state.syncError
      ? "Sync Error"
      : state.sync.dirty
      ? "Pending Upload"
      : "Connected";
    const statusCls = !connected ? "to_book" : state.syncError ? "to_book" : "confirmed";

    document.getElementById("modal-title").textContent = "Family Sync · Secret Gist";
    document.getElementById("modal-body").innerHTML = `
      <div class="sync-status-card">
        <div class="sync-st-row">
          <span class="sync-st-title">${statusLabel}</span>
          <span class="status-pill ${statusCls}">${connected ? (state.syncInFlight ? "Syncing…" : "Gist Active") : "Local Only"}</span>
        </div>
        <div class="sync-st-meta">
          Last synced: <strong>${formatTimeAgo(state.sync.lastSyncedAt)}</strong><br>
          Syncing: ${state.expenses.length} expenses · ${state.bookings.length} bookings (incl. QR) · ${visitedCount} visited
        </div>
        ${state.syncError ? `<div class="sync-st-err">${esc(state.syncError)}</div>` : ""}
      </div>

      <form id="sync-form" class="form-grid">
        <div class="form-group full">
          <label for="sync-token">GitHub Token (Classic PAT · gist scope)</label>
          <input id="sync-token" name="token" type="password" required value="${esc(state.sync.token)}" placeholder="ghp_xxxxxxxxxxxx" autocomplete="off">
        </div>
        <div class="form-group full">
          <label for="sync-gist">Secret Gist ID (leave blank to auto-create)</label>
          <input id="sync-gist" name="gistId" value="${esc(state.sync.gistId)}" placeholder="Auto-created on first save">
        </div>
        <div class="form-group full">
          <label for="sync-file">Filename</label>
          <input id="sync-file" name="filename" value="${esc(state.sync.filename || "macau-trip-sync.json")}">
        </div>
        <div class="form-group full" style="display:flex;flex-direction:column;gap:7px;margin-top:2px;">
          <button type="submit" class="btn btn-primary" style="width:100%">${connected ? "Save &amp; Sync Now" : "Connect / Create Secret Gist"}</button>
          ${connected ? `<button type="button" id="btn-copy-spouse-link" class="btn btn-pine" style="width:100%">${ICONS.copy} Copy Spouse Setup Link</button>` : ""}
          ${connected ? `<button type="button" id="btn-sync-disconnect" class="btn btn-danger-outline" style="width:100%">Disconnect (Keep Local Data)</button>` : ""}
        </div>
      </form>

      ${connected ? `<div class="sync-warn"><strong>Private Link Notice:</strong> The Spouse Setup Link contains your <code>gist</code> token so your spouse can connect in one tap. Share it only directly with your spouse (e.g. WhatsApp).</div>` : ""}

      <details class="sync-help">
        <summary>How to get a GitHub Token (1-min setup)</summary>
        <ol>
          <li>Open GitHub → <strong>Settings → Developer settings → Personal access tokens → Tokens (classic)</strong>.</li>
          <li>Tap <strong>Generate new token (classic)</strong>.</li>
          <li>Set expiration (e.g. 30 days), tick <strong>only <code>gist</code></strong>, then copy the token.</li>
          <li>Paste it above, leave <strong>Secret Gist ID</strong> blank, and tap <strong>Connect / Create Secret Gist</strong>.</li>
        </ol>
      </details>
    `;

    document.getElementById("modal-backdrop").classList.add("open");

    document.getElementById("sync-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const token = fd.get("token").trim();
      let gistId = fd.get("gistId").trim();
      const filename = fd.get("filename").trim() || "macau-trip-sync.json";
      if (!token) return;

      const submitBtn = e.target.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = gistId ? "Syncing…" : "Creating Secret Gist…";

      try {
        if (!gistId) {
          gistId = await createSecretGist(token, filename);
          showToast("Created private Secret Gist ✓");
        }
        state.sync = {
          token,
          gistId,
          filename,
          lastSyncedAt: state.sync.lastSyncedAt || 0,
          dirty: true
        };
        state.syncError = "";
        saveJson(STORAGE_KEYS.sync, state.sync);
        await syncWithGist({ silent: false, forcePush: !fd.get("gistId").trim() });
        openSyncModal();
      } catch (err) {
        state.syncError = err?.message || "Failed to connect.";
        updateSyncPill();
        openSyncModal();
        showToast(state.syncError);
      }
    });

    const copyBtn = document.getElementById("btn-copy-spouse-link");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        copyText(buildSpouseSetupLink(), "Spouse Setup Link");
      });
    }

    const discBtn = document.getElementById("btn-sync-disconnect");
    if (discBtn) {
      discBtn.addEventListener("click", () => {
        state.sync = { token: "", gistId: "", filename: "macau-trip-sync.json", lastSyncedAt: 0, dirty: false };
        state.syncError = "";
        saveJson(STORAGE_KEYS.sync, state.sync);
        updateSyncPill();
        closeModal();
        showToast("Sync disconnected (local data kept)");
      });
    }
  }
  function openSyncInviteModal(invite) {
    const tail = invite.gistId.slice(-6);
    document.getElementById("modal-title").textContent = "Connect Family Sync?";
    document.getElementById("modal-body").innerHTML = `
      <div class="sync-status-card">
        <div class="sync-st-title">Shared Secret Gist Invite</div>
        <div class="sync-st-meta">
          Gist: <code>…${esc(tail)}</code><br>
          File: <code>${esc(invite.filename)}</code><br>
          Syncs Expenses, Bookings (incl. QR) &amp; Visited stops.
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <button type="button" id="btn-accept-invite" class="btn btn-primary" style="width:100%">Connect &amp; Sync Now</button>
        <button type="button" id="btn-cancel-invite" class="btn btn-outline" style="width:100%">Cancel</button>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.add("open");

    document.getElementById("btn-accept-invite").addEventListener("click", async () => {
      state.sync = {
        token: invite.token,
        gistId: invite.gistId,
        filename: invite.filename || "macau-trip-sync.json",
        lastSyncedAt: 0,
        dirty: false
      };
      state.syncError = "";
      saveJson(STORAGE_KEYS.sync, state.sync);
      closeModal();
      await syncWithGist({ silent: false });
    });
    document.getElementById("btn-cancel-invite").addEventListener("click", () => {
      state.pendingSyncInvite = null;
      closeModal();
    });
  }

  /* -------------------- Event Wiring -------------------- */
  function bindEvents() {
    // Sync modal trigger
    document.getElementById("btn-sync-open").addEventListener("click", openSyncModal);

    // Bottom nav
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Places search & filters
    document.getElementById("places-search").addEventListener("input", (e) => {
      state.placesSearch = e.target.value;
      renderPlaces();
    });
    document.querySelectorAll("#places-filters .filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.placesCat = btn.dataset.cat;
        document.querySelectorAll("#places-filters .filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
        renderPlaces();
      });
    });

    // Library filters & add booking
    document.querySelectorAll("#library-filters .filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.libraryFilter = btn.dataset.lib;
        document.querySelectorAll("#library-filters .filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
        renderLibrary();
      });
    });
    document.getElementById("btn-add-booking").addEventListener("click", () => openBookingModal(null));

    // Expense form
    document.getElementById("expense-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.expenses.push({
        id: "exp-" + Date.now(),
        placeId: fd.get("placeId") || "",
        desc: fd.get("desc").trim(),
        amount: parseFloat(fd.get("amount")),
        currency: fd.get("currency"),
        category: fd.get("category"),
        day: fd.get("day"),
        prebooked: false,
        updatedAt: Date.now()
      });
      saveJson(STORAGE_KEYS.expenses, state.expenses);
      markDirtyAndScheduleSync();
      e.target.reset();
      renderExpenses();
      showToast("Expense added! ✓");
    });
    document.getElementById("btn-export-csv").addEventListener("click", exportCsv);
    const wxRefreshBtn = document.getElementById("btn-weather-refresh");
    if (wxRefreshBtn) wxRefreshBtn.addEventListener("click", () => fetchWeather(true));

    // Modal close
    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") closeModal();
    });

    // Proximity bar
    document.getElementById("btn-geo-toggle").addEventListener("click", () => {
      if (state.geoPrefs.simPlaceId) {
        state.geoPrefs.simPlaceId = "";
        document.getElementById("sim-place-select").value = "";
      }
      state.geoPrefs.enabled = !state.geoPrefs.enabled;
      saveJson(STORAGE_KEYS.geo, state.geoPrefs);
      if (state.geoPrefs.enabled) startGeoWatch();
      else stopGeoWatch();
      renderGeoUI(false);
      if (state.activeTab === "places") renderPlaces();
      if (state.activeTab === "itinerary") renderItinerary();
    });

    document.getElementById("btn-geo-test-toggle").addEventListener("click", () => {
      document.getElementById("geo-drawer").classList.toggle("open");
    });

    document.getElementById("sim-place-select").addEventListener("change", (e) => {
      const pid = e.target.value;
      state.geoPrefs.simPlaceId = pid;
      state.dismissedNearbyId = null;
      saveJson(STORAGE_KEYS.geo, state.geoPrefs);
      if (pid && placeMap.has(pid)) {
        const p = placeMap.get(pid);
        state.currentCoords = { lat: p.lat, lng: p.lng, isSim: true, simPlaceId: p.id };
        renderGeoUI(state.geoPrefs.autoOpen);
        if (state.activeTab === "itinerary") renderItinerary();
        showToast(`Simulating near ${p.nameEn.split(" (")[0]}`);
      } else {
        state.currentCoords = null;
        state.highlightedPlaceId = null;
        if (state.geoPrefs.enabled) startGeoWatch();
        renderGeoUI(false);
        if (state.activeTab === "places") renderPlaces();
        if (state.activeTab === "itinerary") renderItinerary();
      }
    });

    document.getElementById("btn-sim-clear").addEventListener("click", () => {
      state.geoPrefs.simPlaceId = "";
      state.dismissedNearbyId = null;
      state.highlightedPlaceId = null;
      document.getElementById("sim-place-select").value = "";
      state.currentCoords = null;
      saveJson(STORAGE_KEYS.geo, state.geoPrefs);
      if (state.geoPrefs.enabled) startGeoWatch();
      renderGeoUI(false);
      if (state.activeTab === "places") renderPlaces();
      if (state.activeTab === "itinerary") renderItinerary();
      showToast("Simulation cleared");
    });

    document.getElementById("chk-auto-open").addEventListener("change", (e) => {
      state.geoPrefs.autoOpen = e.target.checked;
      saveJson(STORAGE_KEYS.geo, state.geoPrefs);
    });

    document.getElementById("btn-enable-notif").addEventListener("click", () => {
      if (!("Notification" in window)) {
        showToast("Browser notifications not supported");
        return;
      }
      Notification.requestPermission().then(() => {
        updateNotifStateLabel();
        showToast(`Notification permission: ${Notification.permission}`);
      });
    });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        if (state.currentCoords) evaluateProximity(state.geoPrefs.autoOpen);
        maybeBackgroundPull();
      }
    });

    window.addEventListener("online", () => {
      if (isSyncConfigured()) {
        syncWithGist({ silent: true });
      }
    });
    window.addEventListener("offline", updateSyncPill);

    // Register Service Worker for offline use
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  /* -------------------- Init -------------------- */
  parseInitialRoute();
  renderHeader();
  updateSyncPill();
  populatePlaceSelects();
  bindEvents();

  if (state.geoPrefs.enabled && !state.geoPrefs.simPlaceId) {
    startGeoWatch();
  }

  const autoJumpOnStart = Boolean(state.currentCoords && state.geoPrefs.autoOpen);
  renderGeoUI(autoJumpOnStart);

  if (!autoJumpOnStart) {
    switchTab(state.activeTab, false);
  }

  if (state.pendingSyncInvite) {
    openSyncInviteModal(state.pendingSyncInvite);
  } else if (state.openSyncOnLoad) {
    openSyncModal();
  } else if (isSyncConfigured()) {
    syncWithGist({ silent: true });
  }
})();
