// מנהל שמירה לאופליין לעמוד הראשי של ירושלים. כל סיור נשמר כיחידה אחת: דפים, תמונות וקול (אם קיים).
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const abs = (u, base) => new URL(u, base || location.href).href;
  const FONT_CSS = (document.querySelector('link[href*="fonts.googleapis"]') || {}).href;
  const BASE_FILES = () => ['./', 'index.html', 'tours.js'].map((u) => abs(u))
    .concat((typeof TOURS !== "undefined" ? TOURS : []).map((t) => t.cover).filter((c) => c && !/^https?:/.test(c)).map((c) => abs(c)));

  async function fontFiles() {
    if (!FONT_CSS) return [];
    try {
      const css = await (await fetch(FONT_CSS)).text();
      return [FONT_CSS].concat([...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]));
    } catch (e) { return [FONT_CSS]; }
  }
  async function pageImages(url) {
    try {
      const html = await (await fetch(url)).text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      return [...doc.querySelectorAll('img[src]')].map((i) => abs(i.getAttribute('src'), url));
    } catch (e) { return []; }
  }

  // יחידות: כל אחת מחזירה {cache, required:[...], optional:[...]}
  async function tourUnit(t) {
    const base = abs(t.folder + '/');
    const txt = await (await fetch(base + 'tour.js', { cache: 'no-cache' })).text();
    const TOUR = new Function(txt + ';return TOUR')();
    const imgs = TOUR.stations.flatMap((s) => (s.images || []).map((im) => /^https?:/.test(im.src) ? im.src : abs('images/' + im.src, base)));
    const audio = TOUR.stations.filter((s) => s.audio).map((s) => abs('audio/' + s.audio, base));
    const pages = [base, base + 'index.html', base + 'tour.js', abs('engine/engine.js'), abs('engine/style.css')];
    return { cache: `tour-${TOUR.id}-v${TOUR.version}`, required: [...new Set(pages.concat(BASE_FILES(), imgs, await fontFiles()))], optional: audio };
  }
  // דף בודד (חשיפה, סיור אזורי, מדריך): הדף, התמונות, הסקריפטים, הגופנים והקול (אם קיים)
  async function pageAssets(url) {
    try {
      const doc = new DOMParser().parseFromString(await (await fetch(url, { cache: 'no-cache' })).text(), 'text/html');
      const pick = (sel, attr) => [...doc.querySelectorAll(sel)].map((e) => e.getAttribute(attr)).filter((v) => v && !/^(data:|#|mailto:)/.test(v)).map((v) => abs(v, url));
      const audio = pick('audio[src], audio source[src]', 'src');
      const files = [].concat(pick('img[src]', 'src'), pick('script[src]', 'src'), pick('link[rel~="stylesheet"][href]', 'href'));
      return { files: files.filter((f) => !audio.includes(f)), audio };
    } catch (e) { return { files: [], audio: [] }; }
  }
  async function pageUnit(t) {
    const idx = t.url ? abs(t.url) : abs(t.folder + '/index.html');
    const a = await pageAssets(idx);
    const ver = t.version || 1;
    const id = (t.url || t.folder).replace(/[^\w-]+/g, '_');
    return { cache: `unit-page-${id}-v${ver}`, required: [...new Set([idx, idx.replace(/index\.html$/, '')].concat(BASE_FILES(), a.files, await fontFiles()))], optional: a.audio };
  }
  async function libraryUnit(folder) {
    const idx = abs((folder || 'library') + '/index.html');
    const doc = new DOMParser().parseFromString(await (await fetch(idx)).text(), 'text/html');
    const pages = [idx].concat([...doc.querySelectorAll('a[href$=".html"]')].map((a) => abs(a.getAttribute('href'), idx)));
    const imgs = (await Promise.all(pages.map(pageImages))).flat();
    return { cache: 'unit-' + (folder || 'library') + '-v1', required: [...new Set(pages.concat(BASE_FILES(), imgs, await fontFiles()))], optional: [] };
  }
  async function mapUnit() {
    const m = abs('map/');
    return { cache: 'unit-map-v1', required: [m, m + 'index.html', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js'].concat(BASE_FILES(), await fontFiles()), optional: [] };
  }
  function unitsFromTours() {
    const out = [];
    (typeof TOURS !== "undefined" ? TOURS : []).forEach((t) => {
      const id = (t.url || t.folder).replace(/[^\w-]+/g, '_');
      if (t.kind === 'audio') out.push({ id: t.folder, title: t.title, note: 'סיור קולי: דפים, תמונות וקול', build: () => tourUnit(t) });
      else if (t.kind === 'summary') out.push({ id: t.folder, title: t.title, note: 'כולל את כל המאמרים, הקומיקס ורשימת האתרים', build: () => libraryUnit(t.folder) });
      else if (t.folder === 'map') out.push({ id: 'map', title: t.title, note: 'הדף נשמר. אריחי המפה עצמם דורשים חיבור', build: mapUnit });
      else if (t.kind === 'intro' || t.kind === 'guide') out.push({ id, title: t.title, note: t.group === 'region' ? 'סיור אזורי: דף, תמונות, מצפנים וסיפורים (המפה דורשת חיבור)' : 'דף, תמונות וקול (אם קיים)', build: () => pageUnit(t) });
    });
    return out;
  }

  async function putOne(cache, url, optional) {
    if (await cache.match(url)) return 'ok';
    try {
      const r = await fetch(url, { cache: 'reload' });
      if (r.ok) { await cache.put(url, r); return 'ok'; }
      if (optional && r.status === 404) return 'skip';
      return 'fail';
    } catch (e) {
      if (optional) return 'skip';
      try { const r = await fetch(url, { mode: 'no-cors' }); if (r.type === 'opaque') { await cache.put(url, r); return 'ok'; } } catch (e2) {}
      return 'fail';
    }
  }
  async function saveUnit(u, onProgress) {
    const spec = await u.build();
    const cache = await caches.open(spec.cache);
    const jobs = spec.required.map((x) => [x, false]).concat(spec.optional.map((x) => [x, true]));
    let done = 0, fail = 0, q = jobs.slice();
    const worker = async () => { for (let j; (j = q.shift());) { const r = await putOne(cache, j[0], j[1]); if (r === 'fail') fail++; onProgress(++done, jobs.length); } };
    await Promise.all([worker(), worker(), worker(), worker()]);
    if (!fail) { await cache.put('__ok', new Response(String(Date.now()))); localStorage.setItem('off:' + u.id, spec.cache); }
    return { fail, spec };
  }
  async function isSaved(u) {
    try { const n = localStorage.getItem('off:' + u.id); return !!(n && await caches.has(n) && await (await caches.open(n)).match('__ok')); } catch (e) { return false; }
  }
  async function removeUnit(u) {
    try { const n = localStorage.getItem('off:' + u.id); if (n) await caches.delete(n); localStorage.removeItem('off:' + u.id); } catch (e) {}
  }

  function render() {
    if (!('serviceWorker' in navigator) || !('caches' in window)) return;
    const units = unitsFromTours();
    const host = document.createElement('section');
    host.id = 'off';
    host.innerHTML = `<style>
#off{max-width:56rem;margin:1.5rem auto 3rem;background:#faf6ea;border-radius:16px;border-right:8px solid #c98a2b;padding:1.2rem 1.4rem}
#off h2{margin:.1rem 0 .3rem;font-size:1.4rem}#off p{margin:.3rem 0;color:#544e40}
#off label{display:flex;gap:.7rem;align-items:flex-start;padding:.55rem 0;border-top:1px solid #ddd2b6;cursor:pointer}
#off input{width:20px;height:20px;margin-top:.2rem;accent-color:#8c3b24}#off .n{flex:1}#off .n b{display:block}#off .n small{color:#6d6552}
#off .st{font-size:.85rem;white-space:nowrap;color:#6d6552}#off .st.ok{color:#2f6b3a;font-weight:700}
#off .bar{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.9rem}
#off button{font:inherit;min-height:44px;padding:.4rem 1rem;border-radius:999px;border:1px solid #8c3b24;background:#fff;color:#8c3b24;cursor:pointer}
#off button.pri{background:#8c3b24;color:#fff}#off button:disabled{opacity:.5}
</style><h2>לקחת לדרך: שמירה לאופליין</h2>
<p>סמנו מה לשמור בטלפון. כל סיור נשמר כיחידה אחת, כולל הדפים והתמונות שלו (וקבצי הקול כשיהיו). מומלץ לשמור בבית, עם וויי־פיי.</p>
<div id="offList"></div>
<div class="bar"><button id="offAll">סימון הכול</button><button id="offGo" class="pri">שמירה לאופליין</button><button id="offDel">מחיקת הנבחרים מהמכשיר</button></div>
<p id="offMsg" aria-live="polite"></p>`;
    (document.querySelector('main') || document.body).appendChild(host);
    const list = $('#offList', host);
    list.innerHTML = units.map((u) => `<label><input type="checkbox" data-id="${u.id}"><span class="n"><b>${u.title}</b><small>${u.note}</small></span><span class="st" data-st="${u.id}">בודק…</span></label>`).join('');
    const st = (id, txt, ok) => { const e = $(`[data-st="${id}"]`, host); e.textContent = txt; e.className = 'st' + (ok ? ' ok' : ''); };
    const refresh = async () => { for (const u of units) { const s = await isSaved(u); st(u.id, s ? 'נשמר ✓' : 'לא נשמר', s); } };
    const checked = () => units.filter((u) => $(`input[data-id="${u.id}"]`, host).checked);
    refresh();
    $('#offAll', host).onclick = () => { const all = units.every((u) => $(`input[data-id="${u.id}"]`, host).checked); units.forEach((u) => { $(`input[data-id="${u.id}"]`, host).checked = !all; }); };
    $('#offGo', host).onclick = async (ev) => {
      const sel = checked(), msg = $('#offMsg', host), btn = ev.target;
      if (!sel.length) { msg.textContent = 'לא סומן דבר.'; return; }
      btn.disabled = true; msg.textContent = '';
      try { await navigator.serviceWorker.register('sw.js', { scope: './' }); await navigator.serviceWorker.ready; if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
      let bad = 0;
      for (const u of sel) {
        try { const r = await saveUnit(u, (d, n) => st(u.id, `שומר ${d}/${n}`)); bad += r.fail; st(u.id, r.fail ? `חסרים ${r.fail} קבצים` : 'נשמר ✓', !r.fail); }
        catch (e) { bad++; st(u.id, 'נכשל, נסו שוב'); }
      }
      let usage = '';
      try { const e = await navigator.storage.estimate(); usage = ` נפח בשימוש: כ־${Math.round(e.usage / 1048576)} MB.`; } catch (e) {}
      msg.textContent = (bad ? 'חלק מהקבצים לא ירדו. בדקו חיבור ונסו שוב.' : 'הכול נשמר. אפשר לנתק את האינטרנט ולבדוק.') + usage;
      btn.disabled = false;
    };
    $('#offDel', host).onclick = async () => { for (const u of checked()) await removeUnit(u); await refresh(); $('#offMsg', host).textContent = 'נמחק מהמכשיר.'; };
  }
  window.addEventListener('load', render);
})();
