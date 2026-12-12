/* =====================================================================
   KEKOSITA · FUNCIONAMIENTO DE LA TIENDA
   Ofertas, navidad, colecciones, tienda, carrito, cotización y animaciones.
   Los productos, precios y fotos NO se cambian aquí: están en productos.js
   ===================================================================== */
const WA=String((window.KEKOSITA_CONFIG&&window.KEKOSITA_CONFIG.whatsapp)||'59167321548').replace(/\D/g,'');
const $=s=>document.querySelector(s);
/* ============ ARTE DE PRODUCTOS (ilustraciones SVG con capas de impresión) ============ */
const P=(d,t)=>`<path d="${d}" fill="url(#g-${t})"/><path d="${d}" fill="url(#layers)"/><path d="${d}" fill="url(#shine)"/>`;
const SH=(rx=52)=>`<ellipse class="fs" cx="100" cy="174" rx="${rx}" ry="7" fill="rgba(20,45,40,.32)" filter="url(#blur)"/>`;
const ART={
 vase:t=>SH()+P("M82 30H118C118 52 112 62 120 72C146 88 158 112 154 138C150 160 128 172 100 172C72 172 50 160 46 138C42 112 54 88 80 72C88 62 82 52 82 30Z",t[0]),
 cat:t=>SH(46)+P("M138 160C168 160 176 128 160 112C170 130 160 148 138 148Z",t[0])+P("M62 172C52 130 66 96 100 96C134 96 148 130 138 172Z",t[0])+P("M72 54L74 26L98 44Z",t[0])+P("M128 54L126 26L102 44Z",t[0])+P("M68 72a32 30 0 1 0 64 0a32 30 0 1 0 -64 0",t[0])+
  `<ellipse cx="88" cy="74" rx="3" ry="4.2" fill="#22383a"/><ellipse cx="112" cy="74" rx="3" ry="4.2" fill="#22383a"/><path d="M96 84Q100 88 104 84Z" fill="#d21cbd"/>`,
 organizer:t=>SH(66)+P("M38 172V104Q38 98 44 98H82Q88 98 88 104V172Z",t[0])+P("M92 172V66Q92 60 98 60H128Q134 60 134 66V172Z",t[1])+P("M138 172V120Q138 114 144 114H164Q170 114 170 120V172Z",t[0]),
 planter:t=>SH(50)+P("M100 100C84 80 86 50 100 36C114 50 116 80 100 100Z",t[1])+P("M92 100C66 92 56 68 62 52C84 58 96 78 92 100Z",t[1])+P("M108 100C134 92 144 68 138 52C116 58 104 78 108 100Z",t[1])+P("M54 108H146L134 172H66Z",t[0])+P("M48 100H152Q156 100 156 106V112H44V106Q44 100 48 100Z",t[0]),
 candle:t=>SH(40)+P("M70 172H130Q130 162 118 158H82Q70 162 70 172Z",t[0])+P("M92 158V108H108V158Z",t[0])+P("M78 108H122L114 92H86Z",t[0])+P("M94 92V50Q94 46 98 46H102Q106 46 106 50V92Z",t[1])+`<path d="M100 20C112 34 109 43 100 46C91 43 88 34 100 20Z" fill="#f2b544"/><path d="M100 30C105 37 104 41 100 43C96 41 95 37 100 30Z" fill="#fff6c9"/>`,
 keychain:t=>SH(46)+`<circle cx="100" cy="36" r="18" fill="none" stroke="url(#g-brass)" stroke-width="6"/><rect x="94" y="50" width="12" height="26" rx="6" fill="none" stroke="url(#g-brass)" stroke-width="4"/>`+P("M100 172C44 140 46 96 76 92C92 90 100 100 100 106C100 100 108 90 124 92C154 96 156 140 100 172Z",t[0])+`<circle cx="100" cy="100" r="5" fill="#fffdf7"/>`,
 lamp:t=>SH(44)+`<ellipse class="fs" cx="100" cy="124" rx="48" ry="9" fill="#ffe08a" opacity=".7" filter="url(#blur)"/>`+P("M92 112H108V150H92Z","brass")+P("M70 172Q70 156 100 154Q130 156 130 172Z",t[1])+P("M52 112C56 62 144 62 148 112Z",t[0]),
 phone:t=>SH(56)+P("M44 172H156V158H44Z",t[1])+P("M60 158L84 66Q86 60 92 60H112Q118 60 116 66L102 158Z",t[0])+P("M96 158H136V146H98Z",t[1]),
 tray:t=>SH(66)+P("M34 124Q100 100 166 124Q166 164 100 172Q34 164 34 124Z",t[0])+P("M50 128Q100 112 150 128Q148 156 100 162Q52 156 50 128Z",t[1])+`<circle cx="82" cy="142" r="7" fill="none" stroke="url(#g-brass)" stroke-width="3.5"/><circle cx="108" cy="146" r="5" fill="none" stroke="url(#g-brass)" stroke-width="3"/><path d="M122 138l4 4 7-8" stroke="#c9a45c" stroke-width="3" fill="none"/>`,
 plaque:t=>SH(60)+P("M60 172H140V160H60Z",t[1])+P("M40 150V70Q40 62 48 62H152Q160 62 160 70V150Q160 158 152 158H48Q40 158 40 150Z",t[0])+`<text x="100" y="118" text-anchor="middle" font-family="Bagel Fat One,sans-serif" font-size="34" fill="#22383a">Ana</text>`
};
const art=(type,t)=>`<svg viewBox="0 0 200 200" aria-hidden="true">${ART[type](t)}</svg>`;

/* ============ DATOS (vienen de productos.js) ============ */
const CFG=window.KEKOSITA_CONFIG||{};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const THEMES=['yel','nvy','crm','pur'];
const DEALS=(window.KK_OFERTAS||[]).map((d,i)=>({id:d.id,n:d.nombre,foto:d.foto,bg:THEMES[i%4],old:d.precioAntes,pct:d.descuento,extra:i>=6,price:Math.round(d.precioAntes*(1-d.descuento/100)),d:d.descripcion,det:d.detalles,cat:'Oferta de la semana'}));
const XMAS=(window.KK_NAVIDAD||[]).map(x=>({id:x.id,n:x.nombre,d:x.descripcion,foto:x.foto,price:x.precio,det:x.detalles,cat:'Navidad'}));
const PRODS=(window.KK_PRODUCTOS||[]).map(p=>({id:p.id,n:p.nombre,cat:p.categoria,foto:p.foto,price:p.precio,flag:p.etiqueta,d:p.descripcion,det:p.detalles}));
const ALL={};[...DEALS,...XMAS,...PRODS].forEach(i=>ALL[i.id]=i);
const COLS=(window.KK_COLECCIONES||[]).map(c=>({n:c.nombre,d:c.descripcion,foto:c.foto,bg:c.fondo,fg:c.texto}));
const EVENTS=(window.KK_RECUERDOS||[]).map(e=>({n:e.nombre,d:e.descripcion,foto:e.foto,ev:e.ocasion}));
const ITEMS={};[...DEALS,...XMAS,...PRODS].forEach(i=>ITEMS[i.id]={name:i.n,price:i.price,foto:i.foto});

/* ============ FOTOS REALES ============
   Busca fotos/fotoN.jpg; si no existe prueba .jpeg, .png, .webp...
   Si no hay ninguna, se ve el recuadro "FOTO N". */
const FOTO_EXT=['jpg','jpeg','png','webp','JPG','JPEG','PNG'];
const FOTO_EXT_X=['jpg','jpeg','png','webp','JPG'];  // fotos extra de la galería
const foto=(n,label)=>`<span class="foto-box"><span class="foto-ph"><b>FOTO ${esc(n)}</b><small>${esc(label)}</small></span><img class="foto" src="fotos/foto${esc(n)}.jpg" data-n="${esc(n)}" data-i="0" alt="${esc(label)}" loading="lazy" decoding="async"></span>`;
document.addEventListener('error',e=>{
  const img=e.target;if(!img.classList||!img.classList.contains('foto'))return;
  const list=img.classList.contains('xtra')?FOTO_EXT_X:FOTO_EXT;
  const i=+img.dataset.i+1;
  if(i<list.length){img.dataset.i=i;img.src=`fotos/foto${img.dataset.n}.${list[i]}`}
  else{img.classList.add('falta');if(img.classList.contains('xtra'))pvSlideGone(img)}
},true);
document.addEventListener('load',e=>{const img=e.target;if(!img.classList||!img.classList.contains('foto'))return;img.classList.add('ok');if(img.closest&&img.closest('.pv-slide'))pvThumbs()},true);
const Bs=n=>'Bs '+n.toLocaleString('es-BO');

/* ============ RENDER ============ */
$('#st1').innerHTML=art('vase',['yel']);$('#st2').innerHTML=art('cat',['pur']);$('#st3').innerHTML=art('lamp',['org','nvy']);$('#st4').innerHTML=art('planter',['nvy','yel']);

function starSvg(size,color,n=12){const r1=50,r2=36;let pts=[];for(let i=0;i<n*2;i++){const a=Math.PI*i/n-Math.PI/2,r=i%2?r2:r1;pts.push((50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1))}return `<svg viewBox="0 0 100 100" width="${size}" height="${size}"><polygon points="${pts.join(' ')}" fill="${color}"/></svg>`}
const stars=(el,list)=>{el.innerHTML=list.map(s=>`<div class="star" style="left:${s[0]};top:${s[1]};animation-duration:${s[4]||30}s">${starSvg(s[2],s[3])}</div>`).join('')};
stars($('#stars'),[['3%','4%',90,'#f8c7cd'],['88%','26%',56,'#e3f56b',22],['46%','1.5%',44,'#f8c7cd',36],['94%','62%',110,'#f8c7cd',40],['2%','58%',64,'#e3f56b',26]]);
stars($('#stars2'),[['2%','5%',80,'#5050e6'],['92%','8%',60,'#d21cbd',24],['90%','72%',100,'#5050e6',38],['4%','80%',54,'#d21cbd',28]]);

$('#deals').innerHTML=DEALS.map((d,i)=>`
 <article class="deal t-${d.bg} reveal ${d.extra?'extra':''}" data-pid="${esc(d.id)}" tabindex="0" role="link" aria-label="Ver ${esc(d.n)}">
  <div class="deal-top"><span class="tape">${i%2?'0 calorías':'Antojito de la semana'}</span><span class="burst">-${d.pct}%</span></div>
  <div class="deal-art">${foto(d.foto,d.n)}<div class="stamp"><div><b>0</b>calorías</div></div></div>
  <div class="deal-info"><h3>${esc(d.n)}</h3>
   <div class="facts"><span>0 kcal</span><span>Estilo 100%</span></div>
   <div class="prices"><s>${Bs(d.old)}</s><b>${Bs(d.price)}</b></div>
   <button class="add" data-id="${d.id}">Añadir al carrito</button></div>
 </article>`).join('');

/* ============ SECCIÓN NAVIDEÑA ============ */
if(CFG.mostrarNavidad===false||!XMAS.length){const s=$('#navidad');if(s)s.remove();const l=document.querySelector('a[href="#navidad"]');if(l)l.remove()}
else{
  $('#xmasGrid').innerHTML=XMAS.map(x=>`
  <article class="xcard reveal" data-pid="${esc(x.id)}" tabindex="0" role="link" aria-label="Ver ${esc(x.n)}">
   <span class="xbow" aria-hidden="true"></span>
   <div class="ximg">${foto(x.foto,x.n)}<span class="xtag">Edición navideña</span></div>
   <div class="xinfo"><h3>${esc(x.n)}</h3><p>${esc(x.d)}</p>
    <div class="xbottom"><span class="xprice">${Bs(x.price)}</span><button class="add xadd" data-id="${esc(x.id)}">Añadir al carrito</button></div></div>
  </article>`).join('');
  const snow=$('#snow');
  if(snow&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    snow.innerHTML=Array.from({length:26},()=>{const s=(Math.random()*10+6).toFixed(0),l=(Math.random()*100).toFixed(1),d=(Math.random()*10+9).toFixed(1),dl=(-Math.random()*18).toFixed(1),o=(Math.random()*.5+.4).toFixed(2);
      return `<i style="left:${l}%;width:${s}px;height:${s}px;animation-duration:${d}s;animation-delay:${dl}s;opacity:${o}"></i>`}).join('');
  }
}

$('#cols').innerHTML=COLS.map((c,i)=>`
 <div class="colcard reveal" style="--bg:${c.bg};--fg:${c.fg}" data-cat="${c.n}">
  <div class="top"><span class="num">0${i+1}</span><h3>${esc(c.n)}</h3><p>${esc(c.d)}</p></div>
  <div class="col-art">${foto(c.foto,c.n)}</div>
  <span class="go">Ver colección →</span>
 </div>`).join('');

let activeCat='Todo';
const cats=['Todo',...COLS.map(c=>c.n)];
$('#filters').innerHTML=cats.map(c=>`<button class="fchip ${c==='Todo'?'on':''}" data-c="${c}">${c}</button>`).join('');
function renderGrid(){
  const list=PRODS.filter(p=>activeCat==='Todo'||p.cat===activeCat);
  $('#grid').innerHTML=list.length?list.map(p=>`
  <article class="prod reveal in" data-pid="${esc(p.id)}" tabindex="0" role="link" aria-label="Ver ${esc(p.n)}">
   <div class="pimg">${p.flag?`<span class="flag ${p.flag==='Favorito'?'fav':''}">${esc(p.flag)}</span>`:''}${foto(p.foto,p.n)}</div>
   <div class="pinfo"><h3>${esc(p.n)}</h3><small>${esc(p.cat)}</small><span class="price">${Bs(p.price)}</span></div>
   <button class="padd" data-id="${p.id}">Añadir al carrito</button>
  </article>`).join(''):'<p style="grid-column:1/-1;color:var(--muted);font:400 1.6rem var(--display)">Pronto habrá más piezas en esta colección.</p>';
}
renderGrid();
$('#filters').addEventListener('click',e=>{const b=e.target.closest('.fchip');if(!b)return;activeCat=b.dataset.c;document.querySelectorAll('.fchip').forEach(x=>x.classList.toggle('on',x===b));renderGrid()});
$('#cols').addEventListener('click',e=>{const c=e.target.closest('.colcard');if(!c)return;activeCat=c.dataset.cat;document.querySelectorAll('.fchip').forEach(x=>x.classList.toggle('on',x.dataset.c===activeCat));renderGrid();$('#tienda').scrollIntoView({behavior:'smooth'})});

$('#arches').innerHTML=EVENTS.map(e=>`
 <div class="arch reveal" data-ev="${esc(e.ev)}"><div class="art">${foto(e.foto,e.n)}</div><h3>${esc(e.n)}</h3><p>${esc(e.d)}</p><a href="#personaliza">Cotizar →</a></div>`).join('');
$('#arches').addEventListener('click',e=>{const a=e.target.closest('.arch');if(!a)return;$('#pevt').value=a.dataset.ev;$('#personaliza').scrollIntoView({behavior:'smooth'})});

$('#allDeals').addEventListener('click',function(){const d=$('#deals');d.classList.toggle('all');this.firstChild.textContent=d.classList.contains('all')?'Mostrar menos ':'Ver todas las ofertas ';
  d.querySelectorAll('.extra').forEach(x=>x.classList.add('in'))});

/* ============ CARRITO ============ */
let cart={};try{cart=JSON.parse(localStorage.getItem('kek_cart')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('kek_cart',JSON.stringify(cart))}catch(e){}};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2200)}
function renderCart(){
  const ids=Object.keys(cart).filter(id=>ITEMS[id]);let tot=0,cnt=0;
  $('#dl').innerHTML=ids.length?ids.map(id=>{const it=ITEMS[id],q=cart[id];tot+=it.price*q;cnt+=q;
   return `<div class="ci"><div class="th">${foto(it.foto,it.name)}</div><div><h4>${esc(it.name)}</h4><div class="qty"><button data-a="-" data-id="${id}">−</button><span>${q}</span><button data-a="+" data-id="${id}">+</button></div></div><div><div class="pr">${Bs(it.price*q)}</div><button class="rm" data-a="x" data-id="${id}">Quitar</button></div></div>`}).join(''):'<div class="empty">Tu carrito está vacío.<br>Todavía.</div>';
  $('#total').textContent=Bs(tot);$('#count').textContent=cnt;const pc=$('#pvCount');if(pc)pc.textContent=cnt;save();
}
function openCart(o){$('#drawer').classList.toggle('on',o);$('#ov').classList.toggle('on',o)}
document.addEventListener('click',e=>{
  const a=e.target.closest('.add,.padd');
  if(a){const id=a.dataset.id;cart[id]=(cart[id]||0)+1;renderCart();if(window.kekositaChinChin)window.kekositaChinChin();toast('Añadido: '+ITEMS[id].name);const o=a.textContent;a.classList.add('done');a.textContent='¡Añadido!';setTimeout(()=>{a.classList.remove('done');a.textContent=o},1200);return}
  const c=e.target.closest('[data-a]');
  if(c){const id=c.dataset.id,x=c.dataset.a;if(x==='+')cart[id]++;if(x==='-')cart[id]--;if(x==='x'||cart[id]<=0)delete cart[id];renderCart()}
});
$('#openCart').onclick=()=>openCart(true);$('#closeCart').onclick=$('#ov').onclick=()=>openCart(false);
$('#checkout').onclick=()=>{
  const ids=Object.keys(cart).filter(id=>ITEMS[id]);if(!ids.length){toast('Añade algo antojable primero');return}
  let tot=0;const lines=ids.map(id=>{tot+=ITEMS[id].price*cart[id];return `• ${cart[id]} x ${ITEMS[id].name} — ${Bs(ITEMS[id].price*cart[id])}`});
  const msg=`Hola KEKOSITA, quiero hacer este pedido:\n${lines.join('\n')}\nTotal: ${Bs(tot)}`;
  window.open(`https://wa.me/${WA}?text=`+encodeURIComponent(msg),'_blank');
};
renderCart();

/* ============ VISTA DE PRODUCTO EN GRANDE (tipo Amazon) ============
   Se abre al tocar un producto. La dirección queda como
   tusitio.pages.dev/#producto-p1  (se puede compartir). */
const DEF_DET=window.KK_DETALLES||['Impreso en 3D, capa por capa','Pago y entrega: se coordinan por WhatsApp'];
let pvCur=null,pvFromClick=false,pvQty=1;
const pv=$('#pview');
function openProduct(id){
  if(!ALL[id])return;
  if(CFG.abrirProductoEnNuevaPestana){window.open(location.pathname+'#producto-'+id,'_blank');return}
  pvFromClick=true;location.hash='producto-'+id;
}
function pvSlideGone(img){
  const sl=img.closest('.pv-slide');if(sl)sl.remove();pvThumbs();
}
function pvThumbs(){
  const box=$('#pvThumbs'),track=$('#pvTrack');if(!box||!track)return;
  const slides=[...track.querySelectorAll('.pv-slide')].filter(s=>!s.classList.contains('wait')||s.querySelector('.foto.ok'));
  track.querySelectorAll('.pv-slide.wait').forEach(s=>{if(s.querySelector('.foto.ok'))s.classList.remove('wait')});
  const vis=[...track.querySelectorAll('.pv-slide:not(.wait)')];
  box.innerHTML=vis.length>1?vis.map((s,i)=>{const im=s.querySelector('.foto.ok');
    return `<button type="button" class="pv-thumb${i===0?' on':''}" data-i="${i}" aria-label="Foto ${i+1}">${im?`<img src="${im.currentSrc||im.src}" alt="">`:`<span>${i+1}</span>`}</button>`}).join(''):'';
  $('#pvCounter').textContent=vis.length>1?`1 / ${vis.length}`:'';
  $('#pvPrev').hidden=$('#pvNext').hidden=vis.length<2;
}
function pvGo(i){
  const vis=[...$('#pvTrack').querySelectorAll('.pv-slide:not(.wait)')];if(!vis.length)return;
  i=(i+vis.length)%vis.length;$('#pvTrack').scrollTo({left:vis[i].offsetLeft,behavior:'smooth'});
}
function pvRender(it){
  const det=(Array.isArray(it.det)&&it.det.length)?it.det:DEF_DET;
  const save=it.old?it.old-it.price:0;
  const tag=it.pct?`Oferta de la semana · -${it.pct}%`:(it.cat==='Navidad'?'Edición navideña':it.cat);
  const extras=[2,3,4,5].map(k=>`<div class="pv-slide wait"><span class="foto-box"><img class="foto xtra" src="fotos/foto${esc(it.foto)}-${k}.jpg" data-n="${esc(it.foto)}-${k}" data-i="0" alt="${esc(it.n)} (foto ${k})"></span></div>`).join('');
  const rel=Object.values(ALL).filter(x=>x.id!==it.id&&x.cat===it.cat).concat(Object.values(ALL).filter(x=>x.id!==it.id&&x.cat!==it.cat)).slice(0,4);
  pvQty=1;
  $('#pvBody').innerHTML=`
  <div class="pv-grid">
    <div class="pv-gallery">
      <div class="pv-stage">
        <div class="pv-track" id="pvTrack"><div class="pv-slide">${foto(it.foto,it.n)}</div>${extras}</div>
        <button type="button" class="pv-arrow prev" id="pvPrev" aria-label="Foto anterior" hidden>‹</button>
        <button type="button" class="pv-arrow next" id="pvNext" aria-label="Foto siguiente" hidden>›</button>
        <span class="pv-counter" id="pvCounter"></span>
        ${it.pct?`<span class="burst pv-burst">-${it.pct}%</span>`:''}
      </div>
      <div class="pv-thumbs" id="pvThumbs"></div>
      <p class="pv-hint">Toca la foto para verla en pantalla completa</p>
    </div>
    <div class="pv-info">
      <span class="pv-tag ${it.cat==='Navidad'?'xm':''}">${esc(tag)}</span>
      <h1 class="pv-name" id="pvName">${esc(it.n)}</h1>
      <div class="pv-prices">${it.old?`<s>${Bs(it.old)}</s>`:''}<b>${Bs(it.price)}</b>${save?`<span class="pv-save">Ahorras ${Bs(save)}</span>`:''}</div>
      ${it.d?`<p class="pv-desc">${esc(it.d)}</p>`:''}
      <div class="pv-buy">
        <div class="pv-qty" role="group" aria-label="Cantidad"><button type="button" data-q="-1" aria-label="Menos">−</button><span id="pvQty">1</span><button type="button" data-q="1" aria-label="Más">+</button></div>
        <button type="button" class="btn dark pv-add" id="pvAdd">Añadir al carrito</button>
      </div>
      <button type="button" class="btn yel pv-wa" id="pvWa">Pedir por WhatsApp</button>
      <div class="pv-det"><h2>Detalles</h2><ul>${det.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
      <p class="pv-note">¿Lo quieres en otro color, tamaño o con un nombre? <a href="#personaliza" id="pvCustom">Pide una cotización</a>.</p>
    </div>
  </div>
  ${rel.length?`<div class="pv-related"><h2>También te puede gustar</h2><div class="pv-rel">${rel.map(r=>`
    <article class="pv-rcard" data-pid="${esc(r.id)}" tabindex="0" role="link" aria-label="Ver ${esc(r.n)}">
      <div class="pv-rimg">${foto(r.foto,r.n)}</div><h3>${esc(r.n)}</h3><span>${Bs(r.price)}</span></article>`).join('')}</div></div>`:''}`;
  pvThumbs();
  const track=$('#pvTrack');
  track.addEventListener('scroll',()=>{const vis=[...track.querySelectorAll('.pv-slide:not(.wait)')];
    const i=Math.round(track.scrollLeft/Math.max(1,track.clientWidth));
    document.querySelectorAll('.pv-thumb').forEach((t,k)=>t.classList.toggle('on',k===i));
    if(vis.length>1)$('#pvCounter').textContent=`${Math.min(i+1,vis.length)} / ${vis.length}`;},{passive:true});
}
function pvShow(it){
  pvCur=it;pvRender(it);
  document.title=`${it.n} · KEKOSITA`;
  pv.hidden=false;pv.scrollTop=0;document.body.classList.add('pv-open');
  requestAnimationFrame(()=>pv.classList.add('on'));
  setTimeout(()=>$('#pvBack').focus({preventScroll:true}),50);
}
function pvHide(){
  if(pv.hidden)return;
  pv.classList.remove('on');document.body.classList.remove('pv-open');
  document.title=PV_TITLE;pvCur=null;
  setTimeout(()=>{if(!pvCur)pv.hidden=true},250);
}
const PV_TITLE=document.title;
function pvRoute(){
  const m=location.hash.match(/^#producto-(.+)$/);
  if(m&&ALL[decodeURIComponent(m[1])])pvShow(ALL[decodeURIComponent(m[1])]);else pvHide();
}
function pvClose(){
  if(pvFromClick){pvFromClick=false;history.back()}
  else{history.replaceState(null,'',location.pathname+location.search);pvHide()}
}
window.addEventListener('hashchange',pvRoute);
// abrir al tocar una tarjeta (no cuando se toca un botón)
document.addEventListener('click',e=>{
  if(e.target.closest('button,a'))return;
  const c=e.target.closest('[data-pid]');if(c)openProduct(c.dataset.pid);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.matches&&e.target.matches('[data-pid]'))openProduct(e.target.dataset.pid);
  if(e.key==='Escape'){if(!$('#pvLight').hidden)$('#pvLight').hidden=true;else if(!pv.hidden&&!$('#drawer').classList.contains('on'))pvClose()}
  if(!pv.hidden&&$('#pvLight').hidden){if(e.key==='ArrowRight')pvGo(curSlide()+1);if(e.key==='ArrowLeft')pvGo(curSlide()-1)}
});
function curSlide(){const t=$('#pvTrack');return t?Math.round(t.scrollLeft/Math.max(1,t.clientWidth)):0}
$('#pvBack').addEventListener('click',pvClose);
$('#pvCart').addEventListener('click',()=>openCart(true));
pv.addEventListener('click',e=>{
  if(e.target.closest('#pvPrev'))return pvGo(curSlide()-1);
  if(e.target.closest('#pvNext'))return pvGo(curSlide()+1);
  const th=e.target.closest('.pv-thumb');if(th)return pvGo(+th.dataset.i);
  const q=e.target.closest('[data-q]');if(q){pvQty=Math.min(99,Math.max(1,pvQty+(+q.dataset.q)));$('#pvQty').textContent=pvQty;return}
  if(e.target.closest('#pvAdd')&&pvCur){
    cart[pvCur.id]=(cart[pvCur.id]||0)+pvQty;renderCart();if(window.kekositaChinChin)window.kekositaChinChin();
    toast(`Añadido: ${pvQty} x ${pvCur.n}`);const b=$('#pvAdd');b.classList.add('done');b.textContent='¡Añadido!';
    setTimeout(()=>{b.classList.remove('done');b.textContent='Añadir al carrito'},1300);return}
  if(e.target.closest('#pvWa')&&pvCur){
    const msg=`Hola KEKOSITA, me interesa este producto:\n• ${pvQty} x ${pvCur.n} — ${Bs(pvCur.price*pvQty)}\n¿Está disponible?`;
    window.open(`https://wa.me/${WA}?text=`+encodeURIComponent(msg),'_blank');return}
  if(e.target.closest('#pvCustom')){e.preventDefault();pvFromClick=false;history.replaceState(null,'',location.pathname);pvHide();
    if(pvCur)$('#pobj').value='Otro';setTimeout(()=>$('#personaliza').scrollIntoView({behavior:'smooth'}),60);return}
  const sl=e.target.closest('.pv-slide');
  if(sl){const im=sl.querySelector('.foto.ok');if(im){$('#pvLightImg').src=im.currentSrc||im.src;$('#pvLightImg').alt=im.alt;$('#pvLight').hidden=false}}
});
$('#pvLight').addEventListener('click',()=>{$('#pvLight').hidden=true});
pvRoute();

/* ============ NAV ============ */
$('#burger').onclick=()=>$('#links').classList.toggle('open');
$('#links').addEventListener('click',e=>{if(e.target.tagName==='A')$('#links').classList.remove('open')});

/* ============ PERSONALIZA / COTIZACIÓN ============ */
const SW=[{n:'Verde lima',c:'#e3f56b'},{n:'Rosa',c:'#f8c7cd'},{n:'Azul lavanda',c:'#5050e6'},{n:'Verde',c:'#2fd08a'},{n:'Naranja',c:'#ff8a4c'},{n:'Lavanda',c:'#c9bcf7'},{n:'Negro',c:'#1e2b2a'},{n:'Blanco',c:'#ffffff'},{n:'No sé / me ayudan a elegir',c:'conic-gradient(#e3f56b,#f8c7cd,#5050e6,#2fd08a,#ff8a4c,#e3f56b)'}];
let sw=-1;
$('#sw').innerHTML=SW.map((s,i)=>`<button type="button" data-i="${i}" title="${s.n}" aria-label="${s.n}" style="background:${s.c}"></button>`).join('');
$('#sw').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sw=+b.dataset.i;document.querySelectorAll('#sw button').forEach(x=>x.classList.toggle('on',x===b));$('#swName').textContent=SW[sw].n});
$('#pform').addEventListener('submit',e=>{e.preventDefault();
  const name=$('#pcliente').value.trim();
  if(!name){toast('Escribe tu nombre para la cotización');$('#pcliente').focus();return}
  const q=Math.max(1,parseInt($('#pqty').value,10)||1);
  const lines=['Hola KEKOSITA, quiero cotizar un producto personalizado:','',
    `Nombre: ${name}`,`Producto: ${$('#pobj').value}`,`Ocasión: ${$('#pevt').value}`,`Cantidad: ${q}`];
  if($('#pname').value.trim())lines.push(`Texto o nombre en la pieza: ${$('#pname').value.trim()}`);
  lines.push(`Color: ${sw>=0?SW[sw].n:'A definir'}`);
  if($('#pfecha').value)lines.push(`Fecha en que lo necesito: ${$('#pfecha').value.split('-').reverse().join('/')}`);
  lines.push(`Detalles: ${$('#pmsg').value.trim()||'—'}`);
  window.open(`https://wa.me/${WA}?text=`+encodeURIComponent(lines.join('\n')),'_blank');
  toast('Cotización lista: envía el mensaje en WhatsApp');});

/* ============ FOOTER: CONTACTO Y REDES (desde config.js) ============ */
(function(){
  const waTxt=esc(CFG.whatsappVisible||('+'+WA));
  const c=[`<li><a href="https://wa.me/${WA}" target="_blank" rel="noopener">WhatsApp: ${waTxt}</a></li>`];
  if(CFG.email)c.push(`<li><a href="mailto:${esc(CFG.email)}">${esc(CFG.email)}</a></li>`);
  if(CFG.horario)c.push(`<li>Atención: ${esc(CFG.horario)}</li>`);
  c.push(`<li><a href="#personaliza">Pedidos personalizados</a></li>`);
  $('#fContact').innerHTML=c.join('');
  const r=[['Instagram',CFG.instagram],['TikTok',CFG.tiktok],['Facebook',CFG.facebook]].filter(x=>/^https?:\/\//.test(x[1]||''));
  r.push(['WhatsApp',`https://wa.me/${WA}`]);
  $('#fSocial').innerHTML=r.map(x=>`<li><a href="${esc(x[1])}" target="_blank" rel="noopener">${x[0]}</a></li>`).join('');
  $('#fYear').textContent=new Date().getFullYear();
})();

/* ============ REVEAL ============ */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* ============ CINTAS DE FILAMENTO CON TEXTO ============ */
const reduceMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ribbons=[];
function ribbon(el,path,vbH,phrase,speed){
  const id='rp'+ribbons.length;
  el.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 1440 ${vbH}" preserveAspectRatio="xMidYMid slice">
   <path d="${path}" fill="none" stroke="rgba(20,45,40,.14)" stroke-width="72" stroke-linecap="round" transform="translate(0,9)"/>
   <path id="${id}" d="${path}" fill="none" stroke="#e3f56b" stroke-width="68" stroke-linecap="round"/>
   <path d="${path}" fill="none" stroke="#fff3a6" stroke-width="7" stroke-linecap="round" opacity=".55" transform="translate(0,-20)"/>
   <text font-family="Bagel Fat One,sans-serif" font-size="25" letter-spacing="1.5" fill="#1e2b2a" dy="9"><textPath href="#${id}" startOffset="0">${phrase}</textPath></text></svg>`);
  ribbons.push({tp:el.querySelector('textPath'),path:el.querySelector('#'+id),phrase,speed,unit:0});
}
ribbon($('#rib1'),"M-80 130 C 120 70, 260 40, 330 110 C 400 180, 300 270, 230 205 C 160 140, 300 40, 520 85 C 760 130, 900 235, 1150 175 C 1300 140, 1420 125, 1540 155",330,'NO NECESITAS OTRA, PERO QUIERES OTRA ✦ IMPRESO CAPA POR CAPA ✦ ',34);
ribbon($('#rib2'),"M-80 70 C 200 150, 520 270, 760 200 C 980 140, 1030 40, 940 74 C 850 108, 910 260, 1110 280 C 1290 296, 1420 240, 1540 190",380,'BAJO EN CALORÍAS ✦ 0 CALORÍAS ✦ SIN CULPA ✦ 100% ANTOJO ✦ ',-30);
function fitRibbons(){ribbons.forEach(r=>{r.tp.textContent=r.phrase;const unit=r.tp.getComputedTextLength()||600;r.unit=unit;const len=r.path.getTotalLength();const reps=Math.ceil(len/unit)+3;r.tp.textContent=r.phrase.repeat(reps)})}
function animRibbons(t){ribbons.forEach(r=>{if(!r.unit)return;const o=r.speed>0?-((t*r.speed)%r.unit):-(r.unit-((t*-r.speed)%r.unit));r.tp.setAttribute('startOffset',o)})}

/* ============ SLOGAN IMPRESO (máquina de escribir) ============ */
(function(){
  const A='“No necesitas otra, ',B='pero quieres otra.”',a=$('#slA'),b=$('#slB');
  if(reduceMotion){a.textContent=A;b.textContent=B}else{let i=0;const tot=A.length+B.length;setTimeout(function step(){i++;a.textContent=A.slice(0,Math.min(i,A.length));b.textContent=i>A.length?B.slice(0,i-A.length):'';if(i<tot)setTimeout(step,55)},700)}
})();

/* ============ LOGOTIPO 3D: KEKOSITA SE IMPRIME ============ */
(function(){
  const WORD='KEKOSITA';
  const OR=['#a8f0c8','#2bc97a','#138a4f','#1a9a5a'],CR=['#ffffff','#f6ecdc','#c3ae8c','#d2c0a2'],NV=['#b3b3ff','#5050e6','#2a2aa8','#3333b5'],YE=['#f6ffc4','#e3f56b','#9fb81a','#b8d12a'];
  const PAL=[OR,CR,NV,YE,OR,CR,NV,YE];
  const word=$('#word'),glyphs=[];
  const shadow=(lo,lo2)=>{let s=[];for(let i=1;i<=20;i++)s.push(`${(i*.0065).toFixed(4)}em ${(i*.0058).toFixed(4)}em 0 ${i%2?lo:lo2}`);return s.join(',')};
  WORD.split('').forEach((ch,i)=>{
    const p=PAL[i],g=document.createElement('span');g.className='g';
    g.style.cssText=`--hi:${p[0]};--base:${p[1]};--lo:${p[2]}`;
    const last=i===WORD.length-1;
    g.innerHTML=(last?`<span class="ghost" aria-hidden="true">${ch}</span>`:'')+`<span class="sz">${ch}</span><span class="ext" aria-hidden="true">${ch}</span><span class="face" aria-hidden="true">${ch}</span>`+(last?`<span class="fresh" aria-hidden="true">${ch}</span>`:'');
    g.querySelector('.ext').style.textShadow=shadow(p[2],p[3]);
    word.appendChild(g);glyphs.push(g);
  });
  const A=glyphs[glyphs.length-1],ext=A.querySelector('.ext'),face=A.querySelector('.face'),ghost=A.querySelector('.ghost'),fresh=A.querySelector('.fresh');
  const mk=(c,h)=>{const d=document.createElement('div');d.className='prt '+c;if(h)d.innerHTML=h;word.appendChild(d);return d};
  const bed=mk('bed');bed.className='bed';
  const col=mk('col'),colbase=mk('colbase'),arm=mk('arm');
  const spool=mk('spool',`<svg viewBox="0 0 100 100"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b3b3ff"/><stop offset="1" stop-color="#2a2aa8"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(#sg)" stroke="#1e2b2a" stroke-width="3"/><circle cx="50" cy="50" r="34" fill="#e3f56b"/><circle cx="50" cy="50" r="28" fill="none" stroke="#f6ffc4" stroke-width="2" stroke-dasharray="3 4"/><circle cx="50" cy="50" r="20" fill="#c5dc34"/><circle cx="50" cy="50" r="12" fill="#fffdf7" stroke="#1e2b2a" stroke-width="3"/><circle cx="50" cy="26" r="4" fill="#fffdf7" stroke="#1e2b2a" stroke-width="1.5"/><circle cx="50" cy="74" r="4" fill="#fffdf7" stroke="#1e2b2a" stroke-width="1.5"/></svg>`);
  const head=mk('head',`<svg viewBox="0 0 100 154"><defs>
    <linearGradient id="hc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fafaff"/><stop offset="1" stop-color="#9b9cb6"/></linearGradient>
    <linearGradient id="hp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a6cf2"/><stop offset="1" stop-color="#2a2aa8"/></linearGradient>
    <linearGradient id="hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f6f2f"/><stop offset=".45" stop-color="#f3dfae"/><stop offset="1" stop-color="#a98440"/></linearGradient>
    <linearGradient id="hh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3b3ff"/><stop offset="1" stop-color="#138a4f"/></linearGradient>
    <radialGradient id="hg"><stop offset="0" stop-color="#ffc94d" stop-opacity=".95"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient></defs>
    <rect x="18" y="0" width="64" height="34" rx="9" fill="url(#hc)" stroke="#7d7e97" stroke-width="1.5"/>
    <rect x="30" y="8" width="40" height="5" rx="2.5" fill="#1e2b2a" opacity=".4"/><rect x="30" y="18" width="14" height="4" rx="2" fill="#c9bcf7"/>
    <rect x="12" y="32" width="76" height="38" rx="11" fill="url(#hp)"/>
    <circle cx="50" cy="51" r="15" fill="#1e2b2a" stroke="#e3f56b" stroke-width="1.6"/><g stroke="#fffdf7" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M50 40v22M39 51h22M42 43l16 16M58 43L42 59"/></g><circle cx="50" cy="51" r="3.5" fill="#c9bcf7"/>
    <g fill="url(#hc)" stroke="#7d7e97" stroke-width=".8"><rect x="32" y="70" width="36" height="4" rx="2"/><rect x="32" y="77" width="36" height="4" rx="2"/><rect x="32" y="84" width="36" height="4" rx="2"/><rect x="32" y="91" width="36" height="4" rx="2"/></g>
    <rect x="35" y="98" width="30" height="21" rx="5" fill="url(#hh)" stroke="#3333b5"/><rect x="62" y="103" width="9" height="10" rx="2" fill="#e3f56b"/>
    <path d="M40 119H60L54 144H46Z" fill="url(#hb)" stroke="#8f6e22"/><path d="M46 144H54L51 150H49Z" fill="#8f6e22"/>
    <circle class="glow" cx="50" cy="150" r="17" fill="url(#hg)"/><circle cx="50" cy="150" r="4" fill="#e3f56b"/><circle cx="49" cy="149" r="1.4" fill="#fff" opacity=".9"/></svg>`);
  const fsvg=document.createElementNS('http://www.w3.org/2000/svg','svg');fsvg.setAttribute('class','fil');
  fsvg.innerHTML='<path id="f1" fill="none" stroke="#e3f56b" stroke-linecap="round"/><path id="f2" fill="none" stroke="#fff6bf" stroke-linecap="round" opacity=".9"/>';
  word.appendChild(fsvg);const f1=fsvg.querySelector('#f1'),f2=fsvg.querySelector('#f2');
  const hN=$('#hN'),hL=$('#hL'),hB=$('#hB'),TOTAL=360,P0=.5,P1=.88,T=46;
  const ctx=document.createElement('canvas').getContext('2d');
  let LY={};
  function layout(){
    const cs=getComputedStyle(word),fs=parseFloat(cs.fontSize),lh=.95;
    ctx.font=`400 100px ${cs.fontFamily}`;const m=ctx.measureText('A');
    const fa=(m.fontBoundingBoxAscent||92)/100,fd=(m.fontBoundingBoxDescent||24)/100,ab=(m.actualBoundingBoxAscent||72)/100;
    const base=((lh-(fa+fd))/2+fa)*fs,top=base-ab*fs;
    const aL=A.offsetLeft,aW=A.offsetWidth,boxH=A.offsetHeight;
    const colX=aL+aW+.2*fs,colTop=top-.5*fs;
    LY={fs,base,top,aL,aW,boxH,colX,colTop};
    bed.style.top=(base+.05*fs)+'px';
    Object.assign(col.style,{left:colX+'px',top:colTop+'px',width:.1*fs+'px',height:(base-colTop+.14*fs)+'px'});
    Object.assign(colbase.style,{left:colX-.28*fs+'px',top:base+'px',width:.66*fs+'px',height:.17*fs+'px'});
    Object.assign(spool.style,{left:colX+.05*fs-.24*fs+'px',top:colTop-.2*fs+'px',width:.48*fs+'px',height:.48*fs+'px'});
    Object.assign(head.style,{width:.36*fs+'px',height:.36*fs*154/100+'px'});
    f1.setAttribute('stroke-width',.05*fs);f2.setAttribute('stroke-width',.016*fs);
  }
  function frame(t){
    const {fs,base,top,aL,aW,boxH,colX,colTop}=LY;if(!fs)return;
    const k=reduceMotion?.5:((t%T)/T),p=P0+(P1-P0)*k,y=base-p*(base-top);
    ext.style.clipPath=`inset(${y+.06*fs}px -.4em -.4em -.4em)`;
    face.style.clipPath=`inset(${y}px -.4em -.4em -.4em)`;
    ghost.style.clipPath=`inset(0 -.4em ${Math.max(0,boxH-y)}px -.4em)`;
    fresh.style.clipPath=`inset(${y}px -.4em ${Math.max(0,boxH-y-.035*fs)}px -.4em)`;
    const hw=aW*.5*(1-p*.72),cx=aL+aW/2,hx=cx+(reduceMotion?0:Math.sin(t*2.3))*hw*.85;
    const hh=.36*fs*154/100,hy=y-hh;
    head.style.left=(hx-.18*fs)+'px';head.style.top=hy+'px';
    arm.style.left=(aL-.12*fs)+'px';arm.style.width=(colX+.1*fs-(aL-.12*fs))+'px';arm.style.height=.09*fs+'px';arm.style.top=(hy+.03*fs)+'px';
    const sx=colX+.05*fs-.24*fs,sy=colTop-.2*fs+.24*fs,ex=hx,ey=hy+.02*fs;
    const d=`M${sx} ${sy} C ${sx-.5*fs} ${sy+.05*fs}, ${ex+.1*fs} ${ey-.55*fs}, ${ex} ${ey}`;
    f1.setAttribute('d',d);f2.setAttribute('d',d);
    hL.textContent=`${Math.round(p*TOTAL)} / ${TOTAL}`;hB.style.width=(p*100).toFixed(1)+'%';
    hN.textContent=(215+Math.round(Math.sin(t*1.3)))+' °C';
  }
  function start(){layout();fitRibbons();frame(0);animRibbons(0);if(reduceMotion)return;const t0=performance.now();(function loop(n){const t=(n-t0)/1000;frame(t);animRibbons(t);requestAnimationFrame(loop)})(t0)}
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start);
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(layout,120)});
})();
