def test_password_assessment_endpoint(client):
    response = client.post(
        "/api/v1/password/assess",
        json={
            "password": "R8#mQ2!vLp9@T4$x",
        },
    )

    assert response.status_code == 200

    data = response.json()

    assert data["score"] >= 0
    assert data["score"] <= 100
    assert data["strength"] in [
        "Weak",
        "Fair",
        "Good",
        "Strong",
    ]
    assert data["assessed_locally"] is True


def test_weak_password_assessment(client):
    response = client.post(
        "/api/v1/password/assess",
        json={
            "password": "password123",
        },
    )

    assert response.status_code == 200
    assert response.json()["strength"] == "Weak"


def test_missing_password_rejected(client):
    response = client.post(
        "/api/v1/password/assess",
        json={},
    )

    assert response.status_code == 422


def test_empty_password_rejected(client):
    response = client.post(
        "/api/v1/password/assess",
        json={
            "password": "",
        },
    )

    assert response.status_code == 422


def test_whitespace_password_rejected(client):
    response = client.post(
        "/api/v1/password/assess",
        json={
            "password": "     ",
        },
    )

    assert response.status_code == 422


def test_excessively_long_password_rejected(client):
    response = client.post(
        "/api/v1/password/assess",
        json={
            "password": "A" * 129,
        },
    )

    assert response.status_code == 422
