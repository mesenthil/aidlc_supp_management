## Supplier Management prototype

### Technology

- Use Angular with TypeScript for the frontend.
- Use Python with FastAPI for the backend.
- Use REST and JSON for communication between the frontend and backend.
- Use an in-memory repository for supplier data.
- The application must run locally without AWS credentials or paid services.

### Architecture

- Separate API routes, business logic, and data access in the backend.
- Organize Angular components and services by feature.
- Define explicit API request and response schemas.
- Use consistent API error responses.
- Keep the implementation small and understandable.

### Scope boundaries

- Do not implement authentication or authorization.
- Do not add a persistent database.
- Do not add external integrations.
- Do not add deployment or cloud infrastructure.
- Do not introduce secrets into source control.
- Do not add capabilities outside the approved MVP without confirmation.

### Compatibility

- The frontend must use the backend REST API.
- Do not use hard-coded supplier records as the application's primary data source.
- Clearly document that in-memory data is lost when the backend restarts.