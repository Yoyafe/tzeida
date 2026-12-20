/* מנוע הסיורים — משותף לכל הסיורים. את התוכן עורכים בקובץ tour.js של כל סיור */
document.body.insertAdjacentHTML(`afterbegin`, "\n  <div class=\"app-shell\">\n    <!-- Masthead -->\n    <header class=\"masthead\">\n      <div class=\"masthead-main\">\n        <div class=\"masthead-kicker\">\n          <a href=\"../\" class=\"portal-link\">כל הסיורים</a><span>·</span><span data-t=\"kicker\"></span>\n          <span>·</span>\n          <span id=\"connection-pill\" class=\"status-pill is-online\">\n            <span class=\"status-dot\" aria-hidden=\"true\"></span>\n            <span id=\"connection-text\">בודק חיבור…</span>\n          </span>\n        </div>\n        <h1 data-t=\"title\"></h1>\n        <p class=\"masthead-sub\" data-t=\"subtitle\"></p>\n      </div>\n      <div class=\"seal-stamp\" data-t=\"seal\"></div>\n    </header>\n\n    <!-- Route Overview Strip -->\n    <section class=\"route-strip\" aria-label=\"נתוני המסלול\">\n      <div class=\"strip-stat\">\n        <div class=\"strip-stat-label\">אורך המסלול</div>\n        <div class=\"strip-stat-value\" data-t=\"distance\"></div>\n      </div>\n      <div class=\"strip-stat\">\n        <div class=\"strip-stat-label\">התקדמות בסיור</div>\n        <div class=\"strip-stat-value\" id=\"progress-counter\">0 / 8 תחנות</div>\n      </div>\n      <div class=\"strip-stat\">\n        <div class=\"strip-stat-label\">קבצי שמע נטענו</div>\n        <div class=\"strip-stat-value\" id=\"audio-loaded-counter\">בודק…</div>\n      </div>\n      <div class=\"strip-stat\">\n        <div class=\"strip-stat-label\">מרחק GPS לתחנה</div>\n        <div class=\"strip-stat-value\" id=\"nearest-gps-stat\">ממתין ל־GPS</div>\n      </div>\n    </section>\n\n    <section class=\"route-strip\" id=\"facts-strip\" aria-label=\"נתונים נוספים\" style=\"grid-template-columns:repeat(3,minmax(0,1fr));\"></section>\n    <div class=\"winter-checklist\" role=\"note\" id=\"tour-notice\"></div>\n\n    <!-- Mobile Navigation Tabs -->\n    <nav class=\"mobile-tabs\" role=\"tablist\" aria-label=\"תצוגות המדריך\">\n      <button type=\"button\" class=\"mobile-tab-btn\" id=\"tab-btn-guide\" role=\"tab\" aria-selected=\"true\" onclick=\"setMobileView('guide')\">\n        תחנה ותסריט\n      </button>\n      <button type=\"button\" class=\"mobile-tab-btn\" id=\"tab-btn-map\" role=\"tab\" aria-selected=\"false\" onclick=\"setMobileView('map')\">\n        מפה ו־GPS\n      </button>\n      <button type=\"button\" class=\"mobile-tab-btn\" id=\"tab-btn-list\" role=\"tab\" aria-selected=\"false\" onclick=\"setMobileView('list')\">\n        תחנות וקבצים\n      </button>\n    </nav>\n\n    <!-- Main Workspace -->\n    <main class=\"workspace-grid\">\n      <!-- Primary Column: Active Station Card -->\n      <section id=\"panel-guide\" class=\"panel\" aria-label=\"תוכן התחנה הפעילה\">\n        <!-- Quick Station Stepper -->\n        <div class=\"station-stepper\" id=\"station-stepper\" role=\"navigation\" aria-label=\"בחירת תחנה מהירה\"></div>\n\n        <div class=\"panel-header\">\n          <div>\n            <div class=\"panel-kicker\" id=\"active-station-kicker\">מבוא לסיור</div>\n            <h2 class=\"panel-title\" id=\"active-station-title\">טוען תחנה…</h2>\n            <div class=\"station-meta-row\" id=\"active-station-meta\"></div>\n          </div>\n          <button type=\"button\" class=\"btn btn-secondary btn-compact\" id=\"mark-done-btn\" onclick=\"toggleStationCompleted()\">\n            סמן כהושלמה\n          </button>\n        </div>\n\n        <!-- Visual Frame: Local File -> Device Upload -> Built-in Architectural SVG -->\n        <div class=\"visual-frame\" id=\"visual-frame\">\n          <img id=\"station-photo\" alt=\"\" style=\"display:none;\" onclick=\"openZoom()\">\n          <button type=\"button\" class=\"gal-nav gal-prev\" id=\"gal-prev\" onclick=\"stepImage(-1)\" aria-label=\"תמונה קודמת\" hidden>›</button>\n          <button type=\"button\" class=\"gal-nav gal-next\" id=\"gal-next\" onclick=\"stepImage(1)\" aria-label=\"תמונה הבאה\" hidden>‹</button>\n          <span class=\"gal-count\" id=\"gal-count\" hidden></span>\n          <div id=\"station-svg-fallback\" class=\"svg-fallback\"></div>\n          <div class=\"visual-caption-bar\">\n            <span id=\"visual-caption-text\">איור ארכיטקטוני של התחנה</span>\n            <span class=\"visual-source-badge\" id=\"visual-source-badge\">איור מובנה</span>\n          </div>\n        </div>\n\n        <div class=\"gal-thumbs\" id=\"gal-thumbs\" hidden></div>\n        <div class=\"gal-download\" id=\"gal-download\" hidden></div>\n\n        <!-- Station Audio Action Box -->\n        <div class=\"station-audio-box\">\n          <div class=\"station-audio-info\">\n            <div class=\"station-audio-title\" id=\"station-audio-heading\">שמע התחנה</div>\n            <div class=\"station-audio-sub\" id=\"station-audio-status\">בודק קובץ שמע מקומי…</div>\n          </div>\n          <div class=\"btn-row media-row\">\n            <button type=\"button\" class=\"btn btn-secondary media-btn\" id=\"prev-station-btn\" onclick=\"stepStation(-1)\" aria-label=\"תחנה קודמת\"><svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"4\" y=\"4.5\" width=\"3\" height=\"15\" rx=\"1\"/><path d=\"M20 4.5v15L8.5 12z\"/></svg></button>\n            <button type=\"button\" class=\"btn btn-primary media-btn media-play\" id=\"station-play-btn\" onclick=\"togglePlayActiveStation()\" aria-label=\"נגן שמע\"><svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M7 4.5v15l13-7.5z\"/></svg></button>\n            <button type=\"button\" class=\"btn btn-secondary media-btn\" id=\"next-station-btn\" onclick=\"stepStation(1)\" aria-label=\"תחנה הבאה\"><svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"17\" y=\"4.5\" width=\"3\" height=\"15\" rx=\"1\"/><path d=\"M4 4.5v15L15.5 12z\"/></svg></button>\n            <button type=\"button\" class=\"btn btn-secondary media-btn\" onclick=\"stopAllAudio()\" aria-label=\"עצור שמע\"><svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"5.5\" y=\"5.5\" width=\"13\" height=\"13\" rx=\"1.5\"/></svg></button>\n          </div>\n        </div>\n\n        <!-- Narration Script -->\n        <div class=\"script-header\">\n          <h3 class=\"section-heading\">תסריט קריאה בשטח</h3>\n          <button type=\"button\" class=\"btn btn-secondary btn-compact\" id=\"font-size-btn\" onclick=\"toggleScriptFontSize()\">\n            הגדל כתב\n          </button>\n        </div>\n        <div class=\"script-body\" id=\"active-station-script\"></div>\n\n        <!-- Architectural Landmarks & Practical Winter Tips -->\n        <div class=\"field-grid\">\n          <div class=\"washi-box\">\n            <h3 data-t=\"labels.arch\"></h3>\n            <ul id=\"active-arch-list\"></ul>\n          </div>\n          <div class=\"washi-box is-winter\">\n            <h3 data-t=\"labels.tips\"></h3>\n            <ul id=\"active-winter-list\"></ul>\n          </div>\n        </div>\n      </section>\n\n      <!-- Secondary Column: Interactive Map + Stations List & File Loaders -->\n      <div class=\"sidebar-col\">\n        <!-- Map & GPS Panel -->\n        <section id=\"panel-map\" class=\"panel\" aria-label=\"מפה אינטראקטיבית ומעקב GPS\">\n          <div class=\"panel-header\">\n            <div>\n              <div class=\"panel-kicker\">ניווט שטח לא מקוון</div>\n              <h2 class=\"panel-title\" data-t=\"map.title\"></h2>\n            </div>\n            <button type=\"button\" class=\"btn btn-accent btn-compact\" id=\"gps-toggle-btn\" onclick=\"toggleGpsTracking()\">\n              הפעל GPS\n            </button>\n          </div>\n\n          <div class=\"map-controls-bar\">\n            <div class=\"toggle-chips\">\n              <button type=\"button\" class=\"toggle-chip\" id=\"toggle-ghetto-btn\" aria-pressed=\"true\" onclick=\"toggleGhettoBoundary()\"><span data-t=\"map.areaLabel\"></span></button>\n              <button type=\"button\" class=\"toggle-chip\" id=\"toggle-warm-btn\" aria-pressed=\"true\" onclick=\"toggleWarmStops()\"><span data-t=\"map.poiLabel\"></span></button>\n            </div>\n            <button type=\"button\" class=\"toggle-chip\" onclick=\"simulateNextGpsPosition()\">\n              הדמיית צעד GPS\n            </button>\n          </div>\n\n          <div class=\"map-viewport\" id=\"map-viewport\">\n            <svg id=\"warsaw-map-svg\" class=\"map-svg\" viewBox=\"0 0 560 440\" role=\"img\" aria-label=\"מפת תחנות הסיור\"></svg>\n            <div class=\"map-zoom-controls\" aria-label=\"בקרת תקריב מפה\">\n              <button type=\"button\" class=\"map-zoom-btn\" onclick=\"zoomMap(1.25)\" aria-label=\"הגדל מפה\">+</button>\n              <button type=\"button\" class=\"map-zoom-btn\" onclick=\"zoomMap(0.8)\" aria-label=\"הקטן מפה\">−</button>\n              <button type=\"button\" class=\"map-zoom-btn\" onclick=\"resetMapView()\" aria-label=\"אפס תצוגת מפה\">⟲</button>\n            </div>\n          </div>\n\n          <div class=\"gps-telemetry\">\n            <div class=\"gps-readout\" id=\"gps-readout\">\n              GPS כבוי. לחצו \"הפעל GPS\" למעקב מיקום חי בשטח או \"הדמיית צעד GPS\" לבדיקה.\n            </div>\n            <button type=\"button\" class=\"btn btn-secondary btn-compact\" id=\"jump-nearest-btn\" onclick=\"jumpToNearestStation()\" disabled>\n              עבור לתחנה הקרובה\n            </button>\n          </div>\n\n          <div class=\"map-legend\">\n            <span class=\"legend-item\"><span class=\"legend-swatch\" style=\"background:var(--tertiary);\"></span> תחנה פעילה</span>\n            <span class=\"legend-item\"><span class=\"legend-swatch\" style=\"background:var(--primary);\"></span> תחנות המסלול</span>\n            <span class=\"legend-item\"><span class=\"legend-swatch\" style=\"background:var(--secondary);\"></span> הושלם / נקודת עניין</span>\n            <span class=\"legend-item\"><span class=\"legend-swatch\" style=\"background:var(--gps-live);\"></span> מיקום GPS</span>\n          </div>\n        </section>\n\n        <!-- Stations Directory & Local File Loader -->\n        <section id=\"panel-list\" class=\"panel\" aria-label=\"רשימת תחנות וטעינת קבצים\">\n          <div class=\"panel-header\">\n            <div>\n              <div class=\"panel-kicker\">סדר המסלול</div>\n              <h2 class=\"panel-title\">תחנות הסיור</h2>\n            </div>\n          </div>\n\n          <div class=\"station-list\" id=\"station-directory\"></div>\n\n          <!-- Local Device Loader for Audio & Images -->\n          <div class=\"media-loader-box\" style=\"margin-top: var(--space-md);\">\n            <h3 class=\"section-heading\">טעינת קובצי שמע ותמונות מהמכשיר</h3>\n            <p style=\"margin: var(--space-2xs) 0 0; font-size: 0.875rem; color: var(--on-surface-variant);\">\n              כברירת מחדל האפליקציה טוענת אוטומטית מתיקיות <code>audio/</code> ו־<code>images/</code>. אם פתחתם את הקובץ ישירות בנייד ללא תיקיות צמודות, בחרו כאן את הקבצים מהמכשיר לשיוך אוטומטי לפי שם הקובץ.\n            </p>\n\n            <div class=\"file-label-group\">\n              <div class=\"file-field\">\n                <span class=\"file-field-title\">קובצי שמע (MP3 / M4A)</span>\n                <label class=\"native-file-label\">\n                  <span>בחר קובצי שמע מהמכשיר</span>\n                  <input type=\"file\" id=\"audio-file-input\" accept=\"audio/*,.mp3,.m4a,.wav,.ogg\" multiple onchange=\"handleAudioFilesSelected(this.files)\">\n                </label>\n              </div>\n              <div class=\"file-field\">\n                <span class=\"file-field-title\">איורים או תמונות (PNG / JPG)</span>\n                <label class=\"native-file-label\">\n                  <span>בחר תמונות מהמכשיר</span>\n                  <input type=\"file\" id=\"image-file-input\" accept=\"image/*,.png,.jpg,.jpeg,.webp\" multiple onchange=\"handleImageFilesSelected(this.files)\">\n                </label>\n              </div>\n            </div>\n\n            <div class=\"media-feedback\" id=\"media-feedback\">\n              מצב נוכחי: קובצי <code>audio/</code> נסרקים אוטומטית; בהיעדר קובץ MP3 מופעל מנוע הקראה בעברית (Web Speech).\n            </div>\n\n            <details class=\"winter-checklist\"><summary>שמות הקבצים של הסיור</summary><ul id=\"file-names\" style=\"line-height:1.6\"></ul></details>\n          </div>\n        </section>\n      </div>\n    </main>\n\n    <footer class=\"source-footer\" data-t=\"footer\"></footer>\n  </div>\n\n  <!-- Persistent Audio Player Dock -->\n  <aside class=\"audio-dock\" aria-label=\"נגן שמע ראשי\">\n    <div class=\"audio-dock-inner\">\n      <div class=\"dock-track-meta\">\n        <div class=\"dock-track-title\" id=\"dock-title\"></div>\n        <div class=\"dock-track-sub\">\n          <span id=\"dock-source-label\">בודק מקור שמע…</span>\n          <span>·</span>\n          <span id=\"dock-state-label\">מוכן לניגון</span>\n        </div>\n      </div>\n\n      <div class=\"dock-controls\">\n        <button type=\"button\" class=\"dock-btn\" onclick=\"stepStation(-1)\" aria-label=\"תחנה קודמת\"><svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"4\" y=\"4.5\" width=\"3\" height=\"15\" rx=\"1\"/><path d=\"M20 4.5v15L8.5 12z\"/></svg></button>\n        <button type=\"button\" class=\"dock-btn\" onclick=\"skipAudio(-15)\" aria-label=\"15 שניות אחורה\"><bdi dir=\"ltr\">−15</bdi></button>\n        <button type=\"button\" class=\"dock-btn is-play\" id=\"dock-play-btn\" onclick=\"togglePlayActiveStation()\" aria-label=\"נגן\"><svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M7 4.5v15l13-7.5z\"/></svg></button>\n        <button type=\"button\" class=\"dock-btn\" onclick=\"skipAudio(15)\" aria-label=\"15 שניות קדימה\"><bdi dir=\"ltr\">+15</bdi></button>\n        <button type=\"button\" class=\"dock-btn\" onclick=\"stepStation(1)\" aria-label=\"תחנה הבאה\"><svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"17\" y=\"4.5\" width=\"3\" height=\"15\" rx=\"1\"/><path d=\"M4 4.5v15L15.5 12z\"/></svg></button>\n        <button type=\"button\" class=\"dock-btn\" onclick=\"stopAllAudio()\" aria-label=\"עצור שמע\"><svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"5.5\" y=\"5.5\" width=\"13\" height=\"13\" rx=\"1.5\"/></svg></button>\n        <button type=\"button\" class=\"dock-btn\" id=\"dock-rate-btn\" onclick=\"cyclePlaybackRate()\" aria-label=\"מהירות השמעה\">1.0x</button>\n      </div>\n\n      <div class=\"dock-scrubber-row\">\n        <span id=\"dock-time-current\">00:00</span>\n        <input type=\"range\" class=\"dock-range\" id=\"dock-progress\" min=\"0\" max=\"100\" value=\"0\" aria-label=\"מיקום ברצועת השמע\" oninput=\"handleSeekInput(this.value)\">\n        <span id=\"dock-time-total\">00:00</span>\n      </div>\n    </div>\n  </aside>\n\n  \n  \n<div class=\"zoom-layer\" id=\"zoom-layer\" hidden onclick=\"closeZoom()\"><img id=\"zoom-img\" alt=\"\"><div id=\"zoom-caption\"></div></div>\n");

    const STATIONS = TOUR.stations.map(function (s, i) {
      return Object.assign({ images: [], script: [], archCues: [], tips: [], matchKeywords: [], walkEstimate: '', shortLabel: s.title, code: String(i) }, s,
        { id: i, audioFile: s.audio, caption: s.caption || s.title });
    });
    const MAP = TOUR.map || {};
    const GHETTO_AREAS = MAP.areas || [];
    const WARM_STOPS = MAP.pois || [];
    const MAP_STREETS = MAP.streets || [];
    const FIRST = STATIONS[0] && STATIONS[0].intro ? 1 : 0;
    const NUMBERED = STATIONS.length - FIRST;
    const STORE_KEY = 'tour:' + TOUR.id;

    // App State
    const appState = {
      activeStationId: 0,
      completedStations: [],
      playbackRate: 1.0,
      largeScript: false,
      mobileView: `guide`,
      showGhettoBorder: true,
      showWarmStops: true,
      mapZoom: 1,
      mapPanX: 0,
      mapPanY: 0
    };

    // Runtime Media & Audio Manager State
    const audioRegistry = {}; // stationId -> { url, sourceType: 'device'|'folder'|'tts', label }
    const imageRegistry = {}; // stationId -> { url, sourceType: 'device'|'local'|'svg' }
    let sharedAudioEl = null;
    let playbackToken = 0;
    let isPlaying = false;
    let currentEngine = `none`; // 'html5' | 'tts' | 'none'
    let ttsInterval = null;
    let ttsElapsedSec = 0;
    let ttsTotalSec = 0;

    // GPS Runtime State
    let gpsWatchId = null;
    let gpsActive = false;
    let currentGpsPos = null; // { lat, lng, accuracy, simulated }
    let simStepIndex = 0;

    // SVG Projection bounds calibrated for Central Warsaw / Muranów
    const MAP_BOUNDS = Object.assign({ width: 560, height: 440, pad: 26 }, MAP.bounds || autoBounds());

    function autoBounds() {
      const lats = STATIONS.map((s) => s.lat), lngs = STATIONS.map((s) => s.lng);
      const midLat = (Math.min(...lats) + Math.max(...lats)) / 2, midLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
      const k = Math.cos(midLat * Math.PI / 180), aspect = (560 - 52) / (440 - 52);
      let h = Math.max((Math.max(...lats) - Math.min(...lats)) * 1.25, 0.004);
      let w = Math.max((Math.max(...lngs) - Math.min(...lngs)) * k * 1.25, h * aspect);
      h = Math.max(h, w / aspect);
      return { minLat: midLat - h / 2, maxLat: midLat + h / 2, minLng: midLng - w / k / 2, maxLng: midLng + w / k / 2 };
    }

    // Web-Mercator projection fitted uniformly into the SVG viewBox, so OSM tiles line up
    const _mx = (lng) => lng * Math.PI / 180;
    const _my = (lat) => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));
    const MP = (function () {
      const pts = STATIONS.map((s) => [s.lat, s.lng]).concat((MAP.pois || []).map((q) => [q.lat, q.lng]));
      const xs = pts.map((q) => _mx(q[1])), ys = pts.map((q) => _my(q[0]));
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const pad = 44, iw = MAP_BOUNDS.width - pad * 2, ih = MAP_BOUNDS.height - pad * 2;
      const S = Math.min(iw / Math.max(x1 - x0, 1e-5), ih / Math.max(y1 - y0, 1e-5));
      return { S: S, ox: MAP_BOUNDS.width / 2 - S * (x0 + x1) / 2, oy: MAP_BOUNDS.height / 2 + S * (y0 + y1) / 2 };
    })();

    function projectCoord(lat, lng) {
      const x = MP.ox + MP.S * _mx(lng);
      const y = MP.oy - MP.S * _my(lat);
      return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
    }

    function tilesMarkup(vx, vy, vw, vh) {
      const z = Math.max(1, Math.min(18, Math.ceil(Math.log2(MP.S * 2 * Math.PI / 230))));
      const n = Math.pow(2, z), tu = MP.S * 2 * Math.PI / n;
      const mxa = (vx - MP.ox) / MP.S, mxb = (vx + vw - MP.ox) / MP.S;
      const mya = (MP.oy - (vy + vh)) / MP.S, myb = (MP.oy - vy) / MP.S;
      const i0 = Math.max(0, Math.floor((mxa + Math.PI) / (2 * Math.PI) * n)), i1 = Math.min(n - 1, Math.floor((mxb + Math.PI) / (2 * Math.PI) * n));
      const j0 = Math.max(0, Math.floor((Math.PI - myb) / (2 * Math.PI) * n)), j1 = Math.min(n - 1, Math.floor((Math.PI - mya) / (2 * Math.PI) * n));
      let out = ``, count = 0;
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
        if (++count > 60) break;
        const x = MP.ox + MP.S * (i / n * 2 * Math.PI - Math.PI);
        const y = MP.oy - MP.S * (Math.PI - j / n * 2 * Math.PI);
        out += `<image href="https://tile.openstreetmap.org/${z}/${i}/${j}.png" x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${(tu + 0.6).toFixed(2)}" height="${(tu + 0.6).toFixed(2)}" preserveAspectRatio="none" onerror="this.style.display='none'"/>`;
      }
      return out;
    }

    function haversineMeters(lat1, lng1, lat2, lng2) {
      const R = 6371000;
      const toRad = (d) => (d * Math.PI) / 180;
      const dLat = toRad(lat2 - lat1);
      const dLng = toRad(lng2 - lng1);
      const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
      return Math.round(2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    }

    function formatTimeSec(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, `0`)}:${String(r).padStart(2, `0`)}`;
    }

    function escapeHtml(text) {
      return String(text)
        .replace(/&/g, `&amp;`)
        .replace(/</g, `&lt;`)
        .replace(/>/g, `&gt;`)
        .replace(/"/g, `&quot;`);
    }

    // Persistence in the browser's localStorage
    async function loadPersistedState() {
      try {
        const saved = JSON.parse(localStorage.getItem(STORE_KEY) || `null`);
        if (!saved) return;
        Object.keys(saved).forEach((k) => {
          if (k in appState && typeof saved[k] === typeof appState[k]) appState[k] = saved[k];
        });
        if (!STATIONS[appState.activeStationId]) appState.activeStationId = 0;
        if (!Array.isArray(appState.completedStations)) appState.completedStations = [];
      } catch (err) {}
    }

    function persistState() {
      try {
        const { activeStationId, completedStations, playbackRate, largeScript, showGhettoBorder, showWarmStops } = appState;
        localStorage.setItem(STORE_KEY, JSON.stringify({ activeStationId, completedStations, playbackRate, largeScript, showGhettoBorder, showWarmStops }));
      } catch (err) {}
    }

    // =========================================================================
    // CENTRAL AUDIO CONTROLLER — GUARANTEED ZERO OVERLAP
    // =========================================================================
    function stopAllAudio() {
      playbackToken += 1;
      isPlaying = false;
      currentEngine = `none`;

      // 1. Stop and reset all <audio> tags in DOM + sharedAudioEl
      const domAudios = document.querySelectorAll(`audio`);
      for (let i = 0; i < domAudios.length; i++) {
        try {
          domAudios[i].pause();
          domAudios[i].currentTime = 0;
        } catch (e) {}
      }

      if (sharedAudioEl) {
        try {
          sharedAudioEl.onended = null;
          sharedAudioEl.onerror = null;
          sharedAudioEl.ontimeupdate = null;
          sharedAudioEl.onloadedmetadata = null;
          sharedAudioEl.pause();
          sharedAudioEl.currentTime = 0;
          sharedAudioEl.removeAttribute(`src`);
          sharedAudioEl.load();
        } catch (e) {}
      }

      // 2. Cancel Web Speech Synthesis immediately
      if (`speechSynthesis` in window && typeof window.speechSynthesis.cancel === `function`) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {}
      }

      if (ttsInterval) {
        clearInterval(ttsInterval);
        ttsInterval = null;
      }

      ttsElapsedSec = 0;
      ttsTotalSec = 0;
      updateAudioUiState(`מוכן לניגון`);
    }

    function playStation(stationId) {
      const station = STATIONS[stationId];
      if (!station) return;

      // Mandatory zero-overlap reset before starting anything
      stopAllAudio();

      const myToken = playbackToken;
      const reg = audioRegistry[stationId];

      if (reg && reg.url && (reg.sourceType === `device` || reg.sourceType === `folder`)) {
        startHtml5Audio(station, reg, myToken);
      } else {
        startTtsNarration(station, myToken);
      }
    }

    function startHtml5Audio(station, reg, myToken) {
      if (!sharedAudioEl) {
        sharedAudioEl = new Audio();
      }
      currentEngine = `html5`;
      sharedAudioEl.src = reg.url;
      sharedAudioEl.playbackRate = appState.playbackRate;

      sharedAudioEl.onloadedmetadata = function () {
        if (myToken !== playbackToken) return;
        const totEl = document.getElementById(`dock-time-total`);
        if (totEl && isFinite(sharedAudioEl.duration)) {
          totEl.textContent = formatTimeSec(sharedAudioEl.duration);
        }
      };

      sharedAudioEl.ontimeupdate = function () {
        if (myToken !== playbackToken || !sharedAudioEl) return;
        const dur = isFinite(sharedAudioEl.duration) && sharedAudioEl.duration > 0 ? sharedAudioEl.duration : 1;
        const cur = sharedAudioEl.currentTime || 0;
        const curEl = document.getElementById(`dock-time-current`);
        const totEl = document.getElementById(`dock-time-total`);
        const progEl = document.getElementById(`dock-progress`);
        if (curEl) curEl.textContent = formatTimeSec(cur);
        if (totEl && isFinite(sharedAudioEl.duration)) totEl.textContent = formatTimeSec(sharedAudioEl.duration);
        if (progEl) progEl.value = String(Math.min(100, Math.round((cur / dur) * 100)));
      };

      sharedAudioEl.onended = function () {
        if (myToken !== playbackToken) return;
        isPlaying = false;
        updateAudioUiState(`הסתיים הניגון`);
      };

      sharedAudioEl.onerror = function () {
        if (myToken !== playbackToken) return;
        // Fallback smoothly to Web Speech if folder file failed during playback
                startTtsNarration(station, myToken);
      };

      const playPromise = sharedAudioEl.play();
      isPlaying = true;
      updateAudioUiState(`מנגן קובץ מקומי`);
      if (playPromise && typeof playPromise.catch === `function`) {
        playPromise.catch(function () {
          if (myToken !== playbackToken) return;
          isPlaying = false;
          updateAudioUiState(`לחצו נגן להפעלה`);
        });
      }
    }

    function startTtsNarration(station, myToken) {
      if (!(`speechSynthesis` in window) || typeof SpeechSynthesisUtterance === `undefined`) {
        isPlaying = false;
        currentEngine = `none`;
        updateAudioUiState(`הקריינות הקולית אינה נתמכת בדפדפן זה — קראו את התסריט למטה`);
        return;
      }

      const fullText = `${station.title}. ${station.script.join(` `)}`;
      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.lang = `he-IL`;
      utterance.rate = appState.playbackRate;

      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const heVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(`he`));
      if (heVoice) {
        utterance.voice = heVoice;
      }

      currentEngine = `tts`;
      isPlaying = true;
      ttsElapsedSec = 0;
      ttsTotalSec = Math.max(45, Math.round((fullText.split(/\s+/).length / 2.2) / appState.playbackRate));

      const totEl = document.getElementById(`dock-time-total`);
      if (totEl) totEl.textContent = formatTimeSec(ttsTotalSec);

      utterance.onend = function () {
        if (myToken !== playbackToken) return;
        stopAllAudio();
        updateAudioUiState(`הקראת התחנה הסתיימה`);
      };

      utterance.onerror = function () {
        if (myToken !== playbackToken) return;
        isPlaying = false;
        if (ttsInterval) {
          clearInterval(ttsInterval);
          ttsInterval = null;
        }
        updateAudioUiState(`שגיאה בקריינות דפדפן — ניתן לטעון MP3 או לקרוא את התסריט`);
      };

      try {
        window.speechSynthesis.speak(utterance);
        updateAudioUiState(`מקריא בעברית (Web Speech)`);
        ttsInterval = setInterval(function () {
          if (myToken !== playbackToken || !isPlaying) return;
          ttsElapsedSec = Math.min(ttsTotalSec, ttsElapsedSec + 1);
          const curEl = document.getElementById(`dock-time-current`);
          const progEl = document.getElementById(`dock-progress`);
          if (curEl) curEl.textContent = formatTimeSec(ttsElapsedSec);
          if (progEl && ttsTotalSec > 0) {
            progEl.value = String(Math.min(100, Math.round((ttsElapsedSec / ttsTotalSec) * 100)));
          }
        }, 1000);
      } catch (e) {
        isPlaying = false;
        updateAudioUiState(`לא ניתן להפעיל קריינות בדפדפן זה`);
      }
    }

    function togglePlayActiveStation() {
      const station = STATIONS[appState.activeStationId];
      if (!station) return;

      if (isPlaying) {
        if (currentEngine === `html5` && sharedAudioEl) {
          sharedAudioEl.pause();
          isPlaying = false;
          updateAudioUiState(`מושהה`);
          return;
        }
        // Web Speech pause/resume is unreliable on mobile iOS/Android, so stop cleanly
        stopAllAudio();
        return;
      }

      if (currentEngine === `html5` && sharedAudioEl && sharedAudioEl.src && sharedAudioEl.paused && sharedAudioEl.currentTime > 0) {
        sharedAudioEl.playbackRate = appState.playbackRate;
        sharedAudioEl.play().catch(function () {});
        isPlaying = true;
        updateAudioUiState(`מנגן קובץ מקומי`);
        return;
      }

      playStation(appState.activeStationId);
    }

    function handleSeekInput(val) {
      const pct = Number(val) / 100;
      if (currentEngine === `html5` && sharedAudioEl && isFinite(sharedAudioEl.duration) && sharedAudioEl.duration > 0) {
        sharedAudioEl.currentTime = pct * sharedAudioEl.duration;
      }
    }

    function cyclePlaybackRate() {
      const rates = [0.85, 1.0, 1.15, 1.3];
      const idx = rates.indexOf(appState.playbackRate);
      appState.playbackRate = rates[(idx + 1) % rates.length];
      if (sharedAudioEl) {
        sharedAudioEl.playbackRate = appState.playbackRate;
      }
      const rateBtn = document.getElementById(`dock-rate-btn`);
      if (rateBtn) rateBtn.textContent = `${appState.playbackRate.toFixed(2).replace(/\.00$/, `.0`)}x`;
      persistState();
    }

    function updateAudioUiState(statusMessage) {
      const dockPlayBtn = document.getElementById(`dock-play-btn`);
      const stationPlayBtn = document.getElementById(`station-play-btn`);
      const dockStateEl = document.getElementById(`dock-state-label`);
      const dockTitleEl = document.getElementById(`dock-title`);
      const dockSourceEl = document.getElementById(`dock-source-label`);
      const stationStatusEl = document.getElementById(`station-audio-status`);

      const station = STATIONS[appState.activeStationId];
      const reg = audioRegistry[appState.activeStationId];
      const srcLabel = reg ? reg.label : `קריינות מובנית (Web Speech)`;

      const ICON_PLAY = `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true" focusable="false"><path d="M7 4.5v15l13-7.5z"/></svg>`, ICON_PAUSE = `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true" focusable="false"><rect x="5.5" y="4.5" width="4.5" height="15" rx="1"/><rect x="14" y="4.5" width="4.5" height="15" rx="1"/></svg>`, ICON_STOP = `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true" focusable="false"><rect x="5.5" y="5.5" width="13" height="13" rx="1.5"/></svg>`;
      if (dockPlayBtn) { dockPlayBtn.innerHTML = isPlaying ? (currentEngine === `html5` ? ICON_PAUSE : ICON_STOP) : ICON_PLAY; dockPlayBtn.setAttribute(`aria-label`, isPlaying ? (currentEngine === `html5` ? `השהה` : `עצור`) : `נגן`); }
      if (stationPlayBtn) { stationPlayBtn.innerHTML = isPlaying ? (currentEngine === `html5` ? ICON_PAUSE : ICON_STOP) : ICON_PLAY; stationPlayBtn.setAttribute(`aria-label`, isPlaying ? (currentEngine === `html5` ? `השהה שמע` : `עצור שמע`) : `נגן שמע`); }
      if (dockStateEl && statusMessage) dockStateEl.textContent = statusMessage;
      if (dockTitleEl && station) dockTitleEl.textContent = `${station.code}. ${station.title}`;
      if (dockSourceEl) dockSourceEl.textContent = srcLabel;
      if (stationStatusEl && station) {
        stationStatusEl.textContent = `${srcLabel} · קובץ מיועד: ⁦${station.audioFile}⁩`;
      }

      if (!isPlaying && currentEngine === `none`) {
        const curEl = document.getElementById(`dock-time-current`);
        const progEl = document.getElementById(`dock-progress`);
        if (curEl) curEl.textContent = `00:00`;
        if (progEl) progEl.value = `0`;
      }
    }

    // =========================================================================
    // AUTO-DISCOVERY OF LOCAL audio/ FOLDER & DEVICE FILE UPLOAD
    // =========================================================================
    function registerFolderAudio() {
      STATIONS.forEach(function (st) {
        if (st.audioFile) audioRegistry[st.id] = { url: `audio/${st.audioFile}`, sourceType: `folder`, label: `הקלטה` };
      });
      updateAudioCounters();
    }

    function skipAudio(sec) {
      if (currentEngine === `html5` && sharedAudioEl && isFinite(sharedAudioEl.duration)) {
        sharedAudioEl.currentTime = Math.max(0, Math.min(sharedAudioEl.duration, sharedAudioEl.currentTime + sec));
      }
    }

    function normalizeFilename(name) {
      return String(name || ``)
        .toLowerCase()
        .replace(/['"`]/g, ``)
        .replace(/\.[^.]+$/, ``)
        .trim();
    }

    function matchStationByAudioName(filename) {
      const clean = normalizeFilename(filename);
      for (let i = 0; i < STATIONS.length; i++) {
        const st = STATIONS[i];
        const stem = normalizeFilename(st.audioFile);
        if (clean === stem || clean.includes(stem)) return st.id;
        for (let k = 0; k < st.matchKeywords.length; k++) {
          const kw = st.matchKeywords[k].toLowerCase();
          if (clean.includes(kw)) return st.id;
        }
      }
      return -1;
    }

    function handleAudioFilesSelected(fileList) {
      if (!fileList || fileList.length === 0) return;
      let matched = 0;
      const unmatchedNames = [];

      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];
        const stationId = matchStationByAudioName(file.name);
        if (stationId >= 0) {
          const objUrl = URL.createObjectURL(file);
          audioRegistry[stationId] = {
            url: objUrl,
            sourceType: `device`,
            label: `קובץ מהמכשיר (${file.name})`
          };
          matched += 1;
        } else {
          unmatchedNames.push(file.name);
        }
      }

      // If single audio file selected with unrecognized name, attach to active station
      if (fileList.length === 1 && matched === 0) {
        const file = fileList[0];
        const objUrl = URL.createObjectURL(file);
        audioRegistry[appState.activeStationId] = {
          url: objUrl,
          sourceType: `device`,
          label: `קובץ מהמכשיר (${file.name})`
        };
        matched = 1;
        unmatchedNames.length = 0;
      }

      const fb = document.getElementById(`media-feedback`);
      if (fb) {
        fb.textContent = unmatchedNames.length > 0
          ? `שויכו ${matched} קובצי שמע לתחנות. לא זוהו אוטומטית: ${unmatchedNames.join(`, `)}.`
          : `נטענו ושויכו בהצלחה ${matched} קובצי שמע מהמכשיר.`;
      }

      updateAudioCounters();
      renderStationDirectory();
      updateAudioUiState(`נטענו קובצי שמע מהמכשיר`);
    }

    function handleImageFilesSelected(fileList) {
      if (!fileList || fileList.length === 0) return;
      let matched = 0;
      const names = STATIONS.flatMap((s) => s.images.map((im) => im.src));
      for (const file of fileList) {
        const stem = normalizeFilename(file.name);
        const hit = names.find((n) => normalizeFilename(n) === stem);
        if (hit) { imageRegistry[hit] = URL.createObjectURL(file); matched += 1; }
      }
      const fb = document.getElementById(`media-feedback`);
      if (fb) fb.textContent = `נטענו ${matched} תמונות מהמכשיר ושויכו לתחנות לפי שם הקובץ.`;
      renderStationVisual(STATIONS[appState.activeStationId]);
    }

    function updateAudioCounters() {
      let mp3Count = 0;
      for (let i = 0; i < STATIONS.length; i++) {
        const reg = audioRegistry[STATIONS[i].id];
        if (reg && (reg.sourceType === `folder` || reg.sourceType === `device`)) {
          mp3Count += 1;
        }
      }
      const el = document.getElementById(`audio-loaded-counter`);
      if (el) {
        el.textContent = mp3Count > 0 ? `${mp3Count} / ${STATIONS.length} MP3` : `קריינות מובנית`;
      }
    }

    // =========================================================================
    // DRAWINGS AND IMAGE GALLERY
    // =========================================================================
    let imageIndex = 0;
    let imageStation = -1;

    function genericDrawing() {
      return `<svg viewBox="0 0 640 360" class="svg-fallback" aria-hidden="true"><rect width="640" height="360" fill="var(--surface-container-low)"/>
        <rect x="16" y="16" width="608" height="328" fill="none" stroke="var(--outline-variant)"/>
        <g fill="var(--surface-paper)" stroke="var(--outline)" stroke-width="2"><rect x="170" y="140" width="300" height="160"/>
        <path d="M155 140 L320 70 L485 140 Z"/><path d="M290 300 V230 A30 30 0 0 1 350 230 V300"/>
        <rect x="200" y="170" width="50" height="70"/><rect x="390" y="170" width="50" height="70"/></g>
        <line x1="80" y1="300" x2="560" y2="300" stroke="var(--outline)" stroke-width="2"/></svg>`;
    }

    const imgPath = (src) => (/^https?:/.test(src) ? src : `images/${src}`);
    function imageUrl(im) { return imageRegistry[im.src] || imgPath(im.src); }
    function captionOf(station, im) {
      if (!im) return station.caption;
      return (im.caption || station.caption) + (im.credit ? ` · צילום: ${im.credit}` : ``);
    }

    function renderStationVisual(station) {
      const imgEl = document.getElementById(`station-photo`);
      const svgEl = document.getElementById(`station-svg-fallback`);
      const badgeEl = document.getElementById(`visual-source-badge`);
      const capEl = document.getElementById(`visual-caption-text`);
      if (imageStation !== station.id) { imageStation = station.id; imageIndex = 0; }
      const list = station.images;
      const im = list[imageIndex];
      const many = list.length > 1;

      capEl.textContent = captionOf(station, im);
      svgEl.innerHTML = station.drawing || genericDrawing();
      document.getElementById(`gal-prev`).hidden = !many;
      document.getElementById(`gal-next`).hidden = !many;
      const count = document.getElementById(`gal-count`);
      count.hidden = !many;
      count.textContent = `${imageIndex + 1} / ${list.length}`;
      const thumbs = document.getElementById(`gal-thumbs`);
      thumbs.hidden = !many;
      thumbs.innerHTML = many ? list.map((t, i) => `<button type="button" class="${i === imageIndex ? `is-active` : ``}" onclick="showImage(${i})" aria-label="תמונה ${i + 1}"><img src="${escapeHtml(imageUrl(t))}" alt=""></button>`).join(``) : ``;
      const dl = document.getElementById(`gal-download`);
      const ds = (im && im.downloads) || [];
      dl.hidden = !ds.length;
      dl.innerHTML = ds.length ? `<span>להורדה ולהדפסה:</span> ` + ds.map((d) => `<a href="${escapeHtml(d.src)}" download target="_blank" rel="noopener">${escapeHtml(d.label)}</a>`).join(` · `) : ``;

      imgEl.style.display = `none`;
      svgEl.style.display = `block`;
      badgeEl.textContent = `איור`;
      imgEl.onload = imgEl.onerror = null;
      if (!im) { imgEl.removeAttribute(`src`); return; }
      imgEl.onload = function () {
        imgEl.style.display = `block`;
        svgEl.style.display = `none`;
        imgEl.style.objectFit = imgEl.naturalHeight > imgEl.naturalWidth ? `contain` : `cover`;
        badgeEl.textContent = imageRegistry[im.src] ? `תמונה מהמכשיר` : `צילום`;
      };
      imgEl.alt = captionOf(station, im);
      imgEl.src = imageUrl(im);
    }

    function showImage(i) {
      const station = STATIONS[appState.activeStationId];
      const n = station.images.length;
      if (!n) return;
      imageIndex = (i + n) % n;
      renderStationVisual(station);
    }
    function stepImage(delta) { showImage(imageIndex + delta); }

    function openZoom() {
      const station = STATIONS[appState.activeStationId];
      const im = station.images[imageIndex];
      if (!im) return;
      document.getElementById(`zoom-img`).src = imageUrl(im);
      document.getElementById(`zoom-caption`).textContent = captionOf(station, im);
      document.getElementById(`zoom-layer`).hidden = false;
    }
    function closeZoom() { document.getElementById(`zoom-layer`).hidden = true; }

    // =========================================================================
    // ACTIVE STATION RENDERING & NAVIGATION
    // =========================================================================
    function selectStation(stationId, autoPlay) {
      if (stationId < 0 || stationId >= STATIONS.length) return;
      const changed = appState.activeStationId !== stationId;

      // Always cut any running audio cleanly when switching tracks
      if (changed || autoPlay) {
        stopAllAudio();
      }

      appState.activeStationId = stationId;
      persistState();
      renderAll();

      if (autoPlay) {
        playStation(stationId);
      }
    }

    function stepStation(delta) {
      const next = appState.activeStationId + delta;
      if (next >= 0 && next < STATIONS.length) {
        const wasPlaying = isPlaying;
        selectStation(next, wasPlaying);
      }
    }

    function toggleStationCompleted() {
      const id = appState.activeStationId;
      const idx = appState.completedStations.indexOf(id);
      if (idx >= 0) {
        appState.completedStations.splice(idx, 1);
      } else {
        appState.completedStations.push(id);
      }
      persistState();
      renderProgressCounter();
      renderStepper();
      renderMarkDoneBtn();
      renderStationDirectory();
      renderMap();
    }

    function toggleScriptFontSize() {
      appState.largeScript = !appState.largeScript;
      persistState();
      const bodyEl = document.getElementById(`active-station-script`);
      const btnEl = document.getElementById(`font-size-btn`);
      if (bodyEl) bodyEl.classList.toggle(`is-large`, appState.largeScript);
      if (btnEl) btnEl.textContent = appState.largeScript ? `כתב רגיל` : `הגדל כתב`;
    }

    function setMobileView(view) {
      appState.mobileView = view;
      const views = [`guide`, `map`, `list`];
      for (let i = 0; i < views.length; i++) {
        const v = views[i];
        const btn = document.getElementById(`tab-btn-${v}`);
        const panel = document.getElementById(`panel-${v}`);
        if (btn) btn.setAttribute(`aria-selected`, v === view ? `true` : `false`);
        if (panel) panel.classList.toggle(`panel-section-hidden-mobile`, v !== view);
      }
    }

    function renderProgressCounter() {
      const el = document.getElementById(`progress-counter`);
      if (el) {
        el.textContent = `${appState.completedStations.length} / ${STATIONS.length} תחנות`;
      }
    }

    function renderMarkDoneBtn() {
      const btn = document.getElementById(`mark-done-btn`);
      if (!btn) return;
      const done = appState.completedStations.includes(appState.activeStationId);
      btn.textContent = done ? `הושלמה ✓` : `סמן כהושלמה`;
      btn.className = done ? `btn btn-done btn-compact` : `btn btn-secondary btn-compact`;
    }

    function renderStepper() {
      const container = document.getElementById(`station-stepper`);
      if (!container) return;
      container.innerHTML = STATIONS.map(function (st) {
        const isActive = st.id === appState.activeStationId;
        const isDone = appState.completedStations.includes(st.id);
        const cls = `step-chip${isActive ? ` is-active` : ``}${isDone ? ` is-done` : ``}`;
        return `<button type="button" class="${cls}" onclick="selectStation(${st.id}, false)">${st.code}. ${escapeHtml(st.shortLabel)}</button>`;
      }).join(``);
    }

    function renderActiveStation() {
      const station = STATIONS[appState.activeStationId];
      if (!station) return;

      const kickerEl = document.getElementById(`active-station-kicker`);
      const titleEl = document.getElementById(`active-station-title`);
      const metaEl = document.getElementById(`active-station-meta`);
      const scriptEl = document.getElementById(`active-station-script`);
      const archEl = document.getElementById(`active-arch-list`);
      const winterEl = document.getElementById(`active-winter-list`);
      const prevBtn = document.getElementById(`prev-station-btn`);
      const nextBtn = document.getElementById(`next-station-btn`);
      const audioHeadEl = document.getElementById(`station-audio-heading`);
      const fontBtnEl = document.getElementById(`font-size-btn`);

      if (kickerEl) kickerEl.textContent = station.intro ? `מבוא לסיור` : `תחנה ${station.code} מתוך ${NUMBERED}`;
      if (titleEl) titleEl.textContent = station.title;
      if (audioHeadEl) audioHeadEl.textContent = `האזנה לתחנה ${station.code}`;

      if (metaEl) {
        let gpsBadge = ``;
        if (currentGpsPos) {
          const dist = haversineMeters(currentGpsPos.lat, currentGpsPos.lng, station.lat, station.lng);
          gpsBadge = `<span class="meta-tag is-accent">מרחק ממיקומך: ${dist >= 1000 ? `${(dist / 1000).toFixed(2)} ק״מ` : `${dist} מ׳`}</span>`;
        }
        metaEl.innerHTML = `
          <span class="meta-tag">${escapeHtml(station.address)}</span>
          <span class="meta-tag">${escapeHtml(station.walkEstimate)}</span>
          ${station.durationLabel ? `<span class="meta-tag">${escapeHtml(station.durationLabel)}</span>` : ``}
          ${gpsBadge}
        `;
      }

      if (scriptEl) {
        scriptEl.classList.toggle(`is-large`, appState.largeScript);
        const paras = station.script.map((p) => `<p>${escapeHtml(p)}</p>`).join(``);
        const quote = station.quote ? `<blockquote class="script-quote">${escapeHtml(station.quote)}</blockquote>` : ``;
        scriptEl.innerHTML = paras + quote;
      }

      if (fontBtnEl) fontBtnEl.textContent = appState.largeScript ? `כתב רגיל` : `הגדל כתב`;
      if (archEl) archEl.innerHTML = station.archCues.map((c) => `<li>${escapeHtml(c)}</li>`).join(``);
      if (winterEl) winterEl.innerHTML = station.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join(``);
      if (prevBtn) prevBtn.disabled = station.id === 0;
      if (nextBtn) nextBtn.disabled = station.id === STATIONS.length - 1;

      renderStationVisual(station);
      renderMarkDoneBtn();
      updateAudioUiState();
    }

    function renderStationDirectory() {
      const listEl = document.getElementById(`station-directory`);
      if (!listEl) return;

      listEl.innerHTML = STATIONS.map(function (st) {
        const isActive = st.id === appState.activeStationId;
        const isDone = appState.completedStations.includes(st.id);
        const reg = audioRegistry[st.id];
        const hasMp3 = reg && (reg.sourceType === `folder` || reg.sourceType === `device`);
        const statusText = hasMp3 ? `MP3 נטען` : `Web Speech`;
        let distText = st.walkEstimate;
        if (currentGpsPos) {
          const d = haversineMeters(currentGpsPos.lat, currentGpsPos.lng, st.lat, st.lng);
          distText = `${d >= 1000 ? `${(d / 1000).toFixed(2)} ק״מ` : `${d} מ׳`} ממיקומך`;
        }
        return `
          <button type="button" class="station-row${isActive ? ` is-active` : ``}${isDone ? ` is-done` : ``}" onclick="selectStation(${st.id}, false)">
            <span class="station-num-badge">${isDone ? `✓` : st.code}</span>
            <span style="min-width:0;">
              <span class="station-row-title" style="display:block;">${escapeHtml(st.title)}</span>
              <span class="station-row-sub" style="display:block;">${escapeHtml(st.address)} · ${escapeHtml(distText)}</span>
            </span>
            <span class="station-row-status${hasMp3 ? ` has-file` : ``}">${statusText}</span>
          </button>
        `;
      }).join(``);
    }

    // =========================================================================
    // INTERACTIVE VECTOR MAP & GPS TRACKING (100% OFFLINE)
    // =========================================================================
    function toggleGhettoBoundary() {
      appState.showGhettoBorder = !appState.showGhettoBorder;
      const btn = document.getElementById(`toggle-ghetto-btn`);
      if (btn) btn.setAttribute(`aria-pressed`, String(appState.showGhettoBorder));
      persistState();
      renderMap();
    }

    function toggleWarmStops() {
      appState.showWarmStops = !appState.showWarmStops;
      const btn = document.getElementById(`toggle-warm-btn`);
      if (btn) btn.setAttribute(`aria-pressed`, String(appState.showWarmStops));
      persistState();
      renderMap();
    }

    function zoomMap(factor) {
      appState.mapZoom = Math.min(2.6, Math.max(1, appState.mapZoom * factor));
      renderMap();
    }

    function resetMapView() {
      appState.mapZoom = 1;
      appState.mapPanX = 0;
      appState.mapPanY = 0;
      renderMap();
    }

    function renderMap() {
      const svg = document.getElementById(`warsaw-map-svg`);
      if (!svg) return;

      const w = MAP_BOUNDS.width;
      const h = MAP_BOUNDS.height;
      const vw = w / appState.mapZoom;
      const vh = h / appState.mapZoom;
      let cx = w / 2;
      let cy = h / 2;

      if (appState.mapZoom > 1) {
        const active = STATIONS[appState.activeStationId];
        if (active) {
          const pt = projectCoord(active.lat, active.lng);
          cx = pt.x;
          cy = pt.y;
        }
      }

      const vx = Math.max(0, Math.min(w - vw, cx - vw / 2));
      const vy = Math.max(0, Math.min(h - vh, cy - vh / 2));
      svg.setAttribute(`viewBox`, `${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`);

      // Background parks (Krasiński Garden, Saxon Garden, Muranów Green)
      const parkPolys = (MAP.parks || []).map((pts) => ({ pts }));

      const parksMarkup = parkPolys.map((pk) => {
        const coords = pk.pts.map((ll) => {
          const p = projectCoord(ll[0], ll[1]);
          return `${p.x},${p.y}`;
        }).join(` `);
        return `<polygon points="${coords}" fill="var(--map-park)" stroke="var(--outline-variant)" stroke-width="0.8"/>`;
      }).join(``);

      // Streets
      const streetsMarkup = MAP_STREETS.map((st) => {
        const p1 = projectCoord(st.pts[0][0], st.pts[0][1]);
        const p2 = projectCoord(st.pts[1][0], st.pts[1][1]);
        const mx = ((p1.x + p2.x) / 2).toFixed(1);
        const my = ((p1.y + p2.y) / 2).toFixed(1);
        return `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="var(--map-street)" stroke-width="5" stroke-linecap="round"/>
                <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="var(--outline-variant)" stroke-width="1"/>
                <text x="${mx}" y="${Number(my) - 5}" font-size="8.5" fill="var(--on-surface-variant)" text-anchor="middle" font-family="Rubik, sans-serif">${escapeHtml(st.name)}</text>`;
      }).join(``);

      // Ghetto Border Overlays
      let ghettoMarkup = ``;
      if (appState.showGhettoBorder) {
        const toPoly = (arr) => arr.map((ll) => {
          const p = projectCoord(ll[0], ll[1]);
          return `${p.x},${p.y}`;
        }).join(` `);
        ghettoMarkup = GHETTO_AREAS.map((area) => `<polygon points="${toPoly(area)}" fill="var(--tertiary)" fill-opacity="0.07" stroke="var(--tertiary)" stroke-width="1.8" stroke-dasharray="6 4"/>`).join(``);
      }

      // Walking Route Polyline (Stations 1..7)
      const numberedStations = STATIONS.filter((s) => !s.intro);
      const routePts = numberedStations.map((s) => {
        const p = projectCoord(s.lat, s.lng);
        return `${p.x},${p.y}`;
      }).join(` `);

      // Warm-up Stops
      let warmMarkup = ``;
      if (appState.showWarmStops) {
        warmMarkup = WARM_STOPS.map((wStop) => {
          const p = projectCoord(wStop.lat, wStop.lng);
          return `<g>
            <rect x="${p.x - 5}" y="${p.y - 5}" width="10" height="10" rx="2" fill="var(--secondary)" stroke="var(--surface-paper)" stroke-width="1.5"/>
            <title>${escapeHtml(wStop.label)}</title>
          </g>`;
        }).join(``);
      }

      // Station Markers (1..7)
      const markersMarkup = numberedStations.map((st) => {
        const p = projectCoord(st.lat, st.lng);
        const isActive = st.id === appState.activeStationId;
        const isDone = appState.completedStations.includes(st.id);
        const fillCol = isActive ? `var(--tertiary)` : (isDone ? `var(--secondary)` : `var(--primary)`);
        const radius = isActive ? 14 : 11;
        return `<g class="map-station-group" role="button" tabindex="0" aria-label="${escapeHtml(st.title)}" onclick="selectStation(${st.id}, false)">
          ${isActive ? `<circle cx="${p.x}" cy="${p.y}" r="20" fill="var(--tertiary)" opacity="0.18"/>` : ``}
          <circle class="map-station-circle" cx="${p.x}" cy="${p.y}" r="${radius}" fill="${fillCol}" stroke="var(--surface-paper)" stroke-width="2"/>
          <text x="${p.x}" y="${p.y + 4}" font-size="11" font-weight="700" fill="var(--on-primary)" text-anchor="middle" font-family="Rubik, sans-serif">${st.code}</text>
          <text x="${p.x}" y="${p.y - radius - 5}" font-size="10" font-weight="${isActive ? `700` : `500`}" fill="var(--on-surface)" stroke="#fff" stroke-width="3" paint-order="stroke" text-anchor="middle" font-family="Rubik, sans-serif">${escapeHtml(st.shortLabel)}</text>
        </g>`;
      }).join(``);

      // Live GPS User Dot
      let gpsMarkup = ``;
      if (currentGpsPos) {
        const gp = projectCoord(currentGpsPos.lat, currentGpsPos.lng);
        gpsMarkup = `<g>
          <circle cx="${gp.x}" cy="${gp.y}" r="16" fill="var(--gps-halo)"/>
          <circle cx="${gp.x}" cy="${gp.y}" r="6.5" fill="var(--gps-live)" stroke="var(--surface-paper)" stroke-width="2"/>
        </g>`;
      }

      svg.innerHTML = `
        <rect x="0" y="0" width="${w}" height="${h}" fill="var(--surface-container-low)"/>
        ${tilesMarkup(vx, vy, vw, vh)}
        <rect x="0" y="0" width="${w}" height="${h}" fill="#fff" opacity="0.12"/>
        ${parksMarkup}
        ${streetsMarkup}
        ${ghettoMarkup}
        <polyline points="${routePts}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-dasharray="6 4"/>
        ${warmMarkup}
        ${markersMarkup}
        ${gpsMarkup}
        <text x="${vx + vw - 4}" y="${vy + vh - 4}" font-size="${(8 / appState.mapZoom).toFixed(1)}" fill="#333" text-anchor="end" font-family="Rubik, sans-serif" stroke="#fff" stroke-width="${(2.5 / appState.mapZoom).toFixed(1)}" paint-order="stroke">© OpenStreetMap contributors</text>
        <text x="${w - 18}" y="24" font-size="9.5" font-weight="600" fill="var(--on-surface-variant)" text-anchor="end" font-family="Rubik, sans-serif">${escapeHtml(MAP.label || `צפון ↑`)}</text>
      `;
    }

    function toggleGpsTracking() {
      if (gpsActive) {
        stopGpsTracking();
      } else {
        startGpsTracking();
      }
    }

    function startGpsTracking() {
      const btn = document.getElementById(`gps-toggle-btn`);
      const readout = document.getElementById(`gps-readout`);
      if (!(`geolocation` in navigator)) {
        if (readout) readout.textContent = `הדפדפן אינו תומך ב־GPS. השתמשו בכפתור "הדמיית צעד GPS" לבדיקת המסלול.`;
        return;
      }

      gpsActive = true;
      if (btn) btn.textContent = `כבה GPS`;
      if (readout) readout.textContent = `מאתר לוויינים ומיקום…`;

      gpsWatchId = navigator.geolocation.watchPosition(
        function (pos) {
          currentGpsPos = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: Math.round(pos.coords.accuracy || 0),
            simulated: false
          };
          updateGpsReadout();
        },
        function () {
          if (readout) {
            readout.textContent = `לא התקבלה הרשאת מיקום או קליטת GPS. ניתן לבדוק עם "הדמיית צעד GPS".`;
          }
          gpsActive = false;
          if (btn) btn.textContent = `הפעל GPS`;
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 }
      );
    }

    function stopGpsTracking() {
      if (gpsWatchId !== null && `geolocation` in navigator) {
        navigator.geolocation.clearWatch(gpsWatchId);
        gpsWatchId = null;
      }
      gpsActive = false;
      const btn = document.getElementById(`gps-toggle-btn`);
      const readout = document.getElementById(`gps-readout`);
      if (btn) btn.textContent = `הפעל GPS`;
      if (readout) readout.textContent = `GPS כבוי.`;
    }

    function simulateNextGpsPosition() {
      simStepIndex = FIRST + ((simStepIndex + 1 - FIRST) % NUMBERED);
      const target = STATIONS[simStepIndex];
      currentGpsPos = {
        lat: target.lat + 0.00025,
        lng: target.lng - 0.0002,
        accuracy: 12,
        simulated: true
      };
      updateGpsReadout();
    }

    function getNearestStation() {
      if (!currentGpsPos) return null;
      let best = null;
      let bestDist = Infinity;
      for (let i = FIRST; i < STATIONS.length; i++) {
        const st = STATIONS[i];
        const d = haversineMeters(currentGpsPos.lat, currentGpsPos.lng, st.lat, st.lng);
        if (d < bestDist) {
          bestDist = d;
          best = { station: st, dist: d };
        }
      }
      return best;
    }

    function jumpToNearestStation() {
      const nearest = getNearestStation();
      if (nearest) {
        selectStation(nearest.station.id, false);
      }
    }

    function updateGpsReadout() {
      const nearest = getNearestStation();
      const readout = document.getElementById(`gps-readout`);
      const stripStat = document.getElementById(`nearest-gps-stat`);
      const jumpBtn = document.getElementById(`jump-nearest-btn`);

      if (!nearest || !currentGpsPos) return;

      const distLabel = nearest.dist >= 1000 ? `${(nearest.dist / 1000).toFixed(2)} ק״מ` : `${nearest.dist} מ׳`;
      const modeTag = currentGpsPos.simulated ? `הדמיה` : `GPS חי (±${currentGpsPos.accuracy} מ׳)`;

      if (readout) {
        readout.textContent = `${modeTag} · התחנה הקרובה: ${nearest.station.code}. ${nearest.station.shortLabel} (${distLabel})`;
      }
      if (stripStat) {
        stripStat.textContent = `${distLabel} לתחנה ${nearest.station.code}`;
      }
      if (jumpBtn) {
        jumpBtn.disabled = false;
      }

      renderActiveStation();
      renderStationDirectory();
      renderMap();
    }

    // =========================================================================
    // ONLINE / OFFLINE STATUS INDICATOR
    // =========================================================================
    let offlineReady = false;
    function updateOnlineStatus() {
      const pill = document.getElementById(`connection-pill`);
      const txt = document.getElementById(`connection-text`);
      if (!pill || !txt) return;
      const online = navigator.onLine;
      pill.className = `status-pill ${online ? `is-online` : `is-offline`}`;
      txt.textContent = (online ? `מקוון` : `לא מקוון`) + (offlineReady ? ` · שמור לאופליין ✓` : ` · טרם נשמר לאופליין`);
    }

    async function setupOffline() {
      if (!(`serviceWorker` in navigator) || !(`caches` in window)) return;
      try {
        await navigator.serviceWorker.register(`../sw.js`, { scope: `../` });
        const name = `tour-${TOUR.id}-v${TOUR.version}`;
        const media = STATIONS.filter((s) => s.audioFile).map((s) => `audio/${s.audioFile}`)
          .concat(STATIONS.flatMap((s) => s.images.map((im) => imgPath(im.src))));
        const pages = [`./`, `index.html`, `tour.js`, `../engine/engine.js`, `../engine/style.css`, `../`, `../index.html`, `../tours.js`];
        const cache = await caches.open(name);
        await Promise.all(pages.map((u) => cache.add(new Request(u, { cache: `reload` })).catch(() => {})));
        let missing = 0;
        for (const u of media) {
          if (await cache.match(u)) continue;
          try { await cache.add(new Request(u, { cache: `reload` })); } catch (err) {
            if (/^audio\//.test(u)) continue; // קבצי קול עדיין לא קיימים: לא חוסמים את מצב ״נשמר״
            try { const r = await fetch(u, { mode: `no-cors` }); if (r.type === `opaque`) { await cache.put(u, r); continue; } } catch (e2) {}
            missing += 1;
          }
        }
        offlineReady = missing === 0;
        if (offlineReady) {
          for (const k of await caches.keys()) {
            if (k !== name && k.startsWith(`tour-${TOUR.id}-v`)) await caches.delete(k);
          }
        }
        updateOnlineStatus();
      } catch (err) {}
    }

    // =========================================================================
    // RENDER & INIT
    // =========================================================================
    function renderAll() {
      renderProgressCounter();
      renderStepper();
      renderActiveStation();
      renderStationDirectory();
      renderMap();
      const rateBtn = document.getElementById(`dock-rate-btn`);
      if (rateBtn) rateBtn.textContent = `${appState.playbackRate.toFixed(2).replace(/\.00$/, `.0`)}x`;
    }

    function fillPage() {
      document.title = TOUR.pageTitle || TOUR.title;
      document.querySelectorAll(`[data-t]`).forEach((el) => {
        el.innerHTML = el.dataset.t.split(`.`).reduce((o, k) => (o || {})[k], TOUR) || ``;
      });
      const facts = document.getElementById(`facts-strip`);
      facts.innerHTML = (TOUR.facts || []).map((f) => `<div class="strip-stat"><div class="strip-stat-label">${f.label}</div><div class="strip-stat-value"><span style="font-size:.9rem">${f.value}</span></div></div>`).join(``);
      facts.hidden = !(TOUR.facts || []).length;
      if (!(TOUR.facts || []).length) facts.style.display = `none`;
      const notice = document.getElementById(`tour-notice`);
      notice.innerHTML = TOUR.notice || ``;
      notice.hidden = !TOUR.notice;
      document.getElementById(`toggle-ghetto-btn`).hidden = !GHETTO_AREAS.length;
      document.getElementById(`toggle-warm-btn`).hidden = !WARM_STOPS.length;
      document.getElementById(`file-names`).innerHTML = STATIONS.map((s) => `<li>${escapeHtml(s.title)}: ${[s.audioFile].concat(s.images.map((i) => i.src)).filter(Boolean).map((n) => `<code>${escapeHtml(n)}</code>`).join(`, `)}</li>`).join(``);
    }

    async function initApp() {
      fillPage();
      updateOnlineStatus();
      window.addEventListener(`online`, updateOnlineStatus);
      window.addEventListener(`offline`, updateOnlineStatus);

      await loadPersistedState();
      setMobileView(appState.mobileView);

      const ghettoBtn = document.getElementById(`toggle-ghetto-btn`);
      const warmBtn = document.getElementById(`toggle-warm-btn`);
      if (ghettoBtn) ghettoBtn.setAttribute(`aria-pressed`, String(appState.showGhettoBorder));
      if (warmBtn) warmBtn.setAttribute(`aria-pressed`, String(appState.showWarmStops));

      registerFolderAudio();
      renderAll();
      setupOffline();
    }

    document.addEventListener(`DOMContentLoaded`, initApp);
  