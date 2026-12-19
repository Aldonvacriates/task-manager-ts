<p align="left">
  <a href="https://aldowebsitellc.com">
    <img src="public/Logo.svg" alt="Aldo Website LLC logo" width="48" height="48" />
  </a>
</p>

# Task Manager TS

A bilingual (**EN / ES**) typed task manager built with **React 19, TypeScript 5.9, Vite 7, Zod 4, and Auth0**—featuring strict URL-synced search/filter state, shared schema validation across every form, one-click local Demo Mode, automated unit tests, and CI. Engineered by **[Aldo Website LLC](https://aldowebsitellc.com)**.

[![Live Demo](https://img.shields.io/badge/demo-Vercel-070b10?style=flat-square&logo=vercel)](https://task-manager-ts-six.vercel.app)
[![Studio](https://img.shields.io/badge/studio-Aldo%20Website%20LLC-34d399?style=flat-square)](https://aldowebsitellc.com)
[![CI](https://github.com/Aldonvacriates/task-manager-ts/actions/workflows/ci.yml/badge.svg)](https://github.com/Aldonvacriates/task-manager-ts/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-34d399?style=flat-square)](LICENSE)

![Task Manager TS desktop preview](docs/preview-desktop.png)

## Live Demo & Studio

- **Live Demo (Vercel):** https://task-manager-ts-six.vercel.app
- **Portfolio & Studio:** [aldowebsitellc.com](https://aldowebsitellc.com) · [Case Studies](https://aldowebsitellc.com/proof) · [Contact](https://aldowebsitellc.com/contact)

## Engineering Highlights

- **Auth0 + instant Demo Mode:** `ProtectedRoute` ([`src/auth/AuthenticationGuard.tsx`](src/auth/AuthenticationGuard.tsx)) supports Auth0 SPA authentication while offering a one-click **Try live demo** workspace on `/login` and `/home` so reviewers can explore the full app immediately without creating an account.
- **Validated URL state as the single source of truth:** [`src/lib/query.ts`](src/lib/query.ts) validates `q`, `status`, `priority`, `sort`, and `dir` query parameters against strict allow-lists, strips default values for clean URLs, and derives filtered/sorted views cleanly via `useMemo`.
- **Shared Zod 4 schema validation:** [`src/validation/taskSchema.ts`](src/validation/taskSchema.ts) powers the Dashboard quick-add form ([`src/components/TaskForm.tsx`](src/components/TaskForm.tsx)), `/tasks/new`, and `/tasks/:id/edit` through `react-hook-form` + `zodResolver`, converting local `datetime-local` values into UTC ISO strings.
- **Resilient error handling:** Typed `TaskServiceError` storage guards ([`src/services/taskService.ts`](src/services/taskService.ts)), dismissible inline error banners, root `AppErrorBoundary`, and a dedicated React Router `errorElement` ([`src/errors/RouteError.tsx`](src/errors/RouteError.tsx)).
- **Bilingual `EN | ES` experience:** Instant language switcher ([`src/context/LanguageContext.tsx`](src/context/LanguageContext.tsx)) persisted in `localStorage`.
- **Automated testing & CI:** **10 unit tests** covering URL query validation/sorting, `taskService` CRUD/error paths, and Zod schema/date helpers via Node's built-in test runner (`node --test`), verified on every push in [GitHub Actions](.github/workflows/ci.yml).

## Tech Stack

- **Core:** React 19, TypeScript 5.9, Vite 7, React Router 7
- **Forms & Validation:** React Hook Form, Zod 4, `@hookform/resolvers`
- **Authentication:** Auth0 (`@auth0/auth0-react`) with local Demo Mode fallback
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

### Optional: Enable Auth0 Login

Copy `.env.example` to `.env.local` and supply your Auth0 SPA credentials:

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_AUTH0_DOMAIN` | For Auth0 | Auth0 tenant domain |
| `VITE_AUTH0_CLIENT_ID` | For Auth0 | Auth0 SPA client ID |
| `VITE_AUTH0_AUDIENCE` | Optional | API audience if calling a protected backend |
| `VITE_AUTH0_REDIRECT_URI` | Optional | Login callback URL (defaults to current origin) |
| `VITE_AUTH0_LOGOUT_URI` | Optional | Return URL after logout (defaults to current origin) |

Configure your Auth0 SPA with `http://localhost:5173/callback` (Allowed Callback URLs) and `http://localhost:5173` (Allowed Logout URLs & Web Origins).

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
├── src/
│   ├── auth/                       # Auth0Provider, ProtectedRoute, useOptionalAuth + Demo Mode
│   ├── components/                 # NavBar, Footer, TaskForm (Zod), FiltersBar, TaskList, TaskCard
│   ├── context/                    # TaskContext & bilingual LanguageContext (EN/ES)
│   ├── errors/                     # AppErrorBoundary & React Router RouteError
│   ├── lib/                        # Validated URL query parser/sorter & date utilities
│   ├── pages/                      # Dashboard, HomePage, LoginLanding, TaskCreate/Edit/Details, Profile
│   ├── services/                   # taskService (typed localStorage CRUD + sample seeding)
│   ├── types/                      # Task entity types
│   └── validation/                 # Shared Zod 4 taskSchema
├── tests/
│   ├── query.test.ts               # URL parsing, sanitization, filtering & sorting tests
│   ├── taskService.test.ts         # CRUD, error handling & seeding tests
│   └── taskSchema.test.ts          # Zod schema & datetime conversion tests
├── LICENSE                         # MIT License
└── vercel.json                     # SPA fallback rewrite for Vercel
```

## Author & License

Engineered by **Aldo Herrera** — Founder of **[Aldo Website LLC](https://aldowebsitellc.com)** (*Software Engineering Studio · Park City, UT*).

Released under the [MIT License](LICENSE).
