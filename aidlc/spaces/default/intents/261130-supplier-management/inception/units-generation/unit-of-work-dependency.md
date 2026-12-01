# Unit Dependencies

## Sources

- (components) Dependency chain SupplierFeature -> SupplierApi -> SupplierService -> SupplierRepository.
- [Q1] Answer A: two units by layer.

## Dependency DAG

- `u2-frontend` depends on `u1-backend`: the frontend calls the backend REST API and its tests and dev proxy need the API contract.
- `u1-backend` depends on nothing.

```mermaid
graph LR
  u2-frontend --> u1-backend
```

Text fallback: u2-frontend -> u1-backend.

```yaml
units:
  - name: u1-backend
    kind: service
    depends_on: []
  - name: u2-frontend
    kind: ui
    depends_on: [u1-backend]
```

## Integration Points

| From | To | Mechanism | Contract |
|---|---|---|---|
| u2-frontend | u1-backend | REST/JSON over HTTP | Supplier endpoints, request/response schemas and the consistent error shape (detailed in Contract Design) |

## Parallel Development Opportunities

None. u2-frontend needs u1-backend, so there are no independent units. Once the API contract is fixed in Contract Design, frontend work could start against it, but the units stay dependent.

## Assumptions & Open Questions

None.
