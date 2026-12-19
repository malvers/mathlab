-- Doc's to-do list: sub-items (19.12.2026). Doc: "Ich mache mir ein Item einkaufen oder Lidl oder Aldi oder Rewe. Und jetzt
-- kaufe ich da ein Ginger Ale. Dann möchte ich das Ginger Ale zum Beispiel unter Lidl schieben können. Also dass du sozusagen
-- eine kleine Hierarchie hast." - "Oder ich mache eine Checkliste für Montag und schiebe alles, was ich Montag erledigen will,
-- unter Montag." - "Einklappen und aufklappen wäre schön, mit Anzahl dahinter". Asked what happens to open sub-items when
-- "Montag" is checked: "zurück in die normale Liste" (the app does that: they become plain items again).
--
-- todo.parent_id, todo_guest.parent_id   the item this one stands under, null = a plain item. One level only, and always in
--                                        the same list (a sub-item of the guest's item lives in todo_guest, of Doc's in todo).
--                                        Nullable without default: no table rewrite, the history triggers do not fire, the
--                                        grants and policies of both tables cover the column. Deleting an item makes its
--                                        sub-items plain items (on delete set null); the app deletes the checked ones with it.
-- Enforced here, not only in the app (todo_parent_guard / todo_guest_parent_guard, before insert or update):
--   the parent is another item of the same list (todo: same user_id, todo_guest: same share_id), is no sub-item itself, and
--   an item with sub-items never goes under another one - else 22023 "one level only" / "parent not in this list".
--   A sub-item takes its parent's priority, has no Wiedervorlage of its own (wv_date null - it comes back with its parent),
--   and is a surprise whenever its parent is one (private). Its own pos orders it among its siblings.
-- todo_parent_cascade / todo_guest_parent_cascade (after update of prio, private): a parent's new priority goes to its
--   sub-items, and so does a surprise being made or lifted (security definer: the guest's private rows are hidden from
--   Doc's login by the policy of 20261218_todo_private.sql, the cascade still reaches them).
-- The token functions and the moves know the column:
--   todo_item_json / todo_guest_item_json   + parent_id
--   todo_shared_rows                        + the checked sub-items of open items, also beyond the last 100 checked ones
--                                           (they stay under their item); share object + "kids": true, so the guest's page
--                                           knows this script ran
--   todo_shared_save                        + key parent_id (number or null); for list 'doc' never under one of Doc's
--                                           private items (she does not know them)
--   todo_move / todo_shared_move            + p_parent (default null): the item's parent in the list it moves into. An item
--                                           with sub-items takes them along (one transaction, each gets a new id there);
--                                           a private sub-item of a plain item stays behind as a plain item - a surprise
--                                           never moves into the other one's list. Returns the item + "kids": [...]. The
--                                           old signatures are dropped first (two of them would make PostgREST ambiguous).
-- Unchanged: todo_shared_remove (deletes checked items; open sub-items of a deleted one become plain items by the foreign
-- key), the history triggers, the todo-mail function (reads one row by id). The morning briefing reads the open items flat
-- by prio, pos - sub-items show there as items of their parent's priority.
-- Every function below is the one of 20261218_todo_private.sql plus the parent parts.
--
-- Apply: SQL editor. Idempotent (safe to re-run). Needs 20261122_todo_share.sql, 20261122b_todo_move.sql and
-- 20261218_todo_private.sql.

begin;

-- ---------- the column ----------
alter table public.todo       add column if not exists parent_id bigint references public.todo (id) on delete set null;
alter table public.todo_guest add column if not exists parent_id bigint references public.todo_guest (id) on delete set null;
create index if not exists todo_parent       on public.todo (parent_id)       where parent_id is not null;
create index if not exists todo_guest_parent on public.todo_guest (parent_id) where parent_id is not null;

-- ---------- one level, the same list; a sub-item follows its parent ----------
create or replace function public.todo_parent_guard() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  p public.todo;
begin
  if new.parent_id is null then
    return new;
  end if;
  if new.parent_id = new.id then
    raise exception 'one level only' using errcode = '22023';
  end if;
  select * into p from public.todo t where t.id = new.parent_id;
  if not found or p.user_id is distinct from new.user_id then
    raise exception 'parent not in this list' using errcode = '22023';
  end if;
  if p.parent_id is not null or exists (select 1 from public.todo c where c.parent_id = new.id) then
    raise exception 'one level only' using errcode = '22023';
  end if;
  new.prio    := p.prio;
  new.wv_date := null;
  new.private := new.private or p.private;
  return new;
end $$;
revoke all on function public.todo_parent_guard() from public, anon, authenticated;

drop trigger if exists todo_parent_guard_trg on public.todo;
create trigger todo_parent_guard_trg before insert or update on public.todo
  for each row execute function public.todo_parent_guard();

create or replace function public.todo_guest_parent_guard() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  p public.todo_guest;
begin
  if new.parent_id is null then
    return new;
  end if;
  if new.parent_id = new.id then
    raise exception 'one level only' using errcode = '22023';
  end if;
  select * into p from public.todo_guest t where t.id = new.parent_id;
  if not found or p.share_id is distinct from new.share_id then
    raise exception 'parent not in this list' using errcode = '22023';
  end if;
  if p.parent_id is not null or exists (select 1 from public.todo_guest c where c.parent_id = new.id) then
    raise exception 'one level only' using errcode = '22023';
  end if;
  new.prio    := p.prio;
  new.wv_date := null;
  new.private := new.private or p.private;
  return new;
end $$;
revoke all on function public.todo_guest_parent_guard() from public, anon, authenticated;

drop trigger if exists todo_guest_parent_guard_trg on public.todo_guest;
create trigger todo_guest_parent_guard_trg before insert or update on public.todo_guest
  for each row execute function public.todo_guest_parent_guard();

-- a parent's new priority, and a surprise made or lifted, go to its sub-items (they have none of their own)
create or replace function public.todo_parent_cascade() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  update public.todo c
     set prio    = new.prio,
         private = case when new.private is distinct from old.private then new.private else c.private end
   where c.parent_id = new.id
     and (c.prio is distinct from new.prio
          or (new.private is distinct from old.private and c.private is distinct from new.private));
  return null;
end $$;
revoke all on function public.todo_parent_cascade() from public, anon, authenticated;

drop trigger if exists todo_parent_cascade_trg on public.todo;
create trigger todo_parent_cascade_trg after update of prio, private on public.todo
  for each row when (old.prio is distinct from new.prio or old.private is distinct from new.private)
  execute function public.todo_parent_cascade();

create or replace function public.todo_guest_parent_cascade() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
  update public.todo_guest c
     set prio    = new.prio,
         private = case when new.private is distinct from old.private then new.private else c.private end
   where c.parent_id = new.id
     and (c.prio is distinct from new.prio
          or (new.private is distinct from old.private and c.private is distinct from new.private));
  return null;
end $$;
revoke all on function public.todo_guest_parent_cascade() from public, anon, authenticated;

drop trigger if exists todo_guest_parent_cascade_trg on public.todo_guest;
create trigger todo_guest_parent_cascade_trg after update of prio, private on public.todo_guest
  for each row when (old.prio is distinct from new.prio or old.private is distinct from new.private)
  execute function public.todo_guest_parent_cascade();

-- ---------- one item as the app reads it: + parent_id ----------
create or replace function public.todo_item_json(t public.todo) returns jsonb
language sql immutable set search_path = public, pg_temp as $$
  select jsonb_build_object('id', t.id, 'text', t.text, 'done', t.done, 'done_at', t.done_at, 'created_at', t.created_at,
                            'prio', t.prio, 'pos', t.pos, 'wv_date', t.wv_date, 'shared_by', t.shared_by, 'private', t.private,
                            'parent_id', t.parent_id)
$$;
revoke all on function public.todo_item_json(public.todo) from public, anon, authenticated;

create or replace function public.todo_guest_item_json(t public.todo_guest) returns jsonb
language sql immutable set search_path = public, pg_temp as $$
  select jsonb_build_object('id', t.id, 'text', t.text, 'done', t.done, 'done_at', t.done_at, 'created_at', t.created_at,
                            'prio', t.prio, 'pos', t.pos, 'wv_date', t.wv_date, 'private', t.private, 'parent_id', t.parent_id)
$$;
revoke all on function public.todo_guest_item_json(public.todo_guest) from public, anon, authenticated;

-- ---------- the guest's page ----------
-- both lists at once: open items by prio, pos; then the last 100 checked ones, last checked first; then the checked sub-items
-- of open items that are not among those 100 (they stay under their item). Doc's private items never.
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
                    where k.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and k.done and not k.private
                      and not p.done and not p.private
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
                    where k.share_id = v.id and k.done and not p.done
                      and not exists (select 1 from d where d.id = k.id)), '[]'::jsonb)
    into v_own;

  return jsonb_build_object('share', jsonb_build_object('id', v.id, 'label', v.label, 'surprises', true, 'kids', true),
                            'doc', v_doc, 'own', v_own);
end $$;
revoke all on function public.todo_shared_rows(text) from public;
grant execute on function public.todo_shared_rows(text) to anon, authenticated, service_role;

-- p_list 'doc' (Doc's items) or 'own' (the guest's); p_id null = a new item (text required, prio 2 and on top of its
-- priority unless given); otherwise only the keys given change. Keys: text, done, done_at (ignored: checking stamps
-- now(), unchecking clears it), prio (1-3), pos (number), wv_date ('YYYY-MM-DD' or null), private (true/false, list 'own'
-- only), parent_id (an item of the same list, or null = a plain item again; the guard above decides the rest). Any other key
-- is refused, so a misspelt one is never lost silently. Returns the saved item, or null when the id is not (any more) in
-- that list - Doc's private items count as not there.
create or replace function public.todo_shared_save(p_token text, p_list text, p_id bigint, p_item jsonb)
returns jsonb
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  v        public.todo_share;
  v_key    text;
  v_text   text;
  v_prio   smallint;
  v_pos    double precision;
  v_wv     date;
  v_done   boolean;
  v_priv   boolean;
  v_parent bigint;
  r        public.todo;
  g        public.todo_guest;
begin
  v := public.todo_share_of(p_token);
  if p_list is null or p_list not in ('doc', 'own') then
    raise exception 'p_list must be doc or own' using errcode = '22023';
  end if;
  if jsonb_typeof(p_item) is distinct from 'object' then
    raise exception 'p_item: one object expected' using errcode = '22023';
  end if;
  select k.jkey into v_key from jsonb_object_keys(p_item) as k(jkey)
    where k.jkey not in ('text', 'done', 'done_at', 'prio', 'pos', 'wv_date', 'private', 'parent_id')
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
  -- under another item of the same list; in Doc's list never under one of his surprises (she does not see them)
  if p_item ? 'parent_id' and jsonb_typeof(p_item -> 'parent_id') <> 'null' then
    if jsonb_typeof(p_item -> 'parent_id') <> 'number' or (p_item ->> 'parent_id') !~ '^\d{1,18}$' then
      raise exception 'parent_id must be an id or null' using errcode = '22023';
    end if;
    v_parent := (p_item ->> 'parent_id')::bigint;
    if p_list = 'doc' and not exists (select 1 from public.todo t where t.id = v_parent
                                         and t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not t.private) then
      raise exception 'parent not in this list' using errcode = '22023';
    end if;
    if p_list = 'own' and not exists (select 1 from public.todo_guest t where t.id = v_parent and t.share_id = v.id) then
      raise exception 'parent not in this list' using errcode = '22023';
    end if;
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
      insert into public.todo (user_id, text, done, done_at, prio, pos, wv_date, shared_by, parent_id)
      values ('2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid, v_text, coalesce(v_done, false),
              case when v_done then now() end, coalesce(v_prio, 2),
              coalesce(v_pos, -extract(epoch from now())), v_wv, v.id, v_parent)
      returning * into r;
      return public.todo_item_json(r);
    end if;
    insert into public.todo_guest (user_id, share_id, text, done, done_at, prio, pos, wv_date, private, parent_id)
    values ('2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid, v.id, v_text, coalesce(v_done, false),
            case when v_done then now() end, coalesce(v_prio, 2),
            coalesce(v_pos, -extract(epoch from now())), v_wv, coalesce(v_priv, false), v_parent)
    returning * into g;
    return public.todo_guest_item_json(g);
  end if;

  if p_item = '{}'::jsonb then
    raise exception 'nothing to change' using errcode = '22023';
  end if;
  if p_list = 'doc' then
    update public.todo t
       set text      = coalesce(v_text, t.text),
           prio      = case when p_item ? 'prio' then v_prio else t.prio end,
           pos       = case when p_item ? 'pos' then v_pos else t.pos end,
           wv_date   = case when p_item ? 'wv_date' then v_wv else t.wv_date end,
           done      = case when p_item ? 'done' then v_done else t.done end,
           done_at   = case when not p_item ? 'done' then t.done_at
                            when v_done then coalesce(case when t.done then t.done_at end, now()) end,
           parent_id = case when p_item ? 'parent_id' then v_parent else t.parent_id end
     where t.id = p_id and t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not t.private
    returning * into r;
    if not found then
      return null;
    end if;
    return public.todo_item_json(r);
  end if;
  update public.todo_guest t
     set text      = coalesce(v_text, t.text),
         prio      = case when p_item ? 'prio' then v_prio else t.prio end,
         pos       = case when p_item ? 'pos' then v_pos else t.pos end,
         wv_date   = case when p_item ? 'wv_date' then v_wv else t.wv_date end,
         done      = case when p_item ? 'done' then v_done else t.done end,
         done_at   = case when not p_item ? 'done' then t.done_at
                          when v_done then coalesce(case when t.done then t.done_at end, now()) end,
         private   = case when p_item ? 'private' then v_priv else t.private end,
         parent_id = case when p_item ? 'parent_id' then v_parent else t.parent_id end
   where t.id = p_id and t.share_id = v.id
  returning * into g;
  if not found then
    return null;
  end if;
  return public.todo_guest_item_json(g);
end $$;
revoke all on function public.todo_shared_save(text, text, bigint, jsonb) from public;
grant execute on function public.todo_shared_save(text, text, bigint, jsonb) to anon, authenticated, service_role;

-- ---------- moving between the lists: + p_parent, sub-items come along, never a private item ----------
drop function if exists public.todo_move(text, bigint, double precision);
drop function if exists public.todo_shared_move(text, text, bigint, double precision);

-- p_parent: the item's parent in the list it moves into (null = a plain item there). The parent must be one the caller sees:
-- Doc's login never a private item of the guest's. An item with sub-items never goes under another one.
create or replace function public.todo_move(p_from text, p_id bigint, p_pos double precision default null,
                                            p_parent bigint default null)
returns jsonb
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  v_share bigint;
  r       public.todo;
  g       public.todo_guest;
  rk      public.todo[];
  gk      public.todo_guest[];
  kr      public.todo;
  kg      public.todo_guest;
  v_kids  jsonb := '[]'::jsonb;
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
    -- his surprises under it stay with him, as plain items
    update public.todo c set parent_id = null where c.parent_id = r.id and c.private;
    select coalesce(array_agg(c order by c.pos, c.id), '{}') into rk from public.todo c where c.parent_id = r.id;
    if p_parent is not null then
      if cardinality(rk) > 0 then
        raise exception 'one level only' using errcode = '22023';
      end if;
      if not exists (select 1 from public.todo_guest p where p.id = p_parent and p.share_id = v_share and not p.private) then
        raise exception 'parent not in this list' using errcode = '22023';
      end if;
    end if;
    -- out of the old list (the history keeps every row), the item into the new one, its sub-items under its new id
    delete from public.todo c where c.parent_id = r.id;
    delete from public.todo t where t.id = r.id;
    insert into public.todo_guest (user_id, share_id, text, done, done_at, created_at, prio, pos, wv_date, parent_id)
    values (r.user_id, v_share, r.text, r.done, r.done_at, r.created_at, r.prio, coalesce(p_pos, r.pos), r.wv_date, p_parent)
    returning * into g;
    foreach kr in array rk loop
      insert into public.todo_guest (user_id, share_id, text, done, done_at, created_at, prio, pos, wv_date, parent_id)
      values (kr.user_id, v_share, kr.text, kr.done, kr.done_at, kr.created_at, g.prio, kr.pos, null, g.id)
      returning * into kg;
      v_kids := v_kids || jsonb_build_array(public.todo_guest_item_json(kg));
    end loop;
    return public.todo_guest_item_json(g) || jsonb_build_object('kids', v_kids);
  end if;
  -- the guest's private rows: not visible to Doc's login (policy of 20261218_todo_private.sql), so not movable either
  select * into g from public.todo_guest t
   where t.id = p_id and t.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not t.private
     for update;
  if not found then
    return null;
  end if;
  update public.todo_guest c set parent_id = null where c.parent_id = g.id and c.private;
  select coalesce(array_agg(c order by c.pos, c.id), '{}') into gk from public.todo_guest c where c.parent_id = g.id;
  if p_parent is not null then
    if cardinality(gk) > 0 then
      raise exception 'one level only' using errcode = '22023';
    end if;
    if not exists (select 1 from public.todo p where p.id = p_parent
                     and p.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid) then
      raise exception 'parent not in this list' using errcode = '22023';
    end if;
  end if;
  delete from public.todo_guest c where c.parent_id = g.id;
  delete from public.todo_guest t where t.id = g.id;
  insert into public.todo (user_id, text, done, done_at, created_at, prio, pos, wv_date, shared_by, parent_id)
  values (g.user_id, g.text, g.done, g.done_at, g.created_at, g.prio, coalesce(p_pos, g.pos), g.wv_date, null, p_parent)
  returning * into r;
  foreach kg in array gk loop
    insert into public.todo (user_id, text, done, done_at, created_at, prio, pos, wv_date, shared_by, parent_id)
    values (kg.user_id, kg.text, kg.done, kg.done_at, kg.created_at, r.prio, kg.pos, null, null, r.id)
    returning * into kr;
    v_kids := v_kids || jsonb_build_array(public.todo_item_json(kr));
  end loop;
  return public.todo_item_json(r) || jsonb_build_object('kids', v_kids);
end $$;
revoke all on function public.todo_move(text, bigint, double precision, bigint) from public, anon;
grant execute on function public.todo_move(text, bigint, double precision, bigint) to authenticated, service_role;

-- the guest's page: p_parent never one of Doc's private items (she does not see them); an item she moves into Doc's list
-- carries shared_by, its sub-items too, as if she had added them
create or replace function public.todo_shared_move(p_token text, p_from text, p_id bigint, p_pos double precision default null,
                                                   p_parent bigint default null)
returns jsonb
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  v      public.todo_share;
  r      public.todo;
  g      public.todo_guest;
  rk     public.todo[];
  gk     public.todo_guest[];
  kr     public.todo;
  kg     public.todo_guest;
  v_kids jsonb := '[]'::jsonb;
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
    -- Doc's surprises under it stay with him, as plain items
    update public.todo c set parent_id = null where c.parent_id = r.id and c.private;
    select coalesce(array_agg(c order by c.pos, c.id), '{}') into rk from public.todo c where c.parent_id = r.id;
    if p_parent is not null then
      if cardinality(rk) > 0 then
        raise exception 'one level only' using errcode = '22023';
      end if;
      if not exists (select 1 from public.todo_guest p where p.id = p_parent and p.share_id = v.id) then
        raise exception 'parent not in this list' using errcode = '22023';
      end if;
    end if;
    delete from public.todo c where c.parent_id = r.id;
    delete from public.todo t where t.id = r.id;
    insert into public.todo_guest (user_id, share_id, text, done, done_at, created_at, prio, pos, wv_date, parent_id)
    values (r.user_id, v.id, r.text, r.done, r.done_at, r.created_at, r.prio, coalesce(p_pos, r.pos), r.wv_date, p_parent)
    returning * into g;
    foreach kr in array rk loop
      insert into public.todo_guest (user_id, share_id, text, done, done_at, created_at, prio, pos, wv_date, parent_id)
      values (kr.user_id, v.id, kr.text, kr.done, kr.done_at, kr.created_at, g.prio, kr.pos, null, g.id)
      returning * into kg;
      v_kids := v_kids || jsonb_build_array(public.todo_guest_item_json(kg));
    end loop;
    return public.todo_guest_item_json(g) || jsonb_build_object('kids', v_kids);
  end if;
  select * into g from public.todo_guest t
   where t.id = p_id and t.share_id = v.id and not t.private
     for update;
  if not found then
    return null;
  end if;
  -- her surprises under it stay with her, as plain items
  update public.todo_guest c set parent_id = null where c.parent_id = g.id and c.private;
  select coalesce(array_agg(c order by c.pos, c.id), '{}') into gk from public.todo_guest c where c.parent_id = g.id;
  if p_parent is not null then
    if cardinality(gk) > 0 then
      raise exception 'one level only' using errcode = '22023';
    end if;
    if not exists (select 1 from public.todo p where p.id = p_parent
                     and p.user_id = '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid and not p.private) then
      raise exception 'parent not in this list' using errcode = '22023';
    end if;
  end if;
  delete from public.todo_guest c where c.parent_id = g.id;
  delete from public.todo_guest t where t.id = g.id;
  insert into public.todo (user_id, text, done, done_at, created_at, prio, pos, wv_date, shared_by, parent_id)
  values ('2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid, g.text, g.done, g.done_at, g.created_at, g.prio,
          coalesce(p_pos, g.pos), g.wv_date, v.id, p_parent)
  returning * into r;
  foreach kg in array gk loop
    insert into public.todo (user_id, text, done, done_at, created_at, prio, pos, wv_date, shared_by, parent_id)
    values ('2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid, kg.text, kg.done, kg.done_at, kg.created_at, r.prio, kg.pos, null,
            v.id, r.id)
    returning * into kr;
    v_kids := v_kids || jsonb_build_array(public.todo_item_json(kr));
  end loop;
  return public.todo_item_json(r) || jsonb_build_object('kids', v_kids);
end $$;
revoke all on function public.todo_shared_move(text, text, bigint, double precision, bigint) from public;
grant execute on function public.todo_shared_move(text, text, bigint, double precision, bigint) to anon, authenticated, service_role;

commit;

notify pgrst, 'reload schema';

-- control (read-only; expected: 14 rows, ok = true in every one):
select 'column ' || c.table_name || '.parent_id' as what, (c.data_type = 'bigint' and c.is_nullable = 'YES') as ok
from information_schema.columns c
where c.table_schema = 'public' and c.table_name in ('todo', 'todo_guest') and c.column_name = 'parent_id'
union all
select 'trigger ' || t.tgname, t.tgenabled = 'O'
from pg_trigger t
where not t.tgisinternal
  and t.tgname in ('todo_parent_guard_trg', 'todo_guest_parent_guard_trg', 'todo_parent_cascade_trg',
                   'todo_guest_parent_cascade_trg')
union all
select 'function ' || f.proname, count(*) = 1 and bool_and(f.prosrc like '%parent_id%')
from pg_proc f join pg_namespace n on n.oid = f.pronamespace
where n.nspname = 'public'
  and f.proname in ('todo_item_json', 'todo_guest_item_json', 'todo_shared_rows', 'todo_shared_save',
                    'todo_move', 'todo_shared_move')
group by f.proname
union all
select 'grant todo_move: authenticated only',
       has_function_privilege('authenticated', 'public.todo_move(text, bigint, double precision, bigint)', 'execute')
       and not has_function_privilege('anon', 'public.todo_move(text, bigint, double precision, bigint)', 'execute')
union all
select 'grant todo_shared_move: anon too',
       has_function_privilege('anon', 'public.todo_shared_move(text, text, bigint, double precision, bigint)', 'execute')
order by 1;
