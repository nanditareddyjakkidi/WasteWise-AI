# WasteWise Backend

## Local run (without Docker)

1. Copy env:

```bash
cp .env.example .env
```

2. Install deps:

```bash
npm install
```

3. Generate Prisma client + migrate DB:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

4. Start API and worker in separate terminals:

```bash
npm run dev
npm run worker
```

API health: `http://localhost:5000/api/health`
API docs: `http://localhost:5000/api/docs`

## Docker run (recommended)

From repo root:

```bash
docker-compose up --build
```

Services:
- Backend API: `http://localhost:5001`
- AI service (FastAPI docs): `http://localhost:8000/docs`
- Frontend: `http://localhost:5173`
- Postgres: `localhost:5432`
- Redis: `localhost:6379`

## Verification flow

1. Health:

```bash
curl http://localhost:5001/api/health
```

2. Register:

```bash
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@wastewise.ai","password":"123456","organizationName":"Urban Dine Group"}'
```

3. Get branch ID:

```bash
curl http://localhost:5001/api/branches -H "Authorization: Bearer <TOKEN>"
```

4. Upload CSV (use `backend/uploads/sample_sales.csv`):

```bash
curl -X POST http://localhost:5001/api/uploads/sales \
  -H "Authorization: Bearer <TOKEN>" \
  -F "branchId=<BRANCH_ID>" \
  -F "file=@backend/uploads/sample_sales.csv"
```

5. Trigger forecast manually (optional):

```bash
curl -X POST http://localhost:5001/api/forecast/run \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"branchId":"<BRANCH_ID>"}'
```

6. Read dashboard analytics:

```bash
curl http://localhost:5001/api/analytics/dashboard -H "Authorization: Bearer <TOKEN>"
```
