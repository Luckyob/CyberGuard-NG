from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field, IPvAnyAddress


class IPReputationRequest(BaseModel):
    ip_address: IPvAnyAddress = Field(
        description="Public IPv4 or IPv6 address to investigate."
    )


class IPReputationResponse(BaseModel):
    ip_address: str
    is_public: bool
    abuse_confidence_score: int
    country_code: str | None = None
    usage_type: str | None = None
    isp: str | None = None
    domain: str | None = None
    total_reports: int
    distinct_reporters: int
    last_reported_at: datetime | None = None
    provider: str = "AbuseIPDB"
    report_url: str
    message: str

    model_config = ConfigDict(from_attributes=True)
