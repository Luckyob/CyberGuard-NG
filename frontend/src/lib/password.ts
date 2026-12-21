
import { api } from "./api";
import { getAccessToken } from "./auth";
import type { PasswordAssessmentResponse } from "./types";

export async function assessPassword(
  password: string
): Promise<PasswordAssessmentResponse> {
  const token = getAccessToken();

  if (!token) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  return api.post<PasswordAssessmentResponse>(
    "/api/v1/password/assess",
    { password },
    { token }
  );
}
