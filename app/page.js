"use client";
import { useState } from "react";

export default function Home() {
  const [files, setFiles] = useState([]);
  const [notizen, setNotizen] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function go() {
    setLoading(true);
    setError("");
    setResult(null);
    const form = new FormData();
    files.forEach((f) => form.append("photos", f));
    form.append("notizen", notizen);
    try {
      const res = await fetch("/api/analyze", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Fehler");
      setResult(data);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  }

  function copy(text) {
    navigator.clipboard.writeText(text || "");
  }

  return (
    <main>
      <h1 style={{ fontSize: 32, marginBottom: 4 }}>
        Vinted <span className="accent">Helfer</span>
      </h1>
      <p style={{ color: "#aaa", marginTop: 0 }}>Fotos hochladen, Anzeige bekommen.</p>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>1. Fotos</h3>
        <input type="file" accept="image/*" multiple onChange={(e) => setFiles(Array.from(e.target.files).slice(0, 4))} />
        <p style={{ color: "#aaa", marginBottom: 0 }}>{files.length} Foto(s) gewählt, bis zu 4.</p>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>2. Zustand und Besonderheiten</h3>
        <textarea className="field" rows={3} placeholder="Zum Beispiel: einmal geöffnet, kleiner Kratzer" value={notizen} onChange={(e) => setNotizen(e.target.value)} />
      </div>

      <button className="btn" onClick={go} disabled={loading || files.length === 0}>
        {loading ? "Analysiere..." : "Anzeige erstellen"}
      </button>

      {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}

      {result && (
        <div style={{ marginTop: 24 }}>
          <div className="card">
            <h3 className="accent" style={{ marginTop: 0 }}>Titel</h3>
            <p>{result.titel}</p>
            <button className="btn" onClick={() => copy(result.titel)}>Kopieren</button>
          </div>
          <div className="card">
            <h3 className="accent" style={{ marginTop: 0 }}>Beschreibung</h3>
            <p style={{ whiteSpace: "pre-wrap" }}>{result.beschreibung}</p>
            <button className="btn" onClick={() => copy(result.beschreibung)}>Kopieren</button>
          </div>
          <div className="card">
            <h3 className="accent" style={{ marginTop: 0 }}>Hashtags</h3>
            <p>{result.hashtags}</p>
            <button className="btn" onClick={() => copy(result.hashtags)}>Kopieren</button>
          </div>
          <div className="card">
            <h3 className="accent" style={{ marginTop: 0 }}>Beste Bildreihenfolge</h3>
            <p>{result.reihenfolge}</p>
          </div>
        </div>
      )}
    </main>
  );
}
