from math import ceil

from sqlalchemy.orm import Session

from app.models.scan import ScanRecord


def get_user_scan_history(
    db: Session,
    user_id: int,
    page: int = 1,
    page_size: int = 20,
) -> dict:
    query = db.query(ScanRecord).filter(
        ScanRecord.user_id == user_id
    )

    total = query.count()

    records = (
        query
        .order_by(ScanRecord.created_at.desc(), ScanRecord.id.desc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )

    return {
        "items": records,
        "total": total,
        "page": page,
        "page_size": page_size,
        "pages": ceil(total / page_size) if total else 0,
    }


def get_user_scan(
    db: Session,
    user_id: int,
    scan_id: int,
) -> ScanRecord | None:
    return (
        db.query(ScanRecord)
        .filter(
            ScanRecord.id == scan_id,
            ScanRecord.user_id == user_id,
        )
        .first()
    )
