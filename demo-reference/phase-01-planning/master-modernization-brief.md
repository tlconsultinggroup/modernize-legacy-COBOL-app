# Master Modernization Brief

## Project Summary

This repository contains a small interactive COBOL accounting demo made of three programs:

- `main.cob`: menu loop and user interaction
- `operations.cob`: balance operations and business logic
- `data.cob`: in-memory balance storage

The modernization objective is to preserve existing business behavior while incrementally moving the app to a Node.js CLI implementation under `node-accounting-app/`.

## Current-State Artifacts

- [`CURRENT_STATE_OVERVIEW.md`](architecture/CURRENT_STATE_OVERVIEW.md)
- [`BUSINESS_RULES.md`](architecture/BUSINESS_RULES.md)
- [`DATA_FLOW.md`](architecture/DATA_FLOW.md)
- [`CURRENT_STATE_TEST_PLAN.md`](architecture/CURRENT_STATE_TEST_PLAN.md)

## Analysis Artifacts

- [`MODERNIZATION_PLAN_ANALYSIS.md`](analysis/MODERNIZATION_PLAN_ANALYSIS.md)
- [`MODERNIZATION_BACKLOG.md`](analysis/MODERNIZATION_BACKLOG.md)
- [`TARGET_ARCHITECTURE.md`](analysis/TARGET_ARCHITECTURE.md)

## Recommended Migration Sequence

1. Shared Domain Model
2. State and Persistence
3. Business Operations
4. User Interaction Flow
5. Cutover and Verification

## Slice Status

| Slice | Status | Goal | Dependencies | Notes |
|---|---|---|---|---|
| Shared Domain Model | APPROVED | Define the Node.js domain model and money representation for balance operations. | None | Start here because every later slice depends on a stable balance model. |
| State and Persistence | PLANNED | Introduce an explicit state store or repository replacing COBOL shared storage assumptions. | Shared Domain Model | The COBOL app stores balance in-memory only, so the first Node.js version can do the same. |
| Business Operations | PLANNED | Implement view, credit, and debit behavior as testable domain services. | Shared Domain Model, State and Persistence | Must preserve debit protection against insufficient funds. |
| User Interaction Flow | PLANNED | Implement the menu loop and user prompts in a Node.js CLI adapter. | Business Operations | Keep CLI separate from business logic. |
| Cutover and Verification | PLANNED | Prove parity, prepare release artifacts, and document rollout steps. | All prior slices | Includes validation reporting and delivery notes. |

## Risks and Assumptions

- Money is represented as `PIC 9(6)V99` in COBOL. The Node.js implementation must make a deliberate precision choice.
- The current COBOL version keeps balance in process memory only. No durable storage behavior is present today.
- The COBOL code handles invalid menu choices but does not clearly define invalid numeric amount behavior.
- The supplied `TESTPLAN.md` captures core scenarios but misses invalid menu choice and sequential transaction scenarios, so the current-state test plan expands those.

## Handoff Rules

The engineer agent must consume:

- `/.github/copilot/context-manifest.yml`
- this master brief
- the approved slice brief
- the relevant architecture and analysis artifacts

## Next Recommended Action

Implement the `Shared Domain Model` slice first, then update this brief with the first PR or change set reference.
