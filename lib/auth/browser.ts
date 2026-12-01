"use client";

import { createAuthService } from "@/lib/auth/service";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function createBrowserAuthService() {
  return createAuthService(
    () => createSupabaseBrowserClient().auth,
    () => window.location.origin,
  );
}
