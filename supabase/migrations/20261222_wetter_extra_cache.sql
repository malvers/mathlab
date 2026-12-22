-- DocWeather (22.12.2026): cache of the Edge Function "wetter-extra" (AEMET and meteoblue, keys as function secrets).
-- One row per source and place: key 'aemet:03018', 'meteoblue:altea', ...; at = when it was fetched; body = the answer
-- boiled down to { days: { date: { tmax, mm, pw } }, status }. So the app can open ten times a day and meteoblue's free
-- credits still last the year. Only the function (service role) reads and writes it: RLS on, no policy, no grants.
-- Not applied yet - together with the function's deploy, on Doc's word.

create table if not exists public.wetter_extra_cache (
    key  text primary key,
    at   timestamptz not null default now(),
    body jsonb not null
);
alter table public.wetter_extra_cache enable row level security;
revoke all on public.wetter_extra_cache from anon, authenticated;
