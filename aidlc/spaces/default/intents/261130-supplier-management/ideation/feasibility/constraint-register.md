# Constraint Register: Supplier Management MVP

Upstream: `intent-capture/intent-statement.md` (intent-statement).

## Technical Constraints

| ID | Constraint | Source |
|---|---|---|
| C-01 | Angular with TypeScript frontend | Project rules (Technology) |
| C-02 | Python with FastAPI backend | Project rules (Technology) |
| C-03 | REST and JSON between frontend and backend | Project rules (Technology) |
| C-04 | In-memory supplier data; data is lost on backend restart and the README says so | Project rules; intent Q4 |
| C-05 | Runs locally with no AWS credentials or paid services; target is a local VDI | Project rules; feasibility Q5 |
| C-06 | No hard-coded supplier records as the main data source | Project rules (Compatibility) |

## Organizational Constraints

| ID | Constraint | Source |
|---|---|---|
| C-07 | No budget, timeline or organizational blockers were reported | Feasibility Q4 |
| C-08 | No approvals are needed beyond the workflow's own gates (assumption from intent Q13) | Intent statement |

## Regulatory Constraints

| ID | Constraint | Source |
|---|---|---|
| C-09 | None identified; sample data only | Feasibility Q2 |

## Scope Constraints

| ID | Constraint | Source |
|---|---|---|
| C-10 | No authentication or authorization, no persistent database, no external integrations, no deployment or cloud infrastructure, no secrets in source control | Project rules (Scope boundaries) |
| C-11 | No capability outside the approved MVP without confirmation | Project rules (Scope boundaries) |
