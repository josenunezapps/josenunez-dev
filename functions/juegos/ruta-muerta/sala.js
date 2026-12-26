// Encuentro de dos jugadores de Ruta Muerta (versión web). Uno crea la sala y el otro entra con el código.
// Guarda por un rato los datos que cada navegador necesita para conectarse con el otro (incluyen su dirección de red);
// se borran al cerrar la partida o, pasada media hora, cuando se crea otra. Del juego en sí no pasa nada por acá.
// Usa la base D1 conectada al proyecto de Pages con el nombre JUEGOS, en la tabla ruta_salas (se crea sola).
const VIDA = 30 * 60000;
const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { 'Content-Type': 'application/json; charset=UTF-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
const golpes = new Map();
function frenado(request, tipo, max) {
  const k = tipo + (request.headers.get('CF-Connecting-IP') || '?'), ahora = Date.now();
  const v = (golpes.get(k) || []).filter((t) => ahora - t < 60000);
  v.push(ahora);
  if (golpes.size > 4000) golpes.clear();
  golpes.set(k, v);
  return v.length > max;
}
const azar = (n) => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
const sdpOk = (s) => typeof s === 'string' && s.length > 40 && s.length < 12000 && s.startsWith('v=0');

export async function onRequestPost({ request, env }) {
  const o = request.headers.get('Origin');
  if (o && o !== new URL(request.url).origin) return json({ ok: false, error: 'origen' }, 403);
  const db = env.JUEGOS;
  if (!db) return json({ ok: false, error: 'sin_base' }, 503);
  let b;
  try { const t = await request.text(); if (t.length > 14000) return json({ ok: false, error: 'largo' }, 413); b = JSON.parse(t); } catch (e) { return json({ ok: false, error: 'formato' }, 400); }
  const a = String(b && b.a), codigo = String(b.codigo || ''), clave = String(b.clave || ''), ahora = Date.now();
  if (frenado(request, a === 'mirar' ? 'm' : 'x', a === 'mirar' ? 90 : 24)) return json({ ok: false, error: 'espera' }, 429);
  if (a !== 'crear' && !/^\d{5}$/.test(codigo)) return json({ ok: false, error: 'no_esta' }, 404);
  if (['crear', 'renovar', 'responder'].includes(a) && !sdpOk(b.sdp)) return json({ ok: false, error: 'formato' }, 400);
  const no = () => json({ ok: false, error: 'no_esta' }, 404);
  try {
    if (a === 'crear') {
      await db.prepare('CREATE TABLE IF NOT EXISTS ruta_salas (codigo TEXT PRIMARY KEY, clave TEXT NOT NULL, oferta TEXT NOT NULL, respuesta TEXT, at INTEGER NOT NULL)').run();
      await db.prepare('DELETE FROM ruta_salas WHERE at < ?').bind(ahora - VIDA).run();
      const nueva = crypto.randomUUID();
      for (let i = 0; i < 6; i++) {
        const c = String(10000 + azar(90000));
        const r = await db.prepare('INSERT OR IGNORE INTO ruta_salas (codigo, clave, oferta, at) VALUES (?, ?, ?, ?)').bind(c, nueva, b.sdp, ahora).run();
        if (r.meta.changes) return json({ ok: true, codigo: c, clave: nueva });
      }
      return json({ ok: false, error: 'red' }, 503);
    }
    if (a === 'renovar') {
      const r = await db.prepare('UPDATE ruta_salas SET oferta = ?, respuesta = NULL, at = ? WHERE codigo = ? AND clave = ?').bind(b.sdp, ahora, codigo, clave).run();
      return r.meta.changes ? json({ ok: true }) : no();
    }
    if (a === 'mirar') {
      const f = await db.prepare('SELECT respuesta FROM ruta_salas WHERE codigo = ? AND clave = ? AND at > ?').bind(codigo, clave, ahora - VIDA).first();
      return f ? json({ ok: true, sdp: f.respuesta || '' }) : no();
    }
    if (a === 'pedir') {
      const f = await db.prepare('SELECT oferta, respuesta FROM ruta_salas WHERE codigo = ? AND at > ?').bind(codigo, ahora - VIDA).first();
      if (!f) return no();
      return f.respuesta ? json({ ok: false, error: 'ocupada' }, 409) : json({ ok: true, sdp: f.oferta });
    }
    if (a === 'responder') {
      const r = await db.prepare('UPDATE ruta_salas SET respuesta = ? WHERE codigo = ? AND respuesta IS NULL AND at > ?').bind(b.sdp, codigo, ahora - VIDA).run();
      return r.meta.changes ? json({ ok: true }) : json({ ok: false, error: 'ocupada' }, 409);
    }
    if (a === 'cerrar') { await db.prepare('DELETE FROM ruta_salas WHERE codigo = ? AND clave = ?').bind(codigo, clave).run(); return json({ ok: true }); }
    return json({ ok: false, error: 'formato' }, 400);
  } catch (e) { console.error('sala', e && e.message); return /no such table/.test(String(e && e.message)) ? no() : json({ ok: false, error: 'red' }, 500); }
}
