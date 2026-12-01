# Security Requirements: u1-backend

Upstream: `construction/u1-backend/functional-design/functional-spec.md` (functional-spec), `construction/u1-backend/functional-design/rules.md` (rules), `inception/requirements-analysis/requirements.md` (requirements), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (requirements) NFR9: no authentication, secrets or external integrations.
- (rules) BR1.1-BR1.9: input validation; BR5.1: no CORS.
- You asked for a minimal build with a small compromise on security; this follows the project rules (no authentication, local use only).

## Requirements

| ID | Requirement | Source |
|---|---|---|
| NFR9.1 | The backend has no authentication or authorization; every caller on the local machine may use every endpoint. This is an accepted limitation for a local prototype. | NFR9 |
| NFR9.2 | No secrets, keys or credentials exist in the code or the repository. | NFR9 |
| NFR9.3 | All input is validated at the API boundary by the rules in `rules.md` (types, lengths, email, status). Text is stored as plain data and never run or interpreted. | NFR9, BR1.1-BR1.9 |
| NFR9.4 | The backend listens on `localhost` only, and sets no CORS headers because the Angular dev proxy is used. | NFR9, BR5.1 |
| NFR9.5 | Error responses never include stack traces or internal details (BR4.1). | NFR9, BR4.1 |

## Assumptions & Open Questions

None.
