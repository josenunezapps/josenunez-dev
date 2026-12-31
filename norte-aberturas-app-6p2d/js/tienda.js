/* Norte Aberturas: catálogo, ficha, presupuesto y consulta por WhatsApp. */
(app=>{
'use strict';
const {$,all,esc,safeImg,formatPrice,productCodeText,CATEGORIES,CART_STORE,setStored,toast,PHONE}=app;
let filter='Todo',query='',detailId=null;
const fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const price=p=>p.price===null?'A cotizar':formatPrice(p.price);
const sized=(u,w)=>u.replace(/([?&]w=)\d+/,'$1'+w);
const srcset=u=>/^https:\/\/images\.(pexels|unsplash)\.com\/.*[?&]w=\d+/.test(u)?' srcset="'+[360,600,900].map(w=>esc(sized(u,w))+' '+w+'w').join(', ')+'" sizes="(min-width:1000px) 280px, (min-width:700px) 33vw, 50vw"':'';
const photo=p=>{const u=safeImg(p.image);return u?'<img loading="lazy" decoding="async"'+srcset(u)+' src="'+esc(u)+'" alt="'+esc(p.name)+'">':'<span class="nophoto">Sin foto</span>'};
const lines=()=>Object.entries(app.cart).map(([id,e])=>({p:app.products.find(p=>p.id===id),e})).filter(x=>x.p);
const save=()=>setStored(CART_STORE,app.cart);

function renderGrid(){
 const cats=['Todo',...CATEGORIES.filter(c=>app.products.some(p=>p.category===c))];
 if(!cats.includes(filter))filter='Todo';
 $('tabs').innerHTML=cats.map(c=>'<button type="button" data-cat="'+esc(c)+'" aria-pressed="'+(c===filter)+'">'+esc(c)+'</button>').join('');
 const words=fold(query).split(/\s+/).filter(Boolean);
 const list=app.products.filter(p=>(filter==='Todo'||p.category===filter)&&words.every(w=>fold([p.name,p.category,p.description,p.code].join(' ')).includes(w.length>3?w.replace(/s$/,''):w)));
 $('count').textContent=list.length+(list.length===1?' producto':' productos');
 $('empty').hidden=list.length>0;
 $('grid').innerHTML=list.map(p=>'<article class="item"><button type="button" class="shot" data-open="'+esc(p.id)+'" aria-label="Ver '+esc(p.name)+'">'+photo(p)+'</button><h3>'+esc(p.name)+'</h3><p class="price">'+price(p)+'</p><button type="button" class="btn add'+(app.cart[p.id]?' on':'')+'" data-add="'+esc(p.id)+'">'+(app.cart[p.id]?'Agregado ('+app.cart[p.id].qty+')':'Agregar')+'</button></article>').join('');
}

/* Dibujo a escala del hueco: cambia mientras se escriben las medidas. */
function frame(w,h){
 const W=Number(w)||0,H=Number(h)||0;
 if(!W||!H)return '<span class="frame empty-frame" aria-hidden="true">?</span>';
 const k=56/Math.max(W,H);
 return '<span class="frame" aria-hidden="true"><i style="width:'+Math.max(8,W*k)+'px;height:'+Math.max(8,H*k)+'px"></i></span>';
}
/* Opciones de cada categoría, como botones (se vuelve a tocar para quitar). */
function choices(p,e){
 return app.options.filter(o=>o.category===p.category).map(o=>'<div class="opt" role="group" aria-label="'+esc(o.name)+'"><span>'+esc(o.name)+'</span>'+o.values.map(v=>'<button type="button" data-opt="'+esc(o.name)+'" data-val="'+esc(v)+'" data-id="'+esc(p.id)+'" aria-pressed="'+(e.opts?.[o.name]===v)+'">'+esc(v)+'</button>').join('')+'</div>').join('');
}
function renderInfo(){
 const i=app.info,rows=[['Dirección',i.address],['Horarios',i.hours],['Zona de entrega',i.zone]].filter(r=>r[1]);
 $('biz').innerHTML=rows.map(r=>'<div><dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd></div>').join('');
 $('biz').hidden=!rows.length;
}
/* El pedido queda en el panel además de salir por WhatsApp. */
function record(kind,name,city,text){
 // Copia en este navegador: es la que muestra el panel mientras la demo está sin contraseña.
 try{const list=JSON.parse(localStorage.getItem('zenix_norte_demo_orders')||'[]');list.unshift({id:Date.now(),created:Date.now(),name,city,text,done:0});localStorage.setItem('zenix_norte_demo_orders',JSON.stringify(list.slice(0,50)))}catch{}
 fetch(app.API+'/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,name,city,text}),keepalive:true}).catch(()=>{});
}
function renderCart(){
 const items=lines(),total=items.reduce((n,x)=>n+x.e.qty,0);
 $('cart-count').textContent=total;
 $('cart-form').hidden=!items.length;
 $('cart-items').innerHTML=items.length?items.map(({p,e})=>{
  const id=esc(p.id);
  const sizes=p.category==='Accesorios'?'':'<div class="sizes">'+frame(e.w,e.h)+'<label>Ancho (cm)<input type="number" inputmode="numeric" min="1" max="2000" data-f="w" data-id="'+id+'" value="'+esc(e.w||'')+'"></label><label>Alto (cm)<input type="number" inputmode="numeric" min="1" max="2000" data-f="h" data-id="'+id+'" value="'+esc(e.h||'')+'"></label></div>';
  return '<div class="line"><div class="line-head"><h3>'+esc(p.name)+'</h3><button type="button" class="link" data-remove="'+id+'">Quitar</button></div>'+sizes+choices(p,e)+'<div class="line-foot"><div class="qty"><button type="button" data-qty="-1" data-id="'+id+'" aria-label="Uno menos">−</button><output>'+e.qty+'</output><button type="button" data-qty="1" data-id="'+id+'" aria-label="Uno más">+</button></div><input data-f="note" data-id="'+id+'" maxlength="180" placeholder="Otro detalle" aria-label="Detalle de '+esc(p.name)+'" value="'+esc(e.note||'')+'"></div></div>';
 }).join(''):'<p class="muted">Todavía no agregaste productos.</p>';
 const valued=items.filter(x=>x.p.price!==null);
 $('cart-total').textContent=valued.length?'Estimado: '+formatPrice(valued.reduce((s,x)=>s+x.p.price*x.e.qty,0))+(valued.length<items.length?' más lo que falta cotizar':''):'';
}
function add(id){
 const p=app.products.find(x=>x.id===id);if(!p)return;
 const e=app.cart[id]||{qty:0,w:'',h:'',note:'',opts:{}};
 e.qty=Math.min(99,e.qty+1);app.cart[id]=e;save();renderGrid();renderCart();
 toast('Agregado: '+p.name);
}
function openDetail(id){
 const p=app.products.find(x=>x.id===id);if(!p)return;
 detailId=id;
 $('d-img').src=safeImg(p.image);$('d-img').alt=p.name;$('d-img').hidden=!safeImg(p.image);
 $('d-name').textContent=p.name;$('d-cat').textContent=p.category+(p.code?', código '+p.code:'');
 $('d-desc').textContent=p.description;$('d-price').textContent=price(p);
 $('detail').showModal();
}
const whatsapp=text=>window.open('https://wa.me/'+PHONE+'?text='+encodeURIComponent(text),'_blank','noopener');

$('tabs').addEventListener('click',ev=>{const b=ev.target.closest('[data-cat]');if(!b)return;filter=b.dataset.cat;renderGrid();$('tabs').querySelector('[aria-pressed="true"]').focus()});
$('search').addEventListener('input',ev=>{query=ev.target.value.trim();if(query)filter='Todo';renderGrid()});
$('reset').addEventListener('click',()=>{query='';filter='Todo';$('search').value='';renderGrid()});
$('grid').addEventListener('click',ev=>{
 const a=ev.target.closest('[data-add]'),o=ev.target.closest('[data-open]');
 if(a){const id=a.dataset.add;add(id);$('grid').querySelector('[data-add="'+CSS.escape(id)+'"]')?.focus()}else if(o)openDetail(o.dataset.open);
});
$('d-add').addEventListener('click',()=>{if(detailId){add(detailId);$('detail').close()}});
$('open-cart').addEventListener('click',()=>{renderCart();$('cart').showModal()});
$('open-ask').addEventListener('click',()=>$('ask').showModal());
all('[data-ask]').forEach(b=>b.addEventListener('click',()=>$('ask').showModal()));
all('[data-go]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.go;query='';$('search').value='';renderGrid();$('catalog').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}));
const bar=$('bar'),onScroll=()=>bar.classList.toggle('stuck',scrollY>40);addEventListener('scroll',onScroll,{passive:true});onScroll();
all('dialog').forEach(d=>d.addEventListener('click',ev=>{if(ev.target===d||ev.target.closest('[data-close]'))d.close()}));
$('cart-items').addEventListener('click',ev=>{
 const q=ev.target.closest('[data-qty]'),r=ev.target.closest('[data-remove]');
 const o=ev.target.closest('[data-opt]');
 if(o){const e=app.cart[o.dataset.id];e.opts=e.opts||{};const on=e.opts[o.dataset.opt]===o.dataset.val;if(on)delete e.opts[o.dataset.opt];else e.opts[o.dataset.opt]=o.dataset.val;save();Array.from(o.parentElement.querySelectorAll('[data-opt]'),b=>b.setAttribute('aria-pressed',!on&&b===o));return}
 if(q){const id=q.dataset.id,d=q.dataset.qty;app.cart[id].qty=Math.max(1,Math.min(99,app.cart[id].qty+Number(d)));save();renderCart();$('cart-items').querySelector('[data-qty="'+d+'"][data-id="'+CSS.escape(id)+'"]')?.focus()}
 else if(r){delete app.cart[r.dataset.remove];save();renderCart()}else return;
 renderGrid();
});
$('cart-items').addEventListener('input',ev=>{
 const el=ev.target.closest('[data-f]');if(!el)return;
 const e=app.cart[el.dataset.id];if(!e)return;
 e[el.dataset.f]=el.value;save();
 const box=el.closest('.sizes');if(box)box.querySelector('.frame').outerHTML=frame(e.w,e.h);
});
$('cart-form').addEventListener('submit',ev=>{
 ev.preventDefault();
 const items=lines();if(!items.length)return;
 let t='Hola, quiero pedir precio por:\n\n'+items.map(({p,e})=>{
  let l=e.qty+' x '+p.name+productCodeText(p);
  if(p.category!=='Accesorios'&&(e.w||e.h))l+='\n   Medida: '+(e.w||'?')+' x '+(e.h||'?')+' cm (ancho x alto)';
  for(const o of app.options.filter(o=>o.category===p.category))if(o.values.includes(e.opts?.[o.name]))l+='\n   '+o.name+': '+e.opts[o.name];
  if(e.note)l+='\n   '+e.note;
  return l;
 }).join('\n');
 const n=$('c-name').value.trim(),c=$('c-city').value.trim();
 if(n)t+='\n\nNombre: '+n;
 if(c)t+=(n?'\n':'\n\n')+'Localidad: '+c;
 record('presupuesto',n,c,t);
 whatsapp(t);
});
$('ask-form').addEventListener('submit',ev=>{
 ev.preventDefault();
 const w=$('a-w').value,h=$('a-h').value,n=$('a-name').value.trim();
 const t='Hola, quiero consultar por una abertura a medida.\n\n'+$('a-text').value.trim()+(w||h?'\nMedida: '+(w||'?')+' x '+(h||'?')+' cm (ancho x alto)':'')+(n?'\nNombre: '+n:'');
 record('medida',n,'',t);
 whatsapp(t);
});
document.addEventListener('error',ev=>{const i=ev.target;if(i.tagName==='IMG'&&i.closest('.shot'))i.replaceWith(Object.assign(document.createElement('span'),{className:'nophoto',textContent:'Sin foto'}))},true);
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js?v='+NORTE_VERSION,{scope:'./',updateViaCache:'none'}).catch(()=>{}));
app.renderAll=()=>{renderGrid();renderCart();renderInfo()};
app.start();
})(window.NorteApp);
