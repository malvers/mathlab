/* fresh-page.js - a page that stays open for hours or days picks up a newer version of itself.
   Why (DocDo, 02.01.2027): Android keeps an installed app (a PWA) in memory; opening it again only brings the old page
   back to the front - no navigation, so neither the service worker nor the server is asked, and a new deploy is not seen
   until the app is swiped away. The same in a browser tab left open on the Mac (Doc, 02.01.2027: "Ja, bitte auch im
   normalen Tab selbst aktualisieren"). This helper asks for the page again whenever it comes back (tab or app visible
   again, window focused again) and now and then while it is visible, and reloads it once the page on the server differs
   from the one it started with - only while the page says it is idle and nothing is being typed; else at the next return.

   Use it from the page (after the app's own code, with its idle test):
       <script src="../js/fresh-page.js"></script>
       freshPage({ idle: () => !editing && !saving });
   Options: idle (default: always), url (default: this page), delay (ms after the start before the first copy is read,
   default 4000 - it should not compete with the page's own first requests), every (ms between checks while the page is
   visible, default 300000; 0 = only on return), quiet (ms without a key or a tap before such a check may reload,
   default 60000 - on a return it reloads at once).

   - Compared is the page's text without what the site's deploy adds to its head (the link preview blocks
     <!-- OG:... --> ... <!-- OG:... END -->, tools/og-preview), so only a real change of the page counts.
   - Never while a text field, a text area or an edited text has the focus and holds text.
   - One reload per new version: the versions reloaded for are kept for the tab's session (sessionStorage), so a
     server that answers differently each time, or an old copy coming back, can cause no loop. A check that fails or
     hangs (8 s) changes nothing; checks never overlap.
   - Off on a local server (localhost, 127.0.0.1, the tailnet *.ts.net): serve.py reloads there on its own.
   The page is read through the service worker like any request (network first), so a copy read while the network
   hangs is the cached one - the next check compares again. No dependencies. */
(function () {
    'use strict';

    window.freshPage = function (opt) {
        opt = opt || {};
        const idle = opt.idle || (() => true);
        const url = opt.url || location.pathname;
        const DELAY = typeof opt.delay === 'number' ? opt.delay : 4000;
        const EVERY = typeof opt.every === 'number' ? opt.every : 300000;
        const QUIET = typeof opt.quiet === 'number' ? opt.quiet : 60000;
        const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || /\.ts\.net$/.test(location.hostname);
        if (LOCAL || !window.crypto || !crypto.subtle || !window.fetch) return null;

        const KEY = 'fresh-page:' + url;   // the versions this tab already reloaded for
        let first = null;                  // the page as it was when it started
        let asking = false, lastAsk = 0, lastInput = Date.now();

        const reloadedFor = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (e) { return []; } };
        function remember(v) {
            try { sessionStorage.setItem(KEY, JSON.stringify(reloadedFor().concat(v).slice(-5))); } catch (e) { }
        }
        // what the site's deploy puts into a page's head is not the page's own
        const own = text => text.replace(/\s*<!--\s*OG:([A-Z]+)\b[\s\S]*?<!--\s*OG:(?:\1\s+)?END\s*-->/g, '');
        async function digest() {
            const ctl = window.AbortController ? new AbortController() : null;
            const t = setTimeout(() => ctl && ctl.abort(), 8000);
            try {
                const res = await fetch(url, { cache: 'no-store', credentials: 'same-origin', signal: ctl && ctl.signal });
                if (!res.ok) return null;
                const bytes = new TextEncoder().encode(own(await res.text()));
                const h = await crypto.subtle.digest('SHA-256', bytes);
                return Array.from(new Uint8Array(h), b => b.toString(16).padStart(2, '0')).join('');
            } finally {
                clearTimeout(t);
            }
        }
        // something is being typed: a focused field with text in it, or an edited text
        function typing() {
            const a = document.activeElement;
            if (!a || a === document.body) return false;
            if (a.isContentEditable) return true;
            return (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA') && !!a.value && a.type !== 'checkbox' && a.type !== 'radio';
        }
        // back = the page came back (visible or focused again): reload at once; else only after QUIET ms without input
        async function check(back) {
            const now = Date.now();
            if (asking || document.hidden || now - lastAsk < (back ? 1500 : 5000)) return;
            asking = true;
            lastAsk = now;
            try {
                const v = await digest().catch(() => null);
                if (!v) return;
                if (!first) { first = v; return; }
                if (v === first || reloadedFor().includes(v)) return;
                if (document.hidden || typing() || !idle() || (!back && Date.now() - lastInput < QUIET)) return;   // next time
                remember(v);
                location.reload();
            } finally {
                asking = false;
            }
        }
        for (const t of ['pointerdown', 'keydown']) document.addEventListener(t, () => { lastInput = Date.now(); }, { capture: true, passive: true });
        setTimeout(() => check(false), DELAY);
        document.addEventListener('visibilitychange', () => { if (!document.hidden) check(true); });
        let focusT = 0;   // focus often comes together with visibilitychange: one check for both
        window.addEventListener('focus', () => { clearTimeout(focusT); focusT = setTimeout(() => check(true), 300); });
        if (EVERY > 0) setInterval(() => check(false), EVERY);
        return { check };
    };
})();
