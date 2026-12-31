-- Saturnusvänner: anmälningar från formuläret på /saturnusvanner.
-- Besökare (rollen anon, den publika nyckeln) får bara lägga till rader.
-- Ingen kan läsa, ändra eller ta bort via det publika API:et — anmälningarna
-- läses i Supabase-panelen eller med den hemliga nyckeln.

create table public.saturnusvanner (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 200),
  email text not null check (
    char_length(email) <= 320 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  ),
  phone text check (char_length(phone) <= 50),
  message text check (char_length(message) <= 2000),
  locale text not null default 'sv' check (locale in ('sv', 'en')),
  consent boolean not null check (consent)
);

comment on table public.saturnusvanner is
  'Anmälningar till Saturnusvänner (volontärer) från saturnushuset.se.';

-- En anmälan per e-postadress, oavsett stora/små bokstäver.
create unique index saturnusvanner_email_key on public.saturnusvanner (lower(email));

alter table public.saturnusvanner enable row level security;

revoke all on public.saturnusvanner from anon, authenticated;
grant insert on public.saturnusvanner to anon, authenticated;

create policy "Anyone can sign up"
  on public.saturnusvanner
  for insert
  to anon, authenticated
  with check (consent);
