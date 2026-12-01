import { describe, expect, it } from "vitest";
import {
  getAuthCookieOptions,
  getSupabasePublicConfig,
  SupabaseConfigurationError,
} from "@/lib/supabase/config";

const publicEnvironment = {
  NEXT_PUBLIC_SUPABASE_URL: "https://project-ref.supabase.co",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test_value",
};

describe("Supabase public configuration", () => {
  it("uses only the public URL and publishable key", () => {
    expect(
      getSupabasePublicConfig({
        ...publicEnvironment,
        SUPABASE_SECRET_KEY: "must-not-be-read",
        SUPABASE_SERVICE_ROLE_KEY: "must-not-be-read",
      }),
    ).toEqual({
      url: "https://project-ref.supabase.co",
      publishableKey: "sb_publishable_test_value",
    });
  });

  it("rejects missing configuration and secret keys", () => {
    expect(() => getSupabasePublicConfig({})).toThrow(SupabaseConfigurationError);
    expect(() =>
      getSupabasePublicConfig({
        ...publicEnvironment,
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_secret_test_value",
      }),
    ).toThrow(SupabaseConfigurationError);
  });

  it("requires HTTPS except for local Supabase development", () => {
    expect(() =>
      getSupabasePublicConfig({
        ...publicEnvironment,
        NEXT_PUBLIC_SUPABASE_URL: "http://remote.example",
      }),
    ).toThrow(/HTTPS/);
    expect(
      getSupabasePublicConfig({
        ...publicEnvironment,
        NEXT_PUBLIC_SUPABASE_URL: "http://localhost:54321",
      }).url,
    ).toBe("http://localhost:54321");
  });

  it("rejects credentials embedded in the project URL", () => {
    expect(() =>
      getSupabasePublicConfig({
        ...publicEnvironment,
        NEXT_PUBLIC_SUPABASE_URL: "https://user:password@project-ref.supabase.co",
      }),
    ).toThrow(/must not include credentials/);
  });

  it("marks auth cookies secure only in production", () => {
    expect(getAuthCookieOptions("production")).toMatchObject({
      path: "/",
      sameSite: "lax",
      secure: true,
    });
    expect(getAuthCookieOptions("development").secure).toBe(false);
  });
});
