# Phase 6 - Maintenance and Continuous Improvement

## Goal

Show how Copilot continues helping after migration work lands.

## Prompt to Use

```text
Use the prompt file .github/prompts/review-follow-up.prompt.md and the repository review instructions to perform a maintenance pass on the migrated slice.

Read:
- .github/copilot-instructions.md
- .github/instructions/documentation-and-review.instructions.md
- /.migration/validation/TEST_VALIDATION_REPORT.md
- /.migration/delivery/RELEASE_CHECKLIST.md
- the relevant files in /node-accounting-app

Create or update:
- /.migration/maintenance/MAINTENANCE_BACKLOG.md

Focus on:
- regressions against documented business rules
- missing tests
- coupling between CLI, domain, and persistence
- deferred follow-up work that should become issues
```

## Expected Outputs

- A refreshed maintenance backlog
- Issue-ready follow-up notes
- A clear story for ongoing Copilot-assisted review

## Demo Talk Track

“The end state is not just migrated code. It’s a repo where Copilot continues helping with review, triage, and follow-up work.”
