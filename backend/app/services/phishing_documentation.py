PHISHING_PROTECTION_GUIDANCE = {
    "name": "CyberGuard NG Phishing Message Detector",
    "provider": "CyberGuard NG",
    "analysis_method": "Local rule-based heuristic analysis",
    "description": (
        "Examines supplied messages for common phishing indicators, "
        "including urgency, credential requests, financial pressure, "
        "impersonation language and suspicious URL structures."
    ),
    "capabilities": [
        "Phishing-related language detection",
        "Credential and OTP request identification",
        "Financial manipulation indicator detection",
        "Urgency and threat language analysis",
        "URL extraction",
        "Suspicious URL structure inspection",
        "Risk scoring and recommendations",
    ],
    "risk_levels": {
        "minimal": "Scores from 0 to 14.",
        "low": "Scores from 15 to 39.",
        "medium": "Scores from 40 to 69.",
        "high": "Scores from 70 to 100.",
    },
    "privacy_notice": (
        "Message analysis is performed locally by the application "
        "logic. The message is not intentionally stored by this "
        "feature or sent to an external intelligence provider."
    ),
    "limitations": [
        "The detector uses predefined patterns rather than a trained AI model.",
        "Sophisticated phishing messages may evade detection.",
        "Legitimate messages may contain suspicious-looking language.",
        "URL structure analysis does not establish whether a website is malicious.",
        "A minimal risk score does not guarantee that a message is safe.",
    ],
    "security_recommendations": [
        "Verify unexpected requests through official communication channels.",
        "Never share passwords, PINs or one-time verification codes.",
        "Avoid opening unexpected attachments.",
        "Inspect links before visiting websites.",
        "Report suspected phishing attempts to the relevant organization.",
    ],
}
