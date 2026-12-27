// Balas en vuelo: recorre la trayectoria por tramos, detecta impactos y resuelve penetración, rebote o frenado.
import * as T from 'three';
import { MATERIALES } from './datos.js';
import { paso, capas, cortar } from './fisica.js';
import { blancos, D as Dep } from './blancos.js';
import { altura, azar } from './mundo.js';
import { Calcos } from './efectos.js';
import { MUNICION } from './datos.js';

const lo = new T.Vector3(), ld = new T.Vector3(), D = new T.Vector3(), Z0 = new T.Vector3(), PE = new T.Vector3(), NE = new T.Vector3();
const b_esq = ev => ev.bala.esquirla;
const RY = new T.Ray(), A1 = new T.Vector3(), A2 = new T.Vector3(), Z1 = new T.Vector3(), ARR = new T.Vector3(0,1,0);
export class Tiro {
  constructor(escena, fx, son) { this.fx = fx; this.son = son; this.vivas = []; this.viento = { x: 0, z: 0 }; this.alImpactar = () => {}; const g = new T.Group(); escena.add(g); this.cal = new Calcos(g, 90);
    this.max = 90; this.lin = new Float32Array(this.max*6); this.linc = new Float32Array(this.max*8); this.gl = new T.BufferGeometry(); this.gl.setAttribute('position', new T.BufferAttribute(this.lin, 3)); this.gl.setAttribute('color', new T.BufferAttribute(this.linc, 4)); this.ml = new T.LineSegments(this.gl, new T.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false })); this.ml.frustumCulled = false; escena.add(this.ml); }
  disparar(mun, p, v, op = {}) { const b = { mun, p: p.clone(), v: v.clone(), volteo: 1, t: 0, d: 0, o: p.clone(), rumbo: v.clone().normalize(), golpes: 0, v0: v.length(), estela: p.clone(), ...op }; this.vivas.push(b); return b; }
  buscar(a, d, max = 1) { // primer cruce del segmento a → a+d
    let mejor = null; const L = d.length(); for (const b of blancos) { if (!b.activo || !b.formas.length) continue; Z0.subVectors(b.centro, a); const s = Math.max(0, Math.min(L, Z0.dot(d)/L)); if (Z0.addScaledVector(d, -s/L).lengthSq() > (b.radio+.01)**2) continue;
      lo.copy(a).applyMatrix4(b.inv); ld.copy(d).transformDirection(b.inv).multiplyScalar(L);
      for (const f of b.formas) { const r = f.t === 'malla' ? this.malla(f, lo, ld, L) : f.M ? this.girada(f, lo, ld) : cortar(f, lo, ld); if (!r || r[0] < -1e-7 || r[0] > max || r[1]-r[0] < 1e-9) continue; if (!mejor || r[0] < mejor.r[0]) mejor = { r, b, f, lo: lo.clone(), ld: ld.clone() }; } }
    if (this.bosque && (Math.abs(a.x+d.x) > 27 || a.z+d.z < -330)) for (const b of this.bosque) { if (b.caido) continue; const dx = b.x-a.x, dz = b.z-a.z; if (dx*dx+dz*dz > (L+1)**2) continue; lo.copy(a).applyMatrix4(b.inv); const r = cortar(b.formas[0], lo, d); if (r && r[0] > -1e-7 && r[0] <= max && (!mejor || r[0] < mejor.r[0])) mejor = { r, b, f: b.formas[0], lo: lo.clone(), ld: d.clone() }; }
    const h1 = a.y+d.y-altura(a.x+d.x, a.z+d.z); if (h1 < 0) { let u = 0, w = 1; for (let i = 0; i < 14; i++) { const m = (u+w)/2; if (a.y+d.y*m > altura(a.x+d.x*m, a.z+d.z*m)) u = m; else w = m; } if (u <= max && (!mejor || u < mejor.r[0])) mejor = { suelo: true, r: [u] }; }
    return mejor; }
  // superficie de chapa o vidrio: se busca el triángulo exacto y se lo trata como lámina de espesor f.esp
  malla(f, o, d, L) { if (f.oculta) return null; RY.origin.copy(o); RY.direction.copy(d).divideScalar(L); const h = f.bvh.raycastFirst(RY, 2, 0, L); if (!h) return null; const n = h.face.normal, s = n.dot(RY.direction) > 0 ? -1 : 1, t = h.distance/L; return [t, t+f.esp/Math.max(.2, Math.abs(n.dot(RY.direction)))/L, { x: n.x*s, y: n.y*s, z: n.z*s }, { x: -n.x*s, y: -n.y*s, z: -n.z*s }]; }
  // forma con orientación propia dentro del blanco (ramas)
  girada(f, o, d) { A1.copy(o).applyMatrix4(f.Mi); A2.copy(d).transformDirection(f.Mi).multiplyScalar(d.length()); const r = cortar(f, A1, A2); if (!r) return null; for (const k of [2,3]) { A1.set(r[k].x, r[k].y, r[k].z).transformDirection(f.M); r[k] = { x: A1.x, y: A1.y, z: A1.z }; } return r; }
  // ---- explosión: onda, esquirlas reales, cráter
  explotar(p, W, n = ARR, op = {}) { const fx = this.fx, k = Math.cbrt(W); Dep.potencia = W; this.son.explosion(p, W); fx.bola(p, n, W); const suelo = p.y-altura(p.x, p.z); if (suelo < 1.2*k) { this.cal.poner({ x: p.x, y: altura(p.x,p.z), z: p.z }, ARR, 13, 1.5+k*1.7, null); const c = Z1.set(p.x, altura(p.x,p.z)+.05, p.z).clone(); fx.volar('trozos', c, ARR, 26+k*22, .05+k*.05, 6+k*4.5, [.28,.20,.13], [.46,.36,.25], .55); fx.nube(c, ARR, [.44,.36,.27], 14+k*7, .9+k*.9, 5+k*2.4, 4+k, .6, 2.2); for (let i = 0; i < 12; i++) { const a = i/12*6.283; fx.nube(c, { x: Math.cos(a), y: .12, z: Math.sin(a) }, [.50,.42,.32], 1, .8*k, 9*k, 2.6, .4, 3.2); } }
    for (const b of [...blancos, ...(this.bosque||[])]) { if (!b.activo || (b.lejano && Math.hypot(b.x-p.x, b.z-p.z) > 26)) continue; A1.subVectors(b.centro, p); const d = Math.max(.12, A1.length()-(b.radio||0)*.45), I = W/(d*d*.75+.22); if (I < .02) continue; b.onda?.(I, A1.normalize().clone().setY(A1.y+.25).normalize(), p); }
    this.alExplotar?.(p, W); const nf = Math.min(34, 8+W*3|0); for (let i = 0; i < nf; i++) { const m = MUNICION.esquirla; A2.set(azar(-1,1), azar(-.25,1), azar(-1,1)).normalize(); this.disparar(m, Z1.copy(p).addScaledVector(n, .08), A2.multiplyScalar(m.v0*azar(.5,1)), { id: op.id, esquirla: true, hasta: 60 }); } }
  // distancia hasta el primer obstáculo, para el telémetro y la cámara de bala
  medir(p, dir, max = 700) { const h = this.buscar(p, D.copy(dir).setLength(max).clone()); return h ? { d: h.r[0]*max, b: h.b, f: h.f, suelo: h.suelo } : null; }
  paso(dt) { if (!dt) return; for (const b of this.vivas) this.avanzar(b, dt); this.vivas = this.vivas.filter(b => !b.muerta); this.dibujar(); }
  avanzar(b, dt) { let g = 0;
    while (dt > 1e-9 && !b.muerta && g++ < 400) {
      if (b.dentro) { const q = b.dentro, u = Math.min(dt, q.T-q.t); q.t += u; dt -= u; b.t += u; b.p.lerpVectors(q.a, q.z, q.t/q.T); if (q.t >= q.T-1e-12) { b.dentro = null; q.fin(); } continue; }
      const v = b.v.length(), h = Math.min(dt, 1.2/Math.max(v, 1)); paso(b, h, this.viento); if (b.mun.empuje && b.t < b.mun.empuje[1]) b.v.addScaledVector(b.rumbo, b.mun.empuje[0]*h); if (b.hasta && b.d > b.hasta) { b.muerta = true; continue; } D.copy(b.v).multiplyScalar(h); const hit = this.buscar(b.p, D);
      if (!hit) { b.p.add(D); b.d += D.length(); b.t += h; dt -= h; if (b.t > 7 || b.p.z < -760 || Math.abs(b.p.x) > 400 || v < 4) b.muerta = true; continue; }
      const u = Math.max(0, hit.r[0]); b.d += D.length()*u; b.t += h*u; dt -= h*u; this.golpear(b, hit, D.clone()); } }
  golpear(b, h, d) { const v = b.v.length(), dir = b.v.clone().normalize(), mun = b.mun; b.golpes++;
    PE.copy(b.p).addScaledVector(d, h.r[0]); const ev = { bala: b, mun, vE: v, E0: .5*mun.m*v*v, dir, pE: PE.clone(), dist: b.d, t: b.t };
    if (h.suelo) { const e = .3, x = PE.x, z = PE.z; ev.nE = new T.Vector3(altura(x-e,z)-altura(x+e,z), 2*e, altura(x,z-e)-altura(x,z+e)).normalize(); ev.mat = 'tierra'; ev.n = 'Terreno'; }
    else { ev.b = h.b; ev.f = h.f; ev.mat = h.f.mat; ev.n = h.b.n; ev.lnE = h.r[2]; ev.lnS = h.r[3]; ev.lE = h.lo.clone().addScaledVector(h.ld, h.r[0]); ev.lS = h.lo.clone().addScaledVector(h.ld, h.r[1]); ev.lD = h.ld.clone().normalize(); ev.nE = new T.Vector3(h.r[2].x, h.r[2].y, h.r[2].z).transformDirection(h.b.obj.matrixWorld); }
    if (mun.expl && !(h.f && (h.f.papel || ev.mat === 'vidrio' || ev.mat === 'aluminio'))) { b.muerta = true; b.p.copy(PE); ev.expl = mun.expl; ev.prof = 0; ev.E = ev.E0; ev.vS = 0; ev.p = mun.m*v; if (mun.hueca && h.b && !h.b.lejano) { const c = { ...MUNICION.chorro }; this.disparar(c, PE.clone().addScaledVector(dir, -.01), dir.clone().multiplyScalar(c.v0), { id: b.id, esquirla: true, hasta: 7 }); } this.alImpactar(ev); this.explotar(PE.clone().addScaledVector(ev.nE, .06), mun.expl, ev.nE, { id: b.id }); return; }
    const M = MATERIALES[ev.mat], cos = Math.max(.001, -dir.dot(ev.nE)), ras = Math.asin(Math.min(1, cos))*57.3, grueso = !h.suelo && !h.f.pared && h.f.t !== 'malla' ? h.ld.length()*(h.r[1]-h.r[0]) : 9;
    // ---- rebote
    const delgado = ev.mat === 'vidrio' || ev.mat === 'aluminio' || (h.f && h.f.pared && h.f.pared < .002) || (h.f && (h.f.papel || (h.f.t === 'malla' && h.f.esp < .002)));
    const vence = Math.min(1, (h.f?.esp || h.f?.pared || 1)/(mun.d*1.1)); // un proyectil más grueso que la placa casi no rebota
    if (!delgado && ras < M.rico*vence*azar(.7, 1.15) && b.golpes < 7) { ev.rebote = true; ev.prof = 0; ev.vS = v*M.mov*azar(.85, 1); const nn = b.v.dot(ev.nE); b.v.addScaledVector(ev.nE, -nn*(1+azar(.25,.6))).setLength(ev.vS); b.v.x += azar(-.03,.03)*v; b.v.y += azar(0,.03)*v; b.volteo = 3.5; b.p.copy(PE).addScaledVector(ev.nE, .002); ev.E = ev.E0-.5*mun.m*ev.vS**2; ev.p = mun.m*nn*-1.5; ev.dirG = ev.nE.clone().negate(); this.reaccion(ev); if (!b.esquirla || Math.random() < .15) this.son.rebote(PE); return; }
    // ---- suelo: frena en la tierra
    if (h.suelo) { const r = capas(mun, [['tierra', 9]], v, b.volteo); ev.prof = r.prof; ev.E = ev.E0; ev.vS = 0; ev.p = mun.m*v; b.p.copy(PE); b.muerta = true; this.reaccion(ev); return; }
    const f = h.f, L = h.ld.length()*(h.r[1]-h.r[0]); let lis, efec = L;
    if (f.pared) { const w = Math.min(f.pared/cos, L*.5), rel = typeof f.relleno === 'function' ? f.relleno(ev.lE.clone().add(ev.lS).multiplyScalar(.5)) : f.relleno; const r0 = capas(mun, [[f.mat, w]], v, b.volteo); ev.pasoPared = r0.pasa; lis = [[f.mat, w]]; if (rel) lis.push([rel, L-2*w]); lis.push([f.mat, w]); }
    else { if (f.cava) { let q = 0; for (const m of f.marcas) { const r = Math.hypot(m[0]-ev.lE.x, m[1]-ev.lE.y); if (r < m[3]) q += m[2]*(1-r/m[3]); } ev.cavado = Math.min(q, L*.98); efec = L-ev.cavado; } lis = [[f.papel ? 'madera' : f.mat, efec]]; }
    const r = capas(mun, lis, v, b.volteo); ev.pasa = r.pasa; ev.vS = r.v; ev.E = r.E; ev.prof = r.pasa ? L : Math.min(L, r.prof+(ev.cavado||0)); ev.p = mun.m*(v-r.v); ev.esp = L;
    if (f.cava && !r.pasa) f.marcas.push([ev.lE.x, ev.lE.y, r.prof*.75, .02+Math.cbrt(ev.E)*.0045]), f.marcas.length > 120 && f.marcas.shift();
    if (r.pasa) { ev.pS = PE.clone().addScaledVector(dir, L); ev.nS = new T.Vector3(h.r[3].x, h.r[3].y, h.r[3].z).transformDirection(h.b.obj.matrixWorld); }
    if (f.t === 'malla') ev.prof = r.pasa ? L : r.prof; const mm = (v+r.v)/2, Tt = Math.max(1e-7, ev.prof/Math.max(20, mm));
    this.reaccion(ev);
    // cruza el material a su velocidad media; al salir, sigue con desvío y volteo
    b.dentro = { a: PE.clone(), z: PE.clone().addScaledVector(dir, ev.prof), t: 0, T: Tt, fin: () => { if (!r.pasa || b.golpes > 24) { b.muerta = true; return; } const de = f.papel ? 0 : Math.min(.05, .012*(1-r.v/v)+(L > .05 ? .012 : .001)); b.v.copy(dir).multiplyScalar(r.v); b.v.x += azar(-de,de)*r.v; b.v.y += azar(-de,de)*r.v; if (!f.papel && r.v < v*.93) b.volteo = Math.min(4, b.volteo+1.2*(1-r.v/v)+.2); b.p.copy(ev.pS).addScaledVector(dir, .0008); this.salida(ev); } };
  }
  cPoner(ev, sal, celda, tam, giro) { if (!ev.b || ev.f.rama !== undefined || ev.f.sinCalco) return; const c = ev.b.cal; if (!c) return; c.poner(sal ? ev.lS : ev.lE, sal ? ev.lnS : ev.lnE, celda, tam, ev.f, giro); }
  // calcos, polvo, esquirlas y sonido de entrada según el material
  reaccion(ev) { const { mat, pE: p, nE: n, E, mun } = ev, fx = this.fx, d = mun.d, k = Math.min(1.6, Math.sqrt(ev.E0)/50), j = () => azar(-.15,.15); if (E > 3 && (!ev.bala.esquirla || Math.random() < .2)) this.son.impacto(mat, p, E);
    const at = ev.dirG || ev.dir, ref = at.clone().addScaledVector(n, -2*at.dot(n));
    if (ev.f?.papel) this.cPoner(ev, false, 0, d*2.7);
    else if (mat === 'tierra') { this.cal.poner(p, n, 8, .05+Math.cbrt(E)*.011, null); fx.nube(p, n, [.42,.34,.24], 7+k*7, .18+k*.35, 1.5+k*3, 1.4+k, .5, 3.2); fx.volar('trozos', p, n, 8+k*12, .012+k*.016, 2+k*4.5, [.30,.22,.14], [.46,.36,.25], .5); }
    else if (mat === 'madera') { this.cPoner(ev, false, 0, d*3.2, j()); fx.volar('astillas', p, n, 4+k*7, .025+k*.03, 2+k*3, [1,.92,.78], [.8,.62,.42], .7); fx.nube(p, n, [.72,.60,.44], 2+k*2, .10+k*.08, 1.2, .7, .32); }
    else if (mat === 'tronco') { this.cPoner(ev, false, 11, ev.rebote ? d*7 : d*4.5+.02+k*.03, j()); fx.volar('trozos', p, n, 6+k*10, .02+k*.018, 2+k*3.6, [.20,.15,.11], [.40,.32,.25], .7); fx.volar('astillas', p, n, 5+k*9, .04+k*.05, 2+k*4, [1,.92,.78], [.85,.66,.45], .6); fx.nube(p, n, [.56,.46,.34], 3+k*3, .14+k*.15, 1.5, .9, .38); }
    else if (mat === 'hormigon' || mat === 'bloque' || mat === 'ladrillo') { const lad = mat === 'ladrillo', cr = (.018+Math.cbrt(E)*.0098)*(mat === 'hormigon' ? 1 : 1.1), prof = (ev.cavado||0) > .02 || E > 8000; ev.crater = cr; this.cPoner(ev, false, lad ? 7 : prof ? 3 : 2, cr*1.35); const c = lad ? [.66,.36,.26] : [.70,.68,.64]; fx.volar('trozos', p, n, 12+k*24, .012+k*.022, 3+k*6, c, c.map(x => x*.65), .75); fx.nube(p, n, lad ? [.62,.42,.33] : [.70,.68,.64], 5+k*8, .2+k*.4, 1.6+k*3, 1.6+k, .55); if (ev.rebote) fx.chispear(p, ref, 8, 12); }
    else if (mat === 'tapizado') { if (E > 60) fx.volar('trozos', p, n, 3, .02, 3, [.10,.10,.11], [.35,.30,.26]); }
    else if (mat === 'acero' || mat === 'motor' || mat === 'ceramica') { if (mat === 'ceramica') { fx.volar('trozos', p, n, 10, .02, 4, [.9,.89,.86], [.7,.69,.66]); } else if (ev.f.pint) this.cPoner(ev, false, ev.pasoPared ? (d > .012 ? 15 : 9) : 5, ev.pasoPared ? (d > .012 ? d*3.6 : d*4.6) : d*5); else if (ev.f.t === 'malla') this.cPoner(ev, false, ev.pasa ? (d > .012 ? 15 : 9) : 5, ev.pasa ? (d > .012 ? d*3.8 : d*4.8) : d*7); else this.cPoner(ev, false, ev.pasa ? 4 : 5, ev.pasa ? d*2.7 : d*7); fx.chispear(p, n, 8+k*16, 7+k*10); fx.volar('trozos', p, n, 3+k*3, .006, 6, [.5,.5,.52], [.8,.8,.8]); if (!ev.f.pint && mat !== 'ceramica') fx.nube(p, n, [.55,.55,.56], 2, .12, 1, .5, .25); }
    else if (mat === 'blindaje') { this.cPoner(ev, false, ev.pasa ? 4 : 5, ev.pasa ? d*2.8 : d*6.5+Math.sqrt(E)*.0006); fx.chispear(p, n, 14+k*24, 9+k*13); fx.nube(p, n, [.58,.58,.60], 3+k*2, .16+k*.15, 2, .7, .4); fx.volar('trozos', p, n, 5+k*5, .008, 9, [.45,.45,.48], [.75,.75,.75], 1); }
    else if (mat === 'vidrio' && ev.f.t !== 'cil') { this.cPoner(ev, false, 6, .10+Math.min(.18, d*7)); fx.volar('vidrios', p, n, 10, .012, 3.5, [.8,.9,.88], [1,1,1]); fx.volar('vidrios', p, ev.dir, 16, .014, 7, [.8,.9,.88], [1,1,1], .5); }
    else if (mat === 'aluminio' || mat === 'plastico' || mat === 'goma') this.cPoner(ev, false, 9, d*4);
    else if (mat === 'sandia') this.cPoner(ev, false, 10, d*4);
    else if (mat === 'gel') this.cPoner(ev, false, 10, d*2.6);
    if (ev.b) { if (ev.rebote) ev.dir = ev.dirG; ev.b.golpe(ev); }
    if (!b_esq(ev)) this.alImpactar(ev); }
  salida(ev) { const { mat, pS: p, nS: n, E, mun } = ev, fx = this.fx, d = mun.d, k = Math.min(1.6, Math.sqrt(E)/50), dir = ev.dir.clone(); if (!ev.b.activo) return;
    if (ev.f.papel) { this.cPoner(ev, true, 0, d*2.9); return; }
    if (mat === 'madera' || mat === 'tronco') { const g = mat === 'tronco' ? .03+d*3+Math.min(.24, E*3e-5) : d*3.5+.02+Math.min(.12, E*5e-5); this.cPoner(ev, true, 1, g, azar(-.08,.08)); fx.volar('astillas', p, dir, 8+k*24, .04+k*.09, 4+k*9, [1,.93,.80], [.82,.62,.40], .4); fx.nube(p, dir, [.70,.57,.40], 3+k*4, .14+k*.25, 3, 1, .4); }
    else if (mat === 'hormigon' || mat === 'bloque' || mat === 'ladrillo') { const lad = mat === 'ladrillo'; this.cPoner(ev, true, lad ? 7 : 3, (.05+Math.cbrt(E)*.014)*1.3); const c = lad ? [.66,.36,.26] : [.68,.66,.62]; fx.volar('trozos', p, dir, 20+k*26, .02+k*.03, 5+k*7, c, c.map(x => x*.65), .5); fx.nube(p, dir, c, 6+k*6, .3+k*.4, 4, 2, .5); }
    else if (mat === 'acero' || mat === 'blindaje') { this.cPoner(ev, true, 12, ev.f.pint ? d*3.4 : d*3.1); fx.chispear(p, dir, 10+k*14, 16); }
    else if (mat === 'aluminio' || mat === 'plastico' || mat === 'motor') this.cPoner(ev, true, 12, d*2.8);
    else if (mat === 'gel') { this.cPoner(ev, true, 10, d*4); fx.salpicar(p, dir, 14, 7, [.85,.66,.4], .008, .3); } }
  dibujar() { // estela de aire comprimido, apenas visible
    this.linc.fill(0); let i = 0; for (const b of this.vivas) { if (i >= this.max) break; const L = Math.min(b.d, b.traz ? 16 : 9), v = b.v.length(); D.copy(b.v).multiplyScalar(-L/v).add(b.p); this.lin.set([b.p.x,b.p.y,b.p.z,D.x,D.y,D.z], i*6); if (b.traz) this.linc.set([6,1.1,.35,1, 5,.5,.1,0], i*8); else this.linc.set([1,.93,.8,b.esquirla ? .2 : .55, 1,1,1,0], i*8); i++; } this.gl.attributes.position.needsUpdate = this.gl.attributes.color.needsUpdate = true; }
}
