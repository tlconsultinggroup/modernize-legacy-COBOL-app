# Current State Overview

## Application Purpose

The legacy application is a simple command-line account management system. A user can view the current balance, credit the account, debit the account, or exit the program.

## Program Structure

| Program | Responsibility | Key Behavior |
|---|---|---|
| `main.cob` | Entry point and menu loop | Displays the menu, reads the user's menu selection, dispatches to operations, and exits on option `4`. |
| `operations.cob` | Business operations | Reads the requested operation, prompts for amounts when needed, updates the balance, and prints result messages. |
| `data.cob` | Balance storage | Acts as the authoritative in-memory balance store with `READ` and `WRITE` operations. |

## Runtime Flow

1. `main.cob` starts the application with `CONTINUE-FLAG` set to `YES`.
2. The main loop displays a four-option menu and accepts a numeric menu choice.
3. Based on the selected option, `main.cob` calls `Operations` with one of:
   - `TOTAL `
   - `CREDIT`
   - `DEBIT `
4. `operations.cob` either reads the current balance, credits it, or debits it.
5. `operations.cob` calls `DataProgram` to read or write the authoritative balance.
6. Choosing menu option `4` stops the loop and prints the exit message.

## Current Capabilities

- View current balance
- Credit the balance by a user-entered amount
- Debit the balance when sufficient funds exist
- Reject invalid menu choices with a prompt to select `1-4`
- Exit the program gracefully

## Current State Ownership

- The authoritative balance lives in `data.cob` as `STORAGE-BALANCE`.
- `operations.cob` keeps a local `FINAL-BALANCE`, but refreshes it from `DataProgram` before performing business operations.
- The application has no file-based or database persistence in its current form.

## Constraints and Observations

- Monetary values are modeled as COBOL numeric fields with two decimal places.
- The application is interactive and synchronous.
- The business logic is tightly coupled to CLI prompts and display statements.
- There is no authentication, multi-account behavior, or transaction history.
- There is no explicit recovery, retry, or audit trail.

## Known Gaps

- The COBOL code does not document how malformed or non-numeric amount inputs should be handled.
- The app appears designed for a single account balance only.
- The initial balance is hard-coded to `1000.00`.
