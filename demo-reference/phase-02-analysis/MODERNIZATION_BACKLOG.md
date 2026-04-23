# Modernization Backlog

## Backlog Items

| ID | Slice | Item | Priority | Outcome |
|---|---|---|---|---|
| MB-01 | Shared Domain Model | Define the balance model and money representation for Node.js. | High | A shared domain language for later slices. |
| MB-02 | Shared Domain Model | Decide how to model `1000.00` and later amounts without accidental rounding drift. | High | A documented precision approach. |
| MB-03 | State and Persistence | Create an in-memory repository that mirrors `DataProgram` read and write behavior. | High | Explicit state ownership in Node.js. |
| MB-04 | Business Operations | Implement `viewBalance` behavior as a testable use case. | High | Parity for menu option `1`. |
| MB-05 | Business Operations | Implement `creditAccount` behavior with a success-path test. | High | Parity for menu option `2`. |
| MB-06 | Business Operations | Implement `debitAccount` behavior with sufficient-funds and insufficient-funds tests. | High | Parity for menu option `3`. |
| MB-07 | User Interaction Flow | Build the menu loop and prompt handling for `1-4`. | Medium | Node.js CLI parity with the COBOL app. |
| MB-08 | User Interaction Flow | Preserve invalid-choice handling and exit messaging. | Medium | Matching user-visible behavior. |
| MB-09 | Cutover and Verification | Add scenario or integration tests covering a full session. | High | Confidence in end-to-end parity. |
| MB-10 | Cutover and Verification | Write `TEST_VALIDATION_REPORT.md`, release notes, and deployment notes. | Medium | Delivery-ready documentation. |
| MB-11 | Maintenance | Define review heuristics for future PRs and issue triage. | Medium | Sustainable post-migration workflow. |

## Suggested Issue Breakdown

- One issue per approved slice
- One follow-up issue for each documented behavioral gap or deferred improvement
- One maintenance issue to review input validation after basic parity is complete
