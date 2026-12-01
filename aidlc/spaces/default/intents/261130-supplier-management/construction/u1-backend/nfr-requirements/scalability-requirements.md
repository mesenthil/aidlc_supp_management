# Scalability Requirements: u1-backend

Upstream: `construction/u1-backend/functional-design/functional-spec.md` (functional-spec), `construction/u1-backend/functional-design/rules.md` (rules), `inception/requirements-analysis/requirements.md` (requirements), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (requirements) NFR3: about 1,000 suppliers; FR5: no pagination.
- (rules) BR4.3: no locking.
- [Q1] Answer A.

## Requirements

| ID | Requirement | Source |
|---|---|---|
| NFR3.4 | The design targets one user and about 1,000 suppliers. Scaling out, load balancing and capacity planning are out of scope. | NFR3 |
| NFR3.5 | One backend process holds all data. Running more than one process would give each its own data, so the README runs exactly one. | NFR1, NFR3 |
| NFR3.6 | No locking is used for concurrent writes (BR4.3). | BR4.3 |

## Assumptions & Open Questions

None.
