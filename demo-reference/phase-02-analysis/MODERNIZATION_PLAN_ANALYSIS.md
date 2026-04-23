# Modernization Plan Analysis

## Executive Summary

The COBOL application is a small but useful modernization demo because its responsibilities are already separated across entry point, operations, and data storage. The recommended approach is to preserve current behavior first, then map those same responsibilities into a Node.js CLI app with explicit module boundaries and tests.

## Current Architecture Summary

- `main.cob` owns menu flow and dispatch.
- `operations.cob` combines prompting, business logic, and result rendering.
- `data.cob` owns the single in-memory balance.

This means the current system is modular at a high level, but the runtime boundaries are implicit and the business logic is still coupled to the CLI.

## Target Architecture Direction

Recommended Node.js shape:

- `cli/` for prompts and menu rendering
- `domain/` for money and balance operations
- `application/` for use-case orchestration
- `infrastructure/` for an in-memory balance store
- `tests/` for business-rule and scenario validation

## Capability-to-Module Mapping

| Capability | COBOL Source | Node.js Target |
|---|---|---|
| View Balance | `main.cob` + `operations.cob` + `data.cob` | CLI menu handler + `getBalance` use case + balance repository |
| Credit Account | `operations.cob` + `data.cob` | CLI amount prompt + `creditBalance` service + balance repository |
| Debit Account | `operations.cob` + `data.cob` | CLI amount prompt + `debitBalance` service + balance repository |
| Exit | `main.cob` | CLI loop controller |

## Migration Waves

### Wave 1: Shared Domain Model

Create a stable balance representation and basic types or helpers for monetary values.

Why first:

- every business operation depends on it
- it forces an explicit precision decision

### Wave 2: State and Persistence

Create an in-memory repository or store that mirrors current behavior without introducing durability changes yet.

Why second:

- it replaces implicit COBOL shared state with an explicit boundary
- it supports isolated tests

### Wave 3: Business Operations

Implement view, credit, and debit as reusable services with tests.

Why third:

- it captures the behavior that matters most to stakeholders
- it removes logic from CLI code

### Wave 4: User Interaction Flow

Implement the Node.js menu loop, prompts, and result display.

Why fourth:

- the CLI becomes a thin adapter once the domain services exist

### Wave 5: Cutover and Verification

Complete parity checks, validation reporting, PR packaging, and rollout documentation.

## Dependency and Risk Summary

| Area | Risk | Impact | Mitigation |
|---|---|---|---|
| Money modeling | JavaScript number handling may drift from COBOL expectations over time. | Medium | Decide on integer cents or a consistent decimal strategy in the first slice. |
| Behavioral drift | Refactoring CLI and business logic together could change output flow. | Medium | Separate CLI work from operations work and validate scenario by scenario. |
| Input handling | The legacy app does not clearly define malformed amount handling. | Medium | Record as an open assumption and avoid widening behavior silently. |
| Scope creep | A demo migration can expand into architecture redesign too early. | Medium | Keep slices narrow and preserve current single-balance behavior first. |

## Implementation Backlog Themes

- Define balance and money helpers
- Create in-memory balance store
- Implement balance operations with tests
- Build CLI adapter and flow control
- Add parity-style scenario tests
- Prepare delivery and maintenance artifacts

## Testing Implications

- The most valuable tests come from business rules and stakeholder scenarios, not only from direct code translation.
- Insufficient-funds logic and sequential state changes must be tested explicitly.
- The menu loop should be covered by integration-style tests once the Node.js CLI exists.

## Deployment Notes

- A lightweight Node.js CLI delivery path is sufficient for this demo.
- Delivery artifacts should focus on PR summary, release checklist, and deployment notes rather than infrastructure automation.
