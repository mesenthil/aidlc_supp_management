# Components: Supplier Management MVP

Upstream: `inception/requirements-analysis/requirements.md` (requirements), `inception/user-stories/stories.md` (stories), `inception/practices-discovery/team-practices.md` (team-practices).

## Sources

- (requirements) FR1-FR16 and NFR1-NFR9.
- (stories) US1.1-US5.1.
- (team-practices) Separate routes, logic and data access; Angular by feature.
- [Q1] Answer A: three backend components.
- [Q2] Answer B: one frontend feature component.
- [Q3] Answer A: `SupplierService` owns the unique-name rule.
- [Q4] Answer A: `SupplierRepository` owns the Supplier entity's storage.

## Component Catalogue

```yaml
components:
  - name: SupplierFeature
    summary: The Angular supplier feature - list, search, filter, combined view/edit/add page, delete dialog and calls to the backend API.
    behaviour: >
      Shows the supplier table (sorted as returned by the API), search on button press, status filter applied immediately,
      loading, empty, no-matches, success and failure states with Retry, "Supplier not found" with a link back, field-level
      validation messages from the API, and the delete confirmation dialog. Holds only display copies of suppliers; no
      hard-coded supplier data. Routes: /suppliers, /suppliers/new, /suppliers/:id.
    responsibilities:
      - Render all screens and states from the approved mockups
      - Send all supplier operations to the REST API
      - Show API validation errors next to fields
    depends_on:
      - component: SupplierApi
        interaction: list, search, filter, create, read, update and delete suppliers over REST/JSON
        style: sync
    dependents: []
    external_dependencies: []
    entities: []
  - name: SupplierApi
    summary: FastAPI routes, explicit request/response schemas and the consistent error response shape.
    behaviour: >
      Exposes supplier endpoints, validates the shape and field limits of requests via schemas, maps service outcomes
      (validation failure, duplicate name, not found) to HTTP statuses and one consistent error body with field-level
      details. Contains no business rules and no storage access.
    responsibilities:
      - HTTP routing and status codes
      - Request and response schemas
      - Consistent error responses
    depends_on:
      - component: SupplierService
        interaction: delegates every supplier operation
        style: sync
    dependents:
      - component: SupplierFeature
        interaction: called for all supplier data
    external_dependencies: []
    entities: []
  - name: SupplierService
    summary: Business rules for suppliers.
    behaviour: >
      Trims text fields, treats a blank company name as empty, enforces required fields (company name, email), email
      format and maximum lengths, defaults status to Pending, enforces the case-insensitive unique company name on add
      and edit (a supplier may keep its own name), sets created and last-updated times, and performs search
      (company name, contact name, email, category; case-insensitive contains), status filtering and sorting by company
      name A to Z.
    responsibilities:
      - Validation and normalisation
      - Unique company-name rule
      - Timestamps and status default
      - Search, filter and sort
    depends_on:
      - component: SupplierRepository
        interaction: reads and writes supplier records
        style: sync
    dependents:
      - component: SupplierApi
        interaction: delegates supplier operations
    external_dependencies: []
    entities: []
  - name: SupplierRepository
    summary: In-memory store of supplier records.
    behaviour: >
      Holds suppliers in memory, generates the supplier ID, and offers create, get, list, replace, delete and lookup by
      normalised company name. Starts empty; data is lost when the backend restarts. Applies no business rules.
    responsibilities:
      - Store and retrieve supplier records
      - Generate supplier IDs
    depends_on: []
    dependents:
      - component: SupplierService
        interaction: persists and reads suppliers
    external_dependencies:
      - name: In-process memory (Python dict)
        kind: other
        purpose: Holds records for the life of the backend process
    entities:
      - name: Supplier
        identifier: id
        attributes: [id, companyName, contactName, email, phone, address, category, status, createdAt, updatedAt]
```

## Component Diagram

```mermaid
graph LR
  SupplierFeature -->|REST/JSON| SupplierApi
  SupplierApi -->|delegates| SupplierService
  SupplierService -->|reads/writes| SupplierRepository
```

Text fallback: SupplierFeature -> SupplierApi -> SupplierService -> SupplierRepository.

## Component Summary

| Component | Purpose | Depends On | Dependents | Entities Owned |
|---|---|---|---|---|
| SupplierFeature | Angular screens and states | SupplierApi | none | none |
| SupplierApi | REST routes, schemas, error shape | SupplierService | SupplierFeature | none |
| SupplierService | Business rules, search, filter, sort | SupplierRepository | SupplierApi | none |
| SupplierRepository | In-memory storage | none | SupplierService | Supplier |

## Entity Ownership

| Entity | Owning Component | Identifier | Attributes | References |
|---|---|---|---|---|
| Supplier | SupplierRepository | id | id, companyName, contactName, email, phone, address, category, status, createdAt, updatedAt | none |

## External Dependencies

| Component | Dependency | Kind | Purpose |
|---|---|---|---|
| SupplierRepository | In-process memory (Python dict) | other | Holds records for the life of the process |

## Rationale

| Component | Why it is a separate building block |
|---|---|
| SupplierFeature | Distinct concern (presentation) and distinct runtime (browser); changes with UX. |
| SupplierApi | Distinct concern (HTTP contract); changes when the API shape changes. |
| SupplierService | Distinct concern (business rules); changes when rules change. |
| SupplierRepository | Distinct data ownership; the only part that changes if storage is later replaced. |

Alternatives Rejected: a single backend component (breaks the team's separation rule) and splitting the frontend into list, form and dialog components (more structure than an MVP of one feature needs; can be split inside the feature later). See `decisions.md`.

## Assumptions & Open Questions

None.
