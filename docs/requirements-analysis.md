# CelestCare Requirements Analysis

## 1. Purpose, authority, and responsibilities

This document is the detailed requirements baseline for GitHub issue [#4](https://github.com/eyaayuliea/celestcare/issues/4). The approved [Project Charter](PROJECT_CHARTER_CelestCare.pdf) is the source of scope. The repository and its tests are evidence of implementation, not authority to expand or silently alter the charter.

The work is divided as follows:

- **#4 - this baseline:** requirement IDs, charter-to-requirement reconciliation, included/excluded/unresolved scope, implementation evidence, and traceability to published issues and available verification.
- **#7:** detailed user stories, use cases, and story-level acceptance criteria. This document points to #7 and does not reproduce those deliverables.
- **#8:** feasibility findings, assumptions, constraints, risks, and mitigations. This document points to #8 and does not invent or reproduce those findings.

Supporting sources include the [current traceability summary](github-planning/requirements-traceability.md), [application audit](github-planning/application-audit.md), [safety model](SAFETY_MODEL.md), [known limitations](KNOWN_LIMITATIONS.md), [data sources](DATA_SOURCES.md), [README](../README.md), and [build status](../BUILD_STATUS.md).

## 2. Project context and declared stakeholders

The charter describes CelestCare as a cross-platform skincare organizer for managing products, generating concise morning/evening routines, recording adherence and observations, and presenting limited educational explanations. It is not a medical device or healthcare professional and must not diagnose, treat, prescribe, or guarantee product safety or suitability.

The charter declares these stakeholder roles:

- General skincare users who want to organize products and routines.
- The solo project developer, responsible for project activities and deliverables.
- A course adviser/instructor who may guide and review outputs.
- External service providers for cloud, authentication, weather, AI, and potential label extraction, subject to terms and availability.

These are charter-declared roles only. No interviews, validated personas, or user-research findings are asserted here.

## 3. Scope disposition

Scope disposition and implementation status are separate fields. A requirement can be **Included** while **Planned/not implemented**.

### Included

The functional requirements in Section 5, the quality/security requirements in Section 6, and the milestone deliverables in Section 7 are included by the charter, subject to the distinctions recorded below. AI explanations and cloud synchronization are included online capabilities and are unavailable offline.

### Excluded

The charter explicitly excludes medical diagnosis, treatment, prescription, clinical assessment, professional skin analysis, guarantees of safety/suitability, replacing professional care, e-commerce/payment/supplier transactions, automatic replenishment purchases, photo-based diagnosis, and unapproved features or integrations.

These exclusions are not assigned product requirement IDs in this baseline. Purchase/replenishment records and reminders do not authorize transactions or automatic purchasing.

### Unresolved mapping

`TRACK-002 - Spending summaries` is an included charter requirement from II.A.17. Its implementation issue mapping remains **Unresolved**. It is not assigned to #42, #44, or #45.

### Documented charter inconsistency

Charter II.C.7 lists AI explanations and cloud synchronization under out-of-scope, while II.A.11, II.A.19, II.D, and II.F include them and define their online/offline behavior. Under the approved interpretation, this wording is a documentation conflict, **not an exclusion**:

- AI explanations and cloud synchronization are included when online and unavailable offline.
- Previously synchronized inventory, saved AM/PM routines, and previously loaded journal entries remain viewable offline.
- Routine completion/skips and journal notes can be recorded offline and synchronize automatically when connectivity returns.

## 4. ID, status, evidence, and mapping conventions

### Requirement IDs

- Preserve the IDs already present in `requirements-traceability.md`.
- `TRACK-002` is the approved new ID for the distinct spending-summary requirement.
- Do not create a new ID where an existing ID accurately covers the behavior.
- Keep `M1-001` and `M2-001` as milestone-deliverable references, not product requirements.

### Scope dispositions

- **Included:** stated in approved scope.
- **Excluded:** explicitly outside scope in the charter.
- **Unresolved:** a scope or mapping question remains open. `TRACK-002` has Included scope but an Unresolved implementation issue mapping.

### Implementation statuses

- **Implemented:** verified behavior on the named platform; it does not imply other platforms.
- **Partially implemented:** some behavior exists, with explicit gaps.
- **Planned/not implemented:** included scope with no verified implementation.
- **Unverified/needs testing:** implementation evidence exists, but the applicable requirement has not been demonstrated by suitable evidence.

### Reference categories

1. **Implementation issue mappings** are Feature/Task issues that implement the requirement. Each is marked as an explicit ID reference, an approved scope-based mapping, or an explicit milestone reference.
2. **Validation/testing references** are issues whose scope verifies behavior or quality. They are never counted as implementation.
3. **Supporting documentation/review references** are documentation/review issues and repository evidence. They are never counted as implementation or completed testing.

Epics are organizational parents and are not listed as implementation evidence. Published issue numbers and titles were checked against the live repository. Testing/review issues referenced below are open planned work unless separately supported by actual executed test evidence.

### Evidence interpretation

The [application audit](github-planning/application-audit.md) reports a Next.js web app with local IndexedDB, local profile/onboarding, deterministic safety and routine modules, weather handling, journal/adherence, and current automated checks. The [README](../README.md) says cloud sync is disabled. Local development uses the `celestcare-dev` Supabase project and its public environment values, but the repository has no Supabase client integration or hosted account. The [known limitations](KNOWN_LIMITATIONS.md) state that there is no hosted account, OCR engine, or product database. The [data-source notes](DATA_SOURCES.md) state that photos remain in IndexedDB and extracted ingredient text is unconfirmed until reviewed.

The [build record](../BUILD_STATUS.md) reports TypeScript, lint, build, 36 Vitest tests, and four Chromium E2E tests passing; it records its live Open-Meteo observation as occurring on 2026-10-19. These are recorded runs, not new runs for this baseline, and do not prove hosted behavior, device-camera behavior, clinical validity, or the charter's proposed quality targets. Relevant implementation evidence includes [lib/skincare](../lib/skincare/), [IndexedDB persistence](../lib/persistence/db.ts), [persistence tests](../lib/persistence/repository.test.ts), [weather client](../lib/weather/open-meteo.ts), and [demo E2E test](../e2e/demo.spec.ts).

## 5. Functional and platform requirements

### 5.1 Accounts, profiles, and lifecycle

| ID and title | Charter source | Scope | Status and platform evidence | Implementation issue mappings | Validation/testing references | Supporting documentation/review | Gap or unresolved item |
|---|---|---|---|---|---|---|---|
| `AUTH-001` - Account registration and sign-in | II.A.1; III.M3.3 | Included | **Planned/not implemented** as hosted authentication. README says an account is not required. | #16 Implement shared account authentication; #17 Implement hosted authentication screens - explicit ID references. | #65 Authentication and RLS isolation; #63 functional acceptance. | README; application audit. | No hosted account/session behavior. |
| `AUTH-002` - Google sign-in, verification, and reset | II.A.1; III.M3.3 | Included | **Planned/not implemented**; no hosted provider flow is evidenced. | #16; #17 - explicit ID references. | #65; #63. | README; application audit. | Provider integration and auth-state tests remain. |
| `PROFILE-001` - Profile and preferences | II.A.2; II.D.4 | Included | **Partially implemented**: local profile/onboarding exists; hosted preferences and approved-platform persistence do not. | #18 Implement hosted profiles and privacy controls; #19 Create profile database schema and RLS policies - explicit ID references. | No profile-preference-specific validation issue is identified. | README; application audit. | Hosted profile/preferences and platform parity remain. |
| `ACCOUNT-001` - Account lifecycle and record deletion | II.A.20; II.H | Included | **Partially implemented**: local export/database deletion exist; local sign-out/lifecycle behavior is incomplete or absent; hosted lifecycle is not implemented. | #17 Implement hosted authentication screens and #18 Implement hosted profiles and privacy controls - **approved scope-based mappings**; their live bodies do not cite `ACCOUNT-001`. | #65 for auth/private-access aspects. No dedicated account/photo/record-deletion verification issue is identified. | Application audit; README. | Keep the mapping scope-based; #18 covers confirmation, account deletion, and record/photo deletion. |

### 5.2 Inventory, product information, and tracking

| ID and title | Charter source | Scope | Status and platform evidence | Implementation issue mappings | Validation/testing references | Supporting documentation/review | Gap or unresolved item |
|---|---|---|---|---|---|---|---|
| `INV-001` - Product inventory and categories | II.A.3-4; III.M3.5 | Included | **Partially implemented overall**: local web CRUD/categories exist; hosted and cross-platform inventory remain planned. Trace previously called the local scope fully implemented; Audit qualifies the full requirement as partial. | #21 Synchronize hosted product inventory and categories; #22 Implement hosted inventory schema and repository - explicit ID references. | #63 inventory acceptance; #67 **general regression/defect-retest coverage only**. | Application audit; README. | State must retain the local-web qualification. |
| `INV-002` - Label capture, extraction, and review | II.A.3; II.D.6; III.M3.6 | Included | **Planned/not implemented**: no OCR engine; a photo is a reference and text must be confirmed by the user. | #23 Implement reviewed label-photo text extraction; #24 Build label-photo capture and review UI - explicit ID references. | #67 **general regression/defect-retest coverage only**; no dedicated label-extraction validation issue is identified. | Known limitations; data sources. | OCR provider/approach remains undecided. |
| `INV-003` - Ingredient provenance and completeness | II.A.10; II.D.7 | Included | **Partially implemented**: ingredient records/normalization exist; provenance, verification, and completeness metadata remain incomplete. | #25 Add ingredient provenance and completeness metadata - explicit ID reference. | #67 **general regression/defect-retest coverage only**; no dedicated provenance/completeness validation issue is identified. | Data sources; application audit. | No product-database lookup exists; source metadata/UI remain. |
| `INV-004` - Expiration, PAO, quantity, and states | II.A.5-6 | Included | **Unverified/needs testing**: product models/UI exist; hosted persistence and warning thresholds are not verified. | #26 Add expiration, PAO, quantity, and replenishment tracking - explicit ID reference. | #27 Verify inventory warning thresholds; #63 broad inventory/warning acceptance; #67 **general regression/defect-retest coverage only**. | Application audit. | Keep #27 as validation, not implementation. |
| `TRACK-001` - Confirmed use, purchase, and replenishment history | II.A.6, II.A.17; II.B.6; II.C.5 | Included | **Partially implemented**: product quantity fields exist; confirmed-use/replenishment workflow is incomplete. | #26 and #42 Integrate confirmed use and replenishment history - explicit ID references. | #27 inventory-warning thresholds only; #67 **general regression/defect-retest coverage only**. No dedicated confirmed-use/purchase/replenishment validation issue is identified. | Application audit; final publication backlog. | #42 has exactly three approved criteria. Spending summaries are not part of #42. |
| `TRACK-002` - Spending summaries | II.A.17 | Included | **Planned/not implemented**; no spending-summary behavior is evidenced. | **Unresolved.** Do not map to #42, #44, or #45. | None assigned. | Project Charter II.A.17; requirements-traceability summary. | The issue mapping remains unresolved by approval. |

### 5.3 Safety, routines, explanations, and weather

| ID and title | Charter source | Scope | Status and platform evidence | Implementation issue mappings | Validation/testing references | Supporting documentation/review | Gap or unresolved item |
|---|---|---|---|---|---|---|---|
| `SAFETY-001` - Recorded-allergy and ingredient conflicts | II.A.10; II.B.1-7; III.M3.9 | Included | **Implemented locally** using deterministic rules; hosted/mobile integration remains unverified. | #29 Integrate allergy and ingredient conflict checks - explicit ID reference. | #31 Cross-platform safety-rule regression; #63 warning-workflow acceptance only; #67 **general regression/defect-retest coverage only**. | Safety model; application audit. | Do not imply full cross-platform implementation. |
| `SAFETY-002` - Unknown/incomplete data is not safe | II.A.10; II.B.4-5 | Included | **Implemented locally**: unknown/incomplete states exist; hosted/mobile preservation remains unverified. | #23 Implement reviewed label-photo text extraction; #29 - explicit ID references. | #31; #63 broad warning-workflow acceptance only, not a dedicated incomplete-data test; #67 **general regression/defect-retest coverage only**. | Safety model; data sources; known limitations. | Unconfirmed extraction must not establish safety or completeness. |
| `ROUTINE-001` - Rule-based AM/PM routine generation | II.A.7; II.B | Included | **Implemented locally**; hosted inventory and cross-platform behavior remain unverified. | #30 Integrate AM and PM routine generation - explicit ID reference. | #31; #63 routine-workflow acceptance; #67 **general regression/defect-retest coverage only**. | Safety model; application audit. | Eligibility remains rule-based, not AI-decided. |
| `ROUTINE-002` - Activity context and routine customization | II.A.8-9 | Included | **Partially implemented** in the local routine studio; hosted preferences/restore-default parity remain. | #32 Add hosted routine customization and restore defaults - explicit ID reference. | #63 general routine-workflow acceptance only; #67 **general regression/defect-retest coverage only**; no separate customization test issue identified. | Application audit; safety model. | Keep manual selection warnings and defaults behavior within charter scope. |
| `AI-001` - Grounded educational explanations | II.A.11; II.B.2-3; II.D.9; conflicting II.C.7 | Included online; unavailable offline | **Partially implemented**: explanation/grounding safeguards exist; no approved external provider or privacy validation is implemented. | #34 Implement validated AI explanation provider integration; #35 Implement AI explanation grounding checks - explicit ID references. | #66 AI grounding and weather fallback. | Safety model; known limitations; data sources. | Gemini is a candidate only. Record II.C.7 as a documentation conflict, not an exclusion. |
| `WEATHER-001` - Weather context and fallback | II.A.12; II.D.10; II.G.2 | Included online; weather updates unavailable offline | **Partially implemented**: Open-Meteo parsing, cache, city search, and optional geolocation exist; mobile/live-flow behavior remains unverified. | #37 Integrate weather context across platforms - explicit ID reference. | #38 Add weather fallback and permission tests; #66 AI grounding and weather fallback. | Data sources; README; build status. | Existing live observation is dated 2026-10-19, not current verification. |

### 5.4 Journal, adherence, notifications, and reporting

| ID and title | Charter source | Scope | Status and platform evidence | Implementation issue mappings | Validation/testing references | Supporting documentation/review | Gap or unresolved item |
|---|---|---|---|---|---|---|---|
| `JOURNAL-001` - Journal and optional photos | II.A.13; II.D.11; III.M3.15 | Included | **Partially implemented** locally; hosted storage/synchronization remain. Photos are in IndexedDB and are not uploaded. | #41 Implement hosted skincare journal and optional photos - explicit ID reference. | #63 journal-workflow acceptance; #67 **general regression/defect-retest coverage only**. | Known limitations; data sources; application audit. | No claim that photos are hosted or clinically assessed. |
| `ADHERENCE-001` - Completion, skips, and history | II.A.14; II.D.11; III.M3.14 | Included | **Partially implemented** locally; hosted long-term history and reporting remain. | #40 Implement adherence history and skipped-step tracking - explicit ID reference. | #63 adherence-workflow acceptance; #67 **general regression/defect-retest coverage only**. | Application audit. | Hosted history and reports remain. |
| `DASH-001` - Combined dashboard | II.A.15; II.D.13 | Included | **Partially implemented**: separate local screens exist; a combined charter dashboard is not verified. | #56 Implement the cross-platform dashboard - explicit ID reference. | #59 for dashboard performance; no completed dashboard acceptance evidence. | Application audit; final publication backlog. | Keep summaries source/date-scoped and non-diagnostic. |
| `NOTIFY-001` - Notifications and reminders | II.A.16; II.D.12 | Included | **Planned/not implemented**; #26 and #47 are open planned issues, not completed functionality. | #26 Add expiration, PAO, quantity, and replenishment tracking implements the replenishment reminder trigger and selected/stored preference; #47 Implement routine and inventory reminders covers in-app and supported platform/browser notification delivery, permissions, sensitive-content handling, and notification history - explicit ID references. | No dedicated notification verification issue identified; #67 **general regression/defect-retest coverage only**. | Final publication backlog. | The two implementation issues overlap on replenishment events; scheduling/history/preferences remain to be verified. |
| `WEB-001` - Web analytics, reports, and exports | II.A.18; II.D.2/13 | Included | **Partially implemented**: basic views and JSON export exist; advanced analytics and PDF/CSV/XLSX remain. | #44 Implement web analytics and filtering; #45 Implement PDF, CSV, and XLSX report exports - explicit ID references. | #59 report-performance validation; #60 cross-platform export-workflow testing only. #60 does not verify PDF/CSV/XLSX file-format compatibility, file contents, or format-specific behavior. | README; application audit; build status. | No dedicated format-compatibility testing issue is identified; neither #44 nor #45 explicitly maps spending summaries. |

### 5.5 Offline, synchronization, theme, and platform

| ID and title | Charter source | Scope | Status and platform evidence | Implementation issue mappings | Validation/testing references | Supporting documentation/review | Gap or unresolved item |
|---|---|---|---|---|---|---|---|
| `OFFLINE-001` - Offline viewing and entry | II.A.19; II.F | Included | **Partially implemented/needs testing**: local IndexedDB exists; this is not proof of previously synchronized hosted data or mobile parity. | #49 Implement approved offline viewing and entry workflows - explicit ID reference. | #64 Offline, reconnection, and conflict suite. | README; known limitations; data sources. | Previously synced inventory, saved routines, loaded journal entries, and offline entries must follow the approved behavior. |
| `SYNC-001` - Reconnection synchronization and conflicts | II.A.19; II.F; conflicting II.C.7 | Included online; unavailable offline | **Planned/not implemented**; README says cloud sync is disabled. | #50 Implement automatic synchronization and conflict resolution - explicit ID reference. | #64; #67 **general regression/defect-retest coverage only**. | README; charter. | Queue, retry/failure status, merge, and same-field choice remain unimplemented. |
| `THEME-001` - Theme preference persistence | II.H interface requirements; III.M3.22 | Included | **Unverified/needs testing**: a local theme toggle exists; system-mode and persistence are unverified. | None. The local theme toggle is implementation evidence, not a published implementation-issue mapping. | #58 Verify theme and responsive behavior - validation only. | Application audit; build status. | Do not list #58 as implementation. |
| `PLATFORM-001` - Shared mobile/web foundation | Project scope; II.D.1-2; III.M3.2/24 | Included | **Planned/not implemented**: the repository is a Next.js web app, not the charter's shared Expo/React Native foundation. | #55 Configure Expo and React Native cross-platform foundation; #57 Complete Android, iOS, and web platform implementation - **approved scope-based mappings**; live issue bodies do not cite `PLATFORM-001`. | #60 compatibility; #58 theme/responsive. | Charter; README; application audit. | Keep distinct from `NFR-CO1` and `NFR-FL1`. |

## 6. Non-functional and security requirements

| ID and title | Charter source | Scope | Status and platform evidence | Implementation issue mappings | Validation/testing references | Supporting documentation/review | Gap or unresolved item |
|---|---|---|---|---|---|---|---|
| `SEC-001` - Private-record authorization/RLS | II.E; II.H; III.M3.23 | Included | **Planned/not implemented**: no hosted backend/RLS implementation. | #19 Create profile database schema and RLS policies; #52 Complete RLS and authorization controls - explicit ID references. | #65 Authentication and RLS isolation. | Charter; README; application audit. | Client-side filtering alone is not sufficient. |
| `SEC-002` - Secret handling | II.G server-side key rule; III.M5.5 | Included | **Unverified/needs testing**: environment template exists and no secrets were detected, but a completed scan/release check is not evidenced. | None confirmed. #18 cites the ID but its scope does not implement secret scanning/key handling. | #53 Perform secret and security checklist verification - verification only. | #69 Complete installation and operations guide - supporting documentation; application audit. | Do not claim secrets review is complete. |
| `NFR-FS1` - Functional suitability | II.H; III.M4 | Included | **Unverified/needs testing**: recorded tests exist, but required hosted/cross-platform acceptance coverage is incomplete. | None; this is a cross-cutting quality outcome. | #59 ISO/IEC 25010 verification; #63 functional acceptance suite; #67 **general regression/defect-retest coverage only** - validation references, not completed results. | Build status; application audit. | Do not treat planned test issues as passing results. |
| `NFR-PE1` - Performance targets | II.H | Included; targets proposed | **Unverified/needs testing**; no measured performance evidence. | None. | #59 - validation only. | Charter; build status. | Preserve 2s/5s/10s as proposed, not achieved. |
| `NFR-CO1` - Compatibility | II.H; III.M4.15-16 | Included | **Partially implemented**: web exists; supported Android/iOS versions and the target browser matrix are not verified. | #55; #57 - explicit ID references. | #60 Conduct cross-platform compatibility testing. | Application audit; README. | No Android/iOS compatibility evidence yet. |
| `NFR-IC1` - Usability and accessibility | II.H; III.M4.17 | Included; usability target proposed | **Unverified/needs testing**; no formal usability evaluation or measured 80% result. | None. | #61 Conduct usability and accessibility evaluation - validation only. | Charter; application audit. | Keep the 80% target proposed until real study evidence exists. |
| `NFR-RE1` - Reliability/data-loss outcome | II.H; II.F; III.M4.14/19 | Included | **Unverified/needs testing**: local persistence tests exist, but hosted synchronization/recovery is not implemented. | #50 - explicit ID reference. | #64 Offline, reconnection, and conflict suite; #67 **general regression/defect-retest coverage only**. | README; known limitations; build status. | Keep distinct from `OFFLINE-001` and `SYNC-001`. |
| `NFR-SE1` - Security quality outcome | II.E; II.H; III.M4.3/18 | Included | **Planned/not implemented** for hosted records; no RLS backend exists. | #52 Complete RLS and authorization controls - explicit ID reference. | #53 security checklist; #65 authentication/RLS isolation. | Charter; application audit. | Verify RLS, authorization, secrets, and confirmations before claiming release readiness. |
| `NFR-MA1` - Maintainability/documentation | II.H; III.M5.9 | Included | **Partially implemented**: modular code and some documentation exist; review and complete setup/business-rule docs remain. | None confirmed as implementation. | #62 Complete maintainability and architecture review - review only. | #68 Document system architecture and database design; #69 Complete installation and operations guide - documentation only; application audit. | Do not count review/docs as implemented functionality. |
| `NFR-FL1` - Flexibility/shared-platform presentation | II.H | Included | **Partially implemented**: responsive web exists; shared mobile platform is not implemented. | #55; #57 - explicit ID references. | #58 Verify theme and responsive behavior - validation only. | Application audit; README. | Keep distinct from `NFR-CO1`, `THEME-001`, and `PLATFORM-001`. |

The charter's eight ISO/IEC 25010 quality characteristics are represented by `NFR-FS1`, `NFR-PE1`, `NFR-CO1`, `NFR-IC1`, `NFR-RE1`, `NFR-SE1`, `NFR-MA1`, and `NFR-FL1`. All targets remain subject to the charter's stated validation conditions.

## 7. Milestone deliverables

| ID and title | Charter source | Scope | Status and evidence | Implementation/deliverable issues | Validation/testing | Supporting documentation/review | Gap |
|---|---|---|---|---|---|---|---|
| `M1-001` - Requirements Analysis deliverables | Section III, Milestone 1, deliverables 1-10 | Included project deliverable | **Partially implemented**: this baseline has been drafted; the separate #7 stories/use cases and #8 feasibility/assumptions/risks deliverables, plus remaining milestone review/approval work, are outstanding. | #4 requirements baseline; #7 stories/use cases; #8 feasibility/assumptions/risks - explicit Milestone 1 references, each within its approved responsibility. | No product test; review/document approval remains a milestone activity. | Charter; application audit; #7 and #8. | Do not claim #4 is completed or approved; do not duplicate #7's detailed stories or #8's feasibility/risk work. |
| `M2-001` - System Design deliverables | Section III, Milestone 2, deliverables 1-12 | Included project deliverable | **Partially implemented**: planning descriptions exist; the complete architecture, ERD, UI, integration, and offline design set is incomplete. | #5 Complete architecture and database design; #6 Complete UI, integration, and offline design; #9-#12 design tasks - explicit Milestone 2 references. | No product test. | #13 technical design review; #68 architecture/database documentation. | Keep this milestone distinct from functional/NFR requirements. |

## 8. Safety, privacy, and online/offline constraints

These constraints apply across the relevant functional requirements; they do not authorize broader medical functionality:

- Deterministic rule-based logic decides product eligibility and routine composition. AI may explain information already evaluated; it must not decide safety or eligibility.
- A missing, incomplete, unverified, or conflicting ingredient list remains unknown; an empty conflict search is not a safety guarantee.
- CelestCare is educational and organizational, not diagnostic or treatment software. It does not prescribe or guarantee safety and does not replace professional care.
- Previously synchronized inventory, saved AM/PM routines, and previously loaded journal entries remain available offline. Routine completion/skips and journal notes can be recorded offline and synchronize automatically after reconnection.
- Weather updates, online ingredient lookups, AI explanations, and cloud synchronization are unavailable offline.
- Personal records are private; location/photo permissions are optional as described by the charter. Current local IndexedDB storage is not hosted storage.

The [Safety Model](SAFETY_MODEL.md), [Known Limitations](KNOWN_LIMITATIONS.md), and [Data Sources](DATA_SOURCES.md) describe implementation constraints. In particular, ingredient source/completeness must remain visible, demo products are illustrative, journal photos are observational, and a passing test does not establish clinical validity.

## 9. Technology and provider decision register

Technology decisions are not behavioral requirements and do not establish implementation:

- **Supabase/PostgreSQL/Auth/Storage/RLS:** selected stack in the charter; local development uses the `celestcare-dev` project and public environment values, but the application integration and hosted implementation are pending. The production project is deferred. README says cloud sync is disabled.
- **Open-Meteo:** candidate pending validation. A local integration exists; the documented live call is dated 2026-10-19. Existing use does not establish final target-provider approval.
- **Gemini:** candidate only; model/tier selection and privacy review are not finalized.
- **OCR/label extraction:** provider and approach are TBD; extracted text requires user review.
- **Product/ingredient information sources:** specific sources and access terms are TBD; the repository has no product-database lookup and does not scrape sites.
- **Expo/React Native/React Native Web/TypeScript:** charter-selected platform baseline; the existing application is Next.js web-only.

## 10. Conflicts, gaps, unresolved decisions, and change history

### Confirmed conflicts and gaps

- **AI/cloud synchronization wording:** II.C.7 conflicts with II.A.11/19 and II.F. Record the approved online/offline interpretation; do not classify these online capabilities as excluded.
- **Spending summaries:** `TRACK-002` is included by II.A.17, but its issue mapping is Unresolved. #42 retains exactly three criteria. Do not assign `TRACK-002` to #42, #44, or #45.
- **Implementation status:** `INV-001` was described as fully implemented for web/local in Trace and partially implemented overall in Audit. Use the platform-qualified status in this document.
- **Issue mapping history:** an earlier version of the concise traceability source contained obsolete backlog labels and references. The current summary now uses published issue numbers where known; scope-based mappings remain clearly labeled.
- **Scope overlaps:** keep `OFFLINE-001` distinct from `SYNC-001`; keep `NFR-RE1` as the reliability outcome; keep `INV-004` distinct from `TRACK-001`; keep `NFR-FL1`, `NFR-CO1`, `THEME-001`, and `PLATFORM-001` distinct.

### Change history

- Initial requirements baseline prepared for issue #4 using the approved charter, repository evidence, and live published issue scopes.
- `TRACK-002` and its Unresolved implementation mapping added per approved decision.
- `ACCOUNT-001` and `PLATFORM-001` mappings are scope-based, with their missing explicit ID citations recorded.

## 11. Issue #4 acceptance-criteria coverage

1. **Unique IDs and sources:** Sections 5-7 preserve existing IDs, add approved `TRACK-002`, retain milestone IDs, and identify charter sections/items.
2. **Complete scope baseline:** Sections 3, 5, 6, and 7 identify functional, non-functional, and milestone content, with Included, Excluded, and Unresolved dispositions separated from implementation status.
3. **Published traceability:** Each entry separates Feature/Task implementation issues, validation/testing issues, and supporting documentation/review references; status and platform evidence are stated.
4. **Consistency and unresolved items:** Sections 3, 8-10 preserve safety/offline decisions and explicitly record the charter conflict, spending-summary mapping gap, status inconsistency, evidence limits, and undecided providers without presenting them as resolved facts.
