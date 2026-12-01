# Team Practices

> Confirmed with the human in the practices interview.

## Way of Working

- **Integration branch**: main
- We work directly on `main` with small commits. We do not use feature branches.
- We commit on the branch we are on.
- We have one trunk and no release branches.

## Walking Skeleton

- We build a thin end-to-end slice first: a supplier list that goes from the Angular UI through the FastAPI REST API to the in-memory repository.
- The remaining features are added after the slice is verified to run end to end.

## Testing Posture

- **Methodology**: test-after
- **Ordering**: We implement each applicable testable layer (backend, then frontend), then write and run that layer's tests.
- **Coverage**: No numeric target. Tests cover the main supplier operations and the important screen behaviour.
- **Tooling**: Likely pytest for the FastAPI backend and Angular's default test runner for the frontend; to be confirmed in design.
- **Execution**: Tests run locally.

## Deployment

- We run locally on a VDI only, with documented commands. We have no build pipeline and no deployment.
- We use no cloud, no AWS and no secrets.
- The README documents the start commands and states that in-memory data is lost when the backend restarts.

## Code Style

- We use no formatter or linter.
- We use idiomatic names: camelCase in TypeScript and snake_case in Python.
- Backend: separate API routes, business logic and data access.
- Frontend: Angular components and services organized by feature.
