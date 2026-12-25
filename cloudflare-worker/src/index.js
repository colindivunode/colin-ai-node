/**
 * Colin AI Node - private Cloudflare Workers AI gateway.
 * The model runs on Cloudflare's free Workers AI allowance when eligible.
 * Requires APP_ACCESS_TOKEN as a Worker secret and an AI binding.
 */
const ALLOWED_ORIGIN = "https://colindivunode.github.io";
const MODEL = "@cf/zai-org/glm-4.7-flash";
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
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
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
        configured: Boolean(env.APP_ACCESS_TOKEN && env.AI),
        model: MODEL,
      });
    }

    if (url.pathname !== "/chat" || request.method !== "POST") {
      return json({ error: "not_found" }, 404);
    }

    if (!env.APP_ACCESS_TOKEN || !env.AI) {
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
      const result = await env.AI.run(MODEL, {
        messages: [
          {
            role: "system",
            content: "You are Colin AI, a helpful personal assistant. Be accurate, practical, and honest. Do not claim to perform actions you cannot perform.",
          },
          { role: "user", content: message },
        ],
        max_tokens: 700,
      });
      const answer = typeof result?.response === "string" ? result.response.trim() : "";
      if (!answer) return json({ error: "empty_ai_response" }, 502);
      return json({ answer, model: MODEL });
    } catch {
      return json({ error: "ai_service_unavailable", message: "Cloudflare Workers AI could not complete this request. The free daily allowance may be used up or the model may be temporarily unavailable." }, 503);
    }
  },
};
