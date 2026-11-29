# CelestCare Pull Request Workflow

## Branches

- `main`: stable application
- `feature/feature-name`: implementation work
- `fix/bug-name`: verified bug fixes
- `docs/documentation-name`: documentation
- `test/test-name`: testing work

Do not push directly to `main`.

## Pull request rules

1. One logical feature or fix per PR.
2. Link the PR to the approved issue.
3. Preserve charter requirement IDs in the PR description.
4. Review the diff and run relevant tests.
5. Do not merge incomplete implementations.
6. Do not commit secrets or credentials.
7. Do not create empty or unnecessary PRs.

The repository PR template is located at `.github/pull_request_template.md`.
