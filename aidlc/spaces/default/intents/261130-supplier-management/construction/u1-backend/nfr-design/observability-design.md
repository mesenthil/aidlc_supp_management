# Observability Design: u1-backend

Upstream: `construction/u1-backend/nfr-requirements/observability-requirements.md` (observability-requirements).

## Sources

- (requirements) NFR6.7, NFR6.8, NFR6.9, NFR6.10.

## Design

| ID | Design decision | Covers |
|---|---|---|
| D-O1 | Request lines come from Uvicorn's default access log, printed to the console. | NFR6.7 |
| D-O2 | The catch-all handler calls `logging.getLogger("app").exception(...)` once per unexpected error. | NFR6.8 |
| D-O3 | No log files, metrics, tracing, correlation ids, alerts, dashboards or SLOs. | NFR6.9 |
| D-O4 | No health endpoint. The README says to open `http://localhost:8000/docs`. | NFR6.10 |

## Assumptions & Open Questions

None.
