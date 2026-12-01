# Scalability Design: u1-backend

Upstream: `construction/u1-backend/nfr-requirements/scalability-requirements.md` (scalability-requirements).

## Sources

- (requirements) NFR3.4, NFR3.5, NFR3.6.

## Design

| ID | Design decision | Covers |
|---|---|---|
| D-C1 | One process, one in-memory store, sized for one user and about 1,000 suppliers. No scale-out, load balancing or partitioning. | NFR3.4 |
| D-C2 | The README tells the user to run exactly one Uvicorn process, and not to use `--workers`, because each worker would hold its own data. `--reload` runs one serving process and is allowed. | NFR3.5 |
| D-C3 | No locking. Each repository call is a short dict operation, and the id counter increment is not guarded (BR4.3). | NFR3.6 |

## Assumptions & Open Questions

None.
