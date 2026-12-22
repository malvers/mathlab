// DocWeather — "wetter-extra" Edge Function: forecasts that need an API key, as extra rows of the "Sicherheit" table
// (HTML/js/wetter-daten.js, MODELS entries with `extra`). Doc, 22.12.2026: meteoblue "wenn wir für private Nutzung eine
// Schnittstelle von denen haben, dann können wir die natürlich auch abgreifen" - and "AEMET auch einbauen".
//
// The keys live ONLY here as secrets, never in the public repo or the page (forloop CLAUDE.md rule 18):
//   AEMET_KEY       AEMET OpenData key (https://opendata.aemet.es/centrodedescargas/altaUsuario). New keys run 3 months;
//                   an expired or refused key (401/403) makes AEMET drop out silently, the rest goes on.
//   METEOBLUE_KEY   meteoblue Forecast API key (free plan: 10 million credits for one year)
//   METEOBLUE_TTL_H optional, hours between two meteoblue calls per place (default 12: 2 places x 2 a day = 1,460 calls
//                   a year, inside the free plan's ~2,500)
// Without a key that source is simply missing from the answer.
//
// Why Supabase and not a Cloudflare Worker: Spanish ISPs block Cloudflare's shared IPs during LaLiga matches (Doc in
// Altea, 20.12.2026: *.pages.dev on 188.114.96.5/97.5 dead all afternoon); about 4,000 IPs of the ranges that serve
// workers.dev and pages.dev are on the list (hayahora.futbol). This project's host was not on it on 22.12.2026. And if it
// ever is, DocWeather just shows the rows without AEMET/meteoblue (the page keeps the last answer).
//
// Answers are cached in public.wetter_extra_cache (migration 20261222_wetter_extra_cache.sql): AEMET for 3 h, meteoblue
// for METEOBLUE_TTL_H, so opening the app ten times a day costs no more credits. Only fixed places are served - the
// credits are not for the whole world.
//
//   GET ?lat=38.6&lon=-0.05  -> { days: { 'YYYY-MM-DD': { aemet: { tmax, mm, pw }, meteoblue: { tmax, mm, pw, pred } } },
//                                 sources: { aemet: 'ok' | 'none' | 'expired' | 'error', meteoblue: ... } }
//   GET ?status=1            -> { aemet: { configured, expires }, meteoblue: { configured } } - the key's end date for
//                                 the reminder in DocCal, read from the key itself (a JWT), the key never leaves
//
// Deploy (only after Doc's go; no JWT - the page calls it without a login, guard() keeps strangers out):
//   supabase functions deploy wetter-extra --no-verify-jwt
// Then put its address into EXTRA_API in HTML/js/wetter-daten.js.

import { guard } from '../_shared/guard.ts';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
};
const json = (obj: unknown, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

// the places served: the app's two fixed places (HTML/js/wetter-daten.js PLACES), within ~3 km
const PLACES = [
  { id: 'altea', lat: 38.60, lon: -0.05, tz: 'Europe/Madrid', aemet: '03018' },   // INE code of Altea (aemet.es: altea-id03018)
  { id: 'dresden', lat: 51.05, lon: 13.74, tz: 'Europe/Berlin', aemet: null },   // AEMET covers Spain only
];
const near = (lat: number, lon: number) => PLACES.find(p => Math.abs(p.lat - lat) < 0.03 && Math.abs(p.lon - lon) < 0.03);

type Day = { tmax: number | null; mm: number | null; pw: number | null; pred?: number | null };
type Days = Record<string, Day>;
type Got = { days: Days; status: 'ok' | 'none' | 'expired' | 'error' };

// --- cache (service role, the table is closed to everybody else) ---
const SUPA = Deno.env.get('SUPABASE_URL') ?? '';
const SVC = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
const rest = (path: string, init: RequestInit = {}) => fetch(SUPA + '/rest/v1/' + path, {
  ...init, headers: { apikey: SVC, Authorization: 'Bearer ' + SVC, 'Content-Type': 'application/json', ...(init.headers || {}) },
});
async function cached(key: string, maxAgeH: number): Promise<Got | null> {
  try {
    const r = await rest('wetter_extra_cache?select=at,body&key=eq.' + encodeURIComponent(key));
    const [row] = r.ok ? await r.json() : [];
    if (row && Date.now() - Date.parse(row.at) < maxAgeH * 3600e3) return row.body as Got;
  } catch (_) { /* no cache: ask the source */ }
  return null;
}
async function remember(key: string, body: Got) {
  try {
    await rest('wetter_extra_cache', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ key, at: new Date().toISOString(), body }) });
  } catch (_) { /* the answer goes out anyway */ }
}
async function through(key: string, maxAgeH: number, get: () => Promise<Got>): Promise<Got> {
  const c = await cached(key, maxAgeH);
  if (c) return c;
  const g = await get();
  if (g.status === 'ok') await remember(key, g);
  return g;
}

// --- AEMET OpenData: two steps (the API answers with a link to the data); the data come as ISO-8859-15 ---
async function aemetGet(path: string, key: string): Promise<unknown> {
  const r = await fetch('https://opendata.aemet.es/opendata/api' + path, { headers: { api_key: key, Accept: 'application/json' } });
  if (r.status === 401 || r.status === 403) throw Object.assign(new Error('key'), { expired: true });
  const meta = await r.json().catch(() => null) as { estado?: number; datos?: string } | null;
  if (!r.ok || !meta || !meta.datos) throw new Error('AEMET ' + (meta?.estado ?? r.status));
  const d = await fetch(meta.datos);
  if (!d.ok) throw new Error('AEMET data HTTP ' + d.status);
  return JSON.parse(new TextDecoder('iso-8859-15').decode(await d.arrayBuffer()));
}
const num = (v: unknown) => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) ? n : null; };
async function aemet(code: string): Promise<Got> {
  const key = Deno.env.get('AEMET_KEY');
  if (!key) return { days: {}, status: 'none' };
  try {
    // daily: highest temperature and the probability of precipitation for the whole day (7 days)
    // deno-lint-ignore no-explicit-any
    const daily = await aemetGet('/prediccion/especifica/municipio/diaria/' + code, key) as any[];
    const days: Days = {};
    for (const d of daily?.[0]?.prediccion?.dia ?? []) {
      const date = String(d.fecha).slice(0, 10);
      // deno-lint-ignore no-explicit-any
      const p = (d.probPrecipitacion ?? []).find((x: any) => !x.periodo || x.periodo === '00-24');
      days[date] = { tmax: num(d.temperatura?.maxima), mm: null, pw: p ? (num(p.value) ?? 0) / 100 : null };
    }
    // hourly (about 3 days): the amounts, summed per day ("Ip" = a trace = 0); only days with all 24 hours
    try {
      // deno-lint-ignore no-explicit-any
      const hourly = await aemetGet('/prediccion/especifica/municipio/horaria/' + code, key) as any[];
      for (const d of hourly?.[0]?.prediccion?.dia ?? []) {
        const date = String(d.fecha).slice(0, 10), hs = d.precipitacion ?? [];
        // deno-lint-ignore no-explicit-any
        if (days[date] && hs.length >= 24) days[date].mm = Math.round(hs.reduce((s: number, h: any) => s + (num(h.value) ?? 0), 0) * 10) / 10;
      }
    } catch (_) { /* the daily part is enough */ }
    return { days, status: 'ok' };
  } catch (e) {
    return { days: {}, status: (e as { expired?: boolean }).expired ? 'expired' : 'error' };
  }
}

// --- meteoblue: package basic-day (meteoblue's own mix, mLM, with its "predictability" per day). The free plan's page
// (22.12.2026) lists Basic at 1h/3h only: if basic-day is refused, basic-1h summed up per day. ---
async function meteoblue(p: typeof PLACES[number]): Promise<Got> {
  const key = Deno.env.get('METEOBLUE_KEY');
  if (!key) return { days: {}, status: 'none' };
  const ask = (pkg: string) => fetch('https://my.meteoblue.com/packages/' + pkg + '?format=json&lat=' + p.lat + '&lon=' + p.lon +
    '&tz=' + encodeURIComponent(p.tz) + '&apikey=' + encodeURIComponent(key));
  try {
    let r = await ask('basic-day');
    if (r.status === 401) return { days: {}, status: 'expired' };
    // deno-lint-ignore no-explicit-any
    let j = await r.json().catch(() => null) as any;
    const days: Days = {};
    if (r.ok && j?.data_day?.time) {
      const D = j.data_day;
      D.time.forEach((t: string, i: number) => {
        days[t.slice(0, 10)] = { tmax: num(D.temperature_max?.[i]), mm: num(D.precipitation?.[i]),
          pw: D.precipitation_probability ? (num(D.precipitation_probability[i]) ?? 0) / 100 : null, pred: num(D.predictability?.[i]) };
      });
      return { days, status: 'ok' };
    }
    r = await ask('basic-1h');
    if (r.status === 401 || r.status === 403) return { days: {}, status: 'expired' };
    j = await r.json().catch(() => null);
    const H = j?.data_1h;
    if (!r.ok || !H?.time) return { days: {}, status: 'error' };
    H.time.forEach((t: string, i: number) => {
      const d = days[t.slice(0, 10)] = days[t.slice(0, 10)] || { tmax: null, mm: 0, pw: 0 };
      const tv = num(H.temperature?.[i]), pv = num(H.precipitation_probability?.[i]);
      if (tv != null) d.tmax = d.tmax == null ? tv : Math.max(d.tmax, tv);
      d.mm = Math.round(((d.mm ?? 0) + (num(H.precipitation?.[i]) ?? 0)) * 10) / 10;
      if (pv != null) d.pw = Math.max(d.pw ?? 0, pv / 100);
    });
    return { days, status: 'ok' };
  } catch (_) {
    return { days: {}, status: 'error' };
  }
}

// the end date of the AEMET key: it is a JWT, its payload says when it runs out (the signature is not needed for that)
function aemetExpires(): string | null {
  try {
    const part = (Deno.env.get('AEMET_KEY') ?? '').split('.')[1];
    const exp = JSON.parse(atob(part.replace(/-/g, '+').replace(/_/g, '/'))).exp;
    return exp ? new Date(exp * 1000).toISOString().slice(0, 10) : null;
  } catch (_) { return null; }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  const blocked = guard(req, { maxBytes: 2_000, limit: 60, extraHosts: ['doc-wetter.pages.dev'] });
  if (blocked) return blocked;

  const q = new URL(req.url).searchParams;
  if (q.get('status')) {
    return json({ aemet: { configured: !!Deno.env.get('AEMET_KEY'), expires: aemetExpires() },
      meteoblue: { configured: !!Deno.env.get('METEOBLUE_KEY') } });
  }
  const p = near(Number(q.get('lat')), Number(q.get('lon')));
  if (!p) return json({ days: {}, sources: {} });

  const ttl = Number(Deno.env.get('METEOBLUE_TTL_H')) || 12;
  const [a, m] = await Promise.all([
    p.aemet ? through('aemet:' + p.aemet, 3, () => aemet(p.aemet!)) : Promise.resolve<Got>({ days: {}, status: 'none' }),
    through('meteoblue:' + p.id, ttl, () => meteoblue(p)),
  ]);
  const days: Record<string, Record<string, Day>> = {};
  for (const [name, g] of [['aemet', a], ['meteoblue', m]] as const) {
    for (const date in g.days) (days[date] = days[date] || {})[name] = g.days[date];
  }
  return json({ days, sources: { aemet: a.status, meteoblue: m.status } });
});
