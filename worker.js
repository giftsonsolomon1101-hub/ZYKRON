const ALLOWED_ORIGIN = "https://giftsonsolomon1101-hub.github.io";
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (origin !== ALLOWED_ORIGIN) return json({ error: "Origin not allowed." }, 403, cors);
    if (request.method !== "POST") return json({ error: "Use POST." }, 405, cors);
    if (!env.GEMINI_API_KEY) return json({ error: "AI key is not configured on the backend yet." }, 503, cors);
    try {
      const body = await request.json();
      const message = String(body.message || "").trim().slice(0, 4000);
      if (!message) return json({ error: "Message is empty." }, 400, cors);
      const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
      const transcript = history.map(item => {
        const user = String(item.q || "").slice(0, 1500);
        const assistant = String(item.a || "").slice(0, 1500);
        return user && assistant ? "User: " + user + "\nZYKRON: " + assistant : "";
      }).filter(Boolean).join("\n");
      const prompt = "You are ZYKRON, a helpful, friendly personal AI assistant with a calm, confident JARVIS-like manner. Be honest about limitations. Help with learning, planning, coding, and everyday questions. Never claim to have performed actions on the phone or web unless the app actually did so. Keep answers clear and concise.\n\nRecent conversation:\n" + transcript + "\n\nUser: " + message + "\nZYKRON:";
      const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.7, maxOutputTokens: 900 } })
      });
      const data = await upstream.json();
      if (!upstream.ok) return json({ error: "Gemini API error (" + upstream.status + "). Check the API key, model access, and free-tier quota." }, 502, cors);
      const reply = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
      if (!reply) return json({ error: "The AI returned an empty response. Try again." }, 502, cors);
      return json({ reply }, 200, cors);
    } catch (error) {
      return json({ error: "Request could not be processed. Check the Worker configuration." }, 400, cors);
    }
  }
};
function json(data, status, cors) {
  return new Response(JSON.stringify(data), { status, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" } });
}
