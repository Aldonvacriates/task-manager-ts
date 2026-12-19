-- Isolated tasks table for Task Manager TS (Aldo Website LLC)
-- Follows Supabase & Postgres best practices:
-- - Explicit grants (no anon access)
-- - Strict per-user RLS with (select auth.uid()) InitPlan caching
-- - Both USING and WITH CHECK on UPDATE to prevent user_id reassignment
-- - Indexed (user_id, created_at desc) for fast RLS-filtered queries
-- - SECURITY INVOKER trigger with pinned empty search_path

create table if not exists public.task_manager_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  description text check (description is null or char_length(description) <= 4000),
  status text not null default 'todo' check (status in ('todo', 'in_progress', 'done')),
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high')),
  due_date timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_task_manager_tasks_user_created
  on public.task_manager_tasks (user_id, created_at desc);

create or replace function public.set_task_manager_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_task_manager_tasks_updated_at on public.task_manager_tasks;

create trigger trg_task_manager_tasks_updated_at
  before update on public.task_manager_tasks
  for each row
  execute function public.set_task_manager_updated_at();

revoke all on table public.task_manager_tasks from public, anon;
grant select, insert, update, delete on table public.task_manager_tasks to authenticated;

alter table public.task_manager_tasks enable row level security;

drop policy if exists "task_manager_select_own" on public.task_manager_tasks;
create policy "task_manager_select_own"
  on public.task_manager_tasks
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "task_manager_insert_own" on public.task_manager_tasks;
create policy "task_manager_insert_own"
  on public.task_manager_tasks
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "task_manager_update_own" on public.task_manager_tasks;
create policy "task_manager_update_own"
  on public.task_manager_tasks
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "task_manager_delete_own" on public.task_manager_tasks;
create policy "task_manager_delete_own"
  on public.task_manager_tasks
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);
