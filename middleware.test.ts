import { createServerClient } from "@supabase/ssr";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { middleware } from "@/middleware";

vi.mock("@supabase/ssr", () => ({
  createServerClient: vi.fn(),
}));

describe("authentication middleware session refresh", () => {
  const getClaims = vi.fn();
  let clientOptions: Parameters<typeof createServerClient>[2] | undefined;

  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://project-ref.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test_value");
    getClaims.mockReset().mockImplementation(async () => {
      clientOptions?.cookies?.setAll?.(
        [{ name: "sb-project-ref-auth-token", value: "refreshed", options: { path: "/" } }],
        { "Cache-Control": "private, no-store" },
      );
      return { data: { claims: { sub: "user-1" } }, error: null };
    });
    clientOptions = undefined;

    vi.mocked(createServerClient).mockImplementation((_url, _key, options) => {
      clientOptions = options;
      return { auth: { getClaims } } as ReturnType<typeof createServerClient>;
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("uses one server-side claims call and persists refreshed cookies and cache headers", async () => {
    const response = await middleware(
      new NextRequest("https://app.example.com/account"),
    );

    expect(getClaims).toHaveBeenCalledOnce();
    expect(createServerClient).toHaveBeenCalledWith(
      "https://project-ref.supabase.co",
      "sb_publishable_test_value",
      expect.objectContaining({
        auth: expect.objectContaining({ autoRefreshToken: false, flowType: "pkce" }),
      }),
    );
    expect(response.cookies.get("sb-project-ref-auth-token")?.value).toBe("refreshed");
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
  });

  it("fails closed on auth paths when public configuration is missing", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");

    const response = await middleware(
      new NextRequest("https://app.example.com/api/auth/session"),
    );

    expect(response.status).toBe(503);
    expect(getClaims).not.toHaveBeenCalled();
  });

  it("denies missing identity and keeps transient refresh failures unavailable", async () => {
    getClaims.mockResolvedValueOnce({ data: { claims: {} }, error: null });
    const unauthenticated = await middleware(
      new NextRequest("https://app.example.com/account"),
    );

    getClaims.mockRejectedValueOnce(
      Object.assign(new Error("network unavailable"), { name: "AuthRetryableFetchError" }),
    );
    const unavailable = await middleware(
      new NextRequest("https://app.example.com/api/private/profile"),
    );

    expect(unauthenticated.status).toBe(401);
    await expect(unauthenticated.json()).resolves.toEqual({ error: "unauthenticated" });
    expect(unavailable.status).toBe(503);
    await expect(unavailable.json()).resolves.toEqual({ error: "network_error" });
  });
});
