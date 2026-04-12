-- Users and roles
create table if not exists roles (
  id uuid primary key default gen_random_uuid(),
  name text unique not null check (name in ('admin', 'aupair'))
);

create table if not exists users (
  id uuid primary key,
  full_name text not null,
  email text unique not null,
  role_id uuid not null references roles(id),
  locale text not null default 'en' check (locale in ('en', 'nl')),
  created_at timestamptz not null default now()
);

create table if not exists task_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  routine_type text not null check (routine_type in ('morning', 'afternoon', 'evening', 'mixed')),
  repeat_rule text not null,
  active boolean not null default true,
  created_by uuid references users(id),
  created_at timestamptz not null default now()
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  done_means text not null,
  task_date date not null,
  time_window text not null,
  priority text not null check (priority in ('low', 'medium', 'high')),
  category text not null check (category in ('kids_routine', 'meals', 'school', 'cleaning', 'laundry', 'activities', 'evening_routine', 'misc')),
  assigned_to uuid not null references users(id),
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed', 'skipped', 'needs_clarification')),
  family_note text,
  completion_note text,
  important boolean not null default false,
  is_routine boolean not null default false,
  completed_at timestamptz,
  template_id uuid references task_templates(id),
  created_by uuid references users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references tasks(id) on delete cascade,
  author_id uuid not null references users(id),
  body text not null,
  kind text not null default 'note' check (kind in ('note', 'clarification')),
  created_at timestamptz not null default now()
);

create table if not exists attachments (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references tasks(id) on delete cascade,
  uploaded_by uuid not null references users(id),
  storage_path text not null,
  mime_type text,
  created_at timestamptz not null default now()
);

create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id),
  task_id uuid references tasks(id),
  type text not null check (type in ('upcoming', 'overdue', 'daily_summary')),
  title text not null,
  body text not null,
  sent_at timestamptz,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
