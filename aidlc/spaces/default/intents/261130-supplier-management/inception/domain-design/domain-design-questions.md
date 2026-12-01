# Domain Design Questions

Please answer each question by writing the option letter after `[Answer]:`.

## Q1. How should the backend be split into building blocks?

The team rules require routes, business logic and data access to be separate.

A. Three components: `SupplierApi` (routes, request/response schemas, error shape), `SupplierService` (validation, trimming, duplicate check, timestamps, search/filter/sort), `SupplierRepository` (in-memory store). Recommended: matches the team rule directly and lets the store be swapped later.
B. One `SupplierBackend` component holding all three concerns. Simpler, but breaks the separation rule.
C. Two components: API plus a combined service and repository.
X. Other (please specify)

[Answer]:A

## Q2. How should the Angular frontend be split?

A. Three components: `SupplierListFeature` (table, search, status filter, states), `SupplierDetailFeature` (the combined view/edit/add page and delete dialog), and `SupplierApiClient` (the only place that calls the backend). Recommended: matches the approved screens and keeps HTTP in one service.
B. One `SupplierFeature` containing everything.
C. Separate components for the list, add form, edit form, view page and delete dialog, plus the API client.
X. Other (please specify)

[Answer]:B

## Q3. Which component owns the unique company-name rule?

A. `SupplierService` (business rule; the repository only offers a lookup by normalized name). Recommended.
B. `SupplierRepository` (the store refuses duplicates).
X. Other (please specify)

[Answer]:A

## Q4. Who owns the Supplier entity?

A. `SupplierRepository` owns storage of the Supplier entity; the rules around it belong to `SupplierService`. Frontend components hold only display copies. Recommended: one owner, simple ownership.
B. `SupplierService` owns the entity and the repository is only a dictionary.
X. Other (please specify)

[Answer]:A

## Consolidated Summary Confirmation

- Looks correct
- Request changes

[Answer]: Looks correct