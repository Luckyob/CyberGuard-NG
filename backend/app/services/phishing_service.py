import re
from urllib.parse import urlsplit


URL_PATTERN = re.compile(
    r"https?://[^\s<>\[\]\"']+",
    re.IGNORECASE,
)

PHISHING_INDICATORS = {
    "urgency": {
        "patterns": [
            r"\bact immediately\b",
            r"\burgent action\b",
            r"\bwithin \d+\s*(minutes?|hours?)\b",
            r"\baccount will be suspended\b",
            r"\baccount has been suspended\b",
            r"\bimmediate action required\b",
            r"\blast warning\b",
        ],
        "weight": 15,
        "finding": "The message uses urgency or pressure to influence the recipient.",
    },
    "credential_requests": {
        "patterns": [
            r"\bconfirm your password\b",
            r"\bverify your password\b",
            r"\benter your password\b",
            r"\bshare your password\b",
            r"\bconfirm your login details\b",
            r"\bverify your account details\b",
            r"\bprovide your login credentials\b",
        ],
        "weight": 25,
        "finding": "The message requests sensitive login information.",
    },
    "financial_requests": {
        "patterns": [
            r"\bsend money\b",
            r"\btransfer funds\b",
            r"\bpayment required\b",
            r"\bpay immediately\b",
            r"\bclaim your reward\b",
            r"\bclaim your prize\b",
            r"\bbank account details\b",
            r"\bverify your card\b",
        ],
        "weight": 20,
        "finding": "The message contains financial or payment-related pressure.",
    },
    "threats": {
        "patterns": [
            r"\byour account will be closed\b",
            r"\byour account will be deleted\b",
            r"\blegal action will be taken\b",
            r"\byou will lose access\b",
            r"\byour account has been compromised\b",
        ],
        "weight": 15,
        "finding": "The message uses threats or fear to encourage a response.",
    },
    "sensitive_information": {
        "patterns": [
            r"\brequest your otp\b",
            r"\bsend your otp\b",
            r"\bshare your otp\b",
            r"\bprovide your one.time password\b",
            r"\bshare your verification code\b",
            r"\bsend your pin\b",
        ],
        "weight": 25,
        "finding": "The message requests a one-time password, PIN or verification code.",
    },
    "impersonation": {
        "patterns": [
            r"\bsecurity department\b",
            r"\baccount verification team\b",
            r"\btechnical support team\b",
            r"\bwe are from your bank\b",
            r"\bgovernment verification\b",
        ],
        "weight": 10,
        "finding": "The message uses an authority or support identity that should be independently verified.",
    },
}


def extract_urls(message: str) -> list[str]:
    urls = []

    for match in URL_PATTERN.findall(message):
        cleaned_url = match.rstrip(".,;:!?)\"]}")

        if cleaned_url and cleaned_url not in urls:
            urls.append(cleaned_url)

    return urls


def inspect_url_structure(url: str) -> list[str]:
    findings = []

    try:
        parsed = urlsplit(url)
        hostname = parsed.hostname or ""
    except ValueError:
        return ["A URL contains an invalid structure."]

    if not hostname:
        return ["A URL contains no recognizable hostname."]

    if parsed.username or parsed.password:
        findings.append(
            "A URL contains embedded credentials before its hostname."
        )

    if hostname.startswith("xn--") or ".xn--" in hostname:
        findings.append(
            "A URL uses an internationalized domain encoding that requires careful inspection."
        )

    if re.match(r"^\d{1,3}(?:\.\d{1,3}){3}$", hostname):
        findings.append(
            "A URL uses a direct IP address instead of a recognizable domain name."
        )

    if len(hostname) > 50:
        findings.append(
            "A URL contains an unusually long hostname."
        )

    if hostname.count("-") >= 4:
        findings.append(
            "A URL hostname contains several hyphens and deserves additional scrutiny."
        )

    return findings


def analyze_phishing_message(message: str) -> dict:
    normalized_message = message.lower()

    findings = []
    recommendations = []
    score = 0

    for indicator in PHISHING_INDICATORS.values():
        matched = any(
            re.search(pattern, normalized_message)
            for pattern in indicator["patterns"]
        )

        if matched:
            score += indicator["weight"]
            findings.append(indicator["finding"])

    detected_urls = extract_urls(message)

    if detected_urls:
        findings.append(
            f"The message contains {len(detected_urls)} URL(s) requiring verification."
        )

        score += min(10, len(detected_urls) * 5)

        for url in detected_urls:
            url_findings = inspect_url_structure(url)

            if url_findings:
                findings.extend(url_findings)
                score += min(15, len(url_findings) * 5)

    if re.search(
        r"\b(click here|open this link|follow this link)\b",
        normalized_message,
    ):
        score += 5
        findings.append(
            "The message encourages the recipient to follow a link."
        )

    score = min(score, 100)

    if score >= 70:
        risk_level = "high"
        verdict = "Highly suspicious"
    elif score >= 40:
        risk_level = "medium"
        verdict = "Suspicious indicators detected"
    elif score >= 15:
        risk_level = "low"
        verdict = "Some indicators require attention"
    else:
        risk_level = "minimal"
        verdict = "No significant phishing indicators detected"

    if risk_level in {"high", "medium"}:
        recommendations.extend([
            "Do not click links or open unexpected attachments.",
            "Do not provide passwords, PINs or verification codes.",
            "Verify the sender through an independently obtained contact channel.",
        ])

    elif risk_level == "low":
        recommendations.extend([
            "Check the sender's identity before responding.",
            "Inspect links carefully before opening them.",
            "Avoid sharing sensitive information through unexpected messages.",
        ])

    else:
        recommendations.extend([
            "Remain cautious with unexpected messages.",
            "Verify important requests through official channels.",
            "Do not assume that a low score guarantees safety.",
        ])

    if detected_urls:
        recommendations.append(
            "Investigate suspicious URLs separately using the URL Security Scanner."
        )

    if not findings:
        findings.append(
            "No configured phishing indicators were detected in the supplied message."
        )

    return {
        "risk_score": score,
        "risk_level": risk_level,
        "verdict": verdict,
        "findings": findings,
        "recommendations": recommendations,
        "detected_urls": detected_urls,
        "indicators_detected": len(findings),
        "assessed_locally": True,
        "provider": "CyberGuard NG",
    }
