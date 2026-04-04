up:
	docker compose up -d

down:
	docker compose down

build:
	docker compose up -d --build

logs:
	docker compose logs -f

backend-logs:
	docker compose logs -f backend

frontend-logs:
	docker compose logs -f frontend

db-logs:
	docker compose logs -f postgres

prisma-generate:
	docker compose exec backend npx prisma generate

prisma-migrate:
	docker compose exec backend npx prisma migrate dev

prisma-studio:
	docker compose exec backend npx prisma studio --hostname 0.0.0.0 --port 5555

seed:
	docker compose exec backend npm run prisma:seed
