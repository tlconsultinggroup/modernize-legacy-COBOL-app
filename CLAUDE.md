# Modernize Legacy COBOL App — Project Conventions

## What this repo is
A legacy COBOL accounting system (`main.cob`, `operations.cob`, `data.cob`) being
modernized to a Node.js application. This file holds standards that always apply,
regardless of which agent or skill is active.

## Current state
- Language: COBOL (GnuCOBOL dialect)
- Structure: 3 programs linked via `CALL` — `MainProgram` (menu/UI) →
  `Operations` (business logic: TOTAL/CREDIT/DEBIT) → `DataProgram` (in-memory
  balance storage, no external file I/O)
- No existing automated tests. `TESTPLAN.md` is a manually-curated business-rule
  spec, not generated test code.
- Build: `cobc -x main.cob operations.cob data.cob -o accountsystem`

## Target state
- Language/runtime: Node.js (LTS)
- Location: `node-accounting-app/` application folder (`node-accounting-app/src/`, `node-accounting-app/tests/`)
- Architecture: keep the same 3-way separation of concerns (UI / operations /
  data) as separate modules, even though the target is a single process — this
  preserves traceability back to the COBOL structure for review.
- Testing: Jest. Every test in `TESTPLAN.md` must have a corresponding
  `describe`/`it` block before a phase is considered done.
- Migration artifacts: Keep live modernization artifacts synchronized under `/.migration/`.
- No persistence upgrade (e.g. a real DB) unless explicitly requested — match
  the COBOL app's in-memory-only behavior for the PoC.

## Non-negotiables
- Business rules must be extracted and validated (in `TESTPLAN.md`) **before**
  any target-language code is written. Do not translate COBOL syntax
  line-by-line — translate the intent.
- Every rule in `TESTPLAN.md` must cite the COBOL source (file + paragraph/
  line) it came from.
- Numeric fields (`PIC 9(6)V99`) must map to a Node representation that
  preserves 2-decimal-place accuracy — flag if plain `Number` arithmetic risks
  floating-point drift; don't silently pick a fix without asking.
- Don't invent business rules not present in the COBOL source or explicitly
  supplied by the user (e.g. do not assume a maximum balance limit exists).

## Agents & skills in this repo
- `.claude/agents/refactoring-architect.md` — plan-only, asks questions, never edits code.
- `.claude/agents/node-implementer.md` — implements Node.js application and Jest tests from approved plan and rules.
- `.claude/skills/cobol-rule-extraction.md` — extracts business rules into a stakeholder-reviewable spec before any conversion happens.
- `.claude/skills/behavior-validation.md` — validates target behavior against COBOL rules and generates test validation reports.
- `.claude/skills/delivery-release.md` — prepares release checklists, deployment notes, and PR release documentation.