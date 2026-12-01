# Risk and Sequencing Rationale

A Bolt is one build pass over a piece of the work, ending in something that runs. A walking skeleton is the smallest working slice through every layer, built first to prove the pieces fit.

## Sources

- (dag) `u2-frontend` depends on `u1-backend` (`unit-of-work-dependency.md`).
- (practices) Thin end-to-end slice first (`team.md`, Walking Skeleton).
- [Q1] Answer A: thin slice first.
- [Q3] Answer A: no formal scoring model.
- [Q4] Answer A: serial Bolts.
- [Q6] Answer A: tool setup on the VDI is the main worry.

## Heuristic

Walking skeleton first (Cockburn), with a light risk-first element. A formal WSJF score (value and urgency against size) was not used because there are only three Bolts, one team and a single dependency chain; a score would not change the order.

## Why this order

1. **B1 first** proves the riskiest assumptions at the smallest cost: the Angular and FastAPI tools run on the VDI (unconfirmed), and the frontend can reach the backend (dev proxy or CORS still open).
2. **B2 next** completes the backend, which the frontend consumes, and fixes the contract's behaviour in tests before more UI is built on it.
3. **B3 last** is the largest frontend piece and depends on a stable backend.

## Alignment with the dependency graph

The order never builds the frontend before the backend: B1 starts with the backend list endpoint. The one deviation from a strict unit-by-unit order is that B1 includes a frontend slice. It is justified because proving the connection early is the purpose of the skeleton.

## Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Node or Python is missing or too old on the VDI | Medium | High | B1 checks and documents prerequisites first |
| Dev proxy or CORS misconfigured | Medium | Medium | B1 proves it end to end; decided in Functional Design |
| Contract gaps found late (404 on edit/delete, unknown ids) | Low | Low | The reviewer's minor findings are handled in Functional Design and B2 tests |
| Story priorities (Must/Should) versus the MVP boundary | Low | Medium | All stories US1.1 to US5.1 are planned; confirm at this gate if any Should story should wait |

## Assumptions & Open Questions

- [assumption] The VDI has Node 20+ and Python 3.11+. Confirmed in B1.
