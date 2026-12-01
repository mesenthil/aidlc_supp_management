import pytest

from app.api.suppliers import get_service
from app.main import app

URL = "/api/suppliers"


def make(client, name="Acme", **kw):
    payload = {"companyName": name, "email": f"{name.replace(' ', '').lower()}@x.com"}
    payload.update(kw)
    return client.post(URL, json=payload)


def assert_error(resp, status, code):
    assert resp.status_code == status
    err = resp.json()["error"]
    assert err["code"] == code
    assert isinstance(err["message"], str) and isinstance(err["fields"], list)
    return err


def test_create_returns_201_with_all_fields(client):
    r = make(client, contactName="Bob", status="Active")
    assert r.status_code == 201
    data = r.json()
    assert set(data) == {
        "id", "companyName", "contactName", "email", "phone",
        "address", "category", "status", "createdAt", "updatedAt",
    }
    assert data["id"] == "1" and data["status"] == "Active"
    assert data["phone"] == "" and data["createdAt"].endswith("Z")


def test_ignores_unknown_and_client_set_fields(client):
    r = make(client, id="99", createdAt="x", bogus=1)
    assert r.status_code == 201
    assert r.json()["id"] == "1" and r.json()["createdAt"] != "x"


def test_list_empty_then_sorted(client):
    assert client.get(URL).json() == []
    make(client, "banana")
    make(client, "Apple")
    r = client.get(URL)
    assert r.status_code == 200
    assert [s["companyName"] for s in r.json()] == ["Apple", "banana"]


def test_get_one(client):
    make(client)
    r = client.get(f"{URL}/1")
    assert r.status_code == 200 and r.json()["companyName"] == "Acme"


def test_update_put(client):
    make(client, contactName="Bob", status="Active")
    r = client.put(f"{URL}/1", json={"companyName": "Acme2", "email": "n@x.com"})
    assert r.status_code == 200
    d = r.json()
    assert d["companyName"] == "Acme2" and d["contactName"] == ""
    assert d["status"] == "Active" and d["id"] == "1"
    r = client.put(f"{URL}/1", json={"companyName": "Acme2", "email": "n@x.com", "status": None, "phone": None})
    assert r.status_code == 200 and r.json()["status"] == "Active"


def test_delete_204_then_404_and_no_id_reuse(client):
    make(client)
    r = client.delete(f"{URL}/1")
    assert r.status_code == 204 and r.content == b""
    assert_error(client.get(f"{URL}/1"), 404, "not_found")
    assert make(client).json()["id"] == "2"


def test_search_filter_and_combined(client):
    make(client, "Acme Steel", status="Active")
    make(client, "Acme Wood", status="Inactive")
    make(client, "Other", status="Active")
    names = lambda **p: [s["companyName"] for s in client.get(URL, params=p).json()]
    assert names(search="acme") == ["Acme Steel", "Acme Wood"]
    assert names(status="Active") == ["Acme Steel", "Other"]
    assert names(search="ACME", status="Active") == ["Acme Steel"]
    assert names(status="Pending") == []


def test_validation_400_lists_fields(client):
    err = assert_error(client.post(URL, json={"companyName": " ", "email": "bad"}), 400, "validation_error")
    assert {f["field"] for f in err["fields"]} == {"companyName", "email"}


def test_wrong_type_and_malformed_json_are_400(client):
    err = assert_error(client.post(URL, json={"companyName": 5, "email": "a@b.co"}), 400, "validation_error")
    assert err["fields"][0]["field"] == "companyName"
    r = client.post(URL, content="{not json", headers={"content-type": "application/json"})
    assert_error(r, 400, "validation_error")
    assert_error(client.post(URL, json=[1, 2]), 400, "validation_error")


def test_unknown_status_query_is_400(client):
    err = assert_error(client.get(URL, params={"status": "active"}), 400, "validation_error")
    assert err["fields"] == []


def test_invalid_status_in_body_is_400_with_field(client):
    err = assert_error(make(client, status="Gone"), 400, "validation_error")
    assert err["fields"][0]["field"] == "status"


def test_404_for_get_update_delete(client):
    assert_error(client.get(f"{URL}/5"), 404, "not_found")
    assert_error(client.put(f"{URL}/5", json={"companyName": "A", "email": "a@b.co"}), 404, "not_found")
    assert_error(client.delete(f"{URL}/5"), 404, "not_found")


def test_405_and_unknown_route(client):
    assert_error(client.patch(f"{URL}/1"), 405, "method_not_allowed")
    assert_error(client.get("/nope"), 404, "not_found")


def test_duplicate_name_409(client):
    make(client, "Acme")
    err = assert_error(make(client, "ACME"), 409, "duplicate_name")
    assert err["fields"][0]["field"] == "companyName"
    make(client, "Beta")
    assert_error(client.put(f"{URL}/2", json={"companyName": "acme", "email": "b@x.com"}), 409, "duplicate_name")


def test_unexpected_error_is_500_without_internals(client, caplog):
    class Boom:
        def list_suppliers(self, **kw):
            raise RuntimeError("secret internal detail")

    app.dependency_overrides[get_service] = lambda: Boom()
    with caplog.at_level("ERROR", logger="app"):
        r = client.get(URL)
    err = assert_error(r, 500, "internal_error")
    assert "secret" not in r.text and "RuntimeError" not in r.text
    assert err["fields"] == []
    assert sum("secret internal detail" in (rec.exc_text or "") or rec.exc_info is not None for rec in caplog.records) == 1
