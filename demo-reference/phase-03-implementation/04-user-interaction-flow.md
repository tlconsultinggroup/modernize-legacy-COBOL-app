# Slice 04 - User Interaction Flow

## Status

PLANNED

## Goal

Build the Node.js CLI menu and prompt flow that mirrors the COBOL user experience.

## In Scope

- Menu rendering
- Menu choice handling for options `1-4`
- Invalid-choice messaging
- Exit flow

## Out of Scope

- New UX patterns beyond the current CLI behavior

## Source Behaviors Covered

- Display the menu every loop iteration
- Route options to the correct behavior
- Reject invalid choices and continue
- Print the goodbye message on exit

## Likely Target Files

- `node-accounting-app/src/cli/menu.js`
- `node-accounting-app/src/cli/prompts.js`
- `node-accounting-app/src/cli/runner.js`
- `node-accounting-app/tests/integration/`

## Acceptance Criteria

- CLI flow is separate from business logic modules.
- Integration tests cover a representative interactive session.
- Invalid choice and exit behavior match current expectations.

## Dependencies

- Slice 03 - Business Operations
