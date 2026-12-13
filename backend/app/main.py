"""HTTP endpoints for the first ORCA vertical slice (no live marine feeds yet)."""

from typing import Annotated

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.safety import determine_safety_status

app = FastAPI(
    title="ORCA Marine Intelligence API",
    description="Foundation prototype. Not for navigation or fishing safety decisions.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class AskRequest(BaseModel):
    question: str = Field(min_length=1, max_length=1000)
    lat: float = Field(ge=-90, le=90)
    lon: float = Field(ge=-180, le=180)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "mode": "prototype"}


@app.get("/api/v1/capabilities")
def capabilities() -> dict:
    return {
        "system": "ORCA",
        "mode": "prototype",
        "official_marine_sources_connected": False,
        "ai_connected": False,
        "planned_agents": [
            "ocean_wave",
            "weather",
            "fisheries_pfz",
            "safety_alert",
            "geospatial_boundary",
            "route_planning",
        ],
    }


@app.get("/api/v1/overview")
def overview(
    lat: Annotated[float, Query(ge=-90, le=90)],
    lon: Annotated[float, Query(ge=-180, le=180)],
) -> dict:
    return {
        "location": {"lat": lat, "lon": lon},
        "safety_status": determine_safety_status(verified=False),
        "data_status": "NOT_CONNECTED",
        "source": None,
        "issued_at": None,
        "valid_until": None,
        "risk_reason": "Verified official marine data and reviewed risk rules are not configured.",
        "layers": [],
        "disclaimer": "Prototype only. Check current official advisories before any marine activity.",
    }


@app.post("/api/v1/ask")
def ask(request: AskRequest) -> dict:
    return {
        "question": request.question,
        "location": {"lat": request.lat, "lon": request.lon},
        "answer": (
            "ORCA's live data connectors and AI reasoning are not connected yet. "
            "I cannot verify sea conditions, fishing zones, routes, or hazard alerts "
            "for this location. Please consult current official advisories."
        ),
        "verified": False,
        "sources": [],
        "data_status": "NOT_CONNECTED",
        "generated_by": "deterministic_prototype_response",
    }
