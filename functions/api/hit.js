// Contador de visitas propio de zenix.com.ar: guarda fecha, página, ciudad aproximada, tipo de dispositivo y sitio de origen.
// No guarda IP, ni cookies, ni datos personales. Necesita el binding D1 "VISITAS"; sin él responde ok y no guarda nada.
function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=UTF-8", "Cache-Control": "no-store" } });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env.VISITAS) return json({ ok: true });
  let body = {};
  try { body = await request.json(); } catch (e) { return json({ ok: true }); }

  const ua = request.headers.get("User-Agent") || "";
  if (/bot|crawl|spider|preview|facebookexternalhit|whatsapp|headless|lighthouse|monitor|curl|python|node-fetch/i.test(ua)) return json({ ok: true });

  const os = /iPhone|iPad/.test(ua) ? "iPhone" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS/.test(ua) ? "Mac" : /Linux/.test(ua) ? "Linux" : "Otro";
  const br = /Instagram/.test(ua) ? "Instagram" : /FBAN|FBAV/.test(ua) ? "Facebook" : /Edg\//.test(ua) ? "Edge" : /SamsungBrowser/.test(ua) ? "Samsung" : /CriOS|Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : /Firefox/.test(ua) ? "Firefox" : "Otro";
  const cf = request.cf || {};
  const country = String(cf.country || "").slice(0, 3);
  const path = String(body.p || "/").slice(0, 80).replace(/[^\w\-\/.#]/g, "");
  const ref = String(body.r || "").slice(0, 60).replace(/[^\w.\-]/g, "");
  // Linux/Chrome desde fuera de Argentina suele ser un rastreador de un centro de datos: se guarda marcado.
  const bot = os === "Linux" && country !== "AR" ? 1 : 0;

  try {
    await env.VISITAS.prepare("INSERT INTO zxweb_visits (at, path, city, region, country, device, ref, bot) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(Date.now(), path, String(cf.city || "").slice(0, 60), String(cf.region || "").slice(0, 60), country, os + " / " + br, ref, bot).run();
  } catch (e) {
    console.error("hit error", e && e.name);
  }
  return json({ ok: true });
}
