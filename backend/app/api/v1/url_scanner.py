from datetime import datetime, timezone
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.scan import ScanRecord
from app.models.user import User
from app.schemas.url_scan import (
    URLScanRequest,
    URLScanResultResponse,
    URLScanSubmissionResponse,
)
from app.services.url_scan_service import (
    UnsafeURLTargetError,
    VirusTotalConfigurationError,
    VirusTotalRateLimitError,
    VirusTotalRequestError,
    retrieve_url_analysis,
    submit_url_for_analysis,
)


router = APIRouter(
    prefix="/url-scanner",
    tags=["URL Security Scanner"],
)


DatabaseSession = Annotated[Session, Depends(get_db)]

CurrentUser = Annotated[
    User,
    Depends(get_current_user),
]


def handle_scan_error(exc: Exception) -> HTTPException:
    if isinstance(exc, UnsafeURLTargetError):
        return HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(exc),
        )

    if isinstance(exc, VirusTotalConfigurationError):
        return HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        )

    if isinstance(exc, VirusTotalRateLimitError):
        return HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=str(exc),
        )

    return HTTPException(
        status_code=status.HTTP_502_BAD_GATEWAY,
        detail=str(exc),
    )


@router.post(
    "/submit",
    response_model=URLScanSubmissionResponse,
    status_code=status.HTTP_202_ACCEPTED,
)
async def submit_url_scan(
    request: URLScanRequest,
    db: DatabaseSession,
    current_user: CurrentUser,
):
    submitted_url = str(request.url)

    try:
        result = await submit_url_for_analysis(
            submitted_url
        )

    except (
        UnsafeURLTargetError,
        VirusTotalConfigurationError,
        VirusTotalRateLimitError,
        VirusTotalRequestError,
    ) as exc:
        raise handle_scan_error(exc) from exc

    scan_record = ScanRecord(
        user_id=current_user.id,
        scan_type="url_scan",
        target=result["submitted_url"],
        status="queued",
        summary="URL submitted to VirusTotal for analysis.",
        result={
            "scan_id": result["scan_id"],
            "provider": result["provider"],
            "report_url": result["report_url"],
        },
    )

    try:
        db.add(scan_record)
        db.commit()

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="The scan was submitted, but its history could not be saved.",
        )

    return result


@router.get(
    "/reports/{scan_id}",
    response_model=URLScanResultResponse,
)
async def get_url_scan_report(
    scan_id: str,
    db: DatabaseSession,
    current_user: CurrentUser,
):
    scan_record = (
        db.query(ScanRecord)
        .filter(
            ScanRecord.user_id == current_user.id,
            ScanRecord.scan_type == "url_scan",
            ScanRecord.result["scan_id"].as_string() == scan_id,
        )
        .first()
    )

    if scan_record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="URL scan report not found.",
        )

    try:
        result = await retrieve_url_analysis(scan_id)

    except (
        UnsafeURLTargetError,
        VirusTotalConfigurationError,
        VirusTotalRateLimitError,
        VirusTotalRequestError,
    ) as exc:
        raise handle_scan_error(exc) from exc

    result["submitted_url"] = scan_record.target

    if result["status"] == "completed":
        malicious = result["malicious"] or 0
        suspicious = result["suspicious"] or 0

        if malicious > 0:
            risk_level = "high"
        elif suspicious > 0:
            risk_level = "medium"
        elif result["total_engines"] is not None:
            risk_level = "low"
        else:
            risk_level = "unknown"

        result["risk_level"] = risk_level

        scan_record.status = "completed"
        scan_record.risk_level = risk_level
        scan_record.summary = (
            f"VirusTotal analysis completed. "
            f"Malicious detections: {malicious}; "
            f"suspicious detections: {suspicious}."
        )
        scan_record.result = result
        scan_record.completed_at = datetime.now(timezone.utc)

        db.commit()

    else:
        result["risk_level"] = None

    return result
