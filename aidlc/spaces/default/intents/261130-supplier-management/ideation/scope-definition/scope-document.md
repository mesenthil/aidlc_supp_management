# Scope Document: Supplier Management MVP

Upstream: `intent-capture/intent-statement.md` (intent-statement), `feasibility/feasibility-assessment.md` (feasibility-assessment), `feasibility/constraint-register.md` (constraint-register).

## In Scope (MVP)

- List suppliers in a table. [Q1]
- Search suppliers by company name, contact name, email and category. [Q1] (intent-statement)
- Filter suppliers by status (Pending, Active, Inactive). [Q1]
- Add a supplier. New suppliers default to Pending. [Q1] (intent-statement)
- View supplier details. [Q1]
- Edit supplier details. [Q1]
- Delete a supplier permanently, after an explicit confirmation. [Q1] (intent-statement)
- Validate required fields (company name, email), validate email format, and reject duplicate company names; show useful error messages. [Q1] (intent-statement)
- Show loading, empty, success and failure states. [Q1]
- Supplier details: ID, company name, contact name, email, phone, address, category, status, created and last-updated times. [Q1] (intent-statement)
- Data is kept in memory and is lost when the backend restarts; the README says so. [Q1] (constraint-register C-04)
- Documented local start commands and automated tests for the main operations and important screen behaviour. [Q1] (intent-statement)

## Out of Scope (this version)

- Export and import of supplier data. [Q2]
- Audit history of changes. [Q2]
- Bulk actions. [Q2]
- File attachments. [Q2]
- Sign-in or user roles, a persistent database, external integrations, deployment or cloud infrastructure. [Q2] (constraint-register C-10)
- Any capability outside this list without the person's confirmation. (constraint-register C-11)

## Future-Release Ideas (not part of the MVP)

- Real database storage. [Q5]
- Sign-in and roles. [Q5]
- Export. [Q5]
- Pagination. [Q5]
- Audit history. [Q5]

## Sequencing and Dates

- All MVP capabilities are delivered as one slice. [Q3]
- No capability has a hard deadline. [Q4] (feasibility-assessment)

## Value Stream

1. A user opens the supplier list and sees all suppliers, or a clear empty state.
2. The user searches or filters to find a supplier.
3. The user views, adds, edits or deletes a supplier, and sees a clear success or failure message.
4. The user restarts the app and starts again with no suppliers, as documented.

## Assumptions & Open Questions

None.
