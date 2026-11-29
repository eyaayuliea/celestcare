# CelestCare Requirements Traceability

The GitHub Issue column contains placeholder backlog IDs or `Pending issue creation`; no GitHub issue numbers are claimed.

| Requirement ID | Charter requirement | Existing implementation | Status | Remaining work | GitHub issue |
|---|---|---|---|---|---|
| AUTH-001 | Register and sign in with one account | Not hosted in the current app | NOT IMPLEMENTED | Account, session, and password workflows | Manual backlog |
| AUTH-002 | Google sign-in and verification/reset flows | Not implemented | NOT IMPLEMENTED | Provider integration and tests | Manual backlog |
| PROFILE-001 | Profile, preferences, privacy, and account management | Local profile/onboarding exists | PARTIALLY IMPLEMENTED | Hosted profile and account controls | Manual backlog |
| ACCOUNT-001 | Change password, manage uploaded photos, delete individual records, permanently delete account with confirmation, and sign out | Local deletion/export and sign-out behavior is incomplete or absent | NOT IMPLEMENTED for hosted account lifecycle | Hosted account lifecycle and photo/record deletion controls | [F1.1], [F1.2] |
| INV-001 | Product CRUD and categories | Shelf add/edit/detail flows | FULLY IMPLEMENTED for web/local data | Cross-platform and hosted inventory | Manual backlog |
| INV-002 | Label photo and reviewed text extraction | Label photo/upload not implemented | NOT IMPLEMENTED | OCR provider and review workflow | Manual backlog |
| INV-003 | Ingredient provenance/completeness/verification | Stored ingredient records and normalization | PARTIALLY IMPLEMENTED | Metadata and source verification UI | Manual backlog |
| INV-004 | Expiration, PAO, quantity, and states | Implemented in product models/UI | NEEDS TESTING | Cross-platform and hosted persistence tests | Manual backlog |
| SAFETY-001 | Recorded allergy and ingredient conflicts | Deterministic allergy and compatibility rules | FULLY IMPLEMENTED / NEEDS CROSS-PLATFORM TESTING | Integration with hosted data and mobile UI | Manual backlog |
| SAFETY-002 | Incomplete information is never inferred safe | Unknown and incomplete states in safety model | FULLY IMPLEMENTED | Preserve across provider and mobile flows | Manual backlog |
| ROUTINE-001 | Rule-based short AM/PM routines | Routine optimizer implemented | NEEDS TESTING | Hosted account/platform integration | Manual backlog |
| ROUTINE-002 | Activity context and customization | Routine studio and goal contexts exist | PARTIALLY IMPLEMENTED | Hosted preferences and restore-default parity | Manual backlog |
| AI-001 | AI explains only validated/retrieved information | Explanation and source-validation logic exists | NEEDS IMPROVEMENT | Approved provider, privacy validation, and grounding tests | Manual backlog |
| WEATHER-001 | Weather context and manual city selection | Open-Meteo, cache, geolocation, and city search | NEEDS TESTING | Live mobile/browser integration and outage tests | Manual backlog |
| JOURNAL-001 | Journal observations and optional photos | Local journal UI/persistence | PARTIALLY IMPLEMENTED | Photo storage and synchronization | Manual backlog |
| ADHERENCE-001 | Completion, skipped steps, and history | Local adherence/routine state | PARTIALLY IMPLEMENTED | Long-term history and reports | Manual backlog |
| TRACK-001 | Confirmed use, quantity, purchase, replenishment | Product state and quantity fields exist | PARTIALLY IMPLEMENTED | Confirmed-use/replenishment workflow | Manual backlog |
| DASH-001 | Today AM/PM routines, activity context, progress, inventory summary, expiry alerts, warnings, recent journal, and weekly adherence summary | Separate local screens exist, but no combined charter dashboard is verified | PARTIALLY IMPLEMENTED | Hosted cross-platform dashboard integration | [F6.4] |
| NOTIFY-001 | In-app and supported platform notifications | Not implemented | NOT IMPLEMENTED | Notification design, preferences, and platform support | Manual backlog |
| WEB-001 | Web analytics, reports, filters, and exports | Basic web views and JSON export | NOT IMPLEMENTED for advanced scope | Analytics, filtering, PDF/CSV/XLSX reports | Manual backlog |
| OFFLINE-001 | View synchronized inventory, saved AM/PM routines, and loaded journal entries offline; record routine completion/skips and journal notes | IndexedDB local data exists | NEEDS TESTING | Hosted sync cache and mobile parity for [F9.1]; verify with [TEST-2] | [F9.1], [TEST-2] |
| SYNC-001 | Automatically sync queued supported entries on reconnection; pending/synchronized/retry/failure states; independent merge; same-field user resolution | Not implemented | NOT IMPLEMENTED | Backend queue, reconnection sync, conflict resolution, and interruption tests | [F9.2], [TEST-2] |
| THEME-001 | Light, dark, and system themes persist | Theme toggle exists | NEEDS TESTING | Verify system mode and persistence | Manual backlog |
| SEC-001 | RLS/private records/authorization | No hosted backend or RLS implementation | NOT IMPLEMENTED | Supabase RLS and cross-account tests | Manual backlog |
| SEC-002 | Secrets excluded from client code | Environment template exists; no secrets detected | NEEDS TESTING | Secret scanning and deployment review | Manual backlog |
| NFR-FS1 | Core functional acceptance tests pass | Unit and demo E2E coverage exists | NEEDS TESTING | Hosted workflows and full traceability suite | Manual backlog |
| NFR-PE1 | 2/5/10-second performance targets | No performance evidence | NEEDS TESTING | Device, dataset, network, and timed tests | Manual backlog |
| NFR-CO1 | Supported Android/iOS versions and major browsers | Web only; responsive Next.js UI | NOT IMPLEMENTED | Native/mobile parity and browser matrix | Manual backlog |
| NFR-IC1 | 80% core-task usability and accessible UI | No formal usability study | NEEDS TESTING | Usability and accessibility evaluation | Manual backlog |
| NFR-RE1 | No critical data-loss or cross-account defects | IndexedDB and unit/persistence tests | NEEDS TESTING | Offline recovery and synchronization tests | Manual backlog |
| NFR-SE1 | RLS, security, secret, confirmation controls | No hosted backend/RLS | NOT IMPLEMENTED | Backend authorization and security test plan | Manual backlog |
| NFR-MA1 | Modular code, docs, setup, and business rules | Modular app and safety docs exist | NEEDS IMPROVEMENT | Architecture and setup documentation | Manual backlog |
| NFR-FL1 | Android, iOS, web, themes | Web implementation only | NOT IMPLEMENTED | Expo/React Native/Web shared implementation | Manual backlog |
| M1-001 | Requirements Analysis deliverables: background, purpose, scope, users, functional/non-functional requirements, stories, acceptance criteria, use cases, feasibility, risks, assumptions, technologies | Planning documents cover part of the milestone but the charter deliverables are not consolidated as backlog artifacts | NEEDS DOCUMENTATION | Complete [F12.1] and its requirements tasks | [F12.1], [T12.1], [T12.2] |
| M2-001 | System Design deliverables: architecture, ERD, database, Supabase/Auth/RLS, flowcharts, wireframes, Figma, design system, navigation, integration, offline/conflict design, technical design review | Project planning includes some design descriptions but charter artifacts are not all present | NEEDS DOCUMENTATION | Complete architecture, database, UI/UX, integration, and offline design under [E12] | [F12.2], [F12.3], [T12.3], [T12.4], [T12.5], [T12.6], [T12.7] |
| PLATFORM-001 | Expo, React Native Android/iOS, React Native Web, TypeScript, and shared application structure | Existing application is Next.js web; no Expo/RN foundation found in the repository | NOT IMPLEMENTED | Establish the remaining charter-approved shared foundation without replacing the existing web implementation | [T11.0] |
