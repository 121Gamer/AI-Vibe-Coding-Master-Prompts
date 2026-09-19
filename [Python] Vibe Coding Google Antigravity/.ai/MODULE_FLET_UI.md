# MODULE: Flet UI Layer (desktop / web / mobile front-ends in Python)

**STATUS:** MANDATORY when a project chooses the Flet UI track (decided in `.ai/adrs/ADR-001-flet-ui-layer.md`).
**PINNED STACK:** Flet **1.0.0** — `flet`, `flet-cli`, `flet-desktop`, `flet-web`, `flet[test]`, `flet-mcp` all `==1.0.0`.
**REFERENCE IMPLEMENTATION:** `E:\Dev\Image-Translation-Desktop-App` (ported 2026-09-19, the fleet pilot).
**STARTER:** `scaffolds/flet-desktop/` in this template (copy it, it passes `check.bat` as delivered).

---

## 1. Which UI track? (decide in Phase 1, record the answer in `.ai/CONTEXT.md`)

| The app is… | Track | Why |
|---|---|---|
| A shared multi-user tool on the PMO VMs (ProjectHub-style), browser access | **Flask/FastAPI + Waitress** (the default of this vault) | Server-rendered, one install, NSSM service |
| A **single-user tool on a Windows PC** with forms, pickers, progress, stop buttons (PMO automation, Excel/Outlook helpers, AI batch jobs) | **Flet desktop** ← this module | Real native window, Python end-to-end, packaged `.exe` |
| A consumer / store-published **mobile + web app with auth and Firestore** | **Expo / React Native** — use the *Node.js* Antigravity vault instead | Mature store pipeline, Firebase client SDKs. Flet does not replace this |
| A scheduled / unattended job (cron, email digest, report generation) | **No UI**: `.bat` launcher + HTML/DOCX output | A window nobody watches is a liability |

Rules of thumb: if it only needs one "Run" button and an output file, stay a `.bat`. If it needs input,
feedback while running, and a Stop button, it is a Flet app. Never port a shipped Expo app to Flet.

---

## 2. Project layout (Flet track)

```
<project>/
├── pyproject.toml         # [tool.flet.app] path = "src"; pytest pythonpath = ["src"]
├── .mcp.json              # flet-mcp for Claude Code (section 7)
├── run.bat / check.bat / pack.bat   # CRLF, venv in %LOCALAPPDATA%\<folder>\venv
├── src/                   # ← THE APP ROOT that flet build / flet pack ship
│   ├── main.py            # composition root ONLY: build adapters, inject, page.add(view)
│   ├── assets/icon.png
│   ├── ui/                # DUMB VIEWS (replace src/web/ of the web track)
│   ├── use_cases/         # pure logic + ports.py (Protocols)
│   ├── domain/            # dataclasses / Pydantic models
│   └── adapters/          # SDKs, COM, files, settings store
└── tests/
    ├── unit/              # pytest + fakes — ALWAYS run (check.bat)
    └── integration/       # `flet test` — needs the Flutter toolchain
```

**Import convention differs from the web track:** because `src/` itself is the packaged app root,
imports are `from use_cases.x import y` — never `from src.use_cases...`. `pythonpath = ["src"]`
(pytest) and `mypy_path = "src"` make tools agree with the runtime.

---

## 3. The Flet rules (F1–F10) — additions to the Constitution

**F1 — Views are dumb.** `src/ui/` imports only `flet`, `domain`, and `use_cases`. No SDK, COM,
SQL, `requests`, or file writing in a view. A view reads control values, calls a use-case, renders
the result. (Same contract as Rule #1 "Controllers are dumb", applied to a window.)

**F2 — Never block the event loop.** In Flet 1.0 *every* event handler runs on ONE asyncio loop
(verified in `flet/controls/base_control.py::_trigger_event`: sync handlers are called inline).
A `time.sleep`, HTTP call, Excel read or Gemini call inside a handler **freezes the whole window**.
- Blocking work → `page.run_thread(worker, *args)` (runs in the page's thread-pool executor).
- Native async I/O → `async def` handler, or `page.run_task(coro_fn, *args)`.
- CPU-heavy pandas / sklearn → `run_thread` as well (it releases the loop, not the GIL — keep chunks small).

**F3 — Workers update the UI explicitly.** Flet auto-updates the page after a *handler* returns.
A worker thread gets no auto-update: set control properties, then call `page.update()`
(on every progress tick and once in `finally:`). Handlers themselves need no `page.update()`.

**F4 — COM (Outlook / Excel / Word) lives in the worker, per thread.**
```python
def _excel_worker(self, path: Path) -> None:
    import pythoncom, win32com.client
    pythoncom.CoInitialize()                 # every thread that touches COM, every time
    try:
        xl = win32com.client.DispatchEx("Excel.Application")   # create INSIDE this thread
        ...                                   # never pass COM objects between threads
    finally:
        pythoncom.CoUninitialize()
        self.page.update()
```
Forgetting `CoInitialize` gives `CoInitialize has not been called` on the second click, not the first.
Keep COM behind an adapter in `src/adapters/` (F1) — the worker calls the adapter, not win32com.

**F5 — Every interactive control gets a stable `key=`.** Integration tests find controls by key
(`tester.find_by_key("run")`). Renaming a key is a breaking change for tests.

**F6 — Secrets and settings never live in the repo.** Persist user settings to
`%LOCALAPPDATA%\<App>\settings.env` through an adapter; `.env` is in `.gitignore` **from the first
commit**. (The pilot inherited a committed `.env` with an API key — that is the failure this rule
exists for.) Validate loaded settings with Pydantic (Rule #4).

**F7 — `main.py` is the composition root.** It builds the real adapters, bundles them in an
`AppDeps` dataclass and passes them to the view. Tests build the same view/use-cases with fakes.
Nothing else instantiates adapters.

**F8 — One Flet version everywhere.** All `flet*` packages and `flet-mcp` pin the same version.
Upgrading = bump all pins together, re-run `check.bat`, fix renamed APIs using flet-mcp. Never mix.

**F9 — Imperative by default, declarative when state is the product.** Flet 1.0 supports both:
- *Imperative* (a view class holding controls, as in the scaffold): single-screen tools, batch jobs,
  anything driven by a background worker. This is the verified default of this vault.
- *Declarative* (`@ft.observable` dataclass state + `@ft.component` + `ft.use_state`, started with
  `ft.run(lambda page: page.render(App))`): multi-screen apps where UI is a function of shared state.
Pick one per view; do not mix the two styles inside a view.

**F10 — Ask flet-mcp, not your memory.** Model training data is dominated by Flet 0.2x, and 1.0
renamed or removed a lot. Before using any Flet symbol, call `get_api` / `list_controls`; for a
pattern, `search_examples` + `get_example`. Known traps (verified against 1.0.0):

| Old (0.2x, what models write) | Flet 1.0 |
|---|---|
| `ft.app(target=main)` | `ft.run(main)` |
| `ft.ElevatedButton` | `ft.Button` / `ft.FilledButton` / `ft.OutlinedButton` |
| `ft.colors.RED` | `ft.Colors.RED` (and `ft.Icons.X`) |
| `ft.UserControl` | removed — plain classes or `@ft.component` |
| `page.open(dlg)` / `page.close(dlg)` | `page.show_dialog(dlg)` / `page.pop_dialog()` |
| `FilePicker(on_result=...)` in `page.overlay` + `get_directory_path()` callback | `picker = ft.FilePicker()` (a Service; keep a reference) and `path = await picker.get_directory_path()` in an `async` handler (not available in web mode) |
| `page.window_width = 720` | `page.window.width = 720` |
| handler type `ft.ControlEvent` | `ft.Event[ft.Button]` (typed by control; `FilledButton` handlers are typed `Event[Button]`) |

---

## 4. Testing — three layers

1. **Unit (always, in `check.bat`)** — `pytest tests/unit` against use-cases and adapters with
   in-memory fakes (Rule #3). No Flet runtime needed. This is where the logic is proven.
2. **Integration (`flet test --tests-dir tests/integration`)** — drives the real app on-device
   (tap by key, `pump_and_settle`, screenshot comparison). Needs the Flutter toolchain, which
   `flet test` provisions; run it on a machine that has it (see section 5).
3. **Headless web smoke (no Flutter needed)** — proves the view renders and a worker round-trips:
   ```powershell
   $env:FLET_FORCE_WEB_SERVER = "1"      # REQUIRED: view=None alone opens a raw TCP socket, not HTTP
   python -c "import sys; sys.path.insert(0,'src'); import flet as ft, main; ft.run(main.main, view=None, port=8765)"
   ```
   then screenshot `http://127.0.0.1:8765/` with Playwright (Desktop: the chromium in
   `E:\Dev\LinkedIn_Posting_Automation\.venv`). Flet web renders to a canvas: click by coordinates.
   *Windows screen capture of the desktop window shows a blank client area — Flutter's GPU surface
   is not captured by `PrintWindow`/`CopyFromScreen`; use the web smoke for visual checks.*

---

## 5. Packaging

| Command | Needs | Output | Use when |
|---|---|---|---|
| `pack.bat` → `flet pack` (PyInstaller) | nothing extra | `dist\<App>.exe`, single file (~95 MB) | **Default** for internal Windows tools. One-file cold start is 25–60 s (it unpacks first); add `-D/--onedir` for instant start (ship the folder) |
| `flet build windows` | Flutter SDK (auto-provisioned) + **Visual Studio 2022 "Desktop development with C++"** | native Flutter runner folder | Production-grade Windows build, integration tests |
| `flet build apk` / `aab` | Flutter + Android SDK/JDK | Android package | Android side-loading / Play |
| `flet build ipa` / macOS | **a Mac with Xcode** | — | Not available in the fleet today |
| `flet build web` | Flutter | static site (Pyodide) | Offline/static distribution; our apps normally stay desktop |

As of 2026-09-19 no fleet machine has Flutter or VS C++ installed; `flet pack` is verified on Desktop.
CrediaBank-managed laptops may forbid the Flutter/VS install — plan on `flet pack` there.

---

## 6. Launchers (cross-machine-bat rule)

`run.bat`, `check.bat`, `pack.bat` from the scaffold: CRLF, ASCII, `cd /d "%~dp0"`, venv at
`%LOCALAPPDATA%\<folder name>\venv` (derived automatically from the folder name — no edits needed),
`uv sync --active`, `PYTHONUTF8=1`, absolute path to the venv's `python.exe`/`flet.exe`.
Never a `.ps1` as the user-facing launcher.

---

## 7. flet-mcp wiring (all three agents)

| Agent | Where | Entry |
|---|---|---|
| Claude Code | project `.mcp.json` (scaffold ships it) | `uvx --from flet-cli==1.0.0 --with flet-mcp==1.0.0 flet mcp` |
| Antigravity / Gemini | `%USERPROFILE%\.gemini\antigravity\mcp_config.json` → `mcpServers.flet` | same command/args |
| Hermes | `config.yaml` → `mcp_servers.flet` | same command/args |

Env: `FLET_MCP_ENABLE_EXAMPLES=1` and `FLET_MCP_ENABLE_CLI=1` switch on `search_examples`,
`get_example`, `get_cli_help` (API + icon tools are on by default). `get_example` takes
`example_id`, not `id`. The index is version-specific: when a project moves to a new Flet
version, bump the pins in `.mcp.json` too.

---

## 8. Things Flet is NOT for here

- **Flet Studio** (studio.flet.dev) is a hosted browser IDE: never paste CrediaBank code, data,
  or documents into it.
- Not a replacement for the ProjectHub Flask portal, nor for the Expo apps.
- Not for unattended jobs (section 1).

---

## 9. New-project checklist (Flet track)

- [ ] ADR-001 accepted for this project; UI track written into `.ai/CONTEXT.md`
- [ ] Copy `scaffolds/flet-desktop/*` into the project root; set `APP_NAME` in `src/main.py`, `[project].name` and `[tool.flet]` in `pyproject.toml`
- [ ] `check.bat` green on first run (it builds the venv)
- [ ] Replace `summarize_folder` with the real use-case — keep its shape (sync, `on_progress`, `should_stop`)
- [ ] Adapters for every SDK/COM/file dependency; COM follows F4
- [ ] Stable `key=` on every interactive control
- [ ] `.env` ignored, settings via `%LOCALAPPDATA%` store
- [ ] Headless web smoke screenshot attached to the walkthrough (`.ai/plans/`)
- [ ] `pack.bat` produces a working `.exe`
