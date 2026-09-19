"""Example use-case: a blocking, cancellable, progress-reporting batch job.

Replace the body with the real work (Excel parsing, Jira sync, Gemini calls...).
Keep the SHAPE: plain synchronous function, progress callback, cooperative stop.
The view runs it with ``page.run_thread`` so the Flet event loop never blocks.
"""

from collections.abc import Callable
from pathlib import Path

from domain.models import FolderSummary

ProgressCallback = Callable[[int, int, str], None]  # (done, total, current item)


def summarize_folder(
    folder: Path,
    *,
    on_progress: ProgressCallback | None = None,
    should_stop: Callable[[], bool] = lambda: False,
) -> FolderSummary:
    files = sorted(p for p in folder.rglob("*") if p.is_file())
    summary = FolderSummary()

    for index, path in enumerate(files, start=1):
        if should_stop():
            summary.stopped = True
            break
        ext = path.suffix.lower() or "(none)"
        summary.files += 1
        summary.total_bytes += path.stat().st_size
        summary.by_extension[ext] = summary.by_extension.get(ext, 0) + 1
        if on_progress is not None:
            on_progress(index, len(files), path.name)

    return summary
