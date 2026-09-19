"""Ports the use-cases and the view depend on. Adapters implement them; tests pass fakes."""

from typing import Protocol

from domain.models import AppSettings


class SettingsStore(Protocol):
    def load(self) -> AppSettings: ...

    def save(self, settings: AppSettings) -> None: ...
