(function(){
  var b=document.getElementById('menu-btn'),m=document.getElementById('menu');
  function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false')}
  b.addEventListener('click',function(e){e.stopPropagation();set(!m.classList.contains('open'))});
  m.addEventListener('click',function(e){if(e.target.tagName==='A')set(false)});
  document.addEventListener('click',function(e){if(!m.contains(e.target))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);b.focus()}});
})();
(function(){['turnos-horario','brasero-menu','brasero-panel','mili-store-01','mili-store-04','distraguard-banner'].forEach(function(n){var i=new Image();i.src='/assets/zx/'+n+'.webp'})})();
