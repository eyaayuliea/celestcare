# CelestCare GitHub Dependency Map

Backlog IDs are placeholders until issues are created. Replace each backlog ID with the corresponding GitHub issue number.

## E12 — Requirements and system design

- Children: F12.1, F12.2, F12.3
- Tasks: T12.1, T12.2, T12.3, T12.4, T12.5, T12.6, T12.7
- Blocking dependencies: approved charter

| ID | Type | Depends on | Parent |
|---|---|---|---|
| E12 | Epic | None | None |
| F12.1 | Feature | E12 | E12 |
| T12.1 | Task | F12.1 | E12 |
| T12.2 | Task | F12.1 | E12 |
| F12.2 | Feature | F12.1 | E12 |
| T12.3 | Task | F12.2 | E12 |
| T12.4 | Task | F12.2 | E12 |
| F12.3 | Feature | F12.1 | E12 |
| T12.5 | Task | F12.3 | E12 |
| T12.6 | Task | F12.2 | E12 |
| T12.7 | Task | T12.3, T12.4, T12.5, T12.6 | E12 |

## E1 — Foundation, accounts, and profiles

- Children: F1.1, F1.2
- Tasks: T1.1, T1.2, T1.3
- Blocking dependencies: none
- Relationship: T1.1 configures the foundation used by F1.1; F1.1 provides hosted auth for T1.2 and F1.2; T1.3 depends on F1.1

| ID | Type | Depends on | Parent |
|---|---|---|---|
| E1 | Epic | None | None |
| T1.1 | Task | E1 | E1 |
| F1.1 | Feature | T1.1 | E1 |
| T1.2 | Task | F1.1 | E1 |
| F1.2 | Feature | F1.1 | E1 |
| T1.3 | Task | F1.1 | E1 |

## E2 — Cross-platform product inventory

- Children: F2.1, F2.2, F2.3, F2.4
- Tasks: T2.1, T2.2, T2.3
- Blocking dependencies: E1

| ID | Type | Depends on | Parent |
|---|---|---|---|
| E2 | Epic | E1 | None |
| F2.1 | Feature | E1 | E2 |
| T2.1 | Task | F2.1 | E2 |
| F2.2 | Feature | F2.1 | E2 |
| T2.2 | Task | F2.2 | E2 |
| F2.3 | Feature | F2.1 | E2 |
| F2.4 | Feature | F2.1 | E2 |
| T2.3 | Task | F2.4 | E2 |

## E3 — Hosted rule-based safety and routines

- Children: F3.1, F3.2
- Tasks: T3.1, T3.2
- Blocking dependencies: E1, E2

| ID | Type | Depends on | Parent |
|---|---|---|---|
| E3 | Epic | E1, E2 | None |
| F3.1 | Feature | F1.2, F2.1, F2.3 | E3 |
| F3.2 | Feature | F3.1 | E3 |
| T3.1 | Task | F3.2 | E3 |
| T3.2 | Task | F3.1, F3.2 | E3 |

## E4 — Grounded AI explanations

- Children: F4.1
- Tasks: T4.1
- Blocking dependencies: E1, E3

| ID | Type | Depends on | Parent |
|---|---|---|---|
| E4 | Epic | E1, E3 | None |
| F4.1 | Feature | E3 | E4 |
| T4.1 | Task | F4.1 | E4 |

## E5 — Weather context

- Children: F5.1
- Tasks: T5.1
- Blocking dependencies: E1

| ID | Type | Depends on | Parent |
|---|---|---|---|
| E5 | Epic | E1 | None |
| F5.1 | Feature | E1 | E5 |
| T5.1 | Task | F5.1 | E5 |

## E6 — Journal, adherence, and tracking

- Children: F6.1, F6.2, F6.3, F6.4
- Blocking dependencies: E1, E2, E3

| ID | Type | Depends on | Parent |
|---|---|---|---|
| E6 | Epic | E1, E2, E3 | None |
| F6.1 | Feature | E1, E3 | E6 |
| F6.2 | Feature | E1 | E6 |
| F6.3 | Feature | F2.1, F2.4 | E6 |
| F6.4 | Feature | E1, E2, E3, F6.1, F6.2 | E6 |

## E7 — Web analytics, reports, and exports

- Children: F7.1, F7.2
- Blocking dependencies: E1, E2, E6

| ID | Type | Depends on | Parent |
|---|---|---|---|
| E7 | Epic | E1, E2, E6 | None |
| F7.1 | Feature | E6 | E7 |
| F7.2 | Feature | F7.1 | E7 |

## E8 — Notifications

- Children: F8.1
- Blocking dependencies: E1, E2, E6

| ID | Type | Depends on | Parent |
|---|---|---|---|
| E8 | Epic | E1, E2, E6 | None |
| F8.1 | Feature | F2.4, F6.1 | E8 |

## E9 — Offline and synchronization

- Children: F9.1, F9.2
- Blocking dependencies: E1, E2, E3, E6

| ID | Type | Depends on | Parent |
|---|---|---|---|
| E9 | Epic | E1, E2, E3, E6 | None |
| F9.1 | Feature | E1, E2, E3, E6 | E9 |
| F9.2 | Feature | F9.1 | E9 |
| TEST-2 | Testing | F9.1, F9.2 | E9 |

## E10 — Security, privacy, and release readiness

- Children: F10.1
- Tasks: T10.1
- Blocking dependencies: E1, E9

| ID | Type | Depends on | Parent |
|---|---|---|---|
| E10 | Epic | E1, E9 | None |
| F10.1 | Feature | E1 | E10 |
| T10.1 | Task | F10.1 | E10 |
| TEST-3 | Testing | F1.1, F1.2, F10.1 | E10 |
| DEPLOY-1 | Deployment | F10.1, TEST-3 | E10 |

## E11 — Cross-platform quality and release

- Children: F11.1
- Tasks: T11.0, T11.1, T11.2, T11.3, T11.4, T11.5
- Blocking dependencies: Epics E12 and E1–E10

| ID | Type | Depends on | Parent |
|---|---|---|---|
| E11 | Epic | E12, E1–E10 | None |
| T11.0 | Task | E12, T1.1 | E11 |
| F11.1 | Feature | T11.0, E1–E9 | E11 |
| T11.1 | Task | F11.1 | E11 |
| T11.2 | Task | F11.1 and all implementation features | E11 |
| T11.3 | Task | F11.1 | E11 |
| T11.4 | Task | F11.1 | E11 |
| T11.5 | Task | None | E11 |
| TEST-1 | Testing | E1–E10 | E11 |
| TEST-5 | Testing | All implementation features | E11 |

## Testing, documentation, and deployment relationships

| ID | Type | Depends on | Parent |
|---|---|---|---|
| TEST-1 | Testing | E1–E10 | E11 |
| TEST-2 | Testing | F9.1, F9.2 | E9 |
| TEST-3 | Testing | F1.1, F1.2, F10.1 | E10 |
| TEST-4 | Testing | F4.1, F5.1 | E11 |
| TEST-5 | Testing | All implementation features | E11 |
| DOC-1 | Documentation | E1, E9 | E11 |
| DOC-2 | Documentation | E10 | E11 |
| DOC-3 | Documentation | TEST-1, TEST-5 | E11 |
| DEPLOY-2 | Deployment | DEPLOY-1, TEST-1 | E11 |
| DEPLOY-3 | Deployment | F11.1, TEST-1 | E11 |
| DEPLOY-4 | Deployment | F11.1, TEST-1 | E11 |

## Recommended implementation order

1. T1.1 — design and configure Supabase authentication.
2. E1 — establish the account, profile, privacy, and RLS foundation.
3. F1.1 — implement hosted authentication.
4. T1.2 — build authentication UI.
5. F1.2 and T1.3 — profiles and profile RLS.
6. E2 — hosted inventory and label/ingredient metadata.
7. E3 — hosted allergy and routine integration.
8. E6 — adherence, journal, and tracking.
9. E4 and E5 — grounded explanations and weather context.
10. E7 — dashboards, analytics, reports, and exports.
11. E8 — reminders and notification preferences.
12. E9 — offline retention, queue, synchronization, and conflicts.
13. E10 — final security and authorization verification.
14. T11.0 — Expo and cross-platform foundation.
15. E11 — cross-platform quality, testing, documentation, and deployment.
