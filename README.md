# Express-BE-TS-Setup-Top-Level-Await

> A modern **Node.js v26** + **Express** + **TypeScript 6 ESM** backend application template demonstrating **Top-Level `await`**, strict TypeScript project references, structured Pino logging, standardized API response handling, and automated quality gates out of the box.

## Goals

- **Primary Goal:** Provide a clean, batteries-included Express + TypeScript ESM foundation with strict TypeScript configurations, Zod environment validation, structured Pino logging, standardized API responses, and automated formatting, linting, testing, and SemVer release workflows.
- **Secondary Goal:** Demonstrate layered Route → Controller → Service architecture, `node-config` environment configuration, and native Node.js v26 ESM + Top-Level `await` with graceful shutdown.

## Overview

- **Tech Stack:**
  - **Runtime & Framework:** Node.js v26, ESModules (`"type": "module"`), Express, TypeScript 6 (`NodeNext`), `tsx`, `node-config`, `dotenv`, `zod`, `zod-validation-error`, `cors`, `pino`, `pino-pretty`.
  - **Quality Gates & Testing:** ESLint 10 flat config (`@andrewt03/eslint-typescript-rules`), Prettier, Jest ESM (`ts-jest`), TypeScript project references (`tsconfig*.json`).
  - **Tooling & Automation:** GNU `Makefile` + `Makefile.tools` (`.bin/gitversion` for `v*` SemVer tagging), GitHub Actions CI/CD (`.github/workflows/ci.yml`), Renovate (`renovate.json`), and scoped AI/developer documentation.
- **Included Patterns & Examples:**
  - **Layered Architecture (`src/`):** Thin declarative routers (`routes/`) → HTTP controllers (`controllers/`) with standardized Express responses (`shared/api-response.ts`) → domain services (`services/`).
  - **Structured Logging (`src/shared/logging/`):** `LOGGER`, `LogField`, and `LoggerService` powered by Pino.
  - **Environment & Config (`config/`, `src/env-*.ts`, `env.d.ts`):** Typed `NODE_ENV` resolution, Zod schema validation, and `node-config` TypeScript modules.
- **Developer Guide:** See [DEVELOPMENT.md](./DEVELOPMENT.md) and [AGENTS.md](./AGENTS.md) (`CLAUDE.md` and `GEMINI.md` symlinked here) for setup, `Makefile` targets, coding standards, and PR conventions.

## Getting Started

```bash
# Install npm dependencies and .bin/gitversion
make init

# Configure local environment variables
cp .env.sample .env.development

# Start the Express server in watch mode (http://localhost:3000)
make dev
```

### Common Checks

```bash
make fmt        # Format files with Prettier
make lint       # Run ESLint across the repository
make build      # Build compiled ESM output (dist/)
make test       # Run Jest ESM unit tests
```

For full setup instructions, coding standards, and contribution guidelines, please see [DEVELOPMENT.md](./DEVELOPMENT.md).
