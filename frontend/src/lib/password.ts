
export interface PasswordAssessmentResponse {
  score: number;
  strength: string;
  entropy_bits: number;
  estimated_crack_resistance: string;
  findings: string[];
  recommendations: string[];
  assessed_locally: boolean;
}

export async function assessPassword(
  password: string
): Promise<PasswordAssessmentResponse> {
  const baseUrl =
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:8000";

  const response = await fetch(
    `${baseUrl}/api/v1/password/assess`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password }),
    }
  );

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      typeof data?.detail === "string"
        ? data.detail
        : "Password assessment failed. Please try again.";

    throw new Error(message);
  }

  return data as PasswordAssessmentResponse;
}
