# typescript-demo-api

Express + PostgreSQL (pg-promise) API written in TypeScript, with Zod for input validation.

## The user is learning

Don't write application code unless asked. Explain concepts, point to docs and review the user's code instead.

## Runtime

- **Node.js v24.22.1** (npm 11.19.1)
- TypeScript runs **natively** through Node's built-in type stripping. There is no build step, no `dist/` and no tsx/ts-node.
- `typescript` is installed only to type-check with `tsc` (`noEmit: true`).

### Type-stripping rules (enforced by tsconfig)

- Relative imports include the `.ts` extension: `import { db } from './db.ts'`
- Type-only imports use `import type` (`verbatimModuleSyntax`)
- No `enum`, `namespace` or constructor parameter properties (`erasableSyntaxOnly`)
- ESM only (`"type": "module"`)

## Dependencies

| Package        | Version  | Type                                                         |
| -------------- | -------- | ------------------------------------------------------------ |
| express        | ^5.3.0   | dependency                                                   |
| pg-promise     | ^12.9.0  | dependency (ships its own types)                             |
| zod            | ^4.6.7   | dependency (ships its own types)                             |
| typescript     | ^7.0.2   | devDependency                                                |
| @types/node    | ^24.19.4 | devDependency (pinned to major 24 to match the Node runtime) |
| @types/express | ^5.0.6   | devDependency                                                |
| oxlint         | ^1.96.0  | devDependency (linter, config in `.oxlintrc.json`)           |
| oxfmt          | ^0.81.0  | devDependency (formatter, config in `.oxfmtrc.json`)         |

## Installing packages

- **Always** prefix installs with `sfw`:
    - `sfw npm install <package>`
    - `sfw npm install -D <package>` for dev dependencies
- Never run a bare `npm install <package>`.
- After installing anything, **update the Dependencies table above**.

## Scripts

- `npm run dev`: `node --env-file=.env --watch src/server.ts` (restarts on changes)
- `npm start`: `node --env-file=.env src/server.ts`
- `npm run seed`: `node --env-file=.env src/seed.ts` (inserts 5 random users)
- `npm run typecheck`: `tsc` (type-check only)
- `npm run lint` / `npm run lint:fix`: `oxlint` (`--fix` applies fixes)
- `npm run fmt` / `npm run fmt:check`: `oxfmt` (`--check` reports without writing)

## Environment

- Copy `.env.example` to `.env`. Every script loads it via `--env-file=.env`.
- `DATABASE_URL` (required): Postgres connection string. `src/db.ts` throws on startup if it is missing.
- `PORT` (optional): defaults to `5000` in `src/server.ts`.

## Layout

All source was written by the user.

- `schema.sql`: database schema (`users` table)
- `src/server.ts`: entry point. Express app, `/users` router, central error handler (Zod errors → 400, Postgres `23505` → 409, everything else → 500), and graceful shutdown on SIGTERM.
- `src/db.ts`: pg-promise instance (`pgp`) and connection pool (`db`).
- `src/seed.ts`: seed script.
- `src/users/`: users feature module
    - `users.schema.ts`: Zod schemas (`UserIdParamsSchema`, `NewUserSchema`, `UserUpdateSchema`) and the types inferred from them
    - `users.repo.ts`: SQL queries (`findAll`, `findById`, `create`, `update`, `remove`) and the `User` type
    - `users.routes.ts`: Express router for `GET /`, `GET /:id`, `POST /`, `PATCH /:id`, `DELETE /:id`
