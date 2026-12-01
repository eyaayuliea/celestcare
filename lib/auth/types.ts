export type AuthErrorCode =
  | "configuration_error"
  | "email_already_registered"
  | "email_not_confirmed"
  | "invalid_credentials"
  | "invalid_input"
  | "invalid_redirect"
  | "network_error"
  | "provider_not_configured"
  | "rate_limited"
  | "unauthenticated"
  | "unexpected";

export type AuthServiceError = {
  code: AuthErrorCode;
  message: string;
  retryable: boolean;
};

export type AuthResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: AuthServiceError };

export type AuthUserSummary = {
  id: string;
  email: string | null;
  emailConfirmedAt: string | null;
};

export type RegistrationResult = {
  user: AuthUserSummary;
  confirmationRequired: boolean;
};
