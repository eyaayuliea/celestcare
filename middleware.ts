import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";
import { createAuthError, mapSupabaseAuthError } from "@/lib/auth/errors";
import {
  getAuthCookieOptions,
  getSupabasePublicConfig,
  SupabaseConfigurationError,
} from "@/lib/supabase/config";

function isAuthenticationPath(pathname: string): boolean {
  return (
    pathname.startsWith("/auth/") ||
    pathname.startsWith("/api/auth/") ||
    isProtectedPath(pathname)
  );
}

function isProtectedPath(pathname: string): boolean {
  return (
    pathname === "/account" ||
    pathname.startsWith("/account/") ||
    pathname.startsWith("/api/private/")
  );
}

export async function middleware(request: NextRequest): Promise<NextResponse> {
  let config: ReturnType<typeof getSupabasePublicConfig>;
  try {
    config = getSupabasePublicConfig();
  } catch (error) {
    if (!(error instanceof SupabaseConfigurationError)) throw error;
    if (isAuthenticationPath(request.nextUrl.pathname)) {
      return NextResponse.json(
        { error: "configuration_error" },
        { status: 503, headers: { "Cache-Control": "private, no-store" } },
      );
    }
    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });
  const pendingCookies = new Map<
    string,
    { name: string; value: string; options: CookieOptions }
  >();
  let pendingHeaders: Record<string, string> = {};
  const supabase = createServerClient(config.url, config.publishableKey, {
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
        response = NextResponse.next({ request });
        for (const cookie of cookiesToSet) {
          response.cookies.set(cookie.name, cookie.value, cookie.options);
        }
        for (const [name, value] of Object.entries(headers)) {
          response.headers.set(name, value);
        }
      },
    },
  });

  function authFailureResponse(status: number, error: string): NextResponse {
    const denied = NextResponse.json(
      { error },
      { status, headers: { "Cache-Control": "private, no-store" } },
    );
    for (const cookie of pendingCookies.values()) {
      denied.cookies.set(cookie.name, cookie.value, cookie.options);
    }
    for (const [name, value] of Object.entries(pendingHeaders)) {
      denied.headers.set(name, value);
    }
    return denied;
  }

  let claims: Awaited<ReturnType<typeof supabase.auth.getClaims>>;
  try {
    claims = await supabase.auth.getClaims();
  } catch (error) {
    const mappedError = mapSupabaseAuthError(error);
    if (isProtectedPath(request.nextUrl.pathname)) {
      return authFailureResponse(
        mappedError.code === "unauthenticated" ? 401 : 503,
        mappedError.code,
      );
    }
    if (mappedError.code === "unauthenticated") return response;
    if (isAuthenticationPath(request.nextUrl.pathname)) {
      return authFailureResponse(503, mappedError.code);
    }
    if (mappedError.code === "network_error") return response;
    throw error;
  }

  if (isProtectedPath(request.nextUrl.pathname)) {
    const error = claims.error
      ? mapSupabaseAuthError(claims.error)
      : !claims.data || typeof claims.data.claims.sub !== "string"
        ? createAuthError("unauthenticated")
        : null;
    if (error) {
      return authFailureResponse(
        error.code === "unauthenticated" ? 401 : 503,
        error.code,
      );
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
