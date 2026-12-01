# Test Results

## Build status
- Backend: runs under uvicorn, OK.
- Frontend: `npm run build` succeeded. Main bundle 275.52 kB raw (74.69 kB transfer), styles 2.80 kB.

## Test counts
| Suite | Command | Passed | Failed |
|-------|---------|--------|--------|
| Backend | `pytest tests --cov=app --cov-fail-under=80 -q` | 44 | 0 |
| Frontend | `npm run test:coverage` | 79 (8 files) | 0 |

The 79th frontend test is the new `supplier-volume.spec.ts` (1,000 rows rendered in under 2 s, jsdom). Before it was added, the run was 78 passed in 7 files.

## Coverage
- Backend lines: 99.05%.
- Frontend lines: 97.91%, statements 98.09%, branches 91.07%, functions 99.06%. `app.ts` and `app.config.ts` are excluded.

## Failure details
None.

## Other runs
- Live smoke test through the dev proxy: all checks passed (see `integration-test-instructions.md`).
- Backend volume check: 1,000 suppliers created through the API, then list took 26 ms and a combined search and status filter took 8 ms.

## Target Verification Matrix
| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|-----------|--------|----------|--------|----------|--------------|---------|
| COV-BE | Test posture | Backend line coverage 80% or more | 99.05% | pytest `--cov-fail-under=80` | build-and-test | Met |
| COV-FE | Test posture | Frontend line coverage 80% or more | 97.91% | `npm run test:coverage` | build-and-test | Met |
| CI-RUN | Test posture | Tests run in CI before merge | Not set up yet | CI Pipeline stage sets this up | ci-pipeline | N/A |
| u1 NFR3.1 | u1 NFR requirements | About 1,000 suppliers without noticeable delay | List 26 ms, search 8 ms | Backend timing run above | build-and-test | Met |
| u2 NFR3.1 | u2 NFR requirements | 1,000 rows render without noticeable delay | Rendered in under 2 s | `supplier-volume.spec.ts` (jsdom) | build-and-test | Met |
| u1 NFR6.x, NFR9.x | u1 NFR requirements | Error shape and input handling | As specified | `test_api.py`, `test_service.py` | build-and-test | Met |
| u2 NFR3.2-3.5, NFR5.x, NFR9.7-9.11 | u2 NFR requirements | Loading, empty, success and failure states, accessibility, validation | As specified | Frontend specs | build-and-test | Met |
| u2 NFR4.1 | u2 NFR requirements | Current Chrome and Edge only | Not run in a real browser | jsdom only | build-and-test | Unverified |

NFR4.1 needs a real browser. This is the sole gap, and it is stated at the approval gate rather than treated as a failure. Browser behavior was checked in jsdom, not a real browser.
