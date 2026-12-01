# CelestCare Feasibility, Assumptions, Constraints, and Risks

## 1. Purpose and Scope

This assessment supports the Issue #8 / Milestone 1 deliverable to document technical, operational, and schedule/resource feasibility, together with assumptions, constraints, risks, and responses. It evaluates the charter's intended Android, iOS, and web system against the repository evidence available in this checkout. It does not restate the detailed requirements, stories, use cases, or acceptance criteria.

The [Project Charter](PROJECT_CHARTER_CelestCare.pdf) remains the authority for project scope. The requirements baseline distinguishes included scope from current implementation status; a planned requirement or published implementation issue is not evidence that the feature is already implemented. This document likewise makes no claim that proposed quality targets have been achieved or that the full charter has passed acceptance.

The assessment covers the shared application foundation, backend and data protection, approved offline workflows, deterministic skincare and routine rules, external integrations, user-facing modules, testability, and the practical implications of a solo academic project.

## 2. Assessment Method and Evidence

The assessment used the following evidence in order of authority:

1. **Charter intent and limits:** [Project Charter](PROJECT_CHARTER_CelestCare.pdf), especially Sections I, II.A-H, III (Milestones 1-5), and IV.
2. **Requirement status and interpretation:** [requirements-analysis.md](requirements-analysis.md) and the fallback [requirements-traceability.md](github-planning/requirements-traceability.md). The root-level `docs/requirements-traceability.md` is not present in this checkout.
3. **Behavioral boundaries and unresolved choices:** [user-stories-use-cases-acceptance-criteria.md](user-stories-use-cases-acceptance-criteria.md), [DATA_SOURCES.md](DATA_SOURCES.md), [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md), [RESEARCH_METHODOLOGY.md](RESEARCH_METHODOLOGY.md), and [SAFETY_MODEL.md](SAFETY_MODEL.md).
4. **Planned sequencing and repository operation:** [github-development-roadmap.md](github-planning/github-development-roadmap.md), [README.md](../README.md), [BUILD_STATUS.md](../BUILD_STATUS.md), and the supplementary [application audit](github-planning/application-audit.md).
5. **Current implementation examples:** `package.json`, `next.config.ts`, `app/`, `components/`, `lib/persistence/db.ts`, `lib/state/model.ts`, `lib/skincare/`, `lib/weather/open-meteo.ts`, and `e2e/demo.spec.ts`.

The repository is evidence of the current implementation, not evidence that the charter's future architecture has been delivered. `BUILD_STATUS.md` records TypeScript, lint, build, 36 Vitest tests, and four Chromium end-to-end tests as passing at the time of that record. Those results were not rerun for this assessment. The browser checks do not demonstrate native Android/iOS builds, hosted persistence, cross-device synchronization, clinical validity, or the charter's proposed performance and usability targets. The documented live Open-Meteo observation is dated 2026-10-19 and is not a current-service guarantee.

**Assessment labels:** “Present locally” means repository evidence exists for the current web application; “planned/pending” means charter scope without verified implementation; “feasible with validation” means the capability is technically plausible but requires design, implementation, provider/resource decisions, and milestone testing. Risk likelihood and impact later in this document are qualitative judgments, not measured probabilities.

## 3. Technical Feasibility

The intended system is technically achievable with established cross-platform and hosted-service technologies. The current repository, however, is a Next.js web application using browser-local IndexedDB. It is not the charter's Expo/React Native shared foundation and has no verified hosted backend or native-platform implementation.

| Capability | Charter intent | Current repository evidence | Feasibility, dependencies, and validation |
|---|---|---|---|
| **Shared Android, iOS, and web foundation** | Expo, React Native, React Native Web, and TypeScript; one shared account/backend; core workflows across platforms (II.D; III.M3.1-2, M3.24). | `package.json` and `next.config.ts` show Next.js/React/TypeScript. The app uses Next App Router pages and browser APIs. No Expo, React Native, React Native Web, or native build configuration is present in the inspected project files. | **Feasible, substantial migration.** The target is a charter-selected baseline, not a description of the current app. Milestone 2 architecture and navigation designs should precede migration. A small Expo/RN/RN Web proof of concept should validate shared UI, platform-specific camera/location/notification needs, and packaging before broad feature porting. Cross-platform parity must be demonstrated, not inferred from web behavior. |
| **Supabase Auth, PostgreSQL, Storage, and RLS** | Shared hosted identity, user-owned relational records, file storage, and server-enforced owner access (II.E, II.G.1; III.M2.2-4, M3.3-4, M3.23). | README says there is no account and cloud sync is disabled. Local development uses the `celestcare-dev` project and public environment values, but the inspected dependency manifest contains no Supabase client dependency. Local state is stored in IndexedDB; no hosted schema, policies, or storage integration is evidenced. | **Feasible, pending architecture and security work.** Define schema, ownership relationships, authentication/session lifecycle, storage access, migrations, secrets handling, and RLS policies before data migration. Test owner isolation and authorization at the backend, including photo paths; client-side filtering is insufficient. A production project is deferred. |
| **Offline storage and synchronization** | Previously synchronized inventory, saved AM/PM routines, and previously loaded journal entries remain viewable offline; routine completion/skips and journal notes can be queued and synced after reconnection; merge independent fields and ask users to resolve same-field conflicts (II.F; III.M2.11, M3.20-21, M4.14). | `lib/persistence/db.ts` and `lib/state/model.ts` use IndexedDB for a browser-local state object. This supports local persistence only. There is no evidenced hosted sync queue, retry state, cross-device merge, or same-field conflict flow. | **Feasible, high design and integrity complexity.** Specify local/server identity, queue durability, retry and acknowledgement states, idempotency, deletion behavior, versioning, and conflict UX before implementation. Test interruption, retries, duplicate delivery, concurrent edits, and reconnection on each supported platform. IndexedDB does not establish hosted persistence or cross-device synchronization. |
| **Deterministic skincare safety and routines** | A rule-based engine decides product eligibility and routine composition; missing or conflicting data remains uncertain; AI cannot decide or override eligibility (II.A.7-11; II.B.1-7; III.M3.9-11). | `lib/skincare/allergy-screening.ts`, `compatibility-rules.ts`, and `routine-optimizer.ts` contain deterministic local checks and rule-based routine selection. Tests and `SAFETY_MODEL.md` describe local behavior. | **Feasible; meaningful local foundation exists.** Keep the rules deterministic and source-aware, and reuse or deliberately port them behind a shared boundary. Verify data-model parity and run the complete safety/routine regression suite on the shared web and native implementations. Local tests do not establish clinical validity or hosted/mobile parity. |
| **Open-Meteo weather context** | Temperature, humidity, UV index, and relevant conditions, using optional device location or manual city selection (II.A.12, II.D.10, II.G.2; III.M3.13, M4.10). | `lib/weather/open-meteo.ts` validates response shapes, supports forecast and geocoding requests, and records missing fields. `DATA_SOURCES.md`, README, and `KNOWN_LIMITATIONS.md` describe attribution and stale-cache fallback. | **Feasible; local web integration exists.** Validate current endpoints, non-commercial/paid terms, attribution, rate limits, privacy implications of location, outages, and cache-age handling before release. Verify that missing or stale data is reported as a limitation and baseline context is used rather than presenting it as current. |
| **AI-assisted educational explanations** | Limited explanations based on information actually evaluated; no eligibility, safety, diagnostic, treatment, or medical decisions. AI explanations are online-only under the approved interpretation (II.A.11, II.B.2-3, II.C.7 conflict, II.D.9, II.F, II.G.3; III.M3.12, M4.9). | Local deterministic explanatory copy and `validateExplanation` safeguards exist in `lib/skincare/explanations.ts`; no external AI provider integration or privacy validation is evidenced. Gemini is a candidate only. | **Feasible only after provider, privacy, cost, and grounding review.** Keep the rule engine authoritative, send only necessary evaluated context, keep keys server-side, validate outputs and failure modes, and ensure the online-only boundary. Gemini 2.5 Flash-Lite is an initial candidate to evaluate, not an approved model. |
| **OCR and label extraction** | Capture product-label images, extract possible fields, and require review/correction before saving (II.A.3, II.D.6, II.G.4; III.M3.6, M4.4). | `ProductEditor.tsx` can store a local label photo and leaves extracted text unconfirmed; `KNOWN_LIMITATIONS.md` states there is no OCR engine. A detected barcode is not matched to a catalog. | **Feasible but provider and approach are TBD.** Select an extraction approach only after privacy, cost, platform, accuracy, and terms review. Treat output as provisional; measure ingredient-level omissions/substitutions and require user confirmation before it affects safety or routine logic. |
| **Ingredient/product information** | Maintain source and completeness metadata, compare available lists with recorded allergies, and communicate uncertainty (II.A.10, II.B.4-5, II.D.7; III.M3.7, M4.7). | `DATA_SOURCES.md` describes user-confirmed package text, identified manufacturer/database sources, and unconfirmed extraction. The demo shelf is illustrative. No product-database lookup exists and no site is scraped. | **Feasible for manual/source-attributed records; broad catalog coverage is not demonstrated.** Specific sources, access terms, update cadence, provenance, and completeness indicators remain decisions. Do not treat demo formulas, barcode reads, absent matches, or incomplete lists as verified product facts. |
| **Inventory, journal, optional photos, and adherence** | Shared account-backed inventory, date-based journal and optional photos, routine completion/skips, and history (II.A.3-6, 13-14; II.D.5, 11; II.E; III.M3.5, 8, 14-16). | Local product CRUD, journal entries, adherence, export, and deletion use browser-local state. Photos are kept in IndexedDB with an approximately 1.2 MB limit and are not uploaded. | **Core workflows are feasible; hosted and multi-platform persistence remain.** Design relational records and photo storage, owner authorization, size/format handling, migration, deletion, and offline behavior. Verify privacy and consistency across user accounts and devices. |
| **Reminders, dashboards, reports, and exports** | In-app and supported push/browser reminders; shared dashboard and web analytics, history, reports, and PDF/CSV/XLSX export (II.A.15-18; II.D.12-13; III.M3.17-19, M4.12-13). | Basic local web views and JSON export exist. The build/audit documents do not evidence reminder delivery, a completed combined/advanced dashboard, or PDF/CSV/XLSX export. | **Feasible, with platform and reporting dependencies.** Decide schedules and thresholds only where approved; implement platform-permitted notifications and privacy controls. Specify report data and validate file contents and formats. Existing JSON export does not demonstrate the other formats or hosted analytics. |
| **Cross-platform quality and release** | Compatibility, accessibility, performance, reliability, security, maintainability, and flexibility outcomes; proposed test targets are to be verified in Milestone 4 (II.H; III.M4.1-20, M5.1-14). | Build status records local code checks and Chromium desktop/mobile-viewport E2E tests. It does not report native-device, hosted, RLS, synchronization, or formal usability evidence. | **Feasible as a staged validation effort; not yet demonstrated.** Select the device/browser matrix, define test data and conditions, reserve time for functional, security, accessibility, performance, and release tests. The charter's 2/5/10-second and 80% usability targets remain proposed, not achieved. |

`TRACK-002` spending summaries are included by Charter II.A.17, but their detailed behavior and implementation mapping remain unresolved in the requirements baseline. No calculation, formula, or issue mapping is assumed here.

## 4. Operational Feasibility

The charter describes a solo-developed academic project. One developer performs and coordinates project management, analysis, design, frontend and backend development, testing/QA, documentation, and finalization (Charter I and IV). The role table in Section IV names functions required by the work; it does not establish additional team members. The course adviser/instructor may provide guidance and review according to institutional requirements, but review availability or formal approval is not evidenced.

Operationally, a staged implementation is plausible because the repository already contains a local web prototype, deterministic rules, source documentation, and recorded tests. However, the current Next.js implementation cannot be treated as the final shared platform. Migration, hosted account/data security, offline synchronization, provider evaluation, native adaptation, testing, and documentation all compete for the same developer's time.

Practical implications:

- Keep work in reviewable increments and avoid implementing every platform and integration in parallel.
- Complete and review architecture, data ownership/RLS, offline, and provider designs before broad migration, consistent with the roadmap and Milestone 2 deliverables.
- Treat provider selection, credentials, terms, privacy, and service availability as external dependencies rather than assumed resources.
- Reserve explicit effort for test planning, cross-platform regression, security/accessibility checks, defect correction, and documentation; a feature is not release-ready merely because it works in the local browser.
- Do not assume stakeholder interviews, validated personas, a separate QA team, paid-service access, or guaranteed Android/iOS hardware. The reviewed materials do not establish these resources.

The scope is operationally manageable as an academic effort only through sequencing, evidence-based scope control, and milestone review. The evidence does not establish that the solo developer has completed or can parallelize all charter roles.

## 5. Schedule and Resource Feasibility

The charter explicitly states that there is **no fixed project deadline**. Start/end dates remain **TBD** and are to be set by the solo developer according to progress and academic requirements (Charter III, “Project Milestones” and “Milestone Schedule”). All five milestone schedules in the charter are TBD. No deadline is introduced by this assessment.

No project budget, confirmed paid-service allocation, committed provider agreement, guaranteed device access, or reserved external resource was verified in the reviewed materials. These are **not established facts**. The project depends on later confirming what testing devices, service tiers, and institutional review are actually available.

The charter and repository roadmap support this dependency-aware sequence, without assigning dates:

1. Complete requirements, feasibility, traceability, and scope review (Milestone 1).
2. Design and review architecture, data model/RLS, UI, provider integrations, and offline/conflict behavior before implementation (Milestone 2, deliverables 1-12).
3. Establish and validate the shared platform and backend foundation before migrating feature workflows (Milestone 3, especially tasks 1-4 and 23-24).
4. Port and verify local rules and core workflows, then integrate approved external services and offline synchronization.
5. Reserve a distinct testing and defect-correction phase against the selected device/browser matrix (Milestone 4).
6. Prepare production configuration, release builds, smoke tests, manuals, and final evidence (Milestone 5).

This sequence is a recommendation, not a dated commitment or approved staffing/resource plan. Time needed for architecture migration, provider decisions, data migration, native testing, and security validation is uncertain and should be re-estimated as evidence accumulates.

## 6. Assumptions

The charter copy reviewed does not contain a standalone assumptions register. The entries below distinguish charter-stated planning premises from analysis-derived working assumptions; they do not imply provider agreements, guaranteed access, formal approval, or user-research findings.

| ID | Assumption or planning premise | Basis and status | Validation or qualification |
|---|---|---|---|
| A-01 | External services may be used only if available under acceptable provider terms. | Charter I says providers are subject to their terms and availability; II.G marks providers selected, candidate, or TBD. This is conditional, not a confirmed agreement. | Verify availability, current terms, privacy, quotas, cost, and compatibility before selection or release. |
| A-02 | The charter-selected shared platform is the intended target, but reuse of local TypeScript logic is only a possibility. | Charter II.D and III.M3 select the shared mobile/web foundation; current `lib/skincare/` is TypeScript, while the repository is Next.js web-only. | Validate reuse and platform compatibility through architecture review and a small cross-platform proof of concept. Do not assume parity. |
| A-03 | Quality targets and device/browser conditions will be defined before claiming verification. | Charter II.H describes targets as proposed and ties them to agreed devices, browsers, datasets, and test conditions. | Select and document the matrix and conditions before Milestone 4 testing; the targets are not current results. |
| A-04 | Milestone timing is determined later by progress and academic requirements. | Charter III explicitly leaves milestone start/end dates TBD and sets them according to progress and academic requirements. | No fixed date or completion guarantee is inferred. |
| A-05 | The planned functions of project manager, analyst, designer, developers, QA, and documentation lead are performed within the solo project. | Charter I and IV identify one solo developer accountable for project activities; role titles describe work functions. | Do not treat the role table as additional staffing. Adviser review is conditional and not guaranteed. |
| A-06 | Physical device access, paid services, and external integration resources may need to be arranged. | No guaranteed device, budget, paid tier, or provider agreement is evidenced in the reviewed repository or charter. | Treat access as an unresolved dependency, not an available resource; record any limitation in the test plan. |

## 7. Constraints

| ID | Constraint | Source and application |
|---|---|---|
| C-01 | The intended delivery is Android, iOS, and web with one account and shared backend, using the charter-selected Expo/React Native/React Native Web/TypeScript baseline. | Charter I; II.D-E; III.M3.2 and M3.24. Current Next.js web implementation is not equivalent to this target. |
| C-02 | Supabase Auth, PostgreSQL, Storage, and RLS are selected. The `celestcare-dev` project and local public environment values are in use, with default Supabase email delivery for development. Production provisioning is deferred; Auth flows, production configuration, schema, RLS, Storage, and synchronization implementation remain pending. Private records must be restricted by backend authorization/RLS; client filtering alone is insufficient. | Charter II.E and II.G.1; II.H privacy/security; III.M2.2-4, M3.23, M4.3. |
| C-03 | CelestCare is an educational organizer, not a medical device or healthcare professional. It does not diagnose, treat, prescribe, perform clinical assessment, or guarantee safety or suitability. | Charter I; II.B; final “Project Safety and Educational Disclaimer”; `SAFETY_MODEL.md` and `KNOWN_LIMITATIONS.md`. |
| C-04 | Deterministic rules decide product eligibility and routine composition. AI may only explain information already evaluated and must not decide or override safety, eligibility, or rule-based routine decisions. | Charter II.A.7-11 and II.B.1-3; the repository requirements baseline's approved interpretation. |
| C-05 | Missing, incomplete, unverified, outdated, or conflicting ingredient information remains uncertain; conflicts are not silently combined, and an empty match is not a safety guarantee. | Charter II.A.10 and II.B.4-5; `SAFETY_MODEL.md`, `DATA_SOURCES.md`, and `KNOWN_LIMITATIONS.md`. |
| C-06 | Charter II.C.7 lists AI explanations and cloud synchronization as out of scope, conflicting with II.A.11, II.A.19, II.D, and II.F. Preserve the documented baseline interpretation: both are included **online** capabilities and unavailable offline; do not silently relabel them excluded. | Charter II.C.7 and II.A.11/19, II.D-F; `requirements-analysis.md` Sections 3 and 8. This remains a recorded charter wording conflict. |
| C-07 | Previously synchronized inventory, saved routines, and previously loaded journal entries must be available offline. Routine completion/skips and journal notes may be recorded offline and synchronized after reconnection. | Charter II.A.19 and II.F; `requirements-analysis.md` Section 3; `user-stories-use-cases-acceptance-criteria.md` AC-064-069. |
| C-08 | Weather updates, online ingredient lookups, AI explanations, and cloud synchronization require connectivity. | Charter II.F and the approved interpretation in `requirements-analysis.md`. |
| C-09 | No diagnosis, treatment, prescription, professional skin analysis, product-safety guarantee, photo-based diagnosis, e-commerce, payment processing, supplier transactions, or automatic purchasing is in scope. | Charter II.C.1-8; purchase/replenishment records and reminders do not authorize transactions. |
| C-10 | Open-Meteo is a candidate pending endpoint, terms, attribution, limits, and service validation. Gemini is a candidate only; OCR and product/ingredient information sources remain TBD. | Charter II.G and III.M2.10. Provider status must not be upgraded without review. |
| C-11 | No product-database lookup is evidenced in the current repository. Barcode detection does not identify a product; demo products are illustrative and no site scraping is performed. | `DATA_SOURCES.md`, `KNOWN_LIMITATIONS.md`, and `ProductEditor.tsx`. This is a current evidence limitation, not a new charter exclusion. |
| C-12 | `TRACK-002` spending summaries are included by Charter II.A.17, but calculation behavior and implementation issue mapping are unresolved. Do not invent formulas, aggregation rules, or an issue mapping. | `requirements-analysis.md` Sections 3, 5.2, and 10; `user-stories-use-cases-acceptance-criteria.md` Section 7. |
| C-13 | Performance and usability targets remain proposed until measured under approved conditions; no target is claimed as achieved. | Charter II.H; `BUILD_STATUS.md` does not report validated charter-wide performance or usability outcomes. |
| C-14 | The project is solo-developed and has no fixed deadline; milestone dates remain TBD. | Charter I, III, and IV. |

## 8. Risk Register

Ratings are **qualitative analysis**, not measured probabilities. “Likelihood” reflects how exposed the project appears from the current evidence; “impact” reflects the consequence if the risk occurs. Mitigations below are recommendations, not claims of completed work.

### R-01 — Migration to the shared Expo/React Native platform

- **Description and cause:** The charter requires Expo, React Native, React Native Web, and TypeScript for Android, iOS, and web; the repository is currently a Next.js browser application.
- **Potential impact:** Rework, incompatible browser-only APIs, loss of feature parity, and substantial delay to all downstream work.
- **Qualitative assessment:** **Likelihood: High** because migration is required and not started; **impact: High** because it affects the whole product foundation.
- **Mitigation/response:** Complete architecture and navigation design first; prototype representative shared UI and native APIs; port incrementally with behavior tests before broad migration.
- **Review trigger:** The proof of concept cannot share critical code, browser-only APIs dominate a target workflow, or feature parity requires repeated redesign.
- **Evidence:** Charter II.D and III.M2.1-12/M3.1-2/M3.24; `package.json`, `next.config.ts`, `app/`, and the roadmap.

### R-02 — Solo-developer workload and sequencing

- **Description and cause:** One developer is responsible for analysis, design, frontend, backend, testing, QA, documentation, and finalization.
- **Potential impact:** Context switching, incomplete integration, reduced review depth, and testing/documentation being squeezed by feature work.
- **Qualitative assessment:** **Likelihood: High** because all functions are assigned to one person; **impact: High** because the scope spans three platforms and several integrations.
- **Mitigation/response:** Work in dependency order, limit parallel work, keep milestones reviewable, and explicitly reserve effort for integration, testing, defects, and documentation.
- **Review trigger:** Design decisions are deferred into implementation, several unfinished foundations accumulate, or verification/documentation is repeatedly postponed.
- **Evidence:** Charter I and IV; Charter III Milestones 1-5; current multi-platform scope in II.A and II.D.

### R-03 — Supabase configuration, authorization, RLS, storage, and backend integration

- **Description and cause:** The `celestcare-dev` project and local public environment values are in use, but hosted Auth flows, schema, RLS, and Storage are not implemented; current application data remains browser-local.
- **Potential impact:** Cross-account data exposure, incorrect ownership, failed account lifecycle, unsafe photo access, or migration rework.
- **Qualitative assessment:** **Likelihood: Medium** because the selected platform is established but implementation is absent; **impact: High** because private records and account security are involved.
- **Mitigation/response:** Design ownership/schema and storage paths before implementation; test backend authorization and RLS for both allowed and denied access; keep secrets server-side; validate migrations and deletion behavior.
- **Review trigger:** A table or file lacks an owner policy, a client query relies on filtering for privacy, or an authorization test crosses account boundaries.
- **Evidence:** Charter II.E, II.G.1, II.H, III.M2.2-4/M3.23/M4.3; README; requirements baseline `SEC-001`/`NFR-SE1`.

### R-04 — Offline data integrity and conflict handling

- **Description and cause:** Local IndexedDB exists, but durable queues, reconnection synchronization, retry/failure states, and same-field conflict handling are not implemented.
- **Potential impact:** Lost, duplicated, stale, or silently overwritten records; inconsistent data across devices; failure of charter-approved offline workflows.
- **Qualitative assessment:** **Likelihood: High** because the feature is unimplemented and involves concurrent state; **impact: High** because data integrity and reliability are core requirements.
- **Mitigation/response:** Design queue acknowledgement, retries, idempotency, mergeable fields, same-field user choice, and recovery before implementation; exercise network interruption and concurrent edits in tests.
- **Review trigger:** Reconnection causes duplicate/lost updates, queue outcomes are unclear, or a conflict is resolved without the user's approved choice.
- **Evidence:** Charter II.F and III.M2.11/M3.20-21/M4.14; `lib/persistence/db.ts`; README; `SYNC-001`, `OFFLINE-001`, and `NFR-RE1`.

### R-05 — Privacy of records, photos, location, and external-service data

- **Description and cause:** Allergies, journal notes, photos, account records, and optional location are sensitive; future hosted storage and external integrations introduce new data flows.
- **Potential impact:** Unauthorized disclosure, excessive sharing with a provider, user harm, or loss of trust.
- **Qualitative assessment:** **Likelihood: Medium** because the current app is local but planned cloud and integrations expand exposure; **impact: High** because the data is personal and health-related.
- **Mitigation/response:** Minimize data sent, explain optional permissions, use owner-level backend controls, review provider terms and retention/data-use policies, and test photo/API access before release.
- **Review trigger:** A provider request includes identifiable journal/allergy/photo data, an integration changes its terms, or access-control behavior cannot be demonstrated.
- **Evidence:** Charter II.E, II.G, II.H; README; `SkinJournal.tsx`; `KNOWN_LIMITATIONS.md`; `SEC-001`/`NFR-SE1`.

### R-06 — AI provider, cost, privacy, and grounding

- **Description and cause:** Gemini is only a candidate; the model/tier, privacy terms, cost, availability, and output quality require review. Grounding and online behavior must remain within safety boundaries.
- **Potential impact:** Unapproved personal-data processing, unexpected service cost, inaccurate or unsupported explanations, or AI appearing to override deterministic safety decisions.
- **Qualitative assessment:** **Likelihood: Medium** because provider choices and privacy review remain open; **impact: High** because unsafe or misleading health-related claims could be misunderstood.
- **Mitigation/response:** Compare providers/tiers against cost and data-use terms; do not send data to a tier that may use submitted content to improve provider products; keep keys server-side; ground and validate outputs; test refusal, failure, and uncertainty cases.
- **Review trigger:** Terms, pricing, model availability, or output behavior changes; explanations introduce unsupported facts or contradict an evaluated rule.
- **Evidence:** Charter II.B, II.G.3 and the AI provider note, III.M3.12/M4.9; `SAFETY_MODEL.md`; current `lib/skincare/explanations.ts` contains local safeguards but no external provider integration.

### R-07 — OCR selection, accuracy, and user review

- **Description and cause:** OCR provider/approach is TBD, no OCR engine exists, and label text may be missed or misread.
- **Potential impact:** Incorrect ingredient data could affect allergy checks, routine eligibility, or the user's understanding of a product.
- **Qualitative assessment:** **Likelihood: High** because extraction is unimplemented and label quality varies; **impact: High** because ingredient errors can affect safety-related decisions.
- **Mitigation/response:** Compare extraction options and privacy/cost terms; measure ingredient-level errors on representative labels; keep output unconfirmed and require user correction/confirmation before use.
- **Review trigger:** Extraction omits, substitutes, or reorders important label text, confidence is unclear, or unconfirmed output enters safety logic.
- **Evidence:** Charter II.A.3, II.B.4, II.D.6, II.G.4, III.M3.6/M4.4; `KNOWN_LIMITATIONS.md`; `ProductEditor.tsx` stores photos but performs no OCR.

### R-08 — Ingredient/product data completeness, reliability, and access terms

- **Description and cause:** There is no product-database lookup; specific information sources and access terms are TBD, while ingredient lists can be incomplete, outdated, unverified, or conflicting.
- **Potential impact:** False confidence, missed matches, misleading reports, or unsupported routine decisions.
- **Qualitative assessment:** **Likelihood: High** because source coverage is unresolved; **impact: High** because safety logic depends on the quality and provenance of recorded data.
- **Mitigation/response:** Preserve provenance, completeness, verification, and review dates; make unknown states visible; avoid scraping or unlicensed reuse; keep demo data explicitly illustrative.
- **Review trigger:** A source cannot be traced, conflicting lists are combined, a demo record is presented as commercial data, or an empty result is interpreted as safety.
- **Evidence:** Charter II.A.10 and II.B.4-5; `DATA_SOURCES.md`, `SAFETY_MODEL.md`, and `KNOWN_LIMITATIONS.md`; `INV-003`/`SAFETY-002`.

### R-09 — Open-Meteo terms, attribution, limits, outages, and stale data

- **Description and cause:** Open-Meteo is a candidate pending validation; availability, limits, commercial terms, and data freshness can change.
- **Potential impact:** Loss of weather context, non-compliant use, or stale data being mistaken for current conditions.
- **Qualitative assessment:** **Likelihood: Medium** because external-service availability and terms are outside project control; **impact: Medium** because weather is contextual, not the sole safety decision input.
- **Mitigation/response:** Verify endpoints, terms, attribution, and limits before release; communicate missing/stale data and use baseline context; test outage and stale-cache behavior without claiming a live update.
- **Review trigger:** Terms or quotas change, service calls fail, cache age exceeds the documented threshold, or stale values appear current.
- **Evidence:** Charter II.A.12, II.G.2, III.M3.13/M4.10; `DATA_SOURCES.md`, README, `KNOWN_LIMITATIONS.md`; `lib/weather/open-meteo.ts`. The recorded live observation is dated 2026-10-19.

### R-10 — Cross-platform compatibility and physical-device access

- **Description and cause:** The selected Android/iOS/browser matrix is not specified; the repository's E2E evidence is Chromium browser testing, not native-device testing. Physical device access is not confirmed.
- **Potential impact:** Platform-specific permission, camera, layout, storage, notification, or build failures may remain undetected.
- **Qualitative assessment:** **Likelihood: High** because native platforms are not implemented or validated; **impact: High** because they are part of the target product.
- **Mitigation/response:** Select supported versions and browsers; plan native device/emulator testing where available; record unavailable hardware as a limitation rather than claiming coverage.
- **Review trigger:** Camera/location/notification flows differ by platform, a native build fails, or the test matrix lacks any required target.
- **Evidence:** Charter II.D, II.H, III.M4.15-16 and M5.3-4; `BUILD_STATUS.md` records Chromium desktop/mobile-viewport tests only; `NFR-CO1`.

### R-11 — Misunderstanding educational or safety information

- **Description and cause:** Users may interpret a routine, compatibility label, absence of an allergy match, weather context, or AI explanation as a medical or universal safety judgment.
- **Potential impact:** Users may make health decisions based on unsupported certainty or delay qualified care.
- **Qualitative assessment:** **Likelihood: Medium** because the product handles skincare information; **impact: High** because misunderstanding can affect personal health decisions.
- **Mitigation/response:** Preserve educational disclaimers, source and uncertainty context, deterministic eligibility, explicit limits, emergency/professional-care guidance, and non-guarantee language across platforms. Validate copy and grounding; never let AI override a blocked decision.
- **Review trigger:** A screen or report implies diagnosis, treatment, universal safety, or certainty from missing data; users could mistake an explanation for a medical assessment.
- **Evidence:** Charter I, II.B, II.C.1-3 and final safety disclaimer; `SAFETY_MODEL.md`, `KNOWN_LIMITATIONS.md`, and `user-stories-use-cases-acceptance-criteria.md`.

### R-12 — Gap between local prototype evidence and hosted/mobile acceptance

- **Description and cause:** Existing tests exercise local web behavior and do not cover the planned hosted backend, native builds, full synchronization, external AI/OCR, or all quality targets.
- **Potential impact:** Release readiness may be overstated; cross-account, data-loss, compatibility, or provider defects could escape.
- **Qualitative assessment:** **Likelihood: High** because the charter adds capabilities beyond the tested local prototype; **impact: High** because Milestone 4 and release depend on evidence across those capabilities.
- **Mitigation/response:** Maintain separate test plans and results for local, hosted, native, provider, offline, security, accessibility, and performance behavior; do not count roadmap/test issues as completed evidence.
- **Review trigger:** A local passing test is used to claim hosted/mobile acceptance, or a required test has no recorded execution/result.
- **Evidence:** Charter III.M4.1-20 and M5.6; `BUILD_STATUS.md`; `requirements-analysis.md` evidence/status conventions; `NFR-FS1`, `NFR-RE1`, and `NFR-SE1`.

### R-13 — Schedule and resource uncertainty

- **Description and cause:** The charter has no fixed deadline; dates are TBD. No budget or guaranteed access to devices/paid services was verified, and one developer performs all work.
- **Potential impact:** Academic review windows, test access, or provider prerequisites may not align with the work sequence; scope may be incomplete at a later course milestone.
- **Qualitative assessment:** **Likelihood: Medium** because timing/resources are intentionally undecided; **impact: High** if required validation or deployment resources are unavailable when needed.
- **Mitigation/response:** Re-estimate after architecture and provider decisions; set milestone dates according to actual progress and academic requirements; identify device/service access early and reduce or defer only through approved scope decisions.
- **Review trigger:** A course requirement or external dependency receives a date, device or service access is unavailable, or design/migration takes materially more effort than planned.
- **Evidence:** Charter III (no fixed deadline; all milestone dates TBD), IV; Charter I provider availability caveat; no budget or access commitment found in reviewed materials.

### R-14 — Scope drift around `TRACK-002` spending summaries

- **Description and cause:** Spending summaries are included in Charter II.A.17, but calculation basis and implementation issue mapping are unresolved.
- **Potential impact:** Unapproved formulas, report fields, or issue mappings could create incorrect expectations and expand scope.
- **Qualitative assessment:** **Likelihood: Medium** because the requirement exists but its behavior is undecided; **impact: Medium** because it affects traceability and report acceptance.
- **Mitigation/response:** Keep the requirement provisional and decision-gated; obtain approval for calculation basis, included records, periods, and currency handling before specifying numerical behavior or mapping an implementation issue.
- **Review trigger:** A feature or test proposes a formula, spending period, aggregation, or issue mapping without approval.
- **Evidence:** Charter II.A.17; `requirements-analysis.md` Sections 3, 5.2, and 10; `user-stories-use-cases-acceptance-criteria.md` AC-052-054 and Section 7.

## 9. Technology and External-Service Decision Register

| Technology/service | Decision state | Evidence and next validation |
|---|---|---|
| Expo / React Native / React Native Web / TypeScript | **Charter-selected implementation baseline; migration not completed.** | The current repository is Next.js web-only. Complete architecture design and validate a shared-platform proof of concept before migrating features (Charter II.D; III.M2 and M3.1-2). |
| Supabase / PostgreSQL / Auth / Storage / RLS | **Charter-selected; local development values configured, application integration and hosted implementation pending.** | Local development uses `celestcare-dev`; the production project is deferred. README says cloud sync is disabled. Design schema, ownership, RLS, storage, auth, and tests before production configuration (Charter II.E, II.G.1; III.M2.2-4). |
| Open-Meteo | **Candidate pending validation.** | Validate endpoints, attribution, limits, current terms, stale-data fallback, and permitted use. Repository integration evidence is local web only; last recorded live observation is dated 2026-10-19. |
| Google Gemini API | **Candidate; final model/tier and privacy review pending.** | Gemini 2.5 Flash-Lite is an initial candidate to evaluate, not a final selection. Recheck price, availability, terms, data-use/privacy settings, quotas, grounding, and output quality. |
| OCR / label extraction | **TBD.** | Provider and implementation approach remain undecided; compare accuracy, privacy, cost, terms, and platform compatibility. User confirmation of extracted text is required before saving it as verified data. |
| Product/ingredient data sources | **TBD.** | No product-database lookup exists in the repository. Identify specific sources and access terms before integrating or claiming catalog coverage. |

The charter allows provider, model-version, and paid-tier changes when testing, privacy, cost, or compatibility review identifies a more appropriate option (II.G and the provider note). This permits later evidence-based change; it does not make any candidate or TBD service an approved final decision.

## 10. Unresolved Decisions and Required Follow-up

| Decision or evidence gap | Required follow-up | Trace |
|---|---|---|
| Shared-platform architecture and migration boundary | Complete and review the architecture, data model, UI/navigation, and integration design; validate shared React Native/web feasibility before porting all workflows. | Charter III.M2.1-12; roadmap foundation stage. |
| Supabase schema, authentication, RLS, storage, and deployment configuration | Define ownership and policies, secrets handling, migration, photo access, and authorization tests before hosted data is treated as available. | Charter II.E, II.G.1; III.M2.2-4, M3.3-4/M3.23, M4.3, M5.1. |
| Offline queue, retry, merge, and conflict behavior | Specify and test supported record types, queue state, idempotency, reconnection, and same-field user choice. | Charter II.F; III.M2.11, M3.20-21, M4.14. |
| AI provider/model/tier, privacy, cost, and grounding | Complete a provider comparison and privacy review; approve the provider only after tested grounding, limits, and online-only behavior. | Charter II.B, II.G.3; III.M3.12, M4.9. |
| OCR provider and extraction accuracy | Select an approach only after review; define representative accuracy tests and retain mandatory user review. | Charter II.A.3, II.D.6, II.G.4; III.M3.6, M4.4. |
| Product/ingredient sources and access terms | Identify permitted sources and provenance/update practices. Preserve unknown or conflicting data where no reliable source is available. | Charter II.A.10, II.B.4-5, II.G.5; `DATA_SOURCES.md`. |
| Weather-provider terms and service validation | Recheck endpoint, attribution, limits, applicable commercial terms, outages, and stale fallback before release. | Charter II.G.2; III.M3.13/M4.10; `DATA_SOURCES.md`. |
| Supported device/browser matrix and access to test resources | Select versions/widths and document which devices, emulators, browsers, services, and test datasets are actually available. | Charter II.H; III.M4.15-16; `NFR-CO1`. |
| Milestone dates, budget, and service/device resources | Set dates according to progress and academic requirements; record any available budget or access rather than assuming it. | Charter III and IV. No fixed deadline or confirmed budget/access is evidenced. |
| `TRACK-002` calculation basis and issue mapping | Obtain approval before choosing included records, periods, currency handling, formulas, or implementation mapping. | Charter II.A.17; `requirements-analysis.md` Section 5.2; story document Section 7. |
| Charter II.C.7 wording conflict | Preserve the approved interpretation that AI explanations and cloud synchronization are included online and unavailable offline; reconcile wording in a later charter revision without changing scope by implication. | Charter II.C.7 versus II.A.11/19, II.D-F; `requirements-analysis.md` Sections 3 and 8. |
| Formal academic approval and user-research evidence | Record review or research only if it actually occurs; none is claimed by this assessment. | Charter I and IV; `user-stories-use-cases-acceptance-criteria.md` Sections 2 and 7. |

## 11. Overall Feasibility Assessment

CelestCare is **technically feasible as a staged academic development effort**, given the established target technologies, a local web prototype, and existing deterministic rule, weather-parsing, persistence, and test foundations. This is a qualified assessment of feasibility, not a claim that the full charter scope is complete or that delivery by a particular date is assured.

The current implementation does **not** demonstrate the full charter baseline. The shared Expo/React Native migration, Supabase authentication and RLS, hosted storage, cross-device synchronization, offline conflict handling, AI/OCR provider decisions, reminders, expanded reporting, and native Android/iOS compatibility are substantial remaining work. Local IndexedDB behavior and existing Chromium checks cannot substitute for hosted, mobile, security, synchronization, or release acceptance evidence.

Operational and schedule feasibility depend on sequencing the work for one developer, completing architecture and provider decisions before broad implementation, confirming actual service/device access, and reserving effort for Milestone 4 testing and Milestone 5 release evidence. No fixed deadline, budget, provider agreement, or guaranteed external resource is established in the reviewed sources. The appropriate conclusion is therefore **feasible with significant dependencies and validation still outstanding**, not “fully feasible” or “all requirements will be completed.”
