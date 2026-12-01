# Security Design: u2-frontend

Upstream: `construction/u2-frontend/nfr-requirements/security-requirements.md` (security-requirements), `construction/u2-frontend/nfr-requirements/tech-stack-decisions.md` (tech-stack-decisions), `construction/u2-frontend/functional-design/functional-spec.md` (functional-spec).

## Sources

- (requirements) NFR9: no authentication, secrets or external integrations; NFR5: basic accessibility.
- (security-requirements) NFR9.6-NFR9.11, NFR5.1-NFR5.4.
- You asked for a minimal build with a small compromise on security.

## Design Decisions

| ID | Decision | Satisfies |
|---|---|---|
| D-S1 | No auth code: no guard, interceptor, login route or token storage. | NFR9.6 |
| D-S2 | No environment files with keys. The only configuration is `proxy.conf.json` with a localhost target. | NFR9.7 |
| D-S3 | Templates use default interpolation only. A review step in Code Generation searches the source for `innerHTML`, `bypassSecurityTrust` and `eval` and expects no matches. | NFR9.8 |
| D-S4 | `validateSupplierInput` runs before every create and update call and shows field errors. A 400 `validation_error` response is mapped onto the same fields, so the server answer wins. | NFR9.9 |
| D-S5 | `SupplierApiService` uses the relative base `/api`. No absolute URL, CDN link, web font or external script appears in `index.html` or the source. | NFR9.10 |
| D-S6 | The `ApiError` mapper builds the user message only from `error.message` and `error.fields` of a C1 error body, or from fixed client texts for a timeout, a network failure or an unreadable body. Raw bodies are never shown. | NFR9.11 |
| D-S7 | Every form control has a `<label for>`. Field errors have an id that the control references with `aria-describedby`, and the control gets `aria-invalid` when it has an error. | NFR5.1 |
| D-S8 | The `Banner` component renders `role="status"` for success and `role="alert"` for failure. | NFR5.2 |
| D-S9 | `ConfirmDeleteDialog` uses `role="dialog"` and `aria-modal="true"`, moves focus to the Cancel button on open, closes on Escape, and returns focus to the element that opened it. | NFR5.3 |
| D-S10 | `SupplierTable` marks column headers with `<th scope="col">`. | NFR5.4 |

## Assumptions & Open Questions

None.
