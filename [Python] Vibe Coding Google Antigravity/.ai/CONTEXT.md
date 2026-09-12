# Session Context — Python Enterprise Project

## Project Overview
* **Project Name:** [Project Name]
* **Stack:** Python 3.11 / Flask / Waitress WSGI / NSSM Service / Windows Server 2022
* **Current Status:** Initializing architecture & vault.
* **Core Goal:** Enterprise PMO automation, Jira/Excel integration, reporting.

## Architectural Decisions & Guardrails
* **Dumb Controllers:** `src/web/blueprints/` (no business logic, no direct SQL/API calls).
* **Pure Use-Cases:** `src/use_cases/` with Manual Dependency Injection (DB sessions, Jira clients, parsers).
* **Domain Validation:** Strict type checking and validation via Pydantic v2 in `src/domain/`.
* **Cognitive Memory & Fleet:** Layer 1 In-Repo Vault (`.ai/`), Layer 2 Fleet Shared Brain (`meta-memory` MCP at `https://meta.axionize.com/mcp`).
* **Tooling:** Ruff (linting & formatting), Mypy (strict static typing), Pytest (unit tests).

## Session Log
* **2026-09-12 (AntiGravity / Άβαρις):** Integrated AI Fleet Dual-Layer Architecture and synchronized with global fleet memory.
* **Initial Setup:** Initialized Antigravity Python Vault, Coder Guidelines, and Enterprise specs.
