// Partículas, esquirlas, chispas, vainas y calcos de impacto. Todo avanza con el tiempo simulado.
import * as T from 'three';
import { tex, azar, altura } from './mundo.js';

const m4 = new T.Matrix4(), q1 = new T.Quaternion(), v1 = new T.Vector3(), v2 = new T.Vector3(), v3 = new T.Vector3(), v4 = new T.Vector3(), UP = new T.Vector3(0,1,0), esc = new T.Vector3(), eu = new T.Euler(), c1 = new T.Color(), c2 = new T.Color();
let matCalco;

// Calcos agrupados por objeto: una sola llamada de dibujo por blanco
export class Calcos {
  constructor(padre, max = 48) {
    matCalco ||= new T.MeshStandardMaterial({ map: tex.impactos, normalMap: tex.impactos_n, normalScale: new T.Vector2(1.6, 1.6), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, roughness: .8, metalness: 0, envMapIntensity: .9 });
    this.max = max; this.n = 0; this.S = 4; const nv = (this.S+1)**2; this.nv = nv;
    const g = this.g = new T.BufferGeometry(); this.p = new Float32Array(max*nv*3); this.nn = new Float32Array(max*nv*3); this.u = new Float32Array(max*nv*2); const I = [];
    for (let k = 0; k < max; k++) for (let j = 0; j < this.S; j++) for (let i = 0; i < this.S; i++) { const a = k*nv+j*(this.S+1)+i, b = a+this.S+1; I.push(a,a+1,b, b,a+1,b+1); }
    g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.BufferAttribute(this.nn, 3)); g.setAttribute('uv', new T.BufferAttribute(this.u, 2)); g.setIndex(I); g.setDrawRange(0, 0);
    this.m = new T.Mesh(g, matCalco); this.m.frustumCulled = false; this.m.receiveShadow = true; this.m.renderOrder = 2; this.m.visible = false; padre.add(this.m); this.lista = [];
  }
  // p, n locales; celda del atlas; tam en metros; f: forma para curvar sobre cilindros
  poner(p, n, celda, tam, f, giro) {
    const k = this.n++ % this.max, S = this.S, cil = f && f.t === 'cil' && Math.abs(n.y) < .5;
    const N = v1.set(n.x, n.y, n.z).normalize(), up = Math.abs(N.y) > .9 ? v2.set(1,0,0) : v2.set(0,1,0), X = v3.crossVectors(up, N).normalize().clone(), Y = new T.Vector3().crossVectors(N, X);
    const a = giro === undefined ? azar(6.28) : giro, ca = Math.cos(a), sa = Math.sin(a), cu = celda%4, cv = celda>>2, cx = f?.c?.[0]||0, cz = f?.c?.[2]||0, cy = f?.c?.[1]||0;
    for (let j = 0, o = k*this.nv; j <= S; j++) for (let i = 0; i <= S; i++, o++) {
      const s = i/S-.5, t = j/S-.5, x = (s*ca-t*sa)*tam, y = (s*sa+t*ca)*tam;
      if (cil) { const r = f.r0+(f.r1-f.r0)*Math.min(1, Math.max(0, (p.y-cy+y-f.y0)/(f.y1-f.y0))), th = Math.atan2(p.z-cz, p.x-cx) - x/Math.max(r, .01); const cc = Math.cos(th), ss = Math.sin(th), yy = Math.min(f.y1, Math.max(f.y0, p.y-cy+y))+cy;
        this.p.set([cx+cc*(r+.0006), yy, cz+ss*(r+.0006)], o*3); this.nn.set([cc, 0, ss], o*3); }
      else { const e = .0006; let px = p.x+X.x*x+Y.x*y+N.x*e, py = p.y+X.y*x+Y.y*y+N.y*e, pz = p.z+X.z*x+Y.z*y+N.z*e;
        if (f && f.t === 'caja') { const c = f.c||[0,0,0], h = f.h; if (Math.abs(N.x) < .5) px = Math.min(c[0]+h[0], Math.max(c[0]-h[0], px)); if (Math.abs(N.y) < .5) py = Math.min(c[1]+h[1], Math.max(c[1]-h[1], py)); if (Math.abs(N.z) < .5) pz = Math.min(c[2]+h[2], Math.max(c[2]-h[2], pz)); }
        this.p.set([px, py, pz], o*3); this.nn.set([N.x, N.y, N.z], o*3); }
      this.u.set([(cu+.01+(s+.5)*.98)/4, 1-(cv+.01+(.5-t)*.98)/4], o*2);
    }
    for (const at of ['position','normal','uv']) this.g.attributes[at].needsUpdate = true; this.g.setDrawRange(0, Math.min(this.n, this.max)*S*S*6); this.m.visible = true;
    this.lista[k] = { p: { x: p.x, y: p.y, z: p.z }, n: { x: n.x, y: n.y, z: n.z }, celda, tam, f, giro: a };
  }
  vaciar() { this.n = 0; this.lista = []; this.g.setDrawRange(0, 0); this.m.visible = false; }
  soltar() { this.m.removeFromParent(); this.g.dispose(); }
}

class Solidos { // cuerpos chicos instanciados con rebote contra el suelo
  constructor(escena, geo, mat, max, op = {}) {
    this.im = new T.InstancedMesh(geo, mat, max); this.im.frustumCulled = false; this.im.castShadow = !!op.sombra; this.im.receiveShadow = true; this.max = max; this.n = 0; this.k = 0; this.op = op;
    this.P = Array.from({ length: max }, () => ({ on: false, p: new T.Vector3(), v: new T.Vector3(), q: new T.Quaternion(), w: new T.Vector3(), s: new T.Vector3(1,1,1), r: .01, quieto: true }));
    m4.makeScale(0,0,0); for (let i = 0; i < max; i++) { this.im.setMatrixAt(i, m4); this.im.setColorAt(i, c1.set(1,1,1)); } escena.add(this.im); this.sucio = true;
  }
  lanzar(p, v, s, color, giro = 20) { const o = this.P[this.k]; o.on = true; o.quieto = false; o.p.copy(p); o.v.copy(v); o.s.copy(s); o.r = Math.min(s.x, s.y, s.z)*.5*(this.op.radio||1); o.q.setFromEuler(eu.set(azar(6),azar(6),azar(6))); o.w.set(azar(-1,1),azar(-1,1),azar(-1,1)).multiplyScalar(giro); o.reb = 0; if (color) this.im.setColorAt(this.k, color), this.im.instanceColor.needsUpdate = true; this.k = (this.k+1)%this.max; return o; }
  paso(dt) { if (!dt) return; let algo = false; const ar = this.op.arrastre || .4;
    for (let i = 0; i < this.max; i++) { const o = this.P[i]; if (!o.on || o.quieto) continue; algo = true;
      o.v.y -= 9.81*dt; const f = 1/(1+ar*o.v.length()*.12*dt); o.v.multiplyScalar(f); o.p.addScaledVector(o.v, dt);
      const w = o.w.length(); if (w > .01) { q1.setFromAxisAngle(v1.copy(o.w).divideScalar(w), w*dt); o.q.premultiply(q1); }
      const h = altura(o.p.x, o.p.z)+o.r; if (o.p.y < h) { o.p.y = h; if (o.v.y < 0) { const vy = o.v.y; o.v.y *= -(this.op.rebote||.28); o.v.x *= .55; o.v.z *= .55; o.w.multiplyScalar(.5); if (this.op.alRebotar && vy < -1) this.op.alRebotar(o, vy); if (Math.abs(vy) < .5 || ++o.reb > 5) { o.quieto = true; if (this.op.plano) { eu.setFromQuaternion(o.q); o.q.setFromEuler(eu.set(this.op.plano === 'x' ? Math.PI/2 : 0, eu.y, this.op.plano === 'x' ? azar(6) : 0)); } } } }
      this.im.setMatrixAt(i, m4.compose(o.p, o.q, o.s)); }
    if (algo) this.im.instanceMatrix.needsUpdate = true; }
  vaciar() { m4.makeScale(0,0,0); this.P.forEach((o, i) => { o.on = false; this.im.setMatrixAt(i, m4); }); this.im.instanceMatrix.needsUpdate = true; }
}

class Nubes { // polvo, humo, gotas: puntos con tamaño, giro y opacidad propios
  constructor(escena, max, textura, gotas, suma) {
    this.max = max; this.k = 0; this.gotas = gotas; const g = this.g = new T.BufferGeometry(); this.A = new Float32Array(max*3); this.B = new Float32Array(max*4); this.C = new Float32Array(max*3);
    g.setAttribute('position', new T.BufferAttribute(this.A, 3).setUsage(T.DynamicDrawUsage)); g.setAttribute('dat', new T.BufferAttribute(this.B, 4).setUsage(T.DynamicDrawUsage)); g.setAttribute('col', new T.BufferAttribute(this.C, 3).setUsage(T.DynamicDrawUsage));
    this.mat = new T.ShaderMaterial({ uniforms: { t: { value: textura }, alto: { value: 700 } }, transparent: true, depthWrite: false, blending: suma ? T.AdditiveBlending : T.NormalBlending,
      vertexShader: `attribute vec4 dat; attribute vec3 col; uniform float alto; varying vec4 vD; varying vec3 vC; void main(){ vD=dat; vC=col; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(900.,dat.x*alto*projectionMatrix[1][1]/max(.05,-m.z)); if(dat.y<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: gotas ? `varying vec4 vD; varying vec3 vC; void main(){ vec2 u=gl_PointCoord-.5; float r=length(u); if(r>.5) discard; float b=smoothstep(.25,.0,length(u-vec2(-.13,-.15))); gl_FragColor=vec4(vC*(.55+.5*smoothstep(.1,.5,r))+b*1.1, vD.y*smoothstep(.5,.35,r)); #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`
        : `uniform sampler2D t; varying vec4 vD; varying vec3 vC; void main(){ vec2 u=gl_PointCoord-.5; float c=cos(vD.z),s=sin(vD.z); u=mat2(c,-s,s,c)*u; if(max(abs(u.x),abs(u.y))>.5) discard; float a=texture2D(t,u+.5).a; float luz=.72+.5*smoothstep(-.4,.4,(u.x*c+u.y*s)*.0+(.5-gl_PointCoord.y)+(gl_PointCoord.x-.5)*.8); gl_FragColor=vec4(vC*luz*vec3(1.12,1.0,.86), a*vD.y*.8); #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }` });
    this.mat.fragmentShader = this.mat.fragmentShader.replace(/; #include/g, ';\n#include');
    this.P = Array.from({ length: max }, () => ({ vida: 0 })); this.m = new T.Points(g, this.mat); this.m.frustumCulled = false; this.m.renderOrder = 5; escena.add(this.m); }
  // o: {p, v, tam, crece, vida, a, col, freno, g}
  soltar(o) { const i = this.k, d = this.P[i]; this.k = (i+1)%this.max; Object.assign(d, { x: o.p.x, y: o.p.y, z: o.p.z, vx: o.v.x, vy: o.v.y, vz: o.v.z, tam: o.tam, crece: o.crece||0, vida: o.vida, t: 0, a: o.a, freno: o.freno||0, g: o.g||0, giro: azar(6.28), w: azar(-.5,.5), piso: o.piso }); this.C.set(o.cruda ? o.col : o.col.map(c => c**2.1), i*3); }
  paso(dt, viento) { for (let i = 0; i < this.max; i++) { const d = this.P[i]; if (d.vida <= 0) { continue; } d.t += dt; if (d.t >= d.vida) { d.vida = 0; this.B[i*4+1] = 0; continue; }
      const f = Math.exp(-d.freno*dt), wx = this.gotas ? 0 : viento.x*.6, wz = this.gotas ? 0 : viento.z*.6; d.vx = wx+(d.vx-wx)*f; d.vz = wz+(d.vz-wz)*f; d.vy = d.vy*f - d.g*dt; d.x += d.vx*dt; d.y += d.vy*dt; d.z += d.vz*dt; d.giro += d.w*dt;
      if (this.gotas && d.y < altura(d.x, d.z)+.005) { d.vida = 0; this.B[i*4+1] = 0; continue; }
      const e = d.t/d.vida; this.A[i*3] = d.x; this.A[i*3+1] = d.y; this.A[i*3+2] = d.z; this.B[i*4] = d.tam+d.crece*(1-Math.exp(-3*e)); this.B[i*4+1] = d.a*(this.gotas ? 1 : Math.min(1, e*18)*(1-e)**1.4); this.B[i*4+2] = d.giro; }
    for (const k of ['position','dat','col']) this.g.attributes[k].needsUpdate = true; }
}

class Chispas { constructor(escena, max) { this.max = max; this.k = 0; this.P = Array.from({ length: max }, () => ({ vida: 0, p: new T.Vector3(), v: new T.Vector3() })); this.A = new Float32Array(max*6); this.C = new Float32Array(max*6); const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.A, 3)); g.setAttribute('color', new T.BufferAttribute(this.C, 3));
    this.m = new T.LineSegments(g, new T.LineBasicMaterial({ vertexColors: true, blending: T.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false })); this.m.frustumCulled = false; escena.add(this.m); }
  soltar(p, v, vida) { const o = this.P[this.k]; this.k = (this.k+1)%this.max; o.p.copy(p); o.v.copy(v); o.vida = o.v0 = vida; }
  paso(dt) { for (let i = 0; i < this.max; i++) { const o = this.P[i], j = i*6; if (o.vida <= 0) { this.C.fill(0, j, j+6); continue; } o.vida -= dt; o.v.y -= 9.81*dt; o.v.multiplyScalar(Math.exp(-2.5*dt)); o.p.addScaledVector(o.v, dt); if (o.p.y < altura(o.p.x,o.p.z)+.004 && o.v.y < 0) { o.v.y *= -.45; o.v.x *= .7; o.v.z *= .7; }
      const e = Math.max(0, o.vida/o.v0), l = .012; this.A.set([o.p.x,o.p.y,o.p.z, o.p.x-o.v.x*l, o.p.y-o.v.y*l, o.p.z-o.v.z*l], j); this.C.set([3*e, 1.7*e*e, .5*e*e*e, 1.2*e, .4*e*e, .05*e], j); }
    this.g.attributes.position.needsUpdate = this.g.attributes.color.needsUpdate = true; } }

const irregular = (semilla) => { const g = new T.BoxGeometry(1,1,1,1,1,1).toNonIndexed(), p = g.attributes.position, mp = {}; for (let i = 0; i < p.count; i++) { const k = [p.getX(i),p.getY(i),p.getZ(i)].join(); mp[k] ||= [azar(.55,1.15),azar(.55,1.15),azar(.55,1.15)]; p.setXYZ(i, p.getX(i)*mp[k][0], p.getY(i)*mp[k][1], p.getZ(i)*mp[k][2]); } g.computeVertexNormals(); return g; };
const cascote = () => { const g = new T.IcosahedronGeometry(.6, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1+.22*Math.sin(x*7+1)*Math.cos(y*6)+.2*Math.sin(z*8+x*5+2)-(x > .28 ? .22 : 0)-(y < -.3 ? .2 : 0); p.setXYZ(i, x*k, y*k, z*k); } g.computeVertexNormals(); return g; };

export class Efectos {
  constructor(escena, alta, son) {
    this.escena = escena; const k = alta ? 1 : .6; this.k = k;
    this.trozos = new Solidos(escena, cascote(), new T.MeshStandardMaterial({ roughness: .8, bumpMap: tex.hormigon, bumpScale: 4 }), 600*k|0, { sombra: true });
    this.astillas = new Solidos(escena, irregular(), new T.MeshStandardMaterial({ roughness: .85, map: tex.madera }), 420*k|0, { arrastre: 1.4 });
    this.vidrios = new Solidos(escena, irregular(), new T.MeshPhysicalMaterial({ roughness: .04, metalness: 0, transparent: true, opacity: .5, envMapIntensity: 2.2 }), 420*k|0, { rebote: .2 });
    const perfil = [[0,-.5],[.44,-.5],[.5,-.48],[.5,-.45],[.42,-.44],[.42,-.41],[.5,-.40],[.48,.2],[.40,.3],[.38,.5],[.33,.5],[.33,.3],[0,.25]].map(a => new T.Vector2(a[0], a[1]));
    this.vainas = new Solidos(escena, new T.LatheGeometry(perfil, 14), new T.MeshStandardMaterial({ color: 0xd9a648, metalness: 1, roughness: .24, side: T.DoubleSide }), 60, { sombra: true, rebote: .42, plano: 'x', alRebotar: (o, v) => son.vaina(o.p, -v) });
    const pc = [[0,-.5],[.5,-.5],[.5,-.47],[.47,-.46],[.47,-.2],[.46,-.2],[.46,.5],[.42,.5],[.42,0],[0,0]].map(a => new T.Vector2(a[0], a[1]));
    this.cartuchos = new Solidos(escena, new T.LatheGeometry(pc, 16), new T.MeshStandardMaterial({ color: 0xa8161a, roughness: .45, side: T.DoubleSide }), 24, { sombra: true, plano: 'x' });
    this.polvo = new Nubes(escena, 420*k|0, tex.humo); this.llama = new Nubes(escena, 300*k|0, tex.humo, false, true); this.fuegos = []; this.gotas = new Nubes(escena, 1100*k|0, null, true); this.chispa = new Chispas(escena, 260);
    this.luz = new T.PointLight(0xffb566, 0, 14, 1.6); escena.add(this.luz); this.luzT = 0;
  }
  alto(px) { this.llama.mat.uniforms.alto.value = this.polvo.mat.uniforms.alto.value = this.gotas.mat.uniforms.alto.value = px; }
  // cono de direcciones alrededor de n
  cono(n, ab, vel) { v1.set(n.x+azar(-1,1)*ab, n.y+azar(-1,1)*ab, n.z+azar(-1,1)*ab).normalize().multiplyScalar(vel); return v1; }
  nube(p, n, col, cant, tam, vel, vida, a = .5, freno = 4) { cant = Math.ceil(cant*this.k); for (let i = 0; i < cant; i++) this.polvo.soltar({ p, v: this.cono(n, .55, vel*azar(.25, 1)), tam: tam*azar(.35,.6), crece: tam*azar(1.2,2.6), vida: vida*azar(.5,1.1), a: a*azar(.6,1), col, freno, g: .25 }); }
  volar(tipo, p, n, cant, tam, vel, col, col2, ab = .7) { const S = this[tipo]; cant = Math.ceil(cant*this.k); for (let i = 0; i < cant; i++) { const t = tam*Math.pow(Math.random(), 1.8)+tam*.12; const c = c1.setRGB(...col, T.SRGBColorSpace); if (col2) c.lerp(c2.setRGB(...col2, T.SRGBColorSpace), Math.random());
      if (tipo === 'astillas') esc.set(t*azar(.10,.22), t*azar(.8,1.8), t*azar(.06,.16)); else if (tipo === 'vidrios') esc.set(t, t*azar(.5,1.4), .003+t*.04); else esc.set(t*azar(.6,1.1), t*azar(.4,1), t*azar(.5,1.1));
      S.lanzar(p, v2.copy(this.cono(n, ab, vel*azar(.15, 1))), esc, c, 30); } }
  escamas(p, n, color, cant) { for (let i = 0; i < cant; i++) { const t = azar(.003,.014); this.trozos.lanzar(p, v2.copy(this.cono(n, .8, azar(1.5,6))), esc.set(t, t*.12, t*azar(.5,1)), color, 40); } }
  salpicar(p, n, cant, vel, col = [.62,.72,.78], tam = .02, ab = .5) { cant = Math.ceil(cant*this.k); for (let i = 0; i < cant; i++) this.gotas.soltar({ p, v: this.cono(n, ab, vel*Math.pow(Math.random(), .7)), tam: tam*azar(.25,1), vida: 3, a: .8, col, freno: .5, g: 9.81 }); }
  chispear(p, n, cant, vel) { for (let i = 0; i < cant; i++) this.chispa.soltar(p, this.cono(n, .8, vel*azar(.2,1)), azar(.08,.5)); }
  destello(p, fuerza) { if (this.luzT > .04) return; this.luz.distance = 14; this.luz.position.copy(p); this.luz.intensity = 26*fuerza; this.luzT = .03; }
  paso(dt, dtReal, viento) { this.trozos.paso(dt); this.astillas.paso(dt); this.vidrios.paso(dt); this.vainas.paso(dt); this.cartuchos.paso(dt); this.polvo.paso(dt, viento); this.llama.paso(dt, viento); this.arder(dt); this.gotas.paso(dt, viento); this.chispa.paso(dt); if (this.luzT > 0 && (this.luzT -= dtReal) <= 0) this.luz.intensity = 0; }
  bola(p, n, W) { const k = Math.cbrt(W), N = v4.copy(n).multiplyScalar(.6).add(UP).normalize().clone(); for (let i = 0; i < 16+k*10; i++) { const c = Math.random(); this.llama.soltar({ p, v: this.cono(N, 1.1, (5+k*7)*azar(.2,1)), tam: .35*k, crece: k*azar(1.2,2.4), vida: azar(.18,.5)*(.8+k*.35), a: .5, cruda: true, col: c < .25 ? [3.4,1.9,.7] : c < .7 ? [2.3,.72,.10] : [1.1,.22,.02], freno: 5, g: -1.2 }); }
    for (let i = 0; i < 12+k*9; i++) { const g = azar(.10,.30); this.polvo.soltar({ p, v: this.cono(N, .9, (3+k*4)*azar(.2,1)), tam: .5*k, crece: k*azar(1.6,3.4), vida: azar(2,4.5)*(.7+k*.3), a: .62, col: [g*1.1,g,g*.92], freno: 2.4, g: -.7 }); }
    this.chispear(p, N, 26+k*18|0, 16+k*12); this.luz.position.copy(p).addScaledVector(UP, .5); this.luz.distance = 14+k*22; this.luz.intensity = 95*k*k; this.luzT = .11; }
  fuego(o) { this.fuegos.push(Object.assign({ t: 0, vida: 40, i: 1, c: 0 }, o)); if (this.fuegos.length > 9) this.fuegos.shift(); }
  arder(dt) { if (!dt) return; for (const f of this.fuegos) { f.t += dt; const e = Math.min(1, f.t/3)*Math.min(1, (f.vida-f.t)/8)*f.i; f.c += dt*38*Math.max(0, e); while (f.c > 1) { f.c--; const p = f.pos(); if (!p) { f.vida = 0; break; } v4.set(p.x+azar(-1,1)*f.r, p.y+azar(-.1,.2), p.z+azar(-1,1)*f.r); const c = Math.random(); this.llama.soltar({ p: v4, v: { x: azar(-.3,.3), y: azar(1.2,2.8), z: azar(-.3,.3) }, tam: .8*f.r, crece: f.r*azar(.3,1.1), vida: azar(.4,.95), a: .6, cruda: true, col: c < .35 ? [3.2,1.7,.5] : [2.2,.62,.07], freno: .8, g: -1.5 }); if (Math.random() < .24) this.polvo.soltar({ p: v4.setY(v4.y+.7), v: { x: azar(-.3,.3), y: azar(1.6,2.8), z: azar(-.3,.3) }, tam: .6*f.r, crece: azar(1.5,3.2), vida: azar(3,5.5), a: .55, col: [.10,.09,.09], freno: .5, g: -.35 }); } } this.fuegos = this.fuegos.filter(f => f.t < f.vida); }
  vaciar() { this.fuegos = []; for (const n of [this.llama, this.polvo, this.gotas]) { for (const d of n.P) d.vida = 0; for (let i = 1; i < n.B.length; i += 4) n.B[i] = 0; } for (const k of ['trozos','astillas','vidrios','vainas','cartuchos']) this[k].vaciar(); }
}
