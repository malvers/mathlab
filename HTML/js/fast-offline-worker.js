/* fast-offline-worker.js - a small service-worker helper for Doc's apps: the app opens from its own cache within a few
   seconds when the network HANGS or fails, and still shows the newest version whenever the network answers in time.
   Doc, 20.12.2026 (Altea): "DocWeather startet nicht" - Spanish ISPs drop Cloudflare's IPs during LaLiga matches, so a
   *.pages.dev app got no answer at all; plain network-first waited for that answer for a minute or more.
   "mach den Service Worker mit schnellem Offline-Fallback"

   Use it from an app's sw.js (the path is relative to sw.js; it must also resolve on the app's own origin):
       importScripts('../js/fast-offline-worker.js');
       fastOfflineWorker({ cache: 'docapp-v2', prefix: 'docapp-', shell: ['./', 'index.html', ...] });

   Strategy (same-origin GET requests only; other origins - weather API, maps, fonts CDNs - are not touched):
   - pages and code (navigations, folders, .html .js .mjs .css .json .webmanifest): network first, but after `timeout`
     ms (default 3000) the cached copy is served; the network request keeps running in the background and refreshes the
     cache when it answers late. A network error falls back at once. HTML and its code stay of the same version.
   - everything else (fonts, icons, images): stale-while-revalidate - the cached copy at once, refreshed in the background.
   - libraries and fonts from public CDNs (`cdn`, default: Google Fonts, cdnjs, jsDelivr, unpkg): from the cache at
     once, refreshed in the background; not cached yet and no answer within `timeout`: an error, so a render-blocking
     <script>/<link> in the head cannot hold the page (the request goes on and is stored for the next open). Absolute
     CDN addresses in `shell` are precached.
   - once the network failed or timed out, the next file requests (the page's CSS and JS right after the cached HTML)
     go to the cache straight away for `downFor` ms (default 30000) instead of waiting another `timeout` each; any
     answer from the network ends that. Pages themselves always try the network first.
   - install precaches `shell` (each file on its own, one missing file does not stop the install) and takes over at once;
     activate deletes the app's older caches (names starting with `prefix`). Bump `cache` with each change of sw.js.
   - never touched: other origins (Supabase, APIs, maps), requests with an Authorization header, range requests (audio),
     the local server's own endpoints (/__live/, /__briefing/, ...), and nothing at all on Doc's own dev server
     (localhost:8765, the tailnet *.ts.net), so live reload sees every change there. Responses marked no-store or
     private are not stored.
   No dependencies, no page-side code. */
(function () {
    'use strict';

    self.fastOfflineWorker = function (opt) {
        const CACHE = opt.cache;
        const PREFIX = opt.prefix || '';
        const SHELL = (opt.shell || []).map(u => new URL(u, self.location).href);
        const TIMEOUT = opt.timeout || 3000;           // wait this long for the network, then the cache
        const HARD = opt.hardTimeout || 30000;         // a background request that hangs longer is aborted
        const DOWN_FOR = opt.downFor || 30000;         // after a failure the cache answers first for this long
        const FRESH = opt.fresh || /(\/|\.(html?|m?js|css|json|webmanifest))$/i;
        const CDN = opt.cdn || /^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com)$/;
        const ORIGIN = self.location.origin;
        let downUntil = 0;                            // the app's own server failed or hung recently

        const sleep = ms => new Promise(r => setTimeout(r, ms));

        // a response that came through a redirect cannot answer a navigation from the cache (Chrome rejects it), so it
        // is stored as a plain copy; partial and error responses are not stored, opaque ones only from a CDN
        async function store(key, res) {
            const cdn = new URL(key).origin !== ORIGIN;
            if (!res || res.status === 206) return;
            if (!(res.ok && (res.type === 'basic' || (cdn && res.type === 'cors')) || (cdn && res.type === 'opaque'))) return;
            if (/no-store|private/i.test(res.headers.get('cache-control') || '')) return;
            const copy = res.redirected
                ? new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers })
                : res;
            const c = await caches.open(CACHE);
            await c.put(key, copy);
        }

        // pages are stored without their query (?place=...), so there is one copy per page, not one per link
        function keyOf(req) {
            const u = new URL(req.url);
            u.hash = '';
            if (req.mode === 'navigate') u.search = '';
            return u.href;
        }

        // only this app's own cache (on docalvers.de several apps share the origin)
        async function fromCache(req, exact) {
            const c = await caches.open(CACHE), o = { ignoreVary: true };
            let hit = await c.match(keyOf(req), o) || (!exact && await c.match(req.url, Object.assign({ ignoreSearch: true }, o)));
            if (!hit && req.mode === 'navigate') {
                // an unknown page of the app: its start page (the shell's first own page, usually "./")
                for (const u of SHELL) {
                    const url = new URL(u);
                    if (url.origin === ORIGIN && FRESH.test(url.pathname)) { hit = await c.match(u, o); if (hit) break; }
                }
            }
            return hit || null;
        }

        // the network request; it stores a good answer and keeps the worker alive until it is stored
        function fromNetwork(event, req) {
            const ctl = new AbortController();
            const t = setTimeout(() => ctl.abort(), HARD);
            let stored = Promise.resolve();
            const own = new URL(req.url).origin === ORIGIN;
            const net = fetch(req, { signal: ctl.signal }).then(res => {
                if (own) downUntil = 0;
                stored = store(keyOf(req), res.clone()).catch(() => { });
                return res;
            }, err => {
                if (own) downUntil = Date.now() + DOWN_FOR;
                throw err;
            }).finally(() => clearTimeout(t));
            event.waitUntil(net.then(() => stored, () => { }));
            return net;
        }

        async function networkFirst(event, req) {
            const net = fromNetwork(event, req);
            // a page always gets its chance at the network (so the first open after an outage is fresh); its files
            // follow the page: from the cache at once if the page itself just came from the cache
            if (req.mode !== 'navigate' && Date.now() < downUntil) {
                const hit = await fromCache(req);
                if (hit) return hit;
            }
            const first = await Promise.race([
                net.then(res => ({ res }), err => ({ err })),
                sleep(TIMEOUT).then(() => ({ late: true })),
            ]);
            if (first.res && first.res.status < 500) return first.res;
            if (first.late) downUntil = Date.now() + DOWN_FOR;
            const hit = await fromCache(req);
            if (hit) return hit;
            if (first.res) return first.res;   // a server error and nothing cached: show the server's answer
            return net;                        // nothing cached: wait for the network after all (or its error)
        }

        async function staleWhileRevalidate(event, req) {
            const hit = await fromCache(req);
            if (hit) {
                if (Date.now() >= downUntil) fromNetwork(event, req).catch(() => { });
                return hit;
            }
            return fromNetwork(event, req);
        }

        // a CDN file: the cached copy at once (refreshed in the background); else the network, but at most `timeout` ms
        async function cdnFirst(event, req) {
            const hit = await fromCache(req, true);
            const net = fromNetwork(event, req);
            if (hit) { net.catch(() => { }); return hit; }
            const first = await Promise.race([net.then(res => ({ res }), () => ({})), sleep(TIMEOUT).then(() => ({}))]);
            return first.res || Response.error();
        }

        self.addEventListener('install', e => {
            e.waitUntil(caches.open(CACHE)
                .then(() => Promise.all(SHELL.map(u => fetch(new Request(u, { cache: 'reload' }))
                    .then(res => store(u, res)).catch(() => { }))))
                .then(() => self.skipWaiting()));
        });

        self.addEventListener('activate', e => {
            e.waitUntil(caches.keys()
                .then(keys => Promise.all(keys.filter(k => PREFIX && k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
                .then(() => self.clients.claim()));
        });

        const DEV = self.location.port === '8765' || /\.ts\.net$/.test(self.location.hostname);

        self.addEventListener('fetch', e => {
            const req = e.request;
            if (DEV || req.method !== 'GET' || req.headers.has('range') || req.headers.has('authorization')) return;
            const url = new URL(req.url);
            if (url.origin !== ORIGIN) {
                if (url.protocol === 'https:' && CDN.test(url.hostname)) e.respondWith(cdnFirst(e, req));
                return;
            }
            if (url.pathname.startsWith('/__')) return;
            if (req.mode === 'navigate' || FRESH.test(url.pathname)) e.respondWith(networkFirst(e, req));
            else e.respondWith(staleWhileRevalidate(e, req));
        });
    };
})();
