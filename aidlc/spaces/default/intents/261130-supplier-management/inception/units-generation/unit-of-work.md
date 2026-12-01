# Units of Work

Upstream: `inception/domain-design/components.md` (components), `inception/domain-design/decisions.md` (decisions), `inception/requirements-analysis/requirements.md` (requirements), `inception/user-stories/stories.md` (stories).

## Sources

- (components) SupplierFeature, SupplierApi, SupplierService, SupplierRepository.
- (decisions) ADR-001 (backend split), ADR-002 (one frontend feature).
- [Q1] Answer A: group by layer into two units.
- [Q2] Answer A: tests and README live inside each unit.
- [Q3] Answer A: `backend/` and `frontend/` folders, two local processes.

## Units

| Unit ID | Directory | Kind | Deployment | Complexity |
|---|---|---|---|---|
| U1 | u1-backend | service | Standalone local process (uvicorn) | M |
| U2 | u2-frontend | ui | Standalone local process (`ng serve`) | M |

### U1 - u1-backend

- **Description:** The FastAPI backend with in-memory storage.
- **Components:** SupplierApi, SupplierService, SupplierRepository (entity: Supplier).
- **Responsibilities:** REST routes and schemas, consistent error shape, validation and normalisation, unique company name, status default, timestamps, search, status filter, sort by company name, in-memory storage with backend-generated IDs, starts empty.
- **Boundaries:** Lives in `backend/`. No authentication, no persistent database, no external integrations.
- **Implementation notes:** Routes, logic and data access in separate modules. Backend tests with pytest cover list, search, filter, create, read, update, delete, validation, duplicates and not-found. Starts the README with backend prerequisites, start and test commands, and the statement that data resets when the backend restarts.

### U2 - u2-frontend

- **Description:** The Angular frontend for the supplier feature.
- **Components:** SupplierFeature.
- **Responsibilities:** List table, search button, status filter, combined view/edit/add page, delete confirmation dialog, loading, empty, no-matches, success and failure states with Retry, "Supplier not found" with a link back, field-level errors from the API. All data comes from the U1 API.
- **Boundaries:** Lives in `frontend/`. Routes `/suppliers`, `/suppliers/new`, `/suppliers/:id`. No hard-coded supplier records.
- **Implementation notes:** Organised by feature. Plain custom CSS. Frontend tests with Angular's default runner cover list states, form validation and delete confirmation. Completes the README with frontend prerequisites, start and test commands.

## Assumptions & Open Questions

None.
