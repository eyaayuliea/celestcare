import type { SupabaseClient, User } from "@supabase/supabase-js";
import { authFailure, createAuthError, mapSupabaseAuthError } from "@/lib/auth/errors";
import { buildAuthCallbackUrl, InvalidAuthRedirectError } from "@/lib/auth/redirects";
import type {
  AuthResult,
  AuthUserSummary,
  RegistrationResult,
} from "@/lib/auth/types";

export type AuthGateway = Pick<
  SupabaseClient["auth"],
  | "signUp"
  | "signInWithPassword"
  | "resetPasswordForEmail"
  | "updateUser"
  | "signInWithOAuth"
  | "signOut"
>;

export type AuthService = {
  register(input: { email: string; password: string }): Promise<AuthResult<RegistrationResult>>;
  signIn(input: { email: string; password: string }): Promise<AuthResult<{ user: AuthUserSummary }>>;
  requestPasswordReset(email: string): Promise<AuthResult<{ message: string }>>;
  completePasswordReset(password: string): Promise<AuthResult<{ passwordUpdated: true }>>;
  signInWithGoogle(): Promise<AuthResult<{ authorizationUrl: string }>>;
  signOut(): Promise<AuthResult<{ localSessionCleared: true; remoteRevocation: "not_requested" }>>;
};

function summarizeUser(user: User): AuthUserSummary {
  return {
    id: user.id,
    email: user.email ?? null,
    emailConfirmedAt: user.email_confirmed_at ?? null,
  };
}

function invalidInput<T>(): AuthResult<T> {
  return authFailure<T>("invalid_input");
}

function invalidRedirect<T>(): AuthResult<T> {
  return { ok: false, error: createAuthError("invalid_redirect") };
}

export function createAuthService(
  getAuth: () => AuthGateway,
  getOrigin: () => string,
): AuthService {
  return {
    async register({ email, password }) {
      if (!email.trim() || !password) return invalidInput();

      try {
        const emailRedirectTo = buildAuthCallbackUrl(getOrigin(), "/auth/verified");
        const { data, error } = await getAuth().signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo },
        });
        if (error) return { ok: false, error: mapSupabaseAuthError(error) };
        if (!data.user) return authFailure("unexpected");

        return {
          ok: true,
          value: {
            user: summarizeUser(data.user),
            confirmationRequired: data.session === null,
          },
        };
      } catch (error) {
        if (error instanceof InvalidAuthRedirectError) return invalidRedirect();
        return { ok: false, error: mapSupabaseAuthError(error) };
      }
    },

    async signIn({ email, password }) {
      if (!email.trim() || !password) return invalidInput();

      try {
        const { data, error } = await getAuth().signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) return { ok: false, error: mapSupabaseAuthError(error) };
        if (!data.user || !data.session) {
          return {
            ok: false,
            error: createAuthError(data.user ? "email_not_confirmed" : "unexpected"),
          };
        }
        return { ok: true, value: { user: summarizeUser(data.user) } };
      } catch (error) {
        return { ok: false, error: mapSupabaseAuthError(error) };
      }
    },

    async requestPasswordReset(email) {
      if (!email.trim()) return invalidInput();

      try {
        const redirectTo = buildAuthCallbackUrl(getOrigin(), "/auth/recovery");
        const { error } = await getAuth().resetPasswordForEmail(email.trim(), { redirectTo });
        if (error) return { ok: false, error: mapSupabaseAuthError(error) };
        return {
          ok: true,
          value: {
            message: "If an account exists for that address, a password-reset email will be sent.",
          },
        };
      } catch (error) {
        if (error instanceof InvalidAuthRedirectError) return invalidRedirect();
        return { ok: false, error: mapSupabaseAuthError(error) };
      }
    },

    async completePasswordReset(password) {
      if (!password) return invalidInput();

      try {
        const { error } = await getAuth().updateUser({ password });
        if (error) return { ok: false, error: mapSupabaseAuthError(error) };
        return { ok: true, value: { passwordUpdated: true } };
      } catch (error) {
        return { ok: false, error: mapSupabaseAuthError(error) };
      }
    },

    async signInWithGoogle() {
      try {
        const redirectTo = buildAuthCallbackUrl(getOrigin(), "/");
        const { data, error } = await getAuth().signInWithOAuth({
          provider: "google",
          options: { redirectTo, skipBrowserRedirect: true },
        });
        if (error) {
          return { ok: false, error: mapSupabaseAuthError(error, "google") };
        }
        if (!data.url) {
          return { ok: false, error: createAuthError("provider_not_configured") };
        }
        return { ok: true, value: { authorizationUrl: data.url } };
      } catch (error) {
        if (error instanceof InvalidAuthRedirectError) return invalidRedirect();
        return { ok: false, error: mapSupabaseAuthError(error, "google") };
      }
    },

    async signOut() {
      try {
        const { error } = await getAuth().signOut({ scope: "local" });
        if (error) return { ok: false, error: mapSupabaseAuthError(error) };
        return {
          ok: true,
          value: { localSessionCleared: true, remoteRevocation: "not_requested" },
        };
      } catch (error) {
        return { ok: false, error: mapSupabaseAuthError(error) };
      }
    },
  };
}
