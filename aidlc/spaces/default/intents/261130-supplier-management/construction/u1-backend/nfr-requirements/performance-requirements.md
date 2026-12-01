# Performance Requirements: u1-backend

Upstream: `construction/u1-backend/functional-design/functional-spec.md` (functional-spec), `construction/u1-backend/functional-design/rules.md` (rules), `inception/requirements-analysis/requirements.md` (requirements), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (requirements) NFR3: list, search and filter feel instant for about 1,000 suppliers; no numeric target.
- (rules) BR2.1, BR3.1, BR3.2: sorting, search and filter.
- [Q1] Answer A: FastAPI with Uvicorn.

## Requirements

| ID | Requirement | Source |
|---|---|---|
| NFR3.1 | Listing, searching and filtering up to about 1,000 suppliers returns without noticeable delay for one local user. No numeric latency target is set. | NFR3 |
| NFR3.2 | A list request may scan the whole in-memory collection; no index or cache is needed. | NFR3, BR2.1 |
| NFR3.3 | No throughput or resource targets apply (single user, local machine). | NFR3 |

## Assumptions & Open Questions

None.
