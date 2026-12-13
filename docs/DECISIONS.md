# Decisions and questions

## Temporary design decisions (safe to change)

- D1: Keep the PDF's Python/FastAPI, React/Leaflet, Gemini/LangGraph, PostGIS/Redis, scientific Python and Capacitor stack.
- D2: Monorepo with backend/ and frontend/, no microservices at the beginning; easier for a new developer to learn and debug.
- D3: English UI first and Telugu as a test language; regional-language priority will be decided with target fishers.
- D4: No fake live sea conditions. Show UNKNOWN when a verified forecast and approved safety methodology are absent.
- D5: Source adapters and calculations before AI; safety-critical outputs come from deterministic code.
- D6: Proposed map first; persona-specific workflows are introduced progressively after core data works.

## User/stakeholder decisions required before production

1. Primary pilot coast/harbour and target regional language(s); affects data availability and user research.
2. Initial audience: individual fishermen first, or commercial/authorities first? We propose individual fishermen but support the others later.
3. Data-access permissions/keys for official marine and satellite feeds; some portals are not open machine-readable APIs.
4. Risk policy: who will validate wave/wind thresholds by vessel class, season, geography and official warning? Until validated, don't show purported 'SAFE'.
5. Which EEZ, IMBL and MPA authoritative datasets and legal notices may be redistributed? Treat disputed/approximate boundaries carefully.
6. Login/history/privacy scope and optional phone GPS/notifications.
7. Hosting credentials/budget, once development and provider access are ready.

No decision here authorizes real voyage advice. Keep each unresolved item visible.
