-- Doc's to-do list: three levels of sub-items (22.12.2026). Doc asked: "Könnte ich da jetzt machen, Montag einkaufen und
-- dann unter Einkaufen noch die einzelnen Punkte oder haben wir nur eine Ebenentiefe?" - and on "only one": "ja, eine dritte
-- Ebene wäre gut. Bitte einbauen lassen." So Montag -> Einkaufen -> Milch: an item, a sub-item under it, and one more
-- level under that. Never deeper.
--
-- Level 1 = a plain item, level 2 = under one, level 3 = under one of those. An item goes under another one only when the
-- whole of it fits: the parent's level plus the levels the item brings along (itself 1, with sub-items 2, with sub-items of
-- those 3) at most 3 - else 22023 "max three levels". Never under itself or under one of its own sub-items: 22023 "not
-- under itself". Everything else as in 20261219_todo_parent.sql: same list, the parent's priority, no WV of its own, a
-- surprise with its parent.
--
-- todo_parent_guard / todo_guest_parent_guard    the depth and loop checks above (only when parent_id is set or changes);
--                                                 their triggers stay as they are.
-- todo_parent_cascade_trg / _guest_ (triggers)   now also after an update of parent_id: an item that goes under another
--                                                 one with what is under it gets the parent's priority from the guard,
--                                                 and that has to reach its sub-items too (an "update of prio" trigger
--                                                 does not see a change made by a before trigger). The functions stay;
--                                                 a sub-item's new priority fires its own cascade, down to the third level.
-- todo_shared_rows                                + the checked items under a checked sub-item of an open item (they still
--                                                   stand under it on the guest's page); share object + "levels": 3.
-- todo_move / todo_shared_move                    an item takes all of its sub-items along (both levels, each with a new
--                                                 id under its parent's new id); goes under another item when it fits
--                                                 (the guard decides); "kids" lists every row that came along, each with
--                                                 "was" = its id in the old list. A surprise below it stays behind as a
--                                                 plain item with what is under it, as before. Signatures unchanged.
-- todo_tree_to_guest / todo_tree_to_doc           new, internal (no grant): the move itself, once for both callers.
-- Unchanged: the columns, todo_shared_save (the guard does the checking), todo_shared_remove (open items under a deleted
-- one become plain items by the foreign key), the history triggers, the todo-mail function, the morning briefing (reads
-- the open items flat by prio, pos).
--
-- Apply: SQL editor. Idempotent (safe to re-run). Needs 20261219_todo_parent.sql.

begin;

-- ---------- at most three levels, no loops; a sub-item follows its parent ----------
create or replace function public.todo_parent_guard() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  p      public.todo;
  v_up   bigint;
  v_lvl  int := 1;   -- the new parent's level (1 = a plain item)
  v_own  int := 1;   -- the levels the item brings along (1 = none under it)
begin
  if new.parent_id is null then
    return new;
  end if;
  if new.parent_id = new.id then
    raise exception 'not under itself' using errcode = '22023';
  end if;
  select * into p from public.todo t where t.id = new.parent_id;
  if not found or p.user_id is distinct from new.user_id then
    raise exception 'parent not in this list' using errcode = '22023';
  end if;
  if tg_op = 'INSERT' or new.parent_id is distinct from old.parent_id then
    v_up := p.parent_id;
    while v_up is not null loop
      if v_up = new.id then
        raise exception 'not under itself' using errcode = '22023';
      end if;
      v_lvl := v_lvl + 1;
      if v_lvl >= 3 then
        raise exception 'max three levels' using errcode = '22023';
      end if;
      select t.parent_id into v_up from public.todo t where t.id = v_up;
    end loop;
    if exists (select 1 from public.todo c join public.todo g on g.parent_id = c.id where c.parent_id = new.id) then
      v_own := 3;
    elsif exists (select 1 from public.todo c where c.parent_id = new.id) then
      v_own := 2;
    end if;
    if v_lvl + v_own > 3 then
      raise exception 'max three levels' using errcode = '22023';
    end if;
  end if;
  new.prio    := p.prio;
  new.wv_date := null;
  new.private := new.private or p.private;
  return new;
end $$;
revoke all on function public.todo_parent_guard() from public, anon, authenticated;

create or replace function public.todo_guest_parent_guard() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  p      public.todo_guest;
  v_up   bigint;
  v_lvl  int := 1;
  v_own  int := 1;
begin
  if new.parent_id is null then
    return new;
  end if;
  if new.parent_id = new.id then
    raise exception 'not under itself' using errcode = '22023';
  end if;
  select * into p from public.todo_guest t where t.id = new.parent_id;
  if not found or p.share_id is distinct from new.share_id then
    raise exception 'parent not in this list' using errcode = '22023';
  end if;
  if tg_op = 'INSERT' or new.parent_id is distinct from old.parent_id then
    v_up := p.parent_id;
    while v_up is not null loop
      if v_up = new.id then
        raise exception 'not under itself' using errcode = '22023';
      end if;
      v_lvl := v_lvl + 1;
      if v_lvl >= 3 then
        raise exception 'max three levels' using errcode = '22023';
      end if;
      select t.parent_id into v_up from public.todo_guest t where t.id = v_up;
    end loop;
    if exists (select 1 from public.todo_guest c join public.todo_guest g on g.parent_id = c.id where c.parent_id = new.id) then
      v_own := 3;
    elsif exists (select 1 from public.todo_guest c where c.parent_id = new.id) then
      v_own := 2;
    end if;
    if v_lvl + v_own > 3 then
      raise exception 'max three levels' using errcode = '22023';
    end if;
  end if;
  new.prio    := p.prio;
  new.wv_date := null;
  new.private := new.private or p.private;
  return new;
end $$;
revoke all on function public.todo_guest_parent_guard() from public, anon, authenticated;

-- a parent's new priority, and a surprise made or lifted, go to its sub-items - also when the guard set them because the
-- item went under another one (same functions as in 20261219_todo_parent.sql, the trigger now also watches parent_id)
drop trigger if exists todo_parent_cascade_trg on public.todo;
create trigger todo_parent_cascade_trg after update of prio, private, parent_id on public.todo
  for each row when (old.prio is distinct from new.prio or old.private is distinct from new.private)
  execute function public.todo_parent_cascade();

drop trigger if exists todo_guest_parent_cascade_trg on public.todo_guest;
create trigger todo_guest_parent_cascade_trg after update of prio, private, parent_id on public.todo_guest
  for each row when (old.prio is distinct from new.prio or old.private is distinct from new.private)
  execute function public.todo_guest_parent_cascade();

-- ---------- the guest's page: + the checked items under a checked sub-item of an open item ----------
-- both lists at once: open items by prio, pos; then the last 100 checked ones, last checked first; then the checked items
-- that still stand under an open one (directly, or under a checked sub-item of it) and are not among those 100.
-- Doc's private items never.
create or replace function public.todo_shared_rows(p_token text)
returns jsonb
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare
  v     public.todo_share;
  v_doc jsonb;
  v_own jsonb;
begin
  v := public.todo_share_of(p_token);

  with d as (
    select * from public.todo t
     where t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and t.done and not t.private
     order by t.done_at desc, t.id desc limit 100
  )
  select coalesce((select jsonb_agg(public.todo_item_json(t) order by t.prio, t.pos, t.id)
                     from public.todo t
                    where t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not t.done and not t.private), '[]'::jsonb)
      || coalesce((select jsonb_agg(public.todo_item_json(d) order by d.done_at desc, d.id desc) from d), '[]'::jsonb)
      || coalesce((select jsonb_agg(public.todo_item_json(k) order by k.done_at desc, k.id desc)
                     from public.todo k join public.todo p on p.id = k.parent_id
                     left join public.todo gp on gp.id = p.parent_id
                    where k.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and k.done and not k.private
                      and not p.private
                      and (not p.done or (gp.id is not null and not gp.done and not gp.private))
                      and not exists (select 1 from d where d.id = k.id)), '[]'::jsonb)
    into v_doc;

  with d as (
    select * from public.todo_guest t
     where t.share_id = v.id and t.done
     order by t.done_at desc, t.id desc limit 100
  )
  select coalesce((select jsonb_agg(public.todo_guest_item_json(t) order by t.prio, t.pos, t.id)
                     from public.todo_guest t
                    where t.share_id = v.id and not t.done), '[]'::jsonb)
      || coalesce((select jsonb_agg(public.todo_guest_item_json(d) order by d.done_at desc, d.id desc) from d), '[]'::jsonb)
      || coalesce((select jsonb_agg(public.todo_guest_item_json(k) order by k.done_at desc, k.id desc)
                     from public.todo_guest k join public.todo_guest p on p.id = k.parent_id
                     left join public.todo_guest gp on gp.id = p.parent_id
                    where k.share_id = v.id and k.done
                      and (not p.done or (gp.id is not null and not gp.done))
                      and not exists (select 1 from d where d.id = k.id)), '[]'::jsonb)
    into v_own;

  return jsonb_build_object('share', jsonb_build_object('id', v.id, 'label', v.label, 'surprises', true, 'kids', true,
                                                        'levels', 3),
                            'doc', v_doc, 'own', v_own);
end $$;
revoke all on function public.todo_shared_rows(text) from public;
grant execute on function public.todo_shared_rows(text) to anon, authenticated, service_role;

-- ---------- moving between the lists: the whole item, all of its levels ----------
-- Doc's item r (locked by the caller, no surprise) into the guest's list of share p_share: at p_pos (null = as it was),
-- under p_parent there (null = a plain item; the caller has checked that it may be seen). His surprises below it stay with
-- him as plain items, with what is under them. The old rows go (the history keeps them), the new ones get new ids, each
-- under its parent's new id; the guard of todo_guest refuses a fourth level. Returns the item + "kids" (every row that came
-- along, sub-items first, each with "was" = its old id).
create or replace function public.todo_tree_to_guest(r public.todo, p_share bigint, p_pos double precision, p_parent bigint)
returns jsonb
language plpgsql volatile set search_path = public, pg_temp as $$
declare
  k1     public.todo[];
  k2     public.todo[];
  kr     public.todo;
  g      public.todo_guest;
  kg     public.todo_guest;
  v_new  jsonb;
  v_kids jsonb := '[]'::jsonb;
begin
  update public.todo c set parent_id = null
   where c.private
     and (c.parent_id = r.id
          or c.parent_id in (select k.id from public.todo k where k.parent_id = r.id and not k.private));
  select coalesce(array_agg(c order by c.pos, c.id), '{}') into k1 from public.todo c where c.parent_id = r.id;
  select coalesce(array_agg(c order by c.pos, c.id), '{}') into k2 from public.todo c
   where c.parent_id in (select k.id from public.todo k where k.parent_id = r.id);
  delete from public.todo c where c.parent_id in (select k.id from public.todo k where k.parent_id = r.id);
  delete from public.todo c where c.parent_id = r.id;
  delete from public.todo t where t.id = r.id;
  insert into public.todo_guest (user_id, share_id, text, done, done_at, created_at, prio, pos, wv_date, parent_id)
  values (r.user_id, p_share, r.text, r.done, r.done_at, r.created_at, r.prio, coalesce(p_pos, r.pos), r.wv_date, p_parent)
  returning * into g;
  v_new := jsonb_build_object(r.id::text, g.id);
  foreach kr in array k1 || k2 loop
    insert into public.todo_guest (user_id, share_id, text, done, done_at, created_at, prio, pos, wv_date, parent_id)
    values (kr.user_id, p_share, kr.text, kr.done, kr.done_at, kr.created_at, g.prio, kr.pos, null,
            (v_new ->> kr.parent_id::text)::bigint)
    returning * into kg;
    v_new := v_new || jsonb_build_object(kr.id::text, kg.id);
    v_kids := v_kids || jsonb_build_array(public.todo_guest_item_json(kg) || jsonb_build_object('was', kr.id));
  end loop;
  return public.todo_guest_item_json(g) || jsonb_build_object('kids', v_kids);
end $$;
revoke all on function public.todo_tree_to_guest(public.todo, bigint, double precision, bigint) from public, anon, authenticated;

-- the guest's item g (locked by the caller, no surprise) into Doc's list the same way; p_shared_by = the share when she
-- moves it herself (as if she had added it), null when Doc does. Her surprises below it stay with her.
create or replace function public.todo_tree_to_doc(g public.todo_guest, p_shared_by bigint, p_pos double precision,
                                                   p_parent bigint)
returns jsonb
language plpgsql volatile set search_path = public, pg_temp as $$
declare
  k1     public.todo_guest[];
  k2     public.todo_guest[];
  kg     public.todo_guest;
  r      public.todo;
  kr     public.todo;
  v_new  jsonb;
  v_kids jsonb := '[]'::jsonb;
begin
  update public.todo_guest c set parent_id = null
   where c.private
     and (c.parent_id = g.id
          or c.parent_id in (select k.id from public.todo_guest k where k.parent_id = g.id and not k.private));
  select coalesce(array_agg(c order by c.pos, c.id), '{}') into k1 from public.todo_guest c where c.parent_id = g.id;
  select coalesce(array_agg(c order by c.pos, c.id), '{}') into k2 from public.todo_guest c
   where c.parent_id in (select k.id from public.todo_guest k where k.parent_id = g.id);
  delete from public.todo_guest c where c.parent_id in (select k.id from public.todo_guest k where k.parent_id = g.id);
  delete from public.todo_guest c where c.parent_id = g.id;
  delete from public.todo_guest t where t.id = g.id;
  insert into public.todo (user_id, text, done, done_at, created_at, prio, pos, wv_date, shared_by, parent_id)
  values ('2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid, g.text, g.done, g.done_at, g.created_at, g.prio,
          coalesce(p_pos, g.pos), g.wv_date, p_shared_by, p_parent)
  returning * into r;
  v_new := jsonb_build_object(g.id::text, r.id);
  foreach kg in array k1 || k2 loop
    insert into public.todo (user_id, text, done, done_at, created_at, prio, pos, wv_date, shared_by, parent_id)
    values ('2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid, kg.text, kg.done, kg.done_at, kg.created_at, r.prio, kg.pos, null,
            p_shared_by, (v_new ->> kg.parent_id::text)::bigint)
    returning * into kr;
    v_new := v_new || jsonb_build_object(kg.id::text, kr.id);
    v_kids := v_kids || jsonb_build_array(public.todo_item_json(kr) || jsonb_build_object('was', kg.id));
  end loop;
  return public.todo_item_json(r) || jsonb_build_object('kids', v_kids);
end $$;
revoke all on function public.todo_tree_to_doc(public.todo_guest, bigint, double precision, bigint) from public, anon, authenticated;

-- Doc's page. p_parent: the item's parent in the list it moves into (null = a plain item there), one the caller sees - Doc's
-- login never a private item of the guest's.
create or replace function public.todo_move(p_from text, p_id bigint, p_pos double precision default null,
                                            p_parent bigint default null)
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
    select * into r from public.todo t
     where t.id = p_id and t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not t.private
       for update;
    if not found then
      return null;
    end if;
    if p_parent is not null
       and not exists (select 1 from public.todo_guest p where p.id = p_parent and p.share_id = v_share and not p.private) then
      raise exception 'parent not in this list' using errcode = '22023';
    end if;
    return public.todo_tree_to_guest(r, v_share, p_pos, p_parent);
  end if;
  -- the guest's private rows: not visible to Doc's login (policy of 20261218_todo_private.sql), so not movable either
  select * into g from public.todo_guest t
   where t.id = p_id and t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not t.private
     for update;
  if not found then
    return null;
  end if;
  if p_parent is not null
     and not exists (select 1 from public.todo p where p.id = p_parent
                       and p.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid) then
    raise exception 'parent not in this list' using errcode = '22023';
  end if;
  return public.todo_tree_to_doc(g, null, p_pos, p_parent);
end $$;
revoke all on function public.todo_move(text, bigint, double precision, bigint) from public, anon;
grant execute on function public.todo_move(text, bigint, double precision, bigint) to authenticated, service_role;

-- the guest's page: p_parent never one of Doc's private items (she does not see them); what she moves into Doc's list
-- carries shared_by, as if she had added it
create or replace function public.todo_shared_move(p_token text, p_from text, p_id bigint, p_pos double precision default null,
                                                   p_parent bigint default null)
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
    select * into r from public.todo t
     where t.id = p_id and t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not t.private
       for update;
    if not found then
      return null;
    end if;
    if p_parent is not null
       and not exists (select 1 from public.todo_guest p where p.id = p_parent and p.share_id = v.id) then
      raise exception 'parent not in this list' using errcode = '22023';
    end if;
    return public.todo_tree_to_guest(r, v.id, p_pos, p_parent);
  end if;
  select * into g from public.todo_guest t
   where t.id = p_id and t.share_id = v.id and not t.private
     for update;
  if not found then
    return null;
  end if;
  if p_parent is not null
     and not exists (select 1 from public.todo p where p.id = p_parent
                       and p.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not p.private) then
    raise exception 'parent not in this list' using errcode = '22023';
  end if;
  return public.todo_tree_to_doc(g, v.id, p_pos, p_parent);
end $$;
revoke all on function public.todo_shared_move(text, text, bigint, double precision, bigint) from public;
grant execute on function public.todo_shared_move(text, text, bigint, double precision, bigint) to anon, authenticated, service_role;

commit;

notify pgrst, 'reload schema';

-- control (read-only; expected: 13 rows, ok = true in every one):
select 'guard ' || f.proname as what, f.prosrc like '%max three levels%' and f.prosrc like '%not under itself%' as ok
from pg_proc f join pg_namespace n on n.oid = f.pronamespace
where n.nspname = 'public' and f.proname in ('todo_parent_guard', 'todo_guest_parent_guard')
union all
select 'trigger ' || t.tgname, t.tgenabled = 'O'
from pg_trigger t
where not t.tgisinternal and t.tgname in ('todo_parent_guard_trg', 'todo_guest_parent_guard_trg')
union all
select 'cascade ' || t.tgname || ' watches parent_id', t.tgenabled = 'O' and pg_get_triggerdef(t.oid) like '%parent_id%'
from pg_trigger t
where not t.tgisinternal and t.tgname in ('todo_parent_cascade_trg', 'todo_guest_parent_cascade_trg')
union all
select 'rows: levels 3', bool_and(f.prosrc like '%''levels'', 3%')
from pg_proc f join pg_namespace n on n.oid = f.pronamespace
where n.nspname = 'public' and f.proname = 'todo_shared_rows'
union all
select 'move ' || f.proname, count(*) = 1 and bool_and(f.prosrc like '%todo_tree_to_%')
from pg_proc f join pg_namespace n on n.oid = f.pronamespace
where n.nspname = 'public' and f.proname in ('todo_move', 'todo_shared_move')
group by f.proname
union all
select 'internal ' || f.proname, not has_function_privilege('anon', f.oid, 'execute')
                                 and not has_function_privilege('authenticated', f.oid, 'execute')
from pg_proc f join pg_namespace n on n.oid = f.pronamespace
where n.nspname = 'public' and f.proname in ('todo_tree_to_guest', 'todo_tree_to_doc')
union all
select 'grant todo_move: authenticated only',
       has_function_privilege('authenticated', 'public.todo_move(text, bigint, double precision, bigint)', 'execute')
       and not has_function_privilege('anon', 'public.todo_move(text, bigint, double precision, bigint)', 'execute')
union all
select 'grant todo_shared_move: anon too',
       has_function_privilege('anon', 'public.todo_shared_move(text, text, bigint, double precision, bigint)', 'execute')
order by 1;
