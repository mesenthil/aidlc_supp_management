# RAID Log: Supplier Management MVP

Upstream: `intent-capture/intent-statement.md` (intent-statement).

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-1 | Users expect saved data, but storage is in memory | Low | Medium | README and UI state that data resets on restart |
| R-2 | The VDI may lack Node.js or Python versions, or block package downloads (hypothesis) | Medium | Medium | Check versions and package access before construction |
| R-3 | Exclusions beyond project rules are undefined | Medium | Low | Settle at Scope Definition |

## Assumptions

| ID | Assumption | Status |
|---|---|---|
| A-1 | The VDI permits the needed tools (hypothesis) | Unconfirmed |
| A-2 | No approvals are needed beyond the workflow's gates | Accepted at intent capture |

## Issues

| ID | Issue | Owner |
|---|---|---|
| I-1 | None open | None |

## Dependencies

| ID | Dependency | Notes |
|---|---|---|
| D-1 | Node.js 20+ and Python 3.11+ available in the local environment | From intent Q11 |
