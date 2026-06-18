-- Migration 00_init

create table users_profile (
  id uuid primary key references auth.users(id),
  email text,
  full_name text,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  name text not null,
  service_description text not null,
  target_customer text,
  preferred_language text default 'en',
  email_digest_enabled boolean default true,
  created_at timestamp default now(),
  updated_at timestamp default now(),
  last_scan_at timestamp
);

create table project_keywords (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  keyword text not null,
  type text check (type in ('include', 'exclude')),
  created_at timestamp default now()
);

create table project_sources (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  source_type text check (source_type in ('reddit', 'hackernews', 'job_board')),
  enabled boolean default true,
  config jsonb,
  created_at timestamp default now()
);

create table raw_items (
  id uuid primary key default gen_random_uuid(),
  source_type text,
  source_id text,
  title text,
  content text,
  url text,
  author text,
  published_at timestamp,
  raw_data jsonb,
  created_at timestamp default now(),
  unique(source_type, source_id)
);

create table leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  project_id uuid references projects(id) on delete cascade,
  raw_item_id uuid references raw_items(id),
  source_type text,
  source_url text,
  title text,
  original_text text,
  author text,
  company_name text,
  summary text,
  detected_need text,
  intent_score integer,
  fit_score integer,
  urgency_score integer,
  reason text,
  suggested_reply text,
  suggested_next_step text,
  status text default 'new' check (status in ('new', 'saved', 'contacted', 'dismissed')),
  created_at timestamp default now(),
  updated_at timestamp default now()
);

create table scan_runs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  user_id uuid references auth.users(id),
  status text check (status in ('running', 'completed', 'failed')),
  source_type text,
  items_found integer default 0,
  leads_created integer default 0,
  error_message text,
  started_at timestamp default now(),
  completed_at timestamp
);

-- RLS
alter table projects enable row level security;
create policy "Users manage own projects" on projects for all using (auth.uid() = user_id);

alter table project_keywords enable row level security;
create policy "Users manage own projects keywords" on project_keywords for all using (
  exists (select 1 from projects where id = project_keywords.project_id and user_id = auth.uid())
);

alter table project_sources enable row level security;
create policy "Users manage own projects sources" on project_sources for all using (
  exists (select 1 from projects where id = project_sources.project_id and user_id = auth.uid())
);

alter table leads enable row level security;
create policy "Users manage own leads" on leads for all using (auth.uid() = user_id);

alter table scan_runs enable row level security;
create policy "Users manage own scan runs" on scan_runs for all using (auth.uid() = user_id);
