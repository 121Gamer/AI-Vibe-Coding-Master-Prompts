"""Composition root: build the real adapters and hand them to the view.

`flet build` / `flet pack` / run.bat all start here. Keep it tiny.
"""

import flet as ft

from adapters.settings_store import EnvFileSettingsStore, default_settings_path
from ui.main_view import AppDeps, MainView

APP_NAME = "MyFletApp"  # also the %LOCALAPPDATA% settings folder name


def main(page: ft.Page) -> None:
    page.title = APP_NAME
    page.window.width = 720
    page.window.height = 560
    page.padding = 24

    deps = AppDeps(settings=EnvFileSettingsStore(default_settings_path(APP_NAME)))
    page.add(MainView(page, deps).build())


if __name__ == "__main__":
    ft.run(main)
