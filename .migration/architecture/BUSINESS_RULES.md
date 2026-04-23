# Business Rules

This document captures the business rules enforced by the legacy COBOL accounting application, as derived from the source code.

## Core Business Rules

1. **View Balance**
   - The user can view the current account balance at any time.
2. **Credit Account**
   - The user can credit (add) any non-negative amount to the account balance.
   - After crediting, the new balance is displayed.
3. **Debit Account**
   - The user can debit (subtract) any non-negative amount from the account balance, provided sufficient funds are available.
   - If the debit amount exceeds the current balance, the operation is rejected and an "Insufficient funds" message is displayed. The balance remains unchanged.
   - After a successful debit, the new balance is displayed.
4. **Exit**
   - The user can exit the application at any time, terminating the session.

## Additional Observations

- The initial balance is set to 1000.00 at program start.
- No overdraft or negative balances are allowed.
- No support for multiple accounts or users.
- No persistent storage: balance resets to 1000.00 on each run.

## Assumptions and Risks

- The business rules above are enforced by the COBOL code. If documentation differs, the code is authoritative.
- No explicit validation for zero or negative amounts in the COBOL code; assumed non-negative by convention.

---

_Last updated: 2026-04-22_