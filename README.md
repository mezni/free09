# Enterprise Agent Platform

MVP 1 — Foundation & Portal. This is the initial runnable foundation; feature screens and API integrations will be added incrementally.

## Prerequisites
- Docker Engine and Docker Compose plugin
- Git
- Optional local development: Python 3.12+, `uv`, Node.js 22+ and npm

## Docker quick start
1. `cp .env.example .env`
2. Generate a password with `openssl rand -base64 32`.
3. Set the generated value in `POSTGRES_PASSWORD` and the password portion of `DATABASE_URL`.
4. Run `docker compose up --build`.

URLs:
- Portal: http://localhost:5173
- API health: http://localhost:8000/health
- API docs: http://localhost:8000/docs

Stop: `docker compose down`. Destructive database reset: `docker compose down -v`.

## Local development
Backend:
```bash
cd backend
uv sync --dev
uv run uvicorn app.main:app --reload
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

## Checks
```bash
cd backend && uv run ruff check . && uv run pytest
cd frontend && npm run build
```

## Current scope
FastAPI health endpoint, PostgreSQL Compose service, React portal shell, environment template and developer instructions. Authentication, migrations, agent registry, execution runtime, authorization and production deployment are not implemented yet. Do not expose this development configuration directly to the internet.
