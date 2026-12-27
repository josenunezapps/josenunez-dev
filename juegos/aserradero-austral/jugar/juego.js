import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js';
import * as SU from 'three/addons/utils/SkeletonUtils.js';
import {MT,tex,vestir} from './materiales.js';

const $=i=>document.getElementById(i), R=Math.random, PI=Math.PI, clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const fmt=n=>{n=Math.floor(n);if(n<1e4)return n.toLocaleString('es-AR');for(const[d,s]of[[1e9,'MM'],[1e6,'M'],[1e3,'K']])if(n>=d)return(n/d).toFixed(n/d<100?1:0).replace('.',',')+s};

/* ---------- Datos del juego: cambiá estos números para ajustar el balance ---------- */
// Cada región tiene 3 maderas y 1 cristal. val = precio sin procesar; procesado vale x REF
// f: forma del árbol (a, b, c frondosos; d conífera; e sin hojas), ch: tinte de hojas, cb: tinte de corteza, sn: nieve, em: brasas
const KV=[5,9,16,26], KH=[1,2.6,6,5], REF=2.2;
const ST=[
 {name:'Bosque de Lengas',m:1,hp:1,open:0,sky:'#a9b7b4',sun:'#ffe6bf',si:3.3,k:[{f:'a',ui:'#6f9a4a',ch:'#d9e6a8',b:[1,.94,.86]},{f:'b',ui:'#e0a83a',b:[2.1,2.0,1.85]},{f:'c',ui:'#c2452c',ch:'#ff5a2e',b:[1.25,.72,.55]}],gem:'#4fc3dd',n:['Lenga','Ñire','Notro','Celestita']},
 {name:'Pinar del Beagle',m:6,hp:4,open:7000,sky:'#9fb0b3',sun:'#ffeccd',si:3.0,k:[{f:'d',ui:'#4d7a4a',ch:'#c4d6a6',b:[1.15,.82,.66]},{f:'d',ui:'#7da3b5',ch:'#a9d6ee',b:[1.1,1.1,1.15]},{f:'c',ui:'#e39ab4',ch:'#ffc6dc',h:'oak',b:[1.5,.86,.8]}],gem:'#46c878',n:['Pino','Pino azul','Cerezo','Esmeralda']},
 {name:'Glaciar Nevado',m:36,hp:16,open:60000,sky:'#c9d6df',sun:'#fff3e2',si:2.7,k:[{f:'d',ui:'#5c7f78',ch:'#b4cdbf',sn:.8,b:[.8,.72,.68]},{f:'d',ui:'#a9bcc6',ch:'#cfe4ee',sn:.95,b:[1.5,1.55,1.65]},{f:'e',ui:'#dfeaf2',cb:'#e8f0f6',sn:.9,b:[2.3,2.4,2.55]}],gem:'#e86aa0',n:['Abeto','Abeto plateado','Árbol escarchado','Rubí rosa']},
 {name:'Tierra del Volcán',m:210,hp:64,open:500000,sky:'#8f7d76',sun:'#ffc48f',si:2.8,k:[{f:'e',ui:'#4a3a38',cb:'#3a302e',em:1,b:[.34,.3,.3]},{f:'d',ui:'#b5743a',ch:'#ff9a4a',b:[1.1,.62,.4]},{f:'b',ui:'#d8542c',ch:'#ff6a3c',b:[1.5,1.1,.95]}],gem:'#f0b52e',n:['Carbonizado','Ciprés seco','Coihue rojo','Topacio']}];
const UPS=[
 {g:'maq',k:'dmg',n:'Potencia de sierra',max:30,c:40,q:1.42,f:l=>2.4*1.27**l,s:v=>v.toFixed(1).replace('.',',')},
 {g:'maq',k:'rad',n:'Radio de sierra',max:10,c:80,q:1.9,f:l=>1.35+.16*l,s:v=>v.toFixed(1).replace('.',',')+' m'},
 {g:'maq',k:'vac',n:'Alcance de aspiradora',max:10,c:60,q:1.85,f:l=>3.6+.5*l,s:v=>v.toFixed(1).replace('.',',')+' m'},
 {g:'maq',k:'dri',n:'Potencia de taladro',max:25,c:70,q:1.45,f:l=>2*1.3**l,s:v=>v.toFixed(1).replace('.',',')},
 {g:'maq',k:'spd',n:'Motor',max:12,c:60,q:1.7,f:l=>7+.55*l,s:v=>Math.round(v*4)+' km/h'},
 {g:'maq',k:'ima',n:'Recolector automático',max:6,c:450,q:2.4,f:l=>l?1.5+.45*l:0,s:v=>v?'junta a '+v.toFixed(1).replace('.',',')+' m':'apagado'},
 {g:'yo',k:'cap',n:'Fuerza para cargar',max:30,c:30,q:1.38,f:l=>12+4*l,s:v=>v+' piezas'},
 {g:'yo',k:'run',n:'Velocidad a pie',max:10,c:45,q:1.75,f:l=>6.4+.45*l,s:v=>v.toFixed(1).replace('.',',')+' m/s'},
 {g:'con',k:'mil',n:'Velocidad de la sierra de mesa',max:20,c:50,q:1.5,f:l=>1.6+.9*l,s:v=>v.toFixed(1).replace('.',',')+' por segundo'},
 {g:'con',k:'sto',n:'Espacio de la sierra de mesa',max:12,c:50,q:1.6,f:l=>40+20*l,s:v=>v+' piezas'},
 {g:'ayu',k:'hel',n:'Contratar ayudantes',max:4,c:350,q:4,f:l=>l,s:v=>v+(v===1?' ayudante':' ayudantes')},
 {g:'ayu',k:'hca',n:'Carga de ayudantes',max:20,c:90,q:1.5,f:l=>6+3*l,s:v=>v+' piezas'},
 {g:'ayu',k:'hsp',n:'Velocidad de ayudantes',max:12,c:90,q:1.6,f:l=>3.4+.4*l,s:v=>v.toFixed(1).replace('.',',')+' m/s'}];
const GR={maq:'Máquina',yo:'Leñador',con:'Sierra de mesa',ayu:'Ayudantes'};
const areaCost=i=>Math.round(9*1.27**(i-1))*10, LIMPIO=.9; // precio del área i; con el 90 % talado se abre gratis
const MIS=[['Subite a la máquina y talá 5 árboles','cut',5,30],['Aspirá 10 troncos','suck',10,30],['Volvé a la base y vendé 10 troncos','sold',10,50],['Pasá troncos por la sierra y vendé 10 tablas','ref',10,80],['Subí la potencia de sierra a nivel 3','dmg',2,80],['Rompé 2 cristales con el taladro','gem',2,120],['Abrí el área 2 del bosque','areas',1,150],
 ['Contratá un ayudante','hel',1,200],['Vendé 300 tablas','ref',300,800],['Abrí 5 áreas del bosque','areas',5,1200],['Llegá al Pinar del Beagle','stages',2,2500],['Talá 600 árboles','cut',600,5000],['Contratá 3 ayudantes','hel',3,8000],['Vendé 2.000 tablas','ref',2000,15000],['Llegá al Glaciar Nevado','stages',3,25000],['Rompé 60 cristales','gem',60,60000],['Llegá a la Tierra del Volcán','stages',4,200000],['Talá 5.000 árboles','cut',5000,900000]];

/* ---------- Partida guardada ---------- */
const KEY='aserradero-austral-2', Z4=()=>[0,0,0,0];
const freshD=()=>({n:1,ap:0,cut:{},gr:[],st:Z4(),inq:Z4(),out:Z4(),cash:[0,0],esp:[Z4(),Z4()]});
const fresh=()=>({money:0,lv:Object.fromEntries(UPS.map(u=>[u.k,0])),stage:0,stages:1,np:0,d:ST.map(freshD),cut:0,suck:0,sold:0,ref:0,gem:0,mis:0,mute:false,t:Date.now(),ped:null,pn:0});
let S=fresh();
function load(d){try{d=d&&d.lv&&d.d?d:JSON.parse(localStorage.getItem(KEY)||'null')}catch{d=null}if(d&&d.lv&&d.d){const f=fresh();S={...f,...d,lv:{...f.lv,...d.lv}};S.d=S.d.map(q=>{if(q.ar){q.n=q.ar.length;q.ap=0;delete q.ar}return{...freshD(),...q}})}}
function stash(){W().gr=logs.map(l=>[l.k,Math.round(l.x*10)/10,Math.round(l.z*10)/10])}
function save(){S.t=Date.now();stash();const c=carry.reduce((a,i)=>(a[i.r?1:0][i.k]++,a),[Z4(),Z4()]),x=JSON.parse(JSON.stringify(S));c[0].forEach((n,k)=>x.d[S.stage].st[k]+=n);c[1].forEach((n,k)=>x.d[S.stage].out[k]+=n);try{localStorage.setItem(KEY,JSON.stringify(x))}catch{}return x}
const val=k=>UPS.find(u=>u.k===k).f(S.lv[k]), ucost=u=>Math.round(u.c*u.q**S.lv[u.k]), W=()=>S.d[S.stage], Zs=()=>ST[S.stage], sum=a=>a.reduce((x,y)=>x+y,0);
const price=(k,r)=>KV[k]*Zs().m*(r?REF:1),
 kcol=(k,r,c)=>k===3?c.set(Zs().gem).multiplyScalar(r?1.35:1):(k=Zs().k[k].b,r?c.setRGB(.55+k[0]*.45,.5+k[1]*.5,.45+k[2]*.5):c.setRGB(...k));
let carry=[], mode='base', tool=0;

/* ---------- Escena ---------- */
const ren=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
ren.shadowMap.enabled=true;ren.shadowMap.autoUpdate=false;ren.shadowMap.needsUpdate=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.06;
const scene=new T.Scene();scene.background=new T.Color('#9fb2b8');scene.fog=new T.Fog('#9fb2b8',30,78);
const cam=new T.PerspectiveCamera(38,1,.5,260);
const sun=new T.DirectionalLight('#ffe9c6',3.3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-21,right:21,top:25,bottom:-20,near:5,far:90});sun.shadow.bias=-.0005;sun.shadow.normalBias=.04;sun.shadow.radius=2.2;scene.add(sun,sun.target);
const COL=new T.Color(),D=new T.Object3D(),HID=new T.Matrix4().makeScale(0,0,0),V=new T.Vector3(),V2=new T.Vector3(),Q=new T.Quaternion(),Q2=new T.Quaternion(),UP=new T.Vector3(0,1,0);
const inst=(g,m,n,par=scene)=>{const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.castShadow=o.receiveShadow=true;o.instanceMatrix.setUsage(T.DynamicDrawUsage);par.add(o);return o};
const own=o=>{o.userData.own=false;return o};
const basic=(o)=>new T.MeshStandardMaterial(o);
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
let G={}; // modelos cargados
const node=n=>G.obj[n];
const model=(n,x=0,y=0,z=0,ry=0,par,c)=>{const o=node(n).clone();o.position.set(x,y,z);o.rotation.y=ry;o.traverse(m=>{if(m.isMesh){own(m);if(c&&m.material===MT.pintura)m.material=paintOf(c)}});par?.add(o);return o};
const pcache={},paintOf=c=>pcache[c]??=(()=>{const m=MT.pintura.clone();m.color.set(c);return m})();
// repite un modelo muchas veces con una sola llamada de dibujo por material
function many(n,cnt,par,c){const ms=[];node(n).traverse(m=>{if(m.isMesh){const i=own(inst(m.geometry,c&&m.material===MT.pintura?paintOf(c):m.material,cnt,par));ms.push(i)}});return{set(i,M){ms.forEach(m=>m.setMatrixAt(i,M))},end(k){ms.forEach(m=>{m.count=k;m.instanceMatrix.needsUpdate=true})}}}

const NOISE=(()=>{const n=32,k=8,N=n*k,g=Array.from({length:n*n},R),d=new Uint8Array(N*N*4),at=(x,y)=>g[(y%n)*n+x%n];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=x/k|0,j=y/k|0;let u=x/k-i,v=y/k-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const c=(at(i,j)*(1-u)+at(i+1,j)*u)*(1-v)+(at(i,j+1)*(1-u)+at(i+1,j+1)*u)*v,q=(y*N+x)*4;d[q]=d[q+1]=d[q+2]=c*255;d[q+3]=255}const t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
const UT={uT:{value:0},uP:{value:new T.Vector3(0,0,-30)}};
/* suelo: mezcla dos superficies fotográficas según una máscara, sin que se note la repetición */
function groundMat(a,b,ta,tb,mask,W0,H0,cx,cz,rep){const m=basic({color:'#fff',roughness:1,metalness:0,envMapIntensity:.55});const U={tA:{value:a==='nieve'?tex('piedra.jpg'):tex(a+'.jpg')},tB:{value:tex(b+'.jpg')},nA:{value:tex((a==='nieve'?'nieve':a)+'_n.jpg',false)},nB:{value:tex(b+'_n.jpg',false)},tM:{value:mask},cA:{value:new T.Vector4(...ta)},cB:{value:new T.Vector4(...tb)},box:{value:new T.Vector4(cx,cz,W0,H0)}};
 m.customProgramCacheKey=()=>'suelo'+!!rep;m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uT:UT.uT,tN:{value:NOISE}});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform sampler2D tA,tB,nA,nB,tM;uniform vec4 cA,cB,box;uniform float uT;float gH;uniform sampler2D tN;float vn(vec2 p){return texture2D(tN,p/32.).r;}').replace('#include <map_fragment>',`vec2 w=vW.xz;vec2 mu=(w-box.xy)/box.zw+.5;${rep?'mu.y=fract(mu.y);':''}vec4 mk=texture2D(tM,vec2(mu.x,1.-mu.y));${rep?'if(mu.x<0.||mu.x>1.)':'if(mu.x<0.||mu.x>1.||mu.y<0.||mu.y>1.)'}mk=vec4(0.,1.,0.,1.);
   vec3 a=mix(texture2D(tA,w/4.6).rgb,texture2D(tA,w.yx/11.3+.37).rgb,.45),b=mix(texture2D(tB,w/3.9).rgb,texture2D(tB,w.yx/9.1+.21).rgb,.4);float big=texture2D(tA,w/47.).g*.5+.78;
   gH=smoothstep(.36,.64,mk.r+(vn(w*1.1)-.5)*.5+(vn(w*.35)-.5)*.35+(dot(b,vec3(.33))-dot(a,vec3(.33)))*.5);a=mix(a*cA.rgb,vec3(.86,.9,.95)*(.75+.5*a.g),cA.a);b=mix(b*cB.rgb,vec3(.8,.84,.9)*(.6+.7*b.g),cB.a);diffuseColor.rgb*=mix(a*big,b,gH)*mk.g;vec2 cl=w*.055+vec2(uT*.035,uT*.012);diffuseColor.rgb*=mix(1.06,.72,smoothstep(.5,.72,vn(cl)*.68+vn(cl*2.7)*.32));`)
  .replace('#include <normal_fragment_maps>','vec3 gn=mix(texture2D(nA,vW.xz/4.6).xyz,texture2D(nB,vW.xz/3.9).xyz,gH)*2.-1.;normal=normalize((viewMatrix*vec4(normalize(vec3(gn.x*.9,gn.z,-gn.y*.9)),0.)).xyz);')};return m}
function groundMask(W0,H0,cx,cz,fn){const t=canv(1024,1024,g=>{g.fillStyle='#00ff00';g.fillRect(0,0,1024,1024);const X=x=>((x-cx)/W0+.5)*1024,Y=z=>((z-cz)/H0+.5)*1024,k=1024/W0;
  const blob=(x,z,r,v)=>{const q=g.createRadialGradient(X(x),Y(z),0,X(x),Y(z),r*k);q.addColorStop(0,`rgba(${v*255|0},255,0,.55)`);q.addColorStop(1,`rgba(${v*255|0},255,0,0)`);g.fillStyle=q;g.fillRect(X(x)-r*k,Y(z)-r*k,2*r*k,2*r*k)};
  const dark=(x,z,w,h,a)=>{g.save();g.globalCompositeOperation='multiply';g.filter='blur(9px)';g.fillStyle=`rgb(255,${(1-a)*255|0},0)`;g.fillRect(X(x-w/2),Y(z-h/2),w*k,h*k);g.restore()};
  const rut=(pts,w,a)=>{g.save();g.globalCompositeOperation='multiply';g.strokeStyle=`rgb(255,${(1-a)*255|0},0)`;g.lineWidth=w*k;g.lineCap='round';g.filter='blur(2px)';g.beginPath();pts.forEach(([x,z],i)=>i?g.lineTo(X(x),Y(z)):g.moveTo(X(x),Y(z)));g.stroke();g.restore()};fn(blob,dark,rut)});t.colorSpace=T.NoColorSpace;t.flipY=true;t.userData.tmp=1;return t}
const GR0=[['pasto','tierra',[.92,.95,.85,0],[1.02,.98,.94,0]],['hojarasca','sendero',[.8,.86,.78,0],[1.05,1,.95,0]],['nieve','sendero',[1,1,1,1],[1,1,1,.45]],['lava','tierra',[.62,.56,.56,0],[.5,.44,.43,0]]], GF0=[['pasto','hojarasca',[.86,.92,.78,0],[.9,.84,.78,0]],['hojarasca','sendero',[.74,.82,.74,0],[1,.96,.9,0]],GR0[2],GR0[3]];

/* carteles pintados con aerosol en el piso */
const FN='"Barlow Condensed","Arial Narrow",sans-serif';
function pad(par,x,z,w,h,color){const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
 const m=new T.Mesh(new T.PlaneGeometry(w,h).rotateX(-PI/2),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}));m.position.set(x,.045,z);m.renderOrder=1;par.add(m);let last='';
 return{m,x,z,w,h,draw(a,b,p=0){const k=a+b+p.toFixed(2);if(k===last)return;last=k;const g=c.getContext('2d'),W=c.width,H=c.height;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.beginPath();g.roundRect(14,14,W-28,H-28,30);g.fillStyle='rgba(18,14,9,.42)';g.fill();if(p>0){g.save();g.clip();g.fillStyle='rgba(88,170,74,.62)';g.fillRect(0,H*(1-p),W,H);g.restore()}
  g.lineWidth=13;g.strokeStyle='#eceadf';g.stroke();g.fillStyle=color;g.fillRect(40,H-40,W-80,9);g.fillStyle='#f3f1e8';g.textAlign='center';g.textBaseline='middle';
  const tx=(s,y,z)=>{do{g.font=`700 ${z}px ${FN}`;z-=4}while(g.measureText(s).width>W-76);g.fillText(s,W/2,y)};if(b){tx(a,H*.33,84);tx(b,H*.64,118)}else tx(a,H*.48,104);
  g.globalCompositeOperation='destination-out';for(let i=0;i<260;i++){g.fillStyle=`rgba(0,0,0,${R()*.55})`;g.beginPath();g.arc(R()*W,R()*H,.6+R()*2.6,0,7);g.fill()}t.needsUpdate=true}}}

/* ---------- Árboles: hojas con viento, nieve y transparencia cuando tapan al jugador ---------- */
function treeMat(o,leaf,snow=0,ember=0){const m=basic({vertexColors:true,roughness:leaf?.72:.95,envMapIntensity:leaf?.7:.6,...o});if(leaf){m.side=T.DoubleSide;m.alphaTest=.38;m.alphaToCoverage=true}
 m.customProgramCacheKey=()=>'arbol'+[leaf,snow,ember];m.onBeforeCompile=s=>{Object.assign(s.uniforms,UT);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;varying vec3 vN2;varying vec3 vL;').replace('#include <begin_vertex>',`vec3 transformed=vec3(position);vL=position;\n#ifdef USE_INSTANCING\nvN2=normalize(mat3(instanceMatrix)*normal);vec3 o0=instanceMatrix[3].xyz;float sw=position.y*position.y*.0013;transformed.x+=sin(uT*1.3+o0.x*.6+o0.z*.4)*sw${leaf?'+sin(uT*4.1+position.x*3.+position.z*2.+o0.x)*.022':''};transformed.z+=cos(uT*1.1+o0.z*.7)*sw;\n#else\nvN2=normal;\n#endif`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uP;uniform float uT;varying vec3 vN2;varying vec3 vL;').replace('#include <clipping_planes_fragment>',`vec3 mv=-vViewPosition;if(-mv.z<-uP.z-1.2){vec2 pp=uP.xy*(mv.z/uP.z);float fd=smoothstep(2.1,3.7,length((mv.xy-pp)*vec2(1.,.8)));float dn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(fd<dn*.92+.04)discard;}`)
  .replace('#include <color_fragment>','#include <color_fragment>\n'+(snow?`float sn=smoothstep(${leaf?'-.1,.55':'.0,.7'},vN2.y+(diffuseColor.g-.25)*.9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.68,.74,.83),sn*${snow.toFixed(2)});`:''));
  if(ember)s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','float gr=texture2D(map,vMapUv).g;totalEmissiveRadiance+=vec3(1.,.2,.025)*smoothstep(.2,.03,gr)*smoothstep(3.4,.1,vL.y)*(1.7+.5*sin(uT*2.+vL.y*4.));');
  if(leaf)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*.13;\n#include <opaque_fragment>')};
 return m}
const barkMat=(n,c,snow,ember)=>treeMat({map:tex('c_'+n+'.jpg'),normalMap:tex('c_'+n+'_n.jpg',false),color:c},false,snow,ember), leafMat=(n,c,snow)=>treeMat({map:tex('h_'+n+'.webp'),color:c},true,snow);
const FORMA={a:['ash','oak'],b:['aspen','birch'],c:['oak','willow'],d:['pine','pine'],e:[null,'willow']};
// cristales de cuarzo sobre roca
function crysGeo(){const a=[];for(let i=0;i<13;i++){const q=i*2.4,r=i?.18+R()*.42:0,h=(i?.5+R()*.95:1.75),w=.07+R()*.11+(i?0:.07),b=new T.CylinderGeometry(w*.92,w,h,6,1).toNonIndexed(),t=new T.ConeGeometry(w*.92,w*2.3,6).toNonIndexed();b.translate(0,h/2,0);t.translate(0,h+w*1.15,0);const g=mergeGeometries([b,t]);g.rotateX(Math.sin(q)*r*1.1+(R()-.5)*.2);g.rotateZ(-Math.cos(q)*r*1.1+(R()-.5)*.2);g.translate(Math.cos(q)*r,.12,Math.sin(q)*r);a.push(g)}const g=mergeGeometries(a);g.computeVertexNormals();const n=g.attributes.position.count,c=new Float32Array(n*3);for(let i=0;i<n;i++){const v=.45+Math.min(.75,g.attributes.position.getY(i)*.55);c.set([v,v,v],i*3)}g.setAttribute('color',new T.BufferAttribute(c,3));return g}
const gemOf=c=>basic({color:c,vertexColors:true,roughness:.06,metalness:.05,envMapIntensity:2.4,emissive:c,emissiveIntensity:.16,flatShading:false});

/* ---------- Astillas, polvo y humo ---------- */
const CN=240,chip=inst(new T.BoxGeometry(.13,.035,.07),basic({roughness:.9}),CN),cs=[];chip.castShadow=false;let ci=0;for(let i=0;i<CN;i++){cs.push({t:0});chip.setMatrixAt(i,HID);chip.setColorAt(i,COL.set('#fff'))}
const PN=170,pp=[],pg=new T.BufferGeometry(),pa={position:3,siz:1,alp:1,col:3};for(const k in pa)pg.setAttribute(k,new T.BufferAttribute(new Float32Array(PN*pa[k]),pa[k]));for(let i=0;i<PN;i++)pp.push({t:0});let pi0=0;
const smokeT=canv(128,128,g=>{for(let i=0;i<70;i++){const a=R()*6.3,r=R()*34,s=14+R()*20,x=64+Math.cos(a)*r,y=64+Math.sin(a)*r,q=g.createRadialGradient(x,y,0,x,y,s);q.addColorStop(0,'rgba(255,255,255,.10)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)}});
const puffs=new T.Points(pg,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{m:{value:smokeT},h:{value:800}},vertexShader:'attribute float siz,alp;attribute vec3 col;varying float a;varying vec3 c;uniform float h;void main(){a=alp;c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=siz*h/-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform sampler2D m;varying float a;varying vec3 c;void main(){float t=texture2D(m,gl_PointCoord).a;gl_FragColor=vec4(c,t*a);\n#include <colorspace_fragment>\n}'}));puffs.frustumCulled=false;puffs.renderOrder=3;scene.add(puffs);
function puff(x,y,z,n,c,s=1,vy=.6,life=1.3,al=.75,sp=1){COL.set(c);for(let i=0;i<n;i++){const p=pp[pi0],q=R()*6.3,v=R()*sp;Object.assign(p,{x:x+Math.cos(q)*.2,y,z:z+Math.sin(q)*.2,vx:Math.cos(q)*v,vz:Math.sin(q)*v,vy:vy*(.5+R()),l:life*(.7+R()*.6),s:s*(.7+R()*.6),al});p.t=p.l;const k=.85+R()*.25;pg.attributes.col.setXYZ(pi0,COL.r*k,COL.g*k,COL.b*k);pi0=(pi0+1)%PN}pg.attributes.col.needsUpdate=true}
function burst(x,y,z,n,cols,p=4,sz=1,g=14){if(g<0){puff(x,y,z,n,cols[1]&&R()<.7?cols[1]:cols[0],sz*.9,.7,1.4,.42);return}for(let k=0;k<n;k++){const c=cs[ci],q=R()*6.3,v=p*(.3+R());Object.assign(c,{x,y,z,vx:Math.cos(q)*v,vz:Math.sin(q)*v,vy:p*(.4+R()),t:.6+R()*.7,s:sz*(.5+R()*.9),r:R()*6,g});chip.setColorAt(ci,COL.set(cols[k%cols.length]).multiplyScalar(.7+R()*.5));ci=(ci+1)%CN}chip.instanceColor.needsUpdate=true}
function stepFx(dt){for(let i=0;i<CN;i++){const c=cs[i];if(c.t<=0)continue;c.t-=dt;if(c.t<=0){chip.setMatrixAt(i,HID);continue}c.vy-=c.g*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;if(c.y<.04){c.y=.04;c.vx*=.5;c.vz*=.5;c.vy=0}D.position.set(c.x,c.y,c.z);D.rotation.set(c.y>.05?c.r+c.t*13:0,c.r,c.y>.05?c.t*9:0);D.scale.setScalar(c.s*Math.min(1,c.t*3));D.updateMatrix();chip.setMatrixAt(i,D.matrix)}chip.instanceMatrix.needsUpdate=true;
 const A=pg.attributes;for(let i=0;i<PN;i++){const p=pp[i];if(p.t<=0){A.alp.setX(i,0);continue}p.t-=dt;const u=1-Math.max(0,p.t)/p.l;p.vx*=1-dt*1.6;p.vz*=1-dt*1.6;p.x+=(p.vx+.35)*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;A.position.setXYZ(i,p.x,p.y,p.z);A.siz.setX(i,p.s*(.7+u*2.1));A.alp.setX(i,p.al*Math.min(1,u*7)*(1-u))}for(const k of['position','siz','alp'])A[k].needsUpdate=true}

/* ---------- Pilas de troncos, tablas y cristales ---------- */
const cylG=(r,l)=>{const g=new T.CylinderGeometry(r,r*1.04,l,13,3);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),k=1+.045*Math.sin(a*3+1)+.03*Math.sin(a*5+p.getY(i)*3);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals();g.rotateZ(PI/2);return g};
const logG=cylG(.27,1.5), plankG=new T.BoxGeometry(1.5,.13,.4), gemG=(()=>{const b=new T.CylinderGeometry(.13,.15,.42,6).toNonIndexed(),t=new T.ConeGeometry(.13,.26,6).toNonIndexed();t.translate(0,.34,0);const g=mergeGeometries([b,t]);g.computeVertexNormals();g.rotateZ(1.3);return g})();
{const u=plankG.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getY(i)*.3+.1,u.getX(i)*1.1)}
const cutM=basic({map:tex('corte.jpg'),roughness:.85}),logMs=[basic({map:tex('c_oak.jpg'),normalMap:tex('c_oak_n.jpg',false),roughness:.95}),cutM,cutM],plankM=basic({map:tex('madera.jpg'),normalMap:tex('madera_n.jpg',false),roughness:.8}),gemMat=basic({roughness:.07,envMapIntensity:2.2,metalness:.05}),billM=basic({map:tex('billete.jpg'),roughness:.85});
class Pile{constructor(n,par){this.m=[inst(logG,logMs,n,par),inst(plankG,plankM,n,par),inst(gemG,gemMat,n,par)];for(const m of this.m){own(m);m.setColorAt(0,COL.set('#fff'));m.count=0}this.n=n}
 begin(){this.c=[0,0,0]}put(k,r,x,y,z,ry=0,rx=0,s=1){const g=k===3?2:r?1:0,m=this.m[g],i=this.c[g];if(i>=this.n)return;this.c[g]++;D.position.set(x,y,z);D.rotation.set(rx,ry,0);D.scale.setScalar(s);D.updateMatrix();m.setMatrixAt(i,D.matrix);const v=.86+((i*37)%17)/60;m.setColorAt(i,kcol(k,r,COL).multiplyScalar(v))}
 end(){this.m.forEach((m,g)=>{m.count=this.c[g];m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true})}}
const spread=(a,max)=>{const t=sum(a),q=Math.max(1,t/max),l=[];a.forEach((n,k)=>{for(let i=0;i<Math.ceil(n/q);i++)l.push(k)});return l};
const bill=(n,par)=>{const m=own(inst(new T.BoxGeometry(.95,.15,.46),billM,n,par));m.count=0;return m};

/* ---------- Personas ---------- */
const PM={};function skin(pre,name){const k=pre+name;if(PM[k])return PM[k];if(name==='opacity')return PM[k]=basic({map:tex('l_opacity.webp'),transparent:true,roughness:.2,depthWrite:false});const m=basic({map:tex(`${pre}_${name}.jpg`),roughness:name==='head'?.6:name==='helmet'?.35:.88,envMapIntensity:.8});if(name==='body')m.normalMap=tex(`${pre}_body_n.jpg`,false);return PM[k]=m}
const PS=.0134;
function person(gl,pre){const g=new T.Group(),o=SU.clone(G[gl]);o.traverse(m=>{if(m.isMesh||m.isSkinnedMesh){const f=q=>skin(pre,q.name);m.material=Array.isArray(m.material)?m.material.map(f):f(m.material);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;if(m.material.transparent)m.castShadow=false}});o.scale.setScalar(PS);g.add(o);
 const mx=new T.AnimationMixer(o),act={};for(const c of G.clips){const a=act[c.name]=mx.clipAction(c);a.play();a.setEffectiveWeight(c.name==='quieto'?1:0)}const b={};o.traverse(q=>{if(q.isBone)b[q.name]=q});return{g,o,mx,act,b,w:{quieto:1,caminar:0,correr:0,sentado:0},h:0,sit:false}}
const wq=new T.Quaternion(),wp1=new T.Vector3(),wp2=new T.Vector3(),wp3=new T.Vector3();
function reach(p,s,tx,ty,tz,w){const u=p.b[`Bip01_${s}_UpperArm`],f=p.b[`Bip01_${s}_Forearm`],h=p.b[`Bip01_${s}_Hand`];if(!u)return;wp3.set(tx,ty,tz).applyMatrix4(p.g.matrixWorld);for(let i=0;i<4;i++)for(const b of[f,u]){b.getWorldPosition(wp1);h.getWorldPosition(wp2);wp2.sub(wp1).normalize();V2.copy(wp3).sub(wp1).normalize();Q.setFromUnitVectors(wp2,V2);if(w<1)Q.slerp(Q2.identity(),1-w);b.getWorldQuaternion(wq);b.parent.getWorldQuaternion(Q2);b.quaternion.copy(Q2.invert().multiply(Q.multiply(wq)));b.updateWorldMatrix(false,true)}}
function animP(p,v,hold,dt){const T1=p.sit?'sentado':v<.35?'quieto':v<2.6?'caminar':'correr';let s=0;for(const k in p.w){p.w[k]+=((k===T1?1:0)-p.w[k])*Math.min(1,dt*9);s+=p.w[k]}for(const k in p.w)p.act[k].setEffectiveWeight(p.w[k]/s);p.act.caminar.timeScale=clamp(v/1.35,.6,2.2);p.act.correr.timeScale=clamp(v/3.9,.7,2.3);p.mx.update(dt);p.h+=((hold?1:0)-p.h)*Math.min(1,dt*12);if(p.h>.03){p.g.updateWorldMatrix(true,true);reach(p,'L',.27,1.32,.6,p.h);reach(p,'R',-.27,1.32,.6,p.h)}}
function drawTower(p,list,x,z,a,lag){p.begin();const n=list.length,m=Math.min(n,54),q=n/Math.max(1,m),fx=Math.sin(a),fz=Math.cos(a);for(let i=0;i<m;i++){const it=list[Math.min(n-1,Math.floor(i*q))],y=i/3|0,st=it.r?.145:it.k===3?.32:.47,h=1.6+y*st,b=(y*st/5)**1.5,d=.55+(i%3)*(it.r?.42:.54)-(y%2&&!it.r?.1:0);p.put(it.k,it.r,x+fx*d+lag.x*b,h,z+fz*d+lag.z*b,a+((i*13)%7-3)*.012)}p.end()}

/* ---------- Camiones ---------- */
function truckMesh(c){const g=new T.Group(),m=model('camion',0,0,0,PI/2,g,c);g.w=[];for(const s of[-1,1])for(const z of[3.6,-2.45,-3.65]){const w=model('rueda_c',s*.95,.56,z,0,m);g.w.push(w)}return g}

/* ---------- Base ---------- */
const base=new T.Group(),bosque=new T.Group();scene.add(base,bosque);let baseDyn=null;
const COLL=[{x:0,z:-11.6,w:10.4,h:3.8},{x:-8.6,z:-1.2,w:5.2,h:2.2},{x:-13.5,z:-11.5,w:5.2,h:4.4},{x:13.5,z:-11,w:6.8,h:5},{x:17,z:4.3,w:3.2,h:3.8}];
const PROPS=[['palets',-17,-6,1.4],['tambores',17.2,-6.6,.4],['tocon_hacha',-10.2,-8.4,.5],['farol',-17.6,8,PI/2],['pila',14.5,7.4,.12],['pila',-1.4,4.2,1.45]];for(const[n,x,z]of PROPS)COLL.push({x,z,w:n==='pila'?(x<0?1.3:3.5):n==='palets'?1.5:n==='tambores'?1.4:.7,h:n==='pila'?(x<0?3.5:1.3):n==='palets'?1.4:n==='tambores'?1.4:.7});
const PD={};
function clear(g){for(const c of[...g.children]){g.remove(c);c.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.userData.own===false)return;o.geometry?.dispose();const m=o.material;if(m?.map?.isCanvasTexture)m.map.dispose()})}}
const plane=(W0,H0,cx,cz,m,par)=>{const o=new T.Mesh(new T.PlaneGeometry(W0,H0).rotateX(-PI/2),m);o.position.set(cx,0,cz);o.receiveShadow=true;par.add(o);return o};
// matas de pasto y helechos: dos planos cruzados
function cards(par,n,file,w,h,c,place,k=4){const a=[];if(k>4)for(let i=0;i<7;i++){const g=new T.PlaneGeometry(.24,1,1,4),p=g.attributes.position,N=g.attributes.normal;for(let j=0;j<p.count;j++){const u=p.getY(j)+.5;p.setXYZ(j,p.getX(j)*w,.05+Math.sin(u*2.1)*.42*h,u*.8*w);N.setXYZ(j,0,1,0)}g.rotateY(i*.9+(i%2)*.2);g.scale(1,.8+(i%3)*.18,1);a.push(g)}else for(let i=0;i<k;i++){const g=new T.PlaneGeometry(w,h,1,1);g.translate(0,h/2-.03,0);g.translate(0,-.07,.03);g.rotateX(.55);g.rotateY(i*PI*2/k);const N=g.attributes.normal;for(let j=0;j<N.count;j++)N.setXYZ(j,0,1,0);a.push(g)}const g=mergeGeometries(a),cc=new Float32Array(g.attributes.position.count*3);for(let i=0;i<cc.length;i++)cc[i]=.45+.55*Math.min(1,g.attributes.position.getY(i/3|0)/h*1.4);g.setAttribute('color',new T.BufferAttribute(cc,3));
 const m=treeMat({map:tex(file),color:c},true);m.alphaTest=.3;m.color.multiplyScalar(k>4?1.5:1.75);const o=inst(g,m,n,par);o.castShadow=false;let q=0;for(let i=0;i<n;i++){const p=place();if(!p)continue;D.position.set(p[0],0,p[1]);D.rotation.set(0,R()*6.3,0);D.scale.setScalar(.7+R()*.75);D.updateMatrix();o.setMatrixAt(q,D.matrix);o.setColorAt(q++,COL.setScalar(.85+R()*.5))}o.count=q;return o}
function rocks(par,list){for(let k=0;k<3;k++){const l=list.filter((_,i)=>i%3===k),m=many('roca'+k,l.length,par);l.forEach(([x,z,r],i)=>{D.position.set(x,-r*.12,z);D.rotation.set(0,R()*6,0);D.scale.set(r,r*(.8+R()*.4),r);D.updateMatrix();m.set(i,D.matrix)});m.end(l.length)}}
const treeSet=()=>Zs().k.map((k,i)=>k.m??=(()=>{const[lf,bk]=FORMA[k.f];return[barkMat(bk,k.cb||'#ffffff',k.sn||0,k.em),k.f==='e'?null:leafMat(k.h||lf,k.ch||'#ffffff',k.sn||0)]})());
// árboles quietos de fondo
function backdrop(par,n,place){const ms=treeSet(),out=[];[0,1].forEach(k=>{const f=Zs().k[k].f,q=k?Math.round(n*.3):n,ls=[];for(let i=0;i<q;i++){const[x,z]=place();D.position.set(x,0,z);D.rotation.set(0,i*2.4,0);D.scale.setScalar(1+((i*7)%10)/18);D.updateMatrix();ls.push([x,z,D.matrix.clone(),.8+((i*3)%7)/25])}const m=[[G.tree[f+'_c'],ms[k][0]],[G.tree[f+'_h'],ms[k][1]]].filter(e=>e[0]&&e[1]).map(([g,mt])=>{const o=own(inst(g,mt,q,par));o.castShadow=false;return o});out.push({ls,m})});return out}
function packB(bd,L){const w=(cam.aspect<1?12:26)*zoom;for(const{ls,m}of bd){let q=0;for(const e of ls){const[x,z1,M,c]=e;let z=z1;if(L){z=z1+L*Math.round((look.z-12-z1)/L);M.elements[14]=z}const dx=Math.abs(x-look.x),dz=z-look.z;if(running&&(dx>w+(dz<0?-dz*.3:0)||dz>14*zoom||dz<-32*zoom))continue;for(const o of m){o.setMatrixAt(q,M);o.setColorAt(q,COL.setScalar(c))}q++}for(const o of m){o.count=q;o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true}}}
const GRC=['#d6e0a8','#b9bf86','#e8eef4','#7a6450'];
function buildBase(){clear(base);const s=S.stage,[a,b,ca,cb]=GR0[s];
 const mk0=groundMask(64,56,0,-2,(blob,dark,rut)=>{for(let i=0;i<150;i++)blob(R()*36-18,R()*25-13,2.6+R()*2.6,1);for(let i=0;i<70;i++)blob(R()*66-33,13.9+(R()-.5)*2.4,2.4,1);for(let i=0;i<14;i++)blob(R()*34-17,R()*22-12,1.5+R(),0);
  for(const z of[12.75,13.15,14.7,15.1]){const p=[];for(let x=-33;x<=33;x+=3)p.push([x,z+Math.sin(x*.4+z)*.12]);rut(p,.34,.3)}rut([[13.5,-8],[12.5,-6],[8,-6.5],[2,-9.5]],.4,.12);dark(0,-11.6,10.6,4,.4);dark(-8.6,-1.2,5.6,2,.45);dark(-13.5,-11.5,5,4.2,.5);dark(13.5,-11,6.8,5.2,.4);dark(17,4.3,3.2,3.8,.45)});
 plane(64,56,0,-2,groundMat(a,b,ca,cb,mk0,64,56,0,-2),base);const far=plane(260,260,0,0,groundMat(a,b,ca,cb,mk0,64,56,0,-2),base);far.position.y=-.05;
 model('acopio',0,0,-11.6,0,base);model('cabana',-13.5,0,-11.5,.0,base);model('oficina',17,0,4.3,-PI/2,base);model('galpon',13.5,0,-11,0,base,'#8c2f22');model('mesa',-8.6,0,-1.2,0,base,'#2d5f8f');
 const sb=model('sierra',-7.55,1.2,-1.2,0,base,'#d98a12');sb.scale.setScalar(.6);sb.rotation.set(PI/2,0,0);
 const board=(x,z,r)=>{model('cartel',x,-.1,z,0,base);const t=canv(512,480,(g,w,h)=>{g.clearRect(0,0,w,h);g.textBaseline='middle';g.font=`600 46px ${FN}`;g.fillStyle='#e9e4d4';g.fillText(r?'Tablas':'Troncos',34,46);for(let k=0;k<4;k++){const y=128+k*92;g.fillStyle=Zs().k[k]?.ui||Zs().gem;g.beginPath();g.arc(58,y,22,0,7);g.fill();g.font=`600 54px ${FN}`;g.fillStyle='#d6d0be';g.fillText(Zs().n[k].split(' ')[0],98,y);g.textAlign='right';g.fillStyle='#fff';g.font=`700 66px ${FN}`;g.fillText('$'+fmt(price(k,r)),w-28,y);g.textAlign='left'}});
  const m=new T.Mesh(new T.PlaneGeometry(2.75,2.5),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,color:'#e6e6e6'}));m.position.set(x,2.05,z+.07);base.add(m)};board(14.6,9.6,false);board(-15.6,9.6,true);
 const rk=[];for(let i=0;i<22;i++){const q=R()<.5?-1:1;rk.push([q*(20.5+R()*4),R()*34-20,.5+R()*1.1])}for(let i=0;i<16;i++)rk.push([R()*46-23,-16.6-R()*3,.6+R()*1.3]);rocks(base,rk);
 for(const[n,x,z,a]of PROPS)model(n,x,0,z,a,base);
 const fc=[];for(let k=-9;k<=9;k++){const x=k*2.1;if(Math.abs(x-8)>4.2&&Math.abs(x+9.6)>4.2)fc.push([x,10.95]);fc.push([x,17.4])}const fm=many('cerca',fc.length,base);fc.forEach(([x,z],i)=>{D.position.set(x,0,z);D.rotation.set(0,0,0);D.scale.setScalar(1);D.updateMatrix();fm.set(i,D.matrix)});fm.end(fc.length);
 const out=()=>{const x=R()*52-26,z=R()*38-20;for(const c of COLL)if(Math.abs(x-c.x)<c.w/2+.4&&Math.abs(z-c.z)<c.h/2+.4)return null;return Math.abs(x)<17.6&&z>-9.2&&z<10.4||Math.abs(z-14)<2.4?null:[x,z]};if(s!==3||1)cards(base,s===2?25:s===3?160:480,'mata.webp',.8,.42,GRC[s],out);if(s<2)cards(base,90,'helecho.webp',1,.95,s?'#9fb27a':'#d8e8b0',()=>{const p=out();return p&&(Math.abs(p[0])>19||p[1]<-14)?p:null},5);
 base.bd=backdrop(base,64,()=>R()<.5?[R()*80-40,-20.5-R()*15]:[(R()<.5?-1:1)*(23.5+R()*14),R()*46-24]);
 const p=(k,x,z,w,h,c,a,b)=>{PD[k]=pad(base,x,z,w,h,c);PD[k].draw(a,b||'')},O='#d9a13a',B1='#5f9fd0',G1='#6fbf5a',V1='#c9c4b4',R1='#d0563a';
 p('st',0,-7.4,7,3.4,O,'Troncos');p('in',-4.1,-1.2,3.4,3.6,B1,'Procesar');p('out',-13.4,-1.2,3.8,3.6,B1,'Tablas');p('s0',8,8.4,4.4,3.4,G1,'Vender','Troncos');p('s1',-9.6,8.4,4.4,3.4,G1,'Vender','Tablas');
 p('c0',3.6,8.4,2.6,2.8,G1,'Caja');p('c1',-5.2,8.4,2.6,2.8,G1,'Caja');p('go',7.6,-6.6,4.2,3.4,O,'Ir al','Bosque');p('maq',13.5,-5.6,4.4,3,V1,'Mejorar','Máquina');p('yo',-13.5,-6.6,4.2,3,V1,'Mejorar','Leñador');p('con',-8.6,2.7,4,2.8,V1,'Mejorar','Sierra');p('ayu',12.4,3.4,4,3.2,V1,'Contratar','Ayudantes');p('nw',-15.6,4.6,4,3.4,R1,'Nueva','región');
 const mk=(c,x)=>{const g=truckMesh(c);g.position.set(x,0,13.9);base.add(g);return{g,x,p:new Pile(60,g),load:[],away:0}};
 baseDyn={sb,pst:new Pile(260,base),pin:new Pile(110,base),pout:new Pile(110,base),b:[bill(70,base),bill(70,base)],pe:[new Pile(90,base),new Pile(90,base)],ek:['',''],tr:[mk('#8c1f16',9),mk('#23502f',-8.6)],hp:[],helpers:[],conv:0,key:''};
 for(let i=0;i<4;i++){const o=person(i%2?'obrero2':'obrero1',i%2?'o2':'o1');base.add(o.g);const pl=new Pile(40,base);baseDyn.helpers.push({o,pl,x:12-i*1.5,z:1,a:PI,c:[],st:0,t:0,lag:{x:0,z:0}});o.g.visible=false}}

/* ---------- Jugador ---------- */
let me;const meP=new Pile(80,scene),flyP=new Pile(160,scene),lag={x:0,z:0};
const A={x:3,z:1,a:PI,v:0}, B={x:0,z:3,a:PI,v:0,cut:false}, cur=()=>mode==='base'?A:B;

/* ---------- Máquina forestal con tres herramientas ---------- */
const mac=new T.Group(),mb=new T.Group(),wheels=[],tools=[new T.Group(),new T.Group(),new T.Group()];let arm;scene.add(mac);mac.add(mb);tools.forEach(t=>mac.add(t));
const tank=new T.Group(),tankP=new Pile(28,tank);let tankN=-1;
// los troncos aspirados se ven en la caja de atrás
function drawTank(n){n=Math.min(20,Math.ceil(n/3));if(n===tankN)return;tankN=n;tankP.begin();for(let i=0;i<n;i++)tankP.put(trip[Math.floor(i*trip.length/n)]??0,0,((i*7)%5-2)*.03,2.34+(i/4|0)*.4,-2.38+(i%4)*.29,(i%3-1)*.12,0,.86);tankP.end()}
function buildMac(){const c='#eaa41a';model('maquina',0,0,0,0,mb,c);for(const s of[-1,1]){for(const[n,x,y,z]of[['rueda_d',.95,.66,1.2],['rueda_t',1.02,.92,-1.3]]){const w=model(n,s*x,y,z,0,mac);wheels.push(w)}}
 mac.add(tank);tools[0].add(model('sierra',0,0,0,0,null,c));model('aspiradora',0,0,0,0,tools[1],c);model('taladro',0,0,0,0,tools[2],c);arm=model('soporte',0,.92,2.7,0,mac,c)}
let spin=0;function placeTool(dt){const r=val('rad'),on=tool===0?B.cut?34:18:tool===2?B.cut?24:9:6;spin+=on*dt;tools.forEach((t,i)=>t.visible=i===tool&&mode!=='base'||i===0&&mode==='base');const off=TO(),t0=tools[0];t0.position.set(0,.98,off);t0.scale.set(r/1.05,1,r/1.05);t0.children[0].rotation.y=spin;arm.visible=tool===0||mode==='base';arm.position.z=off-.35;tools[1].position.set(0,.98,2.75);tools[1].scale.setScalar(1+Math.sin(time*47)*.004);tools[2].position.set(0,.98,2.8);tools[2].children[0].rotation.z=spin}
const TO=()=>tool===0?3+val('rad')*.55:4.2;

/* ---------- Bosque: un corredor que avanza siempre en la misma dirección ---------- */
const AW=22,AH=20,LZ0=80; // ancho y largo de cada área; largo del decorado que se repite
const isOpen=i=>i>=0&&i<W().n, areaAt=(x,z)=>Math.abs(x)<AW/2?Math.floor(-z/AH):-1, acost=i=>areaCost(i)*Zs().m, aNow=()=>clamp(Math.floor(-B.z/AH),0,W().n-1);
let F=null;const TRN=420,CAPT=260;
const trackT=canv(64,96,(g,w,h)=>{g.clearRect(0,0,w,h);for(let y=4;y<h;y+=16){g.strokeStyle='rgba(28,18,10,.8)';g.lineWidth=6;g.beginPath();g.moveTo(8,y+8);g.lineTo(w/2,y);g.lineTo(w-8,y+8);g.stroke()}const q=g.createLinearGradient(0,0,w,0);q.addColorStop(0,'rgba(28,18,10,0)');q.addColorStop(.25,'rgba(28,18,10,.55)');q.addColorStop(.75,'rgba(28,18,10,.55)');q.addColorStop(1,'rgba(28,18,10,0)');g.fillStyle=q;g.fillRect(0,0,w,h)});
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// cada área sale siempre igual (misma semilla); lo talado queda anotado en la partida y no vuelve a crecer
const genC=new Map();
function gen(i){const key=S.stage+':'+i;if(genC.has(key))return genC.get(key);const r=rng(S.stage*7919+i*131+17),l=[],d=Math.min(1,i/9);
 for(let a=0;a<6;a++)for(let c=0;c<7;c++){const x=-9.3+c*3.1+(a%2?.5:-.5)+r()*.9-.45,z=-i*AH-1.6-a*3.2-r()*.8,q=r(),e=r(),s=.86+r()*.32,ry=r()*6.3,tc=.8+r()*.4;if(Math.abs(x)>9.9||Math.hypot(x,z+(i+1)*AH-2.6)<3.7||(i===0&&Math.hypot(x,z)<4.5))continue;
  const p2=.04+.4*d,p1=.15+.32*d;let k=q<p2?2:q<p2+p1?1:0;if(e<.05)k=3;l.push({x,z,k,ar:i,s,ry,c:tc})}
 if(i===0){l[l.length-7].k=3;l[Math.floor(l.length*.4)].k=3}genC.set(key,l);if(genC.size>40)genC.delete(genC.keys().next().value);return l}
const cutOf=i=>W().cut[i]||'';
function avance(i){const g=gen(i),c=cutOf(i);let n=0,t=0;g.forEach((q,j)=>{if(q.k<3){t++;if(c[j]==='1')n++}});return t?n/t:1}
function markCut(t){const g=gen(t.ar),c=cutOf(t.ar).padEnd(g.length,'0');W().cut[t.ar]=c.slice(0,t.id)+'1'+c.slice(t.id+1);const a=avance(t.ar);
 if(a>=1&&t.k<3){const b=Math.round(acost(t.ar+1)*.35);earn(b);floatT('Área despejada +$'+fmt(b),B.x,4.5,B.z);snd('win')}
 if(t.ar===W().n-1&&a>=LIMPIO)openArea('Camino despejado: área '+(W().n+1));else drawGate()}
function openArea(m){W().n++;W().ap=0;F.win=null;windowAreas();snd('win');say(m);const z=-(W().n-1)*AH;for(let i=0;i<9;i++)puff(-9+i*2.2,.4,z,2,DU(),1.6,.6,1.5,.5,1.2);save()}
// decorado que se repite: se corre junto con la cámara
function wrap(ms){for(const m of ms){const n=m.count,z=new Float32Array(n);for(let i=0;i<n;i++)z[i]=m.instanceMatrix.array[i*16+14];F.wr.push([m,z])}}
function stepWrap(){for(const[m,z]of F.wr){const a=m.instanceMatrix.array;for(let i=0;i<z.length;i++)a[i*16+14]=z[i]+LZ0*Math.round((look.z-12-z[i])/LZ0);m.instanceMatrix.needsUpdate=true}}
function buildForest(){clear(bosque);const Z=Zs(),s=S.stage,[a,b,ca,cb]=GF0[s];const o=F={tr:[],tm:[],wr:[],dirty:true,win:null};
 const mk0=groundMask(92,LZ0,0,-LZ0/2,(blob0,dark,rut)=>{const blob=(x,z,r,v)=>{for(const q of[-LZ0,0,LZ0])if(z+q>-LZ0-r&&z+q<r)blob0(x,z+q,r,v)};for(let i=0;i<200;i++)blob(R()*92-46,-R()*LZ0,2+R()*4,1);for(let i=0;i<60;i++)blob(R()*92-46,-R()*LZ0,2+R()*3,0);for(let i=0;i<34;i++)blob(Math.sin(i/34*PI*2)*1.6+R()*2-1,-i/34*LZ0,2.6,1);for(const q of[-1,1]){const p=[];for(let z=4;z>=-LZ0-4;z-=2)p.push([q+Math.sin(z/LZ0*PI*2)*-1.6,z]);rut(p,.5,.2)}});
 const gm=groundMat(a,b,ca,cb,mk0,92,LZ0,0,-LZ0/2,true);o.gr=plane(230,230,0,0,gm,bosque);
 const ms=treeSet();for(let k=0;k<4;k++){if(k===3){const rg=[];node('roca0').traverse(m=>m.isMesh&&rg.push(m.geometry));o.tm.push([inst(rg[0].clone().scale(.85,.6,.85),MT.roca,CAPT,bosque),inst(crysGeo(),gemOf(Z.gem),CAPT,bosque)])}else{const f=Z.k[k].f;o.tm.push([own(inst(G.tree[f+'_c'],ms[k][0],CAPT,bosque)),ms[k][1]?own(inst(G.tree[f+'_h'],ms[k][1],CAPT,bosque)):null])}}
 o.sm=inst(new T.CylinderGeometry(.43,.56,.38,15),[logMs[0],cutM,cutM],CAPT,bosque);
 o.bd=backdrop(bosque,64,()=>[(R()<.5?-1:1)*(13.4+R()**1.4*20),-R()*LZ0]);
 const add=f=>{const n=bosque.children.length;f();wrap(bosque.children.slice(n).filter(m=>m.isInstancedMesh))};
 add(()=>{const rk=[];for(let i=0;i<46;i++)rk.push(R()<.55?[(R()<.5?-1:1)*(12.2+R()*3),-R()*LZ0,.4+R()*1]:[R()*20-10,-R()*LZ0,.14+R()*.2]);rocks(bosque,rk)});
 const any=()=>[R()*56-28,-R()*LZ0];add(()=>cards(bosque,s===2?50:s===3?200:620,'mata.webp',.8,.42,GRC[s],any));if(s<2)add(()=>cards(bosque,90,'helecho.webp',1.05,1,s?'#a3b880':'#d5e6ae',any,5));
 add(()=>{const m=basic({map:tex('ramitas.webp'),transparent:true,alphaTest:.3,roughness:1,color:s===2?'#c8ccd4':'#d8cdbb'}),g=new T.PlaneGeometry(1.9,1.9).rotateX(-PI/2),t=inst(g,m,70,bosque);t.castShadow=false;for(let i=0;i<70;i++){const[x,z]=any();D.position.set(x,.025,z);D.rotation.set(0,R()*6,0);D.scale.setScalar(.6+R()*.8);D.updateMatrix();t.setMatrixAt(i,D.matrix)}});
 o.fence=many('valla',220,bosque);
 o.track=inst(new T.PlaneGeometry(.52,.8).rotateX(-PI/2),new T.MeshBasicMaterial({map:trackT,transparent:true,opacity:.26,depthWrite:false}),TRN,bosque);o.track.castShadow=o.track.receiveShadow=false;own(o.track);for(let i=0;i<TRN;i++)o.track.setMatrixAt(i,HID);o.ti=0;o.tx=1e9;
 o.pad=pad(bosque,0,0,5.6,3.6,'#d0563a')}
const drawGate=()=>{const n=W().n,c=acost(n);F.pad.m.position.z=F.pad.z=-n*AH+2.6;F.pad.draw('Abrir área '+(n+1),'$'+fmt(c-W().ap),W().ap/c)};
// solo existen las áreas cercanas a la máquina
function windowAreas(){const i=aNow(),o=F;if(o.win===i)return;o.win=i;o.tr=[];for(let a=Math.max(0,i-2);a<=i+2;a++){const c=cutOf(a);gen(a).forEach((g,id)=>{const t={...g,id,hp:KH[g.k]*Zs().hp*1.05**a,st:c[id]==='1'?2:0,t:9,dx:0,dz:1,sh:0,m:new T.Matrix4(),sm:0};o.tr.push(t);setTree(t)})}
 const l=[],n=W().n,z0=-Math.max(0,i-2)*AH,z1=-(i+3)*AH;for(let z=Math.min(8.5,z0+8.5);z>z1;z-=2){l.push([-AW/2,z-1,1],[AW/2,z-1,1])}if(i<3)for(let k=0;k<11;k++)l.push([-10+k*2,8.5,0]);for(let k=0;k<11;k++)l.push([-10+k*2,-n*AH,0]);
 l.slice(0,220).forEach(([x,z,h],q)=>{D.position.set(x,0,z);D.rotation.set(0,h?PI/2:0,0);D.scale.setScalar(1);D.updateMatrix();o.fence.set(q,D.matrix)});o.fence.end(Math.min(220,l.length));o.dirty=true;drawGate()}
const areas=()=>{F.win=null;windowAreas()};
function setTree(t){const o=F,s=t.s;D.position.set(t.x,0,t.z);D.rotation.set(0,t.ry,0);let on=1;
 if(t.st===0){if(t.sh>0){D.rotation.z=Math.sin(t.sh*60)*.012;D.rotation.x=Math.cos(t.sh*47)*.012}D.scale.setScalar(s)}
 else if(t.st===1){if(t.k===3||t.t>.95)on=0;else{const k=Math.min(1,t.t/.85);D.quaternion.setFromAxisAngle(V.set(t.dz,0,-t.dx),k**2.4*1.52).multiply(Q.setFromAxisAngle(UP,t.ry));D.scale.setScalar(s)}}
 else on=0;
 t.on=on;if(on){D.updateMatrix();t.m.copy(D.matrix)}t.sm=t.k!==3&&t.st>0?1:0;o.dirty=true}
// solo se dibuja lo que entra en cámara
let packX=1e9,packZ=1e9;function pack(){const o=F;if(mode==='base'){if(Math.hypot(look.x-packX,look.z-packZ)>1.5){packX=look.x;packZ=look.z;packB(base.bd)}return}if(!o.dirty&&Math.hypot(look.x-packX,look.z-packZ)<1)return;const mv=Math.hypot(look.x-packX,look.z-packZ)>=1;o.dirty=false;if(mv){packX=look.x;packZ=look.z;packB(o.bd,LZ0);stepWrap();o.gr.position.z=Math.round(look.z)}
 const w=(cam.aspect<1?15:30)*zoom,c=[0,0,0,0];let q=0;for(const t of o.tr){const dx=Math.abs(t.x-look.x),dz=t.z-look.z;if(dx>w+(dz<0?-dz*.25:0)||dz>14*zoom||dz<-31*zoom)continue;if(t.sm){D.position.set(t.x,.16,t.z);D.rotation.set(0,t.ry,0);D.scale.setScalar(t.s);D.updateMatrix();o.sm.setMatrixAt(q++,D.matrix)}if(!t.on)continue;const i=c[t.k]++;COL.setScalar(t.c*(isOpen(t.ar)?1.1:.6));for(const m of o.tm[t.k])if(m){m.setMatrixAt(i,t.m);m.setColorAt(i,COL)}}
 o.tm.forEach((l,k)=>l.forEach(m=>{if(m){m.count=c[k];m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}));o.sm.count=q;o.sm.instanceMatrix.needsUpdate=true}

/* ---------- Ambiente: hojas que caen, nieve y ceniza ---------- */
const AN=110,air=inst(new T.PlaneGeometry(.17,.12),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.9}),AN),aps=[];air.castShadow=false;for(let i=0;i<AN;i++)aps.push({x:R()*36-18,y:R()*13,z:R()*40-20,p:R()*6,s:.6+R()*.8,k:R()});let airS=-1;
function stepAir(dt){const s=S.stage;if(airS!==s){airS=s;const c=[['#c98a2b','#b5442a','#8a9a3c'],['#e8a9bd','#7d6a3a','#c7a05a'],['#ffffff','#f2f7fc','#ffffff'],['#2e2a29','#5a4f4b','#ff7a2a']][s];aps.forEach((p,i)=>air.setColorAt(i,COL.set(c[i%3])));air.instanceColor.needsUpdate=true;air.material.emissive.set(s===2?'#8b95a3':s===3?'#1a0f0a':'#000')}
 air.count=s===2?AN:s===3?40:mode==='base'?5:12;const v=s===2?1.5:s===3?.5:.95;for(let i=0;i<air.count;i++){const p=aps[i];p.p+=dt*(1.5+p.k*2);p.y-=v*dt*(.6+p.k*.7);p.x+=(.55+Math.sin(p.p)*.8)*dt;p.z+=Math.cos(p.p*.8)*.6*dt;if(p.y<0){p.y=11+R()*3}let dx=p.x-look.x,dz=p.z-look.z;if(dx>18)p.x-=36;if(dx<-18)p.x+=36;if(dz>20)p.z-=40;if(dz<-20)p.z+=40;D.position.set(p.x,p.y,p.z);D.rotation.set(p.p,p.p*.7,p.p*.4);D.scale.setScalar(p.s*(s===2?.42:s===3?.5:1));D.updateMatrix();air.setMatrixAt(i,D.matrix)}air.instanceMatrix.needsUpdate=true}
/* luz del día: mañana, mediodía y tarde dorada */
const SK=[new T.Color(),new T.Color(),new T.Color()];function stepSun(){const c=(time/300)%1,g=.5-.5*Math.cos(c*PI*2),w=Math.max(0,g-.35)/.65;SK[0].set(Zs().sun);SK[1].set('#ff9d52');sun.color.copy(SK[0]).lerp(SK[1],w*.62);sun.intensity=Zs().si*(1.05-w*.2);SK[2].set(Zs().sky);SK[1].set('#c99a78');scene.fog.color.copy(SK[2]).lerp(SK[1],w*.45);scene.background.copy(scene.fog.color);return{x:19*Math.cos(c*PI*2)*.55+12+w*9,y:34-w*15}}
/* ---------- Piezas sueltas en el bosque ---------- */
let trip=[];const LN=700,grP=new Pile(LN,scene);let logs=[];
function drop(k,x,z,n,dx=0,dz=0){for(let i=0;i<n;i++){if(logs.length>=LN){S.d[S.stage].st[k]++;S.suck++;continue}logs.push({k,x:x+dx*(i+.6)*.9+(R()-.5),y:.8+R()*.8,z:z+dz*(i+.6)*.9+(R()-.5),vx:(R()-.5)*7,vy:3+R()*4,vz:(R()-.5)*7,ry:R()*6,t:0,s:0})}}
function stepLogs(dt){const VA=tool===1,im=val('ima'),of=VA?3.2:-.6,mx=B.x+Math.sin(B.a)*of,mz=B.z+Math.cos(B.a)*of,vr=VA?val('vac'):im,W0=W();grP.begin();let inv=false;
 logs=logs.filter(l=>{l.t+=dt;if(l.y>.27||l.vy>0){l.vy-=18*dt;l.x+=l.vx*dt;l.y+=l.vy*dt;l.z+=l.vz*dt;if(l.y<.27&&!l.s){l.y=.27;l.vy=l.vy<-3?-l.vy*.32:0;l.vx*=.45;l.vz*=.45}}
  const dx=mx-l.x,dz=mz-l.z,d=Math.hypot(dx,dz);if((VA||im)&&l.t>(VA?.2:.9)&&d<vr){const f=(9+16*(1-d/vr))*dt/(d||1);l.x+=dx*Math.min(1,f);l.z+=dz*Math.min(1,f);l.ry+=dt*14;l.s=1;if(d<1.6)l.y+=(1-l.y)*dt*10;if(d<(VA?.75:1.1)){trip.push(l.k);W0.st[l.k]++;S.suck++;snd('pop');inv=true;return false}}else l.s=0;
  // las ruedas empujan los troncos
  const bx=l.x-B.x,bz=l.z-B.z,b=Math.hypot(bx,bz);if(b<1.5&&!VA&&!im){l.x+=bx/b*(1.5-b);l.z+=bz/b*(1.5-b);l.ry+=dt*3}
  if(Math.abs(l.z-look.z+8)<36)grP.put(l.k,0,l.x,l.y,l.z,l.ry,l.k===3?l.ry:0,1);return true});grP.end();
 drawTank(trip.length);if(tool===1&&R()<dt*30){const a=B.a+(R()-.5)*1.3,r=vr*(.5+R()*.4);burst(mx+Math.sin(a)*r*.6,.5,mz+Math.cos(a)*r*.6,1,[DU()],.6,.45,-1)}}

/* ---------- Movimiento ---------- */
const joy={x:0,y:0,on:false},keys={};
const forestOK=(x,z)=>{if(z>-1&&z<7.4&&Math.abs(x)<9.8)return true;const i=areaAt(x,z);return i>=0&&isOpen(i)};
const okM=(x,z)=>[[-1,-1],[1,-1],[-1,1],[1,1]].every(([a,b])=>forestOK(x+a,z+b)||(z+b>-1.2&&z+b<=0&&forestOK(x+a,z-1.2)));
function drive(o,sp0,turn,dt,ok){let jx=joy.x,jy=joy.y;if(keys.ArrowLeft||keys.a)jx=-1;if(keys.ArrowRight||keys.d)jx=1;if(keys.ArrowUp||keys.w)jy=-1;if(keys.ArrowDown||keys.s)jy=1;const m=Math.min(1,Math.hypot(jx,jy));let sp=sp0*m;if(m>.12){let d=Math.atan2(jx,jy)-o.a;d=Math.atan2(Math.sin(d),Math.cos(d));o.a+=d*Math.min(1,dt*turn);sp*=Math.max(.25,Math.cos(d))}else sp=0;
 o.v+=(sp-o.v)*Math.min(1,dt*10);const nx=o.x+Math.sin(o.a)*o.v*dt,nz=o.z+Math.cos(o.a)*o.v*dt;if(ok(nx,nz)){o.x=nx;o.z=nz}else if(ok(nx,o.z))o.x=nx;else if(ok(o.x,nz))o.z=nz}
const okB=(x,z)=>Math.abs(x)<18.2&&z>-14&&z<10.2;
function stepMe(dt){const x0=A.x,z0=A.z;drive(A,val('run'),12,dt,okB);for(const c of COLL){const dx=A.x-c.x,dz=A.z-c.z,px=c.w/2+.55-Math.abs(dx),pz=c.h/2+.55-Math.abs(dz);if(px>0&&pz>0){if(px<pz)A.x+=Math.sign(dx)*px;else A.z+=Math.sign(dz)*pz}}
 const vx=(A.x-x0)/dt,vz=(A.z-z0)/dt;lag.x+=(-vx*.16-lag.x)*Math.min(1,dt*6);lag.z+=(-vz*.16-lag.z)*Math.min(1,dt*6);me.g.position.set(A.x,0,A.z);me.g.rotation.y=A.a;animP(me,A.v,carry.length>0,dt);drawTower(meP,carry,A.x,A.z,A.a,lag);if(A.v>4&&R()<dt*9)burst(A.x,.1,A.z,1,[DU()],.8,.5,-.5)}
let hintV=0;
function stepMac(dt){windowAreas();drive(B,val('spd')*(B.cut?.6:1),6.5,dt,okM);const fx=Math.sin(B.a),fz=Math.cos(B.a),r=tool===0?val('rad'):1,off=TO(),sx=B.x+fx*off,sz=B.z+fz*off;B.cut=false;const Z=Zs();
 const push=(t,x,z,rr)=>{const dx=t.x-x,dz=t.z-z,d=Math.hypot(dx,dz);if(d<rr&&d>.001){const a=B.x-dx/d*(rr-d),b=B.z-dz/d*(rr-d);if(okM(a,b)){B.x=a;B.z=b}}};
 for(const t of F.tr){if(t.st!==0){t.t+=dt;if(t.st===1){if(t.t>=.82&&!t.d){t.d=1;if(t.k<3){for(let q=1;q<6;q++){puff(t.x+t.dx*q,.4,t.z+t.dz*q,2,DU(),1.9,.5,1.7,.6,1.6);burst(t.x+t.dx*q,1,t.z+t.dz*q,4,[Z.k[t.k].ui,'#6b4a2c'],3.5,1.1,9)}drop(t.k,t.x,t.z,4,t.dx,t.dz);shake=.22}}if(t.t>1){t.st=2;t.t=0;t.d=0}setTree(t)}continue}
  if(t.sh>0){t.sh-=dt;setTree(t)}if(Math.abs(t.x-B.x)>9||Math.abs(t.z-B.z)>9||!isOpen(t.ar))continue;
  const d=Math.hypot(t.x-sx,t.z-sz),db=Math.hypot(t.x-B.x,t.z-B.z),ok=t.k===3?tool===2:tool===0;
  if(ok&&(d<r+.45||db<2.15)){t.hp-=val(t.k===3?'dri':'dmg')*dt;B.cut=true;t.sh=.12;if(R()<dt*26)burst(t.x-fx*.3,1,t.z-fz*.3,2,t.k===3?[Z.gem,'#fff']:['#d9b27a','#b98a52','#e6c897'],4.5);if(t.hp<=0){t.st=1;t.t=0;t.dx=fx;t.dz=fz;markCut(t);if(t.k===3){S.gem++;drop(3,t.x,t.z,4);burst(t.x,1,t.z,26,[Z.gem,'#fff'],7,1.1);puff(t.x,.5,t.z,5,'#b8b2a8',1.4,.6,1.4,.6,1.5);snd('cash')}else{S.cut++;snd('fall',.8)}setTree(t);continue}}
  push(t,B.x,B.z,t.k===3?1.5:1.75);if(d<r*.6+.2)push(t,sx,sz,r*.6+.2)}
 mac.position.set(B.x,0,B.z);mac.rotation.y=B.a;for(const w of wheels)w.rotation.x+=B.v*dt/w.position.y;mb.position.y=B.v>.5?Math.abs(Math.sin(time*17))*.05:Math.sin(time*30)*.008;
 // el leñador va sentado en la cabina
 me.sit=true;me.g.position.set(B.x-fx*.86,mb.position.y+.52,B.z-fz*.86);me.g.rotation.y=B.a;animP(me,0,false,dt);me.g.updateWorldMatrix(true,true);reach(me,'L',.17,1.2,.62,1);reach(me,'R',-.17,1.2,.62,1);
 if(R()<dt*(B.v>.5?16:5))puff(B.x+fx*.7+fz*-.36,2.9,B.z+fz*.7+fx*.36,1,B.cut?'#2f2c2a':'#6b6762',.42,1.5,1.1,.5,.3);
 if(Math.hypot(B.x-F.tx,B.z-F.tz||0)>.62){F.tx=B.x;F.tz=B.z;for(const s of[-1.02,1.02]){D.position.set(B.x+fz*s-fx*1.3,.03,B.z-fx*s-fz*1.2);D.rotation.set(0,B.a,0);D.scale.setScalar(1);D.updateMatrix();F.track.setMatrixAt(F.ti,D.matrix);F.ti=(F.ti+1)%TRN}F.track.instanceMatrix.needsUpdate=true;if(R()<.75)puff(B.x-fx*2,.25,B.z-fz*2,1,DU(),1.1,.35,1.5,.4,.7)}
 {const p=F.pad,n=W().n;if(Math.abs(B.x-p.x)<p.w/2+.4&&Math.abs(B.z-p.z)<p.h/2+.4&&B.v<4&&S.money>0){const c=acost(n);W().ap+=pay(c,c-W().ap,dt,p.x,p.z);drawGate();if(c-W().ap<.5)openArea('¡Área '+(n+1)+' abierta!')}}
 if(tool===0&&logs.length>=14&&S.suck<10&&time>hintV){hintV=time+9;say('Tocá "Aspirar" para juntar los troncos')}
 if(tool===1&&!logs.length&&S.suck>=10&&!S.sold&&time>hintV){hintV=time+9;say('Tocá "Base" para ir a vender')}}
let payT=0;function pay(c,left,dt,x,z){if(S.money<=0||left<=0)return 0;const m=Math.min(S.money,left,Math.max(c*dt/1.2,dt));S.money-=m;payT-=dt;if(payT<0){payT=.07;snd('pay');burst(x+R()*2-1,1.4,z+R()*2-1,2,['#8fa27c','#cfd8bb'],2.5)}return m}
function earn(v){S.money+=v;$('mon').classList.remove('b');void $('mon').offsetWidth;$('mon').classList.add('b')}

/* ---------- Pedidos de clientes: pagan extra por tablas de una madera puntual ---------- */
const CL=['Carpintería Olivia','Refugio del Martial','Astillero Beagle','Cabañas Le Martial','Escuela N.º 13','Mueblería Fuegia','Hostería Tolhuin'];
function newOrder(){const f=S.pn<2?0:Math.min(3,Math.floor(R()*(W().n>3?4:2.4))),k=f===3&&S.gem<4?0:f,n=Math.round((8+Math.min(60,S.pn*2.5))*(k===3?.35:k===2?.5:1)*(.8+R()*.5));S.ped={k,n,h:0,s:S.stage,c:CL[Math.floor(R()*CL.length)],p:Math.round(n*price(k,1)*1.1+20*Zs().m)}}
function order(it){const p=S.ped;if(!p||p.s!==S.stage||!it.r||it.k!==p.k)return;if(++p.h>=p.n){earn(p.p);S.pn++;floatT('+$'+fmt(p.p),A.x,4.4,A.z);say('Pedido entregado: '+p.c);snd('win');newOrder()}}
/* ---------- Trabajo en la base ---------- */
let flies=[];const fly=(k,r,x,y,z,to)=>{if(flies.length<150)flies.push({k,r,x,y,z,to,t:0,ry:R()*6})};
function stepFlies(dt){flyP.begin();flies=flies.filter(f=>{f.t+=dt/.3;if(f.t>=1)return false;const[a,b,c]=f.to(),u=f.t;flyP.put(f.k,f.r,f.x+(a-f.x)*u,f.y+(b-f.y)*u+Math.sin(u*PI)*2.2,f.z+(c-f.z)*u,f.ry+u*5);return true});flyP.end()}
const on=(k,o=A,e=0)=>{const p=PD[k];return Math.abs(o.x-p.x)<p.w/2+e&&Math.abs(o.z-p.z)<p.h/2+e};
const best=a=>{for(let k=3;k>=0;k--)if(a[k]>=1)return k;return -1};
const top=(o,n)=>()=>[o.x+Math.sin(o.a)*.9,1.4+Math.min(17,n/3)*.45,o.z+Math.cos(o.a)*.9];
// carga una pieza en el camión: recién ahí se cobra
const ESPERA=240;
function toTruck(s,it,x,y,z){const t=baseDyn.tr[s];t.load.push(it);W().cash[s]+=price(it.k,it.r);S.sold++;if(it.r)S.ref++;order(it);fly(it.k,it.r,x,y,z,()=>[t.x-2.4,2,13.9]);if(t.load.length>=48)t.away=.001}
// lo que quedó esperando en el rectángulo se carga solo cuando hay camión
let eT=0;function stepWaiting(dt){const d=W(),b=baseDyn;eT-=dt;const go=eT<=0;if(go)eT=.05;for(const s of[0,1]){const t=b.tr[s],e=d.esp[s],p=PD['s'+s];if(go&&!t.away&&t.load.length<48){const k=best(e);if(k>=0){e[k]--;toTruck(s,{k,r:s},p.x+(R()-.5)*2,1.2,p.z+1);if(Math.hypot(A.x-p.x,A.z-p.z)<9)snd('drop')}}
 const n=sum(e),key=e.join();if(b.ek[s]!==key){b.ek[s]=key;p.draw(n?(t.away?'Esperan camión':'Cargando'):'Vender',n?String(n):s?'Tablas':'Troncos');const P=b.pe[s];P.begin();spread(e,s?80:48).forEach((k,i)=>{const c=i%8,l=i/8|0;P.put(k,s,p.x+(c%2-.5)*1.56,(s?.12:.3)+l*(s?.14:.48),p.z+1.45-(c>>1)*(s?.45:.56))});P.end()}}}
// mueve piezas entre los lugares y quien esté parado encima; sirve para vos y para los ayudantes
function handle(o,c,cap,mine){const d=W(),y=1.4+Math.min(17,c.length/3)*.45,x=o.x+Math.sin(o.a)*.9,z=o.z+Math.cos(o.a)*.9,ref=c.length?c[0].r:null;
 const n=Math.max(1,Math.round(cap/26));let did=0;for(let i=0;i<n;i++){
 if((mine?on('st'):o.job==='st')&&ref!==1&&c.length<cap){const k=best(d.st);if(k>=0){d.st[k]--;c.push({k,r:0});fly(k,0,k*2-3+R(),2.5,-11,top(o,c.length));did=1}}
 else if((mine?on('out'):o.job==='out')&&ref!==0&&c.length<cap){const k=best(d.out);if(k>=0){d.out[k]--;c.push({k,r:1});fly(k,1,-13.4,1.6,-1.2,top(o,c.length));did=1}}
 else if((mine?on('in'):o.job==='in')&&ref===0&&c.length){if(sum(d.inq)<val('sto')){const it=c.pop();d.inq[it.k]++;fly(it.k,0,x,y,z,()=>[-4.6,1.5,-1.2]);did=2}}
 else for(const s of[0,1])if((mine?on('s'+s):o.job==='s'+s)&&ref===s&&c.length){const t=baseDyn.tr[s];if(!t.away&&t.load.length<48){const it=c.pop();toTruck(s,it,x,y,z);did=2}else if(sum(d.esp[s])<ESPERA){const it=c.pop();d.esp[s][it.k]++;const p=PD['s'+s];fly(it.k,it.r,x,y,z,()=>[p.x,1,p.z+1]);did=2}}}
 return did}
let wT=0,padIn='',capMsg=0;
function stepBase(dt){const d=W(),b=baseDyn;wT-=dt;if(wT<=0){wT=.045;const r=handle(A,carry,val('cap'),true);if(r)snd(r===1?'pop':'drop');if(r===1&&carry.length>=val('cap')&&time>capMsg){capMsg=time+6;say('Carga completa: '+carry.length)}else if(on('in')&&carry.length&&!carry[0].r&&sum(d.inq)>=val('sto')&&time>capMsg){capMsg=time+4;say('La sierra está llena')}else if(on('s0')&&carry[0]?.r&&time>capMsg){capMsg=time+4;say('Las tablas van al camión verde')}else if(on('s1')&&carry.length&&!carry[0].r&&time>capMsg){capMsg=time+4;say('Los troncos van al camión rojo')}}
 // sierra de mesa
 const q=best(d.inq),room=sum(d.out)<val('sto');b.sb.children.length?b.sb.rotateY(dt*(q>=0&&room?30:3)):b.sb.rotateY(dt*(q>=0&&room?30:3));if(q>=0&&room){b.conv+=dt*val('mil');while(b.conv>=1){b.conv--;const k=best(d.inq);if(k<0)break;d.inq[k]--;d.out[k]++;fly(k,1,-9.6,1.5,-1.2,()=>[-13,1.2,-1.2])}if(R()<dt*24)burst(-7.4,1.5,-1.2,1,['#e6c897','#d9b27a'],3.5,.8);if(R()<dt*7)puff(-9.7,3.6,.7-3.8,1,'#d8c6a4',.8,.5,1.8,.5,.5)}
 // plata: se cobra pasando por encima
 for(const s of[0,1]){if(on('c'+s,A,.3)&&d.cash[s]>0){const v=d.cash[s];d.cash[s]=0;earn(v);floatT('+$'+fmt(v),A.x,3.5,A.z);snd('cash');burst(PD['c'+s].x,1,8.4,18,['#8fa27c','#cfd8bb'],5,1.6)}
  const m=b.b[s],n=Math.min(70,Math.ceil(d.cash[s]/(Zs().m*14)));if(m.count!==n){m.count=n;for(let i=0;i<n;i++){D.position.set(PD['c'+s].x+((i%2)-.5)*1.05,.09+(i/8|0)*.155,8.4+((i>>1)%4-1.5)*.52);D.rotation.set(0,(i*7%5-2)*.03,0);D.scale.setScalar(1);D.updateMatrix();m.setMatrixAt(i,D.matrix)}m.instanceMatrix.needsUpdate=true}
  // camiones
  const t=b.tr[s];if(t.away){t.away+=dt;const u=t.away;if(R()<dt*9)puff(t.g.position.x-4,.4,14.4,1,DU(),1.5,.4,1.6,.45,1);t.g.w.forEach(w=>w.rotation.x+=dt*9);t.g.position.x=u<2?t.x+u*u*9:t.x-Math.max(0,(3.6-u)/1.6)**2*36;if(u>2&&t.load.length)t.load=[];if(u>=3.6){t.away=0;t.g.position.x=t.x}}
  else if(t.load.length>=12&&!on('s'+s,A,2)&&!b.helpers.some(h=>h.job==='s'+s)){t.wait=(t.wait||0)+dt;if(t.wait>6){t.wait=0;t.away=.001}}else t.wait=0;
  if(t.n!==t.load.length){t.n=t.load.length;t.p.begin();t.load.forEach((it,i)=>{const l=i%12;t.p.put(it.k,it.r,-3.95+(l%3)*1.56,(it.r?1.3:1.5)+(i/12|0)*(it.r?.14:.48),-.82+(l/3|0)*.55)});t.p.end()}}
 stepWaiting(dt);
 // pilas visibles
 const key=[...d.st,'|',...d.inq,'|',...d.out].join();if(key!==b.key){b.key=key;b.pst.begin();spread(d.st,190).forEach((k,i)=>{const c=i%24,y=(i/24)|0;b.pst.put(k,0,-3.85+(c%6)*1.54+(y%2)*.12,.55+y*.47,-10.62-(c/6|0)*.56-(y%2)*.14)});b.pst.end();
  for(const[p,a,r,x]of[[b.pin,d.inq,0,-4.1],[b.pout,d.out,1,-13.4]]){p.begin();spread(a,r?104:56).forEach((k,i)=>{const c=i%8;p.put(k,r,x+(c%2-.5)*1.56,(r?.12:.29)+(i/8|0)*(r?.14:.48),-1.2+((c>>1)-1.5)*(r?.5:.57))});p.end()}
  PD.in.draw('Procesar',sum(d.inq)+'/'+val('sto'));PD.out.draw('Tablas',sum(d.out)+'/'+val('sto'));PD.st.draw('Troncos',fmt(sum(d.st)))}
 // ayudantes
 b.helpers.forEach((h,i)=>{h.o.g.visible=i<S.lv.hel;if(i<S.lv.hel)stepHelper(h,i,dt)});
 // carteles que abren algo
 let pi='';for(const k of['maq','yo','con','ayu','go','nw'])if(on(k,A,-.3))pi=k;if(pi!==padIn&&A.v<val('run')*.55||!pi){if(pi&&pi!==padIn){if(pi==='go')goto('bosque');else if(pi!=='nw')openShop(pi)}padIn=pi}
 const nx=ST[S.stages];if(!nx)PD.nw.draw('Mapa','completo',1);else{PD.nw.draw(nx.name,'$'+fmt(nx.open-S.np),S.np/nx.open);if(on('nw')&&A.v<4){S.np+=pay(nx.open,nx.open-S.np,dt,PD.nw.x,PD.nw.z);if(nx.open-S.np<.5){S.np=0;S.stages++;snd('win');travel(S.stages-1)}}}}
function stepHelper(h,i,dt){const d=W(),cap=val('hca');h.t-=dt;if(!h.job&&h.t<=0){h.to=h.c.length?(h.c[0].r?'s1':'in'):sum(d.out)>=Math.min(cap,8)&&(i%2||sum(d.inq)>val('sto')*.6||!sum(d.st))?'out':sum(d.st)>0&&sum(d.inq)<val('sto')*.8?'st':sum(d.out)>0?'out':null;if(!h.to)h.t=.5}
 let v=0;if(h.to&&!h.job){const p=PD[h.to],gx=p.x+(i%2?.8:-.8),gz=p.z+(h.to==='st'?.5:0),rod=Math.abs(h.z+1.2)<1.85&&Math.abs(gz+1.2)<1.9&&(h.x+8.6)*(gx+8.6)<0,dx=rod?0:gx-h.x,dz=rod?1:gz-h.z,q=Math.hypot(dx,dz);if(q<.3&&!rod){h.job=h.to;h.t=0;h.e=0}else{v=val('hsp');const m=Math.min(q,v*dt);h.x+=dx/q*m;h.z+=dz/q*m;h.a+=Math.atan2(Math.sin(Math.atan2(dx,dz)-h.a),Math.cos(Math.atan2(dx,dz)-h.a))*Math.min(1,dt*10);for(const c of COLL){const X=h.x-c.x,Z=h.z-c.z,px=c.w/2+.5-Math.abs(X),pz=c.h/2+.5-Math.abs(Z);if(px>0&&pz>0){if(px<pz)h.x+=Math.sign(X)*px;else{h.z+=Math.sign(Z)*pz}}}}}
 else if(h.job&&h.t<=0){h.t=.06;const r=handle(h,h.c,cap,false);h.e=r?0:h.e+1;const take=h.job==='st'||h.job==='out';if((take&&(h.c.length>=cap||(h.e>8&&h.c.length)))||(!take&&!h.c.length)||(h.e>25&&take)){h.job=null;h.to=null;h.t=0}}
 h.lag.x+=(-Math.sin(h.a)*v*.12-h.lag.x)*dt*5;h.lag.z+=(-Math.cos(h.a)*v*.12-h.lag.z)*dt*5;h.o.g.position.set(h.x,0,h.z);h.o.g.rotation.y=h.a;animP(h.o,v,h.c.length>0,dt);drawTower(h.pl,h.c,h.x,h.z,h.a,h.lag)}

/* ---------- Cambiar de lugar ---------- */
let busy=false;const fade=f=>{if(busy)return;busy=true;endJoy();if(window.__test){f();busy=false;return}$('fade').classList.add('s');setTimeout(()=>{f();setTimeout(()=>{$('fade').classList.remove('s');busy=false},120)},240)};
function setMode(m){mode=m;document.body.classList.toggle('bq',m!=='base');warm=2.5;{const g=MIS[S.mis];if(m!=='base'&&running&&S.mis<7&&g&&/cut|suck|gem|areas/.test(g[1]))say(g[0])}base.visible=m==='base';bosque.visible=m!=='base';$('tools').hidden=m==='base';snapCam=true;meP.m.forEach(x=>x.visible=m==='base');flyP.m.forEach(x=>x.visible=m==='base');grP.m.forEach(x=>x.visible=m!=='base');
 if(m==='base'){A.x=5.4;A.z=-3.6;A.a=0;A.v=0;padIn='';me.sit=false;mac.position.set(13.5,.1,-11.2);mac.rotation.y=0;mb.position.y=0;tool=0}else{Object.assign(B,{x:0,z:W().n>1?-(W().n-1)*AH+2.6:3,a:PI,v:0});F.win=null;setTool(0);trip=[];tankN=-1;drawTank(0);areas()}placeTool(0);hud()}
function goto(m){fade(()=>{if(m==='base'){logs=logs.filter(l=>l.s?(W().st[l.k]++,false):true)}setMode(m);save()})}
function travel(i){fade(()=>{for(const c of carry)(c.r?W().out:W().st)[c.k]++;for(const h of baseDyn.helpers)for(const c of h.c)(c.r?W().out:W().st)[c.k]++;carry=[];stash();logs=[];flies=[];S.stage=i;world();setMode('base');say(Zs().name);save()})}
function world(){buildBase();buildForest();logs=(W().gr||[]).map(([k,x,z])=>({k,x,y:.27,z,vx:0,vy:0,vz:0,ry:x*7+z,t:9,s:0}));for(const m of[MT.roca])m.color.set(S.stage===2?'#dfe6ee':S.stage===3?'#5a4c4a':'#cfcac0');col.set(Zs().sky);scene.background.copy(col);scene.fog.color.copy(col)}
function setTool(t){tool=t;document.querySelectorAll('.tl').forEach(b=>b.classList.toggle('on',+b.dataset.t===t));snd('pop')}
document.querySelectorAll('.tl').forEach(b=>b.onclick=()=>setTool(+b.dataset.t));$('tb').onclick=()=>goto('base');

/* flecha guía */
const arrow=(()=>{const s=new T.Shape();s.moveTo(0,1.15);s.lineTo(-.75,.2);s.lineTo(-.28,.3);s.lineTo(-.28,-.8);s.lineTo(.28,-.8);s.lineTo(.28,.3);s.lineTo(.75,.2);const g=new T.ShapeGeometry(s);g.rotateX(-PI/2);g.rotateY(PI);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:'#ffd35a',transparent:true,opacity:.92,toneMapped:false,depthWrite:false}));m.renderOrder=2;return m})();scene.add(arrow);
function guide(){let p=null;if(mode==='base'){const d=W();if(carry.length)p=carry[0].r?PD.s1:(S.mis===2||S.lv.mil+S.ref===0&&S.mis<3)?PD.s0:sum(d.inq)<val('sto')?PD.in:PD.s0;else if(d.cash[0]>0)p=PD.c0;else if(d.cash[1]>0)p=PD.c1;else if(sum(d.out)>0)p=PD.out;else if(sum(d.st)>0)p=PD.st;else p=PD.go;if(S.lv.hel>1&&p!==PD.c0&&p!==PD.c1&&p!==PD.go)p=null}
 if(mode!=='base'){let b=1e9;for(const t of F.tr)if(t.st===0&&t.k<3&&isOpen(t.ar)){const d=Math.hypot(t.x-B.x,t.z-B.z);if(d<b){b=d;p={x:t.x,z:t.z,w:1,h:1}}}if(S.money>=acost(W().n)-W().ap)p=F.pad;else if(b<11||tool!==0)p=null}
 const o=cur();arrow.visible=!!p&&!(Math.abs(o.x-p.x)<p.w/2&&Math.abs(o.z-p.z)<p.h/2);if(arrow.visible){const a=Math.atan2(p.x-o.x,p.z-o.z),d=(mode==='base'?2.3:5.6)+Math.sin(time*7)*.25;arrow.position.set(o.x+Math.sin(a)*d,.08,o.z+Math.cos(a)*d);arrow.rotation.y=a}}

/* ---------- Sonido ---------- */
let ac,eng,engG,cutG,mg;
function initAudio(){if(ac)return;try{ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=S.mute?0:.5;mg.connect(ac.destination);eng=ac.createOscillator();eng.type='sawtooth';const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=260;engG=ac.createGain();engG.gain.value=0;eng.connect(f).connect(engG).connect(mg);eng.start();
 const b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(R()*2-1)*(.6+.4*Math.sin(i/ac.sampleRate*PI*2*70));NBf=b;const n=ac.createBufferSource();n.buffer=b;n.loop=true;const bf=ac.createBiquadFilter();bf.type='bandpass';bf.frequency.value=1900;bf.Q.value=1.2;cutG=ac.createGain();cutG.gain.value=0;n.connect(bf).connect(cutG).connect(mg);n.start();const w=ac.createBufferSource(),wb=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),wd=wb.getChannelData(0);let br=0;for(let i=0;i<wd.length;i++){br=br*.985+(R()*2-1)*.12;wd[i]=br*Math.min(1,i/9000,(wd.length-i)/9000)}w.buffer=wb;w.loop=true;windG=ac.createGain();windG.gain.value=.16;w.connect(windG).connect(mg);w.start();const vc=ac.createBufferSource();vc.buffer=b;vc.loop=true;const vf=ac.createBiquadFilter();vf.type='bandpass';vf.frequency.value=620;vf.Q.value=.7;vacG=ac.createGain();vacG.gain.value=0;vc.connect(vf).connect(vacG).connect(mg);vc.start()}catch{ac=null}}
let NBf,windG,vacG,chT=3,stT=0;
// viento, pájaros y pasos
function ambient(dt){if(!ac||S.mute)return;const t=ac.currentTime;windG.gain.setTargetAtTime((S.stage===2?.34:.17)+Math.sin(time*.4)*.05,t,.5);vacG.gain.setTargetAtTime(mode!=='base'&&tool===1?.2:0,t,.12);if(S.stage<2&&(chT-=dt)<0){chT=2+R()*6;const f=2300+R()*1900,n=2+(R()*4|0);for(let i=0;i<n;i++)tone(f*(1+R()*.12),t+i*(.09+R()*.05),.07,.028,'sine',f*(.75+R()*.5))}if(mode==='base'&&A.v>.6&&(stT-=dt*A.v)<0){stT=2.1;const n=ac.createBufferSource(),g=ac.createGain(),q=ac.createBiquadFilter();q.type='lowpass';q.frequency.value=S.stage===2?1500:700;n.buffer=NBf;g.gain.setValueAtTime(.13,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);n.connect(q).connect(g).connect(mg);n.start(t,R()*.8);n.stop(t+.1)}}
function engine(v,c){if(!ac)return;ambient(1/60);const t=ac.currentTime;eng.frequency.setTargetAtTime(42+v*5,t,.08);engG.gain.setTargetAtTime(running?.13:0,t,.1);cutG.gain.setTargetAtTime(c&&running?.3:0,t,.04)}
let pn=0,lastPop=0;function tone(f,t,d,g,ty='triangle',f2){const o=ac.createOscillator(),a=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(mg);o.start(t);o.stop(t+d)}
function snd(k,v=1){if(!ac||S.mute)return;const t=ac.currentTime;if(k==='pop'){pn=t-lastPop<.5?Math.min(pn+1,14):0;lastPop=t;tone(420*1.06**pn,t,.09,.2,'sine')}else if(k==='drop')tone(210+R()*60,t,.07,.2);else if(k==='pay')tone(900+R()*200,t,.05,.1,'sine');else if(k==='cash'){tone(988,t,.12,.22,'square');tone(1319,t+.08,.25,.18,'square')}else if(k==='buy'){tone(523,t,.1,.25);tone(784,t+.07,.18,.25)}else if(k==='win')[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.09,.25,.25));
 else if(k==='fall'){tone(130,t+.7,.3,.5*v,'sine',42);const n=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=900;n.buffer=NBf;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.25*v,t+.7);g.gain.exponentialRampToValueAtTime(.001,t+1.05);n.connect(f).connect(g).connect(mg);n.start(t);n.stop(t+1.1)}}

/* ---------- Pantalla ---------- */
let msgT;function say(s){$('msg').textContent=s;$('msg').classList.add('s');clearTimeout(msgT);msgT=setTimeout(()=>$('msg').classList.remove('s'),1900)}
const fts=[];function floatT(s,x,y,z){const e=document.createElement('div');e.className='ft';e.textContent=s;document.body.append(e);fts.push({e,x,y,z,t:0})}
function stepFt(dt){for(let i=fts.length-1;i>=0;i--){const f=fts[i];f.t+=dt;V.set(f.x,f.y+f.t*2,f.z).project(cam);const X=clamp((V.x+1)/2*innerWidth,70,innerWidth-80),Y=clamp((1-V.y)/2*innerHeight,130,innerHeight-150);f.e.style.transform=`translate(${X}px,${Y}px) translate(-50%,-50%)`;f.e.style.opacity=clamp(3-f.t*1.7,0,1);if(f.t>1.8){f.e.remove();fts.splice(i,1)}}}
const mv=k=>k==='stages'?S.stages:k==='areas'?S.d.reduce((a,d)=>a+d.n-1,0):k in S.lv?S.lv[k]:S[k];
let hT=0,invK='',okT=0;function hud(){if(S.mis>3&&(!S.ped||S.ped.s!==S.stage))newOrder();const pe=$('ped');pe.hidden=!S.ped||S.mis<4;if(!pe.hidden){const p=S.ped,t=p.c+': '+p.n+' '+(p.k===3?'de ':'tablas de ')+Zs().n[p.k].toLowerCase();if(pe.firstChild.textContent!==t){pe.firstChild.textContent=t;pe.children[1].textContent='Paga $'+fmt(p.p)}pe.querySelector('i').style.width=p.h/p.n*100+'%'}$('mon').textContent=fmt(S.money);const m=MIS[S.mis],b=$('mt');if(m){const v=Math.min(mv(m[1]),m[2]),ok=v>=m[2];b.firstChild.textContent=ok?'¡Listo! Cobrá $'+fmt(m[3]):m[0];b.classList.toggle('ok',ok);{const g=$('goal');g.classList.toggle('ok',ok);g.querySelector('b').textContent=ok?'Cobrar $'+fmt(m[3]):'Objetivo';g.querySelector('u').textContent=ok?'':fmt(v)+'/'+fmt(m[2]);g.querySelector('i').style.width=v/m[2]*100+'%'}okT=ok?okT+1:0;if(okT>30){okT=0;b.onclick()}b.querySelector('i').style.width=v/m[2]*100+'%'}else{b.firstChild.textContent='¡Completaste todos los objetivos!';b.classList.remove('ok');b.querySelector('i').style.width='100%';$('goal').classList.remove('ok');$('goal').querySelector('b').textContent='Pedido';$('goal').querySelector('u').textContent=S.ped?S.ped.h+'/'+S.ped.n:'';$('goal').querySelector('i').style.width=(S.ped?S.ped.h/S.ped.n*100:0)+'%'}
 const iv=mode==='base'?'carga'+carry.length+'/'+val('cap'):W().st.join()+aNow()+avance(aNow());if(iv!==invK){invK=iv;const e=$('inv');e.textContent='';const add=(t,c)=>{const s=document.createElement('span');if(c){const i=document.createElement('em');i.style.background=c;s.append(i)}s.append(t);e.append(s)};if(mode==='base'){if(carry.length)add(carry.length+'/'+val('cap')+(carry.length>=val('cap')?' lleno':''))}else{const i=aNow(),a=avance(i),x=document.createElement('div');x.className='av';x.innerHTML='<b></b><u></u><p><i></i><s></s></p>';x.children[0].textContent='Área '+(i+1);x.children[1].textContent=Math.floor(a*100)+' %';x.querySelector('i').style.width=a*100+'%';x.querySelector('s').hidden=i<W().n-1;e.append(x);const n=sum(W().st);$('tb').lastChild.textContent=n?'Base · '+fmt(n):'Base'}}
 $('up').lastChild.hidden=!UPS.some(u=>S.lv[u.k]<u.max&&S.money>=ucost(u));if(!$('shop').hidden)shopUp()}
$('mt').onclick=()=>{const m=MIS[S.mis];if(m&&mv(m[1])>=m[2]){earn(m[3]);S.mis++;snd('win');say('Objetivo cumplido: +$'+fmt(m[3]));if(MIS[S.mis]&&!window.__test)setTimeout(()=>say('Nuevo: '+MIS[S.mis][0]),2300);hud();save()}};
// tocar la línea de arriba cobra el objetivo o muestra el detalle
$('goal').onclick=()=>{if($('goal').classList.contains('ok'))$('mt').onclick();else document.body.classList.toggle('ver')};
$('li').innerHTML=Object.keys(GR).map(g=>`<h3 data-g="${g}">${GR[g]}</h3>`+UPS.filter(u=>u.g===g).map(u=>`<div class="u" data-g="${g}"><div><b>${u.n}</b><small></small></div><button data-k="${u.k}"></button></div>`).join('')).join('');
function shopUp(){document.querySelectorAll('.u').forEach(e=>{const b=e.querySelector('button'),u=UPS.find(u=>u.k===b.dataset.k),l=S.lv[u.k],mx=l>=u.max;e.querySelector('small').textContent='Nivel '+(l+1)+': '+u.s(u.f(l))+(mx?'':' → '+u.s(u.f(l+1)));b.textContent=mx?'Máximo':'$'+fmt(ucost(u));b.disabled=mx||S.money<ucost(u)})}
$('li').onclick=e=>{const k=e.target.dataset?.k;if(!k)return;const u=UPS.find(u=>u.k===k),c=ucost(u);if(S.money<c||S.lv[k]>=u.max)return;S.money-=c;S.lv[k]++;snd('buy');if(baseDyn)baseDyn.key='';hud();save()};
function openShop(g){document.querySelectorAll('#li [data-g]').forEach(e=>e.hidden=!!g&&(e.dataset.g!==g||e.tagName==='H3'));$('sh2').textContent=g?GR[g]:'Mejoras';shopUp();$('shop').hidden=false;$('li').scrollTop=0;endJoy()}
$('up').onclick=()=>openShop();$('sx').onclick=()=>$('shop').hidden=true;$('shop').onclick=e=>{if(e.target===$('shop'))$('shop').hidden=true};
function dlg(h,p,a,fa,b,fb){const q=$('dlg');q.querySelector('h2').textContent=h;q.querySelector('p').textContent=p;$('d1').textContent=a;$('d1').onclick=()=>{q.hidden=true;fa&&fa()};$('d2').hidden=!b;$('d2').textContent=b||'';$('d2').onclick=()=>{q.hidden=true;fb&&fb()};$('d3').hidden=$('ex').hidden=true;q.hidden=false;endJoy()}
$('map').onclick=()=>{const n=S.stages;if(n<2){dlg('Mapa','Estás en '+Zs().name+'. En la base, juntá plata en el cartel rojo para llegar a '+ST[1].name+'.','Seguir');return}const o=(S.stage+1)%n,q=(S.stage+2)%n;dlg('Mapa','Estás en '+Zs().name+'. Tenés '+n+' de '+ST.length+' regiones abiertas.','Ir a '+ST[o].name,()=>travel(o),n>2?'Ir a '+ST[q].name:'Quedarme acá',n>2?()=>travel(q):null)};
$('d3').onclick=()=>{fpsSet(!FP.on);$('dlg').hidden=true};
$('cfg').onclick=()=>{dlg('Pausa','La partida se guarda sola en este dispositivo. Créditos: personajes Microsoft Rocketbox, árboles EZ-Tree (MIT); texturas ambientCG y Poly Haven (CC0).','Seguir jugando',null,'Empezar de cero',()=>dlg('¿Borrar todo?','Vas a perder la plata, las mejoras y las regiones.','No, seguir',null,'Sí, borrar',()=>{const m=S.mute;S=fresh();S.mute=m;carry=[];logs=[];flies=[];world();setMode('base');save()}));$('d3').hidden=$('ex').hidden=false;$('d3').textContent=FP.on?'Ocultar medidor de FPS':'Mostrar medidor de FPS'};
const sIc=()=>$('snd').innerHTML='<svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M3 9h4l5-4v14l-5-4H3z"/><path fill="none" d="'+(S.mute?'M16 9l5 6M21 9l-5 6':'M16 9q2 3 0 6M19 6q4 6 0 12')+'"/></svg>'+(S.mute?'Sin sonido':'Sonido');
$('snd').onclick=()=>{S.mute=!S.mute;if(mg)mg.gain.value=S.mute?0:.5;sIc();save()};
addEventListener('keydown',e=>{if(running&&mode!=='base'&&'123'.includes(e.key))setTool(+e.key-1)});

/* control con un dedo */
let pid=null,ox=0,oy=0;const cv=$('c');function endJoy(){pid=null;joy.x=joy.y=0;$('joy').hidden=true}
cv.addEventListener('pointerdown',e=>{if(!running||pid!==null)return;pid=e.pointerId;try{cv.setPointerCapture(pid)}catch{}document.body.classList.remove('ver');ox=e.clientX;oy=e.clientY;const j=$('joy');j.hidden=false;j.style.left=ox+'px';j.style.top=oy+'px';j.firstChild.style.transform=''});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;let dx=e.clientX-ox,dy=e.clientY-oy;const d=Math.hypot(dx,dy),m=50;if(d>m){dx*=m/d;dy*=m/d}joy.x=dx/m;joy.y=dy/m;$('joy').firstChild.style.transform=`translate(${dx}px,${dy}px)`});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>e.pointerId===pid&&endJoy());
addEventListener('keydown',e=>{keys[e.key.length===1?e.key.toLowerCase():e.key]=1;if(e.key==='Escape')$('shop').hidden=true});addEventListener('keyup',e=>keys[e.key.length===1?e.key.toLowerCase():e.key]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0;endJoy()});

/* ---------- Bucle ---------- */
let time=0,running=false,svT=0,snapCam=true,camS=1,pr=Math.min(devicePixelRatio||1,1.75);const col=new T.Color(),look=new T.Vector3();
function size(){ren.setPixelRatio(pr);ren.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();camS=cam.aspect<1?1.06:.82;puffs.material.uniforms.h.value=innerHeight*pr*1.45}addEventListener('resize',size);
function step(dt){time+=dt;const paused=!$('dlg').hidden||!$('shop').hidden;
 if(running){if(!paused){if(mode==='base')stepMe(dt);else{stepMac(dt);stepLogs(dt)}}if($('dlg').hidden)if(mode==='base'){stepBase(dt);stepFlies(dt)}
  if(mode==='base'){placeTool(dt*.1)}else placeTool(dt);engine(mode==='base'?0:B.v,mode!=='base'&&B.cut);if(engG&&mode==='base')engG.gain.setTargetAtTime(0,ac.currentTime,.05);guide();hT-=dt;if(hT<0){hT=.12;hud()}svT-=dt;if(svT<0){svT=5;save()}}
 else{placeTool(dt);arrow.visible=false}
 stepFx(dt);stepAir(dt);const LZ=stepSun();UT.uT.value=time;const o=cur(),h=mode==='base'?Math.min(6,carry.length*.07):0;
 if(running){const e=snapCam?1:Math.min(1,dt*6);look.x+=(o.x*.96+Math.sin(o.a)*1.2-look.x)*e;look.z+=(o.z+Math.cos(o.a)*1.2-look.z)*e;zoom+=((mode!=='base'&&tool===0?ZOOM_SIERRA+S.lv.rad*.012:1)-zoom)*(snapCam?1:Math.min(1,dt*2.5));scene.fog.near=30*zoom;scene.fog.far=78*zoom;V.set(look.x,(19+h)*camS*zoom,look.z+(18.5+h*.5)*camS*zoom);cam.position.lerp(V,snapCam?1:Math.min(1,dt*6));cam.lookAt(look.x,h*.25+.6,look.z-1);if(shake>0){shake-=dt;cam.position.y+=Math.sin(time*70)*shake*.25}if(snapCam)packX=1e9;snapCam=false;pack()}
 else{if(packX>1e8){packX=0;packB(base.bd)}const a=.62+Math.sin(time*.16)*.22,k=cam.aspect<1?11.5:8.5;mac.position.set(6,0,2.6);mac.rotation.y=.25;cam.position.set(6.8+Math.sin(a)*k,2.5,2.6+Math.cos(a)*k);cam.lookAt(6.8,cam.aspect<1?1.55:1.9,2.6);me.sit=false;me.g.position.set(8.9,0,4.4);me.g.rotation.y=.55;animP(me,0,false,dt)}
 cam.updateMatrixWorld();UT.uP.value.set(running?o.x+(mode==='base'?0:Math.sin(o.a)*1.7):0,1.2,running?o.z+(mode==='base'?0:Math.cos(o.a)*1.7):-60).applyMatrix4(cam.matrixWorldInverse);
 const sx=running?look.x:6,sz=running?look.z:3;sun.target.position.set(Math.round(sx),0,Math.round(sz)-4);sun.position.set(sun.target.position.x+LZ.x,LZ.y,sun.target.position.z+15);stepFt(dt)}
let shake=0;const DU=()=>['#a8977c','#94866f','#dfe6ee','#6e605a'][S.stage];
// medidor: cuadros por segundo ahora, promedio y momentos lentos (el 5 % peor), por lugar
const FP={on:false,t:0,n:0,s:0,h:{base:[],bosque:[]}};
function fpsTick(d){if(!FP.on||d<=0||d>.5||!running)return;const h=FP.h[mode==='base'?'base':'bosque'];h.push(d);if(h.length>3600)h.shift();FP.n++;FP.s+=d;if(FP.s<.5)return;
 const now=Math.round(FP.n/FP.s);FP.n=FP.s=0;const st=k=>{const a=FP.h[k];if(a.length<60)return'sin datos';const o=[...a].sort((x,y)=>y-x),w=Math.ceil(o.length*.05);return Math.round(a.length/a.reduce((x,y)=>x+y,0))+' prom. · '+Math.round(w/o.slice(0,w).reduce((x,y)=>x+y,0))+' lento'};
 $('fps').textContent=now+' FPS\nBosque: '+st('bosque')+'\nBase: '+st('base')+'\nNitidez: '+pr.toFixed(2)+' de '+Math.min(devicePixelRatio||1,1.75).toFixed(2)+' · sombras '+(sun.shadow.mapSize.x>1024?'altas':'bajas')}
function fpsSet(v){FP.on=v;FP.n=FP.s=0;FP.h={base:[],bosque:[]};$('fps').hidden=!v;$('fps').textContent='Midiendo…'}
const ZOOM_SIERRA=1.3;let zoom=1; // cuánto se aleja la cámara al usar la sierra (1 = igual que las otras herramientas)
let last=0,slow=0,fr=0;
let shF=0,warm=3,good=0,upN=0;const PRS=[1.75,1.45,1.2,1];
function quality(d){if(!running||d>.12)return;if(warm>0){warm-=d;fr=slow=0;return}fr++;slow+=d;if(fr<100)return;const f=fr/slow;fr=slow=0;const mx=devicePixelRatio||1,i=PRS.findIndex(p=>Math.min(p,mx)<pr-.01),low=sun.shadow.mapSize.x<=1024;
 if(f<38){good=0;warm=1;if(pr<=1.21&&!low){sun.shadow.mapSize.set(1024,1024);sun.shadow.map?.dispose();sun.shadow.map=null}else if(i>0){pr=PRS[i];size()}}
 else if(f>56&&++good>=5&&upN<2){good=0;upN++;const u=[...PRS].reverse().find(p=>p>pr+.01&&p<=mx+.3);if(u){pr=Math.min(u,mx,1.75);size();warm=1}}}
function loop(t){requestAnimationFrame(loop);const d=(t-last)/1000;last=t;if(document.hidden)return;fpsTick(d);if(++shF%2===0)ren.shadowMap.needsUpdate=true;step(Math.min(.05,Math.max(.001,d)));ren.render(scene,cam);quality(d)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(running)save();ac?.suspend()}else ac?.resume()});addEventListener('pagehide',()=>running&&save());
function start(d){load(d);sIc();me=person('lenador','l');scene.add(me.g);buildMac();world();setMode('base');$('tools').hidden=true;size();step(.016);ren.render(scene,cam);const b=$('play');b.disabled=false;b.textContent='Jugar';
 b.onclick=()=>{initAudio();running=true;$('start').hidden=true;$('hud').hidden=false;setMode('base');const s=Math.min(14400,(Date.now()-S.t)/1000),g=Math.floor(S.lv.hel*Zs().m*val('hca')*.18*s);if(s>120&&g>0)dlg('¡Volviste!','Tus ayudantes ganaron $'+fmt(g)+' mientras no estabas.','Cobrar',()=>{earn(g);snd('cash');save()});else if(!S.cut)say('Arrastrá el dedo para caminar')};
 if(d&&d.on)b.click();if(!window.__test)requestAnimationFrame(t=>{last=t;loop(t)})}
const go=()=>start();
if(window.__test)window.G={T:()=>baseDyn.tr.map(t=>[t.away.toFixed(1),t.load.length]),T0:()=>{baseDyn.tr[0].away=.001},H:()=>baseDyn.helpers.map(h=>[h.x.toFixed(1),h.z.toFixed(1),h.to,h.job,h.c.length]),step,render:()=>{ren.shadowMap.needsUpdate=true;ren.render(scene,cam)},A,B,joy,PD,sum,val,UPS,ucost,W,setTool,goto,travel,acost,info:()=>ren.info.render,get F(){return F},get S(){return S},get carry(){return carry},fpsTick,get mode(){return mode},scene,cam,sun,me:()=>me,ren,get logs(){return logs},get tool(){return tool}};
const LM=T.DefaultLoadingManager;LM.onProgress=(u,a,b)=>{if($('play').disabled)$('play').textContent='Cargando '+Math.min(99,Math.round(a/b*100))+' %'};
// los modelos viajan comprimidos en un solo archivo
async function unpack(u){const q=await fetch(u);if(!q.ok)throw new Error(u+' '+q.status);const a=await q.arrayBuffer(),b=new Uint8Array(a);if(b[0]!==0x1f||b[1]!==0x8b)return a;if(!('DecompressionStream'in window))throw new Error('navegador viejo');return new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
async function assets(){const pk=await unpack('p1/modelos.bin'),hl=new DataView(pk).getUint32(0,true),ix=JSON.parse(new TextDecoder().decode(new Uint8Array(pk,4,hl))),bin=n=>pk.slice(4+hl+ix[n][0],4+hl+ix[n][0]+ix[n][1]),gl=new GLTFLoader(),L=n=>gl.parseAsync(bin(n),'');const[ob,ar,l,o1,o2]=await Promise.all(['objetos','arboles','lenador','obrero1','obrero2'].map(L));
 const q=new RGBELoader().parse(bin('quarry')),h=new T.DataTexture(q.data,q.width,q.height,T.RGBAFormat,q.type);h.minFilter=h.magFilter=T.LinearFilter;h.flipY=true;h.needsUpdate=true;
 h.mapping=T.EquirectangularReflectionMapping;scene.environment=h;G.obj={};for(const c of[...ob.scene.children])G.obj[c.name]=vestir(c);G.tree={};ar.scene.traverse(m=>{if(m.isMesh)G.tree[m.name]=m.geometry});G.lenador=l.scene;G.obrero1=o1.scene;G.obrero2=o2.scene;G.clips=l.animations;
 // precarga de texturas para que ninguna región aparezca en negro
 for(const n of new Set([...GR0,...GF0].flatMap(g=>g.slice(0,2))))if(n!=='nieve'){tex(n+'.jpg');tex(n+'_n.jpg',false)}tex('nieve_n.jpg',false);tex('piedra.jpg');for(const f in FORMA){if(FORMA[f][0])tex('h_'+FORMA[f][0]+'.webp');tex('c_'+FORMA[f][1]+'.jpg')}for(const n of['mata','helecho','ramitas'])tex(n+'.webp');await new Promise(r=>{const t0=performance.now(),k=()=>{const im=[...document.images];LM.itemsBusy===false||performance.now()-t0>9000?r():setTimeout(k,60)};LM.onLoad=()=>LM.itemsBusy=false;k()})}
Promise.all([assets(),Promise.race([document.fonts.load('700 70px "Barlow Condensed"'),new Promise(r=>setTimeout(r,1500))])]).then(go,e=>{console.error(e);$('play').textContent='DecompressionStream'in window?'No se pudo cargar. Recargá la página.':'Actualizá tu navegador para jugar'});
if('serviceWorker'in navigator&&!window.__test)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
