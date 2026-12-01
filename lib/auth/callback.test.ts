import { describe, expect, it, vi } from "vitest";
import { processAuthCallback } from "@/lib/auth/callback";

describe("authentication callback exchange", () => {
  it("exchanges a code and returns the validated destination", async () => {
    const exchange = vi.fn().mockResolvedValue({ error: null });
    const requestUrl = new URL(
      "http://localhost:3000/auth/callback?code=pkce-code&next=%2Fauth%2Fverified",
    );

    const outcome = await processAuthCallback(requestUrl, exchange);

    expect(exchange).toHaveBeenCalledWith("pkce-code");
    expect(outcome.success).toBe(true);
    expect(outcome.destination.pathname).toBe("/auth/verified");
  });

  it("does not exchange missing or provider-error callbacks", async () => {
    const exchange = vi.fn().mockResolvedValue({ error: null });

    const missingCode = await processAuthCallback(
      new URL("http://localhost:3000/auth/callback?next=%2F"),
      exchange,
    );
    const providerError = await processAuthCallback(
      new URL("http://localhost:3000/auth/callback?error=access_denied&next=%2F"),
      exchange,
    );

    expect(exchange).not.toHaveBeenCalled();
    expect(missingCode.success).toBe(false);
    expect(providerError.destination.searchParams.get("authError")).toBe("callback_failed");
  });

  it("reports failed and thrown exchanges without leaking provider details", async () => {
    const failed = await processAuthCallback(
      new URL("http://localhost:3000/auth/callback?code=expired&next=%2Fauth%2Frecovery"),
      vi.fn().mockResolvedValue({ error: new Error("sensitive provider response") }),
    );
    const thrown = await processAuthCallback(
      new URL("http://localhost:3000/auth/callback?code=network&next=%2F"),
      vi.fn().mockRejectedValue(new Error("network detail")),
    );

    expect(failed.success).toBe(false);
    expect(failed.destination.searchParams.get("authError")).toBe("callback_failed");
    expect(failed.destination.toString()).not.toContain("sensitive");
    expect(thrown.success).toBe(false);
    expect(thrown.destination.searchParams.get("authError")).toBe("callback_failed");
  });
});
