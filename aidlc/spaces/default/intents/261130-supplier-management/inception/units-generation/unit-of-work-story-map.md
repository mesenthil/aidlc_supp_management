# Unit Story Map

## Sources

- (stories) US1.1 to US5.1.
- (components) Component-to-unit grouping in `unit-of-work.md`.

## Story to Unit

| Story | Unit | Directory |
|---|---|---|
| US1.1 | U1; U2 | u1-backend; u2-frontend |
| US1.2 | U1; U2 | u1-backend; u2-frontend |
| US1.3 | U1; U2 | u1-backend; u2-frontend |
| US1.4 | U1; U2 | u1-backend; u2-frontend |
| US1.5 | U1; U2 | u1-backend; u2-frontend |
| US1.6 | U1; U2 | u1-backend; u2-frontend |
| US2.1 | U1; U2 | u1-backend; u2-frontend |
| US2.2 | U1; U2 | u1-backend; u2-frontend |
| US3.1 | U2 | u2-frontend |
| US3.2 | U2 | u2-frontend |
| US4.1 | U1; U2 | u1-backend; u2-frontend |
| US5.1 | U1; U2 | u1-backend; u2-frontend |

## Cross-Cutting Rows

Most stories span both units: the backend implements the rule or data and the frontend shows it. US3.1 and US3.2 are frontend-only. US4.1 (README) is started in U1 and completed in U2. US5.1 applies to both units.

## Implementation Order Within Each Unit

- **U1:** repository and list endpoint first (thin slice), then create, read, update, delete with validation and duplicates, then search and status filter, then error shape checks and tests.
- **U2:** list screen against the API first (thin slice), then the combined detail/add/edit page, delete dialog, search and filter, then loading, empty and error states and tests.

## Coverage Verification

Every story US1.1 to US5.1 is assigned; both units have rows.

## Assumptions & Open Questions

None.
