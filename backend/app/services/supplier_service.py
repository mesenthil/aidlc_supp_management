"""Business rules for suppliers: validation, uniqueness, search, sort."""
from datetime import datetime, timezone
from typing import List, Optional

from app.errors import AppError, FieldMessages
from app.repositories.supplier_repository import SupplierRepository
from app.schemas.supplier import Status, SupplierIn

MAX_LENGTHS = {
    "companyName": 100,
    "contactName": 100,
    "email": 254,
    "phone": 20,
    "address": 300,
    "category": 50,
}
SEARCH_FIELDS = ("companyName", "contactName", "email", "category")


def utc_now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _is_valid_email(email: str) -> bool:
    if any(ch.isspace() for ch in email) or email.count("@") != 1:
        return False
    local, domain = email.split("@")
    if not local or "." not in domain:
        return False
    return all(domain.split("."))


class SupplierService:
    def __init__(self, repository: SupplierRepository) -> None:
        self._repo = repository

    # ---- queries -------------------------------------------------------
    def list_suppliers(
        self, search: Optional[str] = None, status: Optional[Status] = None
    ) -> List[dict]:
        items = self._repo.list_all()
        if status is not None:
            items = [i for i in items if i["status"] == Status(status).value]
        term = (search or "").strip().lower()
        if term:
            items = [
                i for i in items if any(term in i[f].lower() for f in SEARCH_FIELDS)
            ]
        return sorted(items, key=lambda i: i["companyName"].lower())

    def get_supplier(self, supplier_id: str) -> dict:
        item = self._repo.get(supplier_id)
        if item is None:
            raise self._not_found()
        return item

    # ---- commands ------------------------------------------------------
    def create_supplier(self, data: SupplierIn) -> dict:
        clean = self._validate(data, current=None)
        now = utc_now()
        clean["createdAt"] = now
        clean["updatedAt"] = now
        return self._repo.add(clean)

    def update_supplier(self, supplier_id: str, data: SupplierIn) -> dict:
        current = self._repo.get(supplier_id)
        if current is None:
            raise self._not_found()
        clean = self._validate(data, current=current)
        clean["updatedAt"] = utc_now()
        return self._repo.update(supplier_id, clean)

    def delete_supplier(self, supplier_id: str) -> None:
        if not self._repo.delete(supplier_id):
            raise self._not_found()

    # ---- helpers -------------------------------------------------------
    @staticmethod
    def _not_found() -> AppError:
        return AppError("not_found", 404, "Supplier not found.")

    def _validate(self, data: SupplierIn, current: Optional[dict]) -> dict:
        errors: FieldMessages = []
        clean = {}
        for field in MAX_LENGTHS:
            value = getattr(data, field)
            clean[field] = (value or "").strip()

        for field in ("companyName", "email"):
            if not clean[field]:
                errors.append((field, f"{field} is required."))
        for field, limit in MAX_LENGTHS.items():
            if len(clean[field]) > limit:
                errors.append((field, f"{field} must be at most {limit} characters."))
        if clean["email"] and len(clean["email"]) <= MAX_LENGTHS["email"]:
            if not _is_valid_email(clean["email"]):
                errors.append(("email", "email must be a valid email address."))

        raw_status = data.status.strip() if data.status is not None else None
        if raw_status is None:
            clean["status"] = current["status"] if current else Status.PENDING.value
        elif raw_status in {s.value for s in Status}:
            clean["status"] = raw_status
        else:
            errors.append(("status", "status must be Pending, Active or Inactive."))

        if errors:
            raise AppError(
                "validation_error", 400, "Please correct the highlighted fields.", errors
            )

        own_id = current["id"] if current else None
        name = clean["companyName"].lower()
        for other in self._repo.list_all():
            if other["id"] != own_id and other["companyName"].lower() == name:
                raise AppError(
                    "duplicate_name",
                    409,
                    "A supplier with this company name already exists.",
                    [("companyName", "A supplier with this company name already exists.")],
                )
        return clean
