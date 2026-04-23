---
applyTo: ".migration/**,.github/prompts/**,**/*.md"
---

# Documentation and Review Instructions

- Keep artifacts aligned with the phase model in the context manifest.
- Use concise, stakeholder-readable language before introducing implementation detail.
- When behavior is inferred rather than directly proven by code, label it as an assumption.
- Update slice status, validation notes, and follow-up items when the underlying work changes.
- Favor additive history over destructive rewriting so reviewers can trace decisions.
- Treat `demo-reference/` as example material only; live workflow artifacts belong in `/.migration/`.
