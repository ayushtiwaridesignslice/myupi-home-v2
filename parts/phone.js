const UPI={"p": [["89.98% 95.37% 0.13% 0", "imgG30"], ["89.6% 90.15% 0.01% 4.53%", "imgG34"], ["89.98% 88.31% 0.39% 9.79%", "imgG38"], ["89.98% 84.62% 0.39% 11.64%", "imgG42"], ["89.98% 83.02% 0.39% 15.07%", "imgG38"], ["89.98% 79.33% 0.39% 16.92%", "imgG50"], ["89.98% 74.98% 0.39% 20.39%", "imgG54"], ["89.98% 69.15% 0.39% 27.19%", "imgG58"], ["89.6% 65.81% 0.39% 29.67%", "imgG62"], ["89.98% 61.22% 0.39% 34.85%", "imgG66"], ["89.57% 56.77% 0 37.69%", "imgG70"], ["89.98% 52.48% 0.39% 43.77%", "imgG74"], ["89.6% 47.44% 0.01% 47.24%", "imgG78"], ["89.98% 43.63% 0.39% 52.98%", "imgG82"], ["89.76% 40.61% 0.13% 55.76%", "imgG86"], ["89.98% 36.73% 0.39% 61.37%", "imgG90"], ["89.6% 31.47% 0.01% 63.21%", "imgG94"], ["89.98% 27.66% 0.39% 68.95%", "imgG98"], ["89.98% 24.48% 0.39% 71.77%", "imgG102"], ["89.98% 21.21% 0.39% 75.25%", "imgG106"], ["89.98% 17.35% 0.39% 78.9%", "imgG110"], ["89.6% 14.03% 0.39% 81.46%", "imgG114"], ["89.75% 8.86% 0.13% 86.58%", "imgG118"], ["89.98% 5.27% 0.39% 90.98%", "imgG122"], ["28.92% 15.6% 18.41% 71.94%", "imgG126"], ["29.08% 25.22% 18.18% 36.85%", "imgG130"], ["29.07% 59.39% 18.16% 2.64%", "imgG134"], ["29.01% 0 18.18% 86.13%", "imgG138"], ["29.01% 4.63% 18.18% 81.49%", "imgG142"]], "g": ["0 12.81% 82.42% 13.33%", "imgGroup"]};
const HOSTS=[
 {k:'slice',n:'slice'},{k:'paytm',n:'Paytm'},{k:'phonepe',n:'PhonePe'},{k:'navi',n:'Navi'},{k:'bhim',n:'BHIM'}];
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
function upi(m){
  const ins=s=>s.split(' ').map(v=>v==='0'?'0':v);
  let o=UPI.p.map(([s,f])=>{const [t,r,b,l]=ins(s);return `<i class="f" style="top:${t};right:${r};bottom:${b};left:${l}"><img src="${A(m,f)}" alt=""></i>`}).join('');
  const [t,r,b,l]=ins(UPI.g[0]);
  return `<span class="upi" role="img" aria-label="UPI">${o}<i style="top:${t};right:${r};bottom:${b};left:${l}"><img src="${A(m,UPI.g[1])}" alt=""></i></span>`;
}
const tile=(cx,cy,rot,bg,inner,plain)=>`<div class="tile${plain?' p':''}" style="left:${(cx-21.6).toFixed(2)}px;top:${(cy-21.6).toFixed(2)}px;transform:rotate(${rot}deg);background:${bg}">${inner}</div>`;
function cards(m){
  return `<div class="cards">
   <button class="xc" style="padding:0;font:inherit;text-align:left;cursor:pointer" aria-label="Spends, ₹56,480">
    <div class="h"><span>Spends</span><b>₹56,480</b></div>
    <div class="bar"><div class="s"><i style="flex:58.953 0 0;background:#257de0"></i><i style="flex:13.516 0 0;background:#f47230"></i><i style="flex:8.109 0 0;background:#00b894"></i><i style="flex:1.781 0 0;background:#f2a600"></i><i style="flex:46.641 0 0;background:#c9cdd4"></i></div>
    <div class="k"><i></i><b>46%</b><span>Shopping</span></div></div>
   </button>
   <button class="xc" style="padding:0;font:inherit;text-align:left;cursor:pointer" aria-label="Autopay, ₹6,580">
    <div class="h"><span>Autopay</span><b>₹6,580</b></div>
    ${tile(21.5,135.4,-8,'#000',`<img src="${A(m,'imgImage')}" style="width:12.6px;height:23.4px" alt="">`)}
    ${tile(57.5,130.9,4,'#1db954','<span class="S">S</span>')}
    ${tile(93.5,133.6,-4,'#000',`<span style="width:18px;height:19.8px;position:relative"><img src="${A(m,'imgImage1')}" style="position:absolute;left:0;top:-1.8px;width:18px;height:21.6px" alt=""></span>`)}
    ${tile(129.5,131.8,7,'var(--plus)','<span class="n">+5</span>',true)}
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
const manage=m=>`<div class="man"><div class="shd">Manage</div><div>
  <button class="mr"><span class="ma or"><div><i></i><img src="${A(m,'imgMessagingMessage1')}" alt=""></div></span><span>My complaints</span><span class="ch"><img src="${A(m,'imgInterfaceChevron')}" alt=""></span></button>
  <button class="mr"><span class="ma bl"><div><i></i><img src="${A(m,'imgGeneralShield')}" alt=""></div></span><span>UPI safety tips</span><span class="ch"><img src="${A(m,'imgInterfaceChevron')}" alt=""></span></button></div></div>`;
const ACTS=[['imgDocumentsContacts','Verify<br>payee'],['imgMessagingMessage','Raise<br>complaint'],['imgDevicesMobilePhone','UPI<br>number'],['imgGeneralPrivacy','Safety<br>switch']];
const acts=m=>`<div class="acts">${ACTS.map((a,i)=>`<button class="act${i===0?' vf':''}${i===3?' ss':''}"><span class="c"><img src="${A(m,a[0])}" alt=""></span><span>${a[1]}</span></button>`).join('')}</div>`;

function phone(h,m,v){
  const top=`<div class="grad"></div>
  <div style="position:absolute;left:0;top:0;width:360px">
   <div class="sb"><span class="tm">9:41</span><img class="st" src="${A(m,'imgStatusPro')}" alt=""></div>
   <div class="ab"><button class="ib" style="border:0;background:none" aria-label="Menu"><img src="${A(m,m==='light'?'imgTypeCentre':'imgInterfaceAlign')}" alt=""></button>
    <div class="lock">${logo(h,m)}<span class="vl"><div><div><img src="${A(m,'imgLine1')}" alt=""></div></div></span><span class="my"><b>My</b>${upi(m)}</span></div>
    <button class="ib" style="border:0;background:none" aria-label="Notifications"><img src="${A(m,'imgIcon')}" alt=""></button></div>
  </div>
  <label class="srch" style="--spark:url(${A('light','imgIcon1')})"><span class="lead"><i></i></span><span>Ask anything about UPI</span><button aria-label="Send"><img src="${A(m,'imgGeneralTapToPay')}" alt=""></button></label>`;
  let body;
  if(v==='v1') body=`${acts(m)}${cards(m)}
   <div class="tc"><div class="tt">Recent transactions</div><div class="ls">${TXS.map(t=>txRow(t,m)).join('')}</div><button class="va">View all</button></div>${manage(m)}`;
  else body=`<div class="flow">${acts(m)}${cards(m)}<div class="grp"><div class="blk"><div class="shd">Recent transactions</div><div class="lst">${TXS.map(t=>txRow(t,m)).join('')}<button class="va">View all</button></div></div><div class="blk" style="gap:0">${manage(m)}</div></div></div>`;
  return `<div class="ph ${v} h-${h} ${m==='dark'?'dk':''}">${top}${body}</div>`;
}
