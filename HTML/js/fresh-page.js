/* fresh-page.js - an installed web app that lives for days picks up a newer version of itself.
   Why (DocDo, 02.01.2027): Android keeps an installed app (a PWA) in memory; opening it again only brings the old page
   back to the front - no navigation, so neither the service worker nor the server is asked, and a new deploy is not seen
   until the app is swiped away. This helper asks for the page again whenever the app comes back to the foreground and
   reloads it once the page on the server differs from the one it started with - but only while the app says it is idle
   (nothing being edited, dragged, saved, dictated or chosen), else at the next return.

   Use it from the page (after the app's own code, with its idle test):
       <script src="../js/fresh-page.js"></script>
       freshPage({ idle: () => !editing && !saving });
   Options: idle (default: always), url (default: this page), delay (ms after the start before the first copy is read,
   default 4000 - it should not compete with the app's own first requests), always (true: also in a normal browser tab).

   Only in the installed app (display-mode standalone) unless `always`: a browser tab is reloaded by hand, and on the
   shared site every deploy changes a page's head. Never on Doc's own dev server (localhost:8765, the tailnet *.ts.net),
   where live reload does it. The page is read through the service worker like any request (network first), so a copy
   read while the network hangs is the cached one - the next return compares again. No dependencies. */
(function () {
    'use strict';

    window.freshPage = function (opt) {
        opt = opt || {};
        const idle = opt.idle || (() => true);
        const url = opt.url || location.pathname;
        const DEV = location.port === '8765' || /\.ts\.net$/.test(location.hostname);
        const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
        if (DEV || !(opt.always || standalone()) || !window.crypto || !crypto.subtle) return null;

        let first = null;      // digest of the page as it was when the app started
        let asking = false;

        async function digest() {
            const res = await fetch(url, { cache: 'no-store', credentials: 'same-origin' });
            if (!res.ok) return null;
            const h = await crypto.subtle.digest('SHA-256', await res.arrayBuffer());
            return Array.from(new Uint8Array(h), b => b.toString(16).padStart(2, '0')).join('');
        }
        async function check() {
            if (asking || document.hidden) return;
            asking = true;
            try {
                const now = await digest().catch(() => null);
                if (!now) return;
                if (!first) { first = now; return; }
                if (now !== first && !document.hidden && idle()) location.reload();
            } finally {
                asking = false;
            }
        }
        setTimeout(check, typeof opt.delay === 'number' ? opt.delay : 4000);
        document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
        return { check };
    };
})();
