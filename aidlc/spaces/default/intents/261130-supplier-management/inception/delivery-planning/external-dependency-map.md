# External Dependency Map

A Bolt is one build pass over a piece of the work, ending in something that runs.

## Sources

- [Q5] Answer A: no external dependencies.
- (practices) Local VDI only, no cloud, no secrets (`team.md`, Deployment).

## Dependencies

| Item | Owner | Lead time | Bolt it blocks | If it slips |
|---|---|---|---|---|
| None | n/a | n/a | n/a | n/a |

The work is fully contained. It needs only local tools, assumed present on the VDI: Node 20+, npm, Python 3.11+ and pip. These are checked in B1.

## Assumptions & Open Questions

- [assumption] Package registries (npm, PyPI) are reachable from the VDI to install dependencies. If not, B1 stops and asks you.
