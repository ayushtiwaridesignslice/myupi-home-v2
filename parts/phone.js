const UPI={"p": [["89.98% 95.37% 0.13% 0", "imgG30"], ["89.6% 90.15% 0.01% 4.53%", "imgG34"], ["89.98% 88.31% 0.39% 9.79%", "imgG38"], ["89.98% 84.62% 0.39% 11.64%", "imgG42"], ["89.98% 83.02% 0.39% 15.07%", "imgG38"], ["89.98% 79.33% 0.39% 16.92%", "imgG50"], ["89.98% 74.98% 0.39% 20.39%", "imgG54"], ["89.98% 69.15% 0.39% 27.19%", "imgG58"], ["89.6% 65.81% 0.39% 29.67%", "imgG62"], ["89.98% 61.22% 0.39% 34.85%", "imgG66"], ["89.57% 56.77% 0 37.69%", "imgG70"], ["89.98% 52.48% 0.39% 43.77%", "imgG74"], ["89.6% 47.44% 0.01% 47.24%", "imgG78"], ["89.98% 43.63% 0.39% 52.98%", "imgG82"], ["89.76% 40.61% 0.13% 55.76%", "imgG86"], ["89.98% 36.73% 0.39% 61.37%", "imgG90"], ["89.6% 31.47% 0.01% 63.21%", "imgG94"], ["89.98% 27.66% 0.39% 68.95%", "imgG98"], ["89.98% 24.48% 0.39% 71.77%", "imgG102"], ["89.98% 21.21% 0.39% 75.25%", "imgG106"], ["89.98% 17.35% 0.39% 78.9%", "imgG110"], ["89.6% 14.03% 0.39% 81.46%", "imgG114"], ["89.75% 8.86% 0.13% 86.58%", "imgG118"], ["89.98% 5.27% 0.39% 90.98%", "imgG122"], ["28.92% 15.6% 18.41% 71.94%", "imgG126"], ["29.08% 25.22% 18.18% 36.85%", "imgG130"], ["29.07% 59.39% 18.16% 2.64%", "imgG134"], ["29.01% 0 18.18% 86.13%", "imgG138"], ["29.01% 4.63% 18.18% 81.49%", "imgG142"]], "g": ["0 12.81% 82.42% 13.33%", "imgGroup"]};
const HOSTS=[
 {k:'slice',n:'slice'},{k:'bhim',n:'BHIM'},{k:'paytm',n:'Paytm'},{k:'phonepe',n:'PhonePe'},{k:'navi',n:'Navi'}];
const A=(m,f)=>`assets/${m}/${f}.svg`;
function logo(h,m){
  const d=m==='dark';
  switch(h){
    case 'slice': return `<span class="hl sl"><img src="${A(m,'imgVector')}" alt="slice"></span>`;
    case 'paytm': return `<img class="hl lg-paytm" src="assets/hosts/${d?'paytm_dark.svg':'paytm_logo.svg'}" alt="Paytm">`;
    case 'navi': return `<img class="hl lg-navi" src="assets/hosts/${d?'navi_dark.png':'navi_logo.png'}" alt="Navi">`;
    case 'phonepe': return `<img class="hl lg-phonepe" src="assets/hosts/${d?'phonepe_dark.svg':'phonepe_logo.svg'}" alt="PhonePe">`;
    case 'bhim': return `<img class="hl lg-bhim" src="assets/hosts/${d?'bhim_white.png':'bhim_dark.png'}" alt="BHIM">`;
  }
}
/* "My" drawn in the UPI mark's own geometry (stroke 2.08, bar 2.06, slant 2.893/10.535, cap 10.55): M = two arches like P/U, y = U with a descender; baseline matches UPI's (16.38 of 20) */
function myMark(){ return `<svg class="mym" viewBox="0 0 29.91 20" width="29.91" height="20" aria-hidden="true"><path transform="matrix(1 0 0 -1 0 16.38)" d="M0.0 0L2.609 9.5Q2.897 10.55 3.687 10.55L18.477 10.55Q19.377 10.55 19.199 9.9L16.48 0L14.4 0L16.731 8.49L11.611 8.49L9.28 0L7.2 0L9.531 8.49L4.411 8.49L2.08 0ZM20.605 7.3L22.685 7.3L21.246 2.06L26.086 2.06L27.525 7.3L29.605 7.3L26.721 -3.2L18.921 -3.2L19.487 -1.1400000000000001L25.207 -1.1400000000000001L25.52 0L19.39 0Q18.66 0 18.888 1.047Z"/></svg>`; }
function upi(m){
  const ins=s=>s.split(' ').map(v=>v==='0'?'0':v);
  let o=UPI.p.map(([s,f])=>{const [t,r,b,l]=ins(s);return `<i class="f" style="top:${t};right:${r};bottom:${b};left:${l}"><img src="${A(m,f)}" alt=""></i>`}).join('');
  /* Figma 222:61134: the "powered by" line above the UPI mark is gone */
  return `<span class="upi" role="img" aria-label="UPI">${o}</span>`;
}
/* preview-only logo variation: V1 host | MyUPI · V2 adds a "Data from all UPI apps" line set under the lockup */
const LGKEY='myupi-home-logo';
function lgState(){ try{const t=localStorage.getItem(LGKEY); if(['v1','v2'].includes(t)) return t;}catch(e){} return 'v1'; }
function setLG(t){ try{localStorage.setItem(LGKEY,t)}catch(e){} }
const LFKEY='myupi-home-tagfont';
function lfState(){ try{const t=localStorage.getItem(LFKEY); if(['space','darker'].includes(t)) return t;}catch(e){} return 'space'; }
function setLF(t){ try{localStorage.setItem(LFKEY,t)}catch(e){} }
function lgTag(){ return lgState()==='v2'?`<span class="lg-tag lf-${lfState()}">Activity from all UPI apps</span>`:''; }
/* v2 cards (Figma 131:7605): Spends left, Autopay right — same header block and the same footer block (infographic + one caption line) on both, so they line up */
const SPB=[[46,'#257de0'],[10,'#f47230'],[6,'#00b894'],[1,'#f2a600'],[37,'#c9cdd4']];
const APS=[['brand-netflix.png','nf'],['brand-spotify.png',''],['brand-apple.jpg','apple']];
const APN=5; /* the five autopays on the Autopay screen */
function cards(m){
  return `<div class="cards">
   <button class="xc" style="padding:0;font:inherit;text-align:left;cursor:pointer" aria-label="Spends, ₹56,480">
    <div class="h"><span>Spends</span><b>₹56,480</b></div>
    <div class="ft bar"><div class="s" role="img" aria-label="Shopping 46%, Entertainment 10%, Investments 6%, Travel 1%, Others 37%">${SPB.map(c=>`<i style="flex:${c[0]} 0 0;background:${c[1]}"></i>`).join('')}</div>
     <div class="k"><i></i><b>46%</b><span>Shopping</span></div></div>
   </button>
   <button class="xc" style="padding:0;font:inherit;text-align:left;cursor:pointer" aria-label="Autopay, ₹6,580, ${APN} active">
    <div class="h"><span>Autopay</span><b>₹6,580</b></div>
    <div class="ft"><div class="avs">${APS.map(a=>`<span class="ac"><img class="${a[1]}" src="assets/flows/light/${a[0]}" alt=""></span>`).join('')}<span class="ac more">+${APN-APS.length}</span></div>
     <span class="apc">${APN} active</span></div>
   </button></div>`;
}
const TXS=[['Zomato','24 Jan ‘26','BHIM','₹310',0,'bhim'],['Zepto','23 Jan ‘26','Phonepe','₹590',0,'pp'],['Thayagraj S','22 Jan ‘26','Gpay','₹2,325',1,'sl']];
function app(k,m){
  if(k==='bhim') return `<span class="app"><div><div class="lg"><div class="q"><img src="${A(m,'imgLogo')}" alt=""></div></div></div></span>`;
  if(k==='pp') return `<span class="app"><div><div class="lg"><img src="${A(m,'imgLogos')}" alt=""></div></div></span>`;
  return `<span class="app sl"><div><div class="lg"><img src="${A(m,'imgSlice')}" alt=""></div></div></span>`;
}
const txRow=(t,m)=>`<button class="tx"><span class="av"><img ${t[4]?`class="in" src="${A(m,'imgIcon3')}"`:`src="${A(m,'imgIcon2')}"`} alt="${t[4]?'Received':'Paid'}"></span>
  <span class="d"><b>${t[0]}</b><span class="sub">${t[1]}<img src="${A(m,'imgDot')}" alt="">${t[2]}</span></span>
  <span class="v"><b${t[4]?' class="pos"':''}>${t[3]}</b>${app(t[5],m)}</span></button>`;
/* Transaction list item V2 (same as the Transactions screen V2): logo badge on the avatar, date only, app name under the amount */
const txRow2=(t,m)=>`<button class="tx tx2"><span class="av"><img ${t[4]?`class="in" src="${A(m,'imgIcon3')}"`:`src="${A(m,'imgIcon2')}"`} alt="${t[4]?'Received':'Paid'}">${t[5]==='sl'?`<span class="app sw"><div><div class="lg"><img src="assets/flows/light/logo-slice-white.svg" alt=""></div></div></span>`:app(t[5],m)}</span>
  <span class="d"><b>${t[0]}</b><span class="sub">${t[1]}</span></span>
  <span class="v"><b${t[4]?' class="pos"':''}>${t[3]}</b><span class="tapp">${t[2]}</span></span></button>`;
const txRowH=(t,m)=>tlState()==='v2'?txRow2(t,m):txRow(t,m);
/* UPI Safety (Figma 131:7698): the quick actions moved here as DLS List item/Standard rows */
/* monochrome tiles (Figma Home v2 193:27058): Background/Secondary + Outline subtle ring, icon Text&Icons tertiary */
const SAFE=[['verify','Verify payee','','vf'],['upi-number','UPI number','',''],['complaint','Raise a complaint','','rc'],['switch','Safety switch','','ss']];
const safety=m=>`<div class="man"><div class="shd shd-r"><span>UPI Safety</span><button class="hva">View history<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11.0689 2.9122C10.7162 2.58481 10.1445 2.58482 9.79192 2.91223L4.93112 7.42563C4.57851 7.75304 4.57852 8.28385 4.93113 8.61124L9.75238 13.0878C10.105 13.4152 10.6767 13.4152 11.0293 13.0878C11.3819 12.7604 11.3819 12.2296 11.0293 11.9022L6.84652 8.01842L11.0689 4.09783C11.4215 3.77042 11.4215 3.2396 11.0689 2.9122Z" fill-rule="evenodd" clip-rule="evenodd"/></svg></button></div><div>${SAFE.map(r=>`<button class="mr${r[3]?' '+r[3]:''}"><span class="ma sf ${r[2]}"><i style="--ic:url(assets/safety/${r[0]}.svg)"></i></span><span>${r[1]}</span><span class="ch"><img src="${A(m,'imgInterfaceChevron')}" alt=""></span></button>`).join('')}</div></div>`;

function phone(h,m,v){
  const top=`<div class="grad"></div>
  <div style="position:absolute;left:0;top:0;width:360px">
   <div class="sb"><span class="tm">9:41</span><img class="st" src="${A(m,'imgStatusPro')}" alt=""></div>
   <div class="ab"><button class="ib" style="border:0;background:none" aria-label="Menu"><img src="${A(m,m==='light'?'imgTypeCentre':'imgInterfaceAlign')}" alt=""></button>
    <div class="lock">${logo(h,m)}<span class="vl"><div><div><img src="${A(m,'imgLine1')}" alt=""></div></div></span><span class="my" role="img" aria-label="MyUPI">${myMark()}${upi(m)}</span>${lgTag()}</div>
    <button class="ib" style="border:0;background:none" aria-label="Notifications"><img src="${A(m,'imgBell')}" alt=""></button></div>
  </div>
  ${aiBar(m)}`;
  let body;
  if(v==='v1') body=`${cards(m)}
   <div class="tc"><div class="tt">Recent transactions</div><div class="ls">${TXS.map(t=>txRowH(t,m)).join('')}</div><button class="va">View all</button></div>${safety(m)}`;
  else body=`<div class="flow">${cards(m)}<div class="grp"><div class="blk"><div class="shd">Recent transactions</div><div class="lst">${TXS.map(t=>txRowH(t,m)).join('')}<button class="va">View all</button></div></div><div class="blk" style="gap:0">${safety(m)}</div></div></div>`;
  return `<div class="ph ${v} h-${h} ${m==='dark'?'dk':''}">${top}${body}</div>`;
}
