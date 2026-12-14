-- Tests for the pre-approved resident list (migration 0002).
--
-- Two behaviours matter and both are tested: the list is invisible and
-- untouchable through the API, and it gates sign-up only once populated.

\set ON_ERROR_STOP on
\set QUIET on
\pset tuples_only on
\pset format unaligned

\echo ''
\echo '=== THE LIST ITSELF IS NOT REACHABLE THROUGH THE API ==='

set role anon;
select tests.expect_error('anon CANNOT read the resident list',
  $$select count(*) from public.approved_emails$$);
select tests.expect_error('anon CANNOT add to the list',
  $$insert into public.approved_emails (email) values ('x@kgpian.iitkgp.ac.in')$$);
reset role;

set role authenticated;
set request.jwt.claims = '{"sub":"33333333-3333-3333-3333-333333333333"}';
select tests.expect_error('a signed-in user CANNOT read the list',
  $$select count(*) from public.approved_emails$$);
select tests.expect_error('a signed-in user CANNOT add themselves',
  $$insert into public.approved_emails (email) values ('me@kgpian.iitkgp.ac.in')$$);
select tests.expect_error('a signed-in user CANNOT remove anyone',
  $$delete from public.approved_emails$$);
reset role;
reset request.jwt.claims;

\echo ''
\echo '=== MODE A: LIST EMPTY -> any institute address, as before ==='

-- Content references profiles with ON DELETE RESTRICT, so dependants go first.
delete from public.notices;
delete from public.events;
delete from public.projects;
delete from public.opportunities;
delete from public.initiatives;
delete from public.approved_emails;
delete from public.profiles;
delete from auth.users;

select tests.expect_ok('student address accepted',
  $$insert into auth.users (email) values ('24im10056@kgpian.iitkgp.ac.in')$$);
select tests.expect_ok('staff address accepted',
  $$insert into auth.users (email) values ('warden.rph@iitkgp.ac.in')$$);
select tests.expect_error('outside address still refused',
  $$insert into auth.users (email) values ('someone@gmail.com')$$);

\echo ''
\echo '=== MODE B: LIST POPULATED -> residents only ==='

delete from public.profiles;
delete from auth.users;
insert into public.approved_emails (email, note) values
  ('22cs10001@kgpian.iitkgp.ac.in', 'B-204'),
  ('warden.rph@iitkgp.ac.in',       'Warden');

select tests.expect_ok('listed resident accepted',
  $$insert into auth.users (email) values ('22cs10001@kgpian.iitkgp.ac.in')$$);
select tests.expect_ok('listed warden accepted',
  $$insert into auth.users (email) values ('warden.rph@iitkgp.ac.in')$$);
select tests.expect_error('UNLISTED institute student refused',
  $$insert into auth.users (email) values ('24im10056@kgpian.iitkgp.ac.in')$$);
select tests.expect_error('outside address still refused',
  $$insert into auth.users (email) values ('someone@gmail.com')$$);

\echo ''
\echo '--- case and whitespace must not be a way around the list ---'
select tests.expect_error('UPPERCASE unlisted address refused',
  $$insert into auth.users (email) values ('24IM10056@KGPIAN.IITKGP.AC.IN')$$);
select tests.expect_ok('UPPERCASE listed address accepted',
  $$insert into auth.users (email) values ('22CS10001@KGPIAN.IITKGP.AC.IN')$$);

\echo ''
\echo '--- everyone who gets in is still a student, never staff ---'
select tests.expect_rows('no account self-assigned a staff role',
  $$select count(*) from public.profiles where role <> 'student'$$, 0);

\echo ''
\echo '=== cleanup so a rerun starts clean ==='
-- Content references profiles with ON DELETE RESTRICT, so dependants go first.
delete from public.notices;
delete from public.events;
delete from public.projects;
delete from public.opportunities;
delete from public.initiatives;
delete from public.approved_emails;
delete from public.profiles;
delete from auth.users;
select '  done';
