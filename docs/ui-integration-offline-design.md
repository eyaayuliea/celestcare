# CelestCare UI, Integration, and Offline Design

**Project:** CelestCare: A Personalized Skincare Routine and Product Inventory Management System
**GitHub Issue:** #6 — Complete UI, Integration, and Offline Design
**Feature ID:** F12.3
**Document status:** Proposed design specification aligned with the approved Figma baseline
**Revision:** Consolidated draft 2.3
**Figma status:** Approved four-page baseline linked in Section 15

---

## 1. Purpose and Authority

This document defines the proposed user interface, user experience, external-integration, privacy, offline, synchronization, and conflict-resolution design for CelestCare.

It establishes the intended design direction for Android, iOS, and web experiences while distinguishing:

- Existing repository implementation.
- Approved project requirements.
- Proposed target behavior.
- Unresolved design and provider decisions.

Detailed requirements, stories, acceptance criteria, architecture, safety rules, and feasibility findings remain authoritative in:

- [Requirements Analysis](requirements-analysis.md)
- [User Stories, Use Cases, and Acceptance Criteria](user-stories-use-cases-acceptance-criteria.md)
- [Architecture and Database Design](architecture-database-design.md)
- [Feasibility, Assumptions, Constraints, and Risks](feasibility-assumptions-risks.md)
- [Safety Model](SAFETY_MODEL.md)
- [Data Sources](DATA_SOURCES.md)
- [Known Limitations](KNOWN_LIMITATIONS.md)
- [Project Charter](PROJECT_CHARTER_CelestCare.pdf)

This document does not claim that proposed mobile applications, hosted authentication, OCR, AI integration, Supabase synchronization, or cloud photo storage have been implemented. The approved Figma baseline is a design reference, not evidence that corresponding application features have been implemented.

CelestCare is an educational skincare organization application. It must not present itself as a medical diagnostic or treatment system.

---

## 2. Scope

### 2.1 Included

- Mobile and web wireframes.
- Visual identity and reusable design-system components.
- Navigation and responsive layout behavior.
- Light, dark, and system theme behavior.
- Core user workflows and interaction states.
- Authentication and account-lifecycle presentation.
- Notification and reminder design.
- Permission and privacy explanations.
- Weather, AI explanation, OCR, and ingredient-information integration decisions.
- Offline access and durable local change recording.
- Cloud synchronization and conflict-resolution behavior.
- Data export and deletion confirmation states.
- Accessibility and usability considerations.
- Approved four-page Figma baseline and developer handoff requirements.

### 2.2 Design Constraints

The interface must:

- Avoid a generic medical-dashboard appearance.
- Communicate uncertainty honestly.
- Clearly identify missing, incomplete, extracted-but-unconfirmed, or conflicting ingredient information.
- Never present uncertain information as verified or safe.
- Keep deterministic skincare rules authoritative.
- Prevent AI explanations from determining product safety, eligibility, or routine composition.
- Preserve ingredient source and confirmation status.
- Keep routine progress separate from skin health or medical assessment.
- Never treat viewing a routine or journal entry as a completed adherence event.
- Prevent offline synchronization state from being inferred solely from network connectivity.

### 2.3 Platform Status

The current repository is a Next.js web application with local IndexedDB persistence.

Android and iOS applications are target platforms. A cross-platform implementation is not yet evidenced by working mobile applications.

The following remain proposed or unresolved unless separately implemented and validated:

- Mobile applications.
- Application implementation of the approved Figma baseline.
- Hosted authentication.
- Supabase synchronization.
- Mobile local persistence.
- OCR.
- Gemini integration; Gemini remains a candidate pending validation.
- Open-Meteo target-provider approval; it remains a candidate pending validation despite the existing local web integration.
- Ingredient information provider selection.
- Hosted photo storage.
- Journal photo synchronization.
- Platform-specific notification delivery.

---

## 3. Existing Implementation Assessment

### 3.1 Existing vs. Target Register

| Area | Existing implementation | Target design status |
|---|---|---|
| Application | Next.js web application | Android, iOS, and web remain target scope |
| Persistence | IndexedDB for local web records | One local application database per device; mobile technology TBD |
| Navigation | Mobile-style bottom navigation and desktop sidebar in the web application | Target navigation and interface structure are defined by the approved Figma wireframes |
| Theme | Theme controls exist in part; existing configuration initializes dark mode | Light mode is the approved initial default |
| Inventory | Local web product CRUD exists | Hosted and cross-platform inventory synchronization remain planned |
| Ingredient information | Local records and limited provenance fields exist | Provenance, completeness, verification, and provider lookups require further implementation |
| Barcode | Browser barcode reading may read a code | Reading a code does not identify or retrieve a product |
| OCR | No OCR engine is implemented | OCR provider and approach are TBD |
| Photos | Label and journal photos may be stored locally in IndexedDB | Cloud upload and synchronization are not implemented |
| Weather | Open-Meteo parsing, cache, city search, and geolocation exist in the local web application | Open-Meteo is a candidate pending validation; existing use is not final target-provider approval |
| AI | No confirmed production integration | Gemini is a candidate pending validation |
| Cloud services | Shared/web Supabase auth service, callback, and SSR session plumbing are implemented but not live-verified; synchronization remains disabled | Supabase Auth and PostgreSQL are selected target technologies. `celestcare-dev` and its local public environment values are in use; development uses default Supabase email delivery. Authentication UI and live flows, schema, RLS, and synchronization remain unimplemented or unverified. Production project provisioning and deployment are deferred. |
| Figma | Approved design baseline is linked in §15 | Exactly four approved pages; Figma defines visual and interface baselines, not implementation status |
| Data export | JSON export exists | PDF, CSV, and XLSX remain required target formats; expose each format only when its implementation is available |
| Offline indicator | Browser connectivity is detected | Connectivity is not synchronization state or proof of successful synchronization |
| Demonstration data | Illustrative products and development/demo behavior exist | No user-facing demo mode, demonstration data, or separate demo database in the target application |

### 3.2 Existing Navigation

The current web implementation provides Today, Shelf, Routine, Ingredients, Compatibility, Goals, Journal, Weather, Profile, Sources, and Settings.

This list describes the existing implementation only. The approved Figma wireframes define the target navigation labels and information architecture.

### 3.3 Existing Theme Discrepancy

The existing theme configuration initializes dark mode.

The approved target initializes light mode while retaining:

1. Light mode.
2. Dark mode.
3. System mode.

Existing theme configuration must not be mistaken for the approved target default.

### 3.4 Existing Demonstration State

The repository contains fictional demonstration products and illustrative development state.

The target application must have:

- No user-facing demo mode.
- No demonstration data in the target application.
- No separate demo database.

Removing existing demonstration implementation is a separate implementation task. It is not work performed by this design specification and is not required as an Issue #6 design deliverable.

---

## 4. Visual Identity and Design System

### 4.1 Design Direction

CelestCare will use a luxury celestial skincare aesthetic inspired by a premium beauty brand and private skincare concierge.

The interface should feel:

- Elegant.
- Calm.
- Premium.
- Reassuring.
- Minimal.
- Spacious.
- Warm.
- Personal.
- Ritual-oriented rather than clinical.
- Consistent across mobile and web.

The design must not resemble a generic medical dashboard or imply diagnostic certainty.

These descriptions express design intent only. Exact visual specifications are governed by the approved Figma Design System.

### 4.2 Light Theme

Approved light-theme colors and visual tokens are defined in page **01 — Design System** of the [Figma baseline](https://www.figma.com/design/2svRagznUzuAzdmIaJfNtJ/CelestCare-%E2%80%94-UI-UX-Design---Interactive-Prototype?node-id=1-4&p=f&t=Ysm8nVzDYHnPgD1y-0). This document does not define alternate token values.

### 4.3 Dark Theme

Approved dark-theme colors and visual tokens are defined in page **01 — Design System** of the [Figma baseline](https://www.figma.com/design/2svRagznUzuAzdmIaJfNtJ/CelestCare-%E2%80%94-UI-UX-Design---Interactive-Prototype?node-id=1-4&p=f&t=Ysm8nVzDYHnPgD1y-0). This document does not define alternate token values.

### 4.4 Typography

The approved typefaces are Playfair Display for headings and Inter for body text. Page **01 — Design System** is authoritative for exact styles, sizes, weights, and usage. Earlier font alternatives in this document are superseded.

### 4.5 Shape and Visual Effects

Approved spacing, shapes, borders, shadows, and visual effects are defined in page **01 — Design System**. This document does not set separate values or variants. Accessibility requirements remain in §14.

### 4.6 Reusable Components

The approved components and variants are defined in page **01 — Design System**. Their visual treatment follows Figma; functional behavior and states remain covered by this document and the linked acceptance criteria.

---

## 5. Theme Behavior

CelestCare supports:

1. Light mode.
2. Dark mode.
3. System mode.

Light mode is the approved initial default.

The selected theme preference is account-level:

- `light`
- `dark`
- `system`

When system mode is selected, the rendered appearance is resolved locally from the device operating-system preference. Two devices may display different appearances while retaining the same account-level preference.

The theme preference should remain consistent across authenticated devices after successful synchronization.

A theme change must not alter:

- Skincare eligibility.
- Ingredient verification.
- Routine calculations.
- Safety rules.
- Adherence calculations.

Theme behavior maps to `THEME-001` and `AC-076` through `AC-078`.

---

## 6. Navigation and Responsive Behavior

### 6.1 Mobile Navigation

The approved page **02 — Mobile Wireframes** in the [Figma baseline](https://www.figma.com/design/2svRagznUzuAzdmIaJfNtJ/CelestCare-%E2%80%94-UI-UX-Design---Interactive-Prototype?node-id=1-4&p=f&t=Ysm8nVzDYHnPgD1y-0) defines target mobile navigation, labels, and hierarchy. This document does not propose alternatives.

### 6.2 Web Navigation

The approved page **03 — Web Wireframes** in the [Figma baseline](https://www.figma.com/design/2svRagznUzuAzdmIaJfNtJ/CelestCare-%E2%80%94-UI-UX-Design---Interactive-Prototype?node-id=1-4&p=f&t=Ysm8nVzDYHnPgD1y-0) defines target web navigation, labels, and hierarchy. This document does not propose alternatives.

### 6.3 Responsive Behavior

The design must account for:

- Small and large mobile screens.
- Tablets.
- Desktop layouts.
- Folded or split layouts where supported.

Responsive requirements apply across supported mobile, tablet, desktop, and folded or split screen sizes:

- Navigation must adapt appropriately across supported screen sizes. The approved Figma wireframes determine the actual navigation patterns and visual layouts. Do not infer exact breakpoints or navigation transitions that are not established in Figma.
- Product inventory, cards, tables, and other data collections must remain usable across supported screen sizes. Figma determines their visual presentation; responsive usability remains a functional requirement.
- Long text, labels, status information, and supporting content must wrap appropriately. Content must not be unintentionally clipped, overlap other elements, or become unreadable at supported screen sizes.
- Forms and dialogs must remain usable across supported screen sizes.
- Synchronization states must remain visible and understandable across supported screen sizes.
- Confirmation and overlay behavior must remain usable across supported screen sizes.

---

## 7. Mobile Workflow and State Requirements

The approved page **02 — Mobile Wireframes** in the Figma baseline defines mobile screen structure, navigation, labels, and layout. The specifications below describe workflow coverage, functional content, and behavioral states; they do not prescribe a competing visual layout or screen sequence.

### 7.1 Onboarding

**Purpose:** Configure the user's initial skincare experience.

Onboarding information and workflow coverage (Figma determines screen grouping, labels, and order):

- Welcome and introduction.
- Skin type and sensitivity.
- Outdoor exposure.
- Clinician-guidance information.
- Skincare goals.
- Allergies and sensitivities.
- Initial product shelf.
- Optional weather setup.
- Initial routine setup.
- Completion and dashboard entry.
- Authentication transition.

Users must be able to navigate backward and skip optional information where permitted.

Incomplete information must not be treated as confirmation of safety.

### 7.2 Dashboard

**Purpose:** Provide a concise overview of skincare activity.

Behavioral and information requirements (Figma determines visual composition):

- Personalized greeting.
- Today's routine progress.
- AM and PM summaries.
- Inventory notices.
- Saved journal access.
- AI explanation card, only when a confirmed integration is available.
- Weather summary, only when valid current weather is available.
- Synchronization state.
- Shortcuts to important workflows.

Any progress indicator represents routine completion or adherence, never skin health.

The approved circular progress/ring visual represents routine completion or adherence only; it must never represent skin health, medical assessment, or treatment efficacy.

The proposed daily calculation is:

`Completed eligible routine steps / Planned eligible routine steps × 100`

The interface should show the numerator and denominator where appropriate.

Skipped steps must not count as completed. No applicable routine data must produce an empty state, not an artificial zero or health score.

No health score, medical assessment, skin-quality score, or physiological estimate is implied.

### 7.3 Routine

Required states:

- Morning routine.
- Evening routine.
- Routine steps.
- Product details.
- Step completion.
- Step skip.
- Ineligible or unavailable product.
- Empty routine.
- Offline routine access.
- Pending synchronization.
- Synchronization failure.
- Synchronization conflict.

Completion and skip actions may be recorded offline only for a previously synchronized routine.

A skipped step must be visually and semantically distinct from a completed step.

A skip note is optional and conditional on approval of that UI behavior. `ADHERENCE-001` does not require a mandatory skip-note field. If supported, a note must remain optional and must not prevent the skip event from being saved.

Deterministic eligibility and safety decisions remain authoritative.

### 7.4 My Shelf

Required inventory capabilities and states:

- Product list.
- Search.
- Category filters.
- Status filters.
- Add product.
- Edit product.
- Product details.
- Quantity and remaining quantity.
- Expiration and PAO information.
- Source and confirmation status.
- Deletion confirmation.
- Offline read-only state.

Previously synchronized inventory may be viewed offline but must not appear editable under the approved offline inventory behavior.

Product information must retain source, verification, completeness, and uncertainty state.

Product review-date metadata is an optional proposed UI detail under `INV-003`; it is not a standalone requirement.

### 7.5 Ingredient Scan

The interface must distinguish:

1. **Barcode reading:** reads an available code without identifying or matching a product.
2. **Label photography:** captures or selects a label image.
3. **Manual ingredient entry:** allows the user to enter and confirm package information.
4. **OCR extraction:** a future capability requiring an approved provider and human review.

Required states:

- Barcode result.
- Barcode unavailable.
- Photo capture.
- Photo permission unavailable.
- Ingredient review.
- Manual correction.
- Confirmation.
- Source and verification information.
- Confirmed and unconfirmed information.
- Compatibility or concern indicators.
- Missing or incomplete information.

A photograph alone must not be interpreted as OCR extraction or verified ingredient information.

Extracted text must remain pending until the user reviews and confirms it.

No provider or product database lookup may be implied before a source exists.

### 7.6 Progress

Required progress and history behaviors and states:

- Daily completion.
- AM and PM history.
- Longer-term adherence.
- Historical trends.
- Empty and insufficient-data states.
- Pending synchronization state.
- Conflict state.

Daily routine completion and longer-term adherence must be labeled separately.

No completion event may be created merely by viewing a routine.

### 7.7 Journal

Required fields and states:

- Date.
- Comfort.
- Dryness or oiliness.
- Irritation.
- Breakouts.
- Personal notes.
- Optional photo.
- Entry history.
- Edit confirmation.
- Delete confirmation.
- Offline text-entry state.
- Pending synchronization state.

Previously loaded journal entries remain viewable offline.

New journal text notes may be recorded offline and queued for synchronization.

Journal text and photos must not be presented as diagnostic evidence.

Journal photo synchronization and retention remain unresolved. The UI must not imply that a photo is uploaded or synchronized.

When a photo is selected:

- Camera or photo permission must be explained.
- Attaching a photo must remain optional.
- Text notes must remain saveable when photo permission is denied.
- Any future hosted photo policy must be separately approved.
- Failure must not be presented as successful photo storage or upload.

### 7.8 Additional Mobile Workflow Coverage

The following capabilities and states remain in scope. Page **02 — Mobile Wireframes** determines their screen placement, labels, and visual structure.

- Compatibility.
- Goals.
- Ingredients and ingredient details.
- Weather and location selection.
- Profile.
- Sources.
- Settings.
- Notifications and reminder permissions.
- Account and privacy.
- Authentication.
- Provider-dependent verification and password-reset states.
- Sign-out.
- Individual record deletion.
- Account deletion.
- Data export.
- Synchronization queue or status.
- Conflict resolution.
- Offline and retry states.

---

## 8. Web Workflow and State Requirements

The approved page **03 — Web Wireframes** in the Figma baseline defines web screen structure, navigation, labels, and layout. The specifications below describe workflow coverage, functional content, and behavioral states; they do not prescribe a competing visual layout.

### 8.1 Dashboard

- Inventory summary.
- Routine completion summary.
- Adherence summary.
- Relevant inventory notices.
- Weather when valid and current.
- Journal access.
- Synchronization status.
- Explicit date and source context.

### 8.2 Inventory Management

- Searchable product inventory; Figma determines its visual presentation.
- Category and status filters.
- Product details.
- Product creation and editing.
- Ingredient and provenance review.
- Expiration and quantity information.
- Product deletion confirmation.
- Offline read-only state.

### 8.3 Analytics and History

- Routine adherence history.
- Journal history.
- Product use and purchase history where recorded.
- Relevant historical summaries.
- Clear empty states.
- Clear date ranges.
- No diagnostic interpretation.

### 8.4 Reports and Exports

The web design must provide access to supported export workflows.

Potential formats:

- PDF.
- CSV.
- XLSX.
- JSON.

JSON export is an existing capability. PDF, CSV, and XLSX are required target formats. The interface must clearly distinguish available formats from formats that are not yet implemented and must never offer an unavailable export action as functional.

Before export:

- List the record types included.
- Identify personal or sensitive information.
- State the date range.
- Identify whether photo or attachment data is included.
- For any export containing sensitive health-related records, require explicit user confirmation before generating or providing it; do not generate or provide the export unless the user confirms.
- State whether export creation is pending or failed.

Export success must not be inferred before the file is generated or downloaded.

### 8.5 Account and Settings

The interface must cover:

- Profile and preferences.
- Theme selection.
- Notification preferences.
- Privacy preferences.
- Location preference.
- Data export.
- Individual record deletion.
- Local record deletion.
- Account deletion.
- Sign-out.
- Synchronization status.
- Pending changes and conflicts.

Account and record deletion require clear confirmation steps.

---

## 9. Authentication, Notifications, Privacy, and Account Lifecycle

### 9.1 Authentication

The shared/web authentication service and Next.js SSR session plumbing are
implemented. Authentication screens and user-facing flows remain owned by
Issue #17, and no live Supabase authentication or production behavior has been
verified.

Confirmed authentication requirements include:

- Email/password registration and sign-in.
- Google sign-in.

Provider-dependent or configuration-dependent flows include:

- Email verification.
- Password reset.
- Session recovery.
- Provider cancellation handling.
- Provider failure handling.

Authentication forms must:

- Identify invalid input.
- Not claim account creation before the authentication service succeeds.
- Not claim sign-in before a session is established.
- Avoid revealing whether a private account exists during recovery flows.
- Explain required versus optional fields.
- Prevent sensitive account actions until confirmation is valid.

Supabase Auth is the selected provider. The `celestcare-dev` project and
local public environment values are in use, and development uses Supabase's
default email delivery. This confirms development configuration only, not
successful authentication. A production project is deferred and has not been
provisioned. The implementation status, service contract, callback behavior,
and test instructions are documented in
[Shared/Web Authentication Integration](authentication-integration.md).
Authentication UI, private domain-resource authorization, live provider
validation, and production values remain pending. This does not claim that
live authentication is verified.

#### Issue ownership and implementation boundary

- **Issue #15** defines and configures the Supabase provider and development
  environment prerequisites, public environment-variable requirements,
  redirect behavior, and session lifecycle requirements. It does not own
  runtime authentication, refresh, logout, callback routes, shared-account
  behavior, or authentication screens.
- **Issue #16** owns the shared/web authentication client and callback routes,
  plus the session lifecycle, including persistence, refresh, expiration
  handling, logout, and runtime verification for that layer. It does not own
  native-specific session storage or lifecycle integration.
- **Issue #17** owns authentication screens and their user-facing
  registration, sign-in, and recovery flows.
- **Issue #55** owns the Expo/React Native cross-platform foundation and
  native authentication integration, secure platform-appropriate session
  storage, persistence, refresh, expiration handling, logout, and native
  lifecycle verification. It does not duplicate the shared/web authentication
  implementation.

#### Provider configuration

- Email and password registration and sign-in are in scope. Require email
  confirmation in both development and production; do not make development
  easier by disabling verification.
- Development currently uses Supabase's default email delivery; this does not
  verify the confirmation, recovery, redirect, or session flows. Google OAuth
  remains an intended sign-in method but is not configured. Enable it only
  after OAuth credentials are created and configured in the Supabase Dashboard
  and Google provider console. Store the OAuth client secret in the
  provider/dashboard, never in this repository or a client bundle.
- Configure password recovery and verification email templates to return only
  to the corresponding environment's allowlisted application URL. Recovery
  requests must use neutral responses that do not disclose whether an account
  exists.
- Use the exact Supabase Auth callback URL shown by the project's dashboard in
  the OAuth provider configuration. Use the Supabase SDK's supported code
  exchange flow; do not implement token parsing or refresh protocols manually.
- The current development environment uses the `celestcare-dev` project. A
  production project is deferred and has not been provisioned. Before
  production use, create a separate project with distinct URL and publishable
  key values; using a separate environment file that points to `celestcare-dev`
  does not provide production isolation. Configure each project's Site URL and
  redirect allowlist with only its real application origins and required
  callback paths. For local development, use the actual local origin
  (currently `http://localhost:3000`) and the implemented `/auth/callback`
  path. Production origins and callback paths remain placeholders until
  hosting and the production project exist; do not invent or allowlist
  wildcard production URLs.
- The development project currently uses Supabase's default email delivery.
  Development email confirmation, password-reset template, Site URL, and
  redirect allowlist were verified as configuration prerequisites; this does
  not verify email delivery or runtime callback behavior. Production dashboard
  settings and email delivery are not configured because the production
  project is deferred. Google OAuth is not configured; enable it only after
  its credentials are available. Dashboard and provider configuration is
  manual and is not completed by repository changes.

#### Environment strategy and key handling

The current repository is a Next.js application. Its safe, blank template is
`.env.example`; the shared/web auth client reads only these public variables:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

For local development, `.env.development.local` currently contains the
`celestcare-dev` project's values, which load in Next.js development mode.
This confirms environment loading only, not provider connectivity or Auth
behavior. No production project or production values are configured. Do not
copy development values into `.env.production.local` or production hosting
settings. Once a separate production project is provisioned, use its own URL
and publishable key in the selected hosting provider. A local production build
may use `.env.production.local` only with those separate production values;
separate environment files alone do not provide isolation. All `.env` and
`.env.*` files are ignored except the safe `.env.example` template.

The Supabase URL and publishable key are public client configuration, not
authorization by themselves. Private data must be protected by the approved
server-side authorization and Row Level Security policies. Never expose a
service-role/secret key, database password, OAuth client secret, or other
privileged credential through `NEXT_PUBLIC_*`, `EXPO_PUBLIC_*`, browser code,
mobile code, logs, or committed files.

When the Expo/React Native foundation is implemented under Issue #55, use its
public environment convention (`EXPO_PUBLIC_SUPABASE_URL` and
`EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) for that app, mapped to that
environment's same Supabase project values. Do not add a second set of values
or a native client/storage implementation before that foundation is selected.

#### Redirect and callback behavior

- Registration sends a verification link. The app must not treat a
  registration response as an authenticated session unless the SDK reports a
  valid session; the user follows the verification link and returns through an
  allowlisted callback.
- Google OAuth returns through the Supabase callback endpoint configured in
  the provider console, then through an allowlisted application callback. The
  application completes the SDK code exchange before treating the user as
  signed in.
- Password recovery returns to an allowlisted application recovery route.
  After the recovery callback establishes the recovery session, the user may
  set a new password. Redirect destinations must be internal/allowlisted; do
  not trust arbitrary `next` query values.
- Callback errors, provider cancellation, expired links, and invalid recovery
  links must produce an explicit retry or recovery path without exposing
  credentials or account-existence information.

The shared callback route is implemented at `/auth/callback`; the
`/auth/verified` and `/auth/recovery` destinations remain owned by Issue #17.
Add only the exact development and production URLs to their respective
Supabase allowlists. Production URLs remain unset until hosting and the
production project are approved.

#### Session lifecycle and logout

- Use the official Supabase JavaScript SDK for Auth operations and its
  supported session persistence and refresh behavior; do not write custom
  token storage, cryptography, or refresh logic.
- A successful sign-in establishes the SDK session. The platform adapter must
  persist and restore that session according to the platform's supported
  storage model. The current Next.js App Router uses Supabase's
  `@supabase/ssr` cookie-based browser/server clients and Next.js 15
  `middleware.ts` as its single refresh authority; browser background refresh
  is disabled. For native clients, select and validate platform-appropriate
  storage as part of Issue #55 rather than assuming browser `localStorage` is
  suitable.
- Session and access-token expiration follow the Supabase Auth settings for
  each project. No custom session timeout is approved here; retain reviewed
  provider defaults until a security requirement justifies a documented,
  tested change in both environments.
- Use one refresh authority per active session. Do not run competing refresh
  logic in multiple middleware, server, and client paths; Supabase refresh
  tokens are rotated, and duplicate refresh attempts can invalidate a session.
- Server-side access checks must validate the user/session with the supported
  server-side SDK method (such as `getClaims()`); do not trust an unvalidated
  cookie or a cached session object as proof of identity.
- Treat an SDK signed-out state or definitive invalid/expired refresh failure
  as unauthenticated: clear local auth state, block protected account access,
  and direct the user to sign in again. Treat a transient network failure as
  unavailable rather than proof of sign-out; never report a server operation
  as successful without authorization. Keep offline work and its sync status
  explicit.
- Logout should explicitly use the SDK's local-session scope
  (`signOut({ scope: 'local' })`) so it clears this device's session without
  silently signing the user out of other devices. Surface a returned server
  revocation/network error; local sign-out may still have completed. Logout
  clears the local session but does not immediately invalidate an already
  issued access token; it may remain valid until expiry. Do not promise
  immediate token revocation. Any stronger immediate-revocation requirement
  needs an explicit server-side session check and security review.
- Logout clears the platform's stored authentication session and in-memory
  authenticated state, then returns to the sign-in entry point. Account-owned
  offline-data deletion or account-switch cleanup is not defined here and must
  follow the separately approved account lifecycle policy; logging out must
  not be represented as deleting server or local records.
- Never log access tokens, refresh tokens, cookies, OAuth codes, or credential
  values. Show actionable authentication and network errors without including
  secrets.

Official implementation references:

- [Supabase Next.js server-side authentication](https://supabase.com/docs/guides/auth/server-side/nextjs)
- [Supabase session and refresh behavior](https://supabase.com/docs/guides/auth/sessions)
- [Supabase JavaScript sign-out scopes](https://supabase.com/docs/reference/javascript/auth-signout)
- [Supabase React Native authentication](https://supabase.com/docs/guides/auth/quickstarts/react-native)

#### Session and logout verification

**Verification status:** the shared/web implementation has local automated
tests, but no live Supabase authentication, email delivery, OAuth, session
refresh, or logout flow has been verified. The `celestcare-dev` project and
local public environment values are configured, and the project uses default
email delivery for development. Authentication UI and native implementation
remain outside this work. Production provisioning is deferred. The following
manual verification is owned by Issue #16 for the web/shared layer and Issue
#55 for native platforms. Issue #15 records the configuration requirements
only; local tests are not evidence of live provider behavior:

1. In a non-production project, establish a valid test-user session on two
   clients. Complete email confirmation as required, then verify the target
   client can access a protected resource while its access token is valid.
2. From the second test client, use the supported SDK operation
   `signOut({ scope: 'global' })` to invalidate the test user's server-side
   sessions and refresh tokens. This test-only global sign-out also signs out
   the second client. Do not use a production account.
3. On the target client, attempt a refresh through the SDK (or wait for its
   normal refresh lifecycle). Verify that the revoked refresh token cannot
   establish a renewed session. Inspect the SDK result/state, not token
   contents.
4. Do not expect refresh-token revocation or local sign-out to immediately
   invalidate an access token that was already issued. While that access token
   remains unexpired, a resource that validates only the token may still accept
   it. A separately implemented server-side session check may reject it sooner;
   verify and document that behavior separately if present.
5. After the target access token expires according to that project's configured
   expiry, request the protected resource again. Verify that the expired token
   is rejected, or that a stricter server-side session check has already
   denied access. Do not claim immediate invalidation unless that independent
   authorization check actually rejects the request.
6. When the SDK reports a definitive invalid session, verify that the
   application transitions to unauthenticated state, clears local auth state
   according to the SDK's documented behavior, and blocks protected access.
   Do not infer this state merely from a transient refresh or network error.
7. Separately test a transient network failure while the test session and
   refresh token are still valid. Verify the app reports unavailable/retry
   state rather than definitive logout, then reconnect and confirm the SDK can
   refresh successfully.
8. Test local logout with `signOut({ scope: 'local' })`. Confirm the current
   client clears its local session and returns to the sign-in entry point,
   while another test client's session remains active. If server revocation
   fails because the network is unavailable, surface the error without
   restoring the locally cleared session.
9. Record platform, environment, whether the access token was valid or expired,
   the refresh outcome, SDK auth state, and protected-resource result. Never
   include tokens, cookies, credentials, or email-link codes in test evidence.

Local web tests alone will not verify hosted provider setup, real email
delivery, production redirects, or Android/iOS session storage.

### 9.2 Notifications and Reminders

Notifications and reminders are included in approved project scope under `NOTIFY-001`.

The target design may include:

- Routine reminders.
- Replenishment reminders.
- Expiration or PAO notices where approved.
- Notification preferences and history.
- In-app, push, or browser delivery where supported.

In-app, push, and browser notification delivery are subject to platform and provider validation; this document does not claim any channel is currently implemented or guaranteed.

Exact schedules, expiration thresholds, low-stock rules, and delivery guarantees remain unresolved.

Notification copy must:

- Avoid false urgency.
- Link to the relevant record or routine.
- Not imply that a warning proves product danger or skin harm.
- Avoid displaying private details on a lock screen unless explicitly enabled.

### 9.3 Permission and Privacy

Location, camera, photos, notifications, AI processing, and external-service access may involve sensitive information.

The interface must explain:

- Why permission is requested.
- Which information is used.
- Whether use is optional.
- How to continue manually.
- Whether data leaves the device.
- Whether the feature is unavailable when permission is denied.

Location:

- Device location is optional.
- Manual city selection must remain available where supported.
- Location consent and source must be retained where relevant.
- Location must not be silently accessed.
- Stale or unavailable weather must not alter product eligibility.

Camera and photo access:

- Camera access is optional.
- Denial must not prevent manual text entry.
- Label photos must remain unconfirmed until reviewed.
- Journal photos must not be presented as synchronized or diagnostic unless separately approved.

AI processing:

- Submitted information must remain limited to what is required.
- AI may explain evaluated application information only.
- AI must not determine or override deterministic results.

### 9.4 Account Lifecycle and Record Deletion

The account-lifecycle interface must distinguish:

- Sign-out.
- Individual record deletion.
- Bulk personal-data deletion.
- Account deletion.
- Local-only deletion.
- Hosted deletion.
- Pending deletion.
- Partial deletion or failure.

Every destructive action must require explicit confirmation.

Deletion copy must state:

- What is being deleted.
- Whether linked records or photos are included.
- Whether the action is reversible.
- Whether cloud confirmation has been received.

The UI must not claim success if:

- Local deletion succeeds only partially.
- Server deletion is not confirmed.
- Cloud Storage deletion fails.
- Linked records cannot be handled by an approved deletion policy.

Deletion policies for purchases, routines, adherence, photos, conflicts, and related records remain subject to architecture decisions.

### 9.5 Export and Deletion States

| State | Meaning |
|---|---|
| Ready | The action is available |
| Confirmed | The user explicitly approved the action |
| Preparing | Local or server processing is underway |
| Pending sync | An operation is waiting for connectivity or server acknowledgement |
| Succeeded | A confirmed result was received |
| Partial failure | The operation completed for some data but not all |
| Failed | No durable confirmed success was received |
| Cancelled | The user cancelled or the provider rejected the action |

Sensitive or personal exports must be clearly identified before download or sharing.

No export or deletion must be presented as complete until the relevant operation has confirmed success.

---

## 10. Core User Workflows

### Workflow A: First-Time Setup

1. Open CelestCare.
2. Register or sign in using an implemented authentication flow.
3. Complete onboarding.
4. Enter profile information.
5. Record goals and sensitivities.
6. Add initial products.
7. Review ingredient and source information.
8. Optionally configure weather.
9. Review the initial routine.
10. Enter the dashboard.

Incomplete or missing information must remain visibly incomplete.

### Workflow B: Product Management

1. Open My Shelf.
2. Select Add Product.
3. Enter product details.
4. Add or review ingredient information.
5. Record source and confirmation status.
6. Save the product.
7. Review product details.
8. Edit or delete it when necessary.
9. Preserve the approved offline read-only restriction.

### Workflow C: Routine Completion

1. Open a previously synchronized routine.
2. Review scheduled steps.
3. Open a product or step.
4. Mark a step completed or skipped.
5. Add an optional skip note only if that behavior is approved.
6. Review updated progress.
7. Retain a local pending state if offline.
8. Synchronize when internet access and any required authentication are available.

### Workflow D: Journal Check-In

1. Open Journal.
2. Start a check-in.
3. Enter observations and notes.
4. Optionally add a photo.
5. Save the text entry.
6. Record the local or acknowledged state.
7. Review it in journal history.

Journal photo behavior must not be assumed from text-note behavior.

### Workflow E: Offline Activity

1. Open previously synchronized information.
2. Record an allowed offline change.
3. Save it to durable local storage.
4. Display its local pending state.
5. Restore internet access.
6. Establish a valid authenticated session if required.
7. When connectivity returns and the user has a valid authenticated session, the client automatically attempts to synchronize queued changes.
8. Pending changes remain safely stored until the server acknowledges successful processing or the application presents a definitive failure or conflict state.
9. Display acknowledged, failed, retrying, or conflict state.

---

## 11. External Integration Decisions

### 11.1 Weather — Open-Meteo

**Status:** Open-Meteo is a candidate pending validation. The repository has an existing local web integration; this does not establish final target-provider approval.

The existing web implementation uses Open-Meteo weather and geocoding endpoints.

The UI must:

- Explain location consent.
- Support manual city selection.
- Show loading and unavailable states.
- State cache age where known.
- Use baseline routine behavior when weather is missing or stale.
- Not change product eligibility from stale or missing weather.
- Preserve Open-Meteo attribution.
- Preserve applicable licensing and commercial deployment requirements.

Weather updates require internet access. They are not authenticated server operations unless a future implementation specifically makes them so.

### 11.2 AI Explanations — Gemini Candidate

**Status:** Gemini is a candidate pending validation. No production integration is confirmed.

AI may explain:

- Why a routine step appears.
- What a recorded ingredient concern means.
- Why information is uncertain.
- What a deterministic rule result means.

AI must not:

- Diagnose a skin condition.
- Prescribe treatment.
- Independently approve a product.
- Override allergy or restriction rules.
- Determine ingredient safety.
- Replace deterministic eligibility decisions.
- Convert unknown information into a safety guarantee.

AI requires internet access. If private account data is involved, authorization and provider privacy review are required.

If AI is unavailable, the application must show available deterministic results without pretending that an explanation was generated.

### 11.3 OCR

**Status:** Provider not selected.

OCR is not currently implemented.

When OCR becomes available, the UI must:

- Capture or select a label image.
- Treat extracted text as proposed and unconfirmed data.
- Show extraction status.
- Allow correction.
- Require explicit review.
- Preserve provenance.
- Keep extracted text separate from confirmed ingredient data.
- Not present a label photograph as verified information.

OCR provider accuracy, terms, cost, privacy, and platform support remain unresolved.

### 11.4 Ingredient Information

**Status:** External product and ingredient provider remains TBD.

The UI must distinguish:

- User-confirmed package information.
- Manufacturer information identified by the user.
- Identified database records.
- Extracted but unconfirmed information.
- Unknown or incomplete information.
- Conflicting sources.

No scraping, automatic matching, or unsupported verification claim should be inferred.

The repository has no product-database lookup.

Online ingredient lookups require internet access. Private account data access, if any, also requires authentication and authorization.

### 11.5 Authentication and Cloud Services

**Status:** Supabase Auth and PostgreSQL are selected target technologies. The `celestcare-dev` project and local public environment values are in use; development uses default Supabase email delivery. Shared/web authentication service and SSR session plumbing are implemented but not live-verified. Authentication UI, PostgreSQL schema, RLS, Storage, and synchronization remain unimplemented or unverified. The production project is deferred. This does not claim that live authentication, PostgreSQL hosting, RLS policies, or synchronization are implemented.

The target architecture specifies:

- Supabase Authentication.
- One shared Supabase PostgreSQL database.
- Row-level security.
- Authenticated synchronization operations.
- Appropriate private storage for later-approved cloud-stored files.

Production provisioning and deployment values are deferred. Auth flow
configuration, schema, RLS, Storage, synchronization, and runtime validation
remain pending.

The UI must distinguish:

- General internet connectivity.
- Local persistence.
- Authentication state.
- Server authorization state.
- Pending local changes.
- Server-acknowledged changes.
- Failed operations.
- Conflicts.

---

## 12. Offline Experience

### 12.1 Target Local Storage

Each device or installation will have one local application database used for:

- Offline access.
- Durable pending changes.
- Local UI state.
- Previously synchronized records.

The target shared cloud database is one Supabase PostgreSQL database.

The current web implementation uses IndexedDB. Mobile local persistence remains subject to implementation validation.

The local database and shared database are not competing application databases or separate accounts.

### 12.2 Available Offline

Previously synchronized information may include:

- Inventory records, in read-only mode.
- Saved AM and PM routines.
- Previously loaded journal entries.

Offline changes may include:

- Routine completion.
- Routine skips.
- Journal text notes.

Allowed offline changes must be:

- Retained locally.
- Added to a durable pending-change queue.
- Recoverable across app restarts.
- Retried according to approved synchronization behavior.
- Acknowledged only after durable server confirmation.

Offline changes become available on another device only after successful synchronization.

### 12.3 Not Available Offline

General internet-dependent capabilities include:

- Weather updates.
- Online ingredient lookups.
- AI explanations.
- External provider requests.

Authenticated or server-dependent operations include:

- Synchronization of private account records.
- Hosted account and profile changes.
- Server-side export or deletion operations.
- Access to private hosted records.

Sign-up and sign-in are authentication-service operations that require connectivity but establish the session; they do not require a pre-existing authenticated session.

Previously synchronized information may remain available, but a live operation must state when it could not be performed.

### 12.4 Journal Photos

Journal photo synchronization and retention remain unresolved.

The UI must not represent a journal photo as:

- Uploaded.
- Cloud-backed.
- Available on another device.
- Successfully synchronized.
- Durable on a new device.

Until policy is approved:

- Local photo behavior must match the existing implementation.
- Hosted photo synchronization must not be promised.
- Text notes must remain independent of photo synchronization.

### 12.5 Offline States

| State | Meaning |
|---|---|
| Offline | No internet connection is detected |
| Local-only | A change exists locally and has not been submitted or acknowledged |
| Pending | A local change is waiting to synchronize |
| Retrying | A synchronization attempt is being retried |
| Acknowledged | The server confirmed durable processing |
| Failed | A synchronization or validation operation failed |
| Conflict | Local and server values require resolution |
| Read-only | Previously synchronized inventory or data can be viewed but not changed offline |
| Signed out | Authenticated operations are unavailable until sign-in succeeds |

Browser connectivity must not be treated as proof of successful synchronization or authentication.

---

## 13. Synchronization and Conflict Resolution

### 13.1 Synchronization Requirements

Synchronization must:

1. Identify the authenticated user and device.
2. Read the durable local pending queue.
3. Submit stable client-generated mutation identifiers.
4. Validate ownership and authorization.
5. Check the server version against the submitted base version.
6. Track changed fields.
7. Apply valid changes or record a conflict.
8. Record an idempotent receipt and synchronization result.
9. Maintain appropriate entity synchronization history.
10. Remove a local mutation only after durable acknowledgement.

When connectivity returns and the user has a valid authenticated session, the client automatically attempts to synchronize queued changes. Pending changes remain safely stored until the server acknowledges successful processing or the application presents a definitive failure or conflict state.

These mechanisms are detailed in [Architecture and Database Design](architecture-database-design.md).

Every queued mutation must retain:

- A client-generated stable mutation ID.
- Entity type and entity ID.
- Operation.
- Base server version.
- Changed-field set.
- Validated payload.
- Local creation time.
- Retry state.
- Last error, if applicable.

### 13.2 Idempotency

Retries must reuse the same mutation identifier.

A lost response must not duplicate routine adherence events, journal entries, product updates, purchases, or other mutable records.

The server must provide a stable receipt for each client mutation.

### 13.3 Atomic Processing

The target architecture must use an atomic server-side transaction boundary for:

- Mutation processing.
- Version checks.
- Ownership and authorization checks.
- Receipt creation.
- Synchronization history.
- Conflict recording.

The mutation, receipt, change history, and conflict result must either commit together or roll back together.

Separate API calls are not a substitute for an atomic transaction boundary.

### 13.4 Independent-Field and Same-Field Changes

Independent fields may be merged when ownership is valid, validation passes, and the changed field sets do not overlap.

Same-field changes require explicit resolution.

The system must not silently:

- Use last-write-wins.
- Choose by timestamp.
- Discard a local value.
- Discard a server value.
- Resolve an uncertain conflict automatically.

### 13.5 Conflict Interface

The interface must show:

- The affected record.
- The conflicting field.
- The local value.
- The server value.
- Available resolution choices.
- A clear outcome after resolution.
- Any unresolved pending state.

Technical terminology should be avoided where plain language is sufficient.

Pending changes must remain available until resolution or approved deletion.

### 13.6 Failure Handling

The design must account for:

- Temporary connectivity loss.
- Authentication expiration.
- Retryable server errors.
- Authorization failures.
- Validation failures.
- Duplicate submissions.
- Conflicting updates.
- Missing synchronization history.
- Partial or unavailable service responses.

Failed changes must remain visible and retain sufficient information for retry, correction, resolution, or explicit deletion.

---

## 14. Accessibility and Usability

The design must include:

- Adequate text contrast.
- Readable text sizes.
- Clear labels and instructions.
- Keyboard-accessible web navigation.
- Visible focus indicators.
- Appropriate touch targets.
- Accessible status messages.
- Meaningful icons with text labels.
- Errors that explain how to recover.
- Reduced-motion support.
- Visible and textual synchronization states.
- Distinct labels and icons for warnings, errors, success, and information.
- Logical screen-reader headings.
- Confirmation dialogs that identify the affected record.

Color must not be the only way to communicate status.

The proposed usability target remains subject to real usability testing and must not be presented as already achieved.

---

## 15. Figma Project and Handoff

### 15.1 Project Status

The approved [CelestCare UI/UX design and interactive prototype](https://www.figma.com/design/2svRagznUzuAzdmIaJfNtJ/CelestCare-%E2%80%94-UI-UX-Design---Interactive-Prototype?node-id=1-4&p=f&t=Ysm8nVzDYHnPgD1y-0) is the design baseline for Issue #6.

Figma MCP inspection was unavailable during this documentation review. The page-level contents have not been independently verified here; the approved page names and design authority below reflect the supplied baseline.

### 15.2 Approved Figma Page Structure

The approved Figma baseline consists of exactly these four pages:

1. **00 — Cover**
2. **01 — Design System**
3. **02 — Mobile Wireframes**
4. **03 — Web Wireframes**

No additional Figma pages or alternate page structure are part of the approved baseline.

### 15.3 Design Source of Truth

Page **01 — Design System** is authoritative for exact colors, typography, components, and visual tokens. Pages **02 — Mobile Wireframes** and **03 — Web Wireframes** are authoritative for mobile and web navigation and interface structure.

The following are design and handoff coverage requirements within the four approved pages, not proposals for additional pages. Page-level contents have not been independently verified during this inspection.

- Color and typography styles.
- Spacing and shape specifications.
- Reusable components and variants.
- Mobile and web core workflow wireframes.
- Theme variations.
- Responsive layout examples.
- Loading, empty, and error states.
- Permission states.
- Synchronization states.
- Export and deletion states.
- Interactive prototype connections.
- Developer handoff notes.

### 15.4 Developer Handoff

The Figma handoff should identify, within the four approved pages:

- Component names.
- Layout dimensions and constraints.
- Typography and color tokens.
- Responsive behavior.
- Interaction states.
- Validation and error behavior.
- Accessibility notes.
- Authentication dependencies.
- Permission dependencies.
- API or local-state dependencies.
- Pending synchronization behavior.
- Conflict resolution behavior.
- Explicitly unresolved items.

The Figma baseline is linked in §15.1. This checklist does not add a page to the approved structure.

---

## 16. Design Decisions and Open Items

### 16.1 Approved Decisions

| Topic | Approved direction |
|---|---|
| Visual identity | Luxury celestial skincare; exact visual tokens follow page 01 — Design System |
| Light and dark themes | Exact colors and tokens follow page 01 — Design System |
| Typography | Playfair Display for headings and Inter for body text |
| Initial theme | Light |
| System theme | Supported |
| Routine progress meaning | Indicates routine completion or adherence, never skin health |
| Health score | Not part of the design |
| Mobile navigation and structure | Page 02 — Mobile Wireframes is authoritative |
| Web navigation and structure | Page 03 — Web Wireframes is authoritative |
| Local storage | One local database per device |
| Cloud database | One shared Supabase PostgreSQL database is selected for the target; `celestcare-dev` is the current development project and local public values are in use. Production provisioning is deferred; schema, RLS, Storage, and synchronization integration remain pending. |
| Demo mode | Not included in target application |
| Demo data | Not included in target application |
| Separate demo database | Not part of target architecture |
| Offline inventory | Previously synchronized inventory only, read-only |
| Offline routines | Previously synchronized routines; completion and skips may be recorded |
| Offline journal text | May be recorded and queued |
| Offline journal photos | Synchronization and retention policy unresolved |
| Weather | Open-Meteo candidate pending validation; a local web integration exists |
| AI | Gemini candidate pending validation; no production integration is confirmed |
| OCR | TBD |
| Ingredient provider | TBD |
| Mobile persistence | TBD |
| Figma | Approved four-page baseline linked in §15.1; page-level contents were not independently verified during this inspection |
| Conflict strategy | Independent-field merge and explicit same-field resolution |
| Silent last-write-wins | Not allowed |
| AI safety authority | Deterministic rules remain authoritative |
| Notifications | Approved scope; delivery channels and implementation subject to validation |
| Offline synchronization and conflict-resolution design | User approved Sections 12–13 as the target design: durable offline queues; stable client-generated idempotency IDs; atomic server-side processing and acknowledgement; independent-field merging when safe; explicit user resolution for same-field conflicts; and no silent last-write-wins. Approval is of the design, not implementation. |

### 16.2 Items Requiring Later Validation

- Any responsive breakpoints or behavior not explicit in the approved Figma wireframes; do not infer additional breakpoints.
- Any prototype interaction not specified by the approved Figma baseline; verify against Figma before implementation.
- OCR provider and extraction workflow.
- Ingredient information provider.
- AI provider, model, privacy, and grounding behavior.
- Commercial weather-service terms.
- Notification schedules, thresholds, channels, and delivery guarantees.
- Provisioning a separate production Supabase project remains deferred.
  Production values and deployment configuration are not set. Verify any
  remaining development email-confirmation, recovery, and redirect settings
  before implementation; schema migrations, RLS, and Storage remain pending.
- Detailed synchronization implementation.
- Conflict-retention and cleanup policy.
- Account and photo deletion lifecycle.
- Mobile local persistence technology.
- Journal photo synchronization and retention policy.
- Export format implementation and file-compatibility testing.
- Product review-date metadata as an optional UI detail.
- Optional skip-note behavior.
- Spending-summary behavior and issue mapping.

These open items must not be represented as completed technical decisions.

---

## 17. Requirement and Issue Acceptance Criteria Traceability

The detailed product acceptance criteria remain in [User Stories, Use Cases, and Acceptance Criteria](user-stories-use-cases-acceptance-criteria.md). The following table maps the relevant baseline requirements to this design.

| Exact ID and title | Exact source reference | Why it maps to Issue #6 design content |
|---|---|---|
| `AUTH-001` — Account registration and sign-in | [Requirements Analysis](requirements-analysis.md), §5.1; Charter II.A.1, III.M3.3 | Authentication screens and email/password registration and sign-in states. |
| `AUTH-002` — Google sign-in, verification, and reset | [Requirements Analysis](requirements-analysis.md), §5.1; Charter II.A.1, III.M3.3 | Google sign-in is a confirmed method; verification and reset are provider-dependent flows represented as conditional states. |
| `PROFILE-001` — Profile and preferences | [Requirements Analysis](requirements-analysis.md), §5.1; Charter II.A.2, II.D.4 | Profile, preference, privacy, and notification settings screens. |
| `ACCOUNT-001` — Account lifecycle and record deletion | [Requirements Analysis](requirements-analysis.md), §5.1; Charter II.A.20, II.H | Account actions, sign-out, record/account deletion, confirmation, and failure states. |
| `INV-001` — Product inventory and categories | [Requirements Analysis](requirements-analysis.md), §5.2; Charter II.A.3–4, III.M3.5 | Shelf and inventory screens, product management, and offline read-only presentation. |
| `INV-003` — Ingredient provenance and completeness | [Requirements Analysis](requirements-analysis.md), §5.2; Charter II.A.10, II.D.7 | Ingredient source, confirmation, completeness, and uncertainty states; review-date display remains optional metadata. |
| `JOURNAL-001` — Journal and optional photos | [Requirements Analysis](requirements-analysis.md), §5.4; Charter II.A.13, II.D.11, III.M3.15 | Journal entry UI, optional photos, offline notes, and unresolved photo synchronization policy. |
| `ADHERENCE-001` — Completion, skips, and history | [Requirements Analysis](requirements-analysis.md), §5.4; Charter II.A.14, II.D.11, III.M3.14 | Routine completion/skip controls and progress/history views. Skip notes remain optional if supported. |
| `NOTIFY-001` — Notifications and reminders | [Requirements Analysis](requirements-analysis.md), §5.4; Charter II.A.16, II.D.12 | Reminder preferences and notification states are in scope; specific in-app, push, and browser delivery is platform/provider-dependent. |
| `WEB-001` — Web analytics, reports, and exports | [Requirements Analysis](requirements-analysis.md), §5.4; Charter II.A.18, II.D.2/13 | Web reporting and export screens; JSON export is an existing capability; PDF, CSV, and XLSX are required target formats, and unimplemented formats must not be presented as working export actions. |
| `OFFLINE-001` — Offline viewing and entry | [Requirements Analysis](requirements-analysis.md), §5.5; Charter II.A.19, II.F | Read-only offline inventory, saved routines/journal access, and supported offline entries. |
| `SYNC-001` — Reconnection synchronization and conflicts | [Requirements Analysis](requirements-analysis.md), §5.5; Charter II.A.19, II.F | Queue, retry, acknowledgement, independent-field merge, and same-field conflict UI. |
| `THEME-001` — Theme preference persistence | [Requirements Analysis](requirements-analysis.md), §5.5; Charter II.H interface requirements, III.M3.22 | Light/dark/system selection and persistence across supported platforms. |
| `AI-001` — Grounded educational explanations | [Requirements Analysis](requirements-analysis.md), §5.3; Charter II.A.11, II.B.2–3, II.D.9; II.C.7 is a documented conflict | Proposed AI explanation behavior and safety boundaries; Gemini remains a candidate. |
| `WEATHER-001` — Weather context and fallback | [Requirements Analysis](requirements-analysis.md), §5.3; Charter II.A.12, II.D.10, II.G.2 | Weather states, consent, cache/fallback behavior, and provider attribution. |
| `NFR-SE1` — Security quality outcome | [Requirements Analysis](requirements-analysis.md), §6; Charter II.E, II.H, III.M4.3/18 | Authorization, private-record status, server-confirmation distinctions, and sensitive-action confirmations. This design does not demonstrate RLS implementation or passing security tests. |
| `NFR-RE1` — Reliability/data-loss outcome | [Requirements Analysis](requirements-analysis.md), §6; Charter II.H, II.F, III.M4.14/19 | Durable offline queue, acknowledgement, failure retention, and synchronization states. This design does not demonstrate reliability testing or implementation. |
| `NFR-IC1` — Usability and accessibility | [Requirements Analysis](requirements-analysis.md), §6; Charter II.H, III.M4.17 | Accessibility, readable status, responsive usability, and non-color-only communication. This design does not demonstrate a completed usability evaluation. |
| `NFR-FL1` — Flexibility/shared-platform presentation | [Requirements Analysis](requirements-analysis.md), §6; Charter II.H | Responsive mobile/web and theme presentation. This design does not establish that the shared platform has been implemented. |
| `NFR-MA1` — Maintainability/documentation | [Requirements Analysis](requirements-analysis.md), §6; Charter II.H, III.M5.9 | Reusable component specifications and developer handoff support the documentation aspect. This design does not establish code maintainability or completed implementation documentation. |

Issue #6 acceptance criteria and corresponding design evidence:

| Issue #6 acceptance criterion | Document sections | Additional completion evidence |
|---|---|---|
| Mobile and web wireframes cover approved core workflows. | §§6–10, 15 | The supplied Figma baseline is linked in §15; page-level contents were not independently verified in this inspection, and the link does not establish application implementation. |
| Figma prototype, design system, navigation, responsive behavior, and theme states are documented. | §§4–8, 15 | The supplied Figma baseline link and its exactly four approved page names are recorded in §15. Page-level contents were not independently verified in this inspection; this document does not establish application implementation. |
| Weather, AI, OCR, and ingredient-source API decisions are documented as proposed or TBD. | §11 | Open-Meteo and Gemini remain candidates pending validation; OCR and ingredient-source provider decisions remain TBD. |
| Offline synchronization and conflict-resolution behavior are approved. | §§12–13, 16 | User approval of Sections 12–13 is recorded in §16; the approved target design is documented here. Implementation is not claimed complete. |

The completion evidence above distinguishes this design document from the Figma artifacts and other work required to satisfy the Issue #6 criteria.

---

## 18. Cross-Document References

- [Approved Figma baseline](https://www.figma.com/design/2svRagznUzuAzdmIaJfNtJ/CelestCare-%E2%80%94-UI-UX-Design---Interactive-Prototype?node-id=1-4&p=f&t=Ysm8nVzDYHnPgD1y-0) — visual tokens, mobile wireframes, and web wireframes.
- [Requirements Analysis](requirements-analysis.md) — scope, requirement IDs, implementation status, and unresolved mappings.
- [Architecture and Database Design](architecture-database-design.md) — target architecture, synchronization, schema, RLS, and conflict-processing boundaries.
- [User Stories, Use Cases, and Acceptance Criteria](user-stories-use-cases-acceptance-criteria.md) — workflows and observable acceptance criteria.
- [Feasibility, Assumptions, Constraints, and Risks](feasibility-assumptions-risks.md) — feasibility findings and unresolved decisions.
- [Safety Model](SAFETY_MODEL.md) — deterministic safety and routine authority.
- [Data Sources](DATA_SOURCES.md) — weather, ingredient, and photo-source constraints.
- [Known Limitations](KNOWN_LIMITATIONS.md) — implementation limitations and unsupported claims.
- [Project Charter](PROJECT_CHARTER_CelestCare.pdf) — approved project scope.
- [README](../README.md) — current repository implementation and configuration status.

---

**End of consolidated draft**
