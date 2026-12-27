// Balística exterior (arrastre G1/G7/esfera, gravedad, viento) y terminal (ecuación de Poncelet).
import { MATERIALES } from './datos.js';
export const G = 9.80665, RHO = 1.225, SONIDO = 340.3;

const T = {
  G7: [[0,.1198],[.5,.1194],[.7,.1202],[.8,.1242],[.9,.1464],[.95,.2054],[1,.3803],[1.05,.4043],[1.1,.4014],[1.2,.3884],[1.5,.3440],[2,.2980],[2.5,.2697],[3,.2424],[4,.1935]],
  G1: [[0,.2629],[.5,.2032],[.7,.2165],[.8,.2546],[.9,.3415],[.95,.4084],[1,.4805],[1.1,.5883],[1.2,.6393],[1.4,.6621],[1.5,.6573],[2,.5934],[2.5,.5397],[3,.5133],[4,.5006]],
  ESF: [[0,.47],[.6,.52],[.8,.64],[1,.80],[1.2,.92],[1.5,1.0],[2,1.0],[4,.92]],
};
// tabla uniforme para no buscar en cada paso
const TU = {};
for (const k in T) { const a = new Float64Array(401), t = T[k]; for (let i = 0, j = 0; i <= 400; i++) { const M = i/100; while (j < t.length-2 && t[j+1][0] < M) j++; const p = t[j], q = t[j+1]; a[i] = p[1] + (q[1]-p[1])*(M-p[0])/(q[0]-p[0]); } TU[k] = a; }

export function arrastre(mun, v, extra = 1) { // desaceleración (m/s²)
  const x = Math.min(399.99, v/SONIDO*100), i = x|0, t = TU[mun.tabla], cd = t[i] + (t[i+1]-t[i])*(x-i);
  // factor de forma: densidad seccional (lb/in²) / coeficiente balístico
  const forma = mun.bc ? (mun.m/.45359237)/((mun.d/.0254)**2)/mun.bc : 1;
  return .5*RHO*v*v*Math.PI*mun.d*mun.d/4*cd*forma*extra/mun.m;
}

// Un paso de vuelo. p, v: {x,y,z}; viento {x,z}
export function paso(b, dt, viento) {
  const rx = b.v.x - viento.x, ry = b.v.y, rz = b.v.z - viento.z, vr = Math.hypot(rx, ry, rz) || 1e-9;
  const a = arrastre(b.mun, vr, b.volteo)*Math.max(0, 1)/vr, k = 1/(1 + a*dt);
  b.v.x = viento.x + rx*k; b.v.z = viento.z + rz*k; b.v.y = ry*k - G*dt;
}

const dureza = m => m === 'acero' || m === 'blindaje' ? 'kA' : (m === 'hormigon' || m === 'bloque' || m === 'ladrillo' || m === 'vidrio' ? 'kP' : 'kB');

// F = A·k·(R + C·ρ·v²) → velocidad de salida tras "largo" metros, o profundidad donde se detiene
export function penetrar(mun, matId, v, largo, volteo = 1) {
  const M = MATERIALES[matId], A = Math.PI*mun.d*mun.d/4*mun[dureza(matId)]*Math.min(1.5, volteo);
  const a = A*M.R, b = A*M.C*M.rho, m = mun.m;
  const prof = m/(2*b)*Math.log(1 + b*v*v/a);
  if (prof <= largo) return { pasa: false, prof, v: 0 };
  const v2 = (v*v + a/b)*Math.exp(-2*b*largo/m) - a/b;
  return { pasa: true, prof: largo, v: Math.sqrt(Math.max(0, v2)) };
}
// atraviesa capas [[material, metros], …]
export function capas(mun, lista, v, volteo) {
  let x = 0; const v0 = v;
  for (const [mat, l] of lista) { if (l <= 0) continue; const r = penetrar(mun, mat, v, l, volteo); x += r.prof; v = r.v; if (!r.pasa) return { pasa: false, prof: x, v: 0, E: .5*mun.m*v0*v0, mat }; }
  return { pasa: true, prof: x, v, E: .5*mun.m*(v0*v0 - v*v) };
}

// Elevación (rad) para pegar en la línea de mira a "cero" metros con la mira h metros sobre el caño
export function anguloCero(mun, v0, cero, h) {
  let ang = 0;
  for (let i = 0; i < 6; i++) { const r = volar(mun, v0, ang, cero); ang += (h - r.y)/cero; }
  return ang;
}
export function volar(mun, v0, ang, dist) {
  const b = { mun, v: { x: 0, y: v0*Math.sin(ang), z: -v0*Math.cos(ang) }, volteo: 1 }, w = { x: 0, z: 0 };
  let x = 0, y = 0, t = 0; const dt = .0005;
  while (x < dist && t < 6) { paso(b, dt, w); x -= b.v.z*dt; y += b.v.y*dt; t += dt; }
  return { y, t, v: Math.hypot(b.v.y, b.v.z) };
}
// Retroceso libre: velocidad que toma el arma (m/s) y energía (J)
export function retroceso(arma, mun, v0) {
  const p = mun.m*(mun.balines || 1)*v0 + mun.polvora*1200, v = p/arma.masa*(1 - (arma.freno || 0));
  return { v, E: .5*arma.masa*v*v };
}

// ---- Intersección segmento-forma en espacio local. Devuelve [t0, t1, n0, n1] con t en unidades de |d|
export function cortar(f, o, d) {
  if (f.t === 'caja') {
    let a = -1e9, b = 1e9, ea = 0, eb = 0;
    for (let i = 0; i < 3; i++) {
      const k = 'xyz'[i], c = f.c ? f.c[i] : 0, h = f.h[i], oo = o[k]-c, dd = d[k];
      if (Math.abs(dd) < 1e-12) { if (Math.abs(oo) > h) return null; continue; }
      let t1 = (-h-oo)/dd, t2 = (h-oo)/dd, s = -1; if (t1 > t2) { const q = t1; t1 = t2; t2 = q; s = 1; }
      if (t1 > a) { a = t1; ea = s*(i+1); } if (t2 < b) { b = t2; eb = -s*(i+1); }
      if (a > b) return null;
    }
    const nn = e => { const i = Math.abs(e)-1, r = { x: 0, y: 0, z: 0 }; r['xyz'[i]] = Math.sign(e); return r; };
    return [a, b, nn(ea || 1), nn(eb || 1)];
  }
  const cx = f.c ? f.c[0] : 0, cy = f.c ? f.c[1] : 0, cz = f.c ? f.c[2] : 0, x = o.x-cx, y = o.y-cy, z = o.z-cz;
  if (f.t === 'esf') {
    const sx = f.e || [1,1,1], X = x/sx[0], Y = y/sx[1], Z = z/sx[2], DX = d.x/sx[0], DY = d.y/sx[1], DZ = d.z/sx[2];
    const A = DX*DX+DY*DY+DZ*DZ, B = X*DX+Y*DY+Z*DZ, C = X*X+Y*Y+Z*Z-f.r*f.r, q = B*B-A*C; if (q < 0) return null;
    const s = Math.sqrt(q), n = t => { const v = { x: (X+DX*t)/sx[0], y: (Y+DY*t)/sx[1], z: (Z+DZ*t)/sx[2] }, l = Math.hypot(v.x,v.y,v.z); v.x/=l; v.y/=l; v.z/=l; return v; };
    const t0 = (-B-s)/A, t1 = (-B+s)/A; return [t0, t1, n(t0), n(t1)];
  }
  // cilindro o cono truncado sobre Y: radio r0 abajo (y0) a r1 arriba (y1)
  const L = f.y1-f.y0, k = (f.r1-f.r0)/L, r = f.r0 + k*(y-f.y0);
  const A = d.x*d.x+d.z*d.z-k*k*d.y*d.y, B = x*d.x+z*d.z-r*k*d.y, C = x*x+z*z-r*r;
  let a = -1e9, b = 1e9, na = null, nb = null;
  if (Math.abs(A) < 1e-12) { if (C > 0) return null; }
  else {
    const q = B*B-A*C; if (q < 0) return null; const s = Math.sqrt(q); a = (-B-s)/A; b = (-B+s)/A; if (a > b) { const w = a; a = b; b = w; }
    const n = t => { const X = x+d.x*t, Z = z+d.z*t, l = Math.hypot(X,Z)||1; return { x: X/l, y: 0, z: Z/l }; }; na = n(a); nb = n(b);
  }
  if (Math.abs(d.y) > 1e-12) { let t1 = (f.y0-y)/d.y, t2 = (f.y1-y)/d.y, s = -1; if (t1 > t2) { const w = t1; t1 = t2; t2 = w; s = 1; }
    if (t1 > a) { a = t1; na = { x: 0, y: s, z: 0 }; } if (t2 < b) { b = t2; nb = { x: 0, y: -s, z: 0 }; } }
  else if (y < f.y0 || y > f.y1) return null;
  return a > b ? null : [a, b, na, nb];
}
