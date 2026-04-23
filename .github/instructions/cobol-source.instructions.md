---
applyTo: "**/*.cob,**/*.cbl,**/*.cpy"
---

# COBOL Source Instructions

- Treat the COBOL programs as the source of truth for current behavior.
- Extract user-visible operations, control flow, and shared state before proposing changes.
- Pay close attention to `CALL`, `LINKAGE SECTION`, `WORKING-STORAGE SECTION`, and numeric `PIC` definitions.
- Record behavior in plain language so non-COBOL stakeholders can review it.
- If documentation and code disagree, document the mismatch and prefer the code.
