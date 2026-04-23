---
applyTo: "node-accounting-app/**"
---

# Node.js Implementation Instructions

- Implement only approved modernization slices.
- Keep business rules in reusable modules and isolate CLI interaction from domain logic.
- Preserve the documented balance behavior and menu semantics unless the slice explicitly changes them.
- Add tests that map back to business rules and current-state scenarios.
- Keep files small and reviewable so each slice can move through PR flow independently.
