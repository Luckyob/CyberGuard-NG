from app.services.password_service import (
    assess_password,
    calculate_entropy,
    calculate_character_pool,
    contains_sequential_pattern,
)


def test_character_pool_calculation():
    password = "Abc123!"

    pool = calculate_character_pool(password)

    assert pool == 26 + 26 + 10 + 32


def test_entropy_calculation():
    password = "Abc123!"

    entropy = calculate_entropy(password)

    assert entropy > 0


def test_empty_password_entropy():
    assert calculate_entropy("") == 0.0


def test_sequential_pattern_detection():
    assert contains_sequential_pattern("MyPassword123!")
    assert contains_sequential_pattern("MyPassword321!")
    assert not contains_sequential_pattern("R8#mQ2!vLp9@")


def test_common_password_detection():
    result = assess_password("password123")

    assert result["score"] < 50
    assert result["strength"] == "Weak"
    assert any(
        "commonly used" in finding.lower()
        for finding in result["findings"]
    )


def test_strong_password_assessment():
    result = assess_password("R8#mQ2!vLp9@T4$x")

    assert result["score"] >= 60
    assert result["strength"] in ["Good", "Strong"]
    assert result["entropy_bits"] > 0


def test_repeated_character_detection():
    result = assess_password("AAAAAAAAAAAA")

    assert any(
        "repeated" in finding.lower()
        for finding in result["findings"]
    )


def test_password_assessment_response_structure():
    result = assess_password("SecureExample#482")

    assert "score" in result
    assert "strength" in result
    assert "entropy_bits" in result
    assert "findings" in result
    assert "recommendations" in result
    assert result["assessed_locally"] is True
