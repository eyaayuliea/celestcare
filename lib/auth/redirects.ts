export const AUTH_CALLBACK_PATH = "/auth/callback";

export class InvalidAuthRedirectError extends Error {
  constructor() {
    super("Authentication redirect must be an internal application path.");
    this.name = "InvalidAuthRedirectError";
  }
}

export function safeRedirectPath(candidate: string | null | undefined): string {
  if (
    !candidate ||
    !candidate.startsWith("/") ||
    candidate.startsWith("//") ||
    candidate.includes("\\") ||
    /[\u0000-\u001f\u007f]/.test(candidate) ||
    /%(?:2f|5c)/i.test(candidate)
  ) {
    return "/";
  }

  try {
    const destination = new URL(candidate, "https://celestcare.invalid");
    if (destination.origin !== "https://celestcare.invalid" || destination.pathname === AUTH_CALLBACK_PATH) {
      return "/";
    }
    return `${destination.pathname}${destination.search}`;
  } catch {
    return "/";
  }
}

export function buildAuthCallbackUrl(origin: string, nextPath: string): string {
  const safePath = safeRedirectPath(nextPath);
  if (safePath !== nextPath) throw new InvalidAuthRedirectError();

  let appOrigin: URL;
  try {
    appOrigin = new URL(origin);
  } catch {
    throw new InvalidAuthRedirectError();
  }
  if (
    (appOrigin.protocol !== "https:" && appOrigin.protocol !== "http:") ||
    appOrigin.username ||
    appOrigin.password
  ) {
    throw new InvalidAuthRedirectError();
  }

  const callback = new URL(AUTH_CALLBACK_PATH, appOrigin.origin);
  callback.searchParams.set("next", safePath);
  return callback.toString();
}

export function buildCallbackDestination(
  requestUrl: URL,
  success: boolean,
): URL {
  const destinationPath = safeRedirectPath(requestUrl.searchParams.get("next"));
  const destination = new URL(destinationPath, requestUrl.origin);
  if (!success) {
    destination.searchParams.delete("authError");
    destination.searchParams.set("authError", "callback_failed");
  }
  return destination;
}
