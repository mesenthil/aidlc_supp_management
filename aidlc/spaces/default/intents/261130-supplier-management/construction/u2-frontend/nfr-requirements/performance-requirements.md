# Performance Requirements: u2-frontend

Upstream: `construction/u2-frontend/functional-design/functional-spec.md` (functional-spec), `inception/requirements-analysis/requirements.md` (requirements), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (requirements) NFR3: list, search and filter feel instant for up to about 1,000 suppliers; no hard numeric target.
- (requirements) NFR4: current Chrome and Edge on desktop only.
- (functional-spec) W1-W6: the list loads once per search or filter action; a request timeout of 10 seconds.

## Requirements

| ID | Requirement | Source |
|---|---|---|
| NFR3.1 | The list page renders up to about 1,000 supplier rows from one `GET /api/suppliers` response without pagination or virtual scrolling. | NFR3 |
| NFR3.2 | Search and status filter are applied by the backend; the client does not re-filter or re-sort the response. Each search or filter action sends exactly one list request. | NFR3 |
| NFR3.3 | Typing in the search box sends no request; a request is sent only on the Search button, Enter, or a status change. | NFR3 |
| NFR3.4 | While a request is running, the page shows a loading state at once, and Save, Cancel and Confirm are disabled so a request is never sent twice. | NFR3 |
| NFR3.5 | Every API call times out after 10 seconds and shows the failure state; there are no automatic retries. | NFR3, NFR6 |
| NFR4.1 | The UI is built and tested for current Chrome and Edge on desktop; no layout work is done for phones or tablets, and no other browser is tested. | NFR4 |

## Assumptions & Open Questions

None.
