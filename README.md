# Supplier Management

A small local prototype for managing suppliers: list, search, filter by status, create, view, edit and delete. It has a FastAPI REST backend (in `backend/`) and an Angular frontend.

> **Data resets when the backend restarts.** Suppliers are kept in memory only. There is no database, no sample data, and nothing is saved to disk.

## Prerequisites

- Python 3.11 or newer (backend)
- Node.js 20 or newer and npm (frontend)

## Backend

### Setup

Run these from the project root, then enter `backend/`.

Windows (PowerShell):

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

macOS / Linux:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### Start

From `backend/` with the virtual environment active:

```
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Run exactly one process. Do not use `--workers`: the data lives in the memory of that one process.

To check it is running, open <http://localhost:8000/docs> (interactive API documentation).

### Test

From `backend/` with the virtual environment active:

```
pytest tests
```

With the coverage check (fails below 80%):

```
pytest tests --cov=app --cov-report=term-missing --cov-fail-under=80
```

### API

`GET/POST /api/suppliers` (the list supports `?search=` and `?status=Pending|Active|Inactive`), and `GET/PUT/DELETE /api/suppliers/{id}`. Errors use one body: `{"error": {"code", "message", "fields": [{"field", "message"}]}}`.

## Frontend

An Angular (standalone components, strict TypeScript, plain CSS) single-page app in `frontend/`. It talks only to the backend REST API; the dev server forwards `/api` to `http://localhost:8000` through `frontend/proxy.conf.json`, so the backend needs no CORS setup.

### Setup

Prerequisite: Node.js 20 or newer (developed on Node 24) and npm.

```
cd frontend
npm install
```

### Start (two terminals)

1. Terminal 1, backend (see [Backend](#backend); run from `backend/` with the virtual environment active):

   ```
   uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```

2. Terminal 2, frontend:

   ```
   cd frontend
   npm start
   ```

Then open <http://localhost:4200>. The list opens at `/suppliers`; `/suppliers/new` adds a supplier and `/suppliers/:id` shows one.

> **Data resets when the backend restarts.** Suppliers live in the backend's memory only, so restarting it empties the list. The app has no sample data.

### Test

From `frontend/`:

```
npm test
```

runs the unit tests once in a headless jsdom environment (Vitest through the Angular CLI's default `unit-test` builder) and exits. No browser, backend or network is needed.

```
npm run test:coverage
```

runs the same tests with coverage and fails if line coverage of `src/app` is below 80% (the threshold is set in `frontend/angular.json`).

To check that the app compiles: `npm run build`.

### Layout

```
frontend/
  proxy.conf.json                    /api -> http://localhost:8000
  src/app/app.routes.ts              routes
  src/app/suppliers/
    components/                      list page, table, supplier page, form, delete dialog, banner, state message
    models/                          Supplier types, API error mapper, input validation
    services/                        API service (the only code that calls the backend), notification service
  src/testing/                       helpers shared by the tests
```

## Known limitations

- Data is lost when the backend restarts.
- There is no locking, so concurrent writes could race (for example two requests creating the same company name at the same moment). The prototype is meant for one local user.
- The frontend is built for desktop Chrome or Edge only; there is no responsive layout (the table scrolls sideways on narrow windows).
- There is no pagination: the list shows every supplier.
- There is no authentication, no persistent storage and no deployment setup; it runs locally only.
- The unit tests run in jsdom, not a real browser; there are no end-to-end tests.

