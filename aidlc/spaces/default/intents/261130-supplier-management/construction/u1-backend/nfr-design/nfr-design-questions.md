# NFR Design Questions: u1-backend

These settle the two open points the reviewer raised on the NFR requirements.

## Question 1: Network binding (NFR9.4, NFR2.4)

How should the backend be bound to localhost only?

A. Add `--host 127.0.0.1` to the documented start command: `uvicorn app.main:app --reload --host 127.0.0.1 --port 8000`.
B. Rely on Uvicorn's default host and add nothing.
X. Other (please specify)

[Answer]: A

## Question 2: Error code for unsupported methods (NFR6.2)

What error code should a 405 response carry?

A. `method_not_allowed` with HTTP 405, in the standard error body.
B. Map it to a 400 `validation_error`.
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifacts?

- Looks correct
- Request changes

[Answer]: Looks correct
