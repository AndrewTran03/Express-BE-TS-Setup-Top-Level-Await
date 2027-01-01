# Development Guide (`Express-BE-TS-Setup-Top-Level-Await`)

Welcome to **Express-BE-TS-Setup-Top-Level-Await**! This guide summarizes repository structure, local environment setup, day-to-day commands, coding standards, and our Git/PR workflow for developers.

> **Note for AI Agents & Maintainers:** Detailed machine-focused instructions live in [AGENTS.md](AGENTS.md) (with `CLAUDE.md` and `GEMINI.md` symlinked to it). Keep that file—and this guide—up to date whenever a PR introduces major tooling or architectural changes.

---

## Architecture Overview

This project is a **Node.js v26** native ESModules (`"type": "module"`) REST server using **Express** (Route → Controller → Service layers), **TypeScript 6 (`NodeNext`)**, **Zod**, **Pino** structured logging, standardized `api-response.ts`, `node-config`, **ESLint 10** flat config, **Prettier**, and **Jest ESM (`ts-jest`)**, orchestrated via a root GNU `Makefile`.

### Key Directories

| Path                          | What lives here                                                                                                 |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `Makefile` / `Makefile.tools` | Root task runner (`init`, `dev`, `fmt`, `fmt-check`, `lint`, `build`, `test`, `promote`, `clean`) and `.bin/gitversion` |
| `config/`                     | Environment-specific `node-config` files (`default.ts`, `development.ts`, `staging.ts`, `production.ts`)        |
| `src/`                        | Server entrypoint (`backend.ts`), env resolution/validation, Express `routes/`, `controllers/`, `services/`, and `shared/` (`logging/`, `api-response.ts`, `types.ts`) |
| `tests/`                      | Jest ESM unit tests (`first-jest.test.ts`) and test runner script (`run-jest-tests.sh`)                         |

---

## Prerequisites & Local Setup

### 1. Required Tools

- **Node.js `v26+`** and **npm**
- **GNU Make** and **curl** (for `Makefile` and `.bin/gitversion` installation)

### 2. Initial Setup

Install `.bin/gitversion` and npm dependencies:

```bash
make init
```

### 3. Environment Setup

1. Copy `.env.sample` to `.env.development` (and `.env.staging` / `.env.production` as needed) and fill in your local configuration:
   ```bash
   cp .env.sample .env.development
   ```
   ```env
   FRONTEND_PORT=5000
   BACKEND_PORT=3000
   ```
2. Start the server in watch mode (via `tsx` and ESM TypeScript):
   ```bash
   make dev
   ```
3. To run the compiled production bundle:
   ```bash
   make build
   npm run production
   ```

---

## Common Commands

### Repository Root (`Makefile`)

| Command          | Purpose                                                                 |
| ---------------- | ----------------------------------------------------------------------- |
| `make init`      | Install `.bin/gitversion` and npm dependencies                          |
| `make dev`       | Initialize and start the server (`tsx watch`) in development mode       |
| `make fmt`       | Format files with Prettier                                              |
| `make fmt-check` | Format and assert clean `git diff` (matches CI)                         |
| `make lint`      | Run ESLint across the repository                                        |
| `make build`     | Build compiled ESM server JS (`dist/`)                                  |
| `make test`      | Run Jest ESM unit tests                                                 |
| `make promote`   | Compute/bump `vX.Y.Z` SemVer tag via `.bin/gitversion`                  |
| `make clean`     | Remove build outputs, `node_modules/`, `tests/coverage/`, and `.bin/`   |

### npm Scripts (`package.json`)

| Command                                   | Purpose                                                               |
| ----------------------------------------- | --------------------------------------------------------------------- |
| `npm run dev` (or `npm start`)            | Start Express server in watch mode using `tsx`                        |
| `npm run build`                           | Compile TypeScript to ESM JS (`rm -rf dist/ && tsc -p tsconfig.app.json`) |
| `npm run stage` / `npm run production`    | Run compiled ESM bundle from `dist/src/backend.js`                    |
| `npm run lint` / `npm run lint:fix`       | Run ESLint 10 flat config across sources                              |
| `npm run format` / `npm run format:check` | Format or check files with Prettier                                   |
| `npm run test:ci` / `npm test`            | Run Jest ESM unit tests (CI headless or via `./tests/run-jest-tests.sh`) |

---

## Coding Standards & Conventions

### Versioning

- Releases use **SemVer git tags (`vX.Y.Z`)** managed by **GitVersion** (`.bin/gitversion` via `make promote`).

### TypeScript & Node.js v26 ESM

- Runs in native ESM mode (`"type": "module"`, `tsconfig` `"module": "NodeNext"`, `"moduleResolution": "NodeNext"`) with top-level `await` in `src/backend.ts`.
- Always use explicit `.js` extensions on relative imports (e.g., `import { APP_ROUTER } from "./routes/index.js";`) and `node:` prefixes for built-in Node modules (`import http from "node:http";`).
- Keep `tsconfig.json` (base + project references), `tsconfig.app.json` (app build to `dist/`), and `tsconfig.spec.json` (Jest ESM specs) cleanly separated.
- Use `kebab-case` across all files (`*.controller.ts`, `*.service.ts`).
- Keep `src/routes/` thin and declarative (no inline arrow handlers); put HTTP handling in `src/controllers/` and data/business logic in `src/services/`.
- Use strict `== null` / `!= null` comparisons rather than loose truthy/falsy checks, prefer `??` over `||` for nullish defaults, avoid `any`, prefer `null` (`Optional<T>`) over `undefined`, and declare explicit access modifiers (`private`, `protected`, or `public`) on class members.
- Log using `LOGGER` and `LogField` from `src/shared/logging/index.js`, and format Express responses with `createExpressResponse` and `HTTP_STATUS_CODE` from `src/shared/api-response.js`.
- Keep runtime libraries in `dependencies` and dev/build/lint/test packages in `devDependencies`.

---

## Git & Pull Request Workflow

1. Create a feature branch from `main` (never push directly to `main`).
2. Before opening a PR, verify from the repository root:
   ```bash
   make fmt-check
   make lint
   make build
   make test
   ```
3. Update [AGENTS.md](AGENTS.md) and this guide if your PR changes tooling, scripts, or architecture.
4. Obtain PR review/approval before merging into `main`.
