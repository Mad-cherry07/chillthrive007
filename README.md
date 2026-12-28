# Chill Thrive

A full-stack booking platform built for a wellness and recovery centre. Customers can explore services and packages, view pricing, and request appointments. The admin dashboard makes it possible to manage bookings and update website content.

**Live:** https://chillthrive07.vercel.app  
**API:** https://chillthrive007.onrender.com

## Features

- Browse wellness services, pricing, and packages
- Submit appointment requests
- Admin login with protected dashboard routes
- Manage services, packages, bookings, gallery images, and website statistics
- Update booking status and export bookings as CSV
- Upload images to Supabase Storage

## Tech stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL, Prisma
- **Services:** Supabase (database and storage)
- **Authentication:** JWT, bcrypt
- **Deployment:** Vercel (frontend), Render (API)

## How it works

The React frontend communicates with an Express REST API. The API validates requests, handles admin authentication, and uses Prisma to interact with the PostgreSQL database. Images are uploaded through the backend to Supabase Storage.

```mermaid
flowchart LR
    A[React + TypeScript] -->|REST API| B[Express + TypeScript]
    B --> C[Prisma]
    C --> D[(PostgreSQL)]
    B --> E[Supabase Storage]
```

## Run locally

**Requirements:** Node.js 20+, npm, and a Supabase project.

1. Clone the repository:

   ```bash
   git clone https://github.com/Mad-cherry07/chillthrive007.git
   cd chillthrive007
   ```

2. Install dependencies:

   ```bash
   npm install
   npm install --prefix server
   ```

3. Create the environment files:

   ```bash
   cp .env.example .env
   cp server/.env.example server/.env
   ```

   Add your local API URL and backend credentials to the respective files. You'll need PostgreSQL connection strings, a JWT secret, and Supabase credentials for image uploads.

4. Generate Prisma Client and apply the database migrations:

   ```bash
   npm run db:generate
   npm run db:migrate
   ```

5. Start the app:

   ```bash
   npm run dev
   ```

The frontend runs at `http://localhost:8080` and the API at `http://localhost:5001`.

## Project structure

```text
.
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── pages/
├── server/
│   ├── prisma/
│   └── src/
├── .github/
├── package.json
└── README.md
```

## A note on the project

Built as part of **Google Winter of Code 2026**, organised by Google Developer Group, SVNIT.
