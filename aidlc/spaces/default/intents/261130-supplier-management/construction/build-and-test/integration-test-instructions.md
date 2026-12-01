# Integration Test Instructions

## Scope
Frontend to backend over `/api/suppliers` through the Angular dev proxy.

## Automated
- Backend API integration: `backend/tests/test_api.py` (FastAPI TestClient, full request/response cycle).
- Frontend integration: page-level specs with a mocked HTTP layer, run in jsdom (not a real browser).

## Live smoke test (run this build)
1. Start the backend (port 8000) and `npm start` in `frontend/` (port 4200).
2. Call `http://localhost:4200/api/suppliers` through the proxy.

| Check | Result |
|-------|--------|
| App page served | 200 |
| POST create | 201 |
| Duplicate company name | 409 |
| Invalid body | 400 with field errors |
| Search and status filter | returns the row |
| Wrong-case status (`active`) | 400 |
| DELETE then GET | 204 then 404 |

## Not run
The UI was not driven in a real browser. Manual check: open http://localhost:4200 and add, view, edit, search, filter and delete a supplier.
