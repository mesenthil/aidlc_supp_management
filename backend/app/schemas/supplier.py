"""Request and response models for the supplier API."""
from enum import Enum
from typing import List, Optional

from pydantic import BaseModel


class Status(str, Enum):
    PENDING = "Pending"
    ACTIVE = "Active"
    INACTIVE = "Inactive"


class SupplierIn(BaseModel):
    """Request body for create and update.

    Every field is optional at the schema level so that the service can report
    all required/length/format problems together in the single error body.
    Unknown request fields are ignored.
    """

    companyName: Optional[str] = None
    contactName: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    category: Optional[str] = None
    status: Optional[str] = None


class SupplierOut(BaseModel):
    id: str
    companyName: str
    contactName: str
    email: str
    phone: str
    address: str
    category: str
    status: Status
    createdAt: str
    updatedAt: str


class FieldError(BaseModel):
    field: str
    message: str


class ErrorDetail(BaseModel):
    code: str
    message: str
    fields: List[FieldError] = []


class ErrorBody(BaseModel):
    error: ErrorDetail
