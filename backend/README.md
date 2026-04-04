# Backend

NestJS backend for the Yusha kids store MVP.

## What is implemented

- PostgreSQL via Prisma
- Admin login with JWT
- CRUD for categories
- CRUD for products
- Public product and category endpoints for the React frontend
- Global `/api` prefix
- CORS for the Vite frontend

## Environment

Backend reads variables from the root `.env` file because `docker-compose.yaml` already passes that file into the container.

Required variables:

```env
DATABASE_URL=postgresql://arsen:change-me@postgres:5432/yusha_db?schema=public
JWT_ACCESS_SECRET=change-me-access-secret
ADMIN_LOGIN=admin@example.com
ADMIN_PASSWORD_HASH=$2b$10$replace.with.bcrypt.hash
FRONTEND_ORIGIN=http://localhost:3001
```

## Run with Docker

From the project root:

```bash
make build
make up
```

Useful commands:

```bash
make backend-logs
make prisma-generate
make prisma-migrate
make prisma-studio
```

## Local backend commands

Inside `backend/`:

```bash
npm install
npm run prisma:generate
npm run build
npm run start:dev
```

## Main endpoints

Public:

- `POST /api/auth/login`
- `GET /api/categories`
- `GET /api/categories/:id`
- `GET /api/products`
- `GET /api/products/:id`
- `GET /api/products?categoryId=1`

Admin:

- `GET /api/admin/categories`
- `GET /api/admin/categories/:id`
- `POST /api/admin/categories`
- `PATCH /api/admin/categories/:id`
- `DELETE /api/admin/categories/:id`
- `GET /api/admin/products`
- `GET /api/admin/products/:id`
- `POST /api/admin/products`
- `PATCH /api/admin/products/:id`
- `DELETE /api/admin/products/:id`

## Simple decisions for MVP

- Only one admin exists, defined by env variables.
- Password is verified with bcrypt hash from env.
- Category deletion is blocked if products are attached to it.
- Public product list returns only active products.
