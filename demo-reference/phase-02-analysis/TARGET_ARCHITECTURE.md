# Target Architecture

## Goal

Create a Node.js CLI application that preserves the COBOL app's current behavior while making domain logic, state management, and CLI handling explicit and testable.

## Proposed Structure

```text
node-accounting-app/
  package.json
  README.md
  src/
    cli/
      menu.js
      prompts.js
      runner.js
    application/
      view-balance.js
      credit-account.js
      debit-account.js
    domain/
      balance.js
      money.js
    infrastructure/
      in-memory-balance-repository.js
  tests/
    unit/
    integration/
```

## Layer Responsibilities

| Layer | Responsibility |
|---|---|
| `cli` | Prompt the user, display menus and messages, and translate user choices into application calls. |
| `application` | Orchestrate single use cases such as viewing, crediting, and debiting the balance. |
| `domain` | Represent money and balance rules in reusable logic. |
| `infrastructure` | Store and retrieve the balance, initially in memory to match current behavior. |
| `tests` | Prove parity against business rules and current-state scenarios. |

## Recommended Design Decisions

- Start with an in-memory repository because the legacy app does not persist data.
- Keep the first version single-account and CLI-based.
- Choose and document one money-handling strategy early.
- Use simple interfaces and plain objects so the demo stays approachable.

## Non-Goals for the First Cut

- Multi-user or multi-account support
- Database integration
- Web UI
- Transaction history
- Major CLI redesign
