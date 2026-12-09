# R.P. Hall of Residence website

Website for Rajendra Prasad Hall of Residence, IIT Kharagpur. Built with React 19, Vite and React Router.

Requirements and progress are tracked in [docs/CHANGES.md](docs/CHANGES.md).

## Run

```bash
npm install
cp .env.example .env.local   # then fill in the two Supabase values
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Authentication

Sign-in is Google OAuth through Supabase. There are no passwords and no accounts
in this repository.

Two environment variables are required (see `.env.example`):

| Variable | What it is |
|---|---|
| `VITE_SUPABASE_URL` | Project URL, e.g. `https://xxxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Publishable / anon key |

Both are compiled into the browser bundle -- that is what the `VITE_` prefix
means -- and both are safe to publish. The publishable key identifies the
project and grants nothing; access is decided by row level security in the
database. **Never** give a `VITE_` prefix to the `service_role` key: it bypasses
every policy.

Without these variables the app still builds and the public pages work; the
login button reports that sign-in is not configured.

### Who can sign in

Only IIT Kharagpur addresses -- `@kgpian.iitkgp.ac.in` (students) and
`@iitkgp.ac.in` (staff). This is enforced by a database trigger
(`handle_new_user` in `supabase/migrations/0001_init.sql`), not by this
frontend, so it cannot be bypassed by calling the API directly. A rejected
account is never created at all.

Everyone signs up as `student`. Promotion to `hall_council` or `warden` is a
manual SQL statement run with the service-role key, so no one can elevate
themselves:

```sql
update public.profiles set role = 'hall_council'
where id = (select id from auth.users where email = 'someone@kgpian.iitkgp.ac.in');
```

### Database

Schema and policies are in `supabase/migrations/0001_init.sql`. The adversarial
RLS tests in `supabase/tests/` run against a plain Postgres instance and assert
that students cannot escalate their role, read each other's data, publish
notices or self-approve a project. Run them after any policy change.

## Roles and access

Everything about roles is in `src/auth/roles.js`: the role values, the permissions map, the
navbar items and each role's landing page. Components and route guards call `can(user, permission)`;
nothing else checks a role directly. `RequireAccess` sends logged-out visitors to the login page and
shows a "No access" page to logged-in users without permission.

| Feature                                   | student | hall_council | alumni | warden |
|-------------------------------------------|:-------:|:------------:|:------:|:------:|
| Home, Hall Council, Our Legacy, Gallery, Innovation | yes | yes | yes | yes |
| Notice Board and Hall Events on Home      | yes     |              |        |        |
| File a complaint (tab for students, toggle on Complaints for hall council) | yes | yes |  |  |
| Explore Opportunities on Innovation       | yes     | yes          | yes    | yes    |
| Post a project (Innovation)               | yes     | yes          |        |        |
| Complaints dashboard                      |         | yes          |        | yes    |
| Funding (donate, offer support, leaderboard) |      |              | yes    |        |
| Recruitment (post openings)               |         |              | yes    |        |
| Funding Requests                          |         | yes          |        | yes    |

## Data

- `src/data/*.js`: page content. Entries marked `TODO` are waiting on content from the hall;
  entries with `sample: true` are copied from the PDF mockups and show a "Sample" tag.
- `src/lib/store.js`: complaints, posted projects, recruitment posts and alumni pledges are kept
  in the browser's localStorage. Replace these functions with API calls when a backend exists.

## Images

`public/images/` holds sample photos from Wikimedia Commons, used under their licences.
Authors, licences and source links are in `public/images/credits.json`. Only `rp-hall.jpg`
shows R.P. Hall; replace the rest with the hall's own photos. The logo in
`src/components/Logo.jsx` is traced from the PDF and should be replaced with the official vector.
