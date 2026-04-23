# Slice 01 - Shared Domain Model

## Status

APPROVED

## Goal

Create the foundational Node.js representation of balance and money so later slices can preserve COBOL behavior without spreading numeric assumptions across the codebase.

## In Scope

- Define how balance is represented in Node.js.
- Decide how to model money consistently.
- Create reusable helpers or domain objects for balance updates.

## Out of Scope

- CLI prompts
- menu routing
- persistent storage beyond an in-memory starting point

## Source Behaviors Covered

- Initial balance starts at `1000.00`.
- Balance values support credit and debit operations with two decimal places.

## Likely Target Files

- `node-accounting-app/src/domain/balance.js`
- `node-accounting-app/src/domain/money.js`
- `node-accounting-app/tests/unit/`

## Acceptance Criteria

- The chosen money representation is documented.
- The initial balance can be represented without ambiguity.
- The domain helpers are usable by later application services.

## Validation

- Unit tests for balance creation and updates
- Explicit note on money precision approach

## Dependencies

- None

## Risks

- Inconsistent handling of decimals could create subtle parity drift later.
