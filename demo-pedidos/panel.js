'use strict';
const key='zenix:demo-pedidos:last:v1', by=id=>document.getElementById(id);
let local;
function read(){
 try { const order=JSON.parse(localStorage.getItem(key)); if(order&&Number.isSafeInteger(order.no)&&typeof order.items==='string'&&typeof order.mode==='string'&&typeof order.done==='boolean')return order; } catch {}
 return local;
}
function save(o){local=o;try{localStorage.setItem(key,JSON.stringify(o));}catch{}}
const sample={no:104,items:'1 × Smash cheddar | Total: $15.000',mode:'Retiro en el local',done:false};
function render(o){
 if(!o)return;
 const panel=by('received');panel.replaceChildren();
 for(const [tag,label] of [['strong','Pedido #'+o.no+' · '+(o.done?'Preparado':'Pendiente')],['p',o.items],['p',o.mode+' · Cobro a cargo del local']]){
   const el=document.createElement(tag);el.textContent=label;panel.append(el);
 }
 by('done').hidden=o.done;
}
const isAdmin=!by('confirm');
if(isAdmin){
 const order=read();render(order||sample);
 if(!order){const p=document.createElement('p');p.textContent='Pedido de ejemplo. Para ver el tuyo, confirmalo desde la carta en este mismo navegador.';by('received').append(p);}
 by('done').onclick=()=>{const o={...(read()||sample),done:true};save(o);render(o);};
}
window.addEventListener('storage',e=>{if(e.key===key)render(read()||(isAdmin?sample:null));});
