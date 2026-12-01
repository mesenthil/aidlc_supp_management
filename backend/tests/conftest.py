import pytest
from fastapi.testclient import TestClient

from app.api.suppliers import get_service
from app.main import app
from app.repositories.supplier_repository import SupplierRepository
from app.services.supplier_service import SupplierService


@pytest.fixture
def client():
    """TestClient with a fresh empty store per test."""
    service = SupplierService(SupplierRepository())
    app.dependency_overrides[get_service] = lambda: service
    with TestClient(app, raise_server_exceptions=False) as c:
        yield c
    app.dependency_overrides.clear()
