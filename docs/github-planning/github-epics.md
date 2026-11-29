# Proposed CelestCare Epic Backlog

GitHub issue creation is not available through the connected tools. This document is ready for manual publication. No issue numbers are claimed.

## Epic 12 — Requirements and System Design

- Objective: Complete charter-required requirements analysis and system design before implementation approval.
- Charter areas: Milestone 1 – Requirements Analysis; Milestone 2 – System Design
- Requirements: Charter milestone deliverables
- Scope: requirements traceability, user stories, use cases, feasibility, risks, architecture, ERD, Supabase/RLS/storage design, UI/UX, integrations, offline/conflict design
- Milestone: Requirements and System Design
- Priority: High
- Labels: epic, documentation, backend, database, frontend, mobile, web

## Epic 1 — Foundation, Accounts, and Profiles

- Objective: Establish authentication, shared data, profile, and privacy foundations.
- Charter areas: authentication, profiles, account privacy
- Requirements: AUTH-001, AUTH-002, PROFILE-001, SEC-001
- Milestone: System Design or Development
- Priority: High
- Labels: epic, backend, integration, database, mobile, web

## Epic 2 — Product Inventory

- Objective: Deliver complete cross-platform product and ingredient inventory.
- Requirements: INV-001 to INV-004
- Scope: CRUD, categories, label/OCR review, completeness, expiration, PAO, quantity, states
- Milestone: Development
- Priority: High

## Epic 3 — Safety and Rule-Based Routines

- Objective: Keep eligibility decisions deterministic and never let AI override safety.
- Requirements: SAFETY-001, SAFETY-002, ROUTINE-001, ROUTINE-002
- Scope: allergies, compatibility, missing data, AM/PM routines, activity context, customization
- Milestone: Development
- Priority: High

## Epic 4 — Grounded Explanations and Sources

- Objective: Provide understandable AI explanations only after rule and source validation.
- Requirements: AI-001
- Scope: provider privacy validation, explanation grounding, citations, limitations, failures
- Milestone: Development
- Priority: High

## Epic 5 — Weather Context

- Objective: Adapt routine context safely with live or cached weather.
- Requirements: WEATHER-001
- Scope: manual city, geolocation permission, weather parsing, stale cache, baseline fallback
- Milestone: Development
- Priority: Medium

## Epic 6 — Journal and Adherence

- Objective: Track routine completion and personal observations.
- Requirements: JOURNAL-001, ADHERENCE-001, TRACK-001
- Scope: journal, adherence, purchase/tracking history, and the charter dashboard
- Scope: skipped steps, history, journal, photos, confirmed use, replenishment
- Milestone: Development
- Priority: Medium

## Epic 7 — Dashboards, Analytics, and Export

- Objective: Provide mobile and web summaries plus approved report formats.
- Requirements: WEB-001
- Scope: dashboards, filters, analytics, PDF/CSV/XLSX/JSON export
- Milestone: Development
- Priority: Medium

## Epic 8 — Notifications

- Objective: Add useful in-app and supported platform notifications.
- Requirements: NOTIFY-001
- Milestone: Development
- Priority: Medium

## Epic 9 — Offline and Synchronization

- Objective: Preserve selected local workflows and synchronize safely.
- Requirements: OFFLINE-001, SYNC-001, NFR-RE1
- Scope: queue, retry, conflicts, reconnection, data recovery
- Milestone: Development
- Priority: High

## Epic 10 — Security, Privacy, and Deployment Readiness

- Objective: Protect records and prepare all release targets.
- Requirements: SEC-001, SEC-002, NFR-SE1
- Scope: RLS, authorization, secrets, confirmations, hosting, Android, iOS, web
- Milestone: Development, Testing, and Deployment
- Priority: High

## Epic 11 — Cross-Platform Quality and Release

- Objective: Verify usability, compatibility, performance, accessibility, and release documentation.
- Requirements: NFR-FS1, NFR-PE1, NFR-CO1, NFR-IC1, NFR-MA1, NFR-FL1
- Scope: Android, iOS, web, responsive, themes, regression, documentation, deployment
- Milestone: Testing or Deployment
- Priority: High
