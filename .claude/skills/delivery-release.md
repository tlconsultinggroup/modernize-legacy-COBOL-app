---
name: delivery-release
description: Use when preparing the modernized Node.js application for delivery and release. Generates release checklists, deployment notes, and pull request documentation.
---
# Delivery, Cutover & Release

## Method

1. Inspect the completed implementation in `node-accounting-app/` and test validation report in `/.migration/phase-04-validation/TEST_VALIDATION_REPORT.md` (or `/.migration/validation/`).
2. Verify release readiness against the master brief in `/.migration/master-modernization-brief.md`.
3. Generate or update `/.migration/phase-05-delivery/RELEASE_CHECKLIST.md` (or `/.migration/delivery/RELEASE_CHECKLIST.md`) covering:
   - Behavioral parity sign-off against COBOL baseline.
   - Test suite pass status (`npm test`).
   - CLI runtime verification (`npm start`).
   - Documentation & migration artifact sync.
4. Generate or update `/.migration/phase-05-delivery/DEPLOYMENT_NOTES.md` (or `/.migration/delivery/DEPLOYMENT_NOTES.md`) containing:
   - Prerequisites (Node.js LTS version).
   - Execution & build commands.
   - Architecture differences between COBOL in-memory state and Node.js process runtime.
5. Produce a Pull Request summary formatted according to `.github/pull_request_template.md` (if present) summarizing changes, test evidence, and verification steps.

## Output location
Write deliverables under `/.migration/phase-05-delivery/` (or `/.migration/delivery/`).
