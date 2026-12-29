/* ---------- Autopay (Figma 78:53446 / 78:53494) ---------- */
/* Netflix is Figma's sheet verbatim; the other mandates follow its pattern using their list subtitles (bank · app) */
const AUTOPAY=[
  {sec:'Entertainment',n:'Netflix',img:'brand-netflix.png',fit:'nf',bank:'slice',app:'Cred',v:'₹980',till:'12-08-2034',freq:'Custom',ex:'22 times'},
  {sec:'Entertainment',n:'Apple',img:'brand-apple.jpg',fit:'apple',bank:'SBI',app:'Phonepe',v:'₹499',till:'03-05-2031',freq:'Monthly',ex:'14 times'},
  {sec:'Entertainment',n:'Spotify',img:'brand-spotify.png',bank:'SBI',app:'Cred',v:'₹359',till:'19-01-2030',freq:'Monthly',ex:'31 times'},
  {sec:'Entertainment',n:'Hotstar',img:'brand-hotstar.jpg',fit:'hotstar',bank:'HDFC',app:'Phonepe',v:'₹599',till:'27-09-2029',freq:'Yearly',ex:'2 times'},
  {sec:'Investment',n:'Groww',img:'brand-groww.png',bank:'SBI',app:'slice',v:'₹16,500',till:'05-02-2036',freq:'Monthly',ex:'18 times',paused:1},
];
const APBANK={slice:['slice','slice credit card'],SBI:['blue','SBI'],HDFC:['hdfc','HDFC bank']};
const brand=(a,cls)=>`<span class="f-br ${cls||''}"><img class="${a.fit||''}" src="${FA('light',a.img)}" alt=""></span>`;
function autopayScreen(m){
  let sec='', rows='';
  AUTOPAY.forEach((a,i)=>{ if(a.sec!==sec){sec=a.sec; rows+=`<div class="f-sh">${sec}</div>`;}
    rows+=`<button class="f-ap" data-ap="${i}"><span class="f-apl">${brand(a)}<span class="f-apd"><b>${a.n}</b><span>${a.bank} · ${a.app}</span></span></span><b class="f-apv">${a.v}</b></button>`; });
  return `${fTop(m)}<div class="f-body">${fHead('Autopay','Manage mandates across all UPI app')}${rows}</div>`;
}
function apSheet(a,m){
  const b=APBANK[a.bank];
  /* top section: exploration A (identity row + amount hero), approved 2026-12-28 */
  return `<div class="f-sb"><div class="f-stack"><div class="ap-top">
    <div class="ap-id">${brand(a,'big')}<div class="ap-nm"><h2>${a.n}</h2><span>${a.sec}</span></div>${a.paused?'<span class="ap-tag ps">Paused</span>':'<span class="ap-tag">Active</span>'}</div>
    <div class="ap-hero"><b>${a.v}</b><span>Valid till ${a.till}</span></div></div>
   <div class="f-prs">${pair('Frequency',a.freq)}${pair('Executed',a.ex)}${pair('Linked bank',b[1],mark(b[0],m))}${pair('Active on',a.app,a.app==='slice'?mark('slice',m):appMark(a.app,m))}</div></div></div>
   <div class="f-bg"><div class="f-btns two">${a.paused?'<button class="f-btn o" data-act="resume">Resume</button>':'<button class="f-btn o" data-act="pause">Pause</button>'}<button class="f-btn p" data-act="cancel">Cancel</button></div></div>`;
}

/* ---------- Filters (Figma 78:55599): rail of categories, checkbox list; Show results filters the list ---------- */
APPL={Phonepe:'app-phonepe.png'};
const FCATS=[
  ['apps','All apps',[['slice','slice','slice'],['amazon','Amazon pay','app-amazonpay.png'],['gpay','Gpay','app-gpay-40.png'],['phonepe','Phonepe','app-phonepe.png'],['navi','Navi','app-navi.png'],['others','Others','others']]],
  ['ptype','Payment type',[['out','Paid'],['in','Received']]],
  ['status','Status',[['ok','Successful'],['pending','Pending'],['failed','Failed']]],
  ['date','Date range',[['dec','December 2026'],['nov','November 2026']]],
  ['amount','Amount',[['a1','Under ₹500'],['a2','₹500 – ₹2,000'],['a3','Above ₹2,000']]],
  ['bank','Bank account',[['slice','slice credit card'],['hdfc','HDFC bank'],['blue','SBI'],['hsbc','HSBC bank']]],
  ['mode','Mode',[['Credit card','Credit card'],['Bank transfer','Bank transfer']]],
  ['type','Type',[['merchant','Merchants'],['p2p','People']]],
];
/* checked box drawn inline so it takes the host colour (Figma: 20px r6 fill + 1.6 tick, centred in 24) */
const CKON='<svg class="fl-ck on" viewBox="-2 -2 24 24" aria-hidden="true"><rect width="20" height="20" rx="6"/><path d="M14 7.5 8.67 12.5 6 10"/></svg>';
let FSEL={}, fDraft={}, fTab='apps';
const appKey=a=>({slice:'slice',Gpay:'gpay',Phonepe:'phonepe'})[a]||'others';
const amt=v=>+v.replace(/[^\d]/g,'');
function txMatch(t,i){
  const z=i===0?zState():'ok', test={
    apps:appKey(t.a), ptype:t.dir, status:z, date:t.mon.startsWith('Dec')?'dec':'nov',
    amount:amt(t.v)<500?'a1':amt(t.v)<=2000?'a2':'a3', bank:TXD[i].acct[0], mode:TXD[i].mode, type:t.kind};
  return Object.entries(FSEL).every(([k,set])=>!set.length||set.includes(test[k]));
}
const fLogo=(o,m)=>o[2]==='slice'?`<span class="f-l40 sl"><i><img src="${FA('light','logo-slice-40.svg')}" alt=""></i></span>`
  :o[2]==='others'?`<span class="f-l40 ot"><img src="${FA(m,'bank-transfer-20.svg')}" alt=""></span>`:o[2]?`<img class="f-l40" src="${FA(m,o[2])}" alt="">`:'';
function filterBody(m){
  const cat=FCATS.find(c=>c[0]===fTab), sel=fDraft[fTab]||[];
  return `<div class="fl-rail">${FCATS.map(c=>`<button class="fl-tab${c[0]===fTab?' on':''}" data-c="${c[0]}" aria-pressed="${c[0]===fTab}"><span>${c[1]}</span>${(fDraft[c[0]]||[]).length?'<i></i>':''}</button>`).join('')}</div>
   <div class="fl-list">${cat[2].map(o=>`<button class="fl-opt" data-o="${o[0]}" role="checkbox" aria-checked="${sel.includes(o[0])}">${fLogo(o,m)}<span>${o[1]}</span>${sel.includes(o[0])?CKON:`<img class="fl-ck" src="${FA(m,'check-off.svg')}" alt="">`}</button>`).join('')}</div>`;
}
function filterSheet(m){
  fDraft=JSON.parse(JSON.stringify(FSEL)); fTab='apps';
  return `<div class="fl"><h2 class="fl-t">Filters</h2><div class="fl-cols">${filterBody(m)}</div>
   <div class="fl-ft"><button class="f-btn o" data-act="fclear">Clear all</button><button class="f-btn p" data-act="fapply">Show results</button></div></div>`;
}
const redrawFilter=()=>{ const c=fsheet?.sh.querySelector('.fl-cols'); if(c) c.innerHTML=filterBody(st.m); };
function pickFilterTab(b){ fTab=b.dataset.c; redrawFilter(); }
function toggleFilter(b){ const o=b.dataset.o, s=new Set(fDraft[fTab]||[]); s.has(o)?s.delete(o):s.add(o); fDraft[fTab]=[...s]; redrawFilter(); }
function applyFilters(){
  const body=stage.querySelector('.scr.f-txn .f-body'); if(!body) return;
  const rows=[...body.querySelectorAll('.f-tx')]; let shown=0;
  rows.forEach(r=>{ const i=+r.dataset.tx, ok=txMatch(TXN[i],i); r.hidden=!ok; if(ok) shown++; });
  const tr=txnRows();
  body.querySelectorAll('.f-sh').forEach(h=>{ let n=h.nextElementSibling, any=false, sum=0; while(n&&!n.classList.contains('f-sh')){ if(n.classList.contains('f-tx')&&!n.hidden){ any=true; sum+=txSpent(tr[+n.dataset.tx]); } n=n.nextElementSibling; } h.hidden=!any;
    const mt=h.querySelector('.f-mt'); if(mt) mt.textContent='₹'+sum.toLocaleString('en-IN'); }); /* month total = what was spent in the rows shown */
  body.querySelector('.f-empty')?.remove();
  if(!shown) body.insertAdjacentHTML('beforeend',`<div class="f-empty"><b>No transactions</b><span>Nothing matches these filters</span><button class="f-btn o" data-act="fclearlist">Clear filters</button></div>`);
  const fb=stage.querySelector('.scr .f-filter'); fb?.classList.toggle('on',Object.values(FSEL).some(v=>v.length));
}
function sheetAction(b){
  const a=b.dataset.act;
  if(vpSheetAction(a)) return;
  if(ssSheetAction(b)) return;
  if(cmSheetAction(b)) return;
  if(a==='fclear'){ fDraft={}; redrawFilter(); return; }
  if(a==='fapply'){ FSEL=JSON.parse(JSON.stringify(fDraft)); applyFilters(); }
  closeFlowSheet();
}
