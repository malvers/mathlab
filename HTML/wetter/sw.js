/* DocWetter service worker. The strategy lives in the shared helper js/fast-offline-worker.js: pages and code network
   first, but after 3 s from the cache (the network request goes on and refreshes the cache when it answers late), a
   network error falls back at once; fonts and icons from the cache, refreshed in the background. So the app opens in a
   few seconds when the network hangs (Spain blocks Cloudflare's IPs during LaLiga matches, Doc 20.12.2026), offline in
   the plane, and a new version is still there on the next open.
   Forecast and place requests (other origins) are not touched: the page keeps the last good forecast itself.
   Paths are relative to this file; "../svp/", "../js/" and "../img/" also resolve on the app's own origin, where this
   file sits at the root (tools/wetter_pages.py keeps those folders beside it). */
importScripts('../js/fast-offline-worker.js');

const WX = ['clear-day', 'clear-night', 'partly-cloudy-day', 'partly-cloudy-night', 'overcast-day', 'overcast-night', 'overcast',
    'fog-day', 'fog-night', 'drizzle', 'rain', 'partly-cloudy-day-rain', 'partly-cloudy-night-rain', 'sleet', 'snow',
    'partly-cloudy-day-snow', 'partly-cloudy-night-snow', 'thunderstorms-day-rain', 'thunderstorms-night-rain'];
const ICONS = '../img/meteocons/';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', '../svp/svp-tokens.css', '../js/wetter-daten.js',
    'fonts/orbitron-500.ttf', 'fonts/orbitron-700.ttf', 'icons/tab-icon-v2.svg', 'icons/tab-icon-32-v2.png', 'icons/app-192-v2.png']
    .concat(['sunrise', 'sunset', 'raindrop', 'uv-index'].map(n => ICONS + n + '.svg'),
        WX.map(n => ICONS + n + '.svg'), WX.map(n => ICONS + 'anim/' + n + '.svg'));

fastOfflineWorker({ cache: 'docwetter-v3', prefix: 'docwetter-', shell: SHELL, timeout: 3000 });
