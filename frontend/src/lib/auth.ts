
import { api } from "./api";
import type {
  AuthTokenResponse,
  AuthUser,
  UserLogin,
  UserRegistration,
} from "./types";

const TOKEN_STORAGE_KEY = "cyberguard_access_token";

export function getAccessToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

function saveAccessToken(token: string): void {
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
}

export function clearAccessToken(): void {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
}

export async function registerUser(
  data: UserRegistration
): Promise<AuthUser> {
  return api.post<AuthUser>(
    "/api/v1/auth/register",
    data
  );
}

export async function loginUser(
  data: UserLogin
): Promise<AuthTokenResponse> {
  const response = await api.post<AuthTokenResponse>(
    "/api/v1/auth/login",
    data
  );

  saveAccessToken(response.access_token);

  return response;
}

export async function getCurrentUser(): Promise<AuthUser> {
  const token = getAccessToken();

  if (!token) {
    throw new Error("You are not authenticated.");
  }

  return api.get<AuthUser>(
    "/api/v1/auth/me",
    { token }
  );
}

export function logoutUser(): void {
  clearAccessToken();
}
