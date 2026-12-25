// Entrega el APK de Alas del Sur con el tipo de archivo y el nombre correctos.
const ARCHIVO = '/juegos/alas-del-sur/apk/v4-0.apk';
const TOTAL = 5440356;

const cabeceras = () => new Headers({
  'Content-Type': 'application/vnd.android.package-archive',
  'Content-Disposition': 'attachment; filename="AlasDelSur.apk"',
  'Content-Length': String(TOTAL),
  'Cache-Control': 'no-cache',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex'
});

export const onRequestHead = () => new Response(null, { headers: cabeceras() });

export async function onRequestGet({ request, env }) {
  const r = await env.ASSETS.fetch(new URL(ARCHIVO, request.url));
  if (!r.ok) return new Response('La descarga no está disponible en este momento.', { status: 503 });
  return new Response(r.body, { headers: cabeceras() });
}
