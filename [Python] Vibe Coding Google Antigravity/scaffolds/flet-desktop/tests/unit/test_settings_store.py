from pathlib import Path

from adapters.settings_store import EnvFileSettingsStore
from domain.models import AppSettings


def test_missing_file_gives_defaults(tmp_path: Path) -> None:
    assert EnvFileSettingsStore(tmp_path / "none.env").load() == AppSettings()


def test_round_trip_creates_parent_folder(tmp_path: Path) -> None:
    store = EnvFileSettingsStore(tmp_path / "App" / "settings.env")

    store.save(AppSettings(folder="E:/Δεδομένα"))

    assert store.load().folder == "E:/Δεδομένα"
