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

1. Create epics E1–E11.
2. Create the authentication design/configuration task T1.1 under E1.
3. Create hosted authentication feature F1.1 under E1, blocked by T1.1.
4. Create authentication UI task T1.2 under E1, blocked by F1.1.
5. Create remaining features and tasks in dependency order.
6. Create testing issues.
7. Create documentation issues.
8. Create deployment issues.
9. Create verified bug issues only if a defect is reproduced.

## Duplicate baseline

The GitHub read check found 0 open issues and 0 closed issues. It therefore found no duplicate backlog to preserve.

## Publication limitation

The connected GitHub tools support repository reads but not issue creation, milestone creation/assignment, label mutation, sub-issue creation, or project-board mutation in this session.
