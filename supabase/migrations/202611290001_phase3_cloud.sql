create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  timezone text not null default 'Asia/Jakarta',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, description text default '', color text default '#5b67d6', category text default 'Umum',
  status text not null default 'active', icon text default '', created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid references public.courses(id) on delete cascade,
  title text not null, description text default '', type text not null default 'document',
  source_url text, tags text[] default '{}', created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.submaterials (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid references public.courses(id) on delete cascade,
  material_id uuid references public.materials(id) on delete cascade,
  title text not null, description text default '', content text default '', completed boolean default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null,
  material_id uuid references public.materials(id) on delete set null,
  submaterial_id uuid references public.submaterials(id) on delete set null,
  title text not null, description text default '', status text not null default 'not-started', priority text not null default 'medium',
  due_at timestamptz, timezone text not null default 'Asia/Jakarta', tags text[] default '{}',
  created_at timestamptz not null default now(), completed_at timestamptz
);
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null, title text not null, content text default '', tags text[] default '{}', pinned boolean default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null, submaterial_id uuid references public.submaterials(id) on delete set null,
  title text not null, started_at timestamptz not null, ended_at timestamptz, duration_minutes integer default 0, notes text default '', objective text default ''
);
create table if not exists public.study_goals (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null, title text not null, description text default '', goal_type text not null,
  target_value numeric default 0, progress_value numeric default 0, start_date date, target_date date, status text default 'active'
);
create table if not exists public.study_schedules (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null, title text not null, weekday smallint, specific_date date,
  start_time time not null, end_time time, timezone text not null default 'Asia/Jakarta', enabled boolean default true,
  created_at timestamptz not null default now()
);
create table if not exists public.notification_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  assignment_enabled boolean default true, h3_enabled boolean default false, h1_enabled boolean default true, deadline_enabled boolean default true,
  h3_time time default '19:00', h1_time time default '19:00', deadline_time time default '07:00', study_enabled boolean default false,
  timezone text not null default 'Asia/Jakarta', updated_at timestamptz not null default now()
);
create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  endpoint text not null unique, p256dh text not null, auth_key text not null, user_agent text,
  created_at timestamptz not null default now(), revoked_at timestamptz
);
create table if not exists public.google_drive_connections (
  user_id uuid primary key references auth.users(id) on delete cascade,
  encrypted_refresh_token text, root_folder_id text, materials_folder_id text, tasks_folder_id text,
  google_email text, connected_at timestamptz, revoked_at timestamptz, updated_at timestamptz not null default now()
);
create table if not exists public.attachments (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid references public.courses(id) on delete cascade,
  material_id uuid references public.materials(id) on delete cascade,
  submaterial_id uuid references public.submaterials(id) on delete cascade,
  assignment_id uuid references public.assignments(id) on delete cascade,
  name text not null, mime_type text not null, size_bytes bigint not null default 0,
  drive_file_id text, drive_web_url text, local_reference_id text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.notification_deliveries (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  notification_key text not null, kind text not null, entity_id uuid,
  scheduled_at timestamptz not null, status text not null default 'pending', sent_at timestamptz,
  error text, created_at timestamptz not null default now(), unique(user_id,notification_key)
);

create index if not exists assignments_due_idx on public.assignments(user_id,due_at,status);
create index if not exists study_schedules_idx on public.study_schedules(user_id,weekday,start_time,enabled);
create index if not exists notification_deliveries_due_idx on public.notification_deliveries(status,scheduled_at);
create index if not exists attachments_owner_idx on public.attachments(user_id,material_id,submaterial_id,assignment_id);

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.materials enable row level security;
alter table public.submaterials enable row level security;
alter table public.assignments enable row level security;
alter table public.notes enable row level security;
alter table public.study_sessions enable row level security;
alter table public.study_goals enable row level security;
alter table public.study_schedules enable row level security;
alter table public.notification_preferences enable row level security;
alter table public.push_subscriptions enable row level security;
alter table public.google_drive_connections enable row level security;
alter table public.attachments enable row level security;
alter table public.notification_deliveries enable row level security;

create or replace function public.is_owner(row_user_id uuid) returns boolean language sql stable as $$ select row_user_id = auth.uid() $$;

create or replace procedure public.noop() language sql as $$ select 1 $$;
