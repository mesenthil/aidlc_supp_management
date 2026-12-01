# Logical Components: u1-backend

Upstream: `construction/u1-backend/nfr-requirements/tech-stack-decisions.md` (tech-stack-decisions), `construction/u1-backend/functional-design/functional-spec.md` (functional-spec).

## Sources

- (requirements) NFR7.1, NFR3.5, NFR9.4.

## Component Inventory

| Component | Path | Responsibility | NFR patterns applied |
|---|---|---|---|
| App entry | `backend/app/main.py` | Creates the FastAPI app, registers routers and exception handlers. | D-R4, D-R5, D-S4 |
| API routes | `backend/app/api/` | HTTP routes for `/api/suppliers`; maps requests to service calls. | D-P2 |
| Schemas | `backend/app/schemas/` | Pydantic request, response and error models. | D-S3, D-R3, D-R6 |
| Service | `backend/app/services/` | Business rules: trimming, email, uniqueness, status, search. | D-S3 |
| Repository | `backend/app/repositories/` | In-memory dict store and id counter. | D-P1, D-R1, D-C3 |
| Errors | `backend/app/errors.py` | Domain exception and error-body helpers. | D-R3 |

## Failure Domains

There is one process and one failure domain. A crash or restart loses all data (D-R1). A handler failure affects only that request, because the catch-all returns a 500 and the process continues.

## Blast Radius

A bad request changes nothing. The repository is only written after validation passes.

## Assumptions & Open Questions

None.
