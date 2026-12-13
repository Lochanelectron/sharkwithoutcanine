# ORCA delivery plan

Target: 15 focused development days plus optional 5-day contingency. This is a planning estimate, not an unattended execution schedule.

| Days | Deliverable | Exit check |
|---|---|---|
| 1–2 | Mobile-first shell, location selection, locale architecture, provider access audit | UI/API tests; documented source permissions and coverage |
| 3–5 | Marine, weather, PFZ and alert adapters; normalized data and freshness | Real provider integration tests or explicit blocked status |
| 6–7 | Scientific computation, tides, safety rules and source reconciliation | Deterministic tests; no false green on missing data |
| 8–9 | Boundary overlays, geofencing, hazard-aware A* routing | Authoritative geometry and route validation; no navigational claims |
| 10–11 | Six LangGraph specialists and Gemini synthesis | Evidence-backed answers, failure handling and no invented facts |
| 12–13 | Regional languages, voice, history, lite mode and advanced views | Translation review, mobile usability and offline tests |
| 14–15 | PostGIS/Redis, Capacitor, deployment and end-to-end demo | Build, integration checks and feature matrix audit |
| 16–20 | Contingency for source access, bugs, translations and device testing | Document outstanding blockers; no production safety claims |

Track all requirements in FEATURE_MATRIX.md. Production readiness requires independent maritime expert review, approved datasets and field testing beyond this schedule.
