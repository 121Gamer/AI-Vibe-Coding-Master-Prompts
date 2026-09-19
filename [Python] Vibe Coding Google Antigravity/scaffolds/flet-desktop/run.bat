@echo off
REM Launch the Flet desktop app. One file for every machine (cross-machine-bat rule):
REM the venv lives in %LOCALAPPDATA%\<folder name>\venv, never inside OneDrive.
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

"%VENV_DIR%\Scripts\python.exe" src\main.py
