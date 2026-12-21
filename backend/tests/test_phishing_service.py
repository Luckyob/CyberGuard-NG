import pytest

from app.services.phishing_service import (
    analyze_phishing_message,
    extract_urls,
    inspect_url_structure,
)


def test_detects_credential_request():
    result = analyze_phishing_message(
        "Please confirm your password immediately to maintain access to your account."
    )

    assert result["risk_score"] > 0
    assert any(
        "login information" in finding.lower()
        for finding in result["findings"]
    )


def test_detects_urgency_language():
    result = analyze_phishing_message(
        "Urgent action required. Your account will be suspended unless you act immediately."
    )

    assert result["risk_score"] >= 40
    assert result["risk_level"] in {"medium", "high"}


def test_detects_otp_request():
    result = analyze_phishing_message(
        "Send your OTP to complete this account verification process."
    )

    assert any(
        "one-time password" in finding.lower()
        for finding in result["findings"]
    )


def test_detects_financial_pressure():
    result = analyze_phishing_message(
        "Transfer funds immediately to claim your reward and confirm your bank account details."
    )

    assert result["risk_score"] > 0


def test_extracts_urls():
    message = (
        "Please visit https://example.com and "
        "http://example.org/login for more information."
    )

    urls = extract_urls(message)

    assert len(urls) == 2
    assert "https://example.com" in urls
    assert "http://example.org/login" in urls


def test_detects_ip_address_url():
    findings = inspect_url_structure(
        "http://192.0.2.10/login"
    )

    assert any(
        "IP address" in finding
        for finding in findings
    )


def test_detects_embedded_url_credentials():
    findings = inspect_url_structure(
        "https://user:password@example.com/login"
    )

    assert any(
        "credentials" in finding.lower()
        for finding in findings
    )


def test_detects_suspicious_url_hostname():
    findings = inspect_url_structure(
        "https://secure-account-login-verify-update-example.com"
    )

    assert findings


def test_low_indicator_message():
    result = analyze_phishing_message(
        "Hello, the team meeting has been moved to Friday afternoon. Please review the updated schedule."
    )

    assert result["risk_level"] == "minimal"
    assert result["risk_score"] < 15


def test_result_contains_required_fields():
    result = analyze_phishing_message(
        "Please review this message and contact the support team."
    )

    required_fields = {
        "risk_score",
        "risk_level",
        "verdict",
        "findings",
        "recommendations",
        "detected_urls",
        "indicators_detected",
        "assessed_locally",
        "provider",
    }

    assert required_fields.issubset(result.keys())


def test_risk_score_never_exceeds_100():
    message = (
        "Urgent action required. Confirm your password. "
        "Send your OTP. Transfer funds immediately. "
        "Your account will be suspended. Click here: "
        "http://192.0.2.10/login"
    )

    result = analyze_phishing_message(message)

    assert 0 <= result["risk_score"] <= 100


@pytest.mark.parametrize(
    "message",
    [
        "A" * 10,
        "Please review the attached meeting information.",
        "Your appointment is confirmed for tomorrow morning.",
    ],
)
def test_detector_handles_ordinary_messages(message):
    result = analyze_phishing_message(message)

    assert isinstance(result["risk_score"], int)
    assert isinstance(result["findings"], list)
    assert isinstance(result["recommendations"], list)
