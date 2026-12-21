import ipaddress

import httpx

from app.core.config import settings


ABUSEIPDB_API_URL = "https://api.abuseipdb.com/api/v2/check"


class IPReputationError(Exception):
    pass


class IPReputationConfigurationError(IPReputationError):
    pass


class IPReputationRateLimitError(IPReputationError):
    pass


class IPReputationRequestError(IPReputationError):
    pass


class InvalidIPAddressError(IPReputationError):
    pass


def validate_public_ip(ip_address: str) -> str:
    try:
        parsed_ip = ipaddress.ip_address(ip_address)

    except ValueError as exc:
        raise InvalidIPAddressError(
            "The supplied IP address is invalid."
        ) from exc

    if not parsed_ip.is_global:
        raise InvalidIPAddressError(
            "Only publicly routable IP addresses can be investigated."
        )

    return str(parsed_ip)


async def investigate_ip_address(ip_address: str) -> dict:
    if not settings.ABUSEIPDB_API_KEY:
        raise IPReputationConfigurationError(
            "AbuseIPDB integration is not configured."
        )

    validated_ip = validate_public_ip(ip_address)

    headers = {
        "Key": settings.ABUSEIPDB_API_KEY,
        "Accept": "application/json",
    }

    params = {
        "ipAddress": validated_ip,
        "maxAgeInDays": 90,
        "verbose": "",
    }

    timeout = httpx.Timeout(
        20.0,
        connect=5.0,
    )

    try:
        async with httpx.AsyncClient(
            timeout=timeout,
            follow_redirects=False,
        ) as client:
            response = await client.get(
                ABUSEIPDB_API_URL,
                headers=headers,
                params=params,
            )

        if response.status_code == 429:
            raise IPReputationRateLimitError(
                "AbuseIPDB rate limit reached. Try again later."
            )

        if response.status_code in {401, 403}:
            raise IPReputationConfigurationError(
                "AbuseIPDB rejected the API credentials or access."
            )

        if response.status_code >= 400:
            raise IPReputationRequestError(
                "AbuseIPDB could not complete the IP investigation."
            )

        payload = response.json()
        data = payload.get("data", {})

        if not data:
            raise IPReputationRequestError(
                "AbuseIPDB returned an invalid response."
            )

        confidence_score = data.get(
            "abuseConfidenceScore",
            0,
        )

        total_reports = data.get(
            "totalReports",
            0,
        )

        distinct_reporters = data.get(
            "numDistinctUsers",
            0,
        )

        if not isinstance(confidence_score, int):
            raise IPReputationRequestError(
                "AbuseIPDB returned an invalid confidence score."
            )

        if not 0 <= confidence_score <= 100:
            raise IPReputationRequestError(
                "AbuseIPDB returned an out-of-range confidence score."
            )

        if not isinstance(total_reports, int) or total_reports < 0:
            raise IPReputationRequestError(
                "AbuseIPDB returned invalid report statistics."
            )

        if not isinstance(distinct_reporters, int) or distinct_reporters < 0:
            raise IPReputationRequestError(
                "AbuseIPDB returned invalid reporter statistics."
            )

        return {
            "ip_address": validated_ip,
            "is_public": True,
            "abuse_confidence_score": confidence_score,
            "country_code": data.get("countryCode"),
            "usage_type": data.get("usageType"),
            "isp": data.get("isp"),
            "domain": data.get("domain"),
            "total_reports": total_reports,
            "distinct_reporters": distinct_reporters,
            "last_reported_at": data.get("lastReportedAt"),
            "provider": "AbuseIPDB",
            "report_url": (
                f"https://www.abuseipdb.com/check/{validated_ip}"
            ),
            "message": (
                "IP reputation investigation completed."
            ),
        }

    except httpx.TimeoutException as exc:
        raise IPReputationRequestError(
            "The AbuseIPDB request timed out."
        ) from exc

    except httpx.RequestError as exc:
        raise IPReputationRequestError(
            "Unable to communicate with AbuseIPDB."
        ) from exc
