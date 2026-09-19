from pathlib import Path

from use_cases.summarize_folder import summarize_folder


def _tree(root: Path) -> Path:
    (root / "sub").mkdir(parents=True)
    (root / "a.xlsx").write_bytes(b"12345")
    (root / "b.XLSX").write_bytes(b"1")
    (root / "sub" / "c.docx").write_bytes(b"12")
    return root


def test_counts_files_bytes_and_extensions_recursively(tmp_path: Path) -> None:
    progress: list[int] = []

    summary = summarize_folder(_tree(tmp_path), on_progress=lambda d, _t, _i: progress.append(d))

    assert (summary.files, summary.total_bytes) == (3, 8)
    assert summary.by_extension == {".xlsx": 2, ".docx": 1}
    assert progress == [1, 2, 3] and not summary.stopped


def test_stop_is_cooperative(tmp_path: Path) -> None:
    seen: list[int] = []

    summary = summarize_folder(
        _tree(tmp_path),
        on_progress=lambda d, _t, _i: seen.append(d),
        should_stop=lambda: len(seen) >= 1,
    )

    assert summary.stopped and summary.files == 1
