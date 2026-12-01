# Security Requirements: u2-frontend

Upstream: `construction/u2-frontend/functional-design/functional-spec.md` (functional-spec), `inception/requirements-analysis/requirements.md` (requirements), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (requirements) NFR9: no authentication, secrets or external integrations.
- (requirements) NFR5: basic accessibility.
- You asked for a minimal build with a small compromise on security; this follows the project rules (no authentication, local use only).

## Requirements

| ID | Requirement | Source |
|---|---|---|
| NFR9.6 | The frontend has no login, roles or tokens; every user of the local app may use every screen. This is an accepted limitation for a local prototype. | NFR9 |
| NFR9.7 | No secrets, keys or credentials exist in the frontend code, configuration or repository. | NFR9 |
| NFR9.8 | Supplier text is rendered only through Angular's default template binding (escaped); `innerHTML`, `bypassSecurityTrust*` and `eval` are not used. | NFR9 |
| NFR9.9 | The client validates input before sending (functional-spec validation table), but the backend stays authoritative; the client never skips server validation errors. | NFR9, NFR6 |
| NFR9.10 | The app calls only relative `/api` URLs, served through the dev proxy to `http://localhost:8000`; no other host, no external script, font or CDN is loaded. | NFR2, NFR9 |
| NFR9.11 | Error messages shown to the user come from the API's `error.message` and `error.fields`, or from fixed client messages; stack traces and raw response bodies are never displayed. | NFR6, NFR9 |
| NFR5.1 | Every form field has an associated visible label; a field error is shown next to its field and linked to it with `aria-describedby`; invalid fields are marked `aria-invalid`. | NFR5 |
| NFR5.2 | Banners use `role="status"` for success and `role="alert"` for failure so they are announced. | NFR5 |
| NFR5.3 | The delete dialog is a modal with `role="dialog"`, `aria-modal`, a focus move into the dialog on open, Escape to cancel, and focus returned to the trigger on close. | NFR5 |
| NFR5.4 | The supplier table uses `<th scope="col">` for column headers. | NFR5 |

## Assumptions & Open Questions

None.
