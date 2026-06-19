# JobTrack — Mini Job Application Tracker

A production-quality full-stack job application tracker built with React, TypeScript, Node.js, Express, Prisma, and PostgreSQL.

---

## Features

- **CRUD** — Create, view, edit, and delete job applications
- **Dashboard** — At-a-glance stats by status (Applied / Interviewing / Offer / Rejected)
- **Search** — Debounced real-time search by company name or job title
- **Filter** — Filter applications by status
- **Pagination** — Server-side pagination with configurable page size
- **Optimistic updates** — Instant UI feedback via React Query mutations
- **Skeleton loaders** — Smooth loading states throughout
- **Toast notifications** — Success and error feedback
- **Form validation** — Zod + React Hook Form with field-level errors
- **Responsive** — Mobile-friendly layout
- **Docker** — One-command local stack with Docker Compose
- **Unit tests** — Backend service layer tested with Jest

---

## Tech Stack

| Layer      | Technology                                      |
|------------|-------------------------------------------------|
| Frontend   | React 18, TypeScript, Vite, Tailwind CSS        |
| Forms      | React Hook Form, Zod                            |
| Data fetch | TanStack Query (React Query v5), Axios          |
| Routing    | React Router v6                                 |
| Backend    | Node.js, Express.js, TypeScript                 |
| ORM        | Prisma                                          |
| Database   | PostgreSQL (Neon in production)                 |
| Testing    | Jest, ts-jest                                   |
| Deployment | Frontend → Vercel, Backend → Render, DB → Neon  |

---

## Folder Structure

```
job-tracker/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── src/
│       ├── __tests__/
│       ├── config/          # Prisma client singleton
│       ├── controllers/     # Request handlers
│       ├── middleware/      # Validation, error handling
│       ├── repositories/    # DB queries
│       ├── routes/          # Express routers
│       ├── services/        # Business logic
│       ├── types/           # Shared TypeScript types
│       ├── utils/           # Errors, response helpers
│       ├── validators/      # Zod schemas
│       └── app.ts
├── frontend/
│   └── src/
│       ├── api/             # Axios client + API functions
│       ├── components/
│       │   ├── applications/ # Domain components
│       │   └── ui/          # Reusable UI primitives
│       ├── hooks/           # useApplications, useDebounce
│       ├── layouts/         # RootLayout
│       ├── pages/           # Dashboard, Add, Edit, 404
│       ├── routes/          # createBrowserRouter config
│       ├── types/           # Shared TS types
│       └── utils/           # cn, formatDate, constants
├── docker-compose.yml
└── README.md
```

---

## Environment Variables

### Backend (`backend/.env`)

```env
DATABASE_URL="postgresql://user:password@host:5432/job_tracker?sslmode=require"
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Installation & Running Locally

### Prerequisites

- Node.js 20+
- PostgreSQL (local or [Neon](https://neon.tech))

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your DATABASE_URL
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Running with Docker

```bash
# From project root
docker compose up --build
```

- Frontend: [http://localhost](http://localhost)
- Backend API: [http://localhost:5000](http://localhost:5000)
- DB: `localhost:5432`

Run migrations inside the container after first start:

```bash
docker exec -it job_tracker_api npx prisma migrate deploy
docker exec -it job_tracker_api npm run prisma:seed
```

---

## Running Tests

```bash
cd backend
npm test
```

---

## API Documentation

Base URL: `http://localhost:5000/api`

### GET /applications

Query parameters:

| Param    | Type   | Description                         |
|----------|--------|-------------------------------------|
| `status` | string | Filter: Applied / Interviewing / Offer / Rejected |
| `search` | string | Search company name or job title    |
| `page`   | number | Page number (default: 1)            |
| `limit`  | number | Items per page (default: 10, max: 100) |

**Response:**
```json
{
  "success": true,
  "data": {
    "data": [ { "id": "...", "company_name": "Google", ... } ],
    "pagination": { "total": 42, "page": 1, "limit": 10, "totalPages": 5, "hasNext": true, "hasPrev": false }
  }
}
```

### GET /applications/:id

Returns a single application.

### POST /applications

**Body:**
```json
{
  "company_name": "Stripe",
  "job_title": "Software Engineer",
  "job_type": "FullTime",
  "status": "Applied",
  "applied_date": "2024-02-01",
  "notes": "Optional notes"
}
```

### PATCH /applications/:id

Partial update — send only fields to change.

### DELETE /applications/:id

Returns `{ "success": true, "message": "Application deleted successfully" }`.

---

## Deployment

### Frontend → Vercel

1. Push repo to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Set root directory to `frontend`
4. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`
5. Deploy

### Backend → Render

1. Create a new **Web Service** in [Render](https://render.com)
2. Set root directory to `backend`
3. Build command: `npm install && npx prisma generate && npm run build`
4. Start command: `npm start`
5. Add environment variables: `DATABASE_URL`, `PORT=5000`, `NODE_ENV=production`, `CORS_ORIGIN=https://your-frontend.vercel.app`
6. Deploy, then run: `npx prisma migrate deploy`

### Database → Neon

1. Create a free project at [neon.tech](https://neon.tech)
2. Copy the connection string
3. Set `DATABASE_URL` in both local `.env` and Render

---

## Screenshots

> Add screenshots of the dashboard, add/edit pages, and mobile view here.

---

## Demo

> Add a link to a demo video or live deployment here.

---

## License

MIT
