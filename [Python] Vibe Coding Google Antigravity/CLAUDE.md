# CLAUDE.md

This file provides guidance to Claude Code and AI coding agents when working with code in this Python enterprise repository.

## Antigravity Framework & AI Fleet Topology

You are operating within the "Antigravity" framework as part of the **AI Fleet** (Άβαρις / AntiGravity, Δαίδαλος / Claude Code, Hermes Agent). Architectural guardrails are externalized across two layers:

### Layer 1: In-Repo Vault (`.ai/`)
- **Constitution:** `.ai/CODER_GUIDELINES.md` — Clean architecture, dumb controllers, dependency injection, typing rules
- **Master Prompt:** `.ai/Antigravity_Master_Prompt.md` — system role and macro triggers
- **Context:** `.ai/CONTEXT.md` — project state and session history
- **Tasks:** `.ai/TASKS.md` — active task board
- **Inventory & Specs:** `ProjectHub_Vault_Inventory.md` — infrastructure, dependencies, and script specifications

### Layer 2: AI Fleet Shared Brain (`meta-memory` MCP)
- **Shared Memory:** `https://meta.axionize.com/mcp`
- **At session start (`/init`):** Query `read_conversation(limit=5)` to catch up on fleet handoffs.
- **At session end (`/finish`):** Post handoff updates via `log_conversation` and persist cross-project insights via `store_memory(project="ai-fleet", ...)`.

---

## Macro Commands

**`/init`** — Silently read the vault files above, query Meta-Memory for fleet handoffs (`read_conversation`), then reply: "🚀 **Antigravity Python Vault & Fleet Synced.** I have read the Constitution and I am ready for Vibe Coding. What are we building today?"

**`/check-drift`** — Scan `src/web/` for direct SQL queries, raw document builders, or API calls, and propose moving them to `src/use_cases/`.

**`/finish`** — Autonomous session close:
1. Update `.ai/CONTEXT.md` and `.ai/TASKS.md`.
2. Run linters & tests: `ruff check . && pytest`.
3. Auto-commit and push: `git add -A && git commit -m "chore: session auto-save" && git push`.
4. Log session handoff to Meta-Memory (`log_conversation`).
5. Reply: "✅ **Session Saved & Fleet Notified.** Architecture validated, code pushed, and fleet synced."

---

## Dev & Verification Commands

```powershell
# Virtual Environment activation (if using uv)
uv venv
.venv\Scripts\activate

# Linting & Formatting (Mechanical Anti-Drift)
ruff check .               # Fast linting
ruff format --check .      # Check code formatting
ruff format .              # Format files in-place

# Type Checking
mypy src/                  # Strict static analysis

# Testing
pytest                     # Run all unit tests
pytest -v -k "test_excel"  # Run specific test suite

# Production WSGI Server (Waitress)
waitress-serve --listen=0.0.0.0:5000 src.web.app:create_app
```

---

## Architecture Conventions

1. **Dumb Controllers:** Blueprints in `src/web/` handle only HTTP input/output. All parsing, business logic, and document generation live in `src/use_cases/`.
2. **Pure Dependency Injection:** Concrete adapters (`JiraClient`, `ExcelParser`, `SqlAlchemyRepo`) must be injected into use-cases. Never instantiate global database connections inside business logic.
3. **Pydantic Validation:** Always validate incoming payloads, Jira responses, and Excel row schemas with Pydantic v2 models before processing.
4. **Pathlib Exclusively:** Use `pathlib.Path` for all file system interactions (UNC shares, Windows Server drive paths).

---

## Deploy & Release Rules

* Commit messages must adhere to Conventional Commits (`feat:`, `fix:`, `chore:`).
* In multi-environment setups (DEV, UAT, PROD), push to feature branches and merge via PR.
