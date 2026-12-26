import * as T from 'three';
import {GLTFLoader} from './lib/loaders/GLTFLoader.js';
import {t,traducir,detectar,idioma} from './textos.js';
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
let rnd=Math.random;const R=(a=1,b)=>b===undefined?rnd()*a:a+rnd()*(b-a);
const seeded=n=>()=>{n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const freeRnd=f=>{const o=rnd;rnd=Math.random;const v=f();rnd=o;return v};
/* ---------- partida guardada ---------- */
let save={coins:0,up:{boots:0,pack:0,clock:0,gloves:0},seen:{},used:{},runs:0,best:0,tool:{trineo:0,soga:0,salva:0},beach:'bahia',beaches:{bahia:1},house:{},enc:null,encN:0,daily:null,tut:0,id:'',apodo:'',aj:{cal:'auto',mus:.7,fx:1,vib:1,leng:''}};
Object.assign(save,{piez:{},ult:'',rep:'',niv:1,mal:0,ropa:{amarillo:1},traje:'amarillo',tot:-1,reg:{dia:0,n:0}});try{const s=JSON.parse(localStorage.getItem('bajamar1'));if(s)save={...save,...s,up:{...save.up,...s.up},tool:{...save.tool,...s.tool},beaches:{...save.beaches,...s.beaches},aj:{...save.aj,...s.aj},tut:s.tut??(s.runs>2?1:0)}}catch(e){}
const store=()=>{try{localStorage.setItem('bajamar1',JSON.stringify(save))}catch(e){}};
/* ---------- ruido ---------- */
const hs=(x,y)=>{let n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return mix(mix(hs(i,j),hs(i+1,j),f),mix(hs(i,j+1),hs(i+1,j+1),f),g)};
const fbm=(x,y,o=4)=>{let s=0,a=.5;while(o--){s+=a*vn(x,y);x=x*2.03+17;y=y*2.03+9;a*=.5}return s};
/* ---------- render ---------- */
const ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
document.body.prepend(ren.domElement);
/* calidad: pixeles, sombras y cantidad de adornos */
const CAL={baja:[.85,0,.3],media:[1.25,1024,.65],alta:[2,2048,1],auto:[1.75,1024,1]};let DENS=1;
let PR=Math.min(devicePixelRatio||1,CAL[save.aj.cal]?.[0]||1.75);ren.setPixelRatio(PR);
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.3,900);
const FOG=new T.Color(0xc79f86);scene.fog=new T.FogExp2(FOG,.0046);scene.fog.color=FOG;
const sunDir=new T.Vector3(.32,.27,-1).normalize();
const C3=h=>new T.Color(h);
const skU={s:{value:sunDir},t:{value:0},f:{value:FOG},z:{value:C3(0)},h:{value:C3(0)},g:{value:C3(0)},g2:{value:C3(0)},cd:{value:C3(0)},cl:{value:C3(0)},sc:{value:C3(0)},cv:{value:.42},st:{value:0},fl:{value:0}};
const skyMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:skU,
vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 d;uniform vec3 s,f,z,h,g,g2,cd,cl,sc;uniform float t,cv,st,fl;
float H(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(H(i),H(i+vec2(1,0)),q.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),q.x),q.y);}
float b(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+7.;a*=.5;}return v;}
void main(){vec3 r=normalize(d);float y=max(r.y,0.),m=max(dot(r,s),0.);
vec3 c=mix(h,z,pow(y,.45));c+=g*pow(m,6.)+g2*pow(m,60.);
vec2 q=r.xz/(y+.12);float k=b(q*.75+t*.012),e=b(q*.75+s.xz*.18+t*.012);
float a=smoothstep(cv,cv+.3,k)*smoothstep(.02,.2,y);
if(st>0.){vec2 w=vec2(atan(r.x,r.z)*90.,r.y*120.);float v=H(floor(w));c+=st*step(.985,v)*smoothstep(.3,.05,length(fract(w)-.5))*(.75+.25*sin(t*2.+v*90.))*(1.-a);}
vec3 C=mix(cd,cl,clamp((k-e)*3.+.35+pow(m,4.)*.5,0.,1.));C+=vec3(.7,.8,1.)*fl*smoothstep(.35,.7,k);
c=mix(c,C,a*.85);c+=sc*smoothstep(.9988,.9994,m)*(1.-a);c+=vec3(.25,.3,.4)*fl;
c=mix(f,c,smoothstep(0.,.16,r.y));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
const sky=new T.Mesh(new T.SphereGeometry(700,32,20),skyMat);scene.add(sky);
const pm=new T.PMREMGenerator(ren),envS=new T.Scene();envS.add(new T.Mesh(sky.geometry,skyMat));let envRT=null;const amb={value:C3(0xffffff)},fogD={value:.0036};
const sun=new T.DirectionalLight(0xffd0a0,3.1);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:5,far:150});sun.shadow.bias=-.0008;sun.shadow.normalBias=.06;
const hemi=new T.HemisphereLight(0xbfdbe6,0x6b5038,1.15);scene.add(sun,sun.target,hemi);
const fill=new T.DirectionalLight(0xbfe0ea,.75);fill.position.set(-.4,.7,1);scene.add(fill);
/* linterna de la marea de noche */
const lamp=new T.SpotLight(0xffe2b0,0,60,.62,.55,1.1);scene.add(lamp,lamp.target);
/* ambientes: cada marea cambia cielo, luz y niebla */
const AMB={
 bodega:{z:[.004,.01,.014],h:[.02,.035,.04],g:[.02,.03,.03],g2:[.05,.05,.05],cd:[.01,.01,.01],cl:[.05,.06,.07],sc:[0,0,0],cv:.5,fog:0x04090b,fd:.009,sun:0x9dbbe6,si:.35,hi:.55,fi:.2,ex:1.2,am:[.2,.27,.3],y:.8,lamp:120},
 sol:{z:[.07,.2,.29],h:[.62,.56,.52],g:[.55,.29,.11],g2:[1.1,.82,.5],cd:[.16,.2,.25],cl:[1,.72,.5],sc:[9,6,3.4],cv:.42,fog:0xc79f86,fd:.0046,sun:0xffd0a0,si:3.1,hi:1.15,fi:.75,ex:1.05,am:[1,1,1],y:.27},
 frio:{z:[.08,.24,.42],h:[.66,.74,.8],g:[.4,.34,.25],g2:[1,.9,.75],cd:[.3,.38,.46],cl:[.95,.95,.98],sc:[9,8,6.6],cv:.46,fog:0xaebfca,fd:.0044,sun:0xfff0dc,si:2.7,hi:1.3,fi:.7,ex:.95,am:[.95,1,1.06],y:.3},
 noche:{z:[.004,.01,.03],h:[.025,.045,.075],g:[.03,.045,.07],g2:[.12,.15,.2],cd:[.008,.012,.02],cl:[.09,.12,.17],sc:[3,3.2,3.6],cv:.5,st:1,fog:0x15222e,fd:.0062,sun:0x9dbbe6,si:1,hi:.46,fi:.24,ex:1.15,am:[.2,.27,.36],y:.42,lamp:95},
 niebla:{z:[.5,.53,.55],h:[.6,.6,.59],g:[.16,.13,.1],g2:[.2,.16,.12],cd:[.42,.45,.47],cl:[.7,.7,.69],sc:[1.2,1.1,1],cv:.4,fog:0xa9aca9,fd:.0165,sun:0xfff1df,si:1.1,hi:1.6,fi:.8,ex:.95,am:[.85,.88,.9],y:.4,wf:.0125},
 tormenta:{z:[.03,.045,.06],h:[.16,.19,.21],g:[.05,.05,.05],g2:[.04,.04,.04],cd:[.025,.032,.042],cl:[.2,.23,.26],sc:[0,0,0],cv:.22,fog:0x4d5a62,fd:.0066,sun:0xa8bdd0,si:.9,hi:.85,fi:.45,ex:1.1,am:[.5,.56,.62],y:.6},
 corta:{z:[.1,.09,.22],h:[.75,.3,.15],g:[.9,.3,.05],g2:[1.5,.7,.25],cd:[.22,.09,.14],cl:[1.2,.42,.2],sc:[10,4,1.2],cv:.44,fog:0xb4654a,fd:.0048,sun:0xff9a5a,si:3.2,hi:.85,fi:.6,ex:1.05,am:[1,.78,.7],y:.17}};
let A0=AMB.sol;
function setAmb(k){const a=A0=AMB[k];for(const u of['z','h','g','g2','cd','cl','sc'])skU[u].value.setRGB(...a[u]);skU.cv.value=a.cv;skU.st.value=a.st||0;FOG.set(a.fog);scene.fog.density=a.fd;fogD.value=a.wf||a.fd*.78;sun.color.set(a.sun);sun.intensity=a.si;hemi.intensity=a.hi;fill.intensity=a.fi;ren.toneMappingExposure=a.ex;amb.value.setRGB(...a.am);sunDir.set(.32,a.y,-1).normalize();lamp.intensity=a.lamp||0;const o=envRT;envRT=pm.fromScene(envS,0,.1,900);scene.environment=envRT.texture;o?.dispose()}
setAmb('sol');
/* ---------- texturas ---------- */
const tex=(w,fn,srgb)=>{const c=document.createElement('canvas');c.width=c.height=w;const g=c.getContext('2d'),d=g.createImageData(w,w);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const v=fn(x,y),i=(y*w+x)*4;d.data[i]=v[0];d.data[i+1]=v[1];d.data[i+2]=v[2];d.data[i+3]=255}g.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
const normal=(w,H,k)=>{const a=new Float32Array(w*w);for(let y=0;y<w;y++)for(let x=0;x<w;x++)a[y*w+x]=H(x/w,y/w);const m=w-1;return tex(w,(x,y)=>{const dx=(a[y*w+(x-1&m)]-a[y*w+(x+1&m)])*k,dy=(a[(y+1&m)*w+x]-a[(y-1&m)*w+x])*k,l=1/Math.hypot(dx,dy,1);return[(dx*l*.5+.5)*255,(dy*l*.5+.5)*255,(l*.5+.5)*255]})};
const tn=(u,v,f)=>{const i=Math.floor(u*=f),j=Math.floor(v*=f);let a=u-i,b=v-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const h=(p,q)=>hs((p%f+f)%f+f*3.1,(q%f+f)%f+f*1.7);return mix(mix(h(i,j),h(i+1,j),a),mix(h(i,j+1),h(i+1,j+1),a),b)};
const P2=Math.PI*2;
const sandN=normal(512,(u,v)=>{const w=tn(u,v,4)*.9+tn(u,v,9)*.35;const r=Math.sin((v*11+w)*P2)*.5+.5;return Math.pow(r,1.5)*(.45+.55*tn(u,v,5))+tn(u,v,64)*.12+tn(u,v,128)*.1},4.2);
const sandC=tex(256,(x,y)=>{const u=x/256,v=y/256,g=.78+.16*tn(u,v,6)+.12*tn(u,v,128)-(tn(u,v,90)>.9?.22:0);return[255*g,250*g,243*g]},1);
const rockN=normal(256,(u,v)=>tn(u,v,5)+.6*tn(u,v,11)+.4*tn(u,v,24)+.25*tn(u,v,60),5);
const grain=tex(256,(x,y)=>{const u=x/256,v=y/256,g=.62+.3*tn(u,v*.0+v,7)+.2*tn(u,v,40)*tn(u,v,90);return[255*Math.min(1,g),255*Math.min(1,g),255*Math.min(1,g)]},1);
/* ---------- materiales ---------- */
const mMat=new T.MeshStandardMaterial({vertexColors:true,map:grain,normalMap:rockN,normalScale:new T.Vector2(.55,.55),roughness:.58,envMapIntensity:.8});
const mGold=new T.MeshStandardMaterial({vertexColors:true,metalness:1,roughness:.24,envMapIntensity:1.7});
const mWood=new T.MeshStandardMaterial({vertexColors:true,map:grain,normalMap:rockN,roughness:.62,side:T.DoubleSide,envMapIntensity:.8});
const mRock=new T.MeshStandardMaterial({vertexColors:true,map:grain,normalMap:rockN,normalScale:new T.Vector2(1.5,1.5),roughness:.5,envMapIntensity:.8});
const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1,sy,sz)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(s,sy??s,sz??s));
/* une piezas [geom,matriz,color] en una sola malla */
function bake(parts){let n=0;const L=parts.map(([g,m,c])=>{g=g.index?g.toNonIndexed():g.clone();if(m)g.applyMatrix4(m);n+=g.attributes.position.count;return[g,c]});
 const p=new Float32Array(n*3),q=new Float32Array(n*3),u=new Float32Array(n*2),k=new Float32Array(n*3);let o=0;const C=new T.Color();
 for(const[g,c]of L){const l=g.attributes.position.count;p.set(g.attributes.position.array,o*3);q.set(g.attributes.normal.array,o*3);if(g.attributes.uv)u.set(g.attributes.uv.array,o*2);
  if(g.attributes.color)k.set(g.attributes.color.array,o*3);else{C.set(c??0xffffff);for(let i=0;i<l;i++){k[(o+i)*3]=C.r;k[(o+i)*3+1]=C.g;k[(o+i)*3+2]=C.b}}o+=l;g.dispose()}
 const b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(p,3));b.setAttribute('normal',new T.BufferAttribute(q,3));b.setAttribute('uv',new T.BufferAttribute(u,2));b.setAttribute('color',new T.BufferAttribute(k,3));return b}
const mesh=(g,m,sh=1)=>{const o=new T.Mesh(g,m);o.castShadow=!!sh;o.receiveShadow=true;return o};
const box=(x,y,z)=>new T.BoxGeometry(x,y,z),cyl=(a,b,h,s=14,o)=>new T.CylinderGeometry(a,b,h,s,1,!!o),sph=(r,a=18,b=12)=>new T.SphereGeometry(r,a,b),tor=(r,t,a=P2)=>new T.TorusGeometry(r,t,8,28,a),lathe=(pts,s=22)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),s),caps=(r,h)=>new T.CapsuleGeometry(r,h,5,12);
const tube=(pts,r,s=16)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),s,r,6);
/* ---------- terreno ---------- */
const FAR=-235,HALF=53;let sx=0,flats=[];
let plats=[],cajas=[],FY=null,agua=0;
const pud=(x,z)=>FY!==null?(agua>.25?1:0):z>-10?0:ss(.565,.63,fbm(x*.034+sx,z*.034+sx,3)*1.12)*ss(-10,-20,z);
const gy=(x,z)=>{if(FY!==null)return FY;const p=pud(x,z),b=z>0?5.2*ss(0,18,z)+z*.02:z*.034,d=(fbm(x*.055+sx,z*.05,3)-.45)*2.4*ss(8,-14,z);let h=b+mix(d,-.42,p);for(const f of flats)h=mix(f.y,h,ss(f.r,f.r+7,Math.hypot(x-f.x,z-f.z)));for(const q of plats){const a=x-q.x,c=z-q.z;if(a*a+c*c<q.r*q.r&&q.y>h)h=q.y}return h};
const PL=()=>PLAYAS[S.playa];
const sandMat=new T.MeshStandardMaterial({map:sandC,normalMap:sandN,normalScale:new T.Vector2(1,1),roughness:.6,envMapIntensity:1.05,color:0xffffff,vertexColors:true});
const uT={value:0};
sandMat.onBeforeCompile=s=>{s.uniforms.uT=uT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float wet;varying float vW;varying vec2 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=wet;vP=position.xz;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vW;varying vec2 vP;uniform float uT;')
 .replace('#include <map_fragment>','#include <map_fragment>\nfloat W=smoothstep(.35,.6,vW);diffuseColor.rgb*=mix(vec3(1.),vec3(.2,.27,.28),W)*mix(1.,.68,smoothstep(.02,.4,vW));')
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(mix(roughnessFactor,.3,smoothstep(0.,.35,vW)),.045,W);')
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nvec3 rp=vec3(sin(vP.x*2.1+uT*1.7+sin(vP.y*1.3))*.018,0.,cos(vP.y*2.6-uT*1.3+sin(vP.x*1.7))*.03);normal=normalize(mix(normal,normalize(nonPerturbedNormal+(viewMatrix*vec4(rp,0.)).xyz),W*.97));')};
const NX=96,NZ=250,land=new T.Mesh(new T.PlaneGeometry(170,424,NX,NZ).rotateX(-Math.PI/2).translate(0,0,-143),sandMat);
land.receiveShadow=true;land.frustumCulled=false;scene.add(land);
land.geometry.setAttribute('wet',new T.BufferAttribute(new Float32Array((NX+1)*(NZ+1)),1));land.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array((NX+1)*(NZ+1)*3),3));
function shapeLand(){const g=land.geometry,p=g.attributes.position,w=g.attributes.wet,u=g.attributes.uv,c=g.attributes.color,[A,B,D]=PL().tierra.map(C3),C=new T.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,gy(x,z));w.setX(i,Math.max(pud(x,z),.3*ss(2,-12,z)*fbm(x*.08,z*.08,2)*1.6));u.setXY(i,x/7,z/7);C.copy(A).lerp(B,ss(4,-14,z)).lerp(D,ss(-90,-220,z)*.85);const k=.8+.4*fbm(x*.09+5,z*.09,2);c.setXYZ(i,C.r*k,C.g*k,C.b*k)}
 for(const k of['position','wet','uv','color'])g.attributes[k].needsUpdate=true;g.computeVertexNormals()}
/* ---------- decorado ---------- */
function rockG(r,sq=.7,sd=R(99)){const g=new T.IcosahedronGeometry(1,5),p=g.attributes.position,c=new Float32Array(p.count*3),v=new T.Vector3(),C=new T.Color();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();const a=fbm(v.x*1.7+sd,v.y*1.7+v.z*1.3+sd,4),b=Math.abs(fbm(v.z*3+sd,v.x*3+v.y*2,3)-.45);const k=r*(.62+a*.85-b*.5);p.setXYZ(i,v.x*k,v.y*k*sq,v.z*k);
  C.set(0x5b5a57).lerp(new T.Color(0x3c5233),ss(.1,-.5,v.y)*.6+(a>.52?.35:0)).multiplyScalar(.6+a*.9);if(hs(i,sd)>.93&&v.y<.4)C.set(0xcfc8b8);c.set([C.r,C.g,C.b],i*3)}
 g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();
 /* suaviza normales radiales */const n=g.attributes.normal;for(let i=0;i<n.count;i++){v.fromBufferAttribute(p,i).normalize();n.setXYZ(i,mix(n.getX(i),v.x,.45),mix(n.getY(i),v.y,.45),mix(n.getZ(i),v.z,.45))}
 const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(p.getX(i)+p.getY(i)*.6)*.35,(p.getZ(i)+p.getY(i)*.6)*.35);return g}
const WOOD=[0x5a4532,0x4a3a2c,0x6b5640,0x3f4034];
function wreckG(L=15,B=5.2,H=5.6){const a=[],prof=s=>Math.pow(Math.max(0,1-Math.pow(Math.abs(s),2.6)),.6),pt=(s,k,o=0)=>{const w=(B*prof(s)+.25)*(1+o),e=1+Math.pow(Math.abs(s),3)*.55;return[Math.sin(k*1.45)*w,(1-Math.cos(k*1.5))*H*e-.9,s*L]};
 for(let i=0;i<17;i++){const s=-.94+i*.1175,cut=R(.55,1.02);for(const d of[-1,1]){const g=d>0&&i>6&&i<11?.32:cut;a.push([tube([0,.25,.5,.75,1].map(k=>pt(s,d*k*g,.03)),.17,12),null,WOOD[i%4]])}}
 a.push([tube([-1,-.5,0,.5,1].map(s=>[0,Math.pow(Math.abs(s),5)*H*1.35-.85,s*L*1.03]),.32,24),null,0x3f3226]);
 for(const d of[-1,1])for(let r=0;r<9;r++){let s=-.96;while(s<.9){const l=R(.12,.4),e=Math.min(.96,s+l),gap=(d>0&&s>-.32&&e<.42&&r>1)||R()<.2+r*.045;if(!gap){const k0=.12+r*.097,k1=k0+.088,N=5,pos=[],uv=[];
   for(let i=0;i<N;i++){const A=mix(s,e,i/N),C=mix(s,e,(i+1)/N),q=[pt(A,d*k0),pt(C,d*k0),pt(C,d*k1),pt(A,d*k1)],ids=[0,1,2,0,2,3];for(const j of ids){pos.push(...q[j]);uv.push(q[j][2]*.12,j>1?.18+r*.1:r*.1)}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();a.push([g,null,WOOD[R(4)|0]])}s=e+.012}}
 a.push([cyl(.2,.34,9,10),M(.6,3.2,-2,.2,0,-.32),0x54412f],[cyl(.11,.13,5.5,8),M(1.4,5.4,-2.6,1.3,.5,.4),0x54412f]);
 for(let i=0;i<5;i++)a.push([box(B*1.5*prof(-.75+i*.06),.12,.75),M(0,H*.62,-L*(.8-i*.062),.02,0,R(-.05,.05)),WOOD[i%4]]);
 return bake(a)}
function whaleG(){const a=[],b=0xd8cfb8;for(let i=0;i<22;i++){const z=-11+i,s=.55*(1-Math.abs(i-8)/22);a.push([sph(s,10,8),M(0,1.1+Math.sin(i*.14)*.8,z,0,0,0,1,1,.75),b],[box(.12,s*2,.3),M(0,1.5+s*.6+Math.sin(i*.14)*.8,z),b]);
  if(i>3&&i<14){const w=2.7*Math.sin((i-2)/13*Math.PI)+.4;for(const d of[-1,1])a.push([tube([[0,1.6,z],[d*w,2.4,z+.2],[d*w*1.15,.9,z+.4],[d*w*.7,-.6,z+.5]],.13,12),null,b])}}
 a.push([sph(1.35,16,12),M(0,1.1,-13,0,0,0,1,.75,1.25),b]);for(const d of[-1,1])a.push([tube([[d*1.1,.9,-13],[d*1.2,.4,-16],[d*.25,.35,-18.5]],.24,14),null,b]);return bake(a)}
function coralG(){const a=[],c=[0xd9583c,0xe08a3a,0xb8456b,0xd9b24a][R(4)|0];const br=(x,y,z,dx,dy,dz,l,r,n)=>{const X=x+dx*l,Y=y+dy*l,Z=z+dz*l;a.push([tube([[x,y,z],[(x+X)/2+R(-.05,.05),(y+Y)/2,(z+Z)/2],[X,Y,Z]],r,3),null,c],[sph(r*1.15,6,5),M(X,Y,Z),c]);if(n)for(let i=0;i<3;i++)br(X,Y,Z,dx*.5+R(-.75,.75),Math.max(.3,dy+R(-.3,.2)),dz*.5+R(-.75,.75),l*.72,r*.74,n-1)};br(0,-.2,0,0,1,0,.55,.12,3);return bake(a)}
function anchorG(){const c=0x4a3b34;return bake([[cyl(.17,.2,3.6),M(0,1.8,0),c],[tor(.36,.09),M(0,3.9,0),c],[cyl(.1,.1,2.2),M(0,3.1,0,Math.PI/2),0x5d4a38],[tube([[-1.5,.9,0],[-.9,.1,0],[0,-.15,0],[.9,.1,0],[1.5,.9,0]],.18),null,c],[new T.ConeGeometry(.34,.8,4),M(-1.55,1.1,0,0,0,.45),c],[new T.ConeGeometry(.34,.8,4),M(1.55,1.1,0,0,0,-.45),c]])}
/* acantilados */
const cliffs=[],cliffM=[];
for(const d of[-1,1]){const g=new T.PlaneGeometry(390,46,130,18),p=g.attributes.position,c=new Float32Array(p.count*3),C=new T.Color(),u=g.attributes.uv;
 for(let i=0;i<p.count;i++){const z=p.getX(i)-160,y=p.getY(i)+9,h=Math.max(0,y),q=fbm(z*.05+d*9,h*.07,4),e=fbm(z*.16+3,h*.2+d*5,3),top=17+14*vn(z*.03+d*30,1);p.setXYZ(i,d*(56+ss(0,30,h)*9+q*17-e*5),Math.min(y,top),z*1);u.setXY(i,z*.13,y*.13);
  const wet=ss(9,4,y-z*-.0);C.set(0x86705c).lerp(new T.Color(0x9c8a74),vn(z*.1,y*.9)).lerp(new T.Color(0x2f3f33),wet*.85).multiplyScalar(.45+q*1.05);c.set([C.r,C.g,C.b],i*3)}
 if(d<0){const ix=g.index;for(let i=0;i<ix.count;i+=3){const a=ix.getX(i);ix.setX(i,ix.getX(i+1));ix.setX(i+1,a)}}
 g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();const m=new T.Mesh(g,mRock.clone());m.material.side=T.DoubleSide;m.receiveShadow=true;m.frustumCulled=false;scene.add(m);cliffs.push(m.material);cliffM.push(m)}
/* puesto en la playa */
const camp=new T.Group();{const a=[];for(let i=0;i<9;i++)a.push([box(.62,.14,5),M(-2.7+i*.67,.35,0,0,R(-.02,.02)),WOOD[i%3]]);for(const[x,y,z,s]of[[-2,.9,-1,1],[-.9,.9,-1.2,.9],[-1.5,1.85,-1.1,.85]])a.push([box(s,s,s),M(x,y,z,0,R(-.3,.3)),0x8a6a44],[box(s*1.04,.1,s*1.04),M(x,y+s*.35,z,0,0),0x5d4630]);a.push([cyl(.07,.09,6.5),M(2.6,3.2,-1.5),0x6b5640],[cyl(.42,.42,1,16),M(1.6,.9,1),0x9c4a2a]);camp.add(mesh(bake(a),mWood));
 const f=new T.PlaneGeometry(2.4,1.3,12,1);f.translate(1.2,0,0);camp.flag=new T.Mesh(f,new T.MeshStandardMaterial({color:0xff5a36,side:T.DoubleSide,roughness:.8}));camp.flag.position.set(2.65,5.7,-1.5);camp.add(camp.flag)}
camp.position.set(8,0,7);scene.add(camp);
/* ---------- hallazgos ---------- */
const G=0xffc24a,BR=0xb87a3a,GR=0x6a8f80;
const ITEMS={
 caracol:{n:'Caracol',v:10,w:1,z:0,f:()=>{const a=[];for(let i=0;i<26;i++){const t=i*.42,r=.3*Math.pow(.92,i);a.push([sph(r,10,8),M(Math.cos(t)*r*1.1,.25+i*.018,Math.sin(t)*r*1.1),i%3?0xf0c9a4:0xc97b5a])}return[a]}},
 botella:{n:'Mensaje en botella',v:25,w:1,z:0,f:()=>[[[lathe([[0,0],[.2,0],[.22,.06],[.22,.5],[.08,.68],[.075,.9],[.1,.92]]),M(-.35,.22,0,0,0,-1.45),0x3f8a5c],[cyl(.07,.07,.14),M(.6,.32,0,0,0,-1.45),0x9a6d42],[cyl(.06,.06,.36),M(-.1,.26,0,0,0,-1.45),0xf3e3bd]]]},
 boya:{n:'Boya de vidrio',v:35,w:2,z:0,f:()=>[[[sph(.42),M(0,.4,0),0x2f9c93],[tor(.43,.035),M(0,.4,0),0xb79b6c],[tor(.43,.035),M(0,.4,0,1.57),0xb79b6c],[tor(.43,.035),M(0,.4,0,0,1.57),0xb79b6c]]]},
 monedas:{n:'Doblones',v:55,w:2,z:0,f:()=>{const a=[];for(let i=0;i<34;i++){const r=.5*Math.sqrt(R());const t=R(P2);a.push([cyl(.12,.12,.03,14),M(Math.cos(t)*r,.04+(.5-r)*.5*R(.4,1),Math.sin(t)*r,R(-.5,.5),0,R(-.5,.5)),G])}return[[],a]}},
 timon:{n:'Timón',v:95,w:5,z:1,f:()=>{const a=[[tor(.55,.07),M(0,.8,0),0x7a5230],[cyl(.15,.15,.18),M(0,.8,0,1.57),0x5d3d22]];for(let i=0;i<4;i++)a.push([cyl(.035,.05,1.7,8),M(0,.8,0,0,0,i*Math.PI/4),0x8a6038]);return[a,[[tor(.3,.03),M(0,.8,.05),G]]]}},
 anfora:{n:'Ánfora griega',v:115,w:5,z:1,f:()=>[[[lathe([[0,0],[.14,.02],[.34,.5],[.4,.85],[.3,1.12],[.13,1.25],[.12,1.45],[.19,1.52]]),0,0xc26b3e],[lathe([[.385,.72],[.41,.78],[.41,.9],[.39,.95]]),0,0x2b2320],[tube([[.12,1.4,0],[.36,1.38,0],[.35,1.05,0]],.04),0,0xb15e34],[tube([[-.12,1.4,0],[-.36,1.38,0],[-.35,1.05,0]],.04),0,0xb15e34]]]},
 cofre:{n:'Cofre chico',v:150,w:7,z:1,f:()=>chest(.75)},
 casco:{n:'Escafandra',v:190,w:8,z:1,f:()=>[[[cyl(.19,.19,.05,18),M(0,.62,.42,1.57),0x12313a],[cyl(.13,.13,.05,16),M(.42,.62,.06,1.57,0,1.57),0x12313a]],[[sph(.45),M(0,.62,0),BR],[lathe([[.66,0],[.62,.12],[.34,.3]]),0,BR],[tor(.2,.04),M(0,.62,.42),G],[tor(.14,.035),M(.42,.62,.06,0,1.57),G],[tor(.14,.035),M(-.42,.62,.06,0,1.57),G]]]},
 campana:{n:'Campana de barco',v:230,w:10,z:1,f:()=>[[],[[lathe([[.5,.02],[.56,0],[.52,.1],[.36,.4],[.32,.75],[.24,.95],[.05,1]]),0,0xd09a45],[tor(.12,.04),M(0,1.1,0),BR],[sph(.1),M(0,.03,0),BR]]]},
 perla:{n:'Perla negra',v:340,w:5,z:2,f:()=>{const a=[];for(const s of[0,1])for(let i=0;i<9;i++){const t=-1.2+i*.3;a.push([sph(.24,10,8),M(Math.sin(t)*.48,.16+s*.42,Math.cos(t)*.4-.2+(s?-.2:0),s?-.8:0,t,0,1,.4,2.1),i%2?0xb9aa98:0x8c7b72])}return[a,[[sph(.24),M(0,.46,.12),0x3b4058]]]}},
 cofreG:{n:'Cofre del capitán',v:380,w:14,z:2,f:()=>chest(1.1)},
 canon:{n:'Cañón de bronce',v:300,w:16,z:2,f:()=>[[[box(.7,.28,1.3),M(0,.35,0),0x5a4028],[cyl(.22,.22,.12),M(.42,.2,.4,0,0,1.57),0x453120],[cyl(.22,.22,.12),M(-.42,.2,.4,0,0,1.57),0x453120],[cyl(.22,.22,.12),M(.42,.2,-.4,0,0,1.57),0x453120],[cyl(.22,.22,.12),M(-.42,.2,-.4,0,0,1.57),0x453120]],[[lathe([[0,-1],[.22,-.95],[.25,-.7],[.2,.5],[.16,1],[.23,1.12],[.2,1.2],[.1,1.2]]),M(0,.68,0,1.5),0x9a8a4a]]]},
 idolo:{n:'Ídolo de oro',v:620,w:9,z:3,f:()=>[[[sph(.05,8,6),M(-.13,.98,.25),0x37e0a0],[sph(.05,8,6),M(.13,.98,.25),0x37e0a0]],[[box(.7,.16,.6),M(0,.08,0),G],[sph(.33),M(0,.45,0,0,0,0,1,1,.85),G],[box(.56,.5,.46),M(0,.92,0),G],[box(.8,.12,.52),M(0,1.22,0),G],[new T.ConeGeometry(.2,.3,4),M(0,1.42,0),G],[box(.1,.2,.12),M(0,.88,.26),G],[box(.34,.06,.05),M(0,.74,.25),BR],[cyl(.08,.08,.5),M(.36,.5,.1,.5,0,.4),G],[cyl(.08,.08,.5),M(-.36,.5,.1,.5,0,-.4),G]]]},
 corona:{n:'Corona hundida',v:780,w:6,z:3,f:()=>{const a=[[cyl(.45,.42,.2,28,1),M(0,.3,0),G],[tor(.44,.04),M(0,.2,0,1.57),G],[tor(.46,.04),M(0,.4,0,1.57),G]],b=[[sph(.36),M(0,.36,0,0,0,0,1,.7,1),0x8c1f35]];for(let i=0;i<8;i++){const t=i*P2/8;a.push([new T.ConeGeometry(.11,.4,6),M(Math.sin(t)*.46,.6,Math.cos(t)*.46),G],[sph(.06,8,6),M(Math.sin(t)*.46,.83,Math.cos(t)*.46),G]);b.push([sph(.055,8,6),M(Math.sin(t+.4)*.46,.3,Math.cos(t+.4)*.46),i%2?0x28b7d6:0xe23355])}return[b,a]}}
 ,colmillo:{n:'Colmillo de mamut',p:'glaciar',v:210,w:9,z:1,f:()=>{const a=[];for(let i=0;i<22;i++){const t=i/21,x=t*1.9;a.push([cyl(.17*(1-t)+.02,.17*(1-t)+.03,.13,12),M(Math.cos(x)*.75-.1,.12+Math.sin(x)*.72,0,0,0,x),i<2?0x6b5038:0xe8dcc0])}return[a]}},
 diario:{n:'Diario del explorador',p:'glaciar',v:360,w:3,z:2,f:()=>[[[box(.72,.09,.95),M(0,.06,0,.12),0x5a2f1c],[box(.66,.16,.88),M(.02,.17,0,.12),0xe9dcc0],[box(.72,.05,.95),M(0,.28,0,.12),0x6b3a22],[box(.09,.3,.97),M(.2,.17,0,.12),0x2e1a10]],[[box(.12,.06,.14),M(.2,.31,.3,.12),G]]]},
 meteorito:{n:'Meteorito azul',p:'glaciar',v:820,w:11,z:3,f:()=>{const a=[[new T.IcosahedronGeometry(.5,1),M(0,.45,0,.3,.4,0,1,.85,1.1),0x23242c]],b=[];for(let i=0;i<16;i++){const u=R(P2),v=R(-.6,1);b.push([new T.OctahedronGeometry(R(.07,.15)),M(Math.cos(u)*.45,.45+v*.4,Math.sin(u)*.5,u,v),0x4fb4ff])}return[a,b]}},
 mascara:{n:'Máscara de mármol',p:'ciudad',v:220,w:8,z:1,f:()=>[[[sph(.5),M(0,.55,0,-.35,0,0,.8,1.05,.4),0xe6e0d2],[sph(.1),M(-.15,.68,.2,-.35,0,0,1.2,.6,1),0x15130f],[sph(.1),M(.15,.68,.2,-.35,0,0,1.2,.6,1),0x15130f],[sph(.13),M(0,.36,.13,-.35,0,0,1.4,.6,1),0x15130f],[new T.ConeGeometry(.08,.3,8),M(0,.56,.24,-.35),0xe6e0d2]]]},
 lira:{n:'Lira de oro',p:'ciudad',v:400,w:6,z:2,f:()=>{const a=[[box(.62,.18,.2),M(0,.12,0),G],[tube([[-.26,.15,0],[-.48,.6,0],[-.25,1.05,0],[-.42,1.4,0]],.055),0,G],[tube([[.26,.15,0],[.48,.6,0],[.25,1.05,0],[.42,1.4,0]],.055),0,G],[cyl(.045,.045,.95),M(0,1.22,0,0,0,1.57),G]];for(let i=0;i<5;i++)a.push([cyl(.009,.009,1.05,5),M(-.16+i*.08,.7,0),0xfff0c0]);return[[],a]}},
 tridente:{n:'Tridente real',p:'ciudad',v:850,w:8,z:3,f:()=>{const a=[[cyl(.045,.055,1.9),M(0,.95,0),G],[tube([[-.34,2.35,0],[-.33,1.95,0],[0,1.82,0],[.33,1.95,0],[.34,2.35,0]],.05),0,G],[cyl(.04,.05,.7),M(0,2.15,0),G]];for(const x of[-.34,0,.34])a.push([new T.ConeGeometry(.1,.32,4),M(x,x?2.48:2.62,0),G]);return[[[sph(.1),M(0,1.8,0),0x1fa8a0]],a]}},
 sextante:{n:'Sextante',p:'cementerio',v:230,w:3,z:1,f:()=>[[[cyl(.05,.07,.3),M(.05,.55,.12,1.2),0x4a2c1a]],[[new T.TorusGeometry(.55,.045,8,20,1.25),M(0,.85,0,0,0,-2.2),G],[cyl(.03,.03,.9),M(-.2,.5,0,0,0,-.5),G],[cyl(.03,.03,.9),M(.22,.5,0,0,0,.5),G],[cyl(.035,.035,.95),M(.02,.45,.05,0,0,.1),BR],[cyl(.08,.06,.45),M(-.1,.82,.08,0,0,1.57),BR]]]},
 mascaron:{n:'Mascarón de proa',p:'cementerio',v:380,w:12,z:2,f:()=>[[[lathe([[.1,0],[.3,.3],[.2,.75],[.32,1.1],[.24,1.3],[.09,1.4]]),M(0,.05,0,.25),0x8a5a34],[sph(.19),M(0,1.62,.4),0xa06c42],[sph(.23),M(0,1.68,.34,0,0,0,1,1,.9),0x5b3520],[tube([[-.28,1.2,.3],[-.5,.85,.3],[-.2,.65,.45]],.07),0,0x8a5a34],[tube([[.28,1.2,.3],[.5,.85,.3],[.2,.65,.45]],.07),0,0x8a5a34]],[[tor(.21,.035),M(0,1.74,.37,1.3),G],[tor(.3,.04),M(0,.85,.22,1.4),G]]]},
 cajaf:{n:'Caja fuerte',p:'cementerio',v:800,w:18,z:3,f:()=>[[[box(1.05,1.1,.95),M(0,.57,0),0x35403c],[box(.88,.92,.06),M(0,.57,.49),0x46534e]],[[cyl(.17,.17,.08,24),M(-.12,.62,.55,1.57),G],[tor(.16,.03),M(.24,.6,.57),BR],[cyl(.025,.025,.34),M(.24,.6,.57),BR],[cyl(.025,.025,.34),M(.24,.6,.57,0,0,1.57),BR]]]},
 g_perla:{n:'Perla colosal',p:'bahia',v:1500,w:60,z:9,f:()=>{const a=[];for(const s of[0,1])for(let i=0;i<11;i++){const t=-1.3+i*.26;a.push([sph(.4,12,8),M(Math.sin(t)*.9,.22+s*.75,Math.cos(t)*.75-.4+(s?-.4:0),s?-.8:0,t,0,1,.4,2.2),i%2?0xcbb9a2:0x9b867a])}return[a,[[sph(.56),M(0,.85,.15),0xf4e9e4]]]}},
 g_meteoro:{n:'Meteorito gigante',p:'glaciar',v:1500,w:60,z:9,f:()=>{const a=[[new T.IcosahedronGeometry(1,2),M(0,.85,0,.3,.4,0,1.1,.9,1.15),0x1d1e26]],b=[];for(let i=0;i<46;i++){const u=R(P2),v=R(-.7,1);b.push([new T.OctahedronGeometry(R(.09,.24)),M(Math.cos(u)*1.02*Math.sqrt(1-v*v*.8),.85+v*.86,Math.sin(u)*1.06*Math.sqrt(1-v*v*.8),u,v),0x49b0ff])}return[a,b]}},
 g_coloso:{n:'Cabeza de coloso',p:'ciudad',v:1500,w:60,z:9,f:()=>{const c=0xddd6c6,a=[[cyl(.42,.55,.6,18),M(0,.25,0),c],[sph(.72,24,18),M(0,1.2,0,0,0,0,.86,1.08,.95),c],[box(.2,.44,.26),M(0,1.2,.66,-.15),c],[box(.74,.11,.2),M(0,1.42,.56),c],[box(.34,.07,.12),M(0,.86,.62),0xb9b09c],[box(.42,.2,.22),M(0,.68,.5),c]];for(const x of[-.23,.23])a.push([sph(.12,12,8),M(x,1.3,.58,0,0,0,1.2,.7,.6),0xcfc7b4],[sph(.13,10,8),M(x*2.75,1.15,.02,0,0,0,.5,1.2,.8),c]);for(let i=0;i<60;i++){const u=R(P2),v=R(.25,1);a.push([sph(R(.12,.19),8,6),M(Math.cos(u)*.64*Math.sqrt(1-v*v*.75),1.32+v*.68,Math.sin(u)*.66*Math.sqrt(1-v*v*.75)-.08),0xcac2ae])}return[a]}},
 g_helice:{n:'Hélice de bronce',p:'cementerio',v:1500,w:60,z:9,f:()=>{const a=[[cyl(.26,.32,.6,20),M(0,1.15,0,1.57),0xc8923e],[sph(.27),M(0,1.15,.3),0xc8923e]];for(let i=0;i<4;i++)a.push([sph(.5,18,10),M(-Math.sin(i*Math.PI/2+.4)*.72,1.15+Math.cos(i*Math.PI/2+.4)*.72,0,0,.55,i*Math.PI/2+.4,.72,1.15,.13),0xd9a24a]);return[[],a]}}
};
function chest(s){const a=[[box(1.3,.62,.85),M(0,.34*s,0,0,0,0,s),0x6e4726],[new T.CylinderGeometry(.43,.43,1.3,16,1,false,0,Math.PI),M(0,.66*s,-.02*s,0,0,Math.PI/2,s),0x7d522c]],g=[];for(const x of[-.52,0,.52])g.push([box(.12,.66,.9),M(x*s,.34*s,0,0,0,0,s),BR],[new T.CylinderGeometry(.455,.455,.12,16,1,false,0,Math.PI),M(x*s,.66*s,-.02*s,0,0,Math.PI/2,s),BR]);g.push([box(.24,.28,.08),M(0,.6*s,.46*s,0,0,0,s),G]);for(let i=0;i<10;i++)g.push([cyl(.09,.09,.025,12),M(R(-.9,.9)*s,.03,R(.55,.9)*s,R(-.3,.3)),G]);return[a,g]}
function itemObj(k){const I=ITEMS[k];I.g??=freeRnd(I.f).map(p=>p.length?bake(p.map(q=>[q[0],q[1]||null,q[2]])):null);const o=new T.Group();if(I.g[0])o.add(mesh(I.g[0],mMat));if(I.g[1])o.add(mesh(I.g[1],mGold));return o}
/* ---------- personaje: persona real con movimientos capturados ---------- */
const std=(c,r=.6,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,envMapIntensity:.9,...o});
const mStoneP=std(0xffffff,.75,{map:grain});
const me=new T.Group(),rig={act:{},w:{}};scene.add(me);me.scale.setScalar(1.36);
const clothN=normal(128,(u,v)=>Math.sin(u*P2*32)*.5+Math.sin(v*P2*32)*.5+tn(u,v,6)*2,1.2);
async function cargarPersona(){const g=await new GLTFLoader().loadAsync('a/pescador.glb'),m=g.scene;me.add(m);
 m.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;const k=o.material;k.envMapIntensity=.9;if(k.transparent||k.alphaTest){k.transparent=false;k.alphaTest=.45;k.side=T.DoubleSide}}});
 const B=rig.b={};m.traverse(o=>{if(o.isBone)B[o.name.replace(/^Bip01_?\s?/,'').replace(/[\s_]/g,'')]=o});
 const mx=rig.mx=new T.AnimationMixer(m);for(const c of g.animations){const a=rig.act[c.name]=mx.clipAction(c);a.play();a.setEffectiveWeight(c.name==='quieto'?1:0);rig.w[c.name]=c.name==='quieto'?1:0}mx.update(.01);me.updateMatrixWorld(true);
 const pos=b=>me.worldToLocal(b.getWorldPosition(new T.Vector3())),hold=(b,x,y,z)=>{const o=new T.Group();o.position.set(x,y,z);me.add(o);me.updateMatrixWorld(true);b.attach(o);return o},add=(p,g,m,x=0,y=0,z=0)=>{const o=mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
 const oil=std(0xe9a00c,.33,{normalMap:clothN,normalScale:new T.Vector2(.25,.25),side:T.DoubleSide}),cu=std(0x5a3d25,.8,{normalMap:rockN,normalScale:new T.Vector2(.5,.5)}),lona=std(0x4b5236,.9,{normalMap:clothN,normalScale:new T.Vector2(.9,.9)}),roja=std(0x9c3420,.9,{normalMap:clothN,normalScale:new T.Vector2(.9,.9)});
 const h=pos(B.Head),H=rig.hat=hold(B.Head,h.x,h.y+.105,h.z+.0);{const q=add(H,lathe([[.12,.0],[.215,-.045],[.21,-.03],[.128,.035],[.122,.09],[.085,.135],[0,.148]],30),oil);q.rotation.x=-.1;q.scale.set(.93,1,1.06);const cn=add(H,tor(.124,.009),cu,0,.03,0);cn.rotation.x=Math.PI/2-.1;cn.scale.set(.93,1.06,1)}
 const s=pos(B.Spine2),K=rig.pack=hold(B.Spine2,s.x,s.y-.05,s.z-.13);
 const Q=rig.bolsa=new T.Group();K.add(Q);
 {const RB=(x,y,z,r)=>{const g=new T.BoxGeometry(x,y,z,8,8,8),p=g.attributes.position,v=new T.Vector3(),q=new T.Vector3(x/2-r,y/2-r,z/2-r);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const c=v.clone().clamp(q.clone().negate(),q);v.sub(c).normalize().multiplyScalar(r).add(c);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g};
  add(Q,RB(.34,.42,.18,.07),lona,0,0,-.09);add(Q,RB(.36,.17,.21,.07),lona,0,.17,-.09);add(Q,RB(.24,.2,.09,.04),lona,0,-.08,-.2);for(const x of[-.09,.09]){add(Q,box(.03,.36,.012),cu,x,.03,-.205);add(Q,box(.045,.03,.02),std(0xb98a3c,.3,{metalness:1}),x,-.02,-.212)}
  const r=add(Q,cyl(.075,.075,.42,16),roja,0,.31,-.1);r.rotation.z=Math.PI/2;for(const x of[-.12,.12]){const t=add(Q,tor(.08,.012),cu,x,.31,-.1);t.rotation.y=Math.PI/2}
  for(const x of[-1,1]){const g=tube([[x*.13,.2,-.02],[x*.14,.27,.08],[x*.135,.16,.225],[x*.13,-.02,.235],[x*.15,-.16,.1],[x*.15,-.17,-.03]],.017,20);add(K,g,cu)}}
 {/* remo en la mano derecha */const m=pos(B.RHand),O=rig.remo=hold(B.RHand,m.x,m.y-.05,m.z+.02);const g=bake([[cyl(.021,.024,1.5,10),M(0,0,.3,Math.PI/2),0x9a6d42],[sph(.1,14,10),M(0,0,1.18,0,0,0,.95,.2,2.3),0xc23b2a],[cyl(.03,.03,.1,10),M(0,0,-.45,Math.PI/2),0x5a3d25]]);O.add(mesh(g,mMat));O.rotation.x+=.12}
 const bo=rig.boya=new T.Mesh(tor(.34,.085),std(0xe8502a,.45));bo.rotation.x=Math.PI/2;bo.position.y=1.12;bo.visible=false;me.add(bo)}
/* trineo que se arrastra */
const sled=new T.Group();{const a=[];for(const x of[-.55,.55])a.push([tube([[x,.55,1.3],[x,.12,1.05],[x,.08,0],[x,.08,-1.2]],.06),null,0x6b4a2c]);for(let i=0;i<7;i++)a.push([box(1.35,.07,.26),M(0,.32,-1.05+i*.33),WOOD[i%3]]);for(const x of[-.55,.55])for(const z of[-.8,.5])a.push([box(.08,.3,.08),M(x,.18,z),0x5a4532]);sled.add(mesh(bake(a),mWood));sled.gig=new T.Group();sled.gig.position.y=.38;const lo=[[sph(.8,16,12),M(0,.42,0,0,0,0,.72,.62,1.15),0x5d6647],[tor(.6,.03),M(0,.42,0,0,0,0,.98,.85,1),0xb79b6c],[tor(.6,.03),M(0,.42,.45,0,0,0,.86,.75,1),0xb79b6c],[tor(.6,.03),M(0,.42,-.45,0,0,0,.86,.75,1),0xb79b6c]];sled.bulto=mesh(bake(lo),mMat);sled.bulto.position.y=.36;sled.add(sled.gig,sled.bulto);sled.visible=false;scene.add(sled)}
const lastre=new T.Group();scene.add(lastre);
const cuerda=new T.Line(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(new Float32Array(6),3)),new T.LineBasicMaterial({color:0xcbb083}));cuerda.frustumCulled=false;cuerda.visible=false;scene.add(cuerda);
const soga=(a,b)=>{const q=cuerda.geometry.attributes.position;q.setXYZ(0,...a);q.setXYZ(1,...b);q.needsUpdate=true;cuerda.visible=true};
/* cangrejos */
const crabG=bake([[sph(.8),M(0,.75,0,0,0,0,1.25,.55,.9),0xb8391f],[sph(.75),M(0,.62,0,0,0,0,1.2,.45,.85),0xe0a070],...[-1,1].flatMap(d=>[[cyl(.05,.05,.35,6),M(d*.3,1.2,.55),0xb8391f],[sph(.12,8,6),M(d*.3,1.4,.55),0x15100e],[tube([[d*.9,.75,.4],[d*1.5,.95,.8],[d*1.3,.95,1.4]],.16,8),null,0xc8452a],[sph(.38,12,8),M(d*1.2,1,1.65,0,d*.3,0,.8,.7,1.3),0xd45532],[new T.ConeGeometry(.17,.7,7),M(d*1.02,1.02,2.2,1.5),0xf0d8c0],[new T.ConeGeometry(.13,.6,7),M(d*1.42,1.02,2.15,1.5),0xf0d8c0]])]);
const legG=bake([[tube([[0,0,0],[.75,.5,0],[1.35,-.65,0]],.09,8),null,0xb8391f]]);
function mkCrab(){const o=new T.Group();o.add(mesh(crabG,mMat));o.legs=[];for(const d of[-1,1])for(let i=0;i<3;i++){const l=mesh(legG,mMat);l.position.set(d*.8,.7,-.45+i*.4);l.rotation.y=d>0?-.25+i*.25:Math.PI+.25-i*.25;o.add(l);o.legs.push(l)}return o}
/* ---------- la ola ---------- */
const WX=90,WS=44,WV=(WX+1)*(WS+1),wG=new T.BufferGeometry();{const ix=[];for(let i=0;i<WX;i++)for(let j=0;j<WS;j++){const a=i*(WS+1)+j,b=a+WS+1;ix.push(a,a+1,b,b,a+1,b+1)}wG.setIndex(ix);wG.setAttribute('position',new T.BufferAttribute(new Float32Array(WV*3),3));const u=new Float32Array(WV*2);for(let i=0;i<=WX;i++)for(let j=0;j<=WS;j++){const k=(i*(WS+1)+j)*2;u[k]=i/WX;u[k+1]=j/WS}wG.setAttribute('uv',new T.BufferAttribute(u,2));wG.setAttribute('normal',new T.BufferAttribute(new Float32Array(WV*3),3))}
const prof=new T.CatmullRomCurve3([[-2.6,0],[-1.5,.42],[-.7,.86],[-.15,1],[.28,.97],[.52,.8],[.56,.7],[.36,.79],[.08,.64],[-.06,.42],[.02,.2],[.35,.06],[1.05,0]].map(p=>new T.Vector3(p[0],p[1],0))).getPoints(WS);
const wU={t:{value:0},f:{value:FOG},s:{value:sunDir},H:{value:1},b:{value:0},am:amb,fd:fogD};
const wave=new T.Mesh(wG,new T.ShaderMaterial({side:T.DoubleSide,uniforms:wU,
vertexShader:'varying vec3 P,N;varying vec2 U;void main(){U=uv;P=position;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 P,N;varying vec2 U;uniform vec3 f,s,am;uniform float t,H,b,fd;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),g=fract(p);g=g*g*(3.-2.*g);return mix(mix(h(i),h(i+vec2(1,0)),g.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),g.x),g.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.1+3.;a*=.5;}return v;}
void main(){vec3 V=normalize(cameraPosition-P);vec3 M=normalize(N);if(dot(M,V)<0.)M=-M;
float w=n(vec2(P.x*.9,U.y*26.+t*2.))-.5,w2=n(vec2(P.x*2.7,U.y*60.+t*3.))-.5;M=normalize(M+vec3(w*.5+w2*.25,w2*.35,0.));
float y=clamp((P.y-b)/H,0.,1.);
vec3 deep=vec3(.006,.07,.095),mid=vec3(.02,.24,.26),lit=vec3(.2,.62,.5);
vec3 c=mix(deep,mid,smoothstep(.05,.6,y));c=mix(c,lit,smoothstep(.5,.98,y)*(.55+.45*n(vec2(P.x*.12,t*.3))));
c*=.75+.5*fb(vec2(P.x*.22,U.y*9.+t*.5));
float fr=pow(1.-max(dot(M,V),0.),4.);c=mix(c,vec3(.62,.55,.5),fr*.55);
c+=vec3(1.,.7,.42)*pow(max(dot(reflect(-V,M),s),0.),40.)*.8;
float st=fb(vec2(P.x*.55+w*1.2,U.y*11.+t*1.7)),st2=fb(vec2(P.x*1.7,U.y*22.+t*2.6));
float veins=smoothstep(.075,.0,abs(st-.47))*.55+smoothstep(.6,.78,st2)*.4;
float lip=smoothstep(.34,.43,U.y)*smoothstep(.62,.5,U.y);
float base=smoothstep(.86,.95,U.y+(st-.5)*.22);
float fo=clamp(veins*smoothstep(.2,.6,U.y)+lip*smoothstep(.3,.55,st2+.12)+base*(.55+st2),0.,1.);
c=mix(c,vec3(.93,.95,.93)*(.62+.5*st2),fo);
c*=am;float d=length(cameraPosition-P);c=mix(f,c,exp(-pow(d*fd,2.)));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));wave.frustumCulled=false;scene.add(wave);
let wz=-330,wh=4;
function drawWave(t){const p=wG.attributes.position.array,by=gy(0,Math.min(wz,0))-1.5;wU.t.value=t;wU.H.value=wh;wU.b.value=by;let k=0;
 for(let i=0;i<=WX;i++){const x=(i/WX-.5)*176,hm=.84+.34*vn(x*.045+t*.22,t*.16),zo=(vn(x*.035+7,t*.25)-.5)*wh*.55-Math.pow(Math.abs(x)/88,3)*wh*.5;
  for(let j=0;j<=WS;j++){const q=prof[j],c=(vn(x*.35+j*.31,t*1.3+j*.22)-.5)*wh*.035;p[k++]=x;p[k++]=by+q.y*wh*hm+c;p[k++]=wz+zo+q.x*wh*.62+c*1.5}}
 wG.attributes.position.needsUpdate=true;wG.computeVertexNormals()}
/* el mar que viene detrás de la ola: malla fija que se destapa hasta el frente */
const sU={t:wU.t,f:wU.f,s:wU.s,L:{value:-9},F:{value:-330},K:{value:0},am:amb,fd:fogD};
const seaG=new T.PlaneGeometry(176,520,64,170).rotateX(-Math.PI/2).translate(0,0,-242);{const q=seaG.attributes.position;for(let i=0;i<q.count;i++){const z=q.getZ(i);if(z<-350){const k=-350-z;q.setX(i,q.getX(i)*(1+k*.06));q.setZ(i,z-k*2.2)}}seaG.setAttribute('bed',new T.BufferAttribute(new Float32Array(q.count),1))}
const sea=new T.Mesh(seaG,new T.ShaderMaterial({uniforms:sU,vertexShader:`attribute float bed;varying vec3 P;varying float D;uniform float t,L,K;
void main(){P=position;float a=.16+.5*smoothstep(0.,-120.,P.z);P.y=L+a*(sin(P.z*.21-t*1.5+sin(P.x*.07)*2.)*.6+sin(P.x*.13+P.z*.09+t*1.1)*.4);D=P.y-bed;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
fragmentShader:`varying vec3 P;varying float D;uniform vec3 f,s,am;uniform float t,F,K,fd;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),g=fract(p);g=g*g*(3.-2.*g);return mix(mix(h(i),h(i+vec2(1,0)),g.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),g.x),g.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.1+3.;a*=.5;}return v;}
float w(vec2 p){return n(p*.55+vec2(t*.5,-t*.7))*.6+n(p*1.5+vec2(-t*.8,t*.6))*.28+n(p*3.7+t)*.12;}
void main(){if(P.z>F||D<0.)discard;float d=length(cameraPosition-P);vec3 V=normalize(cameraPosition-P);
float e=.12,w0=w(P.xz),k=.55/(1.+d*.02);vec3 M=normalize(vec3((w0-w(P.xz+vec2(e,0.)))/e*k,1.,(w0-w(P.xz+vec2(0.,e)))/e*k));
float fr=.03+.97*pow(1.-max(dot(M,V),0.),4.);
vec3 c=mix(vec3(.07,.36,.34),vec3(.006,.13,.17),smoothstep(0.,4.,D));c+=vec3(.03,.13,.11)*smoothstep(.45,.8,w0);
c=mix(c,mix(vec3(.42,.42,.4),vec3(.1,.24,.29),clamp(reflect(-V,M).y*2.2,0.,1.)),min(fr,.5)*.9);
c+=vec3(1.,.74,.45)*pow(max(dot(reflect(-V,M),s),0.),90.)*2.2;
float q=fb(P.xz*.32+vec2(t*.12,-t*.25)),q2=fb(P.xz*1.3+vec2(-t*.2,t*.35));
float net=smoothstep(.07,0.,abs(q-.47))*.8+smoothstep(.56,.72,q2)*.55;
float fresh=exp((P.z-F)*.03)*(1.-K*.8);
float edge=smoothstep(.75,.0,D+(q2-.5)*.9);
float bands=smoothstep(.86,1.,sin(P.z*.21-t*1.5+sin(P.x*.07)*2.+q*2.))*smoothstep(-90.,-10.,P.z)*smoothstep(.42,.6,q2);
float fo=clamp(net*(.1+fresh*.75)*(.35+.65*exp(-d*.018))+edge+fresh*fresh*.45*q2*1.3+bands*.7,0.,1.);
c=mix(c,vec3(.92,.94,.92)*(.68+.4*q2),fo);
c*=am;c=mix(f,c,exp(-pow(d*fd,2.)));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));sea.frustumCulled=false;scene.add(sea);
const bedSea=()=>{const q=seaG.attributes.position,b=seaG.attributes.bed;for(let i=0;i<q.count;i++)b.setX(i,q.getZ(i)<-345?-14:gy(q.getX(i),q.getZ(i)));b.needsUpdate=true};
/* nivel y frente del agua; al romper, sube por la playa y se retira un poco */
function drawSea(dt){if((S.mode==='run'||S.mode==='end')&&wz>=2&&!S.ride)S.brk+=dt;const k=S.brk||0,by=gy(0,Math.min(wz,0))-1.5;
 if(k){wh=mix(8,.8,ss(0,1.5,k));wave.visible=k<1.5}else wave.visible=true;
 sU.K.value=ss(0,5,k);sU.F.value=wz-wh*.1+16*ss(0,1.1,k);
 sU.L.value=Math.min(by+wh*.32,1.5)+(k?.85*ss(0,1,k)+1.1*(S.mode!=='casa')*Math.sin(Math.min(k*1.15,Math.PI))*Math.exp(-k*.25)+.16*Math.sin(T_*.9)*ss(2,4,k):0);
 for(const i of items){if(i.b)i.b.visible=i.z>wz&&!S.casa;i.o.visible=i.z>wz||k>0}for(const c of crabs)c.o.visible=c.z>wz-4;for(const f of fish)f.visible=f.position.z>wz}
/* espuma */
const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');for(let i=0;i<26;i++){const x=32+R(-15,15),y=32+R(-15,15),r=R(5,15),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,255,255,.3)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}return new T.CanvasTexture(c)})();
const FN=520,fP=new Float32Array(FN*3),fV=[],foam=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(fP,3)),new T.PointsMaterial({map:dot,size:5,transparent:true,depthWrite:false,color:0xf0f4ee,opacity:.85}));foam.frustumCulled=false;scene.add(foam);
for(let i=0;i<FN;i++)fV.push({l:R(1),x:0,y:0,z:0});
function drawFoam(dt){const by=wU.b.value;for(let i=0;i<FN;i++){const v=fV[i],k=i*3;v.l-=dt*(i%3?1.3:.7);if(v.l<0){v.l=1;const x=R(-70,70);fP[k]=x;if(i%3){fP[k+1]=by+R(0,wh*.16);fP[k+2]=wz+wh*R(.15,.6);v.x=R(-3,3);v.y=R(1,wh*.35);v.z=R(2,8)}else{fP[k+1]=by+wh*R(.8,1.05);fP[k+2]=wz+wh*R(.1,.36);v.x=R(-2,2);v.y=R(0,4);v.z=R(-3,7)}}v.y-=11*dt;fP[k]+=v.x*dt;fP[k+1]=Math.max(by,fP[k+1]+v.y*dt);fP[k+2]+=(v.z+(S.wv||0)*.8)*dt}foam.geometry.attributes.position.needsUpdate=true;foam.material.size=mix(1.5,5.5,clamp(wh/26));foam.material.opacity=.85*(1-ss(.8,2.4,S.brk||0));foam.visible=foam.material.opacity>.01}
/* salpicaduras de pasos y brillos */
const SN=90,sP=new Float32Array(SN*3).fill(-99),sV=Array.from({length:SN},()=>({l:0,x:0,y:0,z:0})),spl=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(sP,3)),new T.PointsMaterial({map:dot,size:.55,transparent:true,depthWrite:false,color:0xf2ead8,opacity:.8}));spl.frustumCulled=false;scene.add(spl);let sI=0;
const puff=(x,y,z,n,p=2)=>{while(n--){const i=sI=(sI+1)%SN,v=sV[i];v.l=.7;sP.set([x+R(-.2,.2),y+.1,z+R(-.2,.2)],i*3);v.x=R(-p,p);v.y=R(p*.6,p*1.7);v.z=R(-p,p)}};
/* anillo de juntar */
const ring=new T.Mesh(new T.RingGeometry(1.25,1.55,48).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xffc021,side:T.DoubleSide,depthTest:false,transparent:true}));ring.renderOrder=5;ring.visible=false;scene.add(ring);
/* ---------- playas ---------- */
const PLAYAS={
 bahia:{n:'Bahía de los Naufragios',d:'Barcos de madera, un esqueleto de ballena y un pulpo ladrón',cost:0,amb:'sol',tierra:[0xd9b382,0xa98a69,0x75746a],roca:[1,1,1],big:'g_perla'},
 glaciar:{n:'Glaciar Azul',d:'El hielo patina y se quiebra si vas cargado',cost:1500,rap:1,amb:'frio',tierra:[0xe8eef2,0xc3d2dc,0x8fa6b6],roca:[1.7,2.35,2.9],big:'g_meteoro',ice:1},
 ciudad:{n:'Ciudad Hundida',d:'Pisá las tres placas para abrir la cámara',cost:4000,rap:2,amb:'sol',tierra:[0xdcc9a0,0xb3a07c,0x7f8574],roca:[1.15,1.05,.9],big:'g_coloso'},
 cementerio:{n:'Cementerio de Barcos',d:'Los buques guardan lo mejor, pero se derrumban',cost:8000,rap:3,amb:'sol',tierra:[0xc49a72,0x8d7058,0x5f5a52],roca:[.82,.74,.7],big:'g_helice'}};
const MAREAS={normal:{n:'Marea normal',m:1},noche:{n:'Marea de noche',m:1.3,d:'Llevás linterna'},niebla:{n:'Marea con niebla',m:1.25,d:'La ola se oye antes de verse'},tormenta:{n:'Tormenta',m:1.4,d:'Salí de los círculos: ahí cae el rayo'},corta:{n:'Marea corta',m:2,d:'Solo 40 segundos, todo vale el doble'}};
/* piezas de cada playa */
const mIce=new T.MeshStandardMaterial({vertexColors:true,normalMap:rockN,normalScale:new T.Vector2(.9,.9),roughness:.12,envMapIntensity:1.5});
const mSteel=new T.MeshStandardMaterial({vertexColors:true,map:grain,normalMap:rockN,normalScale:new T.Vector2(.6,.6),roughness:.62,metalness:.35,side:T.DoubleSide,envMapIntensity:.9});
const mStone=new T.MeshStandardMaterial({vertexColors:true,map:grain,normalMap:rockN,normalScale:new T.Vector2(.8,.8),roughness:.7,envMapIntensity:.8});
function tintG(g,a,b,k){const c=g.attributes.color,p=g.attributes.position,A=C3(a),B=C3(b),C=new T.Color();g.computeBoundingBox();const y0=g.boundingBox.min.y,h=g.boundingBox.max.y-y0;for(let i=0;i<c.count;i++){C.copy(A).lerp(B,clamp((p.getY(i)-y0)/h+(fbm(p.getX(i)*2,p.getZ(i)*2+p.getY(i),2)-.45)*k));c.setXYZ(i,C.r,C.g,C.b)}return g}
const MB=0xd9d1bf,MB2=0xb7b19c,MU=0x6f7d5c;
function colG(h,broken){const a=[[box(1.7,.35,1.7),M(0,.05,0),MU],[cyl(.78,.82,.28,20),M(0,.36,0),MB2]],n=Math.max(1,Math.round(h/1.15));for(let i=0;i<n;i++)a.push([new T.CylinderGeometry(.58-.012*i,.6-.012*i,1.13,16),M(R(-.03,.03),1.05+i*1.15,R(-.03,.03),0,R(1),broken&&i===n-1?.12:0),i<1?MU:i%2?MB:MB2]);if(!broken)a.push([lathe([[.55,0],[.62,.1],[.85,.35],[.85,.42]]),M(0,.48+n*1.15,0),MB],[box(1.7,.3,1.7),M(0,1.03+n*1.15,0),MB]);return bake(a)}
function templeG(){const a=[];for(let i=0;i<4;i++)a.push([box(17-i*1.3,.5,12-i*1.3),M(0,i*.45-.3,0,0,0,0),i<2?MU:MB2]);return bake(a)}
function archG(){const a=[[box(1.5,6,1.6),M(-3,2.8,0),MB2],[box(1.5,6,1.6),M(3,2.8,0),MB]];for(let i=0;i<9;i++){const t=Math.PI*(i+.5)/9;if(i===6)continue;a.push([box(1.35,1.2,1.7),M(Math.cos(t)*3,5.8+Math.sin(t)*3,0,0,0,t+Math.PI/2),i%2?MB:MB2])}return bake(a)}
function statueG(){const a=[[box(2.6,1.6,2.6),M(0,.6,0),MU],[lathe([[1,0],[.95,.6],[.72,1.9],[.5,2.6],[.62,3.3],[.6,3.7],[.2,4]],18),M(0,1.4,0),MB],[cyl(.17,.2,.4),M(0,5.5,0),MB],[sph(.36),M(0,5.95,0,0,0,0,.85,1.1,.95),MB],[sph(.38),M(0,6.05,-.07,0,0,0,.95,1,.9),MB2],[tube([[-.55,4.9,0],[-1,4.2,.3],[-.6,3.7,.8]],.18),0,MB],[tube([[.55,4.95,0],[1.1,5.6,.1],[1.2,6.6,.15]],.17),0,MB]];return bake(a)}
function shipG(){const a=[],tp=[],L=17,W=4,H=6.2,K=[0x7a3b22,0x8b4a2c,0x5a2f20,0x6b4030];const pt=(s,k)=>{const w=W*Math.pow(Math.max(0,1-Math.pow(Math.max(0,s),3)),.7)*(s<-.85?.86:1);return[(k<.4?k/.4*.92:.92+.08*(k-.4)/.6)*w,k<.4?0:(k-.4)/.6*H*(1+Math.max(0,s)*.22),s*L+(s>.6?k*2:0)]};
 for(const d of[-1,1])for(let r=0;r<7;r++)for(let i=0;i<14;i++){if(d>0&&i>4&&i<8&&r>1&&r<6)continue;if(R()<.05)continue;const s0=-1+i/7,s1=s0+1/7,k0=r/7,k1=k0+1/7,q=[pt(s0,k0),pt(s1,k0),pt(s1,k1),pt(s0,k1)].map(v=>[v[0]*d,v[1],v[2]]),pos=[],uv=[];for(const j of[0,1,2,0,2,3]){pos.push(...q[j]);uv.push(q[j][2]*.2,q[j][1]*.2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();a.push([g,null,r>4?[0x3d4a52,0x46545c,0x5a4338][R(3)|0]:K[R(4)|0]])}
 tp.push([box(W*1.75,.15,L*1.05),M(0,H*.93,-4),0x4c4038],[box(W*1.35,3.2,5.5),M(0,H+1.4,-L*.62),0xa9a596],[box(W*1.45,.2,6),M(0,H+3.1,-L*.62),0x6b4030],[box(W*1.36,.7,.12),M(0,H+2.2,-L*.62+2.8),0x14181a],[cyl(.7,.75,2.8,16),M(0,H+4.3,-L*.7),0x8b3f24],[cyl(.72,.72,.6,16),M(0,H+5.2,-L*.7),0x1e1e1e],[cyl(.14,.18,8,8),M(0,H+3,5,0,0,.12),0x6b5a48]);return[bake(a),bake(tp)]}
function contG(c){const a=[[box(2.4,2.5,6),M(0,1.2,0),c]];for(let i=0;i<14;i++)for(const d of[-1,1])a.push([box(.08,2.3,.18),M(d*1.23,1.2,-2.7+i*.415),c]);for(const x of[-1.2,1.2])for(const z of[-3,3])a.push([box(.2,2.6,.2),M(x,1.25,z),0x3a2a22]);return bake(a)}
/* ---------- mundo ---------- */
let world=null,items=[],crabs=[],walls=[],fish=[],gulls=[];
const beamG=new T.CylinderGeometry(.16,.5,15,10,1,true).translate(0,7.5,0);
const beamM=(c,k)=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color(c)},k:{value:k}},vertexShader:'varying float y;void main(){y=position.y/15.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float y;uniform vec3 c;uniform float k;void main(){gl_FragColor=vec4(c,pow(1.-y,2.2)*k);}'});
const beams=[null,beamM(0xffd890,.2),beamM(0xffb030,.42),beamM(0xff4fa0,.75),beamM(0x7fe6ff,1)];
const free=(x,z,r)=>walls.every(w=>Math.hypot(w.x-x,w.z-z)>w.r+r);
const gullG=bake([[sph(.2,12,8),M(0,0,0,0,0,0,.75,.75,1.9),0xf2f1ec],[sph(.12,10,8),M(0,.13,.36),0xf5f4f0],[new T.ConeGeometry(.04,.18,6),M(0,.12,.52,1.57),0xe8a02c],[new T.ConeGeometry(.13,.36,4),M(0,.02,-.45,-1.57,0,0,1,1,.3),0xd8d8d4],[cyl(.015,.015,.26,5),M(.06,-.2,0),0xe8a02c],[cyl(.015,.015,.26,5),M(-.06,-.2,0),0xe8a02c]]);
const wingG=(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,.18,.55,.03,.2,0,0,-.16,.55,.03,.2,.52,.03,-.12,0,0,-.16,.55,.03,.2,1.15,0,-.12,.52,.03,-.12],3));const c=[];for(let i=0;i<9;i++)c.push(...(i===7?[.1,.1,.1]:[.72,.75,.78]));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g})(),mWing=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.8});
function mkGull(x,z){const o=new T.Group();o.add(mesh(gullG,mMat));o.w=[1,-1].map(d=>{const w=mesh(wingG,mWing);w.scale.x=d;w.d=d;w.position.y=.06;o.add(w);return w});o.position.set(x,gy(x,z)+.4,z);o.rotation.y=R(P2);o.scale.setScalar(1.15);world.add(o);gulls.push({o,fly:0,t:R(9),vx:0,vz:0,vy:0})}
/* ---------- dificultad: todo sale del nivel ---------- */
const NMAX=20,LV=()=>S.daily?8:save.niv,DF=()=>clamp((LV()-1)/14),dif=(a,b)=>a+(b-a)*DF();
const NCAN=[0,1,2,3,3,4,4,5,5,5,6,6,6,7],NOV={2:'Aparece un cangrejo, lento y lejos.',3:'Los cangrejos ya te hacen soltar cosas.',4:'Ahora hay mareas de noche.',5:'En la bahía despertó un pulpo ladrón.',6:'Puede haber niebla y una ola chica.',8:'Ahora hay tormentas.',9:'A veces el mar se adelanta.',10:'Ahora hay mareas cortas, que pagan doble.'};
function suavizar(){if(S.tipo==='barco')return;const n=NCAN[LV()-1]??7;for(const c of crabs.splice(0,7-n))world.remove(c.o);if(S.pulpo&&LV()<5){world.remove(S.pulpo.o);S.pulpo=null}for(const g of S.grietas.splice(Math.round(dif(5,13))))world.remove(g.m)}
const soltarItem=(k,x,z,y)=>{const o=itemObj(k),I=ITEMS[k];y??=gy(x,z);o.position.set(x,y-.06,z);o.rotation.y=R(-.6,.6);o.scale.setScalar(1.45);world.add(o);const tier=I.z===9?4:I.v>=600?3:I.v>=180?2:I.v>=90?1:0;let b=null;if(tier){b=new T.Mesh(beamG,beams[tier]);b.position.set(x,y,z);if(tier===4)b.scale.set(2,1.5,2);world.add(b)}items.push({k,o,b,x,z,y,p:0,I})};
function build(){
 if(world){scene.remove(world);world.traverse(o=>{if(o.own)o.geometry.dispose()})}world=new T.Group();scene.add(world);
 FY=null;plats=[];cajas=[];agua=0;const P=PL(),pl=S.playa,ice=P.ice,isla=S.tipo==='isla';setAmb(S.tipo==='barco'?'bodega':S.marea==='normal'?P.amb:S.marea);cliffs.forEach(c=>c.color.setRGB(...P.roca));sx=R(500);items=[];crabs=[];walls=[];fish=[];gulls=[];S.rays=[];S.barcos=[];flats=[];if(S.tipo==='barco'){world.drop=soltarItem;buildBarco();return}const lejosIsla=z=>!isla||Math.abs(z-IZ)>34;if(isla)walls.push(S.isla={x:R(-14,14),z:IZ+8,r:21});const tem=pl==='ciudad'?[-88,-190].filter(lejosIsla).map(z=>{const x=R(-22,22),f={x,z,ry:R(-.4,.4),r:10.5};f.y=gy(x,z)+.3;return f}):[];flats=tem;shapeLand();bedSea();camp.position.y=gy(8,7)-.2;
 const put=(g,m,x,z,dy=0,ry=R(P2),s=1)=>{const o=mesh(g,m);o.own=1;o.position.set(x,gy(x,z)+dy,z);o.rotation.y=ry;o.scale.setScalar(s);world.add(o);return o};
 const spots=[],at=(x,z,ry,lx,lz)=>[x+lx*Math.cos(ry)+lz*Math.sin(ry),z-lx*Math.sin(ry)+lz*Math.cos(ry)];
 const wreck=(z,s)=>{if(!lejosIsla(z))return;const x=R(-26,26),ry=R(-.75,.75),o=put(wreckG(),mWood,x,z,-.2,ry,s);o.rotation.z=R(-.12,.12);
  for(let i=-6;i<=6;i++)for(const d of[-1,1]){if(d>0&&i>-3&&i<4)continue;const u=i/6.6,w=5*Math.pow(1-Math.pow(Math.abs(u),2.6),.6)*s*d,q=at(x,z,ry,w,u*15*s);walls.push({x:q[0],z:q[1],r:1.05*s})}
  for(const l of[-5,0,4]){const q=at(x,z,ry,0,l*s);spots.push({x:q[0],z:q[1]})}};
 const col=(x,z,h,b)=>{put(colG(h,b),mStone,x,z,-.1);walls.push({x,z,r:.85})};
 if(pl==='bahia'){for(const[z,s]of[[-82,.78],[-138,1],[-196,1.12]])wreck(z,s);const x=R()<.5?R(-34,-24):R(24,34),z=isla?-222:-172;put(whaleG(),mMat,x,z,-.1,R(-.4,.4),1.25);spots.push({x,z:z+3});walls.push({x,z:z-16,r:2})}
 if(pl==='glaciar'){wreck(-150,1.05);for(const[z,n]of[[-78,3],[-205,4]]){const x=R(-20,20);for(let i=0;i<n+2;i++){const t=i/(n+2)*P2+R(.5),r=R(3,4.6),X=x+Math.sin(t)*10,Z=z+Math.cos(t)*9;put(tintG(rockG(1,1.5),0x5fa9d6,0xf2f8fc,1.2),mIce,X,Z,-.4,R(P2),r);walls.push({x:X,z:Z,r:r*.8})}for(const[a,b]of[[0,0],[3,-3],[-3,2]])spots.push({x:x+a,z:z+b})}
  const x=R()<.5?-34:34;put(whaleG(),mMat,x,-120,-.3,R(-.4,.4),1.2);spots.push({x,z:-117})}
 if(pl==='ciudad'){for(const{x,z,ry}of tem){const o=put(templeG(),mStone,x,z,-1.27,ry);for(let i=0;i<5;i++)for(const d of[-1,1]){const q=at(x,z,ry,-6+i*3,d*4.6);if(R()<.88){const h=R()<.6?5.6:R(1.5,4.5);const c=put(colG(h,h<5),mStone,q[0],q[1],0,ry);c.position.y=o.position.y+1.2;walls.push({x:q[0],z:q[1],r:.8})}}for(const a of[-4.5,0,4.5]){const q=at(x,z,ry,a,0);spots.push({x:q[0],z:q[1],y:o.position.y+1.36})}}
  for(const z of[-60,-140,-165]){const x=R(-30,30);if(!free(x,z,5))continue;const ry=R(-.5,.5);put(archG(),mStone,x,z,-.4,ry);for(const d of[-3,3]){const q=at(x,z,ry,d,0);walls.push({x:q[0],z:q[1],r:1.1})}spots.push({x,z:z-3})}
  for(let i=0;i<4;i++){const x=(i%2?1:-1)*R(12,36),z=-45-i*48;if(free(x,z,3)){const o=put(statueG(),mStone,x,z,-.3,R(-.6,.6));o.rotation.z=R(-.14,.14);walls.push({x,z,r:1.7})}}
  for(let i=0;i<14;i++){const x=R(-46,46),z=R(-25,-230);if(free(x,z,2))col(x,z,R(1.2,5),1)}}
 if(pl==='cementerio'){for(const[z,s]of[[-92,.85],[-152,1],[-208,1.1]].filter(q=>lejosIsla(q[0]))){const x=R(-22,22),ry=R(-1,1),[ga,gb]=shipG(),o=put(ga,mSteel,x,z,-.9,ry,s),top=put(gb,mSteel,x,z,-.9,ry,s);o.rotation.z=top.rotation.z=R(-.12,.12);S.barcos.push({o,top,x,z,ry,s,t:0,e:0,f:0,y0:o.position.y});for(let i=-6;i<=6;i++)for(const d of[-1,1]){if(d>0&&i>-3&&i<2)continue;const q=at(x,z,ry,d*(i>4?2.2:3.7)*s,i/6*16*s);walls.push({x:q[0],z:q[1],r:1.35*s})}for(const l of[-6,-1,5]){const q=at(x,z,ry,0,l*s);spots.push({x:q[0],z:q[1]})}}
  wreck(-55,.7);const K=[0x9c3f24,0x2f5f7a,0x8a7a3a,0x3f6b4a];for(let i=0;i<9;i++){const x=R(-46,46),z=R(-35,-228);if(!free(x,z,4.5))continue;const ry=R(P2),o=put(contG(K[i%4]),mSteel,x,z,-.35,ry);o.rotation.z=R(-.12,.12);for(const l of[-2.2,0,2.2]){const q=at(x,z,ry,0,l);walls.push({x:q[0],z:q[1],r:1.5})}}}
 const rg=[rockG(1),rockG(1,.95),rockG(1,1.35)];if(ice)rg.forEach(g=>tintG(g,0x4a90bd,0xeef6fb,1.4));for(let i=0;i<(pl==='ciudad'?30:58);i++){const x=R(-HALF,HALF),z=R(-14,-245),r=R(.7,1)*(R()<.2?R(2.5,4):R(.8,2.2));if(Math.hypot(x,z+30)<9||!free(x,z,r+2.6)||spots.some(s=>Math.hypot(s.x-x,s.z-z)<r+6))continue;put(rg[i%3],ice?mIce:mRock,x,z,-r*.12,R(P2),r*1.15);walls.push({x,z,r:r*.8,h:r<1.7?r*.62:0})}
 freeRnd(()=>{if(!ice){const cg=[coralG(),coralG(),coralG(),coralG()];for(let i=0;i<(pl==='cementerio'?25:70)*DENS;i++){const x=R(-HALF,HALF),z=R(-55,-240);if(free(x,z,.4))put(cg[i%4],mMat,x,z,0,R(P2),R(.8,2.1))}}});
 const ag=anchorG();for(let i=0;i<(pl==='cementerio'?9:4);i++){const x=R(-45,45),z=R(-60,-225);if(pl!=='ciudad'&&free(x,z,2)){const o=put(ag,mMat,x,z,-.5,R(P2),R(.9,1.5));o.rotation.z=R(.3,.7);walls.push({x,z,r:.8})}}
 const inst=(g,m,n,fn)=>{n=Math.ceil(n*DENS);const o=new T.InstancedMesh(g,m,n),C=new T.Color();o.own=1;o.receiveShadow=true;o.frustumCulled=false;for(let i=0;i<n;i++){const x=R(-HALF,HALF),z=-6-Math.pow(R(),.8)*236,a=fn(x,z);o.setMatrixAt(i,a[0]);o.setColorAt(i,C.set(a[1]))}world.add(o);return o};
 freeRnd(()=>{const kelp=[];for(let i=0;i<7;i++){const t=i*.9,l=R(.8,1.8);const g=new T.PlaneGeometry(.22,l,1,5),q=g.attributes.position;for(let j=0;j<q.count;j++){const v=q.getY(j)/l+.5;q.setXYZ(j,q.getX(j)*(1.2-v)+Math.sin(v*5+i)*.16,.05+.16*Math.sin(v*3.1)+Math.abs(q.getX(j))*.25,v*l)}g.computeVertexNormals();kelp.push([g,M(0,0,0,0,t),0xffffff])}
 inst(bake(kelp),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.28,vertexColors:true}),ice?70:340,(x,z)=>[M(x,gy(x,z)+.02,z,0,R(P2),0,R(.4,1.05)),[0x3c4a1c,0x56591f,0x2f4a2c,0x5e3b22][R(4)|0]]);
 const star=[];for(let i=0;i<5;i++)star.push([new T.ConeGeometry(.12,.5,6).rotateX(Math.PI/2).translate(0,0,.25),M(0,.05,0,0,i*P2/5,0,1,.6,1),0xffffff]);star.push([sph(.13,8,6),M(0,.05,0,0,0,0,1,.5,1),0xffffff]);
 inst(bake(star),mMat,ice?20:90,(x,z)=>[M(x,gy(x,z),z,0,R(P2),0,R(.7,1.5)),[0xe0662f,0xc93b3b,0xd99a3a,0x8a4a8c][R(4)|0]]);
 inst(new T.IcosahedronGeometry(.16,1),std(0xffffff,ice?.15:.45),380,(x,z)=>[M(x,gy(x,z),z,R(3),R(3),0,R(.5,2.2),R(.4,1.1)),(ice?[0xdcebf5,0x9cc4de,0xffffff,0x7fa9c2]:[0x6d675f,0x8c7f6f,0xb9ad98,0x46463f])[R(4)|0]]);
 if(pl==='ciudad')inst(box(1.6,.16,1.6),mStoneP,420,(x,z)=>[M(Math.round(x/1.8)*1.8,gy(Math.round(x/1.8)*1.8,Math.round(z/1.8)*1.8)-.03,Math.round(z/1.8)*1.8,R(-.05,.05),0,R(-.05,.05)),[0xcfc6b0,0xb5ad97,0xa3a286][R(3)|0]])});
 const fg=bake([[sph(.3,12,8),M(0,.2,0,0,0,0,.45,.75,1.4),0xb9ccd2],[new T.ConeGeometry(.24,.35,4),M(0,.2,-.52,1.57,0,0,.3,1,1),0x8fa7b0]]);if(!ice)for(let i=0,n=0;i<900&&n<16;i++){const x=R(-45,45),z=R(-20,-230);if(pud(x,z)>.8){const o=mesh(fg,mMat);o.position.set(x,gy(x,z),z);o.rotation.y=R(P2);o.t=R(9);o.y0=o.position.y;world.add(o);fish.push(o);n++}}
 /* tesoros: los comunes y los propios de esta playa */
 const drop=soltarItem;
 world.drop=drop;const pick=a=>a[R(a.length)|0],byZ=z=>{const a=Object.keys(ITEMS).filter(k=>ITEMS[k].z===z),m=a.filter(k=>ITEMS[k].p===pl),c=a.filter(k=>!ITEMS[k].p);return pick(m.length&&R()<.4?m:c)};
 const scatter=(n,z0,z1,f)=>{for(let i=0;i<n;i++)for(let j=0;j<30;j++){const x=R(-44,44),z=R(z0,z1);if(free(x,z,1.6)&&items.every(t=>Math.hypot(t.x-x,t.z-z)>5)){drop(f(),x,z);break}}};
 const far=spots.reduce((a,s,i)=>s.z<spots[a].z?i:a,0);spots.forEach((s,i)=>drop(byZ(i===far?3:s.z>-100?1:R()<.55?2:1),s.x,s.z,s.y));
 scatter(16,-14,-75,()=>R()<.2?'monedas':byZ(0));scatter(11,-60,-150,()=>byZ(R()<.45?0:1));scatter(9,-140,-222,()=>byZ(R()<.35?1:2));scatter(1,-205,-226,()=>byZ(3));scatter(1,-95,-150,()=>P.big);armarPeligros(pl,put,at,spots,S.tut);
 for(let i=0;i<7;i++){const x=R(-40,40),z=-62-i*24;const o=mkCrab();o.scale.setScalar(R(.85,1.25));world.add(o);crabs.push({o,x,z,hx:x,hz:z,a:R(9),cd:0,t:R(9)})}
 for(let i=0;i<5;i++){const x=R(-30,30),z=-44-i*36;for(let j=0;j<3;j++)mkGull(x+R(-4,4),z+R(-4,4))}
 if(isla){walls.splice(walls.indexOf(S.isla),1);armarIsla(put)}}
/* ---------- un peligro propio en cada playa ---------- */
/* Bahía: el pulpo que roba y huye */
const mPul=std(0xa8432f,.32,{normalMap:rockN,normalScale:new T.Vector2(.8,.8),envMapIntensity:1.2});
function mkPulpo(){const o=new T.Group();const b=new T.Mesh(sph(.95,22,16),mPul);b.scale.set(.95,1.15,1.25);b.position.set(0,1.35,-.35);b.rotation.x=-.5;b.castShadow=true;o.add(b);const h=new T.Mesh(sph(.6,16,12),mPul);h.position.set(0,.8,.25);h.castShadow=true;o.add(h);
 for(const x of[-.42,.42]){const e=new T.Mesh(sph(.17,12,8),std(0xf0c24a,.2)),q=new T.Mesh(box(.2,.05,.06),std(0x0c0a08,.2));e.position.set(x,1.02,.58);q.position.set(x*1.12,1.02,.72);o.add(e,q)}
 const g=new T.CylinderGeometry(.13,.19,.62,8,1).translate(0,.31,0);o.t=[];for(let i=0;i<8;i++){const a=i/8*P2+.2;let p0=new T.Group();p0.position.set(Math.sin(a)*.5,.6,Math.cos(a)*.5+.15);p0.rotation.y=a;o.add(p0);const L=[];let s=1;for(let j=0;j<6;j++){const k=new T.Group();if(j)k.position.y=.56;const m=new T.Mesh(g,mPul);m.castShadow=j<3;k.add(m);k.scale.setScalar(j?.86:1);p0.add(k);L.push(k);p0=k}o.t.push(L)}return o}
function animPulpo(o,vel){o.t.forEach((L,i)=>L.forEach((k,j)=>{const w=Math.sin(T_*(4+vel*.8)+i*1.7-j*.7);k.rotation.x=(j?.1:1.75)+w*(j?.2:.16)-(j>3?.35:0);k.rotation.z=Math.cos(T_*3+i*2.1-j*.6)*.13}))}
/* Glaciar: textura de grieta */
const grT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=seeded(11);g.lineCap='round';const br=(x,y,a,l,w)=>{while(l>0&&w>.5){const X=x+Math.cos(a)*9,Y=y+Math.sin(a)*9;g.strokeStyle='rgba(16,62,92,.95)';g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.strokeStyle='rgba(235,250,255,.8)';g.lineWidth=w*.35;g.beginPath();g.moveTo(x+1.5,y-1.5);g.lineTo(X+1.5,Y-1.5);g.stroke();x=X;y=Y;a+=(r()-.5)*.9;l-=9;w*=.955;if(r()<.22)br(x,y,a+(r()<.5?.9:-.9),l*.6,w*.7)}};for(let i=0;i<7;i++)br(128,128,i/7*P2+r()*.5,125,7);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
const mGri=new T.MeshStandardMaterial({map:grT,transparent:true,depthWrite:false,roughness:.2,polygonOffset:true,polygonOffsetFactor:-2});
const mPozo=new T.MeshBasicMaterial({color:0x04202f}),mPozo2=std(0x3f8fbd,.15);
/* apoya una malla plana sobre el terreno */
const pegar=(g,x,z,a=.07)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,gy(x+p.getX(i),z+p.getZ(i))-gy(x,z)+a+p.getY(i));g.computeVertexNormals();return g};
/* Ciudad: cámara sellada */
function camaraG(){const w=[],tch=[];for(let i=0;i<5;i++)for(const x of[-3.6,3.6])w.push([box(.8,.9,7.6),M(x,.1+i*.9,0,0,0,0),i%2?MB:MB2]);for(let i=0;i<5;i++)w.push([box(8,.9,.8),M(0,.1+i*.9,-3.6),i%2?MB:MB2]);for(const x of[-2.7,2.7]){w.push([box(2,.9,.8),M(x,.1,3.6),MB2]);tch.push([box(2,3.7,.8),M(x,2.4,3.6),MB2])}tch.push([box(8.4,.9,1),M(0,4.4,3.6),MB]);for(const x of[-3.1,3.1])tch.push([cyl(.42,.48,4.6,16),M(x,2,4.3),MB]);
 tch.push([box(8.8,.6,8.6),M(0,4.9,0),MB2],[new T.ConeGeometry(6.1,1.8,4),M(0,6.1,0,0,Math.PI/4),MB]);return[bake(w),bake(tch)]}
const mPlaca=[std(0x7f8c94,.6,{emissive:0x1a5cff,emissiveIntensity:.9}),std(0xc9b06a,.5,{emissive:0xffa020,emissiveIntensity:.8})];
function armarPeligros(pl,put,at,spots,tut){S.pulpo=null;S.grietas=[];S.cam=null;S.enBarco=null;if(tut)return;
 const lib=(x,z,r)=>free(x,z,r)&&items.every(i=>Math.hypot(i.x-x,i.z-z)>r+1.5);
 if(pl==='bahia'){const s=spots[[0,3,6][R(3)|0]]||spots[0],o=mkPulpo();o.scale.setScalar(1.15);o.visible=false;world.add(o);S.pulpo={o,x:s.x,z:s.z,hx:s.x,hz:s.z,e:0,t:0,a:0}}
 if(pl==='glaciar')for(let i=0,n=0;i<300&&n<13;i++){const x=R(-40,40),z=R(-32,-215);if(!lib(x,z,3.6)||S.grietas.some(g=>Math.hypot(g.x-x,g.z-z)<11))continue;n++;const m=new T.Mesh(pegar(new T.PlaneGeometry(7.6,7.6,8,8).rotateX(-Math.PI/2),x,z),mGri);m.position.set(x,gy(x,z),z);m.rotation.y=0;m.own=1;m.receiveShadow=true;world.add(m);S.grietas.push({x,z,m,t:0,e:0,cd:0})}
 if(pl==='ciudad'){let x=0,z=-128;for(let i=0;i<200;i++){x=R(-30,30);z=R(-112,-150);if(lib(x,z,8))break}const[a,b]=camaraG(),pa=put(a,mStone,x,z,-.35,0),te=put(b,mStone,x,z,-.35,0),pu=put(bake([[box(3.5,4.3,.5),M(0,1.8,3.6),0x8f9a86],[tor(.8,.12),M(0,2.2,3.9),0xc9a24a],[box(.14,2.4,.1),M(0,2.2,3.88),0xc9a24a]]),mStone,x,z,-.35,0);
  for(let i=-3;i<=3;i++){walls.push({x:x-3.6,z:z+i*1.2,r:.75},{x:x+3.6,z:z+i*1.2,r:.75},{x:x+i*1.2,z:z-3.6,r:.75})}walls.push({x:x-2.7,z:z+3.7,r:1},{x:x+2.7,z:z+3.7,r:1});const pw=[-1.2,0,1.2].map(d=>({x:x+d,z:z+3.6,r:.8,puerta:1}));walls.push(...pw);
  const pr=[['idolo','corona','tridente'][R(3)|0],'monedas','monedas'];pr.forEach((k,i)=>world.drop(k,x+[0,-1.7,1.7][i],z+[-1.4,.4,.4][i]));
  const pls=[];for(let j=0;j<400&&pls.length<3;j++){const A=R(P2),d=R(11,24),X=clamp(x+Math.sin(A)*d,-44,44),Z=z+Math.cos(A)*d;if(!lib(X,Z,2)||pls.some(q=>Math.hypot(q.x-X,q.z-Z)<8)||Z>-40)continue;const m=new T.Mesh(bake([[box(2.5,.3,2.5),0,0xffffff],[box(1.5,.34,1.5),M(0,.02,0,0,.785),0xd0dcff]]),mPlaca[0]);m.own=1;m.position.set(X,gy(X,Z)+.08,Z);m.receiveShadow=true;world.add(m);const bm=new T.Mesh(beamG,beamAz);bm.position.set(X,m.position.y,Z);bm.scale.y=.5;world.add(bm);pls.push({x:X,z:Z,m,bm,on:0})}
  S.cam={x,z,te,pu,pw,pls,y0:pu.position.y,ab:0}}}
const beamAz=beamM(0x4f8dff,.6);
/* un paso de cada peligro */
function peligros(dt,dead){const ok=!dead&&!p.stun&&!S.rope;
 const q=S.pulpo;if(q){q.t+=dt;const d=Math.hypot(p.x-q.x,p.z-q.z);
  if(q.e===0&&ok&&d<dif(8,12)&&p.z<-20&&S.bag.some(k=>ITEMS[k].z!==9)){q.e=1;q.t=0;q.o.visible=true;puff(q.x,gy(q.x,q.z),q.z,24,4);pop('!',q.x,gy(q.x,q.z)+3.4,q.z,'#ff5a36');tone(120,0,.5,.25,'sawtooth',60)}
  if(q.e===1){const u=Math.max(d,.01);if(q.t>dif(1.1,.3)){const v=dif(9,14)*dt;q.x+=(p.x-q.x)/u*v;q.z+=(p.z-q.z)/u*v}q.a=Math.atan2(p.x-q.x,p.z-q.z);if(ok&&d<2.3&&p.h<1.1){let i=-1;S.bag.forEach((k,j)=>{if(ITEMS[k].z!==9&&(i<0||ITEMS[k].v>ITEMS[S.bag[i]].v))i=j});if(i>=0){q.k=S.bag.splice(i,1)[0];restack();q.it=itemObj(q.k);q.it.position.set(0,2.4,-.2);q.o.add(q.it);S.st.golpes++;golpe((p.x-q.x)*4,(p.z-q.z)*4,.7);say(t('¡Un pulpo te robó: {0}!',t(ITEMS[q.k].n)),1900);q.e=2;q.t=0;q.dir=Math.random()<.5?-1:1}}else if(q.t>5){q.e=4;q.t=0}}
  if(q.e===2){const A=Math.atan2(q.x-p.x,q.z-p.z)+Math.sin(q.t*2.2)*.7*q.dir,v=8.6;q.x=clamp(q.x+Math.sin(A)*v*dt,-HALF+3,HALF-3);q.z=clamp(q.z+Math.cos(A)*v*dt,-225,-22);q.a=A;for(const w of walls){const ex=q.x-w.x,ez=q.z-w.z,r=w.r+.9,e=Math.hypot(ex,ez);if(e<r&&e>0){q.x=w.x+ex/e*r;q.z=w.z+ez/e*r}}
   if(ok&&(q.t>.9&&d<2.7||q.pegado)){q.pegado=0;S.bag.push(q.k);restack();q.o.remove(q.it);S.bonus+=60;S.st.pulpo=1;say(t('¡Lo recuperaste! +{0}',plata(60)),1600);[523,784,1047].forEach((f,i)=>tone(f,i*.07,.3,.13,'triangle'));q.e=4;q.t=0}else if(q.t>11||q.z<wz+4){say(t('El pulpo se escapó'),1500);q.e=4;q.t=0}}
  if(q.e===4&&q.t>1.2){q.e=5;q.o.visible=false}
  if(q.e&&q.e<5){const hu=q.e===4?q.t/1.2*2.6:q.e===1?Math.max(0,1-q.t*3)*2:0;q.o.position.set(q.x,gy(q.x,q.z)-hu,q.z);q.o.rotation.y=q.a;animPulpo(q.o,q.e===1||q.e===2?2:.5)}}
 for(const g of S.grietas){g.cd=Math.max(0,g.cd-dt);const d=Math.hypot(p.x-g.x,p.z-g.z),W=carW()*(S.sled?.42:1);
  if(!g.e&&ok&&d<3.3&&p.h<.3){if(W>=14){g.t+=dt;if(g.t<dt*1.5){shot('grava',1.4,.45);say(t('¡El hielo cruje!'),900);buzz(60)}g.m.position.y=gy(g.x,g.z)+Math.sin(S.t*60)*.03;if(g.t>.62){g.e=1;g.cd=3;shot('grava',2,.3);shot('trueno',.6,1.7,0,1);puff(g.x,gy(g.x,g.z),g.z,34,5);const n=26,sh=new T.Shape();for(let i=0;i<n;i++){const a=i/n*P2,r=2.25+Math.sin(a*3+1)*.3+Math.sin(i*2.4)*.16;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(r,0)}const h=new T.Mesh(pegar(new T.ShapeGeometry(sh).rotateX(-Math.PI/2),g.x,g.z,.1),mPozo),b=new T.Mesh(pegar(new T.ShapeGeometry(sh).rotateX(-Math.PI/2).scale(1.13,1,1.13),g.x,g.z,.085),mPozo2);for(const m of[b,h]){m.own=1;m.position.set(g.x,gy(g.x,g.z),g.z);world.add(m)}}}else if(!g.cd){g.cd=4;shot('grava',.7,.6);if(!S.av&&save.runs<25){S.av=1;say(t('Vas liviano: aguanta'),1100)}}}
  else if(!g.e)g.t=Math.max(0,g.t-dt);
  if(g.e&&ok&&d<2.4&&p.h<.2&&(g.cd===0||g.cd>2.9)){g.cd=3.5;S.st.golpes++;golpe(0,0,1.5);S.hoyo=1.5;if(S.bag.length)dropOne(1)}}
 const C=S.cam;if(C){for(const l of C.pls)if(!l.on&&ok&&Math.abs(p.x-l.x)<1.6&&Math.abs(p.z-l.z)<1.6&&p.h<.2){l.on=1;l.m.material=mPlaca[1];l.m.position.y-=.14;l.bm.visible=false;const n=C.pls.filter(x=>x.on).length;tone(330*Math.pow(1.25,n),0,.5,.16,'triangle');thud(110,1,.3);buzz(40);if(n>=C.pls.length){C.ab=.01;for(const w of C.pw)walls.splice(walls.indexOf(w),1);S.st.camara=1;say(t('¡Se abrió la cámara!'),2000);[392,523,659,784].forEach((f,i)=>tone(f,.15+i*.1,.5,.13,'triangle'));shot('grava',1.6,.35)}else say(t('Placa {0} de 3',n),1200)}
  if(C.ab&&C.ab<1){C.ab=Math.min(1,C.ab+dt*.7);C.pu.position.y=C.y0-4.6*C.ab;S.shake=Math.max(S.shake,.12)}C.te.visible=!(Math.abs(p.x-C.x)<4.4&&Math.abs(p.z-C.z)<5)}
 S.enBarco=null;for(const b of S.barcos||[]){const dx=p.x-b.x,dz=p.z-b.z,c=Math.cos(b.ry),s=Math.sin(b.ry),lx=dx*c-dz*s,lz=dx*s+dz*c,ad=Math.abs(lx)<3.5*b.s&&Math.abs(lz)<15*b.s;b.top.visible=!(ad||b.cer&&!b.e);b.cer=Math.abs(lx)<5*b.s&&Math.abs(lz)<17*b.s;
  if(b.e){if(b.f<1){b.f=Math.min(1,b.f+dt*1.6);b.top.position.y=b.y0-3.4*b.f*b.f;b.o.position.y=b.y0-1.1*b.f*b.f;b.top.rotation.x=.12*b.f}b.top.visible=true;continue}
  if(ad&&!dead){S.enBarco=b;b.t+=dt;b.den=1;const r=11-b.t;if(b.t>1&&Math.floor(r)!==b.u){b.u=Math.floor(r);if(r<8)say(t('¡Se viene abajo! {0}',Math.max(0,Math.ceil(r))),850);shot('grava',.5+b.t*.06,.35);S.shake=Math.max(S.shake,.1+b.t*.03)}if(Math.random()<dt*b.t*1.2)puff(p.x+R(-3,3),gy(p.x,p.z)+3,p.z+R(-3,3),3,1.4);
   if(r<=0){b.e=1;b.f=0;shot('trueno',1.2,.7,0,2.5);thud(90,2.5,1.2);buzz([150,60,200]);S.shake=1.2;S.st.golpes++;say(t('¡Se derrumbó!'),1500);const L=Math.abs(lx)<.2?1:Math.sign(lx),X=b.x+L*6.4*b.s*c+lz*s,Z=b.z-L*6.4*b.s*s+lz*c;p.x=clamp(X,-HALF,HALF);p.z=Z;golpe(0,0,1.7);for(let i=0;i<2;i++)if(S.bag.length){S.bag.splice(Math.random()*S.bag.length|0,1);restack()}for(const i of items.slice()){const ax=i.x-b.x,az=i.z-b.z;if(Math.abs(ax*c-az*s)<3.4*b.s&&Math.abs(ax*s+az*c)<14*b.s){world.remove(i.o);if(i.b)world.remove(i.b);items.splice(items.indexOf(i),1)}}puff(p.x,gy(p.x,p.z)+1,p.z,60,7)}}
  else if(b.den&&!b.e){b.den=0;if(b.t>5){S.st.barco=1;pop(t('¡Saliste a tiempo!'),p.x,gy(p.x,p.z)+3,p.z,'#ffc021')}}
  if(!ad)b.t=Math.max(0,b.t-dt*.25)}
 S.hoyo=Math.max(0,(S.hoyo||0)-dt)}
/* ---------- tutorial ---------- */
const flecha=new T.Group();{const m=new T.Mesh(new T.ConeGeometry(.55,1.1,4),new T.MeshBasicMaterial({color:0xffc021,fog:false,depthTest:false}));m.rotation.x=Math.PI;m.renderOrder=7;const c=new T.Mesh(box(.36,.9,.36),m.material);c.position.y=.9;c.renderOrder=7;flecha.add(m,c);flecha.visible=false;scene.add(flecha)}
const PASOS=['Deslizá el dedo para correr hacia el fondo','Pasá por encima para juntarlo','Lo pesado lleva un momento: quedate al lado','Tocá Saltar. Sirve para las rocas y los cangrejos','Tocá Golpear: con el remo das vuelta a los cangrejos','Con peso corrés más lento. Si no llegás, tocá Soltar','¡Las gaviotas se van! Volvé a la playa antes que la ola'];
function paso_(n){S.tut=n;S.tt=0;$('tut').hidden=!n;if(!n){flecha.visible=false;return}$('tutT').textContent=t(enPc&&n===1?'Corré hacia el fondo con WASD o las flechas':PASOS[n-1]);$('tutN').textContent=n+'/'+PASOS.length;$('jump').classList.toggle('luz',n===4);$('pega').classList.toggle('luz',n===5);$('drop').classList.toggle('luz',n===6);if(n>1){tone(659,0,.2,.12,'triangle');tone(880,.08,.3,.12,'triangle')}if(n===7){S.t=S.T-S.roll-3}}
function tutorial(dt){S.tt+=dt;const n=S.tut;if(n<7)S.t=0;let T0=null;const it=k=>items.find(i=>i.k===k&&i.tu);
 if(n===1&&(p.z<-7))paso_(2);if(n===2){T0=it('boya');if(S.bag.length)paso_(3)}if(n===3){T0=it('cofre');if(S.bag.includes('cofre'))paso_(4)}if(n===4&&p.h>.3)paso_(5);if(n===5&&S.gp>0)paso_(6);if(n===6&&S.tt>4.5)paso_(7);
 flecha.visible=!!T0||n===7&&p.z<2;if(T0)flecha.position.set(T0.x,gy(T0.x,T0.z)+3.4+Math.sin(T_*5)*.4,T0.z);else if(n===7)flecha.position.set(p.x,gy(p.x,p.z)+4.2,p.z+3+Math.sin(T_*6)*.6);flecha.rotation.set(n===7?-1.2:0,T0?T_*2:0,0)}
/* ---------- sonido: grabaciones reales ---------- */
let AC,au={},SB={};
const LOOPS=['olas','viento','aullido','lluvia','hondo'],SHOTS=['arena','grava','trueno','gaviotas','agua'];
function audio(){if(AC){AC.resume?.();return}try{AC=new(window.AudioContext||webkitAudioContext)()}catch(e){return}
 const m=au.m=AC.createGain(),cp=AC.createDynamicsCompressor(),mu=au.mus=AC.createGain();m.gain.value=.85*save.aj.fx;mu.gain.value=save.aj.mus;m.connect(cp);mu.connect(cp);cp.connect(AC.destination);
 const b=au.b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.97+(Math.random()*2-1)*.03;d[i]=l*9}
 for(const n of[...LOOPS,...SHOTS])fetch('a/s/'+n+'.mp3').then(r=>r.arrayBuffer()).then(a=>AC.decodeAudioData(a)).then(B=>{SB[n]=B;if(LOOPS.includes(n)){au[n]=mkLoop(B,1);if(n==='olas')au.ruge=mkLoop(B,.5)}}).catch(()=>{})}
function mkLoop(B,rate){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=B;s.loop=true;s.loopStart=.1;s.loopEnd=B.duration-.2;s.playbackRate.value=rate;f.type='lowpass';f.frequency.value=rate<1?500:12000;g.gain.value=0;s.connect(f).connect(g).connect(au.m);s.start(0,.1);return{g:g.gain,f:f.frequency}}
const shot=(n,v,rate=1,off=0,dur,lp)=>{if(!AC||!SB[n])return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=SB[n];s.playbackRate.value=rate;g.gain.value=v;let q=s.connect(g);if(lp){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;q=q.connect(f)}q.connect(au.m);dur?s.start(0,off,dur):s.start(0,off)};
const paso=(wet,ice)=>{const i=Math.random()*6|0,k=.88+Math.random()*.22;shot(ice?'grava':'arena',ice?.3:.42,k*(ice?1.15:.85),i*.3,.29,ice?0:5200);if(wet)shot('agua',1.1,1.5+Math.random()*.5,Math.random()*5,.16)};
const tone=(f,t,d,v=.18,ty='sine',f2)=>{if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0008,n+d);o.connect(g).connect(au.m);o.start(n);o.stop(n+d+.05)};
const thud=(f,v,d=.09)=>{if(!AC)return;const s=AC.createBufferSource(),l=AC.createBiquadFilter(),g=AC.createGain(),n=AC.currentTime;s.buffer=au.b;l.type='bandpass';l.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);s.connect(l).connect(g).connect(au.m);s.start(n,Math.random());s.stop(n+d)};
const buzz=p=>{if(save.aj.vib)try{navigator.vibrate?.(p)}catch(e){}};
/* ---------- música: compuesta en vivo, se tensa cuando vuelve la ola ---------- */
const MZ={n:0,s:0,ten:0};
const AC4=[[38,[62,65,69,72]],[34,[58,62,65,69]],[41,[60,65,69,72]],[36,[60,64,67,71]]],hz=m=>440*Math.pow(2,(m-69)/12);
function musIni(){const d=AC.createConvolver(),L=AC.sampleRate*1.9|0,b=AC.createBuffer(2,L,AC.sampleRate);for(let c=0;c<2;c++){const x=b.getChannelData(c);let l=0;for(let i=0;i<L;i++){l+=((Math.random()*2-1)-l)*.45;x[i]=l*Math.pow(1-i/L,2.6)}}d.buffer=b;const w=AC.createGain();w.gain.value=.5;MZ.in=AC.createGain();MZ.in.gain.value=2.1;MZ.in.connect(au.mus);MZ.in.connect(d).connect(w).connect(au.mus);MZ.n=AC.currentTime+.2}
const nota=(m,t0,d,v,ty,lp,at=.006)=>{const o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();o.type=ty;o.frequency.value=hz(m);o.detune.value=(Math.random()-.5)*8;f.type='lowpass';f.frequency.setValueAtTime(lp,t0);f.frequency.exponentialRampToValueAtTime(Math.max(120,lp*.35),t0+d);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+at);g.gain.exponentialRampToValueAtTime(.0006,t0+d);o.connect(f).connect(g).connect(MZ.in);o.start(t0);o.stop(t0+d+.03)};
const parche=(t0,a,b,d,v)=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(a,t0);o.frequency.exponentialRampToValueAtTime(b,t0+d*.6);g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0006,t0+d);o.connect(g).connect(MZ.in);o.start(t0);o.stop(t0+d+.02)};
const semilla=(t0,v)=>{const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=au.b;f.type='highpass';f.frequency.value=6000;g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0006,t0+.05);s.connect(f).connect(g).connect(MZ.in);s.start(t0,Math.random());s.stop(t0+.07)};
/* modo: 0 menú, 1 marea tranquila, 2 vuelve la ola */
function musica(modo,cerca){if(!AC||AC.state!=='running'||!save.aj.mus)return;const now=AC.currentTime;if(!MZ.in)musIni();if(MZ.n<now-.4)MZ.n=now+.05;
 while(MZ.n<now+.18){const bpm=modo===2?mix(124,150,cerca):modo?98:76,dt=60/bpm/4,i=MZ.s%16,c=AC4[(MZ.s/16|0)%4],t0=MZ.n;
  if(i===0){for(const m of[c[1][0]-12,c[1][1]-12,c[1][2]-12])nota(m,t0,dt*17,modo===2?.022:.03,'sawtooth',520,dt*3);nota(c[0],t0,dt*(modo===2?3:14),modo===2?.12:.09,'triangle',400)}
  if(modo<2){const pr=modo?.62:.4;if(i%2===0&&Math.random()<pr||i===0){const m=c[1][(i/2+(MZ.s/16|0))%4]+(Math.random()<.25?12:0);nota(m,t0,.9,modo?.05:.045,'triangle',2600);nota(m+12,t0,.35,.012,'sine',4000)}
   if(modo){if(i%4===2)semilla(t0,.05);if(i===0||i===10)parche(t0,96,58,.28,.1);if(i===8)nota(c[0]+12,t0,dt*5,.05,'triangle',500)}}
  else{if(i%2===0)nota(c[0]+(i%8===6?7:0),t0,dt*1.7,.12,'sawtooth',340+cerca*500);if(i%4===0)parche(t0,130,46,.3,.26);if(i===6||i===14||cerca>.4&&i%8===3)parche(t0,170,80,.2,.15);if(i%2)semilla(t0,.05+cerca*.05);
   if(i%4===0||cerca>.5&&i%2===0)nota(c[1][(MZ.s*3)%4]+12,t0,.3,.04+cerca*.015,'square',1500+cerca*1500)}
  MZ.n+=dt;MZ.s++}}

/* ---------- la casa que se arma con lo rescatado ---------- */
const CASA=[
 {k:'cabana',n:'Cabaña',q:{botella:2,caracol:4},b:'+5% de plata',plata:.05},
 {k:'muelle',n:'Muelle con boyas',q:{boya:4,monedas:3},b:'+5% de plata',plata:.05},
 {k:'faro',n:'Faro',q:{campana:1,timon:2},b:'2 segundos más antes de la ola',seg:2},
 {k:'jardin',n:'Jardín de ánforas',q:{anfora:3,caracol:8},b:'+5% de plata',plata:.05},
 {k:'taller',n:'Taller',q:{cofre:2,casco:1},b:'Herramientas 25% más baratas',desc:.25},
 {k:'vitrina',n:'Sala de tesoros',q:{cofreG:1,perla:1,canon:1},b:'+10% de plata',plata:.1},
 {k:'mirador',n:'Mirador',q:{idolo:1,corona:1},b:'3 segundos más antes de la ola',seg:3},
 {k:'coloso',n:'Monumento',q:{GIGANTE:1},b:'+15% de plata',plata:.15}];
const casaT=c=>CASA.reduce((s,p)=>s+(save.house[p.k]&&p[c]||0),0);
const GIG=['g_perla','g_meteoro','g_coloso','g_helice'],hay=k=>k==='GIGANTE'?GIG.reduce((s,g)=>s+hay(g),0):(save.seen[k]||0)-(save.used[k]||0),puede=c=>Object.entries(c.q).every(([k,n])=>hay(k)>=n);
const casaG=new T.Group();scene.add(casaG);casaG.visible=false;const casaP={};
{const W1=0x9a7b56,W2=0x7d6244,W3=0x8b6d4b,TE=0x4a5a63,tab=(w,h,x,y,z,ry=0)=>{const a=[],n=Math.round(h/.3);for(let i=0;i<n;i++)a.push([box(w,.28,.12),M(x,y+.15+i*.3,z,0,ry,R(-.004,.004)),[W1,W2,W3][i%3]]);return a};
 const P=(k,x,z,parts,mat=mWood,extra)=>{const g=new T.Group();g.add(mesh(bake(parts),mat));extra?.(g);g.position.set(x,0,z);casaP[k]=g;casaG.add(g)};
 const techo=(w,d,h,y)=>[[box(w,.14,d),M(-w*.24,y+h/2,0,0,0,.62,.62,1,1),TE],[box(w,.14,d),M(w*.24,y+h/2,0,0,0,-.62,.62,1,1),TE]];
 const luz=(g,x,y,z,w,h,ry=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:0xffc56a}));m.position.set(x,y,z);m.rotation.y=ry;g.add(m)};
 P('cabana',0,0,[...tab(6,3,0,0,2.2),...tab(6,3,0,0,-2.2),...tab(4.4,3,-3,0,0,1.57),...tab(4.4,3,3,0,0,1.57),...techo(8,5.6,1.9,3.05),[box(1.1,2.1,.14),M(1.4,1.05,2.28),0x3d5a5c],[box(7,.2,1.6),M(0,.05,3.1),W2],[box(.8,2.4,.8),M(-1.8,4.6,-.6),0x8d7a6b]],mWood,g=>{luz(g,-1.3,1.7,2.29,1.5,1.1)});
 P('muelle',10.6,-7,[...Array.from({length:15},(_,i)=>[box(2.2,.12,.62),M(0,.9,-5+i*.68,0,R(-.02,.02)),[W1,W2,W3][i%3]]),...[-1,1].flatMap(d=>[0,1,2,3].flatMap(i=>[[cyl(.13,.15,3.4),M(d*1.05,.2,-4.6+i*3),0x5a4532],[sph(.3),M(d*1.35,.8,-3.6+i*2.6),[0xe8502a,0xf0ece0,0x2f9c93][(i+(d>0))%3]]]))]);
 P('faro',-10.5,-5,[[cyl(1.25,1.8,9,28),M(0,4.5,0),0xefe9dc],[cyl(1.46,1.58,1.7,28),M(0,5.6,0),0xc23b2a],[cyl(1.7,1.76,1.5,28),M(0,2,0),0xc23b2a],[cyl(1.75,1.75,.2,28),M(0,9.1,0),0x39434a],[cyl(.95,.95,1.5,14,1),M(0,9.9,0),0x39434a],[new T.ConeGeometry(1.35,1,28),M(0,11.1,0),0xc23b2a],[box(.8,1.7,.3),M(0,.85,1.7),0x3d5a5c]],mStone,g=>{const l=new T.Mesh(sph(.62),new T.MeshBasicMaterial({color:0xffe9a8}));l.position.y=9.95;g.add(l);const b=new T.Mesh(new T.ConeGeometry(2.6,26,24,1,true).translate(0,-13,0).rotateZ(Math.PI/2),new T.MeshBasicMaterial({color:0xffe9a8,transparent:true,opacity:.1,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));b.position.y=9.95;g.add(b);casaP.haz=b});
 P('jardin',5.6,3.2,[...Array.from({length:3},(_,i)=>[lathe([[0,0],[.22,.03],[.5,.7],[.58,1.2],[.44,1.6],[.2,1.8],[.28,2.05]]),M(-1.4+i*1.4,.0,i%2*.5,0,0,0,.72),[0xc26b3e,0xb05a34,0xcc7d4e][i]]),...Array.from({length:30},(_,i)=>[sph(R(.1,.24),7,5),M(-1.4+(i%3)*1.4+R(-.3,.3),1.6+R(0,.55),i%3%2*.5+R(-.3,.3)),[0x4f7a3a,0x6b9445,0xd9583c,0xe8b23a][i%4]])],mMat);
 P('taller',-6.6,1,[...tab(3.6,2.4,0,0,1.5),...tab(3,2.4,-1.8,0,0,1.57),...tab(3,2.4,1.8,0,0,1.57),[box(4.6,.14,4),M(0,2.75,0,.16),TE],[box(2.2,.12,.8),M(0,1,2.2),W1],[box(.1,1,.1),M(-1,.5,2.2),W2],[box(.1,1,.1),M(1,.5,2.2),W2],[tor(.5,.05),M(1.2,1.7,1.64),0xb87a3a]]);
 P('vitrina',7.2,-1.5,[...tab(4,3.4,0,0,-1.6),...tab(3.2,3.4,-2,0,0,1.57),...tab(3.2,3.4,2,0,0,1.57),...techo(5.6,4.2,1.4,3.4)],mWood,g=>{luz(g,0,1.8,1.55,3.4,2.4);const it=['cofreG','idolo','corona'];it.forEach((k,i)=>{const o=itemObj(k);o.position.set(-1.1+i*1.1,.9,1.9);o.scale.setScalar(.75);g.add(o)});g.add(mesh(bake([[box(3.6,.9,.8),M(0,.45,1.95),0x5d4630]]),mWood))});
 P('mirador',-2,-9,[...[-1,1].flatMap(a=>[-1,1].map(b=>[box(.28,8,.28),M(a*1.4,4,b*1.4,b*.05,0,-a*.05),W2])),[box(4,.2,4),M(0,7.6,0),W1],...[-1,1].flatMap(d=>[[box(4,.12,.12),M(0,8.6,d*1.9),W3],[box(.12,.12,4),M(d*1.9,8.6,0),W3]]),...techo(5,4.4,1.2,9.6),...[-1,1].flatMap(a=>[-1,1].map(b=>[box(.14,2.2,.14),M(a*1.8,8.7,b*1.8),W2])),...Array.from({length:14},(_,i)=>[box(.9,.08,.1),M(0,.5+i*.52,1.62-i*.012),W3])]);
 P('coloso',3.5,8.2,[[box(3,.9,3),M(0,.2,0),0x9a958a],[box(2.3,.5,2.3),M(0,.85,0),0xb5b0a4]],mStone,g=>{const o=casaP.big=new T.Group();o.position.y=1.1;g.add(o)})}
function verCasa(){for(const c of CASA)casaP[c.k].visible=!!save.house[c.k];const b=casaP.big;b.clear();const k=save.big||GIG[0];b.add(itemObj(k));casaG.position.set(0,gy(0,22)-.05,20)}
/* ---------- encargos ---------- */
const ENC=[
 {t:'Traé 2 ánforas griegas en una marea',r:180,f:x=>x.c('anfora')>=2},
 {t:'Llegá a la playa con 30 kg encima',r:200,f:x=>x.kg>=30},
 {t:'Zafá con la ola a menos de 10 metros',r:250,f:x=>x.cerca<10},
 {t:'Volvé a la playa 3 veces en la misma marea',r:180,f:x=>x.viajes>=3},
 {t:'Juntá $600 en una marea',r:200,f:x=>x.val>=600},
 {t:'Rescatá 3 cosas de vidrio: botellas o boyas',r:120,f:x=>x.c('botella')+x.c('boya')>=3},
 {t:'Saltá por encima de 2 cangrejos',n:3,r:150,f:x=>x.salto>=2},
 {t:'Traé un hallazgo de $600 o más',r:300,f:x=>x.won.some(k=>ITEMS[k].v>=600)},
 {t:'Zafá sin que te toque ningún cangrejo y con $400',n:2,r:180,f:x=>!x.golpes&&x.val>=400},
 {t:'Llegá con 10 hallazgos a salvo',r:200,f:x=>x.won.length>=10},
 {t:'Rescatá el tesoro gigante de la playa',r:700,f:x=>x.won.some(k=>GIG.includes(k))},
 {t:'Juntá $1200 en una marea',r:400,f:x=>x.val>=1200},
 {t:'Traé un cofre y una campana juntos',r:260,f:x=>x.c('cofre')>=1&&x.c('campana')>=1},
 {t:'Zafá de una marea especial con $300',n:4,r:220,f:x=>x.marea!=='normal'&&x.val>=300},
 {t:'Recuperá lo que te robe el pulpo',n:5,r:260,p:'bahia',f:x=>x.pulpo},
 {t:'Abrí la cámara de la Ciudad Hundida',r:300,p:'ciudad',f:x=>x.camara},
 {t:'Salí de un buque antes de que se derrumbe',r:260,p:'cementerio',f:x=>x.barco},
 {t:'Dale vuelta a 3 cangrejos con el remo',n:3,r:180,f:x=>x.volt>=3}];
if(save.enc===null||!ENC[save.enc])save.enc=5;
/* ---------- estado ---------- */
const S={mode:'load',playa:PLAYAS[save.beach]?save.beach:'bahia',marea:'normal',rays:[],bag:[]},p={x:0,z:-26,vx:0,vz:0,a:Math.PI,step:0,stun:0,h:0,vh:0,lean:0};
const TOOLS={trineo:{n:'Trineo',d:'Lo que llevás pesa menos de la mitad por toda la marea',c:140},soga:{n:'Soga al muelle',d:'Te arrastra a toda velocidad hacia la playa',c:180},salva:{n:'Salvavidas',d:'Si te agarra la ola, te salva con todo lo que llevás. Se usa solo',c:320}},tc=k=>Math.round(TOOLS[k].c*(1-casaT('desc'))/10)*10;
const niv=k=>S.daily?2:save.up[k];
const carW=()=>S.bag.reduce((s,k)=>s+ITEMS[k].w,0),carV=()=>S.bag.reduce((s,k)=>s+ITEMS[k].v,0);
const speedF=()=>1/(1+carW()*(S.sled?.42:1)*.025*(1-.09*niv('pack')));
const PANT=['menu','hud','end','shop','album','casa','creditos','ajustes','tabla'];
const show=id=>{$('modal').hidden=true;for(const s of PANT)$(s).hidden=s!==id;S.casa=id==='casa';casaG.visible=S.casa};
const say=(t,ms=1600)=>{$('msg').textContent=t;$('msg').style.opacity=1;clearTimeout(say.t);say.t=setTimeout(()=>$('msg').style.opacity=0,ms)};
const v3=new T.Vector3(),plata=n=>'$'+Math.round(n).toLocaleString({es:'es-AR',en:'en-US',pt:'pt-BR'}[idioma()]);
const pop=(t,x,y,z,c='#fff6e6')=>{v3.set(x,y,z).project(cam);const e=document.createElement('div');e.className='pop';e.textContent=t;e.style.cssText=`left:${clamp((v3.x+1)*50,18,82)}%;top:${clamp((1-v3.y)*50,12,88)}%;color:${c}`;$('pops').append(e);setTimeout(()=>e.remove(),1100)};
/* lo que juntás entra en la mochila, que se va llenando; con el trineo, en un bulto; lo gigante se arrastra */
function restack(){const gi=S.bag.find(k=>ITEMS[k].z===9);if(S.gi!==gi){S.gi=gi;lastre.clear();sled.gig.clear();if(gi){const o=itemObj(gi);o.scale.setScalar(S.sled?.75:.95);(S.sled?sled.gig:lastre).add(o);if(!S.sled)lastre.position.set(p.x,gy(p.x,p.z),p.z+.5)}}const W=S.bag.reduce((s,k)=>s+(ITEMS[k].z===9?0:ITEMS[k].w),0);sled.bulto.visible=W>0;sled.bulto.scale.setScalar(.55+.6*clamp(W/40));sled.bulto.position.z=gi?-.75:0;S.lleno=S.sled?0:clamp(W/38)}
/* lo que levantás vuela hasta la mochila */
const vuelos=[];function volarA(o){o.b?.removeFromParent();vuelos.push({o:o.o,t:0,x:o.o.position.x,y:o.o.position.y,z:o.o.position.z,s:o.o.scale.x})}
/* la próxima marea se sabe desde el menú */
function sortearMarea(){const n=save.niv,a=[['noche',4],['niebla',6],['tormenta',8],['corta',10]].filter(q=>n>=q[1]).map(q=>q[0]);if(!a.length)return'normal';let m;do m=Math.random()<(n<8?.5:.34)?'normal':a[Math.random()*a.length|0];while(m===S.ult&&m!=='normal');return m}
const hoy=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
const por=m=>m>1?' ×'+(idioma()==='en'?String(m):String(m).replace('.',',')):'';
/* ---------- menús ---------- */
const img=(k,a='')=>`<img src="a/ui/${k}.webp" alt="${a}">`;
/* rango según todo lo que rescataste en tu vida */
const RANGOS=[['Grumete',0],['Marinero',1000],['Pescador',4000],['Buzo',10000],['Contramaestre',25000],['Capitán',50000],['Almirante',100000],['Leyenda del mar',200000]];
if(save.tot<0)save.tot=Object.entries(save.seen).reduce((s,[k,n])=>s+(ITEMS[k]?.v||0)*n,0);
const rango=()=>{let i=0;while(RANGOS[i+1]&&save.tot>=RANGOS[i+1][1])i++;const a=RANGOS[i][1],b=RANGOS[i+1]?.[1];return{i,f:b?(save.tot-a)/(b-a):1,b}};
/* regalo diario: siete premios que van girando */
const REG=[['bolsa',50],['trineo'],['bolsa',100],['soga'],['bolsa',150],['salva'],['regalo',500]],regalo=()=>save.reg.dia!==hoy();
const modal=h=>{$('mC').innerHTML=h;$('modal').hidden=false};
function verRegalo(){const n=save.reg.n%7,ok=regalo();modal(`<h2>${t('Regalo diario')}</h2><div id="dias">${REG.map((q,i)=>{const ya=ok?i<n:n?i<n:true;return`<div class="${ya?'ya':ok&&i===n?'hoy':''}">${img(q[0])}${q[1]?plata(q[1]):'×1'}</div>`}).join('')}</div>${ok?`<button class="big" data-m="reg">${t('Abrir')}</button>`:`<b>${t('Volvé mañana por el próximo')}</b><button class="sec" data-m="x">${t('Seguir')}</button>`}`)}
function abrirRegalo(){if(!regalo())return;const q=REG[save.reg.n%7];if(q[1])save.coins+=q[1];else save.tool[q[0]]++;save.reg={dia:hoy(),n:save.reg.n+1};store();fichaMenu();[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.08,.4,.13,'triangle'));buzz([20,40,30]);modal(`<h2>${q[1]?'+'+plata(q[1]):t(TOOLS[q[0]].n)+' ×1'}</h2><img src="a/ui/${q[0]}.webp" alt="" style="width:170px;height:170px;filter:drop-shadow(0 8px 6px #0008)" class="compra"><button class="big" data-m="x">${t('¡Genial!')}</button>`)}
function verRango(){const r=rango();modal(`<h2>${t(RANGOS[r.i][0])}</h2>${img('copa').replace('>',' style="width:110px">')}<b style="font-size:19px;line-height:1.25">${r.b?t('Rescatá {0} más y sos {1}',plata(r.b-save.tot),t(RANGOS[r.i+1][0])):t('Llegaste a lo más alto')}</b><button class="big" data-m="x">${t('Seguir')}</button>`)}
function verDia(){const d=save.daily;modal(`<h2>${t('Marea del día')}</h2>${img('dia').replace('>',' style="width:120px">')}<b style="font-size:19px;line-height:1.25">${t('Mismo mapa para todos')}${d&&d.dia===hoy()?'<br>'+t('Tu mejor: {0}',plata(d.mejor)):''}</b><button class="big" data-m="dia">${t('Jugar')}</button><button class="sec" data-m="tab">${t('Tabla')}</button><button class="sec" data-m="x">${t('Volver')}</button>`)}
$('modal').onclick=e=>{const b=e.target.closest('[data-m]')?.dataset.m;if(b==='reg')abrirRegalo();else if(b==='tab')tabla('menu');else if(b==='dia')ola(()=>start(true));else if(b||e.target.id==='modal')$('modal').hidden=true};
/* una ola tapa la pantalla mientras cambia lo de atrás */
let enOla=0;
function ola(f){if(enOla)return;document.activeElement?.blur?.();audio();if(calm){f();return}enOla=1;const o=$('oleada');o.className='va';thud(500,.5,.8);setTimeout(()=>{try{f()}finally{setTimeout(()=>{o.className='';enOla=0},560)}},430)}
/* la ropa cambia el dibujo de la campera y el color del sombrero */
const ROPA={amarillo:['Clásica',0,0xe9a00c],rojo:['Roja',800,0xb3200f],azul:['Marina',800,0x1450a0],verde:['Monte',1200,0x33702a],blanco:['Polar',1200,0xd8d8d0],negro:['Nocturna',2000,0x1c1e24],oro:['De oro',5000,0xffb52a]},telas={};
async function vestir(k=save.traje){if(!ROPA[k])k='amarillo';if(!rig.cuerpo)return;telas.amarillo??=rig.cuerpo.map;if(!telas[k])try{const x=await new T.TextureLoader().loadAsync('a/ropa/'+k+'.jpg');x.flipY=false;x.colorSpace=T.SRGBColorSpace;x.wrapS=x.wrapT=T.RepeatWrapping;x.anisotropy=4;telas[k]=x}catch(e){return}if(k!==save.traje&&ROPA[save.traje])return;rig.cuerpo.map=telas[k];const h=rig.hat.children[0].material;h.color.setHex(ROPA[k][2]);h.metalness=k==='oro'?.75:0}
/* la plata cuenta hasta el número final */
let ct;function contar(a,b){clearInterval(ct);const e=$('gain'),f=v=>e.textContent='+'+plata(v);if(calm||b-a<5)return f(b);let i=0;f(a);ct=setInterval(()=>{i++;f(a+(b-a)*(1-Math.pow(1-i/22,2)));if(i%3===0)tone(700+i*22,0,.05,.05,'triangle');if(i>=22)clearInterval(ct)},38)}
const leyenda=k=>`<div class="ley">${['barco','ladron','isla','libre'].map((q,i)=>`<i class="${save.piez[k]?.[q]?'on':''}" style="background-image:url(a/ui/l_${k}.webp);background-position:${i%2*100}% ${i>1?100:0}%"></i>`).join('')}</div>`;
function verLey(){const k=S.playa,n=piezas(k),L=LEY[k];modal(`<h2>${t(L.n)}</h2>${leyenda(k)}<b style="font-size:17px;line-height:1.3">${n===4?t('¡La tenés completa!'):t('Cada tipo de marea esconde una pieza. Con las cuatro ganás {0} y se abre la playa que sigue.',plata(L.v))}</b><div class="pzs">${Object.entries(TIPOS).map(([q,x])=>`<div class="${save.piez[k]?.[q]?'on':''}">${img(x.i)}<span>${t(x.n)}</span></div>`).join('')}</div><button class="sec" data-m="x">${t('Volver')}</button>`)}
function fichaMenu(){if(!sirve(save.enc)){nuevoEnc();store()}$('nvl').textContent=t('Nivel {0}',save.niv);const P=PL(),M0=MAREAS[S.marea],ok=save.beaches[S.playa],r=rango();$('purse').textContent=plata(save.coins);$('pn').textContent=t(P.n);$('pd').innerHTML=img(ok?S.marea:'candado')+`<span>${ok?`${t(M0.n)}${por(M0.m)}${M0.d?'. '+t(M0.d):''}`:t(P.d)}</span>`;$('toLey').innerHTML=leyenda(S.playa)+`<span>${piezas(S.playa)}/4</span>`;if(ok)$('play').innerHTML=`${img(TIPOS[S.prox].i)}<span>${t('Jugar')}<small>${t(TIPOS[S.prox].n)}</small></span>`;else $('play').textContent=t('Abrir por {0}',plata(P.cost));$('play').classList.toggle('caro',!ok);$('play').disabled=!ok&&save.coins<P.cost;$('enc').textContent=t(ENC[save.enc].t);$('encR').textContent='+'+plata(ENC[save.enc].r);
 $('rN').textContent=t(RANGOS[r.i][0]);$('rB').style.width=Math.max(5,r.f*100)+'%';$('toReg').classList.toggle('salta',regalo());$('toCasa').classList.toggle('nue',CASA.some(c=>!save.house[c.k]&&puede(c)));$('toShop').classList.toggle('nue',Object.values(save.up).some(l=>l<6&&save.coins>=cost(l)))}
$('toLey').onclick=verLey;$('toReg').onclick=verRegalo;$('rango').onclick=verRango;
/* golpecito de madera en cada botón */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||S.mode==='run'&&!S.paused)return;audio();thud(520,.9,.05);tone(210,0,.07,.12,'triangle',120)},true);
function menu(re){paso_(0);S.daily=0;S.mode='menu';S.playa=re?S.playa:save.beach;S.marea=S.marea0??=sortearMarea();S.prox??=sortearTipo();S.tipo='libre';if(S.prox==='ladron')prepararLadron();build();Object.assign(S,{bag:[],wv:0,brk:0,sled:0,ride:0,rope:0,cheer:0,launched:0,slow:0});Object.assign(p,{h:0,x:0,z:-26,vx:0,vz:0,a:.32,stun:0});wz=-92;wh=25;me.visible=true;restack();$('under').style.opacity=0;fichaMenu();show('menu');S.corte=1}
const cambiar=d=>{const k=Object.keys(PLAYAS),i=(k.indexOf(S.playa)+d+k.length)%k.length;S.playa=k[i];if(save.beaches[S.playa]){save.beach=S.playa;store()}menu(1)};
$('pA').onclick=()=>cambiar(-1);$('pB').onclick=()=>cambiar(1);
function start(daily,tut){audio();daily=daily===true;tut=tut===true||!daily&&!save.tut;S.tut=tut?1:0;S.daily=daily?hoy():0;
 if(daily){rnd=seeded(S.daily*7919);const k=Object.keys(PLAYAS);S.playa=k[R(k.length)|0];S.marea=['normal','noche','niebla','tormenta','corta'][R(5)|0]}else if(tut){S.playa='bahia';S.marea='normal';rnd=seeded(77)}else{S.playa=save.beach;S.marea=S.marea0||'normal';S.ult=S.marea}
 S.tipo=daily||tut?'libre':S.prox||'libre';if(S.tipo==='ladron'&&!riv)S.tipo='libre';if(S.tipo==='barco'||S.tipo!=='libre'&&S.marea==='corta')S.marea='normal';if(!daily&&!tut)save.ult=S.tipo;S.gano=0;S.alt0=0;
 build();if(!tut)suavizar();if(tut){rnd=Math.random;for(const i of items.slice())if(i.z>-46){world.remove(i.o);if(i.b)world.remove(i.b);items.splice(items.indexOf(i),1)}for(const[k,z]of[['boya',-17],['cofre',-31]]){let x=0;for(let j=0;j<40&&!free(x,z,2);j++)x=(j%2?1:-1)*j*.5;world.drop(k,x,z);items.at(-1).tu=1}}const nv=LV(),fa=daily?0:1-clamp((nv-1)/7),br=daily?0:Math.max(0,nv-15),q=R(),c=S.marea==='corta';S.truco=nv<6||c||tut||S.tipo!=='libre'?'':q<.3?'chica':q<.52&&nv>8?'antes':'';S.tPre=12+R(5);if(daily)rnd=Math.random;
 Object.assign(S,{mode:'run',t:0,inm:0,T:(c?40:60)+(tut?0:Math.round(15*fa)-br)+3*niv('clock')+(daily?0:casaT('seg')),roll:tut?27:c?16:20-(PL().rap||0)+8*fa-br*.4,bag:[],bank:[],launched:0,wv:0,shake:0,fast:0,brk:0,lost:[],caught:0,endT:0,sled:0,ride:0,rope:0,cheer:0,slow:0,alarm:0,pre:0,preHit:0,bonus:0,ray:3,cruz:0,salv:0,flash:0,gi:0,lleno:0,gp:0,gq:0,ret:0,tw:0,st:{kg:0,cerca:99,viajes:0,salto:0,golpes:0},adel:0,av:0,hoyo:0,caida:0});paso_(tut?1:0);
 Object.assign(p,{x:0,z:3,vx:0,vz:0,a:Math.PI,stun:0,h:0,vh:0,lean:0});if(S.tipo==='barco'){p.x=S.bod.x0;p.z=S.bod.z0}else if(S.tipo==='ladron')largarLadron();S.corte=1;wz=-330;wh=5;me.visible=true;restack();for(let i=0;i<FN;i++){fV[i].l=R(1);fV[i].x=fV[i].y=fV[i].z=0;fP.set([R(-70,70),-14,-330],i*3)}
 $('under').style.opacity=0;show('hud');utiles();cam.position.set(0,12,18);if(!tut)say(t(S.tipo!=='libre'?TIPOS[S.tipo].n:MAREAS[S.marea].m>1?MAREAS[S.marea].n:'¡Se fue el mar!'),1900);
 $('tip').textContent=tut?'':S.tipo!=='libre'?t(TIPOS[S.tipo].d):MAREAS[S.marea].d?t(MAREAS[S.marea].d):daily?t('Marea del día: todos juegan este mapa'):t('Encargo: {0}',t(ENC[save.enc].t));if(enPc&&!tut&&save.runs<4)$('tip').textContent+=' '+t('Movete con WASD o las flechas.');for(const[k,n]of[['jump','Espacio'],['pega','F'],['drop','E'],['u_trineo','1'],['u_soga','2'],['pausa','Esc']])$(k).dataset.k_=t(n);$('tip').style.opacity=1;S.tip=S.tipo==='libre'?0:3;$('sRiv').hidden=S.tipo!=='ladron';$('strip').hidden=S.tipo==='barco';tone(196,0,.5,.1,'triangle');tone(294,.12,.6,.1,'triangle')}
const sirve=n=>(ENC[n].n||1)<=save.niv&&(!ENC[n].p||save.beaches[ENC[n].p]);function nuevoEnc(){let n;do n=Math.random()*ENC.length|0;while(n===save.enc||!sirve(n));save.enc=n}
function finish(){const tut=S.tut;paso_(0);S.tut=tut;const P=S.st,won=[...S.bank],m=MAREAS[S.marea].m;if(S.caught)S.lost=S.bag;const base=won.reduce((s,k)=>s+ITEMS[k].v,0),tp=S.tipo,suyo=tp==='ladron'&&riv?riv.bank:0,gano=!S.caught&&won.length>0&&(tp==='libre'||(tp==='ladron'?base>=suyo:!!S.gano)),pre=!gano||S.daily||tut?0:tp==='ladron'?60+Math.round(suyo*.5):tp==='libre'?0:80+20*save.niv,nw=[...new Set(won)].filter(k=>!save.seen[k]);
 const X={...P,won,val:base,marea:S.marea,c:k=>won.filter(a=>a===k).length},E=ENC[save.enc],enc=!S.daily&&!tut&&E.f(X)?E.r:0,ex=S.daily?0:casaT('plata'),pn=S.daily?0:.04*(save.niv-1),got=Math.round(base*m*(1+ex)*(1+pn)+S.bonus+pre);
 for(const k of won){save.seen[k]=(save.seen[k]||0)+1;if(GIG.includes(k))save.big=k}save.coins+=got+enc;const n0=save.niv;if(!S.daily&&!tut){if(!S.caught&&got&&(tp!=='ladron'||gano)){save.niv=Math.min(NMAX,n0+1);save.mal=0}else if(S.caught&&++save.mal>1){save.niv=Math.max(1,n0-1);save.mal=0}}const r0=rango().i;save.tot+=base;const r1=rango().i,sube=r1>r0?r1*150:0;save.coins+=sube;let rec,pz=0,sig='';if(!S.daily&&!tut)save.rep=gano?'':tp;if(gano&&!S.daily&&!tut){const q=save.piez[S.playa]??={};if(!q[tp]){q[tp]=1;pz=piezas(S.playa);if(pz===4){save.coins+=LEY[S.playa].v;const K=Object.keys(PLAYAS);sig=K[K.indexOf(S.playa)+1]||'';if(save.beaches[sig])sig='';if(sig)save.beaches[sig]=1}}}
 if(S.daily){const d=save.daily;if(!d||d.dia!==S.daily)save.daily={dia:S.daily,mejor:got,n:1};else{rec=got>d.mejor;d.n++;d.mejor=Math.max(d.mejor,got)}}else{save.runs++;rec=got>save.best;save.best=Math.max(save.best,got)}
 if(enc){save.encN++;nuevoEnc()}S.marea0=S.prox=null;const reg=tut&&!save.tut;if(reg){save.tool.trineo++;save.tool.soga++;save.coins+=200}if(tut)save.tut=1;store();S.mode='end';if(S.caught){me.visible=false;$('under').style.opacity=0}else if(got)S.cheer=1;
 $('eT').textContent=t(S.caught?'Te tragó la ola':got?S.salv?'¡Te salvó el salvavidas!':'¡Zafaste!':'Volviste sin nada');
 const lj=Math.max(1,Math.round(5-p.z));$('eP').textContent=S.caught?(tp==='barco'?t('El barco se inundó con vos adentro.'):tp==='isla'?t('No llegaste a subir al farallón.'):t('Estabas a {0} m de la playa.',lj))+(S.lost.length?' '+t('El mar se quedó con {0}.',plata(S.lost.reduce((s,k)=>s+ITEMS[k].v,0))):''):tp==='ladron'?t(gano?'Le ganaste: él juntó {0}.':'Te ganó el ladrón: juntó {0}.',plata(suyo)):tp==='barco'&&gano?t('Saliste con todo a salvo.'):tp==='isla'&&gano?t('La ola pasó por debajo tuyo.'):rec&&got?t('Es tu mejor marea hasta ahora.'):t('La ola rompió a tus pies.');$('pza').hidden=!pz;if(pz)$('pza').innerHTML=leyenda(S.playa)+`<b>${pz===4?t('¡Completaste {0}! +{1}',t(LEY[S.playa].n),plata(LEY[S.playa].v))+(sig?'<br>'+t('Se abrió {0}',t(PLAYAS[sig].n)):''):t('Pieza {0} de 4: {1}',pz,t(LEY[S.playa].n))}</b>`;if(save.niv>n0)$('eP').textContent=(tp==='ladron'?$('eP').textContent+' ':'')+t('¡Nivel {0}!',save.niv)+' '+t(NOV[save.niv]||'Un poco más difícil, pero paga más.');else if(save.niv<n0)$('eP').textContent+=' '+t('Bajaste al nivel {0}, que es más fácil.',save.niv);
 contar(0,got);$('end').classList.toggle('mal',!!S.caught||!got);$('est').innerHTML=(e=>[0,1,2].map(i=>img(i<e?'estrella':'estrella0').replace('>',` style="animation-delay:${.15+i*.22}s">`)).join(''))(S.caught||!got?0:got>=1000?3:got>=400?2:1);$('ran').hidden=!sube;if(sube)$('ran').textContent=t('¡Ahora sos {0}! +{1}',t(RANGOS[r1][0]),plata(sube));const de=[];if(base&&m>1)de.push(t(MAREAS[S.marea].n)+por(m));if(base&&ex)de.push(t('Tu casa +{0}%',Math.round(ex*100)));if(base&&pn)de.push(t('Nivel {0}',n0)+' +'+Math.round(pn*100)+'%');if(pre)de.push(t({ladron:'Le ganaste al ladrón +{0}',barco:'Escapaste del barco +{0}',isla:'Aguantaste la ola +{0}'}[tp],plata(pre)));if(S.bonus)de.push(t('Por un pelo +{0}',plata(S.bonus)));$('det').textContent=de.join(' · ');
 $('encF').hidden=!enc;if(enc)$('encF').textContent=t('Encargo cumplido: {0}. +{1}',t(E.t),plata(enc));
 const cnt=(a,c)=>Object.entries(a.reduce((m,k)=>(m[k]=(m[k]||0)+1,m),{})).map(([k,n],i)=>`<span class="${c||(nw.includes(k)?'new':'')}" title="${t(ITEMS[k].n)}" style="animation-delay:${.3+i*.07}s">${img('i_'+k,t(ITEMS[k].n))}${n>1?`<i>×${n}</i>`:''}</span>`).join('');$('list').innerHTML=cnt(won)+cnt(S.lost,'lost');if(tut){$('eT').textContent=t('Ya sabés jugar');if(reg)$('det').textContent=t('Te regalamos un trineo, una soga y $200. Se usan con los botones de arriba a la izquierda.')}S.tut=0;
 $('share').hidden=!S.daily;S.res=got;S.prox=sortearTipo();if(save.rep&&!S.daily)S.marea0=save.niv<n0?sortearMarea():S.marea;if(S.prox==='ladron')prepararLadron();$('again').innerHTML=S.daily?t('Reintentar'):`${t(save.rep?'Otra vez':'Siguiente')}<small>${t(TIPOS[S.prox].n)}</small>`;$('eTabla').hidden=!S.daily;S.lost2=S.caught?S.lost.slice():[];S.mult=m*(1+ex)*(1+pn);S.vio=0;botonVideo();if(S.daily)enviar();show('end');if(got||enc)[523,659,784,1047].forEach((f,i)=>tone(f,i*.1,.4,.11,'triangle'))}
$('share').onclick=async()=>{const d=String(S.daily||hoy()),tx=t('Bajamar, marea del {0}: rescaté {1} antes de la ola. ¿Me ganás? {2}',d.slice(6)+'/'+d.slice(4,6),plata(save.daily.mejor),'https://zenix.com.ar/juegos/bajamar/');if(window.Android?.compartir){Android.compartir(tx);return}try{await navigator.clipboard.writeText(tx);$('share').textContent=t('Copiado, pegalo donde quieras')}catch(e){$('eP').textContent=tx}setTimeout(()=>$('share').textContent=t('Compartir'),2500)};
function dropOne(kick){if(!S.bag.length)return;let i=0;if(kick)i=Math.random()*S.bag.length|0;else S.bag.forEach((k,j)=>{const a=ITEMS[k],b=ITEMS[S.bag[i]];if(a.v/a.w<b.v/b.w||(a.v/a.w===b.v/b.w&&a.w>b.w))i=j});const k=S.bag.splice(i,1)[0];restack();let x=p.x+R(-1,1)*(kick?4:1),z=p.z+(kick?R(-3,3):-2.6);world.drop(k,clamp(x,-HALF,HALF),z);items.at(-1).hold=kick?.8:2.5;pop('−'+t(ITEMS[k].n),p.x,3+gy(p.x,p.z),p.z,'#ffb09a');thud(300,.6,.15)}
/* herramientas */
function utiles(){for(const k of['trineo','soga','salva']){const b=$('u_'+k),n=S.daily||S.tut||S.tipo==='barco'&&k!=='salva'||S.tipo==='isla'&&k!=='salva'?0:save.tool[k];b.hidden=!n&&!(k==='trineo'&&S.sled);b.firstElementChild.textContent=k==='trineo'&&S.sled?t('en uso'):'×'+n;b.disabled=k==='salva'||(k==='trineo'&&!!S.sled)}}
const usar=k=>{if(S.mode!=='run'||S.paused||S.endT||S.daily||S.tut||S.tipo==='barco'||S.tipo==='isla'||save.tool[k]<1)return;if(k==='trineo'){if(S.sled)return;S.sled=1;S.gi=0;sled.position.set(p.x,gy(p.x,p.z),p.z+1.5);restack();say(t('¡Trineo!'),900)}else{if(S.rope||p.z>-6)return;S.rope=6;say(t('¡Agarrate!'),900)}save.tool[k]--;store();utiles();tone(330,0,.15,.15,'triangle');tone(495,.08,.25,.15,'triangle')};
for(const k of['trineo','soga'])$('u_'+k).addEventListener('pointerdown',e=>{e.preventDefault();usar(k)});
/* controles */
const inp={x:0,y:0},keys={};let jid=null,jo;
const cv=ren.domElement;
cv.addEventListener('pointerdown',e=>{if(S.mode!=='run'||jid!==null)return;jid=e.pointerId;jo=[e.clientX,e.clientY];try{cv.setPointerCapture(jid)}catch(_){}$('joy').hidden=false;$('joy').style.left=jo[0]+'px';$('joy').style.top=jo[1]+'px';$('joy').firstElementChild.style.transform=''});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==jid)return;let x=e.clientX-jo[0],y=e.clientY-jo[1],l=Math.hypot(x,y);if(l>1){x/=l;y/=l}if(l>50){jo[0]+=x*(l-50);jo[1]+=y*(l-50);$('joy').style.left=jo[0]+'px';$('joy').style.top=jo[1]+'px'}const k=l<5?0:Math.min(1,.35+(l-5)/38);inp.x=x*k;inp.y=y*k;$('joy').firstElementChild.style.transform=`translate(${x*k*46}px,${y*k*46}px)`});
const rel=e=>{if(e.pointerId===jid){jid=null;inp.x=inp.y=0;$('joy').hidden=true}};cv.addEventListener('pointerup',rel);cv.addEventListener('pointercancel',rel);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;keys[e.code]=1;if(S.mode==='run'&&/^(Arrow|Space|Tab)/.test(e.code))e.preventDefault();if(S.mode==='run'&&!e.repeat&&!S.paused){if(e.code==='Space'){e.preventDefault();S.jq=.16}if(e.code==='KeyE')dropOne();if(e.code==='KeyF')remar();if(e.code==='Digit1')usar('trineo');if(e.code==='Digit2')usar('soga')}});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
document.addEventListener('contextmenu',e=>e.preventDefault());
$('pega').addEventListener('pointerdown',e=>{e.preventDefault();remar()});$('jump').addEventListener('pointerdown',e=>{e.preventDefault();S.jq=.16});$('drop').onclick=()=>S.mode==='run'&&dropOne();$('wait').onclick=()=>{S.fast=1;$('wait').hidden=true};
$('play').onclick=()=>{const P=PL();if(!save.beaches[S.playa]){if(save.coins<P.cost)return;audio();save.coins-=P.cost;save.beaches[S.playa]=1;save.beach=S.playa;store();tone(523,0,.3);tone(784,.1,.5);fichaMenu();return}ola(()=>start())};
$('again').onclick=()=>ola(()=>{if(!S.daily&&!save.rep)S.marea0=sortearMarea();start(!!S.daily)});$('sPlay').onclick=()=>ola(()=>{S.marea0??=sortearMarea();start()});$('eMenu').onclick=()=>ola(()=>menu());$('day').onclick=verDia;$('pausa').onclick=()=>S.mode==='run'&&pause(true);$('saltea').onclick=()=>{save.tut=1;store();S.tut=0;menu()};
let back='menu';
const UPS={boots:['Botas','Corrés más rápido'],pack:['Mochila','El peso te frena menos'],clock:['Reloj de mareas','3 segundos más antes de la ola'],gloves:['Guantes','Juntás más rápido lo pesado']},cost=l=>Math.round(200*Math.pow(1.6,l)/10)*10;
let pest=0;const TX=['Para una sola marea','Mejoras permanentes','Solo cambia cómo te ves'];
function shop(){const C=save.coins,pr=(at,v)=>`<button class="pr" ${at} ${C<v?'disabled':''}>${img('moneda')}${plata(v)}</button>`,tj=(im,n,d,b,x='',c='')=>`<div class="tj ${c}"><div class="v">${img(im)}</div>${x}<b>${t(n)}</b>${d}${b}</div>`;$('sPurse').textContent=plata(C);$('sP').textContent=t(TX[pest]);for(const b of $('tabs').children)b.className=+b.dataset.p===pest?'on':'';
 $('ups').innerHTML=pest===0?Object.entries(TOOLS).map(([k,u])=>tj(k,u.n,`<p>${t(u.d)}</p>`,pr(`data-t="${k}"`,tc(k)),save.tool[k]?`<span class="n">×${save.tool[k]}</span>`:'')).join(''):pest===1?Object.entries(UPS).map(([k,u])=>{const l=save.up[k];return tj(k,u[0],`<div class="niv">${'<i class="on"></i>'.repeat(l)+'<i></i>'.repeat(6-l)}</div><p>${t(u[1])}</p>`,l>5?`<button class="pr" disabled>${t('Máximo')}</button>`:pr(`data-u="${k}"`,cost(l)))}).join(''):Object.entries(ROPA).map(([k,u])=>tj('t_'+k,u[0],'',save.ropa[k]?`<button class="pr puesto" data-r="${k}" ${save.traje===k?'disabled':''}>${t(save.traje===k?'Puesta':'Usar')}</button>`:pr(`data-r="${k}"`,u[1]),'','t')).join('')}
$('tabs').onclick=e=>{const q=e.target.dataset.p;if(q){pest=+q;shop()}};
$('ups').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const{u:k,t:h,r:o}=b.dataset;if(h){if(save.coins<tc(h))return;save.coins-=tc(h);save.tool[h]++}else if(o){if(!save.ropa[o]){if(save.coins<ROPA[o][1])return;save.coins-=ROPA[o][1];save.ropa[o]=1}save.traje=o;vestir()}else{if(!k||save.up[k]>5||save.coins<cost(save.up[k]))return;save.coins-=cost(save.up[k]);save.up[k]++}store();tone(520,0,.2);tone(780,.09,.35);tone(1040,.18,.4,.1);buzz(20);const i=[...$('ups').children].indexOf(b.closest('.tj'));shop();$('ups').children[i]?.classList.add('compra')};
const goShop=b=>()=>{back=b;shop();show('shop')};$('toShop').onclick=goShop('menu');$('eShop').onclick=goShop('end');
for(const b of document.querySelectorAll('[data-back]'))b.onclick=()=>{if(back==='menu')fichaMenu();if(back==='ajustes'){back='menu';ajustes();show('ajustes')}else show(back)};
$('toCred').onclick=()=>{back='ajustes';show('creditos')};
/* casa */
function casa(){$('cPurse').textContent=t('{0} de {1}',CASA.filter(c=>save.house[c.k]).length,CASA.length);$('cl').innerHTML=CASA.map(c=>{const h=save.house[c.k];return`<div class="cc ${h?'ok':''}">${img('c_'+c.k)}<b>${t(c.n)}</b><span>${t(c.b)}</span>${h?`<em>✓ ${t('Construido')}</em>`:`<ul>${Object.entries(c.q).map(([k,n])=>{const N=t(k==='GIGANTE'?'Un tesoro gigante':ITEMS[k].n);return`<li class="${hay(k)>=n?'si':''}" title="${N}">${img(k==='GIGANTE'?'i_g_perla':'i_'+k,N)}${Math.max(0,Math.min(hay(k),n))}/${n}</li>`}).join('')}</ul><button class="pr" data-c="${c.k}" ${puede(c)?'':'disabled'}>${t('Construir')}</button>`}</div>`}).join('')}
$('toCasa').onclick=()=>ola(()=>{setAmb(PL().amb);S.mode='casa';wz=2;S.brk=9;me.visible=true;Object.assign(p,{x:3.2,z:29,a:.5,h:0,vx:0,vz:0});verCasa();casa();show('casa');S.corte=1});
$('cBack').onclick=()=>ola(()=>menu(1));
$('cl').onclick=e=>{const c=CASA.find(c=>c.k===e.target.dataset?.c);if(!c||!puede(c)||save.house[c.k])return;audio();for(const[k,n]of Object.entries(c.q)){let f=n;for(const g of k==='GIGANTE'?GIG:[k]){const u=Math.min(f,hay(g));if(u>0){save.used[g]=(save.used[g]||0)+u;f-=u;if(k==='GIGANTE')save.big=g}}}save.house[c.k]=1;store();verCasa();const g=casaP[c.k];g.scale.setScalar(.01);S.cheer=1.2;[392,523,659,784].forEach((f,i)=>tone(f,i*.09,.4,.14,'triangle'));buzz([20,40,20]);casa()};
$('toAlbum').onclick=()=>{back='menu';const ks=Object.keys(ITEMS),n=ks.filter(k=>save.seen[k]).length,pg=(ti,l)=>`<h3>${t(ti)} · ${l.filter(k=>save.seen[k]).length}/${l.length}</h3><div class="pag">${l.map(k=>{const I=ITEMS[k],s=save.seen[k];return`<div class="fg ${s?'r'+(I.z===9?4:I.z):'no'}">${img('i_'+k)}${s>1?`<i>×${s}</i>`:''}${s?t(I.n):'???'}<small>${plata(I.v)}</small></div>`}).join('')}</div>`;$('aN').textContent=t('Encontraste {0} de {1} hallazgos. Cada playa tiene los suyos, y los mejores están lejos.',n,ks.length);$('alb').innerHTML=pg('En todas las playas',ks.filter(k=>!ITEMS[k].p))+Object.keys(PLAYAS).map(q=>pg(PLAYAS[q].n,ks.filter(k=>ITEMS[k].p===q))).join('');show('album')};
/* ---------- ajustes ---------- */
function calidad(ini){const c=CAL[save.aj.cal]||CAL.auto;DENS=c[2];PR=Math.min(devicePixelRatio||1,c[0]);ren.setPixelRatio(PR);sun.castShadow=!!c[1];const n=c[1]||1024;if(sun.shadow.mapSize.x!==n){sun.shadow.mapSize.set(n,n);sun.shadow.map?.dispose();sun.shadow.map=null}if(!ini)size()}
function ajustes(){const A=save.aj,op=(k,v,n)=>`<button data-k="${k}" data-v="${v}" class="${String(A[k])===String(v)?'on':''}">${n}</button>`,fila=(n,h)=>`<div class="aj"><b>${t(n)}</b><div>${h}</div></div>`,vol=k=>[0,.35,.7,1].map((v,i)=>op(k,v,i?'▮'.repeat(i):t('No'))).join('');
 $('ajL').innerHTML=fila('Gráficos',[['auto','Automático'],['baja','Bajo'],['media','Medio'],['alta','Alto']].map(q=>op('cal',q[0],t(q[1]))).join(''))+fila('Música',vol('mus'))+fila('Sonidos',vol('fx'))+fila('Vibración',op('vib',1,t('Sí'))+op('vib',0,t('No')))+fila('Idioma',[['es','Español'],['en','English'],['pt','Português']].map(q=>`<button data-k="leng" data-v="${q[0]}" class="${idioma()===q[0]?'on':''}">${q[1]}</button>`).join(''))}
$('ajL').onclick=e=>{const{k,v}=e.target.dataset||{};if(!k)return;audio();save.aj[k]=isNaN(v)?v:+v;store();if(k==='cal'){calidad();S.redo=1}if(au.m){au.m.gain.value=.85*save.aj.fx;au.mus.gain.value=save.aj.mus}if(k==='leng')traducir(v);if(k==='vib')buzz(40);if(k==='fx')tone(660,0,.25);ajustes()};
$('toAj').onclick=()=>{back='menu';ajustes();show('ajustes')};$('ajT').onclick=()=>ola(()=>start(false,true));$('ajB').onclick=$('ajustes').querySelector('[data-back]').onclick=()=>menu(1);
/* ---------- videos con premio (solo en la app) ---------- */
const hayVideo=()=>{try{return!!window.Android?.videoListo?.()}catch(e){return false}};
function botonVideo(){const b=$('video'),r=S.caught&&S.lost2.length,ok=S.mode==='end'&&!S.daily&&!S.vio&&(r||S.res>0)&&hayVideo();b.hidden=!ok;if(ok)b.textContent=t(r?'Recuperar con un video':'Duplicar con un video')}
$('video').onclick=()=>{if(S.vio||!hayVideo())return;$('video').disabled=true;AC?.suspend();Android.video()};
window.premio=ok=>{$('video').disabled=false;AC?.resume();if(S.mode!=='end'||S.vio)return;if(!ok){$('det').textContent=t('El video no se pudo ver. Probá más tarde.');botonVideo();return}S.vio=1;let n;if(S.caught&&S.lost2.length){n=Math.round(S.lost2.reduce((s,k)=>s+ITEMS[k].v,0)*S.mult);for(const k of S.lost2){save.seen[k]=(save.seen[k]||0)+1;if(GIG.includes(k))save.big=k}for(const e of document.querySelectorAll('#list .lost'))e.className='';$('end').classList.remove('mal');$('det').textContent=t('¡Recuperado! +{0}',plata(n))}else{n=S.res;$('det').textContent=t('¡Duplicado! +{0}',plata(n))}save.coins+=n;store();contar(S.res,S.res+n);$('video').hidden=true;S.cheer=1;[523,659,784,1047].forEach((f,i)=>tone(f,i*.1,.4,.12,'triangle'))};
/* ---------- tabla mundial de la marea del día ---------- */
const VER=14,URL_T='https://zenix.com.ar/juegos/bajamar/tabla',enApp=()=>!!window.Android||/(^|\.)zenix\.com\.ar$/.test(location.hostname);
async function pedir(q){const c=new AbortController(),h=setTimeout(()=>c.abort(),9000);try{const r=await fetch(URL_T,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({v:VER,dia:hoy(),id:save.id,...q}),signal:c.signal});return await r.json()}finally{clearTimeout(h)}}
/* se manda solo si la persona eligió un apodo */
function enviar(){const d=save.daily;if(!enApp()||!save.apodo||!d||d.dia!==hoy()||d.mejor<1||d.env===d.mejor)return;pedir({apodo:save.apodo,pts:d.mejor}).then(r=>{if(r.ok){d.env=d.mejor;store()}}).catch(()=>{})}
function filas(r){const L=$('tL');L.textContent='';$('tM').textContent=r.puesto?t('Tu puesto: {0}',r.puesto):r.lista.length?'':t('Todavía no jugó nadie hoy. ¡Sé el primero!');r.lista.forEach((f,i)=>{const d=document.createElement('div');d.className='fi'+(f.yo?' yo':'');for(const x of[i+1,f.apodo,plata(f.pts)]){const e=document.createElement('span');e.textContent=x;d.append(e)}L.append(d)})}
async function tabla(b){back=b;show('tabla');$('tL').textContent='';$('tF').hidden=!enApp()||!!save.apodo;$('tE').hidden=!enApp()||!save.apodo;$('tE').textContent=save.apodo+' ✎';if(!enApp()){$('tM').textContent=t('La tabla funciona en la app para Android.');return}$('tM').textContent=t('Buscando puntajes…');const d=save.daily;try{const r=await pedir(save.apodo&&d&&d.dia===hoy()&&d.mejor>0?{apodo:save.apodo,pts:d.mejor}:{});if(!r.ok)throw 0;filas(r)}catch(e){$('tM').textContent=t('No hay conexión con la tabla. Probá más tarde.')}}
$('eTabla').onclick=()=>tabla('end');$('tJ').onclick=()=>ola(()=>start(true));$('tE').onclick=()=>{$('tI').value=save.apodo;$('tF').hidden=false;$('tE').hidden=true};
$('tF').onsubmit=async e=>{e.preventDefault();const a=$('tI').value.trim().replace(/\s+/g,' ').slice(0,14);if(a.length<2)return;if(!save.id)save.id=crypto.randomUUID?.()||String(Math.random()).slice(2)+Date.now();try{const r=await pedir({apodo:a,prueba:1});if(!r.ok){$('tM').textContent=t('Ese apodo no se puede usar. Probá otro.');return}}catch(_){$('tM').textContent=t('No hay conexión con la tabla. Probá más tarde.');return}save.apodo=a;store();$('tI').blur();tabla(back)};
/* ---------- pausa y botón Atrás ---------- */
const pause=v=>{S.paused=v;$('pause').hidden=!v;if(v){inp.x=inp.y=0;jid=null;$('joy').hidden=true;for(const k in keys)keys[k]=0;AC?.suspend()}else AC?.resume()};
$('go').onclick=()=>pause(false);$('quit').onclick=()=>{ola(()=>{pause(false);menu()})};
/* devuelve true si el juego usó el Atrás; false si hay que salir de la app */
window.atras=()=>{if(enOla)return true;if(!$('modal').hidden){$('modal').hidden=true;return true}if(S.paused){$('quit').click();return true}if(S.mode==='run'){pause(true);return true}if(!$('casa').hidden){$('cBack').click();return true}for(const i of['shop','album','creditos','ajustes','tabla'])if(!$(i).hidden){$(i).querySelector('[data-back]').click();return true}if(S.mode==='end'){$('eMenu').click();return true}return false};
addEventListener('keydown',e=>{if(e.repeat||e.target.tagName==='INPUT')return;const c=e.code;
 if((c==='Escape'||c==='KeyP')&&S.mode==='run')pause(!S.paused);
 else if(c==='Escape'&&S.mode!=='run')window.atras?.();
 /* Enter toca el botón principal de lo que esté en pantalla */
 else if(c==='Enter'||c==='NumpadEnter'){if(document.activeElement?.tagName==='BUTTON'&&document.activeElement.matches(':focus-visible'))return;const b=[S.paused&&'#go','#modal:not([hidden]) .big','#end:not([hidden]) #again','#shop:not([hidden]) #sPlay','#menu:not([hidden]) #play'].filter(Boolean).map(q=>document.querySelector(q)).find(b=>b&&!b.disabled);if(b){e.preventDefault();b.click()}}});
/* navegador: teclas a la vista y pantalla completa */
const enPc=!window.Android&&matchMedia('(hover:hover) and (pointer:fine)').matches;document.body.classList.toggle('pc',enPc);
{const P=document.documentElement,pide=P.requestFullscreen||P.webkitRequestFullscreen,esta=()=>document.fullscreenElement||document.webkitFullscreenElement,puede_=!window.Android&&!!pide&&(document.fullscreenEnabled||document.webkitFullscreenEnabled),va=()=>{try{const q=esta()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):pide.call(P);q?.catch?.(()=>{})}catch(e){}};
 for(const k of['pc1','pc2']){$(k).hidden=!puede_;$(k).onclick=va}addEventListener('fullscreenchange',()=>{if(!esta()&&S.mode==='run'&&!S.endT)pause(true)})}
/* ---------- tipos de marea: cada partida se juega distinto ---------- */
const TIPOS={libre:{n:'Marea libre',i:'i_cofre',d:'Juntá lo que puedas y volvé a la playa.'},isla:{n:'Sin retorno',i:'m_isla',d:'Se cierra la playa. Subí al farallón de la bandera antes de la ola.'},ladron:{n:'El ladrón',i:'t_negro',d:'Llevate más que él. Con un remazo suelta todo.'},barco:{n:'El barco hundido',i:'m_llave',d:'Buscá la llave y salí por la escotilla antes de que se inunde.'}};
const LEY={bahia:{n:'La Brújula del Capitán',v:800},glaciar:{n:'El Corazón de Hielo',v:1500},ciudad:{n:'El Tridente del Rey Hundido',v:2500},cementerio:{n:'El Ancla de Oro',v:4000}};
const piezas=k=>Object.keys(save.piez[k]||{}).length;
function sortearTipo(){if(TIPOS[save.rep])return save.rep;if(save.runs<1)return'libre';if(!save.ult)return'barco';const a=[];for(const k in TIPOS)if(k!==save.ult)for(let i=0;i<(save.piez[save.beach]?.[k]?1:k==='libre'?2:4);i++)a.push(k);return a[Math.random()*a.length|0]}
/* roca de cima plana para trepar */
function mesaG(r,h){const g=new T.CylinderGeometry(r,r*1.2,h,26,Math.max(4,Math.round(h))),q=g.attributes.position,s=R(50);for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),d=Math.hypot(x,z);if(d<r*.5)continue;const n=(fbm(x*.55+s+y*.22,z*.55+y*.3,3)-.45)*(y>h/2-.01?.12:.5);q.setX(i,x*(1+n));q.setZ(i,z*(1+n))}g.computeVertexNormals();const ice=PL().ice;return tintG(bake([[g,M(0,h/2,0),0xffffff]]),ice?0x4a90bd:0x463d34,ice?0xf4fafd:0xb9a98e,.9)}
const IZ=-170;
function armarIsla(put){const X=S.isla.x,gs=gy(X-2.7,IZ+24),yb=gy(X,IZ),top=yb+14.6,m=PL().ice?mIce:mRock;
 const pon=(x,z,r,y)=>{const b=gy(x,z)-1.6,o=mesh(mesaG(r,y-b),m);o.own=1;o.position.set(x,b,z);world.add(o);return{x,z,r:r*1.02,y}};const L=[];
 for(let i=0;i<9;i++)L.push(pon(X+(i%2?2.7:-2.7),IZ+24-i*2.65,2.45,mix(gs,top,(i+1)/10)));L.push(pon(X,IZ-5,7,top));plats=L;
 const f=mesh(bake([[cyl(.09,.12,7),M(0,3.5,0),0x6b5640],[sph(.2),M(0,7.1,0),0xffc021]]),mWood),t=new T.Mesh(new T.PlaneGeometry(3.2,1.7,14,4).translate(1.65,0,0),std(0xe2401f,.8,{side:T.DoubleSide}));f.position.set(X,top,IZ-8);t.position.y=6;f.add(t);world.add(f);S.isla.tela=t;const b=new T.Mesh(beamG,beams[3]);b.position.set(X,top,IZ-8);b.scale.set(2.4,2.6,2.4);world.add(b);
 const D=(k,q,dx=0,dz=0)=>world.drop(k,q.x+dx,q.z+dz,q.y);D('monedas',L[2]);D('anfora',L[5]);D('monedas',L[7]);const c=Object.keys(ITEMS).filter(k=>ITEMS[k].z===3&&(!ITEMS[k].p||ITEMS[k].p===S.playa));D(c[R(c.length)|0],L[9],-2.6,-.5);D('cofre',L[9],2.6,-.5);
 for(const c of crabs.slice())if(Math.hypot(c.x-X,c.z-IZ-6)<30){world.remove(c.o);crabs.splice(crabs.indexOf(c),1)}
 S.isla.y=yb+10.6;S.isla.ro=[];const g=[rockG(1,1),rockG(1,.9)];for(let i=0;i<15;i++){const o=put(g[i%2],m,-52+i*7.4,R(-10,-7),0,R(P2),R(4.6,5.6));o.y1=o.position.y-.6;o.visible=false;o.re=R(.35);S.isla.ro.push(o)}}
function pasoIsla(dt){const I=S.isla;if(!I.d&&p.z<-34){I.d=S.t;S.shake=1.6;for(const o of I.ro){o.visible=true;walls.push({x:o.position.x,z:o.position.z,r:5})}say(t('¡Se cerró la playa!'),2000);shot('trueno',1.4,.6,0,2.5);thud(80,2.6,1.4);buzz([150,60,200])}
 if(I.d){const q=S.t-I.d;for(const o of I.ro)if(!o.li){const u=clamp((q-o.re)/.6);o.position.y=o.y1+46*(1-u*u);if(u>=1){o.li=1;puff(o.position.x,o.y1+1,o.position.z+2,10,6);if(Math.random()<.35)thud(110,1.6,.5)}}p.z=Math.min(p.z,-13)}
 if(I.d&&!I.p&&!S.caught&&!S.endT&&!S.ride&&wz>p.z+7&&gy(p.x,p.z)+p.h>I.y)I.p=1;
 if(I.p&&!S.endT&&wz>IZ+42){S.endT=S.t;S.gano=1;guardar();S.cheer=1;say(t('¡Aguantaste la ola!'),2200);tone(660,0,.3,.14,'triangle');tone(990,.12,.5,.14,'triangle')}}
const guardar=()=>{S.st.kg=Math.max(S.st.kg,carW());S.bank.push(...S.bag);S.bag=[];restack()};
/* ---------- el ladrón ---------- */
let riv=null,rivP=null;
function prepararLadron(){return rivP??=(async()=>{const g=await new GLTFLoader().loadAsync('a/pescador.glb'),o=new T.Group(),m=g.scene;o.scale.setScalar(1.36);o.add(m);const b={};let cu;m.traverse(k=>{if(k.isBone)b[k.name.replace(/^Bip01_?\s?/,'').replace(/[\s_]/g,'')]=k;if(k.isMesh){k.castShadow=k.receiveShadow=true;k.frustumCulled=false;const q=k.material;q.envMapIntensity=.9;if(q.transparent||q.alphaTest){q.transparent=false;q.alphaTest=.45;q.side=T.DoubleSide}if(/body/.test(q.name))cu=q}});
 const x=await new T.TextureLoader().loadAsync('a/ropa/negro.jpg');x.flipY=false;x.colorSpace=T.SRGBColorSpace;x.wrapS=x.wrapT=T.RepeatWrapping;cu.map=x;
 const h=rig.hat.clone(true);h.children[0].material=h.children[0].material.clone();h.children[0].material.metalness=0;h.children[0].material.color.set(0x8a1c12);b.Head.add(h);b.Spine2.add(rig.pack.clone(true));
 const mx=new T.AnimationMixer(m),act={},w={};for(const c of g.animations){const a=act[c.name]=mx.clipAction(c);a.play();a.setEffectiveWeight(c.name==='quieto'?1:0);w[c.name]=0}w.quieto=1;riv={o,mx,act,w,b};o.visible=false;scene.add(o)})().catch(()=>{rivP=null})}
const rivW=()=>riv.bag.reduce((s,k)=>s+ITEMS[k].w,0),rivV=()=>riv.bag.reduce((s,k)=>s+ITEMS[k].v,0);
function largarLadron(){const l=R()<.5?-1:1;Object.assign(riv,{x:l*24,z:2,bx:l*24,vx:0,vz:0,a:Math.PI,bag:[],bank:0,ko:0,inm:0,cs:3,p:0,ob:null,lat:0,tr:0,esp:dif(3,.8),fin:0});riv.o.visible=true}
function pasoLadron(dt,dead){const r=riv;if(!r||r.fin)return;r.cs=Math.max(0,r.cs-dt);r.inm=Math.max(0,r.inm-dt);if((r.esp-=dt)>0)return;
 if(r.z<wz+wh*.36&&r.z<4){r.fin=1;r.bag=[];r.o.visible=false;pop(t('¡Se lo tragó la ola!'),r.x,gy(r.x,r.z)+4,r.z,'#ffc021');return}
 if(r.ko>0){r.ko-=dt;const f=Math.exp(-dt*3);r.vx*=f;r.vz*=f}
 else{const W=rivW(),t1=S.T-S.roll,vm=dif(8.4,12.4)/(1+W*.016),irse=S.launched||S.t+(4-r.z)/vm+dif(8,3)>t1+S.roll*.4||W>dif(20,36);let X,Z;
  if(irse){X=r.bx;Z=8;r.ob=null}else{if(!r.ob||!items.includes(r.ob)||(r.pi-=dt)<0){r.pi=2.5;if(r.ob===r.ult&&r.ob&&++r.ve>2)r.ob.no=1;let b=null,s=0;for(const i of items){if(i.I.z===9||i.z<-205||i.no)continue;const q=(i.I.v+25)/Math.pow(Math.hypot(i.x-r.x,i.z-r.z)+22,1.6);if(q>s){s=q;b=i}}if(b!==r.ult){r.ult=b;r.ve=0;r.cerca=1e9}else if(b){const q=Math.hypot(b.x-r.x,b.z-r.z);if(q<r.cerca-3){r.ve=0;r.cerca=q}}r.ob=b}X=r.ob?.x??r.bx;Z=r.ob?.z??8}
  /* si pasás cerca y ya hay confianza, te manotea algo */
  const dp=Math.hypot(p.x-r.x,p.z-r.z);if(LV()>=4&&!dead&&!r.cs&&!S.inm&&dp<2.3&&p.h<.9&&S.bag.length&&!p.stun){r.cs=dif(12,6);S.inm=1.5;let j=0;S.bag.forEach((k,i)=>{if(ITEMS[k].z!==9&&ITEMS[k].v>ITEMS[S.bag[j]].v)j=i});if(ITEMS[S.bag[j]].z!==9){const k=S.bag.splice(j,1)[0];r.bag.push(k);restack();golpe((p.x-r.x)*4,(p.z-r.z)*4,.4);say(t('¡Te sacó: {0}!',t(ITEMS[k].n)),1600)}}
  const dx=X-r.x,dz=Z-r.z,d=Math.hypot(dx,dz)||1;if(r.ob&&d<1.6){r.vx=r.vz=0;r.p+=dt/((r.ob.I.w<=2?.25:.5+r.ob.I.w*.1)*dif(1.5,.9));if(r.p>=1){const i=r.ob;r.p=0;r.ob=null;items.splice(items.indexOf(i),1);world.remove(i.o);if(i.b)world.remove(i.b);r.bag.push(i.k);pop('−'+plata(i.I.v),i.x,gy(i.x,i.z)+3,i.z,'#ff8160')}}
  else{r.p=0;let ux=dx/d,uz=dz/d;if(r.lat>0){r.lat-=dt;const q=ux;ux=ux*.3-uz*r.la;uz=uz*.3+q*r.la}const k=1-Math.exp(-dt*9);r.vx=mix(r.vx,ux*vm,k);r.vz=mix(r.vz,uz*vm,k)}
  if(r.z>4&&r.bag.length){r.bank+=rivV();r.bag=[]}if(S.launched&&r.z>4){r.vx=r.vz=0;r.a=Math.PI}}
 const x0=r.x,zz=r.z;r.x+=r.vx*dt;r.z+=r.vz*dt;for(const w of walls){const ex=r.x-w.x,ez=r.z-w.z,q=w.r+.35,e=ex*ex+ez*ez;if(e<q*q&&e>0){const u=Math.sqrt(e);r.x=w.x+ex/u*q;r.z=w.z+ez/u*q}}r.x=clamp(r.x,-HALF,HALF);r.z=clamp(r.z,FAR,9);
 const real=Math.hypot(r.x-x0,r.z-zz)/dt,q=Math.hypot(r.vx,r.vz);r.v=real;if(!r.ko&&q>4&&real<q*.45){r.tr+=dt;if(r.tr>.25&&!(r.lat>0)){r.lat=R(.5,1);r.la=Math.random()<.5?1:-1}}else r.tr=0;if(q>1&&r.ko<=0){let d=Math.atan2(r.vx,r.vz)-r.a;d=Math.atan2(Math.sin(d),Math.cos(d));r.a+=d*Math.min(1,dt*12)}}
function pegarLadron(){const r=riv,d=Math.hypot(r.x-p.x,r.z-p.z)||1;r.ko=3;r.inm=6;r.ob=null;r.vx=(r.x-p.x)/d*10;r.vz=(r.z-p.z)/d*10;S.shake=.35;thud(200,1.6,.25);thud(1500,.8,.07);buzz(60);pop(t('¡Tomá!'),r.x,gy(r.x,r.z)+3.4,r.z,'#ffc021');const n=r.bag.length;for(const k of r.bag){world.drop(k,clamp(r.x+R(-3.5,3.5),-HALF,HALF),r.z+R(-3.5,3.5));items.at(-1).hold=.7}r.bag=[];if(n)say(t('¡Soltó todo!'),1400)}
const golpeable=()=>S.tipo==='ladron'&&riv&&!riv.fin&&!riv.ko&&!riv.inm&&riv.z>wz&&riv.z<3;
function poseLadron(dt){if(!riv)return;riv.o.visible=S.mode==='run'&&S.tipo==='ladron'&&!riv.fin;if(!riv.o.visible)return;const r=riv,v=r.ko>0?0:r.v||0,run=ss(6,9,v),jog=ss(.6,4,v)*(1-run),ag=r.p>0?1:0,W={rapido:run,correr:jog,agachado:ag*(1-run-jog),quieto:Math.max(0,1-run-jog-ag)};for(const k in r.act){r.w[k]=mix(r.w[k]||0,W[k]||0,1-Math.exp(-dt*11));r.act[k].setEffectiveWeight(r.w[k])}r.act.rapido.setEffectiveTimeScale(clamp(v/9.4,.8,1.5));r.act.correr.setEffectiveTimeScale(clamp(v/4.6,.8,1.6));r.mx.update(dt);
 const q=r.ko>0?1-r.ko/3:1,k=ss(0,.12,q)*(1-ss(.78,1,q));r.o.position.set(r.x,gy(r.x,r.z)+.14*k,r.z);r.o.rotation.set(-1.35*k,r.a,0,'YXZ')}
/* ---------- el barco hundido: laberinto a oscuras que se inunda ---------- */
const CAJ=9,mAgua=new T.MeshStandardMaterial({color:0x0f5a66,transparent:true,opacity:.62,roughness:.12,metalness:.1,envMapIntensity:.6,normalMap:rockN,normalScale:new T.Vector2(.25,.25)}),farol=new T.PointLight(0xffc98a,0,17,1.3);scene.add(farol);
const llaveG=()=>bake([[tor(.42,.12),M(0,1.35,0),0xffc24a],[cyl(.1,.1,1.5),M(0,.3,0),0xffc24a],[box(.45,.14,.14),M(.26,-.3,0),0xffc24a],[box(.32,.14,.14),M(.2,-.02,0),0xffc24a]]);
function buildBarco(){FY=-6;S.pulpo=null;S.grietas=[];S.cam=null;S.enBarco=null;const W=4,H=LV()<4?4:LV()<10?5:6,cx=i=>-W*CAJ/2+CAJ*(i+.5),cz=j=>-54.5-j*CAJ,id=(i,j)=>i+j*W,ab=new Set(),ve=new Set(),key=(a,b)=>Math.min(a,b)+'-'+Math.max(a,b),vec=(i,j)=>[[i+1,j],[i-1,j],[i,j+1],[i,j-1]].filter(([a,b])=>a>=0&&b>=0&&a<W&&b<H);
 const dfs=(i,j)=>{ve.add(id(i,j));const v=vec(i,j).sort(()=>Math.random()-.5);for(const[a,b]of v)if(!ve.has(id(a,b))){ab.add(key(id(i,j),id(a,b)));dfs(a,b)}};dfs(1,0);for(let i=0;i<W;i++)for(let j=0;j<H;j++)for(const[a,b]of vec(i,j))if(Math.random()<.16)ab.add(key(id(i,j),id(a,b)));
 const dist=s=>{const d={[s]:0},q=[s];while(q.length){const c=q.shift(),i=c%W,j=c/W|0;for(const[a,b]of vec(i,j)){const n=id(a,b);if(d[n]===undefined&&ab.has(key(c,n))){d[n]=d[c]+1;q.push(n)}}}return d},d0=dist(id(1,0)),todos=[...ve];
 const sal=todos.filter(c=>(c/W|0)===H-1).sort((a,b)=>d0[b]-d0[a])[0],d1=dist(sal),NL=LV()<4?1:LV()<11?2:3,llas=[];while(llas.length<NL){const D=[d0,d1,...llas.map(dist)],f=c=>Math.min(...D.map(d=>d[c]))+Math.random()*.5;llas.push(todos.filter(c=>c!==sal&&c!==id(1,0)&&!llas.includes(c)).sort((a,b)=>f(b)-f(a))[0])}
 const parts=[],MAD=[0x6b4a2e,0x5a3d26,0x75532f,0x4c3522],MUR=[0x7a5636,0x6b492c,0x86613c],X0=-W*CAJ/2,Z0=-50,Z1=Z0-H*CAJ;
 for(let i=0;i<W*CAJ;i++)for(let z=Z0+(i%2?0:-2.25);z>Z1-.1;z-=4.5)parts.push([box(.95,.2,4.42),M(X0+i+.5,FY-.1+R(.03),z-(i%2?2.25:0),R(-.006,.006)),MAD[R(4)|0]]);
 /* pared de tablas, con puerta si los cuartos se comunican */
 const pared=(x,z,l,ver)=>{cajas.push([x,z,ver?.22:l/2,ver?l/2:.22]);for(let k=0;k<4;k++)parts.push([ver?box(.26,.62,l):box(l,.62,.26),M(x+(ver?R(-.03,.03):0),FY+.32+k*.66,z+(ver?0:R(-.03,.03))),MUR[R(3)|0]]);for(const e of[-l/2,l/2])parts.push([box(.42,2.9,.42),M(x+(ver?0:e),FY+1.45,z+(ver?e:0)),0x3f2b1a])};
 const borde=(x,z,ver,pu)=>{if(!pu)return pared(x,z,CAJ,ver);const l=2.7,o=CAJ/2-l/2;for(const s of[-1,1])pared(x+(ver?0:s*o),z+(ver?s*o:0),l,ver)};
 for(let i=0;i<W;i++)for(let j=0;j<H;j++){if(i<W-1)borde(cx(i)+CAJ/2,cz(j),1,ab.has(key(id(i,j),id(i+1,j))));if(j<H-1)borde(cx(i),cz(j)-CAJ/2,0,ab.has(key(id(i,j),id(i,j+1))));if(!i)borde(X0,cz(j),1);if(i===W-1)borde(-X0,cz(j),1);if(!j)borde(cx(i),Z0,0);if(j===H-1)borde(cx(i),Z1,0)}
 for(let j=0;j<=H;j++)for(const s of[-1,1])parts.push([box(.5,4.6,.6),M(s*(X0*-1+.5),FY+1.4,Z0-j*CAJ,0,0,s*.16),0x35241a]);
 /* barriles, cajones y trastos contra las paredes */
 for(const c of todos){const x=cx(c%W),z=cz(c/W|0);for(let n=0;n<2;n++){if(c===sal||Math.random()<.35)continue;const a=(n?1:-1)*2.9,b=(Math.random()<.5?1:-1)*2.9;if(Math.random()<.5)parts.push([cyl(.62,.55,1.4,14),M(x+a,FY+.7,z+b),0x7d5530],[tor(.63,.05),M(x+a,FY+1.05,z+b,1.57),0x5b6266],[tor(.63,.05),M(x+a,FY+.4,z+b,1.57),0x5b6266]);else parts.push([box(1.25,1.15,1.25),M(x+a,FY+.58,z+b,0,R(-.3,.3)),0x8a6a44],[box(1.32,.12,1.32),M(x+a,FY+.95,z+b,0,0),0x5d4630]);walls.push({x:x+a,z:z+b,r:.72})}}
 const casco=mesh(bake(parts),mWood);casco.own=1;world.add(casco);
 const sx_=cx(sal%W),sz=cz(sal/W|0),esc=[];for(const e of[-.5,.5])esc.push([box(.14,5.4,.14),M(sx_+e,FY+2.6,sz-3.2,.28),0xa9793f]);for(let k=0;k<9;k++)esc.push([box(1,.1,.12),M(sx_,FY+.35+k*.56,sz-2.55-k*.155),0xc9984f]);world.add(mesh(bake(esc),mWood));const haz=new T.Mesh(beamG,beamAz);haz.position.set(sx_,FY,sz-2);haz.scale.set(5,1,5);world.add(haz);
 const lg=llaveG(),ll=llas.map(c=>{const x=cx(c%W),z=cz(c/W|0),o=mesh(lg,mGold),b=new T.Mesh(beamG,beams[2]);o.position.set(x,FY+1,z);o.scale.setScalar(.9);b.position.set(x,FY,z);b.scale.set(2,.7,2);world.add(o,b);return{x,z,o,b,si:0}});
 const ag=new T.Mesh(new T.PlaneGeometry(W*CAJ,H*CAJ,1,1).rotateX(-Math.PI/2),mAgua);ag.position.set(0,FY-.5,(Z0+Z1)/2);world.add(ag);
 const pl=S.playa,de=z=>{const a=Object.keys(ITEMS).filter(k=>ITEMS[k].z===z&&(!ITEMS[k].p||ITEMS[k].p===pl));return a[Math.random()*a.length|0]};let hondo=todos.filter(c=>!llas.includes(c)&&c!==sal).sort((a,b)=>d0[b]-d0[a])[0];
 for(const c of todos){if(c===id(1,0)||llas.includes(c))continue;const x=cx(c%W),z=cz(c/W|0);if(c===hondo)world.drop(de(3),x,z);else if(c===sal)world.drop('monedas',x+2.6,z+2);else if(Math.random()<.85)world.drop(de(Math.random()<.35?2:1),x+R(-1.4,1.4),z+R(-1.4,1.4));if(Math.random()<.5)world.drop(Math.random()<.4?'monedas':de(0),x+R(-2,2),z+2.4)}
 const nc=LV()<3?0:LV()<8?1:LV()<14?2:3,lib=todos.filter(c=>d0[c]>1&&c!==sal);for(let i=0;i<nc&&lib.length;i++){const c=lib.splice(Math.random()*lib.length|0,1)[0],o=mkCrab(),x=cx(c%W),z=cz(c/W|0);o.scale.setScalar(R(.75,.95));world.add(o);crabs.push({o,x,z,hx:x,hz:z,a:R(9),cd:0,t:R(9)})}
 S.bod={T:Math.round(dif(58,34))+(H-4)*6+(NL-1)*10+3*niv('clock'),ag,ll,haz,sx:sx_,sz:sz-1.6,x0:cx(1),z0:cz(0),cr:7,tiene:0,rol:0}}
/* choque contra paredes rectas */
function encajar(o,r){for(const[x,z,a,b]of cajas){const dx=o.x-x,dz=o.z-z,px=a+r-Math.abs(dx),pz=b+r-Math.abs(dz);if(px>0&&pz>0){if(px<pz)o.x+=Math.sign(dx||1)*px;else o.z+=Math.sign(dz||1)*pz}}}
function pasoBarco(dt,dead){const B=S.bod;wz=-330;S.wv=0;const q=clamp((S.t/B.T-.12)/.88);agua=S.caught?agua+dt*2.4:2.15*Math.pow(q,1.15);B.ag.visible=agua>.03;B.ag.position.y=FY+.07+agua+Math.sin(S.t*1.7)*.03;
 for(const k of B.ll){k.o.rotation.y+=dt*2.4;k.o.position.y=FY+1+agua*.6+Math.sin(S.t*3)*.15}
 B.cr-=dt;if(B.cr<0){B.cr=dif(13,8)*R(.8,1.3);B.em=.9;B.ed=Math.random()<.5?-1:1;S.shake=.55;thud(70,2,.9);tone(95,0,.8,.13,'sawtooth',58);shot('grava',.8,.35)}if(B.em>0){B.em-=dt;if(!dead&&!p.h)p.x+=B.ed*dif(2,5)*dt*Math.sin(B.em/.9*Math.PI)}B.rol=mix(B.rol,B.em>0?B.ed*.05:0,1-Math.exp(-dt*4));
 if(!dead)for(const k of B.ll)if(!k.si&&Math.hypot(p.x-k.x,p.z-k.z)<1.9){k.si=1;k.o.visible=k.b.visible=false;const f=B.ll.filter(q=>!q.si).length;if(!f){B.tiene=1;B.haz.material=beams[3]}say(f?t('¡Una llave! Faltan {0}',f):t('¡La llave! Corré a la escotilla'),2000);[660,880,1320].forEach((f,i)=>tone(f,i*.08,.35,.13,'triangle'));buzz(40)}
 const de=Math.hypot(p.x-B.sx,p.z-B.sz);if(!dead&&de<2.3){if(B.tiene){S.endT=S.t;S.gano=1;guardar();S.cheer=1;say(t('¡Saliste!'),1500);[523,784,1047].forEach((f,i)=>tone(f,i*.09,.4,.13,'triangle'))}else if(!(S.t-(B.av||-9)<4)){B.av=S.t;say(B.ll.length>1?t('Trabada. Faltan {0} llaves',B.ll.filter(q=>!q.si).length):t('Trabada. Falta la llave'),1700);thud(300,1,.12)}}
 if(!S.launched&&S.t>B.T-16){S.launched=1;say(t('¡Se hunde!'),1800);tone(92,0,1.8,.28,'sawtooth',70);buzz([150,60,150])}
 const fl=B.tiene?{x:B.sx,z:B.sz}:LV()<3||S.launched?B.ll.find(k=>!k.si):null;flecha.visible=!!fl&&!S.caught;if(fl)flecha.position.set(fl.x,FY+4.4+Math.sin(S.t*5)*.3,fl.z);
 if(!dead&&S.t>=B.T){if(save.tool.salva>0){save.tool.salva--;store();utiles();B.T+=12;S.salv=1;say(t('¡Salvavidas! 12 segundos más'),2200)}else{S.caught=1;S.endT=S.t;flecha.visible=false;$('under').style.opacity=1;shot('agua',2,.5,0,1.6);buzz(400)}}}

/* ---------- paso de simulación ---------- */
const golpe=(fx,fz,s=.8)=>{p.stun=s;S.caida=s;S.dur=s;p.vx=fx;p.vz=fz;S.shake=.5;S.rope=0;thud(180,1.4,.25);buzz(90)};
function step(dt){
 S.t+=dt;if(S.tut)tutorial(dt);let ix=inp.x+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),iy=inp.y+(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0),l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}
 p.stun=Math.max(0,p.stun-dt);const dead=S.caught||S.endT||S.ride,wet=pud(p.x,p.z)>.5,ice=PL().ice&&wet;let mx=dead||p.stun?0:15.5*(1+.05*niv('boots'))*speedF()*(FY!==null?1-.4*clamp(agua/2.1):wet&&!p.h&&!ice?.84:1),ac=1-Math.exp(-dt*(p.h?5:ice?1.7:l<.1?20:15));if(ice)mx*=1.12;
 if(S.rope>0){S.rope-=dt;p.vx=mix(p.vx,(8-p.x)*.8,dt*3);p.vz=36;p.a=mix(p.a,Math.atan2(p.vx,p.vz),dt*8);p.h=Math.max(p.h,.5+Math.abs(Math.sin(S.t*7))*.7);p.vh=0;if(p.z>3.6||S.rope<=0){S.rope=0;p.vz=10}}else if(!dead||S.endT){p.vx=mix(p.vx,ix*mx,ac);p.vz=mix(p.vz,iy*mx,ac)}
 const z0=p.z,x0=p.x,ga=plats.length?gy(p.x,p.z):0;p.x+=p.vx*dt;p.z+=p.vz*dt;
 if(S.jq>0){S.jq-=dt;if(!p.h&&!dead&&!p.stun){S.jq=0;p.vh=10.5+1.8*speedF();p.h=.01;thud(700,.4,.14);puff(p.x,gy(p.x,p.z),p.z,6,2)}}
 if(p.h>0&&!S.rope&&!S.ride){p.h+=p.vh*dt;p.vh-=30*dt;if(p.h<=0){p.h=0;p.vh=0;p.sq=1;paso(wet,ice);thud(260,.5,.12);puff(p.x,gy(p.x,p.z),p.z,wet?14:7,2.4)}}p.sq=Math.max(0,(p.sq||0)-dt*5);
 if(!S.rope&&!S.ride)for(const w of walls){if(w.h&&p.h>w.h)continue;const dx=p.x-w.x,dz=p.z-w.z,r=w.r+.32,d=dx*dx+dz*dz;if(d<r*r&&d>0){const q=Math.sqrt(d);p.x=w.x+dx/q*r;p.z=w.z+dz/q*r}}
 if(cajas.length)encajar(p,.45);
 p.x=clamp(p.x,-HALF,HALF);p.z=clamp(p.z,FAR,15);
 if(plats.length&&!S.ride&&!S.rope){const a=ga+(S.alt0||0);let g=gy(p.x,p.z);if(g>a+.4){if(gy(p.x,z0)<=a+.4){p.z=z0;p.vz*=.3}else if(gy(x0,p.z)<=a+.4){p.x=x0;p.vx*=.3}else{p.x=x0;p.z=z0;p.vx*=.2;p.vz*=.2}g=gy(p.x,p.z)}const n=ga+p.h-g;if(p.h>0){if(n<=0){p.h=0;p.vh=0;p.sq=1;paso(0,PL().ice);thud(260,.5,.12)}else p.h=n}else if(n>.6){p.h=n;p.vh=0}}S.alt0=p.h;
 if(S.endT&&!S.caught&&p.z<10&&(S.tipo==='libre'||S.tipo==='ladron'))p.z=mix(p.z,10,1-Math.exp(-dt*1.6));
 const v=Math.hypot(p.vx,p.vz);if(v>.6&&!S.rope){let d=Math.atan2(p.vx,p.vz)-p.a;d=Math.atan2(Math.sin(d),Math.cos(d));p.a+=d*Math.min(1,dt*(ice?7:16));p.lean=mix(p.lean||0,clamp(d*1.1,-.4,.4),Math.min(1,dt*10))}else p.lean=mix(p.lean||0,0,Math.min(1,dt*10));
 const s0=Math.floor(p.step/Math.PI);if(!p.h)p.step+=v*dt*(v>8?.9:1.25);if(Math.floor(p.step/Math.PI)!==s0){puff(p.x,gy(p.x,p.z),p.z,wet&&!ice?7:2,wet&&!ice?2.4:1.1);paso(wet&&!ice,PL().ice)}
 peligros(dt,dead);
 /* juntar */
 let near=null;if(!dead&&!p.stun&&!S.rope)for(const i of items){i.hold=Math.max(0,(i.hold||0)-dt);const d=Math.hypot(i.x-p.x,i.z-p.z);if(d<(i.I.w<=2?3.1:2.9)&&!i.hold&&(!plats.length||Math.abs(i.y-gy(p.x,p.z)-p.h)<2.2)&&i.z>wz&&(!near||d<near.d))near=Object.assign(i,{d})}
 for(const i of items)if(i!==near)i.p=Math.max(0,i.p-dt*2);
 ring.visible=false;if(near){const need=(near.I.w<=2?.08:.35+Math.min(26,near.I.w)*.085)*(1-.11*niv('gloves'));near.p+=dt/need;S.agacha=.32;ring.visible=near.I.w>2;ring.position.set(near.x,gy(near.x,near.z)+.35,near.z);ring.geometry.setDrawRange(0,Math.ceil(48*clamp(near.p))*6);near.o.rotation.z=Math.sin(S.t*38)*.06*near.p;
  if(near.p>=1){items.splice(items.indexOf(near),1);volarA(near);S.bag.push(near.k);restack();pop(`${t(near.I.n)} ${plata(near.I.v)}`,near.x,gy(near.x,near.z)+2.4,near.z,near.I.v>=180?'#ffc021':undefined);const f=near.I.v>=600?660:near.I.v>=90?520:440;tone(f,0,.18,.13,'triangle');tone(f*1.5,.07,.3,.11,'triangle');if(near.I.v>=600){tone(f*2,.16,.6,.12);say(t('¡{0}!',t(near.I.n)))}buzz(near.I.w>4?35:12);
   if(near.I.z===9){$('tip').textContent=t('Pesa muchísimo. ¿Llegás a la playa con esto?');$('tip').style.opacity=1;S.tip=S.t}else if(near.I.w>=7&&!S.tw&&save.runs<4){S.tw=1;$('tip').textContent=t('Cuanto más peso, más lento. Soltá algo si no llegás.');$('tip').style.opacity=1;S.tip=S.t}}}
 /* cruzar a la playa con la ola encima */
 const lejos=p.z-wz-wh*.36;
 if(z0<=2.5&&p.z>2.5&&!dead&&S.launched&&!S.salv){S.st.cerca=Math.min(S.st.cerca,Math.max(1,lejos));if(lejos<26&&!S.cruz){S.cruz=1;const b=Math.round((carV()*.6+60)*(1-lejos/26)/10)*10+20;S.bonus+=b;S.slow=1.15;say(t('¡Por un pelo! +{0}',plata(b)),2200);tone(880,0,.5,.12);tone(1320,.1,.7,.1);buzz([30,30,60])}}
 if(p.z>2.5&&S.bag.length&&!S.caught&&!S.ride){const v=carV();S.st.kg=Math.max(S.st.kg,carW());S.st.viajes++;S.bank.push(...S.bag);S.bag=[];restack();pop(t('A salvo {0}',plata(v)),p.x,gy(p.x,p.z)+3,p.z,'#ffc021');[523,659,784].forEach((f,i)=>tone(f,i*.08,.35,.13,'triangle'));buzz([20,40,20])}
 /* cangrejos */
 remazo(dt);S.inm=Math.max(0,S.inm-dt);for(const c of crabs){if(c.ko>0){c.e=0;c.ko=Math.max(0,c.ko-dt);c.x=clamp(c.x+c.vx*dt,-HALF,HALF);c.z+=c.vz*dt;const f=Math.exp(-dt*3.5);c.vx*=f;c.vz*=f;c.w=(c.w||0)+dt*14;if(!c.ko)c.cd=1.2;continue}c.cd=Math.max(0,c.cd-dt);const d=Math.hypot(p.x-c.x,p.z-c.z),ve=dif(8,15),pue=!c.cd&&p.z<-20&&!dead&&!S.tut&&c.z>wz;c.et=(c.et||0)+dt;
  if(!pue)c.e=0;else if(!c.e&&d<ve&&!S.inm&&crabs.filter(k=>k.e).length<(LV()<6?1:LV()<12?2:3)){c.e=1;c.et=0;pop('!',c.x,gy(c.x,c.z)+2.6,c.z,'#ff5a36');tone(480,0,.09,.09,'square',620);tone(620,.1,.1,.09,'square',760)}else if(c.e===1&&c.et>dif(1,.4)){c.e=2;c.et=0}else if(c.e===2&&(c.et>dif(2.6,6.5)||d>ve*1.7)){c.e=0;c.cd=dif(4.5,2)}
  const hunt=c.e===2;let tx=c.e?p.x:c.hx+Math.sin(S.t*.5+c.t)*6,tz=c.e?p.z:c.hz+Math.cos(S.t*.4+c.t)*5,dx=tx-c.x,dz=tz-c.z,q=Math.hypot(dx,dz)||1,sp=c.cd>1.6||c.e===1?0:hunt?dif(4.4,7.6):2.4;if(q>.4){c.x+=dx/q*sp*dt;c.z+=dz/q*sp*dt}
  for(const w of walls){const ex=c.x-w.x,ez=c.z-w.z,r=w.r+1.1,e=Math.hypot(ex,ez);if(e<r&&e>0){c.x=w.x+ex/e*r;c.z=w.z+ez/e*r}}if(cajas.length)encajar(c,1);
  let a=Math.atan2(dx,dz)-c.a;a=Math.atan2(Math.sin(a),Math.cos(a));c.a+=a*Math.min(1,dt*6);c.w=(c.w||0)+sp*dt*3;
  if(hunt&&d<2.2&&p.h>=.9&&!c.sal){c.sal=1;S.st.salto++;pop(t('¡Lo saltaste!'),p.x,gy(p.x,p.z)+3,p.z)}if(d>6)c.sal=0;
  if(hunt&&d<2.4&&S.gp>0&&!S.pego){S.pego=1;voltear(c);continue}
  if(hunt&&d<2.1&&p.h<.9&&!S.rope&&!S.inm){c.cd=dif(7,4);S.inm=dif(4,1.5);S.st.golpes++;golpe((p.x-c.x)*5,(p.z-c.z)*5,dif(.45,.8));if(S.bag.length&&LV()>2)dropOne(1);else pop(t('¡Ay!'),p.x,gy(p.x,p.z)+3,p.z,'#ffb09a')}}
 /* rayos */
 if(S.marea==='tormenta'&&p.z<-8&&!dead){S.ray-=dt;if(S.ray<=0){S.ray=R(2.4,4.4);rayo(clamp(p.x+p.vx*.7+R(-9,9),-HALF,HALF),p.z+p.vz*.7+R(-9,9))}}
 for(const r of S.rays.slice()){r.t+=dt;r.m.material.opacity=.35+.5*Math.abs(Math.sin(r.t*14));if(r.t>1.35&&!r.b){r.b=bolt(r.x,r.z);S.flash=1;setTimeout(()=>shot('trueno',1,.9+Math.random()*.2),120);if(!dead&&Math.hypot(p.x-r.x,p.z-r.z)<3.4){golpe((p.x-r.x)*3,(p.z-r.z)*3,.9);S.st.golpes++;if(S.bag.length)dropOne(1)}puff(r.x,gy(r.x,r.z),r.z,24,5)}if(r.t>1.62){world.remove(r.m);world.remove(r.b);S.rays.splice(S.rays.indexOf(r),1)}}
 if(S.tipo==='isla')pasoIsla(dt);else if(S.tipo==='ladron')pasoLadron(dt,dead);
 if(S.tipo==='barco')pasoBarco(dt,dead);else{
 /* ola chica que engaña */
 const D=18;if(S.truco==='chica'){if(!S.pre&&S.t>S.tPre){S.pre=1;gaviotas(.5);say(t('Viene una ola chica'),2000);tone(150,0,1.4,.2,'sawtooth',110)}if(S.pre===1&&S.t>S.tPre+3+D){S.pre=2;say(t('Se retiró. ¡Todavía hay tiempo!'),1700)}}
 const enPre=S.pre===1&&S.t>S.tPre+3;
 /* la ola grande: las gaviotas avisan antes */
 if(S.truco==='antes'&&!S.adel&&S.t>S.T-S.roll-11){S.adel=1;S.T-=7;S.alarm=1;gaviotas(1);say(t('¡El mar se adelanta!'),2200);tone(220,0,.5,.2,'square',180)}
 const t1=S.T-S.roll;if(!S.alarm&&S.t>t1-4){S.alarm=1;gaviotas(1);if(save.runs<4&&!S.tut){$('tip').textContent=t('Las gaviotas se van: el mar está por volver');$('tip').style.opacity=1;S.tip=S.t}}
 const u=clamp((S.t-t1)/S.roll,0,1.05),old=wz;
 if(S.t>=t1&&!S.launched){S.launched=1;say(t('¡Vuelve el mar!'),2200);tone(92,0,2.4,.3,'sawtooth',70);tone(138,.1,2.2,.16,'sawtooth',104);buzz([200,80,200])}
 if(enPre){const e=(S.t-S.tPre-3)/D;wz=-330+225*Math.sin(Math.PI*clamp(e));wh=5+5*Math.sin(Math.PI*clamp(e));if(p.z<wz+2.5&&!dead){if(!S.preHit){S.preHit=1;golpe(0,10,1.4);if(S.bag.length)dropOne(1);say(t('¡Te arrastró!'),1200);puff(p.x,gy(p.x,p.z)+1,p.z,30,5);shot('agua',1.6,.8,0,1)}if(wz>old)p.z=Math.max(p.z,wz+2.4);p.stun=Math.max(p.stun,.25)}}
 else if(!S.endT||S.caught&&wz<2||S.tipo==='isla'){wz=Math.min(2,-330+332*Math.pow(u,1.22));wh=u?mix(5,26,ss(0,.35,u)):5+Math.sin(S.t)*.4;wh=mix(wh,8,ss(-55,0,wz));if(S.tipo==='isla')wh*=.52}S.wv=(wz-old)/dt;
 if(!dead&&!S.rope&&S.launched&&p.z<wz+wh*.36&&p.z<4.5&&!(S.tipo==='isla'&&gy(p.x,p.z)+p.h>S.isla.y)){if(!S.daily&&save.tool.salva>0){save.tool.salva--;store();S.ride=1;S.salv=1;p.stun=0;say(t('¡Salvavidas!'),1800);S.shake=1;thud(120,2,1);buzz([100,50,100]);utiles()}else{S.caught=1;S.endT=S.t;S.shake=1.4;$('under').style.opacity=1;thud(120,3,1.4);shot('agua',2,.5,0,1.6);buzz(400)}}
 else if(!S.endT&&!S.ride&&wz>=2&&!S.caught){S.endT=S.t;S.shake=1;thud(200,2.4,1.6);shot('agua',1.6,.6,0,2);buzz(200);puff(p.x,gy(0,3),3,40,6)}}
 if(S.ride){p.z=Math.max(p.z,Math.min(wz+wh*.42,10));p.h=mix(p.h,wh*.09+.3,dt*4);p.vx=p.vz=0;p.a+=dt*1.2;if(wz>=2)p.z+=dt*4;if(wz>=2&&p.z>7){S.ride=0;p.h=0;p.stun=.4}}
 if(S.endT&&S.t-S.endT>(S.caught?1.3:S.tipo==='barco'?1.5:S.tipo==='isla'?2.6:3.6))finish();S.agacha=Math.max(0,(S.agacha||0)-dt);S.caida=Math.max(0,(S.caida||0)-dt)}
/* remo: da vuelta cangrejos y hace soltar al pulpo */
function remar(){if(S.mode!=='run'||S.paused||S.gp>0||p.stun>0||S.caught||S.endT||S.ride||S.rope)return;S.gp=.42;S.pego=0;let b=null,bd=5.5;for(const c of crabs)if(!c.ko&&c.z>wz){const d=Math.hypot(c.x-p.x,c.z-p.z);if(d<bd){bd=d;b=c}}const q=S.pulpo;if(q&&(q.e===1||q.e===2)){const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<bd+1.5)b=q}if(golpeable()&&Math.hypot(riv.x-p.x,riv.z-p.z)<6)b=riv;if(b)p.a=Math.atan2(b.x-p.x,b.z-p.z);thud(900,.55,.2);S.st.remo=1}
function voltear(c){const d=Math.hypot(c.x-p.x,c.z-p.z)||1;c.ko=9;c.vx=(c.x-p.x)/d*13;c.vz=(c.z-p.z)/d*13;c.cd=1;S.st.volt=(S.st.volt||0)+1;S.shake=Math.max(S.shake,.28);thud(240,1.5,.2);thud(1700,.8,.07);tone(190,0,.16,.2,'square',90);buzz(45);puff(c.x,gy(c.x,c.z)+.6,c.z,18,4);pop(t('¡Tomá!'),c.x,gy(c.x,c.z)+3,c.z,'#ffc021')}
function remazo(dt){if(!(S.gp>0))return;S.gp=Math.max(0,S.gp-dt);if(S.gp>.24||S.pego)return;S.pego=1;const fr=(x,z,r)=>{const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);return d<r&&(d<2.2||dx/d*Math.sin(p.a)+dz/d*Math.cos(p.a)>.15)};
 for(const c of crabs)if(!c.ko&&fr(c.x,c.z,4.1))voltear(c);for(const g of gulls)if(!g.fly&&fr(g.o.position.x,g.o.position.z,4))volar(g);if(golpeable()&&fr(riv.x,riv.z,4.6))pegarLadron();const q=S.pulpo;if(q&&fr(q.x,q.z,6)){if(q.e===2)q.pegado=1;else if(q.e===1){q.e=4;q.t=0;thud(240,1.4,.2);pop(t('¡Tomá!'),q.x,gy(q.x,q.z)+3,q.z,'#ffc021')}}}
/* rayo: círculo que avisa y descarga */
const mRing=new T.MeshBasicMaterial({color:0xff4030,transparent:true,depthTest:false,side:T.DoubleSide});
function rayo(x,z){const m=new T.Mesh(new T.RingGeometry(2.7,3.3,40).rotateX(-Math.PI/2),mRing.clone());m.position.set(x,gy(x,z)+.4,z);m.renderOrder=6;world.add(m);S.rays.push({x,z,m,t:0})}
function bolt(x,z){const a=[];let q=[x,gy(x,z),z];for(let i=0;i<11;i++){const n=[q[0]+R(-2,2),q[1]+6,q[2]+R(-2,2)];a.push([tube([q,[(q[0]+n[0])/2+R(-.5,.5),q[1]+3,(q[2]+n[2])/2],n],.16,4),null,0xffffff]);q=n}const o=new T.Mesh(bake(a),new T.MeshBasicMaterial({color:0xe6f0ff,fog:false}));world.add(o);return o}
/* gaviotas: levantan vuelo antes que nadie */
function gaviotas(f){shot('gaviotas',.9);for(const g of gulls)if(!g.fly&&Math.random()<f)volar(g,Math.random()*1.2)}
function volar(g,w=0){g.fly=1;g.w0=w;g.vx=R(-3,3);g.vz=R(9,14);g.vy=R(4,7)}
/* ---------- cuadro ---------- */
let last=performance.now(),slow=0,look=new T.Vector3(0,3,-60),T_=0;
const qA=new T.Quaternion(),qB=new T.Quaternion(),ejeX=new T.Vector3(),ejeZ=new T.Vector3();
/* gira un hueso sobre un eje del mundo, encima de la animación */
function girar(b,eje,a){if(!b||!a)return;b.parent.getWorldQuaternion(qA);qB.setFromAxisAngle(eje,a);b.quaternion.premultiply(qA.clone().invert().multiply(qB).multiply(qA));b.updateMatrixWorld(true)}
function pose(dt){if(!rig.mx)return;const v=S.mode==='run'?Math.hypot(p.vx,p.vz):0,W=S.bag.length?carW()*(S.sled?.4:1):0,B=rig.b;me.position.set(p.x,gy(p.x,p.z)+(p.h||0),p.z);me.rotation.set(0,p.a,0,'YXZ');const sq=Math.sin(clamp(p.sq||0)*Math.PI)*.07;me.scale.set(1.36,1.36*(1-sq),1.36);
 const nada=S.ride||S.pre===1&&p.z<wz+4&&p.stun>0,ag=S.agacha>0&&v<5&&!nada?1:0,run=ss(6.5,10,v),jog=ss(3,5.5,v)*(1-run),walk=ss(.3,1.4,v)*(1-ss(3,5.5,v)),ch=S.cheer>0&&v<1?1:0,mi=S.mode==='menu'?1:0,W0={rapido:run*(1-ag),correr:jog*(1-ag),caminar:walk*(1-ag),festejo:ch,agachado:ag,mirar:mi*(1-ch),quieto:Math.max(0,1-run-jog-walk-ch-ag-mi)};
 for(const k in W0){rig.w[k]=mix(rig.w[k]||0,W0[k],1-Math.exp(-dt*11));rig.act[k].setEffectiveWeight(rig.w[k])}
 const air=p.h>.05?.12:1;rig.act.rapido.setEffectiveTimeScale(clamp(v/9.4,.8,1.6)*air);rig.act.correr.setEffectiveTimeScale(clamp(v/4.6,.8,1.6)*air);rig.act.caminar.setEffectiveTimeScale(clamp(v/2,.7,1.9)*air);rig.act.quieto.setEffectiveTimeScale(1+clamp(W/30)*1.2);if(S.cheer>0)S.cheer-=dt*.25;
 rig.mx.update(dt);me.updateMatrixWorld(true);ejeX.set(1,0,0).applyAxisAngle(me.up,p.a);ejeZ.set(0,0,1).applyAxisAngle(me.up,p.a);
 /* el peso lo dobla, y parado con mucha carga recupera el aire */
 const L=clamp(W/45),jad=(1-ss(.5,3,v))*L;girar(B.Spine,ejeX,(L*.24+run*.08+jad*.2)*(1-ag));girar(B.Spine2,ejeX,jad*Math.sin(T_*6.5)*.05);girar(B.Spine,ejeZ,-(p.lean||0)*.55*ss(3,9,v));girar(B.Head,ejeX,-L*.22-jad*.1);
 if(p.h>.05&&!S.ride){const f=clamp(p.h);girar(B.LThigh,ejeX,-.55*f);girar(B.LCalf,ejeX,.5*f);girar(B.RThigh,ejeX,.25*f);girar(B.LUpperArm,ejeZ,.55*f);girar(B.RUpperArm,ejeZ,-.55*f)}
 if(nada){/* nada crol: cuerpo acostado, brazadas y patada */me.rotation.set(1.18,p.a,Math.sin(T_*4)*.14,'YXZ');me.position.y+=.55+Math.sin(T_*4)*.12;me.updateMatrixWorld(true);ejeX.set(1,0,0).applyQuaternion(me.quaternion);const a=T_*5.5;girar(B.LUpperArm,ejeX,-a%P2);girar(B.RUpperArm,ejeX,(-a+Math.PI)%P2);girar(B.LThigh,ejeX,Math.sin(T_*13)*.4);girar(B.RThigh,ejeX,-Math.sin(T_*13)*.4);girar(B.Neck,ejeX,-.5)}
 else if(S.caida>0&&S.mode==='run'){/* cae de espaldas y se levanta */const q=1-S.caida/S.dur,k=ss(0,.22,q)*(1-ss(.62,1,q));me.rotation.set(-1.3*k,p.a,.18*k,'YXZ');me.position.y+=.14*k-(S.hoyo>0?1.9*ss(0,.2,q)*(1-ss(.6,1,q)):0);me.updateMatrixWorld(true);ejeX.set(1,0,0).applyQuaternion(me.quaternion);ejeZ.set(0,0,1).applyQuaternion(me.quaternion);girar(B.LUpperArm,ejeZ,1.2*k);girar(B.RUpperArm,ejeZ,-1.2*k);girar(B.LThigh,ejeX,-.9*k+Math.sin(T_*16)*.2*k);girar(B.RThigh,ejeX,-.45*k-Math.sin(T_*16)*.2*k);girar(B.LCalf,ejeX,.7*k);girar(B.Head,ejeX,.35*k)}
 else me.rotation.z=0;
 rig.boya.visible=!!S.ride;{const q=S.infla=mix(S.infla||0,S.mode==='run'?S.lleno||0:0,1-Math.exp(-dt*7)),b=1+Math.sin(p.step*2)*.025*clamp(v/9)*(1+q);rig.bolsa.scale.set(1.04+.46*q,(1.02+.34*q)*b,1.05+1.15*q)}
 rig.remo.visible=!nada&&S.mode!=='casa';if(S.gp>0){/* remazo: sube el brazo y baja con todo */const q=1-S.gp/.42,a=q<.36?ss(0,.36,q)*-2.5:-2.5+2.1*ss(.36,.62,q),w=q<.36?-.5*ss(0,.36,q):-.5+1.15*ss(.36,.62,q),f=1-ss(.8,1,q);girar(B.Spine1,me.up,w*f);girar(B.RUpperArm,ejeX,a*f);girar(B.RForearm,ejeX,(q<.36?-.5:.5)*f);girar(B.Spine,ejeX,.3*ss(.36,.6,q)*f)}
 sled.visible=!!S.sled&&S.mode==='run'&&!S.caught;if(sled.visible){const dx=p.x-sled.position.x,dz=p.z-sled.position.z,d=Math.hypot(dx,dz);if(d>3.1){sled.position.x+=dx/d*(d-3.1);sled.position.z+=dz/d*(d-3.1)}sled.position.y=mix(sled.position.y,gy(sled.position.x,sled.position.z),clamp(dt*14));sled.rotation.y=Math.atan2(dx,dz)}
 lastre.visible=!!S.gi&&!S.sled&&S.mode==='run'&&!S.caught;if(lastre.visible){const dx=p.x-lastre.position.x,dz=p.z-lastre.position.z,d=Math.hypot(dx,dz);if(d>2.9){lastre.position.x+=dx/d*(d-2.9);lastre.position.z+=dz/d*(d-2.9);lastre.rotation.y+=Math.atan2(Math.sin(Math.atan2(dx,dz)-lastre.rotation.y),Math.cos(Math.atan2(dx,dz)-lastre.rotation.y))*clamp(dt*4);if(Math.random()<.3)puff(lastre.position.x,lastre.position.y,lastre.position.z,1,1)}lastre.position.y=mix(lastre.position.y,gy(lastre.position.x,lastre.position.z)-.12,clamp(dt*12))}
 for(const q of vuelos.slice()){q.t+=dt*3;const u=clamp(q.t),h=1-Math.pow(1-u,2);q.o.position.set(mix(q.x,p.x-Math.sin(p.a)*.45,h),mix(q.y,me.position.y+1.75,h)+Math.sin(u*Math.PI)*1.1,mix(q.z,p.z-Math.cos(p.a)*.45,h));q.o.scale.setScalar(q.s*(1-.85*u*u));q.o.rotation.y+=dt*7;if(u>=1){q.o.removeFromParent();vuelos.splice(vuelos.indexOf(q),1)}}
 cuerda.visible=false;if(S.rope>0)soga([p.x,gy(p.x,p.z)+p.h+1.6,p.z],[8,camp.position.y+2.2,6]);else if(lastre.visible)soga([p.x,gy(p.x,p.z)+p.h+1.25,p.z],[lastre.position.x,lastre.position.y+.8,lastre.position.z]);else if(sled.visible)soga([p.x,gy(p.x,p.z)+p.h+1.25,p.z],[sled.position.x+Math.sin(sled.rotation.y)*1.8,sled.position.y+.8,sled.position.z+Math.cos(sled.rotation.y)*1.8])}
function hud(){const tp=S.tipo;const W=carW(),left=Math.max(0,(tp==='barco'?S.bod.T:tp==='isla'?S.T-S.roll*.45:S.T)-S.t),lj=Math.max(0,Math.round(p.z-wz-wh*.36));$('sec').textContent=Math.ceil(left);$('clock').className=S.launched||left<30&&S.alarm?'hot':'';$('clab').textContent=S.launched?(p.z>4.5?t('para que rompa la ola'):t('ola a {0} m',lj)):t('para que vuelva el mar');if(tp==='barco')$('clab').textContent=S.bod.tiene?t('¡A la escotilla!'):S.bod.ll.length>1?t('Llaves: {0} de {1}',S.bod.ll.filter(k=>k.si).length,S.bod.ll.length):t('Buscá la llave');else if(tp==='isla')$('clab').textContent=t(gy(p.x,p.z)+p.h>S.isla.y?'¡Aguantá ahí arriba!':'Subí al farallón');else if(tp==='ladron'&&!S.launched)$('clab').textContent=t('Él lleva {0}',plata(riv.bank+rivV()));if(tp==='ladron')$('sRiv').style.top=clamp(1+riv.z/240)*100+'%';
 $('val').textContent=plata(carV());$('kg').textContent=W?t('{0} kg encima',W):S.bank.length?t('{0} a salvo',plata(S.bank.reduce((s,k)=>s+ITEMS[k].v,0))):t('Mochila vacía');$('spd').firstElementChild.style.width=speedF()*100+'%';$('spd').firstElementChild.style.background=speedF()<.6?'#ff8160':'#d9f3ec';$('drop').hidden=!S.bag.length||p.z>2;if(S.bag.length)$('dropW').textContent=W+' kg';
 const y=z=>clamp(1+z/240)*100+'%';$('sMe').style.top=y(p.z);$('sSea').style.top=y(wz);$('wait').hidden=!(p.z>4.5&&S.launched&&!S.fast&&!S.endT);if(p.z<4)S.fast=0;
 if(S.t-(S.tip||0)>5)$('tip').style.opacity=0}
/* lluvia y nieve alrededor de la cámara */
const PN=700,prP=new Float32Array(PN*6),prS=Array.from({length:PN},()=>[Math.random(),Math.random(),Math.random()]),lluvia=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(prP,3)),new T.LineBasicMaterial({color:0xb8c8d2,transparent:true,opacity:.34}));lluvia.frustumCulled=false;scene.add(lluvia);
const nvP=new Float32Array(PN*3),nieve=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(nvP,3)),new T.PointsMaterial({map:dot,size:.34,transparent:true,depthWrite:false,color:0xffffff}));nieve.frustumCulled=false;scene.add(nieve);
function clima(){const c=cam.position,ll=S.marea==='tormenta',ni=!!PL().ice&&!ll;lluvia.visible=ll&&!S.casa;nieve.visible=ni;const W=36,H=20,md=(a,b)=>((a%b)+b)%b;if(ll)for(let i=0;i<PN;i++){const q=prS[i],x=c.x-W/2+md(q[0]*W-c.x+T_*5,W),z=c.z-W+md(q[2]*W-c.z,W),y=c.y-H*.6+md(q[1]*H-T_*34-c.y,H);prP.set([x,y,z,x-.13,y+.95,z],i*6)}if(ll)lluvia.geometry.attributes.position.needsUpdate=true;
 if(ni){for(let i=0;i<PN;i++){const q=prS[i];nvP.set([c.x-W/2+md(q[0]*W-c.x+Math.sin(T_*.7+i)*1.4+T_*1.5,W),c.y-H*.6+md(q[1]*H-T_*(1.6+q[2])-c.y,H),c.z-W+md(q[2]*W-c.z,W)],i*3)}nieve.geometry.attributes.position.needsUpdate=true}}
function size(){const w=innerWidth,h=innerHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?68:52;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
function frame(raw){let dt=raw;if(S.slow>0&&S.mode==='run'){S.slow-=raw;dt=raw*(calm?1:.32)}T_+=dt;uT.value=skU.t.value=T_;
 if(S.mode==='run'){const m=Math.max(1,Math.ceil(dt/.025))*(S.fast&&!S.endT?5:1),h=S.fast&&!S.endT?dt*5/m:dt/m;for(let n=0;n<m&&S.mode==='run';n++)step(h);if(S.mode==='run')hud()}
 if(S.mode==='end'&&wz<2){wz=Math.min(2,wz+20*dt);wh=mix(26,8,ss(-55,0,wz))}
 for(const o of FON)o.visible=FY===null;pose(dt);poseLadron(dt);drawSea(dt);drawWave(T_);drawFoam(dt);clima();if(FY!==null){for(const o of FON)o.visible=false;lluvia.visible=nieve.visible=false}if(S.tipo==='isla'&&S.isla?.tela){const g=S.isla.tela.geometry.attributes.position;for(let i=0;i<g.count;i++)g.setZ(i,Math.sin(g.getX(i)*2.2-T_*7)*.14*g.getX(i)*.6);g.needsUpdate=true}
 for(let i=0;i<SN;i++){const v=sV[i];if(v.l>0){v.l-=dt;v.y-=12*dt;sP[i*3]+=v.x*dt;sP[i*3+1]+=v.y*dt;sP[i*3+2]+=v.z*dt;if(v.l<=0)sP[i*3+1]=-99}}spl.geometry.attributes.position.needsUpdate=true;
 for(const c of crabs){c.o.position.set(c.x,gy(c.x,c.z)+Math.abs(Math.sin(c.w||0))*.06,c.z);c.giro=mix(c.giro||0,c.ko>0&&c.ko<8.99?1:0,.16);c.o.rotation.set(c.e===1?-.32-Math.sin(T_*22)*.07:0,c.a,Math.PI*c.giro);c.o.position.y+=c.giro*1.25*c.o.scale.x+Math.sin(c.giro*Math.PI)*1.3;c.o.legs.forEach((l,i)=>l.rotation.z=Math.sin((c.w||0)*2+i*2)*.22)}
 for(const f of fish){const q=(T_+f.t)%2.6;f.position.y=f.y0+(q<.5?Math.sin(q/.5*Math.PI)*.6:0);f.rotation.z=1.4+(q<.5?Math.sin(q*30)*.6:0)}
 for(const g of gulls){const o=g.o;if(!g.fly){o.w.forEach((w,i)=>{w.rotation.set(0,i?-1.42:1.42,0);w.position.set(i?-.11:.11,.07,.14);w.scale.set(w.d*.55,1,.5)});o.rotation.x=(T_+g.t)%4<.5?.5:0;if(S.mode==='run'&&Math.hypot(o.position.x-p.x,o.position.z-p.z)<7)volar(g)}else if((g.w0-=dt)<0){o.w.forEach(w=>{w.rotation.y=0;w.position.set(0,.06,0);w.scale.set(w.d,1,1)});g.vy=Math.max(g.vy-dt*.9,1.6);o.position.x+=g.vx*dt;o.position.y+=g.vy*dt;o.position.z+=g.vz*dt;o.rotation.set(-.12,Math.atan2(g.vx,g.vz),0);const f=Math.sin(T_*13+g.t)*.75;o.w[0].rotation.z=f;o.w[1].rotation.z=-f;o.visible=o.position.z<60}}
 {const g=camp.flag.geometry.attributes.position;for(let i=0;i<g.count;i++)g.setZ(i,Math.sin(g.getX(i)*2.4-T_*7)*.16*g.getX(i)*.6);g.needsUpdate=true}
 if(S.casa){for(const c of CASA){const g=casaP[c.k];if(g.scale.x<1)g.scale.setScalar(Math.min(1,g.scale.x+dt*1.8))}casaP.haz.rotation.y=T_*.5}camp.visible=!S.casa&&FY===null;
 S.flash=Math.max(0,(S.flash||0)-dt*5);skU.fl.value=S.flash*1.6;S.osc=mix(S.osc||0,S.enBarco&&S.mode==='run'?1:0,clamp(raw*4));hemi.intensity=(A0.hi+S.flash*4)*(1-.72*S.osc);sun.intensity=A0.si*(1-.6*S.osc);fill.intensity=A0.fi*(1-.7*S.osc);lamp.intensity=Math.max(A0.lamp||0,70*S.osc);
 /* cámara */
 const g0=gy(p.x,p.z),py=plats.length&&p.h>.05&&S.mode==='run'?S.cy??g0:S.cy=g0;let tx,ty,tz,lx,ly,lz,e;const w=innerWidth>innerHeight;
 if(S.mode==='menu'||S.mode==='load'){tx=(w?.9:.3)+Math.sin(T_*.15)*.4;ty=py+1.62;tz=p.z+(w?5.3:5.9);lx=w?.75:0;ly=py+(w?1.35:1);lz=p.z;e=1-Math.exp(-dt*4)}
 else if(S.mode==='casa'){const b=gy(0,20);tx=Math.sin(T_*.12)*3+(w?3:1);ty=b+(w?6:8.5);tz=w?43:57;lx=w?1:0;ly=b+(w?-4.5:-1.5);lz=16;e=1-Math.exp(-dt*3)}
 else if(FY!==null){tx=p.x*.94;ty=FY+13.5*(w?.82:1);tz=p.z+(w?7.5:8.6);lx=p.x*.96;ly=FY+.6;lz=p.z-1.6;e=1-Math.exp(-dt*7)}
 else{S.ret=mix(S.ret||0,p.vz>1.5||p.z>0&&S.launched?1:p.vz<-1.5?0:S.ret||0,1-Math.exp(-dt*2.2));const r=S.ret,z=S.slow>0?.72:1;tx=p.x*.93;ty=py+mix(5.8,7,r)*z+S.osc*2.4;tz=p.z+mix(9.6,16,r)*z-S.osc*3.5;lx=p.x*.96;ly=py+mix(1.4,3.2,r);lz=p.z-mix(9,4,r);e=1-Math.exp(-dt*7)}
 cam.position.x=mix(cam.position.x,tx,e);cam.position.y=mix(cam.position.y,Math.max(ty,gy(tx,tz)+1.6,S.mode==='run'&&S.pre===1||S.mode==='menu'?-99:sU.L.value+2.5),e);cam.position.z=mix(cam.position.z,tz,e);look.x=mix(look.x,lx,e);look.y=mix(look.y,ly,e);look.z=mix(look.z,lz,e);
 if(S.corte){S.corte=0;cam.position.set(tx,Math.max(ty,gy(tx,tz)+1.6),tz);look.set(lx,ly,lz)}
 const near=S.mode==='run'&&S.launched?ss(110,10,p.z-wz):0;S.shake=Math.max(0,(S.shake||0)-dt*1.2);const sh=calm?0:(near*.13+S.shake*.5);cam.lookAt(look);if(FY!==null&&S.bod)cam.rotation.z+=calm?0:S.bod.rol;if(sh){cam.position.x+=(Math.random()*2-1)*sh*.5;cam.position.y+=(Math.random()*2-1)*sh*.5;cam.rotation.z+=(Math.random()*2-1)*sh*.02}
 sky.position.copy(cam.position);sun.target.position.set(p.x,py,p.z-8);sun.position.copy(sun.target.position).addScaledVector(sunDir,80);
 if(lamp.intensity){lamp.position.set(p.x+Math.sin(p.a)*.3,py+p.h+2.1,p.z+Math.cos(p.a)*.3);lamp.target.position.set(p.x+Math.sin(p.a)*12,py+.2,p.z+Math.cos(p.a)*12)}farol.intensity=FY!==null?34:0;if(FY!==null)farol.position.set(p.x,FY+3.1,p.z+.3);
 if(AC){const mod=S.mode==='run'?S.launched&&!S.brk?2:1:0;musica(mod,near);const n=AC.currentTime,run=S.mode==='run',g=(k,v)=>au[k]?.g.setTargetAtTime(v,n,.25),fin=!!S.brk,ll=S.marea==='tormenta';g('olas',fin?.75:run?.1+.16*ss(-60,10,p.z):.3);g('ruge',run&&(S.launched||S.pre===1)&&!fin?.12+1.7*ss(240,8,p.z-wz):0);au.ruge?.f.setTargetAtTime(350+near*2600,n,.2);g('viento',(ll?.55:.3)*(S.casa?.4:1));g('aullido',ll?.5:PL().ice?.38:S.marea==='noche'?.12:0);g('lluvia',ll&&!S.casa?.55:0);g('hondo',run&&(S.caught||FY!==null)?S.caught?1:.45:0);if(run&&S.launched&&!S.endT){S.hb=(S.hb||0)-dt;if(S.hb<=0){S.hb=mix(.95,.36,near);tone(58,0,.16,.4);tone(50,.14,.16,.3)}}}
 ren.render(scene,cam)}
const FON=[land,sea,wave,foam,sky,...cliffM];ren.setClearColor(0x03080a,1);
function loop(n){requestAnimationFrame(loop);const raw=(n-last)/1000;last=n;if(document.hidden||S.paused||S.mode==='load')return;
 if(raw<.2){slow=raw>.03?slow+1:Math.max(0,slow-1);if(save.aj.cal!=='auto')slow=0;if(slow>50&&PR>.8){PR=Math.max(.8,PR*.8);ren.setPixelRatio(PR);size();slow=0}else if(slow>50&&sun.castShadow&&PR<=.8){sun.castShadow=false;slow=0}}
 frame(clamp(raw,.001,.12))}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.mode==='run'&&!S.endT)pause(true);else if(AC)document.hidden?AC.suspend():!S.paused&&AC.resume()});
const BJ={LV,TIPOS,LEY,get riv(){return riv},get plats(){return plats},get cajas(){return cajas},prepararLadron,get agua(){return agua},vestir,ROPA,RANGOS,REG,shop,ola,S,p,inp,save,frame,step,start,menu,cam,ren,scene,me,rig,ITEMS,PLAYAS,ENC,get items(){return items},get wz(){return wz},set wz(v){wz=v},get crabs(){return crabs},get au(){return au},get AC(){return AC},musica,remar,restack,usar,finish,peligros,walls:()=>walls,setLang:traducir,ajustes,calidad,gy,CASA,TOOLS,UPS,MAREAS,PASOS};
traducir(save.aj.leng||detectar());calidad(1);
{const TI=['El mar vuelve siempre. Vos, si te apurás.','Lo más valioso está lejos de la playa.','Con el remo das vuelta a los cangrejos.','Cuanto más peso, más lento corrés.','Si las gaviotas se van, corré.','El salvavidas se usa solo.'];$('carga').lastElementChild.textContent=t(TI[Math.random()*TI.length|0])}
let cg=8;const cgT=setInterval(()=>{cg+=(92-cg)*.12;$('carga').querySelector('u').style.width=cg+'%'},180);
cargarPersona().then(async()=>{rig.cuerpo=null;me.traverse(o=>{if(o.isSkinnedMesh&&/body/.test(o.material.name))rig.cuerpo=o.material});await vestir();menu();clearInterval(cgT);$('carga').querySelector('u').style.width='100%';setTimeout(()=>{$('carga').style.opacity=0;setTimeout(()=>$('carga').remove(),520)},250);$('play').disabled=false;window.BJ=BJ;last=performance.now();requestAnimationFrame(loop)}).catch(e=>{clearInterval(cgT);$('carga').lastElementChild.textContent=t('No cargó. Tocá para reintentar');$('carga').onclick=()=>location.reload();console.error(e)});
