-- DocFit, part 6 (04.12.2026): the steps per day in the private storage, so the web shows them too (Doc, 04.12.2026:
-- "Wir bauten eigentlich den Step-Counter in DocFit online ein. Das ist immer noch nicht da."). The phone collects one
-- value per calendar day (StepDays.java, preferences "stepDays": Health Connect's sum from one local midnight to the
-- next); the app sends these day totals here (SyncRows.java), the web page /docfit/ only reads them (Verlauf).
--
-- docfit_steps   one row per day: the local calendar day as the phone counts it, the steps of that day. Today's row is
--                written again while the day runs (the count grows); a finished day keeps its final value. Only the
--                phone's steps (Doc's), so there is no person column.
--
-- Same rules as part 1 (20261121_docfit.sql): keyed by account + day (upsert on_conflict = user_id,day), RLS pinned to
-- Doc's uid, a delete is a tombstone (deleted_at), updated_at is the server's clock (the clients' pull cursor), a write
-- that changes nothing keeps the old updated_at and leaves no history row.
--
-- One difference to docfit_touch (part 1): a row that only GROWS (the same day, more steps, not deleted or brought
-- back) leaves no row in docfit_history - the running day rises many times a day, and those counts are no former
-- versions worth keeping. Fewer steps than before, a delete, an undo or a row brought back still go into the history.
--
-- Apply: SQL editor (Doc) or MCP. Additive and idempotent (safe to re-run). Needs part 1 (20261121_docfit.sql).

begin;

create table if not exists public.docfit_steps (
  user_id     uuid        not null default auth.uid(),
  day         date        not null check (day between date '2000-01-01' and date '2100-12-31'),   -- local calendar day
  steps       integer     not null check (steps between 0 and 200000),                            -- Health Connect's day sum
  deleted_at  timestamptz,
  updated_at  timestamptz not null default now(),
  primary key (user_id, day)
);

alter table public.docfit_steps enable row level security;
revoke all on public.docfit_steps from anon;
grant select, insert, update, delete on public.docfit_steps to authenticated;
grant select, insert, update, delete on public.docfit_steps to service_role;

drop policy if exists docfit_steps_doc_all on public.docfit_steps;
create policy docfit_steps_doc_all on public.docfit_steps for all to authenticated
  using (user_id = auth.uid() and auth.uid() = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid)
  with check (user_id = auth.uid() and auth.uid() = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid);

create index if not exists docfit_steps_pull on public.docfit_steps (user_id, updated_at);

-- docfit_touch (part 1) with one exception: a day that only grows leaves no history row (see the head of this file)
create or replace function public.docfit_steps_touch() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if tg_op = 'UPDATE' and (to_jsonb(new) - 'updated_at') = (to_jsonb(old) - 'updated_at') then
    new.updated_at := old.updated_at;
    return new;
  end if;
  if tg_op = 'DELETE'
     or (tg_op = 'UPDATE' and not (new.day = old.day and new.steps >= old.steps
                                   and new.deleted_at is null and old.deleted_at is null)) then
    insert into public.docfit_history (tab, op, row_data) values (tg_table_name, tg_op, to_jsonb(old));
  end if;
  if tg_op = 'DELETE' then
    return old;
  end if;
  new.updated_at := clock_timestamp();
  return new;
end $$;
revoke all on function public.docfit_steps_touch() from public, anon, authenticated;

drop trigger if exists docfit_steps_touch on public.docfit_steps;
create trigger docfit_steps_touch before insert or update or delete on public.docfit_steps
  for each row execute function public.docfit_steps_touch();

commit;

-- control: RLS on, the policy, the trigger (expected: true, docfit_steps_doc_all, docfit_steps_touch)
select c.relrowsecurity, p.policyname,
       (select string_agg(t.tgname, ',') from pg_trigger t where t.tgrelid = c.oid and not t.tgisinternal) as triggers
from pg_class c left join pg_policies p on p.tablename = c.relname and p.schemaname = 'public'
where c.oid = 'public.docfit_steps'::regclass;
