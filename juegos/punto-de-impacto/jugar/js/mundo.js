// Escena: cielo fotográfico, luz, terreno, bosque lejano y pasto.
import * as T from 'three';
import { UltraHDRLoader } from '../vendor/UltraHDRLoader.js';

export const azar = (a = 1, b) => b === undefined ? Math.random()*a : a + Math.random()*(b-a);
// follaje de dos caras sin invertir la normal (si no, la mitad queda negra)
export const sinVuelta = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(normalize(vNormal)*.8+(viewMatrix*vec4(0.,1.,0.,0.)).xyz*.45); vec3 nonPerturbedNormal = normal;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb*vec3(.34,.30,.16);'); }; // luz que atraviesa la hoja
const suave = (a, b, x) => { x = Math.min(1, Math.max(0, (x-a)/(b-a))); return x*x*(3-2*x); };
export const tex = {};
const lista = ['corteza','corteza_n','madera','culata','ladrillo','ladrillo_b','pasto','pasto_n','tierra','tierra_n','ripio','hormigon','hormigon_n','metal','impactos_n'];
const alfa = ['hojas','humo','impactos'];

// Altura del terreno: espaldones a 48 m, talud al fondo y lomas a los lados
export function altura(x, z) {
  const ax = Math.abs(x);
  let h = 3.4*Math.exp(-(((z+50)/5.5)**2))*suave(4.5, 8, ax)*(1-suave(30, 42, ax));
  h += 9*Math.exp(-(((z+335)/16)**2))*(1-suave(40, 70, ax));
  h += .035*Math.pow(Math.max(0, ax-32), 1.25);
  h += .10*Math.sin(x*.21+1)*Math.sin(z*.13)*suave(32, 44, ax);
  return h;
}

// Las mismas cuentas en la placa de video: ruido, altura y zonas de tierra
const GL = `
  float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
  float ff(vec2 p){return nn(p)*.55+nn(p*2.3+7.)*.3+nn(p*5.1+3.)*.15;}
  float altura(vec2 p){ float ax=abs(p.x); float h=3.4*exp(-pow((p.y+50.)/5.5,2.))*smoothstep(4.5,8.,ax)*(1.-smoothstep(30.,42.,ax)); h+=9.*exp(-pow((p.y+335.)/16.,2.))*(1.-smoothstep(40.,70.,ax)); h+=.035*pow(max(0.,ax-32.),1.25); h+=.10*sin(p.x*.21+1.)*sin(p.y*.13)*smoothstep(32.,44.,ax); return h; }
  vec2 zonas(vec2 vP){ float m2=ff(vP*.35+20.); float ber=exp(-pow((vP.y+50.)/5.,2.))*smoothstep(4.5,8.,abs(vP.x))*(1.-smoothstep(28.,38.,abs(vP.x))); float fon=exp(-pow((vP.y+335.)/14.,2.))*(1.-smoothstep(35.,60.,abs(vP.x)));
    float zona=(1.-smoothstep(9.,14.5,abs(vP.x)))*smoothstep(-26.,-17.,vP.y)*(1.-smoothstep(-6.,-1.5,vP.y))*.62; { vec2 pl=smoothstep(vec2(13.,-41.),vec2(17.,-35.),vP)*(1.-smoothstep(vec2(29.,-11.),vec2(33.,-5.),vP)); zona=max(zona,pl.x*pl.y*.74); }
    float senda=1.-smoothstep(.5,1.5,abs(vP.x+sin(vP.y*.06)*.5)); senda*=smoothstep(-300.,-280.,vP.y)*.8; float r=(m2-.5)*1.1+(ff(vP*1.7)-.5)*.6; float kt=smoothstep(.35,.62,max(max(ber*.9,fon*1.1),max(zona,senda))+r*.8);
    float linea=(1.-smoothstep(5.,6.,abs(vP.x)))*(1.-smoothstep(1.6,2.3,abs(vP.y-.4))); return vec2(kt,smoothstep(.4,.6,linea+r*.35)); }`;
export async function cargar(avance) {
  const l = new T.TextureLoader(), total = lista.length + alfa.length + 2; let n = 0; const ya = () => avance(++n/total);
  const una = (k, ext) => l.loadAsync(`assets/${k}.${ext}`).then(t => { t.anisotropy = 16; t.wrapS = t.wrapT = T.RepeatWrapping; if (!/_n$|_b$/.test(k)) t.colorSpace = T.SRGBColorSpace; tex[k] = t; ya(); });
  const cielo = l.loadAsync('assets/cielo.jpg').then(t => { t.mapping = T.EquirectangularReflectionMapping; t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter; tex.cielo = t; ya(); });
  const env = new UltraHDRLoader().setDataType(T.HalfFloatType).loadAsync('assets/cielo_env.jpg').then(t => { t.mapping = T.EquirectangularReflectionMapping; tex.env = t; ya(); }).catch(() => ya());
  await Promise.all([...lista.map(k => una(k, 'jpg')), ...alfa.map(k => una(k, 'webp')), cielo, env]);
}

export function crearMundo(escena, render, alta) {
  escena.background = tex.cielo; escena.backgroundIntensity = 1.0;
  const pm = new T.PMREMGenerator(render); escena.environment = pm.fromEquirectangular(tex.env || tex.cielo).texture; pm.dispose(); if (tex.env) tex.env.dispose();
  escena.environmentIntensity = tex.env ? .82 : 1.1;
  escena.fog = new T.Fog(0x767b74, 60, 520);
  const sol = new T.DirectionalLight(0xffdcae, 3.7); sol.position.set(.81, .46, .52).multiplyScalar(60);
  sol.castShadow = true; sol.shadow.mapSize.set(alta ? 4096 : 2048, alta ? 4096 : 2048); const c = sol.shadow.camera; c.left = -26; c.right = 26; c.top = 24; c.bottom = -18; c.near = 1; c.far = 150; sol.shadow.bias = -.0004; sol.shadow.normalBias = .025;
  escena.add(sol, sol.target);

  // Terreno con más detalle cerca
  const nx = 110, nz = 190, pos = [], uv = [], idx = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const u = i/nx*2-1, x = Math.sign(u)*Math.pow(Math.abs(u), 2)*420, w = j/nz, z = w < .12 ? 90-(w/.12)*80 : 10 - Math.pow((w-.12)/.88, 1.7)*760;
    pos.push(x, altura(x, z), z); uv.push(x, z); }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j*(nx+1)+i, b = a+nx+1; idx.push(a, a+1, b, b, a+1, b+1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const mt = new T.MeshStandardMaterial({ map: tex.pasto, roughness: 1, envMapIntensity: .75 });
  mt.onBeforeCompile = s => {
    Object.assign(s.uniforms, { tT: { value: tex.tierra }, tR: { value: tex.ripio }, nP: { value: tex.pasto_n }, nT: { value: tex.tierra_n } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vP; uniform sampler2D tT,tR,nP,nT; vec2 zz; float hum;' + GL)
    .replace('#include <map_fragment>', `
      zz=zonas(vP); float m1=ff(vP*.09), m2=ff(vP*.35+20.), m3=ff(vP*2.6+5.); vec2 vQ=vec2(vP.x*.83-vP.y*.55,vP.x*.55+vP.y*.83);
      vec3 pasto=mix(texture2D(map,vP*.40).rgb,texture2D(map,vQ*.137+.3).rgb,.38+.2*m2); float lum=dot(pasto,vec3(.3,.6,.1));
      pasto=mix(vec3(lum),pasto,.80)*mix(vec3(1.25,2.15,.80),vec3(2.15,2.25,1.0),smoothstep(.3,.7,m1))*(.75+.75*m2);
      vec3 tie=mix(texture2D(tT,vP*.21).rgb,texture2D(tT,vQ*.083+.4).rgb,.45); tie=mix(vec3(dot(tie,vec3(.33))),tie,.85)*vec3(1.05,.98,.90)*(.70+.55*m3); vec3 rip=texture2D(tR,vP*.55).rgb*(.8+.4*m3);
      float borde=clamp(zz.x+(lum*7.-.45)*-.35*(1.-abs(zz.x*2.-1.)),0.,1.); vec3 cc=mix(pasto,tie,borde); cc=mix(cc,rip,max(zz.y,smoothstep(.60,.72,ff(vP*.8+40.))*borde*.75)); hum=smoothstep(.55,.75,ff(vP*.16+60.))*borde; cc*=1.-hum*.42; diffuseColor.rgb*=cc;`)
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(.96,.62,hum);')
    .replace('#include <normal_fragment_maps>', `{ vec3 a=texture2D(nP,vP*.40).xyz*2.-1., b=texture2D(nT,vP*.21).xyz*2.-1.; vec3 t=mix(a,b,zz.x); t.xy*=1.5*(1.-smoothstep(20.,90.,vViewPosition.z)); normal=normalize((viewMatrix*vec4(1.,0.,0.,0.)).xyz*t.x+(viewMatrix*vec4(0.,0.,1.,0.)).xyz*t.y+normal*t.z); }`); };
  const suelo = new T.Mesh(g, mt); suelo.receiveShadow = true; escena.add(suelo);

  // Bosque: árboles con ramas y follaje reales, dibujados por instancias
  const q = new T.Object3D(), col = new T.Color(), bosque = [], V3 = (x, y, z) => new T.Vector3(x, y, z);
  const mc = new T.MeshStandardMaterial({ map: tex.corteza, normalMap: tex.corteza_n, roughness: 1, color: 0x9a8c7c }); mc.onBeforeCompile = z => { z.fragmentShader = z.fragmentShader.replace('#include <color_fragment>', ''); };
  const mh = new T.MeshStandardMaterial({ map: tex.hojas, alphaTest: .38, side: T.DoubleSide, roughness: .8, envMapIntensity: .7 }); mh.onBeforeCompile = sinVuelta;
  const variante = k => { const P = [], N = [], U = [], I = [], qq = new T.Quaternion(), ancho = [.30,.22,.36][k], base = [.26,.16,.34][k]; const tubo = (a, b, r0, r1, n, rep) => { const d = b.clone().sub(a), L = d.length(); qq.setFromUnitVectors(V3(0,1,0), d.normalize()); const o = P.length/3; for (let j = 0; j < 2; j++) for (let i = 0; i <= n; i++) { const t = i/n*6.2832, v = V3(Math.cos(t), 0, Math.sin(t)).applyQuaternion(qq); N.push(v.x, v.y, v.z); v.multiplyScalar(j ? r1 : r0).add(j ? b : a); P.push(v.x, v.y, v.z); U.push(i/n*2, j*rep); } for (let i = 0; i < n; i++) I.push(o+i, o+i+n+1, o+i+1, o+i+1, o+i+n+1, o+i+n+2); };
    tubo(V3(0,0,0), V3(0,.05,0), .032, .020, 8, .5); tubo(V3(0,.05,0), V3(.004,.55,.003), .020, .011, 8, 4); tubo(V3(.004,.55,.003), V3(0,.95,0), .011, .003, 6, 3); const ram = []; for (let i = 0; i < 9; i++) { const y = base+.62*i/9, a = i*2.4+k, L = ancho*(1-.62*i/9)*azar(.8,1.15), o = V3(0,y,0), e = V3(Math.cos(a)*L, y+L*azar(.35,.75), Math.sin(a)*L); tubo(o, e, .0075*(1.2-i*.08), .002, 4, 2); ram.push([o, e, L]); } const nI = I.length, ctr = V3(0,base+.34,0);
    const hoja = (p, d, t) => { const A = Math.random() < .5, [u0,v0,u1,v1] = A ? [.086,.05,.407,.5] : [.034,.593,.466,.931], w = t*(u1-u0)/(v1-v0), l = V3(azar(-1,1),azar(-.4,.4),azar(-1,1)).cross(d).normalize(), b = P.length/3; for (const [i, j] of [[-.5,0],[.5,0],[.5,1],[-.5,1]]) { const v = p.clone().addScaledVector(l, i*w).addScaledVector(d, j*t); P.push(v.x,v.y,v.z); const n = v.sub(ctr).normalize(); n.y += .3; n.normalize(); N.push(n.x,n.y,n.z); U.push(u0+(u1-u0)*(i+.5), 1-(v1-(v1-v0)*j)); } I.push(b,b+1,b+2,b,b+2,b+3); };
    for (const [o, e, L] of ram) for (let i = 0; i < 8; i++) { const d = e.clone().sub(o).normalize(); hoja(o.clone().lerp(e, azar(.3,1.02)), V3(d.x+azar(-.8,.8), d.y+azar(-.5,.7), d.z+azar(-.8,.8)).normalize(), azar(.13,.23)); } for (let i = 0; i < 9; i++) hoja(V3(0,azar(.80,.90),0), V3(azar(-.7,.7),1,azar(-.7,.7)).normalize(), azar(.12,.18));
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P,3)); g.setAttribute('normal', new T.Float32BufferAttribute(N,3)); g.setAttribute('uv', new T.Float32BufferAttribute(U,2)); g.setIndex(I); g.addGroup(0, nI, 0); g.addGroup(nI, I.length-nI, 1); return g; };
  for (let k = 0; k < 3; k++) { const n = alta ? 130 : 105, im = new T.InstancedMesh(variante(k), [mc, mh], n);
    for (let i = 0; i < n; i++) { let x, z; if (i < 18) { x = azar(-90, 90); z = azar(-352, -400); } else { const s = Math.random() < .5 ? -1 : 1; z = 20 - Math.pow(Math.random(), .8)*370; x = s*((s > 0 && z > -48 ? 37 : 28) + Math.pow(Math.random(), 1.5)*72); }
      const h = azar(8, 15); q.position.set(x, altura(x, z)-.25, z); q.rotation.y = azar(6.28); q.scale.set(h*.85, h, h*.85); q.updateMatrix(); im.setMatrixAt(i, q.matrix); bosque.push({ im, i, x, y: altura(x, z), z, h, rot: q.rotation.y, r: h*.017 });
      const o = Math.random(), v = azar(.75, 1.15); im.setColorAt(i, o < .20 ? col.setRGB(.95*v, .50*v, .20*v) : o < .45 ? col.setRGB(.78*v, .62*v, .30*v) : col.setRGB(.50*v, .53*v, .30*v)); }
    im.castShadow = alta; im.receiveShadow = false; im.frustumCulled = false; escena.add(im); }

  // Hojas caídas y piedras sueltas
  { const g = new T.PlaneGeometry(1, 1); g.rotateX(-Math.PI/2); const u = g.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, .20+u.getX(i)*.09, .60+u.getY(i)*.09); const n = alta ? 2600 : 1500, m = new T.MeshStandardMaterial({ map: tex.hojas, alphaTest: .4, side: T.DoubleSide, roughness: .9 }), im = new T.InstancedMesh(g, m, n); for (let i = 0; i < n; i++) { const a = Math.random() < .6, x = a ? azar(-16,-2) : azar(-24,32), z = a ? azar(-29,-12) : azar(-42,4); q.position.set(x, altura(x,z)+.012, z); q.rotation.set(azar(-.35,.35), azar(6.28), azar(-.35,.35)); q.scale.setScalar(azar(.05,.13)); q.updateMatrix(); im.setMatrixAt(i, q.matrix); const o = azar(.35,1); im.setColorAt(i, col.setRGB(1.1*o, .55*o, .20*o)); } im.receiveShadow = true; im.frustumCulled = false; escena.add(im); }
  { const g = new T.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1+.20*Math.sin(x*5+1)*Math.cos(z*4)+.12*Math.sin(y*9); p.setXYZ(i, x*k, y*k*.6, z*k*.85); } g.computeVertexNormals(); const n = alta ? 1300 : 800, im = new T.InstancedMesh(g, new T.MeshStandardMaterial({ map: tex.ripio, roughness: .95 }), n); for (let i = 0; i < n; i++) { const x = azar(-24,32), z = azar(-44,4), s = Math.pow(Math.random(), 5)*.13+.010; q.position.set(x, altura(x,z)+s*.15, z); q.rotation.set(azar(-.3,.3), azar(6.28), azar(-.3,.3)); q.scale.setScalar(s); q.updateMatrix(); im.setMatrixAt(i, q.matrix); im.setColorAt(i, col.setScalar(azar(.7,1.5))); } im.castShadow = im.receiveShadow = true; im.frustumCulled = false; escena.add(im); }

  // Matas de pasto
  const P = [], N = [], C = [], I = [];
  for (let b = 0; b < 8; b++) { const a = azar(6.28), r = azar(.0, .11), x = Math.cos(a)*r, z = Math.sin(a)*r, h = azar(.07, .2), w = azar(.004, .008), d = azar(6.28), inc = azar(.02, .11), cx = Math.cos(d), cz = Math.sin(d), o = P.length/3;
    for (const [t, e] of [[0,1],[.5,.8],[1,0]]) { const y = h*t, k = inc*t*t; const px = x+cz*0+Math.cos(a)*k, pz = z+Math.sin(a)*k; if (e) { P.push(px-cx*w*e, y, pz-cz*w*e, px+cx*w*e, y, pz+cz*w*e); N.push(0,1,0, 0,1,0); const s = .35+t*.6; C.push(s,s,s*.8, s,s,s*.8); } else { P.push(px, y, pz); N.push(0,1,0); C.push(1.15,1.08,.8); } }
    I.push(o,o+1,o+2, o+2,o+1,o+3, o+2,o+3,o+4); }
  const gp = new T.BufferGeometry(); gp.setAttribute('position', new T.Float32BufferAttribute(P,3)); gp.setAttribute('normal', new T.Float32BufferAttribute(N,3)); gp.setAttribute('color', new T.Float32BufferAttribute(C,3)); gp.setIndex(I);
  const reloj = { value: 0 }, foco = { value: new T.Vector2() }, capas = [];
  const capa = (n, R, esc) => { const mp = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .8, envMapIntensity: .65 }); mp.onBeforeCompile = s => { sinVuelta(s); s.uniforms.uT = reloj; s.uniforms.uF = foco; s.uniforms.uR = { value: R }; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uT; uniform vec2 uF; uniform float uR;` + GL)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 ip=instanceMatrix[3].xyz; float R=uR; vec2 c=mod(ip.xz-uF+R,2.*R)-R+uF; vec2 zk=zonas(c); float dd=length(c-uF); float viv=(1.-smoothstep(R*.72,R,dd))*(1.-zk.y)*mix(1.,step(.86,hh(floor(c*7.)))*.75,zk.x)*(.55+.75*ff(c*.35+20.));
        vec3 wp=(instanceMatrix*vec4(transformed*viv,0.)).xyz; float vi=sin(uT*1.7+c.x*.6+c.y*.4)*.5+sin(uT*3.1+c.x*1.7)*.25; wp.x+=vi*wp.y*wp.y*1.3; wp+=vec3(c.x,altura(c),c.y); if(viv<.05) wp.y-=5.;
        float seco=smoothstep(.3,.7,ff(c*.09)); vColor.rgb*=mix(vec3(.75,1.05,.55),vec3(1.5,1.12,.60),seco);`)
      .replace('#include <project_vertex>', 'vec4 mvPosition=viewMatrix*vec4(wp,1.); gl_Position=projectionMatrix*mvPosition;').replace('#include <worldpos_vertex>', 'vec4 worldPosition=vec4(wp,1.);'); };
    const m = new T.InstancedMesh(gp, mp, n); for (let i = 0; i < n; i++) { q.position.set(azar(-R, R), 0, azar(-R, R)); q.rotation.set(0, azar(6.28), 0); const s = azar(.65, 1.45)*esc; q.scale.set(s, s*azar(.6, 1.25), s); q.updateMatrix(); m.setMatrixAt(i, q.matrix); const o = Math.random(); m.setColorAt(i, col.setRGB(.15+o*.15, .16+o*.13, .05+o*.05)); } m.receiveShadow = true; m.frustumCulled = false; escena.add(m); capas.push(m); };
  capa(alta ? 9500 : 5200, 8, 1); capa(alta ? 9000 : 4600, 26, 1.7);
  return { bosque, sol, reloj, foco, suelo };
}
