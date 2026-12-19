// Keeps the trip page working without signal. The page itself is encrypted,
// so caching it is safe. The Helsinki page lives at helsinki/ & is cached under its own key.
// Live snow, weather & cams refresh whenever there is signal.
const CORE = 'lapland-core', PHOTOS = 'lapland-photos-1', FONTS = 'lapland-fonts';
const SHELL = ['./', 'helsinki/', 'helsinki/manifest.webmanifest', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'icon.svg',
  'live/data.json', 'live/cam1.jpg', 'live/cam2.jpg', 'live/cam3.jpg', 'live/cam4.jpg', 'live/cam5.jpg', 'live/cam6.jpg', 'live/cam7.jpg', 'live/cam8.jpg', 'live/cam9.jpg'];
const PHOTO_LIST = ["x/ailu-family-fun-1.jpg", "x/arctic-ice-floating-1.jpg", "x/arctic-ice-floating-2.jpg", "x/arctic-ice-floating-3.jpg", "x/arctic-ice-floating-4.jpg", "x/bistro-hullu-poro-1.jpg", "x/bowlcircus-1.jpg", "x/bowlcircus-2.jpg", "x/bowlcircus-3.jpg", "x/burger-king-1.jpg", "x/cafe-panorama-laavu-the-secr-1.jpg", "x/cafe-panorama-laavu-the-secr-2.jpg", "x/cafe-panorama-laavu-the-secr-3.jpg", "x/cafe-panorama-laavu-the-secr-4.jpg", "x/cafe-zero-1.jpg", "x/christmas-market-1.jpg", "x/christmas-market-2.jpg", "x/christmas-market-3.jpg", "x/cinema-levi-summit-1.jpg", "x/cinema-levi-summit-2.jpg", "x/classic-pizza-1.jpg", "x/coffee-house-1.jpg", "x/colorado-bar-grill-1.jpg", "x/fire-huts-kotas-1.jpg", "x/fire-huts-kotas-2.jpg", "x/fire-huts-kotas-3.jpg", "x/fire-huts-kotas-4.jpg", "x/gondola-restaurant-1.jpg", "x/gondola-restaurant-2.jpg", "x/grill-it-1.jpg", "x/hook-levi-1.jpg", "x/hook-levi-2.jpg", "x/hook-levi-3.jpg", "x/ice-fishing-1.jpg", "x/ice-fishing-2.jpg", "x/ice-fishing-3.jpg", "x/ice-karting-1.jpg", "x/ice-karting-2.jpg", "x/ice-karting-3.jpg", "x/ice-karting-4.jpg", "x/ice-skating-1.jpg", "x/ice-skating-2.jpg", "x/ice-swimming-saunas-1.jpg", "x/ice-swimming-saunas-2.jpg", "x/ice-swimming-saunas-3.jpg", "x/ice-swimming-saunas-4.jpg", "x/kafet-1.jpg", "x/kafet-2.jpg", "x/kafet-3.jpg", "x/kafet-4.jpg", "x/kekale-1.jpg", "x/king-crab-house-1.jpg", "x/lapland-hotel-sirkantahti-1.jpg", "x/leevilandia-family-park-1.jpg", "x/leevilandia-family-park-2.jpg", "x/leevilandia-family-park-3.jpg", "x/leevilandia-family-park-4.jpg", "x/levi-ski-school-1.jpg", "x/levi-ski-school-2.jpg", "x/levi-ski-school-3.jpg", "x/levi-ski-school-4.jpg", "x/mini-snowmobiles-for-kids-1.jpg", "x/mini-snowmobiles-for-kids-2.jpg", "x/mini-snowmobiles-for-kids-3.jpg", "x/northern-lights-ranch-1.jpg", "x/northern-lights-ranch-2.jpg", "x/northern-lights-ranch-3.jpg", "x/northern-lights-spotting-1.jpg", "x/northern-lights-spotting-2.jpg", "x/northern-lights-spotting-3.jpg", "x/northern-lights-spotting-4.jpg", "x/northern-lights-tour-1.jpg", "x/northern-lights-tour-2.jpg", "x/northern-lights-tour-3.jpg", "x/northern-lights-tour-4.jpg", "x/pancakehouse-1.jpg", "x/panorama-sky-bar-1.jpg", "x/panorama-sky-bar-2.jpg", "x/panorama-sky-bar-3.jpg", "x/panorama-sky-bar-4.jpg", "x/pihvipirtti-1.jpg", "x/pihvipirtti-2.jpg", "x/pizza-de-levi-1.jpg", "x/reindeer-manor-1.jpg", "x/reindeer-manor-2.jpg", "x/restaurant-ammila-1.jpg", "x/restaurant-ammila-2.jpg", "x/restaurant-asia-1.jpg", "x/restaurant-asia-2.jpg", "x/restaurant-palovartija-1.jpg", "x/restaurant-palovartija-2.jpg", "x/restaurant-panorama-1.jpg", "x/restaurant-panorama-2.jpg", "x/restaurant-panorama-3.jpg", "x/restaurant-panorama-4.jpg", "x/restaurant-tonttula-1.jpg", "x/restaurant-tonttula-2.jpg", "x/restaurant-tonttula-3.jpg", "x/restaurant-tonttula-4.jpg", "x/restaurant-tuikku-1.jpg", "x/restaurant-tuikku-2.jpg", "x/restaurant-tuikku-3.jpg", "x/ristorante-renna-1.jpg", "x/ristorante-renna-2.jpg", "x/samiland-1.jpg", "x/sammuntupa-reindeer-farm-caf-1.jpg", "x/sammuntupa-reindeer-farm-caf-2.jpg", "x/santa-s-cabin-1.jpg", "x/santa-s-cabin-2.jpg", "x/santa-s-cabin-3.jpg", "x/ski-bus-1.jpg", "x/ski-bus-2.jpg", "x/ski-bus-3.jpg", "x/sledging-1.jpg", "x/sledging-2.jpg", "x/snowshoe-walk-1.jpg", "x/snowshoe-walk-2.jpg", "x/snowshoe-walk-3.jpg", "x/snowshoe-walk-4.jpg", "x/spiella-cafe-and-restaurant-1.jpg", "x/spiella-cafe-and-restaurant-2.jpg", "x/spiella-cafe-and-restaurant-3.jpg", "x/spiella-cafe-and-restaurant-4.jpg", "x/stefan-s-steakhouse-1.jpg", "x/utsu-at-levin-iglut-1.jpg", "x/utsu-at-levin-iglut-2.jpg", "x/utsu-at-levin-iglut-3.jpg", "x/utsu-at-levin-iglut-4.jpg", "x/wanha-hullu-poro-1.jpg", "x/wanha-hullu-poro-2.jpg", "x/water-world-at-levi-hotel-sp-1.jpg", "x/water-world-at-levi-hotel-sp-2.jpg", "hx/hel-allas-1.jpg", "hx/hel-allas-2.jpg", "hx/hel-allas-3.jpg", "hx/hel-amosrex-1.jpg", "hx/hel-amosrex-2.jpg", "hx/hel-amosrex-3.jpg", "hx/hel-ateljee-1.jpg", "hx/hel-ateljee-2.jpg", "hx/hel-ateljee-3.jpg", "hx/hel-ateneum-1.jpg", "hx/hel-ateneum-2.jpg", "hx/hel-ateneum-3.jpg", "hx/hel-designmuseum-1.jpg", "hx/hel-designmuseum-2.jpg", "hx/hel-designmuseum-3.jpg", "hx/hel-fasaani-1.jpg", "hx/hel-hobobar-1.jpg", "hx/hel-hobobar-2.jpg", "hx/hel-hyvantuulen-1.jpg", "hx/hel-hyvantuulen-2.jpg", "hx/hel-kappeli-1.jpg", "hx/hel-kappeli-2.jpg", "hx/hel-kiasma-1.jpg", "hx/hel-kiasma-2.jpg", "hx/hel-kosmos-1.jpg", "hx/hel-kotiharju-1.jpg", "hx/hel-loyly-1.jpg", "hx/hel-lux-1.jpg", "hx/hel-lux-2.jpg", "hx/hel-lux-3.jpg", "hx/hel-nye-1.jpg", "hx/hel-nye-2.jpg", "hx/hel-oldmarket-1.jpg", "hx/hel-oldmarket-2.jpg", "hx/hel-olo-1.jpg", "hx/hel-oodi-1.jpg", "hx/hel-regatta-1.jpg", "hx/hel-regatta-2.jpg", "hx/hel-regatta-3.jpg", "hx/hel-savotta-1.jpg", "hx/hel-savotta-2.jpg", "hx/hel-seahorse-1.jpg", "hx/hel-seahorse-2.jpg", "hx/hel-skywheel-1.jpg", "hx/hel-strindberg-1.jpg", "hx/hel-strindberg-2.jpg", "hx/hel-suomenlinna-1.jpg", "hx/hel-suomenlinna-2.jpg", "hx/hel-suomenlinna-3.jpg", "hx/hel-temppeliaukio-1.jpg", "hx/hel-uspenski-1.jpg", "hx/hel-uusisauna-1.jpg", "hx/hel-uusisauna-2.jpg", "hx/hel-zetor-1.jpg"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CORE).then(c => Promise.allSettled(SHELL.map(u => c.add(new Request(u, { cache: 'reload' }))))).then(() => self.skipWaiting()));
});

// fetch the Explore photos quietly in the background so they show offline too. Never holds up the page:
// if the browser stops the helper part way through, the next visit carries on where it left off
let warming = false;
function warm() {
  if (warming) return; warming = true;
  caches.open(PHOTOS).then(async c => { for (const u of PHOTO_LIST) { try { if (!(await c.match(u))) await c.add(u) } catch (err) {} } }).catch(() => {}).finally(() => { warming = false });
}

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keep = [CORE, PHOTOS, FONTS];
    for (const k of await caches.keys()) if (k.startsWith('lapland-') && !keep.includes(k)) await caches.delete(k);
    await self.clients.claim();
  })());
  setTimeout(warm, 4000);
});

const timeout = (p, ms) => new Promise((res, rej) => { const t = setTimeout(() => rej(new Error('timeout')), ms); p.then(v => { clearTimeout(t); res(v) }, e => { clearTimeout(t); rej(e) }) });

// network first, falling back to the last saved copy
async function fresh(req, key, ms) {
  const c = await caches.open(CORE);
  const net = fetch(req).then(r => { if (r && r.ok) c.put(key, r.clone()); return r });
  try { return await timeout(net, ms) }
  catch (err) {
    const hit = await c.match(key, { ignoreSearch: true });
    if (hit) { net.catch(() => {}); return hit }
    return net;
  }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const scope = new URL(self.registration.scope);
  if (url.origin === scope.origin && url.pathname.startsWith(scope.pathname)) {
    const rel = url.pathname.slice(scope.pathname.length);
    const hel = rel === 'helsinki' || rel === 'helsinki/' || rel === 'helsinki/index.html';
    if (req.mode === 'navigate' || rel === '' || rel === 'index.html' || hel) { e.respondWith(fresh(req, rel.startsWith('helsinki') ? 'helsinki/' : './', 4000)); setTimeout(warm, 6000); return }
    if (rel.startsWith('x/') || rel.startsWith('hx/')) {
      e.respondWith(caches.open(PHOTOS).then(async c => (await c.match(rel)) || fetch(req).then(r => { if (r.ok) c.put(rel, r.clone()); return r })));
      return;
    }
    if (rel === 'sw.js') return;
    e.respondWith(fresh(req, rel, rel.startsWith('live/') ? 5000 : 4000));
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r }).catch(() => hit);
      return hit || net;
    }));
  }
});
