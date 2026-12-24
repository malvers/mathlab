-- DocFit, part 8 (24.12.2026): which scale a weigh-in came from, and what it measured before its factor.
-- Doc has a second Vitafit; it measures reproducibly but its resistance is ~20 % higher than that of the one in
-- Dresden, and the Dresden scale was checked against the gym's 4-electrode analyser ("das stimmt jetzt sehr
-- genau"). So the app gives every scale a factor (Einstellungen > WAAGEN, reference = 1.00) and
-- docfit_weighing.ohm stays the resistance everything is computed from - the CORRECTED one, so the web page and every
-- other reader keep working unchanged. These two columns keep the rest:
--   raw_ohm  what the scale itself measured; null = no factor applied, ohm is as measured
--   scale    the scale's Bluetooth address ("A1:B2:C3:D4:E5:F6"); null = unknown (rows from before 17.12.2026, web)
-- The factor itself is ohm / raw_ohm; the scale's name stays on the phone.
-- The app: Weighings.java (rawOhm), Scales.java (factors), SyncRows.java / Sync.java. Until these columns exist the
-- app sends neither (it asks the server every 15 minutes, select raw_ohm,scale); afterwards it sends every weigh-in
-- that has a raw resistance or a scale address once more, with both.
--
-- Apply: SQL editor (Doc). Additive and idempotent (safe to re-run): only new nullable columns, nothing dropped or
-- changed, existing rows untouched. Table-level grants and policies (parts 1 and 7) cover new columns as they are.
-- Needs part 1 (20261121_docfit.sql).

begin;

alter table public.docfit_weighing add column if not exists raw_ohm integer
  check (raw_ohm between 150 and 1500);
alter table public.docfit_weighing add column if not exists scale text
  check (scale ~ '^[0-9A-F]{2}(:[0-9A-F]{2}){5}$');

commit;

-- control: the columns of docfit_weighing (expected: ... hip_mm, deleted_at, updated_at, raw_ohm integer, scale text -
-- both nullable)
select column_name, data_type, is_nullable
from information_schema.columns
where table_schema = 'public' and table_name = 'docfit_weighing'
order by ordinal_position;
