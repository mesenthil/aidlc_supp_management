# Bolt Plan

A Bolt is one build pass over a piece of the work, ending in something that runs. A walking skeleton is the smallest working slice that goes through every layer of the application, built first to prove the pieces fit together.

## Sources

- (units) U1 `u1-backend` and U2 `u2-frontend` in `inception/units-generation/unit-of-work.md`; U2 depends on U1.
- (components) SupplierApi, SupplierService and SupplierRepository (U1) and SupplierFeature (U2) in `inception/domain-design/components.md`; B1 builds the thinnest path through all four.
- (contract) C1 REST contract in `inception/contract-design/contract-summary.md`.
- (practices) Thin end-to-end slice first, then remaining features (`team.md`, Walking Skeleton).
- [Q1] Answer A: thin end-to-end slice first.
- [Q2] Answer A: three Bolts.
- [Q4] Answer A: Bolts are built one after another.
- [Q7] Answer A: the AI developer agent builds every Bolt.

## Bolt Sequence

| Bolt | Units covered | Walking skeleton | Order |
|---|---|---|---|
| B1 | U1 (list slice), U2 (list slice) | Yes | 1 |
| B2 | U1 (remaining operations and tests) | No | 2 |
| B3 | U2 (remaining screens, states, tests), README completion | No | 3 |

### B1 - Thin slice: supplier list end to end

- **Contents:** Backend project setup, in-memory repository, service, `GET /api/suppliers` with the error body. Frontend project setup, supplier list screen that calls the API, and the way the frontend reaches the backend (dev proxy or CORS, decided in Functional Design). The backend list endpoint is exercised by a first pytest; the list screen has a first frontend test.
- **Definition of Done:** Backend and frontend both start with documented commands. The list screen loads from the running backend and shows the empty state. The first backend test and first frontend test pass.
- **Confidence hypothesis:** Angular and FastAPI tools run on the VDI, and the frontend can talk to the backend.
- **Expected demo:** Open `/suppliers` in Chrome or Edge and see the empty-state message returned by the real API.
- **Real end-to-end check:** Start both processes and load `/suppliers`; the backend and frontend test commands both pass.

### B2 - Backend operations and tests

- **Contents:** Create, read, update and delete; validation and field limits; unique company name; status default; search and status filter; sort by company name; the 400, 404, 409 and 500 error shapes; pytest coverage of all operations.
- **Definition of Done:** All C1 endpoints behave as the contract states and the backend tests pass.
- **Confidence hypothesis:** The contract is complete and consistent enough to build the frontend against it with no change.
- **Expected demo:** Exercise every endpoint through the backend's generated API docs page and see the documented responses.

### B3 - Frontend screens, states and tests, plus README

- **Contents:** Combined view/edit/add page, delete confirmation dialog, search and status filter, loading, empty, no-matches, success and failure states with Retry, "Supplier not found" with a link back, field-level errors, frontend tests, and the finished README (prerequisites, start and test commands, data resets on backend restart).
- **Definition of Done:** A user can add, view, search, filter, edit and delete suppliers through the UI. Frontend tests pass. The README commands work from a clean checkout.
- **Confidence hypothesis:** The complete MVP works through the UI as the requirements state.
- **Expected demo:** Add, find, edit and delete a supplier in the browser, then restart the backend and see the list empty again.

## Engine Alignment

The engine builds Units from the dependency graph (U1, then U2), not from this plan. Construction runs unit-major: U1 completes before U2. B1 and B2 are therefore both built inside the U1 pass and B3 inside the U2 pass, so B1's frontend half is built early in the U2 pass. Because a Bolt is a planning slice and not an engine object, this plan does not change what the engine builds first.

## Assumptions & Open Questions

- [assumption] Construction runs unit-major and serial (the recorded default), so the B1 frontend slice is built at the start of the U2 pass, after U1 completes. If you want B1 to finish across both units before B2 begins, say so and the iteration order can be changed to stage-major.
