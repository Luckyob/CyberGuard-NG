IP_REPUTATION_GUIDANCE = {
    "name": "CyberGuard NG IP Reputation Checker",
    "provider": "AbuseIPDB",
    "description": (
        "Investigates publicly routable IP addresses using "
        "AbuseIPDB threat intelligence and community-reported "
        "abuse information."
    ),
    "capabilities": [
        "Public IPv4 and IPv6 address validation",
        "Abuse confidence score retrieval",
        "Country and network information retrieval",
        "ISP and domain information retrieval",
        "Abuse report statistics",
        "Last reported activity information",
        "Authenticated investigation history",
    ],
    "assessment_guidance": {
        "low": "Confidence scores below 25.",
        "medium": "Confidence scores from 25 to 74.",
        "high": "Confidence scores from 75 to 100.",
    },
    "security_practices": [
        "Only publicly routable IP addresses are accepted.",
        "Private and reserved IP addresses are rejected.",
        "Authentication is required.",
        "API credentials remain server-side.",
        "Investigation results are associated with the requesting user.",
    ],
    "privacy_notice": (
        "The submitted IP address is sent to AbuseIPDB "
        "for reputation investigation."
    ),
    "limitations": [
        "A low confidence score does not guarantee that an IP is safe.",
        "An IP address may be shared by multiple services or users.",
        "Community reports may be incomplete or outdated.",
        "Results depend on AbuseIPDB availability and API quotas.",
        "Risk categories are heuristic indicators, not proof of compromise.",
    ],
}
