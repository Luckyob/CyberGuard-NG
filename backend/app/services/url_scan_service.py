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
