from pydantic import BaseModel, ConfigDict, Field, HttpUrl


class URLScanRequest(BaseModel):
    url: HttpUrl = Field(
        description="Public HTTP or HTTPS URL to submit for analysis."
    )

    model_config = ConfigDict(
        str_strip_whitespace=True,
    )


class URLScanSubmissionResponse(BaseModel):
    scan_id: str
    status: str
    submitted_url: str
    provider: str
    report_url: str
    message: str


class URLScanResultResponse(BaseModel):
    scan_id: str
    status: str
    submitted_url: str
    malicious: int | None = None
    suspicious: int | None = None
    harmless: int | None = None
    undetected: int | None = None
    total_engines: int | None = None
    provider: str = "VirusTotal"
    report_url: str
    message: str
