import { SupabaseConfigurationError } from "@/lib/supabase/config";
import type { AuthErrorCode, AuthResult, AuthServiceError } from "@/lib/auth/types";

type ErrorDetails = {
  code?: string;
  message?: string;
  name?: string;
  status?: number;
};

const errorMessages: Record<AuthErrorCode, string> = {
  configuration_error: "Authentication is not configured for this environment.",
  email_already_registered: "An account already exists for this email address.",
  email_not_confirmed: "Confirm your email address before signing in.",
  invalid_credentials: "The email address or password is incorrect.",
  invalid_input: "Check the required authentication details and try again.",
  invalid_redirect: "The requested authentication destination is not allowed.",
  network_error: "The authentication service is temporarily unavailable. Try again.",
  provider_not_configured: "Google sign-in is not configured for this project.",
  rate_limited: "Too many authentication attempts. Wait a moment and try again.",
  unauthenticated: "Sign in is required to access this resource.",
  unexpected: "Authentication could not be completed. Try again.",
};

const retryableCodes = new Set<AuthErrorCode>(["network_error", "rate_limited", "unexpected"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getErrorDetails(error: unknown): ErrorDetails {
  if (!isRecord(error)) return {};

  return {
    name: typeof error.name === "string" ? error.name : undefined,
    message: typeof error.message === "string" ? error.message : undefined,
    code: typeof error.code === "string" ? error.code : undefined,
    status: typeof error.status === "number" ? error.status : undefined,
  };
}

export function createAuthError(code: AuthErrorCode): AuthServiceError {
  return {
    code,
    message: errorMessages[code],
    retryable: retryableCodes.has(code),
  };
}

export function authFailure<T = never>(code: AuthErrorCode): AuthResult<T> {
  return { ok: false, error: createAuthError(code) };
}

export function mapSupabaseAuthError(
  error: unknown,
  operation?: "google",
): AuthServiceError {
  if (error instanceof SupabaseConfigurationError) {
    return createAuthError("configuration_error");
  }

  const details = getErrorDetails(error);
  const code = details.code?.toLowerCase() ?? "";
  const name = details.name?.toLowerCase() ?? "";
  const message = details.message?.toLowerCase() ?? "";

  if (details.status === 429 || code.includes("rate_limit")) {
    return createAuthError("rate_limited");
  }
  if (code.includes("email_not_confirmed")) {
    return createAuthError("email_not_confirmed");
  }
  if (code.includes("email_exists") || code.includes("user_already_exists")) {
    return createAuthError("email_already_registered");
  }
  if (code.includes("weak_password")) {
    return createAuthError("invalid_input");
  }
  if (code.includes("invalid_credentials") || code.includes("invalid_login")) {
    return createAuthError("invalid_credentials");
  }
  if (
    operation === "google" &&
    (code.includes("provider_disabled") ||
      code.includes("unsupported_provider") ||
      message.includes("provider is not enabled") ||
      message.includes("provider is disabled"))
  ) {
    return createAuthError("provider_not_configured");
  }
  if (
    name === "authsessionmissingerror" ||
    code.includes("session_not_found") ||
    code.includes("invalid_jwt") ||
    code.includes("jwt_expired") ||
    code.includes("refresh_token_not_found") ||
    code.includes("refresh_token_already_used") ||
    code.includes("invalid_grant")
  ) {
    return createAuthError("unauthenticated");
  }
  if (
    name === "authretryablefetcherror" ||
    name === "typeerror" ||
    code.includes("fetch") ||
    message.includes("network")
  ) {
    return createAuthError("network_error");
  }

  return createAuthError("unexpected");
}
