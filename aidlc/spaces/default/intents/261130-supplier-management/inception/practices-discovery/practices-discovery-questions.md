# Practices Discovery Questions

## Q1. [Release engineer] How do you want to manage branches and merging?

- A. Work directly on one main branch (`main`) with small commits; no feature branches (suits a solo prototype)
- B. Short-lived feature branches merged into `main`
- C. Not yet defined
- X. Other (please specify)

[Answer]:A

## Q2. [Release engineer] Build a thin end-to-end slice first? A walking skeleton is a minimal version that runs the whole way through, built first to prove the pieces connect before the real features go in.

- A. No, build all the features as one slice (matches the scope you approved)
- B. Yes, build a thin end-to-end slice first
- X. Other (please specify)

[Answer]:B

## Q3. [Quality engineer] When do you want tests written relative to the code?

- A. After the code for each part (backend, then frontend), the default
- B. Before the code (test-driven)
- C. Not yet defined
- X. Other (please specify)

[Answer]:C

## Q4. [Quality engineer] What test coverage target should apply?

- A. At least 80% line coverage for the backend and the frontend, checked by running the tests locally
- B. No numeric target; main operations and important screen behaviour are covered
- X. Other (please specify)

[Answer]:B

## Q5. [Release engineer] How will the app be run and shipped?

- A. Run locally on your VDI with documented commands; no build pipeline and no deployment
- B. Add a simple build/test pipeline script
- X. Other (please specify)

[Answer]:A

## Q6. [Developer] Which code style conventions should apply?

- A. Language defaults: Prettier and ESLint for the Angular code, Black and Ruff for the Python code; idiomatic naming (camelCase in TypeScript, snake_case in Python)
- B. No formatter or linter; keep to idiomatic naming only
- X. Other (please specify)

[Answer]:B

## Q7. [Security engineer] Are there any hard rules to always follow or never break, beyond the project rules already recorded (no sign-in, no persistent database, no external integrations, no deployment, no secrets in source control)?

- A. None
- B. Yes (state them)
- X. Other (please specify)

[Answer]:None

## Consolidated Summary Confirmation

- Looks correct
- Request changes

[Answer]: Looks correct
