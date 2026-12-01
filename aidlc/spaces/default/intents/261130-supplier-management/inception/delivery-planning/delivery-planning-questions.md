# Delivery Planning Questions

We have two units of work: u1-backend (FastAPI) and u2-frontend (Angular, depends on the backend). A Bolt is one build pass over a piece of the work, ending in something that runs. Please answer each question by writing the option letter after `[Answer]:`.

## Question 1

What should we build first?

A. A thin end-to-end slice first: the supplier list from the Angular UI through the FastAPI API to the in-memory repository, then the remaining features (matches your affirmed walking-skeleton practice; recommended).

B. Backend fully first (all endpoints and tests), then the whole frontend.

C. Frontend first against a mock, then the backend.

X. Other (please specify)

[Answer]:A

## Question 2

How big should one Bolt be?

A. Three Bolts: (1) thin slice, backend list endpoint plus frontend list screen; (2) backend remaining operations plus tests; (3) frontend remaining screens, states and tests plus README completion (recommended).

B. Two Bolts, one per unit: the whole backend, then the whole frontend.

C. One single Bolt for the whole application.

X. Other (please specify)

[Answer]:A

## Question 3

Should we score and rank Bolts with a formal model (WSJF: value and urgency against size)?

A. No. With two dependent units, order by the thin-slice-first approach and the unit dependency; record a short rationale only (recommended).

B. Yes, score each Bolt with WSJF and record the scores.

X. Other (please specify)

[Answer]:A

## Question 4

Can Bolts be built at the same time?

A. No, one after another, since the frontend depends on the backend and one AI developer builds everything (recommended).

B. Yes, backend and frontend in parallel once the contract is fixed.

X. Other (please specify)

[Answer]:A

## Question 5

Is anything outside the team going to hold us up (external APIs, data, approvals)?

A. No external dependencies. Only local tools are needed: Node 20+ and Python 3.11+ (assumed on the VDI, still unconfirmed) (recommended).

B. Yes, there is a dependency (please describe: owner, lead time, which Bolt it blocks).

X. Other (please specify)

[Answer]:A

## Question 6

What worries you most about this build, so we tackle it early?

A. Getting the Angular and FastAPI tools to run on the VDI: check this in the first Bolt (recommended).

B. Getting the frontend and backend to talk to each other (dev proxy or CORS): prove it in the first Bolt.

C. Nothing in particular.

X. Other (please specify)

[Answer]:A

## Question 7

Which mob builds the Bolts? (Team Formation was skipped for the MVP plan.)

A. The AI developer agent builds every Bolt, with you approving at each checkpoint (recommended).

X. Other (please specify)

[Answer]:A

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifacts?

- Looks correct
- Request changes

[Answer]: Looks correct
