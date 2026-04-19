# Sentiment Widget — Backend

AWS Lambda + API Gateway backend managed with AWS SAM.

- Source code: `backend/handlers/*` and `backend/lib/*`
- Infrastructure: `infra/template.yaml`

## Prerequisites

- Node.js (recommended: Node 20)
- AWS SAM CLI
- AWS CLI (for DynamoDB seeding and deployment)
- Docker Desktop (or another container runtime like Finch) for `sam local start-api`

## Install

```bash
npm install
```
### Prequisites
Do login to the aws cli before continuing

## Local development (SAM)

From the repo root:

```bash
npm run dev:backend:env
npm run dev:backend
```

Or from `backend/`:
```bash
cp sam-env.example.json sam-env.json
sam local start-api --template ../infra/template.yaml --env-vars sam-env.json
```

### Local dev modes

- Quickstart mode (default `.env.development`):
  - `AUTH_ENABLED=false` (auth bypass)
  - `STORAGE_STRATEGY=memory`

- Prod-like mode:
  - `AUTH_ENABLED=true`
  - `STORAGE_STRATEGY=dynamodb`
  - requires `JWT_SECRET`
  - requires DynamoDB tables
  - requires seeding at least one user

Environment tip:

- Use the repo root `.env.example` as your template and copy it to a local `.env` (ignored by git):

```bash
cd ..
cp .env.example .env
```

Do not commit secrets. This repo ignores `.env` and `.env.*` by default.

## User seeding (required when auth is enabled)

Seed a user into the DynamoDB users table:

```bash
AWS_REGION=ap-southeast-1 \
USERS_TABLE=sentiment-users \
USERNAME=admin \
PASSWORD=changeme \
node ../scripts/seed-user.js
```

## JWT secret (deployment)

The SAM template resolves the JWT secret from SSM:

- `/sentiment-widget/jwt-secret`

Create it before the first deploy:

```bash
aws ssm put-parameter \
  --name /sentiment-widget/jwt-secret \
  --type SecureString \
  --value "YOUR_LONG_RANDOM_SECRET" \
  --overwrite
```

## Deploy

From repo root:

```bash
sh scripts/deploy-backend.sh
```

Or:

```bash
npm run deploy
```

## Tests

```bash
npm test
```
