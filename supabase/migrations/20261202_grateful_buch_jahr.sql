-- "Mein Jahr" (/tagebuch/, 02.12.2026): the year's resolutions at the front of the book, one row per year in grateful_buch:
--   'jahr:2027'  {"items": [{"id": "…", "t": "…", "done": true, "at": "2026-12-02"}, …]}
--   (t = the line, done = ticked, at = the day it was ticked)
-- Only the key check of grateful_buch learns this one form. Table, policy (Doc's uid only), history trigger and every
-- existing row stay as they are; every existing key matches the old pattern, so it matches the new one too.
--
-- Apply: SQL editor or management API. Idempotent (safe to re-run).

begin;

alter table public.grateful_buch drop constraint if exists grateful_buch_key_check;
alter table public.grateful_buch add constraint grateful_buch_key_check
  check (key ~ '^(tag:[0-9]{4}-[0-9]{2}-[0-9]{2}|woche:[0-9]{4}-[0-9]{2}-[0-9]{2}|monat:[0-9]{4}-[0-9]{2}|jahr:[0-9]{4})$');

commit;

-- control
select conname, pg_get_constraintdef(oid) from pg_constraint
where conrelid = 'public.grateful_buch'::regclass and conname = 'grateful_buch_key_check';
