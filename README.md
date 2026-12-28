# Chill Thrive

Chill Thrive is a full-stack wellness and recovery website for ice bath, jacuzzi, and steam bath services. It includes a public customer experience, booking workflow, and protected administrator dashboard.

## Live Links

- Website: https://chillthrive07.vercel.app
- Website alias: https://chillthrive007-main.vercel.app
- Admin login: https://chillthrive07.vercel.app/admin/login
- Backend API: https://chillthrive007.onrender.com
- Backend health check: https://chillthrive007.onrender.com/api/health
- Supabase database: https://supabase.com/dashboard/project/ewaleviionoxsodttzlq
- Supabase Storage bucket: https://supabase.com/dashboard/project/ewaleviionoxsodttzlq/storage/buckets/chill-thrive-assets
- Render service: https://dashboard.render.com/web/srv-dcp4up2vcj2c73ag8ulg
- GitHub repository: https://github.com/Mad-cherry07/chillthrive007

## Features

### Public Website

- Responsive premium wellness website
- Home, services, booking, success, testimonials, founder, and education pages
- Ice bath, jacuzzi, steam bath, and combo package displays
- Service duration and price selection
- Booking form with future-date validation
- Mobile navigation and scroll navigation
- Supabase-hosted gallery and uploaded assets
- Contact details and Instagram link

### Admin Panel

- Secure JWT login
- Service creation and editing
- Service benefits and pricing management
- Combo package management
- Gallery image upload and deletion
- Statistics management
- Booking viewing and status updates
- Booking CSV export
- Admin account management
- Activity log

## Technology Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Radix UI and shadcn-style components
- React Router
- TanStack React Query
- Framer Motion
- Express.js
- Prisma ORM
- Supabase PostgreSQL
- Supabase Storage
- JWT and bcrypt
- Vitest and Testing Library

## Architecture

```text
Browser
  -> Vercel React frontend
  -> Render Express API
  -> Prisma ORM
  -> Supabase PostgreSQL

Admin and service image uploads
  -> Render Express API
  -> Supabase Storage
```

The frontend uses `VITE_API_URL` to locate the backend. The backend uses environment variables for database credentials, JWT signing, CORS, administrator setup, and Supabase Storage.

## Local Development

Requirements:

- Node.js 20 or newer
- npm
- A Supabase PostgreSQL project
- A Supabase Storage bucket named `chill-thrive-assets`

Install dependencies:

```bash
npm install
npm install --prefix server
```

Create `server/.env` from `server/.env.example`:

```env
DATABASE_URL=postgresql://USER:PASSWORD@POOLER_HOST:5432/postgres
DIRECT_URL=postgresql://USER:PASSWORD@POOLER_HOST:5432/postgres
JWT_SECRET=replace-with-a-long-random-secret
CORS_ORIGINS=http://localhost:8080
SEED_ADMIN_USERNAME=admin123
SEED_ADMIN_PASSWORD=replace-with-the-secure-admin-password
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=server-only-service-role-key
SUPABASE_STORAGE_BUCKET=chill-thrive-assets
PORT=5001
```

Initialize PostgreSQL:

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

Start the complete app:

```bash
npm run dev
```

Local addresses:

- Website: http://localhost:8080
- Backend: http://localhost:5001
- Health check: http://localhost:5001/api/health
- Admin login: http://localhost:8080/admin/login

Never commit `server/.env`. It is excluded by `.gitignore`.

## Administrator Login

Open:

- https://chillthrive07.vercel.app/admin/login

Username:

```text
admin123
```

The administrator password is stored in the `SEED_ADMIN_PASSWORD` environment variable. It must not be committed or shared in source files.

To change the password:

1. Update `SEED_ADMIN_PASSWORD` in `server/.env` locally.
2. Run `npm run db:seed --prefix server`.
3. Update the password in Render environment variables for deployed login.
4. Restart or redeploy the Render service if needed.

## User Usage

### Customer

1. Open the website.
2. Browse services or combo packages.
3. Select a duration or package.
4. Open **Book Now**.
5. Enter name, phone, email, date, and time.
6. Submit the booking request.

### Administrator

1. Open `/admin/login`.
2. Sign in with the configured administrator username and password.
3. Use the dashboard to manage services, combos, gallery, stats, bookings, logs, and admins.
4. Booking statuses may be set to pending, confirmed, completed, or cancelled.

## Database

Prisma models are in `server/prisma/schema.prisma`.

The PostgreSQL schema includes:

- Service
- Benefit
- Pricing
- Combo
- Admin
- Stat
- Booking
- ActivityLog
- GalleryImage

Foreign keys enforce relationships between benefits/pricing and services, and bookings and services.

The original SQLite migration history is preserved under:

```text
server/prisma/legacy_sqlite/
```

The original SQLite database backup is kept outside the repository and must not be deleted without explicit approval.

## Supabase Storage

The public `chill-thrive-assets` bucket stores application images.

- Reads are public.
- Uploads require the server-only Supabase service-role key.
- New uploads are limited to JPEG, PNG, and WebP.
- Maximum upload size is 5 MB.

Existing uploads can be migrated with:

```bash
npm run storage:migrate --prefix server
```

## API Reference

Public endpoints:

- `GET /api/health`
- `GET /api/services`
- `GET /api/combos`
- `GET /api/gallery`
- `GET /api/stats`
- `POST /api/bookings`
- `POST /api/admin/login`

Protected admin endpoints:

- `/api/admin/services`
- `/api/admin/combos`
- `/api/admin/gallery`
- `/api/admin/stats`
- `/api/admin/bookings`
- `/api/admin/activity-logs`
- `/api/admin/admins`
- `/api/admin/upload`

Protected requests use:

```text
Authorization: Bearer <jwt-token>
```

## Scripts

Frontend:

```bash
npm run dev:client
npm run build
npm run lint
npm test
npm run preview
```

Backend:

```bash
npm run dev --prefix server
npm run build --prefix server
npm run generate --prefix server
npm run migrate:deploy --prefix server
npm run seed --prefix server
npm run import:sqlite --prefix server
npm run storage:migrate --prefix server
```

## Testing and Verification

Run:

```bash
npm test
npm run lint
npm run build
npm run build --prefix server
```

Verify production endpoints:

```bash
curl https://chillthrive007.onrender.com/api/health
curl https://chillthrive007.onrender.com/api/services
curl https://chillthrive007.onrender.com/api/combos
curl https://chillthrive007.onrender.com/api/stats
curl https://chillthrive007.onrender.com/api/gallery
```

## Deployment

### Frontend — Vercel

Configure:

```env
VITE_API_URL=https://chillthrive007.onrender.com/api
```

Production domains:

- https://chillthrive07.vercel.app
- https://chillthrive007-main.vercel.app

### Backend — Render Free

Recommended settings:

- Root directory: `server`
- Build command: `npm ci && npm run generate && npm run build`
- Start command: `npm run migrate:deploy && npm start`
- Health check: `/api/health`
- Free instance plan

Required Render environment variables:

- `DATABASE_URL`
- `DIRECT_URL`
- `JWT_SECRET`
- `CORS_ORIGINS`
- `SEED_ADMIN_USERNAME`
- `SEED_ADMIN_PASSWORD`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_STORAGE_BUCKET`
- `PORT`

Set `CORS_ORIGINS` to the production frontend URLs separated by commas.

## Security

- Real credentials belong only in deployment environment variables or ignored local `.env` files.
- Do not add database passwords, JWT secrets, or Supabase service-role keys to GitHub.
- The Supabase service-role key must never be placed in `VITE_*` variables or frontend code.
- JWTs expire after 24 hours.
- Admin login requests and public API requests are rate-limited.
- Uploaded files are size-limited and MIME-type restricted.

## Backup and Recovery

Keep the original SQLite database and external backup until explicitly approved for removal.

The migration backup is stored outside the repository:

```text
/Users/madhura/Desktop/projectssss/chillthrive-backups/supabase-migration-2026-12-22/
```

Before database changes:

1. Export or backup PostgreSQL.
2. Verify backup integrity.
3. Review the migration.
4. Deploy the migration.
5. Verify record counts and foreign-key relationships.

