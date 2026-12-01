# Code Generation Plan: u2-frontend

## Summary

- Builds: the Angular supplier UI (list, search, status filter, add, view, edit, delete with confirmation, loading, empty, success and failure states) and completes the README.
- Touches: a new `frontend/` Angular project, and `README.md` at the project root.
- Tests: Angular's default test runner in headless, non-watch mode with `HttpTestingController` (no backend needed), with an 80% line-coverage check.

Upstream: `functional-design/functional-spec.md`, `functional-design/frontend-components.md`, `nfr-design/*.md`, `inception/contract-design/contract-summary.md`, `inception/refined-mockups/*`.

Carried from the Functional Design review (to be built, not edited in the approved design):
- A permanent "+ Add supplier" button in the list header (as in the mockup).
- Failure paths: failed single-supplier load, 404 on update or delete, exit from NotFound, list-load 400, and the list is reloaded after a failed delete.
- Message wording as in the mockup: "at most", "Supplier saved.", "Saving…", "Deleting…".
- Success banners survive a route change; lengths are checked after trimming; 5xx shows the "cannot reach" message; error code, message and fields are read from the nested `error` body.
- `switchMap` so only the latest list response renders.

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "team",
  "ordering": "We implement each applicable testable layer (backend, then frontend), then write and run that layer's tests.",
  "scope": "mvp",
  "test_strategy": "standard",
  "project_type": "greenfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    },
    {
      "layer": "team",
      "text": "- **Methodology**: test-after\n- **Ordering**: We implement each applicable testable layer (backend, then frontend), then write and run that layer's tests.\n- **Coverage**: No numeric target. Tests cover the main supplier operations and the important screen behaviour.\n- **Tooling**: Likely pytest for the FastAPI backend and Angular's default test runner for the frontend; to be confirmed in design.\n- **Execution**: Tests run locally."
    }
  ],
  "obligations": {
    "strategy": "standard",
    "strategy_volume": [
      "Five to eight tests per component.",
      "Unit tests plus integration tests for key boundaries.",
      "Add E2E, performance, or security tests when requirements demand them."
    ],
    "scope_floor": [
      "Meet an 80% line-coverage floor.",
      "Run the selected tests in CI before merge."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:18b117ad9b88f75c4a5daccb0261fad0830fd6f6b5684a6458dfd37f348e9440",
  "contract_sha256": "sha256:3211979458f25045a19150939a9ba9c2517f86ab624608bcde499b0734359551"
}
```

## Steps

- [x] Step 1: Project skeleton. Create the Angular project in `frontend/` with the Angular CLI (standalone components, strict TypeScript, plain CSS, no SSR, no routing prompts beyond the app's own routes), pin versions in `package.json`, and add `frontend/proxy.conf.json` mapping `/api` to `http://localhost:8000`, with `npm start` running `ng serve --proxy-config proxy.conf.json`. Source: NFR1.3, NFR2.5-NFR2.10.
- [x] Step 2: Test runner ready. Confirm the CLI's default test runner runs headless in non-watch mode and finds the default spec; record the exact command in `package.json` (`npm test`). Source: NFR8.3.
- [x] Step 3: Data model. `suppliers/models/supplier.model.ts` (`Supplier`, `SupplierInput`, `SupplierStatus`) and `suppliers/models/api-error.ts` (`ApiError` and the mapper from an HTTP error to a user message, reading the nested `error` body; 5xx and status 0 show the "cannot reach" message). Source: contract C1, NFR9.6-NFR9.11.
- [x] Step 4: Data model tests. Spec for the error mapper: 400 with fields, 404, 409, 5xx, network failure, malformed body.
- [x] Step 5: Validation. `suppliers/models/supplier-validation.ts` (`validateSupplierInput`): trim first, required company name, length limits, email format with the empty-domain-part check, status value. Messages as in the mockup ("at most …").
- [x] Step 6: Validation tests. Required, lengths after trimming, email cases, valid input.
- [x] Step 7: API service. `suppliers/services/supplier-api.service.ts`: list (search and status as query params), get, create, update, delete against relative `/api/suppliers`, with a 10-second `timeout` and no retries. Source: contract C1, NFR3.x.
- [x] Step 8: API service tests with `HttpTestingController`: URL and params, bodies, 201 and 204, error propagation, timeout.
- [x] Step 9: Shared UI parts. `Banner` (`role="status"` for success, `role="alert"` for failure, dismissible, survives a route change through a small notification service), `StateMessage` (loading, empty, failure with retry), `ConfirmDeleteDialog` (`role="dialog"`, `aria-modal`, focus trap, Escape cancels, focus returned to the trigger, Confirm and Cancel disabled while deleting). Source: NFR5.x, D-S9.
- [x] Step 10: Feature components. `SupplierListPage` (search box, status filter, "+ Add supplier" button, `switchMap` latest-wins list loading, empty and failure states), `SupplierTable` (`th scope="col"`, row actions, horizontal scroll container), `SupplierPage` (view, edit and add modes, not-found and failed-load states, 404 on update or delete handled), `SupplierForm` (labels, `aria-describedby`, `aria-invalid`, field errors from client validation and from the server). Routes `/suppliers`, `/suppliers/new` (before `:id`), `/suppliers/:id`; `/` and `**` redirect to `/suppliers`. No `innerHTML`, `bypassSecurityTrust`, `eval`, `localStorage` or `sessionStorage`. Source: functional-spec, frontend-components, D-S1-D-S10.
- [x] Step 11: Component tests. List (loading, empty, error, search sent only on Search/Enter/status change, latest response wins, delete flow with confirmation and failure), form and page (required-field errors, successful create lands on the view page, edit, 404 on update, not found), dialog (focus, Escape). At least five tests per component group.
- [x] Step 12: Coverage check. Run the tests with coverage and confirm at least 80% line coverage. The threshold is not lowered and is enforced in the Angular test configuration.
- [x] Step 13: Live smoke test. Start the backend (`127.0.0.1:8000`) and `npm start`, and exercise list, create, view, edit, search, filter and delete through the proxy.
- [x] Step 14: README. Complete `README.md`: Node 20+ and npm prerequisites, `npm install`, start commands for backend and frontend (two terminals), the URL to open, test commands for both, the repeated statement that data resets when the backend restarts, project layout, and known limitations. Source: US4.1, NFR2.x.
- [x] Step 15: Documentation and traceability. Write `code-summary.md`, `source-manifest.json` and `traceability.json`.

## Story and Rule Traceability

| Story or rule | Plan steps |
|---|---|
| US1.1, US2.1, US2.2 (list, search, filter) | 7, 10, 11 |
| US1.2, US1.3 (create, validation) | 3, 5, 6, 10, 11 |
| US1.4 (view) | 10, 11 |
| US1.5 (update) | 5, 10, 11 |
| US1.6 (delete with confirmation) | 9, 10, 11 |
| US4.1 (run and README) | 1, 14 |
| US5.1 (error and state display) | 3, 4, 9, 10, 11 |
