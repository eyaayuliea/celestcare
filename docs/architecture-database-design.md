# CelestCare Architecture and Database Design

> **Design status:** Documentation-only proposal for Issue #5 and Charter Milestone 2. This document does not create database objects, configure Supabase, or approve unresolved provider, retention, or platform decisions.

## 1. Purpose and Scope

This design records the current implementation separately from the charter's target architecture and proposes a normalized, owner-scoped data model for the approved product scope. It addresses Milestone 2 deliverables 1–4 and 10–12: system architecture, schema and ERD, fields and constraints, Supabase Auth/RLS, external-service boundaries, offline storage, synchronization, and conflict resolution.

The target covers Android, iOS, and web using one account and shared backend. It preserves the educational and safety boundaries: CelestCare does not diagnose, treat, prescribe, perform clinical assessment, or guarantee safety or suitability. Deterministic rules remain authoritative for eligibility and routine composition. Missing, incomplete, unverified, or conflicting ingredient information remains uncertain. AI may only explain information already evaluated by CelestCare.

This is not a detailed restatement of the requirements or acceptance criteria. `TRACK-002` spending-summary behavior and implementation mapping remain unresolved; this design does not define its calculations or map it to a table or feature.

## 2. Evidence and Current Implementation

### 2.1 Sources reviewed

- [Project charter](PROJECT_CHARTER_CelestCare.pdf), especially Sections II.A–H, Section III Milestone 2 deliverables 1–12, and Milestone 3.
- [Requirements analysis](requirements-analysis.md), including the approved scope, implementation status, privacy/offline interpretation, and unresolved `TRACK-002` mapping.
- [User stories, use cases, and acceptance criteria](user-stories-use-cases-acceptance-criteria.md), especially AC-034, AC-035, AC-036, AC-049, AC-050, AC-064, AC-065, AC-066, AC-067, AC-068, AC-069, and AC-078.
- [Feasibility, assumptions, constraints, and risks](feasibility-assumptions-risks.md).
- [README](../README.md), [data sources](DATA_SOURCES.md), [known limitations](KNOWN_LIMITATIONS.md), [research methodology](RESEARCH_METHODOLOGY.md), [safety model](SAFETY_MODEL.md), [build status](../BUILD_STATUS.md), and [development roadmap](github-planning/github-development-roadmap.md).
- Current implementation: `lib/state/model.ts`, `lib/persistence/db.ts`, `components/providers/AppProvider.tsx`, `lib/skincare/types.ts`, and the local skincare/weather modules.

Charter selections and requirements describe intended scope, not completed implementation. Repository observations below describe only the inspected code and documentation.

### 2.2 Existing implementation (not the target architecture)

**Status: Existing.** The current application is a Next.js/React/TypeScript web application. `AppProvider` stores a versioned `AppData` object in browser IndexedDB through a single `kv` object store and `root` record. The local model includes profile, inventory, journal, adherence, settings, weather cache, routine overrides, and routine history. Local deterministic safety and routine modules and a web Open-Meteo integration exist. README and known limitations state that there is no hosted account or cloud synchronization, no OCR engine, and no product-database lookup. Product-label and journal photos remain in IndexedDB and are not uploaded.

The current provider also selects a separate `celestcare-demo` IndexedDB database and can seed illustrative demo data. This is an existing implementation detail only. **The target architecture has no demo mode and no separate demo database.** Sample fixtures may be used for tests or development, but not as a second application database or user-facing target feature.

The current local data shape is not the proposed normalized PostgreSQL schema. Local IndexedDB persistence does not establish hosted persistence, backend-enforced authorization, or synchronization across devices.

### 2.3 Component status register

Status labels are: **Existing**, **Planned**, **Proposed**, **Candidate**, and **TBD**. “Planned” denotes charter scope pending implementation; it is not a claim that work is complete.

| Component | Status | Evidence or target distinction |
|---|---|---|
| Current Next.js/React web app and IndexedDB state | **Existing** | Current browser implementation; local-only persistence. |
| Current demo database selection and seed data | **Existing** | Present in current provider; excluded from target and to be removed separately. |
| Expo, React Native, React Native Web, and TypeScript shared foundation | **Planned** | Charter-selected target for Android, iOS, and web; migration is not complete. |
| One local application database per device/install | **Proposed** | Required to support selected offline workflows; cross-platform storage technology and migration plan remain undecided. |
| Supabase Auth, PostgreSQL, Storage, and RLS | **Planned** | The `celestcare-dev` project and local public environment values are in use. The production project is deferred; additional Auth flow configuration, application integration, schema, RLS, and Storage remain pending. |
| Normalized owner-scoped schema in this document | **Proposed** | Design proposal, not a migration or created database. |
| Local deterministic skincare and routine rules | **Existing** | Local implementation evidence only; shared-platform parity is not established. |
| Shared-platform data-access and synchronization boundaries | **Proposed** | Design in this document; no sync implementation is evidenced. |
| Private cloud storage for user photos | **Planned** | Charter target; current photos remain local and are not uploaded. |
| Open-Meteo | **Candidate pending validation; existing locally** | Current web integration exists. Validate endpoints, terms, attribution, limits, and platform behavior before target-provider approval. |
| Google Gemini API | **Candidate** | Not a finalized provider or model; prototype, cost, privacy, and grounding review remain. |
| OCR/label extraction provider and approach | **TBD** | User review before saving extracted text remains required. |
| Product/ingredient information sources | **TBD** | No product-database lookup exists; sources and access terms are undecided. |
| `TRACK-002` spending-summary mapping and calculations | **TBD** | Included charter requirement, but behavior and implementation mapping remain unresolved. |

### 2.4 Current implementation view

```mermaid
flowchart LR
  Browser["Web browser: Next.js / React"] --> Provider["AppProvider and local domain modules"]
  Provider --> IndexedDB["IndexedDB: one AppData root record"]
  Provider -. "optional current demo selection" .-> DemoDB["Existing celestcare-demo database"]
  Provider -->|"online weather request"| OpenMeteo["Open-Meteo"]
  Provider -. "no hosted account or cloud sync" .-> NoCloud["No Supabase Auth / PostgreSQL / Storage integration"]
```

The dashed demo path is shown only to describe existing code. It is deliberately absent from the target architecture below.

## 3. Proposed Target Architecture

### 3.1 Architecture view

**Status: Proposed design over charter-selected components.** The target is one shared account and backend, with a local application database on each device and one shared cloud PostgreSQL database. Each local database is a cache/work queue for that installation, not an independent account or demo database.

```mermaid
flowchart LR
  subgraph Clients["Charter target clients"]
    Android["Android app<br/>Expo / React Native"]
    IOS["iOS app<br/>Expo / React Native"]
    Web["Web app<br/>React Native Web"]
  end

  subgraph Device["Each device or browser installation"]
    UI["Shared UI and platform adapters"]
    Domain["Domain services<br/>deterministic safety and routine rules"]
    Repo["Repositories / data-access boundary"]
    LocalDB["One local application database"]
    Outbox["Durable local outbox<br/>queued mutations and retry state"]
    UI --> Domain
    Domain --> Repo
    Repo <--> LocalDB
    Repo --> Outbox
  end

  Android --> UI
  IOS --> UI
  Web --> UI

  Repo <-->|"authenticated API calls;<br/>RLS on every private row"| Supabase["Supabase client/API boundary"]
  Outbox -->|"retry; acknowledgement; conflict response"| Supabase
  Supabase --> Auth["Supabase Auth"]
  Supabase --> Postgres["Shared PostgreSQL"]
  Supabase --> Storage["Private Supabase Storage"]

  Domain -. "online only; evaluated context only" .-> AI["AI explanation adapter<br/>Gemini is a candidate"]
  UI -. "online only; permission-aware location" .-> Weather["Open-Meteo<br/>candidate pending validation"]
  UI -. "online only; provider TBD" .-> OCR["OCR / label extraction"]
  Repo -. "online lookup; sources TBD" .-> Catalog["Product / ingredient information sources"]
```

The AI, OCR, and product-information boxes identify integration boundaries, not completed integrations. API keys and other secrets must remain server-side. The final placement of weather and other provider calls (client adapter or authenticated server function) is a deployment/security decision; location is used only with permission or manual city selection.

### 3.2 Client and backend boundaries

1. **Presentation clients:** Android, iOS, and web render workflows and call domain/repository interfaces. Platform-specific capabilities (camera, location, notifications, and local storage) sit behind adapters rather than changing safety decisions.
2. **Domain services:** deterministic rule and routine logic consume explicit profile, product, allergy/restriction, and context inputs. They return evaluated outputs and warnings. An AI response cannot add a product, remove a block, decide eligibility, or override a rule-based routine. Online explanations may describe only evaluated information and must retain uncertainty.
3. **Repositories:** validate and persist domain records locally first where the approved offline workflow applies; queue supported mutations with stable client-generated IDs; submit authenticated changes; surface pending, acknowledged, retry, failure, and conflict states. UI code must not implement owner authorization by filtering alone.
4. **Supabase data boundary:** authenticated clients use the Supabase API with the user's session. PostgreSQL RLS authorizes every private read and write. The public publishable key (or legacy anon key) is not an authorization mechanism. A service-role key must never be embedded in a client. Any privileged server function must authenticate the user, validate ownership, and restrict its operation.
5. **Storage boundary:** the client uploads/downloads only through private Storage policies and owner-scoped paths. A private bucket and object policy must prevent cross-account access. Signed URLs, if used, must be short-lived and issued only after authorization.
6. **External adapters:** Open-Meteo is a candidate pending validation of current terms, attribution, limits, and service behavior. Gemini remains a candidate; OCR and product/ingredient sources remain TBD. External integrations must return explicit failures and must not fabricate successful data.

### 3.3 Identity, ownership, and Row Level Security

Supabase Auth is the identity authority. `profiles.id` is the same UUID as `auth.users.id`; application tables do not duplicate authentication credentials. Every private table carries a non-null `user_id` referencing `profiles.id`, or uses `id` as the owner key for `profiles` itself. Private child relationships use composite foreign keys containing `user_id` where appropriate, so a child row cannot point to another owner's parent even if an identifier is supplied by a client.

**RLS is mandatory on every private table.** Default access is deny. Owner policies use `auth.uid()` for both row visibility and writes (`USING` and `WITH CHECK`). For example, an owner-scoped row is visible or mutable only when `user_id = auth.uid()`; `profiles` uses `id = auth.uid()`. Policies must cover `SELECT`, `INSERT`, `UPDATE`, and `DELETE` as applicable. Related-row checks and composite foreign keys must prevent changing a row's owner or linking it to another user's data.

Shared reference tables (such as the four fixed routine contexts and an approved goal/ingredient vocabulary) are read-only to ordinary clients. Any updates to these reference values require a controlled administrative or migration path. Catalog reference access does not make user product records public.

Private Supabase Storage objects use a private bucket. Object names are owner-scoped (for example, `<auth-user-id>/<object-id>`), and `storage.objects` policies validate the authenticated owner for read, insert, update, and delete. The metadata row's `user_id` must match the path owner. A bucket path is not a substitute for authorization. No current photo is uploaded by this design document.

Account deletion, record deletion, object cleanup, backup retention, and recovery guarantees need a separately approved policy and implementation. This design does not choose hard-delete versus soft-delete behavior or a retention period.

## 4. Proposed Normalized Database Schema

**Status: Proposed.** The tables below are a logical PostgreSQL design, not created tables or migrations. UUIDs are used for application-owned row identifiers to support offline creation; reference-table codes may use stable text keys. All user-owned tables include `user_id` and an owner-scoped policy. Fields are illustrative schema requirements, with PostgreSQL `CHECK`, `UNIQUE`, and foreign-key constraints called out below.

**Type conventions:** application IDs and owner IDs are `uuid`; stable lookup codes are `text`; free-form notes, labels, and source URLs are `text`; local calendar dates are `date`; instants are `timestamptz` stored in UTC; times of day are `time`; enum-like values are `text` constrained by `CHECK`; prices are `numeric(12,2)` with a three-letter `char(3)` currency code when supplied; quantities are nonnegative `numeric`; ordering and bounded counts are `integer`; versions are positive `bigint`; flags are `boolean`. Repeated values use child tables rather than serialized arrays. `jsonb` is limited to conflict values or bounded evaluated-context snapshots that need to preserve their captured shape.

### 4.1 Identity, profile, and preferences

| Table | Primary key and owner | Fields and relationships | Key constraints |
|---|---|---|---|
| `profiles` | `id uuid PK`; same value as `auth.users.id` | `display_name`, `skin_type`, `sensitivity_level`, `fragrance_sensitive`, `routine_length`, `morning_time`, `evening_time`, `outdoor_exposure`, `pregnancy_status`, `climate_note`, `medication_notes`, `dermatologist_guidance`, `needs_professional_care`, `professional_care_note`, `created_at`, `updated_at`, `version` | `id` FK to Auth user; checks for enumerated values; version positive. Sensitive profile fields are private. |
| `profile_concerns` | Composite PK `(user_id, concern)`; owner `user_id` | User-entered concern values belonging to a profile | `user_id` FK to `profiles.id`; concern non-empty; no unsupported clinical inference. |
| `goal_catalog` | `goal_code PK`; shared reference | Stable goal code and display label | Read-only to ordinary clients; seeded codes must match the approved goal vocabulary. |
| `user_goals` | Composite PK `(user_id, goal_code)`; owner `user_id` | `priority`, `created_at`; FK to `goal_catalog` | `priority > 0`; unique owner/goal; only selected goals are stored. |
| `user_preferences` | `user_id PK`; owner `user_id` | `theme`, `updated_at`, `version` | Theme constrained to `light`, `dark`, or `system`; synchronized across platforms as required by AC-078. This table does not imply that every setting synchronizes. |
| `user_allergies` | `id uuid PK`; owner `user_id`; unique `(user_id,id)` | `kind` (`confirmed`, `suspected`, `prior-reaction`), `label`, `severity`, `notes`, timestamps | Severity constrained to the domain values; private and owner-scoped. |
| `allergy_terms` | `id uuid PK`; owner `user_id` | `allergy_id`, optional `ingredient_id`, optional `raw_term`; linked to `user_allergies` and optionally `ingredient_catalog` | Composite owner FKs; exactly one of normalized ingredient reference or non-empty custom term; a missing match is not evidence of safety. |
| `user_restrictions` | `id uuid PK`; owner `user_id` | `restriction_kind`, optional `ingredient_id`, optional `ingredient_class`, optional `raw_term`, `instruction`, timestamps | Composite owner FK; check that exactly one restriction target is populated; distinct from recorded allergy and label/prescriber restrictions. |

`profiles` holds profile-level preferences and safety context currently represented by `UserProfile`. `profile_concerns` and `user_goals` avoid storing repeated collections as an unstructured profile blob. The `user_preferences` row contains the explicitly shared theme setting. Account-level and device-local preference scope is defined in Section 5; location and consent are not automatically synchronized.

### 4.2 Ingredients, inventory, restrictions, and reactions

| Table | Primary key and owner | Fields and relationships | Key constraints |
|---|---|---|---|
| `ingredient_catalog` | `id uuid PK`; shared reference | `canonical_name`, `normalized_name`, optional `ingredient_class`, `verification_status`, optional `source_name`, `source_url`, `retrieved_at` | Unique normalized name where approved; ordinary clients read-only. Source/provider coverage remains TBD; a catalog match does not establish product contents or safety. |
| `products` | `id uuid PK`; owner `user_id`; unique `(user_id,id)` | `name`, `brand`, `category`, `status`, `ingredient_list_status`, `provenance_source`, `provenance_detail`, `source_url`, `retrieved_at`, `texture`, `instructions`, `frequency`, `amount_guidance`, `wait_time`, `application_period`, `prescription`, `prescriber_instructions`, `spf`, `broad_spectrum`, `water_resistant`, `water_resistant_minutes`, `opened_date`, `expiry_date`, `pao_months`, `remaining_status`, optional `remaining_quantity`, optional `quantity_unit`, `introduced_at`, `new_product`, `moisturizer_weight`, `barcode`, timestamps, `version` | `user_id` FK to profile; checks for domain enums, including `application_period` (`am`, `pm`, `both`, `as-needed`), nonnegative SPF/quantity, nonnegative PAO, and allowed water-resistance values; no purchase price/seller fields here. |
| `product_ingredients` | `id uuid PK`; owner `user_id` | `product_id`, `position`, `raw_label_name`, optional `ingredient_id`, optional `concentration_text`, optional `unmatched`, `is_active`, `verification_status`, `source_kind`, `source_detail`, optional `source_url`, `retrieved_at` | Composite FK `(user_id,product_id)`; optional FK to shared catalog; unique `(user_id,product_id,position)`; `unmatched` maps the existing `ProductIngredient.unmatched` field; extracted/unconfirmed and incomplete data remain explicitly uncertain. |
| `product_schedules` | `product_id PK`; owner `user_id` | `period`, optional `times_per_week`, `exact` | Composite FK to `products`; period constrained to `am`, `pm`, or `both`; optional weekly frequency constrained to 1–7. |
| `product_benefits` | `id uuid PK`; owner `user_id` | `product_id`, `position`, `benefit_text` | Composite FK `(user_id,product_id)`; non-empty benefit text; unique `(user_id,product_id,position)` preserves the existing ordered `Product.benefits` list without embedding an array. |
| `product_restrictions` | `id uuid PK`; owner `user_id` | `product_id`, `ingredient_class`, `instruction_text`, `source_kind` (`label` or `prescriber`) | Composite FK to `products`; class constrained to approved domain values; do-not-combine rules remain distinguishable from user restrictions. |
| `product_reactions` | `id uuid PK`; owner `user_id` | `product_id`, `reaction_date`, `severity`, `emergency`, `description`, `ongoing` | Composite FK to `products`; severity constrained to recorded values; timestamps/date are explicit. |

The product's recorded ingredient text and its provenance are stored separately from any normalized ingredient vocabulary. Unknown, incomplete, extracted-unconfirmed, or conflicting records must not be upgraded to verified merely because a lookup returned no conflict. No product database or OCR provider is introduced here.

Enum checks should match the existing `ProductCategory`, `ProductStatus`, `IngredientListStatus`, `ProvenanceSource`, `ApplicationPeriod`, `RemainingAmount`, and `MoisturizerWeight` unions. The existing `illustrative-demo` provenance marker is restricted to development/test fixtures and does not create target demo inventory or mode.

### 4.3 Purchases, confirmed product use, journal, and photos

| Table | Primary key and owner | Fields and relationships | Key constraints |
|---|---|---|---|
| `purchase_records` | `id uuid PK`; owner `user_id` | `product_id`, `event_kind` (`purchase` or `replenishment`), required `purchase_date`, optional `price_amount`, optional `currency_code`, optional `seller_or_store`, optional `notes`, `created_at`, `version` | Composite FK to `products`; purchase date is `NOT NULL`; price amount is nonnegative and paired with its original three-letter currency code when supplied. AC-050 says a record “can include” purchase date, price, seller/store, and repurchase history; price and seller/store remain optional under that wording, but all are represented. Each purchase/replenishment is a separate dated row, providing repurchase history. No currency conversion or spending-summary calculation is defined. |
| `product_use_events` | `id uuid PK`; owner `user_id` | `product_id`, `used_at`, optional `notes`, required `client_event_id NOT NULL` | Composite FK to `products`; product, use timestamp, and idempotency identifier are required; unique `(user_id, client_event_id)` for retry-safe offline submission. Written only on explicit user confirmation, not routine display. |
| `journal_entries` | `id uuid PK`; owner `user_id`; unique `(user_id,id)` | `entry_date`, `comfort`, `dryness_oiliness`, `irritation`, `breakouts`, `notes`, `emergency_symptoms`, `created_at`, `updated_at`, `version` | `user_id` FK to profile; checks for recorded categorical values; client-generated ID supports offline creation. |
| `journal_photos` | `id uuid PK`; owner `user_id` | `journal_entry_id`, private `storage_object_path`, `media_type`, `byte_size`, `created_at` | Composite FK to journal entry; path unique; positive size and approved media-type validation; photo is optional. |
| `product_label_photos` | `id uuid PK`; owner `user_id` | `product_id`, private `storage_object_path`, `media_type`, `byte_size`, `captured_at`, `created_at` | Composite FK to product; path unique; positive size and approved media-type validation. Storage upload is planned, not current behavior. |

Purchase history, confirmed product-use history, and routine adherence are different event types and remain in separate tables. AC-050's exact wording is: “Given a purchase or replenishment occurs, when I record it, then the record can include purchase date, price, seller/store, and repurchase history.” The schema includes each detail; the date is required for a dated event, while price and seller/store remain optional because the criterion says “can include.” A purchase's price is stored as entered in its original currency; no conversion behavior is introduced. A use event requires explicit confirmation. AC-049 product-use history is queried from `product_use_events`; the latest-use date is `MAX(used_at)` for the owner and product, not a separately maintained `products.last_used_at` field. An adherence event records a completed or skipped routine step; it is not inferred from product use.

### 4.4 Routine contexts, saved preferences, generated history, and adherence

| Table | Primary key and owner | Fields and relationships | Key constraints |
|---|---|---|---|
| `routine_contexts` | `context_code PK`; shared reference | `period`, `activity`, display label | Seed exactly `morning_outdoors`, `morning_at_home`, `evening_going_out`, and `evening_at_home`; read-only to ordinary clients. |
| `routine_preferences` | `id uuid PK`; owner `user_id`; unique `(user_id,id)` and `(user_id,context_code)` | `context_code`, `routine_mode`, `is_default_context`, `updated_at`, `version` | Composite FK to `routine_contexts`; routine mode constrained to approved modes; a partial unique index allows at most one default context per user. |
| `routine_preference_steps` | `id uuid PK`; owner `user_id` | `routine_preference_id`, `step_order`, `product_id`, `action` (`include` or `exclude`) | Composite owner FKs to preference and product; unique `(user_id,routine_preference_id,step_order)`; reordering updates the saved preference only when the user saves it. |
| `routine_snapshots` | `id uuid PK`; owner `user_id`; unique `(user_id,id)` | `context_code`, `generated_at`, `routine_mode`, `rule_engine_version`, `input_fingerprint`, optional evaluated-context metadata | Composite FK to context; immutable generated snapshot semantics; no spending rules or AI decision state. |
| `routine_snapshot_steps` | `id uuid PK`; owner `user_id`; unique `(user_id,id)` | `routine_snapshot_id`, optional `product_id`, `product_name_snapshot`, `period`, `step_order`, `disposition` (`included` or `excluded`), `reason_code`, `warning_level` | Composite owner FK to snapshot and, when present, product; warning and disposition use domain values; snapshot retains the generated explanation/warning context. |
| `adherence_events` | `id uuid PK`; owner `user_id`; unique `(user_id, client_event_id)` | required `client_event_id NOT NULL`, required `event_date`, required `event_at`, required `period`, optional `context_code`, optional `routine_snapshot_id`, optional `routine_snapshot_step_id`, required `product_id`, `action` (`completed` or `skipped`), optional `skip_note`, `version` | Owner-scoped FKs; `client_event_id` is required for retry-safe synchronization; `product_id` and `period` map the existing required `AdherenceEvent` fields; period/action/date constraints; a supplied context must match its period; created only by an explicit completed/skipped action. |

This models AC-034 by representing each of the four contexts and the user's default context; AC-035 by keeping per-context saved steps separate from temporary overrides; and AC-036 by retaining warnings on manually selected flagged products and restoring a generated routine without overwriting saved preferences. A saved preference belongs to one context, and its ordered steps are separate from an immutable generated snapshot. Adherence events record what the user explicitly did, not what the generator displayed. A temporary add/remove/reorder/selection override remains device-local until the user explicitly saves it as a preference.

Snapshot fields and cached user data may themselves be sensitive. The design does not set a retention period or guarantee recovery; deletion and retention behavior requires approval.

### 4.5 Synchronization and conflict records

| Table or store | Primary key and owner | Fields and relationships | Key constraints |
|---|---|---|---|
| `sync_devices` | `id uuid PK`; owner `user_id`; unique `(user_id,id)` | `platform`, `created_at`, `last_seen_at`, optional `revoked_at` | Owner FK; platform constrained to supported client types; device registration does not grant data access by itself. |
| `sync_device_entity_cursors` | Composite PK `(user_id,device_id,entity_type,entity_id)`; owner `user_id` | `last_acknowledged_version`, `acknowledged_at` | Composite owner FK to `sync_devices`; tracks the last server version each device has acknowledged for an entity so offline base versions remain evaluable. |
| Local outbox (device-local, not PostgreSQL) | `mutation_id uuid PK`; local device scope | `entity_type`, `entity_id`, operation, `base_server_version`, changed-field set, validated payload, `created_at`, attempt count, retry time, state, last error | Stable mutation ID reused on retries; pending data remains until outcome is known; local storage implementation and encryption/key handling need design validation. |
| `sync_receipts` | `id uuid PK`; owner `user_id` | required `client_mutation_id NOT NULL`, `entity_type`, `entity_id`, outcome, resulting version, received/acknowledged timestamps | Unique `(user_id, client_mutation_id)` provides server-side idempotency; only successful durable processing is acknowledged. |
| `sync_change_log` | `id uuid PK`; owner `user_id` | `entity_type`, `entity_id`, `server_version`, exact changed-field names, `client_mutation_id`, `created_at` | Unique `(user_id,entity_type,entity_id,server_version)`; the server compares entries after a mutation's `base_server_version` through the current version to identify overlapping field edits. |
| `sync_conflicts` | `id uuid PK`; owner `user_id` | `entity_type`, `entity_id`, `field_name`, `base_version`, `server_version`, base/local/server values, `status`, optional user choice, `created_at`, `resolved_at` | Private, owner-scoped; unresolved conflicts remain visible until the user chooses which same-field value to retain; conflict-value retention is TBD. |

Every synchronized mutable record carries an `updated_at` and monotonically increasing `version`. The local outbox is durable across app restarts and keeps a supported offline mutation until its result is known. A mutation is validated locally, assigned a stable ID, and submitted with its base version and changed-field set.

Each mutation must be processed inside one PostgreSQL transaction, exposed through a narrowly scoped database function/RPC or an equivalent trusted backend transaction boundary. Within that transaction the backend must authenticate the caller, validate ownership of the entity and related rows, lock/read the relevant version, check the submitted base version, compute the changed fields, apply a safe mutation or record a conflict, and write its `sync_receipt` and any `sync_change_log` entry. The transaction commits all of those effects together or rolls them all back. Separate independent API calls for the row mutation, ownership/version checks, receipt, or change log do not provide this atomicity. A conflict response is durably recorded; the client's local values remain available in conflict state until the user resolves it.

This implements the design intent of AC-067: when connectivity returns, synchronization retries supported queued entries and reports pending, retrying, failed, acknowledged, or conflict states. A definitive validation/authorization failure is shown to the user; it is not represented as a successful sync and the user's local draft is not silently discarded. The client removes a successfully applied outbox item only after durable acknowledgement; retries use the same mutation ID so a lost response does not duplicate the event.

For concurrent edits, the server reads the retained `sync_change_log` entries for that entity with versions greater than the submitted `base_server_version` and up to the current version. It intersects their exact changed-field names with the mutation's changed-field set (AC-068 and AC-069):

- If different fields changed, it applies the independent field changes where safe and preserves both changes.
- If the same field changed incompatibly, it stores a conflict and asks the user which version to retain. No last-write-wins rule, timestamp winner, or silent overwrite is used.
- The user's choice is submitted as a new versioned mutation against the latest server version. The conflict is resolved only after that result is acknowledged.

Conflict records and change logs contain private metadata and potentially sensitive values, so they require the same RLS and access protections as the original data. Conflict cleanup, deletion-versus-edit behavior, and retention periods remain unresolved design decisions.

Because `entity_type` and `entity_id` in sync metadata are polymorphic and cannot use a normal single-table foreign key, the server must allowlist entity types and verify that the referenced row belongs to `auth.uid()` in the same transaction. RLS on the sync tables alone is not sufficient to authorize a referenced entity.

No fixed change-history retention period is selected. Keep enough change-log entries to evaluate every possible pending base version, including offline operations represented by a device's last acknowledged entity cursor, and every unresolved conflict. Do not prune an entry while a pending operation, stale device cursor, or unresolved conflict may depend on it. If the required history is unavailable, the server must not guess or overwrite; it must require safe reconciliation and, where fields conflict, the user's choice. Any later cleanup policy must preserve these invariants and be approved.

### 4.6 Referential integrity and deletion constraints

Every private table has an owner foreign key, and private children use composite owner-aware FKs to their parents. Indexes should begin with `user_id` for common owner-scoped reads and include foreign keys, event dates, context, and status columns used in actual queries. Add indexes only after query patterns are validated.

This design intentionally does **not** invent cascade, soft-delete, or retention behavior. PostgreSQL's restrictive default behavior is safer than silently orphaning dependent data. Before implementation, approve how product deletion interacts with purchases, photos, product-use, reactions, routines, and adherence; how account deletion removes profile rows and Storage objects; how offline deletion markers prevent stale devices from recreating deleted records; and what backup/conflict retention applies. Until then, a deletion transaction must fail explicitly if its approved handling of dependent records cannot be completed. Do not claim deletion success on a partial database or Storage failure.

### 4.7 Coverage of existing application types

| Existing type or field group | Target representation or treatment |
|---|---|
| `Product` identity, category/status, ingredient-list status, provenance, usage instructions, application period, prescription details, SPF/water resistance, opened/expiry/PAO dates, remaining amount, new-product flag, moisturizer weight, barcode, and timestamps | `products`, `product_ingredients`, `product_schedules`, and `product_restrictions`; `application_period` includes `as-needed`. Purchase date is moved to `purchase_records`; reactions and label photos use their own tables. |
| `Product.benefits: string[]` | `product_benefits`, with one owner-scoped row per benefit and position. Routine-generated `PlannedStep.benefits` are distinct display output, not product inventory benefits. |
| `ProductIngredient.unmatched` | Optional `unmatched` field on `product_ingredients`, alongside the raw ingredient name and optional normalized catalog reference. It does not change ingredient verification status. |
| `UserProfile` fields, including skin type, sensitivity, concerns, goal priorities, allergies, fragrance sensitivity, professional-care notes, routine length/times, outdoor exposure, pregnancy status, medication notes, and timestamps | `profiles`, `profile_concerns`, `user_goals`, `user_allergies`, and `allergy_terms`. All are private account data. |
| `JournalEntry` date, comfort, dryness/oiliness, irritation, breakouts, notes, emergency flag, and creation time | `journal_entries`; optional `photoDataUrl` becomes private `journal_photos` metadata/object storage, not a PostgreSQL data URL. |
| `AdherenceEvent` date, period, required product ID, action, and event time | `adherence_events` with required product and period fields. `routine_contexts.period` can validate a supplied context. |
| Persisted `RoutineSnapshot` fingerprint, generation time, mode, morning/evening product IDs, and excluded product IDs | `routine_snapshots` and ordered `routine_snapshot_steps`; period and disposition distinguish morning/evening and excluded IDs. `RoutineProfile` is stored as a routine mode. |
| `RoutineOverrides` hidden/forced product IDs | Device-local temporary overrides; they do not alter synchronized `routine_preferences` unless explicitly saved. |
| Runtime `PlannedStep` copy and evidence fields (`purpose`, `why`, benefits, limitations, compatibility notes, amount, wait time, evidence claim IDs, and safety note) | These are produced for routine display but are not fields in the current persisted `RoutineSnapshot`. The schema does not claim that they are retained as historical snapshots; exact historical replay would need a separate approved persistence decision. |
| `Settings.theme`, `routineMode`, `temperatureUnit`, `location` (including coordinates/source/consent time), and `useDemoWeather` | Theme and saved routine preferences are account-level as described in Section 5. Temperature unit, location/consent, and weather cache remain device-local. `useDemoWeather` is current illustrative/development behavior only and is not a target setting or demo mode. |
| `AppData` onboarding progress, weather cache, root version, and local UI state | Remain device-local implementation state unless a requirement explicitly calls for synchronization; no additional cloud tables are introduced for them. |

## 5. Data Synchronization Scope

### 5.1 Shared cloud records

The same authenticated account should receive its owner-scoped profile, goals, allergy/restriction data, inventory and ingredient provenance, purchases, confirmed product-use events, journal entries, saved routine preferences, generated routine history where retained, adherence events, and theme preference across supported clients. These are account records, not platform-specific accounts. Theme synchronization is explicitly required by AC-078. Saved routine contexts, customizations, and routine mode are account-level preferences represented by `routine_preferences`; the current global `Settings.routineMode` maps to the user's saved routine preferences rather than a device-only setting.

Previously synchronized inventory, saved routines, and previously loaded journal entries remain viewable offline. Offline routine completion/skips and journal notes are retained locally and queued for synchronization after reconnection. These entries are not available to other devices until synchronization succeeds.

This preserves AC-064 (offline viewing), AC-065 (local retention of supported offline entries), and AC-066 (clear online-only limitations for weather, online ingredient lookup, AI explanations, and cloud synchronization).

### 5.2 Account-level and device-local preferences

| Preference or setting | Scope |
|---|---|
| Selected theme (`light`, `dark`, or `system`) | Account-level; synchronize across supported platforms as AC-078 requires. For `system`, the saved choice is shared but the actual light/dark resolution follows each device's OS setting locally. |
| Profile fields, goals, allergy/restriction records, saved routine contexts, customizations, and routine mode | Owner-scoped account data shared through PostgreSQL and available in the local working set. Saved preferences sync; temporary overrides do not. |
| Temperature unit | Device-local unless an approved requirement later requires synchronization. |
| Location label/coordinates, whether manually selected or from geolocation, source, permission, and consent timestamp | Device-local. Do not automatically synchronize location or consent across devices without an approved purpose and user-facing consent decision. |
| Weather cache, onboarding progress, loading/UI state, and transient hidden/forced product overrides | Device-local. |
| `useDemoWeather` | Exists only in the current settings type for an illustrative weather scenario. It is not a target setting, user-facing demo mode, or separate database feature. Sample fixtures may be used only for development/tests. |
| Notification schedule/token and other platform-specific settings | Device-local unless an approved requirement specifies shared behavior; no existing `Settings` field establishes cross-device synchronization for them. |

Each device/install has one local application database containing the synchronized working set required by approved offline workflows and the durable outbox. Local device settings and caches remain there as well. The current `Settings.theme` default is dark, but the approved target behavior in AC-077 defines light as the default; do not carry the existing local default into the target.

The exact local storage technology and migration path are **Proposed/TBD** by platform: the existing web implementation uses IndexedDB, but this does not establish the mobile implementation. Encryption at rest, key management, local database backup behavior, and logout/account-switch cleanup require security and platform validation.

Weather updates, online ingredient lookup, AI explanations, and cloud synchronization require connectivity. The charter's Section II.C.7 wording lists AI explanations and cloud synchronization as out of scope, conflicting with Sections II.A.11/19, II.D, and II.F. The approved requirements-baseline interpretation is preserved here: these are included online capabilities and are unavailable offline, not excluded features.

## 6. External Integrations and Provider Decisions

| Technology/service | Status | Architecture boundary and unresolved work |
|---|---|---|
| Expo / React Native / React Native Web / TypeScript | **Planned** | Charter-selected shared implementation baseline for Android, iOS, and web; migration and platform validation pending. |
| Supabase Auth / PostgreSQL / Storage / RLS | **Planned** | The `celestcare-dev` project and local public environment values are in use. The production project is deferred; additional Auth flow configuration, application integration, schema, RLS, Storage rules, and authorization tests remain pending. |
| Open-Meteo | **Candidate pending validation; existing locally** | Existing web weather integration. Revalidate terms, attribution, limits, endpoint behavior, outages, location privacy, and stale/missing-data fallback before target-provider approval. |
| Google Gemini API | **Candidate** | Candidate for grounded educational explanations only. Final provider/model/tier, privacy terms, cost, server-side key handling, and output validation are undecided. |
| OCR / label extraction | **TBD** | Provider and approach not selected. Extracted data remains provisional and requires user review/correction before saving or influencing rules. |
| Product/ingredient information sources | **TBD** | No product-database lookup is implemented. Specific sources, access terms, provenance, coverage, and update process need approval. |
| Local database technology by platform | **TBD** | One local DB per device is the design goal; IndexedDB is current web evidence, not a selected cross-platform persistence strategy. |

The charter permits changing a provider, model, or tier after testing, privacy, cost, or compatibility review. This flexibility is not approval of any candidate. The rule engine remains the authority even if an AI provider is later selected.

## 7. Mermaid ERD

The ERD shows logical ownership and relationships. Fields, checks, and status are specified in Section 4. It does not claim that tables or Storage objects already exist. `AUTH_USERS` is Supabase-managed; it is not an application-created table.

```mermaid
erDiagram
  AUTH_USERS ||--|| PROFILES : "identity"
  PROFILES ||--o{ PROFILE_CONCERNS : "records"
  PROFILES ||--o{ USER_GOALS : "selects"
  GOAL_CATALOG ||--o{ USER_GOALS : "defines"
  PROFILES ||--|| USER_PREFERENCES : "owns"
  PROFILES ||--o{ USER_ALLERGIES : "records"
  USER_ALLERGIES ||--o{ ALLERGY_TERMS : "matches"
  INGREDIENT_CATALOG ||--o{ ALLERGY_TERMS : "optional reference"
  PROFILES ||--o{ USER_RESTRICTIONS : "sets"
  INGREDIENT_CATALOG ||--o{ USER_RESTRICTIONS : "optional reference"

  PROFILES ||--o{ PRODUCTS : "owns"
  PRODUCTS ||--o{ PRODUCT_INGREDIENTS : "lists"
  INGREDIENT_CATALOG ||--o{ PRODUCT_INGREDIENTS : "optional match"
  PRODUCTS ||--o| PRODUCT_SCHEDULES : "has"
  PRODUCTS ||--o{ PRODUCT_BENEFITS : "records"
  PRODUCTS ||--o{ PRODUCT_RESTRICTIONS : "label constraints"
  PRODUCTS ||--o{ PRODUCT_REACTIONS : "reaction history"
  PRODUCTS ||--o{ PURCHASE_RECORDS : "purchase history"
  PRODUCTS ||--o{ PRODUCT_USE_EVENTS : "confirmed use"
  PRODUCTS ||--o{ PRODUCT_LABEL_PHOTOS : "optional label image"

  PROFILES ||--o{ JOURNAL_ENTRIES : "records"
  JOURNAL_ENTRIES ||--o{ JOURNAL_PHOTOS : "optional photos"
  PROFILES ||--o{ ADHERENCE_EVENTS : "records"
  PRODUCTS ||--o{ ADHERENCE_EVENTS : "required product"

  ROUTINE_CONTEXTS ||--o{ ROUTINE_PREFERENCES : "context"
  PROFILES ||--o{ ROUTINE_PREFERENCES : "saves"
  ROUTINE_PREFERENCES ||--o{ ROUTINE_PREFERENCE_STEPS : "orders"
  PRODUCTS ||--o{ ROUTINE_PREFERENCE_STEPS : "required product step"
  ROUTINE_CONTEXTS ||--o{ ROUTINE_SNAPSHOTS : "context"
  PROFILES ||--o{ ROUTINE_SNAPSHOTS : "generates"
  ROUTINE_SNAPSHOTS ||--o{ ROUTINE_SNAPSHOT_STEPS : "contains"
  PRODUCTS ||--o{ ROUTINE_SNAPSHOT_STEPS : "optional product"
  ROUTINE_SNAPSHOT_STEPS ||--o{ ADHERENCE_EVENTS : "may be logged"
  ROUTINE_SNAPSHOTS ||--o{ ADHERENCE_EVENTS : "may be referenced"

  PROFILES ||--o{ SYNC_DEVICES : "registers"
  SYNC_DEVICES ||--o{ SYNC_DEVICE_ENTITY_CURSORS : "acknowledges"
  PROFILES ||--o{ SYNC_RECEIPTS : "owns"
  PROFILES ||--o{ SYNC_CHANGE_LOG : "owns"
  PROFILES ||--o{ SYNC_CONFLICTS : "resolves"
```

The optional product references in history allow the schema to express a generated step or event without requiring that every event originate from an active inventory row. Their final nullability and deletion behavior must be implemented consistently with the approved record-retention and deletion policy; the diagram does not authorize retaining deleted personal data.

## 8. Implementation and Validation Notes

This document is design-only. Before implementation, the design should be reviewed against Milestone 2 deliverables and then validated through:

- Schema and migration review for required owner keys, foreign keys, uniqueness, checks, and indexes.
- Authenticated two-account isolation tests for every private table and Storage object, including attempted cross-owner reads and writes.
- Sync tests for offline queue persistence, retry after interrupted requests, idempotent duplicate delivery, server acknowledgement, independent-field merge, and a user-resolved same-field conflict.
- Tests that previously synchronized inventory, saved routines, and loaded journal entries remain available offline; offline routine outcomes and journal notes synchronize after reconnection.
- Cross-platform verification on selected Android, iOS, and web targets. No supported version matrix or physical-device access is asserted here.
- Validation of deletion, local data cleanup, Storage cleanup, and retention after their decisions are approved.

Passing local-web tests alone would not demonstrate hosted authorization, mobile parity, or synchronization behavior.

## 9. Issue #5 Acceptance-Criteria Mapping

| Issue #5 acceptance criterion | Design coverage |
|---|---|
| 1. Architecture diagrams identify mobile, web, backend, storage, and external integrations. | Sections 2.4 and 3.1 distinguish current implementation from the target and diagram Android, iOS, web, local storage, Supabase Auth/PostgreSQL/Storage, Open-Meteo, AI candidate, OCR TBD, and product/ingredient sources TBD. |
| 2. ERD/table/field constraints cover approved user-owned records. | Sections 4 and 7 define owner-scoped tables, keys, foreign keys, relationships, and constraints for profiles, goals, allergies, preferences, products and benefits, ingredients, reactions, restrictions, purchases, confirmed product-use history, journal/photos, routines, adherence, and sync records. Purchase history is separate from product use and adherence. |
| 3. Supabase Auth and RLS protect private records. | Section 3.3 defines Auth identity mapping, `user_id` ownership, default-deny RLS, `auth.uid()` policies, owner-aware foreign keys, and private Storage policies. |
| 4. Offline queue and same-field conflict behavior are defined without implementation duplication. | Sections 4.5 and 5 define local durable queueing, retries, stable idempotency IDs, acknowledgements, independent-field merging, and user selection for same-field conflicts. No application code, migrations, or backend tables are created. |

## 10. Unresolved Decisions

The following items require approval or validation before implementation; this document does not treat them as settled:

1. Cross-platform local database technology, schema migration strategy, encryption at rest, key management, backup, logout, and account-switch cleanup.
2. Exact profile and preference field synchronization beyond the explicit shared-account records and AC-078 theme requirement; device-specific location and notification behavior.
3. Account and individual-record deletion semantics, dependent-record handling, photo-object cleanup, deletion markers for offline devices, backup retention, and recovery guarantees. No cascade, soft-delete, or retention policy is selected.
4. Conflict behavior for delete-versus-edit and nested collection/order changes; conflict/change-log retention and cleanup.
5. Supabase Auth methods and environment strategy are specified in
   [the UI/integration design, §9.1](ui-integration-offline-design.md#91-authentication).
   `celestcare-dev` is the current development project; provisioning a
   production project is deferred. Before production use, create a separate
   project with distinct values. Production values and dashboard/deployment
   settings, schema migrations, RLS policy implementation, Storage bucket
   settings, and security verification remain pending.
6. Open-Meteo terms, attribution, limits, endpoint validation, outage behavior, and final client/server placement.
7. AI provider, model/tier, cost, privacy review, server-side integration, and grounding validation. Gemini remains a candidate.
8. OCR provider/approach and accuracy validation; all extracted product/ingredient fields require user review.
9. Product/ingredient information sources, access terms, provenance, completeness, and update process.
10. Supported Android/iOS/browser versions, test-device availability, and platform-specific camera, notification, and location behavior.
11. `TRACK-002` calculation basis, reporting periods, currency handling, aggregation rules, and implementation mapping. This document creates no spending formula or mapping.

## 11. References

- [Project Charter](PROJECT_CHARTER_CelestCare.pdf)
- [Requirements Analysis](requirements-analysis.md)
- [User Stories, Use Cases, and Acceptance Criteria](user-stories-use-cases-acceptance-criteria.md)
- [Feasibility, Assumptions, Constraints, and Risks](feasibility-assumptions-risks.md)
- [Data Sources](DATA_SOURCES.md)
- [Known Limitations](KNOWN_LIMITATIONS.md)
- [Research Methodology](RESEARCH_METHODOLOGY.md)
- [Safety Model](SAFETY_MODEL.md)
- [README](../README.md)
- [Build Status](../BUILD_STATUS.md)
- [GitHub Development Roadmap](github-planning/github-development-roadmap.md)
