<p align="left">
  <a href="https://aldowebsitellc.com">
    <img src="public/Logo.svg" alt="Aldo Website LLC logo" width="48" height="48" />
  </a>
</p>

# Task Manager TS

A bilingual (**EN / ES**) full-stack typed task manager built with **React 19, TypeScript 5.9, Vite 7, Zod 4, and Supabase (Auth + PostgreSQL RLS)**—featuring strict URL-synced search/filter state, shared schema validation across every form, one-click local Demo Mode, automated unit tests, and CI. Engineered by **[Aldo Website LLC](https://aldowebsitellc.com)**.

[![Live Demo](https://img.shields.io/badge/demo-Vercel-070b10?style=flat-square&logo=vercel)](https://task-manager-ts-six.vercel.app)
[![Studio](https://img.shields.io/badge/studio-Aldo%20Website%20LLC-34d399?style=flat-square)](https://aldowebsitellc.com)
[![CI](https://github.com/Aldonvacriates/task-manager-ts/actions/workflows/ci.yml/badge.svg)](https://github.com/Aldonvacriates/task-manager-ts/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-34d399?style=flat-square)](LICENSE)

![Task Manager TS desktop preview](docs/preview-desktop.png)

## Live Demo & Studio

- **Live Demo (Vercel):** https://task-manager-ts-six.vercel.app
- **Portfolio & Studio:** [aldowebsitellc.com](https://aldowebsitellc.com) · [Case Studies](https://aldowebsitellc.com/proof) · [Contact](https://aldowebsitellc.com/contact)

## Engineering Highlights

- **Real Supabase Auth + PostgreSQL Row Level Security:** Users can create an account or sign in with email/password on `/login`. Authenticated tasks persist in `public.task_manager_tasks` ([migration SQL](supabase/migrations/20261219194141_create_task_manager_tasks.sql)), protected by strict per-user RLS policies (`(select auth.uid()) = user_id`), explicit `REVOKE` from `anon`, and indexed `(user_id, created_at desc)` queries.
- **One-click Demo Mode:** Reviewers can click **Try live demo** on `/login` to evaluate the full dashboard immediately using `localStorage` without creating an account.
- **Validated URL state as the single source of truth:** [`src/lib/query.ts`](src/lib/query.ts) validates `q`, `status`, `priority`, `sort`, and `dir` query parameters against strict allow-lists, strips default values for clean URLs, and derives filtered/sorted views cleanly via `useMemo`.
- **Shared Zod 4 schema validation:** [`src/validation/taskSchema.ts`](src/validation/taskSchema.ts) powers the Dashboard quick-add form ([`src/components/TaskForm.tsx`](src/components/TaskForm.tsx)), `/tasks/new`, and `/tasks/:id/edit` through `react-hook-form` + `zodResolver`, converting local `datetime-local` values into UTC ISO strings.
- **Resilient error handling & bilingual UX (`EN | ES`):** Typed `TaskServiceError` storage guards, dismissible inline error banners, root `AppErrorBoundary`, React Router `errorElement` ([`src/errors/RouteError.tsx`](src/errors/RouteError.tsx)), and an instant English/Spanish toggle ([`src/context/LanguageContext.tsx`](src/context/LanguageContext.tsx)).
- **Automated testing & CI:** **11 unit tests** covering URL query validation/sorting, `taskService` CRUD/multi-user isolation, and Zod schema/date helpers via Node's built-in test runner (`node --test`), verified on every push in [GitHub Actions](.github/workflows/ci.yml).

## Tech Stack

- **Frontend:** React 19, TypeScript 5.9, Vite 7, React Router 7
- **Backend & Auth:** Supabase Auth, PostgreSQL with Row Level Security (`@supabase/supabase-js`)
- **Forms & Validation:** React Hook Form, Zod 4, `@hookform/resolvers`
- **Quality & CI:** ESLint 9 (`typescript-eslint`, `react-hooks`), Node built-in test runner (`node --test`), GitHub Actions, Vercel

## Getting Started

Prerequisites: Node.js 22+ (or Node.js 24 for native TypeScript test execution) and npm.

```bash
git clone https://github.com/Aldonvacriates/task-manager-ts.git
cd task-manager-ts
npm install
npm run dev      # http://localhost:5173 (runs immediately in local demo mode)
```

### Scripts

```bash
npm run dev      # Start Vite development server
npm run lint     # Run ESLint across the codebase
npm test         # Run unit tests (node --test tests/*.test.ts)
npm run build    # Type-check (tsc -b) and build production bundle
npm run preview  # Serve the production build locally
```

### Enable Supabase Auth & Postgres

Copy `.env.example` to `.env.local` and set your project values:

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | For cloud auth/DB | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | For cloud auth/DB | Supabase publishable API key (safe for browser clients; never use `service_role`) |

Apply the SQL migration in [`supabase/migrations/20261219194141_create_task_manager_tasks.sql`](supabase/migrations/20261219194141_create_task_manager_tasks.sql) to create `public.task_manager_tasks`, its index, `updated_at` trigger, and strict RLS policies.

## Project Structure

```text
task-manager-ts/
├── .github/
│   └── workflows/
│       └── ci.yml                  # ESLint, unit tests, type-check & production build
├── docs/
│   ├── preview-desktop.png         # Desktop dashboard screenshot
│   └── preview-mobile.png          # Mobile responsive screenshot
├── public/
│   ├── Logo.svg                    # Official Aldo Website LLC vector logo
│   └── favicon.ico                 # Official Aldo Website LLC favicon
├── supabase/
│   └── migrations/                 # Postgres schema, indexes, trigger & strict RLS policies
├── src/
│   ├── auth/                       # Supabase AuthProvider, ProtectedRoute, useAuth + Demo Mode
│   ├── components/                 # NavBar, Footer, AuthFormCard, TaskForm, FiltersBar, TaskCard
│   ├── context/                    # Dual-mode TaskContext (Postgres/local) & LanguageContext (EN/ES)
│   ├── errors/                     # AppErrorBoundary & React Router RouteError
│   ├── lib/                        # Supabase client, validated URL query parser/sorter, date utils
│   ├── pages/                      # Dashboard, LoginLanding, HomePage, TaskCreate/Edit/Details, Profile
│   ├── services/                   # supabaseTaskService (Postgres RLS) & taskService (local Demo)
│   ├── types/                      # Task entity types
│   └── validation/                 # Shared Zod 4 taskSchema
├── tests/
│   ├── query.test.ts               # URL parsing, sanitization, filtering & sorting tests
│   ├── taskService.test.ts         # CRUD, error handling, seeding & owner isolation tests
│   └── taskSchema.test.ts          # Zod schema & datetime conversion tests
├── LICENSE                         # MIT License
└── vercel.json                     # SPA fallback rewrite for Vercel
```

## Author & License

Engineered by **Aldo Herrera** — Founder of **[Aldo Website LLC](https://aldowebsitellc.com)** (*Software Engineering Studio · Park City, UT*).

Released under the [MIT License](LICENSE).
