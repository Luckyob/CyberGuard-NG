URL_SCANNER_GUIDANCE = {
    "name": "CyberGuard NG URL Security Scanner",
    "provider": "VirusTotal",
    "description": (
        "Analyzes submitted URLs using VirusTotal's "
        "threat intelligence and security vendor results."
    ),
    "capabilities": [
        "URL submission for threat analysis",
        "Malicious detection reporting",
        "Suspicious detection reporting",
        "Harmless and undetected engine statistics",
        "Analysis status retrieval",
        "User-specific scan history",
    ],
    "security_practices": [
        "Only HTTP and HTTPS URLs are accepted.",
        "Local and private network IP addresses are rejected.",
        "URLs containing embedded credentials are rejected.",
        "Authentication is required.",
        "VirusTotal API credentials remain server-side.",
    ],
    "privacy_notice": (
        "Submitted URLs are shared with VirusTotal for analysis. "
        "Users should not submit confidential, private, or "
        "sensitive URLs."
    ),
    "limitations": [
        "A clean result does not guarantee that a URL is safe.",
        "Detection results may differ between security vendors.",
        "New or targeted threats may not yet be detected.",
        "VirusTotal availability and quotas depend on the API plan.",
    ],
}
