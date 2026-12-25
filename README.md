# Adithya Kumar — Portfolio

A React portfolio for Adithya Kumar, an AI, AR/VR, and full-stack engineer in Bengaluru. The landing page presents selected projects, hackathon results, experience, education, skills, and contact links. Portfolio content is maintained in the repository; browsing the page does not require a database.

## What the site includes

- A responsive introduction with profile links and calls to action.
- Animated impact statistics, with reduced-motion support.
- Six selected projects, each with a summary, highlights, technology list, and GitHub repository link.
- A 12-award ledger with placement filters, prize totals, and an expandable award poster.
- Experience, education, skills, about, and contact sections.
- Sticky section navigation with scroll progress, active-section tracking, and a mobile menu.

The project descriptions and profile data are in [`client/src/data/portfolio.ts`](client/src/data/portfolio.ts). The page is assembled in [`client/src/pages/Home.tsx`](client/src/pages/Home.tsx), with its section components under [`client/src/components/site/`](client/src/components/site/).

## Requirements

- Node.js 22 (the checked-in Dockerfile uses the Node 22 image).
- pnpm 10.18.0, as declared by `packageManager` in `package.json`.

With Node.js Corepack available, enable and activate the pinned package manager:

```sh
corepack enable
corepack prepare pnpm@10.18.0 --activate
```

## Run locally

From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. The development command starts the Express server with Vite middleware. The server reads `PORT` and defaults to `3000`; set `PORT` to use another port. No environment file or database is needed to run the portfolio locally.

To build and run the production server:

```sh
pnpm build
pnpm start
```

The client build is written to `dist/public`, and the server bundle is written to `dist/index.js`. `pnpm start` serves the built client and also uses `PORT` (default `3000`).

## Checks and tests

```sh
pnpm check
pnpm test
pnpm build
```

`pnpm check` runs TypeScript without emitting files. `pnpm test` runs Vitest tests discovered under `server/`; the repository does not declare a browser or UI test suite. `pnpm build` builds both the client and server.

## Configuration and optional database tasks

The portfolio content is local TypeScript data. The app server's listening port is configurable with `PORT` (default `3000`). The repository also contains an optional MySQL/Drizzle user-schema layer: database access is initialized lazily from `DATABASE_URL`, and the Drizzle commands require that variable to point to a MySQL database:

```sh
pnpm db:migrate
```

`pnpm db:push` generates a migration from the schema and applies it. Neither database command is part of the normal portfolio setup. The server's platform integrations use runtime values defined in [`server/_core/env.ts`](server/_core/env.ts); configure those only when using the corresponding integration.

## Project structure

- `client/src/pages/` and `client/src/components/site/` — portfolio page and sections.
- `client/src/data/portfolio.ts` — profile, projects, awards, timeline, and skill-group content.
- `client/public/images/` — profile and award imagery used by the page.
- `server/_core/index.ts` and `server/routers.ts` — Express server, Vite/static serving, and tRPC routes.
- `drizzle/` and `server/db.ts` — MySQL schema, migrations, and optional database access.
