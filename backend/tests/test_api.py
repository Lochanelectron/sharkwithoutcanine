from fastapi.testclient import TestClient

from app.main import app
from app.safety import determine_safety_status

client = TestClient(app)


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["mode"] == "prototype"


def test_no_unverified_safe_assessment():
    response = client.get("/api/v1/overview", params={"lat": 17.7, "lon": 83.3})
    assert response.status_code == 200
    assert response.json()["safety_status"] == "UNKNOWN"
    assert response.json()["source"] is None
    assert determine_safety_status(verified=False, active_prohibitive_official_warning=True) == "UNKNOWN"
    assert determine_safety_status(verified=True, active_prohibitive_official_warning=True) == "RED"
    assert determine_safety_status(verified=True) == "UNKNOWN"


def test_invalid_latitude_rejected():
    response = client.get("/api/v1/overview", params={"lat": 91, "lon": 83.3})
    assert response.status_code == 422


def test_ask_never_invents_real_time_information():
    response = client.post(
        "/api/v1/ask",
        json={"question": "Is it safe?", "lat": 17.7, "lon": 83.3},
    )
    assert response.status_code == 200
    assert response.json()["verified"] is False
    assert response.json()["sources"] == []


def test_empty_question_rejected():
    response = client.post("/api/v1/ask", json={"question": "", "lat": 0, "lon": 0})
    assert response.status_code == 422
