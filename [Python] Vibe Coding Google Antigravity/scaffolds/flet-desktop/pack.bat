@echo off
REM Package a single-file Windows .exe with PyInstaller (flet pack): no Flutter or Visual Studio needed.
REM Flutter-native alternative: flet build windows  (needs Flutter SDK + VS 2022 "Desktop development with C++").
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
uv pip install --quiet pyinstaller

"%VENV_DIR%\Scripts\flet.exe" pack src\main.py --name "%PROJECT%" --yes
echo Output: dist\%PROJECT%.exe
pause
