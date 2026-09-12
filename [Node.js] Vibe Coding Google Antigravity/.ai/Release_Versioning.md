# 🏷️ Release & Versioning Policy

> **Scope:** How projects earn version numbers, who assigns them, and what the running app reports.  
> **Rule of thumb:** You never choose a version. Your commit message does.

---

## 1. The Core Decision

**SemVer derived automatically from Conventional Commits, tagged and released by GitHub Actions.**

Zero manual version decisions: developers and agents write conventional commit messages (`feat: …`, `fix: …`, `chore: …`), and that is the sole input. This is powered by `semantic-release` running on push to `master`/`main`. It calculates the bump, updates version files, writes `CHANGELOG.md`, tags `vX.Y.Z`, and creates a GitHub Release.

| Commit Prefix | SemVer Bump | Example |
|---|---|---|
| `fix:` / `perf:` | **Patch** | `0.1.0` → `0.1.1` |
| `feat:` | **Minor** | `0.1.0` → `0.2.0` |
| `feat!:` or `BREAKING CHANGE:` | **Major** | `0.1.0` → `1.0.0` |
| `chore:` / `docs:` / `refactor:` / `ci:` / `test:` / `style:` | **No Release** | (Internal maintenance) |

A single push may contain multiple commits. The release workflow evaluates **all commits since the last tag and applies the highest bump once** — five `feat:` commits in one session yield a single minor bump, not five.

### Between Releases (Tag Distance)

The runtime can show distance from the last tag (e.g. via `git describe --tags --long` injected at build time):
```
v1.0.0            → exactly the v1.0.0 release build
v1.0.0+3 (1a84e0e) → 3 commits past release v1.0.0, at SHA 1a84e0e
```

---

## 2. Where the Version Physically Lives

Only the **git tag is authoritative**; everything else is synchronized from it by the automated release pipeline:

| Artifact | Written by | Read by |
|---|---|---|
| **git tag `vX.Y.Z`** *(Source of truth)* | `semantic-release` | `git describe` in deploy job |
| `package.json` → `version` | `@semantic-release/npm` | Tooling, npm, developer |
| `app.json` → `expo.version` | `scripts/sync-app-version.js` | Mobile/Web runtime (`Constants.expoConfig.version`) |
| `CHANGELOG.md` | `@semantic-release/changelog` | Humans & auditing |
| GitHub Release + notes | `@semantic-release/github` | GitHub Releases page |

> ⚠️ **Mobile / Expo Note:** A bump that updates `package.json` alone leaves the running app (which reads `app.json` via Expo Constants) reporting a stale version. That is why `scripts/sync-app-version.js` is wired into `.releaserc.json`.

### Build Number ≠ Version

They answer different questions and both can be displayed:
* **Version (`v1.2.0`):** *What* shipped. Semantic, derived from commits, stable across re-runs.
* **Build (`github.run_number`):** *Which CI run* shipped it. Monotonic, used for cache busting and in-app update checks.

---

## 3. The CI Pipeline Architecture

In `.github/workflows/deploy.yml`, two jobs run in sequence:

```
push to master / main
   └─ job: deploy    (lint → typecheck → unit tests → build → host/deploy)
        └─ job: release   (gated on `needs: deploy`)
             semantic-release: analyze commits → bump → CHANGELOG → tag → GitHub Release
```

**A tag is only ever created for a commit that passed every gate and actually deployed.** A failed build produces no version number.

---

## 4. Critical Engineering Guardrails

1. **Keep CI Tooling out of `package.json`:**  
   `semantic-release` and its non-bundled plugins should be invoked via `npx -p …` inside the CI workflow. In multi-OS teams (Windows dev machines + Linux CI runners), putting CI-only release tools in `devDependencies` risks lockfile divergence and pruning issues during `npm install` vs `npm ci`.
2. **Prevent Infinite CI Loops:**  
   The release job commits the updated `package.json`, `app.json`, and `CHANGELOG.md` with a message like `chore(release): vX.Y.Z [skip ci]`.
3. **⚠️ The `[skip ci]` Hazard:**  
   **NEVER** include the string `[skip ci]` or `[ci skip]` anywhere in a regular commit subject or body text unless you genuinely intend to abort CI. GitHub Actions scans the **entire commit message** (subject AND body). If it detects `[skip ci]`, it will silently drop the workflow run without logging an error.
4. **Autonomous Session Commits:**  
   The `/finish` macro should commit as `chore: session auto-save`. Session bookkeeping does not trigger a premature release.
