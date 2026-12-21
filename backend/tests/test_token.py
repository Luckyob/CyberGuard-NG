from datetime import timedelta

from app.core.token import (
    create_access_token,
    verify_access_token,
)


def test_access_token_creation():
    token = create_access_token(subject="123")

    assert isinstance(token, str)
    assert len(token) > 20


def test_access_token_verification():
    token = create_access_token(subject="123")

    payload = verify_access_token(token)

    assert payload is not None
    assert payload["sub"] == "123"
    assert payload["type"] == "access"


def test_invalid_token_rejected():
    payload = verify_access_token("invalid.token.value")

    assert payload is None


def test_empty_token_rejected():
    assert verify_access_token("") is None


def test_token_with_custom_expiration():
    token = create_access_token(
        subject="456",
        expires_delta=timedelta(minutes=5),
    )

    payload = verify_access_token(token)

    assert payload is not None
    assert payload["sub"] == "456"


def test_empty_subject_rejected():
    try:
        create_access_token(subject="")
        assert False, "An empty subject should be rejected."
    except ValueError:
        assert True
