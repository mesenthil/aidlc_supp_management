# Refined Mockups: Supplier Management MVP

Upstream: `ideation/rough-mockups/wireframes.md` (wireframes), `ideation/rough-mockups/user-flow.md` (user-flow), `inception/user-stories/stories.md` (stories), `inception/requirements-analysis/requirements.md` (requirements), `inception/practices-discovery/team-practices.md` (team-practices).

## Sources

- (wireframes) Two screens: Supplier List and one combined Supplier Detail/Edit/Add page.
- (user-flow) Navigation between list and detail, delete confirmation, retry on failure.
- (stories) US1.1 to US5.1 with their acceptance criteria (AC IDs cited per screen).
- (requirements) FR1 to FR16 and NFR1 to NFR9 (validation limits, states, no pagination).
- (team-practices) Plain styling, no formatter or linter, local desktop use.
- [Q1] Answer: one combined page, read-only first, Edit button, Add opens it empty.
- [Q2] Answer: plain custom CSS, no UI library.
- [Q3] Answer: buttons disabled with "Saving..." / "Deleting..." while a request runs.
- [Q4] Answer: accessibility basics, no formal WCAG target.
- [Q5] Answer: desktop only; the table scrolls sideways on narrow windows.

## Routes

| Route | Screen | Mode |
|---|---|---|
| `/suppliers` | Supplier List | list (home; `/` redirects here) |
| `/suppliers/new` | Supplier page | add |
| `/suppliers/:id` | Supplier page | view (Edit switches to edit mode on the same page) |

## Screen 1: Supplier List (US1.1, US2.1, US2.2, US3.1, US3.2, US1.6)

```
+------------------------------------------------------------------------------+
| Supplier Management                                        [+ Add supplier]  |
+------------------------------------------------------------------------------+
| (banner: success or failure message, dismissible)                            |
+------------------------------------------------------------------------------+
| Search [__________________] [Search]   Status [All v]                        |
+------------------------------------------------------------------------------+
| Company name | Contact | Email | Category | Status | Updated | Actions       |
| Acme Ltd     | Jo Smith| jo@.. | Parts    | Active | 2026-.. | View  Delete  |
+------------------------------------------------------------------------------+
```

Elements:
- Table columns: company name, contact name, email, category, status, last updated (AC1.1.2). Sorted by company name A to Z. All rows are shown, no pagination (AC1.1.3).
- Company name is a link to the supplier page; the View action does the same.
- Search runs only when Search is pressed (AC2.1.1, AC2.1.2). Pressing Search with empty text shows the full list again. The status filter applies immediately and combines with the last-submitted search text (AC2.2.1, AC2.2.2).
- The table sits in a container that scrolls sideways on narrow windows [Q5].

List states:

| State | What the user sees | Source |
|---|---|---|
| Loading | "Loading suppliers..." in place of the table | AC3.1.1 |
| Empty | "No suppliers yet. Add your first supplier." and the Add button | AC1.1.1 |
| No matches | "No suppliers match your search or filter." with a Clear link that resets search and status | AC2.1.3 |
| Failure | "Could not load suppliers." with a Retry button | AC3.2.1, AC3.2.2 |
| Success | Table of suppliers | AC1.1.2 |

Delete from the list: opens the confirmation dialog (see Dialog). While deleting, Confirm and Cancel are disabled and show "Deleting..." [Q3]. On success the dialog closes, the row disappears and the banner says "Supplier <name> deleted." On failure the dialog closes and the banner says "Could not delete <name>: <reason>." (AC1.6.3, AC3.1.2).

## Screen 2: Supplier page (US1.2, US1.3, US1.4, US1.5, US1.6)

The page has three modes on one layout [Q1].

### View mode (`/suppliers/:id`)

```
+------------------------------------------------------------------------------+
| < Back to list                                                               |
| Acme Ltd                                                    [Edit] [Delete]  |
+------------------------------------------------------------------------------+
| (banner)                                                                     |
| Company name   Acme Ltd          Contact name  Jo Smith                      |
| Email          jo@acme.test      Phone         -                             |
| Address        -                 Category      Parts                         |
| Status         Active                                                        |
| Supplier ID    S-0001   Created 2026-..   Last updated 2026-..               |
+------------------------------------------------------------------------------+
```

- Empty optional values show "-" (AC1.4.1). ID and both timestamps are always read-only.
- States: loading ("Loading supplier..."), not found ("Supplier not found" with a "Back to list" link, AC1.4.2), failure ("Could not load supplier." with Retry).

### Edit mode (same page after pressing Edit)

```
+------------------------------------------------------------------------------+
| < Back to list                                                               |
| Edit supplier                                                                |
+------------------------------------------------------------------------------+
| (banner)                                                                     |
| Company name * [____________]   Contact name [____________]                 |
|   (field error text)                                                         |
| Email *        [____________]   Phone        [____________]                 |
| Address        [____________]   Category     [____________]                 |
| Status         [Active v]                                                    |
| Supplier ID S-0001   Created ..   Last updated ..                            |
|                                                  [Cancel]  [Save]            |
+------------------------------------------------------------------------------+
```

- Fields start filled with current values (AC1.5.1). Cancel returns to view mode and discards changes.
- Save disables itself and shows "Saving..." until the response arrives [Q3]. On success: view mode, banner "Supplier saved." and a new last-updated time (AC1.5.2).
- If the supplier was deleted meanwhile, the page shows "Supplier not found" with a link to the list (AC1.5.3).
- On a failed save (backend error), the form stays open with the entered values kept and a banner "Could not save: <reason>."

### Add mode (`/suppliers/new`)

- Same form as edit mode, empty, heading "Add supplier", status preset to Pending (AC1.2.1). No country field. ID and timestamps are not shown until the supplier exists.
- Buttons: Cancel (back to the list) and Save ("Saving..." while in progress). On success the user lands on the new supplier's view page with the banner "Supplier created." (AC1.2.2).

### Validation display (US1.3)

| Rule | Message shown next to the field | Source |
|---|---|---|
| Company name empty or only spaces | "Company name is required." | AC1.2.3, AC1.3.3 |
| Email empty | "Email is required." | AC1.2.3 |
| Email not a valid format | "Enter a valid email address." | AC1.3.1 |
| Over the length limit | "<Field> must be at most <n> characters." (company 100, contact 100, email 254, phone 20, address 300, category 50) | AC1.3.2 |
| Duplicate company name (ignoring case and end spaces) | "A supplier with this name already exists." on company name | AC1.3.4, AC1.3.5 |
| Backend rejects the save | Backend field messages appear on the same fields | AC1.3.7 |

Errors appear after a Save attempt, one message per field, and the first invalid field receives focus. Phone has no format check (AC1.3.6). Category is free text (AC1.2.4).

## Dialog: confirm delete (US1.6)

```
+--------------------------------------+
| Delete supplier?                     |
| Acme Ltd will be permanently removed.|
|                  [Cancel]  [Delete]  |
+--------------------------------------+
```

- Opened from the list or from the supplier page, naming the supplier (AC1.6.1). Cancel closes it with no change (AC1.6.2). Initial focus is on Cancel.
- After a confirmed delete from the supplier page, the user returns to the list with the success banner.

## Banner

One banner area under the page heading. Success banners are green and failure banners are red, each with a text prefix ("Success:" or "Error:") so meaning does not rely on colour. It stays until dismissed or until the next action.

## Assumptions & Open Questions

None.
