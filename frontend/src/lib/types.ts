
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
  expires_in: number;
  user: AuthUser;
}

export interface AuthUser {
  id: number;
  full_name: string;
  email: string;
  role: string;
  is_active: boolean;
  is_verified: boolean;
}

export interface UserRegistration {
  full_name: string;
  email: string;
  password: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface ScanRecordResponse {
  id: number;
  scan_type: string;
  target: string;
  status: string;
  risk_level: string | null;
  summary: string | null;
  result: Record<string, unknown> | unknown[] | null;
  created_at: string;
  completed_at: string | null;
}

export interface ScanHistoryResponse {
  items: ScanRecordResponse[];
  total: number;
  page: number;
  page_size: number;
  pages: number;
}

export interface PasswordAssessmentRequest {
  password: string;
}

export interface PasswordAssessmentResponse {
  score: number;
  strength: string;
  entropy_bits: number;
  estimated_crack_resistance: string;
  findings: string[];
  recommendations: string[];
  assessed_locally: boolean;
}
