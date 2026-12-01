# Build Instructions

## Prerequisites
- Python 3.11+ and Node.js 20+ with npm.

## Backend (`backend/`)
1. `python -m venv .venv`
2. `.venv\Scripts\python.exe -m pip install -r requirements.txt`
3. Run: `.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000`
4. Verify: open http://localhost:8000/docs.

## Frontend (`frontend/`)
1. `npm install`
2. Dev server: `npm start` (applies the `/api` proxy to `localhost:8000`). Bare `ng serve` does not apply the proxy and `/api` calls return 404.
3. Production build: `npm run build` (output in `frontend/dist`).
4. Verify: open http://localhost:4200.

## Environment
No environment variables, database or external services are needed. Data is in memory and resets when the backend restarts.

## Troubleshooting
- `/api/...` returns 404 in the browser: the frontend was started with `ng serve` instead of `npm start`.
- Connection refused on `/api`: start the backend first on port 8000.
- Port 8000 or 4200 busy: stop the other process or change the port (and update `frontend/proxy.conf.json`).
