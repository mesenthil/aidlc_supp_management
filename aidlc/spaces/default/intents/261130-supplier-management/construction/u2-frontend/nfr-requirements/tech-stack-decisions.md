# Tech Stack Decisions: u2-frontend

Upstream: `construction/u2-frontend/functional-design/functional-spec.md` (functional-spec), `construction/u2-frontend/functional-design/frontend-components.md`, `inception/requirements-analysis/requirements.md` (requirements), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (project rules) Angular with TypeScript for the frontend; REST and JSON; organise by feature; no secrets, no deployment.
- (team practices) camelCase in TypeScript; no formatter or linter; Angular's default test runner; tests run locally.
- Checked on this machine: Node v24.18.1, npm 11.16.0, and the npm registry is reachable (latest Angular CLI is 22.3.0).

## Requirements

| ID | Decision | Rationale | Source |
|---|---|---|---|
| NFR2.5 | Node 20 or newer and npm are the only frontend prerequisites; they are documented in the README. | Matches the local-only, documented-commands rule. | NFR2 |
| NFR2.6 | Angular, created with the Angular CLI at the latest stable version available at build time, with standalone components and TypeScript strict mode. The exact version is pinned in `package.json`. | The project rules name Angular; standalone components need no NgModules and keep the code small. | NFR7 |
| NFR2.7 | Plain CSS in component styles, no UI library. | Keeps the dependency list short; desktop only. | NFR4, NFR7 |
| NFR2.8 | Angular `HttpClient` and the router; forms are template-driven or simple reactive forms using the shared `validateSupplierInput` function. | Built into Angular; no extra packages. | NFR7 |
| NFR2.9 | `frontend/proxy.conf.json` maps `/api` to `http://localhost:8000`. The dev server is started with `ng serve --proxy-config proxy.conf.json` (wrapped in the `npm start` script). | Avoids CORS on the backend (BR5.1). | NFR2, NFR9 |
| NFR2.10 | Feature code lives in `frontend/src/app/suppliers/` (pages, components, service, models); shared helpers stay beside the feature. | Organise Angular code by feature. | NFR7 |
| NFR8.3 | Tests use the Angular CLI's default runner and framework generated for the installed version, run with `npm test` in non-watch headless mode (for example `ng test --watch=false`). `HttpTestingController` stubs the API. | Team practice: the default runner. | NFR8 |
| NFR8.4 | Tests cover the list states (loading, empty, no matches, failed, loaded), search and status filter, form validation, create and edit success and failure, and the delete confirmation. Coverage is measured and kept at or above 80 percent lines (the mvp scope floor); it is never lowered to pass. | The mvp scope floor in the org rules; NFR8. | NFR8 |
| NFR8.5 | The frontend tests need no running backend and no network. | Tests run without manual setup. | NFR8 |
| NFR1.3 | The frontend stores no supplier data in `localStorage`, `sessionStorage`, IndexedDB or cookies; the backend is the only source. | NFR1 and the compatibility rule. | NFR1 |
| NFR7.3 | Request and response shapes are TypeScript interfaces (`Supplier`, `SupplierInput`, `ApiError`) that mirror contract C1. | Explicit schemas. | NFR7 |

## Assumptions & Open Questions

None.
