# Active Tasks — Python Enterprise Project

## Backlog
- [ ] Run `/init` in Antigravity to load Vault and sync with Fleet Meta-Memory
- [ ] Initialize repository and configure `pyproject.toml`
- [ ] Setup external virtual environment (`uv` / `%LOCALAPPDATA%\uvenvs\...`)
- [ ] Implement core Pydantic schemas in `src/domain/`
- [ ] Implement use-case with unit test in `src/use_cases/`
- [ ] Wire Flask blueprint controller in `src/web/`
- [ ] Test Waitress WSGI runner on Windows Server

## Desktop UI track (Flet 1.0), only if chosen in Phase 1 (see `.ai/MODULE_FLET_UI.md` §9)
- [ ] Record the UI track decision in `CONTEXT.md` (ADR-001 applies)
- [ ] Copy `scaffolds/flet-desktop/*` to the project root; rename `APP_NAME`, `[project].name`, `[tool.flet]`
- [ ] `check.bat` green on first run
- [ ] Replace the example use-case (keep the sync + `on_progress` + `should_stop` shape)
- [ ] Put every SDK/COM/file dependency behind an adapter (COM follows rule F4)
- [ ] Give every interactive control a stable `key=`; add integration tests in `tests/integration/`
- [ ] Take a headless web smoke screenshot (`FLET_FORCE_WEB_SERVER=1`) and save it to `.ai/plans/`
- [ ] `pack.bat` produces a working `.exe`
