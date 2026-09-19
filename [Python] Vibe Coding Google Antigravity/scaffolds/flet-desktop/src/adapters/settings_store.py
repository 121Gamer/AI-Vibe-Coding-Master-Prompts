"""Settings persisted per user in %LOCALAPPDATA%\\<app>\\settings.env - never in the repo."""

import os
from pathlib import Path

from dotenv import dotenv_values, set_key

from domain.models import AppSettings

_KEYS = {"folder": "FOLDER"}  # AppSettings field -> env key


def default_settings_path(app_name: str) -> Path:
    base = os.getenv("LOCALAPPDATA") or str(Path.home())
    return Path(base) / app_name / "settings.env"


class EnvFileSettingsStore:
    def __init__(self, path: Path) -> None:
        self._path = path

    def load(self) -> AppSettings:
        if not self._path.exists():
            return AppSettings()
        values = dotenv_values(self._path)
        data = {field: values[key] for field, key in _KEYS.items() if values.get(key)}
        return AppSettings.model_validate(data)

    def save(self, settings: AppSettings) -> None:
        self._path.parent.mkdir(parents=True, exist_ok=True)
        self._path.touch(exist_ok=True)
        for field, key in _KEYS.items():
            set_key(self._path, key, getattr(settings, field))
