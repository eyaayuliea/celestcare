# CelestCare UI, Integration, and Offline Design

**Project:** CelestCare: A Personalized Skincare Routine and Product Inventory Management System
**GitHub Issue:** #6 — Complete UI, Integration, and Offline Design
**Feature ID:** F12.3
**Document status:** Proposed design specification
**Revision:** Consolidated draft 2.2
**Figma status:** Not yet created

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

This document does not claim that proposed mobile applications, Figma prototypes, hosted authentication, OCR, AI integration, Supabase synchronization, or cloud photo storage have been implemented.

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
- Figma project structure and developer handoff requirements.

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
- Figma project and prototype.
- Hosted authentication.
- Supabase synchronization.
- Mobile local persistence.
- OCR.
- Gemini or another AI provider.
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
| Navigation | Mobile-style bottom navigation and desktop sidebar in the web application | Navigation may be refined while approved workflows remain accessible |
| Theme | Theme controls exist in part; existing configuration initializes dark mode | Light mode is the approved initial default |
| Inventory | Local web product CRUD exists | Hosted and cross-platform inventory synchronization remain planned |
| Ingredient information | Local records and limited provenance fields exist | Provenance, completeness, verification, and provider lookups require further implementation |
| Barcode | Browser barcode reading may read a code | Reading a code does not identify or retrieve a product |
| OCR | No OCR engine is implemented | OCR provider and approach are TBD |
| Photos | Label and journal photos may be stored locally in IndexedDB | Cloud upload and synchronization are not implemented |
| Weather | Open-Meteo parsing, cache, city search, and geolocation exist | Validate terms, attribution, fallback, permissions, and cross-platform behavior |
| AI | No confirmed production integration | Gemini remains a candidate |
| Cloud sync | Not implemented; README states synchronization is disabled | Supabase target stack; implementation pending |
| Data export | JSON export exists | PDF, CSV, and XLSX remain required target formats; expose each format only when its implementation is available |
| Offline indicator | Browser connectivity is detected | Connectivity is not synchronization state or proof of successful synchronization |
| Demonstration data | Illustrative products and development/demo behavior exist | No user-facing demo mode, demonstration data, or separate demo database in the target application |

### 3.2 Existing Navigation

The current web implementation provides Today, Shelf, Routine, Ingredients, Compatibility, Goals, Journal, Weather, Profile, Sources, and Settings.

The target information architecture must preserve access to all approved workflows.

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

### 4.2 Light Theme

The approved initial direction uses:

| Role | Color |
|---|---|
| Background | `#FBF8F2` |
| Card surface | `#F5EEE2` |
| Frosted surface | `#EADFCB` |
| Primary accent | `#C9A24B` |
| Deep accent | `#9A7B3C` |
| Highlight | `#E8D3A2` |
| Primary text | `#2E2620` |
| Secondary text | `#8C7F70` |
| Border/divider | `#E9E0D0` |
| Success | `#4E9F50` |
| Warning/error | `#D4533F` |

Frosted surfaces may use approximately 80–90% opacity when contrast remains sufficient.

### 4.3 Dark Theme

The existing navy palette remains the target dark-theme foundation:

| Role | Color |
|---|---|
| Background | `#080D18` |
| Surface | `#101827` |
| Elevated surface | `#17243A` |
| Primary accent | `#91C8FF` |
| Primary text | `#F4F6FB` |
| Secondary text | `#A6B1C4` |
| Border | `#29364B` |
| Accent-soft | `#17304A` |

Semantic colors may be adjusted for contrast while retaining their meaning.

### 4.4 Typography

The proposed system uses:

- A high-contrast serif style for greetings, headlines, and prominent numerical displays.
- A clean sans-serif style for body content, labels, navigation, and forms.
- Small gold uppercase or title-case section labels.

Lora or Playfair Display may be considered for headings; Inter or Poppins may be considered for body text. The current repository uses Fraunces and Outfit.

Final font choices require Figma validation and must preserve readability.

### 4.5 Shape and Visual Effects

- Large card corners, generally 20–28 px.
- Soft, warm shadows.
- Thin gold or sand-colored borders.
- Subtle glass effects for selected surfaces.
- Gentle gold highlights.
- Spacious layouts.
- Clear hierarchy.
- Consistent control heights and touch targets.

Avoid:

- Harsh black surfaces in light mode.
- Excessive pure white.
- Excessive borders.
- Decorative effects that interfere with readability.
- Progress visuals that resemble medical or physiological measurements.

### 4.6 Reusable Components

The design system should specify:

- Primary, secondary, text, and destructive buttons.
- Text inputs and search fields.
- Selectors and date fields.
- Cards and section containers.
- Status badges.
- Informational notices.
- Product cards and thumbnails.
- Routine step rows.
- Progress indicators.
- Navigation items.
- Dialogs and confirmation prompts.
- Empty, loading, and error states.
- Offline and synchronization indicators.
- Permission explanations.
- Account action confirmations.
- Ingredient source and verification labels.
- Notification and reminder notices.
- Export summaries.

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

The proposed primary bottom navigation contains:

1. Dashboard
2. Routine
3. Scan
4. Progress
5. You

Additional destinations may be grouped under You or More:

- My Shelf
- Ingredients
- Compatibility
- Goals
- Journal
- Weather
- Profile
- Sources
- Settings
- Account and privacy
- Notifications

The final information architecture must preserve access to all approved workflows.

### 6.2 Web Navigation

The proposed desktop navigation includes:

- Dashboard
- Inventory
- Routine
- Ingredients
- Compatibility
- Goals
- Journal
- Progress and analytics
- Reports and exports
- Profile and settings
- Sources
- Notifications
- Account and privacy

The web interface may provide tables, filters, reports, detailed records, and historical views.

### 6.3 Responsive Behavior

The design must account for:

- Small and large mobile screens.
- Tablets.
- Desktop layouts.
- Folded or split layouts where supported.

The design must define:

- When navigation changes between bottom navigation, tabs, drawers, and sidebars.
- How cards and tables adapt.
- How forms and dialogs remain usable.
- How long text and status information wrap.
- How synchronization states remain visible.
- How overlays and confirmations behave.

Exact breakpoints remain to be specified in Figma.

---

## 7. Mobile Screen Specifications

The proposed Figma project must include the following screens.

### 7.1 Onboarding

**Purpose:** Configure the user's initial skincare experience.

Proposed screens:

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

Proposed content:

- Personalized greeting.
- Today's routine progress.
- AM and PM summaries.
- Inventory notices.
- Saved journal access.
- AI explanation card, only when a confirmed integration is available.
- Weather summary, only when valid current weather is available.
- Synchronization state.
- Shortcuts to important workflows.

The circular progress visual represents routine completion or adherence, never skin health.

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

Required screens:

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

Required views:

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

### 7.8 Additional Mobile Screens

The Figma project should cover:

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

## 8. Web Screen Specifications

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

- Searchable product table or card layout.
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

Hosted authentication is a target feature, not a current implementation.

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

Supabase Authentication is the selected target provider, but implementation is pending. Google sign-in and provider-dependent verification or recovery flows require provider configuration and validation.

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

**Status:** Selected provider, subject to validation.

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

**Status:** Gemini is a candidate only. No production integration is confirmed.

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

**Status:** Supabase is selected for the target architecture; implementation is pending.

The target uses:

- Supabase Authentication.
- One shared Supabase PostgreSQL database.
- Row-level security.
- Authenticated synchronization operations.
- Appropriate private storage for later-approved cloud-stored files.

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

The CelestCare Figma file has not yet been created.

A new Figma project is a deliverable for Issue #6.

**Figma URL:** To be added after creation.

### 15.2 Proposed Figma Structure

1. Design System.
2. Mobile App — Light.
3. Mobile App — Dark.
4. Web App — Light.
5. Web App — Dark.
6. Authentication and Account Lifecycle.
7. Notifications and Permissions.
8. Offline and Synchronization States.
9. Conflict Resolution.
10. User Flows and Prototype.
11. Developer Handoff.

### 15.3 Required Figma Deliverables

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

The Figma handoff should identify:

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

The Figma project must be linked from this document after it exists.

---

## 16. Design Decisions and Open Items

### 16.1 Approved Decisions

| Topic | Approved direction |
|---|---|
| Visual identity | Luxury celestial skincare |
| Light theme | Warm ivory and champagne gold |
| Dark theme | Retain existing navy palette |
| Initial theme | Light |
| System theme | Supported |
| Routine progress visual | Circular completion/adherence indicator |
| Health score | Not part of the design |
| Mobile navigation | Dashboard, Routine, Scan, Progress, You |
| Web navigation | Sidebar-oriented management experience |
| Local storage | One local database per device |
| Cloud storage | One shared Supabase PostgreSQL database |
| Demo mode | Not included in target application |
| Demo data | Not included in target application |
| Separate demo database | Not part of target architecture |
| Offline inventory | Previously synchronized inventory only, read-only |
| Offline routines | Previously synchronized routines; completion and skips may be recorded |
| Offline journal text | May be recorded and queued |
| Offline journal photos | Synchronization and retention policy unresolved |
| Weather | Open-Meteo, subject to validation |
| AI | Gemini candidate only |
| OCR | TBD |
| Ingredient provider | TBD |
| Mobile persistence | TBD |
| Figma | To be created |
| Conflict strategy | Independent-field merge and explicit same-field resolution |
| Silent last-write-wins | Not allowed |
| AI safety authority | Deterministic rules remain authoritative |
| Notifications | Approved scope; delivery channels and implementation subject to validation |
| Offline synchronization and conflict-resolution design | User approved Sections 12–13 as the target design: durable offline queues; stable client-generated idempotency IDs; atomic server-side processing and acknowledgement; independent-field merging when safe; explicit user resolution for same-field conflicts; and no silent last-write-wins. Approval is of the design, not implementation. |

### 16.2 Items Requiring Later Validation

- Final typography selection.
- Exact responsive breakpoints.
- Final mobile and web layouts.
- Figma prototype interactions.
- OCR provider and extraction workflow.
- Ingredient information provider.
- AI provider, model, privacy, and grounding behavior.
- Commercial weather-service terms.
- Notification schedules, thresholds, channels, and delivery guarantees.
- Supabase schema, deployment, RLS, and Storage configuration.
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
| Mobile and web wireframes cover approved core workflows. | §§6–10 | Completed mobile and web wireframes must exist; this document alone does not prove they do. |
| Figma prototype, design system, navigation, responsive behavior, and theme states are documented. | §§4–8, 15 | The Figma project, prototype, and linked handoff must be created and accessible; this document alone does not prove completion. |
| Weather, AI, OCR, and ingredient-source API decisions are documented as proposed or TBD. | §11 | Provider decisions and unresolved items must remain accurately labeled. |
| Offline synchronization and conflict-resolution behavior are approved. | §§12–13, 16 | User approval of Sections 12–13 is recorded in §16; the approved target design is documented here. Implementation is not claimed complete. |

The completion evidence above distinguishes this design document from the Figma artifacts and other work required to satisfy the Issue #6 criteria.

---

## 18. Cross-Document References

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
