import { NextRequest, NextResponse } from "next/server";
import { processAuthCallback } from "@/lib/auth/callback";
import { SupabaseConfigurationError } from "@/lib/supabase/config";
import { createRouteSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest): Promise<NextResponse> {
  let routeClient: ReturnType<typeof createRouteSupabaseClient>;
  try {
    routeClient = createRouteSupabaseClient(request);
  } catch (error) {
    if (error instanceof SupabaseConfigurationError) {
      return NextResponse.json(
        { error: "authentication_unavailable" },
        { status: 503, headers: { "Cache-Control": "private, no-store" } },
      );
    }
    throw error;
  }

  const requestUrl = new URL(request.url);
  const outcome = await processAuthCallback(requestUrl, (code) =>
    routeClient.client.auth.exchangeCodeForSession(code),
  );
  const response = NextResponse.redirect(outcome.destination);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Referrer-Policy", "no-referrer");
  return routeClient.applyCookies(response);
}
