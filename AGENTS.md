# AGENTS.md

> **Keep this file current.** If any future PR makes a significant architectural, tooling, or workflow change in this repository (new directories, API architecture, config/env handling, or build/lint/test changes), update this `AGENTS.md` (and [DEVELOPMENT.md](./DEVELOPMENT.md)) within that PR.

AI Agent Context for **Express-BE-TS-Setup-Top-Level-Await** — Backend API template built with **Node.js v26**, **ESModules (`"type": "module"`)**, **Express**, **TypeScript 6 (`NodeNext`)**, **Zod**, **Pino**, `node-config`, **ESLint 10**, **Prettier**, and **Jest ESM**, orchestrated through a GNU `Makefile` and `Makefile.tools`.

## Context

This repository is a native ESM TypeScript Express backend (`"type": "module"`, Node.js `>=26.0.0`) demonstrating Top-Level `await` and modern backend conventions:

- **Entry & Environment**: `src/backend.ts` imports `src/env-resolution.ts` (which loads `.env.<NODE_ENV>` via `dotenv` and validates variables via `src/env-validation.ts`), then runs `await main()` using top-level `await` (including a top-level `await readdir(".")` demonstration), initializes Express (`express.json()`, `express.urlencoded()`, `cors`, `APP_ROUTER`), and registers graceful shutdown handlers (`SIGINT`, `SIGTERM`, HTTP server errors). Environment-specific settings live in `config/` (`default.ts`, `development.ts`, `staging.ts`, `production.ts`) and are typed via `env.d.ts`.
- **Routes, Controllers & Services**:
  - `src/routes/` defines thin Express routers with no inline arrow handlers (`index.ts`, `test.ts`, `person.ts`).
  - `src/controllers/` handles Express HTTP request parsing and responses via `createExpressResponse` (`test.controller.ts`, `person.controller.ts`).
  - `src/services/` encapsulates domain and data-access logic (`person.service.ts`).
- **Shared Utilities**: `src/shared/` provides standardized Express response helpers (`api-response.ts`), structured Pino logging (`logging/index.ts` exporting `LOGGER`, `LogField`, `LoggerService`), and shared TypeScript utility types (`types.ts` with `Prettify`, `Optional`, `isValidUnionTypeValueChecker`).
- **Tests**: `tests/` contains Jest ESM tests (`first-jest.test.ts`) executed via `ts-jest` (`jest.config.js` + `tsconfig.spec.json`).

## Key Paths

| Path                                                         | Purpose                                                                           |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| `AGENTS.md`                                                  | AI agent instructions (`CLAUDE.md` and `GEMINI.md` symlink here)                  |
| `DEVELOPMENT.md`                                             | Human-friendly developer setup, workflow, and contribution guide                  |
| `Makefile` / `Makefile.tools`                                | Root orchestration (`init`, `dev`, `fmt`, `fmt-check`, `lint`, `build`, `test`, `promote`, `clean`) and `.bin/gitversion` |
| `.github/workflows/ci.yml`                                   | GitHub Actions CI & release pipeline (`fmt-check`, `lint`, `test`, `build`, `promote`) |
| `renovate.json`                                              | Renovate automated dependency update configuration                                |
| `README.md`                                                  | Repository summary                                                                |
| `package.json`                                               | `"type": "module"`, Node `>=26`, dependencies, `allowScripts`, and npm scripts    |
| `tsconfig.json` / `tsconfig.app.json` / `tsconfig.spec.json` | Strict TypeScript 6 `NodeNext` ESM compiler configurations with project references |
| `eslint.config.js` / `.prettierrc` / `.prettierignore`       | ESLint 10 flat config (`@andrewt03/eslint-typescript-rules`, import-sort, Prettier) |
| `jest.config.js`                                             | Jest ESM (`ts-jest/presets/default-esm`) configuration mapping `.js` specifiers to `.ts` sources |
| `config/`                                                    | Environment configs (`default.ts`, `development.ts`, `staging.ts`, `production.ts`) |
| `env.d.ts` / `.env.sample`                                   | Global `NodeJS.ProcessEnv` typing and sample environment template                 |
| `src/env-resolution.ts` / `src/env-validation.ts`            | Runtime `.env.<NODE_ENV>` loading and Zod schema validation                       |
| `src/backend.ts`                                             | Server entrypoint (`await main()`, Express, top-level `await`, graceful shutdown) |
| `src/routes/`                                                | Thin Express route declarations wired to controllers                              |
| `src/controllers/`                                           | Express HTTP request/response handlers (`*.controller.ts`)                        |
| `src/services/`                                              | Domain and data-access services (`*.service.ts`)                                  |
| `src/shared/`                                                | Standardized Express `api-response.ts`, structured Pino `logging/`, and shared `types.ts` |
| `tests/`                                                     | Jest ESM unit tests (`first-jest.test.ts`) and test runner script (`run-jest-tests.sh`) |

## Coding Conventions

- **Version Tagging**: Managed via `make promote` (`.bin/gitversion --prefix v bump auto`).
- **ESModules & Import Extensions**:
  - The package uses `"type": "module"` with `"module": "NodeNext"` and `"moduleResolution": "NodeNext"`.
  - Always include explicit `.js` extensions on all relative TypeScript imports (e.g., `import { LogField, LOGGER } from "./shared/logging/index.js";`), and prefer `node:` prefixes for built-in Node.js modules (e.g., `import http from "node:http";`).
- **File Naming & Directory Placement**: Use `kebab-case` across all files, with role suffixes placed in their dedicated directories (`*.controller.ts` in `src/controllers/`, `*.service.ts` in `src/services/`).
- **Formatting & Linting**:
  - Format: `make fmt` (or `npm run format`).
  - Format check: `make fmt-check` (or `npm run format:check`).
  - Lint: `make lint` (or `npm run lint` / `npm run lint:fix`).
- **Dependency Placement (`package.json`)**:
  - Put runtime packages (`express`, `config`, `dotenv`, `pino`, `pino-pretty`, `cors`, `zod`, `zod-validation-error`, `tslib`) in `dependencies`. Use Express's built-in `express.json()` instead of adding `body-parser`.
  - Put build, type, lint, and test packages (`typescript`, `tsx`, `cross-env`, `eslint*`, `prettier`, `jest`, `ts-jest`, `@types/*`) in `devDependencies`.
  - Keep `allowScripts` updated for packages requiring install/rebuild scripts under npm 12 (such as `esbuild`).
- **TypeScript Best Practices**:
  - Follow strict `tsconfig.json` compiler flags (`strict`, `exactOptionalPropertyTypes`, `noPropertyAccessFromIndexSignature`, `useUnknownInCatchVariables`, `noUnusedLocals`, `noUnusedParameters`).
  - Use shared utility types and helpers from `src/shared/types.ts` (`Prettify`, `Optional`, `isValidUnionTypeValueChecker`).
  - Prefer `== null` / `!= null` over loose truthy/falsy checks, `??` over `||` for nullish fallbacks, avoid `any`, declare explicit access modifiers on class members, and follow `@typescript-eslint/naming-convention` (boolean variables prefixed with `is`, `should`, `has`, `can`, etc.).
- **Build & Execution**:
  - Development: `make dev` or `npm run dev` (runs `tsx watch --tsconfig tsconfig.app.json src/backend.ts`).
  - Production build: `make build` or `npm run build` (`rm -rf dist/ && tsc -p tsconfig.app.json`, emitting ESM JS to `dist/`).
  - Production run: `npm run production` (sets `NODE_ENV=production` and `NODE_CONFIG_DIR=./dist/config`).
- **Testing**:
  - Run `make test` or `npm run test:ci` (`cross-env NODE_OPTIONS=--experimental-vm-modules jest --verbose --coverage --color`).

## AI-Specific Guidance

- Keep route files in `src/routes/` thin and declarative (no inline handler arrow functions); put HTTP handling in `src/controllers/` and data/business logic in `src/services/`.
- Use the structured Pino logger (`LOGGER` and `LogField` from `src/shared/logging/index.js`) instead of `console.log` / `console.error`.
- Use `createExpressResponse` and `HTTP_STATUS_CODE` from `src/shared/api-response.js` for consistent `{ response } | { error }` HTTP payloads across controllers.
- Never manually edit `dist/`, `node_modules/`, `tests/coverage/`, `.bin/`, or commit real `.env.*` secrets; document required environment keys in `.env.sample`, `src/env-validation.ts`, `env.d.ts`, and `config/`.
- Run `make fmt`, `make lint`, `make build`, and `make test` before finishing changes. Note that `make fmt-check` runs Prettier followed by `git diff --exit-code .`.
- Work on a feature branch (never push directly to `main`), ensure all checks pass, and obtain PR approval before merging into `main`.
