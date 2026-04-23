# GitHub Copilot Modernization Demo Flow

## Story

This repository is set up to demonstrate a full COBOL-to-Node.js modernization workflow:

1. understand the legacy app
2. turn that understanding into a modernization plan
3. implement one approved slice at a time
4. verify preserved behavior
5. ship through normal GitHub flow
6. keep quality high with ongoing review and issue work

## Repo Artifact Map

### Planner and Engineer Setup

- Planner agent: `planner.yml`
- Engineer agent: `engineer.yml`
- Canonical planner instructions: `.github/copilot/instructions/planner-instructions.md`
- Canonical engineer instructions: `.github/copilot/instructions/engineer-instructions.md`
- Shared context: `.github/copilot/context-manifest.yml`

### Repository Guidance

- Repo-wide instructions: `.github/copilot-instructions.md`
- COBOL path instructions: `.github/instructions/cobol-source.instructions.md`
- Node.js path instructions: `.github/instructions/node-implementation.instructions.md`
- Documentation and review instructions: `.github/instructions/documentation-and-review.instructions.md`

### Prompt Files

- Analysis: `.github/prompts/analyze-modernization.prompt.md`
- Implementation: `.github/prompts/implement-approved-slice.prompt.md`
- Testing: `.github/prompts/generate-parity-tests.prompt.md`
- Release: `.github/prompts/prepare-release.prompt.md`
- Maintenance: `.github/prompts/review-follow-up.prompt.md`

### Modernization Artifacts

- Live agent-generated outputs: `.migration/`
- Sample reference outputs: `demo-reference/`
- Step-by-step demo runbook: `demo-prompts/`

## Recommended Demo Walkthrough

Follow the prompt pack in `demo-prompts/` during the live demo. Those prompts are written so `/.migration/` starts empty except for scaffolding and gets populated by the agents during the walkthrough.

### Phase 1: Planning and Current-State Discovery

Use the planner agent to read the COBOL app and produce:

- `CURRENT_STATE_OVERVIEW.md`
- `BUSINESS_RULES.md`
- `DATA_FLOW.md`
- `CURRENT_STATE_TEST_PLAN.md`
- `master-modernization-brief.md`

### Phase 2: Modernization Analysis and Backlog Creation

Run the analysis prompt or planner workflow to produce:

- `MODERNIZATION_PLAN_ANALYSIS.md`
- `MODERNIZATION_BACKLOG.md`
- `TARGET_ARCHITECTURE.md`
- approved slice briefs in `.migration/slices/`

### Phase 3: Slice-Based Implementation

Use the engineer agent on one approved slice at a time. Start with:

- `.migration/slices/01-shared-domain-model.md`

### Phase 4: Behavior Validation and Testing

Use the testing prompt to turn business rules into:

- unit tests
- integration tests
- `TEST_VALIDATION_REPORT.md`

### Phase 5: Delivery and Release

Use the release prompt and PR template to prepare:

- `RELEASE_CHECKLIST.md`
- `DEPLOYMENT_NOTES.md`
- a slice-focused PR summary

### Phase 6: Maintenance and Continuous Improvement

Use the review prompt, issue templates, and repo instructions to:

- review PRs
- capture follow-up work
- keep a maintenance backlog

## Notes

- The current repo contains scaffolding plus reference examples, not a finished Node.js implementation.
- `/.migration/` is reserved for live agent-generated artifacts during the demo.
- `demo-reference/` contains example outputs moved out of `/.migration/` so the live flow stays clean.
- The first implementation slice should establish the domain model and money handling approach before any CLI work begins.
