-- A test pool never loses a code that is in use (Doc, 04.12.2026, 9a, Leistungstest 1). On top of
-- 20261105_quiz_codes.sql. NOT applied by the agent - Doc runs it in the Supabase SQL editor.
--
-- What happened: Mission Control (svp/leistungstest.html) keeps one code list per Lerngruppe, the server one per
-- test pool, and quiz_codes_set REPLACED the pool's list as a whole. The 9a list had been rebuilt for another
-- test (18 fresh codes); opening Mission Control for LT 1 (pool infotest9-lt1-a-v1-9a) put them in place of the
-- 20 codes of 06.11. - the two make-up pupils could not start any more, the 18 submissions of 06.11. lost their
-- names on the page.
--
-- Mission Control (svp-lt-codes.js) now compares its list with the pool before it writes and only adds codes. It
-- works without this file too, but then it can only put a list on a pool that has none and has to ask Doc before
-- anything else (the old quiz_codes_set still replaces). With this file:
--   quiz_codes_get  lists a pool for Doc: every code on its list or in use there (run, submission, leave) -
--                   codes only, never names - so Mission Control can show which submissions do not fit its list;
--   quiz_codes_add  only inserts, never deletes - what Mission Control calls by itself from now on;
--   quiz_codes_set  still replaces (only on Doc's click and yes), but never deletes a code in use.

-- 1. the pool as Mission Control compares it
create or replace function public.quiz_codes_get(p_quiz text)
returns table(code text, listed boolean, started boolean, submitted_at timestamptz)
language plpgsql
stable
security definer
set search_path to 'public'
as $function$
#variable_conflict use_column
begin
  if auth.uid() is distinct from '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid then
    raise exception 'not allowed';
  end if;
  return query
    with c as (select q.code from quiz_codes q where q.quiz = p_quiz),
    r as (select x.code from quiz_runs x where x.quiz = p_quiz
          union select l.code from quiz_leaves l where l.quiz = p_quiz),
    s as (select y.code, min(y.created_at) as at from quiz_submissions y
          where y.quiz = p_quiz and y.code is not null group by y.code),
    k as (select c.code from c union select r.code from r union select s.code from s)
    select k.code,
           exists (select 1 from c where c.code = k.code),
           exists (select 1 from r where r.code = k.code),
           (select s.at from s where s.code = k.code)
      from k
     order by k.code;
end $function$;

revoke execute on function public.quiz_codes_get(text) from public, anon;
grant execute on function public.quiz_codes_get(text) to authenticated, service_role;

-- 2. add codes to a pool - nothing is ever taken away
create or replace function public.quiz_codes_add(p_quiz text, p_codes text[])
returns integer
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_codes text[];
begin
  if auth.uid() is distinct from '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid then
    raise exception 'not allowed';
  end if;
  if coalesce(length(p_quiz), 0) not between 1 and 80 then
    raise exception 'bad payload';
  end if;
  -- ENDE is no pupil's code: its abort is the "Lösungen" switch of Mission Control
  select coalesce(array_agg(distinct c), '{}') into v_codes
    from (select upper(trim(x)) as c from unnest(coalesce(p_codes, '{}'::text[])) as x) s
    where c ~ '^[2-9A-HJ-NP-Z]{4}$' and c <> 'ENDE';
  if cardinality(v_codes) = 0 or cardinality(v_codes) > 120 then
    raise exception 'bad payload';
  end if;
  insert into quiz_codes (quiz, code)
    select p_quiz, unnest(v_codes)
    on conflict do nothing;
  return (select count(*)::int from quiz_codes where quiz = p_quiz);
end $function$;

revoke execute on function public.quiz_codes_add(text, text[]) from public, anon;
grant execute on function public.quiz_codes_add(text, text[]) to authenticated, service_role;

-- 3. the list of one pool, replaced - but a code with a run, a submission or a leave in that pool stays
create or replace function public.quiz_codes_set(p_quiz text, p_codes text[])
returns integer
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_codes text[];
begin
  if auth.uid() is distinct from '2889073e-cbb8-4ca1-ad48-5234abe40585'::uuid then
    raise exception 'not allowed';
  end if;
  if coalesce(length(p_quiz), 0) not between 1 and 80 then
    raise exception 'bad payload';
  end if;
  select coalesce(array_agg(distinct c), '{}') into v_codes
    from (select upper(trim(x)) as c from unnest(coalesce(p_codes, '{}'::text[])) as x) s
    where c ~ '^[2-9A-HJ-NP-Z]{4}$' and c <> 'ENDE';
  if cardinality(v_codes) = 0 or cardinality(v_codes) > 60 then
    raise exception 'bad payload';
  end if;
  delete from quiz_codes q
   where q.quiz = p_quiz and q.code <> all (v_codes)
     and not exists (select 1 from quiz_runs r where r.quiz = p_quiz and r.code = q.code)
     and not exists (select 1 from quiz_submissions s where s.quiz = p_quiz and s.code = q.code)
     and not exists (select 1 from quiz_leaves l where l.quiz = p_quiz and l.code = q.code);
  insert into quiz_codes (quiz, code)
    select p_quiz, unnest(v_codes)
    on conflict do nothing;
  return (select count(*)::int from quiz_codes where quiz = p_quiz);
end $function$;

revoke execute on function public.quiz_codes_set(text, text[]) from public, anon;
grant execute on function public.quiz_codes_set(text, text[]) to authenticated, service_role;
