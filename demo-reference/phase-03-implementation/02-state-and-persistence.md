# Slice 02 - State and Persistence

## Status

PLANNED

## Goal

Introduce an explicit state boundary in Node.js that mirrors `DataProgram` behavior.

## In Scope

- In-memory repository or store
- Read and write operations for the single balance
- Tests for repository behavior

## Out of Scope

- Database or file persistence
- CLI integration

## Source Behaviors Covered

- `READ` returns the current stored balance.
- `WRITE` updates the authoritative stored balance.

## Likely Target Files

- `node-accounting-app/src/infrastructure/in-memory-balance-repository.js`
- `node-accounting-app/tests/unit/`

## Acceptance Criteria

- State ownership is explicit and isolated.
- Read and write behavior matches current COBOL expectations.
- Tests prove sequential operations can share the same runtime balance.

## Dependencies

- Slice 01 - Shared Domain Model
