-- Run this in the Supabase SQL Editor after creating the project.
-- Create a public Storage bucket named "portfolio-images" in Storage first.

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  images text[] not null default '{}',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;
revoke all on public.projects from anon, authenticated;
grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;

create table if not exists public.portfolio_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.portfolio_admins enable row level security;
revoke all on public.portfolio_admins from anon, authenticated;

create or replace function public.is_portfolio_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.portfolio_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_portfolio_admin() from public;
grant execute on function public.is_portfolio_admin() to authenticated;

drop policy if exists "Projects are publicly readable" on public.projects;
create policy "Projects are publicly readable"
  on public.projects for select to anon, authenticated
  using (true);

drop policy if exists "Portfolio admins can add projects" on public.projects;
create policy "Portfolio admins can add projects"
  on public.projects for insert to authenticated
  with check ((select public.is_portfolio_admin()));

drop policy if exists "Portfolio admins can edit projects" on public.projects;
create policy "Portfolio admins can edit projects"
  on public.projects for update to authenticated
  using ((select public.is_portfolio_admin()))
  with check ((select public.is_portfolio_admin()));

drop policy if exists "Portfolio admins can remove projects" on public.projects;
create policy "Portfolio admins can remove projects"
  on public.projects for delete to authenticated
  using ((select public.is_portfolio_admin()));

drop policy if exists "Portfolio images are publicly readable" on storage.objects;
create policy "Portfolio images are publicly readable"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'portfolio-images');

drop policy if exists "Portfolio admins can upload images" on storage.objects;
create policy "Portfolio admins can upload images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-images' and (select public.is_portfolio_admin()));

drop policy if exists "Portfolio admins can update images" on storage.objects;
create policy "Portfolio admins can update images"
  on storage.objects for update to authenticated
  using (bucket_id = 'portfolio-images' and (select public.is_portfolio_admin()))
  with check (bucket_id = 'portfolio-images' and (select public.is_portfolio_admin()));

drop policy if exists "Portfolio admins can delete images" on storage.objects;
create policy "Portfolio admins can delete images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio-images' and (select public.is_portfolio_admin()));
