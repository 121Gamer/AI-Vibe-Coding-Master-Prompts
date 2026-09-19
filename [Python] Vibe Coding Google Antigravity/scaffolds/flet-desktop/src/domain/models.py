"""Core entities. Pure data - no Flet, no SDKs, no filesystem access."""

from dataclasses import dataclass, field

from pydantic import BaseModel


class AppSettings(BaseModel):
    """User settings persisted between runs (validated at the boundary)."""

    folder: str = ""


@dataclass
class FolderSummary:
    files: int = 0
    total_bytes: int = 0
    by_extension: dict[str, int] = field(default_factory=dict)
    stopped: bool = False
