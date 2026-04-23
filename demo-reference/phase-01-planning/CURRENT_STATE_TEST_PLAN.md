# Current State Test Plan

## Purpose

This plan captures the observable behavior of the COBOL application so stakeholders can confirm what must be preserved during modernization.

## Scenario Table

| Test Case ID | Description | Pre-conditions | Test Steps | Expected Result | Actual Result | Status | Comments |
|---|---|---|---|---|---|---|---|
| CSTP-01 | View the starting balance | Application started with fresh runtime state | 1. Launch the app. 2. Choose option `1`. | The app displays the current balance as `1000.00`. |  |  |  |
| CSTP-02 | Credit with a valid amount | Application started with fresh runtime state | 1. Launch the app. 2. Choose option `2`. 3. Enter `200.00`. | The app displays `Amount credited. New balance:` with `1200.00`. |  |  |  |
| CSTP-03 | Debit with a valid amount | Application started with fresh runtime state | 1. Launch the app. 2. Choose option `3`. 3. Enter `300.00`. | The app displays `Amount debited. New balance:` with `700.00`. |  |  |  |
| CSTP-04 | Prevent overdraft debit | Application started with fresh runtime state | 1. Launch the app. 2. Choose option `3`. 3. Enter `2000.00`. | The app displays `Insufficient funds for this debit.` and the balance remains `1000.00`. |  |  |  |
| CSTP-05 | Exit the application | Application started | 1. Launch the app. 2. Choose option `4`. | The app exits the loop and prints `Exiting the program. Goodbye!`. |  |  |  |
| CSTP-06 | Reject invalid menu input | Application started | 1. Launch the app. 2. Enter a menu choice outside `1-4`. | The app displays `Invalid choice, please select 1-4.` and returns to the menu. |  |  |  |
| CSTP-07 | Preserve state across sequential operations in one session | Application started with fresh runtime state | 1. Launch the app. 2. Credit `100.00`. 3. View balance. 4. Debit `50.00`. 5. View balance again. | The intermediate balance is `1100.00`; the later balance is `1050.00`. |  |  |  |
| CSTP-08 | Credit zero | Application started with fresh runtime state | 1. Launch the app. 2. Choose option `2`. 3. Enter `0.00`. | The app accepts the input and the balance remains unchanged at `1000.00`. |  |  |  |
| CSTP-09 | Debit zero | Application started with fresh runtime state | 1. Launch the app. 2. Choose option `3`. 3. Enter `0.00`. | The app accepts the input and the balance remains unchanged at `1000.00`. |  |  |  |

## Notes

- This plan intentionally preserves current single-account behavior.
- Amount validation beyond the documented scenarios remains an open question for stakeholders.
- These scenarios should later map to unit and integration tests in the Node.js target.
