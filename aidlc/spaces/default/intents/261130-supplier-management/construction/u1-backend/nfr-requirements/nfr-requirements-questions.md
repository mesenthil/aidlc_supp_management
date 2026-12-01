# NFR Requirements Questions: u1-backend

Your requirements already settle most targets (about 1,000 suppliers, no authentication, in-memory data, local only). These three questions cover what is still open. Please write the option letter after `[Answer]:`.

## Question 1

Which tools should the backend use for the web framework, tests and dependencies?

A. FastAPI with Uvicorn to run it, pytest with FastAPI's `TestClient` (httpx) for tests, and a plain `requirements.txt` installed into a virtual environment (recommended: simplest, nothing extra to learn).

B. The same libraries but managed with `pyproject.toml` and a tool such as Poetry or uv.

X. Other (please specify)

[Answer]: A

## Question 2

What should the backend log while it runs?

A. Only the standard request lines Uvicorn prints, plus one logged line for every unexpected (500) error with its stack trace. No log files, metrics or tracing (recommended: enough to debug locally).

B. Nothing beyond Uvicorn's defaults.

X. Other (please specify)

[Answer]: A

## Question 3

Should the backend offer a health check endpoint such as `GET /api/health`? (It is not in the API contract, so this would be a small addition.)

A. No. The contract stays as agreed, and the README tells you to open `http://localhost:8000/docs` to check the backend is up (recommended: keeps to the approved scope).

B. Yes, add `GET /api/health` returning `{"status":"ok"}`.

X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifacts?

- Looks correct
- Request changes

[Answer]: Looks correct
