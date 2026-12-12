/* =====================================================================
   KEKOSITA · FUNCIONAMIENTO DE LA TIENDA
   Productos, ofertas, colecciones, carrito, formulario y animaciones.
   Los productos y precios están más abajo, en "DATOS DE DEMOSTRACIÓN".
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

/* ============ DATOS DE DEMOSTRACIÓN ============ */
const DEALS=[
 {id:'d1',n:'Jarrón Capas',type:'vase',t:['pnk'],bg:'yel',old:120,pct:30},
 {id:'d2',n:'Gatito Zen',type:'cat',t:['org'],bg:'nvy',old:95,pct:25},
 {id:'d3',n:'Organizador Trío',type:'organizer',t:['pur','yel'],bg:'crm',old:78,pct:35},
 {id:'d4',n:'Maceta Suculenta',type:'planter',t:['yel','nvy'],bg:'pur',old:64,pct:20},
 {id:'d5',n:'Portavela Arco',type:'candle',t:['nvy','pnk'],bg:'yel',old:58,pct:40},
 {id:'d6',n:'Llavero Corazón',type:'keychain',t:['pnk'],bg:'nvy',old:25,pct:30},
 {id:'d7',n:'Lámpara Domo',type:'lamp',t:['org','nvy'],bg:'crm',old:150,pct:15,extra:1},
 {id:'d8',n:'Soporte Celular Ola',type:'phone',t:['pnk','yel'],bg:'pur',old:45,pct:25,extra:1},
 {id:'d9',n:'Bandeja Trinket',type:'tray',t:['pur','org'],bg:'yel',old:52,pct:30,extra:1}
].map(d=>({...d,price:Math.round(d.old*(1-d.pct/100))}));
const PRODS=[
 {id:'p1',n:'Jarrón Nube',cat:'Decoración',type:'vase',t:['pur'],bg:2,price:140,flag:'Novedad'},
 {id:'p2',n:'Figura Gatito Luna',cat:'Figuras',type:'cat',t:['pnk'],bg:3,price:110,flag:'Favorito'},
 {id:'p3',n:'Organizador de Escritorio',cat:'Organizadores',type:'organizer',t:['nvy','org'],bg:1,price:98},
 {id:'p4',n:'Maceta Ondas',cat:'Hogar',type:'planter',t:['org','pur'],bg:4,price:72,flag:'Novedad'},
 {id:'p5',n:'Lámpara Capas',cat:'Hogar',type:'lamp',t:['yel','nvy'],bg:1,price:165,flag:'Favorito'},
 {id:'p6',n:'Portavela Dúo',cat:'Decoración',type:'candle',t:['nvy','pnk'],bg:3,price:68},
 {id:'p7',n:'Llavero de Evento',cat:'Recuerdos',type:'keychain',t:['org'],bg:4,price:30,flag:'Novedad'},
 {id:'p8',n:'Placa con tu Nombre',cat:'Personalizables',type:'plaque',t:['yel','nvy'],bg:2,price:85,flag:'Favorito'}
];
const COLS=[
 {n:'Decoración',d:'Piezas para darle carácter a cualquier rincón.',type:'vase',t:['yel'],bg:'#f8c7cd',fg:'#1e2b2a'},
 {n:'Figuras',d:'Pequeños personajes con mucha personalidad.',type:'cat',t:['pnk'],bg:'#c9bcf7',fg:'#1e2b2a'},
 {n:'Organizadores',d:'Orden con estilo para tu escritorio y tu hogar.',type:'organizer',t:['nvy','yel'],bg:'#e3f56b',fg:'#1e2b2a'},
 {n:'Hogar',d:'Lámparas, macetas y detalles que se quedan.',type:'lamp',t:['org','crm'],bg:'#fbe0e6',fg:'#1e2b2a'},
 {n:'Recuerdos',d:'Llaveros y regalos para guardar un momento.',type:'keychain',t:['org'],bg:'#5050e6',fg:'#ffffff'},
 {n:'Personalizables',d:'Tu nombre, tu fecha, tus colores.',type:'plaque',t:['yel','nvy'],bg:'#ff8a4c',fg:'#1e2b2a'}
];
const EVENTS=[
 {n:'Bodas',d:'Detalles para decir gracias',type:'keychain',t:['pnk'],ev:'Boda'},
 {n:'Cumpleaños',d:'Toppers, llaveros y más',type:'candle',t:['nvy','org'],ev:'Cumpleaños'},
 {n:'Bautizos',d:'Recuerdos delicados',type:'plaque',t:['yel','nvy'],ev:'Bautizo'},
 {n:'Baby showers',d:'Figuras para celebrar',type:'cat',t:['pur'],ev:'Baby shower'},
 {n:'Eventos especiales',d:'Piezas a tu medida',type:'tray',t:['org','pur'],ev:'Evento especial'}
];
const ITEMS={};[...DEALS,...PRODS].forEach(i=>ITEMS[i.id]={name:i.n,price:i.price,type:i.type,t:i.t});
const Bs=n=>'Bs '+n.toLocaleString('es-BO');

/* ============ RENDER ============ */
$('#st1').innerHTML=art('vase',['yel']);$('#st2').innerHTML=art('cat',['pur']);$('#st3').innerHTML=art('lamp',['org','nvy']);$('#st4').innerHTML=art('planter',['nvy','yel']);

function starSvg(size,color,n=12){const r1=50,r2=36;let pts=[];for(let i=0;i<n*2;i++){const a=Math.PI*i/n-Math.PI/2,r=i%2?r2:r1;pts.push((50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1))}return `<svg viewBox="0 0 100 100" width="${size}" height="${size}"><polygon points="${pts.join(' ')}" fill="${color}"/></svg>`}
const stars=(el,list)=>{el.innerHTML=list.map(s=>`<div class="star" style="left:${s[0]};top:${s[1]};animation-duration:${s[4]||30}s">${starSvg(s[2],s[3])}</div>`).join('')};
stars($('#stars'),[['3%','4%',90,'#f8c7cd'],['88%','26%',56,'#e3f56b',22],['46%','1.5%',44,'#f8c7cd',36],['94%','62%',110,'#f8c7cd',40],['2%','58%',64,'#e3f56b',26]]);
stars($('#stars2'),[['2%','5%',80,'#5050e6'],['92%','8%',60,'#d21cbd',24],['90%','72%',100,'#5050e6',38],['4%','80%',54,'#d21cbd',28]]);

$('#deals').innerHTML=DEALS.map((d,i)=>`
 <article class="deal t-${d.bg} reveal ${d.extra?'extra':''}">
  <div class="deal-top"><span class="tape">${i%2?'0 calorías':'Antojito de la semana'}</span><span class="burst">-${d.pct}%</span></div>
  <div class="deal-art stk">${art(d.type,d.t)}<div class="stamp"><div><b>0</b>calorías</div></div></div>
  <div class="deal-info"><h3>${d.n}</h3>
   <div class="facts"><span>0 kcal</span><span>Estilo 100%</span></div>
   <div class="prices"><s>${Bs(d.old)}</s><b>${Bs(d.price)}</b></div>
   <button class="add" data-id="${d.id}">Añadir al carrito</button></div>
 </article>`).join('');

$('#cols').innerHTML=COLS.map((c,i)=>`
 <div class="colcard reveal" style="--bg:${c.bg};--fg:${c.fg}" data-cat="${c.n}">
  <div class="top"><span class="num">0${i+1}</span><h3>${c.n}</h3><p>${c.d}</p></div>
  <div class="col-art stk">${art(c.type,c.t)}</div>
  <span class="go">Ver colección →</span>
 </div>`).join('');

let activeCat='Todo';
const cats=['Todo',...COLS.map(c=>c.n)];
$('#filters').innerHTML=cats.map(c=>`<button class="fchip ${c==='Todo'?'on':''}" data-c="${c}">${c}</button>`).join('');
function renderGrid(){
  const list=PRODS.filter(p=>activeCat==='Todo'||p.cat===activeCat);
  $('#grid').innerHTML=list.length?list.map(p=>`
  <article class="prod reveal in">
   <div class="pimg b${p.bg}">${p.flag?`<span class="flag ${p.flag==='Favorito'?'fav':''}">${p.flag}</span>`:''}${art(p.type,p.t)}<span class="pspec">PLA · 0.2 mm</span><span class="refl">imagen de referencia</span></div>
   <div class="pinfo"><h3>${p.n}</h3><small>${p.cat}</small><span class="price">${Bs(p.price)}</span></div>
   <button class="padd" data-id="${p.id}">Añadir al carrito</button>
  </article>`).join(''):'<p style="grid-column:1/-1;color:var(--muted);font:400 1.6rem var(--display)">Pronto habrá más piezas en esta colección.</p>';
}
renderGrid();
$('#filters').addEventListener('click',e=>{const b=e.target.closest('.fchip');if(!b)return;activeCat=b.dataset.c;document.querySelectorAll('.fchip').forEach(x=>x.classList.toggle('on',x===b));renderGrid()});
$('#cols').addEventListener('click',e=>{const c=e.target.closest('.colcard');if(!c)return;activeCat=c.dataset.cat;document.querySelectorAll('.fchip').forEach(x=>x.classList.toggle('on',x.dataset.c===activeCat));renderGrid();$('#tienda').scrollIntoView({behavior:'smooth'})});

$('#arches').innerHTML=EVENTS.map(e=>`
 <div class="arch reveal" data-ev="${e.ev}"><div class="art">${art(e.type,e.t)}</div><h3>${e.n}</h3><p>${e.d}</p><a href="#personaliza">Cotizar →</a></div>`).join('');
$('#arches').addEventListener('click',e=>{const a=e.target.closest('.arch');if(!a)return;$('#pevt').value=a.dataset.ev;updatePrev();$('#personaliza').scrollIntoView({behavior:'smooth'})});

$('#allDeals').addEventListener('click',function(){const d=$('#deals');d.classList.toggle('all');this.firstChild.textContent=d.classList.contains('all')?'Mostrar menos ':'Ver todas las ofertas ';
  d.querySelectorAll('.extra').forEach(x=>x.classList.add('in'))});

/* ============ CARRITO ============ */
let cart={};try{cart=JSON.parse(localStorage.getItem('kek_cart')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('kek_cart',JSON.stringify(cart))}catch(e){}};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2200)}
function renderCart(){
  const ids=Object.keys(cart).filter(id=>ITEMS[id]);let tot=0,cnt=0;
  $('#dl').innerHTML=ids.length?ids.map(id=>{const it=ITEMS[id],q=cart[id];tot+=it.price*q;cnt+=q;
   return `<div class="ci"><div class="th">${art(it.type,it.t)}</div><div><h4>${it.name}</h4><div class="qty"><button data-a="-" data-id="${id}">−</button><span>${q}</span><button data-a="+" data-id="${id}">+</button></div></div><div><div class="pr">${Bs(it.price*q)}</div><button class="rm" data-a="x" data-id="${id}">Quitar</button></div></div>`}).join(''):'<div class="empty">Tu carrito está vacío.<br>Todavía.</div>';
  $('#total').textContent=Bs(tot);$('#count').textContent=cnt;save();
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
  const msg=`Hola KEKOSITA, quiero hacer este pedido (demo):\n${lines.join('\n')}\nTotal: ${Bs(tot)}`;
  window.open(`https://wa.me/${WA}?text=`+encodeURIComponent(msg),'_blank');
};
renderCart();

/* ============ NAV ============ */
$('#burger').onclick=()=>$('#links').classList.toggle('open');
$('#links').addEventListener('click',e=>{if(e.target.tagName==='A')$('#links').classList.remove('open')});

/* ============ PERSONALIZA ============ */
const SW=[{n:'Verde lima',hi:'#f6ffc4',base:'#e3f56b',lo:'#9fb81a',tx:'#22383a'},{n:'Rosa',hi:'#fde4e8',base:'#f8c7cd',lo:'#d9737f',tx:'#1e2b2a'},{n:'Azul lavanda',hi:'#b3b3ff',base:'#5050e6',lo:'#2a2aa8',tx:'#fde4f0'},{n:'Verde salvia',hi:'#b8f5d6',base:'#2fd08a',lo:'#078a55',tx:'#1e2b2a'},{n:'Grafito',hi:'#8f9ea3',base:'#4c5b60',lo:'#243034',tx:'#fffdf7'},{n:'Crema',hi:'#ffffff',base:'#f6ecdc',lo:'#c3ae8c',tx:'#1e2b2a'}];
let sw=0;
$('#sw').innerHTML=SW.map((s,i)=>`<button type="button" class="${i?'':'on'}" data-i="${i}" title="${s.n}" style="background:linear-gradient(150deg,${s.hi},${s.base} 60%,${s.lo})"></button>`).join('');
function updatePrev(){const s=SW[sw],p=$('#plq');p.style.setProperty('--hi',s.hi);p.style.setProperty('--base',s.base);p.style.setProperty('--lo',s.lo);p.style.setProperty('--tx',s.tx);$('#ptext').textContent=$('#pname').value||'Tu nombre'}
$('#sw').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sw=+b.dataset.i;document.querySelectorAll('#sw button').forEach(x=>x.classList.toggle('on',x===b));updatePrev()});
$('#pname').addEventListener('input',updatePrev);updatePrev();
$('#pform').addEventListener('submit',e=>{e.preventDefault();
  const msg=`Hola KEKOSITA, quiero personalizar un producto (demo):\nObjeto: ${$('#pobj').value}\nTexto: ${$('#pname').value}\nOcasión: ${$('#pevt').value}\nCantidad: ${$('#pqty').value}\nColor: ${SW[sw].n}\nDetalles: ${$('#pmsg').value||'—'}`;
  window.open(`https://wa.me/${WA}?text=`+encodeURIComponent(msg),'_blank');toast('Solicitud lista para enviar por WhatsApp');});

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
