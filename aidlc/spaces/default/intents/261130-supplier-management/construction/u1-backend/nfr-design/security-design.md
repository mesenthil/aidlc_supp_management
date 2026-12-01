# Security Design: u1-backend

Upstream: `construction/u1-backend/nfr-requirements/security-requirements.md` (security-requirements), `construction/u1-backend/functional-design/functional-spec.md` (functional-spec).

## Sources

- (requirements) NFR9.1 to NFR9.5.
- [Q1] Answer A: bind to `127.0.0.1` explicitly.

## Design

| ID | Design decision | Covers |
|---|---|---|
| D-S1 | No authentication or authorization layer. This is an accepted limitation, recorded in the README. | NFR9.1 |
| D-S2 | No secrets exist. There is no configuration of credentials, and no `.env` file. | NFR9.2 |
| D-S3 | Pydantic schemas in `app/schemas` validate types and lengths at the API boundary. The service layer applies the trimming, email, status and uniqueness rules from `rules.md`. Values are stored as plain strings and never evaluated. | NFR9.3 |
| D-S4 | The start command binds explicitly: `uvicorn app.main:app --reload --host 127.0.0.1 --port 8000`. No CORS middleware is added because the Angular dev proxy makes calls same-origin. | NFR9.4 |
| D-S5 | A global exception handler returns the generic 500 `internal_error` body; stack traces go only to the console log. | NFR9.5 |

## Accepted Risks

The API is open to any local process, and the data is unencrypted in memory. This is acceptable for a local, single-user prototype with no real data.

## Assumptions & Open Questions

None.
