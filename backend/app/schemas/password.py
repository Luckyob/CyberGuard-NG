from pydantic import BaseModel, ConfigDict, Field, field_validator


class PasswordAssessmentRequest(BaseModel):
    password: str = Field(
        min_length=1,
        max_length=128,
    )

    model_config = ConfigDict(
        str_strip_whitespace=False,
    )

    @field_validator("password")
    @classmethod
    def validate_password(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Password cannot be empty or whitespace only.")

        return value


class PasswordAssessmentResponse(BaseModel):
    score: int
    strength: str
    entropy_bits: float
    estimated_crack_resistance: str
    findings: list[str]
    recommendations: list[str]
    assessed_locally: bool = True
