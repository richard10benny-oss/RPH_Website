-- RP Hall website backend
-- Schema, roles and row level security.
--
-- Design notes that matter for security:
--
-- 1. Supabase ships the anon key in the browser bundle. It is public by
--    design. Every protection below therefore lives in the database, not in
--    the frontend. Nothing here may rely on the client behaving.
--
-- 2. The default Supabase grants give `anon` and `authenticated` full table
--    privileges in `public`, with RLS as the only gate. We revoke those and
--    re-grant narrowly, so a missing policy fails closed rather than open.
--
-- 3. `role` lives on profiles and must never be self-assignable. Column level
--    UPDATE grants enforce that: a user simply has no privilege on the column,
--    so an UPDATE touching it is rejected before any policy runs.
--
-- 4. Policies must not SELECT from `profiles` directly, or the profiles policy
--    recurses into itself. `app_role()` is SECURITY DEFINER and bypasses RLS
--    for that one lookup.

begin;

-- ---------------------------------------------------------------------------
-- Roles
-- ---------------------------------------------------------------------------

create type public.user_role as enum ('student', 'hall_council', 'warden');

-- ---------------------------------------------------------------------------
-- Profiles
-- ---------------------------------------------------------------------------

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  name        text not null check (length(trim(name)) between 1 and 120),
  roll_no     text check (roll_no ~ '^[0-9]{2}[A-Z]{2}[0-9]{5}$'),
  department  text check (length(department) <= 120),
  role        public.user_role not null default 'student',
  created_at  timestamptz not null default now()
);

comment on column public.profiles.role is
  'Never self-assignable. Changed only by a service-role key (see grants below).';

-- ---------------------------------------------------------------------------
-- Role lookup
--
-- SECURITY DEFINER so it reads profiles without invoking RLS. Without this,
-- any policy of the form "is the caller council?" would recurse through the
-- profiles SELECT policy. search_path is pinned so the function cannot be
-- hijacked by a caller-controlled search_path.
-- ---------------------------------------------------------------------------

create or replace function public.app_role()
returns public.user_role
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select role from public.profiles where id = auth.uid();
$$;

revoke all on function public.app_role() from public, anon;
grant execute on function public.app_role() to authenticated;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select coalesce(
    (select role in ('hall_council', 'warden') from public.profiles where id = auth.uid()),
    false
  );
$$;

revoke all on function public.is_staff() from public, anon;
grant execute on function public.is_staff() to authenticated;

-- ---------------------------------------------------------------------------
-- Signup: institute email only, and a profile row per user
--
-- The email check is a hard database constraint, not a dashboard setting, so
-- it holds even if someone reconfigures the Supabase project later. Students
-- and council both use institute addresses; there is deliberately no path for
-- outside signups.
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if new.email is null
     or new.email !~* '@(kgpian\.)?iitkgp\.ac\.in$' then
    raise exception 'Registration is limited to IIT Kharagpur email addresses';
  end if;

  insert into public.profiles (id, name, role)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'name'), ''), split_part(new.email, '@', 1)),
    'student'            -- always student; elevation is a manual operation
  );

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Content tables
-- ---------------------------------------------------------------------------

create table public.notices (
  id           uuid primary key default gen_random_uuid(),
  category     text not null check (category in ('General', 'Events', 'Academics', 'Mess', 'Maintenance')),
  title        text not null check (length(trim(title)) between 1 and 200),
  body         text not null check (length(body) <= 4000),
  published_at timestamptz not null default now(),
  author_id    uuid not null references public.profiles (id) on delete restrict
);

create table public.events (
  id         uuid primary key default gen_random_uuid(),
  date       date not null,
  title      text not null check (length(trim(title)) between 1 and 200),
  place      text check (length(place) <= 200),
  author_id  uuid not null references public.profiles (id) on delete restrict,
  created_at timestamptz not null default now()
);

-- Student project showcase. The only table students may write to.
create table public.projects (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (length(trim(title)) between 1 and 200),
  summary     text not null check (length(summary) <= 2000),
  link        text check (link ~* '^https?://' and length(link) <= 500),
  author_id   uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  approved    boolean not null default false,
  created_at  timestamptz not null default now()
);

comment on column public.projects.approved is
  'Council moderates before a project is publicly visible. Unapproved rows are visible only to their author and staff.';

-- Recruitment and funding are council-curated content, not user submissions.
create table public.opportunities (
  id         uuid primary key default gen_random_uuid(),
  title      text not null check (length(trim(title)) between 1 and 200),
  org        text not null check (length(trim(org)) between 1 and 200),
  summary    text not null check (length(summary) <= 2000),
  link       text check (link ~* '^https?://' and length(link) <= 500),
  author_id  uuid not null references public.profiles (id) on delete restrict,
  created_at timestamptz not null default now()
);

create table public.initiatives (
  id         uuid primary key default gen_random_uuid(),
  title      text not null check (length(trim(title)) between 1 and 200),
  summary    text not null check (length(summary) <= 2000),
  contact    text check (length(contact) <= 200),
  author_id  uuid not null references public.profiles (id) on delete restrict,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Moderation guard
--
-- Students and council are both the `authenticated` database role, so a
-- column level grant cannot separate them: granting UPDATE(approved) to
-- `authenticated` grants it to students too. The RLS policy cannot help
-- either, because a student legitimately may update their own row -- the
-- policy sees a permitted row, not a forbidden column.
--
-- This trigger is therefore the only thing standing between a student and
-- self-publishing to the public site. It is not decoration.
-- ---------------------------------------------------------------------------

create or replace function public.guard_project_approval()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if new.approved is distinct from old.approved and not public.is_staff() then
    raise exception 'Only the hall council may approve or unapprove a project'
      using errcode = '42501';
  end if;

  -- Ownership is immutable: a row may not be handed to another account.
  if new.author_id is distinct from old.author_id then
    raise exception 'A project''s author cannot be changed'
      using errcode = '42501';
  end if;

  return new;
end;
$$;

create trigger projects_guard_approval
  before update on public.projects
  for each row execute function public.guard_project_approval();

create index on public.notices (published_at desc);
create index on public.events (date);
create index on public.projects (author_id);
create index on public.projects (approved, created_at desc);

-- ---------------------------------------------------------------------------
-- Grants
--
-- Revoke the permissive Supabase defaults first. Anything not granted below
-- is denied regardless of policies.
-- ---------------------------------------------------------------------------

revoke all on all tables in schema public from anon, authenticated;

-- Public, read-only content. Anonymous visitors are the main audience.
grant select on public.notices, public.events, public.opportunities, public.initiatives to anon, authenticated;
grant select on public.projects to anon, authenticated;

-- Profiles are never readable anonymously.
grant select on public.profiles to authenticated;

-- A user may edit only these columns of their own profile. `role` is absent,
-- so privilege escalation is impossible at the SQL level, not merely unwise.
grant update (name, roll_no, department) on public.profiles to authenticated;

-- Students submit projects.
grant insert (title, summary, link) on public.projects to authenticated;
grant update (title, summary, link) on public.projects to authenticated;
grant delete on public.projects to authenticated;

-- Council-managed content. RLS, not grants, distinguishes council from
-- students here: both share the `authenticated` database role, so a column
-- grant cannot tell them apart.
grant insert, update, delete on public.notices, public.events, public.opportunities, public.initiatives to authenticated;

-- `approved` is granted to every authenticated user because students and
-- council are the same database role. The trigger below is what actually
-- restricts it -- see guard_project_approval().
grant update (approved) on public.projects to authenticated;

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------

alter table public.profiles      enable row level security;
alter table public.notices       enable row level security;
alter table public.events        enable row level security;
alter table public.projects      enable row level security;
alter table public.opportunities enable row level security;
alter table public.initiatives   enable row level security;

alter table public.profiles      force row level security;
alter table public.notices       force row level security;
alter table public.projects      force row level security;

-- Profiles -------------------------------------------------------------------
-- A student sees their own row and nothing else. Staff see everyone, because
-- they administer accounts. Names shown publicly on the site come from the
-- static council data file, not from this table, so no public read is needed.

create policy profiles_select_self on public.profiles
  for select to authenticated
  using (id = auth.uid() or public.is_staff());

create policy profiles_update_self on public.profiles
  for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- Notices --------------------------------------------------------------------

create policy notices_public_read on public.notices
  for select to anon, authenticated
  using (true);

create policy notices_staff_write on public.notices
  for insert to authenticated
  with check (public.is_staff() and author_id = auth.uid());

create policy notices_staff_update on public.notices
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy notices_staff_delete on public.notices
  for delete to authenticated
  using (public.is_staff());

-- Events ---------------------------------------------------------------------

create policy events_public_read on public.events
  for select to anon, authenticated
  using (true);

create policy events_staff_write on public.events
  for insert to authenticated
  with check (public.is_staff() and author_id = auth.uid());

create policy events_staff_update on public.events
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy events_staff_delete on public.events
  for delete to authenticated
  using (public.is_staff());

-- Projects -------------------------------------------------------------------
-- Approved projects are public. An author always sees their own, approved or
-- not. Staff see everything in order to moderate.

create policy projects_public_read on public.projects
  for select to anon
  using (approved);

create policy projects_read on public.projects
  for select to authenticated
  using (approved or author_id = auth.uid() or public.is_staff());

-- author_id defaults to auth.uid() and is not in the INSERT grant, so a
-- caller cannot post as somebody else. The check is belt and braces.
create policy projects_insert_own on public.projects
  for insert to authenticated
  with check (author_id = auth.uid());

create policy projects_update_own on public.projects
  for update to authenticated
  using (author_id = auth.uid() or public.is_staff())
  with check (author_id = auth.uid() or public.is_staff());

create policy projects_delete_own on public.projects
  for delete to authenticated
  using (author_id = auth.uid() or public.is_staff());

-- Opportunities and initiatives ----------------------------------------------

create policy opportunities_public_read on public.opportunities
  for select to anon, authenticated
  using (true);

create policy opportunities_staff_write on public.opportunities
  for insert to authenticated
  with check (public.is_staff() and author_id = auth.uid());

create policy opportunities_staff_update on public.opportunities
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy opportunities_staff_delete on public.opportunities
  for delete to authenticated
  using (public.is_staff());

create policy initiatives_public_read on public.initiatives
  for select to anon, authenticated
  using (true);

create policy initiatives_staff_write on public.initiatives
  for insert to authenticated
  with check (public.is_staff() and author_id = auth.uid());

create policy initiatives_staff_update on public.initiatives
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy initiatives_staff_delete on public.initiatives
  for delete to authenticated
  using (public.is_staff());

commit;
