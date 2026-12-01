# Units Generation Questions

Please answer each question by writing the option letter after `[Answer]:`.

## Q1. How should the work be grouped into units?

The four components are `SupplierFeature` (Angular), `SupplierApi`, `SupplierService` and `SupplierRepository` (backend).

A. By layer, two units: `u1-backend` (all backend components, kind `service`) and `u2-frontend` (kind `ui`, depends on u1). Simple, but the first unit cannot show a working screen on its own.
B. By vertical slice, three units: `u1-supplier-list` (the thin end-to-end slice: list screen, list API, service and in-memory store), `u2-supplier-records` (add, view, edit, delete and validation across frontend and backend, depends on u1), `u3-search-filter-states` (search, status filter, loading/empty/error states and retry, depends on u1). Recommended: matches the team's "thin slice first" practice; each unit can be run and checked end to end.
C. By component, four units, one per component. Finest grained; more ceremony than an MVP needs.
X. Other (please specify)

[Answer]:A

## Q2. Where do the README and automated tests go?

A. Inside each unit: each unit adds its own backend tests (pytest) and frontend tests (Angular default runner), and the README grows as units land; the final unit completes it. Recommended: matches test-after per layer.
B. A separate last unit `u4-docs-and-tests` for the README and all tests.
X. Other (please specify)

[Answer]:A

## Q3. How is the project laid out and run?

A. One repository with `backend/` (FastAPI, started with uvicorn) and `frontend/` (Angular, started with `ng serve`), started as two separate local processes. Recommended.
B. Backend serves the built Angular files, so there is one process to start.
X. Other (please specify)

[Answer]:A

## Consolidated Summary Confirmation

- Looks correct
- Request changes

[Answer]: Looks correct
