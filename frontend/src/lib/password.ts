
import { api } from "./api";
import { getAccessToken } from "./auth";
import type {
  PasswordAssessmentRequest,
  PasswordAssessmentResponse,
} from "./types";

export async function assessPassword(
  password: string,
  signal?: AbortSignal
): Promise<PasswordAssessmentResponse> {
  const token = getAccessToken();

  if (!token) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  const payload: PasswordAssessmentRequest = { password };

  return api.post<PasswordAssessmentResponse>(
    "/api/v1/password/assess",
    payload,
    token,
    signal
  );
}
