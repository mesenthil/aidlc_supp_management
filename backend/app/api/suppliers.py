"""Supplier routes. No business rules here; they live in the service."""
from typing import List, Optional

from fastapi import APIRouter, Depends, Response

from app.repositories.supplier_repository import SupplierRepository
from app.schemas.supplier import Status, SupplierIn, SupplierOut
from app.services.supplier_service import SupplierService

router = APIRouter(prefix="/api/suppliers", tags=["suppliers"])

# Single in-memory store for the single backend process.
_repository = SupplierRepository()
_service = SupplierService(_repository)


def get_service() -> SupplierService:
    return _service


@router.get("", response_model=List[SupplierOut])
def list_suppliers(
    search: Optional[str] = None,
    status: Optional[Status] = None,
    service: SupplierService = Depends(get_service),
):
    return service.list_suppliers(search=search, status=status)


@router.post("", response_model=SupplierOut, status_code=201)
def create_supplier(body: SupplierIn, service: SupplierService = Depends(get_service)):
    return service.create_supplier(body)


@router.get("/{supplier_id}", response_model=SupplierOut)
def get_supplier(supplier_id: str, service: SupplierService = Depends(get_service)):
    return service.get_supplier(supplier_id)


@router.put("/{supplier_id}", response_model=SupplierOut)
def update_supplier(
    supplier_id: str, body: SupplierIn, service: SupplierService = Depends(get_service)
):
    return service.update_supplier(supplier_id, body)


@router.delete("/{supplier_id}", status_code=204)
def delete_supplier(supplier_id: str, service: SupplierService = Depends(get_service)):
    service.delete_supplier(supplier_id)
    return Response(status_code=204)
