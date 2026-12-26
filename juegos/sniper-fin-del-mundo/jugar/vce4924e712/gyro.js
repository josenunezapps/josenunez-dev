// Giroscopio: convierte el giro real del teléfono en movimiento de la mira.
// Trabaja con giros relativos entre lecturas, así sirve sentado, acostado o de pie.
import * as THREE from 'three';
const ls={get(){ try{ return localStorage.getItem('sniper2_gyro')||'off'; }catch(e){ return 'off'; } },set(v){ try{ localStorage.setItem('sniper2_gyro',v); }catch(e){} }};
export const g={mode:ls.get(),live:false,x:0,y:0,seen:0}; // mode: off | mira | siempre
const q=new THREE.Quaternion(),prev=new THREE.Quaternion(),e=new THREE.Euler(),D=Math.PI/180; let has=false,bound=false,side=()=>90;
export const setSide=f=>side=f;
function onOri(ev){ if(ev.alpha===null||ev.beta===null) return; g.seen=performance.now(); g.live=true; e.set(ev.beta*D,ev.gamma*D,ev.alpha*D,'ZXY'); q.setFromEuler(e); if(has){ const r=prev.clone().invert().multiply(q); if(r.w<0){ r.x*=-1;r.y*=-1;r.z*=-1;r.w*=-1; } const X=2*r.x,Y=2*r.y; if(Math.hypot(X,Y)<.35){ const a=side(); // ejes del teléfono -> ejes de la pantalla de juego
      let yaw,pit; if(a===90){ yaw=X; pit=-Y; } else if(a===270||a===-90){ yaw=-X; pit=Y; } else if(a===180){ yaw=-Y; pit=-X; } else { yaw=Y; pit=X; } g.x+=yaw; g.y+=pit; } } prev.copy(q); has=true; }
export function bind(){ if(bound) return; bound=true; addEventListener('deviceorientation',onOri); }
export function reset(){ g.x=g.y=0; has=false; }
export function setMode(m){ g.mode=m; ls.set(m); reset(); }
// Debe llamarse desde un toque. Devuelve 'ok' | 'bloqueado' | 'negado'
export async function enable(){ if(!('DeviceOrientationEvent' in window)) return 'bloqueado'; const C=window.claude;
  if(C&&C.use){ try{ const p=await Promise.race([C.use('permissions'),new Promise(r=>setTimeout(()=>r(null),6000))]); if(p){ let st=p.state?await p.state('motion'):''; if(st&&st.state) st=st.state; if(st==='unavailable') return 'bloqueado'; if(st!=='granted'){ setMode('mira'); const r=await p.request(['motion']); const v=r&&(r.motion||r.state||r); if(v==='denied'){ setMode('off'); return 'negado'; } if(v==='unavailable'){ setMode('off'); return 'bloqueado'; } } } }catch(err){ /* sigue: puede que el navegador igual lo permita */ } }
  for(const E of [window.DeviceOrientationEvent,window.DeviceMotionEvent]) if(E&&E.requestPermission){ try{ if(await E.requestPermission()!=='granted') return 'negado'; }catch(err){ return 'bloqueado'; } }
  bind(); const t=performance.now(); while(performance.now()-t<1600){ if(g.seen>t) return 'ok'; await new Promise(r=>setTimeout(r,80)); } return g.live?'ok':'bloqueado'; }
