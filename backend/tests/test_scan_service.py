from app.models.scan import ScanRecord
from app.models.user import User
from app.services.scan_service import (
    get_user_scan,
    get_user_scan_history,
)


def create_user(db, email):
    user = User(
        full_name="Service Test User",
        email=email,
        password_hash="test-password-hash",
        role="user",
        is_active=True,
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return user


def test_scan_history_pagination(db_session):
    user = create_user(
        db_session,
        "pagination@example.com",
    )

    for index in range(5):
        db_session.add(
            ScanRecord(
                user_id=user.id,
                scan_type="url_scan",
                target=f"https://example{index}.com",
                status="completed",
            )
        )

    db_session.commit()

    result = get_user_scan_history(
        db=db_session,
        user_id=user.id,
        page=1,
        page_size=2,
    )

    assert result["total"] == 5
    assert len(result["items"]) == 2
    assert result["page"] == 1
    assert result["page_size"] == 2
    assert result["pages"] == 3


def test_scan_history_is_user_specific(db_session):
    first_user = create_user(
        db_session,
        "first@example.com",
    )

    second_user = create_user(
        db_session,
        "second@example.com",
    )

    db_session.add(
        ScanRecord(
            user_id=first_user.id,
            scan_type="url_scan",
            target="https://example.com",
            status="completed",
        )
    )

    db_session.commit()

    result = get_user_scan_history(
        db=db_session,
        user_id=second_user.id,
    )

    assert result["total"] == 0
    assert result["items"] == []


def test_get_user_scan_returns_correct_record(db_session):
    user = create_user(
        db_session,
        "record@example.com",
    )

    scan = ScanRecord(
        user_id=user.id,
        scan_type="file_scan",
        target="document.pdf",
        status="completed",
    )

    db_session.add(scan)
    db_session.commit()
    db_session.refresh(scan)

    result = get_user_scan(
        db=db_session,
        user_id=user.id,
        scan_id=scan.id,
    )

    assert result is not None
    assert result.id == scan.id


def test_user_cannot_access_another_users_scan(db_session):
    first_user = create_user(
        db_session,
        "owner@example.com",
    )

    second_user = create_user(
        db_session,
        "visitor@example.com",
    )

    scan = ScanRecord(
        user_id=first_user.id,
        scan_type="url_scan",
        target="https://example.com",
        status="completed",
    )

    db_session.add(scan)
    db_session.commit()
    db_session.refresh(scan)

    result = get_user_scan(
        db=db_session,
        user_id=second_user.id,
        scan_id=scan.id,
    )

    assert result is None
