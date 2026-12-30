-- DocDo: the bell (30.12.2026). Doc: "wenn ich irgendwie eine Glocke drücke, sodass [sie] da dran erinnert wird in der App,
-- dass sie da mal reingucken muss".
-- Doc taps 🔔 in DocDo (an item selected: that item, else the whole list); the guest's phone - the DocDo app
-- (docshell-app, flavour docdo) - shows a notification through Firebase Cloud Messaging (FCM); a tap on it opens DocDo at
-- that item. A WebView has no Web Push, so the push goes to the native app (push-on-message/VAPID stays for VGP).
--
-- todo_bell_device   one row per phone of the guest that switched the bell on: its FCM registration token (where Google
--                    delivers) and a random AES-256 key made on that phone. The Edge Function todo-bell encrypts the
--                    notification with that key, so Google carries only ciphertext. Nobody reads this table through the
--                    API: row-level security on, no policy, no grant for anon/authenticated - the guest's page writes
--                    through the two token functions below, the Edge Function reads it with the service role.
--                    A new QR code or "Zugang sperren" (a changed token_sha256) removes the share's phones: the bell
--                    belongs to the access.
-- todo_bell_log      every ring: share, target ('d123' = Doc's item 123, 'o45' = the guest's own item 45, 'list'), when,
--                    how many phones got it. Only the repeat guard reads it (the same target again within 60 s, more than
--                    30 rings an hour); rows older than 30 days go. No text.
--
-- the guest's page (the token is the guard, as for todo_shared_*; without a valid one: 42501 "link no longer valid"):
--   todo_shared_bell_on(token, device, key)   registers or refreshes this phone; at most 5 per share (the oldest go)
--                                             -> { devices: n }
--   todo_shared_bell_off(token, device)       this phone rings no more -> { devices: n }
-- Doc's page (his login):
--   todo_bell_devices()                       how many phones of his guest have the bell on (0 without a share)
-- the Edge Function todo-bell (service role only):
--   todo_bell_take(share, target)             repeat guard + log row -> { ok: true, log: id } | { ok: false, wait: s }
--
-- Unchanged on purpose: todo, todo_guest, todo_share and every todo_shared_* function.
-- New public tables get no Data API access by default since 30.10.2026 - the grants are part of this script.
--
-- Apply: SQL editor. Idempotent (safe to re-run). Needs 20261122_todo_share.sql.

begin;

-- ---------- the guest's phones ----------
create table if not exists public.todo_bell_device (
  id          bigint generated always as identity primary key,
  share_id    bigint      not null references public.todo_share (id) on delete cascade,
  fcm_token   text        not null unique check (length(fcm_token) between 20 and 4096 and fcm_token ~ '^[A-Za-z0-9_:.-]+$'),
  key_b64     text        not null check (key_b64 ~ '^[A-Za-z0-9+/]{43}=$'),   -- 32 bytes, standard base64
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists todo_bell_device_share on public.todo_bell_device (share_id);

alter table public.todo_bell_device enable row level security;
revoke all on public.todo_bell_device from public, anon, authenticated;
grant select, insert, update, delete on public.todo_bell_device to service_role;

-- ---------- the rings ----------
create table if not exists public.todo_bell_log (
  id          bigint generated always as identity primary key,
  share_id    bigint      not null references public.todo_share (id) on delete cascade,
  target      text        not null check (target ~ '^(list|[do][1-9][0-9]{0,17})$'),
  sent        integer,                                  -- phones that got it (set by the function after sending)
  created_at  timestamptz not null default now()
);
create index if not exists todo_bell_log_share_time on public.todo_bell_log (share_id, created_at);

alter table public.todo_bell_log enable row level security;
revoke all on public.todo_bell_log from public, anon, authenticated;
grant select, insert, update, delete on public.todo_bell_log to service_role;

-- ---------- a new QR code or a locked access: the share's phones no longer ring ----------
create or replace function public.todo_share_bell_reset() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  delete from public.todo_bell_device d where d.share_id = new.id;
  return new;
end $$;
revoke all on function public.todo_share_bell_reset() from public, anon, authenticated;

drop trigger if exists todo_share_bell_reset_trg on public.todo_share;
create trigger todo_share_bell_reset_trg after update of token_sha256 on public.todo_share
  for each row when (old.token_sha256 is distinct from new.token_sha256)
  execute function public.todo_share_bell_reset();

-- ---------- the guest's page ----------
-- p_device: the phone's FCM registration token, p_key: the phone's AES-256 key (base64, 32 bytes). A token that was
-- registered for another share before moves to this one (the same phone, a new link).
create or replace function public.todo_shared_bell_on(p_token text, p_device text, p_key text)
returns jsonb
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  v public.todo_share;
  n integer;
begin
  v := public.todo_share_of(p_token);
  -- (a regex repetition stops at 255 in Postgres: the length on its own)
  if p_device is null or length(p_device) not between 20 and 4096 or p_device !~ '^[A-Za-z0-9_:.-]+$' then
    raise exception 'p_device: not a device token' using errcode = '22023';
  end if;
  if p_key is null or p_key !~ '^[A-Za-z0-9+/]{43}=$' or length(decode(p_key, 'base64')) <> 32 then
    raise exception 'p_key: 32 bytes in base64 expected' using errcode = '22023';
  end if;

  insert into public.todo_bell_device as d (share_id, fcm_token, key_b64)
  values (v.id, p_device, p_key)
  on conflict (fcm_token) do update
    set share_id = excluded.share_id, key_b64 = excluded.key_b64, updated_at = now();

  -- at most 5 phones per share: the ones not refreshed for the longest time go
  delete from public.todo_bell_device d
   where d.share_id = v.id
     and d.id not in (select k.id from public.todo_bell_device k where k.share_id = v.id
                       order by k.updated_at desc, k.id desc limit 5);

  select count(*) into n from public.todo_bell_device d where d.share_id = v.id;
  return jsonb_build_object('devices', n);
end $$;
revoke all on function public.todo_shared_bell_on(text, text, text) from public;
grant execute on function public.todo_shared_bell_on(text, text, text) to anon, authenticated, service_role;

create or replace function public.todo_shared_bell_off(p_token text, p_device text)
returns jsonb
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  v public.todo_share;
  n integer;
begin
  v := public.todo_share_of(p_token);
  delete from public.todo_bell_device d where d.share_id = v.id and d.fcm_token = p_device;
  select count(*) into n from public.todo_bell_device d where d.share_id = v.id;
  return jsonb_build_object('devices', n);
end $$;
revoke all on function public.todo_shared_bell_off(text, text) from public;
grant execute on function public.todo_shared_bell_off(text, text) to anon, authenticated, service_role;

-- ---------- Doc's page ----------
create or replace function public.todo_bell_devices()
returns integer
language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if auth.uid() is distinct from '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return (select count(*)::integer from public.todo_bell_device d
            join public.todo_share s on s.id = d.share_id
           where s.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and s.token_sha256 is not null);
end $$;
revoke all on function public.todo_bell_devices() from public, anon;
grant execute on function public.todo_bell_devices() to authenticated, service_role;

-- ---------- the Edge Function: repeat guard + log ----------
create or replace function public.todo_bell_take(p_share bigint, p_target text)
returns jsonb
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  v_last timestamptz;
  v_n    integer;
  v_old  timestamptz;
  v_id   bigint;
begin
  if p_target is null or p_target !~ '^(list|[do][1-9][0-9]{0,17})$' then
    raise exception 'p_target: list, d<id> or o<id>' using errcode = '22023';
  end if;
  -- one ring at a time per share: two quick taps never both pass the guard
  perform pg_advisory_xact_lock(hashtext('todo_bell'), p_share::integer);
  delete from public.todo_bell_log l where l.created_at < now() - interval '30 days';

  select max(l.created_at) into v_last from public.todo_bell_log l
   where l.share_id = p_share and l.target = p_target;
  if v_last > now() - interval '60 seconds' then
    return jsonb_build_object('ok', false,
      'wait', greatest(1, ceil(extract(epoch from (v_last + interval '60 seconds' - now()))))::integer);
  end if;

  select count(*), min(l.created_at) into v_n, v_old from public.todo_bell_log l
   where l.share_id = p_share and l.created_at > now() - interval '1 hour';
  if v_n >= 30 then
    return jsonb_build_object('ok', false,
      'wait', greatest(1, ceil(extract(epoch from (v_old + interval '1 hour' - now()))))::integer);
  end if;

  insert into public.todo_bell_log (share_id, target) values (p_share, p_target) returning id into v_id;
  return jsonb_build_object('ok', true, 'log', v_id);
end $$;
revoke all on function public.todo_bell_take(bigint, text) from public, anon, authenticated;
grant execute on function public.todo_bell_take(bigint, text) to service_role;

commit;

notify pgrst, 'reload schema';

-- control (expected 7 rows, every one ok = true):
select 'tables: RLS on, no policy, not readable by anon or authenticated' as what,
       bool_and(c.relrowsecurity
                and not exists (select 1 from pg_policies p where p.schemaname = 'public' and p.tablename = c.relname)
                and not has_table_privilege('anon', c.oid, 'select')
                and not has_table_privilege('authenticated', c.oid, 'select')
                and has_table_privilege('service_role', c.oid, 'select')) as ok
from pg_class c where c.oid in ('public.todo_bell_device'::regclass, 'public.todo_bell_log'::regclass)
union all
select 'trigger on todo_share', exists (select 1 from pg_trigger where tgname = 'todo_share_bell_reset_trg')
union all
select p.proname || case when has_function_privilege('anon', p.oid, 'execute') then ': anon may call' else ': anon may not' end,
       p.prosecdef and has_function_privilege('anon', p.oid, 'execute') = (p.proname like 'todo_shared_%')
       and has_function_privilege('authenticated', p.oid, 'execute')
           = (p.proname in ('todo_shared_bell_on', 'todo_shared_bell_off', 'todo_bell_devices'))
       and (p.proname <> 'todo_bell_take' or has_function_privilege('service_role', p.oid, 'execute'))
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in ('todo_shared_bell_on', 'todo_shared_bell_off', 'todo_bell_devices', 'todo_bell_take', 'todo_share_bell_reset')
order by 1;
