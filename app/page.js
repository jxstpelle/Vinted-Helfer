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

  return (
    <main>
      <h1>Vinted Helfer</h1>
      <p>Lade bis zu 4 kleine Fotos hoch.</p>
      <input type="file" accept="image/*" multiple onChange={(e) => setFiles(Array.from(e.target.files).slice(0, 4))} />
      <br /><br />
      <p>Zustand und Besonderheiten (zum Beispiel: einmal geöffnet, kleiner Kratzer):</p>
      <textarea rows={3} style={{ width: "100%" }} value={notizen} onChange={(e) => setNotizen(e.target.value)} />
      <br /><br />
      <button onClick={go} disabled={loading || files.length === 0}>
        {loading ? "Analysiere..." : "Anzeige erstellen"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {result && (
        <div>
          <h2>Titel</h2>
          <p>{result.titel}</p>
          <h2>Beschreibung</h2>
          <p style={{ whiteSpace: "pre-wrap" }}>{result.beschreibung}</p>
          <h2>Hashtags</h2>
          <p>{result.hashtags}</p>
          <h2>Beste Bildreihenfolge</h2>
          <p>{result.reihenfolge}</p>
        </div>
      )}
    </main>
  );
}
