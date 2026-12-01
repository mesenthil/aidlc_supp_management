# Entities: u1-backend

Upstream: `inception/units-generation/unit-of-work.md` (unit-of-work), `inception/domain-design/components.md` (components), `inception/requirements-analysis/requirements.md` (requirements), `inception/contract-design/contract-summary.md` (contract-summary).

## Sources

- (requirements) FR1, FR1.1-FR1.8, NFR1.
- (components) Supplier attributes.
- (contract-summary) Field names, optional fields returned as `""`.
- [Q1] Answer B: sequential number as a string ID.
- [Q5] Answer B: no locking.

```yaml
entities:
  - name: Supplier
    description: A company the user buys from or may buy from. Held only in memory.
    attributes:
      - { name: id, type: string, required: true, unique: true, generated: true, description: "Backend-assigned decimal counter starting at 1, as a string; never reused after a delete." }
      - { name: companyName, type: string, required: true, unique: "case-insensitive after trim", max: 100, constraints: "not blank after trim" }
      - { name: contactName, type: string, required: false, default: "", max: 100 }
      - { name: email, type: string, required: true, max: 254, constraints: "valid email format (BR1.4)" }
      - { name: phone, type: string, required: false, default: "", max: 20, constraints: "no format check" }
      - { name: address, type: string, required: false, default: "", max: 300 }
      - { name: category, type: string, required: false, default: "", max: 50, constraints: "free text" }
      - { name: status, type: enum, allowed: [Pending, Active, Inactive], required: true, default: Pending }
      - { name: createdAt, type: timestamp, required: true, constraints: "UTC, set once on create" }
      - { name: updatedAt, type: timestamp, required: true, constraints: "UTC, set on create and on every update" }
    constraints:
      - "No two suppliers share a company name ignoring case and surrounding spaces."
    relationships: []
```

## Summary

One entity, Supplier, with no relationships. It lives in a single in-memory collection owned by the repository. The ID counter lives with the collection and only goes up, so an ID is never reused after a delete. Everything resets when the backend restarts (NFR1).

## Assumptions & Open Questions

None.
