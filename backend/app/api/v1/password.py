from fastapi import APIRouter

from app.schemas.password import (
    PasswordAssessmentRequest,
    PasswordAssessmentResponse,
)
from app.services.password_service import assess_password


router = APIRouter(
    prefix="/password",
    tags=["Password Security"],
)


@router.post(
    "/assess",
    response_model=PasswordAssessmentResponse,
)
def assess_password_strength(
    request: PasswordAssessmentRequest,
):
    return assess_password(request.password)
