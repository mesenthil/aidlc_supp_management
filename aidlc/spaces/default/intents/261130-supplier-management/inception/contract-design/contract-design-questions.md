# Contract Design Questions

The only boundary is u2-frontend (consumer) -> u1-backend (provider), REST/JSON. Please answer each question by writing the option letter after `[Answer]:`.

## Question 1

How should the supplier API be addressed and versioned?

A. Plain path `/api/suppliers`, no version in the path. Breaking changes are agreed between the two units in this repo before either changes (recommended for a local MVP).

B. Versioned path `/api/v1/suppliers`.

C. No `/api` prefix: `/suppliers`.

X. Other (please specify)

[Answer]:A

## Question 2

How should JSON fields and timestamps be named and formatted?

A. camelCase field names (`companyName`, `createdAt`) matching the Domain Design attributes; timestamps as ISO 8601 UTC strings (e.g. `2026-01-31T10:15:00Z`); `id` as a string (recommended).

B. snake_case field names (`company_name`); ISO 8601 timestamps.

C. camelCase field names; timestamps as epoch milliseconds.

X. Other (please specify)

[Answer]:A

## Question 3

How should list, search and status filter be requested?

A. One endpoint `GET /api/suppliers` with optional query parameters `search` and `status` (Pending, Active, Inactive; omitted means all); response is a plain JSON array sorted by company name (recommended).

B. Same, but the response is an object `{ "items": [...], "total": n }`.

C. Separate endpoints for search and for status filtering.

X. Other (please specify)

[Answer]:A

## Question 4

What should the error response look like, and how should failures map to HTTP statuses?

A. One body for every error: `{ "error": { "code": "...", "message": "...", "fields": [ { "field": "email", "message": "..." } ] } }`. Statuses: 400 validation (with `fields`), 404 not found, 409 duplicate company name (with a `fields` entry on `companyName`), 500 unexpected. Delete returns 204; create returns 201 (recommended).

B. Use FastAPI's default error body (`{ "detail": ... }`) and map it in the frontend.

C. Same as A, but duplicate company name is returned as 400 validation.

X. Other (please specify)

[Answer]:A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifacts?

- Looks correct
- Request changes

[Answer]: Looks correct
