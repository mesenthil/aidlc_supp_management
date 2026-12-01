# Cross-Unit Traceability

Source: `aidlc engine sensor-traceability --stage build-and-test`.

**Verdict: PASS.** Uncovered IDs: none.

| Group | IDs | Owning unit(s) | Target | Covered |
|-------|-----|----------------|--------|---------|
| Functional requirements | FR1.1-FR16 | u1-backend, u2-frontend | Backend tests, frontend specs | Yes |
| NFR1, NFR6 | NFR1.x, NFR6.x | u1-backend | `backend/tests/` | Yes |
| NFR3 | NFR3.1-3.6 (u1), NFR3.1-3.5 (u2) | both | Backend tests, frontend specs, `supplier-volume.spec.ts` | Yes |
| NFR4 | NFR4.1 | u2-frontend | `frontend/angular.json` (N/A: browser support is a configuration target, not tested in a real browser) | Yes (N/A) |
| NFR5 | NFR5.1-5.4 | u2-frontend | Frontend specs | Yes |
| NFR9 | NFR9.1-9.5 (u1), NFR9.6-9.11 (u2) | both | Tests; NFR9.6 N/A: no routes need auth (`app.routes.ts`) | Yes |
| Acceptance criteria | AC1.1.1-AC5.1.4 | both | `test_api.py`, `test_service.py`, `test_repository.py`, frontend specs, README | Yes |

## Changes this stage
- u2 NFR3.1 moved from Deferred to OK, built in `frontend/src/app/suppliers/components/supplier-volume.spec.ts`.

## Uncovered elements
None.
