# Grimoire Coders VMS

Full-stack vendor management and procurement workflow system for Keshar World Admin. The project contains a React admin portal, an Express API, and a PostgreSQL database dump for the vendor bridge system.

## Project Overview

This application supports the main procurement flow:

- User signup, login, OTP verification, and forgot-password recovery
- Dashboard summary for procurement activity
- Vendor creation, listing, status changes, and category management
- RFQ creation, update, vendor assignment, listing, and detail views
- Vendor quotation submission, update, listing, and comparison
- Approval and rejection workflow for quotations
- Purchase order and invoice generation
- Activity, report, and analytics screens in the frontend

## Tech Stack

Frontend:

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Radix UI components
- Axios
- React Router
- Framer Motion

Backend:

- Node.js
- Express 5
- PostgreSQL
- Redis
- JWT authentication
- Nodemailer email OTP
- Helmet, CORS, compression, morgan, express-winston

Database:

- PostgreSQL dump stored at `backend/VENDOR_DB`

## Repository Structure

```text
.
├── backend/
│   ├── config/                 # Database, Redis, and app configuration
│   ├── server/
│   │   ├── controllers/        # API business logic
│   │   ├── helpers/            # Auth and API error helpers
│   │   ├── routes/             # Express route modules
│   │   └── server.js           # Express app setup
│   ├── VENDOR_DB               # PostgreSQL database dump
│   ├── index.js                # Backend entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── features/           # Auth, vendors, RFQs, quotations, approvals, etc.
│   │   ├── providers/          # API config, axios instance, auth guards
│   │   ├── pages/              # App layout
│   │   └── shared/             # Shared UI and services
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- npm
- PostgreSQL 16 compatible server
- Redis server
- SMTP/email credentials for OTP email

## Environment Variables

Create `backend/.env`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=vendor_bridge_system

REDIS_HOST=localhost
REDIS_PORT=6379

MAIL_USER=your_email@example.com
MAIL_PASS=your_email_app_password
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

For production builds, update `frontend/.env.production` with the deployed API URL.

## Database Setup

Restore the database dump from `backend/VENDOR_DB` into PostgreSQL:

```bash
createdb vendor_bridge_system
psql -U postgres -d vendor_bridge_system -f backend/VENDOR_DB
```

If the database already exists, restore into that database name and make sure `backend/.env` uses the same `DB_NAME`.

## Installation

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

## Running Locally

Start the backend API:

```bash
cd backend
npm start
```

The backend listens on port `3000` by default and exposes APIs under `/api`.

Start the frontend:

```bash
cd frontend
npm run dev
```

The frontend runs on `http://localhost:8080`.

## Useful Scripts

Backend:

```bash
npm start
```

Frontend:

```bash
npm run dev
npm run build
npm run build:dev
npm run build:prod
npm run lint
npm run preview
```

## API Modules

All backend routes are mounted under `/api`.

| Module | Base path | Main routes |
| --- | --- | --- |
| Auth | `/api/auth` | `POST /signup`, `POST /verifyOtp`, `POST /login` |
| OTP | `/api/otp` | `POST /SendEmail`, `POST /SendOTP` |
| Forgot password | `/api/forgot-password` | `POST /verify/email`, `POST /verifyOTP`, `POST /update/password` |
| Vendors | `/api/vendor` | `POST /add`, `GET /list`, `POST /update`, `POST /get/id`, `POST /change/status`, `POST /category/add`, `GET /category/list` |
| RFQs | `/api/rfq` | `POST /add`, `POST /update`, `POST /assign/vendor`, `GET /list`, `POST /details` |
| Quotations | `/api/quotations` | `POST /submit`, `POST /update`, `POST /vendor/list`, `POST /compare` |
| Approvals | `/api/approvals` | `POST /approve`, `POST /reject`, `POST /history` |
| Dashboard | `/api/dashboard` | `GET /summary` |
| Invoices | `/api/invoices` | `POST /generate`, `POST /get`, `POST /send-email` |
| Purchase orders | `/api/purchase-orders` | `POST /create`, `GET /get`, `POST /get/id` |

Protected routes expect the `x-auth-token` header. The frontend axios instance automatically reads the token from `localStorage`.

## Frontend Routes

Public routes:

- `/login`
- `/signup`
- `/forgot-password`

Protected routes:

- `/`
- `/vendors`
- `/rfqs`
- `/quotations`
- `/quotations/compare`
- `/approvals`
- `/purchase-orders`
- `/invoices`
- `/activity`
- `/reports`

## Notes

- The frontend dev server is configured for port `8080`.
- The backend CORS configuration currently allows `http://localhost:8080` and `http://192.168.0.66:8080`.
- The frontend uses `VITE_API_URL` as the axios base URL.
- Keep real `.env` files out of version control. Commit only safe examples or documentation.
- `backend/VENDOR_DB` is the database dump file used to recreate the PostgreSQL schema and stored functions.
- Database migrations use plain PostgreSQL-compatible SQL. All schema objects, including IDs and constraints, are fully compatible with PostgreSQL 16, allowing direct dump and restore operations (pg_dump / pg_restore) without additional conversion or migration steps.
