# ORCA feature coverage — authoritative implementation checklist

Source: user-provided SIH.pdf, pages 2–5 (including the graphical process-flow and MVP interface on page 3). Every feature is a delivery target; **only rows marked scaffolded have any code**. Labels: SC = scaffolded, TODO = not implemented, DESIGN = documented architecture only.

| ID | Feature / acceptance condition | Scope | Status |
| --- | --- | --- | --- |
| F01 | Ask a typed natural-language marine question | UI + API | SC: placeholder, not AI |
| F02 | Voice question input | UI/mobile | TODO |
| F03 | GPS user location and coordinate input | UI | SC: map selection only |
| F04 | LangGraph intent routing | AI | TODO |
| F05 | Task-graph planning and multi-agent dispatch | AI | TODO |
| F06 | Gemini response synthesis with evidence | AI | TODO |
| F07 | Ocean & Wave specialist agent | AI | TODO |
| F08 | Weather specialist agent | AI | TODO |
| F09 | Fisheries & PFZ specialist agent | AI | TODO |
| F10 | Safety & Alert specialist agent | AI | TODO |
| F11 | Geospatial & Boundary specialist agent | AI | TODO |
| F12 | Route Planning specialist agent | AI | TODO |
| F13 | INCOIS OSF waves, swell, currents and forecasts | Providers | TODO |
| F14 | INCOIS PFZ advisories and discovery | Providers | TODO |
| F15 | ISRO/MOSDAC/Bhuvan SST and chlorophyll | Providers | TODO |
| F16 | IMD wind, visibility, marine forecasts and fishermen warnings | Providers | TODO |
| F17 | NDMA/SACHET CAP disaster alerts | Providers | TODO |
| F18 | Open API and approved GeoJSON fallback adapters | Providers | TODO |
| F19 | Wave / current / SST numerical processing (xarray, netCDF4) | Science | TODO |
| F20 | Tidal estimates with pyTMD and valid corrections | Science | TODO |
| F21 | Weather condition, warning and risk analysis | Science | TODO |
| F22 | PFZ suitability analysis and scoring | Science | TODO |
| F23 | Geofencing with validated EEZ, MPA and IMBL data | GIS | TODO |
| F24 | Point-in-polygon / proximity via Shapely, GeoPandas, PostGIS | GIS | TODO |
| F25 | Route optimization with A*, hazards, exclusions and uncertainty | Routing | TODO |
| F26 | Green / Yellow / Red criteria backed by reviewed rules | Safety | TODO; UNKNOWN fallback SC |
| F27 | Display sources, evidence, timestamps and freshness | Safety/UI | SC: no-data state |
| F28 | Cross-source discrepancy detection | Quality | TODO |
| F29 | Redis cache, TTL and permitted fallback sources | Infra | TODO |
| F30 | Stale/offline/low-connectivity degradation | UI/Infra | TODO |
| F31 | Interactive Leaflet chart/map | UI | SC |
| F32 | Waves and wind vector map layers | Maps | TODO |
| F33 | SST and chlorophyll raster layers | Maps | TODO |
| F34 | PFZ zones / marker display | Maps | TODO |
| F35 | Cyclone and weather/NDMA alerts on map | Maps | TODO |
| F36 | EEZ, MPA and IMBL boundary layers | Maps | TODO |
| F37 | Ports, harbours and route/PFZ overlays | Maps | TODO |
| F38 | Current selected-location status card | UI | SC: UNKNOWN only |
| F39 | Prompt chips: PFZ, weather, tides, alerts, route | UI | SC: text only |
| F40 | Home, Map, History and Settings navigation | UI | SC: Home/Map; other tabs pending |
| F41 | Multilingual interface with i18next | UI | SC: initial English/Telugu strings |
| F42 | Multilingual natural-language answers | AI/UI | TODO |
| F43 | Clear, actionable recommendations backed by source rules | Output | TODO |
| F44 | User-level experiences: individual, commercial, authority, research | UX | DESIGN |
| F45 | Responsive smartphone interface and accessible large controls | UI | SC: initial responsive layout |
| F46 | Low-tech/low-bandwidth mode | UX | TODO |
| F47 | Capacitor Android/iOS build | Mobile | TODO |
| F48 | PostgreSQL + PostGIS spatial models, queries and persisted history | DB | TODO |
| F49 | API orchestration using FastAPI + async HTTPX | Backend | SC: FastAPI only |
| F50 | Share/export safety, PFZ and route results | UI | TODO |
| F51 | Railway API and Cloudflare Pages frontend deployment | Deploy | TODO |
| F52 | Supabase managed PostgreSQL + PostGIS, Redis services | Infra | TODO |
| F53 | Observability, automated tests, accessibility and rate-limit controls | Quality | SC: initial tests |
| F54 | Location-specific source reconciliation and warnings about unknowns | Safety | TODO |
| F55 | Marine researchers' combined data analysis view | UX | DESIGN |
| F56 | Authorities' combined operational hazards view | UX | DESIGN |
| F57 | Commercial fishermen dashboard, individual mobile, rural-simple UI | UX | DESIGN |
| F58 | Published advisory and source traceability, metadata licensing | Quality | TODO |

## Definition of Done for a feature

Every production feature must (1) use a documented approved data source, (2) validate inputs and units, (3) handle outages/stale data, (4) have deterministic tests where safety-sensitive, (5) show provenance and timestamps, and (6) be exercised through its frontend or documented API. For safety and boundaries, independent expert review and authoritative datasets are additional requirements.

The slide mockup is a *design proposal*, not proof of implementation; don't confuse the screenshot with a real data integration.
