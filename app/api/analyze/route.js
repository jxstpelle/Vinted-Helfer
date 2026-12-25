export async function POST(request) {
  const form = await request.formData();
  const photos = form.getAll("photos");
  const notizen = form.get("notizen") || "";
  if (photos.length === 0) {
    return Response.json({ error: "Keine Fotos" }, { status: 400 });
  }

  const parts = [];
  for (let i = 0; i < photos.length; i++) {
    const buf = Buffer.from(await photos[i].arrayBuffer());
    parts.push({ text: "Foto " + (i + 1) + ":" });
    parts.push({
      inline_data: { mime_type: photos[i].type || "image/jpeg", data: buf.toString("base64") },
    });
  }
  parts.push({
    text: "Du bist Experte für Vinted Verkäufe in Deutschland. Analysiere die Fotos des Artikels. Angaben des Verkäufers zu Zustand und Besonderheiten: " + (notizen || "keine") + ". Verlasse dich bei Zustand ausschließlich auf diese Angaben und die Fotos, erfinde nichts. Antworte NUR mit JSON in diesem Format: {\"titel\": \"...\", \"beschreibung\": \"...\", \"hashtags\": \"...\", \"reihenfolge\": \"...\"}. Titel kurz mit Marke, Typ, Größe falls sichtbar. Beschreibung ehrlich, mit Zustand und sichtbaren Details. Hashtags 5 bis 8 passende. Reihenfolge: welche Foto-Nummern in welcher Reihenfolge, mit kurzer Begründung.",
  });

  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: { responseMimeType: "application/json" },
      }),
    }
  );

  const data = await res.json();
  if (!res.ok) {
    return Response.json({ error: data.error?.message || "API Fehler" }, { status: 500 });
  }
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const match = text.match(/\{[\s\S]*\}/);
  try {
    return Response.json(JSON.parse(match[0]));
  } catch {
    return Response.json({ error: "Antwort nicht lesbar" }, { status: 500 });
  }
}
