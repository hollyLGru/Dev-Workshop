# Workshop

Workshop is the course for new Conexon developers. It is a Next.js app laid out like [builds](https://github.com/Conexon/builds), [PAID](https://github.com/Conexon/PAID), [signup-connect](https://github.com/Conexon/signup-connect), and [api](https://github.com/Conexon/api).

The packages are in `package.json`. Tailwind's forms, typography, and aspect-ratio plugins are in `tailwind.config.js`. PostCSS plugins are in `postcss.config.js`. Every screen uses the App Router. There is no `src/pages` directory.

The lessons walk through that layout, server and client components, route handlers, Postgres, Auth0, and the signup form. Three labs use the same patterns: a client list, an invoice list, and a signup form. The cooperatives, invoices, and signups in the app are sample data.

## Run it

You need git, Node 24, and Yarn 1. The Node version is in `.nvmrc`.

```bash
nvm install 24
nvm use 24
yarn
yarn dev
```

`yarn dev` starts the app on port 3847. Open the URL it prints.

The app runs with no `.env` file. Auth0 is skipped and a classroom user is shown. Database queries are skipped and the sample cooperatives are shown.

## Optional Auth0 or Postgres

Copy `.env.example` to `.env.local` when you want a real Auth0 session or a database you created for this course. The Auth0 block matches `src/utils/auth0.js` in builds: `AUTH0_ISSUER_BASE_URL`, `AUTH0_CLIENT_ID`, `AUTH0_CLIENT_SECRET`, and `SESSION_COOKIE_SECRET`. The database block matches `src/utils/dbConfig.js`: `DB_USER`, `DB_HOST`, `DB`, `DB_PASSWORD`, `DB_PORT`, and `APP_NAME`.

Leave `DB_HOST` unset unless that database is yours. Do not point it at a shared production database. The queries read `workshop_clients` and `workshop_invoices`, which are course tables, not the production schema.

Set `APP_BASE_URL` to the origin Auth0 should return to before you turn Auth0 on. builds fills that origin from the Vercel environment.

`NEXT_PUBLIC_MAINTENANCE=true` replaces the course with the maintenance alert, the same flag builds checks in its root layout.

## Where to look

| Path | What it is |
| --- | --- |
| `src/app` | Routes, the root layout, and route handlers |
| `src/components` | Button, Card, Alert, Badge, header, labs |
| `src/hooks` | `usePersistedState` for lesson progress |
| `src/utils` | Auth0, `pg`, formatting, validation |
| `src/constants` | Sample rows, states, plans, the classroom user |
| `src/content/course.js` | Lesson list |
| `src/css/styles.css` | Tailwind entry and the NProgress bar |
| `src/proxy.js` | The Next 16 name for what older apps call `middleware.js` |
