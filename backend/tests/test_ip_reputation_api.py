import pytest

from app.core.token import create_access_token
from app.models.scan import ScanRecord
from app.models.user import User


def create_authenticated_user(db_session):
    user = User(
        full_name="IP Reputation Test User",
        email="ipreputation@example.com",
        password_hash="test-password-hash",
        role="user",
        is_active=True,
        is_verified=True,
    )

    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)

    token = create_access_token(subject=str(user.id))

    return {
        "Authorization": f"Bearer {token}",
    }


def test_ip_check_requires_authentication(client):
    response = client.post(
        "/api/v1/ip-reputation/check",
        json={"ip_address": "8.8.8.8"},
    )

    assert response.status_code == 401


def test_ip_check_rejects_invalid_address(client, db_session):
    headers = create_authenticated_user(db_session)

    response = client.post(
        "/api/v1/ip-reputation/check",
        headers=headers,
        json={"ip_address": "999.999.999.999"},
    )

    assert response.status_code == 422


def test_ip_check_rejects_private_address(client, db_session):
    headers = create_authenticated_user(db_session)

    response = client.post(
        "/api/v1/ip-reputation/check",
        headers=headers,
        json={"ip_address": "192.168.1.1"},
    )

    assert response.status_code == 422


def test_ip_check_without_api_key(client, db_session, monkeypatch):
    from app.core.config import settings

    monkeypatch.setattr(
        settings,
        "ABUSEIPDB_API_KEY",
        None,
    )

    headers = create_authenticated_user(db_session)

    response = client.post(
        "/api/v1/ip-reputation/check",
        headers=headers,
        json={"ip_address": "8.8.8.8"},
    )

    assert response.status_code == 503


def test_successful_ip_check_saves_scan_history(
    client,
    db_session,
    monkeypatch,
):
    from app.api.v1 import ip_reputation

    async def mock_investigation(ip_address):
        return {
            "ip_address": ip_address,
            "is_public": True,
            "abuse_confidence_score": 85,
            "country_code": "US",
            "usage_type": "Data Center",
            "isp": "Example ISP",
            "domain": "example.com",
            "total_reports": 12,
            "distinct_reporters": 8,
            "last_reported_at": None,
            "provider": "AbuseIPDB",
            "report_url": (
                f"https://www.abuseipdb.com/check/{ip_address}"
            ),
            "message": "IP reputation investigation completed.",
        }

    monkeypatch.setattr(
        ip_reputation,
        "investigate_ip_address",
        mock_investigation,
    )

    headers = create_authenticated_user(db_session)

    response = client.post(
        "/api/v1/ip-reputation/check",
        headers=headers,
        json={"ip_address": "8.8.8.8"},
    )

    assert response.status_code == 200
    assert response.json()["abuse_confidence_score"] == 85

    saved_record = (
        db_session.query(ScanRecord)
        .filter(
            ScanRecord.scan_type == "ip_reputation",
            ScanRecord.target == "8.8.8.8",
        )
        .first()
    )

    assert saved_record is not None
    assert saved_record.status == "completed"
    assert saved_record.risk_level == "high"


def test_ip_check_rejects_missing_address(client, db_session):
    headers = create_authenticated_user(db_session)

    response = client.post(
        "/api/v1/ip-reputation/check",
        headers=headers,
        json={},
    )

    assert response.status_code == 422
