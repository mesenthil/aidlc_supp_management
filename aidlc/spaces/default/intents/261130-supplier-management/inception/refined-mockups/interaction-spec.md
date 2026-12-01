# Interaction Specification

Upstream: `inception/refined-mockups/mockups.md`, `ideation/rough-mockups/wireframes.md` (wireframes), `ideation/rough-mockups/user-flow.md` (user-flow), `inception/user-stories/stories.md` (stories), `inception/requirements-analysis/requirements.md` (requirements), `inception/practices-discovery/team-practices.md` (team-practices).

## Sources

- (mockups) Screens, states and messages.
- (user-flow) Flow between list, supplier page and dialog.
- (stories) Acceptance criteria cited per interaction.
- [Q1] one combined page; [Q3] in-progress behaviour; [Q4] accessibility basics; [Q5] desktop only.

## Component specs

| Component | Purpose | Inputs | Events / behaviour |
|---|---|---|---|
| `SupplierListPage` | Shows the table, search, filter and states | none | Loads the list on open; Search button submits the text; status change reloads at once with the last submitted text; Retry reloads |
| `SupplierTable` | Renders rows | suppliers | Row link and View navigate to the supplier page; Delete opens the dialog |
| `SupplierPage` | View, edit and add on one page | route id or "new" | View shows read-only values; Edit switches to the form; Cancel returns to view (or list in add mode); Save submits |
| `SupplierForm` | Fields, validation messages | supplier or empty | Trims on submit, shows field messages, keeps values on failure |
| `ConfirmDeleteDialog` | Delete confirmation | supplier name | Confirm emits delete; Cancel closes; both disabled while deleting |
| `Banner` | Success and failure messages | type, text | Dismissible; replaced by the next message |
| `StateMessage` | Loading, empty, no matches, failure | kind, optional Retry | Retry emits a retry event |

## Interaction rules

1. Opening the list requests suppliers from the API; no hard-coded data (AC1.1.4).
2. Search text is sent only on Search (AC2.1.2). Status changes send the request at once, together with the last submitted text (AC2.2.2).
3. Add, Save and Delete requests disable their buttons until the response arrives [Q3]; a second click cannot send a duplicate request.
4. After a successful add, the user lands on the new supplier's view page. After a successful edit, the page returns to view mode. After a successful delete, the user lands on the list. Each shows a success banner.
5. After a failed request the user stays where they are, input is kept, and a failure banner states the reason.
6. Cancel in edit mode discards unsaved changes without asking (the MVP has no unsaved-changes prompt).
7. Navigating to an unknown supplier id shows "Supplier not found" with a link to the list.

## Keyboard behaviour

- Tab order follows reading order: heading, banner, search, status, table links and actions.
- The delete dialog traps focus while open, closes with Escape (same as Cancel), and returns focus to the control that opened it.
- After a failed Save, focus moves to the first invalid field.
- Enter in the search box presses Search; Enter in the form submits Save.

## Responsive behaviour

Designed for desktop browsers only (current Chrome or Edge) [Q5]. On narrow windows the layout is not rearranged; the table scrolls sideways inside its container and the form may be scrolled.

## Assumptions & Open Questions

None.
