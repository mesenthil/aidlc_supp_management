# Functional Spec: u1-backend

Upstream: `inception/units-generation/unit-of-work.md` (unit-of-work), `inception/units-generation/unit-of-work-story-map.md` (unit-of-work-story-map), `inception/user-stories/stories.md` (stories), `inception/requirements-analysis/requirements.md` (requirements), `inception/domain-design/components.md` (components), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (stories) US1.1-US1.6, US2.1, US2.2, US4.1, US5.1 are implemented here (US3.1 and US3.2 are frontend-only).
- (contract-summary) C1 endpoints and error shape.
- [Q1]-[Q5] Answers in `functional-design-questions.md`.

## Layers

- **SupplierApi** (`app/api`): routes, input and output models (`app/schemas`), error mapping. Holds no business rules.
- **SupplierService** (`app/services`): trimming, validation, uniqueness, defaults, search, filter, sort, timestamps.
- **SupplierRepository** (`app/repositories`): in-memory dictionary keyed by id, plus the id counter. Stores and returns suppliers only.

## Workflows

### W1 List suppliers (US1.1, US2.1, US2.2)

1. Receive `GET /api/suppliers` with optional `search` and `status`.
2. Reject an unknown `status` (BR3.2).
3. Fetch all suppliers from the repository.
4. Apply the status filter, then the search (BR3.1, BR3.2).
5. Sort by lower-cased company name (BR2.1).
6. Return 200 with the array (empty when none).

### W2 Create a supplier (US1.2, US1.3)

1. Receive `POST /api/suppliers` with a body.
2. Trim the text fields (BR1.2) and apply defaults (BR1.7, BR1.9).
3. Validate required, length, email and status rules; collect every field message (BR1.1, BR1.3-BR1.5, BR1.7).
4. On any failure return 400 with all field messages.
5. Check the unique name (BR1.6); on a clash return 409.
6. Assign the next id and set both timestamps (BR1.8); store.
7. Return 201 with the supplier.

### W3 Get a supplier (US1.4)

1. Receive `GET /api/suppliers/{id}`.
2. Return 200, or 404 when the id is unknown (BR4.1).

### W4 Update a supplier (US1.5, US1.3)

1. Receive `PUT /api/suppliers/{id}` with a body.
2. Unknown id: 404.
3. Steps 2 to 5 of W2, with the supplier's own record excluded from the name check; omitted status keeps the current one.
4. Replace the editable fields and set `updatedAt`; keep id and `createdAt` (BR1.8).
5. Return 200 with the supplier.

### W5 Delete a supplier (US1.6)

1. Receive `DELETE /api/suppliers/{id}`.
2. Unknown id: 404. Otherwise remove it and return 204 (BR4.2).

### W6 Errors (US5.1)

Any failure is returned in the single error body with the status from BR4.1. Unexpected exceptions return 500 with a generic message and no internal detail.

## State

Supplier has no lifecycle beyond its `status` field, which a user may change freely between Pending, Active and Inactive. Existence runs: not present, then present (create), then gone (delete, final).

## Entity-Relationship View (derived from `entities.md`)

```mermaid
erDiagram
    SUPPLIER {
        string id
        string companyName
        string contactName
        string email
        string phone
        string address
        string category
        string status
        datetime createdAt
        datetime updatedAt
    }
```

Text fallback: a single Supplier entity with no relationships.

## Rules Summary (derived from `rules.md`)

BR1.x validate and normalise input; BR2.x order the list and start it empty; BR3.x search and filter; BR4.x define errors, delete and no locking; BR5.x no CORS.

## Run and Documentation (US4.1, started here)

The README is created in this Unit with the backend prerequisite (Python 3.11+), the backend start command, the backend test command, and the statement that data resets when the backend restarts. The frontend parts are added in u2-frontend. The Angular dev proxy (BR5.1) is configured in U2.

## Performance and Quality (US5.1)

A full scan per list request is enough for about 1,000 suppliers. Backend tests cover list, search, filter, create, read, update, delete, validation, duplicates and not-found.

## Assumptions & Open Questions

None.
