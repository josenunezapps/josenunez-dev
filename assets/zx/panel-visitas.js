(function () {
  var $ = function (id) { return document.getElementById(id); };
  var pinKey = 'zx_pin';
  function pinGuardado() { try { return sessionStorage.getItem(pinKey) || ''; } catch (e) { return ''; } }
  function esMio() { try { return !!localStorage.getItem('zx_me'); } catch (e) { return false; } }
  function pintarBoton() { $('me').textContent = esMio() ? 'Contar mis visitas de este dispositivo' : 'No contar mis visitas de este dispositivo'; }
  function fila(cells, cls) {
    var tr = document.createElement('tr'); if (cls) tr.className = cls;
    cells.forEach(function (t) { var td = document.createElement('td'); td.textContent = t; tr.appendChild(td); });
    return tr;
  }
  function hora(ms) {
    var d = new Date(ms - 3 * 3600 * 1000);
    var p = function (n) { return String(n).padStart(2, '0'); };
    return p(d.getUTCDate()) + '/' + p(d.getUTCMonth() + 1) + ' ' + p(d.getUTCHours()) + ':' + p(d.getUTCMinutes());
  }
  function lugar(r) { return [r.city, r.region, r.country].filter(Boolean).join(', ') || 'Sin dato'; }
  function cargar(pin) {
    fetch('/api/visitas', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pin: pin }) })
      .then(function (r) { return r.json().then(function (j) { return { st: r.status, j: j }; }); })
      .then(function (x) {
        if (!x.j.ok) {
          $('panel').hidden = true;
          $('err').textContent = x.st === 401 ? 'PIN incorrecto.' : x.st === 429 ? 'Demasiados intentos. Esperá unos minutos.' : x.j.error === 'sin_base' ? 'Falta conectar la base de datos (binding VISITAS) en Cloudflare Pages.' : 'No se pudo cargar.';
          try { sessionStorage.removeItem(pinKey); } catch (e) {}
          return;
        }
        try { sessionStorage.setItem(pinKey, pin); } catch (e) {}
        $('err').textContent = ''; $('f').hidden = true; $('panel').hidden = false;
        ['hoy', 'ayer', 'd7', 'd30', 'total'].forEach(function (k) { $(k).textContent = x.j[k]; });
        var c = $('ciudades'); c.textContent = '';
        x.j.ciudades.forEach(function (r) { c.appendChild(fila([r.city ? r.city + (r.country ? ', ' + r.country : '') : 'Sin dato', r.n])); });
        if (!x.j.ciudades.length) c.appendChild(fila(['Todavía no hay visitas registradas.', '']));
        var t = $('recientes'); t.textContent = '';
        x.j.recientes.forEach(function (r) { t.appendChild(fila([hora(r.at), lugar(r), r.device, r.ref || 'directo'], r.bot ? 'bot' : '')); });
        pintarBoton();
      })
      .catch(function () { $('err').textContent = 'Sin conexión.'; });
  }
  $('f').addEventListener('submit', function (e) { e.preventDefault(); cargar($('pin').value); });
  $('reload').addEventListener('click', function () { cargar(pinGuardado()); });
  $('me').addEventListener('click', function () {
    try { if (esMio()) localStorage.removeItem('zx_me'); else localStorage.setItem('zx_me', '1'); } catch (e) {}
    pintarBoton();
  });
  if (pinGuardado()) cargar(pinGuardado());
})();
