# Yusha Shoes

## Run with Docker

From the project root:

```bash
cd /Users/arsen/Desktop/yusha_shoes
make build
make up
```

Open:

- Frontend: `http://localhost:3001`
- Backend API: `http://localhost:3000/api`

Useful commands:

```bash
make logs
make frontend-logs
make backend-logs
make down
make prisma-migrate
make seed
```

Notes:

- Environment variables are read from the root `.env`.
- PostgreSQL is exposed on port `5434`.
- Frontend runs on port `3001`.
- Backend runs on port `3000`.

## Run without Docker

Backend:

```bash
cd backend
npm install
npm run prisma:generate
npm run start:dev
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Docker is the simplest way to run the full project.
