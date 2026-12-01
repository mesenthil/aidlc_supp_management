# Feasibility Assessment: Supplier Management MVP

Upstream: `intent-capture/intent-statement.md` (intent-statement).

## Summary

The prototype is feasible. It is a standalone web application with no integrations, no regulatory obligations, no budget or timeline constraints, and a team comfortable with the chosen technologies (feasibility Q1-Q4). Project rules fix the stack: Angular/TypeScript frontend, Python/FastAPI backend, REST/JSON, in-memory storage, and local execution without AWS credentials or paid services.

## Technical Viability

| Area | Assessment | Basis |
|---|---|---|
| Supplier create, view, edit, delete, search, status filter | Viable with the chosen stack | Intent statement scope; project rules (Technology) |
| Duplicate company name rejection, email validation | Viable; needs consistent checking on the server, with clear messages shown in the UI | Intent statement (Q6, Q7) |
| In-memory storage | Viable; data is lost on backend restart, which must be stated in the README | Intent statement (Q4); project rules (Compatibility) |
| Local run | Viable; runs on the person's machine or a local VDI | Feasibility Q5 |
| Team skills | Comfortable with both technologies | Feasibility Q3 |

## Risk Analysis

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| The original request said "stored in db" but in-memory storage was confirmed; the person may expect saved data | Low | Medium | Confirmed in intent Q4; README and UI wording state that data resets on restart |
| The local VDI may lack the needed Node.js and Python versions or block package downloads (hypothesis, not confirmed) | Medium | Medium | Confirm the versions and package access in the VDI before construction |
| First-version exclusions beyond project rules are undefined (intent Q12) | Medium | Low | Confirm exclusions at Scope Definition |

## Assumptions

- Hypothesis: the VDI permits installing Node.js, Python and their packages. This is not confirmed.
- Sample data only is used, so no data-protection obligations arise (feasibility Q2).

## Recommendation

Proceed to Scope Definition. No blocker was found.
