import type { CookieOptions } from "@supabase/ssr";

export type SupabasePublicEnvironment = Record<string, string | undefined>;

export type SupabasePublicConfig = {
  url: string;
  publishableKey: string;
};

export class SupabaseConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseConfigurationError";
  }
}

export function getSupabasePublicConfig(
  env: SupabasePublicEnvironment = process.env,
): SupabasePublicConfig {
  const url = env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!url || !publishableKey) {
    throw new SupabaseConfigurationError("Supabase public configuration is incomplete.");
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    throw new SupabaseConfigurationError("The Supabase project URL is invalid.");
  }

  const isLocalHttp =
    parsedUrl.protocol === "http:" &&
    (parsedUrl.hostname === "localhost" || parsedUrl.hostname === "127.0.0.1");
  if (parsedUrl.protocol !== "https:" && !isLocalHttp) {
    throw new SupabaseConfigurationError("The Supabase project URL must use HTTPS.");
  }
  if (parsedUrl.username || parsedUrl.password) {
    throw new SupabaseConfigurationError("The Supabase project URL must not include credentials.");
  }
  if (parsedUrl.pathname !== "/" || parsedUrl.search || parsedUrl.hash) {
    throw new SupabaseConfigurationError("The Supabase project URL must not include a path or query.");
  }
  if (!publishableKey.startsWith("sb_publishable_")) {
    throw new SupabaseConfigurationError("A Supabase publishable key is required.");
  }

  return {
    url: parsedUrl.origin,
    publishableKey,
  };
}

export function getAuthCookieOptions(
  environment: string | undefined = process.env.NODE_ENV,
): CookieOptions {
  return {
    path: "/",
    sameSite: "lax",
    secure: environment === "production",
  };
}
