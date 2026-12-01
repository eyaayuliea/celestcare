import { createBrowserClient } from "@supabase/ssr";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

vi.mock("@supabase/ssr", () => ({
  createBrowserClient: vi.fn(),
}));

describe("Supabase browser client", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("uses only the public key and cookie-backed PKCE session options", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://project-ref.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test_value");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "must-not-be-used");
    vi.mocked(createBrowserClient).mockReturnValue(
      {} as unknown as ReturnType<typeof createBrowserClient>,
    );

    createSupabaseBrowserClient();

    expect(createBrowserClient).toHaveBeenCalledWith(
      "https://project-ref.supabase.co",
      "sb_publishable_test_value",
      expect.objectContaining({
        auth: {
          autoRefreshToken: false,
          detectSessionInUrl: false,
          flowType: "pkce",
          persistSession: true,
        },
        cookieOptions: expect.objectContaining({
          path: "/",
          sameSite: "lax",
        }),
      }),
    );
    expect(createBrowserClient).not.toHaveBeenCalledWith(
      expect.anything(),
      "must-not-be-used",
      expect.anything(),
    );
  });
});
