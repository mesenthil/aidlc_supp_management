# Frontend Components: u2-frontend

Upstream: `functional-spec.md` (functional-spec), `inception/refined-mockups/interaction-spec.md` (interaction-spec), `inception/contract-design/contract-summary.md` (contract-summary), `inception/domain-design/components.md` (components).

## Sources

- (functional-spec) Workflows W1 to W6 and the client-side validation table.
- (interaction-spec) Component list, interaction rules, keyboard behaviour.
- (contract-summary) C1 API shapes and error mapping.
- [Q-u1-FD3] Answer A: dev proxy for `/api`.
- [assumption] Angular standalone components with signals-free, plain RxJS and `HttpClient`; Angular's default test runner (Karma/Jasmine or the CLI default at generation time).
- [assumption] The feature folder is `frontend/src/app/suppliers/`; shared pieces used by more than one screen live beside it in the same feature.

## Component Hierarchy

```mermaid
graph TD
  AppComponent --> RouterOutlet
  RouterOutlet --> SupplierListPage
  RouterOutlet --> SupplierPage
  SupplierListPage --> StateMessage
  SupplierListPage --> SupplierTable
  SupplierListPage --> ConfirmDeleteDialog
  SupplierListPage --> Banner
  SupplierPage --> SupplierForm
  SupplierPage --> StateMessage
  SupplierPage --> ConfirmDeleteDialog
  SupplierPage --> Banner
```

Text fallback: the app shell routes to the list page or the supplier page; both use Banner, StateMessage and ConfirmDeleteDialog; the list page renders SupplierTable; the supplier page renders SupplierForm.

## Routes

| Path | Component | Notes |
|---|---|---|
| `` | redirect | to `/suppliers` |
| `/suppliers` | SupplierListPage | |
| `/suppliers/new` | SupplierPage (add mode) | declared before `:id` so `new` is not read as an id |
| `/suppliers/:id` | SupplierPage (view or edit mode) | `404` shows "Supplier not found" |
| `**` | redirect | to `/suppliers` |

## Components

| Component | Inputs | Outputs / state | Behaviour |
|---|---|---|---|
| `SupplierListPage` | none | state: `loading`, `rows`, `failed`, `submittedSearch`, `searchDraft`, `status`, `banner`, `deleteTarget` | Loads on open; Search button and Enter submit; status change reloads at once; Retry reloads; opens the delete dialog |
| `SupplierTable` | `suppliers` | emits `view(id)`, `delete(supplier)` | Table with header cells marked `th scope="col"`; row company name is a link |
| `SupplierPage` | route id or `new` | state: `mode` (view, edit, add), `supplier`, `loading`, `notFound`, `failed`, `saving`, `fieldErrors`, `banner` | Loads the supplier for view and edit; add mode starts with an empty form; Save, Cancel, Edit, Delete as in W3 to W6 |
| `SupplierForm` | `value`, `saving`, `fieldErrors` | emits `save(input)`, `cancel` | Six text controls plus status select; labels bound to controls; messages tied with `aria-describedby`; trims on submit; focuses the first invalid field |
| `ConfirmDeleteDialog` | `supplierName`, `busy` | emits `confirm`, `cancel` | Native `dialog` or an `aria-modal` container; traps focus; Escape cancels; returns focus to the opener |
| `Banner` | `type` (success, failure), `text` | emits `dismiss` | `role="status"` for success, `role="alert"` for failure; replaced by the next message |
| `StateMessage` | `kind` (loading, empty, no-matches, failed, not-found), optional `retry` | emits `retry` | Loading shows an indicator with text; failed shows the failure message and Retry; empty offers Add supplier; not-found links back |

## Services and Models

| Item | Role |
|---|---|
| `Supplier` (interface) | `id`, `companyName`, `contactName`, `email`, `phone`, `address`, `category`, `status`, `createdAt`, `updatedAt` as in C1 |
| `SupplierInput` (interface) | The editable fields: `companyName`, `contactName`, `email`, `phone`, `address`, `category`, `status` |
| `SupplierStatus` | `'Pending' \| 'Active' \| 'Inactive'` |
| `SupplierApiService` | `list(search, status)`, `get(id)`, `create(input)`, `update(id, input)`, `remove(id)` over `HttpClient` using relative `/api/suppliers` URLs; omits blank params |
| `ApiError` (model) | `{ kind: 'validation' \| 'duplicate' \| 'not-found' \| 'unreachable' \| 'unexpected'; message: string; fields: {field, message}[] }`, produced by one mapper that turns an `HttpErrorResponse` into an `ApiError` (status 0, timeout and 5xx become `unreachable` or `unexpected`) |
| `validateSupplierInput` | Pure function returning field messages for the client-side validation table |

All calls go through `SupplierApiService`; components never use `HttpClient` directly.

## API Integration Points

| Operation | Call | Success | Failure mapping |
|---|---|---|---|
| List | `GET /api/suppliers?search=&status=` | 200 array | status 0 / timeout / 500: failed state with Retry; 400: banner with `message` |
| Get | `GET /api/suppliers/{id}` | 200 | 404: not found state; others: failed state with Retry |
| Create | `POST /api/suppliers` | 201 | 400, 409: field messages; others: failure banner |
| Update | `PUT /api/suppliers/{id}` | 200 | 400, 409: field messages; 404: not found; others: failure banner |
| Delete | `DELETE /api/suppliers/{id}` | 204 | 404: not found; others: failure banner |

## Dev Proxy

`frontend/proxy.conf.json` maps `/api` to `http://localhost:8000` and `ng serve` uses it, so the browser only talks to `http://localhost:4200` and the backend needs no CORS. A request timeout of 10 seconds is applied in the service and mapped to `unreachable`.

## Interaction Flows

- **First slice:** list page against the API (W1), then the supplier page, dialog, search and filter, then states and tests, in the order the story map gives for U2.
- **Disabling while busy:** Save, Cancel, Confirm and Cancel in the dialog are disabled while their request runs, so no duplicate request is sent.
- **Focus:** the dialog returns focus to its opener; a failed Save focuses the first invalid field; Enter in the search box presses Search; Enter in the form submits.
- **Layout:** desktop only; on narrow windows the table scrolls sideways inside its container.

## Test Plan (inputs to Code Generation)

| Area | Cases |
|---|---|
| List states | loading indicator, rows in received order, empty, no matches, failed with Retry and reload |
| Search and filter | search sends only on Search; status change sends at once with the last submitted text; All omits the parameter |
| Form validation | required company name and email, invalid email, too-long field, trimming, API field messages shown next to fields, input kept on failure |
| Delete | dialog names the supplier, Cancel leaves it, Confirm calls delete and returns to the list |
| Supplier page | view shows ten fields, 404 shows "Supplier not found", edit saves and returns to view |
| Service | URL and parameter building, error mapping for 0, 400, 404, 409, 500 |

## Assumptions & Open Questions

None.
