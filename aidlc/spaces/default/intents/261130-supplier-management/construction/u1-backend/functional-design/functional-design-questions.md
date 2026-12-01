# Functional Design Questions: u1-backend

Most backend behaviour is already settled by the requirements and the Supplier API contract. These five questions cover what is still open. Please answer each by writing the option letter after `[Answer]:`.

## Question 1

What should a supplier's backend-generated ID look like?

A. A random UUID string, for example `3f2b8c1e-...` (recommended: unique without a counter, safe to expose, matches the contract's string `id`).

B. A sequential number as a string, for example `1`, `2`, `3`.

X. Other (please specify)

[Answer]:B

## Question 2

How strictly should the email format be checked?

A. A simple built-in check: exactly one `@`, text before it, and a domain with at least one dot and no spaces. No extra package (recommended: fewer prerequisites on the VDI).

B. The `email-validator` package through Pydantic's `EmailStr`. Stricter, but it adds a dependency and rejects some addresses such as `user@localhost`.

X. Other (please specify)

[Answer]:A

## Question 3

How should the Angular app reach the backend during local development? (The contract left this to Functional Design; the choice also decides whether the backend needs cross-origin settings.)

A. The Angular dev proxy forwards `/api` calls to `http://localhost:8000`. The backend needs no CORS setup (recommended: nothing to misconfigure on the backend).

B. The backend allows cross-origin calls from `http://localhost:4200` only (CORS) and the frontend calls `http://localhost:8000` directly.

X. Other (please specify)

[Answer]:A

## Question 4

How should the backend code be laid out inside `backend/`?

A. `backend/app/` with separate modules: `api` (routes), `services` (business rules), `repositories` (in-memory store), `schemas` (request and response models), plus `main.py`; tests in `backend/tests/` (recommended: matches your layering rule).

B. A flatter layout with only `main.py`, `service.py` and `repository.py`.

X. Other (please specify)

[Answer]:A

## Question 5

How should the in-memory store behave if two requests arrive at the same moment?

A. Guard the store with a simple lock so the unique-name check and the save happen as one step (recommended: small and avoids a rare duplicate).

B. No locking; accept the tiny risk for a single-user local prototype.

X. Other (please specify)

[Answer]: B

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifacts?

- Looks correct
- Request changes

[Answer]: Looks correct
B