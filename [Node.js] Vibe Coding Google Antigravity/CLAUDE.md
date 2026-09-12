# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) and AI coding agents when working with code in this repository.

## Antigravity Framework & AI Fleet Topology

You are operating within the "Antigravity" framework as part of the **AI Fleet** (Άβαρις / AntiGravity, Δαίδαλος / Claude Code, Hermes Agent). Your architectural guardrails are externalized across two layers:

### Layer 1: In-Repo Vault (`.ai/`)
- **Constitution:** `.ai/CODER_GUIDELINES.md` — Expo 2026 stack, Zustand, Dependency Injection, Karpathy behavioral rules
- **Master Prompt:** `.ai/Antigravity_Master_Prompt.md` — system role and directives
- **Context:** `.ai/CONTEXT.md` — project state and session log
- **Tasks:** `.ai/TASKS.md` — task tracking
- **Release Contract:** `.ai/Release_Versioning.md` — SemVer derived from Conventional Commits
- **ADRs:** `.ai/adrs/` — Architecture Decision Records

### Layer 2: AI Fleet Shared Brain (`meta-memory` MCP)
- **Shared Memory:** `https://meta.axionize.com/mcp`
- **At session start (`/init`):** Query `read_conversation(limit=5)` to catch up on fleet handoffs.
- **At session end (`/finish`):** Post handoff updates via `log_conversation` and persist cross-project insights via `store_memory(project="ai-fleet", ...)`.

---

## SigMap — ASK FIRST (Mandatory Code Intelligence)

SigMap indexes this repo into compressed code signatures and is registered as an MCP server. Tuning lives in `gen-context.config.json` (hot-cold strategy on a fixed 12,000-token budget, delivering 92% token reduction with 0 files dropped).

**The rule: ask SigMap before you go looking for code.** Do not open an investigation with speculative `Grep`, `Glob`, or `Read` to find where something lives — that is what the index is for.

| You Need | Call |
| --- | --- |
| Which files matter for this task / "where does X live?" | `mcp__sigmap__query_context({ query })` |
| A symbol by name | `mcp__sigmap__search_signatures({ query })` |
| One file's exports, imports, and callers | `mcp__sigmap__explain_file({ path })` |
| To orient in an unfamiliar area | `mcp__sigmap__get_architecture_overview()` |
| Signatures for one module | `mcp__sigmap__list_modules()` → `mcp__sigmap__read_context({ module })` |
| Blast radius before editing a file | `mcp__sigmap__get_impact({ file })` |
| Blast radius of the whole working diff | `mcp__sigmap__get_diff_context()` |
| To fact-check a snippet before writing it | `mcp__sigmap__verify_suggestion({ code })` |

`Read` only the files SigMap ranks for you. Keep the index fresh by running `npx sigmap` after landing a batch of new files or symbols.

---

## Macro Commands

**`/init`** — Silently read the vault files above, check Meta-Memory for fleet updates (`read_conversation`), then reply: "🚀 **Antigravity Vault & Fleet Synced.** I have read the Constitution and I am ready for Vibe Coding. What are we building today?"

**`/check-drift`** — Scan the codebase for architectural boundary violations (e.g. business logic in UI components) and propose refactoring to `src/use-cases/`.

**`/finish`** — Read `.agents/workflows/finish.md`, update `CONTEXT.md` and `TASKS.md`, run `npx sigmap` to regenerate the code index, log session handoff to Meta-Memory (`log_conversation`), then:
```bash
git add -A && git commit -m "chore: session auto-save [skip ci]" && git push origin master
```
Reply: "✅ **Session Saved & Fleet Notified.** Architecture validated, code pushed, and fleet synced."

---

## Dev & Verification Commands

```bash
npm run web              # Start Expo dev server (web); connects to emulators on localhost
npm run android          # Start on Android
npm run ios              # Start on iOS
npm run lint             # ESLint 9 Flat Config (no-restricted-imports check)
npm run typecheck        # tsc --noEmit
npm test                 # Jest unit test suite
npm run build:web        # Production web export → dist/
npm run build:web:fast   # Fast dev export (--no-minify)
```

### Firebase & Emulators

```bash
firebase emulators:start                              # Terminal 1: Auth:9099, Firestore:8080, UI:4001
firebase deploy --only hosting                        # Deploy web app (from dist/)
firebase deploy --only firestore:rules                # Deploy security rules only
```

---

## Architecture Overview

**[Project Name]** — Institutional-grade web/mobile app (Expo SDK 54, React Native 0.81, React 19, Node 24).

### Directory Intent (Enforced Mechanically by ESLint 9)

```
src/
├── app/                  # Expo Router — routing, layouts, URL params ONLY. NO business logic.
│   ├── (auth)/           # Login, register, forgot-password
│   ├── (tabs)/           # Main app tabs/screens
│   └── admin/            # Admin-only: users, system-stats, audit-log
├── components/
│   ├── ui/               # Primitives (Button, Input, Card). Dumb UI.
│   │                     # ESLint BLOCKS imports from use-cases, services, or hooks.
│   ├── domain/           # Feature-specific composite UI
│   ├── layout/           # DashboardShell, Sidebar, TopBar, ThemeToggle
│   └── utils/            # AsyncBoundary (ErrorBoundary + Suspense), cn() utility
├── use-cases/            # Pure TS business logic — NO JSX.
│   │                     # ESLint BLOCKS concrete service imports. DI REQUIRED.
│   ├── [feature-1].ts    # Business logic & domain engines
│   └── [feature-2].ts    # Action handlers & mutations
├── hooks/                # React hooks bridging use-cases/services to UI
│   ├── useAuth.ts        # Auth state & user profile listener
│   └── use[Feature].ts   # TanStack Query hooks
├── services/             # Infrastructure adapters (api.ts, db.ts, storage.ts)
├── shared/schemas/       # Zod schemas (User, Config, Env, entity schemas)
├── store/                # Zustand persisted stores (theme, sidebar, preferences)
└── config/               # Database init, SDK setups, constants
```

### Key Architectural Rules

1. **Components are dumb:** Strictly translate state to UI. No direct API calls or business logic.
2. **Business logic lives in `use-cases/`:** Pure TypeScript functions, no JSX, concrete services injected as arguments (DI).
3. **Dual ESLint wall:**
   * `src/components/ui/` cannot import from `@/use-cases/*`, `@/services/*`, or `@/hooks/*`.
   * `src/use-cases/` cannot import from `@/services/*` or `@/config/*`.
4. **Auth ↔ DB profile alignment:** Every authenticated user must have an associated profile document. Auto-repair missing profiles upon login.
5. **Idempotency:** Mutations and uploads must use deterministic keys/hashes to prevent duplicate processing.

---

## Deploy & Release Rules

* **CRITICAL RULE:** Never run development servers, build scripts, or deployments locally. To run, test, or deploy, commit changes and execute `git push` to trigger the automated GitHub Actions pipeline (`deploy.yml`).

### Release & Versioning (Conventional Commits)

The version is **derived from commit messages, never chosen manually**:

| Commit Prefix | SemVer Bump |
|---|---|
| `fix:` / `perf:` | **Patch** (e.g. `1.0.0` → `1.0.1`) |
| `feat:` | **Minor** (e.g. `1.0.0` → `1.1.0`) |
| `feat!:` or `BREAKING CHANGE:` | **Major** (e.g. `1.0.0` → `2.0.0`) |
| `chore:` / `docs:` / `refactor:` / `ci:` / `test:` | **No Release** |

**Mandatory Guardrails:**
* **NEVER** edit `version` in `package.json` or `app.json` by hand; never manually create or move git tags.
* **NEVER** add `semantic-release` to `package.json` dependencies (runs via `npx -p` in CI to prevent cross-platform lockfile pruning).
* ⚠️ **NEVER write `[skip ci]` anywhere in a regular commit subject or body** unless you intentionally want CI to skip. GitHub Actions inspects the entire commit message and will silently drop the workflow.

---

## Firebase Security Conventions

- **Role levels:** `viewer=1`, `editor=2`, `manager=3`, `admin=4` + system admin override.
- **Rules:** Use `isOwner()` and `getLevel()` functions for granular access control.
- **getDoc guard:** Guard non-existent document reads in Firestore rules with `resource == null` checks, or prefer equality queries (`where("field", "==", value)`).
