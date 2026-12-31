/* Norte Aberturas: núcleo compartido por la tienda (index.html) y el panel (admin/).
   Catálogo publicado (catalogo.json), datos guardados en el navegador y utilidades. */
const NORTE_VERSION='r69';
(()=>{
'use strict';
// Carpeta raíz de la app, para que las rutas funcionen igual desde la tienda y desde /admin/.
const ROOT=new URL('../',document.currentScript.src);
const PHONE='5492901535229',STORE='zenix_norte_app_demo_products_v2',CART_STORE='zenix_norte_app_demo_cart_v2',CATEGORY_STORE='zenix_norte_app_demo_categories_v2',CATEGORIES=['Puertas','Ventanas','Accesorios','A medida'];
const FIXED_CATEGORIES=CATEGORIES.slice();
const $=id=>document.getElementById(id),all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeImg=s=>{const u=String(s||'').trim();if(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(u))return u;try{const p=new URL(u);return p.protocol==='https:'?p.href:''}catch{return ''}};
const formatPrice=x=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:0}).format(x);
const normalizeProductCode=value=>String(value??'').trim().toUpperCase().slice(0,32);
const isValidProductCode=code=>!code||/^[A-Z0-9][A-Z0-9._\/-]{0,31}$/.test(code);
const productCodeText=p=>p.code?' (Código: '+p.code+')':'';
const hasDuplicateProductCodes=items=>{
 const codes=items.map(p=>normalizeProductCode(p.code)).filter(Boolean);
 return new Set(codes).size!==codes.length;
};
// Catálogo publicado (catalogo.json). Se completa en load() antes del primer dibujo.
let DEFAULTS=[],PUBLISHED_CATEGORIES=[];
const API=location.hostname==='localhost'?'http://localhost:8787':'https://norte-api.zenix.com.ar';
// Opciones de ejemplo hasta que el local guarde las suyas desde el panel.
const DEFAULT_OPTIONS=[
 {category:'Puertas',name:'Material',values:['Aluminio','Madera','Chapa']},
 {category:'Puertas',name:'Color',values:['Blanco','Negro','Madera']},
 {category:'Puertas',name:'Abre hacia',values:['Izquierda','Derecha']},
 {category:'Ventanas',name:'Material',values:['Aluminio','Madera','PVC']},
 {category:'Ventanas',name:'Color',values:['Blanco','Negro']}
];
let server={online:false,configured:false,rev:0,data:null},options=DEFAULT_OPTIONS,info={address:'',hours:'',zone:''};
const fresh=()=>DEFAULTS.map(x=>({...x}));
// Aviso de visita (una cada 30 minutos por página). Con ?yo=1 este equipo deja de contarse.
(()=>{try{
 if(new URLSearchParams(location.search).get('yo')==='1')localStorage.setItem('zenix_norte_no_contar','1');
 if(localStorage.getItem('zenix_norte_no_contar'))return;
 const page=location.pathname.includes('/admin')?'panel':'tienda',key='zenix_norte_visita_'+page;
 if(Date.now()-Number(localStorage.getItem(key)||0)<1800000)return;
 localStorage.setItem(key,Date.now());
 fetch(API+'/api/visit',{method:'POST',body:JSON.stringify({page}),keepalive:true}).catch(()=>{});
}catch{}})();let products=[],cart={},delayed=null,adminSelectedCategory='Puertas';
function cleanCategory(value){
 const v=String(value||'').trim().replace(/\s+/g,' ').slice(0,45);
 if(!v||v.toLocaleLowerCase('es-AR')==='favoritos'||v.toLocaleLowerCase('es-AR')==='todas'||v.toLocaleLowerCase('es-AR')==='todos')return '';
 return v;
}
function buildCategoryList(custom=[],items=[]){
 const list=FIXED_CATEGORIES.slice();
 for(const item of [...(Array.isArray(custom)?custom:[]),...(Array.isArray(items)?items.map(x=>x?.category):[])]){
  const name=cleanCategory(item);
  if(name&&!list.some(v=>v.toLocaleLowerCase('es-AR')===name.toLocaleLowerCase('es-AR'))&&list.length<24)list.push(name);
 }
 return list;
}
function setCategories(custom,items){
 const categoryList=buildCategoryList(custom,items);
 CATEGORIES.splice(0,CATEGORIES.length,...categoryList);
}
function syncAdminCategories(){
 const select=$('admin-category');
 if(select){
  const chosen=select.value;
  select.innerHTML=CATEGORIES.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('');
  select.value=CATEGORIES.includes(chosen)?chosen:(CATEGORIES.includes(adminSelectedCategory)?adminSelectedCategory:'Puertas');
 }

}

function normalize(x){if(!x||typeof x!=='object')return null;const name=String(x.name||'').trim().slice(0,100);if(!name)return null;let val=x.price==null||x.price===''?null:Number(x.price);if(val!==null&&(!Number.isFinite(val)||val<0||val>999999999))val=null;return{id:String(x.id||('p'+Date.now()+Math.random())).slice(0,90),name,category:CATEGORIES.includes(x.category)?x.category:'Puertas',description:String(x.description||'').slice(0,350),price:val===null?null:Math.round(val),image:safeImg(x.image),code:normalizeProductCode(x.code)}}
function getStored(k){try{return localStorage.getItem(k)}catch{return null}}
function setStored(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{toast('No se pudo guardar: almacenamiento lleno o bloqueado.');return false}if(k===STORE||k===CATEGORY_STORE)app.onCatalogChange?.();return true}
const SERVER_CACHE='zenix_norte_demo_server_v1';
let refreshed=false;
async function fetchServer(){
 const r=await fetch(API+'/api/public',{cache:'no-store',signal:AbortSignal.timeout(6000)});
 if(!r.ok)throw Error('HTTP '+r.status);
 const json=await r.json();
 try{localStorage.setItem(SERVER_CACHE,JSON.stringify(json))}catch{}
 return {online:true,...json};
}
async function loadServer(){
 let cached=null;
 if(!document.body.classList.contains('admin')){try{cached=JSON.parse(getStored(SERVER_CACHE))}catch{}}
 if(cached?.data){
  server={online:true,...cached};
  if(!refreshed){refreshed=true;fetchServer().then(next=>{if(next.rev!==cached.rev)load()}).catch(()=>{})}
  return;
 }
 try{server=await fetchServer()}
 catch(err){console.warn('Sin servidor',err);server={online:false,configured:false,rev:0,data:null}}
}
async function loadPublishedCatalog(){
 // Mismo formato que "Guardar copia JSON" del panel: para publicar cambios para todos,
 // se exporta la copia desde el panel y se reemplaza catalogo.json.
 try{
  const response=await fetch(new URL('catalogo.json',ROOT),{cache:'no-store'});
  if(!response.ok)throw Error('HTTP '+response.status);
  const data=await response.json();
  if(data?.format!=='zenix-norte-demo-v1'||!Array.isArray(data.products))throw Error('Formato inválido');
  DEFAULTS=data.products.filter(p=>p&&typeof p==='object'&&p.id&&p.name).slice(0,150);
  PUBLISHED_CATEGORIES=Array.isArray(data.categories)?data.categories:[];
 }catch(err){
  console.error('No se pudo cargar catalogo.json',err);
  toast('No se pudo cargar el catálogo. Revisá la conexión y recargá la página.');
 }
}
async function load(){
 await Promise.all([loadPublishedCatalog(),loadServer()]);
 products=fresh();
 let localProducts=null,custom=[];
 const data=server.data;
 if(data){
  localProducts=data.products;custom=data.categories;options=data.options;info=data.info;
 }else if(document.body.classList.contains('admin')){
  // Primera vez: se publica lo que ya estaba cargado en este navegador.
  const raw=getStored(STORE);
  if(raw!==null){try{const a=JSON.parse(raw);if(Array.isArray(a)&&a.length<=150)localProducts=a}catch{}}
  try{const saved=JSON.parse(getStored(CATEGORY_STORE)||'[]');if(Array.isArray(saved))custom=saved}catch{}
 }
 setCategories(PUBLISHED_CATEGORIES.concat(custom),localProducts||DEFAULTS);
 if(localProducts)products=localProducts.map(normalize).filter(Boolean);
 syncAdminCategories();
 const c=getStored(CART_STORE);if(c){try{const t=JSON.parse(c);if(t&&typeof t==='object'&&!Array.isArray(t))cart=t}catch{}}
cleanCart();app.renderAll()}
function cleanCart(){
 const ids=new Set(products.map(p=>p.id));
 const cm=v=>{const n=Math.round(Number(v));return n>0&&n<=2000?String(n):''};
 for(const k of Object.keys(cart)){
  const e=cart[k];
  if(!ids.has(k)||!e||!Number.isFinite(Number(e.qty)))delete cart[k];
  else cart[k]={opts:e.opts&&typeof e.opts==='object'?e.opts:{},qty:Math.max(1,Math.min(99,Math.floor(Number(e.qty)))),w:cm(e.w),h:cm(e.h),note:String(e.note||'').slice(0,180)};
 }
 setStored(CART_STORE,cart);
}
function toast(s){const el=$('toast');el.textContent=s;el.classList.add('visible');clearTimeout(delayed);delayed=setTimeout(()=>el.classList.remove('visible'),2900)}
const app={
 ROOT,PHONE,API,
 get server(){return server},
 get options(){return options},set options(v){options=v},
 get info(){return info},set info(v){info=v},
 get products(){return products},set products(v){products=v},
 get cart(){return cart},set cart(v){cart=v},
 get adminSelectedCategory(){return adminSelectedCategory},set adminSelectedCategory(v){adminSelectedCategory=v},
 get publishedCategories(){return PUBLISHED_CATEGORIES.slice()},
 $,all,esc,safeImg,formatPrice,normalizeProductCode,isValidProductCode,productCodeText,hasDuplicateProductCodes,
 CATEGORIES,FIXED_CATEGORIES,STORE,CART_STORE,CATEGORY_STORE,fresh,cleanCategory,buildCategoryList,
 setCategories,syncAdminCategories,normalize,getStored,setStored,cleanCart,toast,
 // Cada página define cómo se redibuja y después llama a start().
 renderAll(){},
 start(){return load()}
};
window.NorteApp=app;
// Si el catálogo cambia en otra pestaña (por ejemplo, desde el panel), se recarga acá también.
window.addEventListener('storage',e=>{if((e.key===STORE||e.key===CATEGORY_STORE)&&!document.body.classList.contains('admin'))load()});
})();
