import { describe, expect, it, vi } from "vitest";
import { getAuthenticatedUser, sessionErrorStatus } from "@/lib/auth/session";
import { createAuthError } from "@/lib/auth/errors";

describe("server authentication guard", () => {
  it("returns only identity claims from a verified claim result", async () => {
    const getClaims = vi.fn().mockResolvedValue({
      data: { claims: { sub: "user-1", email: "person@example.test", access_token: "must-not-leak" } },
      error: null,
    });

    const result = await getAuthenticatedUser(getClaims);

    expect(result).toEqual({
      ok: true,
      value: { id: "user-1", email: "person@example.test", emailConfirmedAt: null },
    });
    expect(JSON.stringify(result)).not.toContain("access_token");
  });

  it("fails closed when no verified subject is available", async () => {
    const result = await getAuthenticatedUser(
      vi.fn().mockResolvedValue({ data: { claims: {} }, error: null }),
    );

    expect(result).toMatchObject({ ok: false, error: { code: "unauthenticated" } });
    if (!result.ok) expect(sessionErrorStatus(result.error)).toBe(401);
  });

  it("distinguishes expired sessions from transient network failures", async () => {
    const expired = await getAuthenticatedUser(
      vi.fn().mockResolvedValue({
        data: null,
        error: { name: "AuthApiError", code: "jwt_expired", message: "expired" },
      }),
    );
    const network = await getAuthenticatedUser(
      vi.fn().mockRejectedValue(
        Object.assign(new Error("offline"), { name: "AuthRetryableFetchError" }),
      ),
    );

    expect(expired).toMatchObject({ ok: false, error: { code: "unauthenticated" } });
    expect(network).toMatchObject({ ok: false, error: { code: "network_error" } });
    if (!network.ok) expect(sessionErrorStatus(network.error)).toBe(503);
  });

  it("maps invalid configuration to unavailable instead of granting access", () => {
    expect(sessionErrorStatus(createAuthError("configuration_error"))).toBe(503);
  });
});
