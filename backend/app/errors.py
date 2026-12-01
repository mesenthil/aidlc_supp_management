"""Domain error carrying the error code, HTTP status and per-field messages."""
from typing import List, Optional, Tuple

FieldMessages = List[Tuple[str, str]]


class AppError(Exception):
    def __init__(
        self,
        code: str,
        status: int,
        message: str,
        fields: Optional[FieldMessages] = None,
    ) -> None:
        super().__init__(message)
        self.code = code
        self.status = status
        self.message = message
        self.fields = fields or []

    def to_body(self) -> dict:
        return error_body(self.code, self.message, self.fields)


def error_body(code: str, message: str, fields: Optional[FieldMessages] = None) -> dict:
    return {
        "error": {
            "code": code,
            "message": message,
            "fields": [{"field": f, "message": m} for f, m in (fields or [])],
        }
    }
