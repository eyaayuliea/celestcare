# Final Validated CelestCare Publication Backlog

## Validation result

- Existing GitHub issues: 0 open and 0 closed, as confirmed by the GitHub issue read check.
- Existing labels: use only `epic`, `feature`, `task`, `bug`, `enhancement`, `testing`, `documentation`, `frontend`, `backend`, `integration`, `database`, `mobile`, `web`, `accessibility`, `priority: high`, `priority: medium`, and `priority: low`.
- Existing milestones: `Requirements`, `System Design`, `Development`, `Testing`, and `Deployment`.
- No verified bug issues are included.
- Fully implemented local web functionality is not proposed as a feature unless hosted or cross-platform work remains.
- Every issue below has a requirement ID, a parent epic, dependencies, and objective acceptance criteria.
- No issue is created or published by this document.

## Exact issue count

| Category | Count |
|---|---:|
| Epic | 11 |
| Feature | 21 |
| Task | 16 |
| Bug | 0 |
| Testing | 5 |
| Documentation | 3 |
| Deployment | 4 |
| **Total** | **60** |

## Second-pass corrections

- Authentication is sequenced as: T1.1 design/configuration, F1.1 hosted implementation, T1.2 authentication UI, then authentication integration testing.
- The circular dependency from T1.1 to F1.1 was removed.
- Offline work now explicitly covers synchronized inventory, saved AM/PM routines, loaded journal entries, offline completion/skips, journal note creation, automatic reconnection synchronization, visible queue states, independent merge, and same-field user resolution.
- Weather updates, online ingredient lookups, AI explanations, and cloud synchronization are identified as unavailable offline.
- Unsupported labels such as `offline`, `performance`, and `security` were removed; all labels in this document use the repository-approved list.
- No verified bug issue is included.

## Creation order

1. Epic 1
2. Epic 2
3. Epic 3
4. Epic 4
5. Epic 5
6. Epic 6
7. Epic 7
8. Epic 8
9. Epic 9
10. Epic 10
11. Epic 11
12. Features and tasks beneath each epic
13. Testing issues
14. Documentation issues
15. Deployment issues

## Epic 1 — Foundation, Accounts, and Profiles

### E1
**Exact title:** `[Epic] Foundation, accounts, and profiles`

**Description:** Establish the shared backend, authentication, profile, privacy, and account-management foundation required for Android, iOS, and web.

- **Issue type:** Epic
- **Labels:** `epic`, `backend`, `integration`, `database`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** AUTH-001, AUTH-002, PROFILE-001, SEC-001, NFR-SE1
- **Parent epic:** None
- **Dependencies:** Approved charter and Supabase configuration design
- **Acceptance criteria:**
  - [ ] The architecture supports one account across approved platforms.
  - [ ] Authenticated data is isolated by user.
  - [ ] Profile and privacy operations are implemented and tested.
  - [ ] No private secrets are exposed in client code.

### F1.1
**Exact title:** `[Feature] Implement shared account authentication`

**Description:** Implement registration, login, verification, password reset, Google sign-in, session handling, and logout for the hosted application.

- **Issue type:** Feature
- **Labels:** `feature`, `backend`, `integration`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** AUTH-001, AUTH-002
- **Parent epic:** E1
- **Dependencies:** T1.1
- **Acceptance criteria:**
  - [ ] Users can register and sign in with one account.
  - [ ] Email verification and password reset produce documented success and failure states.
  - [ ] Google sign-in follows the same account identity rules.
  - [ ] Session expiration and logout prevent further access to private records.
  - [ ] Registration, login, reset, and Google flows pass automated integration tests.

### T1.1
**Exact title:** `[Task] Design and configure Supabase authentication`

**Description:** Design the authentication sequence and configure the approved hosted authentication provider, session lifecycle, redirect behavior, and environment variables before hosted auth implementation begins.

- **Issue type:** Task
- **Labels:** `task`, `backend`, `integration`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** AUTH-001, AUTH-002
- **Parent epic:** E1
- **Dependencies:** E1
- **Acceptance criteria:**
  - [ ] Supabase Auth configuration is documented before implementation.
  - [ ] Development and production configuration uses separate environment values.
  - [ ] Session refresh and logout behavior are verified.
  - [ ] Provider configuration contains no committed secrets.

### T1.2
**Exact title:** `[Task] Implement hosted authentication screens`

**Description:** Build registration, login, verification, password reset, Google sign-in, and logout UI for shared mobile and web presentation.

- **Issue type:** Task
- **Labels:** `task`, `frontend`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** AUTH-001, AUTH-002
- **Parent epic:** E1
- **Dependencies:** F1.1
- **Acceptance criteria:**
  - [ ] Every authentication state has readable labels and error handling.
  - [ ] Success and failure states do not expose sensitive details.
  - [ ] Component tests cover validation and provider errors.

### F1.2
**Exact title:** `[Feature] Implement hosted profiles and privacy controls`

**Description:** Replace local-only profile behavior with hosted profile preferences, privacy controls, account management, export, and deletion.

- **Issue type:** Feature
- **Labels:** `feature`, `backend`, `frontend`, `database`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** PROFILE-001, SEC-001, SEC-002
- **Parent epic:** E1
- **Dependencies:** F1.1
- **Acceptance criteria:**
  - [ ] Each account can read and update only its own profile.
  - [ ] Preferences persist across approved platforms.
  - [ ] Sensitive account deletion and export actions require confirmation.
  - [ ] Private profile fields are covered by RLS tests.
  - [ ] Password changes and sign-out invalidate or replace the active session appropriately.
  - [ ] Individual records and uploaded photos can be deleted according to documented retention behavior.

### T1.3
**Exact title:** `[Task] Create profile database schema and RLS policies`

**Description:** Define and implement hosted profile, preference, and privacy storage with row-level security.

- **Issue type:** Task
- **Labels:** `task`, `backend`, `database`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** PROFILE-001, SEC-001
- **Parent epic:** E1
- **Dependencies:** F1.1
- **Acceptance criteria:**
  - [ ] Database migrations preserve the approved profile fields.
  - [ ] Direct cross-account queries return no private profile records.
  - [ ] Policy tests are repeatable in the test environment.

## Epic 2 — Product Inventory

### E2
**Exact title:** `[Epic] Cross-platform product inventory`

**Description:** Complete hosted, cross-platform product inventory, ingredient metadata, label review, and inventory state management.

- **Issue type:** Epic
- **Labels:** `epic`, `frontend`, `backend`, `database`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** INV-001, INV-002, INV-003, INV-004, TRACK-001
- **Parent epic:** None
- **Dependencies:** E1
- **Acceptance criteria:**
  - [ ] Inventory changes synchronize between approved platforms.
  - [ ] Reviewed ingredient metadata is preserved.
  - [ ] Expiration, PAO, quantity, and status states remain consistent.
  - [ ] Hosted and cross-platform tests pass.

### F2.1
**Exact title:** `[Feature] Synchronize hosted product inventory and categories`

**Description:** Implement the hosted product model and cross-platform CRUD parity for existing local inventory concepts and approved custom/predefined categories.

- **Issue type:** Feature
- **Labels:** `feature`, `backend`, `frontend`, `database`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** INV-001
- **Parent epic:** E2
- **Dependencies:** E1
- **Acceptance criteria:**
  - [ ] Authorized users can create, read, update, and delete only their own products.
  - [ ] Predefined and custom categories match approved inventory behavior.
  - [ ] A product created on one platform is available on another approved platform.
  - [ ] CRUD integration tests cover validation and authorization.
  - [ ] Brand, name, category, image, quantity, unit, purchase date, price, seller, and PAO fields are retained when entered.

### T2.1
**Exact title:** `[Task] Implement hosted inventory schema and repository`

**Description:** Create hosted product, category, and inventory repository operations with validation and RLS.

- **Issue type:** Task
- **Labels:** `task`, `backend`, `database`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** INV-001
- **Parent epic:** E2
- **Dependencies:** F2.1
- **Acceptance criteria:**
  - [ ] The schema preserves product, category, quantity, and status fields.
  - [ ] Repository operations reject invalid or unauthorized records.
  - [ ] Cross-account reads and writes are blocked.

### F2.2
**Exact title:** `[Feature] Implement reviewed label-photo text extraction`

**Description:** Implement label-photo capture/upload and a user-reviewed text-extraction workflow. Extracted text must not automatically establish ingredient safety or completeness.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `backend`, `integration`, `mobile`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** INV-002, SAFETY-002
- **Parent epic:** E2
- **Dependencies:** F2.1
- **Acceptance criteria:**
  - [ ] The user can attach a label photo and review extracted text.
  - [ ] Unconfirmed text is marked unverified.
  - [ ] The user must confirm ingredient text before it changes the product record.
  - [ ] Extraction failures remain usable and do not imply safe ingredients.
  - [ ] OCR integration tests cover success, partial text, and failure.

### T2.2
**Exact title:** `[Task] Build label-photo capture and review UI`

**Description:** Build the platform-specific photo workflow and confirmation UI, including clear unverified-text messaging.

- **Issue type:** Task
- **Labels:** `task`, `frontend`, `mobile`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** INV-002
- **Parent epic:** E2
- **Dependencies:** F2.2
- **Acceptance criteria:**
  - [ ] Camera/gallery availability and denied permissions have visible states.
  - [ ] Extracted text cannot be stored as confirmed without explicit user review.
  - [ ] Component tests cover confirmation and cancellation.

### F2.3
**Exact title:** `[Feature] Add ingredient provenance and completeness metadata`

**Description:** Record ingredient provenance, completeness, verification source, and update history for products.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `backend`, `database`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** INV-003
- **Parent epic:** E2
- **Dependencies:** F2.1
- **Acceptance criteria:**
  - [ ] Each ingredient record identifies source and verification status.
  - [ ] Missing, incomplete, and unconfirmed lists remain visibly distinct.
  - [ ] No verified or safe status is inferred from an incomplete list.
  - [ ] Source metadata is visible from the product and ingredient views.
  - [ ] Conflicting ingredient lists remain separate and are not silently combined.

### F2.4
**Exact title:** `[Feature] Add expiration, PAO, quantity, and replenishment tracking`

**Description:** Complete hosted expiration, PAO, quantity, low-stock, finished/discarded, confirmed-use, purchase, and replenishment workflows.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `backend`, `database`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** INV-004, TRACK-001, NOTIFY-001
- **Parent epic:** E2
- **Dependencies:** F2.1
- **Acceptance criteria:**
  - [ ] Expiration and PAO calculations use stored dates and show no invented dates.
  - [ ] Quantity updates require confirmation.
  - [ ] Low-stock, finished, and discarded states are available and filterable.
  - [ ] Replenishment reminders use a selected, stored preference.

### T2.3
**Exact title:** `[Task] Verify inventory warning thresholds`

**Description:** Create cross-platform tests for expiration, PAO, quantity, low-stock, and replenishment warning thresholds.

- **Issue type:** Task
- **Labels:** `task`, `testing`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Testing`
- **Priority:** Medium
- **Requirement IDs:** INV-004, TRACK-001
- **Parent epic:** E2
- **Dependencies:** F2.4
- **Acceptance criteria:**
  - [ ] Boundary dates are tested.
  - [ ] Missing dates do not produce a false expired or safe state.
  - [ ] Low-stock and replenishment thresholds are documented in test data.

## Epic 3 — Safety and Rule-Based Routines

### E3
**Exact title:** `[Epic] Hosted rule-based safety and routines`

**Description:** Integrate the existing deterministic safety and AM/PM routine engine with hosted account and cross-platform workflows.

- **Issue type:** Epic
- **Labels:** `epic`, `backend`, `frontend`, `database`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** SAFETY-001, SAFETY-002, ROUTINE-001, ROUTINE-002
- **Parent epic:** None
- **Dependencies:** E1, E2
- **Acceptance criteria:**
  - [ ] Hosted routines use the existing rule engine before any generated explanation.
  - [ ] Incomplete ingredient data never becomes compatible or safe.
  - [ ] Customization and restore-default behavior are preserved across platforms.
  - [ ] Safety integration tests pass.

### F3.1
**Exact title:** `[Feature] Integrate allergy and ingredient conflict checks`

**Description:** Apply hosted user allergy records and hosted product ingredient metadata to the existing deterministic conflict engine.

- **Issue type:** Feature
- **Labels:** `feature`, `backend`, `frontend`, `integration`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** SAFETY-001, SAFETY-002
- **Parent epic:** E3
- **Dependencies:** F1.2, F2.1, F2.3
- **Acceptance criteria:**
  - [ ] Confirmed allergy matches produce the documented rule-based result.
  - [ ] Incomplete or unconfirmed ingredients produce UNKNOWN or caution behavior.
  - [ ] Blocked products cannot be restored by goals or external suggestions.
  - [ ] Cross-platform results use the same rule engine.

### F3.2
**Exact title:** `[Feature] Integrate AM and PM routine generation`

**Description:** Expose the existing rule-based morning and evening optimizer through hosted inventory and cross-platform UI.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `backend`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** ROUTINE-001
- **Parent epic:** E3
- **Dependencies:** F3.1
- **Acceptance criteria:**
  - [ ] Short AM and PM routines use eligible hosted products.
  - [ ] Prescriber and label limits are enforced.
  - [ ] The routine includes only steps supported by stored evidence.
  - [ ] Deterministic outputs are consistent across platforms.

### T3.1
**Exact title:** `[Task] Add hosted routine customization and restore defaults`

**Description:** Persist activity context, routine customization, and restore-default behavior by account.

- **Issue type:** Task
- **Labels:** `task`, `frontend`, `backend`, `database`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** ROUTINE-002
- **Parent epic:** E3
- **Dependencies:** F3.2
- **Acceptance criteria:**
  - [ ] Customizations persist across sessions.
  - [ ] Restore defaults removes customization without changing safety exclusions.
  - [ ] Empty, unknown, and blocked contexts do not add invented recommendations.

### T3.2
**Exact title:** `[Task] Cross-platform safety-rule regression suite`

**Description:** Create a shared integration test suite covering allergy aliases, incomplete data, pregnancy rules, irritants, prescriptions, and goal relevance.

- **Issue type:** Task
- **Labels:** `task`, `testing`, `mobile`, `web`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** SAFETY-001, SAFETY-002, ROUTINE-001
- **Parent epic:** E3
- **Dependencies:** F3.1, F3.2
- **Acceptance criteria:**
  - [ ] Every rule category has at least one positive and one boundary test.
  - [ ] Blocked products remain blocked.
  - [ ] The suite runs on the web and shared engine used by mobile.

## Epic 4 — Grounded Explanations and Sources

### E4
**Exact title:** `[Epic] Grounded AI explanations and source validation`

**Description:** Add approved educational explanations only after privacy, provider, grounding, and source validation.

- **Issue type:** Epic
- **Labels:** `epic`, `integration`, `frontend`, `backend`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** AI-001
- **Parent epic:** None
- **Dependencies:** E1, E3
- **Acceptance criteria:**
  - [ ] AI never determines routine eligibility or product safety.
  - [ ] Explanations cite or reference only validated source content.
  - [ ] Provider and privacy failures produce safe educational fallback behavior.

### F4.1
**Exact title:** `[Feature] Implement validated AI explanation provider integration`

**Description:** Integrate an approved provider behind privacy validation and existing explanation-grounding safeguards.

- **Issue type:** Feature
- **Labels:** `feature`, `integration`, `backend`, `frontend`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** AI-001
- **Parent epic:** E4
- **Dependencies:** E3
- **Acceptance criteria:**
  - [ ] Provider requests exclude blocked or unauthorized personal records.
  - [ ] Generated text cannot restore blocked products or promise cures.
  - [ ] Provider, timeout, and privacy failures show a safe fallback.
  - [ ] Grounding tests reject unsupported and unsafe prose.

### T4.1
**Exact title:** `[Task] Implement AI explanation grounding checks`

**Description:** Add provider-response validation against retrieved sources and the rule-engine result.

- **Issue type:** Task
- **Labels:** `task`, `backend`, `integration`, `testing`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** AI-001
- **Parent epic:** E4
- **Dependencies:** F4.1
- **Acceptance criteria:**
  - [ ] Unsupported safety claims are rejected.
  - [ ] Responses cite only reviewed sources.
  - [ ] Evaluation output is logged without unnecessary personal data.

## Epic 5 — Weather Context

### E5
**Exact title:** `[Epic] Weather-aware routine context`

**Description:** Complete weather context across approved platforms with location consent, cache fallback, and safe baseline behavior.

- **Issue type:** Epic
- **Labels:** `epic`, `integration`, `frontend`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** WEATHER-001
- **Parent epic:** None
- **Dependencies:** E1
- **Acceptance criteria:**
  - [ ] Manual city and optional location flows produce validated weather.
  - [ ] Stale or missing weather leaves the baseline routine in place.
  - [ ] Platform privacy and permission behavior are tested.

### F5.1
**Exact title:** `[Feature] Integrate weather context across platforms`

**Description:** Expose the existing validated Open-Meteo behavior through hosted or local settings and approved mobile/web UI.

- **Issue type:** Feature
- **Labels:** `feature`, `integration`, `frontend`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** WEATHER-001
- **Parent epic:** E5
- **Dependencies:** E1
- **Acceptance criteria:**
  - [ ] Manual city selection and geolocation consent are available.
  - [ ] Missing, stale, and denied responses retain the baseline.
  - [ ] No weather, UV, hydration, or exposure value is invented.
  - [ ] Live and cached browser behavior passes integration tests.

### T5.1
**Exact title:** `[Task] Add weather fallback and permission tests`

**Description:** Verify API failure, denied location, manual city, stale cache, and missing UV behavior.

- **Issue type:** Task
- **Labels:** `task`, `testing`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Testing`
- **Priority:** Medium
- **Requirement IDs:** WEATHER-001
- **Parent epic:** E5
- **Dependencies:** F5.1
- **Acceptance criteria:**
  - [ ] Every weather failure state preserves a valid baseline routine.
  - [ ] Missing UV is reported without assuming low exposure.
  - [ ] No live-network result is required for the automated suite.

## Epic 6 — Journal, Adherence, and Tracking

### E6
**Exact title:** `[Epic] Journal, adherence, and replenishment history`

**Description:** Complete hosted adherence history, journal observations, optional photos, and confirmed product-use tracking.

- **Issue type:** Epic
- **Labels:** `epic`, `frontend`, `backend`, `database`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** JOURNAL-001, ADHERENCE-001, TRACK-001
- **Parent epic:** None
- **Dependencies:** E1, E2, E3
- **Acceptance criteria:**
  - [ ] Users can record and review adherence and observations.
  - [ ] Optional photos remain private and do not imply automated skin measurements.
  - [ ] Confirmed use updates quantity consistently.

### F6.1
**Exact title:** `[Feature] Implement adherence history and skipped-step tracking`

**Description:** Complete hosted long-term completion, skipped-step, and adherence history.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `backend`, `database`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** ADHERENCE-001
- **Parent epic:** E6
- **Dependencies:** E1, E3
- **Acceptance criteria:**
  - [ ] Completion and skip actions are attributable to the account.
  - [ ] History supports review by date and routine period.
  - [ ] Incomplete entries are distinct from completed entries.

### F6.2
**Exact title:** `[Feature] Implement hosted skincare journal and optional photos`

**Description:** Implement private hosted journal observations and optional photo storage with clear limitations.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `backend`, `database`, `integration`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** JOURNAL-001
- **Parent epic:** E6
- **Dependencies:** E1
- **Acceptance criteria:**
  - [ ] Journal entries and photos are accessible only to the account owner.
  - [ ] Upload, failure, retry, and deletion states are visible.
  - [ ] The UI does not claim automated diagnosis or skin measurement.

### F6.3
**Exact title:** `[Feature] Integrate confirmed use and replenishment history`

**Description:** Complete confirmed product-use, purchase, quantity, and replenishment history on hosted inventory.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `backend`, `database`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** TRACK-001
- **Parent epic:** E6
- **Dependencies:** F2.1, F2.4
- **Acceptance criteria:**
  - [ ] Confirmed use updates quantity from a documented starting value.
  - [ ] Purchase history retains date and amount entered by the user.
  - [ ] Replenishment actions create auditable history.
  - [ ] Spending summaries aggregate only user-entered purchase records and disclose the calculation period.

### F6.4
**Exact title:** `[Feature] Implement the cross-platform dashboard`

**Description:** Provide today's AM/PM routines, activity context, progress, inventory summary, expiry alerts, ingredient warnings, recent journal entries, and the weekly adherence summary.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `backend`, `database`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** DASH-001
- **Parent epic:** E6
- **Dependencies:** E1, E2, E3, F6.1, F6.2
- **Acceptance criteria:**
  - [ ] Today's AM and PM routines and activity context are visible.
  - [ ] Inventory, expiry, ingredient-warning, recent-journal, and weekly-adherence summaries use stored account data.
  - [ ] Empty data is distinct from missing or unavailable data.
  - [ ] Dashboard values do not present observations or summaries as diagnosis.

## Epic 7 — Dashboards, Analytics, Reports, and Export

### E7
**Exact title:** `[Epic] Web analytics, reports, and exports`

**Description:** Complete expanded web dashboards, filtering, analytics, and approved export formats.

- **Issue type:** Epic
- **Labels:** `epic`, `frontend`, `backend`, `database`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** WEB-001
- **Parent epic:** None
- **Dependencies:** E1, E2, E6
- **Acceptance criteria:**
  - [ ] Web reports use approved account data only.
  - [ ] Filters return reproducible results.
  - [ ] PDF, CSV, and XLSX exports are complete and verifiable.

### F7.1
**Exact title:** `[Feature] Implement web analytics and filtering`

**Description:** Add expanded web dashboard analytics and report filtering for inventory, routines, adherence, and journal history.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `backend`, `database`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** WEB-001
- **Parent epic:** E7
- **Dependencies:** E6
- **Acceptance criteria:**
  - [ ] Every chart or summary identifies its source records and date scope.
  - [ ] Empty data is distinguished from missing or unauthorized data.
  - [ ] Filters are reversible and produce no invented values.

### F7.2
**Exact title:** `[Feature] Implement PDF, CSV, and XLSX report exports`

**Description:** Add approved report formats, while preserving JSON export and private-data confirmation behavior.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `backend`, `integration`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** WEB-001
- **Parent epic:** E7
- **Dependencies:** F7.1
- **Acceptance criteria:**
  - [ ] PDF, CSV, XLSX, and existing JSON output contain the same selected records.
  - [ ] Export actions require confirmation for sensitive health-related records.
  - [ ] Format and record-count tests pass.

## Epic 8 — Notifications

### E8
**Exact title:** `[Epic] In-app and supported platform notifications`

**Description:** Implement reminders and notification preferences supported on web and mobile.

- **Issue type:** Epic
- **Labels:** `epic`, `frontend`, `backend`, `integration`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** NOTIFY-001
- **Parent epic:** None
- **Dependencies:** E1, E2, E6
- **Acceptance criteria:**
  - [ ] In-app reminders can be enabled and disabled.
  - [ ] Supported browser/push notifications follow user permission.
  - [ ] Notification preferences persist.

### F8.1
**Exact title:** `[Feature] Implement routine and inventory reminders`

**Description:** Provide in-app reminders and supported browser/mobile notifications for selected routine, inventory, and replenishment events.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `backend`, `integration`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Development`
- **Priority:** Medium
- **Requirement IDs:** NOTIFY-001
- **Parent epic:** E8
- **Dependencies:** F2.4, F6.1
- **Acceptance criteria:**
  - [ ] Users can configure reminder type and schedule.
  - [ ] Permission denial preserves in-app reminders where supported.
  - [ ] Notifications contain no sensitive photo or journal content.
  - [ ] Notification history retains sent and dismissed reminder records according to account preferences.

## Epic 9 — Offline and Synchronization

### E9
**Exact title:** `[Epic] Offline workflows and synchronization`

**Description:** Preserve selected offline workflows and synchronize queued entries safely after reconnection with same-field conflict handling.

- **Issue type:** Epic
- **Labels:** `epic`, `frontend`, `backend`, `database`, `integration`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** OFFLINE-001, SYNC-001, NFR-RE1
- **Parent epic:** None
- **Dependencies:** E1, E2, E3, E6
- **Acceptance criteria:**
  - [ ] Selected routine and journal entries survive reconnection.
  - [ ] Queued writes are retryable and identifiable.
  - [ ] Same-field conflicts use documented resolution behavior.
  - [ ] Critical data-loss and cross-account scenarios pass.

### F9.1
**Exact title:** `[Feature] Implement approved offline viewing and entry workflows`

**Description:** Preserve previously synchronized inventory, saved AM/PM routines, and previously loaded journal entries for offline viewing; allow routine completion/skipped steps and journal-note creation while offline.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `database`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** OFFLINE-001
- **Parent epic:** E9
- **Dependencies:** E1, E2, E3, E6
- **Acceptance criteria:**
  - [ ] Previously synchronized inventory remains viewable offline.
  - [ ] Saved AM and PM routines remain viewable offline.
  - [ ] Previously loaded journal entries remain viewable offline.
  - [ ] Routine completion/skips and journal notes can be created offline.
  - [ ] Offline-only entries survive navigation and refresh.
  - [ ] Weather updates, online ingredient lookups, AI explanations, and cloud synchronization remain unavailable offline.

### F9.2
**Exact title:** `[Feature] Implement automatic synchronization and conflict resolution`

**Description:** Automatically synchronize queued supported entries after reconnection. Provide pending, synchronized, retry, and failure states and ask the user which version to retain for detected same-field conflicts.

- **Issue type:** Feature
- **Labels:** `feature`, `backend`, `database`, `integration`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** SYNC-001, NFR-RE1
- **Parent epic:** E9
- **Dependencies:** F9.1
- **Acceptance criteria:**
  - [ ] Reconnection automatically starts synchronization.
  - [ ] Each queued entry has pending, synchronized, retry, or failure status.
  - [ ] Independent field changes merge where possible.
  - [ ] A same-field conflict presents both versions and requires the user to choose one.
  - [ ] Interrupted synchronization leaves no duplicate or lost approved entry.

## Epic 10 — Security, Privacy, and Platform Readiness

### E10
**Exact title:** `[Epic] Security, privacy, and release readiness`

**Description:** Verify RLS, authorization, secrets, confirmations, privacy, and secure production configuration.

- **Issue type:** Epic
- **Labels:** `epic`, `backend`, `database`, `integration`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** SEC-001, SEC-002, NFR-SE1
- **Parent epic:** None
- **Dependencies:** E1, E9
- **Acceptance criteria:**
  - [ ] Cross-account access is blocked in all private tables.
  - [ ] Secrets are absent from client and source configuration.
  - [ ] Sensitive destructive actions require confirmation.

### F10.1
**Exact title:** `[Feature] Complete RLS and authorization controls`

**Description:** Complete and verify hosted authorization and row-level security for every private record.

- **Issue type:** Feature
- **Labels:** `feature`, `backend`, `database`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** SEC-001, NFR-SE1
- **Parent epic:** E10
- **Dependencies:** E1
- **Acceptance criteria:**
  - [ ] RLS blocks direct cross-account access in automated tests.
  - [ ] Storage access follows the same account boundary.
  - [ ] Server and client authorization paths reject unauthorized actions.

### T10.1
**Exact title:** `[Task] Perform secret and security checklist verification`

**Description:** Scan source and deployment configuration, verify environment handling, and document the security checklist result.

- **Issue type:** Task
- **Labels:** `task`, `testing`, `backend`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** SEC-002, NFR-SE1
- **Parent epic:** E10
- **Dependencies:** F10.1
- **Acceptance criteria:**
  - [ ] Secret scanning reports no credentials.
  - [ ] Production environment variables are documented.
  - [ ] Sensitive actions are confirmed before execution.

## Epic 11 — Cross-Platform Quality and Release

### E11
**Exact title:** `[Epic] Cross-platform quality and release`

**Description:** Verify and document Android, iOS, and web compatibility, accessibility, performance, maintainability, themes, and release evidence.

- **Issue type:** Epic
- **Labels:** `epic`, `testing`, `documentation`, `mobile`, `web`, `accessibility`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** NFR-FS1, NFR-PE1, NFR-CO1, NFR-IC1, NFR-MA1, NFR-FL1
- **Parent epic:** None
- **Dependencies:** Epics 1–10
- **Acceptance criteria:**
  - [ ] Core workflows pass on approved platforms and browsers.
  - [ ] Accessibility and usability checks meet approved targets or record exceptions.
  - [ ] Performance and maintainability evidence is documented.

### F11.1
**Exact title:** `[Feature] Complete Android, iOS, and web platform implementation`

**Description:** Complete responsive shared presentation and platform-specific behavior for Android, iOS, and web.

- **Issue type:** Feature
- **Labels:** `feature`, `frontend`, `mobile`, `web`, `priority: high`
- **Milestone:** `Development`
- **Priority:** High
- **Requirement IDs:** NFR-CO1, NFR-FL1
- **Parent epic:** E11
- **Dependencies:** E1–E9
- **Acceptance criteria:**
  - [ ] Shared core workflows operate on supported mobile and web targets.
  - [ ] Mobile, tablet, and desktop layouts remain usable.
  - [ ] Light, dark, and system themes persist on each approved platform.

### T11.1
**Exact title:** `[Task] Verify theme and responsive behavior`

**Description:** Test light, dark, and system theme persistence with mobile, tablet, and desktop layouts.

- **Issue type:** Task
- **Labels:** `task`, `testing`, `frontend`, `mobile`, `web`, `priority: medium`
- **Milestone:** `Testing`
- **Priority:** Medium
- **Requirement IDs:** THEME-001, NFR-FL1
- **Parent epic:** E11
- **Dependencies:** F11.1
- **Acceptance criteria:**
  - [ ] Theme selection persists across reload and login.
  - [ ] System mode follows the device setting.
  - [ ] Layout widths have no unreadable overlap or lost action.

### T11.2
**Exact title:** `[Task] Run ISO/IEC 25010 functional and performance verification`

**Description:** Execute documented functional acceptance tests and measured performance tests against the charter targets.

- **Issue type:** Task
- **Labels:** `task`, `testing`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** NFR-FS1, NFR-PE1
- **Parent epic:** E11
- **Dependencies:** T11.1 and all implementation features
- **Acceptance criteria:**
  - [ ] Critical functional acceptance tests pass.
  - [ ] Timed results document device, dataset, and network conditions.
  - [ ] Common interactions are within 2 seconds, dashboard loads within 5 seconds, and reports within 10 seconds under the approved test condition.

### T11.3
**Exact title:** `[Task] Conduct cross-platform compatibility testing`

**Description:** Test core workflows on selected supported Android/iOS versions and major current browsers.

- **Issue type:** Task
- **Labels:** `task`, `testing`, `mobile`, `web`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** NFR-CO1
- **Parent epic:** E11
- **Dependencies:** F11.1
- **Acceptance criteria:**
  - [ ] The selected device/browser matrix is documented.
  - [ ] Authentication, inventory, routines, warnings, journal, adherence, and export are exercised.
  - [ ] Defects are linked to actionable fix issues.

### T11.4
**Exact title:** `[Task] Conduct usability and accessibility evaluation`

**Description:** Evaluate representative core tasks and accessibility behavior, including non-color-only status indicators.

- **Issue type:** Task
- **Labels:** `task`, `testing`, `accessibility`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** NFR-IC1
- **Parent epic:** E11
- **Dependencies:** F11.1
- **Acceptance criteria:**
  - [ ] At least 80% of representative participants complete approved core tasks without assistance.
  - [ ] Labels, validation, and readable content are verified.
  - [ ] Status is not conveyed by color alone.

### T11.5
**Exact title:** `[Task] Complete maintainability and architecture review`

**Description:** Review modules, reusable services, setup instructions, static checks, and documented business rules.

- **Issue type:** Task
- **Labels:** `task`, `testing`, `documentation`, `priority: medium`
- **Milestone:** `Testing`
- **Priority:** Medium
- **Requirement IDs:** NFR-MA1
- **Parent epic:** E11
- **Dependencies:** E11
- **Acceptance criteria:**
  - [ ] Code is organized into documented modules and services.
  - [ ] Setup instructions are reproducible.
  - [ ] Safety and synchronization rules are documented.

## Testing issues

### TEST-1
**Exact title:** `[Testing] Functional acceptance traceability suite`

**Description:** Execute and document critical acceptance coverage for authentication, inventory, routines, warnings, journal, adherence, and access control.

- **Issue type:** Testing
- **Labels:** `testing`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** NFR-FS1
- **Parent epic:** E11
- **Dependencies:** E1–E10
- **Acceptance criteria:**
  - [ ] Each critical requirement has a passing test or documented release exception.
  - [ ] Results include platform and dataset evidence.

### TEST-2
**Exact title:** `[Testing] Offline, reconnection, and conflict suite`

**Description:** Test offline entry retention, queue behavior, reconnection synchronization, retries, and same-field conflicts.

- **Issue type:** Testing
- **Labels:** `testing`, `mobile`, `web`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** OFFLINE-001, SYNC-001, NFR-RE1
- **Parent epic:** E9
- **Dependencies:** F9.1, F9.2
- **Acceptance criteria:**
  - [ ] Offline inventory, saved routines, and loaded journal entries remain viewable.
  - [ ] Offline completion/skips and journal notes survive interruption and synchronize once connectivity returns.
  - [ ] Pending, synchronized, retry, and failure states are verified.
  - [ ] Independent field changes merge and same-field conflicts require user choice.
  - [ ] Interruptions do not create duplicate, lost, or cross-account entries.

### TEST-3
**Exact title:** `[Testing] Authentication and RLS isolation suite`

**Description:** Test registration, login, verification, reset, sessions, authorization, private-record access, and RLS isolation.

- **Issue type:** Testing
- **Labels:** `testing`, `backend`, `database`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** AUTH-001, AUTH-002, SEC-001, NFR-SE1
- **Parent epic:** E10
- **Dependencies:** F1.1, F1.2, F10.1
- **Acceptance criteria:**
  - [ ] Cross-user reads and writes are rejected.
  - [ ] Expired or invalid sessions lose private access.

### TEST-4
**Exact title:** `[Testing] AI grounding and weather fallback suite`

**Description:** Test AI explanation grounding, unsafe-prose rejection, weather success, denial, stale cache, and missing UV behavior.

- **Issue type:** Testing
- **Labels:** `testing`, `integration`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** AI-001, WEATHER-001
- **Parent epic:** E11
- **Dependencies:** F4.1, F5.1
- **Acceptance criteria:**
  - [ ] Unsupported and blocked-product claims are rejected.
  - [ ] Weather failures preserve a valid baseline routine.

### TEST-5
**Exact title:** `[Testing] Regression suite and defect closure`

**Description:** Run unit, component, integration, and end-to-end regression checks after implementation fixes and link defects to retests.

- **Issue type:** Testing
- **Labels:** `testing`, `priority: high`
- **Milestone:** `Testing`
- **Priority:** High
- **Requirement IDs:** NFR-FS1, NFR-MA1
- **Parent epic:** E11
- **Dependencies:** All implementation features
- **Acceptance criteria:**
  - [ ] Existing 36-unit-test baseline remains passing.
  - [ ] Existing Chromium E2E journeys remain passing.
  - [ ] Defects have reproducible closure evidence.

## Documentation issues

### DOC-1
**Exact title:** `[Documentation] Document system architecture and database design`

**Description:** Produce architecture, database, RLS, synchronization, API, and module documentation based on the approved charter.

- **Issue type:** Documentation
- **Labels:** `documentation`, `backend`, `database`, `priority: medium`
- **Milestone:** `Deployment`
- **Priority:** Medium
- **Requirement IDs:** NFR-MA1
- **Parent epic:** E11
- **Dependencies:** E1, E9
- **Acceptance criteria:**
  - [ ] Architecture and ERD reflect implemented components.
  - [ ] Authentication, RLS, sync, and safety rules are traceable.

### DOC-2
**Exact title:** `[Documentation] Complete installation and operations guide`

**Description:** Document development setup, environment variables, hosted configuration, secrets, test commands, and deployment operations.

- **Issue type:** Documentation
- **Labels:** `documentation`, `priority: medium`
- **Milestone:** `Deployment`
- **Priority:** Medium
- **Requirement IDs:** SEC-002, NFR-MA1
- **Parent epic:** E11
- **Dependencies:** E10
- **Acceptance criteria:**
  - [ ] A clean setup reproduces documented development commands.
  - [ ] No credentials or private values are included.

### DOC-3
**Exact title:** `[Documentation] Complete user manual and final report`

**Description:** Prepare the CelestCare user manual, limitation notes, final report, screenshots, and demonstration evidence.

- **Issue type:** Documentation
- **Labels:** `documentation`, `priority: medium`
- **Milestone:** `Deployment`
- **Priority:** Medium
- **Requirement IDs:** NFR-FS1, NFR-IC1
- **Parent epic:** E11
- **Dependencies:** TEST-1, TEST-5
- **Acceptance criteria:**
  - [ ] The user manual explains inventory, safety limits, offline behavior, and privacy.
  - [ ] Screenshots and test evidence correspond to the released build.

## Deployment issues

### DEPLOY-1
**Exact title:** `[Deployment] Configure production backend and RLS`

**Description:** Configure production Supabase resources and verify RLS and authorization before application release.

- **Issue type:** Task
- **Labels:** `task`, `backend`, `database`, `priority: high`
- **Milestone:** `Deployment`
- **Priority:** High
- **Requirement IDs:** SEC-001, SEC-002, NFR-SE1
- **Parent epic:** E10
- **Dependencies:** F10.1, TEST-3
- **Acceptance criteria:**
  - [ ] Production RLS policies pass isolation tests.
  - [ ] Secrets exist only in the approved deployment environment.

### DEPLOY-2
**Exact title:** `[Deployment] Deploy web application`

**Description:** Configure hosting, environment variables, and production web deployment.

- **Issue type:** Task
- **Labels:** `task`, `web`, `integration`, `priority: high`
- **Milestone:** `Deployment`
- **Priority:** High
- **Requirement IDs:** NFR-CO1, NFR-FL1
- **Parent epic:** E11
- **Dependencies:** DEPLOY-1, TEST-1
- **Acceptance criteria:**
  - [ ] Production web build is reachable.
  - [ ] Core smoke tests pass against the deployed build.
  - [ ] Environment configuration is documented.

### DEPLOY-3
**Exact title:** `[Deployment] Prepare Android production build and release documentation`

**Description:** Prepare the Android production build, signing/release checklist, compatibility evidence, and store-readiness documentation.

- **Issue type:** Task
- **Labels:** `task`, `mobile`, `documentation`, `priority: high`
- **Milestone:** `Deployment`
- **Priority:** High
- **Requirement IDs:** NFR-CO1, NFR-FL1
- **Parent epic:** E11
- **Dependencies:** F11.1, TEST-1
- **Acceptance criteria:**
  - [ ] Production build succeeds from documented commands.
  - [ ] Release documentation lists signing and environment steps.
  - [ ] Core smoke tests pass on an approved Android target.

### DEPLOY-4
**Exact title:** `[Deployment] Prepare iOS production build and release documentation`

**Description:** Prepare the iOS production build, signing/release checklist, compatibility evidence, and store-readiness documentation.

- **Issue type:** Task
- **Labels:** `task`, `mobile`, `documentation`, `priority: high`
- **Milestone:** `Deployment`
- **Priority:** High
- **Requirement IDs:** NFR-CO1, NFR-FL1
- **Parent epic:** E11
- **Dependencies:** F11.1, TEST-1
- **Acceptance criteria:**
  - [ ] Production build succeeds from documented commands.
  - [ ] Release documentation lists signing and environment steps.
  - [ ] Core smoke tests pass on an approved iOS target.

## GitHub publication checklist

1. Confirm that no exact or overlapping issue exists.
2. Confirm existing labels and milestones; do not create duplicates.
3. Create all epic issues in E1–E11 order.
4. Record each resulting epic issue number.
5. Create features in F1.1 through F11.1 order, linking the correct parent epic.
6. Create tasks immediately after their parent feature and before unrelated work.
7. Create testing, documentation, and deployment issues after implementation issues.
8. Add parent-child relationships using GitHub sub-issues or the repository-supported relationship mechanism.
9. Add blocking dependencies using the actual GitHub issue numbers.
10. Apply only existing labels and assign existing milestones.
11. Add every issue to `CelestCare Development Board` if the board exists.
12. Set the board Priority, Module, Milestone, Task Type, and Platform fields when supported.
13. Review title, description, acceptance criteria, requirement IDs, and links before publication.
14. Do not create bug issues because no verified bug exists.
