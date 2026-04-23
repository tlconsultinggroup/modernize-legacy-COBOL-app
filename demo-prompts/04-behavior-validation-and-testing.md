# Phase 4 - Behavior Validation and Testing

## Goal

Generate or refine tests from preserved business behavior and record parity evidence.

## Prompt to Use

```text
@file:engineer.yml validate-slice --slice-name "01-shared-domain-model"
```
OR

```text
Use the prompt file .github/prompts/generate-parity-tests.prompt.md to validate the migrated Node.js behavior against the preserved COBOL business rules.

Read:
- /.migration/architecture/BUSINESS_RULES.md
- /.migration/architecture/CURRENT_STATE_TEST_PLAN.md
- the relevant implementation files in /node-accounting-app
- /.migration/analysis/MODERNIZATION_PLAN_ANALYSIS.md

Create or update:
- unit tests for the migrated operations
- integration tests for the user-visible flow when applicable
- /.migration/validation/TEST_VALIDATION_REPORT.md

The goal is to prove preserved business behavior, not just increase test coverage. Clearly note any behavior that remains manual or ambiguous.
```

## Expected Outputs

- Unit and integration tests linked to business rules
- A populated `TEST_VALIDATION_REPORT.md`
- Explicit parity notes for covered and uncovered scenarios

## Demo Talk Track

“We’re generating tests from preserved business behavior, not just from the translated code.”
