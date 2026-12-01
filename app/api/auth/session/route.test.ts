import { NextRequest, NextResponse } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/auth/session/route";
import { SupabaseConfigurationError } from "@/lib/supabase/config";
import { createRouteSupabaseClient } from "@/lib/supabase/server";

vi.mock("@/lib/supabase/server", () => ({
  createRouteSupabaseClient: vi.fn(),
}));

const createRouteClientMock = vi.mocked(createRouteSupabaseClient);

function request() {
  return new NextRequest("https://app.example.com/api/auth/session");
}

function mockRouteClient(getClaims: ReturnType<typeof vi.fn>) {
  createRouteClientMock.mockReturnValue({
    client: { auth: { getClaims } },
    applyCookies: (response: NextResponse) => response,
  } as unknown as ReturnType<typeof createRouteSupabaseClient>);
}

describe("current session endpoint", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns only identity from validated claims", async () => {
    const getClaims = vi.fn().mockResolvedValue({
      data: {
        claims: {
          sub: "user-1",
          email: "person@example.com",
          access_token: "must-not-leak",
        },
      },
      error: null,
    });
    mockRouteClient(getClaims);

    const response = await GET(request());

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      user: { id: "user-1", email: "person@example.com", emailConfirmedAt: null },
    });
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    expect(getClaims).toHaveBeenCalledOnce();
  });

  it("denies missing identity and reports transient failures as unavailable", async () => {
    mockRouteClient(vi.fn().mockResolvedValue({ data: { claims: {} }, error: null }));
    const unauthorized = await GET(request());

    mockRouteClient(
      vi.fn().mockRejectedValue(
        Object.assign(new Error("network unavailable"), { name: "AuthRetryableFetchError" }),
      ),
    );
    const unavailable = await GET(request());

    expect(unauthorized.status).toBe(401);
    expect(unavailable.status).toBe(503);
  });

  it("returns unavailable when public Supabase configuration is invalid", async () => {
    createRouteClientMock.mockImplementation(() => {
      throw new SupabaseConfigurationError("configuration unavailable");
    });

    const response = await GET(request());

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toEqual({ error: "configuration_error" });
  });
});
