create extension if not exists "pgcrypto";

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone not null default now()
);

alter table public.courses enable row level security;

drop policy if exists "Users can read their own courses" on public.courses;
create policy "Users can read their own courses"
on public.courses
for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert their own courses" on public.courses;
create policy "Users can insert their own courses"
on public.courses
for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own courses" on public.courses;
create policy "Users can update their own courses"
on public.courses
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own courses" on public.courses;
create policy "Users can delete their own courses"
on public.courses
for delete
using (auth.uid() = user_id);

create index if not exists courses_user_id_created_at_idx
on public.courses (user_id, created_at);

-- The assignment requires 3-4 mock course rows. This project creates those
-- rows from lib/course-seed.ts on first successful login:
-- - Advanced React Patterns
-- - Distributed Databases
-- - Type Theory and Compilers
-- - Machine Learning Systems
--
-- They are inserted per authenticated user so row-level security remains valid
-- instead of exposing one global set of course rows.
