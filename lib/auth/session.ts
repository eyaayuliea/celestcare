import { authFailure, mapSupabaseAuthError } from "@/lib/auth/errors";
import type { AuthResult, AuthServiceError, AuthUserSummary } from "@/lib/auth/types";

type Claims = {
  sub?: unknown;
  email?: unknown;
  email_confirmed_at?: unknown;
};

type ClaimsGetter = () => Promise<{
  data: { claims: Claims } | null;
  error: unknown | null;
}>;

export async function getAuthenticatedUser(
  getClaims: ClaimsGetter,
): Promise<AuthResult<AuthUserSummary>> {
  try {
    const { data, error } = await getClaims();
    if (error) return { ok: false, error: mapSupabaseAuthError(error) };
    if (!data || typeof data.claims.sub !== "string") {
      return authFailure("unauthenticated");
    }

    return {
      ok: true,
      value: {
        id: data.claims.sub,
        email: typeof data.claims.email === "string" ? data.claims.email : null,
        emailConfirmedAt:
          typeof data.claims.email_confirmed_at === "string"
            ? data.claims.email_confirmed_at
            : null,
      },
    };
  } catch (error) {
    return { ok: false, error: mapSupabaseAuthError(error) };
  }
}

export function sessionErrorStatus(error: AuthServiceError): number {
  return error.code === "unauthenticated" ? 401 : 503;
}
