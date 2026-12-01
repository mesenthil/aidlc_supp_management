"""In-memory supplier store. Data is lost when the process stops."""
from typing import Dict, List, Optional


class SupplierRepository:
    def __init__(self) -> None:
        self._items: Dict[str, dict] = {}
        self._counter = 0  # ids are never reused, even after delete

    def list_all(self) -> List[dict]:
        return [dict(item) for item in self._items.values()]

    def get(self, supplier_id: str) -> Optional[dict]:
        item = self._items.get(supplier_id)
        return dict(item) if item is not None else None

    def add(self, fields: dict) -> dict:
        self._counter += 1
        item = dict(fields)
        item["id"] = str(self._counter)
        self._items[item["id"]] = item
        return dict(item)

    def update(self, supplier_id: str, fields: dict) -> Optional[dict]:
        current = self._items.get(supplier_id)
        if current is None:
            return None
        # id is never overwritten by caller-provided fields
        current.update({k: v for k, v in fields.items() if k != "id"})
        return dict(current)

    def delete(self, supplier_id: str) -> bool:
        return self._items.pop(supplier_id, None) is not None
