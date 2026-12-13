-- DocFit, part 7 (09.12.2026): DocFit together with the second person, on her own phone (Doc, 09.12.2026: "ihre
-- daten unter Cutie meine unter Doc aber einsehbar" - "ja, bau es so"). Her measurements stay person 1 of Doc's
-- household, Doc's stay person 0, and both see both. Her phone never gets Doc's login (his account reaches far more
-- than DocFit): she signs in with an account of her own, and this file lets such a MEMBER account into the rows of
-- Doc's household. Additive only - every policy of parts 1-6 (*_doc_all, docfit_history_doc_read) stays as it is.
--
-- docfit_member            one row per member account: its uid -> the person it is in Doc's household (1-9; never
--                          Doc's 0 and never Doc's uid). Only Doc's account may read it. Rows are written by Doc in the
--                          SQL editor - the one-off SQL with her e-mail lives outside the repository: no member uid and
--                          no e-mail address in here (the repository is public).
-- docfit_member_person()   the person of the signed-in account; null for everybody else, Doc included. Used by the
--                          policies below (security definer: it reads docfit_member, which members cannot read).
-- docfit_member_me()       the same for the app: {"person": 1, "household": "<Doc's uid>"} for a member, null for
--                          everybody else - the app switches to its member mode with it and sends user_id = household.
--
-- What a member may do (permissive policies, OR-ed with Doc's own):
--   docfit_profile, docfit_weighing, docfit_bp, docfit_glucose, docfit_fast
--       read every row of Doc's household; insert and update only rows of her own person, and they stay in Doc's
--       household (user_id = Doc's uid, sent by the app); an existing row of another person is never hers to update.
--       No delete: the app deletes by a tombstone (deleted_at set), which is an update of her own row.
--   docfit_run, docfit_steps, docfit_fasting
--       read only (Doc's stopwatch, Doc's steps per day, Doc's generated fasting document).
--   docfit_history
--       nothing - stays Doc's only.
-- Without a docfit_member row an account sees nothing, exactly as before (anonymous sign-ins included). Taking a member
-- back = deleting her row (or her account: the row goes with it).
--
-- Apply: SQL editor (Doc). Additive and idempotent (safe to re-run). Needs parts 1-6 (20261121*_docfit*.sql,
-- 20261126_docfit_run_reps.sql, 20261204_docfit_steps.sql).

begin;

create table if not exists public.docfit_member (
  uid         uuid        primary key references auth.users (id) on delete cascade,
  person      smallint    not null check (person between 1 and 9),        -- 1 = the second person; never Doc's 0
  created_at  timestamptz not null default now(),
  check (uid <> '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid)             -- Doc himself is never a member
);

alter table public.docfit_member enable row level security;
revoke all on public.docfit_member from anon, authenticated;
grant select on public.docfit_member to authenticated;
grant select, insert, update, delete on public.docfit_member to service_role;
drop policy if exists docfit_member_doc_read on public.docfit_member;
create policy docfit_member_doc_read on public.docfit_member for select to authenticated
  using (auth.uid() = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid);

-- the person of the signed-in account, null for everybody who is no member (Doc included)
create or replace function public.docfit_member_person() returns smallint
language sql stable security definer set search_path = public, pg_temp as $$
  select m.person from public.docfit_member m where m.uid = auth.uid()
$$;
revoke all on function public.docfit_member_person() from public, anon;
grant execute on function public.docfit_member_person() to authenticated;

-- for the app (POST /rest/v1/rpc/docfit_member_me): {"person", "household"} of a member, null for everybody else
create or replace function public.docfit_member_me() returns jsonb
language sql stable security definer set search_path = public, pg_temp as $$
  select jsonb_build_object('person', m.person, 'household', '2889073e-cbb8-4ca1-ad48-5234abe40585')
  from public.docfit_member m where m.uid = auth.uid()
$$;
revoke all on function public.docfit_member_me() from public, anon;
grant execute on function public.docfit_member_me() to authenticated;

do $$
declare
  t   text;
  doc constant text := '2889073e-cbb8-4ca1-ad48-5234abe40585';
begin
  -- read: every row of Doc's household, for a member
  foreach t in array array['docfit_profile', 'docfit_weighing', 'docfit_run', 'docfit_bp', 'docfit_glucose',
                           'docfit_fast', 'docfit_steps', 'docfit_fasting'] loop
    execute format('drop policy if exists %I on public.%I', t || '_member_read', t);
    execute format('create policy %I on public.%I for select to authenticated '
                   'using (user_id = %L::uuid and (select public.docfit_member_person()) is not null)',
                   t || '_member_read', t, doc);
  end loop;
  -- write: only rows of her own person, in Doc's household; no delete policy (a delete is a tombstone, an update)
  foreach t in array array['docfit_profile', 'docfit_weighing', 'docfit_bp', 'docfit_glucose', 'docfit_fast'] loop
    execute format('drop policy if exists %I on public.%I', t || '_member_insert', t);
    execute format('create policy %I on public.%I for insert to authenticated '
                   'with check (user_id = %L::uuid and person = (select public.docfit_member_person()))',
                   t || '_member_insert', t, doc);
    execute format('drop policy if exists %I on public.%I', t || '_member_update', t);
    execute format('create policy %I on public.%I for update to authenticated '
                   'using (user_id = %L::uuid and person = (select public.docfit_member_person())) '
                   'with check (user_id = %L::uuid and person = (select public.docfit_member_person()))',
                   t || '_member_update', t, doc, doc);
  end loop;
end $$;

commit;

-- control: every policy of the docfit tables (expected: the *_doc_all / docfit_history_doc_read of parts 1-6 unchanged,
-- plus *_member_read on 8 tables, *_member_insert / *_member_update on 5, docfit_member_doc_read - and no member delete)
select p.tablename, p.policyname, p.cmd
from pg_policies p
where p.schemaname = 'public' and p.tablename like 'docfit%'
order by p.tablename, p.policyname;
