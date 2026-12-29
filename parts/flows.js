/* ---------- Autopay + Transactions: data and markup (Figma: My-UPI › Cladue › Transactions / Autopay / Filters) ---------- */
const FA=(m,f)=>`assets/flows/${m}/${f}`;
/* 20px bank/app mark inside a white circle; slice is its own purple disc */
const MARK={
  slice:{bg:'#d30ad7',f:'logo-slice.svg',ins:'37.5% 18.54% 40.41% 18.75%'},
  hdfc:{f:'logo-hdfc.svg',ins:'25%'},
  hsbc:{f:'logo-hsbc.svg',ins:'37.5% 25%'},
  blue:{f:'logo-blue.svg',ins:'25%'},            /* SBI keyhole */
  karnataka:{f:'logo-karnataka.svg',ins:'-1.875%'},
  others:{bg:'var(--sub)',f:'bank-transfer.svg',ins:'25%',th:1},
};
const mark=(k,m,cls='')=>{const x=MARK[k];return `<span class="f-mk ${cls}"${x.bg?` style="background:${x.bg}"`:''}><i style="inset:${x.ins}"><img src="${FA(x.th?m:'light',x.f)}" alt=""></i></span>`};
/* UPI app shown in a sheet: Cred / Gpay are plain round images; the rest use the filter sheet's app logos */
const APPI={Cred:'app-cred.png',Gpay:'app-gpay.png'};
const appMark=(a,m)=>a==='slice'?mark('slice',m):APPI[a]?`<img class="f-app" src="${FA(m,APPI[a])}" alt="">`:APPL[a]?`<img class="f-app" src="${FA(m,APPL[a])}" alt="">`:mark('others',m);

/* transactions, verbatim from the Figma list; st: ok / failed / pending, dir: out / in */
const TXN=[
  {n:'ZOMATO LIMITED',d:'24 Dec ‘26',a:'Cred',v:'₹480',dir:'out',mk:'slice',kind:'merchant',mon:'Dec 2026'},
  {n:'Blue Tokai',d:'21 Dec ‘26',a:'slice',v:'₹265',dir:'in',mk:'hsbc',kind:'merchant',mon:'Dec 2026'},
  {n:'Neha Rao',d:'17 Dec ‘26',a:'Gpay',v:'₹1,250',dir:'out',mk:'hdfc',kind:'p2p',mon:'Dec 2026'},
  {n:'Blinkit',d:'12 Dec ‘26',a:'Phonepe',v:'₹734',dir:'out',mk:'blue',kind:'merchant',mon:'Dec 2026'},
  {n:'Kabir Shah',d:'08 Dec ‘26',a:'slice',v:'₹920',dir:'in',mk:'blue',kind:'p2p',mon:'Dec 2026'},
  {n:'Metro Mart',d:'03 Dec ‘26',a:'BHIM',v:'₹158',dir:'out',mk:'hdfc',kind:'merchant',mon:'Dec 2026'},
  {n:'Meera Iyer',d:'28 Nov ‘26',a:'BHIM',v:'₹2,400',dir:'out',mk:'blue',kind:'p2p',mon:'Nov 2026'},
];
/* sheet details: Figma's four sheets are ZOMATO (merchant), Neha Rao (P2P) and the bank-transfer P2P (used for Meera Iyer);
   the other rows follow the same pattern. [label, value, mark] */
const BANK={slice:'slice credit card',hsbc:'HSBC bank',hdfc:'HDFC bank',blue:'SBI'};
const TXD=[
  {when:'24 DEC 2026, 2:45 PM',id:'6720342034203',mode:'Credit card',acct:['slice','slice credit card'],btn:['Raise a complaint']},
  {when:'21 DEC 2026, 9:12 AM',id:'5129847730156',mode:'Bank transfer',acct:['hsbc','HSBC bank'],btn:['Raise a complaint']},
  {when:'17 DEC 2026, 1:45 AM',id:'9384234232523',mode:'Credit card',acct:['hdfc','HDFC bank credit card UPI'],btn:['Raise complaint','Pay again']},
  {when:'12 DEC 2026, 7:30 PM',id:'4401958823317',mode:'Bank transfer',acct:['blue','SBI'],btn:['Raise a complaint']},
  {when:'08 DEC 2026, 6:05 PM',id:'7712039948261',mode:'Bank transfer',acct:['blue','SBI'],btn:['Raise a complaint']},
  {when:'03 DEC 2026, 11:20 AM',id:'2290441187530',mode:'Bank transfer',acct:['hdfc','HDFC bank'],btn:['Raise a complaint']},
  {when:'28 NOV 2026, 4:10 PM',id:'9384234232523',mode:'Bank transfer',acct:['blue','SBI'],ben:['karnataka','Karnataka bank xx9024'],btn:['Pay again!']},
];
const fTop=(m,title,sub,filter)=>`<div class="f-top">
  <div class="sb"><span class="tm">9:41</span><img class="st" src="${A(m,'imgStatusPro')}" alt=""></div>
  <div class="f-ab"><button class="f-back" aria-label="Back"><img src="${FA(m,'back.svg')}" alt=""></button>${filter?`<button class="f-filter" aria-label="Filters"><img src="${FA(m,'filter.svg')}" alt=""></button>`:''}</div></div>`;
const fHead=(title,sub)=>`<div class="f-hd"><h1>${title}</h1><p>${sub}</p></div>`;

function txRowF(t,i,m){
  const pos=t.dir==='in'&&t.st!=='failed'&&t.st!=='pending';
  return `<button class="f-tx${t.st?' '+t.st:''}" data-tx="${i}">
   <span class="f-av"><img class="${t.dir==='in'?'in':''}" src="${FA(m,t.st==='failed'?'status-error-16.svg':t.st==='pending'?'status-pending-16.svg':'arrow-out.svg')}" alt="${t.dir==='in'?'Received':'Paid'}"></span>
   <span class="f-d"><b>${t.n}</b><span class="f-sub"><span>${t.d}</span><img src="${FA(m,'dot.svg')}" alt=""><span>${t.a}</span></span></span>
   <span class="f-v"><b class="${pos?'pos':''}">${t.v}</b>${t.st==='failed'?'<em>Failed</em>':t.st==='pending'?'<em>Pending</em>':mark(t.mk,m)}</span></button>`;
}
/* Transaction list V2 (Figma 222:60473 / 222:60752): bank mark sits on the debit/credit avatar, app name under the amount */
function txRowF2(t,i,m){
  const pos=t.dir==='in'&&t.st!=='failed'&&t.st!=='pending';
  return `<button class="f-tx f-tx2${t.st?' '+t.st:''}" data-tx="${i}">
   <span class="f-av"><img class="${t.dir==='in'?'in':''}" src="${FA(m,t.st==='failed'?'status-error-16.svg':t.st==='pending'?'status-pending-16.svg':'arrow-out.svg')}" alt="${t.dir==='in'?'Received':'Paid'}">${t.mk==='slice'?`<span class="f-mk f-mk2"><i style="inset:37.5% 18.54% 40.41% 18.75%"><img src="${FA('light','logo-slice-white.svg')}" alt=""></i></span>`:mark(t.mk,m,'f-mk2')}</span>
   <span class="f-d"><b>${t.n}</b><span class="f-sub"><span>${t.d}</span></span></span>
   <span class="f-v"><b class="${pos?'pos':''}">${t.v}</b>${t.st==='failed'?'<em>Failed</em>':t.st==='pending'?'<em>Pending</em>':`<span class="f-tapp">${t.a}</span>`}</span></button>`;
}
function flow(s,m){
  const inner=s==='ai'?aiScreen(m):s==='cmp'?complaintsScreen(m):s==='cmpd'?complaintScreen(m):s==='rc'?raiseScreen(m):s==='txn'?txnScreen(m):s==='spends'?spendsScreen(m):s==='verify'?verifyScreen(m):s==='safety'?safetyScreen(m):s==='sotp'?otpScreen(m):s==='hist'?histScreen(m):s==='spi'?spInsightsScreen(m):autopayScreen(m);
  return `<div class="ph scr f-${s} h-${st.h} ${m==='dark'?'dk':''}">${inner}</div>`;
}

/* first payment's status can be switched in the preview sheet (Success / Failed / Pending: Figma's three states) */
function txnRows(){ const z=zState(); return TXN.map((t,i)=>i===0&&z!=='ok'?{...t,st:z}:t); }
/* money spent: completed payments out (failed / pending and money received don't count) */
const txSpent=t=>t.dir==='out'&&!t.st?+t.v.replace(/[^\d]/g,''):0;
function txnScreen(m){
  let mon='', rows='';
  txnRows().forEach((t,i)=>{ if(t.mon!==mon){mon=t.mon; rows+=`<div class="f-sh f-msh"><span>${mon}</span><span class="f-mt"></span></div>`;} rows+=tlState()==='v2'?txRowF2(t,i,m):txRowF(t,i,m); });
  return `${fTop(m,'','',true)}<div class="f-body">${fHead('UPI transactions','Across all upi app and bank accounts')}${rows}</div>`;
}
const pair=(l,v,mk)=>`<div class="f-pr"><span>${l}</span><b>${mk||''}<span>${v}</span></b></div>`;
const btns=b=>b.length>1?`<div class="f-btns two"><button class="f-btn o" data-act="complaint">${b[0]}</button><button class="f-btn p" data-act="pay">${b[1]}</button></div>`
  :`<div class="f-btns"><button class="f-btn ${b[0].endsWith('!')?'p':'o'}" data-act="${b[0].endsWith('!')?'pay':'complaint'}">${b[0].replace('!','')}</button></div>`;
function txSheet(t,m){
  const i=TXN.indexOf(TXN.find(x=>x.n===t.n)), d=TXD[i], st=i===0?zState():'ok', inn=t.dir==='in';
  const icon=st==='failed'?`<img class="f-st" src="${FA(m,'status-failed-48.svg')}" alt="">`:st==='pending'?`<img class="f-st" src="${FA(m,'status-pending-48.svg')}" alt="">`
    :`<span class="f-st ok"><img src="${FA(m,'check-36.svg')}" alt=""></span>`;
  const title=st==='failed'?'Payment failed':st==='pending'?'Payment pending':inn?'Payment received':'Payment successful';
  const b=st==='ok'?d.btn:['Raise a complaint'];
  return `<div class="f-sb"><div class="f-stack"><div class="f-hero">${icon}<div class="f-txt"><h2>${title}</h2><p>${t.v} ${inn?'From':'To'} ${t.n}</p><small>${d.when}</small></div></div>
   <div class="f-prs">${pair('Transaction ID',d.id)}${pair('Payment mode',d.mode)}${pair(inn?'Credited account':'Debited account',d.acct[1],mark(d.acct[0],m))}${pair('UPI app',t.a,appMark(t.a,m))}${d.ben?pair('Beneficiary account',d.ben[1],mark(d.ben[0],m)):''}</div></div></div>
   <div class="f-bg">${btns(b)}</div>`;
}

/* preview-only: status of the first payment (Zomato) */
const ZKEY='myupi-home-zomato';
function zState(){ try{const z=localStorage.getItem(ZKEY); if(['ok','failed','pending'].includes(z)) return z;}catch(e){} return 'ok'; }
function setZ(z){ try{localStorage.setItem(ZKEY,z)}catch(e){} }
/* preview-only: transaction list item variation (V1 current, V2 bank mark on the avatar) */
/* V2 (bank mark on the sent/received avatar) is the standard; new key so any older saved V1 choice doesn't bring the old rows back */
const TLKEY='myupi-home-txlist2';
function tlState(){ try{const t=localStorage.getItem(TLKEY); if(['v1','v2'].includes(t)) return t;}catch(e){} return 'v2'; }
function setTL(t){ try{localStorage.setItem(TLKEY,t)}catch(e){} }
let APPL={};
