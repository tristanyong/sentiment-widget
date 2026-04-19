# Sentiment Widget

A self-hosted sentiment widget with:

- Frontend: Vite + React (`frontend/`)
- Backend: AWS SAM (Lambda + API Gateway) (`backend/`, `infra/template.yaml`)
- Storage: DynamoDB (production) or in-memory (quick local dev)
- Auth: JWT login (production) or auth bypass (quick local dev)

## Repository layout

- `frontend/` Vite app
- `backend/` Lambda handlers + shared libs
- `infra/template.yaml` SAM template (DynamoDB + API)
- `scripts/seed-user.js` seed a login user into DynamoDB
- `scripts/deploy-backend.sh` deploy SAM stack
- `scripts/deploy-frontend.sh` deploy `frontend/dist` to S3 + invalidate CloudFront
- `e2e/` Playwright tests

## Prerequisites

- Node.js (recommended: Node 20)
- AWS CLI (for deployment and seeding users)
- AWS SAM CLI (for local API + backend deployment)
- Docker Desktop (or another container runtime like Finch) for `sam local start-api`

## Environment variables

See `.env.example` for the full list.

Do not commit secrets. This repo ignores `.env` and `.env.*` by default (while keeping `.env.example` as a template).

This repo uses:

- Backend env vars (Lambda/SAM/local): `AUTH_ENABLED`, `JWT_SECRET`, `STORAGE_STRATEGY`, `AWS_REGION`, `DYNAMO_TABLE`, `USERS_TABLE`
- Frontend env vars (Vite): `VITE_AUTH_ENABLED`

## Local development

You can run in one of two modes.

### Mode A — Quickstart (auth bypass + memory storage)

This is the simplest path to get the UI running.

1. Frontend

```bash
cd frontend
npm install
npm run dev
```

2. Backend (SAM local)

Create a local SAM env file (ignored by git):

```bash
npm run dev:backend:env
```

```bash
cd backend
npm install
npm run dev:backend
```

If SAM reports a missing container runtime, install and start Docker Desktop (or Finch) and retry.

Notes:

- `frontend/vite.config.js` proxies `/api/*` to `http://localhost:3000`.
- `frontend/.env.development` sets `VITE_AUTH_ENABLED=false` (skips login screen).
- Backend local env is provided to SAM via `backend/sam-env.json`.

If you see `sam: command not found`, install AWS SAM CLI first.

### Mode B — Prod-like local (auth enabled + DynamoDB)

Use this when you want to test the real login flow and DynamoDB persistence.

1. Make sure you have AWS credentials available locally (same requirement as any AWS CLI command).
2. Create/point to DynamoDB tables:
   - `USERS_TABLE` (default: `sentiment-users`)
   - `DYNAMO_TABLE` (configurable via env var)

3. Enable auth and DynamoDB in your backend environment.

You can either:

- export env vars before starting SAM local, or
- create a local env file that SAM loads.

At minimum you’ll need:

- `AUTH_ENABLED=true`
- `STORAGE_STRATEGY=dynamodb`
- `JWT_SECRET=...` (local secret)

Tip:

- Copy the template to a local file and edit it (ignored by git):

```bash
cp .env.example .env
```

4. Seed a user (required for login)

```bash
AWS_REGION=ap-southeast-1 \
USERS_TABLE=sentiment-users \
USERNAME=admin \
PASSWORD=changeme \
node scripts/seed-user.js
```

5. Start backend + frontend as in Mode A.

## Deployment (lowest-cost AWS setup)

Recommended low-cost baseline:

- Frontend: S3 + CloudFront
- Backend: Lambda + API Gateway
- Storage: DynamoDB (PAY_PER_REQUEST)

### Backend deploy (SAM)

Set required env vars:

- `STACK_NAME` (optional, default `sentiment-widget`)
- `AWS_REGION`

Then run:

```bash
npm run deploy
```

Or run backend only:

```bash
sh scripts/deploy-backend.sh
```

JWT secret:

- `infra/template.yaml` expects `JWT_SECRET` from SSM at `/sentiment-widget/jwt-secret`.
- Create it as a SecureString before first deploy:

```bash
aws ssm put-parameter \
  --name /sentiment-widget/jwt-secret \
  --type SecureString \
  --value "YOUR_LONG_RANDOM_SECRET" \
  --overwrite
```

### Frontend deploy (S3 + CloudFront)

Set required env vars:

- `S3_BUCKET`
- `CLOUDFRONT_ID`

Then run:

```bash
npm run build
sh scripts/deploy-frontend.sh
```

## Database seeding (users)

If auth is enabled, you must seed at least one user into the users table:

```bash
USERNAME=alice PASSWORD=secret123 node scripts/seed-user.js
```

## Tests

Unit tests are run per package:

```bash
cd frontend && npm test
cd ../backend && npm test
```

- E2E tests:

```bash
npm run test:e2e
```
