# Business Rules: u1-backend

Upstream: `inception/units-generation/unit-of-work.md` (unit-of-work), `inception/requirements-analysis/requirements.md` (requirements), `inception/user-stories/stories.md` (stories), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (requirements) FR1-FR5, FR14, NFR1, NFR3, NFR6, NFR7.
- (contract-summary) Status codes, error shape, PUT semantics.
- [Q2] Answer A: simple built-in email check.
- [Q3] Answer A: dev proxy, no CORS on the backend.
- [Q5] Answer B: no locking.

```yaml
rules:
  - id: BR1.1
    statement: "Company name and email are required."
    category: validation
    applies_to: Supplier create and update
    trigger: "Save request"
    logic: "IF the trimmed companyName or email is empty or missing THEN reject."
    violation: "400 validation_error with a field message for each empty required field."
    source: FR1.1
  - id: BR1.2
    statement: "All text fields are trimmed of leading and trailing spaces before any check or storage."
    category: policy
    applies_to: Supplier create and update
    trigger: "Save request"
    logic: "Trim every text field first; a company name of only spaces then counts as empty (BR1.1)."
    violation: "Not applicable."
    source: FR1.5
  - id: BR1.3
    statement: "Maximum lengths (after trim): companyName 100, contactName 100, email 254, phone 20, address 300, category 50."
    category: validation
    applies_to: Supplier create and update
    trigger: "Save request"
    logic: "IF a trimmed field is longer than its limit THEN reject."
    violation: "400 validation_error with a too-long message on that field."
    source: FR1.4
  - id: BR1.4
    statement: "Email must be a simple valid address."
    category: validation
    applies_to: Supplier create and update
    trigger: "Save request, email not empty"
    logic: "IF the email has no single @, empty text before it, a domain without a dot, empty domain parts, or any space THEN reject."
    violation: "400 validation_error with an invalid-email message on email."
    source: FR1.2
  - id: BR1.5
    statement: "Phone has no format check."
    category: validation
    applies_to: Supplier create and update
    trigger: "Save request"
    logic: "Any text up to the limit is accepted."
    violation: "Not applicable."
    source: FR1.3
  - id: BR1.6
    statement: "Company name is unique ignoring case, after trimming."
    category: constraint
    applies_to: Supplier create and update
    trigger: "Save request that passed BR1.1 to BR1.5"
    logic: "IF another supplier has an equal name when compared case-insensitively THEN reject. On update, the supplier's own record is excluded from the comparison."
    violation: "409 duplicate_name with a message on companyName."
    source: FR1.6
  - id: BR1.7
    statement: "Status is Pending, Active or Inactive; create defaults to Pending when omitted; update keeps the current status when omitted."
    category: policy
    applies_to: Supplier create and update
    trigger: "Save request"
    logic: "IF status is present and not one of the three values THEN reject; IF omitted THEN default (create) or keep (update)."
    violation: "400 validation_error with a message on status."
    source: FR1.7
  - id: BR1.8
    statement: "The backend generates id, createdAt and updatedAt; clients cannot set them."
    category: policy
    applies_to: Supplier create and update
    trigger: "Create and update"
    logic: "Create: next counter value as string, createdAt = updatedAt = now (UTC). Update: updatedAt = now; id and createdAt unchanged. Unknown request fields are ignored."
    violation: "Not applicable."
    source: FR1
  - id: BR1.9
    statement: "Optional text fields are stored and returned as empty strings, never null."
    category: policy
    applies_to: Supplier responses
    trigger: "Any response"
    logic: "On create or update, an omitted optional text field becomes \"\"."
    violation: "Not applicable."
    source: FR1.1
  - id: BR2.1
    statement: "The list is sorted by company name A to Z, ignoring case, with no pagination."
    category: policy
    applies_to: List
    trigger: "List request"
    logic: "Return every match ordered by lower-cased companyName; an empty array when none."
    violation: "Not applicable."
    source: FR2.1
  - id: BR2.2
    statement: "A new backend starts with no suppliers and no sample data."
    category: policy
    applies_to: Repository
    trigger: "Start-up"
    logic: "The collection is empty and the counter starts so the first id is \"1\"."
    violation: "Not applicable."
    source: FR14
  - id: BR3.1
    statement: "Search is a case-insensitive contains match on companyName, contactName, email and category."
    category: calculation
    applies_to: List
    trigger: "search query parameter given"
    logic: "Trim the term; IF blank THEN no search; ELSE keep suppliers where any of the four fields contains it."
    violation: "Not applicable."
    source: FR3.1
  - id: BR3.2
    statement: "The status filter combines with search."
    category: calculation
    applies_to: List
    trigger: "status query parameter given"
    logic: "Keep only suppliers with that status, in addition to the search match. Omitted means all statuses. An unknown value is rejected."
    violation: "400 validation_error (general, no field) for an unknown status value."
    source: FR4
  - id: BR4.1
    statement: "Every failure uses one error body, and FastAPI's default 422 is never exposed."
    category: policy
    applies_to: All endpoints
    trigger: "Any failure"
    logic: "Map malformed JSON, wrong types and bad query values to 400 validation_error; unknown id to 404 not_found (get, update, delete); duplicate name to 409 duplicate_name; anything unexpected to 500 internal_error with a generic message."
    violation: "Not applicable."
    source: NFR6
  - id: BR4.2
    statement: "Delete removes the supplier permanently; its name becomes available again."
    category: policy
    applies_to: Delete
    trigger: "Delete request"
    logic: "IF the id exists THEN remove it and return 204; ELSE 404."
    violation: "404 not_found."
    source: FR9
  - id: BR4.3
    statement: "No locking is used; the check for a duplicate name and the save are not atomic."
    category: policy
    applies_to: Repository
    trigger: "Concurrent writes"
    logic: "Accepted risk for a single-user local prototype; each request runs to completion in the normal way."
    violation: "Not applicable."
    source: NFR3
  - id: BR5.1
    statement: "The backend is reached through the Angular dev proxy, so it sets no CORS headers."
    category: policy
    applies_to: Backend app
    trigger: "Start-up"
    logic: "No cross-origin middleware is added."
    violation: "Not applicable."
    source: NFR2
```

## Rules Summary

| Group | Rules | Topic |
|---|---|---|
| 1 | BR1.1-BR1.9 | Field validation, uniqueness, defaults, generated fields |
| 2 | BR2.1-BR2.2 | Sort order, empty start |
| 3 | BR3.1-BR3.2 | Search and status filter |
| 4 | BR4.1-BR4.3 | Errors, delete, no locking |
| 5 | BR5.1 | No CORS |

## Assumptions & Open Questions

None.
