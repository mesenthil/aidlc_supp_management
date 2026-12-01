# Reliability Design: u1-backend

Upstream: `construction/u1-backend/nfr-requirements/reliability-requirements.md` (reliability-requirements), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (requirements) NFR1.1, NFR1.2, NFR6.1 to NFR6.6.
- [Q2] Answer A: 405 uses `method_not_allowed`.

## Design

| ID | Design decision | Covers |
|---|---|---|
| D-R1 | The store is created empty when the app starts. There is no backup, persistence or recovery. The README states that data resets on restart. | NFR1.1 |
| D-R2 | One helper produces timestamps with `datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")`. | NFR1.2 |
| D-R3 | A single `ErrorBody` schema `{error:{code,message,fields[]}}` is used by every failure. A domain exception type carries code, status and fields. | NFR6.1 |
| D-R4 | Exception handlers are registered in `main.py`: domain errors, FastAPI request validation (422 mapped to 400 `validation_error`), Starlette HTTP errors (404 `not_found`, 405 `method_not_allowed`), and a catch-all for 500. | NFR6.1, NFR6.2 |
| D-R5 | The catch-all handler logs the exception once with its stack trace, then returns 500 `internal_error` with a generic message. | NFR6.3 |
| D-R6 | Request schemas treat explicit `null` for optional text fields and for `status` as omitted. `companyName` and `email` stay required, so `null` fails the required-field rule. | NFR6.4 |
| D-R7 | The `status` query parameter is typed as the `Status` enum and matches exactly, so any other value, including a different case, returns 400. | NFR6.5 |
| D-R8 | No availability, health check, retry or circuit-breaker design. | NFR6.6 |

## Assumptions & Open Questions

None.
