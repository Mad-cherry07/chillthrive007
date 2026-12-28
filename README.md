<div align="center">

# Chill Thrive

### A Full-Stack Wellness & Recovery Booking Platform

A customer-facing wellness experience and an administrator workspace for managing recovery services, appointments, packages, and website content.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Deployed on Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com/)
[![API on Render](https://img.shields.io/badge/API-Render-46E3B7?logo=render&logoColor=white)](https://render.com/)

[Live Website](https://chillthrive07.vercel.app) · [Backend Health](https://chillthrive007.onrender.com/api/health) · [Repository](https://github.com/Mad-cherry07/chillthrive007)

</div>

---

## Overview

**Chill Thrive** is a full-stack web application built for a wellness and recovery centre. It brings the customer booking journey and day-to-day website administration into one platform.

Visitors can explore recovery services, compare durations and pricing, browse packages and testimonials, and submit appointment requests. Administrators use a separate protected dashboard to manage service information, bookings, gallery content, statistics, packages, and administrator accounts.

The application is built with a React + TypeScript frontend, an Express + TypeScript REST API, Prisma ORM, and a PostgreSQL database. The frontend and API are deployed independently.

## Product capabilities

### Customer experience

- **Service discovery** — dedicated service pages with descriptions, benefits, imagery, and pricing options.
- **Package browsing** — view bundled service combinations, included services, and package pricing.
- **Appointment requests** — choose a service, duration, date, and time, then submit contact details.
- **Booking validation** — validate submitted fields, reject past appointment times, and check for an existing active booking for the selected service and time slot.
- **Post-submission feedback** — show a booking success page after the API accepts the request.
- **Brand and trust content** — home page sections, founder information, testimonials, educational content, and a gallery.
- **Responsive interface** — layouts and navigation designed for desktop and mobile screens.

### Administrator workspace

The admin area is separated from the public customer routes and protected by an authentication flow.

| Workspace | What administrators can do |
|---|---|
| Services | Create, edit, and delete services, including pricing options and benefits |
| Combos & offers | Create, update, and remove bundled packages |
| Bookings | Review appointment requests and update their status |
| Booking export | Export booking records as a CSV file |
| Gallery | Add and remove gallery entries; upload images |
| Statistics | Manage the statistics displayed on the public website |
| Activity log | Review recent administrator actions |
| Admin accounts | Add and remove administrator accounts, with safeguards against deleting the final or currently signed-in admin |

Booking statuses supported by the application are `pending`, `confirmed`, `completed`, and `cancelled`.

---

## Application preview

The repository contains the application assets, but does not currently include a curated set of product screenshots for README presentation. Add screenshots here once captured from the deployed application.

Suggested screenshots:

| Public website | Admin workspace |
|---|---|
| Homepage / service discovery | Admin dashboard |
| Service detail and pricing | Booking management |
| Appointment request form | Service and package management |

For a polished GitHub page, save optimized screenshots under `docs/images/` and embed them with relative paths, for example:

```md
![Chill Thrive homepage](docs/images/homepage.png)
```

---

## Technology stack

| Layer | Technologies | Responsibility |
|---|---|---|
| Frontend | React 18, TypeScript, Vite | Component-based client application and build tooling |
| Styling & UI | Tailwind CSS, Radix UI, shadcn-style components, Lucide React | Responsive styling, accessible primitives, icons |
| Routing & data | React Router, TanStack Query | Client-side navigation and server-state fetching |
| Motion & charts | Framer Motion, Recharts | Interface animation and data visualisation |
| Backend | Node.js, Express 4, TypeScript | REST API and server-side application logic |
| Validation | Zod | Request payload validation |
| Database access | Prisma ORM | Typed database queries and schema migrations |
| Database | Supabase PostgreSQL | Persistent application data |
| Object storage | Supabase Storage | Uploaded gallery and service images |
| Authentication | JSON Web Tokens, bcryptjs | Administrator authentication and password hashing |
| API protection | Helmet, CORS, express-rate-limit, Multer | HTTP hardening, origin control, request throttling, upload constraints |
| Testing | Vitest, Testing Library, jsdom | Frontend unit and component tests |
| Deployment | Vercel, Render | Frontend hosting and backend API hosting |
| CI | GitHub Actions | Automated test, lint, and build checks |

---

## Architecture

The frontend communicates with the backend through HTTP requests. The Express API uses Prisma to read and write PostgreSQL data. Image uploads are handled by the backend and persisted in Supabase Storage.

```mermaid
flowchart TD
    U[Customer / Administrator] --> WEB[React + TypeScript<br/>Vite application]
    WEB -->|HTTPS / REST API| API[Express + TypeScript API]
    API --> AUTH[JWT authentication<br/>Zod validation]
    API --> ORM[Prisma ORM]
    ORM --> DB[(Supabase PostgreSQL)]
    API -->|Authenticated image upload| STORAGE[Supabase Storage]

    subgraph Hosting
      V[Vercel - Frontend]
      R[Render - Backend API]
    end

    WEB -. deployed as .-> V
    API -. deployed as .-> R
```

### Request flows

**Public booking flow**

1. The frontend fetches service and package information from public API endpoints.
2. A visitor selects a service, pricing option, date, and time.
3. The booking form submits the visitor and appointment details to `POST /api/bookings`.
4. The API validates the payload, checks that the selected service exists, rejects past date/time values, and checks for an existing non-cancelled booking for that service and slot.
5. A successful request is persisted in PostgreSQL and the frontend navigates to the booking confirmation page.

**Administrator flow**

1. An administrator signs in through `POST /api/admin/login`.
2. The API verifies the password hash and returns a JWT with a 24-hour expiry.
3. The frontend stores the token in browser local storage and sends it as a Bearer token for protected requests.
4. The API verifies the token and confirms that the administrator account still exists before allowing protected operations.
5. Administrative changes are persisted through Prisma; selected actions are written to the activity log.

---

## Data model

The Prisma schema is maintained in `server/prisma/schema.prisma`.

| Model | Purpose | Relationships |
|---|---|---|
| `Service` | Core wellness service information | Has many `Benefit`, `Pricing`, and `Booking` records |
| `Benefit` | Individual service benefits | Belongs to a `Service` |
| `Pricing` | Duration-based service pricing options | Belongs to a `Service` |
| `Combo` | Bundled service offers | Stores bundled service and feature lists |
| `Booking` | Customer appointment requests and status | Belongs to a `Service` |
| `Admin` | Administrator identity and password hash | Unique username |
| `Stat` | Public-facing website statistics | — |
| `GalleryImage` | Image URL, alternative text, and category | — |
| `ActivityLog` | Administrator activity history | — |

Foreign-key relationships connect services to their benefits, pricing options, and bookings. Related benefits and pricing records are configured to cascade when a service is deleted; bookings use a restrictive relation.

---

## API reference

Base URL (production): `https://chillthrive007.onrender.com`

### Public endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Database-backed health check |
| `GET` | `/api/services` | List services with benefits and pricing |
| `GET` | `/api/combos` | List packages and parsed service/feature lists |
| `GET` | `/api/gallery` | List public gallery images |
| `GET` | `/api/stats` | List public website statistics |
| `POST` | `/api/bookings` | Submit an appointment request |
| `POST` | `/api/admin/login` | Authenticate an administrator |

### Protected administrator endpoints

All endpoints below are mounted under `/api/admin` and require:

```http
Authorization: Bearer <jwt>
```

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/services` | Create a service |
| `PUT` | `/services/:id` | Update a service |
| `DELETE` | `/services/:id` | Delete a service |
| `POST` | `/upload` | Upload an image to Supabase Storage |
| `POST` | `/combos` | Create a package |
| `PUT` | `/combos/:id` | Update a package |
| `DELETE` | `/combos/:id` | Delete a package |
| `GET` | `/bookings` | List bookings |
| `PATCH` | `/bookings/:id` | Update booking status and/or schedule |
| `GET` | `/bookings/export` | Export bookings as CSV |
| `GET` | `/stats` | List statistics through the admin route |
| `POST` | `/stats` | Create a statistic |
| `PUT` | `/stats/:id` | Update a statistic |
| `DELETE` | `/stats/:id` | Delete a statistic |
| `GET` | `/activity-logs` | Fetch the latest activity log entries |
| `GET` | `/admins` | List administrator accounts (without password hashes) |
| `POST` | `/admins` | Create an administrator |
| `DELETE` | `/admins/:id` | Delete an administrator, subject to account safeguards |
| `GET` | `/gallery` | List gallery entries in the admin workspace |
| `POST` | `/gallery` | Add a gallery entry |
| `DELETE` | `/gallery/:id` | Delete a gallery entry |

### Example: create a booking

```http
POST /api/bookings
Content-Type: application/json
```

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "phone": "+1 555 010 1234",
  "serviceId": "service-id",
  "serviceName": "Ice Bath",
  "date": "2027-01-15",
  "time": "10:30",
  "duration": "30 minutes",
  "price": "500"
}
```

The API validates the request and returns the created booking on success. A past appointment time or an already-booked active slot is rejected.

---

## Getting started

### Prerequisites

- Node.js 20 or later
- npm
- A Supabase project with a PostgreSQL database
- A Supabase Storage bucket for application images (default bucket name: `chill-thrive-assets`)

### 1. Clone the repository

```bash
git clone https://github.com/Mad-cherry07/chillthrive007.git
cd chillthrive007
```

### 2. Install dependencies

Install the frontend and backend dependencies:

```bash
npm install
npm install --prefix server
```

### 3. Configure environment variables

Create the frontend environment file:

```bash
cp .env.example .env
```

Set the frontend API URL in `.env`:

```env
VITE_API_URL=http://localhost:5001/api
```

Create the backend environment file:

```bash
cp server/.env.example server/.env
```

Configure the backend values in `server/.env`:

```env
PORT=5001
CORS_ORIGINS=http://localhost:8080

DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/postgres?pgbouncer=true
DIRECT_URL=postgresql://USER:PASSWORD@HOST:5432/postgres

JWT_SECRET=replace-with-a-long-random-secret
SEED_ADMIN_USERNAME=your-admin-username
SEED_ADMIN_PASSWORD=use-a-strong-unique-password

SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-server-only-service-role-key
SUPABASE_STORAGE_BUCKET=chill-thrive-assets
```

Use the connection strings supplied by your Supabase project. Configure the pooled connection for `DATABASE_URL` and the direct database connection for `DIRECT_URL` according to your database setup.

> **Keep secrets private.** Never commit `.env` files, database credentials, JWT secrets, administrator passwords, or the Supabase service-role key. The service-role key must remain on the backend and must never be exposed through a `VITE_*` variable.

### 4. Generate Prisma Client and apply migrations

From the repository root:

```bash
npm run db:generate
npm run db:migrate
```

To create or refresh the configured seed administrator and seed data:

```bash
npm run db:seed
```

The seed script uses the backend environment configuration. Use a unique, strong administrator password.

### 5. Start the application

Run the frontend and backend development processes together:

```bash
npm run dev
```

Local URLs:

| Service | URL |
|---|---|
| Frontend | `http://localhost:8080` |
| Backend | `http://localhost:5001` |
| API health check | `http://localhost:5001/api/health` |
| Administrator login | `http://localhost:8080/admin/login` |

You can also start each process separately:

```bash
# Frontend
npm run dev:client

# Backend
npm run dev:server
```

---

## Environment variables

### Frontend

| Variable | Required | Description |
|---|---:|---|
| `VITE_API_URL` | No | API base URL. Defaults to `/api` when omitted. |

### Backend

| Variable | Required | Description |
|---|---:|---|
| `PORT` | No | HTTP port; defaults to `5001` |
| `DATABASE_URL` | Yes | PostgreSQL connection string used by Prisma |
| `DIRECT_URL` | Yes | Direct PostgreSQL connection string for Prisma migrations |
| `JWT_SECRET` | Yes in production | Secret used to sign and verify administrator JWTs |
| `CORS_ORIGINS` | Recommended | Comma-separated list of permitted frontend origins |
| `SEED_ADMIN_USERNAME` | For seeding | Initial administrator username |
| `SEED_ADMIN_PASSWORD` | For seeding | Initial administrator password |
| `SUPABASE_URL` | For image uploads | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | For image uploads | Server-only Supabase service-role key |
| `SUPABASE_STORAGE_BUCKET` | No | Storage bucket name; defaults to `chill-thrive-assets` |

---

## Security and operational considerations

The codebase includes several application-level safeguards:

- **Password hashing:** administrator passwords are verified with bcrypt; administrator creation hashes passwords before persistence.
- **Token-based access control:** protected admin routes require a valid JWT and verify that the corresponding administrator still exists.
- **Login throttling:** administrator login attempts are rate-limited.
- **API throttling:** the `/api` route group has a request rate limit.
- **Request validation:** Zod schemas validate booking, login, administrator creation, and booking status update payloads.
- **HTTP hardening:** Helmet applies security-related HTTP headers.
- **Origin restrictions:** CORS is configured using an allowlist.
- **Upload restrictions:** image uploads are limited to JPEG, PNG, and WebP, with a 5 MB maximum file size.
- **Secret separation:** database and Supabase service-role credentials are configured on the backend rather than exposed to the browser.

**Deployment note:** the frontend currently stores the administrator JWT in `localStorage`. For a production system with higher security requirements, consider moving authentication to secure, HTTP-only cookies and reviewing CSRF protections, token lifecycle, and session revocation.

---

## Testing and quality checks

The repository includes Vitest and Testing Library tests, plus a GitHub Actions workflow that runs frontend checks and builds the backend.

Run the checks locally:

```bash
# Frontend tests
npm test

# Lint
npm run lint

# Frontend production build
npm run build

# Generate Prisma Client
npm run db:generate

# Backend TypeScript build
npm run build --prefix server
```

Run tests in watch mode during development:

```bash
npm run test:watch
```

The GitHub Actions workflow runs on pushes and pull requests. It installs dependencies, runs tests, linting, frontend build, generates Prisma Client, and builds the backend.

---

## Deployment

The project is configured for separate frontend and backend deployments.

### Frontend — Vercel

- Deploy the repository's frontend from the project root.
- Set `VITE_API_URL` to the deployed backend API base URL, for example:

```env
VITE_API_URL=https://your-backend-host.example.com/api
```

- The repository includes a Vercel rewrite that routes application paths to `index.html`, supporting client-side React Router navigation.

### Backend — Render

The repository includes a `render.yaml` blueprint for the API service.

- **Root directory:** `server`
- **Build command:** `npm ci && npm run generate && npm run build`
- **Start command:** `npm run migrate:deploy && npm start`
- **Health check:** `/api/health`

Configure the backend environment variables in the Render service settings. Set `CORS_ORIGINS` to the exact deployed frontend origins, separated by commas.

### Database and file storage — Supabase

- PostgreSQL stores application records.
- Prisma migrations manage relational schema changes.
- Supabase Storage stores uploaded images.
- Keep the service-role key exclusively in backend environment configuration.

---

## Project structure

```text
chillthrive007/
├── public/                     # Static brand assets
├── src/
│   ├── components/
│   │   ├── layout/             # Shared header and footer
│   │   ├── sections/           # Homepage sections
│   │   └── ui/                 # Reusable UI primitives
│   ├── hooks/                  # Shared React hooks
│   ├── lib/                    # Public and admin API clients
│   ├── pages/
│   │   ├── admin/              # Admin login and management screens
│   │   └── ...                 # Public application pages
│   ├── test/                   # Frontend tests and setup
│   ├── App.tsx                 # Routes and application providers
│   └── main.tsx                # Frontend entry point
├── server/
│   ├── prisma/
│   │   ├── migrations/         # PostgreSQL migration history
│   │   └── schema.prisma       # Database schema
│   └── src/
│       ├── routes/             # Admin and booking API routes
│       ├── utils/              # Backend utilities
│       ├── config.ts           # Runtime configuration
│       └── index.ts            # Express application entry point
├── .github/workflows/          # Continuous integration
├── .env.example                # Frontend environment template
├── render.yaml                 # Render service configuration
├── vercel.json                 # SPA routing configuration
└── package.json                # Frontend scripts and dependencies
```

---

## Engineering highlights

- Designed a **separated frontend and backend architecture** with a dedicated REST API.
- Implemented **relational data modelling** for services, benefits, pricing, bookings, packages, and administrator operations.
- Built a **booking workflow** with server-side validation, future-date checks, and existing-slot conflict checks.
- Developed a **role-restricted admin workspace** for managing business content and appointment operations.
- Integrated **Supabase Storage** for server-mediated image uploads with file-type and size restrictions.
- Added **CSV export** for operational booking data.
- Set up **automated CI checks** for tests, linting, and production builds.

## Future improvements

Potential next steps for a more robust production system:

- Add transactional slot reservation or database-level uniqueness/locking to prevent simultaneous requests from claiming the same slot.
- Introduce automated API integration tests and broader end-to-end coverage.
- Move admin authentication from browser local storage to secure HTTP-only cookies.
- Add structured request logging, monitoring, and alerting.
- Add pagination and filtering for large booking and activity-log datasets.
- Add explicit image lifecycle handling when gallery records are deleted.

---

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feat/your-feature`.
3. Make your changes and add or update tests.
4. Run the quality checks listed above.
5. Open a pull request with a clear summary and testing notes.

## License

No license file is currently included in the repository. Unless a license is added, the project should be treated as **all rights reserved**; reuse and redistribution are not automatically permitted.
