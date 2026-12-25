// Tabla mundial de la "Marea del día" del juego Bajamar.
// Guarda: día, versión del mapa, un código al azar creado por la app, el apodo elegido y el mejor puntaje.
// No guarda IP, correo ni ubicación. Usa la base D1 que esté conectada al proyecto de Pages con el nombre JUEGOS, en la tabla bajamar_tabla (se crea sola).
const TOPE = 40000, DIAS_GUARDADOS = 60;
const CABECERAS = {
  'Content-Type': 'application/json; charset=UTF-8',
  'Cache-Control': 'no-store',
  'Access-Control-Allow-Origin': '*',
  'X-Content-Type-Options': 'nosniff'
};
const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: CABECERAS });
const PROHIBIDO = /put[ao]|mierd|conch|pij[ao]|verg[ao]|cul[oi]|trol[ao]|boludo|pelotud|forr[ao]|negro de|nazi|hitler|fuck|shit|cunt|bitch|nigg|fag|rape|porn|sex|dick|cock|porra|caralh|buceta|viad|foda|http|www|\.com|@|\d{6,}/i;
const golpes = new Map();

function frenado(request) {
  const ip = request.headers.get('CF-Connecting-IP') || '?', ahora = Date.now();
  const v = (golpes.get(ip) || []).filter((t) => ahora - t < 60000);
  v.push(ahora);
  if (golpes.size > 4000) golpes.clear();
  golpes.set(ip, v);
  return v.length > 30;
}
// AAAAMMDD válido y a no más de un día de hoy (por los husos horarios)
function diaValido(n) {
  const s = String(n);
  if (!/^20\d{6}$/.test(s)) return false;
  const t = Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6));
  return Math.abs(t - Date.now()) < 2 * 86400000;
}
const crear = (db) => db.prepare('CREATE TABLE IF NOT EXISTS bajamar_tabla (dia INTEGER NOT NULL, ver INTEGER NOT NULL, id TEXT NOT NULL, apodo TEXT NOT NULL, pts INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (dia, ver, id))').run();

async function leer(db, dia, ver, id) {
  const { results } = await db.prepare('SELECT id, apodo, pts FROM bajamar_tabla WHERE dia = ? AND ver = ? ORDER BY pts DESC, at ASC LIMIT 50').bind(dia, ver).all();
  let puesto = 0;
  if (id) {
    const yo = await db.prepare('SELECT pts, at FROM bajamar_tabla WHERE dia = ? AND ver = ? AND id = ?').bind(dia, ver, id).first();
    if (yo) puesto = 1 + (await db.prepare('SELECT COUNT(*) AS n FROM bajamar_tabla WHERE dia = ? AND ver = ? AND (pts > ? OR (pts = ? AND at < ?))').bind(dia, ver, yo.pts, yo.pts, yo.at).first()).n;
  }
  // el código de cada jugador nunca sale del servidor
  return { ok: true, puesto, lista: results.map((f) => ({ apodo: f.apodo, pts: f.pts, yo: id && f.id === id ? 1 : 0 })) };
}

export const onRequestOptions = () => new Response(null, { status: 204, headers: { ...CABECERAS, 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type' } });

export async function onRequestGet({ request, env }) {
  if (!env.JUEGOS) return json({ ok: false, error: 'sin_base' }, 503);
  const u = new URL(request.url), dia = Number(u.searchParams.get('dia')), ver = Number(u.searchParams.get('v')) || 14;
  if (!diaValido(dia)) return json({ ok: false, error: 'dia' }, 400);
  try { await crear(env.JUEGOS); return json(await leer(env.JUEGOS, dia, ver)); } catch (e) { console.error('tabla', e && e.message); return json({ ok: false }, 500); }
}

export async function onRequestPost({ request, env }) {
  if (!env.JUEGOS) return json({ ok: false, error: 'sin_base' }, 503);
  if (frenado(request)) return json({ ok: false, error: 'espera' }, 429);
  let b;
  try { const t = await request.text(); if (t.length > 600) return json({ ok: false }, 413); b = JSON.parse(t); } catch (e) { return json({ ok: false }, 400); }
  const dia = Number(b.dia), ver = Number(b.v), id = String(b.id || '');
  if (!diaValido(dia) || !Number.isInteger(ver) || ver < 1 || ver > 9999) return json({ ok: false, error: 'dia' }, 400);
  const hayId = /^[\w-]{16,48}$/.test(id);
  const apodo = String(b.apodo || '').normalize('NFC').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14);
  if (b.apodo !== undefined && (apodo.length < 2 || PROHIBIDO.test(apodo))) return json({ ok: false, error: 'apodo' });
  try {
    const db = env.JUEGOS;
    await crear(db);
    const pts = Number(b.pts);
    if (!b.prueba && hayId && apodo && Number.isInteger(pts) && pts > 0 && pts <= TOPE) {
      const ahora = Date.now();
      await db.prepare('INSERT INTO bajamar_tabla (dia, ver, id, apodo, pts, at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (dia, ver, id) DO UPDATE SET apodo = excluded.apodo, at = CASE WHEN excluded.pts > pts THEN excluded.at ELSE at END, pts = MAX(pts, excluded.pts)').bind(dia, ver, id, apodo, pts, ahora).run();
      if (Math.random() < 0.02) await db.prepare('DELETE FROM bajamar_tabla WHERE at < ?').bind(ahora - DIAS_GUARDADOS * 86400000).run();
    }
    return json(await leer(db, dia, ver, hayId ? id : ''));
  } catch (e) { console.error('tabla', e && e.message); return json({ ok: false }, 500); }
}
