# Reliability Requirements: u1-backend

Upstream: `construction/u1-backend/functional-design/functional-spec.md` (functional-spec), `construction/u1-backend/functional-design/rules.md` (rules), `inception/requirements-analysis/requirements.md` (requirements), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (requirements) NFR1: in-memory only; NFR6: one consistent error shape.
- (rules) BR4.1: error mapping; BR2.2: empty start.
- (contract-summary) C1 error body, statuses and the "FastAPI's 422 is never exposed" rule.
- Reviewer notes from Functional Design, now settled here: framework-level errors and explicit nulls.

## Requirements

| ID | Requirement | Source |
|---|---|---|
| NFR1.1 | Data is held in memory only and is lost when the backend restarts; the backend starts empty. No backup or recovery is provided. | NFR1, BR2.2 |
| NFR1.2 | Timestamps are ISO 8601 in UTC ending in `Z`, for example `2026-01-31T10:15:00Z`. | NFR1, contract-summary |
| NFR6.1 | Every failure uses the single error body `{error:{code,message,fields[]}}` with the statuses from BR4.1. | NFR6, BR4.1 |
| NFR6.2 | Unknown routes (404) and unsupported methods (405) also use the error body, with code `not_found` for 404. | NFR6 |
| NFR6.3 | An unexpected exception returns 500 `internal_error` with a generic message, and is logged once with its stack trace. | NFR6, BR4.1 |
| NFR6.4 | An explicit `null` for an optional text field is treated as omitted. An explicit `null` for `status` is treated as omitted. An explicit `null` for `companyName` or `email` fails the required-field rule. | NFR6, BR1.1, BR1.7 |
| NFR6.5 | A `status` query value must match exactly (`Pending`, `Active`, `Inactive`); any other value, including a different case, returns 400. | NFR6, BR3.2 |
| NFR6.6 | There is no availability target; the backend is started by hand. | NFR1 |

## Assumptions & Open Questions

None.
