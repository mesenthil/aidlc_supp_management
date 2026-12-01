# User Stories

Upstream: `inception/requirements-analysis/requirements.md` (requirements), `personas.md`.

## Sources

- (requirements) FR and NFR IDs cited per story.
- [Q2] Answer: group stories by feature area.
- [Q3] Answer: core create, view, edit and delete stories are Must Have; search, filter and the loading, empty and error states are Should Have.
- (team-practices) Thin end-to-end slice first: US1.1 is the first slice.

Priority note: the scope document made every capability a MVP must-have; this stage follows the person's [Q3] answer to order delivery. The MVP boundary is decided in Delivery Planning.

## Group 1: Supplier records

### US1.1 List suppliers (Must Have)

As a Procurement Coordinator, I want to see all suppliers in a table, so that I can review them at a glance. (FR2.1, FR2.2, FR5, FR14, FR15)

- **AC1.1.1** Given no suppliers exist, when I open the list, then I see an empty state and no table rows.
- **AC1.1.2** Given suppliers exist, when I open the list, then each row shows company name, contact name, email, category, status and last-updated time, sorted by company name A to Z.
- **AC1.1.3** Given many suppliers exist, when I open the list, then all of them are shown with no pagination.
- **AC1.1.4** Given the list is shown, then its data came from the backend API request and not from hard-coded records.

Dependencies: none. This is the thin first slice (UI, API, in-memory store). INVEST: independent, valuable, small, testable.

### US1.2 Add a supplier (Must Have)

As a Procurement Coordinator, I want to add a supplier through a form, so that I can keep my records complete. (FR1.1, FR1.7, FR1.8, FR6)

- **AC1.2.1** Given I open the add form, then the status is preset to Pending and I can change it to Active or Inactive, and there is no country field.
- **AC1.2.2** Given I fill in a company name and a valid email and save, then the supplier is created with a backend-generated ID and created and last-updated times, I see a success message, and it appears in the list.
- **AC1.2.3** Given I leave company name or email empty, when I save, then nothing is created and each empty required field shows a message.
- **AC1.2.4** Given I enter free-text category, when I save, then it is stored as typed (after trimming).

Dependencies: US1.1. INVEST: independent enough, testable.

### US1.3 Validate supplier input (Must Have)

As a Procurement Coordinator, I want clear validation messages, so that I can correct mistakes quickly. (FR1.2, FR1.3, FR1.4, FR1.5, FR1.6, FR13)

- **AC1.3.1** Given an email without a valid format, when I save, then the email field shows an invalid-email message and nothing is saved.
- **AC1.3.2** Given a text field over its limit (company name 100, contact name 100, email 254, phone 20, address 300, category 50), when I save, then that field shows a too-long message.
- **AC1.3.3** Given a field has leading or trailing spaces, when I save, then it is stored trimmed; a company name of only spaces is treated as empty.
- **AC1.3.4** Given a company name that matches another supplier's name ignoring case and spaces at the ends, when I add or edit, then the save is refused with a duplicate-name message on the company name field.
- **AC1.3.5** Given I edit a supplier and keep its own company name, when I save, then it is not treated as a duplicate.
- **AC1.3.6** Given a phone value of any text up to 20 characters, when I save, then it is accepted with no format check.
- **AC1.3.7** Given the backend rejects a save, then the messages appear next to the relevant fields.

Dependencies: US1.2. INVEST: testable.

### US1.4 View supplier details (Must Have)

As a Procurement Coordinator, I want to open one supplier, so that I can see all of its details. (FR7, FR12)

- **AC1.4.1** Given I select a supplier in the list, then I see ID, company name, contact name, email, phone, address, category, status, created time and last-updated time.
- **AC1.4.2** Given the supplier no longer exists, when I open its page, then I see "Supplier not found" with a link back to the list.

Dependencies: US1.1.

### US1.5 Edit a supplier (Must Have)

As a Procurement Coordinator, I want to change a supplier's details, so that records stay accurate. (FR8)

- **AC1.5.1** Given I open a supplier for editing, then the form is filled with its current values.
- **AC1.5.2** Given I change values and save, then the supplier is updated, its last-updated time changes, its created time and ID do not, and I see a success message.
- **AC1.5.3** Given the supplier was deleted before I saved, when I save, then I see "Supplier not found" with a link back to the list.

Dependencies: US1.4.

### US1.6 Delete a supplier (Must Have)

As a Procurement Coordinator, I want to delete a supplier only after I confirm, so that I do not remove records by accident. (FR9)

- **AC1.6.1** Given I choose Delete, then a confirmation dialog names the supplier and offers Confirm and Cancel.
- **AC1.6.2** Given I choose Cancel, then the dialog closes and the supplier is unchanged.
- **AC1.6.3** Given I confirm, then the supplier is permanently removed, I see a success message, and it no longer appears in the list.

Dependencies: US1.4.

## Group 2: Finding suppliers

### US2.1 Search suppliers (Should Have)

As a Procurement Coordinator, I want to search, so that I can find a supplier quickly. (FR3.1, FR3.2)

- **AC2.1.1** Given I type text and press Search, then the list shows suppliers whose company name, contact name, email or category contains the text, ignoring case.
- **AC2.1.2** Given I type text but do not press Search, then the list does not change.
- **AC2.1.3** Given nothing matches, then I see a "no matches" state that differs from the empty state.

Dependencies: US1.1.

### US2.2 Filter by status (Should Have)

As a Procurement Coordinator, I want to filter by status, so that I can review Pending, Active or Inactive suppliers. (FR4)

- **AC2.2.1** Given I choose a status, then the list immediately shows only suppliers with that status; All shows every supplier.
- **AC2.2.2** Given a search term was last submitted and I choose a status, then the list shows suppliers matching both.

Dependencies: US1.1. The search term the filter combines with is the last-submitted one.

## Group 3: States and messages

### US3.1 Loading, empty and result messages (Should Have)

As a Procurement Coordinator, I want to see what the app is doing, so that I know my actions worked. (FR10)

- **AC3.1.1** Given data is being requested, then a visible loading indicator is shown until the response arrives.
- **AC3.1.2** Given an add, edit or delete succeeds, then a success message is shown; given it fails, a failure message with the reason is shown.

Dependencies: US1.1.

### US3.2 Backend unavailable (Should Have)

As a Procurement Coordinator, I want a clear message and a way to retry when the backend is down, so that I am not left with a blank screen. (FR11)

- **AC3.2.1** Given the backend cannot be reached, when the list loads, then a failure message and a Retry button are shown.
- **AC3.2.2** Given I press Retry and the backend is reachable, then the list loads normally.

Dependencies: US1.1.

## Group 4: Running the app

### US4.1 Run locally from the README (Must Have)

As a Procurement Coordinator, I want documented start commands, so that I can run the app myself. (FR16, NFR1, NFR2)

- **AC4.1.1** Given the README, then it lists prerequisites (Node.js 20+, Python 3.11+), commands to start the backend and frontend, and commands to run the tests.
- **AC4.1.2** Given the README, then it states that data resets when the backend restarts.

Dependencies: US1.1.

## Quality stories (cross-cutting)

### US5.1 Consistent, accessible and tested behaviour (Must Have)

As a Procurement Coordinator, I want the app to behave consistently and be tested, so that I can trust it. (NFR3 to NFR9)

- **AC5.1.1** Given any API failure, then the response has one consistent error shape with a clear message and field details for validation failures.
- **AC5.1.2** Given the UI in Chrome or Edge, then form fields have labels, errors are tied to their fields, the delete dialog works by keyboard, and table headers are marked up as headers.
- **AC5.1.3** Given up to about 1,000 suppliers, then list, search and filter results appear without noticeable delay; no numeric target is set.
- **AC5.1.4** Given the automated tests, then they cover list, search, filter, create, read, update, delete, validation, duplicates and not-found on the API, and list states, form validation and delete confirmation in the UI.

Dependencies: all above.

## Assumptions & Open Questions

None.
