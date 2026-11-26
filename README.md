# PharmaLink Admin Dashboard

Admin dashboard for the PharmaLink pharmacy platform. Built with Next.js (App Router),
React Query, `next-intl` (Arabic / English) and Tailwind + shadcn-style UI components.

> This project uses a Next.js version with breaking changes. Read the guides in
> `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).

## Getting started

```bash
npm install
cp .env.example .env   # then set the API URL
npm run dev
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_BACKEND_API_URL` | Base URL of the PharmaLink backend API. Validated at startup by `src/lib/env.ts`. |

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Unit tests (Vitest) |

CI (`.github/workflows/ci.yml`) runs typecheck, lint, tests and build on every push and PR.

## Project structure

```
src/
  app/[locale]/        Routes (grouped by area) – thin wrappers around feature pages
  features/<name>/     api/ (HTTP calls) · hooks/ (React Query) · components/ · types/
  components/ui/       Base UI primitives
  components/shared/   Shared building blocks (DataTable, dialogs, errors…)
  lib/                 axios client, env, notify (toasts + API error messages), query-keys
  messages/            en.json / ar.json translations
```

### Conventions

- **Query keys** live in `src/lib/query-keys.ts`. Never write a key array inline.
- **Mutations** report results with `notifySuccess` / `notifyError` and extract server
  messages with `getApiErrorMessage` from `src/lib/notify.ts`.
- **Forms** use `react-hook-form` + `zod`; dialogs close and reset only after the request succeeds.
- **Text** always goes through `next-intl` keys – no `isArabic ? "…" : "…"` strings.
- **Tables** use `components/shared/data-table/data-table.tsx`.
- Feature folders use `hooks/` (plural), kebab-case files for new code.
