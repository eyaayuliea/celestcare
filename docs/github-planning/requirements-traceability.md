# CelestCare Requirements Traceability

The detailed, source-linked baseline is in [requirements-analysis.md](../requirements-analysis.md). This file is the concise status and issue-mapping index. Implementation status is platform-qualified; planned testing issues are not completed test evidence.

Issue-reference categories are separate:

- **Implementation:** Feature/Task issues that implement a requirement.
- **Validation/testing:** issues that verify it; these are not implementation mappings.
- **Supporting/review:** documentation or review work; these are not implementation mappings.

| ID | Requirement | Charter source | Scope | Status | Implementation issues | Validation/testing | Supporting/review; gap |
|---|---|---|---|---|---|---|---|
| AUTH-001 | Account registration/sign-in | II.A.1; III.M3.3 | Included | Planned/not implemented (hosted) | #16, #17 (explicit ID) | #65, #63 | README; hosted auth absent |
| AUTH-002 | Google, verification, reset | II.A.1; III.M3.3 | Included | Planned/not implemented | #16, #17 (explicit ID) | #65, #63 | Provider integration absent |
| PROFILE-001 | Profile/preferences/privacy | II.A.2; II.D.4 | Included | Partially implemented (local) | #18, #19 (explicit ID) | No profile-preference-specific validation issue identified | Hosted parity absent |
| ACCOUNT-001 | Account lifecycle/deletion | II.A.20; II.H | Included | Partially implemented (local only) | #17, #18 (scope-based; live bodies omit ID) | #65 auth/private-access aspects | No dedicated lifecycle test |
| INV-001 | Inventory/categories | II.A.3-4; III.M3.5 | Included | Partially implemented (local web) | #21, #22 (explicit ID) | #63 inventory acceptance; #67 **general regression/defect-retest coverage only** | Hosted/cross-platform pending |
| INV-002 | Label extraction/review | II.A.3; II.D.6; III.M3.6 | Included | Planned/not implemented | #23, #24 (explicit ID) | #67 **general regression/defect-retest coverage only** | No dedicated label-extraction validation; no OCR engine; provider TBD |
| INV-003 | Ingredient provenance/completeness | II.A.10; II.D.7 | Included | Partially implemented | #25 (explicit ID) | #67 **general regression/defect-retest coverage only** | No dedicated provenance/completeness validation; metadata/UI gap |
| INV-004 | Expiration/PAO/quantity/state | II.A.5-6 | Included | Unverified/needs testing | #26 (explicit ID) | #27 warning thresholds; #63 broad inventory/warning acceptance; #67 **general regression/defect-retest coverage only** | #27 is validation |
| SAFETY-001 | Recorded allergy/conflict checks | II.A.10; II.B.1-7; III.M3.9 | Included | Implemented locally; hosted/platform unverified | #29 (explicit ID) | #31; #63 warning-workflow acceptance only; #67 **general regression/defect-retest coverage only** | Preserve deterministic rules |
| SAFETY-002 | Unknown data is not safe | II.A.10; II.B.4-5 | Included | Implemented locally; hosted/platform unverified | #23, #29 (explicit ID) | #31; #63 broad warning-workflow acceptance only, not a dedicated incomplete-data test; #67 **general regression/defect-retest coverage only** | Safety model |
| ROUTINE-001 | Rule-based AM/PM routines | II.A.7; II.B | Included | Implemented locally; hosted/platform unverified | #30 (explicit ID) | #31; #63 routine-workflow acceptance; #67 **general regression/defect-retest coverage only** | Eligibility stays rule-based |
| ROUTINE-002 | Context/customization | II.A.8-9 | Included | Partially implemented (local) | #32 (explicit ID) | #63 general routine-workflow acceptance only; #67 **general regression/defect-retest coverage only** | No dedicated customization test |
| AI-001 | Grounded educational explanations | II.A.11; II.B.2-3; II.D.9; conflicting II.C.7 | Included online; unavailable offline | Partially implemented; provider absent | #34, #35 (explicit ID) | #66 | Gemini candidate only; II.C.7 conflict |
| WEATHER-001 | Weather context/fallback | II.A.12; II.D.10; II.G.2 | Included online; weather updates unavailable offline | Partially implemented; mobile unverified | #37 (explicit ID) | #38, #66 | Data sources; live call dated 2026-10-19 |
| JOURNAL-001 | Journal/photos | II.A.13; II.D.11; III.M3.15 | Included | Partially implemented (local) | #41 (explicit ID) | #63 journal-workflow acceptance; #67 **general regression/defect-retest coverage only** | Photos remain local |
| ADHERENCE-001 | Completion/skips/history | II.A.14; II.D.11; III.M3.14 | Included | Partially implemented (local) | #40 (explicit ID) | #63 adherence-workflow acceptance; #67 **general regression/defect-retest coverage only** | Hosted history pending |
| TRACK-001 | Confirmed use/purchase/replenishment | II.A.6, II.A.17; II.B.6; II.C.5 | Included | Partially implemented | #26, #42 (explicit ID) | #27 inventory-warning thresholds only; #67 **general regression/defect-retest coverage only** | No dedicated confirmed-use/purchase/replenishment validation; #42 retains three criteria |
| TRACK-002 | Spending summaries | II.A.17 | Included | Planned/not implemented | **Unresolved** | None assigned | Do not map to #42, #44, or #45 |
| DASH-001 | Combined dashboard | II.A.15; II.D.13 | Included | Partially implemented (local screens) | #56 (explicit ID) | #59 performance | Combined dashboard unverified |
| NOTIFY-001 | Notifications/reminders | II.A.16; II.D.12 | Included | Planned/not implemented | #26 (replenishment reminder trigger and selected/stored preference); #47 (in-app and supported platform/browser notification delivery, permissions, sensitive-content handling, and notification history); explicit ID references; both planned, not completed functionality | No dedicated issue; #67 **general regression/defect-retest coverage only** | These implementation issues overlap on replenishment events; scheduling/history/preferences need verification |
| WEB-001 | Analytics/reports/exports | II.A.18; II.D.2/13 | Included | Partially implemented (basic web/JSON) | #44, #45 (explicit ID) | #59 report-performance validation; #60 cross-platform export-workflow testing only | #60 does not verify PDF/CSV/XLSX format compatibility, contents, or format-specific behavior; no dedicated format-compatibility test issue is assigned |
| OFFLINE-001 | Offline viewing/entry | II.A.19; II.F | Included | Partially implemented; hosted/mobile unverified | #49 (explicit ID) | #64 | Keep separate from sync |
| SYNC-001 | Reconnection sync/conflicts | II.A.19; II.F; conflicting II.C.7 | Included online; unavailable offline | Planned/not implemented | #50 (explicit ID) | #64; #67 **general regression/defect-retest coverage only** | Cloud sync disabled |
| THEME-001 | Theme persistence | II.H interface requirements; III.M3.22 | Included | Unverified/needs testing | None | #58 validation only | Local toggle is evidence, not issue mapping |
| SEC-001 | RLS/private-record access | II.E; II.H; III.M3.23 | Included | Planned/not implemented | #19, #52 (explicit ID) | #65 | No hosted RLS |
| SEC-002 | Secret handling | II.G server-side key rule; III.M5.5 | Included | Unverified/needs testing | None confirmed; #18 tag does not match its scope | #53 security verification | #69 supporting documentation |
| NFR-FS1 | Functional suitability | II.H; III.M4 | Included | Unverified/needs testing | None (quality outcome) | #59; #63; #67 **general regression/defect-retest coverage only** (validation references only) | Recorded tests do not prove full coverage |
| NFR-PE1 | Performance targets | II.H | Included; targets proposed | Unverified/needs testing | None | #59 validation only | 2/5/10 seconds not measured |
| NFR-CO1 | Compatibility | II.H; III.M4.15-16 | Included | Partially implemented (web only) | #55, #57 (explicit ID) | #60 | Mobile matrix absent |
| NFR-IC1 | Usability/accessibility | II.H; III.M4.17 | Included; usability target proposed | Unverified/needs testing | None | #61 validation only | No study/80% result |
| NFR-RE1 | Reliability/data-loss outcome | II.H; II.F; III.M4.14/19 | Included | Unverified/needs testing | #50 (explicit ID) | #64; #67 **general regression/defect-retest coverage only** | Distinct from offline and sync requirements |
| NFR-SE1 | Security quality | II.E; II.H; III.M4.3/18 | Included | Planned/not implemented (hosted) | #52 (explicit ID) | #53, #65 | RLS absent |
| NFR-MA1 | Maintainability/documentation | II.H; III.M5.9 | Included | Partially implemented | None confirmed | #62 review | #68, #69 supporting documentation |
| NFR-FL1 | Shared platform/flexibility | II.H | Included | Partially implemented (web only) | #55, #57 (explicit ID) | #58 validation only | Keep distinct from CO1/THEME/PLATFORM |
| M1-001 | Requirements Analysis deliverables | Section III, Milestone 1, deliverables 1-10 | Included project deliverable | Partially implemented | #4, #7, #8 (milestone reference) | No product test | Baseline drafted; #7 stories, #8 feasibility, and remaining milestone review/approval work are outstanding |
| M2-001 | System Design deliverables | Section III, Milestone 2, deliverables 1-12 | Included project deliverable | Partially implemented | #5, #6, #9-#12 (milestone reference) | No product test | #13 review; #68 docs |
| PLATFORM-001 | Shared mobile/web foundation | Project scope; II.D.1-2; III.M3.2/24 | Included | Planned/not implemented | #55, #57 (scope-based; live bodies omit ID) | #60; #58 theme/responsive | Next.js web only |

The status labels describe verified repository evidence and do not imply issue completion. Full evidence, safety/offline constraints, provider decision states, charter conflicts, and source-level detail are in the detailed baseline.
