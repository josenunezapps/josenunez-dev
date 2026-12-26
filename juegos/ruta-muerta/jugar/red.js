// De a dos en la web: los dos navegadores se conectan directo entre sí (WebRTC).
// El servidor solo sirve para encontrarse con el código; después no pasa nada del juego por ahí.
(() => {
  if (!window.RTCPeerConnection) return;
  const URL_ = '/juegos/ruta-muerta/sala', ICE = [{ urls: 'stun:stun.cloudflare.com:3478' }, { urls: 'stun:stun.l.google.com:19302' }];
  const T = 15000;
  let turno = 0, pc = null, dc = null, sala = null, arma = '';
  const avisar = (k, d) => { try { window.NETRX && window.NETRX(k, d || ''); } catch (e) { console.error(e); } };
  const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
  async function pedir(b) {
    const r = await fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) throw Object.assign(new Error(j.error || 'red'), { cod: j.error || 'red' });
    return j;
  }
  function soltarPc() {
    const p = pc, d = dc; pc = dc = null; arma = '';
    if (d) { d.onopen = d.onmessage = d.onclose = null; try { d.close(); } catch (e) { } }
    if (p) { p.onconnectionstatechange = p.ondatachannel = null; try { p.close(); } catch (e) { } }
  }
  // espera a tener las direcciones propias (o 3 segundos) para mandar todo junto
  const listo = (p) => new Promise((r) => { if (p.iceGatheringState === 'complete') return r(); const t = setTimeout(r, 3000); p.onicegatheringstatechange = () => { if (p.iceGatheringState === 'complete') { clearTimeout(t); r(); } }; });
  function canal(d, t, caer) {
    dc = d;
    d.onopen = () => { if (t === turno && dc === d) avisar('up'); };
    d.onmessage = (e) => {
      if (t !== turno || dc !== d || typeof e.data !== 'string') return;
      arma += e.data.slice(1);
      if (arma.length > 4e6) { arma = ''; return; }
      if (e.data[0] === '.') { const m = arma; arma = ''; avisar('msg', m); }
    };
    d.onclose = () => { if (t === turno && dc === d) caer(); };
  }
  async function abrir(t) {
    soltarPc();
    const p = pc = new RTCPeerConnection({ iceServers: ICE });
    let ya = false;
    const caer = () => { if (ya || t !== turno || pc !== p) return; ya = true; soltarPc(); avisar('down'); esperar(t); };
    canal(p.createDataChannel('ruta', { ordered: true }), t, caer);
    p.onconnectionstatechange = () => { if (p.connectionState === 'failed') caer(); };
    await p.setLocalDescription(await p.createOffer());
    await listo(p);
    return p;
  }
  async function esperar(t) {
    let fallas = 0;
    while (t === turno) {
      try {
        const p = await abrir(t);
        if (t !== turno) return;
        if (!sala) { const j = await pedir({ a: 'crear', sdp: p.localDescription.sdp }); if (t !== turno) { pedir({ a: 'cerrar', codigo: j.codigo, clave: j.clave }).catch(() => { }); return; } sala = j; avisar('cod', j.codigo); }
        else await pedir({ a: 'renovar', codigo: sala.codigo, clave: sala.clave, sdp: p.localDescription.sdp });
        fallas = 0;
        const t0 = Date.now();
        while (t === turno && pc === p) {
          await dormir(Date.now() - t0 < 300000 ? 2000 : 5000);
          if (t !== turno || pc !== p) return;
          const j = await pedir({ a: 'mirar', codigo: sala.codigo, clave: sala.clave });
          if (!j.sdp) { if (Date.now() - t0 > 1500000) break; continue; }
          await p.setRemoteDescription({ type: 'answer', sdp: j.sdp });
          for (const f = Date.now() + T; Date.now() < f && t === turno && pc === p && dc && dc.readyState !== 'open';) await dormir(200);
          if (t !== turno || pc !== p || (dc && dc.readyState === 'open')) return;
          break; // no conectó: se arma de nuevo con el mismo código
        }
      } catch (e) {
        if (t !== turno) return;
        if (e.cod === 'no_esta') sala = null;
        if (++fallas === 2) avisar('err', 'No se pudo abrir la partida de a dos. Podés seguir jugando solo.');
        if (fallas > 5) return;
        await dormir(2500 * fallas);
      }
    }
  }
  async function entrar(codigo, t) {
    for (let i = 0; i < 4 && t === turno; i++) {
      try {
        const j = await pedir({ a: 'pedir', codigo });
        if (t !== turno) return;
        soltarPc();
        const p = pc = new RTCPeerConnection({ iceServers: ICE });
        let abierto = false;
        const caer = () => { if (t !== turno || pc !== p) return; soltarPc(); if (abierto) avisar('down'); };
        p.ondatachannel = (e) => { canal(e.channel, t, caer); const f = e.channel.onopen; e.channel.onopen = () => { abierto = true; f(); }; if (e.channel.readyState === 'open') { e.channel.onopen = null; abierto = true; f(); } };
        p.onconnectionstatechange = () => { if (p.connectionState === 'failed') caer(); };
        await p.setRemoteDescription({ type: 'offer', sdp: j.sdp });
        await p.setLocalDescription(await p.createAnswer());
        await listo(p);
        if (t !== turno) return;
        await pedir({ a: 'responder', codigo, sdp: p.localDescription.sdp });
        for (const f = Date.now() + T; Date.now() < f && t === turno && pc === p && !abierto;) await dormir(200);
        if (abierto || t !== turno) return;
        soltarPc();
        avisar('err', 'Todavía no conecta. Pruebo de nuevo…');
        await dormir(4000);
      } catch (e) {
        if (t !== turno) return;
        soltarPc();
        if (e.cod === 'ocupada') { avisar('err', 'Conectando… esperá unos segundos.'); await dormir(4000); continue; }
        avisar('err', e.cod === 'no_esta' ? 'No encontré esa partida. Fijate que el código esté bien.' : e.cod === 'espera' ? 'Muchos intentos seguidos. Esperá un minuto y probá de nuevo.' : 'No hay conexión con el servidor. Probá de nuevo.');
        return;
      }
    }
    if (t === turno) avisar('err', 'No se pudieron conectar. Probá con los dos en el mismo wifi.');
  }
  window.Red = {
    web: true,
    crear() { this.cerrar(); esperar(turno); },
    unir(c) { this.cerrar(); entrar(c, turno); },
    enviar(m) {
      const d = dc;
      if (!d || d.readyState !== 'open') return;
      if (d.bufferedAmount > 3e6) { d.close(); return; }
      try { let i = 0; for (; m.length - i > 14000; i += 14000) d.send('+' + m.slice(i, i + 14000)); d.send('.' + m.slice(i)); } catch (e) { console.error(e); }
    },
    soltar() { const s = sala, t = turno; soltarPc(); if (s) esperar(t); },
    cerrar() { turno++; const s = sala; sala = null; soltarPc(); if (s) pedir({ a: 'cerrar', codigo: s.codigo, clave: s.clave }).catch(() => { }); }
  };
})();
