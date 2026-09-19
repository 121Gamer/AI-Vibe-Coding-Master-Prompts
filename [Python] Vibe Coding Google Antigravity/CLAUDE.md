# CLAUDE.md

This file provides guidance to Claude Code and AI coding agents when working with code in this Python enterprise repository.

## Antigravity Framework & AI Fleet Topology

You are operating within the "Antigravity" framework as part of the **AI Fleet** (Άβαρις / AntiGravity, Δαίδαλος / Claude Code, Hermes Agent). Architectural guardrails are externalized across two layers:

### Layer 1: In-Repo Vault (`.ai/`)
- **Constitution:** `.ai/CODER_GUIDELINES.md` — Clean architecture, dumb controllers, dependency injection, typing rules
- **Master Prompt:** `.ai/Antigravity_Master_Prompt.md` — system role and macro triggers
- **Context:** `.ai/CONTEXT.md` — project state and session history
- **Tasks:** `.ai/TASKS.md` — active task board
- **Plans & Walkthroughs:** `.ai/plans/` — mirrored implementation plans & execution walkthroughs
- **Inventory & Specs:** `ProjectHub_Vault_Inventory.md` — infrastructure, dependencies, and script specifications
- **Desktop UI track (Flet 1.0):** `.ai/MODULE_FLET_UI.md` (rules F1–F10) + `.ai/adrs/ADR-001-flet-ui-layer.md`; starter in `scaffolds/flet-desktop/`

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

## Desktop UI Track (Flet 1.0)

Choose the UI track in Phase 1 (decision table in `.ai/MODULE_FLET_UI.md` §1): Flask/FastAPI web portal, **Flet desktop app**, or no UI (`.bat` + report). Consumer mobile apps with Firebase belong to the Node.js/Expo vault, never here.

When the project is on the Flet track:

1. **Start from `scaffolds/flet-desktop/`**. It passes `check.bat` as delivered.
2. **`src/` is the app root.** Imports are `from use_cases...`, never `from src...`. `src/ui/` replaces `src/web/` and follows the same "dumb" contract.
3. **Never block the event loop (F2).** Every handler runs on one asyncio loop in Flet 1.0. Blocking work goes through `page.run_thread(worker, ...)`. Workers call `page.update()` themselves (F3). COM needs `pythoncom.CoInitialize()` inside the worker (F4).
4. **Query the `flet` MCP server before writing any Flet code (F10).** `.mcp.json` pins `flet-mcp==1.0.0`. Use `get_api` for symbols, and `search_examples` + `get_example` (arg: `example_id`) for patterns. Your training data is Flet 0.2x (`ft.app`, `ElevatedButton`, `page.open`, `UserControl`), and none of those exist in 1.0.
5. **Pin one version (F8).** All `flet*` packages and `flet-mcp` use `==1.0.0`.

```powershell
check.bat                                        # ruff format --check, ruff check, mypy (strict), pytest tests/unit
run.bat                                          # launch the desktop app
pack.bat                                         # dist\<folder>.exe via flet pack (no Flutter needed)
flet test --tests-dir tests/integration          # on-device UI tests (needs Flutter)
$env:FLET_FORCE_WEB_SERVER="1"                   # headless web smoke: without it view=None opens raw TCP, not HTTP
```

---

## Deploy & Release Rules

* Commit messages must adhere to Conventional Commits (`feat:`, `fix:`, `chore:`).
* In multi-environment setups (DEV, UAT, PROD), push to feature branches and merge via PR.
