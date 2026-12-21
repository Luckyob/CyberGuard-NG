from fastapi.testclient import TestClient

from app.main import app


def test_root_endpoint():
    with TestClient(app) as client:
        response = client.get("/")

    assert response.status_code == 200

    data = response.json()

    assert data["name"] == "CyberGuard NG"
    assert data["message"] == "CyberGuard NG API is running."
    assert data["documentation"] == "/api/docs"


def test_health_endpoint():
    with TestClient(app) as client:
        response = client.get("/health")

    assert response.status_code == 200

    data = response.json()

    assert data["status"] == "healthy"
    assert data["service"] == "CyberGuard NG API"


def test_api_status_endpoint():
    with TestClient(app) as client:
        response = client.get("/api/v1/status")

    assert response.status_code == 200

    data = response.json()

    assert data["status"] == "operational"
    assert data["version"] == "v1"
