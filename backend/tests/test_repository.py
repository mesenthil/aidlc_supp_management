from app.repositories.supplier_repository import SupplierRepository


def make(name="Acme"):
    return {"companyName": name, "email": "a@b.co"}


def test_starts_empty_and_first_id_is_1():
    repo = SupplierRepository()
    assert repo.list_all() == []
    assert repo.add(make())["id"] == "1"


def test_ids_are_sequential_strings():
    repo = SupplierRepository()
    ids = [repo.add(make(f"S{i}"))["id"] for i in range(3)]
    assert ids == ["1", "2", "3"]


def test_id_not_reused_after_delete():
    repo = SupplierRepository()
    repo.add(make("A"))
    repo.add(make("B"))
    assert repo.delete("2") is True
    assert repo.add(make("C"))["id"] == "3"


def test_get_existing_and_missing():
    repo = SupplierRepository()
    repo.add(make())
    assert repo.get("1")["companyName"] == "Acme"
    assert repo.get("99") is None


def test_update_changes_fields_but_not_id():
    repo = SupplierRepository()
    repo.add(make())
    updated = repo.update("1", {"companyName": "New", "id": "777"})
    assert updated["companyName"] == "New"
    assert updated["id"] == "1"
    assert repo.get("1")["companyName"] == "New"
    assert repo.update("42", {"companyName": "x"}) is None


def test_delete_removes_and_reports_missing():
    repo = SupplierRepository()
    repo.add(make())
    assert repo.delete("1") is True
    assert repo.get("1") is None
    assert repo.delete("1") is False


def test_returned_items_are_copies():
    repo = SupplierRepository()
    repo.add(make())
    repo.get("1")["companyName"] = "Mutated"
    repo.list_all()[0]["companyName"] = "Mutated"
    assert repo.get("1")["companyName"] == "Acme"
