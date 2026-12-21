
import ipaddress
from urllib.parse import urlsplit

import httpx

from app.core.config import settings


VIRUSTOTAL_BASE_URL = "https://www.virustotal.com/api/v3"


class URLScanError(Exception):
    pass


class VirusTotalConfigurationError(URLScanError):
    pass


class VirusTotalRateLimitError(URLScanError):
    pass


class VirusTotalRequestError(URLScanError):
    pass


class UnsafeURLTargetError(URLScanError):
    pass


def validate_public_url(url: str) -> str:
    parsed = urlsplit(url)

    if parsed.scheme not in {"http", "https"}:
        raise UnsafeURLTargetError(
            "Only HTTP and HTTPS URLs are supported."
        )

    if not parsed.hostname:
        raise UnsafeURLTargetError(
            "The URL must contain a valid hostname."
        )

    if parsed.username or parsed.password:
        raise UnsafeURLTargetError(
            "URLs containing embedded credentials are not supported."
        )

    hostname = parsed.hostname.rstrip(".").lower()

    blocked_suffixes = (
        ".localhost",
        ".local",
        ".internal",
        ".test",
        ".invalid",
    )

    if hostname == "localhost" or hostname.endswith(blocked_suffixes):
        raise UnsafeURLTargetError(
            "Local and internal network addresses cannot be scanned."
        )

    try:
        address = ipaddress.ip_address(hostname)

        if not address.is_global:
            raise UnsafeURLTargetError(
                "Private, reserved and non-public IP addresses cannot be scanned."
            )

    except ValueError:
        if not hostname or "." not in hostname:
            raise UnsafeURLTargetError(
                "A publicly addressable hostname is required."
            )

    return url


async def submit_url_for_analysis(url: str) -> dict:
    if not settings.VIRUSTOTAL_API_KEY:
        raise VirusTotalConfigurationError(
            "VirusTotal integration is not configured."
        )

    validated_url = validate_public_url(url)

    headers = {
        "x-apikey": settings.VIRUSTOTAL_API_KEY,
        "accept": "application/json",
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
            response = await client.post(
                f"{VIRUSTOTAL_BASE_URL}/urls",
                headers=headers,
                data={"url": validated_url},
            )

        if response.status_code == 429:
            raise VirusTotalRateLimitError(
                "VirusTotal rate limit reached. Please try again later."
            )

        if response.status_code in {401, 403}:
            raise VirusTotalConfigurationError(
                "VirusTotal rejected the API credentials or access."
            )

        if response.status_code >= 400:
            raise VirusTotalRequestError(
                "VirusTotal could not accept the URL for analysis."
            )

        payload = response.json()
        scan_id = payload.get("data", {}).get("id")

        if not scan_id:
            raise VirusTotalRequestError(
                "VirusTotal returned an invalid analysis response."
            )

        return {
            "scan_id": scan_id,
            "status": "queued",
            "submitted_url": validated_url,
            "provider": "VirusTotal",
            "report_url": (
                f"https://www.virustotal.com/gui/url/{scan_id}"
            ),
            "message": (
                "The URL has been submitted for analysis. "
                "A completed report may take some time to become available."
            ),
        }

    except httpx.TimeoutException as exc:
        raise VirusTotalRequestError(
            "The VirusTotal request timed out."
        ) from exc

    except httpx.RequestError as exc:
        raise VirusTotalRequestError(
            "Unable to communicate with VirusTotal."
        ) from exc


async def retrieve_url_analysis(scan_id: str) -> dict:
    if not settings.VIRUSTOTAL_API_KEY:
        raise VirusTotalConfigurationError(
            "VirusTotal integration is not configured."
        )

    if not scan_id or len(scan_id) > 255:
        raise VirusTotalRequestError(
            "Invalid analysis identifier."
        )

    headers = {
        "x-apikey": settings.VIRUSTOTAL_API_KEY,
        "accept": "application/json",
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
                f"{VIRUSTOTAL_BASE_URL}/analyses/{scan_id}",
                headers=headers,
            )

        if response.status_code == 404:
            raise VirusTotalRequestError(
                "The requested analysis was not found."
            )

        if response.status_code == 429:
            raise VirusTotalRateLimitError(
                "VirusTotal rate limit reached. Please try again later."
            )

        if response.status_code in {401, 403}:
            raise VirusTotalConfigurationError(
                "VirusTotal rejected the API credentials or access."
            )

        if response.status_code >= 400:
            raise VirusTotalRequestError(
                "Unable to retrieve the VirusTotal analysis."
            )

        payload = response.json()
        attributes = payload.get("data", {}).get("attributes", {})

        analysis_status = attributes.get("status", "queued")
        stats = attributes.get("stats", {})

        malicious = stats.get("malicious")
        suspicious = stats.get("suspicious")
        harmless = stats.get("harmless")
        undetected = stats.get("undetected")

        total_engines = (
            sum(
                value
                for value in (
                    malicious,
                    suspicious,
                    harmless,
                    undetected,
                )
                if isinstance(value, int)
            )
            if stats
            else None
        )

        return {
            "scan_id": scan_id,
            "status": analysis_status,
            "malicious": malicious,
            "suspicious": suspicious,
            "harmless": harmless,
            "undetected": undetected,
            "total_engines": total_engines,
            "provider": "VirusTotal",
            "report_url": (
                f"https://www.virustotal.com/gui/url/{scan_id}"
            ),
            "message": (
                "Analysis completed."
                if analysis_status == "completed"
                else "Analysis is still processing. Check again later."
            ),
        }

    except httpx.TimeoutException as exc:
        raise VirusTotalRequestError(
            "The VirusTotal report request timed out."
        ) from exc

    except httpx.RequestError as exc:
        raise VirusTotalRequestError(
            "Unable to communicate with VirusTotal."
        ) from exc
