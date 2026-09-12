# 🧠 SYSTEM CONTEXT & STATE EXPORT

## 🎯 Project Name & Core Objective
* **Project:** Antigravity Base Vault (Expo 2026 App)
* **Objective:** Initialize a high-performance, mechanically guarded "Vibe Coding" environment. The system is designed to prevent "AI Drift", maintain strict separation of concerns, and enforce Senior-level coding practices autonomously.

## 🛠️ Current Tech Stack & Environment
* **Frontend Framework:** Expo (Managed Workflow), Expo Router, React Native (2026 Stack).
* **State Management:** TanStack Query v5+ (Server State via Suspense), Zustand (Global UI State), React Hook Form + Zod (Form State).
* **Styling & UI:** NativeWind v4 (Tailwind CSS), JolyUI.
* **Backend & Infrastructure:** Firebase (Auth, Firestore, Hosting), Google Cloud Run.
* **Cognitive Memory & Fleet:** Layer 1 In-Repo Vault (`.ai/`), Layer 2 Fleet Shared Brain (`meta-memory` MCP at `https://meta.axionize.com/mcp`), SigMap compressed AST indexing (`gen-context.config.json`).
* **Tooling & Release:** eslint-plugin-import (Guardrails), Fallow (Slop Prevention), autoskills (Context Injection), Semantic Release (`.releaserc.json`), Claude CLI / AntiGravity (via `CLAUDE.md`).

## 📐 Crucial Design Decisions & Constraints
* **The "Anti-Drift" Rule:** Strict UI/Logic separation. `src/components` must be "dumb". All logic resides in `src/use-cases`.
* **Mechanical Guardrails:** ESLint `no-restricted-imports` is used to physically block UI components from importing use-cases or services directly.
* **Manual Dependency Injection (DI):** Services (DB, email, APIs) must be passed as arguments to use-cases. No direct `import { db } from 'firebase'` inside business logic to ensure 100% testability without module mocking.
* **Behavioral Guardrails (Karpathy Skills):** The AI must Think before coding, prioritize Simplicity, make Surgical Changes, and use Goal-Driven Execution.
* **Architectural Memory (ADRs):** Any new library or core structural change must be documented in `.ai/adrs/` before implementation.
* **Transparent Execution:** Background terminal tasks (npm, git) must be explicitly summarized in the chat to avoid "Black Box" stalling.
* **Release Contract:** Versioning is derived strictly via Conventional Commits through automated CI/CD (`Release_Versioning.md`).

## 📂 Current Codebase Status
* **[100%] Vault Initialization:**
  * [Antigravity_Master_Prompt.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/Antigravity_Master_Prompt.md) (Active - Root)
  * [CODER_GUIDELINES.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/CODER_GUIDELINES.md) (Active - Root)
  * [Antigravity_Manual.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/Antigravity_Manual.md) (Active - Root)
  * [Encryption_Strategy.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/Encryption_Strategy.md) (Active - Root)
  * [Existing_Code_Ingestion_Guide.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/Existing_Code_Ingestion_Guide.md) (Active - Root)
  * [MODULE_PAYMENTS.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/MODULE_PAYMENTS.md) (Active - Root)
  * [MODULE_SECURITY.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/MODULE_SECURITY.md) (Active - Root)
  * [Release_Versioning.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/Release_Versioning.md) (Active - Root & `.ai/`)
  * [CLAUDE.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/CLAUDE.md) (Active - Root)
  * [.ai/CONTEXT.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/.ai/CONTEXT.md) (Active - `.ai/`)
  * [.ai/TASKS.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/.ai/TASKS.md) (Active - `.ai/`)
  * [.ai/adrs/ADR-000-template.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/.ai/adrs/ADR-000-template.md) (Active - `.ai/adrs/`)
* **[0%] Application Code:** Ready for `/init` and Phase 1 scaffolding.

## 💡 Lessons Learned & Custom Fixes
* **Expo Web Build Optimization:** Disabled Metro source maps for development/staging (`build:web:fast`) to drastically reduce `entry.js` compiling times. Source maps are reserved only for production (`build:web:prod`).
* **AI Blackbox Prevention:** AI IDEs hide terminal output. We instituted a strict rule (Core Directive #6) forcing the AI to output stdout/stderr summaries to maintain visibility.
* **Mocking vs DI:** We recognized that `jest.mock()` path-based mocking is brittle. We pivoted to Manual DI for robust testing and cleaner AI generation.
* **Ask-First Code Indexing:** Prioritize SigMap query/search tools over brute-force file tree scanning to conserve context tokens.

## 🕒 Session History & Sync Logs
* **2026-09-12 (AntiGravity / Άβαρις):**
  * Integrated AI Fleet Dual-Layer Architecture (Layer 1 In-Repo Vault + Layer 2 Meta-Memory MCP at `https://meta.axionize.com/mcp`).
  * Configured SigMap code intelligence MCP (`gen-context.config.json`) with hot-cold AST signature indexing.
  * Implemented automated Semantic Versioning & Conventional Commits release contract (`.releaserc.json`, `Release_Versioning.md`).
  * Upgraded `CLAUDE.md`, `.ai/TASKS.md`, and `.ai/CONTEXT.md` to full fleet synchronization standards.
* **2026-06-14 (AntiGravity):**
  * Consolidated and generalized the entire Antigravity Vault blueprint.
  * Created [.ai/MIGRATION_LOG.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/.ai/MIGRATION_LOG.md) to log the architectural chronicle and historical context of the design.
  * Verified and corrected imports for the 7 golden-standard template examples inside [.ai/examples/](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/.ai/examples).
  * Documented the bootstrap rules and example descriptions in [README.md](file:///e:/Dev/AI-Vibe-Coding-Master-Prompts/%5BNode.js%5D%20Vibe%20Coding%20Google%20Antigravity/README.md).
  * The repository is now finalized as a static reference template library. Ready for distribution to other projects.
