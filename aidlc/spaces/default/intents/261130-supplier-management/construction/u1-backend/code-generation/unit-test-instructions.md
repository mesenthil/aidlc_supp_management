# Unit Test Instructions: u1-backend

## Framework

pytest with FastAPI's `TestClient` (httpx) and pytest-cov. All commands run inside `backend/` with the virtual environment active.

## Setup (once)

```
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

On macOS or Linux, activate with `source .venv/bin/activate`.

## Run this unit's tests

```
pytest tests
```

This command is runnable as soon as Step 2 of the plan is done, and is scoped to this unit's `backend/tests/` folder.

## Coverage

```
pytest tests --cov=app --cov-report=term-missing --cov-fail-under=80
```

Target: at least 80% line coverage of `backend/app` (the mvp scope floor). The threshold is never lowered. This is a separate command because the coverage threshold can fail a run on its own. Build and Test also checks the floor on the full suite.

## Mocking and Test Data

- No mocks are needed: the repository is in memory.
- `conftest.py` creates a fresh app and an empty store for every test, so tests do not depend on each other or on order.
- Test data is created through the API or the service in each test; no sample data files exist.
- The 500 test forces an error by making the service raise an unexpected exception.
