"""Conservative placeholder. No unreviewed risk thresholds are used."""

from typing import Literal

SafetyStatus = Literal["GREEN", "YELLOW", "RED", "UNKNOWN"]


def determine_safety_status(
    *,
    verified: bool,
    active_prohibitive_official_warning: bool = False,
) -> SafetyStatus:
    """Never classify missing/unchecked marine conditions as safe.

    With a verified active official prohibitive warning, RED can be used.
    All other states remain UNKNOWN until location/vessel-aware rules are
    independently reviewed and fully implemented.
    """
    if not verified:
        return "UNKNOWN"
    if active_prohibitive_official_warning:
        return "RED"
    return "UNKNOWN"
