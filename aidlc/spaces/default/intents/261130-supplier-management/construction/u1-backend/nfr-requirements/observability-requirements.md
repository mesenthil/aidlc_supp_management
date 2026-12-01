# Observability Requirements: u1-backend

Upstream: `construction/u1-backend/functional-design/functional-spec.md` (functional-spec), `construction/u1-backend/functional-design/rules.md` (rules), `inception/requirements-analysis/requirements.md` (requirements), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (requirements) NFR6: clear error responses.
- [Q2] Answer A: Uvicorn request lines plus a logged line for each 500 error.
- [Q3] Answer A: no health endpoint; the interactive docs page is the check.

## Requirements

| ID | Requirement | Source |
|---|---|---|
| NFR6.7 | The backend prints Uvicorn's standard request lines to the console. | Q2, NFR6 |
| NFR6.8 | Each unexpected (500) error is logged once to the console with its stack trace. | Q2, NFR6 |
| NFR6.9 | No log files, metrics, tracing, alerts, dashboards or SLOs are required. | Q2 |
| NFR6.10 | No health endpoint is added. The README says to open `http://localhost:8000/docs` to check that the backend is running. | Q3 |

## Assumptions & Open Questions

None.
