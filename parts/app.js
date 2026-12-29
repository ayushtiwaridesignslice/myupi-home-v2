/* ---------- playable app ---------- */
const TINT={slice:['#FAF3F8','#130611'],paytm:['#F1F8FC','#00101A'],navi:['#F6F3F8','#0D0612'],phonepe:['#F6F2FA','#0D0618'],bhim:['#FCF5EE','#140A03']};
const CTA={slice:['#D30AD7','#D30AD7'],paytm:['#00B9F1','#00B9F1'],navi:['#7A2E9E','#C08AD8'],phonepe:['#5F259F','#A77BE0'],bhim:['#F47920','#F47920']};
const OK={h:HOSTS.map(x=>x.k),v:['v1','v2'],m:['light','dark'],s:['home','txn','autopay','spends','verify','safety','sotp','cmp','cmpd','rc','ai','hist','spi']};
const CALM=matchMedia('(prefers-reduced-motion: reduce)');
const KEY='myupi-home-state';
const root=document.documentElement;
const stage=document.getElementById('stage');
const sheet=document.getElementById('sheet');
const themeMeta=document.querySelector('meta[name=theme-color]');

function valid(s){return s&&OK.h.includes(s.h)&&OK.v.includes(s.v)&&OK.m.includes(s.m)}
/* screen (home / txn / autopay) lives only in the URL: launching the app always opens Home */
function readState(){
  const [h,v,m,sc]=location.hash.slice(1).split('/'), s=OK.s.includes(sc)?sc:'home';
  if(valid({h,v,m})) return {h,v,m,s};
  try{const o=JSON.parse(localStorage.getItem(KEY)); if(valid(o)) return {h:o.h,v:o.v,m:o.m,s};}catch(e){}
  return {h:'slice',v:'v1',m:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light',s};
}
const hashFor=o=>`#${o.h}/${o.v}/${o.m}${o.s&&o.s!=='home'?'/'+o.s:''}`;
let st=readState();
if(st.s==='sotp') st.s='safety'; /* the OTP step needs the accounts picked this session */
if(!document.querySelector('.gbar')) document.body.insertAdjacentHTML('beforeend','<div class="gbar" aria-hidden="true"></div>');
/* installed full screen (as in fingerprint-pay): Android hides its bars, so the bottom shows the app's own white/black;
   the mock's status bar stands in for the phone's, with the real time */
const FS=matchMedia('(display-mode: fullscreen)').matches||/[?&]ownbar\b/.test(location.search);
root.classList.toggle('fs',FS);
function tickTime(){ if(!FS) return; const d=new Date(), t=d.getHours()%12||12; const el=stage.querySelector('.ph .sb .tm'); if(el) el.textContent=t+':'+String(d.getMinutes()).padStart(2,'0'); }
if(FS) setInterval(tickTime,10000);
const isMob=()=>root.clientWidth<600;

function lum(hex){const c=[1,3,5].map(i=>parseInt(hex.substr(i,2),16)/255).map(x=>x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function paint(){
  const d=st.m==='dark', mob=isMob();
  root.classList.toggle('mob',mob); root.classList.toggle('desk',!mob);
  root.style.setProperty('--z',mob?root.clientWidth/360:1);
  const tint=st.s==='home'?TINT[st.h][d?1:0]:(d?'#090b0c':'#fff'); /* Autopay and Transactions: no top tint */
  root.style.setProperty('--page',mob?(d?'#090b0c':'#fff'):(d?'#1B1D20':'#E9EBEE'));
  root.style.setProperty('--stint',tint);
  root.style.setProperty('--capc',d?'#fff':'#16181C');
  root.style.setProperty('--pbg',d?'#090b0c':'#fff');
  root.style.colorScheme=d?'dark':'light';
  if(mob){ root.style.backgroundColor=d?'#090b0c':'#fff'; document.body.style.backgroundColor=d?'#090b0c':'#fff'; } else { root.style.backgroundColor=''; document.body.style.backgroundColor=''; }
  themeMeta.setAttribute('content',mob?tint:(d?'#1B1D20':'#E9EBEE'));
  const cta=CTA[st.h][d?1:0];
  sheet.style.setProperty('--dbg',cta); sheet.style.setProperty('--dfg',lum(cta)>.35?'#000000e6':'#fff');
}
let lastS=null, homeY=0;
function render(){
  const prev=lastS; lastS=st.s;
  if(prev==='home'&&st.s!=='home') homeY=scrollY;
  stage.querySelector('.ph')?.remove(); stage.querySelector('.foot')?.remove();
  stage.insertAdjacentHTML('beforeend',(st.s==='home'?phone(st.h,st.m,st.v):flow(st.s,st.m))+'<div class="foot"></div>');
  const ph=stage.querySelector('.ph');
  fsheet=null;
  if(st.s==='txn'){ if(prev!=='txn') FSEL={}; applyFilters(); }
  if(st.s==='spends') spMount(ph,prev!=='spends'&&prev!=='spi'); /* back from Insights keeps the month/account picked */
  if(prev==='verify'&&st.s!=='verify') vpStop();
  if(st.s==='verify') vpMount(ph);
  if(prev==='sotp'&&st.s!=='sotp') ssStop();
  if(st.s==='safety') ssMount(ph);
  if(st.s==='sotp') ssOtpMount(ph);
  if(['cmp','cmpd','rc'].includes(st.s)) cmMount(ph);
  if(st.s==='ai') aiMount(ph);
  if(st.s==='hist') hsMount(ph);
  if(prev&&prev!==st.s&&!CALM.matches) ph.classList.add(st.s==='home'||(prev==='sotp'&&st.s==='safety')||(prev==='spi'&&st.s==='spends')?'pop':'push');
  tickTime();
  if(st.s==='home'){
    const lk=ph.querySelector('.lock');
    lk.setAttribute('role','button'); lk.tabIndex=0;
    lk.setAttribute('aria-label',`${HOSTS.find(x=>x.k===st.h).n} · MyUPI. Switch app, layout or theme`);
    lk.setAttribute('aria-haspopup','dialog');
  }
  root.classList.toggle('sub',st.s!=='home');
  paint(); syncSheet();
  if(prev!==st.s) scrollTo(0,st.s==='home'&&prev?homeY:0);
  try{localStorage.setItem(KEY,JSON.stringify({h:st.h,v:st.v,m:st.m}))}catch(e){}
  history.replaceState(history.state,'',hashFor(st));
}
/* move between screens: forward pushes a history entry so the phone's back gesture returns */
function go(s){ if(st.s===s) return; history.pushState({d:1},'',hashFor({...st,s})); st={...st,s}; render(); }
function back(){ if(history.state&&history.state.d) history.back(); else { st={...st,s:'home'}; render(); } }

/* sheet */
function syncSheet(){
  sheet.classList.toggle('dk',st.m==='dark');
  sheet.querySelector('.hosts').innerHTML=HOSTS.map(x=>`<button class="hc" data-k="h" data-v="${x.k}" aria-pressed="${x.k===st.h}" aria-label="${x.n}"><span class="lock">${logo(x.k,st.m)}</span></button>`).join('');
  sheet.querySelectorAll('.seg2 button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.k==='z'?zState():b.dataset.k==='t'?tlState():b.dataset.k==='lg'?lgState():b.dataset.k==='lf'?lfState():st[b.dataset.k])===b.dataset.v));
}
let lastFocus=null;
function openSheet(){ lastFocus=document.activeElement; clearTimeout(sheet._t); sheet.classList.add('shown'); void sheet.offsetWidth; root.classList.add('open'); sheet.setAttribute('aria-hidden','false'); hideHint(true);
  setTimeout(()=>sheet.querySelector('[aria-pressed=true]')?.focus({preventScroll:true}),60); }
function closeSheet(){ root.classList.remove('open'); clearTimeout(sheet._t); sheet._t=setTimeout(()=>sheet.classList.remove('shown'),420); sheet.setAttribute('aria-hidden','true'); sheet.style.transform=''; lastFocus?.focus?.({preventScroll:true}); }
sheet.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.classList.contains('done')) return closeSheet();
  if(b.dataset.k==='z'){ setZ(b.dataset.v); syncSheet(); return; }
  if(b.dataset.k==='lg'){ setLG(b.dataset.v); syncSheet(); render(); return; }
  if(b.dataset.k==='lf'){ setLF(b.dataset.v); syncSheet(); render(); return; }
  if(b.dataset.k==='t'){ setTL(b.dataset.v); syncSheet(); if(st.s==='txn'||st.s==='home') render(); return; }
  const k=b.dataset.k; if(!k||st[k]===b.dataset.v) return;
  st={...st,[k]:b.dataset.v}; render();
  sheet.querySelector(`[data-k="${k}"][data-v="${b.dataset.v}"]`)?.focus({preventScroll:true});
});
document.getElementById('scrim').addEventListener('click',closeSheet);
addEventListener('keydown',e=>{ if(e.key==='Escape'&&root.classList.contains('open')) closeSheet(); });
stage.addEventListener('click',e=>{
  if(e.target.closest('.ph .lock')) return openSheet();
  if(st.s!=='home') return;
  if(e.target.closest('.ph .xc.ap')) return go('autopay');
  if(e.target.closest('.ph .mr.vf')) return go('verify');
  if(e.target.closest('.ph .mr.ss')) return go('safety');
  if(e.target.closest('.ph .hva')) return go('hist');
  if(e.target.closest('.ph .xc[aria-label^="Spends"]')) return go('spends');
  if(e.target.closest('.ph .va, .ph .tx')) return go('txn');
});
stage.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target.closest('.ph .lock')){e.preventDefault();openSheet();} });

/* drag the sheet down to close */
let y0=null,dy=0,t0=0;
sheet.addEventListener('pointerdown',e=>{ if(e.target.closest('button')) return; y0=e.clientY; dy=0; t0=performance.now(); sheet.classList.add('drag'); sheet.setPointerCapture(e.pointerId); });
sheet.addEventListener('pointermove',e=>{ if(y0===null) return; dy=Math.max(0,e.clientY-y0); sheet.style.transform=`translateY(${dy}px)`; });
const endDrag=()=>{ if(y0===null) return; sheet.classList.remove('drag'); const v=dy/Math.max(1,performance.now()-t0);
  y0=null; if(dy>sheet.offsetHeight*.3||v>.6) closeSheet(); else sheet.style.transform=''; };
sheet.addEventListener('pointerup',endDrag); sheet.addEventListener('pointercancel',endDrag);

/* one-time hint on phones */
const hint=document.getElementById('hint'); let hintT;
function hideHint(seen){ hint.classList.remove('on'); clearTimeout(hintT); if(seen) try{localStorage.setItem(KEY+'-hint','1')}catch(e){} }
function maybeHint(){ let seen=false; try{seen=!!localStorage.getItem(KEY+'-hint')}catch(e){}
  if(seen) return; setTimeout(()=>{hint.classList.add('on'); hintT=setTimeout(()=>hideHint(true),5000)},900); }

addEventListener('resize',paint);
function syncFromUrl(){ const s=readState(); if(JSON.stringify(s)!==JSON.stringify(st)){st=s;render();} }
addEventListener('popstate',()=>{ if(asSkipPop){ asSkipPop=false; return; } if(asClose(true)) return; if(closeFlowSheet(true)) return; syncFromUrl(); });
addEventListener('hashchange',syncFromUrl);
render(); maybeHint();

/* warm every image so switching never flashes */
addEventListener('load',()=>setTimeout(()=>ASSETS.forEach(u=>{const i=new Image();i.src=u}),300));
if('serviceWorker' in navigator && location.protocol==='https:') { navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>r.update());
  let had=!!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange',()=>{ if(had) location.reload(); had=true; }); }

/* ---------- motion ported from v49 ---------- */
/* Spends: legend line under the bar rotates through the categories (first line = Figma's 46% Shopping) */
const SPC=[['Shopping',46,'#257de0'],['Entertainment',10,'#f47230'],['Investments',6,'#00b894'],['Travel',1,'#f2a600'],['Others',37,'#c9cdd4']];
let rotT=null,rotI=null;
function spendsLegend(){
  clearTimeout(rotT); clearInterval(rotI);
  const k=stage.querySelector('.ph .bar .k'); if(!k) return;
  k.classList.add('rot'); k.setAttribute('aria-hidden','true');
  k.innerHTML=SPC.map((c,i)=>`<div class="ri${i?'':' on'}"><i style="background:${c[2]}"></i><b>${c[1]}%</b><span>${c[0]}</span></div>`).join('');
  if(CALM.matches) return;
  const items=[...k.children]; let i=0;
  rotT=setTimeout(()=>{ rotI=setInterval(()=>{
    const cur=items[i]; i=(i+1)%items.length; const nx=items[i];
    cur.classList.remove('on'); cur.classList.add('off'); nx.classList.remove('off'); nx.classList.add('on');
    setTimeout(()=>cur.classList.remove('off'),500);
  },2600)},1200);
}
/* Autopay (v2): circles start stacked on the first one and ease out left to right; plays once per Home landing */
function prepDeal(card){
  const cs=[...card.querySelectorAll('.ac')]; if(!cs.length) return cs;
  const x0=cs[0].offsetLeft;
  cs.forEach((c,i)=>{ c.style.setProperty('--x',(x0-c.offsetLeft)+'px'); c.style.setProperty('--d',(i*.07)+'s'); c.style.zIndex=i+1; });
  return cs;
}
function deal(card,load){
  card.classList.remove('go'); void card.offsetWidth;
  if(load) [...card.querySelectorAll('.ac')].forEach((c,i)=>c.style.setProperty('--d',(.35+i*.07)+'s'));
  card.classList.add('go');
}
/* the deal plays once every time Home is shown (first load, coming back from Autopay/Transactions, app or theme switch),
   starting when the card is actually on screen; tapping the card opens Autopay */
let apIO=null;
function motion(){
  apIO?.disconnect(); apIO=null;
  if(st.s!=='home') return;
  spendsLegend();
  const ap=stage.querySelector('.ph .xc[aria-label^="Autopay"]'); if(!ap) return;
  ap.classList.add('ap'); prepDeal(ap); if(CALM.matches) return;
  ap.classList.add('arm');
  /* direct position check (IntersectionObserver misreads the zoomed phone frame on first paint) */
  const check=()=>{ if(!apIO) return; if(!ap.isConnected) return apIO.disconnect();
    const r=ap.getBoundingClientRect(), h=innerHeight;
    if(r.top<h-r.height*.6&&r.bottom>r.height*.6){ apIO?.disconnect(); deal(ap,true); } };
  const onScroll=()=>check();
  addEventListener('scroll',onScroll,{passive:true});
  apIO={disconnect(){ removeEventListener('scroll',onScroll); apIO=null; }};
  requestAnimationFrame(()=>requestAnimationFrame(check)); setTimeout(()=>apIO&&check(),150); /* timer too: rAF can be paused while the page is still coming up */
}
const _render=render; render=function(){ _render(); motion(); };
motion(); flowsInit(); cmInit();
