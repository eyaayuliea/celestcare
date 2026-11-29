# GitHub Issue Creation Checklist

## Pre-publication checks

- [ ] Search open and closed issues for exact and similar titles.
- [ ] Preserve each backlog ID for parent/dependency references until GitHub issue numbers exist.
- [ ] Replace backlog-ID dependency placeholders with confirmed GitHub issue numbers after creation.
- [ ] Use existing labels only; do not create duplicates.
- [ ] Use Requirements, System Design, Development, Testing, or Deployment milestones.
- [ ] Do not add milestone deadlines.
- [ ] Create epics before features and features before tasks.
- [ ] Record real GitHub issue numbers in feature/task/epic relationships.
- [ ] Add issue to “CelestCare Development Board” if available.
- [ ] Preserve existing issues.

## Publication order

1. Create E12 and complete its requirements/design features and tasks.
2. Create epics E1–E11.
3. Create the authentication design/configuration task T1.1 under E1.
4. Create hosted authentication feature F1.1 under E1, blocked by T1.1.
5. Create authentication UI task T1.2 under E1, blocked by F1.1.
6. Create the Expo cross-platform foundation task T11.0 after E12 and T1.1.
7. Create remaining features and tasks in dependency order.
8. Create testing issues.
9. Create documentation issues.
10. Create deployment issues.
11. Create verified bug issues only if a defect is reproduced.

## Duplicate baseline

The GitHub read check found 0 open issues and 0 closed issues. It therefore found no duplicate backlog to preserve.

## Publication limitation

The connected GitHub tools support repository reads but not issue creation, milestone creation/assignment, label mutation, sub-issue creation, or project-board mutation in this session.
