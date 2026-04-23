# Current State Overview

This document summarizes the current state of the legacy COBOL accounting application, based on direct inspection of the COBOL source code and supporting documentation.

## Entry Points and Program Flow

- **main.cob** is the entry point. It presents a CLI menu to the user and loops until the user chooses to exit.
- User options:
  1. View Balance
  2. Credit Account
  3. Debit Account
  4. Exit
- Each option (except Exit) triggers a CALL to the `Operations` program with the operation type as a parameter.
- The `Operations` program performs the requested action, interacting with the `DataProgram` for reading/writing the account balance.
- The application maintains a single account balance in memory (no persistent storage).

## State Ownership and Balance Storage

- The account balance is stored in the `DataProgram` (data.cob) as `STORAGE-BALANCE` (PIC 9(6)V99, initialized to 1000.00).
- All read/write operations on the balance are routed through `DataProgram`.

## User-Visible Behavior

- The user interacts via a text menu.
- All operations (view, credit, debit) provide immediate feedback.
- The program enforces sufficient funds for debits and displays an error if the debit exceeds the balance.

## Assumptions and Risks

- The COBOL code is treated as the source of truth. If documentation (README/TESTPLAN) differs, the code takes precedence.
- The balance is not persisted between runs (in-memory only).
- No user authentication or multi-account support.

---

_Last updated: 2026-04-22_