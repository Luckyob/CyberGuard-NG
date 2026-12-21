from datetime import datetime
from typing import Any

from pydantic import BaseModel, ConfigDict, Field


class ScanRecordResponse(BaseModel):
    id: int
    scan_type: str
    target: str
    status: str
    risk_level: str | None = None
    summary: str | None = None
    result: dict[str, Any] | list[Any] | None = None
    created_at: datetime
    completed_at: datetime | None = None

    model_config = ConfigDict(from_attributes=True)


class ScanHistoryResponse(BaseModel):
    items: list[ScanRecordResponse]
    total: int
    page: int
    page_size: int
    pages: int
