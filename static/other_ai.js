// Every AI that is not Claude: they all speak the same "chat completions" dialect (providers.json has their addresses).

export const TEXT = {
  key: "% no acepta esa clave. Revisa que esté completa.",
  money: "Tu cuenta de % no tiene saldo. Añade crédito o prueba con otra IA.",
  model: "Tu cuenta de % no puede usar ese modelo. Elige otro.",
  limit: "Tu cuenta de % llegó a su límite por ahora. Espera un minuto o prueba con otro modelo.",
  plan: "El plan gratis de % no incluye ese modelo. Elige otro.",
  long: "El pedido es demasiado largo para ese modelo de %. Elige uno más grande.",
  busy: "% está muy ocupado. Prueba otra vez en un momento.",
  net: "No pude conectar con %. Revisa tu internet.",
  none: "Tu cuenta de % no tiene modelos que puedan escribir historias.",
  odd: "% no aceptó el pedido. Prueba otra vez o elige otro modelo.",
};

export class AiError extends Error {
  constructor(kind, who, detail = "") { super(kind + " " + detail); this.kind = kind; this.who = who; }
}

const name = (p) => p.name.replace(/ \(.*/, "");
const NOT_WRITERS = /embed|whisper|tts|speech|audio|transcri|realtime|image|imagen|dall-e|sora|veo|video|moderation|guard|rerank|ocr|flux|diffusion|lyria|robotics|computer-use/i;

function kindOf(status, text) {
  if (status === 429 && !/insufficient/i.test(text)) return /limit: ?0\b/.test(text) ? "plan" : "limit"; // Google says "billing" here too
  if (/insufficient.{0,3}(quota|balance|credit|fund)|billing|credit balance|out of credit|payment required/i.test(text) || status === 402) return "money";
  if (status === 401 || /api.?key/i.test(text)) return "key";
  if (/context|too long|too large|maximum.*tokens/i.test(text) || status === 413) return "long";
  if (status === 403 || status === 404) return "model";
  if (status === 429) return "money";
  return status >= 500 ? "busy" : "odd";
}

async function call(p, key, path, body, signal) {
  let r;
  try {
    r = await fetch(p.api + path, {
      method: body ? "POST" : "GET", signal, referrerPolicy: "no-referrer", credentials: "omit",
      headers: { Authorization: "Bearer " + key, ...(body && { "Content-Type": "application/json" }) },
      body: body && JSON.stringify(body),
    });
  } catch (e) {
    if (signal?.aborted) throw e;
    throw new AiError("net", name(p));
  }
  if (r.ok) return r;
  const text = (await r.text().catch(() => "")).slice(0, 2000);
  throw Object.assign(new AiError(kindOf(r.status, text), name(p), `${r.status} ${text.slice(0, 300)}`), { status: r.status, text });
}

/** The models this key can use, newest first when the company says how old they are. */
export async function models(p, key) {
  const d = await (await call(p, key, "/models")).json();
  const list = (Array.isArray(d) ? d : d.data || d.models || [])
    .map((m) => ({ id: String(m.id || m.name || "").replace(/^models\//, ""), at: Number(m.created) || 0 }))
    .filter((m) => m.id && !NOT_WRITERS.test(m.id));
  if (!list.length) throw new AiError("none", name(p));
  return [...new Set(list.sort((a, b) => b.at - a.at || a.id.localeCompare(b.id)).map((m) => m.id))];
}

// the well known ones, big enough to stage a video
const GOOD = /^(gemini-([\d.]+-)?(flash|pro)(-latest)?|gpt-[\d.]+(-mini)?|gpt-oss-120b|claude-(opus|sonnet)-[\d.-]+|grok-[\d.-]+|deepseek-(chat|reasoner|v[\d.]+)|(mistral|magistral)-(large|medium)-latest|kimi-k[\d.]+|qwen[\d.]*-(max|plus)|glm-[\d.]+|minimax-m[\d.]+|command-a[\w-]*|llama-[\d.]+-70b[\w-]*)$/i;
const version = (id) => (/latest/.test(id) ? 99 : parseFloat(id.match(/\d+(\.\d+)?/)?.[0]) || 0);

/** The few to offer first, the best guess on top. */
export function best(p, ids) {
  const good = ids.filter((id) => GOOD.test(id.split("/").pop().split(":")[0]));
  // Google does not say how old they are, and its free plan is mostly the "flash" ones
  if (p.id === "gemini") good.sort((a, b) => /flash/.test(b) - /flash/.test(a) || version(b) - version(a));
  return good.slice(0, 6);
}

const plain = (c) => (Array.isArray(c) ? c.map((x) => (x.type === "text" ? x.text : "")).join("") : c || "");
const spoken = (t) => t.replace(/<think>[\s\S]*?(<\/think>|$)/g, "").trimStart(); // some models think out loud

/** -> {text, why: "" | "length" | "refusal"} */
export async function ask(ai, system, messages, signal, onText) {
  const body = { model: ai.model, stream: true, messages: [{ role: "system", content: system }, ...messages] };
  let r;
  try {
    // without a number some companies stop after a few hundred words; OpenAI already allows the most by default
    r = await call(ai, ai.key, "/chat/completions", ai.id === "openai" ? body : { ...body, max_tokens: 32000 }, signal);
  } catch (e) {
    if (ai.id === "openai" || ![400, 413, 422].includes(e.status) || !/token/i.test(e.text)) throw e;
    r = await call(ai, ai.key, "/chat/completions", body, signal); // this model allows less: let it use its own limit
  }
  const reader = r.body.pipeThrough(new TextDecoderStream()).getReader();
  let rest = "", all = "", why = "";
  const line = (s) => {
    if (!s.startsWith("data:")) return;
    s = s.slice(5).trim();
    if (!s || s === "[DONE]") return;
    let d;
    try { d = JSON.parse(s); } catch { return; }
    if (d.error) {
      const t = JSON.stringify(d.error);
      throw new AiError(kindOf(Number(d.error.code) || 500, t), name(ai), t.slice(0, 300));
    }
    const c = d.choices?.[0];
    if (!c) return;
    const more = plain(c.delta?.content);
    if (more) { all += more; onText?.(spoken(all)); }
    if (c.finish_reason) why = c.finish_reason;
  };
  try {
    for (;;) {
      const { value, done } = await reader.read();
      const lines = (rest + (value || "")).split(/\r?\n/);
      rest = done ? "" : lines.pop();
      lines.forEach(line);
      if (done) break;
    }
  } catch (e) {
    if (e instanceof AiError || signal?.aborted) throw e;
    throw new AiError("net", name(ai));
  }
  const text = spoken(all);
  if (why === "content_filter") return { text, why: "refusal" };
  if (why === "length") return { text, why: "length" };
  if (!text.trim()) throw new AiError("odd", name(ai), "empty answer");
  return { text, why: "" };
}
