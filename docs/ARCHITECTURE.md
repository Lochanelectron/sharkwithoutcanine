# ORCA architecture (living design)

## Users and design goals

1. Individual and low-tech fishermen: fast location-first safety summaries, regional languages, large controls, low-data operation.
2. Commercial fishers and maritime operators: detailed ocean overlays, PFZ, safe-route planning.
3. Coastal/disaster authorities: provenance-rich hazard and geofence overview.
4. Researchers: combined SST, chlorophyll and currents with exportable provenance.

## Planned data flow

User (text/voice + GPS) -> React/Leaflet -> FastAPI -> LangGraph intent and dispatch -> specialist agents -> approved data adapters and deterministic computation -> evidence-backed answer + map layers -> UI.

The *calculation layer* owns unit conversion, spatial validation, tide/route mathematics, hazard-rule evaluation and source-quality checks. AI agents **cannot override** verified warnings or invent conditions. All advice must contain source, observation/issue time, expiry, location and limitations.

## Monorepo structure

- frontend/: Vite React UI; Leaflet, i18next; later Capacitor wrappers.
- backend/app/main.py: HTTP entry points.
- backend/app/safety.py: conservative safety-status evaluation.
- backend/tests/: API and safety unit tests.
- docs/: features, source inventory and design decisions.

Planned additional modules:
- backend/app/providers/: INCOIS, MOSDAC, IMD, SACHET and GeoJSON adapters; async HTTPX, retries, quotas.
- backend/app/domain/: typed models with lat/lon, issued_at, valid_until, units, geometry and provenance.
- backend/app/science/: xarray/netCDF4 ingestion and pyTMD tide computations.
- backend/app/geospatial/: Shapely/GeoPandas, geofencing and spatial validation.
- backend/app/routing/: A* with boundary exclusions and risk-aware edges.
- backend/app/agents/: LangGraph graph, six specialists and Gemini adapter.
- backend/app/db/: Postgres/PostGIS migrations and Redis cache keys.
- frontend/src/features/: map layers, assessments, chat, saved history, settings and mobile/lite views.

## Data provenance requirements

Every measurement: source_id, source_url, product, fetch timestamp, issued_at, valid_until, spatial/temporal resolution, location geometry, value and unit, ingestion status. Missing/expired sources -> UNKNOWN, not GREEN. Never use sample values or outdated data as real-time conditions.

## Security and safety

API keys only on server environment variables; rate limit public endpoints; validate untrusted GeoJSON and inputs; separate auth roles if user-specific history is added. Licensed data rights and provider terms must be verified. The system is **decision support**, not an official maritime warning or navigation instrument.

## Milestones

M0 inventory, decisions, architecture; M1 local frontend/backend vertical slice (starter here); M2 official providers + spatial dataset provenance; M3 deterministic safety/geo/routing; M4 six agents and explainability; M5 UX personas, languages, history, offline and mobile; M6 tests, security, pilot and deploy.
