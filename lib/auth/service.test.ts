import { beforeEach, describe, expect, it, vi } from "vitest";
import { createAuthService, type AuthGateway } from "@/lib/auth/service";

function createGateway(overrides: Partial<AuthGateway> = {}): AuthGateway {
  return {
    signUp: vi.fn().mockResolvedValue({
      data: {
        user: { id: "user-1", email: "person@example.com", email_confirmed_at: null },
        session: null,
      },
      error: null,
    }),
    signInWithPassword: vi.fn().mockResolvedValue({
      data: {
        user: { id: "user-1", email: "person@example.com", email_confirmed_at: null },
        session: { access_token: "test-token" },
      },
      error: null,
    }),
    resetPasswordForEmail: vi.fn().mockResolvedValue({ error: null }),
    updateUser: vi.fn().mockResolvedValue({ error: null }),
    signInWithOAuth: vi.fn().mockResolvedValue({
      data: { url: "https://accounts.google.test/authorize" },
      error: null,
    }),
    signOut: vi.fn().mockResolvedValue({ error: null }),
    ...overrides,
  };
}

describe("shared authentication service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("registers with an allowlisted email callback and reports pending confirmation", async () => {
    const auth = createGateway();
    const service = createAuthService(() => auth, () => "https://app.example.com");

    const result = await service.register({
      email: " person@example.com ",
      password: "example-password",
    });

    expect(result).toEqual({
      ok: true,
      value: {
        user: { id: "user-1", email: "person@example.com", emailConfirmedAt: null },
        confirmationRequired: true,
      },
    });
    expect(auth.signUp).toHaveBeenCalledWith({
      email: "person@example.com",
      password: "example-password",
      options: { emailRedirectTo: "https://app.example.com/auth/callback?next=%2Fauth%2Fverified" },
    });
  });

  it("maps registration errors to safe service errors", async () => {
    const auth = createGateway({
      signUp: vi.fn().mockResolvedValue({
        data: { user: null, session: null },
        error: { code: "user_already_exists", message: "private provider detail" },
      }),
    });
    const service = createAuthService(() => auth, () => "https://app.example.com");

    const result = await service.register({ email: "person@example.com", password: "password" });

    expect(result).toEqual({
      ok: false,
      error: {
        code: "email_already_registered",
        message: "An account already exists for this email address.",
        retryable: false,
      },
    });
    expect(JSON.stringify(result)).not.toContain("private provider detail");
  });

  it("signs in only with a session and returns a safe user summary", async () => {
    const auth = createGateway();
    const service = createAuthService(() => auth, () => "https://app.example.com");

    const result = await service.signIn({
      email: " person@example.com ",
      password: "example-password",
    });

    expect(result).toEqual({
      ok: true,
      value: {
        user: { id: "user-1", email: "person@example.com", emailConfirmedAt: null },
      },
    });
    expect(JSON.stringify(result)).not.toContain("test-token");
    expect(auth.signInWithPassword).toHaveBeenCalledWith({
      email: "person@example.com",
      password: "example-password",
    });
  });

  it("signs in and maps transient failures without treating them as logout", async () => {
    const auth = createGateway({
      signInWithPassword: vi.fn().mockRejectedValue(new TypeError("network unavailable")),
    });
    const service = createAuthService(() => auth, () => "https://app.example.com");

    const result = await service.signIn({ email: "person@example.com", password: "password" });

    expect(result).toMatchObject({
      ok: false,
      error: { code: "network_error", retryable: true },
    });
  });

  it("requests password recovery through the shared callback and completes recovery", async () => {
    const auth = createGateway();
    const service = createAuthService(() => auth, () => "https://app.example.com");

    const requested = await service.requestPasswordReset("person@example.com");
    const completed = await service.completePasswordReset("new-password");

    expect(requested).toMatchObject({ ok: true });
    expect(auth.resetPasswordForEmail).toHaveBeenCalledWith("person@example.com", {
      redirectTo: "https://app.example.com/auth/callback?next=%2Fauth%2Frecovery",
    });
    expect(completed).toEqual({ ok: true, value: { passwordUpdated: true } });
    expect(auth.updateUser).toHaveBeenCalledWith({ password: "new-password" });
  });

  it("reports Google as unconfigured when the provider is disabled", async () => {
    const auth = createGateway({
      signInWithOAuth: vi.fn().mockResolvedValue({
        data: { url: null },
        error: { code: "provider_disabled", message: "provider is disabled" },
      }),
    });
    const service = createAuthService(() => auth, () => "https://app.example.com");

    const result = await service.signInWithGoogle();

    expect(result).toMatchObject({
      ok: false,
      error: { code: "provider_not_configured" },
    });
  });

  it("clears the local session without claiming remote revocation", async () => {
    const auth = createGateway();
    const service = createAuthService(() => auth, () => "https://app.example.com");

    const result = await service.signOut();

    expect(result).toEqual({
      ok: true,
      value: { localSessionCleared: true, remoteRevocation: "not_requested" },
    });
    expect(auth.signOut).toHaveBeenCalledWith({ scope: "local" });
  });
});
