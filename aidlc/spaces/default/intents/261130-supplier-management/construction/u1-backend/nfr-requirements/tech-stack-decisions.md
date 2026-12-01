# Tech Stack Decisions: u1-backend

Upstream: `construction/u1-backend/functional-design/functional-spec.md` (functional-spec), `construction/u1-backend/functional-design/rules.md` (rules), `inception/requirements-analysis/requirements.md` (requirements), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (requirements) NFR2, NFR7, NFR8; constraints on Python and FastAPI.
- [Q1] Answer A: FastAPI, Uvicorn, pytest with `TestClient`, `requirements.txt`.
- [Q2] and [Q3] Answers A.

## Decisions

| ID | Decision | Rationale | Source |
|---|---|---|---|
| NFR2.1 | Python 3.11 or newer, with a virtual environment under `backend/.venv`. | Matches the stated prerequisite; keeps installs local. | NFR2 |
| NFR2.2 | FastAPI for the API, Pydantic models for request and response schemas, Uvicorn to run it. | Required stack; schemas are explicit. | NFR2, NFR7 |
| NFR2.3 | Dependencies are pinned in `backend/requirements.txt`. No database, ORM, auth or other extra libraries. | Smallest setup; `requirements.txt` is simple on the VDI. | NFR2, Q1 |
| NFR2.4 | Start command: `uvicorn app.main:app --reload --port 8000`, run inside `backend/`. | Matches the contract's `localhost:8000`. | NFR2 |
| NFR7.1 | Layout `backend/app/{api,services,repositories,schemas}` plus `main.py`; tests in `backend/tests/`. | Separates routes, logic and data access. | NFR7 |
| NFR8.1 | pytest with FastAPI's `TestClient` for tests; run `pytest` inside `backend/`. Tests use a fresh in-memory store per test. | Matches the team posture; no manual setup. | NFR8, Q1 |
| NFR8.2 | The test posture is test-after: write the code first, then the tests. | Team practice. | NFR8 |
| NFR7.2 | No formatter or linter is required. Names follow snake_case. | Team practice. | NFR7 |

## Assumptions & Open Questions

None.
