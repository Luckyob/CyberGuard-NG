import math
import re
import string


COMMON_PASSWORDS = {
    "password",
    "password123",
    "123456",
    "12345678",
    "123456789",
    "qwerty",
    "qwerty123",
    "admin",
    "admin123",
    "letmein",
    "welcome",
    "iloveyou",
    "abc123",
    "111111",
    "123123",
    "password1",
}


def calculate_character_pool(password: str) -> int:
    pool = 0

    if any(char in string.ascii_lowercase for char in password):
        pool += 26

    if any(char in string.ascii_uppercase for char in password):
        pool += 26

    if any(char in string.digits for char in password):
        pool += 10

    if any(char in string.punctuation for char in password):
        pool += len(string.punctuation)

    if any(not char.isascii() for char in password):
        pool += 100

    return pool


def calculate_entropy(password: str) -> float:
    if not password:
        return 0.0

    pool = calculate_character_pool(password)

    if pool <= 1:
        return 0.0

    return round(
        len(password) * math.log2(pool),
        2,
    )


def contains_sequential_pattern(password: str) -> bool:
    normalized = password.lower()

    sequences = [
        "abcdefghijklmnopqrstuvwxyz",
        "0123456789",
        "9876543210",
        "qwertyuiop",
        "asdfghjkl",
        "zxcvbnm",
    ]

    for sequence in sequences:
        for index in range(len(sequence) - 2):
            pattern = sequence[index:index + 3]

            if pattern in normalized:
                return True

            if pattern[::-1] in normalized:
                return True

    return False


def assess_password(password: str) -> dict:
    findings = []
    recommendations = []
    score = 0

    length = len(password)
    entropy = calculate_entropy(password)
    normalized = password.lower()

    has_lowercase = any(char.islower() for char in password)
    has_uppercase = any(char.isupper() for char in password)
    has_digits = any(char.isdigit() for char in password)
    has_symbols = any(char in string.punctuation for char in password)

    if length >= 16:
        score += 25
        findings.append("Strong password length.")
    elif length >= 12:
        score += 20
        findings.append("Acceptable password length.")
    elif length >= 8:
        score += 12
        findings.append("Password length could be improved.")
        recommendations.append(
            "Use at least 16 characters where possible."
        )
    else:
        findings.append("Password is shorter than 8 characters.")
        recommendations.append(
            "Use a longer password or passphrase."
        )

    character_groups = sum(
        [
            has_lowercase,
            has_uppercase,
            has_digits,
            has_symbols,
        ]
    )

    score += character_groups * 10

    if character_groups == 4:
        findings.append("Uses all four major character categories.")
    elif character_groups == 3:
        findings.append("Uses three character categories.")
        recommendations.append(
            "Consider adding another character category."
        )
    else:
        findings.append("Limited character diversity.")
        recommendations.append(
            "Combine uppercase, lowercase, numbers and symbols."
        )

    if len(set(password)) == 1:
        score -= 35
        findings.append("Password contains only one repeated character.")
        recommendations.append(
            "Avoid passwords made from repeated characters."
        )

    if re.search(r"(.)\1{2,}", password):
        score -= 10
        findings.append("Contains repeated consecutive characters.")
        recommendations.append(
            "Avoid predictable repeated character patterns."
        )

    if normalized in COMMON_PASSWORDS:
        score -= 50
        findings.append("Matches a commonly used weak password.")
        recommendations.append(
            "Replace it with a unique password."
        )

    if contains_sequential_pattern(password):
        score -= 15
        findings.append("Contains a predictable sequential pattern.")
        recommendations.append(
            "Avoid keyboard sequences and consecutive numbers."
        )

    if entropy < 40:
        score -= 15
        findings.append("Estimated password entropy is low.")
        recommendations.append(
            "Increase password length and unpredictability."
        )
    elif entropy >= 70:
        score += 10
        findings.append("Estimated password entropy is comparatively high.")

    score = max(0, min(100, score))

    if score >= 80:
        strength = "Strong"
        resistance = "Higher estimated resistance"
    elif score >= 60:
        strength = "Good"
        resistance = "Moderate to higher estimated resistance"
    elif score >= 40:
        strength = "Fair"
        resistance = "Limited estimated resistance"
    else:
        strength = "Weak"
        resistance = "Low estimated resistance"

    if not recommendations:
        recommendations.append(
            "Use a unique password and enable multi-factor authentication."
        )

    return {
        "score": score,
        "strength": strength,
        "entropy_bits": entropy,
        "estimated_crack_resistance": resistance,
        "findings": findings,
        "recommendations": recommendations,
        "assessed_locally": True,
    }
