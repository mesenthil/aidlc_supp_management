# Code Generation Plan: u1-backend

## Summary

- Builds: the FastAPI supplier REST API with an in-memory store, and the first part of the README.
- Touches: `backend/` (app, tests, requirements.txt, pytest config) and a new `README.md` at the project root.
- Tests: about 35 pytest tests (repository, service, API), with an 80% line-coverage check by pytest-cov.

Upstream: `functional-design/functional-spec.md`, `functional-design/rules.md`, `functional-design/entities.md`, `nfr-design/*.md`, `inception/contract-design/contract-summary.md`.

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

- [x] Step 1: Project skeleton. Create `backend/app/__init__.py`, `backend/app/{api,services,repositories,schemas}/__init__.py`, `backend/tests/__init__.py`, `backend/requirements.txt` (pinned fastapi, uvicorn, pydantic, httpx, pytest, pytest-cov), `backend/pytest.ini`, and `backend/.gitignore` entries for `.venv` and caches. Source: NFR2.1-NFR2.3, NFR7.1.
- [x] Step 2: Test runner ready. Create the venv, install the requirements, and confirm `pytest` runs inside `backend/` and finds no tests. Source: NFR8.1.
- [x] Step 3: Data model. `schemas/supplier.py` holds the `Status` enum (`Pending`, `Active`, `Inactive`), `SupplierIn` (companyName, contactName, email, phone, address, category, status), `SupplierOut` (those plus id, createdAt, updatedAt), and `ErrorBody`. `errors.py` holds the domain error carrying code, status and fields. Each named field comes from entities.md and BR1.1-BR1.9. Source: BR1.x, NFR6.1.
- [x] Step 4: Repository. `repositories/supplier_repository.py`: dict keyed by id, sequential id counter that is never reused, `list_all`, `get`, `add`, `update`, `delete`. Source: BR2.2, BR4.2, BR4.3, NFR3.6.
- [x] Step 5: Repository tests. `tests/test_repository.py`: empty start, id sequence, no id reuse after delete, get, update, delete.
- [x] Step 6: Service. `services/supplier_service.py`: trim, defaults, field validation (required, lengths, simple email, status), case-insensitive unique name, search, status filter, sort, UTC timestamp helper `utc_now`. Source: BR1.1-BR1.9, BR2.1, BR3.1, BR3.2, NFR1.2, NFR6.4.
- [x] Step 7: Service tests. `tests/test_service.py`: validation messages, trimming, email cases, duplicate name (create and update, own record excluded), defaults, status keep-on-update, null handling, search, filter, sort.
- [x] Step 8: API. `api/suppliers.py` (the five `/api/suppliers` routes with the status codes from the contract) and `main.py` (app, router, exception handlers for domain errors, request validation mapped to 400 `validation_error`, 404 `not_found`, 405 `method_not_allowed`, and a catch-all 500 `internal_error` that logs the stack trace once; no CORS middleware). Source: contract C1, BR4.1, NFR6.1-NFR6.3, NFR9.4, NFR9.5, NFR6.7-NFR6.8.
- [x] Step 9: API tests. `tests/conftest.py` (fresh store per test) and `tests/test_api.py` with `TestClient`: create, list, get, update, delete, search, filter, search plus filter, validation 400 with field messages, malformed JSON, unknown status query 400, 404 for get/update/delete, 405, unknown route 404, 409 duplicate, and a 500 case that returns no internal detail.
- [x] Step 10: Coverage check. Run `pytest --cov=app --cov-report=term-missing` and confirm at least 80%. The threshold is not lowered.
- [x] Step 11: README. Create `README.md` at the project root with: purpose, an explicit statement that data resets when the backend restarts, Python 3.11+ prerequisite, backend setup, start command `uvicorn app.main:app --reload --host 127.0.0.1 --port 8000` (one process, no `--workers`), test command, a pointer to `http://localhost:8000/docs` as the check that the backend is running, and a marked placeholder section for the frontend that u2-frontend completes. Source: US4.1, NFR2.4, NFR3.5, NFR6.10.
- [x] Step 12: Documentation and traceability. Write `code-summary.md`, `source-manifest.json` and `traceability.json`.

## Story and Rule Traceability

| Story or rule | Plan steps |
|---|---|
| US1.1, US2.1, US2.2 (list, search, filter) | 6, 8, 9 |
| US1.2, US1.3 (create, validation) | 3, 6, 8, 9 |
| US1.4 (view) | 8, 9 |
| US1.5 (update) | 6, 8, 9 |
| US1.6 (delete) | 4, 8, 9 |
| US4.1 (run and README) | 1, 11 |
| US5.1 (errors) | 3, 8, 9 |
| BR1.x | 3, 6, 7 |
| BR2.x, BR3.x | 4, 6, 7 |
| BR4.x, BR5.1 | 4, 8, 9 |
