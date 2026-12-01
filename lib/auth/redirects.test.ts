import { describe, expect, it } from "vitest";
import {
  buildAuthCallbackUrl,
  buildCallbackDestination,
  safeRedirectPath,
} from "@/lib/auth/redirects";

describe("authentication redirects", () => {
  it("builds a callback URL for a validated local path", () => {
    const callback = new URL(buildAuthCallbackUrl("http://localhost:3000", "/auth/recovery"));
    expect(callback.origin).toBe("http://localhost:3000");
    expect(callback.pathname).toBe("/auth/callback");
    expect(callback.searchParams.get("next")).toBe("/auth/recovery");
  });

  it.each([
    "https://attacker.example",
    "//attacker.example",
    "/\\attacker.example",
    "/%2f%2fattacker.example",
    "/auth/callback",
    "/bad\u0000path",
  ])("rejects unsafe callback target %s", (candidate) => {
    expect(safeRedirectPath(candidate)).toBe("/");
  });

  it("rejects unsafe service callback destinations", () => {
    expect(() => buildAuthCallbackUrl("https://celestcare.example", "//attacker.example")).toThrow();
    expect(() => buildAuthCallbackUrl("javascript:alert(1)", "/")).toThrow();
  });

  it("redirects callback success internally and removes the authorization code", () => {
    const requestUrl = new URL(
      "https://celestcare.example/auth/callback?code=one-time-code&next=%2Fauth%2Fverified",
    );
    const destination = buildCallbackDestination(requestUrl, true);
    expect(destination.origin).toBe("https://celestcare.example");
    expect(destination.pathname).toBe("/auth/verified");
    expect(destination.search).toBe("");
  });

  it("uses a generic safe failure signal", () => {
    const requestUrl = new URL(
      "https://celestcare.example/auth/callback?error_description=private&next=%2Fauth%2Frecovery",
    );
    const destination = buildCallbackDestination(requestUrl, false);
    expect(destination.pathname).toBe("/auth/recovery");
    expect(destination.searchParams.get("authError")).toBe("callback_failed");
    expect(destination.searchParams.has("error_description")).toBe(false);
  });
});
