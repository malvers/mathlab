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
   - once the network failed or timed out, the next file requests (the page's CSS and JS right after the cached HTML)
     go to the cache straight away for `downFor` ms (default 30000) instead of waiting another `timeout` each; any
     answer from the network ends that. Pages themselves always try the network first.
   - install precaches `shell` (each file on its own, one missing file does not stop the install) and takes over at once;
     activate deletes the app's older caches (names starting with `prefix`). Bump `cache` with each change of sw.js.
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
        let downUntil = 0;                            // the network failed or hung recently

        const sleep = ms => new Promise(r => setTimeout(r, ms));

        // a response that came through a redirect cannot answer a navigation from the cache (Chrome rejects it), so it
        // is stored as a plain copy; opaque, partial and error responses are not stored at all
        async function store(key, res) {
            if (!res || !res.ok || res.type !== 'basic' || res.status === 206) return;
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

        async function fromCache(req) {
            const o = { ignoreVary: true };
            let hit = await caches.match(keyOf(req), o) || await caches.match(req.url, Object.assign({ ignoreSearch: true }, o));
            if (!hit && req.mode === 'navigate') {
                // an unknown page of the app: its start page (the shell's first entry, usually "./")
                for (const u of SHELL) { if (FRESH.test(new URL(u).pathname)) { hit = await caches.match(u, o); if (hit) break; } }
            }
            return hit || null;
        }

        // the network request; it stores a good answer and keeps the worker alive until it is stored
        function fromNetwork(event, req) {
            const ctl = new AbortController();
            const t = setTimeout(() => ctl.abort(), HARD);
            let stored = Promise.resolve();
            const net = fetch(req, { signal: ctl.signal }).then(res => {
                downUntil = 0;
                stored = store(keyOf(req), res.clone()).catch(() => { });
                return res;
            }, err => {
                downUntil = Date.now() + DOWN_FOR;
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

        self.addEventListener('fetch', e => {
            const req = e.request;
            if (req.method !== 'GET' || req.headers.has('range')) return;
            const url = new URL(req.url);
            if (url.origin !== self.location.origin) return;
            if (req.mode === 'navigate' || FRESH.test(url.pathname)) e.respondWith(networkFirst(e, req));
            else e.respondWith(staleWhileRevalidate(e, req));
        });
    };
})();
