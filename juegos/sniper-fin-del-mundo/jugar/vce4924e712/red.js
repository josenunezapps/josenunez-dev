// De a dos: red local. En la app usa Wi-Fi directo entre teléfonos (Android.red*). Para pruebas, dos pestañas con #red.
export const N={on:false,host:false,ok:false,name:'',cb:null,st:null};
let bc=null;
export const can=()=>!!(window.Android&&Android.redHost)||location.hash==='#red';
const nat=()=>window.Android&&Android.redHost;
window.__red=(t,d)=>{ if(t==='conectado'){ N.ok=true; N.st&&N.st('ok',d); } else if(t==='cortado'){ const w=N.on; N.ok=false; if(w) N.st&&N.st('cortado',d); } else if(t==='sala') N.st&&N.st('sala',d); else if(t==='error') N.st&&N.st('error',d); else if(t==='m'){ let o; try{ o=JSON.parse(d); }catch(e){ return; } N.cb&&N.cb(o); } };
export function host(){ close(); N.on=true; N.host=true; if(nat()) Android.redHost(); else { bc=new BroadcastChannel('sniper'); bc.onmessage=e=>{ if(e.data==='hola'){ bc.postMessage('dale'); __red('conectado'); } else __red('m',e.data); }; } }
export function join(){ close(); N.on=true; N.host=false; if(nat()) Android.redBuscar(); else { bc=new BroadcastChannel('sniper'); bc.onmessage=e=>{ if(e.data==='dale') __red('conectado'); else if(e.data!=='hola') __red('m',e.data); }; bc.postMessage('hola'); } }
export function close(){ N.on=false; N.ok=false; if(nat()) Android.redCerrar(); if(bc){ bc.close(); bc=null; } }
export function send(o){ if(!N.ok) return; const s=JSON.stringify(o); if(nat()) Android.redEnviar(s); else bc&&bc.postMessage(s); }
