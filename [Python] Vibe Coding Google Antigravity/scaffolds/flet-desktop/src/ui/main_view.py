"""A DUMB VIEW: reads inputs, calls use-cases, renders results. No I/O, no SDKs.

Flet 1.0 threading rules (see .ai/MODULE_FLET_UI.md, rules F2-F4):
- Sync handlers run ON the event loop -> they only touch controls.
- Blocking work goes through ``page.run_thread(worker, ...)``.
- Workers call ``page.update()`` themselves; auto-update only follows handlers.
- Services (FilePicker) have async methods -> call them from ``async`` handlers.
"""

from dataclasses import dataclass
from pathlib import Path

import flet as ft

from domain.models import AppSettings, FolderSummary
from use_cases.ports import SettingsStore
from use_cases.summarize_folder import summarize_folder


@dataclass(frozen=True)
class AppDeps:
    """Everything the view needs, injected by the composition root (main.py)."""

    settings: SettingsStore


class MainView:
    def __init__(self, page: ft.Page, deps: AppDeps) -> None:
        self.page = page
        self.deps = deps
        self._stop_requested = False
        self._picker = ft.FilePicker()  # a Service: keep a strong reference

        saved = deps.settings.load()
        self.folder = ft.TextField(key="folder", label="Folder", value=saved.folder, expand=True)
        self.progress = ft.ProgressBar(value=0)
        self.status = ft.Text("Ready.", key="status")
        self.result = ft.Text("", key="result", selectable=True)
        self.run_button = ft.FilledButton(
            "Run", key="run", icon=ft.Icons.PLAY_ARROW, on_click=self._on_run
        )
        self.stop_button = ft.OutlinedButton(
            "Stop", key="stop", icon=ft.Icons.STOP, disabled=True, on_click=self._on_stop
        )

    def build(self) -> ft.Control:
        return ft.SafeArea(
            expand=True,
            content=ft.Column(
                spacing=16,
                scroll=ft.ScrollMode.AUTO,
                controls=[
                    ft.Text("Folder summary", theme_style=ft.TextThemeStyle.TITLE_LARGE),
                    ft.Row(
                        [
                            self.folder,
                            ft.IconButton(
                                ft.Icons.FOLDER_OPEN,
                                key="browse",
                                tooltip="Browse…",
                                on_click=self._on_browse,
                            ),
                        ]
                    ),
                    self.progress,
                    self.status,
                    self.result,
                    ft.Row([self.stop_button, self.run_button], alignment=ft.MainAxisAlignment.END),
                ],
            ),
        )

    # ---- handlers: run on the event loop, never block ------------------------

    async def _on_browse(self, _: ft.Event[ft.IconButton]) -> None:
        path = await self._picker.get_directory_path(dialog_title="Choose a folder")
        if path:
            self.folder.value = path

    def _on_run(self, _: ft.Event[ft.Button]) -> None:
        folder = Path((self.folder.value or "").strip())
        if not folder.is_dir():
            self.page.show_dialog(ft.SnackBar(ft.Text("Choose an existing folder.")))
            return
        self.deps.settings.save(AppSettings(folder=str(folder)))
        self._stop_requested = False
        self._set_running(True)
        self.progress.value = 0
        self.status.value = "Working…"
        self.page.run_thread(self._worker, folder)

    def _on_stop(self, _: ft.Event[ft.OutlinedButton]) -> None:
        self._stop_requested = True
        self.stop_button.disabled = True
        self.status.value = "Stopping…"

    # ---- worker: runs in the page executor, may block, must call page.update() --

    def _worker(self, folder: Path) -> None:
        try:
            summary = summarize_folder(
                folder, on_progress=self._on_progress, should_stop=lambda: self._stop_requested
            )
            self.status.value = "Stopped." if summary.stopped else "Done."
            self.result.value = _render(summary)
        except Exception as exc:  # surface every failure in the UI, never swallow it
            self.status.value = f"Error: {exc}"
        finally:
            self._set_running(False)
            self.page.update()

    def _on_progress(self, done: int, total: int, item: str) -> None:
        self.progress.value = done / total if total else 1
        self.status.value = f"{done}/{total} · {item}"
        self.page.update()

    def _set_running(self, running: bool) -> None:
        self.run_button.disabled = running
        self.stop_button.disabled = not running


def _render(summary: FolderSummary) -> str:
    top = sorted(summary.by_extension.items(), key=lambda kv: -kv[1])[:10]
    lines = [f"{summary.files} files, {summary.total_bytes / 1_048_576:.1f} MiB"]
    lines += [f"  {ext}: {count}" for ext, count in top]
    return "\n".join(lines)
