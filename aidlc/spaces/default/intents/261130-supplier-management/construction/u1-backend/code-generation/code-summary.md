# Code Summary: u1-backend

## What was built

A FastAPI supplier REST API with an in-memory store, in `backend/`, plus the backend part of the root `README.md`.

- `app/main.py`: app, router, error handlers (domain errors, 422 to 400, 404, 405, catch-all 500). No CORS.
- `app/errors.py`: domain error carrying code, status and fields.
- `app/api/suppliers.py`: the five `/api/suppliers` routes.
- `app/services/supplier_service.py`: trimming, validation, unique name, search, status filter, sort, `utc_now`.
- `app/repositories/supplier_repository.py`: in-memory dict, sequential ids never reused.
- `app/schemas/supplier.py`: `Status`, `SupplierIn`, `SupplierOut`, error body.
- `tests/`: 44 pytest tests (15 API, 7 repository, 22 service).

## Verification

- `pytest tests --cov=app --cov-report=term-missing --cov-fail-under=80` (inside `backend/`): 44 passed, 99.05% line coverage (floor 80%).
- Live check: `uvicorn app.main:app --host 127.0.0.1 --port 8000` returned `[]` for `GET /api/suppliers` and 200 for `/docs`.
- No CI exists in this project, so tests run locally only.

## Deviations and notes

- `SupplierIn.status` is a plain string validated by the service, so a bad value gives a message on the `status` field. The `Status` enum is used for the query parameter and in `SupplierOut`.
- Wrong-type bodies map to 400 `validation_error` with the generic field message "Invalid value."
- A 500 is logged once by the app handler; uvicorn may log it again.
- No locking: the id counter and duplicate check can race under concurrent writes (accepted, BR4.3).
- The frontend part of the README is a placeholder for u2-frontend.
