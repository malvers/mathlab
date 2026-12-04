-- The grading sheets (svp_vortrag_bewertung) get a time trigger of their own (Doc, 04.12.2026: "Bewertung absenden"
-- on the team's tablet - nothing arrives, "Bitte unbedingt checken lassen. Wichtig.").
--
-- The fault: the table's BEFORE UPDATE trigger svp_vortrag_bewertung_touch runs the function
-- svp_vortrag_namen_touch(), which it shares with svp_vortrag_namen. 20261116_vortrag_namen_klartext.sql rewrote that
-- function for the plain-text name column `name` - a column svp_vortrag_bewertung does not have. Since then EVERY
-- update of a grading sheet fails with 42703 'record "new" has no field "name"' (HTTP 400):
--   - a team that sends its sheet a second time within the ten minutes (a correction) - seen 02.12.2026 08:49:43 UTC,
--     first send 201, the second 11 s later 400, postgres log: record "new" has no field "name";
--   - Doc saving his Coach sheet a second time, or replacing a sheet by a total typed on the list of talks.
--   Read-only check of 04.12.2026: svp_vortrag_bewertung_history (the archive trigger writes a row on every update)
--   has no update after 13.11.2026 - every attempt since 16.11. was rolled back.
-- First sends (INSERT) were never affected.
--
-- The fix: an own function that only sets the server time, on INSERT too. Until now a first send kept the time the
-- DEVICE sent along; the ten-minute window of RLS "vt bew anon update" (ts > now() - 10 min) then followed the
-- device's clock - a tablet running late was locked out of its own correction at once, one running early kept the
-- row open for longer. RLS policies, grants and the archive trigger stay as they are; svp_vortrag_namen keeps
-- svp_vortrag_namen_touch() unchanged.
--
-- Checked against the live schema on 04.12.2026 (read-only): columns plan, klasse, idx, rolle, taken, name_enc,
-- data_enc, ts; triggers svp_vortrag_bewertung_archive (before update or delete) and svp_vortrag_bewertung_touch
-- (before update, svp_vortrag_namen_touch()).
--
-- Run once in the Supabase SQL editor. The last select must show two rows, each with ok = true.

begin;

create or replace function public.svp_vortrag_bewertung_touch() returns trigger
language plpgsql as $$
begin
  new.ts := now();
  return new;
end $$;

drop trigger if exists svp_vortrag_bewertung_touch on public.svp_vortrag_bewertung;
create trigger svp_vortrag_bewertung_touch
  before insert or update on public.svp_vortrag_bewertung
  for each row execute function public.svp_vortrag_bewertung_touch();

commit;

-- check: two rows, each ok = true
select 'trigger uses its own function, on insert and update' as was,
       exists (select 1 from pg_trigger t join pg_proc p on p.oid = t.tgfoid
               where t.tgrelid = 'public.svp_vortrag_bewertung'::regclass and not t.tgisinternal
                 and t.tgname = 'svp_vortrag_bewertung_touch' and p.proname = 'svp_vortrag_bewertung_touch'
                 and (t.tgtype & 4) <> 0 and (t.tgtype & 16) <> 0) as ok
union all
select 'svp_vortrag_namen still on its own function',
       exists (select 1 from pg_trigger t join pg_proc p on p.oid = t.tgfoid
               where t.tgrelid = 'public.svp_vortrag_namen'::regclass and not t.tgisinternal
                 and p.proname = 'svp_vortrag_namen_touch');
