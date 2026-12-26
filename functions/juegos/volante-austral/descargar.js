// Entrega el APK de Volante Austral. Cloudflare Pages no acepta archivos de más de 25 MB,
// así que está guardado en partes (juegos/volante-austral/apk/) y acá se une en una sola descarga.
const PARTES = ['v1-3.parte0', 'v1-3.parte1'];
const TOTAL = 35011898;
const ETAG = '"ac27fce46227a6f4c26a"';

const cabeceras = () => new Headers({
  'Content-Type': 'application/vnd.android.package-archive',
  'Content-Disposition': 'attachment; filename="VolanteAustral.apk"',
  'Content-Length': String(TOTAL),
  'Cache-Control': 'no-cache',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex',
  ETag: ETAG
});

export const onRequestHead = () => new Response(null, { headers: cabeceras() });

export async function onRequestGet({ request, env, waitUntil }) {
  const pedir = (p) => env.ASSETS.fetch(new URL('/juegos/volante-austral/apk/' + p, request.url));
  const primera = await pedir(PARTES[0]);
  if (!primera.ok) return new Response('La descarga no está disponible en este momento.', { status: 503 });
  const { readable, writable } = new FixedLengthStream(TOTAL);
  waitUntil((async () => {
    try {
      await primera.body.pipeTo(writable, { preventClose: true });
      for (const p of PARTES.slice(1)) {
        const r = await pedir(p);
        if (!r.ok) throw new Error('Falta ' + p);
        await r.body.pipeTo(writable, { preventClose: true });
      }
      await writable.close();
    } catch (e) {
      await writable.abort(e).catch(() => {});
    }
  })());
  return new Response(readable, { headers: cabeceras() });
}
