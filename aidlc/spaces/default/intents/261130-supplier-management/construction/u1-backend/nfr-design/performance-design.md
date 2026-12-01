# Performance Design: u1-backend

Upstream: `construction/u1-backend/nfr-requirements/performance-requirements.md` (performance-requirements), `construction/u1-backend/functional-design/functional-spec.md` (functional-spec).

## Sources

- (requirements) NFR3.1, NFR3.2, NFR3.3.
- [Q1] and [Q2] Answers A (no performance impact).

## Design

| ID | Design decision | Covers |
|---|---|---|
| D-P1 | The repository keeps suppliers in a Python `dict` keyed by id. A list request copies the values, filters them with a plain loop, and sorts by lower-cased company name. No index. | NFR3.1, NFR3.2 |
| D-P2 | No cache, pooling, async processing or pagination. Route handlers are plain `def` functions run by FastAPI's thread pool. | NFR3.2, NFR3.3 |
| D-P3 | No latency budget is set. About 1,000 records are scanned per list call, which is far below any noticeable delay for one user. | NFR3.1, NFR3.3 |

## Assumptions & Open Questions

None.
