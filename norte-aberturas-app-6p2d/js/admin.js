/* Norte Aberturas · Panel de catálogo (autogestión), página admin/.
   No se enlaza desde la tienda. Usa el núcleo de js/nucleo.js (window.NorteApp). */
(function(app){
'use strict';
const {$,all,esc,safeImg,formatPrice,normalizeProductCode,isValidProductCode,hasDuplicateProductCodes,
 CATEGORIES,FIXED_CATEGORIES,STORE,CART_STORE,CATEGORY_STORE,fresh,cleanCategory,buildCategoryList,
 setCategories,syncAdminCategories,normalize,getStored,setStored,cleanCart,toast}=app;
const renderAll=()=>renderAdmin();
let editing=null,uploaded=null;
const dialog=id=>$(id);
/* Botones en lugar del desplegable del teléfono; el select oculto guarda el valor. */
function paintChips(id){
 const sel=$(id);
 document.querySelector('.chips[data-for="'+id+'"]').innerHTML=Array.from(sel.options,o=>'<button type="button" data-value="'+esc(o.value)+'" aria-pressed="'+(o.value===sel.value)+'">'+esc(o.value?o.text:'Todas')+'</button>').join('');
}
function renderAdmin(){
 const sel=$('admin-filter'),chosen=sel.value;
 sel.innerHTML='<option value="">Todas las categorías</option>'+CATEGORIES.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('');
 sel.value=CATEGORIES.includes(chosen)?chosen:'';
 paintChips('admin-filter');
 const q=$('admin-product-search').value.trim().toLocaleLowerCase('es-AR'),cat=sel.value;
 const only=$('admin-noprice').checked;
 $('noprice-count').textContent='('+app.products.filter(p=>p.price===null).length+')';
 const list=app.products.filter(p=>(!cat||p.category===cat)&&(!only||p.price===null)&&[p.name,p.code,p.category,p.description].some(v=>String(v||'').toLocaleLowerCase('es-AR').includes(q)));
 $('admin-search-summary').textContent=list.length+' de '+app.products.length+' productos';
 $('remove-category').hidden=!cat||FIXED_CATEGORIES.includes(cat)||app.products.some(p=>p.category===cat);
 $('admin-list').innerHTML=list.length?list.map(p=>{
  const image=safeImg(p.image);
  const id=esc(p.id),name=esc(p.name);
  return '<div class="row">'+(image?'<img loading="lazy" src="'+esc(image)+'" alt="">':'<span class="nophoto">Sin foto</span>')+'<div class="row-name"><b>'+name+'</b><small>'+esc(p.category)+(p.code?', código '+esc(p.code):'')+'</small></div><label class="row-price">Precio $<input type="number" inputmode="numeric" min="0" max="999999999" step="1" placeholder="A cotizar" data-price="'+id+'" value="'+(p.price??'')+'"></label><div class="row-actions"><button class="btn" type="button" data-edit="'+id+'">Editar</button><button class="btn danger" type="button" data-delete="'+id+'">Quitar</button></div></div>';
 }).join(''):'<p>No hay productos para mostrar.</p>';
}
function savePrice(input){
 const p=app.products.find(x=>x.id===input.dataset.price);if(!p)return;
 const raw=input.value.trim(),value=raw===''?null:Math.round(Number(raw));
 if(input.validity.badInput||(value!==null&&!(value>=0&&value<=999999999))){input.value=p.price??'';return toast('Precio no válido')}
 if(value===p.price)return;
 const next=app.products.map(x=>x.id===p.id?{...x,price:value}:x);
 if(!setStored(STORE,next))return;
 app.products=next;
 $('noprice-count').textContent='('+next.filter(x=>x.price===null).length+')';
 toast(value===null?p.name+': a cotizar':'Precio guardado: '+formatPrice(value));
}
function createAdminCategory(e){
 e.preventDefault();
 const name=cleanCategory($('admin-category-name').value);
 if(!name)return toast('Ingresá un nombre válido para la categoría');
 if(CATEGORIES.some(c=>c.toLocaleLowerCase('es-AR')===name.toLocaleLowerCase('es-AR')))return toast('Esa categoría ya existe');
 if(CATEGORIES.length>=24)return toast('Máximo 24 categorías en esta demostración');
 if(!setStored(CATEGORY_STORE,CATEGORIES.slice(FIXED_CATEGORIES.length).concat(name)))return;
 CATEGORIES.push(name);syncAdminCategories();dialog('category-dialog').close();renderAll();toast('Categoría creada: '+name);
}
function removeAdminCategory(){
 const name=$('admin-filter').value;
 if(!name||FIXED_CATEGORIES.includes(name)||app.products.some(p=>p.category===name))return;
 if(!confirm('¿Eliminar la categoría vacía "'+name+'"?'))return;
 const next=CATEGORIES.filter(c=>c!==name);
 if(!setStored(CATEGORY_STORE,next.slice(FIXED_CATEGORIES.length)))return;
 CATEGORIES.splice(0,CATEGORIES.length,...next);syncAdminCategories();renderAll();toast('Categoría eliminada');
}
function editProduct(id){editing=id||null;uploaded=null;const p=app.products.find(x=>x.id===id);$('admin-form-title').textContent=p?'Editar producto':'Nuevo producto';$('admin-form').reset();$('admin-name').value=p?.name||'';$('admin-code').value=p?.code||'';syncAdminCategories();$('admin-category').value=p?.category||$('admin-filter').value||'Puertas';paintChips('admin-category');$('admin-price').value=p?.price??'';$('admin-description').value=p?.description||'';$('admin-image').value=p&&p.image&&!p.image.startsWith('data:')?p.image:'';dialog('product-dialog').showModal()}
function deleteProduct(id){let p=app.products.find(x=>x.id===id);if(!p||!confirm('¿Quitar "'+p.name+'" del catálogo?'))return;const next=app.products.filter(x=>x.id!==id);if(!setStored(STORE,next))return;app.products=next;delete app.cart[id];cleanCart();renderAll();toast('Producto quitado')}
async function photoToDataURL(file){if(file.size>8*1024*1024)throw Error('La foto supera 8 MB');if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('Formato no admitido');return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=()=>reject(Error('No se pudo leer la imagen'));reader.onload=()=>{const image=new Image();image.onerror=()=>reject(Error('Imagen inválida'));image.onload=()=>{let scale=Math.min(1,850/Math.max(image.width,image.height));const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(image.width*scale));cv.height=Math.max(1,Math.round(image.height*scale));cv.getContext('2d').drawImage(image,0,0,cv.width,cv.height);resolve(cv.toDataURL('image/webp',.66))};image.src=reader.result};reader.readAsDataURL(file)})}
async function saveProduct(e){e.preventDefault();const nm=$('admin-name').value.trim();if(!nm)return toast('Completá el nombre del producto');if(!editing&&app.products.length>=150)return toast('Máximo 150 productos en la demo');
const rawCode=$('admin-code').value.trim();
const code=normalizeProductCode(rawCode);
if(rawCode.length>32||!isValidProductCode(code)){toast('Código inválido: hasta 32 caracteres, sin espacios ni símbolos especiales');$('admin-code').focus();return;}
if(code&&app.products.some(p=>p.id!==editing&&normalizeProductCode(p.code)===code)){toast('Este código ya está asignado a otro producto');$('admin-code').focus();return;}
const before=app.products.find(x=>x.id===editing);let image=$('admin-image').value.trim();if(image&&!safeImg(image))return toast('La foto debe tener una URL HTTPS válida');if(uploaded)image=uploaded;else if(before&&before.image.startsWith('data:')&&!image)image=before.image;else if(before&&!image)image=before.image;
if(!CATEGORIES.includes($('admin-category').value))return toast('Elegí un categoría válido');
let rawPrice=$('admin-price').value.trim(),p=normalize({id:editing||('p'+Date.now()+'_'+Math.random().toString(36).slice(2,8)),name:nm,code,category:$('admin-category').value,description:$('admin-description').value.trim(),price:rawPrice===''?null:Number(rawPrice),image});if(!p)return;const next=editing?app.products.map(x=>x.id===editing?p:x):[p,...app.products];if(!setStored(STORE,next))return;app.products=next;editing=null;uploaded=null;dialog('product-dialog').close();renderAll();toast('Producto guardado')}
/* PDF de respaldo administrativo: genera un archivo legible sin alterar datos locales. */
let nortePdfLibraryPromise=null;
function norteLoadPdfLibrary(){
 if(window.jspdf&&window.jspdf.jsPDF)return Promise.resolve(window.jspdf.jsPDF);
 if(nortePdfLibraryPromise)return nortePdfLibraryPromise;
 nortePdfLibraryPromise=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src=new URL('vendor/jspdf.umd.min.js',app.ROOT).href;
  script.async=true;
  script.onload=()=>window.jspdf?.jsPDF?resolve(window.jspdf.jsPDF):reject(Error('La biblioteca de PDF no se pudo iniciar'));
  script.onerror=()=>reject(Error('No se pudo cargar el generador de PDF. Revisá la conexión a Internet.'));
  document.head.appendChild(script);
 }).catch(err=>{nortePdfLibraryPromise=null;throw err;});
 return nortePdfLibraryPromise;
}
function nortePdfText(value){
 return String(value??'').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/[\u2012-\u2015]/g,'-').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2022\u2026]/g,' ').replace(/[\ud800-\udfff]/g,'').trim();
}
async function nortePdfPhoto(src){
 if(!src||!(/^(https:\/\/|data:image\/)/i.test(src)))return null;
 return new Promise(resolve=>{
  const image=new Image();
  let finished=false;
  const finish=data=>{if(finished)return;finished=true;clearTimeout(timeout);image.onload=null;image.onerror=null;resolve(data);};
  const timeout=setTimeout(()=>finish(null),3200);
  image.crossOrigin='anonymous';
  image.onload=()=>{
   try{
    const canvas=document.createElement('canvas');
    const scale=Math.min(1,420/Math.max(image.naturalWidth||image.width,image.naturalHeight||image.height));
    canvas.width=Math.max(1,Math.round((image.naturalWidth||image.width)*scale));
    canvas.height=Math.max(1,Math.round((image.naturalHeight||image.height)*scale));
    canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
    finish({data:canvas.toDataURL('image/jpeg',.64),width:canvas.width,height:canvas.height});
   }catch{finish(null);}
  };
  image.onerror=()=>finish(null);
  image.src=src;
 });
}
async function nortePreparePdfPhotos(items){
 const photos=new Map();
 const entries=items.map(p=>[p.id,safeImg(p.image)]).filter(([,url])=>!!url);
 let next=0;
 await Promise.all(Array.from({length:Math.min(6,entries.length)},async()=>{
  while(next<entries.length){
   const [id,url]=entries[next++];
   photos.set(id,await nortePdfPhoto(url));
  }
 }));
 return photos;
}
async function exportPDF(){
 const button=$('export-pdf');
 if(button.disabled)return;
 const label=button.textContent;
 button.disabled=true;
 button.textContent='Preparando PDF…';
 try{
  const JsPDF=await norteLoadPdfLibrary();
  const reportProducts=app.products.map(p=>({...p}));
  const reportCategories=CATEGORIES.slice();
  const photos=await nortePreparePdfPhotos(reportProducts);
  const pdf=new JsPDF({unit:'mm',format:'a4',orientation:'portrait',compress:true,putOnlyUsedFonts:true});
  pdf.setProperties({title:'Norte Aberturas - Catálogo administrativo',subject:'Respaldo legible del catálogo de productos',author:'Norte Aberturas'});
  const W=210,H=297,M=17,R=W-M;
  const dark=[22,54,41],forest=[42,83,61],gold=[183,136,80],mute=[91,109,96];
  const rgb=c=>pdf.setTextColor(...c);
  const fill=c=>pdf.setFillColor(...c);
  const rule=(y)=>{pdf.setDrawColor(220,226,216);pdf.setLineWidth(.25);pdf.line(M,y,R,y);};
  const tx=(val,x,y,size=10,font='helvetica',weight='normal',color=dark)=>{
   pdf.setFont(font,weight);pdf.setFontSize(size);rgb(color);pdf.text(nortePdfText(val),x,y);
  };
  function pageHeader(category,index){
   fill(dark);pdf.rect(0,0,W,19,'F');
   tx('NORTE ABERTURAS',M,12,10,'helvetica','bold',[255,253,247]);
   pdf.setFont('helvetica','normal');pdf.setFontSize(8);rgb([225,211,190]);pdf.text('COPIA ADMINISTRATIVA · '+(index+1).toString().padStart(2,'0'),R,12,{align:'right'});
   pdf.setFont('times','normal');pdf.setFontSize(27);rgb(dark);
   const catLines=pdf.splitTextToSize(nortePdfText(category),175);
   pdf.text(catLines,M,37);
   const bottom=37+(catLines.length-1)*9;
   fill(gold);pdf.rect(M,bottom+4,19,1,'F');
   tx('FICHAS DE PRODUCTOS',M,bottom+12,8,'helvetica','bold',mute);
   return bottom+19;
  }
  // Carátula del informe.
  fill(dark);pdf.rect(0,0,W,78,'F');
  fill(gold);pdf.rect(M,19,25,1.1,'F');
  tx('NORTE ABERTURAS',M,31,12,'helvetica','bold',[255,253,247]);
  tx('CATÁLOGO',M,48,32,'times','normal',[255,253,247]);
  tx('ADMINISTRATIVO',M,62,22,'times','normal',[231,212,180]);
  tx('Documento de respaldo · Uso interno',M,72,9,'helvetica','normal',[226,229,217]);
  const when=new Date().toLocaleString('es-AR',{dateStyle:'medium',timeStyle:'short'});
  tx('Generado: '+when,M,91,9,'helvetica','normal',mute);
  rule(96);
  fill([240,245,237]);pdf.roundedRect(M,105,84,26,2,2,'F');
  fill([246,242,235]);pdf.roundedRect(M+92,105,84,26,2,2,'F');
  tx(String(reportCategories.length),M+9,118,19,'times','normal',dark);
  tx('APARTADOS',M+29,118,9,'helvetica','bold',mute);
  tx(String(reportProducts.length),M+101,118,19,'times','normal',dark);
  tx('PRODUCTOS',M+121,118,9,'helvetica','bold',mute);
  tx('ÍNDICE DE CATEGORÍAS',M,149,11,'helvetica','bold',dark);
  let indexY=160;
  reportCategories.forEach((cat,i)=>{
   if(indexY>264){pdf.addPage();indexY=35;tx('ÍNDICE DE CATEGORÍAS (CONTINUACIÓN)',M,22,11,'helvetica','bold',dark);}
   tx((i+1).toString().padStart(2,'0'),M,indexY,10,'helvetica','bold',gold);
   const category=pdf.splitTextToSize(nortePdfText(cat),112);
   tx(category[0]||cat,M+17,indexY,10,'helvetica','normal',dark);
   pdf.setFont('helvetica','normal');pdf.setFontSize(9);rgb(mute);pdf.text(String(reportProducts.filter(p=>p.category===cat).length)+' productos',R,indexY,{align:'right'});
   rule(indexY+3);indexY+=8;
  });
  // Fichas agrupadas, incluyendo categorías vacías.
  reportCategories.forEach((category,categoryIndex)=>{
   pdf.addPage();
   let y=pageHeader(category,categoryIndex);
   const group=reportProducts.filter(p=>p.category===category);
   if(!group.length){tx('Este categoría todavía no tiene productos cargados.',M,y+13,10,'helvetica','normal',mute);return;}
   group.forEach((product,i)=>{
    const titleLines=pdf.splitTextToSize(nortePdfText(product.name)||'Sin nombre',113);
    const description=String(product.description||'').trim();
    const descLines=pdf.splitTextToSize(nortePdfText(description)||'Sin descripción cargada',108);
    const photo=photos.get(product.id);
    const hasLink=/^https:\/\//i.test(String(product.image||''));
    const cardHeight=Math.max(79,56+titleLines.length*6+descLines.length*4.25+(hasLink?8:0));
    if(y+cardHeight>H-22){pdf.addPage();y=pageHeader(category,categoryIndex);}
    fill([250,251,247]);pdf.setDrawColor(217,227,216);pdf.setLineWidth(.3);
    pdf.roundedRect(M,y,R-M,cardHeight-5,2,2,'FD');
    fill(gold);pdf.rect(M+6,y+9,14,.8,'F');
    const imageX=M+7,imageY=y+16,imageW=45,imageH=42;
    fill([231,237,229]);pdf.roundedRect(imageX,imageY,imageW,imageH,1,1,'F');
    if(photo?.data){
     try{
      const ratio=photo.width/photo.height;let dw=imageW,dh=dw/ratio;
      if(dh>imageH){dh=imageH;dw=dh*ratio;}
      pdf.addImage(photo.data,'JPEG',imageX+(imageW-dw)/2,imageY+(imageH-dh)/2,dw,dh,undefined,'FAST');
     }catch{tx('IMAGEN',imageX+9,imageY+22,9,'helvetica','bold',mute);}
    }else{
     tx(product.image?'Foto de':'Sin imagen',imageX+5,imageY+19,9,'helvetica','normal',mute);
     if(product.image)tx('referencia',imageX+5,imageY+25,9,'helvetica','normal',mute);
    }
    const x=M+60;
    tx('ARTÍCULO '+String(i+1).padStart(2,'0'),x,y+14,8,'helvetica','bold',gold);
    pdf.setFont('helvetica','bold');pdf.setFontSize(12);rgb(dark);
    pdf.text(titleLines,x,y+22);
    let detailY=y+23+titleLines.length*6;
    tx('Código interno: '+(product.code||'Sin código'),x,detailY,9,'helvetica','normal',forest);detailY+=6;
    tx('Precio: '+(product.price==null?'A consultar':new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:0}).format(product.price)),x,detailY,9,'helvetica','normal',forest);detailY+=7;
    tx('DESCRIPCIÓN',x,detailY,8,'helvetica','bold',mute);detailY+=5;
    pdf.setFont('helvetica','normal');pdf.setFontSize(8.5);rgb(dark);
    pdf.text(descLines,x,detailY,{lineHeightFactor:1.24});
    detailY+=descLines.length*4.25+3;
    if(hasLink){
     tx('Abrir foto original (enlace)',x,detailY,8,'helvetica','normal',forest);
     pdf.link(x,detailY-4,108,6,{url:product.image});
    }
    y+=cardHeight+5;
   });
  });
  for(let page=1;page<=pdf.getNumberOfPages();page++){
   pdf.setPage(page);
   rule(H-16);
   tx('NORTE ABERTURAS · Respaldo interno. El archivo JSON permite restaurar los datos.',M,H-10,7,'helvetica','normal',mute);
   pdf.setFont('helvetica','normal');pdf.setFontSize(7);rgb(mute);pdf.text(page+' / '+pdf.getNumberOfPages(),R,H-10,{align:'right'});
  }
  pdf.save('norte-aberturas-catalogo-administrativo-'+new Date().toISOString().slice(0,10)+'.pdf');
  toast('Se descargó el catálogo completo en PDF');
 }catch(err){
  console.error('No se pudo exportar el catálogo a PDF',err);
  toast('Error al generar PDF. Revisá la conexión y volvé a intentar.');
  alert('No se pudo generar el PDF. '+(err?.message||'Volvé a intentar con conexión a Internet.')+' El respaldo JSON sigue disponible.');
 }finally{
  button.disabled=false;button.textContent=label;
 }
}


/* Excel (XLSX) local; no requiere CDN ni cambia datos durante la exportación. */
const NORTE_XLSX_FIELDS=['ID interno','Código','Producto','Categoría','Precio (ARS)','Descripción','Foto URL HTTPS'];
let norteXLSXPromise=null;
function norteGetXLSX(){
 if(window.XLSX?.utils&&window.XLSX?.writeFile)return Promise.resolve(window.XLSX);
 if(norteXLSXPromise)return norteXLSXPromise;
 norteXLSXPromise=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src=new URL('vendor/xlsx.full.min.js',app.ROOT).href;script.async=true;
  script.onload=()=>window.XLSX?.utils&&window.XLSX?.writeFile?resolve(window.XLSX):reject(Error('El lector Excel no inició'));
  script.onerror=()=>reject(Error('No se pudo cargar el lector Excel de la app'));
  document.head.appendChild(script);
 }).catch(err=>{norteXLSXPromise=null;throw err});
 return norteXLSXPromise;
}
const norteCell=x=>String(x??'').trim();
function nortePriceExcel(v){
 if(v==null||norteCell(v)==='')return null;
 if(typeof v==='number'){if(!Number.isFinite(v)||v<0||v>999999999)throw Error('Precio fuera de rango');return Math.round(v);}
 const text=norteCell(v).replace(/[$\s]/g,'');
 const fixed=text.includes(',')?text.replace(/\./g,'').replace(',','.'):
 (/^\d{1,3}(?:\.\d{3})+$/.test(text)?text.replace(/\./g,''):text);
 const value=Number(fixed);
 if(!Number.isFinite(value)||value<0||value>999999999)throw Error('Precio no válido: '+v);
 return Math.round(value);
}
function norteWorkbookExcel(XLSX,template){
 const book=XLSX.utils.book_new();
 const data=template?[]:app.products.map(p=>[p.id||'',p.code||'',p.name,p.category,p.price??'',p.description||'',String(p.image||'').startsWith('https://')?p.image:'']);
 const sheet=XLSX.utils.aoa_to_sheet([NORTE_XLSX_FIELDS,...(data.length?data:[['','','','','','','']])]);
 sheet['!cols']=[{wch:22},{wch:19},{wch:40},{wch:22},{wch:18},{wch:67},{wch:86}];
 if(data.length)sheet['!autofilter']={ref:'A1:G'+(data.length+1)};
 XLSX.utils.book_append_sheet(book,sheet,'Productos');
 const instructions=[
  ['NORTE ABERTURAS | GUÍA DE IMPORTACIÓN'],
  ['Editá solamente la hoja Productos y no modifiques sus encabezados.'],
  ['Para crear productos nuevos, dejá ID interno vacío. Para actualizar, conservá el ID.'],
  ['Código: opcional y único, hasta 32 caracteres; usá letras, números, guiones, barras, puntos o guion bajo.'],
  ['La columna Categoría acepta categorías nuevos; se crearán al importar (máximo 24).'],
  ['Precio (ARS): solo el número. En blanco indica precio a consultar.'],
  ['Foto URL HTTPS: poné el enlace público directo a la imagen. No pegues fotos dentro de las celdas.'],
  ['En una actualización, si Foto URL queda en blanco, la foto anterior se conserva.'],
  ['Para cargar fotos de archivos, usá Cargar fotos por código: por ejemplo PTA-001.jpg.'],
  ['Las fotos locales no se exportan dentro del Excel; usá JSON para un respaldo de los datos de la demo.'],
  ['La importación agrega o actualiza productos en el navegador actual; no sincroniza otros dispositivos.']
 ];
 const guide=XLSX.utils.aoa_to_sheet(instructions);guide['!cols']=[{wch:120}];
 XLSX.utils.book_append_sheet(book,guide,'Instrucciones');
 const cats=XLSX.utils.aoa_to_sheet([['Categorías disponibles'],...CATEGORIES.map(x=>[x])]);
 cats['!cols']=[{wch:35}];XLSX.utils.book_append_sheet(book,cats,'Categorias');
 return book;
}
async function norteDownloadExcel(template){
 const button=$(template?'template-excel':'export-excel');if(button.disabled)return;
 const name=button.textContent;button.disabled=true;button.textContent='Preparando Excel…';
 try{
  const xlsx=await norteGetXLSX();
  xlsx.writeFile(norteWorkbookExcel(xlsx,template),template?'norte-aberturas-plantilla.xlsx':'norte-aberturas-catalogo-'+new Date().toISOString().slice(0,10)+'.xlsx',{bookType:'xlsx',compression:true});
  toast(template?'Plantilla Excel preparada':'Catálogo Excel descargado');
 }catch(err){console.error(err);alert('No se pudo generar el Excel: '+err.message)}
 finally{button.disabled=false;button.textContent=name;}
}
function nortePlanExcelImport(rows,baseProducts=app.products,baseCategories=CATEGORIES){
 if(!rows?.length)throw Error('La hoja Productos está vacía');
 for(let i=0;i<NORTE_XLSX_FIELDS.length;i++)if(norteCell(rows[0][i])!==NORTE_XLSX_FIELDS[i])throw Error('No cambies los encabezados de la plantilla: '+NORTE_XLSX_FIELDS[i]);
 const entries=rows.slice(1).filter(row=>Array.isArray(row)&&row.some(v=>norteCell(v)!==''));
 if(!entries.length)throw Error('No hay productos para importar');
 if(entries.length>150)throw Error('Máximo 150 filas de productos');
 const pending=baseProducts.map(p=>({...p})),categories=baseCategories.slice(),touched=new Set();
 let created=0,updated=0,keptPhotos=0,linkedPhotos=0;
 for(let i=0;i<entries.length;i++){
  const values=entries[i],c=values.map(norteCell),num=i+2;
  const [id,rawCode,name,rawCategory,_,description,rawPhoto]=c;
  if(!name||name.length>100)throw Error('Fila '+num+': nombre obligatorio, máximo 100 caracteres');
  if(description.length>350)throw Error('Fila '+num+': descripción demasiado larga');
  const categoryName=cleanCategory(rawCategory);
  if(!categoryName||rawCategory.length>45)throw Error('Fila '+num+': categoría no válida');
  let category=categories.find(x=>x.toLocaleLowerCase('es-AR')===categoryName.toLocaleLowerCase('es-AR'));
  if(!category){if(categories.length>=24)throw Error('El catálogo permite 24 categorías como máximo');category=categoryName;categories.push(category);}
  const code=normalizeProductCode(rawCode);
  if(id.length>90||rawCode.length>32||!isValidProductCode(code))throw Error('Fila '+num+': ID o código inválido');
  const price=nortePriceExcel(values[4]);
  if(rawPhoto&&!/^https:\/\//i.test(rawPhoto))throw Error('Fila '+num+': la foto necesita URL HTTPS');
  if(rawPhoto&&!safeImg(rawPhoto))throw Error('Fila '+num+': URL de foto inválida');
  let index=id?pending.findIndex(p=>p.id===id):-1;
  if(index<0&&code)index=pending.findIndex(p=>normalizeProductCode(p.code)===code);
  if(index<0&&!id&&!code){
   const similar=pending.map((p,k)=>({p,k})).filter(v=>v.p.name.toLocaleLowerCase('es-AR')===name.toLocaleLowerCase('es-AR')&&v.p.category.toLocaleLowerCase('es-AR')===category.toLocaleLowerCase('es-AR'));
   if(similar.length===1)index=similar[0].k;
  }
  const before=index<0?null:pending[index];
  const finalId=before?.id||id||('excel_'+Date.now().toString(36)+'_'+i+'_'+Math.random().toString(36).slice(2,7));
  if(touched.has(finalId))throw Error('Fila '+num+': producto repetido dentro del Excel');
  touched.add(finalId);
  const image=rawPhoto?safeImg(rawPhoto):(before?.image||'');
  if(rawPhoto)linkedPhotos++;else if(before?.image)keptPhotos++;
  const item={id:finalId,name,code:code||before?.code||'',category,price,description,image};
  if(index>=0){pending[index]=item;updated++;}else{pending.push(item);created++;}
 }
 if(pending.length>150)throw Error('El catálogo resultante supera 150 productos');
 if(new Set(pending.map(p=>p.id)).size!==pending.length||hasDuplicateProductCodes(pending))throw Error('Hay IDs o códigos de producto duplicados');
 return {pending,categories,created,updated,keptPhotos,linkedPhotos};
}
async function norteImportExcel(e){
 const file=e.target.files?.[0];e.target.value='';if(!file)return;
 if(!/\.xlsx$/i.test(file.name)||file.size>6*1024*1024)return alert('Seleccioná un archivo .xlsx de hasta 6 MB');
 const btn=$('import-excel');if(btn.disabled)return;
 const label=btn.textContent;btn.disabled=true;btn.textContent='Leyendo Excel…';
 try{
  const XLSX=await norteGetXLSX();
  const book=XLSX.read(await file.arrayBuffer(),{type:'array',cellDates:false});
  if(!book.Sheets.Productos)throw Error('La planilla necesita una hoja llamada Productos');
  const rows=XLSX.utils.sheet_to_json(book.Sheets.Productos,{header:1,defval:'',blankrows:false,raw:true});
  const plan=nortePlanExcelImport(rows);
  const message='Nuevos: '+plan.created+'. Actualizados: '+plan.updated+'. Categorías: '+plan.categories.length+'. Fotos conservadas: '+plan.keptPhotos+'. URL de fotos: '+plan.linkedPhotos+'.';
  if(!confirm('¿Importar Excel y publicarlo en la tienda?\n\n'+message+'\n\nTe recomendamos guardar una copia JSON antes.'))return;
  const beforeProducts=getStored(STORE),beforeCategories=getStored(CATEGORY_STORE);
  if(!setStored(STORE,plan.pending))throw Error('No hay espacio para guardar todos los productos');
  if(!setStored(CATEGORY_STORE,plan.categories.slice(FIXED_CATEGORIES.length))){
   try{if(beforeProducts===null)localStorage.removeItem(STORE);else localStorage.setItem(STORE,beforeProducts);
       if(beforeCategories===null)localStorage.removeItem(CATEGORY_STORE);else localStorage.setItem(CATEGORY_STORE,beforeCategories)}catch{}
   throw Error('No se pudieron guardar las categorías; se intentó restaurar el catálogo anterior');
  }
  setCategories(plan.categories,plan.pending);app.products=plan.pending;
  $('admin-product-search').value='';
  syncAdminCategories();cleanCart();renderAll();
  toast('Excel importado: '+plan.created+' nuevos, '+plan.updated+' actualizados');
 }catch(err){console.error(err);alert('No se pudo importar el Excel:\n'+err.message)}
 finally{btn.disabled=false;btn.textContent=label;}
}
async function norteImportPhotos(e){
 const files=Array.from(e.target.files||[]);e.target.value='';if(!files.length)return;
 if(files.length>40)return alert('Cargá hasta 40 fotos por vez para cuidar el espacio del navegador');
 const mapping=[],unmatched=[];
 for(const file of files){
  const key=normalizeProductCode(file.name.replace(/\.(jpe?g|png|webp)$/i,''));
  const product=app.products.find(p=>p.code&&normalizeProductCode(p.code)===key);
  if(product&&isValidProductCode(key))mapping.push({file,id:product.id});else unmatched.push(file.name);
 }
 if(!mapping.length)return alert('No coinciden los nombres de foto con los códigos. Ejemplo: PTA-001.jpg');
 if(new Set(mapping.map(m=>m.id)).size!==mapping.length)return alert('Hay dos fotos para el mismo código. Seleccioná solo una por producto.');
 if(!confirm('¿Asignar '+mapping.length+' fotos a los productos?'+(unmatched.length?'\nSe omitirán '+unmatched.length+' fotos sin código coincidente.':'')))return;
 const button=$('import-photos'),label=button.textContent;button.disabled=true;
 try{
  const changes=new Map();
  for(let i=0;i<mapping.length;i++){button.textContent='Procesando foto '+(i+1)+' / '+mapping.length;changes.set(mapping[i].id,await photoToDataURL(mapping[i].file));}
  const updated=app.products.map(p=>changes.has(p.id)?{...p,image:changes.get(p.id)}:p);
  if(!setStored(STORE,updated))throw Error('No hay espacio en este navegador; probá con menos fotos');
  app.products=updated;renderAll();
  toast(changes.size+' fotos asociadas por código'+(unmatched.length?' · '+unmatched.length+' omitidas':''));
 }catch(err){console.error(err);alert('No se pudieron cargar las fotos: '+err.message)}
 finally{button.disabled=false;button.textContent=label;}
}

function exportJSON(){const data={format:'zenix-norte-demo-v1',products:app.products,categories:CATEGORIES.slice(),exportedAt:new Date().toISOString()};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});let u=URL.createObjectURL(blob);let a=document.createElement('a');a.href=u;a.download='norte-aberturas-catalogo-demo.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);toast('Se preparó el archivo de respaldo')}
async function importJSON(e){
 const file=e.target.files?.[0];e.target.value='';if(!file)return;
 if(file.size>8*1024*1024)return toast('Archivo demasiado grande para la demo');
 const before=CATEGORIES.slice();
 try{
  const data=JSON.parse(await file.text());
  if(data?.format!=='zenix-norte-demo-v1'||!Array.isArray(data.products)||data.products.length>150)throw Error('Formato inválido');
  if(data.categories!==undefined&&!Array.isArray(data.categories))throw Error('Categorías inválidos');
  const list=buildCategoryList(data.categories||[],data.products);
  if(list.length>=24&&data.products.some(x=>!list.includes(cleanCategory(x.category))))throw Error('Demasiados categorías');
  setCategories(list,data.products);
  const next=data.products.map(normalize);
  if(next.some(x=>!x))throw Error('Hay datos inválidos');
  if(new Set(next.map(x=>x.id)).size!==next.length)throw Error('Hay identificadores duplicados');
  if(data.products.some(p=>String(p.code??'').trim().length>32||!isValidProductCode(normalizeProductCode(p.code))))throw Error('Hay códigos de producto inválidos');
  if(hasDuplicateProductCodes(next))throw Error('Hay códigos de producto duplicados');
  if(!confirm('¿Reemplazar el catálogo y las categorías publicadas con '+next.length+' productos del archivo?')){setCategories(before,[]);return}
  if(!setStored(STORE,next)){setCategories(before,[]);return}
  if(!setStored(CATEGORY_STORE,CATEGORIES.slice(FIXED_CATEGORIES.length))){toast('Productos guardados, pero no se pudieron guardar los categorías');}
  app.products=next;$('admin-product-search').value='';syncAdminCategories();cleanCart();renderAll();toast('Catálogo y categorías importados');
 }catch(err){setCategories(before,[]);toast('No se pudo importar: '+err.message)}
}
$('add-new').addEventListener('click',()=>editProduct(null));
$('add-category').addEventListener('click',()=>{$('admin-category-form').reset();dialog('category-dialog').showModal()});
$('remove-category').addEventListener('click',removeAdminCategory);
$('admin-category-form').addEventListener('submit',createAdminCategory);
$('admin-product-search').addEventListener('input',renderAdmin);
$('admin-filter').addEventListener('change',renderAdmin);
all('.chips').forEach(box=>box.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-value]');if(!b)return;
 const id=box.dataset.for,value=b.dataset.value,sel=$(id);
 sel.value=value;
 if(id==='admin-filter')renderAdmin();else paintChips(id);
 Array.from(box.children).find(x=>x.dataset.value===value)?.focus();
}));
$('admin-noprice').addEventListener('change',renderAdmin);
$('admin-list').addEventListener('change',ev=>{if(ev.target.dataset.price)savePrice(ev.target)});
$('admin-list').addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.dataset.price)ev.target.blur()});
$('admin-list').addEventListener('click',event=>{
 const b=event.target.closest('[data-edit],[data-delete]');if(!b)return;
 if(b.dataset.edit)editProduct(b.dataset.edit);else deleteProduct(b.dataset.delete);
});
all('dialog').forEach(d=>d.addEventListener('click',ev=>{if(ev.target.closest('[data-close]'))d.close()}));
$('admin-upload').addEventListener('change',async e=>{let file=e.target.files?.[0];if(!file)return;try{uploaded=await photoToDataURL(file);toast('Foto optimizada: guardala con el producto')}catch(err){uploaded=null;toast(err.message)}});
$('admin-form').addEventListener('submit',saveProduct);
$('export-json').addEventListener('click',exportJSON);
$('export-pdf').addEventListener('click',exportPDF);
$('export-excel').addEventListener('click',()=>norteDownloadExcel(false));
$('template-excel').addEventListener('click',()=>norteDownloadExcel(true));
$('import-excel').addEventListener('click',()=>$('excel-file').click());
$('excel-file').addEventListener('change',norteImportExcel);
$('import-photos').addEventListener('click',()=>$('photos-files').click());
$('photos-files').addEventListener('change',norteImportPhotos);
$('import-json').addEventListener('click',()=>$('import-file').click());
$('import-file').addEventListener('change',importJSON);
$('restore-defaults').addEventListener('click',()=>{if(!confirm('¿Restaurar los productos de demostración originales? Se perderán los cambios que no hayas guardado en una copia.'))return;const next=fresh();if(!setStored(STORE,next))return;if(!setStored(CATEGORY_STORE,[]))return;setCategories(app.publishedCategories,next);app.products=next;$('admin-product-search').value='';syncAdminCategories();app.cart={};setStored(CART_STORE,app.cart);renderAll();toast('Catálogo de demostración restaurado')});

/* ---- Acceso, publicación en el servidor, pedidos y datos del local ---- */
const KEY='zenix_norte_admin_token';
let token='';try{token=localStorage.getItem(KEY)||''}catch{}
let ready=false,rev=0,dirty=false,sending=false,timer=null;
function setToken(v){token=v;try{v?localStorage.setItem(KEY,v):localStorage.removeItem(KEY)}catch{}}
const LOCAL='zenix_norte_demo_orders';
const localOrders=()=>{try{const l=JSON.parse(localStorage.getItem(LOCAL)||'[]');return Array.isArray(l)?l:[]}catch{return []}};
async function api(method,path,body){
 if(app.server.open&&path.startsWith('/api/orders')){
  const id=Number(path.split('/')[3]);let list=localOrders();
  if(method==='GET')return {orders:list};
  list=method==='DELETE'?list.filter(o=>o.id!==id):list.map(o=>o.id===id?{...o,done:body.done?1:0}:o);
  localStorage.setItem(LOCAL,JSON.stringify(list));return {};
 }
 let r;
 try{r=await fetch(app.API+path,{method,cache:'no-store',headers:{...(token?{Authorization:'Bearer '+token}:{}),...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined})}
 catch{throw Object.assign(Error('No hay conexión con el servidor'),{status:0})}
 const data=await r.json().catch(()=>({}));
 if(!r.ok){
  if(r.status===401&&path!=='/api/login'){setToken('');showGate()}
  throw Object.assign(Error(data.error||'Error del servidor'),{status:r.status});
 }
 return data;
}
function note(text,bad){const el=$('sync-note');el.textContent=text;el.style.color=bad?'#a12b1f':''}
function schedule(){dirty=true;clearTimeout(timer);timer=setTimeout(publish,150)}
async function publish(){
 if(!ready||sending||!dirty)return;
 sending=true;dirty=false;note('Publicando…');
 const sent=app.products;
 try{
  const res=await api('PUT','/api/data',{rev,products:sent,categories:CATEGORIES.slice(FIXED_CATEGORIES.length),options:app.options,info:app.info});
  rev=res.rev;
  // Las fotos subidas vuelven como direcciones web.
  if(app.products===sent){app.products=res.data.products.map(normalize).filter(Boolean);try{localStorage.setItem(STORE,JSON.stringify(app.products))}catch{}renderAdmin()}
  note('Publicado. Ya lo ven los clientes.');
 }catch(err){
  if(err.status===409){alert('El catálogo cambió desde otro dispositivo. Se recarga para no pisar esos cambios; repetí tu último cambio.');location.reload();return}
  dirty=true;note('No se publicó: '+err.message+'. Se reintenta con tu próximo cambio.',true);toast(err.message);
  sending=false;return;
 }
 sending=false;if(dirty)publish();
}
addEventListener('beforeunload',e=>{if(dirty||sending){e.preventDefault();e.returnValue=''}});

function showGate(){
 ready=false;$('panel').hidden=true;$('logout').hidden=true;$('gate').hidden=false;
 const s=app.server,create=s.online&&!s.configured;
 $('gate-form').hidden=!s.online;$('gate-retry').hidden=s.online;
 $('gate-again-label').hidden=!create;$('gate-again').required=create;
 $('gate-pass').autocomplete=create?'new-password':'current-password';
 $('gate-button').textContent=create?'Crear contraseña':'Entrar';
 $('gate-text').textContent=!s.online?'No se pudo conectar con el servidor. Revisá la conexión.':create?'Primera vez: creá la contraseña del panel (8 caracteres o más). Guardala bien.':'Escribí la contraseña del panel.';
}
async function openPanel(){
 rev=app.server.rev;ready=true;
 $('gate').hidden=true;$('panel').hidden=false;$('logout').hidden=!!app.server.open;
 if(app.server.open)$('orders-note').textContent='Demo abierta: acá aparecen los pedidos hechos desde este mismo celular o compu.';$('gate-form').reset();
 fillBusiness();renderAdmin();
 try{await loadOrders()}catch(err){toast(err.message);return}
 if(!app.server.data)schedule();
}
$('gate-form').addEventListener('submit',async e=>{
 e.preventDefault();
 const create=!app.server.configured,password=$('gate-pass').value;
 if(create&&password!==$('gate-again').value)return toast('Las contraseñas no coinciden');
 $('gate-button').disabled=true;
 try{
  setToken('');
  const res=await api('POST',create?'/api/setup':'/api/login',{password});
  setToken(res.token);app.server.configured=true;
  await app.start();
 }catch(err){toast(err.message);if(err.status===409){await app.start()}}
 finally{$('gate-button').disabled=false}
});
$('gate-retry').addEventListener('click',()=>app.start());
$('logout').addEventListener('click',async()=>{try{await api('POST','/api/logout')}catch{}setToken('');showGate()});

async function loadOrders(){
 const {orders}=await api('GET','/api/orders');
 const pending=orders.filter(o=>!o.done).length;
 $('pending-count').textContent=pending?'('+pending+')':'';
 $('orders').innerHTML=orders.length?orders.map(o=>'<article class="order'+(o.done?' done':'')+'"><b>'+esc(o.name||'Sin nombre')+(o.city?', '+esc(o.city):'')+'</b><small>'+esc(new Date(o.created).toLocaleString('es-AR',{dateStyle:'short',timeStyle:'short'}))+', '+(o.done?'respondido':'sin responder')+'</small><p>'+esc(o.text)+'</p><div class="buttons"><button type="button" class="btn'+(o.done?'':' primary')+'" data-done="'+o.id+'" data-value="'+(o.done?0:1)+'">'+(o.done?'Marcar sin responder':'Marcar respondido')+'</button><button type="button" class="btn danger" data-drop="'+o.id+'">Borrar</button></div></article>').join(''):'<p>Todavía no llegaron pedidos.</p>';
}
$('orders').addEventListener('click',async e=>{
 const d=e.target.closest('[data-done]'),x=e.target.closest('[data-drop]');
 try{
  if(d)await api('PATCH','/api/orders/'+d.dataset.done,{done:d.dataset.value==='1'});
  else if(x){if(!confirm('¿Borrar este pedido?'))return;await api('DELETE','/api/orders/'+x.dataset.drop)}
  else return;
  await loadOrders();
 }catch(err){toast(err.message)}
});
$('refresh-orders').addEventListener('click',()=>loadOrders().then(()=>toast('Pedidos actualizados')).catch(err=>toast(err.message)));
document.addEventListener('visibilitychange',()=>{if(ready&&!document.hidden)loadOrders().catch(()=>{})});
document.querySelector('.views').addEventListener('click',e=>{
 const b=e.target.closest('[data-view]');if(!b)return;
 all('.views [data-view]').forEach(x=>x.setAttribute('aria-pressed',x===b));
 all('[data-panel]').forEach(x=>x.hidden=x.dataset.panel!==b.dataset.view);
});

function optionRow(o){
 const cat=CATEGORIES.includes(o.category)?o.category:CATEGORIES[0];
 return '<div class="option" data-cat="'+esc(cat)+'"><div class="field">Categoría<div class="chips" role="group" aria-label="Categoría">'+CATEGORIES.map(c=>'<button type="button" data-pick="'+esc(c)+'" aria-pressed="'+(c===cat)+'">'+esc(c)+'</button>').join('')+'</div></div><label>Nombre<input data-k="name" maxlength="40" value="'+esc(o.name)+'" placeholder="Color"></label><label>Valores<input data-k="values" maxlength="400" value="'+esc(o.values.join(', '))+'" placeholder="Blanco, Negro"></label><button type="button" class="btn danger" data-off>Quitar opción</button></div>';
}
function fillBusiness(){
 for(const k of ['address','hours','zone'])$('biz-'+k).value=app.info[k]||'';
 $('option-list').innerHTML=app.options.map(optionRow).join('');
}
$('add-option').addEventListener('click',()=>$('option-list').insertAdjacentHTML('beforeend',optionRow({category:'Puertas',name:'',values:[]})));
$('option-list').addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b){b.closest('.option').dataset.cat=b.dataset.pick;Array.from(b.parentElement.children,x=>x.setAttribute('aria-pressed',x===b));return}if(e.target.closest('[data-off]'))e.target.closest('.option').remove()});
$('business-form').addEventListener('submit',e=>{
 e.preventDefault();
 app.info={address:$('biz-address').value.trim(),hours:$('biz-hours').value.trim(),zone:$('biz-zone').value.trim()};
 app.options=Array.from($('option-list').children,row=>({category:row.dataset.cat,name:row.querySelector('[data-k=name]').value.trim(),values:row.querySelector('[data-k=values]').value.split(',').map(v=>v.trim()).filter(Boolean)})).filter(o=>o.name&&o.values.length);
 fillBusiness();schedule();toast('Guardando…');
});

app.onCatalogChange=()=>{if(ready)schedule()};
app.renderAll=()=>{if(app.server.online&&(app.server.open||(token&&app.server.configured)))openPanel();else if(ready)renderAdmin();else showGate()};
app.start();

})(window.NorteApp);
