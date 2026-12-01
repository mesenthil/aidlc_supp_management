# Contract Summary: Supplier API

Upstream: `inception/units-generation/unit-of-work.md` (unit-of-work), `inception/units-generation/unit-of-work-dependency.md` (unit-of-work-dependency), `inception/domain-design/components.md` (components), `inception/requirements-analysis/requirements.md` (requirements).

## Sources

- (unit-of-work) U1 `u1-backend` (service) and U2 `u2-frontend` (ui).
- (unit-of-work-dependency) One edge: `u2-frontend` -> `u1-backend`, REST/JSON over HTTP.
- (components) Supplier entity attributes: id, companyName, contactName, email, phone, address, category, status, createdAt, updatedAt.
- (requirements) FR1-FR13, NFR6 (field limits, validation, search, filter, sort, error shape).
- [Q1] Answer A: path `/api/suppliers`, no version in the path.
- [Q2] Answer A: camelCase fields, ISO 8601 UTC timestamps, string `id`.
- [Q3] Answer A: one list endpoint with `search` and `status` query parameters, plain array response.
- [Q4] Answer A: one error body; statuses 400, 404, 409, 500; create 201, delete 204.

## Contracts

| # | Provider Unit | Consumer | Mechanism | Owner |
|---|---|---|---|---|
| C1 | U1 u1-backend | U2 u2-frontend | Synchronous REST/JSON over HTTP | U1 u1-backend |

There is no public or external API: only the frontend calls the backend, both on the local machine.

## C1: Supplier REST API (U1 -> U2)

Local addresses: backend `http://localhost:8000`, frontend `http://localhost:4200`. The frontend reaches the API through the Angular dev proxy (or CORS allowing `http://localhost:4200`); Functional Design settles which.

```yaml
openapi: 3.0.3
info:
  title: Supplier API
  version: "1.0.0"
paths:
  /api/suppliers:
    get:
      summary: List suppliers, optionally searched and filtered
      parameters:
        - name: search
          in: query
          required: false
          description: Case-insensitive contains match on companyName, contactName, email and category. Trimmed; blank means no search.
          schema: { type: string }
        - name: status
          in: query
          required: false
          description: Omitted means all statuses.
          schema: { type: string, enum: [Pending, Active, Inactive] }
      responses:
        "200":
          description: Matching suppliers sorted by companyName A to Z (case-insensitive). An empty array when none.
          content:
            application/json:
              schema: { type: array, items: { $ref: "#/components/schemas/Supplier" } }
        "400": { $ref: "#/components/responses/ValidationError" }
        "500": { $ref: "#/components/responses/UnexpectedError" }
    post:
      summary: Create a supplier
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: "#/components/schemas/SupplierInput" }
      responses:
        "201":
          description: Created. The status defaults to Pending when omitted.
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Supplier" }
        "400": { $ref: "#/components/responses/ValidationError" }
        "409": { $ref: "#/components/responses/DuplicateName" }
        "500": { $ref: "#/components/responses/UnexpectedError" }
  /api/suppliers/{id}:
    parameters:
      - name: id
        in: path
        required: true
        schema: { type: string }
    get:
      summary: Get one supplier
      responses:
        "200":
          description: The supplier.
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Supplier" }
        "404": { $ref: "#/components/responses/NotFound" }
        "500": { $ref: "#/components/responses/UnexpectedError" }
    put:
      summary: Replace a supplier's editable fields
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: "#/components/schemas/SupplierInput" }
      responses:
        "200":
          description: Updated. updatedAt changes; id and createdAt do not.
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Supplier" }
        "400": { $ref: "#/components/responses/ValidationError" }
        "404": { $ref: "#/components/responses/NotFound" }
        "409": { $ref: "#/components/responses/DuplicateName" }
        "500": { $ref: "#/components/responses/UnexpectedError" }
    delete:
      summary: Delete a supplier permanently
      responses:
        "204": { description: Deleted. No body. }
        "404": { $ref: "#/components/responses/NotFound" }
        "500": { $ref: "#/components/responses/UnexpectedError" }
components:
  schemas:
    SupplierInput:
      type: object
      required: [companyName, email]
      properties:
        companyName: { type: string, maxLength: 100, description: Trimmed; must not be blank; unique case-insensitively. }
        contactName: { type: string, maxLength: 100 }
        email: { type: string, maxLength: 254, description: Trimmed; must be a valid email. }
        phone: { type: string, maxLength: 20, description: No format check. }
        address: { type: string, maxLength: 300 }
        category: { type: string, maxLength: 50 }
        status: { type: string, enum: [Pending, Active, Inactive], description: "On create, defaults to Pending when omitted. On update, an omitted status keeps the current value." }
    Supplier:
      type: object
      required: [id, companyName, contactName, email, phone, address, category, status, createdAt, updatedAt]
      properties:
        id: { type: string, description: Generated by the backend. }
        companyName: { type: string }
        contactName: { type: string }
        email: { type: string }
        phone: { type: string }
        address: { type: string }
        category: { type: string }
        status: { type: string, enum: [Pending, Active, Inactive] }
        createdAt: { type: string, format: date-time, description: "ISO 8601 UTC, e.g. 2026-01-31T10:15:00Z" }
        updatedAt: { type: string, format: date-time, description: ISO 8601 UTC }
    Error:
      type: object
      required: [error]
      properties:
        error:
          type: object
          required: [code, message]
          properties:
            code: { type: string, enum: [validation_error, duplicate_name, not_found, internal_error] }
            message: { type: string }
            fields:
              type: array
              description: Present for validation_error and duplicate_name.
              items:
                type: object
                required: [field, message]
                properties:
                  field: { type: string, description: "A SupplierInput property name, e.g. email." }
                  message: { type: string }
  responses:
    ValidationError:
      description: A field is missing, too long, or malformed.
      content:
        application/json:
          schema: { $ref: "#/components/schemas/Error" }
    DuplicateName:
      description: Another supplier already has this company name; fields names companyName.
      content:
        application/json:
          schema: { $ref: "#/components/schemas/Error" }
    NotFound:
      description: No supplier with this id.
      content:
        application/json:
          schema: { $ref: "#/components/schemas/Error" }
    UnexpectedError:
      description: Unexpected failure.
      content:
        application/json:
          schema: { $ref: "#/components/schemas/Error" }
```

### Behaviour at the boundary

- **Failure and timeouts:** the frontend treats a network failure, a timeout or a 500 as "cannot reach the backend" and shows the failure message with Retry. A 404 on a single supplier shows "Supplier not found" with a link back. A 400 or 409 shows each `fields` message next to its field.
- **Retries:** the frontend never retries on its own; only the user's Retry action repeats a request. No idempotency keys are needed.
- **Ordering:** the backend sorts the list; the frontend shows it as received.
- **Unknown fields:** the frontend ignores response fields it does not know.
- **Optional fields:** a supplier's unset optional text fields (contactName, phone, address, category) are always returned as empty strings `""`, never null or omitted. On update (PUT), an omitted optional text field becomes empty (the request replaces the editable fields), except `status`, which keeps its current value when omitted.
- **General 400:** `fields` may be absent or empty on a 400 (for example malformed JSON or an invalid `status` query value); the frontend then shows `message` as a general banner.
- **Validation mapping:** the backend returns the 400 `validation_error` body for every validation failure, including malformed JSON, wrong types and an invalid `status` query value; FastAPI's default 422 body is never exposed.

## Contract Ownership Rules

- U1 `u1-backend` owns the spec. It is this document's C1 block until the backend's generated OpenAPI is available in Code Generation, which must match it.
- There is no version in the path. A breaking change (removing or renaming a field, changing a status code or an enum value) is agreed between U1 and U2 in this repository and changed in both units together.
- Additive changes (a new optional field, a new optional query parameter) are safe because the frontend ignores unknown fields.

## Assumptions & Open Questions

| Contract | Question | Blocks |
|---|---|---|
| C1 | Dev proxy or CORS for the frontend to reach the backend? Owned by U2; decided in Functional Design. If CORS is chosen, U1 allows only `http://localhost:4200`. | U2 |
