# Slice 03 - Business Operations

## Status

PLANNED

## Goal

Implement view, credit, and debit behaviors as testable Node.js application services.

## In Scope

- View balance use case
- Credit balance use case
- Debit balance use case
- Insufficient-funds protection

## Out of Scope

- Menu loop
- Prompt rendering

## Source Behaviors Covered

- Display current balance
- Add credit amount to balance
- Subtract debit amount only when sufficient funds exist
- Preserve balance on failed debit

## Likely Target Files

- `node-accounting-app/src/application/view-balance.js`
- `node-accounting-app/src/application/credit-account.js`
- `node-accounting-app/src/application/debit-account.js`
- `node-accounting-app/tests/unit/`

## Acceptance Criteria

- Business logic is independent of CLI input and output.
- Tests cover success and insufficient-funds cases.
- The balance repository is used consistently.

## Dependencies

- Slice 01 - Shared Domain Model
- Slice 02 - State and Persistence
