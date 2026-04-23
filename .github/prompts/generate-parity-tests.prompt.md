# Generate Parity Tests

Use the following as sources of truth:

- `/.migration/architecture/BUSINESS_RULES.md`
- `/.migration/architecture/CURRENT_STATE_TEST_PLAN.md`
- the relevant Node.js implementation files

Generate or refine:

- unit tests for business operations
- integration tests for user-visible flows
- parity notes for any behavior that remains manual
- updates to `/.migration/validation/TEST_VALIDATION_REPORT.md`

The goal is to prove preserved business behavior, not only improve code coverage.
