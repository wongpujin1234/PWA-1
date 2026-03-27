# Virtual Production Scout PWA

Installable Next.js PWA with credential authentication (email or phone + password), opaque cookie sessions, and protected post-login routes.

## Prerequisites

- Node.js 20+
- npm 10+
- PostgreSQL 14+

## Quick Start

1. Copy and configure env vars:

```bash
cp .env.example .env
```

Set **`DATABASE_URL`** and **`DIRECT_URL`**. For **local Postgres**, use the **same** connection string for both. For **Supabase**, use the **pooler** URL for `DATABASE_URL` and the **direct** URL from the dashboard **Connect → ORM / Prisma** panel for `DIRECT_URL`.

2. Install dependencies:

```bash
npm install
```

3. Create and migrate DB:

```bash
npm run db:migrate
```

4. Seed test user (email + phone on one account):

```bash
SEED_USER_PASSWORD="YourPassword123!" npm run db:seed
```

Seeded identifiers: `wong.pujin@belive.my` and `+60189430511` (same password).

5. Start development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Auth Flow

- `/` redirects to `/login` (no session) or `/app` (valid session).
- `/login` accepts one identifier field (email or phone) and password.
- `POST /api/auth/login` verifies credentials and sets httpOnly session cookie.
- `/app` is protected by middleware + server layout validation.
- `POST /api/auth/logout` clears cookie and session, then redirects to `/login`.
- `GET /api/auth/me` returns current user for client bootstrap.

## API Contract

- `POST /api/auth/login`
  - request: `{ "identifier": "user@company.com", "password": "..." }`
  - 200 on success with `{ ok, user }`
  - 400 on validation errors
  - 401 on invalid credentials (generic message)
- `POST /api/auth/logout`
  - clears session and redirects with **303** to `/login` (for HTML form logout)
- `GET /api/auth/me`
  - 200 with user when authenticated
  - 401 when unauthenticated
- `GET /api/health`
  - 200 if app and DB are healthy
  - 503 if DB is unreachable

## Database

Prisma schema includes:

- `User`: `id`, `email?`, `phone?`, `passwordHash`, timestamps
- `Session`: opaque `sessionTokenHash`, `userId`, `expiresAt`, timestamps

Notes:

- Phone values are normalized to E.164 server-side.
- Set `DEFAULT_PHONE_REGION` in `.env` for local-format parsing behavior.
- `DIRECT_URL` is required by Prisma for migrations; match Supabase’s “direct” string or duplicate `DATABASE_URL` for local-only Postgres.

## PWA Setup

- Manifest: `public/manifest.webmanifest`
- Icons: `public/icons/icon-192.svg`, `public/icons/icon-512.svg`
- Service worker: `public/sw.js`, auto-registered on client

Caching rules:

- No SW handling for `/api/*` requests
- No SW caching for protected `/app` routes
- Basic static cache for login shell and manifest assets

## Security Defaults

- Password hashing via `argon2`
- Opaque server-side sessions in httpOnly cookie
- `Secure` cookie in production, `SameSite=Lax`
- Generic login error message (prevents user enumeration hints)
- Baseline security headers in `next.config.ts`

## Deploy

- Set runtime env vars in your host (Vercel/Neon/Supabase/etc.): **`DATABASE_URL`**, **`DIRECT_URL`**, **`SESSION_SECRET`**
- Run migrations in CI or deploy pipeline:

```bash
npm run db:deploy
```

- Do not run migrations in `postinstall`.

## Helpful Scripts

- `npm run dev` - start local app
- `npm run lint` - lint code
- `npm run db:generate` - generate Prisma client
- `npm run db:migrate` - create/apply local migrations
- `npm run db:deploy` - deploy migrations in CI/prod
- `npm run db:seed` - seed test users
