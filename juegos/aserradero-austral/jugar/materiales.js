// Licencias de terceros: ver LICENCIAS.txt
// Materiales fotográficos compartidos (texturas CC0/MIT, ver créditos en el menú)
import * as T from 'three';
const L=new T.TextureLoader(),cache={};
export const tex=(n,srgb=true,rep=1)=>{const k=n+rep+srgb;if(cache[k])return cache[k];const t=L.load('p1/t/'+n);t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.repeat.set(rep,rep);return cache[k]=t};
const S=(o)=>new T.MeshStandardMaterial({vertexColors:true,...o}), nm=(n,rep=1)=>tex(n,false,rep);
export const MT={
 pintura:S({map:tex('pintura.jpg'),roughnessMap:nm('pintura_r.jpg'),roughness:.95,metalness:.15,envMapIntensity:1.1}),
 metal:S({map:tex('metal.jpg'),roughnessMap:nm('metal_r.jpg'),roughness:.9,metalness:.6,color:'#c9c2b4',envMapIntensity:.8}),
 negro:S({map:tex('pintura.jpg'),roughness:.62,metalness:.3}),
 goma:S({color:'#25262a',map:tex('piedra.jpg'),normalMap:nm('fino_n.jpg',2),roughness:.95}),
 llanta:S({map:tex('pintura.jpg'),color:'#d9d4c4',roughness:.55,metalness:.2}),
 vidrio:new T.MeshStandardMaterial({color:'#27343a',roughness:.04,metalness:.2,transparent:true,opacity:.42,envMapIntensity:2.2,depthWrite:false}),
 ventana:new T.MeshStandardMaterial({color:'#2a2f33',roughness:.05,metalness:.5,emissive:'#ffb866',emissiveIntensity:.22,envMapIntensity:1.8}),
 luz:new T.MeshStandardMaterial({color:'#fffdf2',roughness:.12,metalness:.2,emissive:'#fff2cf',emissiveIntensity:.7}),
 luzroja:new T.MeshStandardMaterial({color:'#b3150f',roughness:.2,emissive:'#ff2a1a',emissiveIntensity:.35}),
 baliza:new T.MeshStandardMaterial({color:'#ff8a10',roughness:.2,emissive:'#ff7a00',emissiveIntensity:.7}),
 madera:S({map:tex('madera.jpg'),normalMap:nm('madera_n.jpg'),roughness:.86}),
 corteza:S({map:tex('c_oak.jpg'),normalMap:nm('c_oak_n.jpg'),roughness:.95}),
 corte:S({map:tex('madera.jpg'),roughness:.9}),
 chapa:S({map:tex('metal.jpg'),normalMap:nm('fino_n.jpg'),roughness:.55,metalness:.45,color:'#f2f4f5'}),
 piedra:S({map:tex('piedra.jpg'),normalMap:nm('fino_n.jpg'),roughness:.95}),
 roca:S({map:tex('roca.jpg'),normalMap:nm('roca_n.jpg'),roughness:.95}),
 aserrin:S({map:tex('aserrin.jpg'),color:'#f0c27a',normalMap:nm('nieve_n.jpg'),roughness:1})};
export const vestir=(o,extra={})=>{o.traverse(m=>{if(!m.isMesh)return;const f=q=>extra[q.name]||MT[q.name]||q;m.material=Array.isArray(m.material)?m.material.map(f):f(m.material);m.castShadow=!/vidrio/.test(m.material.name||'')&&m.material!==MT.vidrio;m.receiveShadow=true});return o};
