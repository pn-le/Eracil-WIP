-- Waitlist table for the Eracil landing page.
-- Run in the Supabase SQL editor (or `supabase db push`) once per project.

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;

-- Anonymous visitors may only insert; nobody can read/update/delete via the anon key.
create policy "waitlist_insert_anon"
  on public.waitlist for insert
  to anon
  with check (true);
