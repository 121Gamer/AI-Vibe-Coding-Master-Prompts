@echo off
REM Quality gates: format check, lint, strict types, unit tests. Run before every commit.
cd /d "%~dp0"
for %%I in ("%~dp0.") do set "PROJECT=%%~nxI"
set "VENV_DIR=%LOCALAPPDATA%\%PROJECT%\venv"
if not exist "%VENV_DIR%\Scripts\python.exe" (
    echo [SETUP] Creating isolated virtual environment for %PROJECT%...
    uv venv "%VENV_DIR%"
)
set "VIRTUAL_ENV=%VENV_DIR%"
uv sync --active --quiet
set "PYTHONUTF8=1"

"%VENV_DIR%\Scripts\ruff.exe" format --check . || goto :fail
"%VENV_DIR%\Scripts\ruff.exe" check . || goto :fail
"%VENV_DIR%\Scripts\mypy.exe" || goto :fail
"%VENV_DIR%\Scripts\python.exe" -m pytest || goto :fail
echo [OK] all checks passed
pause
exit /b 0
:fail
echo [FAIL] fix the errors above
pause
exit /b 1
