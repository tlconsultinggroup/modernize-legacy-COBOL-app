# Analyze Modernization

Read the COBOL source files, the context manifest, and the current-state artifacts, then produce or refresh:

- `/.migration/analysis/MODERNIZATION_PLAN_ANALYSIS.md`
- `/.migration/analysis/MODERNIZATION_BACKLOG.md`
- `/.migration/analysis/TARGET_ARCHITECTURE.md`
- `/.migration/master-modernization-brief.md`
- `/.migration/architecture/CURRENT_STATE_OVERVIEW.md`
- `/.migration/architecture/BUSINESS_RULES.md`
- `/.migration/architecture/DATA_FLOW.md`
- `/.migration/architecture/CURRENT_STATE_TEST_PLAN.md`
- `.github/copilot/context-manifest.yml`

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

