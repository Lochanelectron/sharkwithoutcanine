import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      subtitle: "Marine intelligence for safer Indian seas",
      prototype: "FOUNDATION PROTOTYPE — NOT LIVE",
      overview: "Marine overview",
      select: "Select a location by clicking the map",
      safety: "Safety assessment",
      unknown: "UNKNOWN",
      unavailable: "Official marine data not yet connected",
      noDecision: "Never rely on this prototype for sea-going decisions. Verify current official warnings.",
      assistant: "Ask ORCA",
      askPlaceholder: "Ask about weather, fishing zones, tides or routes...",
      send: "Ask",
      map: "Map",
      home: "Home",
      history: "History (planned)",
      settings: "Settings (planned)",
      mapLayers: "Planned map layers",
      disclaimer: "No verified live conditions, PFZs, or route guidance are shown.",
      hint: "Try asking about a location. ORCA will explain what is unavailable.",
      failure: "Could not reach the backend. Start FastAPI on localhost:8000.",
      layers: "Waves • Wind • SST • Chlorophyll • PFZ • Alerts • EEZ • MPA • IMBL",
      noAlert: "No alert check has been performed",
      location: "Selected coordinates"
    }
  },
  te: {
    translation: {
      subtitle: "సురక్షితమైన భారతీయ సముద్రాల కోసం సమాచారం",
      prototype: "ప్రారంభ నమూనా — ప్రత్యక్ష సమాచారం కాదు",
      overview: "సముద్ర సమాచారం",
      select: "మ్యాప్‌పై నొక్కి ప్రదేశాన్ని ఎంచుకోండి",
      safety: "భద్రతా అంచనా",
      unknown: "తెలియదు",
      unavailable: "అధికారిక సముద్ర సమాచారం ఇంకా అనుసంధానం కాలేదు",
      noDecision: "ఈ నమూనా ఆధారంగా సముద్ర ప్రయాణ నిర్ణయాలు తీసుకోకండి. అధికారిక హెచ్చరికలను తనిఖీ చేయండి.",
      assistant: "ORCAని అడగండి",
      askPlaceholder: "వాతావరణం, చేపల వేట ప్రాంతాలు, ఆటుపోట్లు లేదా మార్గాల గురించి అడగండి...",
      send: "అడగండి",
      map: "మ్యాప్",
      home: "హోమ్",
      history: "చరిత్ర (త్వరలో)",
      settings: "సెట్టింగ్స్ (త్వరలో)",
      mapLayers: "ప్రణాళికలో ఉన్న మ్యాప్ లేయర్లు",
      disclaimer: "ధృవీకరించిన ప్రత్యక్ష సమాచారం, PFZ లేదా మార్గ సూచనలు చూపబడడం లేదు.",
      hint: "ప్రశ్న అడగండి. ఏ సమాచారం అందుబాటులో లేదో ORCA వివరిస్తుంది.",
      failure: "బ్యాకెండ్‌తో కనెక్ట్ కాలేదు. localhost:8000లో FastAPIని ప్రారంభించండి.",
      layers: "అలలు • గాలి • సముద్ర ఉష్ణోగ్రత • క్లోరోఫిల్ • PFZ • హెచ్చరికలు • EEZ • MPA • IMBL",
      noAlert: "హెచ్చరికలను ఇంకా తనిఖీ చేయలేదు",
      location: "ఎంచుకున్న అక్షాంశ రేఖాంశాలు"
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;
