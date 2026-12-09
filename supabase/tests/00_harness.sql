-- Emulates the parts of a Supabase project the migration depends on, so the
-- real migration can be applied and exercised against a stock Postgres.
--
-- Deliberately reproduces Supabase's PERMISSIVE defaults (usage on public,
-- ALL on tables to anon/authenticated). If the migration's own revokes are
-- wrong, the tests will show it rather than pass by accident.

create extension if not exists pgcrypto;

-- Roles are cluster-wide, so make this idempotent across reruns.
do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then
    create role anon nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'service_role') then
    create role service_role nologin bypassrls;
  end if;
end $$;

grant usage on schema public to anon, authenticated, service_role;

-- Supabase's default: everything open, RLS as the only gate.
alter default privileges in schema public
  grant all on tables to anon, authenticated, service_role;

create schema auth;
grant usage on schema auth to anon, authenticated, service_role;

create table auth.users (
  id                  uuid primary key default gen_random_uuid(),
  email               text unique,
  raw_user_meta_data  jsonb default '{}'::jsonb,
  created_at          timestamptz default now()
);

-- Mirrors Supabase's auth.uid(), including the nullif BEFORE the jsonb cast
-- so an absent or empty claim yields NULL rather than a syntax error.
create or replace function auth.uid()
returns uuid
language sql
stable
as $$
  select nullif(
    nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub',
    ''
  )::uuid;
$$;

grant execute on function auth.uid() to anon, authenticated, service_role;
