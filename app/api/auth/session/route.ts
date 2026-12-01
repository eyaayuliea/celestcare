import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser, sessionErrorStatus } from "@/lib/auth/session";
import { SupabaseConfigurationError } from "@/lib/supabase/config";
import { createRouteSupabaseClient } from "@/lib/supabase/server";

const noStore = { "Cache-Control": "private, no-store" };

export async function GET(request: NextRequest): Promise<NextResponse> {
  let routeClient: ReturnType<typeof createRouteSupabaseClient>;
  try {
    routeClient = createRouteSupabaseClient(request);
  } catch (error) {
    if (error instanceof SupabaseConfigurationError) {
      return NextResponse.json(
        { error: "configuration_error" },
        { status: 503, headers: noStore },
      );
    }
    throw error;
  }

  const result = await getAuthenticatedUser(() =>
    routeClient.client.auth.getClaims(),
  );
  const response = result.ok
    ? NextResponse.json({ user: result.value }, { headers: noStore })
    : NextResponse.json(
        { error: result.error.code },
        { status: sessionErrorStatus(result.error), headers: noStore },
      );

  return routeClient.applyCookies(response);
}
