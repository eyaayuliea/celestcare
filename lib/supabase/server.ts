import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { NextRequest, NextResponse } from "next/server";
import { getAuthCookieOptions, getSupabasePublicConfig } from "@/lib/supabase/config";

type PendingCookie = {
  name: string;
  value: string;
  options: CookieOptions;
};

export function createRouteSupabaseClient(request: NextRequest): {
  client: SupabaseClient;
  applyCookies: <T extends NextResponse>(response: T) => T;
} {
  const { url, publishableKey } = getSupabasePublicConfig();
  const pendingCookies = new Map<string, PendingCookie>();
  let pendingHeaders: Record<string, string> = {};

  const client = createServerClient(url, publishableKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      flowType: "pkce",
      persistSession: true,
    },
    cookieOptions: getAuthCookieOptions(),
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        for (const cookie of cookiesToSet) {
          request.cookies.set(cookie.name, cookie.value);
          pendingCookies.set(cookie.name, cookie);
        }
        pendingHeaders = { ...pendingHeaders, ...headers };
      },
    },
  });

  return {
    client,
    applyCookies<T extends NextResponse>(response: T): T {
      for (const cookie of pendingCookies.values()) {
        response.cookies.set(cookie.name, cookie.value, cookie.options);
      }
      for (const [name, value] of Object.entries(pendingHeaders)) {
        response.headers.set(name, value);
      }
      return response;
    },
  };
}
