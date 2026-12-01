# Design System Mapping

Upstream: `ideation/rough-mockups/wireframes.md` (wireframes), `ideation/rough-mockups/user-flow.md` (user-flow), `inception/user-stories/stories.md` (stories), `inception/requirements-analysis/requirements.md` (requirements), `inception/practices-discovery/team-practices.md` (team-practices).

## Sources

- (wireframes) Style: plain and clean, no brand guidelines.
- [Q2] Answer: plain custom CSS, no UI library.
- (team-practices) Small, understandable implementation; no formatter or linter.

## Approach

There is no existing design system. The app uses semantic HTML elements with one small global stylesheet and component-level styles. No UI library is added.

## Element mapping

| UI need | HTML element | Notes |
|---|---|---|
| Page heading | `h1` | One per page |
| Table | `table` with `thead`, `th scope="col"` | Wrapped in a sideways-scrolling container |
| Buttons | `button` | Primary (Add, Save, Search, Delete confirm), secondary (Cancel, Edit); danger style for Delete |
| Text inputs | `input` with `label` | Label always visible |
| Status filter and field | `select` | Options: All (filter only), Pending, Active, Inactive |
| Banner | `div role="status"` (success) or `role="alert"` (failure) | Text prefix as well as colour |
| Delete dialog | `dialog` element, `aria-modal`, labelled by its heading | Focus trapped while open |
| Field error | `p` linked by `aria-describedby` | Input also gets `aria-invalid="true"` |
| Status values | text badge | Text always shown, colour supplementary |

## Design tokens

| Token | Value |
|---|---|
| Font | system sans-serif, 16px base |
| Text colour | #1f2933 on #ffffff |
| Primary | #1d4ed8 |
| Danger | #b91c1c |
| Success banner | text #14532d on #dcfce7 |
| Failure banner | text #7f1d1d on #fee2e2 |
| Border | #cbd5e1 |
| Spacing unit | 8px |

Colour pairs are chosen to meet normal-text contrast; they are checked by hand [Q4].

## Assumptions & Open Questions

None.
