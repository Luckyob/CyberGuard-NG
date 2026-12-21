from app.core.token import create_access_token
from app.models.scan import ScanRecord
from app.models.user import User


def create_authenticated_user(db_session):
    user = User(
        full_name="Scan Test User",
        email="scanuser@example.com",
        password_hash="test-password-hash",
        role="user",
        is_active=True,
        is_verified=True,
    )

    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)

    token = create_access_token(subject=str(user.id))

    return user, {
        "Authorization": f"Bearer {token}",
    }


def test_scan_history_requires_authentication(client):
    response = client.get("/api/v1/scans/history")

    assert response.status_code == 401


def test_empty_scan_history(client, db_session):
    user, headers = create_authenticated_user(db_session)

    response = client.get(
        "/api/v1/scans/history",
        headers=headers,
    )

    assert response.status_code == 200

    data = response.json()

    assert data["total"] == 0
    assert data["items"] == []
    assert data["page"] == 1


def test_scan_history_returns_user_records(client, db_session):
    user, headers = create_authenticated_user(db_session)

    scan = ScanRecord(
        user_id=user.id,
        scan_type="url_scan",
        target="https://example.com",
        status="completed",
        risk_level="low",
        summary="Test scan record.",
        result={"safe": True},
    )

    db_session.add(scan)
    db_session.commit()

    response = client.get(
        "/api/v1/scans/history",
        headers=headers,
    )

    assert response.status_code == 200

    data = response.json()

    assert data["total"] == 1
    assert len(data["items"]) == 1
    assert data["items"][0]["scan_type"] == "url_scan"


def test_scan_details_returns_record(client, db_session):
    user, headers = create_authenticated_user(db_session)

    scan = ScanRecord(
        user_id=user.id,
        scan_type="url_scan",
        target="https://example.com",
        status="completed",
        risk_level="low",
        summary="Test scan record.",
        result={"safe": True},
    )

    db_session.add(scan)
    db_session.commit()
    db_session.refresh(scan)

    response = client.get(
        f"/api/v1/scans/{scan.id}",
        headers=headers,
    )

    assert response.status_code == 200
    assert response.json()["id"] == scan.id
    assert response.json()["target"] == "https://example.com"


def test_scan_details_returns_404_for_unknown_record(client, db_session):
    _, headers = create_authenticated_user(db_session)

    response = client.get(
        "/api/v1/scans/99999",
        headers=headers,
    )

    assert response.status_code == 404
