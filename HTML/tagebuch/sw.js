/* DocTagebuch service worker (Doc, 20.12.2026: "ja, auch in DocDo, DocCal und Tagebuch"). The strategy lives in the
   shared helper js/fast-offline-worker.js: the app's own pages, code and sayings network first, but after 3 s from the
   cache (a late answer still refreshes it), a network error falls back at once; pictures and icons from the cache,
   refreshed in the background. So the book opens in a few seconds when the network hangs (Spain blocks Cloudflare's IPs
   during LaLiga matches) or is gone. The entries (Supabase), photos (Google, with a token) and the login are never
   touched or cached here; music is fetched in ranges and passes by as well.
   Paths are relative to this file; tools/tagebuch_pages.py rewrites "../svp/", "../js/" and "../fonts/" for the app's own origin,
   where this file sits at the root. */
importScripts('../js/fast-offline-worker.js');

const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'sprueche.json', 'sprueche-tag.json', 'persoenlichkeiten.json',
    '../svp/svp-tokens.css', '../svp/svp-gate.js', '../svp/svp-auth.js', '../svp/gdw.json', '../svp/gdw-weisheiten.json',
    '../js/natur-bild.js', '../js/solita-listen.js', '../js/docdo-data.js',
    'img/boecklin-vita-somnium-breve.webp', 'img/sonne-holzschnitt.svg', 'img/mond-holzschnitt.svg', 'img/kamera-holzschnitt.svg',
    'icons/tab-icon.svg', 'icons/tab-icon-32.png', 'icons/grateful-app-192.png', 'icons/grateful-apple-touch-icon.png',
    // the book's fonts from the site itself (fonts/, no request to Google) and its libraries from CDNs, exactly as
    // index.html names them (without page-flip there is no book)
    '../fonts/orbitron.css', '../fonts/im-fell-english.css', '../fonts/caveat.css', '../fonts/caveat-brush.css',
    '../fonts/pinyon-script.css', '../fonts/great-vibes.css', '../fonts/petit-formal-script.css', '../fonts/cinzel.css',
    'https://cdn.jsdelivr.net/npm/page-flip@2.0.7/dist/js/page-flip.browser.js',
    'https://cdn.jsdelivr.net/npm/roughjs@4.6.6/bundled/rough.js'];

fastOfflineWorker({ cache: 'doctagebuch-v2', prefix: 'doctagebuch-', shell: SHELL, timeout: 3000 });
