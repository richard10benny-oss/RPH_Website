-- Restrict student sign-up to a pre-approved list of residents.
--
-- Why: an institute address only proves someone is at IIT Kharagpur, not that
-- they live in R.P. Hall. Any of the ~14,000 students could otherwise create
-- an account here. The hall knows who its residents are, so the hall decides.
--
-- IMPORTANT -- how this behaves while the list is empty:
--
--   approved_emails EMPTY  -> any institute address may sign up, exactly as
--                             before this migration. Nothing changes yet.
--   approved_emails HAS ROWS -> an address must ALSO be on the list.
--
-- That is deliberate. Shipping an empty allowlist that blocks everyone would
-- lock out the council, including whoever has to populate it. The gate turns
-- itself on the moment the first resident is added, so there is no flag to
-- remember to flip. It can never admit a non-institute address either way:
-- the domain check below still runs first.
--
-- To see which mode you are in:
--   select count(*) as approved, count(*) = 0 as open_to_all_institute_emails
--   from public.approved_emails;

begin;

create table public.approved_emails (
  email      text primary key
             check (email = lower(trim(email))
                    and email ~* '@(kgpian\.)?iitkgp\.ac\.in$'),
  note       text check (length(note) <= 200),
  added_at   timestamptz not null default now()
);

comment on table public.approved_emails is
  'Residents permitted to sign up. Managed only with the service-role key: '
  'there are deliberately no grants for anon or authenticated, so no one can '
  'read the roll of residents or add themselves through the API.';

-- No grants at all. Not readable, not writable, not even by a signed-in
-- council member -- this is a list of who lives where, and it stays server
-- side. Manage it in the Supabase SQL editor.
revoke all on public.approved_emails from anon, authenticated;

alter table public.approved_emails enable row level security;
alter table public.approved_emails force row level security;
-- No policies either. With RLS on and no policy, every request is refused.

-- ---------------------------------------------------------------------------
-- Signup gate
--
-- Replaces the trigger function from 0001. Same domain rule, plus the
-- allowlist. SECURITY DEFINER so it can read approved_emails, which nothing
-- else can.
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  addr        text := lower(trim(new.email));
  list_in_use boolean;
begin
  if addr is null or addr !~* '@(kgpian\.)?iitkgp\.ac\.in$' then
    raise exception 'Registration is limited to IIT Kharagpur email addresses';
  end if;

  select exists (select 1 from public.approved_emails) into list_in_use;

  if list_in_use and not exists (
       select 1 from public.approved_emails where email = addr
     ) then
    raise exception
      'This address is not on the list of R.P. Hall residents. Ask the hall council to add you.';
  end if;

  insert into public.profiles (id, name, role)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'name'), ''), split_part(addr, '@', 1)),
    'student'           -- always; council and warden are promoted by hand
  );

  return new;
end;
$$;

commit;

-- ---------------------------------------------------------------------------
-- Populating the list, for later. Addresses must be lowercase and trimmed.
--
--   insert into public.approved_emails (email, note) values
--     ('22cs10001@kgpian.iitkgp.ac.in', 'B-204'),
--     ('23me10002@kgpian.iitkgp.ac.in', 'C-117')
--   on conflict (email) do nothing;
--
-- From a spreadsheet of residents, one column of addresses:
--   insert into public.approved_emails (email)
--   select lower(trim(a)) from unnest(array[
--     '...', '...'
--   ]) as a
--   on conflict (email) do nothing;
--
-- Removing someone blocks future sign-ups but does not delete an account they
-- already made. To remove them outright, delete the auth.users row too.
-- ---------------------------------------------------------------------------
