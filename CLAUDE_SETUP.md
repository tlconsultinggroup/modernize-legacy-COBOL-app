# Claude Modernization Framework — Setup & Architecture Documentation

## 1. Overview & Purpose

This workspace is configured with an automated Claude modernization framework designed to migrate a legacy GnuCOBOL application (`main.cob`, `operations.cob`, `data.cob`) to a Node.js CLI application (`node-accounting-app/`).

The framework guarantees:
- **Behavioral Parity**: Legacy COBOL business rules are extracted, reviewed, and tested before target code is written.
- **Guardrails**: Automated hooks prevent accidental modification of baseline COBOL source files and enforce testing/formatting.
- **Traceability**: Live artifacts under `/.migration/` track decisions across all 6 phases of modernization.

---

## 2. Resources & Components Created

```
.claude/
├── settings.json                       # Central hook & runtime configuration
├── agents/
│   ├── refactoring-architect.md        # Orchestrator agent (Planning, Strategy, Handoffs)
│   └── node-implementer.md             # Execution agent (Target Node.js & Jest Implementation)
├── skills/
│   ├── cobol-rule-extraction.md        # Skill: Rule extraction & test plan generation
│   ├── behavior-validation.md          # Skill: Parity test execution & validation reporting
│   └── delivery-release.md             # Skill: Release checklists & deployment notes
└── hooks/
    ├── block-cobol-edits.sh            # PreToolUse: Blocks writes to baseline *.cob files
    ├── enforce-assessment-read-only.sh # PreToolUse: Protects target app during planning
    ├── record-artifact-log.sh          # PostToolUse: Logs artifact edits to /.migration/logs/
    └── validate-schema.sh              # PostToolUse: Validates target JSON schemas
```

### Component Breakdown

| Resource File | Type | Purpose & Rationale |
| :--- | :--- | :--- |
| **`CLAUDE.md`** | Configuration | Workspace index defining project conventions, 3-module separation, decimal precision rules, and agent/skill directory. |
| **`.claude/settings.json`** | Configuration | Registers workspace lifecycle hooks (`PreToolUse`, `PostToolUse`) enforced across all agents and skills. |
| **`refactoring-architect.md`** | Agent (Orchestrator) | Evaluates legacy code, compares migration strategies (rewrite/strangler), and generates modernization plans in `/.migration/`. Read-only by design. |
| **`node-implementer.md`** | Agent (Execution) | Builds Node.js modules (`src/`) and Jest unit tests (`tests/`) slice by slice from extracted rules. |
| **`cobol-rule-extraction.md`** | Skill | Parses COBOL `PROCEDURE DIVISION` paragraphs into traceable rules in `TESTPLAN.md` with file/line citations. |
| **`behavior-validation.md`** | Skill | Executes Jest parity test suites (`npm test`) and compiles execution reports in `/.migration/phase-04-validation/`. |
| **`delivery-release.md`** | Skill | Produces release checklists (`RELEASE_CHECKLIST.md`), deployment guides (`DEPLOYMENT_NOTES.md`), and PR descriptions. |
| **`.claude/hooks/*.sh`** | Shell Hooks | Intercepts tool calls at runtime to enforce COBOL immutability, audit logging, schema validation, and test runs. |

---

## 3. End-to-End Modernization Flow (Steps 1–12)

The 12-step modernization lifecycle operates in five distinct phases:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                 ORCHESTRATION FLOW                                     │
│                                                                                        │
│  Phase 1: Discovery         Phase 2: Analysis         Phase 3: Implementation          │
│  (Steps 1–4)                (Steps 5–8)               (Steps 9–10)                     │
│  ┌───────────────────┐      ┌───────────────────┐     ┌───────────────────┐            │
│  │ Discover Source   │ ───► │ Strategy Compare  │ ──► │ Extract Rules     │            │
│  │ & Business Rules  │      │ & Modernize Plan  │     │ & Implement Slices│            │
│  └───────────────────┘      └───────────────────┘     └─────────┬─────────┘            │
│                                                                 │                      │
│                             Phase 5: Delivery         Phase 4: Validation              │
│                             (Step 12)                 (Step 11)                        │
│                             ┌───────────────────┐     ┌───────────────────┐            │
│                             │ Release Checklist │ ◄── │ Parity Testing    │            │
│                             │ & Deployment Docs │     │ & Validation Rep. │            │
│                             └───────────────────┘     └───────────────────┘            │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

### Step-by-Step Execution Sequence

1. **Repository Discovery** (`refactoring-architect`): Inspects legacy COBOL programs (`main.cob`, `operations.cob`, `data.cob`) and call graphs.
2. **Current-State Assessment** (`refactoring-architect`): Documents program flow, state ownership, and balance mechanisms in `/.migration/architecture/CURRENT_STATE_OVERVIEW.md`.
3. **Business Logic Extraction** (`cobol-rule-extraction`): Translates `PROCEDURE DIVISION` paragraphs into plain-English rules with COBOL line references.
4. **Constraint Capture** (`refactoring-architect`): Captures non-negotiables (e.g., `PIC 9(6)V99` 2-decimal floating-point safety, unhandled negative input gaps).
5. **Target State Definition**: Establishes 3-module Node.js LTS CLI structure (`models/`, `services/`, `cli.js`) matching COBOL boundaries.
6. **Strategy Evaluation**: Evaluates rewrite vs. strangler-fig vs. rehost strategies.
7. **Strategy Recommendation**: Selects clean 3-layer Node.js rewrite as optimal strategy.
8. **Modernization Plan Generation**: Writes traceable plan to `/.migration/phase-02-analysis/MODERNIZATION_PLAN_ANALYSIS.md` and creates slice briefs (`/.migration/slices/`).
9. **Rule Sign-off & Gap Resolution** (`cobol-rule-extraction`): Produces root `TESTPLAN.md`. Stakeholders resolve open questions prior to coding.
10. **Slice-Based Implementation** (`node-implementer`): Implements Node.js modules and Jest tests slice by slice in `node-accounting-app/src/`.
11. **Behavior Parity Validation** (`behavior-validation`): Executes `npm test` and writes execution results to `/.migration/phase-04-validation/TEST_VALIDATION_REPORT.md`.
12. **Delivery & Release** (`delivery-release`): Generates `RELEASE_CHECKLIST.md`, `DEPLOYMENT_NOTES.md`, and formats PR descriptions.

---

## 4. Runtime Integration & Safety Guardrails

All agents and skills operate under runtime hooks configured in `.claude/settings.json`:

1. **COBOL Source Immutability (`block-cobol-edits.sh`)**
   - Intercepts tool calls (`PreToolUse`) before execution.
   - Blocks any attempt to edit baseline `.cob`, `.cbl`, or `.cpy` files.

2. **Assessment Read-Only Policy (`enforce-assessment-read-only.sh`)**
   - Blocks edits to `node-accounting-app/src/` during discovery and planning phases.

3. **Automated Parity Testing (`npm test`)**
   - Triggers `PostToolUse` test runs in `node-accounting-app/` immediately after implementation edits.

4. **Artifact Audit Trail (`record-artifact-log.sh`)**
   - Records file modifications into `/.migration/logs/activity.log` for auditability.
