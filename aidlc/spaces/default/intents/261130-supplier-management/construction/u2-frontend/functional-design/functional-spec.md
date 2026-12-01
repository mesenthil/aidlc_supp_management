# Functional Specification: u2-frontend

Upstream: `inception/units-generation/unit-of-work.md` (unit-of-work), `inception/user-stories/stories.md` (stories), `inception/requirements-analysis/requirements.md` (requirements), `inception/domain-design/components.md` (components), `inception/contract-design/contract-summary.md` (contract-summary), `inception/refined-mockups/interaction-spec.md` (interaction-spec).

## Sources

- (unit-of-work) U2 `u2-frontend`, kind `ui`, component SupplierFeature, routes `/suppliers`, `/suppliers/new`, `/suppliers/:id`.
- (stories) US1.1 to US5.1 as assigned to U2 by the story map.
- (contract-summary) C1 Supplier REST API; error shape, status codes, field limits.
- (interaction-spec) Screens, interaction rules and keyboard behaviour approved in Refined Mockups.
- (components) SupplierFeature holds display copies only; no hard-coded supplier data.
- [Q-u1-FD3] Answer A (recorded in u1-backend Functional Design): the Angular dev proxy forwards `/api` to `http://localhost:8000`; no CORS.
- [assumption] No new questions were needed: the stories, contract and approved interaction spec settle the behaviour of this Unit. The standing instruction to use recommended answers applies to anything left open.

## Scope

U2 is the Angular frontend. It renders the list, the combined view/edit/add page and the delete dialog, and calls the C1 API for every supplier operation. It has no entity or rules files: the business rules live in U1 and the frontend only mirrors the required-field and email-shape checks for fast feedback. The backend is authoritative; its field messages always win.

## Workflows

### W1 List suppliers (US1.1, US3.1, US3.2)

1. User opens `/suppliers` (also the redirect target of `/`).
2. The page shows the loading indicator and requests `GET /api/suppliers` with the last submitted search text and selected status (both empty on first open).
3. On 200 with rows: show the table in the order received with columns company name, contact name, email, category, status, last updated, and Delete and View actions. No pagination.
4. On 200 with an empty array and no search text and status All: show the empty state with an Add supplier action.
5. On 200 with an empty array and a search text or a status: show the "no matches" state.
6. On a network failure, timeout or 500: show the failure state with Retry. Retry repeats step 2 only when the user presses it.

### W2 Search and filter (US2.1, US2.2)

1. Typing in the search box changes nothing. Pressing Search, or Enter in the box, stores the trimmed text as the submitted search and runs W1.
2. Choosing a status stores it and runs W1 at once using the last submitted search text, not unsubmitted typing.
3. Status All sends no `status` parameter. A blank search sends no `search` parameter.

### W3 View a supplier (US1.4)

1. User selects a row or View. The app routes to `/suppliers/:id` and requests `GET /api/suppliers/{id}` with the loading indicator.
2. On 200: show all ten fields read-only (id, company name, contact name, email, phone, address, category, status, created, last updated) with Edit and Delete actions.
3. On 404: show "Supplier not found" with a link to the list.
4. On other failures: show the failure state with Retry.

### W4 Add a supplier (US1.2, US1.3)

1. User chooses Add supplier and the app routes to `/suppliers/new` with an empty form, status preset to Pending, no country field.
2. Save runs the client checks (company name not blank, email not blank, email shape, maximum lengths). Failures show messages next to the fields and nothing is sent; focus moves to the first invalid field.
3. When the checks pass, trim all text fields, disable Save and Cancel, and send `POST /api/suppliers`.
4. On 201: route to `/suppliers/:id` of the new supplier in view mode with a success banner.
5. On 400 or 409: stay on the form, keep the input, show each `fields` message next to its field, and focus the first invalid field. With no `fields`, show `message` as a failure banner.
6. On network failure, timeout or 500: stay on the form, keep the input and show a failure banner.
7. Cancel returns to the list without asking.

### W5 Edit a supplier (US1.5, US1.3)

1. From the view page the user chooses Edit. The same page switches to a form filled with the current values.
2. Save follows W4 steps 2 and 3 with `PUT /api/suppliers/{id}`; the current status is always sent.
3. On 200: return to view mode with the new values and a success banner.
4. On 400 or 409: as W4 step 5 (duplicate name on the company name field; keeping its own name is not a duplicate, which the backend decides).
5. On 404: show "Supplier not found" with a link to the list.
6. Cancel returns to view mode and discards changes without asking.

### W6 Delete a supplier (US1.6)

1. From the list or the view page the user chooses Delete. A modal dialog names the supplier and offers Confirm and Cancel.
2. Cancel or Escape closes the dialog, leaves the supplier unchanged and returns focus to the control that opened it.
3. Confirm disables both buttons and sends `DELETE /api/suppliers/{id}`.
4. On 204: close the dialog, route to the list and show a success banner. The supplier no longer appears.
5. On 404: close the dialog and show "Supplier not found" with a link to the list.
6. On other failures: keep the dialog closed, stay where the user was and show a failure banner with the reason.

## Screen State Machine

```mermaid
stateDiagram-v2
  [*] --> ListLoading
  ListLoading --> ListRows: 200 with rows
  ListLoading --> ListEmpty: 200 empty, no filter
  ListLoading --> ListNoMatches: 200 empty, search or status set
  ListLoading --> ListFailed: network error or 500
  ListFailed --> ListLoading: Retry
  ListRows --> ListLoading: Search or status change
  ListRows --> SupplierView: select row
  ListRows --> DeleteDialog: Delete
  ListEmpty --> SupplierAdd: Add supplier
  SupplierAdd --> SupplierView: 201
  SupplierAdd --> ListLoading: Cancel
  SupplierView --> SupplierEdit: Edit
  SupplierEdit --> SupplierView: 200 or Cancel
  SupplierView --> DeleteDialog: Delete
  DeleteDialog --> ListLoading: 204
  DeleteDialog --> SupplierView: Cancel
  SupplierView --> NotFound: 404
```

Text fallback: the list loads into rows, empty, no matches or failed; a row opens the supplier page, which switches between view and edit; add saves into the view page; delete confirms through a dialog and returns to the list; a 404 anywhere on a single supplier shows "Supplier not found".

## Client-Side Validation (mirror of backend rules)

| Field | Required | Max length | Extra |
|---|---|---|---|
| companyName | yes, after trimming | 100 | blank-only counts as empty |
| contactName | no | 100 | none |
| email | yes, after trimming | 254 | one `@`, text before it, a domain with a dot, no spaces |
| phone | no | 20 | no format check |
| address | no | 300 | none |
| category | no | 50 | free text |
| status | always set | n/a | Pending, Active or Inactive |

Duplicate company name is only ever decided by the backend (409). The UI never claims a name is free before saving.

## Messages

| Situation | Text pattern |
|---|---|
| Created, updated, deleted | "Supplier created.", "Supplier updated.", "Supplier deleted." (success banner, dismissible, replaced by the next banner) |
| Required empty | "Company name is required." / "Email is required." |
| Invalid email | "Enter a valid email address." |
| Too long | "<Field> must be <n> characters or fewer." |
| Backend field error | the backend's `message` text next to its field |
| Cannot reach backend | "Cannot reach the backend. Check that it is running, then try again." with Retry |
| Not found | "Supplier not found." with a link "Back to suppliers" |

## Rules Summary

Because U2 writes no `rules.md`, the behavioural rules it answers for are identified here and in `frontend-components.md`:

- Show data only from the API; no hard-coded suppliers.
- Send Search only on the Search action; send status filter changes at once.
- Disable submitting controls while a request is in flight; no automatic retries.
- Keep user input after any failed save.
- A single-supplier 404 always shows "Supplier not found" with a link back.

## Assumptions & Open Questions

None.
