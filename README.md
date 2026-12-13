# ORCA — AI Copilot for Safer Indian Seas

Smart India Hackathon 2026 · MARINESPACE · SIH26176

ORCA aims to make Indian ocean, fishing-zone, weather, and maritime safety information understandable for fishermen, coastal authorities, maritime operators, and researchers.

> **Prototype safety notice:** This repository is under active development. No live marine feeds or validated maritime safety assessments are connected yet. Never rely on this prototype for real navigation, fishing decisions, disaster response, or maritime boundary compliance. Check official advisories.

## Current milestone

Phase 0/1 foundation: working FastAPI service and React/Leaflet starter interface, with explicit unavailable-data states. No live marine intelligence or AI answers are claimed.

See docs/FEATURE_MATRIX.md for *every feature traced to the proposal*, docs/ARCHITECTURE.md for system design, docs/DECISIONS.md for open decisions, and docs/DATA_SOURCES.md for provider integration research.

## Run locally

Prerequisites: Python 3.11+, Node.js 20.19+ (or a supported newer LTS), npm.

### Backend

From the repo root:

    cd backend
    python -m venv .venv

Activate the environment: Windows PowerShell: .venv\Scripts\Activate.ps1 ; macOS/Linux: source .venv/bin/activate

    python -m pip install -e ".[dev]"
    uvicorn app.main:app --reload

API: http://localhost:8000 ; interactive docs: http://localhost:8000/docs

Run tests:

    python -m pytest

### Frontend

In a second terminal:

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173

The app uses http://localhost:8000 by default; override with VITE_API_BASE_URL if necessary.

## Working now

- Responsive React shell with Leaflet map and clickable location selection.
- English/Telugu translated navigation labels (initial translation coverage only).
- FastAPI health, capability, overview, and safe assistant-placeholder endpoints.
- Explicit **UNKNOWN / NOT CONNECTED** labels to avoid inventing safety assessments.
- Backend tests for unavailable-data behavior.

## Next

Complete provider access verification and data contracts; bring in authenticated provider adapters and GeoJSON data; implement tested marine computations; then add evidence-based agents, persistence, multilingual guidance and mobile packaging. Don't mark a feature done until it has data, tests, provenance, and user-facing behavior.

This project is not affiliated with or endorsed by INCOIS, IMD, ISRO, NDMA, or other authorities.
