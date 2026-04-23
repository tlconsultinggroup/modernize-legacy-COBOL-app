# Repository Copilot Instructions

This repository demonstrates a phased COBOL-to-Node.js modernization workflow.

## Working Model

1. Planning and Current-State Discovery
2. Modernization Analysis and Backlog Creation
3. Slice-Based Implementation
4. Behavior Validation and Testing
5. Delivery and Release
6. Maintenance and Continuous Improvement

## What Copilot Should Optimize For

- Preserve current business behavior before changing architecture.
- Use the COBOL source as the current-state source of truth.
- Keep live modernization artifacts in the documented chain under `/.migration/`.
- Prefer one modernization slice per change set when practical.
- Make assumptions explicit, especially around numeric handling and validation.
- Treat `demo-reference/` as sample output only, not as the active artifact workspace.

## Key Files

- `/.github/copilot/context-manifest.yml`
- `/.migration/master-modernization-brief.md`
- `/.migration/architecture/*.md`
- `/.migration/analysis/*.md`
- `/.migration/slices/*.md`
- `/demo-prompts/*.md`

## Implementation Guardrails

- Keep CLI concerns separate from business logic and state management.
- Use the current-state test plan and business rules to drive parity testing.
- Update planning artifacts when behavior understanding changes.
- Prepare work for normal GitHub flow with clear summaries and validation evidence.
- Create or refresh files in `/.migration/` during the workflow rather than copying from `demo-reference/`.
