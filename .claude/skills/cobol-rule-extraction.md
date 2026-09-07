---
name: cobol-rule-extraction
description: Use when converting legacy COBOL to a modern stack, or when asked to generate a test plan / business-rule spec from COBOL source. Extracts business rules into a stakeholder-reviewable spec before any target code is written.
---
# COBOL Rule Extraction

## Method

1. Read every `.cob` file and any copybooks. Build a call graph: which
   programs `CALL` which, and with what parameters (e.g.
   `CALL 'Operations' USING 'CREDIT'`).
2. For each `PROCEDURE DIVISION` paragraph, extract the business rule in
   plain English, not COBOL syntax — e.g. "a debit is rejected if the amount
   requested exceeds the current balance" rather than restating the
   `IF...SUBTRACT` logic.
3. Note every field's `PIC` clause where it affects behavior (e.g.
   `PIC 9(6)V99` implies 2 decimal places and no negative values representable
   — flag this as a rule, not just a type detail).
4. Identify what the COBOL program does NOT validate, since these gaps become
   explicit decisions in the target system, not silent gaps:
   - Are non-numeric or negative inputs handled, or does the program simply
     misbehave?
   - Is there a maximum transaction size or balance cap?
5. Produce a Markdown test plan with these exact columns:
   Test Case ID | Description | Pre-conditions | Test Steps | Expected Result |
   Actual Result | Status | Comments | Source
6. Add a **Source** column citing the COBOL file and paragraph/section the rule came from, so the plan is traceable and stakeholders can verify it against the original code.
7. Do not generate target-language code in this step. Output is the rules spec only, for stakeholder sign-off.
8. Flag anything ambiguous or undocumented as an explicit open question in a final "Open Questions" section rather than guessing at intended behavior.

## Output location
Write to `TESTPLAN.md` at the repo root and maintain alignment with `/.migration/architecture/BUSINESS_RULES.md` and `/.migration/architecture/CURRENT_STATE_TEST_PLAN.md` (or `/.migration/phase-01-planning/`). Preserve any manually-added rows a human has already reviewed and marked with a Status other than blank.
