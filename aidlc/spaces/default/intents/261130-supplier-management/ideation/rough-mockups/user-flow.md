# User Flow: Supplier Management MVP

Upstream: `intent-capture/intent-statement.md` (intent-statement), `scope-definition/scope-document.md` (scope-document), `scope-definition/intent-backlog.md` (intent-backlog).

## Core Flow

```
        +------------------+
        |  Supplier List   |<--------------------------+
        +--------+---------+                           |
   search/filter |   | Add      | View                 |
        (stay)   |   v          v                      |
                 | +-----------------------+           |
                 | | Detail/Edit page      |-- Cancel -+
                 | | (add, view, edit)     |
                 | +----+-------------+----+
                 |      | Save        | Delete
                 |      v             v
                 |  valid? --no--> field errors   Confirm dialog
                 |      | yes                      | Confirm  | Cancel
                 |      v                          v          (stay)
                 |  banner: success  ------->  banner: success
                 +------ back to list <--------------+
```

## Happy Paths

1. **Find:** open the list, type in search or pick a status; the table narrows. (scope-document)
2. **Add:** click Add supplier, fill company name and email (required), Save, return to the list with a success banner. (intent-statement)
3. **View/Edit:** click View, press Edit, change fields, Save, see the success banner. (scope-document)
4. **Delete:** click Delete, confirm in the dialog, see the success banner and the updated list. (intent-statement)

## Error and Edge Paths

- Missing company name or email, bad email format, or duplicate company name: Save is refused and the error is shown next to the field. (intent-statement)
- The backend cannot be reached or an operation fails: a failure banner appears and the person's input stays on screen. (scope-document)
- No suppliers or no search matches: an empty-state message is shown. (scope-document)
- Supplier no longer exists (for example after a backend restart): a "Supplier not found" message with a link back to the list. (intent-statement)

## Assumptions & Open Questions

None.
