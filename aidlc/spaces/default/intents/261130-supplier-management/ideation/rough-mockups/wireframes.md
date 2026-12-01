# Wireframes: Supplier Management MVP

Upstream: `intent-capture/intent-statement.md` (intent-statement), `scope-definition/scope-document.md` (scope-document), `scope-definition/intent-backlog.md` (intent-backlog).

Style: plain and clean, no brand guidelines. [Q4] Desktop browsers only. [Q5] Accessibility basics: keyboard-usable, labelled fields, readable contrast. [Q6]

## Information Architecture

- Supplier List (home)
- Supplier Detail/Edit (one page used to view, edit and add a supplier) [Q1]

## Screen 1: Supplier List

```
+--------------------------------------------------------------------+
| Supplier Management                                   [+ Add supplier] |
+--------------------------------------------------------------------+
| [ Success / failure banner appears here ]                          |
+--------------------------------------------------------------------+
| Search: [______________]   Status: [All v]                         |
+--------------------------------------------------------------------+
| Company name | Contact name | Email          | Category | Status | Actions |
|--------------+--------------+----------------+----------+--------+---------|
| Acme Ltd     | Jo Smith     | jo@acme.test   | Parts    | Active | View Delete |
| Beta Corp    | Ann Lee      | ann@beta.test  | Services | Pending| View Delete |
+--------------------------------------------------------------------+
```

- Table columns: company name, contact name, email, category, status. [Q2]
- Search box and status filter sit above the table. [Q2] (scope-document)
- States: loading (a "Loading suppliers..." message), empty ("No suppliers yet. Add your first supplier."), no matches ("No suppliers match your search"), and failure (a banner with a retry choice). (scope-document)
- Delete opens a confirmation dialog naming the supplier, with Cancel and Delete. A banner then reports success or failure. [Q3] (intent-statement)
- Accessibility: h1 "Supplier Management"; landmarks header and main; keyboard entry at the search box. [Q6]

## Screen 2: Supplier Detail / Edit (also used to add)

```
+--------------------------------------------------------------------+
| < Back to list                                                     |
| Supplier: Acme Ltd                                  [Edit] [Delete] |
+--------------------------------------------------------------------+
| [ Success / failure banner appears here ]                          |
| Company name * [______________]   Contact name [______________]    |
| Email *        [______________]   Phone        [______________]    |
| Address        [______________]   Category     [______________]    |
| Status         [Pending v]                                         |
| Supplier ID: S-0001   Created: ...   Last updated: ...            |
|                                         [Cancel]  [Save]           |
+--------------------------------------------------------------------+
```

- View mode shows the values read-only; Edit makes the fields editable; Add opens the same page empty with status Pending. [Q1] (intent-statement)
- Required fields are marked * (company name, email). Error messages appear next to the field: required, email format, and duplicate company name. (intent-statement)
- ID and the two timestamps are shown read-only and never editable. (intent-statement)
- Delete here also uses the confirmation dialog, then returns to the list. [Q3]
- Accessibility: h1 with the supplier name (or "Add supplier"); landmarks header and main; keyboard entry at the first field; every field has a visible label. [Q6]

## Assumptions & Open Questions

None.
