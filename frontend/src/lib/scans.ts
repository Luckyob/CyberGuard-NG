
import { api } from "./api";
import { getAccessToken } from "./auth";
import type { ScanHistoryResponse } from "./types";

export async function getScanHistory(
  page = 1,
  pageSize = 10,
  signal?: AbortSignal
): Promise<ScanHistoryResponse> {
  const token = getAccessToken();

  if (!token) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  return api.get<ScanHistoryResponse>(
    `/api/v1/scans/history?page=${page}&page_size=${pageSize}`,
    { token, signal }
  );
}
