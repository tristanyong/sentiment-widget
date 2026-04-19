# Sentiment Widget — Frontend

Vite + React frontend for the sentiment widget.

## Prerequisites

- Node.js (recommended: Node 20)

## Setup

```bash
npm install
```

## Local development

```bash
npm run dev
```

Notes:

- Dev server runs on `http://localhost:5173`.
- `vite.config.js` proxies `/api/*` to `http://localhost:3000` (SAM local).

## Environment variables

- `VITE_AUTH_ENABLED`
  - `false` (development default): skip login page and go straight to the widget UI.
  - `true` (production default): require login.

Do not commit secrets. This repo ignores `.env` and `.env.*` by default; only template env files are committed.

Files:

- `frontend/.env.development`
- `frontend/.env.production`

## Build

```bash
npm run build
```

Output is generated in `frontend/dist`.

## Tests

```bash
npm test
```
