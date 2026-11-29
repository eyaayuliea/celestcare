# Proposed Features and Tasks

No GitHub issues were created. The items below are publication-ready work packages.

## Requirements and system design

### F-021 Requirements analysis and traceability
- Charter: Milestone 1 – Requirements Analysis
- Tasks: user stories; use cases; acceptance criteria; feasibility; assumptions; constraints; risks; mitigation

### F-022 Architecture and database design
- Charter: Milestone 2 – System Design
- Tasks: architecture diagram; process flow diagrams; database schema; ERD; Supabase Auth/RLS/Storage design

### F-023 UI, integrations, and offline design
- Charter: Milestone 2 – System Design
- Tasks: wireframes; Figma prototype; design system; navigation; responsive behavior; provider integration design; offline queue/conflict design; final technical design review

## Foundation and accounts

### F-001 Account authentication
- Requirements: AUTH-001, AUTH-002
- Tasks: auth provider setup; registration/login UI; verification/reset UI; session handling; authorization tests

### F-002 Profiles and privacy
- Requirements: PROFILE-001
- Tasks: hosted profile model; preferences UI; privacy controls; account deletion/export; profile tests

## Inventory

### F-003 Product CRUD and categories
- Requirements: INV-001
- Tasks: hosted data model; mobile/web CRUD parity; categories; validation; inventory tests

### F-004 Label and text extraction
- Requirements: INV-002
- Tasks: photo workflow; extraction provider integration; user-review confirmation; no-auto-safe behavior

### F-005 Ingredient metadata
- Requirements: INV-003
- Tasks: provenance fields; completeness status; verification status; source links

### F-006 Expiration and replenishment
- Requirements: INV-004, TRACK-001
- Tasks: PAO/expiration calculations; low-stock state; confirmed-use update; replenishment reminders

## Safety and routines

### F-007 Allergy conflict engine integration
- Requirements: SAFETY-001, SAFETY-002
- Tasks: backend data mapping; hosted profile integration; unknown-data UX; cross-platform tests

### F-008 AM/PM routine generation
- Requirements: ROUTINE-001
- Tasks: mobile/web parity; schedule rules; blocked-product guarantees; routine result tests

### F-009 Routine customization
- Requirements: ROUTINE-002
- Tasks: activity context; restore defaults; customization persistence; context tests

## Explanations and weather

### F-010 Grounded explanations
- Requirements: AI-001
- Tasks: provider privacy review; prompt grounding; citation checks; explanation validation; failure tests

### F-011 Weather context
- Requirements: WEATHER-001
- Tasks: provider adapter; location permission; manual city; cache freshness; fallback tests

## Journal and tracking

### F-012 Adherence history
- Requirements: ADHERENCE-001
- Tasks: completion UI; skipped-step handling; history queries; history tests

### F-013 Journal and photos
- Requirements: JOURNAL-001
- Tasks: journal CRUD; photo upload/storage; privacy confirmation; observational-language review

## Analytics, notifications, and cross-platform release

### F-014 Web analytics and reports
- Requirements: WEB-001
- Tasks: filter model; analytics queries; PDF/CSV/XLSX exporters; report tests

### F-015 Notifications
- Requirements: NOTIFY-001
- Tasks: in-app notification center; browser/mobile notification setup; preferences; delivery tests

### F-016 Offline synchronization
- Requirements: OFFLINE-001, SYNC-001
- Tasks: local queue; retry policy; field conflict handling; reconnection sync; recovery tests

### F-017 Cross-platform presentation
- Requirements: NFR-CO1, NFR-FL1
- Tasks: shared design system; responsive layouts; themes; Android/iOS/web core workflow presentation

### T-021 Expo and React Native cross-platform foundation
- Requirements: NFR-CO1, NFR-FL1
- Tasks: configure Expo; configure React Native Android/iOS; configure React Native Web; verify shared structure and environment configuration

### F-018 Security and privacy
- Requirements: SEC-001, SEC-002, NFR-SE1
- Tasks: RLS policies; authorization tests; secret handling; sensitive-action confirmations

### F-019 Testing and quality
- Requirements: NFR-FS1, NFR-PE1, NFR-IC1, NFR-RE1, NFR-MA1
- Tasks: functional test suite; performance test harness; usability study; accessibility audit; regression suite

### F-020 Deployment and documentation
- Requirements: milestone deployment items
- Tasks: web deployment; Android build/release docs; iOS build/release docs; manual; technical docs; final report

