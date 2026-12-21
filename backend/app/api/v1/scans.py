from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.scan import (
    ScanHistoryResponse,
    ScanRecordResponse,
)
from app.services.scan_service import (
    get_user_scan,
    get_user_scan_history,
)


router = APIRouter(
    prefix="/scans",
    tags=["Scan History"],
)


DatabaseSession = Annotated[Session, Depends(get_db)]

CurrentUser = Annotated[
    User,
    Depends(get_current_user),
]


@router.get(
    "/history",
    response_model=ScanHistoryResponse,
)
def scan_history(
    db: DatabaseSession,
    current_user: CurrentUser,
    page: Annotated[int, Query(ge=1)] = 1,
    page_size: Annotated[int, Query(ge=1, le=100)] = 20,
):
    return get_user_scan_history(
        db=db,
        user_id=current_user.id,
        page=page,
        page_size=page_size,
    )


@router.get(
    "/{scan_id}",
    response_model=ScanRecordResponse,
)
def scan_details(
    scan_id: int,
    db: DatabaseSession,
    current_user: CurrentUser,
):
    record = get_user_scan(
        db=db,
        user_id=current_user.id,
        scan_id=scan_id,
    )

    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Scan record not found.",
        )

    return record
