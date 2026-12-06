const products={cheese:['Smash cheddar',15000],bacon:['Smash bacon',16000]}, money=n=>'$'+n.toLocaleString('es-AR');
let cart={cheese:0,bacon:0};
const items=()=>Object.entries(cart).filter(([,n])=>n>0);
const summary=entries=>entries.map(([k,n])=>n+' × '+products[k][0]).join(' · ');
const total=entries=>entries.reduce((s,[k,n])=>s+products[k][1]*n,0);
function refresh(){const e=items();by('cart').textContent=e.length?summary(e)+' | Total: '+money(total(e)):'Todavía no agregaste productos.';by('confirm').disabled=by('clear').disabled=!e.length;}
document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{cart[b.dataset.add]++;refresh();by('status').textContent=products[b.dataset.add][0]+' agregada.';});
by('clear').onclick=()=>{cart={cheese:0,bacon:0};refresh();by('status').textContent='Carrito vacío.';};
by('confirm').onclick=()=>{const e=items();if(!e.length)return;const o={no:(read()?.no||103)+1,items:summary(e)+' | '+money(total(e)),mode:by('mode').value,done:false};save(o);render(o);cart={cheese:0,bacon:0};refresh();by('status').textContent='Pedido de demo recibido en el panel.';by('order').focus();};
by('done').onclick=()=>{const p=read();if(p){const o={...p,done:true};save(o);render(o);}};
render(read());
