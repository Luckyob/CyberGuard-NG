export interface ApiErrorResponse {
  detail?: string | Array<{
    loc?: Array<string | number>;
    msg?: string;
    type?: string;
  }>;
  message?: string;
}

export interface ApiRequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string | null;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

export interface ApiHealthResponse {
  status: string;
  message?: string;
}

export interface AuthTokenResponse {
  access_token: string;
  token_type: string;
}

export interface AuthUser {
  id: string | number;
  email: string;
  full_name?: string;
  created_at?: string;
}
