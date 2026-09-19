# ADR-001: Flet 1.0 is the Python vault's desktop UI layer

* **Status:** ACCEPTED
* **Date:** 2026-09-19
* **Deciders:** Iason Schizas (decision: "Option B"), AI Fleet review — Claude@Desktop, Hermes@Desktop, Gemini/Antigravity@Desktop (meta-memory conversation #768)

---

## 1. Context & Problem Statement
The Python vault defined only a server-rendered web track (Flask/FastAPI + Waitress + NSSM). Single-user
PMO tools that need input, live progress and a Stop button were built ad hoc (Tkinter, raw HTML +
`.bat`), with no conventions, no tests for the UI, and no packaging story. Flet 1.0 (released 2026)
offers a Python-native UI rendered by Flutter for Windows/macOS/Linux, web and mobile, plus an official
MCP server (`flet-mcp`) that gives agents a version-exact API index.

---

## 2. Decision Drivers
* One language end to end for PMO automation (Python), no JS toolchain for internal tools
* Agent reliability: models hallucinate 0.2x-era Flet APIs; `flet-mcp` removes that
* Windows single-file distribution without admin installs (`flet pack`)
* Must not disturb shipped Expo/Firebase apps (Node vault) or the Flask portal track

---

## 3. Considered Alternatives
* **Option A:** Pilot only (one app, ADR, no fleet skill)
* **Option B:** Pilot + fleet skill `flet-desktop-apps` + Flet as the vault's official desktop UI layer
* **Option C:** Wait for Flet 1.1+
* Tkinter / PySide6 / Streamlit — not evaluated in depth (noted for completeness): Tkinter is what the pilot replaced; PySide6 carries LGPL packaging obligations; Streamlit is server-only

---

## 4. Decision & Rationale
**Chosen Option:** B. Flet is the **desktop UI track** of this vault, alongside (not instead of) the
Flask/FastAPI web track. The methodology is `.ai/MODULE_FLET_UI.md`; the starter is
`scaffolds/flet-desktop/`; the reference implementation is `Image-Translation-Desktop-App`
(Tkinter → Flet 1.0 port, verified 2026-09-19: unit tests, strict mypy, headless web smoke,
live Gemini model listing, `flet pack` exe launch).

---

## 5. Consequences & Invariants
* **Positive:** a repeatable, tested pattern for GUI tools; agents query `flet-mcp` instead of guessing; one `.exe` to hand to colleagues.
* **Trade-offs:** Flet 1.0 runs all handlers on one event loop — blocking code freezes the UI (mitigated by rules F2–F4). `flet build` needs Flutter + VS 2022 C++ (not installed anywhere yet) — `flet pack` is the default. No iOS builds (no Mac). One-file exe cold start is slow (25–60 s).
* **Invariants:**
  1. All `flet*` packages and `flet-mcp` share one pinned version (F8).
  2. Views never perform I/O; blocking work always goes through `page.run_thread` (F1, F2).
  3. `src/` is the app root; imports never start with `src.`.
  4. Settings and secrets live in `%LOCALAPPDATA%`, never in the repo (F6).
  5. Expo apps are never ported to Flet.
