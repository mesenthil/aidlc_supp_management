# Accessibility Checklist

Upstream: `ideation/rough-mockups/wireframes.md` (wireframes), `ideation/rough-mockups/user-flow.md` (user-flow), `inception/user-stories/stories.md` (stories), `inception/requirements-analysis/requirements.md` (requirements), `inception/practices-discovery/team-practices.md` (team-practices).

## Sources

- (wireframes) Basics: keyboard-usable, labelled fields, readable contrast.
- (stories) AC5.1.2 accessibility criteria.
- (requirements) NFR on accessibility basics.
- [Q4] Answer: basics only, no formal WCAG target. The checks below are a manual list, not a conformance claim.

## Checklist

| # | Check | Applies to | How to check |
|---|---|---|---|
| A1 | Every input has a visible, associated label | Form, search, filter | Click the label; focus moves to the input |
| A2 | Required fields are marked with * and "required" in text | Form | Visual and screen-reader text |
| A3 | Each field error is shown next to its field and linked with `aria-describedby`; the input has `aria-invalid` | Form | Inspect markup |
| A4 | After a failed Save, focus moves to the first invalid field | Form | Keyboard test |
| A5 | Every action works by keyboard in a logical Tab order | All screens | Tab through each screen |
| A6 | The delete dialog traps focus, closes with Escape, and returns focus to its opener | Dialog | Keyboard test |
| A7 | Table headers use `th scope="col"` | List | Inspect markup |
| A8 | One `h1` per page; `header` and `main` landmarks | All screens | Inspect markup |
| A9 | Success and failure banners are announced (`role="status"` or `role="alert"`) and start with a text prefix | Banner | Inspect markup |
| A10 | Status and message meaning never rely on colour alone | Badges, banners, errors | Greyscale view |
| A11 | Text contrast is at least 4.5:1 for normal text | All screens | Contrast tool on the token pairs |
| A12 | Buttons that are disabled while saving or deleting keep their visible text | Form, dialog | Visual |
| A13 | The loading, empty, no-match and failure messages are real text, not images | List, supplier page | Visual |

## Out of scope for the MVP

Formal WCAG 2.1 AA audit, screen-reader test passes, mobile and touch layouts, and zoom reflow tests.

## Assumptions & Open Questions

None.
