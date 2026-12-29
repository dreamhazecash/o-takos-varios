// Guarda el juego en el teléfono para que abra sin internet.
// Con internet trae siempre la versión nueva; si no hay o está muy lento, abre la guardada.
const CAJA = 'o-takos', JUEGO = './', ICONO = 'icono.png';
const pide = x => new Request(x, { cache: 'no-cache' });
const guarda = async r => { if (r.ok) await (await caches.open(CAJA)).put(JUEGO, r.clone()); return r; };
const abre = async red => { const c = await caches.match(JUEGO); return c ? Promise.race([red.then(r => r.ok ? r : c, () => c), new Promise(s => setTimeout(() => s(c), 3500))]) : red; };

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CAJA).then(c => c.addAll([pide(JUEGO), pide(ICONO)]))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url), aqui = new URL(JUEGO, self.location); if (q.method !== 'GET' || u.origin !== aqui.origin) return;
  if (q.mode === 'navigate' && (u.pathname === aqui.pathname || u.pathname === aqui.pathname + 'index.html')) { const red = fetch(pide(JUEGO)).then(guarda); e.waitUntil(red.catch(() => { })); e.respondWith(abre(red)); }
  else if (u.pathname === aqui.pathname + ICONO) e.respondWith(caches.match(ICONO).then(r => r || fetch(q)));
});
