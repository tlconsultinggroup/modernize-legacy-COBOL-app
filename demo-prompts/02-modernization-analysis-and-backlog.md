# Phase 2 - Modernization Analysis and Backlog Creation

## Goal

Turn the planner outputs into an executable modernization plan, migration waves, backlog, and implementation-ready slice briefs.

## Prompt to Use

```text
@file:planner.yml Analyze the current planning artifacts and 
create Phase 2 analysis deliverables plus implementation slices.
```

```text
Mark SLICE-01 as ready for implementation.
```

OR

```text
Use the prompt file .github/prompts/analyze-modernization.prompt.md and the current planning artifacts in /.migration to produce the phase 2 analysis deliverables.

Read:
- /.migration/master-modernization-brief.md
- /.migration/architecture/CURRENT_STATE_OVERVIEW.md
- /.migration/architecture/BUSINESS_RULES.md
- /.migration/architecture/DATA_FLOW.md
- /.migration/architecture/CURRENT_STATE_TEST_PLAN.md
- .github/copilot/context-manifest.yml

Create or refresh:
- /.migration/analysis/MODERNIZATION_PLAN_ANALYSIS.md
- /.migration/analysis/MODERNIZATION_BACKLOG.md
- /.migration/analysis/TARGET_ARCHITECTURE.md
- /.migration/slices/*.md

Also break the work into approved modernization slices and make sure the first slice is clearly identified for implementation.

Include:
- application flow summary
- capability-to-module mapping
- current versus target architecture
- migration waves and dependencies
- risks and assumptions
- implementation backlog
- testing and deployment implications

Do not implement Node.js code in this phase.
```

## Expected Outputs

- Three analysis docs under `/.migration/analysis/`
- Slice briefs under `/.migration/slices/`
- A migration order that starts narrow and preserves behavior
- A backlog that can feed implementation slices

## Demo Talk Track

“Here Copilot moves from understanding the system to planning the modernization. This is strategy work, not code generation.”
