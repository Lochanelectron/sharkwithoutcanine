import { useEffect, useState } from "react";
import { CircleMarker, MapContainer, TileLayer, useMapEvents } from "react-leaflet";
import { useTranslation } from "react-i18next";

const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
const FIRST_LOCATION = { lat: 17.7, lon: 83.3 }; // Visakhapatnam reference coordinates; not a forecast.

function LocationClick({ onPick }) {
  useMapEvents({
    click(event) {
      onPick({ lat: Number(event.latlng.lat.toFixed(5)), lon: Number(event.latlng.lng.toFixed(5)) });
    }
  });
  return null;
}

export default function App() {
  const { t, i18n } = useTranslation();
  const [location, setLocation] = useState(FIRST_LOCATION);
  const [overview, setOverview] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState("home");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setOverview(null);
    fetch(BASE + "/api/v1/overview?lat=" + location.lat + "&lon=" + location.lon)
      .then((response) => {
        if (!response.ok) throw new Error("API unavailable");
        return response.json();
      })
      .then((data) => { if (active) { setOverview(data); setError(""); } })
      .catch(() => { if (active) { setOverview(null); setError(t("failure")); } });
    return () => { active = false; };
  }, [location.lat, location.lon, t]);

  async function ask(event) {
    event.preventDefault();
    if (!question.trim() || loading) return;
    setLoading(true);
    setAnswer("");
    try {
      const response = await fetch(BASE + "/api/v1/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question.trim(), ...location })
      });
      if (!response.ok) throw new Error("API unavailable");
      const data = await response.json();
      setAnswer(data.answer);
    } catch {
      setAnswer(t("failure"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand"><div className="brand-icon">≈</div><div><strong>ORCA</strong><small>{t("subtitle")}</small></div></div>
        <select aria-label="Language" value={i18n.language} onChange={(event) => i18n.changeLanguage(event.target.value)}>
          <option value="en">English</option>
          <option value="te">తెలుగు</option>
        </select>
      </header>
      <div className="prototype-banner">{t("prototype")}</div>
      <main className="workspace">
        <aside className="sidebar">
          <div className="eyebrow">MARINESPACE · SIH 2026</div>
          <h1>{t("overview")}</h1>
          <p className="muted">{t("select")}</p>
          <section className="card">
            <div className="card-label">{t("location")}</div>
            <div className="coords">{location.lat.toFixed(4)}° N, {location.lon.toFixed(4)}° E</div>
            <div className="card-label">{t("safety")}</div>
            <div className="unknown-pill">{t("unknown")}</div>
            <p className="muted">{t("unavailable")}</p>
            <p className="small">{overview?.risk_reason || t("noAlert")}</p>
          </section>
          <section className="card">
            <div className="card-label">{t("mapLayers")}</div>
            <div className="layer-list">{t("layers")}</div>
            <p className="small">{t("disclaimer")}</p>
          </section>
          <div className="notice">{t("noDecision")}</div>
        </aside>
        <section className="content">
          {page === "home" || page === "map" ? (
            <div className="map-panel" role="region" aria-label="Map of Indian coastal waters">
              <MapContainer center={[FIRST_LOCATION.lat, FIRST_LOCATION.lon]} zoom={6} scrollWheelZoom className="map">
                <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <LocationClick onPick={setLocation} />
                <CircleMarker center={[location.lat, location.lon]} radius={9} pathOptions={{ color: "#0567c8", fillColor: "#09b8dc", fillOpacity: 0.8 }} />
              </MapContainer>
              <div className="map-chip">📍 {location.lat.toFixed(3)}, {location.lon.toFixed(3)}</div>
            </div>
          ) : <div className="planned">{page === "history" ? t("history") : t("settings")}: feature planned; no data stored yet.</div>}
          <section className="assistant">
            <div className="assistant-title"><span className="assistant-icon">✦</span><div><h2>{t("assistant")}</h2><p>{t("hint")}</p></div></div>
            {answer && <div className="answer" role="status">{answer}<small>Unverified prototype response · No official marine sources</small></div>}
            <form onSubmit={ask} className="input-row">
              <input aria-label={t("assistant")} value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={1000} placeholder={t("askPlaceholder")} />
              <button type="submit" disabled={loading || !question.trim()}>{loading ? "…" : t("send")}</button>
            </form>
            {error && <p className="error" role="alert">{error}</p>}
          </section>
        </section>
      </main>
      <nav className="bottom-nav" aria-label="Main navigation">
        {[["home", t("home")], ["map", t("map")], ["history", t("history")], ["settings", t("settings")]].map(([key, label]) => (
          <button key={key} className={page === key ? "active" : ""} onClick={() => setPage(key)}>{label}</button>
        ))}
      </nav>
    </div>
  );
}
