# Business Rules

## Scope

These rules describe current behavior observed in the COBOL source. They are the baseline for modernization and testing.

## Rules

| Rule ID | Rule | Evidence |
|---|---|---|
| BR-01 | The system starts with a single account balance of `1000.00`. | `data.cob` initializes `STORAGE-BALANCE` to `1000.00`. |
| BR-02 | The user must choose one of four menu options: view balance, credit, debit, or exit. | `main.cob` displays options `1-4` and evaluates the user's choice. |
| BR-03 | Choosing option `1` displays the current stored balance. | `main.cob` calls `Operations` with `TOTAL ` and `operations.cob` reads balance from `DataProgram`. |
| BR-04 | Choosing option `2` prompts for a credit amount and adds that amount to the stored balance. | `operations.cob` accepts `AMOUNT`, reads balance, adds amount, writes balance, and displays the new balance. |
| BR-05 | Choosing option `3` prompts for a debit amount and subtracts that amount only when the current balance is sufficient. | `operations.cob` compares `FINAL-BALANCE >= AMOUNT` before subtracting and writing. |
| BR-06 | If the debit amount exceeds the current balance, the system displays an insufficient funds message and does not write a new balance. | `operations.cob` displays `Insufficient funds for this debit.` in the `ELSE` branch. |
| BR-07 | Choosing option `4` exits the menu loop and displays `Exiting the program. Goodbye!`. | `main.cob` moves `NO` to `CONTINUE-FLAG` and prints the message after the loop. |
| BR-08 | Invalid menu choices do not exit the application; they show an error message and return to the menu. | `main.cob` handles `WHEN OTHER` with `Invalid choice, please select 1-4.` |
| BR-09 | The system manages one balance only; there is no concept of multiple accounts. | No account identifiers or account selection exist in the COBOL source. |
| BR-10 | Balance storage is process-local rather than durable. | `data.cob` stores balance in `WORKING-STORAGE` only. |

## Business Rule Implications for Modernization

- The Node.js app should preserve the single-balance behavior before adding any richer account model.
- Insufficient-funds protection is a core business rule and must be covered by tests.
- The first modernized version can remain in-memory because that matches current behavior.
- CLI prompts are part of current user-facing behavior, but they should move behind adapters in Node.js.

## Open Assumptions

- Invalid numeric amount handling is not clearly specified by the current implementation.
- Negative amount behavior is not documented in the current code or test plan.
