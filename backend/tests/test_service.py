import re

import pytest

from app.errors import AppError
from app.repositories.supplier_repository import SupplierRepository
from app.schemas.supplier import Status, SupplierIn
from app.services.supplier_service import SupplierService, utc_now


@pytest.fixture
def svc():
    return SupplierService(SupplierRepository())


def body(**kw):
    base = {"companyName": "Acme", "email": "a@acme.com"}
    base.update(kw)
    return SupplierIn(**base)


def fields_of(exc):
    return {f: m for f, m in exc.value.fields}


def test_create_defaults_and_trimming(svc):
    s = svc.create_supplier(body(companyName="  Acme  ", contactName=" Bob "))
    assert s["id"] == "1"
    assert s["companyName"] == "Acme"
    assert s["contactName"] == "Bob"
    assert s["phone"] == "" and s["address"] == "" and s["category"] == ""
    assert s["status"] == "Pending"
    assert s["createdAt"] == s["updatedAt"]
    assert re.fullmatch(r"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ", s["createdAt"])
    assert re.fullmatch(r"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ", utc_now())


def test_required_fields_reported_together(svc):
    with pytest.raises(AppError) as exc:
        svc.create_supplier(SupplierIn(companyName="   ", email=None))
    assert exc.value.code == "validation_error" and exc.value.status == 400
    assert set(fields_of(exc)) == {"companyName", "email"}
    assert "required" in fields_of(exc)["companyName"]


@pytest.mark.parametrize(
    "email",
    ["plain", "a@b", "@b.com", "a@@b.com", "a b@c.com", "a@b..com", "a@.com", "a@b.com."],
)
def test_invalid_emails_rejected(svc, email):
    with pytest.raises(AppError) as exc:
        svc.create_supplier(body(email=email))
    assert "email" in fields_of(exc)


def test_valid_email_accepted(svc):
    assert svc.create_supplier(body(email="first.last@sub.example.org"))["id"] == "1"


def test_length_limits(svc):
    svc.create_supplier(body(companyName="x" * 100, phone="1" * 20))  # exactly at limit
    with pytest.raises(AppError) as exc:
        svc.create_supplier(
            body(
                companyName="y" * 101,
                contactName="c" * 101,
                phone="1" * 21,
                address="a" * 301,
                category="k" * 51,
                email="e" * 250 + "@x.com",
            )
        )
    assert set(fields_of(exc)) == {
        "companyName", "contactName", "phone", "address", "category", "email",
    }


def test_status_validation_and_default_keep(svc):
    with pytest.raises(AppError) as exc:
        svc.create_supplier(body(status="active"))  # case sensitive
    assert "status" in fields_of(exc)
    created = svc.create_supplier(body(status="Active"))
    kept = svc.update_supplier(created["id"], body(contactName="New"))
    assert kept["status"] == "Active"
    changed = svc.update_supplier(created["id"], body(status="Inactive"))
    assert changed["status"] == "Inactive"


def test_null_status_treated_as_omitted(svc):
    created = svc.create_supplier(body(status=None))
    assert created["status"] == "Pending"


def test_duplicate_name_case_insensitive_on_create(svc):
    svc.create_supplier(body(companyName="Acme"))
    with pytest.raises(AppError) as exc:
        svc.create_supplier(body(companyName=" ACME "))
    assert exc.value.code == "duplicate_name" and exc.value.status == 409
    assert "companyName" in fields_of(exc)


def test_duplicate_name_on_update_excludes_own_record(svc):
    a = svc.create_supplier(body(companyName="Acme"))
    b = svc.create_supplier(body(companyName="Beta"))
    again = svc.update_supplier(a["id"], body(companyName="ACME"))  # own record ok
    assert again["companyName"] == "ACME"
    with pytest.raises(AppError) as exc:
        svc.update_supplier(b["id"], body(companyName="acme"))
    assert exc.value.code == "duplicate_name"


def test_update_replaces_fields_and_keeps_id_created(svc):
    s = svc.create_supplier(body(contactName="Bob", phone="123"))
    u = svc.update_supplier(s["id"], body(companyName="Acme2"))
    assert u["id"] == s["id"] and u["createdAt"] == s["createdAt"]
    assert u["contactName"] == "" and u["phone"] == ""  # PUT replaces


def test_not_found_paths(svc):
    for call in (
        lambda: svc.get_supplier("9"),
        lambda: svc.update_supplier("9", body()),
        lambda: svc.delete_supplier("9"),
    ):
        with pytest.raises(AppError) as exc:
            call()
        assert exc.value.code == "not_found" and exc.value.status == 404


def test_delete_frees_name(svc):
    s = svc.create_supplier(body(companyName="Acme"))
    svc.delete_supplier(s["id"])
    assert svc.create_supplier(body(companyName="Acme"))["id"] == "2"


def test_list_sorted_case_insensitively(svc):
    for n in ("banana", "Apple", "cherry", "Avocado"):
        svc.create_supplier(body(companyName=n, email=f"{n}@x.com"))
    assert [s["companyName"] for s in svc.list_suppliers()] == [
        "Apple", "Avocado", "banana", "cherry",
    ]


def test_search_fields_and_blank_term(svc):
    svc.create_supplier(body(companyName="Acme", email="x@one.com", contactName="Zed", category="Steel"))
    svc.create_supplier(body(companyName="Beta", email="y@two.com", contactName="Amy", category="Wood"))
    names = lambda **kw: [s["companyName"] for s in svc.list_suppliers(**kw)]
    assert names(search="ACM") == ["Acme"]
    assert names(search="amy") == ["Beta"]
    assert names(search="TWO.com") == ["Beta"]
    assert names(search="steel") == ["Acme"]
    assert names(search="  ") == ["Acme", "Beta"]
    assert names(search="nomatch") == []


def test_status_filter_combines_with_search(svc):
    svc.create_supplier(body(companyName="Acme Steel", status="Active"))
    svc.create_supplier(body(companyName="Acme Wood", email="w@x.com", status="Inactive"))
    svc.create_supplier(body(companyName="Other", email="o@x.com", status="Active"))
    names = lambda **kw: [s["companyName"] for s in svc.list_suppliers(**kw)]
    assert names(status=Status.ACTIVE) == ["Acme Steel", "Other"]
    assert names(search="acme", status=Status.ACTIVE) == ["Acme Steel"]
    assert names(status=Status.PENDING) == []
