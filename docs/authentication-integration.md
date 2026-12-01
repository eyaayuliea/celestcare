# Shared/Web Authentication Integration

## Status and ownership

The shared/web authentication service, Supabase SSR clients, callback route,
middleware refresh path, and current-session endpoint are implemented. Their
behavior is covered by local automated tests; no live Supabase authentication
flow or production deployment has been verified. Authentication screens and
user-facing flows belong to Issue #17. Native authentication and secure
platform session lifecycle belong to Issue #55. Production provisioning
remains deferred.

## Development configuration

The Next.js integration reads only these public variables:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Set them in the ignored `.env.development.local` file for local development.
The key must be a Supabase publishable key (`sb_publishable_...`). The
repository's `.env.example` contains blank placeholders only. Do not add a
service-role key, secret key, database password, or OAuth client secret to
frontend configuration.

The `celestcare-dev` project's Dashboard configuration is a separate
prerequisite. Google OAuth is not configured and must be treated as unavailable
until its provider credentials and redirect settings are configured in
Supabase and the Google provider console. Production project provisioning,
credentials, redirects, provider settings, and deployment remain deferred.

## Service contract for Issue #17

Create the shared/web service with `createBrowserAuthService()` from
`lib/auth/browser.ts`. Each operation returns the discriminated
`AuthResult<T>` type from `lib/auth/types.ts`:

- Success is `{ ok: true, value }`.
- Failure is `{ ok: false, error }`; `error.code`, `error.message`, and
  `error.retryable` are safe for UI decisions and display.
- Provider error details, credentials, tokens, and raw Supabase errors are not
  included in the result.

The service methods are:

- `register({ email, password })`: starts email/password registration and
  reports whether email confirmation is required. A registration response is
  not proof of an authenticated session.
- `signIn({ email, password })`: succeeds only when Supabase returns both a
  user and a session.
- `requestPasswordReset(email)`: returns a neutral success message that does
  not reveal whether the address belongs to an account.
- `completePasswordReset(password)`: updates the password for the recovery
  session established by the callback.
- `signInWithGoogle()`: returns an authorization URL when available. Handle
  `provider_not_configured` as an unavailable option; do not claim Google
  sign-in is operational before Dashboard/provider setup is confirmed.
- `signOut()`: clears the current device's local session. The result explicitly
  reports that remote revocation was not requested.

Input validation and provider failures return typed errors. Network failures
are retryable and must not be interpreted as evidence that the user signed
out. Recovery requests must preserve the neutral response.

## Callback and redirect behavior

The shared callback endpoint is `/auth/callback`. Registration requests use
`/auth/callback?next=/auth/verified`; password recovery uses
`/auth/callback?next=/auth/recovery`; Google OAuth returns to the callback with
`next=/`. The callback exchanges the one-time authorization code using the
Supabase SDK and redirects only to a validated same-origin application path.
Failed, cancelled, or invalid callbacks return a generic `authError` indicator
without exposing provider details or credentials.

The `/auth/verified` and `/auth/recovery` destinations are integration
destinations for Issue #17, not implemented authentication screens. Confirm
that the corresponding application callback URL is allowlisted in the
development Supabase project. For OAuth, configure the exact Supabase callback
URL required by the provider console. Never accept arbitrary external `next`
URLs.

## Session lifecycle and protected access

The browser and server clients use `@supabase/ssr` cookie-based session
persistence with PKCE. Auth tokens are not stored in `localStorage` or
`sessionStorage`. Browser background refresh is disabled; the Next.js 15
`middleware.ts` path is the single refresh authority and invokes the supported
Supabase claims method. Cookie settings use `SameSite=Lax`, path `/`, and
`Secure` in production.

`GET /api/auth/session` validates the request with `getClaims()` and returns
only the verified user identity. It fails closed: invalid or absent identity
returns 401, while configuration or transient service failures return 503.
The middleware also rejects unauthenticated requests to `/account` and
`/api/private/*` with 401 and reports transient validation failures as 503.
Authentication UI and sign-in redirects remain Issue #17 work. Future handlers
that access private resources must validate claims on the server before
returning data; the current app has no private domain-data endpoint and does
not implement database authorization.

Use the local sign-out scope. It clears this device's session without claiming
that other sessions or already-issued access tokens were immediately revoked.
Do not delete offline records as a side effect of logout. Never log cookies,
tokens, authorization codes, or credential values.

## Automated verification

Run focused authentication tests with:

```text
npm test -- middleware.test.ts app/api/auth/session/route.test.ts lib/auth lib/supabase
```

The tests use mocks and test doubles; they do not contact Supabase or establish
that Dashboard settings, email delivery, OAuth, or live session behavior work.
Type-check the complete application with `npm run typecheck`.
