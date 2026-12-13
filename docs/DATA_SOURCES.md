# Data-source research and access gates

Source links in the proposal are starting points, **not** proof of accessible, licensed, stable APIs.

| Provider | Intended products | Access gate |
| --- | --- | --- |
| INCOIS PFZ | Potential Fishing Zone advisories | PFZ public advisories exist; verify machine-readable access, licensing, temporal/spatial extent and update schedule. https://incois.gov.in/MarineFisheries/PfzAdvisory |
| INCOIS OSF | Waves, swell, currents, SST, location-based forecasts | Verify approved download/feed format, model horizons and units. https://www.incois.gov.in/oceanservices/osfforecast.jsp |
| IMD | Fishermen warnings, coastal/sea bulletins, cyclone, wind | Official API reference exists; verify authentication, terms, endpoint coverage and permission for redistribution. https://api.imd.gov.in/public/api_reference.html |
| ISRO MOSDAC | SST, chlorophyll and other satellite products | Official download API/manual exists; determine credentials/product rules before automation. https://www.mosdac.gov.in/downloadapi-manual |
| NDMA SACHET | CAP geotargeted alerts | Official portal exposes alerts; verify authorized programmatic feed and licensing; do not depend on undocumented endpoints. https://sachet.ndma.gov.in/ |
| EEZ / IMBL / MPA | Polygons and notices | Obtain legally appropriate authoritative geometries and metadata; do not present approximate lines as legal maritime boundaries. |
| Ports / harbours | Location reference points | Source official or permitted geodata with dates and accuracy levels. |

Provider adapter requirements: async requests, timeouts, bounded retries, cache TTL by product, source timestamps, schema validation, unit conversion, error codes, and discrepancy flagging.

**Current connection status: NONE.** Do not display real-time, predicted or official data until the exact adapter passes integration tests and source permissions are checked.
