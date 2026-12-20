/* DocDo service worker (Doc, 20.12.2026: "ja, auch in DocDo, DocCal und Tagebuch"). The strategy lives in the shared
   helper js/fast-offline-worker.js: the app's own pages and code network first, but after 3 s from the cache (a late
   answer still refreshes it), a network error falls back at once; icons from the cache, refreshed in the background.
   So the app opens in a few seconds when the network hangs (Spain blocks Cloudflare's IPs during LaLiga matches) or is
   gone. The tasks themselves (Supabase, another origin) and the login are never touched or cached here;
   the page's font and drag library (CDN) are kept so that no hanging <script> holds it.
   Paths are relative to this file; "../svp/" and "../js/" also resolve on the app's own origin, where this file sits at
   the root (tools/todo_pages.py keeps those folders beside it). */
importScripts('../js/fast-offline-worker.js');

const SHELL = ['./', 'index.html', 'manifest.webmanifest', '../svp/svp-tokens.css', '../svp/svp-gate.js', '../svp/svp-auth.js',
    '../js/natur-bild.js', '../js/solita-listen.js', '../svp/qrcode.min.js',
    'icons/tab-icon.svg', 'icons/tab-icon-32.png', 'icons/app-192.png', 'icons/apple-touch-icon.png',
    // the page's libraries from CDNs, exactly as index.html names them (a hanging <script> in the head would hold the page)
    'https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&family=Raleway:wght@400;600&display=swap',
    'https://cdnjs.cloudflare.com/ajax/libs/Sortable/1.15.6/Sortable.min.js'];

fastOfflineWorker({ cache: 'docdo-v1', prefix: 'docdo-', shell: SHELL, timeout: 3000 });
