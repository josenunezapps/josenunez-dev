// Panel privado de visitas: exige el PIN (se guarda solo su hash en la base de datos).
function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=UTF-8", "Cache-Control": "no-store" } });
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env.VISITAS) return json({ ok: false, error: "sin_base" }, 503);
  let body = {};
  try { body = await request.json(); } catch (e) { return json({ ok: false }, 400); }
  const pin = String(body.pin || "").trim().toLowerCase().slice(0, 40);
  if (!pin) return json({ ok: false, error: "pin" }, 401);

  const row = await env.VISITAS.prepare("SELECT v FROM zxweb_config WHERE k = 'pin_hash'").first();
  if (!row || (await sha256("zxweb|" + pin)) !== row.v) return json({ ok: false, error: "pin" }, 401);

  const OFFSET = 3 * 3600 * 1000; // hora de Argentina (UTC-3)
  const DAY = 86400000;
  const now = Date.now();
  const startToday = Math.floor((now - OFFSET) / DAY) * DAY + OFFSET;
  const count = async (since) => (await env.VISITAS.prepare("SELECT COUNT(*) AS n FROM zxweb_visits WHERE bot = 0 AND at >= ?").bind(since).first()).n;

  const [hoy, ayer, d7, d30, total] = await Promise.all([count(startToday), count(startToday - DAY), count(startToday - 6 * DAY), count(startToday - 29 * DAY), count(0)]);
  const ciudades = (await env.VISITAS.prepare("SELECT city, country, COUNT(*) AS n FROM zxweb_visits WHERE bot = 0 AND at >= ? GROUP BY city, country ORDER BY n DESC LIMIT 8").bind(startToday - 29 * DAY).all()).results;
  const recientes = (await env.VISITAS.prepare("SELECT at, path, city, region, country, device, ref, bot FROM zxweb_visits ORDER BY id DESC LIMIT 60").all()).results;
  return json({ ok: true, hoy, ayer, d7, d30, total, ciudades, recientes, now });
}
