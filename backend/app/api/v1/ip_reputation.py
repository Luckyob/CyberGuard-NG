from datetime import datetime, timezone
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.scan import ScanRecord
from app.models.user import User
from app.schemas.ip_reputation import (
    IPReputationRequest,
    IPReputationResponse,
)
from app.services.ip_reputation_service import (
    IPReputationConfigurationError,
    IPReputationRateLimitError,
    IPReputationRequestError,
    InvalidIPAddressError,
    investigate_ip_address,
)


router = APIRouter(
    prefix="/ip-reputation",
    tags=["IP Reputation"],
)


DatabaseSession = Annotated[Session, Depends(get_db)]

CurrentUser = Annotated[
    User,
    Depends(get_current_user),
]


def handle_ip_reputation_error(exc: Exception) -> HTTPException:
    if isinstance(exc, InvalidIPAddressError):
        return HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(exc),
        )

    if isinstance(exc, IPReputationConfigurationError):
        return HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        )

    if isinstance(exc, IPReputationRateLimitError):
        return HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=str(exc),
        )

    return HTTPException(
        status_code=status.HTTP_502_BAD_GATEWAY,
        detail=str(exc),
    )


@router.post(
    "/check",
    response_model=IPReputationResponse,
)
async def check_ip_reputation(
    request: IPReputationRequest,
    db: DatabaseSession,
    current_user: CurrentUser,
):
    ip_address = str(request.ip_address)

    try:
        result = await investigate_ip_address(ip_address)

    except (
        InvalidIPAddressError,
        IPReputationConfigurationError,
        IPReputationRateLimitError,
        IPReputationRequestError,
    ) as exc:
        raise handle_ip_reputation_error(exc) from exc

    scan_record = ScanRecord(
        user_id=current_user.id,
        scan_type="ip_reputation",
        target=result["ip_address"],
        status="completed",
        risk_level=(
            "high"
            if result["abuse_confidence_score"] >= 75
            else "medium"
            if result["abuse_confidence_score"] >= 25
            else "low"
        ),
        summary=(
            "AbuseIPDB investigation completed. "
            f"Abuse confidence score: "
            f"{result['abuse_confidence_score']}%."
        ),
        result=result,
        completed_at=datetime.now(timezone.utc),
    )

    try:
        db.add(scan_record)
        db.commit()

    except Exception as exc:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=(
                "The IP investigation completed, but its "
                "history could not be saved."
            ),
        ) from exc

    return result
