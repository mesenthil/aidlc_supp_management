"""FastAPI application: routes plus the single error-body handlers."""
import logging

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.api.suppliers import router as suppliers_router
from app.errors import AppError, error_body

logger = logging.getLogger("app")

app = FastAPI(title="Supplier Management API")
app.include_router(suppliers_router)


@app.exception_handler(AppError)
async def handle_app_error(request: Request, exc: AppError) -> JSONResponse:
    return JSONResponse(status_code=exc.status, content=exc.to_body())


@app.exception_handler(RequestValidationError)
async def handle_validation(request: Request, exc: RequestValidationError) -> JSONResponse:
    fields = []
    for err in exc.errors():
        loc = err.get("loc", ())
        # Body field errors look like ("body", "<field>"); anything else is general.
        if len(loc) > 1 and loc[0] == "body" and isinstance(loc[1], str):
            fields.append((loc[1], "Invalid value."))
    return JSONResponse(
        status_code=400,
        content=error_body("validation_error", "The request is not valid.", fields),
    )


@app.exception_handler(StarletteHTTPException)
async def handle_http(request: Request, exc: StarletteHTTPException) -> JSONResponse:
    if exc.status_code == 404:
        code, message = "not_found", "Resource not found."
    elif exc.status_code == 405:
        code, message = "method_not_allowed", "Method not allowed."
    else:
        code, message = "http_error", "The request could not be processed."
    return JSONResponse(
        status_code=exc.status_code,
        content=error_body(code, message),
        headers=getattr(exc, "headers", None),
    )


@app.exception_handler(Exception)
async def handle_unexpected(request: Request, exc: Exception) -> JSONResponse:
    logger.exception("Unhandled error on %s %s", request.method, request.url.path)
    return JSONResponse(
        status_code=500,
        content=error_body("internal_error", "An unexpected error occurred."),
    )
