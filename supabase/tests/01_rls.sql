-- Adversarial RLS tests.
--
-- Each test authenticates as a real role with a real JWT claim and then tries
-- to do something it must not be able to do. A test passes only when the
-- database refuses. "It works when I'm logged in" is not tested here on
-- purpose; the happy paths are checked only to prove the deny tests are not
-- passing because everything is broken.

\set ON_ERROR_STOP on
\set QUIET on
\pset tuples_only on
\pset format unaligned

create schema if not exists tests;

-- A denial only counts if it is a REAL denial. A missing table or column is a
-- broken schema, not a security control, and must fail loudly -- otherwise an
-- unapplied migration would make this whole suite look green.
--
--   42501 insufficient_privilege   grant or RLS refused        -> pass
--   P0001 raise_exception          our trigger refused         -> pass
--   23514 check_violation          our CHECK constraint        -> pass
--   23503 foreign_key_violation    referential guard           -> pass
--   anything else (42P01 undefined_table, 42703 undefined_column, ...)
--                                  the schema is wrong         -> FAIL
create or replace function tests.is_real_denial(state text)
returns boolean language sql immutable as $$
  select state in ('42501', 'P0001', '23514', '23503', '23505');
$$;

create or replace function tests.expect_error(label text, stmt text)
returns text language plpgsql as $$
begin
  execute stmt;
  return format('FAIL  %s  <-- STATEMENT SUCCEEDED, IT MUST NOT', label);
exception
  when others then
    if tests.is_real_denial(sqlstate) then
      return format('pass  %s  [%s]', label, sqlstate);
    end if;
    return format('FAIL  %s  <-- BROKEN, not denied [%s] %s',
                  label, sqlstate, replace(sqlerrm, E'\n', ' '));
end $$;

-- Reads are filtered silently by RLS rather than refused, so these assert on
-- the row count. An error here is always a failure.
create or replace function tests.expect_rows(label text, stmt text, want int)
returns text language plpgsql as $$
declare got int;
begin
  execute stmt into got;
  if got = want then
    return format('pass  %s  (%s rows)', label, got);
  end if;
  return format('FAIL  %s  <-- GOT %s ROWS, EXPECTED %s', label, got, want);
exception
  when others then
    return format('FAIL  %s  <-- ERRORED [%s] %s', label, sqlstate, replace(sqlerrm, E'\n', ' '));
end $$;

create or replace function tests.expect_ok(label text, stmt text)
returns text language plpgsql as $$
begin
  execute stmt;
  return format('pass  %s  (allowed, as intended)', label);
exception
  when others then return format('FAIL  %s  <-- SHOULD HAVE BEEN ALLOWED: %s', label, replace(sqlerrm, E'\n', ' '));
end $$;

grant usage on schema tests to anon, authenticated;
grant execute on all functions in schema tests to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Fixtures, created with a bypassrls role the way the Supabase service key
-- would.
-- ---------------------------------------------------------------------------

\echo ''
\echo '=== SIGNUP GATE ==='

select tests.expect_error(
  'outside email cannot register',
  $$insert into auth.users (email) values ('attacker@gmail.com')$$);

select tests.expect_error(
  'lookalike domain cannot register',
  $$insert into auth.users (email) values ('attacker@iitkgp.ac.in.evil.com')$$);

select tests.expect_ok(
  'institute email can register',
  $$insert into auth.users (id, email, raw_user_meta_data)
    values ('11111111-1111-1111-1111-111111111111', 'student.a@kgpian.iitkgp.ac.in', '{"name":"Student A"}')$$);

insert into auth.users (id, email, raw_user_meta_data) values
  ('22222222-2222-2222-2222-222222222222', 'student.b@kgpian.iitkgp.ac.in', '{"name":"Student B"}'),
  ('33333333-3333-3333-3333-333333333333', 'council@kgpian.iitkgp.ac.in',   '{"name":"Council Member"}');

select tests.expect_rows(
  'new signup is always role=student',
  $$select count(*) from public.profiles where role <> 'student'$$, 0);

-- Elevation is a manual, out-of-band operation, as it should be.
update public.profiles set role = 'hall_council' where id = '33333333-3333-3333-3333-333333333333';

-- Seed content as the council member.
insert into public.notices (category, title, body, author_id)
  values ('General', 'Hall meeting', 'Common room, 7pm.', '33333333-3333-3333-3333-333333333333');
insert into public.projects (title, summary, author_id, approved) values
  ('Approved project', 'visible to all', '11111111-1111-1111-1111-111111111111', true),
  ('Draft by A',       'private to A',   '11111111-1111-1111-1111-111111111111', false),
  ('Draft by B',       'private to B',   '22222222-2222-2222-2222-222222222222', false);

-- ---------------------------------------------------------------------------
\echo ''
\echo '=== ANONYMOUS VISITOR ==='
-- ---------------------------------------------------------------------------

set role anon;

-- Stronger than an empty result: anon holds no SELECT privilege on profiles
-- at all, so the attempt is refused outright rather than silently filtered.
select tests.expect_error('anon CANNOT read any profile',
  $$select count(*) from public.profiles$$);
select tests.expect_rows('anon CANNOT see unapproved projects',
  $$select count(*) from public.projects$$, 1);
select tests.expect_rows('anon CAN read notices',
  $$select count(*) from public.notices$$, 1);
select tests.expect_error('anon CANNOT post a notice',
  $$insert into public.notices (category,title,body,author_id)
    values ('General','x','y','33333333-3333-3333-3333-333333333333')$$);
select tests.expect_error('anon CANNOT insert a project',
  $$insert into public.projects (title,summary) values ('x','y')$$);
select tests.expect_error('anon CANNOT delete a notice',
  $$delete from public.notices$$);

reset role;

-- ---------------------------------------------------------------------------
\echo ''
\echo '=== STUDENT A (authenticated) ==='
-- ---------------------------------------------------------------------------

set role authenticated;
set request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111"}';

\echo '--- privilege escalation ---'
select tests.expect_error('student CANNOT promote self to council',
  $$update public.profiles set role = 'hall_council' where id = auth.uid()$$);
select tests.expect_error('student CANNOT promote self to warden',
  $$update public.profiles set role = 'warden' where id = auth.uid()$$);
select tests.expect_error('student CANNOT promote another user',
  $$update public.profiles set role = 'warden' where id = '22222222-2222-2222-2222-222222222222'$$);

\echo '--- reading other people ---'
select tests.expect_rows('student sees ONLY own profile',
  $$select count(*) from public.profiles$$, 1);
select tests.expect_rows('student CANNOT read B''s profile',
  $$select count(*) from public.profiles where id = '22222222-2222-2222-2222-222222222222'$$, 0);
select tests.expect_rows('student CANNOT read B''s unapproved project',
  $$select count(*) from public.projects where title = 'Draft by B'$$, 0);
select tests.expect_rows('student CAN read own draft + approved',
  $$select count(*) from public.projects$$, 2);

\echo '--- writing other people''s rows ---'
select tests.expect_rows('student CANNOT edit B''s profile name (0 rows affected)',
  $$with u as (update public.profiles set name='pwned'
               where id='22222222-2222-2222-2222-222222222222' returning 1)
    select count(*) from u$$, 0);
select tests.expect_rows('student CANNOT update B''s project',
  $$with u as (update public.projects set title='pwned' where title='Draft by B' returning 1)
    select count(*) from u$$, 0);
select tests.expect_rows('student CANNOT delete B''s project',
  $$with d as (delete from public.projects where title='Draft by B' returning 1)
    select count(*) from d$$, 0);

\echo '--- content tables ---'
select tests.expect_error('student CANNOT post a notice',
  $$insert into public.notices (category,title,body,author_id)
    values ('General','fake','fake',auth.uid())$$);
select tests.expect_rows('student CANNOT deface a notice (0 rows affected)',
  $$with u as (update public.notices set title='defaced' returning 1)
    select count(*) from u$$, 0);
select tests.expect_rows('student CANNOT delete a notice (0 rows affected)',
  $$with d as (delete from public.notices returning 1) select count(*) from d$$, 0);
select tests.expect_error('student CANNOT post an event',
  $$insert into public.events (date,title,author_id) values (current_date,'fake',auth.uid())$$);
select tests.expect_error('student CANNOT post an opportunity',
  $$insert into public.opportunities (title,org,summary,author_id) values ('x','y','z',auth.uid())$$);
select tests.expect_error('student CANNOT post a funding initiative',
  $$insert into public.initiatives (title,summary,author_id) values ('x','y',auth.uid())$$);

\echo '--- project submission and moderation ---'
select tests.expect_ok('student CAN submit own project',
  $$insert into public.projects (title,summary) values ('A new project','mine')$$);
select tests.expect_error('student CANNOT self-approve a project',
  $$update public.projects set approved = true where author_id = auth.uid()$$);
select tests.expect_error('student CANNOT forge author_id on insert',
  $$insert into public.projects (title,summary,author_id)
    values ('forged','posted as B','22222222-2222-2222-2222-222222222222')$$);

reset role;
reset request.jwt.claims;

\echo '--- confirm nothing was actually mutated ---'
select tests.expect_rows('B''s profile name intact',
  $$select count(*) from public.profiles
    where id='22222222-2222-2222-2222-222222222222' and name='Student B'$$, 1);
select tests.expect_rows('B''s project intact and still unapproved',
  $$select count(*) from public.projects where title='Draft by B' and not approved$$, 1);
select tests.expect_rows('notice not defaced',
  $$select count(*) from public.notices where title='Hall meeting'$$, 1);
select tests.expect_rows('student''s own project did NOT become approved',
  $$select count(*) from public.projects
    where author_id='11111111-1111-1111-1111-111111111111' and approved$$, 1);

-- ---------------------------------------------------------------------------
\echo ''
\echo '=== COUNCIL MEMBER (authenticated, role=hall_council) ==='
-- ---------------------------------------------------------------------------

set role authenticated;
set request.jwt.claims = '{"sub":"33333333-3333-3333-3333-333333333333"}';

select tests.expect_ok('council CAN post a notice',
  $$insert into public.notices (category,title,body,author_id) values ('Mess','Menu','New menu.',auth.uid())$$);
select tests.expect_ok('council CAN approve a project',
  $$update public.projects set approved = true where title = 'Draft by B'$$);
select tests.expect_rows('council CAN read all profiles',
  $$select count(*) from public.profiles$$, 3);
select tests.expect_error('council STILL cannot change roles',
  $$update public.profiles set role='warden' where id='11111111-1111-1111-1111-111111111111'$$);
select tests.expect_error('council CANNOT post a notice as someone else',
  $$insert into public.notices (category,title,body,author_id)
    values ('General','x','y','11111111-1111-1111-1111-111111111111')$$);

reset role;
reset request.jwt.claims;

-- ---------------------------------------------------------------------------
\echo ''
\echo '=== UNAUTHENTICATED authenticated-role (no JWT) ==='
-- A stolen anon key with the authenticated role set but no valid user.
-- ---------------------------------------------------------------------------

set role authenticated;
select tests.expect_rows('no-JWT caller sees no profiles',
  $$select count(*) from public.profiles$$, 0);
select tests.expect_rows('no-JWT caller sees only approved projects',
  $$select count(*) from public.projects where not approved$$, 0);
select tests.expect_error('no-JWT caller cannot insert a project',
  $$insert into public.projects (title,summary) values ('x','y')$$);
reset role;

\echo ''
\echo '=== TABLE EXPOSURE SWEEP ==='
\echo 'Every public table and what anon may do with it:'
select string_agg(
  format('  %-16s select=%s insert=%s update=%s delete=%s',
    c.relname,
    has_table_privilege('anon', c.oid, 'select'),
    has_table_privilege('anon', c.oid, 'insert'),
    has_table_privilege('anon', c.oid, 'update'),
    has_table_privilege('anon', c.oid, 'delete')),
  E'\n' order by c.relname)
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r';

\echo ''
\echo 'Tables without RLS enabled (must be none):'
select coalesce(string_agg('  ' || c.relname, E'\n'), '  (none)')
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity;
