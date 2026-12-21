import pytest

from app.services.url_scan_service import (
    UnsafeURLTargetError,
    validate_public_url,
)


@pytest.mark.parametrize(
    "url",
    [
        "https://example.com",
        "http://example.org/path",
        "https://www.example.com:443",
    ],
)
def test_valid_public_url(url):
    assert validate_public_url(url) == url


@pytest.mark.parametrize(
    "url",
    [
        "ftp://example.com",
        "javascript:alert(1)",
        "http://localhost",
        "http://127.0.0.1",
        "http://192.168.1.1",
        "http://10.0.0.1",
        "http://172.16.0.1",
        "http://example.local",
        "http://user:password@example.com",
        "not-a-valid-url",
    ],
)
def test_unsafe_url_rejected(url):
    with pytest.raises(UnsafeURLTargetError):
        validate_public_url(url)


def test_url_with_credentials_rejected():
    with pytest.raises(UnsafeURLTargetError):
        validate_public_url(
            "https://user:secret@example.com"
        )


def test_reserved_ip_rejected():
    with pytest.raises(UnsafeURLTargetError):
        validate_public_url(
            "http://169.254.169.254"
        )
