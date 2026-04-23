# Phase 5 - Delivery and Release

## Goal

Package the validated slice for normal GitHub delivery flow.

## Prompt to Use

### Just generate PR summary (current behavior)
```text
@engineer prepare-pr --slice-name "01-shared-domain-model"
```

### Create actual GitHub PR
```text
@engineer prepare-pr --slice-name "01-shared-domain-model" --create true
```

OR 

```text
Use the prompt file .github/prompts/prepare-release.prompt.md and the migration artifacts to prepare GitHub delivery outputs for the implemented slice.

Read:
- /.migration/master-modernization-brief.md
- /.migration/validation/TEST_VALIDATION_REPORT.md
- the slice log under /.migration/logs/
- the changed files in /node-accounting-app
- .github/pull_request_template.md

Create or refresh:
- /.migration/delivery/RELEASE_CHECKLIST.md
- /.migration/delivery/DEPLOYMENT_NOTES.md

Also prepare a PR-ready summary that includes:
- slice scope
- preserved behaviors
- tests run
- known gaps
- rollout and rollback notes
```

## Expected Outputs

- Delivery docs under `/.migration/delivery/`
- A PR-ready summary aligned to the repo template

## Demo Talk Track

“Copilot helps us carry the change through delivery, not just write code.”
