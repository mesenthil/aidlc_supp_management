# Architecture Decisions: Supplier Management MVP

## Sources

- (requirements) NFR6, NFR7, FR1.6.
- (team-practices) Code Style: separate routes, logic and data access.
- [Q1] to [Q4] answers in `domain-design-questions.md`.

## ADR-001: Split the backend into API, service and repository

- **Context** — The team requires routes, business logic and data access to be separate (NFR7), and storage may later change from memory.
- **Decision** — Three components: `SupplierApi`, `SupplierService`, `SupplierRepository`. [Q1]
- **Consequences** — Clear responsibilities and easy testing of rules without HTTP; a little more code than one module.
- **Alternatives Rejected** — One combined backend component (breaks the separation rule); API plus combined service and repository (mixes rules with storage).

## ADR-002: One Angular feature component for suppliers

- **Context** — The UI is a single feature with a list and one combined detail/edit/add page; the team organises Angular code by feature.
- **Decision** — One `SupplierFeature` including its API calls. [Q2] Internal splitting into screens and a service is a design detail for later stages.
- **Consequences** — Minimal structure for an MVP; the feature may grow large, but it can be split inside the feature without changing other components.
- **Alternatives Rejected** — Separate components for list, forms, view and dialog plus API client (more structure than the MVP needs now).

## ADR-003: The service owns the unique company-name rule

- **Context** — Company names must be unique, case-insensitive after trimming, on add and edit (FR1.6).
- **Decision** — `SupplierService` enforces it using a repository lookup by normalised name. [Q3]
- **Consequences** — Business rule stays out of storage; check-then-write is not atomic, which is acceptable for one local demo user.
- **Alternatives Rejected** — Repository refuses duplicates (mixes rules into storage).

## ADR-004: The repository owns the Supplier entity

- **Context** — Every entity needs exactly one owner.
- **Decision** — `SupplierRepository` owns the Supplier entity and its ID generation; the service applies the rules, and the frontend keeps display copies only. [Q4]
- **Consequences** — Single clear owner; the service must go through the repository for all changes.
- **Alternatives Rejected** — Service owns the entity with the repository as a dictionary (blurs the ownership line).
