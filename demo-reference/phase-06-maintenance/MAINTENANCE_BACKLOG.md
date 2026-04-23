# Maintenance Backlog

## Follow-Up Themes

| ID | Theme | Description | Trigger |
|---|---|---|---|
| MT-01 | Input validation | Clarify how invalid or malformed amount input should behave in the Node.js app. | Defer until parity baseline is complete. |
| MT-02 | Precision hardening | Revisit the chosen money model if future scope introduces richer financial behavior. | Reassess after basic migration is stable. |
| MT-03 | Review quality gates | Keep review prompts and instructions aligned with actual Node.js structure. | Update after the first few PRs. |
| MT-04 | Scenario coverage | Add more parity scenarios if stakeholders identify hidden business rules. | Ongoing. |

## Review Reminders

- Watch for business logic drifting into CLI files.
- Watch for tests that only mirror implementation details instead of business behavior.
- Track deferred improvements as issues rather than folding them into unrelated slices.
