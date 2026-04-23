# Phase 3 - Slice-Based Implementation

## Goal

Use the approved slice briefs from phase 2, then have `@engineer` implement one slice at a time in `node-accounting-app/`.

## Prompt to Use

We can use -engineer help to get a list of available commands

Usage Examples:
```text
@engineer implement-slice --slice-name "01-shared-domain-model"
```

or more naturally:
```text
@file:engineer.yml Implement the .migration/slices/01-shared-domain-model.md
```

## What this does:
✅ Read all context files (defined in context: section of engineer.yml)
✅ Create Node.js project structure
✅ Install dependencies (npm install)
✅ Implement the approved slice code
✅ Generate comprehensive tests
✅ Run tests and verify coverage
✅ Create implementation log in logs
✅ Update slice status (APPROVED → COMPLETE)
✅ Update master brief
✅ Update documentation (README)

Or use 

```text
@engineer Implement the approved modernization slice using the planner artifacts and repository instructions.

Read first:
- .github/copilot/context-manifest.yml
- .github/copilot-instructions.md
- .github/instructions/node-implementation.instructions.md
- /.migration/master-modernization-brief.md
- the approved slice brief in /.migration/slices/
- /.migration/architecture/BUSINESS_RULES.md
- /.migration/analysis/TARGET_ARCHITECTURE.md
- /.migration/analysis/MODERNIZATION_PLAN_ANALYSIS.md

Start with the first approved slice only.

Required outputs:
- Node.js implementation files in /node-accounting-app
- tests for the migrated behavior
- a per-slice log under /.migration/logs/
- status updates if the slice status needs to change

Keep the change narrow, preserve documented business behavior, and call out anything that should be deferred to a later slice.
```

## Expected Outputs

- A narrow slice implementation in `node-accounting-app/`
- Tests tied to the slice behavior
- Logs under `/.migration/logs/`

## If You Need a Quick Approval Step First

```text
@planner Review the slice briefs in /.migration/slices, confirm the first slice to implement, and mark it APPROVED in /.migration/master-modernization-brief.md with a short handoff note for @engineer.
```

## Demo Talk Track

“Now we switch from planning to execution. The engineer agent only works from approved slice context and keeps the scope intentionally small.”
