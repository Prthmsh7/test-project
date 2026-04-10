# Project Context — test-project

## Purpose
Small Node.js example project with a simple HTTP server, Docker/Compose setup, and Kubernetes manifests for local experimentation.

## Key Files (root)
- `app.js`: Environment-driven HTTP server. Uses `PORT` (default 3000) and `NAME`. On startup prints `Hello <NAME>` if `NAME` is set. Endpoints:
  - GET `/` → `Hello` or `Hello <NAME>` depending on `app.js` implementation
  - GET `/about` → `About page`
- `server.js`: Alternate simple HTTP server (static port 3000) that serves `/` and `/about`.
- `package.json`: Root package metadata. Start script currently points to `server.js`.
- `dockerfile`: Root Dockerfile (lowercase) configured to build the root app using `node:18-alpine` and run `node app.js`.
- `docker-compose.yml`: Compose file for `app` and `db` services. It consumes `.env` via `env_file`, maps ports `3000:3000` and `5432:5432`, and defines a persistent `db-data` volume.
- `.env`: Project environment file with defaults (PORT, DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, POSTGRES_*).
- `dockerfile`, `docker-compose.yml`, `.env`, `README.md`, `tasks.md`, `context.md` and Kubernetes manifests live in the repo root.

## Kubernetes manifests
- `k8s/namespace.yml` — creates `demo` namespace
- `k8s/secret.yml` — Postgres credentials stored as a secret
- `k8s/postgres-pvc.yml` — PVC for Postgres data
- `k8s/postgres-deployment.yml` & `k8s/postgres-service.yml` — Postgres deployment + ClusterIP service
- `k8s/app-deployment.yml` — placeholder Deployment for the app (image: `my-app:latest`) that consumes DB secret

## Docker / Compose
- Root `docker-compose.yml` uses `.env` via `env_file` and provides variable substitution with sensible defaults.

Run locally with Docker Compose:

```bash
# build and start (foreground)
docker compose up --build

# start in detached mode
docker compose up -d

# stop and remove
docker compose down
```

## Environment-driven development
- `.env` contains common defaults:
  - `PORT` (default 3000)
  - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
  - `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`

Examples:
```bash
# start Node app with NAME greeting
NAME=Prathmesh node app.js

# override port
PORT=5000 node app.js
```

When using Docker Compose, `.env` values are loaded into services. Compose files use `${VAR:-default}` fallbacks.

## Recent changes / notes
- Created and later removed the `dummy-app/` scaffold; all active files now live in the repo root.
- Normalized the root `dockerfile` to use `node:18-alpine` and a cached `npm install` pattern.
- Updated root `docker-compose.yml` to use `env_file: .env`, restart policies, a persistent Postgres volume, and variable substitution.
- Added Kubernetes manifests under `k8s/` for local cluster experiments.

## Next steps you may want
- Update root `package.json` `start` script to `node app.js` if you prefer `app.js` as the main entrypoint.
- Add `.dockerignore` to exclude `node_modules` from Docker builds.
- Build and push the app image (or use `kind` / local registry) and apply the `k8s/` manifests to test in-cluster.
- Add health-check and graceful shutdown handling to the app.

If you want, I can: update the `start` script to `node app.js`, add `.dockerignore`, or help apply the `k8s/` manifests to a local cluster.
