# Plan Mirroring & In-Repo Persistence (Dual-Write)

## Objective
Ensure that implementation plans and walkthroughs created during AntiGravity IDE Planning Mode are never trapped solely within ephemeral session folders (`<appDataDir>\brain\<conversation-id>/`), but are permanently preserved, version-controlled in Git, and accessible to peer AI Fleet agents (Claude Code, Hermes Agent).

## Dual-Write Execution Rule
Whenever generating or updating an implementation plan (`implementation_plan.md`) or walkthrough (`walkthrough.md`):
1. **Interactive UI Artifact (Required for IDE):** Write to `<appDataDir>\brain\<conversation-id>/implementation_plan.md` (or `walkthrough.md`) with `RequestFeedback: true` and `UserFacing: true` so the IDE's interactive review modal ("Proceed" / "Feedback" buttons) operates natively.
2. **In-Repo Mirror (Required for Persistence):** Simultaneously mirror/copy the document into `.ai/plans/implementation_plan.md` (or `.ai/plans/walkthrough.md`) in the workspace root. Ensure the parent directory `.ai/plans/` exists.
3. **Multi-Plan Archival:** When finalizing a major phase, preserve an archival copy as `.ai/plans/YYYY-MM-DD-<plan-slug>.md`.
