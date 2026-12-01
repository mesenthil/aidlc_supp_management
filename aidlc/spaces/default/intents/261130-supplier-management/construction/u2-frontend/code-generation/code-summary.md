# Code Summary - u2-frontend

## What was built
Angular 22 standalone-component frontend in `frontend/`: list page (table, search, status filter, loading/empty/error states, delete confirmation dialog), create/view/edit page with client-side validation and server field errors, a typed API service over relative `/api` URLs (dev proxy to `localhost:8000`), and README frontend section. See `source-manifest.json` for all files.

## Verification
- `npm test`: 78 tests in 7 spec files, all passing.
- `npm run test:coverage`: lines 97.91%, statements 98.09%, branches 91.07%, functions 99.06% (80% line threshold configured).
- `npm run build`: compiles with no warnings.
- Static grep: no `innerHTML`, `bypassSecurityTrust`, `eval(`, `localStorage`, `sessionStorage` or hard-coded URLs.
- Live API smoke test through the dev proxy (create, search/filter, 409 duplicate, delete). The UI was NOT exercised in a real browser.

## Deviations and notes
- Removed generated Prettier config/dependency and `frontend/README.md` (project uses no formatter); kept `.editorconfig` and `.vscode/`.
- `tsconfig.json` sets `strict: true` explicitly.
- View is a `routerLink`; the table only emits `delete`.
- Failed delete shows a banner and reloads the list; 404 on delete is treated the same.
- 400/409 with field messages show them beside fields and no banner; otherwise banner `Could not save: <message>`.
- `supplier-table.ts`, `supplier-form.ts`, `notification.service.ts` are covered through page specs, not their own specs.
- `app.ts` and `app.config.ts` are bootstrap files with 0% coverage.
- NFR3.1 (1,000-row rendering) has no dedicated test (Deferred).
