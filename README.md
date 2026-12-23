# Chill Thrive

Chill Thrive is a full-stack wellness and recovery website with public service pages and a protected admin dashboard.

## Tech Stack

- React 18, TypeScript, Vite
- Tailwind CSS, Radix UI, Framer Motion
- Express.js, Prisma, Supabase PostgreSQL
- JWT authentication and bcrypt password hashing
- Vitest and Testing Library

## Local Setup

Requirements:

- Node.js 20 or newer
- npm

Install dependencies:

```bash
npm install
npm install --prefix server
```

Create `server/.env`:

```env
DATABASE_URL=postgresql://USER:PASSWORD@POOLER_HOST:5432/postgres
DIRECT_URL=postgresql://USER:PASSWORD@POOLER_HOST:5432/postgres
JWT_SECRET=replace-with-a-long-random-secret
CORS_ORIGINS=http://localhost:8080
SEED_ADMIN_USERNAME=replace-with-a-new-admin-username
SEED_ADMIN_PASSWORD=replace-with-a-new-generated-password
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=server-only-service-role-key
SUPABASE_STORAGE_BUCKET=chill-thrive-assets
PORT=5001
```

Initialize Supabase PostgreSQL:

```bash
npm run db:migrate
npm run db:seed
```

Run the app:

```bash
npm run dev
```

The website runs at `http://localhost:8080` and the API runs at `http://localhost:5001`.

## Scripts

Frontend:

- `npm run dev` — run frontend and backend together
- `npm run build` — create a frontend production build
- `npm run lint` — run ESLint
- `npm test` — run Vitest tests

Backend:

- `npm run dev --prefix server` — run the backend with nodemon
- `npm run build --prefix server` — compile the backend
- `npm run migrate:deploy --prefix server` — apply the PostgreSQL migration baseline
- `npm run seed --prefix server` — seed application data safely
- `npm run generate --prefix server` — generate the Prisma PostgreSQL client
- `npm run storage:migrate --prefix server` — upload existing local images to Supabase Storage

## API Areas

- `GET /api/services`
- `GET /api/combos`
- `GET /api/gallery`
- `GET /api/stats`
- `POST /api/bookings`
- `POST /api/admin/login`
- `/api/admin/*` protected admin routes

Admin routes require:

```text
Authorization: Bearer <jwt-token>
```

## Database and Storage

Supabase PostgreSQL is configured through `DATABASE_URL` and `DIRECT_URL`. Uploads are stored in the `chill-thrive-assets` Supabase Storage bucket. The public bucket allows asset reads; uploads require the server-only Supabase service-role key.

The schema is maintained in `server/prisma/schema.prisma`. Original SQLite migration history is archived under `server/prisma/legacy_sqlite/`.

## Security Notes

- Never commit real credentials or JWT secrets.
- Replace seed credentials after first deployment.
- Use HTTPS and restrict `CORS_ORIGINS` in production.
- Uploaded images are restricted to JPEG, PNG, and WebP and limited to 5 MB.
- Booking requests are validated and duplicate time slots are prevented.

## Testing

```bash
npm test
npm run lint
npm run build
npm run build --prefix server
```

## Deployment

Configure `JWT_SECRET`, `CORS_ORIGINS`, a production database datasource, persistent uploaded-file storage, migrations, and backups.

