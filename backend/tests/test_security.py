from app.core.security import (
    hash_password,
    password_needs_rehash,
    verify_password,
)


def test_password_hashing():
    password = "StrongPassword123!"

    hashed_password = hash_password(password)

    assert hashed_password != password
    assert hashed_password.startswith("$argon2")


def test_password_verification_success():
    password = "StrongPassword123!"
    hashed_password = hash_password(password)

    assert verify_password(password, hashed_password) is True


def test_password_verification_failure():
    hashed_password = hash_password("StrongPassword123!")

    assert verify_password(
        "IncorrectPassword123!",
        hashed_password,
    ) is False


def test_empty_password_rejected():
    try:
        hash_password("")
        assert False, "An empty password should be rejected."
    except ValueError:
        assert True


def test_invalid_hash_rejected():
    assert verify_password(
        "SomePassword123!",
        "invalid-hash",
    ) is False


def test_password_rehash_check():
    hashed_password = hash_password("StrongPassword123!")

    assert password_needs_rehash(hashed_password) is False
