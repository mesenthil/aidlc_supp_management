# Performance Design: u2-frontend

Upstream: `construction/u2-frontend/nfr-requirements/performance-requirements.md` (performance-requirements), `construction/u2-frontend/functional-design/functional-spec.md` (functional-spec).

## Sources

- (requirements) NFR3: up to about 1,000 suppliers, no hard numeric target.
- (performance-requirements) NFR3.1-NFR3.5, NFR4.1.

## Design Decisions

| ID | Decision | Satisfies |
|---|---|---|
| D-P1 | The list page issues one `GET /api/suppliers` per search, filter or reload. It renders the response as is, with `@for` and `track supplier.id`. There is no client-side filtering, sorting, pagination or virtual scrolling. | NFR3.1, NFR3.2 |
| D-P2 | Search text is held in a local field and sent only on the Search button, Enter, or a status change. There is no debounce and no live-search request. | NFR3.3 |
| D-P3 | A `busy` signal in each page is set when a request starts and cleared when it ends. The page shows the loading state, and Save, Cancel and Confirm are disabled while `busy` is true. | NFR3.4 |
| D-P4 | `SupplierApiService` applies the RxJS `timeout(10000)` operator to every call and maps a timeout to the `unreachable` error kind. There are no retries. | NFR3.5 |
| D-P5 | No caching layer: every page load asks the backend, because the backend is the single source of data. | NFR3.2 |
| D-P6 | No responsive layout, polyfills or other browser support work. Plain CSS targets current Chrome and Edge. | NFR4.1 |

## Assumptions & Open Questions

None.
