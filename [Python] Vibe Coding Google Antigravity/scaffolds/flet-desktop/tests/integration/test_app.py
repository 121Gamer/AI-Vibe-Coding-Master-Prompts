"""On-device UI tests: `flet test --tests-dir tests/integration`.

Needs the Flutter toolchain (`flet test` provisions it). Controls are found by
their `key=` - keep keys stable when refactoring the view (rule F5).
"""

import flet.testing as ftt


async def test_main_view_renders(flet_app: ftt.FletTestApp) -> None:
    tester = flet_app.tester
    await tester.pump_and_settle()

    assert (await tester.find_by_key("run")).count == 1
    assert (await tester.find_by_text("Ready.")).count == 1
