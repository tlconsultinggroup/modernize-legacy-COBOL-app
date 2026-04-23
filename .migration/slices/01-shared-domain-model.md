# Slice 01 — Shared Domain Model

**Status:** COMPLETE  
**Wave:** 1 — Foundation  
**Date created:** 2026-04-23  
**Date completed:** 2026-04-23  

---

## Purpose

Define the `Account` domain model that represents the single account's balance and the operations that can be performed on it. This slice has no I/O concerns — it is pure business-domain logic with no dependencies on storage or CLI.

---

## COBOL Mapping

| COBOL element | Node.js equivalent |
|---|---|
| `FINAL-BALANCE PIC 9(6)V99` | `Account._balance` (`decimal.js` Decimal) |
| `ADD AMOUNT TO FINAL-BALANCE` | `account.credit(amount)` |
| `SUBTRACT AMOUNT FROM FINAL-BALANCE` | `account.debit(amount)` |
| `IF FINAL-BALANCE >= AMOUNT` | `account.hasSufficientFunds(amount)` |
| `PIC 9(6)V99 VALUE 1000.00` | `new Account('1000.00')` |

---

## Deliverables

| File | Status |
|---|---|
| `node-accounting-app/src/models/account.js` | COMPLETE |
| `node-accounting-app/tests/unit/account.test.js` | COMPLETE |

---

## Implementation Notes

- Uses `decimal.js` with `precision: 8`, `rounding: ROUND_HALF_UP` — matches COBOL fixed-point behaviour.
- `constructor(balance = '1000.00')` — default mirrors COBOL seed; storage layer overrides this.
- `getBalance()` returns `.toFixed(2)` string — never a raw number.
- `debit()` returns `{ success: boolean, balance: string }` — success flag avoids exception-as-control-flow.
- No input validation in model — that is the service layer's responsibility (SLICE-03).

---

## Acceptance Criteria — Verified

| # | Criterion | Result |
|---|---|---|
| AC-01 | `new Account()` → `getBalance()` returns `"1000.00"` | PASS |
| AC-02 | `credit(100)` → balance becomes `"1100.00"` | PASS |
| AC-03 | `debit(500)` when balance is `1000.00` → `{ success: true, balance: "500.00" }` | PASS |
| AC-04 | `debit(2000)` when balance is `1000.00` → `{ success: false, balance: "1000.00" }` | PASS |
| AC-05 | `debit(1000)` (exact zero-out) → `{ success: true, balance: "0.00" }` | PASS |
| AC-06 | Decimal precision: `credit(0.1)` + `credit(0.2)` → `"1000.30"` not `"1000.2999…"` | PASS |

---

## Notes

- No outstanding issues.
- Prerequisite for SLICE-02.
