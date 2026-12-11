# typescript-demo-api

Express + PostgreSQL (pg-promise) API written in TypeScript.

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
| typescript     | ^7.0.2   | devDependency                                                |
| @types/node    | ^24.19.4 | devDependency (pinned to major 24 to match the Node runtime) |
| @types/express | ^5.0.6   | devDependency                                                |

## Installing packages

- **Always** prefix installs with `sfw`:
    - `sfw npm install <package>`
    - `sfw npm install -D <package>` for dev dependencies
- Never run a bare `npm install <package>`.
- After installing anything, **update the Dependencies table above**.

## Scripts

- `npm run dev`: `node --watch src/index.ts` (restarts on changes)
- `npm start`: `node src/index.ts`
- `npm run typecheck`: `tsc` (type-check only)
- Env vars: copy `.env.example` to `.env` and load it with `node --env-file=.env ...`

## Layout

- `src/`: application source (entry point `src/index.ts`, written by the user)
