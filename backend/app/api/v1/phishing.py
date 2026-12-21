from typing import Annotated

from fastapi import APIRouter, Depends

from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.phishing import (
    PhishingAnalysisRequest,
    PhishingAnalysisResponse,
)
from app.services.phishing_service import analyze_phishing_message


router = APIRouter(
    prefix="/phishing",
    tags=["Phishing Protection"],
)


CurrentUser = Annotated[
    User,
    Depends(get_current_user),
]


@router.post(
    "/analyze",
    response_model=PhishingAnalysisResponse,
)
def analyze_message(
    request: PhishingAnalysisRequest,
    current_user: CurrentUser,
):
    return analyze_phishing_message(request.message)
