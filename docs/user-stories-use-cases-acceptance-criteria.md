# CelestCare User Stories, Use Cases, and Acceptance Criteria

## 1. Purpose and scope

This document defines user stories, workflow use cases, and testable acceptance criteria for GitHub issue [#7](https://github.com/eyaayuliea/celestcare/issues/7). The approved [Project Charter](PROJECT_CHARTER_CelestCare.pdf) is the scope authority. The [requirements baseline](requirements-analysis.md) supplies the requirement IDs, charter references, scope dispositions, and unresolved items; the [requirements traceability index](github-planning/requirements-traceability.md) provides the concise cross-reference.

The stories cover the included functional and platform requirements identified in the baseline. This document does not restate implementation status or assign implementation issues. Non-functional requirements are expressed as cross-cutting quality acceptance criteria rather than artificial user workflows. Feasibility findings, assumptions, constraints, risks, and mitigations remain the responsibility of issue #8.

CelestCare is an educational skincare organizer, not a medical device or healthcare professional. It does not diagnose, treat, prescribe, perform clinical assessment, or guarantee safety or suitability. The charter's conflict in II.C.7 is retained as a documentation conflict: AI explanations and cloud synchronization are included online capabilities and unavailable offline, consistent with II.A.11, II.A.19, and II.F. The AI capability is a proposed external integration; provider, model, privacy terms, and approval remain unresolved. No formal academic sign-off is claimed here.

## 2. Actors and roles

### Product actors

- **General skincare user (primary actor):** The charter-declared user who manages products, routines, observations, and personal records. No persona or user-research findings are asserted.
- **Authentication service:** Supports account registration, sign-in, Google sign-in, verification, password reset, and sessions when those provider flows are configured.
- **Shared backend and storage:** Provides shared account data, records, synchronization, and owner-restricted access. It is a supporting system actor, not a person.
- **Weather service:** Supplies online weather context when available. Device location is optional; the user may select a city manually.
- **Label-extraction service:** May extract possible label details. The provider and approach are undecided; extracted content must remain pending user review and correction.
- **Ingredient/product information source:** May supply online product or ingredient information. Specific sources and access terms are undecided.
- **Proposed external AI explanation integration:** May provide limited online educational explanations based on information already evaluated by CelestCare. Provider, model, privacy terms, and approval remain unresolved; the integration must not determine or override safety, eligibility, or rule-based routine decisions.
- **Platform notification service:** Delivers supported mobile push or browser notifications when supported and permitted. In-app notifications are also in scope.

### Project stakeholders (not product actors)

The charter identifies the solo project developer and course adviser/instructor as project stakeholders. It also describes functional project roles performed within the solo project (project manager, analyst, designer, developers, QA, and documentation lead); these do not imply additional team members or product-user roles. External service providers are stakeholders in the project context and are system actors only in workflows that use their services.

## 3. User story conventions and traceability

- Each story uses the form **As a [user/actor], I want [capability], so that [benefit]** and has a stable `US-*` identifier.
- Each acceptance criterion has a unique `AC-*` identifier. Criteria specify observable outcomes without prescribing undecided implementation details.
- Each use case has a unique `UC-*` identifier and names its related stories and requirement IDs. `N/A` in the use-case mapping means the requirement is a cross-cutting quality outcome or its workflow is intentionally unresolved, not that the requirement is excluded.
- Requirement identifiers are copied from the requirements baseline. No new requirement IDs are introduced. `M1-001` and `M2-001` are milestone references, not product requirements, and are not mapped as product stories.
- Criteria describe intended behavior, not a claim that the current application implements or passes them.

## 4. User stories grouped by module

### 4.1 Accounts and profiles

#### US-ACC-01 — Register and sign in (`AUTH-001`)

**Story:** As a general skincare user, I want to register and sign in to one account, so that I can access my own CelestCare records.

**Acceptance criteria**

- **AC-001:** Given registration details accepted by the authentication service, when registration succeeds, then the account is created and the resulting sign-in or verification state is displayed; when registration fails, an error is shown and the system does not report account creation.
- **AC-002:** Given an existing account, when I submit valid sign-in details, then an authenticated session is established; when the credentials are rejected, no authenticated session is established and an error is presented.
- **AC-003:** Given required registration or sign-in input is missing or invalid, when I submit the form, then the affected input is identified and the form does not report success.

#### US-ACC-02 — Use supported account recovery and verification (`AUTH-002`)

**Story:** As a general skincare user, I want to use Google sign-in, verify my email, and reset my password, so that I can access and recover my account through the approved authentication flows.

**Acceptance criteria**

- **AC-004:** Given Google sign-in is configured, when I complete the provider flow successfully, then CelestCare establishes the account session; when the provider rejects or cancels the flow, CelestCare reports that outcome without showing a successful sign-in.
- **AC-005:** Given verification is required or available for my account, when I follow the verification flow, then the system reports whether verification succeeded or failed.
- **AC-006:** Given I request a password reset for an account, when the request is accepted or rejected by the authentication service, then the system reports the provider outcome without exposing whether another user's private records exist.

#### US-ACC-03 — Manage profile and preferences (`PROFILE-001`)

**Story:** As a general skincare user, I want to review and edit my profile and preferences, so that my saved skincare context and app preferences reflect my choices.

**Acceptance criteria**

- **AC-007:** Given my profile, when I view or edit it, then display name and email are available and the charter-listed optional skin type, concerns, recorded allergies/ingredients to avoid, skincare preferences, notification settings, and privacy preferences can be reviewed or edited.
- **AC-008:** Given optional profile fields are left blank, when I save otherwise valid changes, then the system does not treat an optional field as a required value.
- **AC-009:** Given profile validation or save fails, when I submit changes, then an error is shown and the system does not report unsaved changes as saved.

#### US-ACC-04 — Manage account and personal records (`ACCOUNT-001`)

**Story:** As a general skincare user, I want to change my password, manage uploaded photos, delete individual records, and sign out or delete my account, so that I can control my account and personal data.

**Acceptance criteria**

- **AC-010:** Given I choose to change my password, manage an uploaded photo, or delete an individual record, when the operation succeeds or fails, then the system reports the outcome and does not report a failed operation as complete.
- **AC-011:** Given I request permanent account deletion, when CelestCare presents the confirmation, then deletion proceeds only after I explicitly confirm; canceling leaves the account undeleted. If confirmed deletion succeeds, CelestCare reports success and the deleted account can no longer be used to access CelestCare; if deletion fails, CelestCare reports failure without claiming deletion succeeded.
- **AC-012:** Given I sign out, when sign-out completes, then the current authenticated session is ended; deletion and recovery/retention behavior is described only as actually implemented and approved.

### 4.2 Product inventory

#### US-INV-01 — Manage products and categories (`INV-001`)

**Story:** As a general skincare user, I want to record and manage products I own and organize them into categories, so that my inventory reflects my products.

**Acceptance criteria**

- **AC-013:** Given valid product details, when I create or edit an inventory item, then the saved record can represent the charter-listed name, brand, category, ingredients, image, quantity, unit, dates, price, seller, and PAO information.
- **AC-014:** Given a product category is needed, when I select one, then the predefined categories are available and I can add a custom category.
- **AC-015:** Given product input fails validation or a save/update/delete operation fails, when I submit the inventory change, then the system identifies the validation or operation outcome without falsely reporting success.
- **AC-079:** Given an existing product is in my inventory, when its deletion succeeds, then the system reports deletion success and the product no longer appears as an active inventory record.

#### US-INV-02 — Capture and review product-label information (`INV-002`)

**Story:** As a general skincare user, I want to capture a product label and review extracted details, so that possible product information is not saved without my confirmation.

**Acceptance criteria**

- **AC-016:** Given I choose label capture and grant the optional photo permission, when a label image is accepted for processing, then any extracted details remain pending review and correction.
- **AC-017:** Given extracted details are pending review, when I correct or reject them, then only details I explicitly confirm may be saved as product information.
- **AC-018:** Given I deny photo permission, extraction is unavailable, or extraction fails, when I continue, then the system communicates the limitation and does not present unreviewed text as confirmed; manual product entry remains available.

#### US-INV-03 — Review ingredient source and completeness (`INV-003`)

**Story:** As a general skincare user, I want to see ingredient information with its source and completeness status, so that I can distinguish reviewed information from uncertain information.

**Acceptance criteria**

- **AC-019:** Given ingredient information has source, completeness, verification, or review-date metadata, when I view it, then the available metadata is displayed with the ingredient information.
- **AC-020:** Given information is unverified, incomplete, outdated, or conflicting, when it is displayed or used in a check, then its uncertainty remains visible and conflicting lists are not silently combined.
- **AC-021:** Given no approved source or lookup result is available, when I view product information, then the system does not imply that a product database lookup occurred or that missing data is complete.

#### US-INV-04 — Track expiry, PAO, quantity, and product state (`INV-004`)

**Story:** As a general skincare user, I want to track product expiration, PAO, quantity, and state, so that I can review product information and inventory changes.

**Acceptance criteria**

- **AC-022:** Given a product has manufacturer expiration and estimated PAO information, when I view or edit it, then the dates remain separate and neither is presented as a guarantee of safety.
- **AC-023:** Given product dates or quantities are recorded, when I review inventory, then applicable states include Active, Expiring Soon, Expired, and Unknown, and quantity can be updated manually; estimated usage is used only when I configure an amount per use.
- **AC-024:** Given a product is marked finished or discarded, when I review its record, then that state is represented distinctly; any warning threshold or date calculation follows an approved rule rather than an invented value.

### 4.3 Safety and routines

#### US-SAF-01 — Review recorded allergy and ingredient conflicts (`SAFETY-001`)

**Story:** As a general skincare user, I want CelestCare to compare recorded allergies or ingredients to avoid with available product ingredient lists, so that recorded matches and limitations are visible to me.

**Acceptance criteria**

- **AC-025:** Given recorded allergies or ingredients to avoid and an available ingredient list, when a comparison is performed, then detected matches are identified with the relevant product information.
- **AC-026:** Given no match is detected, when results are shown, then the result is not described as proof that the product is safe or suitable.
- **AC-027:** Given an ingredient source, completeness, verification, or review date is available, when a warning or comparison is shown, then that context and any relevant limitations remain visible.

#### US-SAF-02 — Preserve unknown safety information (`SAFETY-002`)

**Story:** As a general skincare user, I want missing, incomplete, unverified, or conflicting ingredient information to remain marked as unknown, so that uncertainty is not mistaken for safety.

**Acceptance criteria**

- **AC-028:** Given an ingredient list is missing, incomplete, unverified, or conflicting, when the product is reviewed or considered by a routine, then the information remains flagged as unknown or limited.
- **AC-029:** Given a label extraction has not been reviewed and confirmed, when safety information is shown, then extracted text is not treated as verified ingredient data.
- **AC-030:** Given an empty conflict search, when its result is presented, then the system does not infer a safety guarantee or silently convert unknown data to safe data.

#### US-ROU-01 — Generate rule-based AM and PM routines (`ROUTINE-001`)

**Story:** As a general skincare user, I want daily AM and PM routines generated from my recorded context and products, so that routine composition follows the approved transparent rules.

**Acceptance criteria**

- **AC-031:** Given recorded profile, preferences, activity, inventory, ingredient data, and expiration/PAO information, when an AM or PM routine is generated, then product eligibility and routine composition are determined by the rule-based engine.
- **AC-032:** Given a product is included, excluded, or flagged, when its routine decision is explained, then the reason and relevant information limitations are stated.
- **AC-033:** Given I generate or view a routine, when no completion or use confirmation is given, then no step is marked complete and no product use is recorded.

#### US-ROU-02 — Customize activity routines (`ROUTINE-002`)

**Story:** As a general skincare user, I want to set activity-based routine defaults and customize a specific routine, so that routine steps reflect my preferences without unintentionally changing saved defaults.

**Acceptance criteria**

- **AC-034:** Given the four charter contexts (morning outdoors, morning at home, evening going out, and evening at home), when I set a default or choose a context, then the selected context is represented in the corresponding routine.
- **AC-035:** Given a specific routine is selected, when I add, remove, reorder, or select steps, then the change applies to that routine; an override does not change saved defaults unless I save it as a preference.
- **AC-036:** Given I manually select a flagged product or restore the system-generated routine, when the routine is displayed, then relevant warnings remain visible and restore returns to the system-generated routine.

### 4.4 Weather and AI explanations

#### US-CTX-01 — View weather context (`WEATHER-001`)

**Story:** As a general skincare user, I want to view available weather context, so that I can see the charter-listed conditions alongside my routine context.

**Acceptance criteria**

- **AC-037:** Given connectivity and weather data are available, when I request weather context, then the available temperature, humidity, UV index, and relevant conditions are shown with their source/context.
- **AC-038:** Given I choose device location, when location permission is requested, then its purpose is explained and location use occurs only with permission; I can choose a city manually instead.
- **AC-039:** Given location permission is denied, manual city selection is unavailable, weather retrieval fails, or the device is offline, when weather is requested, then the limitation is communicated and no live weather update is claimed. When current weather data is missing or stale, CelestCare communicates that limitation and uses baseline context instead of presenting stale weather as current.

#### US-CTX-02 — Request a grounded explanation (`AI-001`)

**Story:** As a general skincare user, I want an educational explanation of ingredient terms and routine decisions based on information already evaluated by CelestCare, so that I can understand the information without changing safety or routine decisions.

**Acceptance criteria**

- **AC-040:** Given connectivity and information already evaluated by CelestCare are available, when I request an explanation, then the proposed external AI integration explains ingredient terms or an existing rule-based routine decision using only that evaluated information; it does not determine or override product safety, eligibility, or the rule-based decision.
- **AC-041:** Given relevant information is missing, incomplete, unverified, or conflicting, when an explanation is shown, then that uncertainty and its limitations remain explicit and the explanation does not present the information as verified or declare the product safe or suitable.
- **AC-042:** Given the device is offline or the proposed external integration is unavailable or fails, when I request an explanation, then the system identifies the online limitation or failure and does not fabricate a successful response.

### 4.5 Journal and adherence

#### US-JRN-01 — Record journal observations (`JOURNAL-001`)

**Story:** As a general skincare user, I want to record dated observations, notes, and optional check-in photos, so that I can keep a personal history of my skincare experience.

**Acceptance criteria**

- **AC-043:** Given I create a journal entry, when I save it, then it can contain a date-based observation, product reaction/discomfort, change in skin appearance, and personal note.
- **AC-044:** Given I choose to attach a photo, when photo permission is requested, then its purpose is explained and the photo remains optional; denying permission does not prevent saving a text entry.
- **AC-045:** Given a journal save fails or I have not supplied an optional photo, when the entry is displayed, then the system reports the save outcome and does not claim that a photo or entry was stored when it was not.

#### US-ADH-01 — Record routine completion and skips (`ADHERENCE-001`)

**Story:** As a general skincare user, I want to mark routine steps completed or skipped and review their history, so that I can track my adherence over time.

**Acceptance criteria**

- **AC-046:** Given a routine step or routine is displayed, when I explicitly mark it completed or skipped, then a date-based adherence event records the selected outcome.
- **AC-047:** Given I skip a step, when I choose to add a skip note, then the note is associated with that skip; leaving it absent does not prevent recording the skip.
- **AC-048:** Given adherence events exist, when I review history, then date-based history and daily/weekly summaries reflect the recorded events; viewing a routine alone does not create an event.

### 4.6 Tracking and reminders

#### US-TRK-01 — Record product use, purchase, and replenishment (`TRACK-001`)

**Story:** As a general skincare user, I want to confirm product use and record purchase and replenishment details, so that I can review product usage and replenishment history.

**Acceptance criteria**

- **AC-049:** Given I explicitly confirm product use, when the event is saved, then the product usage and last-used/history information reflect that confirmation; routine display alone never records use.
- **AC-050:** Given a purchase or replenishment occurs, when I record it, then the record can include purchase date, price, seller/store, and repurchase history.
- **AC-051:** Given quantity is updated or a product meets an approved low-quantity rule, when replenishment information is reviewed, then the recorded quantity/status and any applicable reminder are shown without initiating a purchase or supplier transaction.

#### US-TRK-02 — Review spending summaries (`TRACK-002`; provisional, decision-gated)

**Provisional story:** As a general skincare user, I want to review spending summaries based on my purchase records, so that I can see the spending information included in the charter. The charter establishes the spending-summary requirement; its calculation behavior and implementation mapping remain unresolved. This story is not ready for functional acceptance.

**Decision gates — not functional acceptance criteria**

- **AC-052:** Given charter II.A.17 includes spending summaries, when `TRACK-002` is traced, then the requirement is distinguished from its unresolved implementation mapping; it is not assigned to #42, #44, or #45 without approval.
- **AC-053:** Given calculation basis, included records, reporting periods, and currency handling remain unapproved, when this story is reviewed, then those decisions remain unspecified and no numerical formula or expected result is invented.
- **AC-054:** Given those decisions remain unresolved, when functional acceptance is considered, then this story is marked not ready for functional acceptance; documenting these decision gates is not evidence that spending-summary functionality is complete.

#### US-NOT-01 — Configure and receive reminders (`NOTIFY-001`)

**Story:** As a general skincare user, I want to configure reminder preferences and review notifications, so that I can receive the routine and inventory reminders supported by my platform.

**Acceptance criteria**

- **AC-055:** Given notification preferences are available, when I configure them, then the saved preferences and schedule choices are represented without assuming an unresolved schedule or threshold.
- **AC-056:** Given a supported reminder event occurs, when in-app or supported push/browser delivery is available, then routine, expiration/PAO, adherence, or low-quantity reminder delivery and notification history reflect that event.
- **AC-057:** Given platform notification permission is denied or the platform does not support a delivery channel, when a reminder is requested, then the system does not claim delivery through that channel and communicates the available notification outcome.

### 4.7 Dashboard and reports

#### US-DASH-01 — Review the dashboard (`DASH-001`)

**Story:** As a general skincare user, I want a dashboard of today's routines and relevant personal summaries, so that I can review my current skincare activity in one place.

**Acceptance criteria**

- **AC-058:** Given the dashboard is available, when I open it, then it presents available today's AM/PM routines, activity context, progress, inventory summary, expiry alerts, ingredient warnings, recent journal entries, and weekly adherence summary.
- **AC-059:** Given a summary or warning is displayed, when I review it, then its underlying source/date context and information limitations are not presented as diagnosis or a safety guarantee.
- **AC-060:** Given one or more data sources have no available entries, when I open the dashboard, then an empty or unavailable state is shown for that content without fabricating records.

#### US-WEB-01 — Review web analytics and export reports (`WEB-001`)

**Story:** As a general skincare user, I want to review detailed web analytics, history, reports, and PDF, CSV, XLSX, or existing JSON exports, so that I can examine my inventory and skincare records in detail.

**Acceptance criteria**

- **AC-061:** Given I use the web application, when I review analytics or reports, then the available reporting includes inventory, routines/product usage history, adherence, journal, and expiration information; web-specific inventory filtering/sorting/bulk tools remain web-specific.
- **AC-062:** Given report data is available, when I request an export, then the selected report can be exported in PDF, CSV, XLSX, or the existing JSON format and the resulting file represents the selected report data.
- **AC-063:** Given report data is empty, unavailable, or export generation fails, when I request a report/export, then the system communicates the empty/error outcome and does not offer a success-shaped empty or invalid export.
- **AC-080:** Given a requested export contains sensitive health-related records, when I request that export, then CelestCare requests confirmation before generating it and does not generate or provide the export unless I confirm.

### 4.8 Offline and synchronization

#### US-OFF-01 — View and record approved offline data (`OFFLINE-001`)

**Story:** As a general skincare user, I want to view selected previously loaded data and record routine outcomes or journal notes while offline, so that I can use the charter-approved offline workflows.

**Acceptance criteria**

- **AC-064:** Given previously synchronized inventory, saved AM/PM routines, or previously loaded journal entries are available locally, when I am offline, then those items remain viewable.
- **AC-065:** Given I am offline, when I record routine completion/skips or a journal note, then the supported entry is retained locally for later synchronization.
- **AC-066:** Given I am offline, when I request weather updates, online ingredient lookup, AI explanations, or cloud synchronization, then the system communicates that the capability requires connectivity and does not represent it as completed.

#### US-SYNC-01 — Synchronize supported changes and resolve same-field conflicts (`SYNC-001`)

**Story:** As a general skincare user, I want supported offline changes to synchronize when connectivity returns and to choose between conflicting same-field values, so that my records can be reconciled across my devices.

**Acceptance criteria**

- **AC-067:** Given supported changes are queued offline, when internet connectivity returns, then automatic synchronization is attempted and the queued changes are retained until their outcome is known.
- **AC-068:** Given independent fields changed, when synchronization can merge those changes, then the independent field changes are preserved where possible.
- **AC-069:** Given the same field changed in conflicting versions, when synchronization detects the conflict, then the user is asked which version to retain; no unapproved same-field conflict policy is applied.

### 4.9 Platforms, privacy, and quality

#### US-PLAT-01 — Use core workflows across platforms (`PLATFORM-001`)

**Story:** As a general skincare user, I want to use core CelestCare workflows on Android, iOS, and web with one account and shared records, so that my account works across the approved platforms.

**Acceptance criteria**

- **AC-070:** Given I sign in to the same account from an approved Android, iOS, or web client, when I access my account records, then each client uses that shared account and backend rather than a separate platform-specific account.
- **AC-071:** Given I use a supported platform, when I access a core workflow, then the workflow is available across platforms; expanded analytics, advanced inventory tools, detailed history/reports, and export remain web-specific.
- **AC-072:** Given a platform or browser version has not been selected and approved, when compatibility is described, then no unsupported version matrix is claimed.

#### US-SEC-01 — Access only owner-authorized personal records (`SEC-001`)

**Story:** As a general skincare user, I want my profile and personal records accessible only to my authenticated account, so that another account cannot access my private data.

**Acceptance criteria**

- **AC-073:** Given an authenticated owner requests their private records, when backend authorization is evaluated, then access is restricted to records owned by that account.
- **AC-074:** Given a different account attempts to read or change those records, when backend authorization is evaluated, then access is denied by backend authorization/RLS rather than relying only on client-side filtering.
- **AC-075:** Given authorization cannot be verified or a request fails, when private data is requested, then the system does not display another user's records or report unauthorized access as successful.

#### US-THEME-01 — Select and retain a theme (`THEME-001`)

**Story:** As a general skincare user, I want to choose light, dark, or system theme, so that the interface follows my selected display preference.

**Acceptance criteria**

- **AC-076:** Given the theme preference control is available, when I select light, dark, or system, then the selected mode is applied.
- **AC-077:** Given no theme preference has been selected, when the interface is displayed, then light mode is the charter-defined default.
- **AC-078:** Given I save a theme preference, when I return to the application or use a shared account on another supported platform, then the saved preference is retained and synchronized as the approved shared behavior.

## 5. Use-case catalog

### UC-01 — Register, sign in, and recover access

- **Primary actor:** General skincare user.
- **Supporting actors:** Authentication service; Google identity provider where configured.
- **Related stories / requirements:** US-ACC-01, US-ACC-02; `AUTH-001`, `AUTH-002`.
- **Preconditions:** The user can reach an authentication screen; the relevant provider flow is configured for the requested method.
- **Main success flow:**
  1. The user selects registration, sign-in, Google sign-in, email verification, or password reset.
  2. CelestCare validates required input and sends the requested operation to the authentication service.
  3. The service returns its outcome.
  4. CelestCare establishes a session only for a successful authentication and displays the resulting verification/recovery state.
- **Alternative and exception flows:** Missing/invalid input is identified; rejected credentials do not establish a session; provider cancellation, unavailability, or rejection is reported without a success state; failed reset/verification is reported.
- **Postconditions:** On success, the account/session state reflects the authentication service result. On failure, no false authenticated state is created.

### UC-02 — View and update profile preferences

- **Primary actor:** General skincare user.
- **Supporting actors:** Shared backend.
- **Related stories / requirements:** US-ACC-03; `PROFILE-001`.
- **Preconditions:** The user has an account and is authenticated to their own profile.
- **Main success flow:**
  1. The user opens profile/preferences.
  2. CelestCare displays available profile values and optional preferences.
  3. The user edits selected values and saves.
  4. CelestCare reports the save result.
- **Alternative and exception flows:** Optional values may remain blank; invalid input is identified; backend/save failure is reported and unsaved data is not represented as saved.
- **Postconditions:** Successful changes are associated with the user's profile; otherwise the prior saved values remain the reported state.

### UC-03 — Manage records, photos, and account lifecycle

- **Primary actor:** General skincare user.
- **Supporting actors:** Authentication service; shared backend/storage.
- **Related stories / requirements:** US-ACC-04; `ACCOUNT-001`.
- **Preconditions:** The user is authenticated for changes to their own account and records.
- **Main success flow:**
  1. The user chooses a password change, uploaded-photo management, individual-record deletion, sign-out, or account deletion.
  2. CelestCare identifies the requested operation.
  3. For permanent account deletion, CelestCare requests explicit confirmation.
  4. For account deletion, the user confirms the request and the service processes it. If deletion succeeds, CelestCare reports success and the deleted account can no longer be used to access CelestCare; if it fails, CelestCare reports failure without claiming success. Other requested operations are processed and their results are reported.
- **Alternative and exception flows:** Canceling account deletion leaves the account undeleted; authorization or service failure, including deletion failure, is reported without claiming completion; sign-out ends the session only when it succeeds.
- **Postconditions:** Only a confirmed, successful action is represented as complete; after successful account deletion, the deleted account can no longer be used to access CelestCare. Retention and recovery behavior is not promised beyond an approved implementation.

### UC-04 — Create and maintain inventory

- **Primary actor:** General skincare user.
- **Supporting actors:** Shared backend.
- **Related stories / requirements:** US-INV-01, US-INV-04; `INV-001`, `INV-004`.
- **Preconditions:** The user can access inventory; for shared records, the user is authenticated.
- **Main success flow:**
  1. The user chooses to create a product, select an existing product to edit, or select an existing product to delete.
  2. For create or edit only, the user enters or edits available product, quantity, unit, image, date, price, seller, and PAO values.
  3. For create or edit only, the user selects a predefined category or creates a custom category.
  4. The user submits the selected create, edit, or delete action.
  5. CelestCare validates and processes the action, then reports its result; a successful create or edit displays the saved record and any applicable state, while successful deletion reports success and the deleted product no longer appears as an active inventory record.
- **Alternative and exception flows:** If the user cancels before submitting, the action is not reported as complete. Invalid values are identified. Create, edit, or delete failures are reported without claiming success or promising record retention/recovery behavior. Unknown dates remain unknown; warning thresholds are not inferred where no approved rule exists.
- **Postconditions:** Only a successfully processed action is reported as complete; manufacturer expiration and estimated PAO remain distinct. Retention and recovery behavior is not inferred from a failed or canceled operation.

### UC-05 — Capture and review a product label

- **Primary actor:** General skincare user.
- **Supporting actors:** Device camera/photo service (optional); label-extraction service (provider undecided).
- **Related stories / requirements:** US-INV-02; `INV-002`.
- **Preconditions:** The user chooses label capture; photo permission is granted if capture requires it; an extraction service may or may not be available.
- **Main success flow:**
  1. CelestCare explains the photo permission purpose and requests permission when needed.
  2. The user captures or selects a label image.
  3. If extraction is available, possible details are presented for review.
  4. The user corrects or rejects proposed details and explicitly confirms what may be saved.
- **Alternative and exception flows:** Permission denial, extraction unavailability/failure, unreadable content, or user cancellation is communicated; manual product entry remains available; unreviewed details are not treated as confirmed.
- **Postconditions:** Only user-confirmed information is saved as product data; the photo remains optional.

### UC-06 — Review ingredient information and recorded conflicts

- **Primary actor:** General skincare user.
- **Supporting actors:** Ingredient/product information source (provider and terms undecided); shared backend.
- **Related stories / requirements:** US-INV-03, US-SAF-01, US-SAF-02; `INV-003`, `SAFETY-001`, `SAFETY-002`.
- **Preconditions:** The user has recorded ingredients to avoid or selected a product; ingredient data may be unavailable, incomplete, unverified, or conflicting.
- **Main success flow:**
  1. CelestCare displays available ingredient data and its source/completeness/verification/review-date metadata.
  2. The rule-based comparison checks recorded allergies or ingredients to avoid against available lists.
  3. CelestCare displays detected matches and relevant uncertainty.
- **Alternative and exception flows:** Missing or incomplete lists remain unknown; conflicting sources are not silently combined; online lookup is unavailable offline; an empty match result is not a safety guarantee.
- **Postconditions:** The user can distinguish recorded matches and data limitations; no safety or suitability guarantee is made.

### UC-07 — Generate and customize a routine

- **Primary actor:** General skincare user.
- **Supporting actors:** Rule-based routine engine.
- **Related stories / requirements:** US-ROU-01, US-ROU-02; `ROUTINE-001`, `ROUTINE-002`, with relevant `SAFETY-001/002` and `INV-004` data.
- **Preconditions:** The user has access to available profile, preferences, activity, inventory, ingredient, and date information; missing information is permitted and remains visible as a limitation.
- **Main success flow:**
  1. The user requests an AM or PM routine and selects or uses a saved activity default.
  2. The rule-based engine evaluates recorded context and product information.
  3. CelestCare presents routine steps, decisions, warnings, and relevant limitations.
  4. The user may add, remove, reorder, or select steps, save a preference, or restore the system-generated routine.
- **Alternative and exception flows:** Missing/incomplete information is flagged; a manually selected flagged product retains its warning; unavailable inputs do not cause AI to decide eligibility; a specific override does not change defaults unless saved.
- **Postconditions:** The displayed routine reflects the rule-based result and user edits; no product use or step completion is recorded without explicit confirmation.

### UC-08 — Request weather context

- **Primary actor:** General skincare user.
- **Supporting actors:** Weather service; device location service (optional).
- **Related stories / requirements:** US-CTX-01; `WEATHER-001`.
- **Preconditions:** The user requests weather; connectivity is available for a live update.
- **Main success flow:**
  1. CelestCare explains location use if device location is requested.
  2. The user grants location permission or selects a city manually.
  3. CelestCare requests available weather fields from the selected provider.
  4. CelestCare displays the returned context and its availability.
- **Alternative and exception flows:** Permission denial allows manual selection; provider failure, no city selection, or offline state is reported without claiming a live update. If current weather data is missing or stale, CelestCare communicates the limitation and uses baseline context instead of presenting stale weather as current.
- **Postconditions:** Weather context is displayed only when returned; location permission remains optional.

### UC-09 — Request an educational explanation

- **Primary actor:** General skincare user.
- **Supporting actors:** Proposed external AI explanation integration (provider, model, privacy terms, and approval unresolved); CelestCare's evaluated product and rule-based routine information.
- **Related stories / requirements:** US-CTX-02; `AI-001`.
- **Preconditions:** The device is online and the user selects an ingredient term or existing routine decision to explain. The proposed external integration is not invoked until its provider, model, privacy terms, data handling, and approval have been resolved.
- **Main success flow:**
  1. CelestCare provides the proposed external integration only with information already evaluated by CelestCare for the selected explanation.
  2. The proposed integration returns an educational explanation of that evaluated information.
  3. CelestCare presents the explanation with applicable source and data limitations, without altering the evaluated safety, eligibility, or rule-based routine decision.
- **Alternative and exception flows:** Offline state or proposed-integration failure is reported. Missing, incomplete, unverified, or conflicting information remains uncertain and is identified. The AI explanation cannot determine or override product safety, eligibility, or rule-based routine decisions; unsupported response content is not represented as verified fact or medical advice.
- **Postconditions:** The user receives an explanation only when available; CelestCare's rule-based safety and eligibility decisions remain unchanged. The external integration is not treated as selected or approved by this use case.

### UC-10 — Record a journal entry

- **Primary actor:** General skincare user.
- **Supporting actors:** Device photo service (optional); local storage; shared backend/storage and synchronization service when online.
- **Related stories / requirements:** US-JRN-01, US-OFF-01; `JOURNAL-001`, `OFFLINE-001`.
- **Preconditions:** The user opens the journal; photo permission is needed only if the user chooses a photo.
- **Main success flow:**
  1. The user enters a dated observation, reaction/discomfort, appearance change, or note.
  2. Optionally, the user grants photo permission and attaches a check-in photo.
  3. The user saves the entry.
  4. If the device is offline, CelestCare retains the journal note locally for later synchronization; if online, CelestCare saves through the available connected service.
  5. When connectivity returns, CelestCare automatically synchronizes the queued offline note and reports the available outcome.
- **Alternative and exception flows:** Denied photo permission does not block a text entry; local or connected save failure is reported and is not represented as success; photos are observational and not used for diagnosis.
- **Postconditions:** A successfully saved entry is associated with the user's journal; an offline note is retained locally for synchronization when connectivity returns; an optional photo is included only when selected and permitted.

### UC-11 — Record routine adherence

- **Primary actor:** General skincare user.
- **Supporting actors:** Shared backend or local offline storage.
- **Related stories / requirements:** US-ADH-01; `ADHERENCE-001`, `OFFLINE-001` where offline.
- **Preconditions:** The user has a routine or step to mark.
- **Main success flow:**
  1. The user explicitly marks the routine or step completed or skipped.
  2. Optionally, the user supplies a skip note.
  3. CelestCare records the event and makes it available in date-based history and summaries.
- **Alternative and exception flows:** Offline entry is retained locally for later synchronization; save failure is reported; viewing the routine without a user action creates no adherence event.
- **Postconditions:** The selected completion/skip outcome is recorded only after the explicit user action.

### UC-12 — Record confirmed use, purchase, and replenishment

- **Primary actor:** General skincare user.
- **Supporting actors:** Shared backend or local storage.
- **Related stories / requirements:** US-TRK-01; `TRACK-001`, `INV-004`.
- **Preconditions:** The user has a product record.
- **Main success flow:**
  1. The user explicitly confirms product use and/or records quantity changes.
  2. The user may record purchase date, price, seller/store, and replenishment history.
  3. CelestCare updates the recorded product-use or purchase history and displays applicable recorded quantity/state.
- **Alternative and exception flows:** Invalid or unavailable data is reported; no automatic use is recorded from routine display; reminders do not initiate purchases or supplier transactions.
- **Postconditions:** Only user-confirmed events are added to the record.

### UC-13 — Configure reminder preferences and review notifications

- **Primary actor:** General skincare user.
- **Supporting actors:** Platform notification service; shared backend.
- **Related stories / requirements:** US-NOT-01; `NOTIFY-001`.
- **Preconditions:** The user opens notification preferences; external notification permission may be needed for supported push/browser delivery.
- **Main success flow:**
  1. The user reviews or changes available notification preferences and schedules.
  2. CelestCare requests and explains platform permission when needed.
  3. A supported reminder event occurs.
  4. CelestCare displays available in-app or platform notification and records available notification history.
- **Alternative and exception flows:** Permission denial or unsupported platform delivery is communicated; available channels are not represented as delivered when they were not; exact schedule/threshold behavior remains subject to approval.
- **Postconditions:** Saved preferences reflect the user's selection; no purchase or transaction is initiated.

### UC-14 — Review dashboard

- **Primary actor:** General skincare user.
- **Supporting actors:** Shared backend or locally available data.
- **Related stories / requirements:** US-DASH-01; `DASH-001`.
- **Preconditions:** The user opens the dashboard; only available records are used.
- **Main success flow:**
  1. CelestCare gathers available routine, activity, progress, inventory, alert, journal, and adherence information.
  2. CelestCare displays the available dashboard sections with relevant context.
- **Alternative and exception flows:** Empty sections show empty states; unavailable or offline-only data is identified; the dashboard does not invent records or make diagnostic claims.
- **Postconditions:** The user sees available summaries; no underlying record is changed merely by viewing the dashboard.

### UC-15 — Review and export web reports

- **Primary actor:** General skincare user.
- **Supporting actors:** Shared backend; web report/export service.
- **Related stories / requirements:** US-WEB-01; `WEB-001`.
- **Preconditions:** The user is using the web application and can access their own report data.
- **Main success flow:**
  1. The user selects available report or analytics content.
  2. The web application presents available inventory, routine/product usage, adherence, journal, or expiration information.
  3. The user requests PDF, CSV, XLSX, or existing JSON export.
  4. If the selected report contains sensitive health-related records, CelestCare requests confirmation before generating the export.
  5. CelestCare generates the selected format after any required confirmation is provided and reports the result.
- **Alternative and exception flows:** If the user declines or cancels the sensitive-export confirmation, no export is generated. Empty data and generation errors are communicated; unsupported or failed export is not represented as a valid file; only the user's authorized data is included.
- **Postconditions:** A successful export reflects the selected report data; no report is represented as a medical assessment.

### UC-16 — View and record approved offline data

- **Primary actor:** General skincare user.
- **Supporting actors:** Local storage.
- **Related stories / requirements:** US-OFF-01; `OFFLINE-001`.
- **Preconditions:** The device is offline; eligible data was previously synchronized or loaded.
- **Main success flow:**
  1. The user opens previously synchronized inventory, saved AM/PM routines, or previously loaded journal entries.
  2. The user may record routine completion/skips or journal notes.
  3. CelestCare retains supported offline entries locally for later synchronization.
- **Alternative and exception flows:** Data not previously loaded is unavailable; weather updates, online ingredient lookup, AI explanations, and cloud synchronization are reported as online-only.
- **Postconditions:** The approved subset remains viewable and supported new entries are retained locally.

### UC-17 — Synchronize queued changes and resolve a same-field conflict

- **Primary actor:** General skincare user.
- **Supporting actors:** Shared backend and synchronization service.
- **Related stories / requirements:** US-SYNC-01; `SYNC-001`, `OFFLINE-001`.
- **Preconditions:** Supported changes are queued locally and connectivity returns.
- **Main success flow:**
  1. CelestCare attempts to synchronize queued supported changes.
  2. Independent field changes are merged where possible.
  3. When the same field has conflicting values, CelestCare presents the alternatives and asks the user which version to retain.
  4. CelestCare reports the resulting synchronization outcome.
- **Alternative and exception flows:** If connectivity or synchronization fails, queued changes are retained and failure is communicated; no other conflict policy is silently applied.
- **Postconditions:** Successfully synchronized changes are reflected in shared records; same-field values are resolved only through the user's choice.

### UC-18 — Change theme preference

- **Primary actor:** General skincare user.
- **Supporting actors:** Shared backend when synchronization is available.
- **Related stories / requirements:** US-THEME-01; `THEME-001`.
- **Preconditions:** The user can access interface preferences.
- **Main success flow:**
  1. The user selects light, dark, or system mode.
  2. CelestCare applies the preference and saves it.
  3. When signed in and synchronization is available, the saved preference is retained for the shared account.
- **Alternative and exception flows:** With no saved selection, light mode is the default; save/synchronization failure is not reported as successful persistence.
- **Postconditions:** The selected theme is applied and retained when saving succeeds.

## 6. Testable acceptance criteria

### 6.1 Story-level functional criteria

The 80 unique story-criterion IDs (`AC-001`–`AC-080`) are listed under their respective stories in Section 4. Seventy-seven criteria (`AC-001`–`AC-051` and `AC-055`–`AC-080`) describe intended user-observable behavior. `AC-052`–`AC-054` are decision gates for the provisional `TRACK-002` story only; they are not product tests, functional acceptance criteria, or evidence that spending-summary functionality is complete. The functional criteria include provider failures, invalid input, empty states, optional-permission denial, online-only limitations, explicit user confirmations, and offline/reconnection handling where these behaviors are within the approved baseline.

`TRACK-002` remains a decision-gated exception: its charter inclusion is distinct from its unresolved calculation behavior and implementation mapping. No numerical spending behavior can receive functional acceptance until the decisions in Section 7 are approved.

### 6.2 Cross-cutting quality criteria

These are quality outcomes, not interactive use cases. Targets are planning baselines and remain proposed/unverified unless measured under approved test conditions.

- **QAC-01 — Functional suitability (`NFR-FS1`):** At release validation, critical acceptance tests for authentication, inventory, routine generation, warnings, journal, adherence, and access control pass; traceability identifies the executed evidence. Planned tests or existing local behavior alone do not count as passing evidence.
- **QAC-02 — Performance (`NFR-PE1`):** The proposed targets are common screen transitions/local interactions within 2 seconds, dashboard load within 5 seconds, and standard report generation within 10 seconds under defined normal conditions. Any verification records device, dataset, and network. These targets are not claimed as achieved.
- **QAC-03 — Compatibility (`NFR-CO1`):** Core workflows are tested on the selected supported Android/iOS versions and current major browsers, with usable layouts at approved mobile, tablet, and desktop widths. The device/browser matrix and width definitions remain to be selected; no versions are invented here.
- **QAC-04 — Usability and accessibility (`NFR-IC1`):** Interfaces provide adjustable text sizes, clear labels, concise instructions, consistent navigation, adequate contrast, non-color-only status, readable content, understandable validation/errors, and responsive layouts. The proposed target that at least 80% of representative usability-test participants complete defined core tasks without assistance remains unverified until a study is conducted.
- **QAC-05 — Reliability (`NFR-RE1`):** Release evidence shows no unresolved critical data-loss or cross-account-access defects. Supported offline entries are retained locally and synchronization/recovery behavior is tested after reconnection. Detailed retention/recovery promises remain limited to approved behavior.
- **QAC-06 — Private-record security (`NFR-SE1`):** Backend authorization/RLS protects private user records; authorization tests show no cross-user access; sensitive actions require confirmation as appropriate. Client-side filtering alone is insufficient.
- **QAC-07 — Secret handling (`SEC-002`):** API keys remain server-side and are not embedded in client code. Secret scanning/security verification is recorded before claiming this requirement verified.
- **QAC-08 — Maintainability (`NFR-MA1`):** Code is organized into documented modules/components and reusable services; setup instructions and key business rules are documented and reviewed.
- **QAC-09 — Shared-platform flexibility (`NFR-FL1`):** The shared codebase supports Android, iOS, and web with responsive/platform-specific presentation; light, dark, and system themes are supported and preference retention is tested. This is distinct from compatibility (`NFR-CO1`), theme behavior (`THEME-001`), and the platform foundation (`PLATFORM-001`).

## 7. Unresolved decisions and coverage gaps

### 7.1 Decisions retained as unresolved

- **`TRACK-002` spending summaries:** Included by charter II.A.17, but its implementation issue mapping remains unresolved. Do not assign it to #42, #44, or #45. Calculation basis, included records, reporting periods, currency handling, and aggregation behavior need approval before numerical expectations can be specified.
- **Label extraction and ingredient sources:** OCR/extraction provider and approach remain TBD; extracted text requires user review before saving. Specific product/ingredient information sources and access terms also remain undecided.
- **Proposed external AI explanation integration:** The integration remains proposed. Gemini is a candidate, not an approved provider/model. Provider, model/tier, privacy terms, data handling, and approval remain unresolved and must be reviewed before use; personal data must not be sent through a tier whose terms permit using submitted content to improve provider products.
- **Platform/browser matrix:** Supported Android/iOS versions, current-major-browser selection, and tested responsive width definitions remain to be selected. This document does not invent versions.
- **Warnings, quantity, and notifications:** Expiry/PAO warning thresholds, low-stock rules, and notification scheduling details are not settled. Criteria refer to approved rules and user-configured values without creating thresholds or schedules.
- **Deletion, retention, and recovery:** The charter requires account/record deletion controls and accurate explanation of recovery/retention behavior, but detailed retention periods and recovery guarantees are unspecified.
- **Provider and integration validation:** Weather provider endpoints, terms, attribution, and limits remain subject to verification. No other external integration is authorized by this document.
- **Formal approval:** The charter is treated as the stated scope authority. This document does not claim formal academic approval or sign-off without evidence.

### 7.2 Conflict and coverage notes

- Charter II.C.7 lists AI explanations and cloud synchronization under out-of-scope, in conflict with II.A.11, II.A.19, II.D, and II.F. The approved requirements-baseline interpretation is preserved: AI explanations and cloud synchronization are included online capabilities and unavailable offline. This document does not change that interpretation.
- `OFFLINE-001` remains distinct from `SYNC-001`; `INV-004` remains distinct from `TRACK-001`; `NFR-RE1`, `NFR-CO1`, `NFR-FL1`, `THEME-001`, and `PLATFORM-001` remain separate requirements.
- The traceability table covers every requirement ID in the baseline. Security/quality outcomes without a meaningful user workflow and milestone references are identified as not applicable to product stories/use cases rather than being omitted or given fabricated workflows. `TRACK-002` has a story and decision-gated documentation criteria, but no detailed spending use case until its behavior is approved.
- Excluded capabilities remain outside these stories: diagnosis, treatment, prescription, clinical assessment, professional skin analysis, product-safety/suitability guarantees, replacing professional care, photo-based diagnosis, e-commerce/payment/supplier transactions, automatic purchasing, offline weather/ingredient lookup/AI/cloud synchronization, and unapproved features or integrations.

### 7.3 Requirement traceability

| Requirement ID | User story ID(s) | Use-case ID(s), where applicable | Acceptance criteria |
|---|---|---|---|
| `AUTH-001` | US-ACC-01 | UC-01 | AC-001–AC-003 |
| `AUTH-002` | US-ACC-02 | UC-01 | AC-004–AC-006 |
| `PROFILE-001` | US-ACC-03 | UC-02 | AC-007–AC-009 |
| `ACCOUNT-001` | US-ACC-04 | UC-03 | AC-010–AC-012 |
| `INV-001` | US-INV-01 | UC-04 | AC-013–AC-015, AC-079 |
| `INV-002` | US-INV-02 | UC-05 | AC-016–AC-018 |
| `INV-003` | US-INV-03 | UC-06 | AC-019–AC-021 |
| `INV-004` | US-INV-04 | UC-04 | AC-022–AC-024 |
| `SAFETY-001` | US-SAF-01 | UC-06 | AC-025–AC-027 |
| `SAFETY-002` | US-SAF-02 | UC-06 | AC-028–AC-030 |
| `ROUTINE-001` | US-ROU-01 | UC-07 | AC-031–AC-033 |
| `ROUTINE-002` | US-ROU-02 | UC-07 | AC-034–AC-036 |
| `AI-001` | US-CTX-02 | UC-09 | AC-040–AC-042 |
| `WEATHER-001` | US-CTX-01 | UC-08 | AC-037–AC-039 |
| `JOURNAL-001` | US-JRN-01 | UC-10 | AC-043–AC-045 |
| `ADHERENCE-001` | US-ADH-01 | UC-11 | AC-046–AC-048 |
| `TRACK-001` | US-TRK-01 | UC-12 | AC-049–AC-051 |
| `TRACK-002` | US-TRK-02 (provisional) | Not mapped: detailed behavior unresolved | AC-052–AC-054 (decision gates only; not functional acceptance) |
| `DASH-001` | US-DASH-01 | UC-14 | AC-058–AC-060 |
| `NOTIFY-001` | US-NOT-01 | UC-13 | AC-055–AC-057 |
| `WEB-001` | US-WEB-01 | UC-15 | AC-061–AC-063, AC-080 |
| `OFFLINE-001` | US-OFF-01 | UC-10, UC-11, UC-16 | AC-064–AC-066 |
| `SYNC-001` | US-SYNC-01 | UC-17 | AC-067–AC-069 |
| `THEME-001` | US-THEME-01 | UC-18 | AC-076–AC-078 |
| `SEC-001` | US-SEC-01 | N/A: cross-cutting authorization, not a separate user workflow | AC-073–AC-075; QAC-06 |
| `SEC-002` | N/A: non-interactive security requirement | N/A | QAC-07 |
| `NFR-FS1` | N/A: cross-cutting quality outcome | N/A | QAC-01 |
| `NFR-PE1` | N/A: cross-cutting quality outcome | N/A | QAC-02 |
| `NFR-CO1` | N/A: cross-cutting quality outcome | N/A | QAC-03 |
| `NFR-IC1` | N/A: cross-cutting quality outcome | N/A | QAC-04 |
| `NFR-RE1` | N/A: cross-cutting quality outcome | N/A | QAC-05 |
| `NFR-SE1` | US-SEC-01 | N/A: cross-cutting authorization, not a separate user workflow | QAC-06 |
| `NFR-MA1` | N/A: non-interactive quality requirement | N/A | QAC-08 |
| `NFR-FL1` | N/A: cross-cutting quality outcome | N/A | QAC-09 |
| `PLATFORM-001` | US-PLAT-01 | N/A: platform foundation, not a separate user workflow | AC-070–AC-072; QAC-09 |
| `M1-001` | N/A: milestone deliverable, not a product story | N/A | This document covers the user-story, use-case, and acceptance-criteria portion; overall milestone approval is not claimed |
| `M2-001` | N/A: system-design milestone deliverable | N/A | N/A for issue #7; system-design deliverables are outside this document's scope |
