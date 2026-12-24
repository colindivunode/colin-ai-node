/**
 * Colin AI Node - Cloudflare Worker AI gateway.
 * Keeps the Gemini API key server-side. Requires GEMINI_API_KEY and
 * APP_ACCESS_TOKEN secrets. This is a small personal prototype, not
 * a production multi-user service.
 */
const ALLOWED_ORIGIN = "https://colindivunode.github.io";
const MODEL = "gemini-3.8-flash";
const MAX_MESSAGE_CHARS = 4000;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Vary": "Origin",
    },
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    if (origin && origin !== ALLOWED_ORIGIN) return json({ error: "origin_not_allowed" }, 403);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
          "Access-Control-Max-Age": "86400",
          "Vary": "Origin",
        },
      });
    }

    const url = new URL(request.url);
    if (url.pathname === "/health" && request.method === "GET") {
      return json({
        ok: true,
        service: "colin-ai-gateway",
        configured: Boolean(env.GEMINI_API_KEY && env.APP_ACCESS_TOKEN),
      });
    }

    if (url.pathname !== "/chat" || request.method !== "POST") {
      return json({ error: "not_found" }, 404);
    }

    if (!env.GEMINI_API_KEY || !env.APP_ACCESS_TOKEN) {
      return json({ error: "gateway_not_configured" }, 503);
    }

    const auth = request.headers.get("Authorization") || "";
    if (auth !== `Bearer ${env.APP_ACCESS_TOKEN}`) {
      return json({ error: "unauthorized" }, 401);
    }

    let input;
    try {
      const raw = await request.text();
      if (raw.length > 12000) return json({ error: "request_too_large" }, 413);
      input = JSON.parse(raw);
    } catch {
      return json({ error: "invalid_json" }, 400);
    }

    const message = typeof input.message === "string" ? input.message.trim() : "";
    if (!message) return json({ error: "message_required" }, 400);
    if (message.length > MAX_MESSAGE_CHARS) {
      return json({ error: `message_too_long_max_${MAX_MESSAGE_CHARS}_characters` }, 400);
    }

    try {
      const upstream = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY,
          },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: message }] }],
            generationConfig: { maxOutputTokens: 512, temperature: 0.4 },
          }),
        }
      );

      const result = await upstream.json();
      if (!upstream.ok) {
        return json({
          error: "ai_provider_error",
          provider_status: upstream.status,
          message: result.error?.message || "The AI provider rejected the request.",
        }, 502);
      }

      const answer = result.candidates?.[0]?.content?.parts
        ?.map(part => part.text || "")
        .join("")
        .trim();

      if (!answer) return json({ error: "empty_ai_response" }, 502);
      return json({ answer, model: MODEL });
    } catch {
      return json({ error: "upstream_unavailable" }, 502);
    }
  },
};
