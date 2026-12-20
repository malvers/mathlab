/* DocCal service worker (Doc, 20.12.2026: "ja, auch in DocDo, DocCal und Tagebuch"). The strategy lives in the shared
   helper js/fast-offline-worker.js: the app's own pages and code network first, but after 3 s from the cache (a late
   answer still refreshes it), a network error falls back at once; icons and photos from the cache, refreshed in the
   background. So the calendar opens in a few seconds when the network hangs (Spain blocks Cloudflare's IPs during LaLiga
   matches) or is gone. The appointments (Supabase, another origin), the login and the forecast are never touched or
   cached here; the page's own "newer version" check still sees a new deploy as soon as the network answers.
   Paths are relative to this file; "../svp/", "../js/" and "../img/" also resolve on the app's own origin, where this
   file sits at the root (tools/kalender_pages.py keeps those folders beside it). */
importScripts('../js/fast-offline-worker.js');

const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'kalender-core.js', 'kalender-wetter.js', '../js/wetter-daten.js',
    '../svp/svp-tokens.css', '../svp/svp-natur.css', '../svp/svp-gate.js', '../svp/svp-auth.js',
    '../js/natur-bild.js', '../js/solita-listen.js', '../svp/qrcode.min.js',
    'icons/tab-icon.svg', 'icons/tab-icon-32.png', 'icons/app-192.png', 'icons/apple-touch-icon.png',
    // the page's fonts from Google, exactly as index.html names them (a hanging style sheet would hold the page)
    'https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&family=Raleway:wght@400;600&display=swap'];

fastOfflineWorker({ cache: 'doccal-v1', prefix: 'doccal-', shell: SHELL, timeout: 3000 });
