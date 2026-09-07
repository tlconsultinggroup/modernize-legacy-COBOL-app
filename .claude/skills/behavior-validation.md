---
name: behavior-validation
description: Use when validating target Node.js behavior against legacy COBOL business rules and test plans. Runs Jest tests, verifies parity, and generates test validation reports.
---
# Behavior Validation & Testing

## Method

1. Read `TESTPLAN.md` (and `/.migration/architecture/CURRENT_STATE_TEST_PLAN.md` or `/.migration/phase-01-planning/CURRENT_STATE_TEST_PLAN.md`).
2. Inspect unit and integration test files under `node-accounting-app/tests/`.
3. Verify that every test case in `TESTPLAN.md` (e.g. `TC-01`, `TC-02`, etc.) has a corresponding Jest test in `node-accounting-app/tests/`.
4. Run the automated test suite (`npm test` inside `node-accounting-app/`).
5. Perform parity verification:
   - Check numeric precision outputs (2-decimal place formatting, float drift safety).
   - Validate balance boundary cases (e.g. debits exceeding balance, exact balance debits).
   - Ensure menu/CLI interaction flows match COBOL expectations.
6. Generate or update `/.migration/phase-04-validation/TEST_VALIDATION_REPORT.md` (or `/.migration/validation/TEST_VALIDATION_REPORT.md`) containing:
   - Overall execution summary (Total tests, Passed, Failed).
   - Detailed status mapping table linking Test Case ID, Description, Status, and Code Reference.
   - Any identified edge-case deviations or open risks.

## Output location
Write report to `/.migration/phase-04-validation/TEST_VALIDATION_REPORT.md` (or `/.migration/validation/TEST_VALIDATION_REPORT.md`).
