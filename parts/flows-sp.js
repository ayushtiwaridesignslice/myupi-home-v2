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
/* accounts the spends can be filtered by: every linked bank account and credit card, or all of them (f = share of all spends) */
const SPACC=[
 {k:'others',n:'All accounts',s:'3 bank accounts · 2 credit cards',f:1},
 {k:'hdfc',n:'HDFC Bank',s:'Savings · xx2942',f:.46,t:'bank'},
 {k:'blue',n:'SBI',s:'Savings · xx6317',f:.22,t:'bank'},
 {k:'hsbc',n:'HSBC',s:'Savings · xx4410',f:.12,t:'bank'},
 {k:'slice',n:'slice credit card',s:'RuPay credit card · xx8031',f:.13,t:'cc'},
 {k:'hdfc',n:'HDFC Bank credit card',s:'RuPay credit card · xx1123',f:.07,t:'cc'},
];
/* the six months of data, then the months still to come (shown disabled in the month strip) */
const SPNEXT=['January','February'];
const SPDAY=27, SPDAYS=31; /* December is in progress: day 27 of 31 */
const SPMAX=Math.max(...SPMON.flatMap(x=>x.v));
const inr=v=>'₹'+Math.round(v).toLocaleString('en-IN');
let SP={mi:5,sel:-1,ai:0};
const spF=()=>SPACC[SP.ai].f;
const spMon=mi=>({n:SPMON[mi].n,v:SPMON[mi].v.map(v=>Math.round(v*spF()))});
const spSelf=mi=>Math.round(SPSELF[mi]*spF());
const spTot=mi=>spMon(mi).v.reduce((a,b)=>a+b,0);
const spLive=mi=>mi===SPMON.length-1;
/* what the previous month had reached by the same day (whole month when this month is over) */
const spPrevSame=mi=>{ const p=spTot(mi-1); return spLive(mi)?Math.round(p*SPDAY/30):p; };

/* merchants inside a category for a month: fixed amounts first (autopays), the rest split by weight; always sums to the bar */
function spMerch(ci,mi){
  const c=SPCAT[ci], tot=spMon(mi).v[ci];
  if(c.fx){ const fx=c.fx.map(v=>Math.round(v*spF())), rest=tot-fx.reduce((a,b)=>a+b,0);
    return c.mer.map((n,i)=>({n,v:i?fx[i]:rest})).filter(x=>x.v>0); }
  let left=tot; return c.mer.map((n,i)=>{ const v=i===c.mer.length-1?left:Math.round(tot*c.w[i]); left-=v; return {n,v}; });
}
/* credit share: a bank account is never credit, a credit card always is; all accounts mixes by category */
const spCredit=(mi,ci)=>{ const a=SPACC[SP.ai], v=spMon(mi).v;
  if(a.t) return a.t==='cc'?(ci<0?spTot(mi):v[ci]):0;
  return ci<0?SPCAT.reduce((s,c,i)=>s+Math.round(v[i]*c.cr),0):Math.round(v[ci]*SPCAT[ci].cr); };
const spCount=(mi,ci)=>ci<0?SPCAT.reduce((a,_,i)=>a+spMerch(i,mi).length,0):spMerch(ci,mi).length;

/* bar heights: one fixed scale for every month, so switching months shows real growth or shrink */
const BAR_H=208, BAR_MIN=52;
const spH=(v,mx=SPMAX)=>Math.round(BAR_MIN+(BAR_H-BAR_MIN)*v/mx); /* each month scales to its own top category: no month-to-month comparison */

function spendsScreen(m){
  const cols=SPCAT.map((c,i)=>`<button class="sp-col" data-i="${i}" style="--c:${c.c}" aria-label="${c.n}" aria-pressed="false">
     <span class="sp-bar"><span class="sp-ic">${spIcon(c.k)}</span></span></button>`).join('');
  const mons=[...SPMON.map((x,i)=>`<button class="sp-mp" data-mi="${i}" aria-label="${x.n} 2026"><span>${x.n.slice(0,3)}</span></button>`),
    ...SPNEXT.map(n=>`<button class="sp-mp" disabled aria-label="${n} 2027, not yet"><span>${n.slice(0,3)}</span></button>`)].join('');
  return `${fTop(m)}<div class="f-body sp">
   <div class="sp-acc"><button class="sp-ab" aria-haspopup="dialog"><span></span><i style="--chv:url(${FA('light','chevron-down-16.svg')})"></i></button></div>
   <div class="sp-hero"><p>Total UPI spends</p><h1 class="sp-tot"></h1>
    <div class="sp-cmp"><div class="sp-rot"><span class="sp-cl1"></span>
     <button class="sp-vi" tabindex="-1" aria-hidden="true"><i class="sp-sh" style="--shm:url(${FA('light','shimmer.svg')})"></i><span>View insights</span><i class="sp-vc" style="--chv:url(${FA('light','chevron-left-16.svg')})"></i></button><span class="sp-cl1" aria-hidden="true"></span></div></div></div>
   <div class="sp-read" aria-live="polite"><b></b><span></span></div>
   <div class="sp-bars" role="group" aria-label="Spends by category. Press and slide to compare">${cols}</div>
   <div class="sp-mons" role="group" aria-label="Month"><i class="sp-msp"></i>${mons}<i class="sp-msp"></i></div>
   <div class="sp-hint">Press and slide across the bars</div>
   <div class="sp-cat"><div class="sp-lh"><span class="f-sh">Spending by category</span><button class="sp-clr" hidden>Show all</button></div>
   <div class="sp-list"></div></div>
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
  const mi=SP.mi, sel=SP.sel, mon=spMon(mi), prev=SPMON[mi-1], tot=spTot(mi);
  spMonths(root);
  tweenNum(root.querySelector('.sp-tot'),tot);
  const cl=prev?(d=>`${inr(Math.abs(d))} ${d>0?'more':'less'} than last month`)(tot-spPrevSame(mi)):'First month on MyUPI';
  root.querySelectorAll('.sp-cl1').forEach(e=>e.textContent=cl);
  /* bars */
  root.querySelector('.sp-bars').classList.toggle('has',sel>=0);
  root.querySelectorAll('.sp-col').forEach((col,i)=>{
    const h=spH(mon.v[i],Math.max(...mon.v));
    col.style.setProperty('--h',(first?BAR_MIN:h)+'px');
    col.classList.toggle('on',i===sel); col.setAttribute('aria-pressed',i===sel);
    col.setAttribute('aria-label',`${SPCAT[i].n}, ${inr(mon.v[i])}`);
  });
  /* readout above the bars */
  const r=root.querySelector('.sp-read b'), rs=root.querySelector('.sp-read span');
  if(sel<0){ cancelAnimationFrame(r._raf); r.dataset.v=''; r.textContent='6 categories'; rs.textContent=`· ${spCount(mi,-1)} merchants`; }
  else { tweenNum(r,mon.v[sel],240); rs.textContent=`on ${SPCAT[sel].n} · ${Math.round(mon.v[sel]/tot*100)}%`; }
  spList(root); spPaid(root);
}
/* top row: the account filter (title centres on its own text, the chevron hangs off the right) */
function spMonths(root){
  const a=SPACC[SP.ai], b=root.querySelector('.sp-ab');
  b.querySelector('span').textContent=a.n; b.setAttribute('aria-label',`${a.n}. Change account`);
  root.querySelectorAll('.sp-mp[data-mi]').forEach(p=>{ const on=+p.dataset.mi===SP.mi; p.classList.toggle('on',on); p.setAttribute('aria-pressed',on); });
}
function spAccSheet(m){
  const row=(a,i)=>`<button class="ss-ro sp-arow" role="radio" aria-checked="${SP.ai===i}" data-ai="${i}">${mark(a.k,m,'l40')}<span class="sp-at"><b>${a.n}</b><span>${a.s}</span></span>${ssRadio(SP.ai===i)}</button>`;
  const grp=(t,f)=>`<div class="sp-ag">${t}</div>`+SPACC.map((a,i)=>f(a)?row(a,i):'').join('');
  return `<div class="f-sb ss-sc"><h2 class="ss-st">Choose account</h2><div class="ss-ros sp-aros" role="radiogroup" aria-label="Choose account">
   ${row(SPACC[0],0)}${grp('Bank accounts',a=>a.t==='bank')}${grp('Credit cards',a=>a.t==='cc')}</div></div>`;
}
/* the line under the total turns over, forever: comparison → View insights → comparison… */
function spRotate(root){
  clearInterval(spRotate.t);
  const rot=root.querySelector('.sp-rot'), vi=root.querySelector('.sp-vi'); let i=0;
  const set=(n,anim)=>{ rot.style.transition=anim?'':'none'; rot.style.transform=`translateY(${-28*n}px)`; if(!anim) void rot.offsetHeight; rot.style.transition=''; };
  spRotate.t=setInterval(()=>{ if(!rot.isConnected) return clearInterval(spRotate.t);
    if(i===1&&rot.matches(':hover,:focus-within')) return;
    i++; set(i,true); vi.tabIndex=i===1?0:-1; vi.setAttribute('aria-hidden',i!==1);
    if(i===2) setTimeout(()=>{ if(i===2){ i=0; set(0,false); } },500);
  },2000);
}
/* month strip (as in slice): the month shown sits in the middle; swipe or tap a month to bring it to the middle, it loads when it settles */
function spStrip(root){
  const sc=root.querySelector('.sp-mons'), pills=[...sc.querySelectorAll('.sp-mp')], live=pills.filter(p=>!p.disabled);
  const centre=(p,smooth)=>sc.scrollTo({left:p.offsetLeft-(sc.clientWidth-p.offsetWidth)/2,behavior:smooth&&!CALMSP.matches?'smooth':'auto'});
  const near=()=>{ const c=sc.scrollLeft+sc.clientWidth/2; return pills.reduce((b,p)=>Math.abs(p.offsetLeft+p.offsetWidth/2-c)<Math.abs(b.offsetLeft+b.offsetWidth/2-c)?p:b); };
  const mark=p=>{ const q=p.disabled?live[live.length-1]:p; pills.forEach(x=>x.classList.toggle('on',x===q)); };
  let t=0, drag=null;
  const settle=()=>{ if(drag) return; const p=near();
    if(p.disabled) return centre(live[live.length-1],true);
    const i=+p.dataset.mi; if(i!==SP.mi){ SP.mi=i; SP.sel=-1; spUpdate(root,false); } };
  sc.addEventListener('scroll',()=>{ mark(near()); clearTimeout(t); t=setTimeout(settle,140); },{passive:true});
  /* mouse: drag the strip like a finger would */
  sc.addEventListener('pointerdown',e=>{ if(e.pointerType!=='mouse') return; drag={x:e.clientX,l:sc.scrollLeft,moved:false}; sc.classList.add('drag'); });
  addEventListener('pointermove',e=>{ if(!drag) return; const dx=e.clientX-drag.x; if(Math.abs(dx)>4) drag.moved=true; sc.scrollLeft=drag.l-dx; });
  addEventListener('pointerup',()=>{ if(!drag) return; const m=drag.moved; drag=null; sc.classList.remove('drag'); if(m){ sc.dataset.dragged='1'; setTimeout(()=>delete sc.dataset.dragged,50); centre(near().disabled?live[live.length-1]:near(),true); } });
  spStrip.centre=centre;
  requestAnimationFrame(()=>centre(pills[SP.mi],false));
}
function spSelfSheet(){
  const mi=SP.mi;
  return `<div class="f-sb"><div class="f-txt"><h2>Self transfers aren't counted</h2>
   <p>Money you move between your own bank accounts isn't spending, so it's left out of your totals. In ${SPMON[mi].n} that was ${inr(spSelf(mi))}.</p></div></div>
   <div class="f-bg"><div class="f-btns"><button class="f-btn p" data-act="done">Okay</button></div></div>`;
}
function spList(root){
  const mi=SP.mi, sel=SP.sel, mon=spMon(mi), prev=mi?spMon(mi-1):null, tot=spTot(mi), m=st.m;
  root.querySelector('.sp-lh .f-sh').textContent=sel<0?'Spending by category':SPCAT[sel].n;
  root.querySelector('.sp-clr').hidden=sel<0;
  let rows;
  if(sel<0){
    rows=SPCAT.map((c,i)=>({c,i,v:mon.v[i]})).sort((a,b)=>b.v-a.v).map(({c,i,v})=>`<button class="sp-row" data-ci="${i}" style="--c:${c.c}">
      <span class="sp-av">${spIcon(c.k)}</span><span class="sp-d"><b>${c.n}</b><span>${spMerch(i,mi).length} merchants · ${Math.round(v/tot*100)}%</span></span>
      <span class="sp-v"><b>${inr(v)}</b>${prev?spPct(v,prev.v[i]):''}</span></button>`).join('');
  } else {
    const c=SPCAT[sel];
    rows=spMerch(sel,mi).sort((a,b)=>b.v-a.v).map(x=>`<div class="sp-row mer" style="--c:${c.c}"><span class="sp-av">${spIcon(c.k)}</span>
      <span class="sp-d"><b>${x.n}</b><span>${Math.round(x.v/mon.v[sel]*100)}% of this category</span></span><span class="sp-v"><b>${inr(x.v)}</b></span></div>`).join('');
  }
  const L=root.querySelector('.sp-list'); L.innerHTML=rows; L.classList.remove('in'); void L.offsetWidth; L.classList.add('in');
}
function spPaid(root){
  const mi=SP.mi, sel=SP.sel, tot=sel<0?spTot(mi):spMon(mi).v[sel], cr=spCredit(mi,sel), bk=tot-cr, pc=v=>(v/tot*100).toFixed(1).replace('.0','');
  root.querySelector('.sp-paid').innerHTML=`<div class="f-sh">How you paid</div>
   <div class="sp-pbar">${bk?`<i style="flex:${bk} 0 0"></i>`:''}${cr?`<i class="cr" style="flex:${cr} 0 0"></i>`:''}</div>
   <div class="sp-pr"><i></i><span>Bank account</span><b>${bk?pc(bk)+'% · '+inr(bk):'Not used'}</b></div>
   <div class="sp-pr cr"><i></i><span>Credit</span><b>${cr?pc(cr)+'% · '+inr(cr):'Not used'}</b></div>`;
}

function spMount(root,fromHome){
  if(fromHome) SP={mi:SPMON.length-1,sel:-1,ai:0};
  spUpdate(root,!CALMSP.matches);
  if(!CALMSP.matches) requestAnimationFrame(()=>requestAnimationFrame(()=>{ root.querySelector('.sp-bars').classList.add('grow'); spUpdate(root,false); }));
  spWire(root); spRotate(root); spStrip(root);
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
  root.addEventListener('click',e=>{
    if(e.target.closest('.sp-ab')){ openFlowSheet(spAccSheet(st.m)); return; }
    const ar=e.target.closest('.sp-arow'); if(ar){ const i=+ar.dataset.ai, sh=ar.closest('.f-sheet');
      sh.querySelectorAll('.sp-arow').forEach(r=>{ const on=r===ar; r.setAttribute('aria-checked',on); r.querySelector('.ss-rd').outerHTML=ssRadio(on); });
      setTimeout(()=>{ closeFlowSheet(); if(i!==SP.ai){ SP.ai=i; SP.sel=-1; spUpdate(root,false); } },160); return; }
    const mp=e.target.closest('.sp-mp[data-mi]'); if(mp){ if(!mp.parentNode.dataset.dragged) spStrip.centre(mp,true); return; }
    if(e.target.closest('.sp-vi')){ go('spi'); return; }
    const row=e.target.closest('.sp-row[data-ci]'); if(row){ SP.sel=+row.dataset.ci; spUpdate(root,false); root.querySelector('.sp-read').scrollIntoView({behavior:CALMSP.matches?'auto':'smooth',block:'center'}); return; }
    if(e.target.closest('.sp-clr')){ SP.sel=-1; spUpdate(root,false); return; }
    if(e.target.closest('.sp-self')) openFlowSheet(spSelfSheet());
  });
}

/* ---------- Insights (plain sentences from the month's numbers) ---------- */
/* Insights page (from Spends › View insights): App bar, H2 title + subtitle, then a plain list — title 16/24 Medium (Text/Primary), body 14/20 Regular (Text/Secondary) */
function spInsightsScreen(m){
  const items=spInsightItems(), mon=spMon(SP.mi);
  return `${fTop(m)}<div class="f-body">${fHead('Insights',`${mon.n} 2026 · ${SP.ai?SPACC[SP.ai].n+' · ':''}based on your UPI payments across all apps`)}
   <div class="sp-ilist">${items.map(([a,b])=>`<div class="sp-irow"><b>${a}</b><span>${b}</span></div>`).join('')}</div></div>`;
}
function spInsightItems(){
  const mi=SP.mi, mon=spMon(mi), prev=mi?spMon(mi-1):null, tot=spTot(mi);
  const top=mon.v.indexOf(Math.max(...mon.v)), low=mon.v.indexOf(Math.min(...mon.v));
  const items=[[`${SPCAT[top].n} is ${Math.round(mon.v[top]/tot*100)}% of your spends`,`${inr(mon.v[top])} across ${spMerch(top,mi).length} merchants in ${mon.n}.`]];
  if(prev){ const d=tot-spTot(mi-1); const dd=mon.v.map((v,i)=>v-prev.v[i]); const big=dd.reduce((b,v,i)=>Math.abs(v)>Math.abs(dd[b])?i:b,0);
    items.push([`You spent ${inr(Math.abs(d))} ${d>0?'more':'less'} than ${prev.n}`,`The biggest change was ${SPCAT[big].n} (${dd[big]>0?'+':'−'}${inr(Math.abs(dd[big]))}).`]); }
  const cr=spCredit(mi,-1); items.push([`${Math.round(cr/tot*100)}% of your spends went on credit`,`${inr(cr)} through UPI on credit, the rest from your bank account.`]);
  items.push([`${SPCAT[low].n} was your lowest`,`${inr(mon.v[low])} this month.`]);
  items.push([`${inr(spSelf(mi))} in self transfers left out`,`Money moved between your own accounts isn’t spending, so it’s not in your totals.`]);
  return items;
}
function spInsights(){ const mon=spMon(SP.mi), items=spInsightItems();
  return `<div class="f-sb"><div class="sp-it"><h2 style="--spark:url(${A('light','imgIcon1')})"><i></i>Insights</h2><p class="sp-ic2">${mon.n} 2026 · ${SP.ai?SPACC[SP.ai].n+' · ':''}based on your UPI payments across all apps</p>
   ${items.map(([a,b])=>`<div class="sp-ii"><b>${a}</b><span>${b}</span></div>`).join('')}</div></div>
   <div class="f-bg"><div class="f-btns"><button class="f-btn p" data-act="done">Done</button></div></div>`;
}
