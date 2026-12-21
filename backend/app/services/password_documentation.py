PASSWORD_SECURITY_GUIDANCE = {
    "title": "CyberGuard NG Password Security",
    "description": (
        "Evaluate password characteristics using local analysis. "
        "Passwords submitted to this endpoint are assessed in memory "
        "and are not intentionally stored."
    ),
    "assessment_factors": [
        "Password length",
        "Character diversity",
        "Character repetition",
        "Predictable sequences",
        "Estimated character-set entropy",
        "Common weak password patterns",
    ],
    "security_recommendations": [
        "Use unique passwords for every account.",
        "Prefer long passphrases.",
        "Use a reputable password manager.",
        "Enable multi-factor authentication.",
        "Never share passwords with other people.",
        "Change passwords when compromise is suspected.",
    ],
    "limitations": [
        "The score is a heuristic estimate, not a guarantee.",
        "The assessment does not establish whether a password "
        "has appeared in a data breach.",
        "Entropy estimates do not account for every real-world "
        "password guessing strategy.",
    ],
}
