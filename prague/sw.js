// משותף לכל הסיורים. כל סיור שומר את קבציו במטמון משלו (ראו engine.js)
const SHELL = 'shell';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

async function handle(req) {
  const media = /\.(mp3|m4a|png|jpe?g|webp)$/i.test(new URL(req.url).pathname) || /fonts\.gstatic/.test(req.url);
  const range = req.headers.get('range');
  let res = media ? await caches.match(req.url) : undefined;
  if (!res) {
    try {
      res = await fetch(range ? req.url : req);
      // media is stored only by the tour page, per version
      if (!media && (res.status === 200 || res.type === 'opaque')) (await caches.open(SHELL)).put(req.url, res.clone());
    } catch (err) {
      res = await (await caches.open(SHELL)).match(req.url) || await caches.match(req.url);
      if (!res) return Response.error();
    }
  }
  if (!range || res.status !== 200) return res;
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  const start = m[1] ? Number(m[1]) : buf.byteLength - Number(m[2]);
  const end = m[1] && m[2] ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
    'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`,
    'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(handle(e.request)); });
