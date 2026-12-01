# Unit Test Instructions: u2-frontend

## Framework

Angular's default test runner, run headless and non-watch, with `HttpTestingController` for HTTP. No backend is needed. All commands run inside `frontend/`.

## Setup (once)

```
cd frontend
npm install
```

Prerequisites: Node 20 or newer and npm.

## Run this unit's tests

```
npm test
```

`npm test` is configured to run once in a headless browser and exit. It is runnable as soon as Step 2 of the plan is done.

## Coverage

```
npm run test:coverage
```

Target: at least 80% line coverage of `frontend/src/app` (the mvp scope floor). The threshold is never lowered. Build and Test checks the floor again on the full suite.

## Mocking and Test Data

- HTTP is faked with `HttpTestingController`; no real network calls.
- Each test builds its own components and fake responses; no shared state and no sample data files.
- Timers (the 10-second timeout) use fake time.
