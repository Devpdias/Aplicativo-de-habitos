# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Habit-tracking app ("aplicativo de hábitos"). Two independent npm projects, each with its own `package.json` and lockfile — there is no root package:

- `server/` — Express 5 API (CommonJS) using Knex over SQLite.
- `web/` — React 19 + Vite 8 + Tailwind CSS 4 frontend (ES modules, plain JSX, no TypeScript).

Code, identifiers, API fields, DB columns, UI text and commit messages are in Portuguese (commits use `feat:` / `fix:` prefixes). Keep new code consistent with that.

## Commands

Run each in its own terminal:

```bash
cd server && npm run dev     # nodemon server.js — API on port 3220
cd web && npm run dev        # Vite dev server (http://localhost:5173)
```

Frontend only:

```bash
cd web && npm run lint       # oxlint (config: web/.oxlintrc.json)
cd web && npm run build      # outputs web/dist
```

There are no tests and no test runner in either project.

**The server must be started from inside `server/`**: `knexfile.js` uses the relative path `./data/habitos.db3`.

Migrations live in `server/data/migrations/` but there is no npm script for them; use the Knex CLI from `server/` (e.g. `npx knex migrate:make <name>`, `npx knex migrate:latest`). The SQLite file `server/data/habitos.db3` is the live local dev database — don't delete or recreate it. It is not tracked by git (ignored via `*.db3` in the root `.gitignore`), so a fresh clone has no database: create it with `npx knex migrate:latest` from `server/`.

## Architecture

### Backend

- `server/server.js` only wires CORS + JSON and mounts the router at `/habitos`.
- `server/habitos.js` holds **all** routes and logic (no separate model/service layers). It always uses `knexfile.development` (SQLite with `PRAGMA foreign_keys = ON`); the `staging`/`production` entries in `knexfile.js` are unused placeholders.
- Route order matters in Express: literal paths like `/importantes` and `/estatisticas/*` are defined before or alongside `/:id` routes — keep new literal routes from being shadowed by param routes.

### Data model (two tables)

- `habitos`: `id`, `nome` (max 30), `importante`, `criado_em`, `deletado_em`.
- `registros`: one row per completed habit per day — `habito_id` (FK, cascade delete), `data` (`YYYY-MM-DD` string), `concluido`.

Key conventions spread across the routes:

- **Soft delete**: deleting sets `deletado_em` and removes today's `registros` row. Every "active habit" query must filter `whereNull("deletado_em")`.
- **Completion is presence of a row**: `PATCH /:id/registros` toggles by inserting/deleting today's `registros` row rather than flipping `concluido`.
- **Dates are local-time strings** built with `formatarDataLocal()` / `dataLocalHoje()` — don't use `toISOString()` (UTC shifts the day).
- **Historical stats** (`/estatisticas/semana`, `/estatisticas/mes?ano=&mes=`) compute each day's denominator from habits whose `criado_em` ≤ that day and whose `deletado_em` is null or after that day, so they query all habits, not just active ones.
- Streak (`/:id/streak`) walks back day-by-day from today (or yesterday if today isn't done yet).

### Frontend

- Routing in `web/src/App.jsx` (`react-router` v7): all pages render inside `layout.jsx` (collapsible side `menu.jsx` + `<Outlet />`). Pages: `/` (telaInicial), `/habitos`, `/importantes`, `/estatisticas`, `*` (naoEncontrada).
- No global state or API client: each component calls `fetch` directly against the hard-coded `http://localhost:3220/habitos...` and keeps results in local `useState`. `axios` is installed but unused.
- `habitos.jsx` is the main page: owns the habit list, create/edit/delete (right-click context menu), completion and "importante" toggles, and re-fetches the daily stats after mutations.
- `estatistica.jsx` composes the stats page: `calendario.jsx` (monthly % per day), `estatisticaMes.jsx` and `estatisticaSemana.jsx` (Recharts charts).
- Styles: Tailwind utilities plus custom classes in `web/src/estilos/App.css`.
