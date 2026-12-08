(function () {
  try {
    if (localStorage.getItem('zx_me')) return;
    if (sessionStorage.getItem('zx_hit')) return;
    sessionStorage.setItem('zx_hit', '1');
  } catch (e) {}
  var ref = '';
  try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
  fetch('/api/hit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ p: location.pathname, r: ref }), keepalive: true }).catch(function () {});
})();
