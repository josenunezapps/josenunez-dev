// Lo propio de la versión web: pantalla completa, mouse, pausa, apuntar con el movimiento del teléfono e instalación.
const $ = s => document.querySelector(s), tactil = matchMedia('(pointer:coarse)').matches, raiz = document.documentElement, L = $('#lienzo');
document.body.classList.toggle('pc', !tactil);
const listo = f => window.LISTO ? f() : setTimeout(() => listo(f), 100);
const enMenu = () => !$('#menu').hidden, jugando = () => window.X?.J.jugando;

// ---- pantalla completa (en celular, además, traba la pantalla acostada)
const llena = () => document.fullscreenElement || document.webkitFullscreenElement;
async function alternar() { try { if (llena()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document); else { await (raiz.requestFullscreen || raiz.webkitRequestFullscreen).call(raiz); await screen.orientation?.lock?.('landscape').catch(() => {}); } } catch {} }
const bl = $('#w-llena'); if (!raiz.requestFullscreen && !raiz.webkitRequestFullscreen) bl.hidden = true;
bl.onclick = alternar; for (const n of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(n, () => bl.textContent = llena() ? 'Salir de pantalla completa' : 'Pantalla completa');
addEventListener('keydown', e => { if (e.code === 'KeyF' && !e.repeat && jugando()) alternar(); });

// ---- computadora: el mouse queda tomado al jugar; Esc pausa y abre el menú
const tomar = () => { if (!tactil) try { Promise.resolve(L.requestPointerLock?.()).catch(() => {}); } catch {} };
document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement === L) { X.J.tuvoMouse = true; X.J.bloqNo = false; } else { if (window.X) X.J.gatillo = false; if (jugando() && !tactil && !enMenu()) $('#menu').hidden = false; } });
$('#m-cerrar').addEventListener('click', tomar); $('#lugares').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') tomar(); });
$('#empezar').addEventListener('click', () => { document.body.classList.add('jugando'); if (!tactil) { tomar(); const t = $('#teclas'); t.hidden = false; setTimeout(() => t.classList.add('fuera'), 14000); setTimeout(() => t.hidden = true, 15000); } despierta(); });

// ---- al cambiar de pestaña se calla y suelta el gatillo; mientras se juega no se apaga la pantalla
let traba; async function despierta() { try { traba = await navigator.wakeLock?.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { if (!jugando()) return; if (document.hidden) { X.J.gatillo = false; X.son.motor(false); X.son.c?.suspend(); } else { X.son.c?.resume(); despierta(); } });

// ---- apuntar moviendo el teléfono, sumado al dedo
const bg = $('#w-giro'); let giro = false, ultimo = 0;
function mover(e) { const r = e.rotationRate; if (!giro || !r || r.alpha == null || !jugando() || enMenu() || X.J.cam) { ultimo = 0; return; } const t = performance.now(), dt = ultimo ? Math.min(.05, (t-ultimo)/1000) : 0; ultimo = t;
  const a = r.alpha*Math.PI/180, b = r.beta*Math.PI/180; if (Math.hypot(a, b) < .012) return; const ang = X.girado() ? 90 : (screen.orientation?.angle ?? window.orientation ?? 0), J = X.J, k = J.sens*Math.max(.12, X.cam.fov/52); let y, p; if (ang === 90) { y = a; p = -b; } else if (ang === 270 || ang === -90) { y = -a; p = b; } else { y = b; p = a; }
  J.yaw += y*dt*k; J.pitch = Math.max(-1.2, Math.min(1.1, J.pitch+p*dt*k)); }
if (tactil && 'DeviceMotionEvent' in window) { bg.hidden = false; bg.onclick = async () => { if (!giro && DeviceMotionEvent.requestPermission) { try { if (await DeviceMotionEvent.requestPermission() !== 'granted') return; } catch { return; } } giro = !giro; ultimo = 0; bg.setAttribute('aria-pressed', giro); try { localStorage.setItem('punto-impacto-giro', giro ? '1' : ''); } catch {} }; try { if (!DeviceMotionEvent.requestPermission && localStorage.getItem('punto-impacto-giro')) { giro = true; bg.setAttribute('aria-pressed', true); } } catch {} addEventListener('devicemotion', mover); }

// ---- instalación y juego sin conexión
let aviso; addEventListener('beforeinstallprompt', e => { e.preventDefault(); aviso = e; $('#w-instalar').hidden = false; }); $('#w-instalar').onclick = async () => { if (!aviso) return; aviso.prompt(); await aviso.userChoice; aviso = null; $('#w-instalar').hidden = true; };
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) listo(() => navigator.serviceWorker.register('sw.js').catch(() => {}));

// ---- navegadores sin WebGL 2
if (!document.createElement('canvas').getContext('webgl2')) { const b = $('#empezar'); b.textContent = 'Este navegador no puede mostrar 3D'; const ap = $('#app').style; ap.width = '100vw'; ap.height = '100vh'; }
