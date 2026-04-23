# Phase 1 - Planning and Current-State Discovery

## Goal

Use `@planner` to understand the COBOL app and create trusted current-state artifacts in `/.migration/`.

## Prompt to Use

```
>> @planner discover-current-state
```

```
>> @planner generate-current-state-docs
```

```text
@planner Discover the current state of this COBOL accounting application and create the phase 1 planning artifacts in /.migration.

Please inspect:
- main.cob
- operations.cob
- data.cob
- README.md
- TESTPLAN.md
- .github/copilot/context-manifest.yml

Create:
- /.migration/architecture/CURRENT_STATE_OVERVIEW.md
- /.migration/architecture/BUSINESS_RULES.md
- /.migration/architecture/DATA_FLOW.md
- /.migration/architecture/CURRENT_STATE_TEST_PLAN.md
- /.migration/master-modernization-brief.md

Focus on:
- entry points and program flow
- business capabilities and user-visible behavior
- state ownership and balance storage
- current business rules that must be preserved
- stakeholder-readable current-state testing scenarios

Do not implement Node.js code yet. If README or TESTPLAN differs from the COBOL source, prefer the COBOL code and record the mismatch as an assumption or risk.
```

## Expected Outputs

- Current-state docs appear under `/.migration/architecture/`
- A new `/.migration/master-modernization-brief.md`
- Clear business rules and test scenarios grounded in the COBOL source

## Demo Talk Track

“First, we use a planner agent to make the legacy system legible. The output is documentation and slice context, not code.”
