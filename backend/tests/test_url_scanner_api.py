from app.core.token import create_access_token
from app.models.user import User


def create_authenticated_user(db_session):
    user = User(
        full_name="URL Scanner Test User",
        email="urlscanner@example.com",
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


def test_url_submission_requires_authentication(client):
    response = client.post(
        "/api/v1/url-scanner/submit",
        json={"url": "https://example.com"},
    )

    assert response.status_code == 401


def test_url_submission_without_api_key(client, db_session, monkeypatch):
    from app.core.config import settings

    monkeypatch.setattr(
        settings,
        "VIRUSTOTAL_API_KEY",
        None,
    )

    headers = create_authenticated_user(db_session)

    response = client.post(
        "/api/v1/url-scanner/submit",
        headers=headers,
        json={"url": "https://example.com"},
    )

    assert response.status_code == 503


def test_invalid_url_rejected_by_api(client, db_session):
    headers = create_authenticated_user(db_session)

    response = client.post(
        "/api/v1/url-scanner/submit",
        headers=headers,
        json={"url": "not-a-valid-url"},
    )

    assert response.status_code == 422


def test_unknown_scan_report_returns_404(client, db_session):
    headers = create_authenticated_user(db_session)

    response = client.get(
        "/api/v1/url-scanner/reports/nonexistent-scan",
        headers=headers,
    )

    assert response.status_code == 404
