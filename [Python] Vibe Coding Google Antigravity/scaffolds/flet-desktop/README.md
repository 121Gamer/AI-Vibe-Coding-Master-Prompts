# Flet desktop scaffold (Antigravity Python vault)

Starter for a Python desktop app with a **Flet 1.0** UI, following `.ai/MODULE_FLET_UI.md`
(rules F1–F10) and ADR-001. It is a small but complete app — "folder summary" with a folder
picker, progress bar, Stop button and settings persistence — that passes every quality gate as
delivered. Replace the example use-case, keep the structure.

## Start a project from it

1. Copy **the contents** of this folder into the new project root.
2. Rename: `APP_NAME` in `src/main.py`; `[project].name` and `[tool.flet]` in `pyproject.toml`.
3. Double-click **`check.bat`**: first run builds the venv in `%LOCALAPPDATA%\<folder>\venv`,
   then runs ruff format, ruff lint, strict mypy and the unit tests.
4. Double-click **`run.bat`** to open the app.
5. Replace `src/use_cases/summarize_folder.py` with the real work. Keep its shape: a plain,
   synchronous function with `on_progress` and `should_stop`, called by the view via
   `page.run_thread`.

## Files

| Path | Role |
|---|---|
| `src/main.py` | Composition root: builds adapters, injects `AppDeps`, adds the view |
| `src/ui/main_view.py` | Dumb view: controls, handlers (never block), worker (`run_thread` + `page.update()`) |
| `src/use_cases/` | Pure logic + `ports.py` Protocols |
| `src/domain/models.py` | Pydantic / dataclass entities |
| `src/adapters/settings_store.py` | Settings in `%LOCALAPPDATA%\<App>\settings.env` (never the repo) |
| `tests/unit/` | pytest with fakes: always run |
| `tests/integration/` | `flet test --tests-dir tests/integration` (needs Flutter) |
| `.mcp.json` | flet-mcp for Claude Code, pinned to 1.0.0 |
| `run.bat` / `check.bat` / `pack.bat` | Launchers (CRLF, cross-machine) |

## Package

`pack.bat` → `dist\<folder>.exe` via `flet pack` (PyInstaller, no Flutter needed). The one-file exe
takes 25–60 s to start cold; pass `--onedir` in `pack.bat` for an instant start.
`flet build windows` is the Flutter-native alternative (needs Flutter + VS 2022 C++).
