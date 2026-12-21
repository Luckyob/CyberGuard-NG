from pydantic import BaseModel, ConfigDict, Field, field_validator


class PhishingAnalysisRequest(BaseModel):
    message: str = Field(
        min_length=10,
        max_length=10000,
        description="Message or email content to examine for phishing indicators.",
    )

    model_config = ConfigDict(
        str_strip_whitespace=True,
    )

    @field_validator("message")
    @classmethod
    def validate_message(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Message cannot be empty.")

        return value


class PhishingAnalysisResponse(BaseModel):
    risk_score: int
    risk_level: str
    verdict: str
    findings: list[str]
    recommendations: list[str]
    detected_urls: list[str]
    indicators_detected: int
    assessed_locally: bool = True
    provider: str = "CyberGuard NG"

    model_config = ConfigDict(from_attributes=True)
