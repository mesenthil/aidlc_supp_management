# Intent Backlog: Supplier Management MVP

Upstream: `intent-capture/intent-statement.md` (intent-statement), `feasibility/feasibility-assessment.md` (feasibility-assessment), `feasibility/constraint-register.md` (constraint-register).

Prioritisation: MoSCoW. Delivered as one slice. [Q3]

| ID | Capability | Priority | Depends on | Source |
|---|---|---|---|---|
| B-01 | Supplier record with required-field and email validation, duplicate company-name rejection | Must | none | [Q1] (intent-statement) |
| B-02 | Add a supplier (default status Pending) | Must | B-01 | [Q1] |
| B-03 | List suppliers in a table, with loading and empty states | Must | B-01 | [Q1] |
| B-04 | View supplier details | Must | B-03 | [Q1] |
| B-05 | Edit supplier details | Must | B-04 | [Q1] |
| B-06 | Delete a supplier after explicit confirmation | Must | B-04 | [Q1] |
| B-07 | Search suppliers (company name, contact name, email, category) | Must | B-03 | [Q1] |
| B-08 | Filter suppliers by status | Must | B-03 | [Q1] |
| B-09 | Success and failure messages for every operation | Must | B-02 | [Q1] |
| B-10 | README with local start commands and the data-reset note; automated tests | Must | all above | [Q1] (constraint-register C-04) |

## Not in this version (Won't)

- Export/import, audit history, bulk actions, file attachments. [Q2]

## Ideas for later releases

- Real database storage, sign-in and roles, export, pagination, audit history. [Q5]

## Assumptions & Open Questions

None.
