/* DocWetter service worker: network first for the app's own files, the cache only when there is no connection,
   so a new version is there on the next open and the app still opens offline (in the plane, abroad without data).
   Forecast and place requests (other origins) are not touched: the page keeps the last good forecast itself.
   Paths are relative to this file; "../svp/", "../js/" and "../img/" also resolve on the app's own origin, where this
   file sits at the root (tools/wetter_pages.py keeps those folders beside it). */
const CACHE = 'docwetter-v1';
const WX = ['clear-day', 'clear-night', 'partly-cloudy-day', 'partly-cloudy-night', 'overcast-day', 'overcast-night', 'overcast',
    'fog-day', 'fog-night', 'drizzle', 'rain', 'partly-cloudy-day-rain', 'partly-cloudy-night-rain', 'sleet', 'snow',
    'partly-cloudy-day-snow', 'partly-cloudy-night-snow', 'thunderstorms-day-rain', 'thunderstorms-night-rain'];
const ICONS = '../img/meteocons/';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', '../svp/svp-tokens.css', '../js/wetter-daten.js',
    'fonts/orbitron-500.ttf', 'fonts/orbitron-700.ttf', 'icons/tab-icon.svg', 'icons/tab-icon-32.png', 'icons/app-192.png']
    .concat(['sunrise', 'sunset', 'raindrop', 'uv-index'].map(n => ICONS + n + '.svg'),
        WX.map(n => ICONS + n + '.svg'), WX.map(n => ICONS + 'anim/' + n + '.svg'));

self.addEventListener('install', e => {
    // one missing file must not stop the install: each is added on its own
    e.waitUntil(caches.open(CACHE)
        .then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => { }))))
        .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
    e.waitUntil(caches.keys()
        .then(keys => Promise.all(keys.filter(k => k.startsWith('docwetter-') && k !== CACHE).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
    const req = e.request;
    if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
    e.respondWith(fetch(req)
        .then(res => {
            if (res.ok && res.type === 'basic') {
                const copy = res.clone();
                caches.open(CACHE).then(c => c.put(req, copy));
            }
            return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true })
            .then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
