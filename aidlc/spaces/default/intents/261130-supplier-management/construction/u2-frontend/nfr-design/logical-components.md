# Logical Components: u2-frontend

Upstream: `construction/u2-frontend/nfr-requirements/tech-stack-decisions.md` (tech-stack-decisions), `construction/u2-frontend/functional-design/functional-spec.md` (functional-spec), `construction/u2-frontend/functional-design/frontend-components.md`.

## Sources

- (requirements) NFR7, NFR2, NFR1.
- (tech-stack-decisions) NFR2.5-NFR2.10, NFR8.3-NFR8.5, NFR1.3, NFR7.3.

## Component Inventory

| Component | Path | Responsibility | NFR patterns applied |
|---|---|---|---|
| App shell and routes | `frontend/src/app/` | Router outlet and the routes `/suppliers`, `/suppliers/new`, `/suppliers/:id`. | D-S1 |
| API service | `frontend/src/app/suppliers/supplier-api.service.ts` | The only code that calls the backend (`/api/suppliers`), with the 10 second timeout. | D-P4, D-S5, D-S6 |
| Models and error mapper | `frontend/src/app/suppliers/` | `Supplier`, `SupplierInput`, `ApiError` types and the error mapping. | D-S6 |
| Validation | `frontend/src/app/suppliers/` | `validateSupplierInput`, shared by the form. | D-S4 |
| List page and table | `frontend/src/app/suppliers/` | Search, status filter, table, list states. | D-P1, D-P2, D-P3, D-S10 |
| Supplier page and form | `frontend/src/app/suppliers/` | View, edit and add modes; labelled fields and field errors. | D-P3, D-S4, D-S7 |
| Confirm delete dialog | `frontend/src/app/suppliers/` | Modal delete confirmation. | D-S9 |
| Banner and state message | `frontend/src/app/suppliers/` | Success, failure, loading and empty messages. | D-S8 |
| Dev proxy | `frontend/proxy.conf.json` | Forwards `/api` to `http://localhost:8000`. | D-S2, D-S5 |
| Tests | `frontend/src/app/**/*.spec.ts` | Service, validation and component tests with `HttpTestingController`; no backend and no network. | NFR8.3-NFR8.5 |

## Failure Domains

The browser tab is the only failure domain of this Unit. If the backend is down or slow, requests fail with a visible failure banner and the user retries by hand (D-P4). Reloading the tab loses only the unsent form text; no supplier data is stored in the browser (NFR1.3).

## Blast Radius

A frontend defect affects only the user's own view. The backend validates all input again, so a client bug cannot store invalid data.

## Assumptions & Open Questions

None.
