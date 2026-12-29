/* ---------- Spends analytics: NPCI's six categories as bars you can press and slide across ---------- */
/* icons: slice DLS 2.0 (Documents/Bill, Devices/Tv, Shopping/Shopping bag, Objects/Flight, Shopping/Graph, Interface/Categories), fill = currentColor */
const SPI={
 bills:'<path d="M12.41 13c.66 0 1.2.55 1.2 1.22 0 .67-.54 1.22-1.2 1.22h-2.17c-.66 0-1.2-.55-1.2-1.22 0-.67.54-1.22 1.2-1.22h2.17Z"/><path d="M15.44 8.93c.66 0 1.2.55 1.2 1.22 0 .67-.54 1.22-1.2 1.22h-5.2c-.66 0-1.2-.55-1.2-1.22 0-.67.54-1.22 1.2-1.22h5.2Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M14.99 2C18.31 2 21 4.73 21 8.1v7.8C21 19.27 18.31 22 14.99 22h-4.3c-3.32 0-6.01-2.73-6.01-6.1V6.54l-1.07.01C3.28 6.55 3 6.26 3 5.92v-.85c0-1.56 1.15-2.85 2.63-3.05.08-.02.17-.02.25-.02h9.11ZM7.09 15.9c0 2.02 1.61 3.66 3.6 3.66h4.3c1.99 0 3.6-1.64 3.6-3.66V8.1c0-2.02-1.61-3.66-3.6-3.66H7.09V15.9Z"/>',
 ent:'<path d="M15.79 5.75h-.94l1.17-1.81c.38-.58.21-1.36-.37-1.74-.58-.38-1.36-.21-1.74.37l-1.74 2.7-1.74-2.7c-.38-.56-1.17-.73-1.75-.36-.58.38-.76 1.16-.37 1.74l1.17 1.81H8.21C4.79 5.75 2 8.54 2 11.96v3.84C2 19.22 4.79 22 8.21 22h7.58c3.42 0 6.21-2.78 6.21-6.2v-3.84c0-3.42-2.79-6.21-6.21-6.21Zm3.69 10.05c0 2.03-1.66 3.69-3.69 3.69H8.21c-2.03 0-3.69-1.66-3.69-3.69v-3.84c0-2.03 1.66-3.69 3.69-3.69h7.58c2.03 0 3.69 1.66 3.69 3.69v3.84Z"/><path d="M11.51 11.25c-.55-.36-1.29.04-1.29.71v3.85c0 .66.74 1.06 1.29.69l2.97-1.93c.5-.33.5-1.07 0-1.4l-2.97-1.92Z"/>',
 shop:'<path d="M16.52 20.99H7.48c-1.3 0-2.55-.57-3.39-1.58-.86-.99-1.24-2.31-1.04-3.61L4.41 6.84C4.74 4.62 6.61 3 8.84 3h6.21c2.2 0 4.06 1.59 4.42 3.78l1.46 8.96c.22 1.31-.15 2.65-1.01 3.66-.86 1.01-2.1 1.6-3.42 1.6v-.01ZM8.84 5.51c-1 0-1.82.72-1.97 1.7L5.51 16.17c-.09.59.08 1.17.46 1.62.38.44.93.7 1.51.7h9.04c.59 0 1.15-.26 1.52-.71.38-.45.54-1.04.45-1.63l-1.46-8.96c-.16-.97-.99-1.68-1.97-1.68H8.84Z"/><path d="M12.06 11.99c-1.64 0-3.14-.84-3.83-2.14-.32-.61-.09-1.37.52-1.69.61-.33 1.36-.09 1.68.52.21.4.8.8 1.63.8.84 0 1.45-.42 1.66-.82.33-.61 1.09-.83 1.69-.5.61.33.83 1.09.5 1.71-.7 1.29-2.21 2.12-3.85 2.12Z"/>',
 travel:'<path d="M10.16 22c-.69 0-1.38-.26-1.91-.79l-5.46-5.47A2.6 2.6 0 0 1 2 13.83c0-.73.28-1.39.79-1.9l.08-.08a3.07 3.07 0 0 1 3.31-.69l1.07.43.76-.92-2.96-2.28A2.75 2.75 0 0 1 4.4 4.48a2.94 2.94 0 0 1 3.34-1.14l5.55 1.85 1.58-1.57a5.47 5.47 0 0 1 3-1.56 3.53 3.53 0 0 1 3.1.99 3.53 3.53 0 0 1 .98 3.1 5.47 5.47 0 0 1-1.56 3l-1.58 1.57 1.85 5.56c.41 1.23-.06 2.61-1.15 3.34a2.75 2.75 0 0 1-3.91-.65l-2.28-2.97-.92.76.43 1.07c.46 1.14.19 2.44-.68 3.31l-.08.08c-.53.52-1.21.78-1.9.78Zm-5.12-8.55a.6.6 0 0 0-.41.17l-.08.08c-.07.07-.07.21 0 .28l5.48 5.47c.06.06.21.06.28 0l.08-.08a.6.6 0 0 0 .13-.63l-.59-1.46a1.8 1.8 0 0 1 .55-2.16l1.73-1.43a1.8 1.8 0 0 1 2.7.31l2.66 3.46c.13.17.38.21.56.09a.4.4 0 0 0 .17-.48l-1.97-5.9a1.8 1.8 0 0 1 .46-1.94l1.83-1.83c.46-.46.76-1.04.87-1.66.08-.46-.18-.79-.3-.9-.12-.12-.44-.39-.9-.3-.64.11-1.21.42-1.66.87l-1.83 1.83a1.8 1.8 0 0 1-1.93.46L6.95 5.72a.42.42 0 0 0-.48.17.41.41 0 0 0 .09.56l3.46 2.66a1.8 1.8 0 0 1 .31 2.71L8.9 13.55a1.8 1.8 0 0 1-2.16.55l-1.47-.59a.53.53 0 0 0-.23-.06Z"/>',
 invest:'<path d="M3.24 2c.68 0 1.24.55 1.24 1.24v12.57a3.72 3.72 0 0 0 3.71 3.71h12.57c.69 0 1.24.56 1.24 1.24 0 .68-.55 1.24-1.24 1.24H8.19A6.19 6.19 0 0 1 2 15.81V3.24C2 2.55 2.55 2 3.24 2Z"/><path d="M18.75 5.99a1.24 1.24 0 0 1 1.99 1.47l-4.12 5.55c-.2.26-.49.44-.82.49-.32.05-.65-.04-.92-.23l-2.67-1.99-3.1 3.86a1.24 1.24 0 0 1-1.93-1.55l3.85-4.79a1.24 1.24 0 0 1 1.7-.21l2.63 1.96 3.39-4.56Z"/>',
 others:'<path d="M6.78 11.57A4.79 4.79 0 0 1 2 6.78 4.79 4.79 0 0 1 6.78 2a4.79 4.79 0 0 1 4.79 4.78 4.79 4.79 0 0 1-4.79 4.79Zm0-7.05a2.26 2.26 0 1 0 0 4.52 2.26 2.26 0 0 0 0-4.52Z"/><path d="M6.78 22A4.79 4.79 0 0 1 2 17.22a4.79 4.79 0 0 1 4.78-4.79 4.79 4.79 0 0 1 4.79 4.79A4.79 4.79 0 0 1 6.78 22Zm0-7.04a2.26 2.26 0 1 0 0 4.52 2.26 2.26 0 0 0 0-4.52Z"/><path d="M17.19 3.26a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z"/><path d="M17.22 22a4.79 4.79 0 0 1-4.79-4.78 4.79 4.79 0 0 1 4.79-4.79A4.79 4.79 0 0 1 22 17.22 4.79 4.79 0 0 1 17.22 22Zm0-7.04a2.26 2.26 0 1 0 0 4.52 2.26 2.26 0 0 0 0-4.52Z"/>',
};
const spIcon=k=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SPI[k]}</svg>`;

/* NPCI categories, in NPCI's order (bars keep their place so colour and position always mean the same category) */
const SPCAT=[
 {k:'bills', n:'Utility & bill payments', c:'#9b5de5', cr:.10, mer:['BESCOM electricity','Airtel postpaid','ACT Fibernet','Jio recharge'],w:[.42,.24,.22,.12]},
 {k:'ent',   n:'Entertainment & media',   c:'#f47230', cr:.45, mer:['BookMyShow','Netflix','Hotstar','Apple','Spotify'],fx:[0,980,599,499,359]},
 {k:'shop',  n:'Retail & shopping',       c:'#257de0', cr:.30, mer:['Amazon','Myntra','Blinkit','Nykaa','DMart'],w:[.38,.22,.18,.12,.10]},
 {k:'travel',n:'Travel & mobility',       c:'#f2a600', cr:.05, mer:['Uber','Namma Metro','Rapido','IRCTC'],w:[.46,.22,.18,.14]},
 {k:'invest',n:'Investment & financial services',c:'#00b894',cr:0, mer:['Zerodha SIP','Digital gold'],w:[.8,.2]},
 {k:'others',n:'Others',                  c:'#a3a9b1', cr:0,  mer:['Neha Rao','Kabir Shah','Meera Iyer','Metro Mart'],w:[.34,.28,.24,.14]},
];
/* Jul → Dec 2026. December = Home's ₹56,480 (Retail 46%, Entertainment 10%, Investment 6%, Travel 1%; Home's "Others 37%" = bills 14% + others 23%) */
const SPMON=[
 {n:'July',     v:[7210,5890,22340,6120,3389,13191]},
 {n:'August',   v:[6980,3120,16870,3960,3389,10461]},
 {n:'September',v:[7690,3980,21460,1240,5000,12940]},
 {n:'October',  v:[8130,6920,29840,4380,3389,8591]},
 {n:'November', v:[7420,4210,18950,2860,3389,12091]},
 {n:'December', v:[7907,5648,25981,565,3389,12990]},
];
/* money moved between the user's own accounts: left out of every total */
const SPSELF=[1240,980,1520,2100,1380,1621];
const SPDAY=27, SPDAYS=31; /* December is in progress: day 27 of 31 */
const SPMAX=Math.max(...SPMON.flatMap(x=>x.v));
const inr=v=>'₹'+Math.round(v).toLocaleString('en-IN');
const spTot=mi=>SPMON[mi].v.reduce((a,b)=>a+b,0);
let SP={mi:5,sel:-1};
const spLive=mi=>mi===SPMON.length-1;
/* what the previous month had reached by the same day (whole month when this month is over) */
const spPrevSame=mi=>{ const p=spTot(mi-1); return spLive(mi)?Math.round(p*SPDAY/30):p; };
/* DLS 2.0 icons: Profile/Self transfer (Line), Status/Info; fill = currentColor */
const SPSELFI='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.3852 10.2881H11.365C9.03133 10.2782 7.14022 8.41339 7.14022 6.14403C7.15028 3.85493 9.05145 1.99997 11.3852 1.99997C13.7189 1.99997 15.62 3.87466 15.62 6.14403C15.62 7.23924 15.1875 8.28513 14.3828 9.07447C13.578 9.86382 12.5218 10.298 11.3852 10.298V10.2881ZM11.3852 7.82139C11.8479 7.82139 12.2704 7.64378 12.6023 7.32805C12.9343 7.01231 13.1053 6.58804 13.1053 6.14403C13.1053 5.21655 12.3307 4.4568 11.3852 4.4568C10.4396 4.4568 9.66506 5.21655 9.655 6.14403C9.655 7.06164 10.4295 7.81152 11.3751 7.82139H11.3852Z"/><path d="M11.1337 21.9802C11.013 21.9802 10.9023 21.9802 10.7917 21.9802C8.06565 21.8914 5.42011 21.033 3.53906 19.6221C2.63374 18.9511 2.08049 17.9349 2.01008 16.8495C1.93967 15.7642 2.36215 14.6985 3.17693 13.9289C5.15858 12.0542 8.25678 11.2156 12.1496 11.5017C12.8437 11.551 13.3668 12.143 13.3165 12.8238C13.2662 13.5047 12.6828 14.0079 11.9686 13.9684C8.81003 13.7316 6.36567 14.3433 4.92722 15.7148C4.64556 15.9812 4.50474 16.3364 4.52485 16.7114C4.54497 17.0863 4.73609 17.4317 5.05799 17.6783C6.53667 18.7834 8.65914 19.4543 10.8822 19.5333C11.8278 19.5727 13.0449 19.3853 13.055 19.3853C13.749 19.2866 14.3828 19.7405 14.4934 20.4114C14.6041 21.0824 14.1313 21.7138 13.4473 21.8224C13.397 21.8224 12.2402 22 11.1437 22L11.1337 21.9802Z"/><path d="M21.8064 13.771C21.9171 13.8105 21.9975 13.919 21.9975 14.0374C21.9975 14.1558 21.9271 14.2643 21.8165 14.3137L20.1366 15.0339C20.8709 17.4809 19.6437 20.0759 17.2597 21.1119C17.0786 21.1908 16.8875 21.2599 16.6964 21.3092C16.5757 21.3487 16.4349 21.3092 16.3645 21.2007L16.3343 21.1514C16.294 21.0527 16.3041 20.9442 16.3645 20.8554C17.31 19.5727 17.5011 17.9052 16.8573 16.4449L15.2077 17.1553C15.097 17.2046 14.9662 17.175 14.8757 17.0961C14.7852 17.0172 14.755 16.8889 14.8053 16.7804L16.4248 12.656C16.6059 12.1923 17.139 11.9654 17.6017 12.143L21.8064 13.7611V13.771Z"/></svg>';
const SPINFO='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 11C12.69 11 13.25 11.56 13.25 12.25V15.5801C13.25 16.27 12.69 16.8301 12 16.8301C11.31 16.8301 10.75 16.27 10.75 15.5801V12.25C10.75 11.56 11.31 11 12 11Z"/><path d="M12 7.42969C12.6899 7.42969 13.2499 7.9898 13.25 8.67969C13.25 9.36969 12.69 9.92969 12 9.92969C11.31 9.92969 10.75 9.36969 10.75 8.67969C10.7501 7.9898 11.3101 7.42969 12 7.42969Z"/><path fill-rule="evenodd" d="M12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2ZM12 4.5C7.86 4.5 4.5 7.86 4.5 12C4.5 16.14 7.86 19.5 12 19.5C16.14 19.5 19.5 16.14 19.5 12C19.5 7.86 16.14 4.5 12 4.5Z"/></svg>';

/* merchants inside a category for a month: fixed amounts first (autopays), the rest split by weight; always sums to the bar */
function spMerch(ci,mi){
  const c=SPCAT[ci], tot=SPMON[mi].v[ci];
  if(c.fx){ const rest=tot-c.fx.reduce((a,b)=>a+b,0); return c.mer.map((n,i)=>({n,v:i?c.fx[i]:rest})).filter(x=>x.v>0); }
  let left=tot; return c.mer.map((n,i)=>{ const v=i===c.mer.length-1?left:Math.round(tot*c.w[i]); left-=v; return {n,v}; });
}
const spCredit=(mi,ci)=>ci<0?SPCAT.reduce((a,c,i)=>a+Math.round(SPMON[mi].v[i]*c.cr),0):Math.round(SPMON[mi].v[ci]*SPCAT[ci].cr);
const spCount=(mi,ci)=>ci<0?SPCAT.reduce((a,_,i)=>a+spMerch(i,mi).length,0):spMerch(ci,mi).length;

/* bar heights: one fixed scale for every month, so switching months shows real growth or shrink */
const BAR_H=208, BAR_MIN=52;
const spH=v=>Math.round(BAR_MIN+(BAR_H-BAR_MIN)*v/SPMAX);

function spendsScreen(m){
  const mi=SP.mi;
  const cols=SPCAT.map((c,i)=>`<button class="sp-col" data-i="${i}" style="--c:${c.c}" aria-label="${c.n}" aria-pressed="false">
     <i class="sp-hatch"></i><span class="sp-bar"><span class="sp-ic">${spIcon(c.k)}</span></span></button>`).join('');
  return `${fTop(m)}<div class="f-body sp">
   <div class="sp-mon" role="group" aria-label="Month. Swipe or tap a month"><div class="sp-mt">${SPMON.map((x,i)=>`<button class="sp-mo" data-mi="${i}" aria-pressed="${i===mi}"><b>${x.n}</b><span> 2026</span></button>`).join('')}</div></div>
   <div class="sp-hero"><p>Total UPI spends</p><h1 class="sp-tot"></h1><div class="sp-cmp"></div></div>
   <div class="sp-read" aria-live="polite"><b></b><span></span></div>
   <div class="sp-bars" role="group" aria-label="Spends by category. Press and slide to compare">${cols}</div>
   <div class="sp-hint">Press and slide across the bars</div>
   <div class="sp-lh"><span class="f-sh">Spending by category</span><button class="sp-clr" hidden>Show all</button></div>
   <div class="sp-list"></div>
   <div class="sp-pc"></div>
   <div class="sp-paid"></div>
  </div>`;
}

/* ---------- live updates ---------- */
const CALMSP=matchMedia('(prefers-reduced-motion: reduce)');
function tweenNum(el,to,ms=360){
  const from=+el.dataset.v||0; el.dataset.v=to;
  if(CALMSP.matches||!from){ el.textContent=inr(to); return; }
  const t0=performance.now(), ease=t=>1-Math.pow(1-t,3);
  cancelAnimationFrame(el._raf);
  const step=now=>{ const t=Math.min(1,(now-t0)/ms); el.textContent=inr(from+(to-from)*ease(t)); if(t<1) el._raf=requestAnimationFrame(step); };
  el._raf=requestAnimationFrame(step);
}
function spPct(now,prev){ if(!prev) return ''; const p=Math.round((now-prev)/prev*100); if(!p) return `<span class="sp-ch">0%</span>`;
  return `<span class="sp-ch ${p>0?'up':'dn'}">${p>0?'↑':'↓'} ${Math.abs(p)}%</span>`; }

function spUpdate(root,first){
  const mi=SP.mi, sel=SP.sel, mon=SPMON[mi], prev=SPMON[mi-1], tot=spTot(mi);
  spMonths(root);
  tweenNum(root.querySelector('.sp-tot'),tot);
  const cmp=root.querySelector('.sp-cmp');
  if(prev){ const d=tot-spPrevSame(mi); cmp.innerHTML=`<span class="${d>0?'up':'dn'}">${inr(Math.abs(d))} ${d>0?'more':'less'} than last month</span>`; } else cmp.innerHTML=`<span>First month on MyUPI</span>`;
  /* bars */
  root.querySelector('.sp-bars').classList.toggle('has',sel>=0);
  root.querySelectorAll('.sp-col').forEach((col,i)=>{
    const h=spH(mon.v[i]), ph=prev?spH(prev.v[i]):0;
    col.style.setProperty('--h',(first?BAR_MIN:h)+'px');
    col.style.setProperty('--ph',(prev&&ph>h?ph:0)+'px');
    col.classList.toggle('on',i===sel); col.setAttribute('aria-pressed',i===sel);
    col.setAttribute('aria-label',`${SPCAT[i].n}, ${inr(mon.v[i])}`);
  });
  /* readout above the bars */
  const r=root.querySelector('.sp-read b'), rs=root.querySelector('.sp-read span');
  if(sel<0){ cancelAnimationFrame(r._raf); r.dataset.v=''; r.textContent='6 categories'; rs.textContent=`· ${spCount(mi,-1)} merchants`; }
  else { tweenNum(r,mon.v[sel],240); rs.textContent=`on ${SPCAT[sel].n} · ${Math.round(mon.v[sel]/tot*100)}%`; }
  spPace(root); spList(root); spPaid(root);
}
/* spent so far vs where last month was by the same day (month in progress only), and the self transfers left out */
/* Insights card (same build as How you paid): header · bar · rows · View full insights.
   Bar: spent so far against where last month was by today (a past month: against last month's total). */
function spPace(root){
  const mi=SP.mi, prev=SPMON[mi-1], tot=spTot(mi), el=root.querySelector('.sp-pc'), live=spLive(mi);
  let bar='', usualRow='', over=false;
  if(prev){ const usual=spPrevSame(mi), scale=Math.max(tot,usual,spTot(mi-1))*1.08; over=tot>usual;
    bar=`<div class="sp-ptr" role="img" aria-label="${inr(tot)} spent. ${prev.n} was at ${inr(usual)}${live?` by day ${SPDAY}`:''}"><i class="f" style="width:${(tot/scale*100).toFixed(1)}%"></i><i class="mk" style="left:${(usual/scale*100).toFixed(1)}%"></i></div>`;
    usualRow=`<div class="sp-pr sp-um"><span class="sp-lg"><i></i></span><span>${live?'Usual by today':prev.n}</span><b>${inr(usual)}</b></div>`; }
  el.classList.toggle('over',over);
  el.innerHTML=`<div class="f-sh">Insights</div>${bar}
   <div class="sp-pr sp-sf"><span class="sp-lg"><i></i></span><span>${live?'You paid so far':'You paid'}</span><b>${inr(tot)}</b></div>${usualRow}
   <button class="sp-pr sp-self" aria-label="Excluded self transfers, ${inr(SPSELF[mi])}. What this means"><span class="sp-lg sp-si">${SPSELFI}</span><span>Excluded self transfers</span><b>${inr(SPSELF[mi])}</b></button>
   <button class="sp-pr sp-ins" style="--spark:url(${A('light','imgIcon1')})"><span class="sp-lg"><i></i></span><span>View full insights</span><img class="sp-chv" src="${A(st.m,'imgInterfaceChevron')}" alt=""></button>`;
}
/* month strip: the month sits centred, its neighbours peek in from the edges; swipe or tap to move */
function spMonths(root){
  const t=root.querySelector('.sp-mt'); if(!t) return;
  t.querySelectorAll('.sp-mo').forEach((b,i)=>{ b.classList.toggle('on',i===SP.mi); b.setAttribute('aria-pressed',i===SP.mi); });
  const b=t.children[SP.mi], w=root.querySelector('.sp-mon').clientWidth;
  t.style.setProperty('--x',(w/2-(b.offsetLeft+b.offsetWidth/2))+'px');
}
function spSelfSheet(){
  const mi=SP.mi;
  return `<div class="f-sb"><div class="f-txt"><h2>Self transfers aren't counted</h2>
   <p>Money you move between your own bank accounts isn't spending, so it's left out of your totals. In ${SPMON[mi].n} that was ${inr(SPSELF[mi])}.</p></div></div>
   <div class="f-bg"><div class="f-btns"><button class="f-btn p" data-act="done">Okay</button></div></div>`;
}
function spList(root){
  const mi=SP.mi, sel=SP.sel, mon=SPMON[mi], prev=SPMON[mi-1], tot=spTot(mi), m=st.m;
  root.querySelector('.sp-lh .f-sh').textContent=sel<0?'Spending by category':SPCAT[sel].n;
  root.querySelector('.sp-clr').hidden=sel<0;
  let rows;
  if(sel<0){
    rows=SPCAT.map((c,i)=>({c,i,v:mon.v[i]})).sort((a,b)=>b.v-a.v).map(({c,i,v})=>`<button class="sp-row" data-ci="${i}" style="--c:${c.c}">
      <span class="sp-av">${spIcon(c.k)}</span><span class="sp-d"><b>${c.n}</b><span>${spMerch(i,mi).length} merchants · ${Math.round(v/tot*100)}%</span></span>
      <span class="sp-v"><b>${inr(v)}</b>${prev?spPct(v,prev.v[i]):''}</span></button>`).join('');
  } else {
    const c=SPCAT[sel];
    rows=spMerch(sel,mi).sort((a,b)=>b.v-a.v).map(x=>`<div class="sp-row mer" style="--c:${c.c}"><span class="sp-av l">${x.n[0]}</span>
      <span class="sp-d"><b>${x.n}</b><span>${Math.round(x.v/mon.v[sel]*100)}% of this category</span></span><span class="sp-v"><b>${inr(x.v)}</b></span></div>`).join('');
  }
  const L=root.querySelector('.sp-list'); L.innerHTML=rows; L.classList.remove('in'); void L.offsetWidth; L.classList.add('in');
}
function spPaid(root){
  const mi=SP.mi, sel=SP.sel, tot=sel<0?spTot(mi):SPMON[mi].v[sel], cr=spCredit(mi,sel), bk=tot-cr, pc=v=>(v/tot*100).toFixed(1).replace('.0','');
  root.querySelector('.sp-paid').innerHTML=`<div class="f-sh">How you paid</div>
   <div class="sp-pbar"><i style="flex:${bk} 0 0"></i>${cr?`<i class="cr" style="flex:${cr} 0 0"></i>`:''}</div>
   <div class="sp-pr"><i></i><span>Bank account</span><b>${pc(bk)}% · ${inr(bk)}</b></div>
   <div class="sp-pr cr"><i></i><span>Credit</span><b>${cr?pc(cr)+'% · '+inr(cr):'Not used'}</b></div>`;
}

function spMount(root,fromHome){
  if(fromHome) SP={mi:SPMON.length-1,sel:-1};
  spUpdate(root,!CALMSP.matches);
  if(!CALMSP.matches) requestAnimationFrame(()=>requestAnimationFrame(()=>{ root.querySelector('.sp-bars').classList.add('grow'); spUpdate(root,false); }));
  spWire(root);
}

/* ---------- press and slide (spring-loaded: the selection follows the finger, stays when you lift) ---------- */
/* subtle haptic for the bars.
   Android: Vibration API, a 12ms tick (needs one earlier tap on the page, so a first tap ticks on release).
   iOS 26.5+: scripts can't trigger haptics any more; WebKit only ticks when the user's own finger toggles a
   native <input switch>. So an invisible switch covers the bars: a tap toggles it (one system tick), and while
   dragging it is moved under the finger so each change of bar makes the finger cross the switch's middle
   (one system tick per crossing). WebKit starts tracking a switch drag ~200ms after touchstart. */
const SP_IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function spVib(){ if(SP_IOS||!navigator.vibrate) return false; try{ return navigator.vibrate(12); }catch(_){ return false; } }
function spHaptics(bars,at){
  if(!SP_IOS) return;
  if(getComputedStyle(bars).position==='static') bars.style.position='relative';
  const sw=document.createElement('input'); sw.type='checkbox'; sw.setAttribute('switch',''); sw.tabIndex=-1; sw.setAttribute('aria-hidden','true');
  const REST='appearance:none;-webkit-appearance:none;position:absolute;left:0;top:0;width:100%;height:100%;margin:0;padding:0;border:0;opacity:0;pointer-events:auto;touch-action:pan-y;z-index:5;background:none';
  sw.style.cssText=REST; bars.appendChild(sw);
  let t0=0, side=0, last=-1, placed=false, moved=false, hold=0;
  const place=(x,y)=>{ const r=bars.getBoundingClientRect();
    sw.style.cssText=`appearance:none;-webkit-appearance:none;position:absolute;margin:0;padding:0;border:0;opacity:0;pointer-events:none;z-index:5;width:4000px;height:8px;left:${x-r.left-(side?3000:1000)}px;top:${y-r.top-4}px`; };
  sw.addEventListener('touchstart',e=>{ if(e.touches.length>1) return; const t=e.touches[0]; t0=performance.now(); last=at(t.clientX); placed=false; moved=false; side=0; },{passive:true});
  sw.addEventListener('touchmove',e=>{ const t=e.touches[0]; if(!t) return; moved=true;
    if(performance.now()-t0<250) return;                       /* before WebKit tracks the switch */
    const i=at(t.clientX);
    if(!placed){ placed=true; last=i; place(t.clientX,t.clientY); return; }
    if(i!==last){ last=i; side^=1; }                           /* flip: the finger crosses the middle -> tick */
    place(t.clientX,t.clientY);
  },{passive:true});
  const end=()=>{ if(moved){ sw.style.display='none'; clearTimeout(hold); hold=setTimeout(()=>{ sw.style.cssText=REST; },250); } else sw.style.cssText=REST; };
  sw.addEventListener('touchend',end); sw.addEventListener('touchcancel',end);
}
function spWire(root){
  const bars=root.querySelector('.sp-bars');
  let down=false, moved=false, startSel=-1, x0=0;
  const at=x=>{ const r=bars.getBoundingClientRect(); return Math.max(0,Math.min(SPCAT.length-1,Math.floor((x-r.left)/r.width*SPCAT.length))); };
  let owe=false; spHaptics(bars,x=>at(x));
  const pick=i=>{ if(i===SP.sel) return; SP.sel=i; if(!SP_IOS&&!spVib()) owe=true; spUpdate(root,false); };
  /* the hint teaches the gesture once, then goes away for good */
  const HK='myupi-sp-hint'; const hint=root.querySelector('.sp-hint'); try{ if(localStorage.getItem(HK)) hint.hidden=true; }catch(_){}
  const learnt=()=>{ if(hint.hidden) return; hint.classList.add('bye'); setTimeout(()=>hint.hidden=true,300); try{localStorage.setItem(HK,'1')}catch(_){} };
  bars.addEventListener('pointerdown',e=>{ down=true; moved=false; x0=e.clientX; startSel=SP.sel; bars.classList.add('scrub'); try{bars.setPointerCapture(e.pointerId)}catch(_){} pick(at(e.clientX)); });
  bars.addEventListener('pointermove',e=>{ if(!down) return; if(Math.abs(e.clientX-x0)>6){ if(!moved) learnt(); moved=true; } pick(at(e.clientX)); });
  const up=e=>{ if(!down) return; down=false; bars.classList.remove('scrub');
    if(e.type==='pointerup'&&!moved&&startSel===SP.sel){ SP.sel=-1; spVib(); owe=false; spUpdate(root,false); }
    if(owe&&e.type==='pointerup'){ owe=false; spVib(); } }; /* tap the glowing bar again to clear */
  bars.addEventListener('pointerup',up); bars.addEventListener('pointercancel',up);
  bars.addEventListener('click',e=>{ if(e.detail!==0) return; const c=e.target.closest('.sp-col'); if(!c) return; const i=+c.dataset.i; SP.sel=SP.sel===i?-1:i; spUpdate(root,false); }); /* keyboard */
  bars.addEventListener('keydown',e=>{ if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight') return; e.preventDefault();
    const i=Math.max(0,Math.min(SPCAT.length-1,(SP.sel<0?0:SP.sel)+(e.key==='ArrowRight'?1:-1))); SP.sel=i; spUpdate(root,false); bars.children[i].focus(); });
  { const mon=root.querySelector('.sp-mon'), t=mon.querySelector('.sp-mt'); let x0=null, dx=0;
    mon.addEventListener('pointerdown',e=>{ x0=e.clientX; dx=0; root._monDrag=false; });
    mon.addEventListener('pointermove',e=>{ if(x0===null) return; dx=e.clientX-x0;
      if(Math.abs(dx)>6&&!root._monDrag){ root._monDrag=true; t.classList.add('drag'); try{mon.setPointerCapture(e.pointerId)}catch(_){} }
      if(root._monDrag) t.style.setProperty('--dx',dx+'px'); });
    const end=()=>{ if(x0===null) return; x0=null; t.classList.remove('drag'); t.style.setProperty('--dx','0px');
      if(root._monDrag){ const n=Math.max(0,Math.min(SPMON.length-1,SP.mi+(dx<-40?1:dx>40?-1:0))); if(n!==SP.mi){ SP.mi=n; spUpdate(root,false); } setTimeout(()=>root._monDrag=false,0); } };
    mon.addEventListener('pointerup',end); mon.addEventListener('pointercancel',end);
    addEventListener('resize',()=>spMonths(root)); document.fonts?.ready.then(()=>spMonths(root)); }
  root.addEventListener('click',e=>{
    const mo=e.target.closest('.sp-mo'); if(mo){ if(root._monDrag) return; const i=+mo.dataset.mi; if(i!==SP.mi){ SP.mi=i; spUpdate(root,false); } return; }
    const row=e.target.closest('.sp-row[data-ci]'); if(row){ SP.sel=+row.dataset.ci; spUpdate(root,false); root.querySelector('.sp-read').scrollIntoView({behavior:CALMSP.matches?'auto':'smooth',block:'center'}); return; }
    if(e.target.closest('.sp-clr')){ SP.sel=-1; spUpdate(root,false); return; }
    if(e.target.closest('.sp-ins')) openFlowSheet(spInsights());
    if(e.target.closest('.sp-self')) openFlowSheet(spSelfSheet());
  });
}

/* ---------- Insights (plain sentences from the month's numbers) ---------- */
function spInsights(){
  const mi=SP.mi, mon=SPMON[mi], prev=SPMON[mi-1], tot=spTot(mi);
  const top=mon.v.indexOf(Math.max(...mon.v)), low=mon.v.indexOf(Math.min(...mon.v));
  const items=[[`${SPCAT[top].n} is ${Math.round(mon.v[top]/tot*100)}% of your spends`,`${inr(mon.v[top])} across ${spMerch(top,mi).length} merchants in ${mon.n}.`]];
  if(prev){ const d=tot-spTot(mi-1); const dd=mon.v.map((v,i)=>v-prev.v[i]); const big=dd.reduce((b,v,i)=>Math.abs(v)>Math.abs(dd[b])?i:b,0);
    items.push([`You spent ${inr(Math.abs(d))} ${d>0?'more':'less'} than ${prev.n}`,`The biggest change was ${SPCAT[big].n} (${dd[big]>0?'+':'−'}${inr(Math.abs(dd[big]))}).`]); }
  const cr=spCredit(mi,-1); items.push([`${Math.round(cr/tot*100)}% of your spends went on credit`,`${inr(cr)} through UPI on credit, the rest from your bank account.`]);
  items.push([`${SPCAT[low].n} was your lowest`,`${inr(mon.v[low])} this month.`]);
  return `<div class="f-sb"><div class="sp-it"><h2 style="--spark:url(${A('light','imgIcon1')})"><i></i>Insights</h2><p class="sp-ic2">${mon.n} 2026 · based on your UPI payments across all apps</p>
   ${items.map(([a,b])=>`<div class="sp-ii"><b>${a}</b><span>${b}</span></div>`).join('')}</div></div>
   <div class="f-bg"><div class="f-btns"><button class="f-btn p" data-act="done">Done</button></div></div>`;
}
