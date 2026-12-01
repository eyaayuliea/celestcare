import { buildCallbackDestination } from "@/lib/auth/redirects";

export type AuthCallbackOutcome = {
  success: boolean;
  destination: URL;
};

export async function processAuthCallback(
  requestUrl: URL,
  exchangeCode: (code: string) => Promise<{ error: unknown | null }>,
): Promise<AuthCallbackOutcome> {
  const code = requestUrl.searchParams.get("code");
  if (!code || requestUrl.searchParams.has("error")) {
    return {
      success: false,
      destination: buildCallbackDestination(requestUrl, false),
    };
  }

  try {
    const { error } = await exchangeCode(code);
    return {
      success: error === null,
      destination: buildCallbackDestination(requestUrl, error === null),
    };
  } catch {
    return {
      success: false,
      destination: buildCallbackDestination(requestUrl, false),
    };
  }
}
