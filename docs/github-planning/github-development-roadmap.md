# CelestCare Development Roadmap

## Recommended sequence

1. **Foundation and design**
   - Complete requirements analysis, user stories, use cases, feasibility, traceability, and charter approval.
   - Complete architecture, ERD, Supabase/Auth/RLS, wireframes, Figma, offline, and provider design.
   - Record and approve the technical design before implementation.
2. **Cross-platform and account foundation**
   - Configure Expo, React Native, React Native Android/iOS, React Native Web, TypeScript, and shared structure.
   - Define shared authentication, backend, RLS, and platform environment configuration.
   - Design/configure Supabase Auth.
   - Implement hosted authentication.
   - Add authentication UI.
   - Implement profile/privacy/RLS and run authentication integration tests.
3. **Shared inventory and safety data**
   - Product, ingredient, category, quantity, expiration, allergy, and conflict models.
4. **Rule-based routines**
   - AM/PM generation, blocked-product guarantees, customization, and restore defaults.
5. **Tracking**
   - Adherence, journal, photos, confirmed use, and replenishment.
6. **Context integrations**
   - Weather and approved grounded explanation provider.
7. **Offline and synchronization**
   - Preserve synchronized inventory, saved AM/PM routines, and previously loaded journal entries offline.
   - Record offline completion/skips and journal notes.
   - Queue supported entries and synchronize after reconnection.
   - Implement pending/synchronized/retry/failure states and same-field conflict resolution.
8. **Dashboards and reports**
   - Mobile dashboard, web analytics, filtering, exports, and notifications.
9. **Cross-platform quality**
   - Android, iOS, web, accessibility, performance, usability, security.
10. **Release**
   - Hosting, production builds, smoke tests, manuals, report, and presentation.

## Milestones

- Requirements
- System Design
- Development
- Testing
- Deployment

Milestone dates remain TBD.

## Project Board

Use the existing “CelestCare Development Board” if it exists. Recommended statuses:

1. Backlog
2. Ready
3. In Progress
4. In Review
5. Testing
6. Done

Recommended fields: Priority, Module, Milestone, Task Type, Platform.

The connected GitHub integration could not confirm or modify project-board contents.
