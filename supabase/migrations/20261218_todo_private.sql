-- Doc's to-do list: surprises (18.12.2026). Doc: "wenn ich lange auf ‚Doc' drücke, beziehungsweise sie lange auf [ihren Namen]
-- drückt, dass wir dann nur selbst die Einträge sehen können. So ein Spezialmodus für Weihnachten ... Geschenkpapier kaufen,
-- Schleife kaufen, dass sie das nicht sieht, sondern nur ich. Überraschung."
--
-- todo.private, todo_guest.private   true = a surprise: only the owner of that list sees the item - Doc's in todo, the
--                                    guest's in todo_guest. The app writes a surprise into the writer's own list only, so
--                                    the owner is the one who wrote it. A constant default: no table rewrite, the history
--                                    triggers do not fire, existing items stay visible to both (false).
-- Enforced here, not only in the app:
--   the guest's page (token functions)  Doc's private items are never returned (todo_shared_rows) and never changed, deleted
--                                       or moved (todo_shared_save / _remove / _move skip them as if they did not exist); she
--                                       may mark her own items: key "private" in todo_shared_save, list 'own' only.
--   Doc's page (his login, PostgREST)   the policy on todo_guest leaves out the guest's private rows: his account can neither
--                                       read, change nor delete them through the API, nor write a private row there.
--                                       todo_move (security definer, past row-level security) skips them as well.
--   both                                a private item never moves into the other one's list (todo_move and
--                                       todo_shared_move skip it) - the app asks to lift the surprise first.
-- The SQL editor (postgres role) and todo_history still hold every row: Doc owns the database.
-- todo_shared_rows' share object gets "surprises": true, so the guest's page knows this script ran.
-- Every function below is the one of 20261122_todo_share.sql / 20261122b_todo_move.sql (checked equal to the live ones on
-- 18.12.2026) plus the private parts; signatures unchanged, so the grants stay (repeated anyway).
--
-- Apply: SQL editor. Idempotent (safe to re-run). Needs 20261122_todo_share.sql and 20261122b_todo_move.sql.

begin;

-- ---------- the flag ----------
alter table public.todo       add column if not exists private boolean not null default false;
alter table public.todo_guest add column if not exists private boolean not null default false;

-- ---------- Doc's login: the guest's private rows are not his to read or write ----------
drop policy if exists todo_guest_doc_all on public.todo_guest;
create policy todo_guest_doc_all on public.todo_guest for all to authenticated
  using (user_id = auth.uid() and auth.uid() = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not private)
  with check (user_id = auth.uid() and auth.uid() = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not private);

-- ---------- one item as the app reads it: + private ----------
create or replace function public.todo_item_json(t public.todo) returns jsonb
language sql immutable set search_path = public, pg_temp as $$
  select jsonb_build_object('id', t.id, 'text', t.text, 'done', t.done, 'done_at', t.done_at, 'created_at', t.created_at,
                            'prio', t.prio, 'pos', t.pos, 'wv_date', t.wv_date, 'shared_by', t.shared_by, 'private', t.private)
$$;
revoke all on function public.todo_item_json(public.todo) from public, anon, authenticated;

create or replace function public.todo_guest_item_json(t public.todo_guest) returns jsonb
language sql immutable set search_path = public, pg_temp as $$
  select jsonb_build_object('id', t.id, 'text', t.text, 'done', t.done, 'done_at', t.done_at, 'created_at', t.created_at,
                            'prio', t.prio, 'pos', t.pos, 'wv_date', t.wv_date, 'private', t.private)
$$;
revoke all on function public.todo_guest_item_json(public.todo_guest) from public, anon, authenticated;

-- ---------- the guest's page ----------
-- both lists at once: open items by prio, pos; then the last 100 checked ones, last checked first. Doc's private items never.
create or replace function public.todo_shared_rows(p_token text)
returns jsonb
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare
  v     public.todo_share;
  v_doc jsonb;
  v_own jsonb;
begin
  v := public.todo_share_of(p_token);

  select coalesce((select jsonb_agg(public.todo_item_json(t) order by t.prio, t.pos, t.id)
                     from public.todo t
                    where t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not t.done and not t.private), '[]'::jsonb)
      || coalesce((select jsonb_agg(public.todo_item_json(d) order by d.done_at desc, d.id desc)
                     from (select * from public.todo t
                            where t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and t.done and not t.private
                            order by t.done_at desc, t.id desc limit 100) d), '[]'::jsonb)
    into v_doc;

  select coalesce((select jsonb_agg(public.todo_guest_item_json(t) order by t.prio, t.pos, t.id)
                     from public.todo_guest t
                    where t.share_id = v.id and not t.done), '[]'::jsonb)
      || coalesce((select jsonb_agg(public.todo_guest_item_json(d) order by d.done_at desc, d.id desc)
                     from (select * from public.todo_guest t
                            where t.share_id = v.id and t.done
                            order by t.done_at desc, t.id desc limit 100) d), '[]'::jsonb)
    into v_own;

  return jsonb_build_object('share', jsonb_build_object('id', v.id, 'label', v.label, 'surprises', true),
                            'doc', v_doc, 'own', v_own);
end $$;
revoke all on function public.todo_shared_rows(text) from public;
grant execute on function public.todo_shared_rows(text) to anon, authenticated, service_role;

-- p_list 'doc' (Doc's items) or 'own' (the guest's); p_id null = a new item (text required, prio 2 and on top of its
-- priority unless given); otherwise only the keys given change. Keys: text, done, done_at (ignored: checking stamps
-- now(), unchecking clears it), prio (1-3), pos (number), wv_date ('YYYY-MM-DD' or null), private (true/false, list 'own'
-- only). Any other key is refused, so a misspelt one is never lost silently. Returns the saved item, or null when the id is
-- not (any more) in that list - Doc's private items count as not there.
create or replace function public.todo_shared_save(p_token text, p_list text, p_id bigint, p_item jsonb)
returns jsonb
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  v      public.todo_share;
  v_key  text;
  v_text text;
  v_prio smallint;
  v_pos  double precision;
  v_wv   date;
  v_done boolean;
  v_priv boolean;
  r      public.todo;
  g      public.todo_guest;
begin
  v := public.todo_share_of(p_token);
  if p_list is null or p_list not in ('doc', 'own') then
    raise exception 'p_list must be doc or own' using errcode = '22023';
  end if;
  if jsonb_typeof(p_item) is distinct from 'object' then
    raise exception 'p_item: one object expected' using errcode = '22023';
  end if;
  select k.jkey into v_key from jsonb_object_keys(p_item) as k(jkey)
    where k.jkey not in ('text', 'done', 'done_at', 'prio', 'pos', 'wv_date', 'private')
    limit 1;
  if v_key is not null then
    raise exception 'unknown key "%"', v_key using errcode = '22023';
  end if;

  if p_item ? 'text' then
    if jsonb_typeof(p_item -> 'text') is distinct from 'string' or btrim(p_item ->> 'text') = '' then
      raise exception 'text must not be empty' using errcode = '22023';
    end if;
    v_text := btrim(p_item ->> 'text');
    if length(v_text) > 2000 then
      raise exception 'text longer than 2000 characters' using errcode = '22023';
    end if;
  end if;
  if p_item ? 'prio' then
    if jsonb_typeof(p_item -> 'prio') is distinct from 'number' or (p_item ->> 'prio') not in ('1', '2', '3') then
      raise exception 'prio must be 1, 2 or 3' using errcode = '22023';
    end if;
    v_prio := (p_item ->> 'prio')::smallint;
  end if;
  if p_item ? 'pos' then
    if jsonb_typeof(p_item -> 'pos') is distinct from 'number' then
      raise exception 'pos must be a number' using errcode = '22023';
    end if;
    v_pos := (p_item ->> 'pos')::double precision;
  end if;
  if p_item ? 'wv_date' and jsonb_typeof(p_item -> 'wv_date') <> 'null' then
    if jsonb_typeof(p_item -> 'wv_date') <> 'string' or (p_item ->> 'wv_date') !~ '^\d{4}-\d{2}-\d{2}$' then
      raise exception 'wv_date must be YYYY-MM-DD or null' using errcode = '22023';
    end if;
    v_wv := (p_item ->> 'wv_date')::date;
  end if;
  if p_item ? 'done' then
    if jsonb_typeof(p_item -> 'done') is distinct from 'boolean' then
      raise exception 'done must be true or false' using errcode = '22023';
    end if;
    v_done := (p_item ->> 'done')::boolean;
  end if;
  -- a surprise only in her own list: Doc's items are his to hide, never hers
  if p_item ? 'private' then
    if p_list <> 'own' then
      raise exception 'private: only items of the own list' using errcode = '22023';
    end if;
    if jsonb_typeof(p_item -> 'private') is distinct from 'boolean' then
      raise exception 'private must be true or false' using errcode = '22023';
    end if;
    v_priv := (p_item ->> 'private')::boolean;
  end if;

  if p_id is null then
    if v_text is null then
      raise exception 'text is required' using errcode = '22023';
    end if;
    -- a leaked link must not flood the lists: at most 300 new items in 24 hours, both lists together
    if (select count(*) from public.todo t where t.shared_by = v.id and t.created_at > now() - interval '24 hours')
       + (select count(*) from public.todo_guest t where t.share_id = v.id and t.created_at > now() - interval '24 hours')
       >= 300 then
      raise exception 'too many new items today' using errcode = '54000';
    end if;
    if p_list = 'doc' then
      insert into public.todo (user_id, text, done, done_at, prio, pos, wv_date, shared_by)
      values ('2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid, v_text, coalesce(v_done, false),
              case when v_done then now() end, coalesce(v_prio, 2),
              coalesce(v_pos, -extract(epoch from now())), v_wv, v.id)
      returning * into r;
      return public.todo_item_json(r);
    end if;
    insert into public.todo_guest (user_id, share_id, text, done, done_at, prio, pos, wv_date, private)
    values ('2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid, v.id, v_text, coalesce(v_done, false),
            case when v_done then now() end, coalesce(v_prio, 2),
            coalesce(v_pos, -extract(epoch from now())), v_wv, coalesce(v_priv, false))
    returning * into g;
    return public.todo_guest_item_json(g);
  end if;

  if p_item = '{}'::jsonb then
    raise exception 'nothing to change' using errcode = '22023';
  end if;
  if p_list = 'doc' then
    update public.todo t
       set text    = coalesce(v_text, t.text),
           prio    = case when p_item ? 'prio' then v_prio else t.prio end,
           pos     = case when p_item ? 'pos' then v_pos else t.pos end,
           wv_date = case when p_item ? 'wv_date' then v_wv else t.wv_date end,
           done    = case when p_item ? 'done' then v_done else t.done end,
           done_at = case when not p_item ? 'done' then t.done_at
                          when v_done then coalesce(case when t.done then t.done_at end, now()) end
     where t.id = p_id and t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not t.private
    returning * into r;
    if not found then
      return null;
    end if;
    return public.todo_item_json(r);
  end if;
  update public.todo_guest t
     set text    = coalesce(v_text, t.text),
         prio    = case when p_item ? 'prio' then v_prio else t.prio end,
         pos     = case when p_item ? 'pos' then v_pos else t.pos end,
         wv_date = case when p_item ? 'wv_date' then v_wv else t.wv_date end,
         done    = case when p_item ? 'done' then v_done else t.done end,
         done_at = case when not p_item ? 'done' then t.done_at
                        when v_done then coalesce(case when t.done then t.done_at end, now()) end,
         private = case when p_item ? 'private' then v_priv else t.private end
   where t.id = p_id and t.share_id = v.id
  returning * into g;
  if not found then
    return null;
  end if;
  return public.todo_guest_item_json(g);
end $$;
revoke all on function public.todo_shared_save(text, text, bigint, jsonb) from public;
grant execute on function public.todo_shared_save(text, text, bigint, jsonb) to anon, authenticated, service_role;

-- deletes checked items of one list (at most 500 ids); returns the ids that were deleted. Doc's private items never.
create or replace function public.todo_shared_remove(p_token text, p_list text, p_ids bigint[])
returns jsonb
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  v     public.todo_share;
  v_out jsonb;
begin
  v := public.todo_share_of(p_token);
  if p_list is null or p_list not in ('doc', 'own') then
    raise exception 'p_list must be doc or own' using errcode = '22023';
  end if;
  if p_ids is null or cardinality(p_ids) not between 1 and 500 then
    raise exception 'p_ids: 1 to 500 ids' using errcode = '22023';
  end if;
  if p_list = 'doc' then
    with d as (
      delete from public.todo t
       where t.id = any (p_ids) and t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and t.done and not t.private
      returning t.id
    )
    select coalesce(jsonb_agg(d.id order by d.id), '[]'::jsonb) into v_out from d;
  else
    with d as (
      delete from public.todo_guest t
       where t.id = any (p_ids) and t.share_id = v.id and t.done
      returning t.id
    )
    select coalesce(jsonb_agg(d.id order by d.id), '[]'::jsonb) into v_out from d;
  end if;
  return v_out;
end $$;
revoke all on function public.todo_shared_remove(text, text, bigint[]) from public;
grant execute on function public.todo_shared_remove(text, text, bigint[]) to anon, authenticated, service_role;

-- ---------- moving between the lists: never a private item ----------
create or replace function public.todo_move(p_from text, p_id bigint, p_pos double precision default null)
returns jsonb
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  v_share bigint;
  r       public.todo;
  g       public.todo_guest;
begin
  if auth.uid() is distinct from '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_from is null or p_from not in ('doc', 'own') then
    raise exception 'p_from must be doc or own' using errcode = '22023';
  end if;
  if p_from = 'doc' then
    select s.id into v_share from public.todo_share s
      where s.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid order by s.id limit 1;
    if v_share is null then
      raise exception 'not shared with anyone' using errcode = '22023';
    end if;
    delete from public.todo t
     where t.id = p_id and t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not t.private
    returning * into r;
    if not found then
      return null;
    end if;
    insert into public.todo_guest (user_id, share_id, text, done, done_at, created_at, prio, pos, wv_date)
    values (r.user_id, v_share, r.text, r.done, r.done_at, r.created_at, r.prio, coalesce(p_pos, r.pos), r.wv_date)
    returning * into g;
    return public.todo_guest_item_json(g);
  end if;
  -- the guest's private rows: not visible to Doc's login (policy above), so not movable either
  delete from public.todo_guest t
   where t.id = p_id and t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not t.private
  returning * into g;
  if not found then
    return null;
  end if;
  insert into public.todo (user_id, text, done, done_at, created_at, prio, pos, wv_date, shared_by)
  values (g.user_id, g.text, g.done, g.done_at, g.created_at, g.prio, coalesce(p_pos, g.pos), g.wv_date, null)
  returning * into r;
  return public.todo_item_json(r);
end $$;
revoke all on function public.todo_move(text, bigint, double precision) from public, anon;
grant execute on function public.todo_move(text, bigint, double precision) to authenticated, service_role;

create or replace function public.todo_shared_move(p_token text, p_from text, p_id bigint, p_pos double precision default null)
returns jsonb
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  v public.todo_share;
  r public.todo;
  g public.todo_guest;
begin
  v := public.todo_share_of(p_token);
  if p_from is null or p_from not in ('doc', 'own') then
    raise exception 'p_from must be doc or own' using errcode = '22023';
  end if;
  if p_from = 'doc' then
    delete from public.todo t
     where t.id = p_id and t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not t.private
    returning * into r;
    if not found then
      return null;
    end if;
    insert into public.todo_guest (user_id, share_id, text, done, done_at, created_at, prio, pos, wv_date)
    values (r.user_id, v.id, r.text, r.done, r.done_at, r.created_at, r.prio, coalesce(p_pos, r.pos), r.wv_date)
    returning * into g;
    return public.todo_guest_item_json(g);
  end if;
  delete from public.todo_guest t
   where t.id = p_id and t.share_id = v.id and not t.private
  returning * into g;
  if not found then
    return null;
  end if;
  insert into public.todo (user_id, text, done, done_at, created_at, prio, pos, wv_date, shared_by)
  values ('2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid, g.text, g.done, g.done_at, g.created_at, g.prio,
          coalesce(p_pos, g.pos), g.wv_date, v.id)
  returning * into r;
  return public.todo_item_json(r);
end $$;
revoke all on function public.todo_shared_move(text, text, bigint, double precision) from public;
grant execute on function public.todo_shared_move(text, text, bigint, double precision) to anon, authenticated, service_role;

commit;

notify pgrst, 'reload schema';

-- control (read-only; expected: 10 rows, ok = true in every one):
select 'column ' || c.table_name as what, (c.data_type = 'boolean' and c.is_nullable = 'NO') as ok
from information_schema.columns c
where c.table_schema = 'public' and c.table_name in ('todo', 'todo_guest') and c.column_name = 'private'
union all
select 'policy todo_guest_doc_all', p.qual like '%private%' and p.with_check like '%private%'
from pg_policies p
where p.schemaname = 'public' and p.tablename = 'todo_guest' and p.policyname = 'todo_guest_doc_all'
union all
select 'function ' || f.proname, f.prosrc like '%private%'
from pg_proc f join pg_namespace n on n.oid = f.pronamespace
where n.nspname = 'public'
  and f.proname in ('todo_item_json', 'todo_guest_item_json', 'todo_shared_rows', 'todo_shared_save',
                    'todo_shared_remove', 'todo_move', 'todo_shared_move')
order by 1;
