/* Weather data shared by DocWetter (HTML/wetter/) and DocCal (HTML/kalender/): the Open-Meteo forecast (free, no key),
   the WMO weather codes as German words and as Meteocons icons, the days with their hours, one German sentence per day,
   the fixed places and a small per-place cache for offline use. Everything is on window.WetterDaten.

       <script src="../js/wetter-daten.js"></script>

   The icons live in ../img/meteocons/ (MIT, see its README) - found from this script's own address, so the same relative
   layout works in forloop and in the apps' Cloudflare mirrors (tools/wetter_pages.py, tools/kalender_pages.py).
   Data sources: Open-Meteo.com (CC BY 4.0, name it on the page), place names from BigDataCloud's key-free client endpoint. */
(function () {
    'use strict';
    if (window.WetterDaten) return;

    const me = document.currentScript;
    const ICONS = new URL('../img/meteocons/', me && me.src ? me.src : location.href).href;

    // the fixed places (rounded to 0.01 deg, about 1 km)
    const PLACES = [
        { id: 'altea', name: 'Altea', sub: 'Spanien', lat: 38.60, lon: -0.05 },
        { id: 'dresden', name: 'Dresden', sub: 'Deutschland', lat: 51.05, lon: 13.74 },
    ];

    const API = 'https://api.open-meteo.com/v1/forecast';
    const DAILY = 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,' +
        'wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,sunshine_duration,daylight_duration,sunrise,sunset,uv_index_max';
    const HOURLY = 'temperature_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,is_day';
    const CURRENT = 'temperature_2m,apparent_temperature,weather_code,is_day,wind_speed_10m,wind_gusts_10m,wind_direction_10m';
    const DAYS = 14;

    // WMO weather codes (as Open-Meteo uses them) -> German words
    const WMO = {
        0: 'klar', 1: 'überwiegend klar', 2: 'teils bewölkt', 3: 'bedeckt', 45: 'Nebel', 48: 'Reifnebel',
        51: 'leichter Niesel', 53: 'Niesel', 55: 'starker Niesel', 56: 'gefrierender Niesel', 57: 'gefrierender Niesel',
        61: 'leichter Regen', 63: 'Regen', 65: 'starker Regen', 66: 'gefrierender Regen', 67: 'gefrierender Regen',
        71: 'leichter Schneefall', 73: 'Schneefall', 75: 'starker Schneefall', 77: 'Schneegriesel',
        80: 'leichte Regenschauer', 81: 'Regenschauer', 82: 'heftige Regenschauer', 85: 'Schneeschauer', 86: 'starke Schneeschauer',
        95: 'Gewitter', 96: 'Gewitter mit Hagel', 99: 'schweres Gewitter mit Hagel',
    };
    const words = code => WMO[code] || '';
    const cap = s => s ? s[0].toUpperCase() + s.slice(1) : '';

    // WMO code -> Meteocons file name
    function iconName(code, isDay) {
        const d = isDay === false ? 'night' : 'day';
        if (code === 0) return 'clear-' + d;
        if (code === 1) return 'partly-cloudy-' + d;
        if (code === 2) return 'overcast-' + d;
        if (code === 45 || code === 48) return 'fog-' + d;
        if (code === 51 || code === 53 || code === 55) return 'drizzle';
        if (code === 56 || code === 57 || code === 66 || code === 67) return 'sleet';
        if (code === 61 || code === 63 || code === 65 || code === 82) return 'rain';
        if (code >= 71 && code <= 77) return 'snow';
        if (code === 80 || code === 81) return 'partly-cloudy-' + d + '-rain';
        if (code === 85 || code === 86) return 'partly-cloudy-' + d + '-snow';
        if (code >= 95) return 'thunderstorms-' + d + '-rain';
        return 'overcast';
    }
    // the icon's address: a still frame, or the animated original (only for one large icon - a list of them is restless)
    const icon = (code, isDay, animated) => ICONS + (animated ? 'anim/' : '') + iconName(code, isDay) + '.svg';
    const uiIcon = name => ICONS + name + '.svg';   // sunrise, sunset, raindrop, uv-index, clear-day

    // --- formatting (German) ---
    const NNBSP = '\u202f';   // narrow no-break space between a number and its unit (70 %)
    const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    const WD_LONG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
    const DIRS = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'];
    const fmt1 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const fmt = {
        NNBSP, WD, WD_LONG, fmt1,
        deg(v) {
            if (v == null || isNaN(v)) return '–';
            const n = Math.round(v);
            return (n < 0 ? '\u2212' + (-n) : String(n)) + '°';
        },
        pct: v => v == null ? '–' : Math.round(v) + NNBSP + '%',
        mm(v) {
            if (v == null || v < 0.05) return '';
            return (v >= 10 ? String(Math.round(v)) : fmt1.format(v)) + NNBSP + 'mm';
        },
        kmh: v => v == null ? '–' : Math.round(v) + NNBSP + 'km/h',
        dirName: d => d == null ? '' : DIRS[Math.round(d / 45) % 8],
        hhmm: iso => iso ? iso.slice(11, 16) : '–',
        hours: s => s == null ? '–' : fmt1.format(s / 3600) + NNBSP + 'h',
    };

    // --- fetching ---
    async function fetchJSON(url, signal) {
        const r = await fetch(url, { signal });
        const j = await r.json().catch(() => null);
        if (!r.ok || !j || j.error) {
            const e = new Error((j && j.reason) || ('HTTP ' + r.status));
            e.server = true;   // the service answered (not: no connection)
            throw e;
        }
        return j;
    }
    // one request with a time limit; a dropped connection (mobile network, a hiccup) gets one more try after a second
    async function getJSON(url, ms) {
        let last;
        for (let i = 0; i < 2; i++) {
            const ctl = new AbortController();
            const timer = setTimeout(() => ctl.abort(), (ms || 15000) / (i ? 1 : 2));
            try { return await fetchJSON(url, ctl.signal); } catch (e) {
                if (e.server || navigator.onLine === false) throw e;
                last = e;
            } finally { clearTimeout(timer); }
            await new Promise(r => setTimeout(r, 1000));
        }
        throw last;
    }
    async function fetchForecast(lat, lon) {
        const j = await getJSON(API + '?latitude=' + lat + '&longitude=' + lon + '&timezone=auto&forecast_days=' + DAYS +
            '&daily=' + DAILY + '&hourly=' + HOURLY + '&current=' + CURRENT);
        if (!j.daily || !j.daily.time || !j.hourly || !j.hourly.time) { const e = new Error('unvollständige Daten'); e.server = true; throw e; }
        return j;
    }

    // a name for a position: key-free reverse geocoding, remembered per km square
    async function placeName(lat, lon) {
        const k = 'wetter-geo:' + lat.toFixed(2) + ',' + lon.toFixed(2);
        const known = store.get(k, null);
        if (known) return known;
        const j = await getJSON('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + lat + '&longitude=' + lon + '&localityLanguage=de', 12000);
        const r = { name: j.city || j.locality || j.principalSubdivision || '', sub: j.countryName || '' };
        if (r.name) store.set(k, r);
        return r;
    }
    // place search: [{ id, name, sub, lat, lon }]
    async function searchPlaces(q) {
        const j = await getJSON('https://geocoding-api.open-meteo.com/v1/search?count=6&language=de&format=json&name=' + encodeURIComponent(q.trim()), 12000);
        return (j.results || []).map(r => ({
            id: 'p' + r2(r.latitude) + ',' + r2(r.longitude), name: r.name,
            sub: [r.admin1, r.country].filter((x, i, a) => x && a.indexOf(x) === i && x !== r.name).join(', '),
            lat: r2(r.latitude), lon: r2(r.longitude),
        }));
    }
    const r2 = v => Math.round(v * 100) / 100;

    // --- local storage, and the last good forecast per place ---
    const store = {
        get(k, fallback) { try { const v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
        set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
    };
    const cacheKey = (lat, lon) => 'wetter-fc:' + lat.toFixed(2) + ',' + lon.toFixed(2);
    const cache = {
        get(lat, lon) { const c = store.get(cacheKey(lat, lon), null); return c && c.raw && c.raw.daily ? c : null; },   // { at, raw }
        set(lat, lon, raw) { const c = { at: Date.now(), raw }; store.set(cacheKey(lat, lon), c); return c; },
    };

    // --- the model: days with their hours, relative to "now" at the place ---
    function build(raw) {
        const loc = new Date(Date.now() + (raw.utc_offset_seconds || 0) * 1000);   // read with getUTC*: the wall clock at the place
        const today = loc.toISOString().slice(0, 10);
        const nowH = loc.getUTCHours(), nowM = loc.getUTCMinutes();
        const D = raw.daily, H = raw.hourly;
        const v = (arr, i) => arr && arr[i] != null ? arr[i] : null;
        const byDate = {};
        H.time.forEach((t, j) => { (byDate[t.slice(0, 10)] = byDate[t.slice(0, 10)] || []).push(j); });
        const days = [];
        D.time.forEach((date, i) => {
            if (date < today) return;
            const hours = (byDate[date] || []).map(j => ({
                hour: +H.time[j].slice(11, 13), t: v(H.temperature_2m, j), pp: v(H.precipitation_probability, j),
                mm: v(H.precipitation, j), code: v(H.weather_code, j), wind: v(H.wind_speed_10m, j),
                gust: v(H.wind_gusts_10m, j), dir: v(H.wind_direction_10m, j), isDay: v(H.is_day, j) !== 0,
            }));
            const day = {
                date, wd: new Date(date + 'T12:00:00Z').getUTCDay(), idx: days.length, hours,
                code: v(D.weather_code, i), tmax: v(D.temperature_2m_max, i), tmin: v(D.temperature_2m_min, i),
                pp: v(D.precipitation_probability_max, i), mm: v(D.precipitation_sum, i),
                wind: v(D.wind_speed_10m_max, i), gust: v(D.wind_gusts_10m_max, i), dir: v(D.wind_direction_10m_dominant, i),
                sunshine: v(D.sunshine_duration, i), daylight: v(D.daylight_duration, i),
                sunrise: v(D.sunrise, i), sunset: v(D.sunset, i), uv: v(D.uv_index_max, i),
            };
            day.look = dayCode(day);
            days.push(day);
        });
        return { days, today, nowH, nowM, nowKey: today + 'T' + String(nowH).padStart(2, '0'), byDate: Object.fromEntries(days.map(d => [d.date, d])) };
    }

    // "now": the current values if they are of this hour, else this hour of the (older) forecast
    function now(raw, m) {
        const c = raw.current;
        if (c && c.time && c.time.slice(0, 13) === m.nowKey) {
            return { t: c.temperature_2m, feel: c.apparent_temperature, code: c.weather_code, isDay: c.is_day !== 0, wind: c.wind_speed_10m, dir: c.wind_direction_10m };
        }
        const d0 = m.days[0];
        const h = (d0 && (d0.hours.find(x => x.hour === m.nowH) || d0.hours[0])) || {};
        return { t: h.t, feel: null, code: hourCode(h), isDay: h.isDay, wind: h.wind, dir: h.dir };
    }

    // The daily weather code is the worst hour of all 24: a 10 % drizzle hour makes a rain icon, an overcast evening after
    // sunset makes a "bedeckt" day. So a dry day (or a rain code that stays under 0.3 mm and under 50 %) is drawn from its
    // daytime sky - the share of daylight with sunshine - never darker than its code says. Open-Meteo counts sunshine from
    // 120 W/m2 of direct light, so a cloudless winter day reaches about 0.9 of the daylight: from 0.8 it is "klar".
    // A real chance of a shower (from 20 % or a measurable amount) keeps a cloud on the sun; the probability stands beside it.
    function dayCode(d) {
        const c = d.code;
        const ratio = d.daylight ? (d.sunshine || 0) / d.daylight : 0;
        let sky = ratio >= 0.8 ? 0 : ratio >= 0.6 ? 1 : ratio >= 0.3 ? 2 : 3;
        if (sky === 0 && ((d.pp || 0) >= 20 || (d.mm || 0) >= 0.1)) sky = 1;
        if (c >= 51 && (d.pp == null || d.pp < 50) && (d.mm || 0) < 0.3) return sky;
        if (c != null && c <= 3) return Math.min(c, sky);
        return c;
    }
    // an hour's look: a rain code with little probability and no rain is drawn as clouds
    const hourCode = h => (h.code >= 51 && h.pp != null && h.pp < 30 && (h.mm || 0) < 0.1) ? 3 : h.code;

    function rainWord(codes) {
        if (codes.some(c => c >= 95)) return 'Gewitter';
        const snow = codes.filter(c => (c >= 71 && c <= 77) || c === 85 || c === 86).length;
        if (snow * 2 > codes.length) return 'Schnee';
        if (codes.some(c => c === 56 || c === 57 || c === 66 || c === 67)) return 'gefrierender Regen';
        if (codes.every(c => c >= 80 && c <= 82)) return 'Schauer';
        if (codes.every(c => c >= 51 && c <= 55)) return 'Niesel';
        return 'Regen';
    }

    // one sentence for a day ("Vormittags trocken, ab 15 Uhr Regen."), from fromHour on (today: the hour of now)
    function summary(day, fromHour) {
        const start = Math.max(6, fromHour || 0);
        const hs = day.hours.filter(h => h.hour >= start);
        if (!hs.length) return '';
        const isWet = h => (h.mm || 0) >= 0.5 || ((h.mm || 0) >= 0.1 && (h.pp == null || h.pp >= 50));
        const wetH = hs.filter(isWet);
        const end = hs[hs.length - 1].hour;
        let s;
        if (!wetH.length) {
            const night = fromHour ? [] : day.hours.filter(h => h.hour < 6 && isWet(h));
            const pmax = Math.max(0, ...hs.map(h => h.pp || 0));
            const ratio = day.daylight ? (day.sunshine || 0) / day.daylight : 0;
            if (night.length) s = 'Nachts ' + rainWord(night.map(h => h.code)) + ', tagsüber trocken';
            else if (pmax >= 30) s = 'Meist trocken, Schauer möglich (bis ' + fmt.pct(pmax) + ')';
            else if (day.look === 45 || day.look === 48) s = 'Trocken, neblig';
            else s = ratio >= 0.6 ? 'Trocken und sonnig' : ratio >= 0.3 ? 'Trocken, Sonne und Wolken' : 'Trocken, meist bewölkt';
        } else {
            const w = rainWord(wetH.map(h => h.code));
            const f = wetH[0].hour, l = wetH[wetH.length - 1].hour;
            const share = wetH.length / hs.length;
            if (f <= start + 1) {
                if (l >= end - 2) s = share >= 0.6 ? (start > 6 ? 'Weiter ' : 'Den ganzen Tag ') + w : 'Immer wieder ' + w;
                else s = cap(w) + ' bis ' + (l + 1) + ' Uhr, danach trocken';
            } else {
                if (start <= 8 && f >= 12) s = 'Vormittags trocken, ab ' + f + ' Uhr ' + w;
                else if (f - start >= 2) s = 'Bis ' + f + ' Uhr trocken, dann ' + w;
                else s = 'Ab ' + f + ' Uhr ' + w;
                if (l < end - 2) s += ', ab ' + (l + 1) + ' Uhr wieder trocken';
            }
        }
        const gust = Math.max(0, ...hs.map(h => h.gust || 0));
        if (gust >= 75) s += ', Sturmböen bis ' + fmt.kmh(gust);
        else if (gust >= 50) s += ', windig (Böen bis ' + fmt.kmh(gust) + ')';
        if (day.tmin != null && day.tmin <= 0) s += ', Frost';
        return s + '.';
    }

    // temperature -> colour: violet (cold), the shared cyan, phi green, lambda gold, upsilon red (hot)
    const T_STOPS = [[-10, [155, 130, 225]], [0, [90, 190, 230]], [10, [121, 158, 49]], [20, [245, 194, 66]], [30, [176, 36, 24]]];
    function tempColor(t) {
        if (t <= T_STOPS[0][0]) return 'rgb(' + T_STOPS[0][1] + ')';
        for (let i = 1; i < T_STOPS.length; i++) {
            const [t1, c1] = T_STOPS[i];
            if (t <= t1) {
                const [t0, c0] = T_STOPS[i - 1], k = (t - t0) / (t1 - t0);
                return 'rgb(' + c0.map((c, j) => Math.round(c + (c1[j] - c) * k)).join(',') + ')';
            }
        }
        return 'rgb(' + T_STOPS[T_STOPS.length - 1][1] + ')';
    }

    // the browser's position, rounded to about 1 km
    function locate(opts) {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) { reject({ code: -1 }); return; }
            navigator.geolocation.getCurrentPosition(
                p => resolve({ lat: r2(p.coords.latitude), lon: r2(p.coords.longitude) }), reject,
                Object.assign({ enableHighAccuracy: false, timeout: 15000, maximumAge: 10 * 60 * 1000 }, opts || {}));
        });
    }

    window.WetterDaten = {
        PLACES, ICONS, words, cap, iconName, icon, uiIcon, fmt, fetchForecast, placeName, searchPlaces, locate,
        store, cache, build, now, dayCode, hourCode, rainWord, summary, tempColor, r2,
    };
})();
