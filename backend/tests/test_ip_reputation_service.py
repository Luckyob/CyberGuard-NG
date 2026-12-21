import pytest

from app.services.ip_reputation_service import (
    InvalidIPAddressError,
    validate_public_ip,
)


@pytest.mark.parametrize(
    "ip_address",
    [
        "8.8.8.8",
        "1.1.1.1",
        "208.67.222.222",
        "2606:4700:4700::1111",
    ],
)
def test_valid_public_ip_addresses(ip_address):
    assert validate_public_ip(ip_address) == ip_address


@pytest.mark.parametrize(
    "ip_address",
    [
        "127.0.0.1",
        "10.0.0.1",
        "172.16.0.1",
        "192.168.1.1",
        "169.254.169.254",
        "::1",
        "fc00::1",
        "fe80::1",
    ],
)
def test_private_or_non_public_addresses_rejected(ip_address):
    with pytest.raises(InvalidIPAddressError):
        validate_public_ip(ip_address)


@pytest.mark.parametrize(
    "ip_address",
    [
        "not-an-ip",
        "",
        "example.com",
        "999.999.999.999",
    ],
)
def test_invalid_ip_addresses_rejected(ip_address):
    with pytest.raises(InvalidIPAddressError):
        validate_public_ip(ip_address)


def test_ipv6_address_is_normalized():
    result = validate_public_ip("2606:4700:4700:0000:0000:0000:0000:1111")

    assert result == "2606:4700:4700::1111"
