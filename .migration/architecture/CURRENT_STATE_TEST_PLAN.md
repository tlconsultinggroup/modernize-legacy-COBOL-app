# Current State Test Plan

This document provides stakeholder-readable test scenarios for the COBOL accounting application, based on the actual business logic in the source code.

## Test Plan Table

| Test Case ID | Test Case Description                          | Pre-conditions       | Test Steps                                                                 | Expected Result                                                                 |
|--------------|------------------------------------------------|----------------------|---------------------------------------------------------------------------|--------------------------------------------------------------------------------|
| TC-1.1       | View Current Balance                           | Application started  | 1. Start the application. <br> 2. Select option 1 to view the balance.     | The application should display the current balance.                            |
| TC-2.1       | Credit Account with Valid Amount               | Application started  | 1. Start the application. <br> 2. Select option 2 to credit the account. <br> 3. Enter a valid credit amount (e.g., 100.00). | The application should display the new balance after adding the credit amount. |
| TC-2.2       | Credit Account with Zero Amount                | Application started  | 1. Start the application. <br> 2. Select option 2 to credit the account. <br> 3. Enter 0.00 as the credit amount. | The application should display the same balance as before.                     |
| TC-3.1       | Debit Account with Valid Amount                | Application started  | 1. Start the application. <br> 2. Select option 3 to debit the account. <br> 3. Enter a valid debit amount that is less than or equal to the current balance (e.g., 50.00). | The application should display the new balance after subtracting the debit amount. |
| TC-3.2       | Debit Account with Amount Greater Than Balance | Application started  | 1. Start the application. <br> 2. Select option 3 to debit the account. <br> 3. Enter a debit amount that is greater than the current balance (e.g., 2000.00). | The application should display an "Insufficient funds" message and the balance should remain unchanged. |
| TC-3.3       | Debit Account with Zero Amount                 | Application started  | 1. Start the application. <br> 2. Select option 3 to debit the account. <br> 3. Enter 0.00 as the debit amount. | The application should display the same balance as before.                     |
| TC-4.1       | Exit the Application                           | Application started  | 1. Start the application. <br> 2. Select option 4 to exit the application. | The application should display an exit message and terminate.                  |

## Notes
- These scenarios are derived from the COBOL code. If documentation differs, the code is authoritative.
- The balance is always initialized to 1000.00 at program start.
- No persistent storage: balance resets on each run.

---

_Last updated: 2026-04-22_