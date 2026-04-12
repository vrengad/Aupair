# Aupair Daily (MVP)

A mobile-first family task management app for managing an au pair's daily schedule.

## 1) Project architecture

### Stack
- **Frontend:** React + TypeScript + Vite
- **Routing:** React Router
- **Backend (ready):** Supabase (Auth, Postgres, Storage)
- **Date handling:** date-fns

### App layers
- `src/pages/*` – screen-level views (Today, Weekly, Dashboard, Templates, etc.)
- `src/components/*` – reusable UI components (`TaskCard`, `KpiCard`, `Layout`)
- `src/data/demoData.ts` – local seed/demo state for MVP UX
- `src/types.ts` – central data contracts
- `supabase/schema.sql` – production DB schema
- `supabase/seed.sql` – realistic sample records (admin + au pair + one week of tasks)

## 2) Database schema

Main entities:
- `roles`
- `users`
- `task_templates`
- `tasks`
- `comments`
- `attachments`
- `notifications`

Schema file: `supabase/schema.sql`.

### Notes
- Task statuses: `not_started`, `in_progress`, `completed`, `skipped`, `needs_clarification`
- Recurrence modeled in `task_templates.repeat_rule` (RRULE-style text)
- Clarification/comments are lightweight via `comments.kind`
- Photo proof support via `attachments.storage_path`

## 3) UI screen plan

Implemented pages:
1. `Login` (`/login`)
2. `Today only` (`/`) – default home screen for au pair
3. `Weekly planner` (`/week`)
4. `Task detail` (`/task/:id`)
5. `Admin dashboard` (`/dashboard`)
6. `Manage templates` (`/templates`)
7. `History/reports` (`/history`)
8. `Settings` (`/settings`)
9. `Create/edit tasks` (`/admin/tasks`)

## 4) MVP implementation details

Included in this MVP:
- Login UI (email/password shape)
- Today view with routine vs extra split
- “Done means…” helper text on task cards
- Mark task done or ask for clarification
- Weekly planner list
- Admin dashboard with completion KPIs
- Recurring templates page
- Child-specific daily notes banner
- End-of-day summary card
- i18n-ready helper (`en` default, `nl` placeholder path)

## 5) Seed demo data

`src/data/demoData.ts` and `supabase/seed.sql` include:
- 1 family admin
- 1 au pair user
- 1 week of realistic household tasks
- recurring + one-off examples
- school day + swimming routine templates

## 6) Code quality and readability

- Type-safe task/user/template models
- Small reusable components
- Calm, low-clutter mobile UI with large buttons and status pills
- Clear separation of presentational components and page logic

## 7) Deployment instructions

### Local development
```bash
npm install
npm run dev
```

### Production build
```bash
npm run build
npm run preview
```

### Supabase setup
1. Create a Supabase project.
2. Run SQL from `supabase/schema.sql`.
3. Run SQL from `supabase/seed.sql`.
4. Set env vars:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

### Suggested deployment targets
- **Frontend:** Vercel / Netlify (Vite static build)
- **Backend:** Supabase managed Postgres/Auth/Storage

## Useful enhancements for real families with young children

1. **One-tap “Running late” button** to notify family quickly.
2. **Smart reminder windows** (e.g., 15 min before school run).
3. **Per-child profile notes** (allergies, meds, school items).
4. **Offline mode** for checklists with sync on reconnect.
5. **Weekly printable summary** for shared household planning.
6. **Photo-before/after option** for specific chores only (opt-in).
7. **Gentle language presets** (“Need help”, “Blocked”, “Done with note”).
8. **Template auto-apply wizard** by weekday and season.
