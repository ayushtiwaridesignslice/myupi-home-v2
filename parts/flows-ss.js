/* ---------- Safety switch (Figma 127:7013, NPCI's flow redrawn in slice DLS 2.0) ----------
   pick accounts → Pause → why (radio) → disclaimer (consent) → OTP screen → paused; tapping a paused account explains how to undo it.
   icons: DLS 2.0 Time/Pause, Status/Info, General/Globe, Status/Tick, Interface/Cross (from Verify payee), Interface/Chevron right, Checkbox+Radio (fill = currentColor) */
const SSI={
 pause:'<path d="M11.0254 1.99976C11.7467 1.91972 12.3777 2.5302 12.3477 3.2605C12.3276 3.8707 11.8571 4.36056 11.2461 4.42065C9.52306 4.60073 7.92017 5.35176 6.66797 6.60229C3.4525 9.81365 3.73255 15.2059 7.49902 18.0271C10.3039 20.128 14.3212 19.9775 16.9658 17.6765C18.4685 16.366 19.3702 14.6352 19.5605 12.7244C19.6207 12.1242 20.1116 11.6545 20.7227 11.6345H20.7324C21.4637 11.6045 22.0752 12.2343 21.9951 12.9646C21.5543 17.3064 18.2678 21.2079 13.249 21.8982C10.9753 22.2182 8.71179 21.7181 6.76855 20.4978C1.09868 16.9363 0.486987 9.32328 4.93457 4.89136C6.5674 3.2507 8.73142 2.23989 11.0254 1.99976Z"/><path d="M13.2783 8.9519C14.257 8.9519 15.0507 9.74471 15.0508 10.7224V13.2771C15.0508 14.2549 14.2571 15.0476 13.2783 15.0476H10.7217C9.74292 15.0476 8.94922 14.2549 8.94922 13.2771V10.7224C8.94931 9.74471 9.74297 8.9519 10.7217 8.9519H13.2783Z"/><path d="M15.1826 3.67065C15.5132 3.08047 16.2547 2.86019 16.8457 3.19019C17.6671 3.64038 18.4284 4.22107 19.0996 4.89136C19.7708 5.56164 20.3519 6.32198 20.8027 7.14233C21.1331 7.74239 20.9129 8.47223 20.3223 8.80249C19.7213 9.13257 18.9898 8.91302 18.6592 8.323C17.968 7.08262 16.9161 6.02209 15.6641 5.33179C15.073 5.00165 14.852 4.26091 15.1826 3.67065Z"/>',
 info:'<path d="M12 11C12.69 11 13.25 11.56 13.25 12.25V15.5801C13.25 16.27 12.69 16.8301 12 16.8301C11.31 16.8301 10.75 16.27 10.75 15.5801V12.25C10.75 11.56 11.31 11 12 11Z"/><path d="M12 7.42969C12.6899 7.42969 13.2499 7.9898 13.25 8.67969C13.25 9.36969 12.69 9.92969 12 9.92969C11.31 9.92969 10.75 9.36969 10.75 8.67969C10.7501 7.9898 11.3101 7.42969 12 7.42969Z"/><path fill-rule="evenodd" d="M12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2ZM12 4.5C7.86 4.5 4.5 7.86 4.5 12C4.5 16.14 7.86 19.5 12 19.5C16.14 19.5 19.5 16.14 19.5 12C19.5 7.86 16.14 4.5 12 4.5Z"/>',
 globe:'<path fill-rule="evenodd" d="M12 2C17.4974 2 21.9571 6.43605 21.998 11.9238C21.9984 11.936 22 11.9487 22 11.9609C22 11.9649 21.9991 11.9688 21.999 11.9727C21.999 11.9818 22 11.9909 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM14.4346 6.53809C14.4346 8.3336 12.982 9.80273 11.1699 9.80273C10.5953 9.803 10.1289 10.2668 10.1289 10.8447V12.3359C10.1288 14.1314 8.67624 15.5996 6.86426 15.5996H5.10645C6.40551 18.0823 9.00375 19.7773 12 19.7773C13.3959 19.7773 14.7044 19.4075 15.8369 18.7637V16.7012C15.8369 16.6037 15.7615 16.5283 15.6641 16.5283C14.0883 16.5283 12.8242 15.2461 12.8242 13.6885C12.8244 12.1129 14.1066 10.8497 15.6641 10.8496H19.6924C19.2575 7.9165 17.1852 5.51935 14.4346 4.61328V6.53809ZM15.6641 13.0713C15.3256 13.0713 15.0471 13.3484 15.0469 13.6885C15.0469 14.0271 15.3239 14.3066 15.6641 14.3066C16.9888 14.3066 18.0595 15.3764 18.0596 16.7012V16.873C18.9219 15.8022 19.5064 14.4991 19.7031 13.0713H15.6641ZM12 4.22266C7.70445 4.22266 4.22266 7.70445 4.22266 12C4.22266 12.471 4.26549 12.932 4.3457 13.3799C4.35869 13.3794 4.37167 13.3779 4.38477 13.3779H6.86426C7.4423 13.3779 7.90618 12.9107 7.90625 12.3359V10.8447C7.90625 9.03286 9.37463 7.58034 11.1699 7.58008C11.748 7.58008 12.2119 7.11294 12.2119 6.53809V4.38477C12.2119 4.33134 12.2173 4.27895 12.2246 4.22754C12.15 4.22542 12.0751 4.22266 12 4.22266Z"/>',
 tick:'<path fill-rule="evenodd" d="M17.5301 7.93298C18.1566 8.55949 18.1566 9.57527 17.5301 10.2018L11.6649 16.067C11.0384 16.6935 10.0226 16.6935 9.39609 16.067L6.46988 13.1408C5.84337 12.5143 5.84337 11.4985 6.46988 10.872C7.09639 10.2455 8.11216 10.2455 8.73867 10.872L10.5305 12.6638L15.2613 7.93298C15.8878 7.30647 16.9036 7.30647 17.5301 7.93298Z"/>',
 cross:'<path d="M13.89 12l4.72-4.72a1.34 1.34 0 1 0-1.89-1.89L12 10.11 7.28 5.4a1.34 1.34 0 0 0-1.88 1.88L10.1 12l-4.7 4.71a1.34 1.34 0 1 0 1.88 1.89L12 13.89l4.72 4.72a1.34 1.34 0 0 0 1.88 0c.53-.53.53-1.37 0-1.89L13.89 12Z"/>',
 chev:'<path fill-rule="evenodd" d="M7.39672 19.6317C7.92565 20.1228 8.78321 20.1228 9.31212 19.6317L16.6033 12.8615C17.1322 12.3704 17.1322 11.5742 16.6033 11.0831L9.37143 4.36833C8.84251 3.87723 7.98495 3.87722 7.45602 4.36832C6.92709 4.85942 6.92709 5.65565 7.45601 6.14676L13.7302 11.9724L7.39667 17.8533C6.86776 18.3444 6.86778 19.1406 7.39672 19.6317Z"/>',
};
const ssIcon=(k,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SSI[k]}</svg>`;
/* DLS radio (48 target cropped to its 24 icon box): ring always, dot when selected */
const ssRadio=on=>`<svg class="ss-rd${on?' on':''}" viewBox="12 12 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M14 24C14 18.4772 18.4772 14 24 14C29.5228 14 34 18.4772 34 24C34 29.5228 29.5228 34 24 34C18.4772 34 14 29.5228 14 24ZM24 15.7143C19.4239 15.7143 15.7143 19.4239 15.7143 24C15.7143 28.5761 19.4239 32.2857 24 32.2857C28.5761 32.2857 32.2857 28.5761 32.2857 24C32.2857 19.4239 28.5761 15.7143 24 15.7143Z"/>${on?'<path d="M19 24.0002C19 21.2388 21.2386 19.0002 24 19.0002C26.7614 19.0002 29 21.2388 29 24.0002C29 26.7617 26.7614 29.0002 24 29.0002C21.2386 29.0002 19 26.7617 19 24.0002Z"/>':''}</svg>`;
const ssCheck=(on,m)=>on?CKON:`<img class="fl-ck" src="${FA(m,'check-off.svg')}" alt="">`;

/* the user's linked bank accounts (same banks as Transactions / Filters) */
const SSACC=[
  {k:'hdfc',n:'HDFC bank',no:'2942',site:'hdfcbank.com',tel:'18002026161'},
  {k:'blue',n:'SBI',no:'6317',site:'sbi.co.in',tel:'18001234'},
];
const SS={sel:new Set(),paused:new Set(),reason:null,agree:false,just:null,t:null};
const ssName=a=>`${a.n} xx${a.no}`;
const ssList=arr=>arr.length<2?arr[0]:arr.slice(0,-1).join(', ')+' and '+arr[arr.length-1];

const SSKNOW=[
  ['This pauses UPI debits, not your account','You still receive money and can use other banking services. To block your entire account, please contact your bank.'],
  ['Every UPI debit pauses, autopay too','EMIs, insurance and SIP mandates will fail – a missed EMI can hit your credit score.'],
  ['Only your bank can undo it','We pause it; to resume, raise a request with your bank.'],
  ['It’s a first step, on a reasonable-effort basis','Contact your bank immediately for a definitive resolution.'],
];
const ssPts=n=>SSKNOW.slice(0,n).map((p,i)=>`<div class="ss-pt"><span class="ss-n">${i+1}</span><span><b>${p[0]}</b><span>${p[1]}</span></span></div>`).join('');

/* ---------- main screen ---------- */
function ssRows(m){
  return SSACC.map((a,i)=>{ const p=SS.paused.has(i), on=SS.sel.has(i);
    return `<button class="ss-ac${p?' pz':''}" data-ssac="${i}" ${p?'':`role="checkbox" aria-checked="${on}"`}>${mark(a.k,m,'l40')}
     <span class="ss-acd"><b>${a.n}</b><span>xx${a.no}</span></span>${p?'<span class="ss-tag">Paused</span>':ssCheck(on,m)}</button>`; }).join('');
}
function ssFoot(){
  const n=SS.sel.size;
  return `<p class="ss-ftx">${n?`${n} account${n>1?'s':''} selected`:'Select at least one account'}</p>
   <button class="f-btn p" data-ss="pause"${n?'':' aria-disabled="true"'}>Pause UPI payments</button>`;
}
function safetyScreen(m){
  const free=SSACC.some((a,i)=>!SS.paused.has(i));
  return `${fTop(m)}<div class="f-body">${fHead('Emergency safety switch','Pause UPI debit transactions from your bank account(s) if you suspect unauthorized access.')}
   <section class="ss-know"><h2>Before you proceed, know this</h2>${ssPts(3)}
    <button class="ss-more" data-ss="more">More details${ssIcon('chev')}</button></section>
   <div class="ss-sh"><div><h2>Select account(s) to proceed</h2><p>Only banks live for this feature are visible here</p></div>
    ${free?`<button class="ss-all" data-ss="all">${SSACC.every((a,i)=>SS.paused.has(i)||SS.sel.has(i))?'Deselect all':'Select all'}</button>`:''}</div>
   <div class="ss-acs">${ssRows(m)}</div></div>
   <div class="ss-ft">${ssFoot()}</div>`;
}
function ssRefresh(ph){
  ph.querySelector('.ss-acs').innerHTML=ssRows(st.m);
  ph.querySelector('.ss-ft').innerHTML=ssFoot();
  const all=ph.querySelector('.ss-all'); if(all) all.textContent=SSACC.every((a,i)=>SS.paused.has(i)||SS.sel.has(i))?'Deselect all':'Select all';
}
function ssMount(ph){
  ssStop();
  const body=ph.querySelector('.f-body'), ft=ph.querySelector('.ss-ft');
  const shade=()=>ft.classList.toggle('lift',body.scrollTop+body.clientHeight<body.scrollHeight-1);
  body.addEventListener('scroll',shade,{passive:true}); requestAnimationFrame(shade);
  ph.addEventListener('click',e=>{
    const t=e.target;
    if(t.closest('[data-ss="more"]')) return openFlowSheet(ssMoreSheet());
    if(t.closest('[data-ss="all"]')){ const all=SSACC.every((a,i)=>SS.paused.has(i)||SS.sel.has(i));
      SSACC.forEach((a,i)=>{ if(!SS.paused.has(i)) all?SS.sel.delete(i):SS.sel.add(i); }); ssRefresh(ph); shade(); return; }
    const r=t.closest('[data-ssac]');
    if(r){ const i=+r.dataset.ssac; if(SS.paused.has(i)) return openFlowSheet(ssPausedSheet(SSACC[i],st.m));
      SS.sel.has(i)?SS.sel.delete(i):SS.sel.add(i); ssRefresh(ph); return; }
    const p=t.closest('[data-ss="pause"]');
    if(p){ if(!SS.sel.size){ const x=ph.querySelector('.ss-ftx'); x.classList.remove('nudge'); void x.offsetWidth; x.classList.add('nudge'); return; }
      SS.reason=null; SS.agree=false; openFlowSheet(ssWhySheet()); }
  });
  /* coming back from the OTP screen: confirm what was paused */
  if(SS.just){ const j=SS.just; SS.just=null; setTimeout(()=>{ if(st.s==='safety') openFlowSheet(ssDoneSheet(j)); },CALM.matches?0:260); }
}

/* ---------- sheets ---------- */
const ssHero=()=>`<span class="ss-hi">${ssIcon('pause')}</span>`;
function ssMoreSheet(){
  const li=(k,t)=>`<li>${ssIcon(k,k)}<span>${t}</span></li>`;
  return `<div class="f-sb ss-sc"><h2 class="ss-st">Before you proceed, know this</h2><div class="ss-pts">${ssPts(4)}</div>
    <div class="ss-grp"><h3>What it pauses</h3><ul>${li('cross','Sending money via UPI, scan & pay, pay requests')}${li('cross','UPI Autopay and mandates')}${li('cross','UPI debits via every UPI app, not just this one')}</ul></div>
    <div class="ss-grp"><h3>What still works</h3><ul>${li('tick','Receiving money – your UPI ID stays active')}${li('tick','Checking your balance')}${li('tick','Already-blocked money (like IPO, SBMD – Secondary Market and Retail Direct Scheme) still debits')}</ul></div></div>
   <div class="f-bg"><div class="f-btns"><button class="f-btn p" data-act="ssok">Okay</button></div></div>`;
}
const SSWHY=['Suspected fraud or unauthorized debit','Phone or SIM lost or stolen','Shared my UPI PIN or OTP by mistake','I tapped a link or installed an app','Other'];
function ssWhySheet(){
  return `<div class="f-sb ss-sc"><div class="f-hero">${ssHero()}<div class="f-txt"><h2>UPI payments paused</h2></div></div>
    <div class="ss-q"><h3>What made you pause?</h3><p>Help us spot fraud patterns.</p></div>
    <div class="ss-ros" role="radiogroup" aria-label="What made you pause?">${SSWHY.map((w,i)=>`<button class="ss-ro" role="radio" aria-checked="${SS.reason===i}" data-act="ssr" data-i="${i}"><span>${w}</span>${ssRadio(SS.reason===i)}</button>`).join('')}</div></div>
   <div class="f-bg"><div class="f-btns"><button class="f-btn p" data-act="ssproceed"${SS.reason===null?' aria-disabled="true"':''}>Proceed</button></div></div>`;
}
function ssTermsSheet(m){
  const acc=[...SS.sel].sort().map(i=>SSACC[i]);
  return `<div class="f-sb ss-sc"><div class="ss-accs">${acc.map(a=>`<div class="ss-acr">${mark(a.k,m,'l40')}<span class="ss-acd"><b>${a.n}</b><span>xx${a.no}</span></span></div>`).join('')}</div>
    <div class="ss-disc"><h3>Disclaimer</h3><ol>
     <li>All outgoing UPI payments (i.e. debit transactions) made from the account(s) selected by you will be declined. Such declines will be carried on reasonable effort basis. For complete blocking / decline of debit transactions in the account(s), kindly contact your bank immediately.</li>
     <li>This request for decline of debit transactions will not apply to any incoming payments / credit transactions. Your IPO, Retail Direct Scheme (RDS) and SBMD-Secondary Market transactions will continue as per your original instructions. Your access to other UPI facilities will not be blocked or deactivated.</li>
     <li>UPI based debit transactions from the account(s) selected by you cannot be re-enabled through this channel. Any request to unblock or resume UPI debit transactions must be made through your bank with which such account is maintained, directly.</li></ol>
     <p>MyUPI’s <u>Terms & conditions</u>, <u>Privacy policy</u> and <u>Disclaimer</u> apply.</p></div>
    <button class="ss-agree" role="checkbox" aria-checked="${SS.agree}" data-act="ssagree">${ssCheck(SS.agree,m)}<span>By proceeding, I agree to decline UPI based payments (debit transactions) on the selected account(s).</span></button></div>
   <div class="f-bg"><div class="f-btns two"><button class="f-btn o" data-act="ssnot">Not now</button><button class="f-btn p" data-act="ssotp"${SS.agree?'':' aria-disabled="true"'}>Get OTP</button></div></div>`;
}
function ssDoneSheet(idx){
  const names=idx.map(i=>`<b>${ssName(SSACC[i])}</b>`), many=idx.length>1;
  return `<div class="f-sb"><div class="f-hero">${ssHero()}<div class="f-txt"><h2>UPI payments paused</h2>
    <p>${ssList(names)} ${many?'have':'has'} been paused for outgoing UPI payments. It may take up to <b>15 minutes</b> for all debit transactions on ${many?'these accounts':'this account'} to stop.</p>
    <p>Contact your bank directly to enable UPI payments.</p></div></div></div>
   <div class="f-bg"><div class="f-btns"><button class="f-btn p" data-act="ssok">Okay, got it</button></div></div>`;
}
function ssPausedSheet(a,m){
  return `<div class="f-sb"><div class="f-hero">${ssHero()}<div class="f-txt"><h2>UPI payments paused</h2>
    <p>${a.n} account has been paused for outgoing UPI payments. Please contact your bank to resume UPI debit transactions.</p></div>
    <a class="ss-site" href="https://www.${a.site}/" target="_blank" rel="noopener"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M12.7733 3.22667C11.9867 2.44 10.9333 2 9.82 2C8.70667 2 7.65333 2.43333 6.86667 3.22667L6.06667 4.02667C5.74 4.35333 5.74 4.88667 6.06667 5.21333C6.39333 5.54 6.92667 5.54 7.25333 5.21333L8.05333 4.41333C9.02667 3.44 10.6133 3.44 11.5867 4.41333C12.56 5.38667 12.56 6.97333 11.5867 7.94667L10.7867 8.74667C10.46 9.07333 10.46 9.60667 10.7867 9.93333C10.9533 10.1 11.1667 10.18 11.38 10.18C11.5933 10.18 11.8067 10.1 11.9733 9.93333L12.7733 9.13333C13.56 8.34667 14 7.29333 14 6.18C14 5.06667 13.5667 4.01333 12.7733 3.22667Z"/><path d="M8.74667 10.7867L7.94667 11.5867C6.97333 12.56 5.38667 12.56 4.41333 11.5867C3.44 10.6133 3.44 9.02667 4.41333 8.05333L5.21333 7.25333C5.54 6.92667 5.54 6.39333 5.21333 6.06667C4.88667 5.74 4.35333 5.74 4.02667 6.06667L3.22667 6.86667C2.44 7.65333 2 8.70667 2 9.82C2 10.9333 2.43333 11.9867 3.22667 12.7733C4.02 13.56 5.06667 14 6.18 14C7.29333 14 8.34667 13.5667 9.13333 12.7733L9.93333 11.9733C10.26 11.6467 10.26 11.1133 9.93333 10.7867C9.60667 10.46 9.07333 10.46 8.74667 10.7867Z"/><path d="M8.81333 6L5.97333 8.84C5.64667 9.16667 5.64667 9.7 5.97333 10.0267C6.14 10.1933 6.35333 10.2733 6.56667 10.2733C6.78 10.2733 6.99333 10.1933 7.16 10.0267L10 7.18667C10.3267 6.86 10.3267 6.32667 10 6C9.67333 5.67333 9.14 5.67333 8.81333 6Z"/></svg>${a.site}</a></div>
    <div class="ss-ib ss-ibp">${ssIcon('info')}<span>Please connect with <b>${a.n}</b> for further assistance</span></div></div>
   <div class="f-bg"><div class="f-btns two"><a class="f-btn o" href="tel:${a.tel}">Call bank</a><button class="f-btn p" data-act="ssok">Close</button></div></div>`;
}
/* replace the open sheet's content in place (one history entry for why → disclaimer), easing the height */
function ssSwap(html){
  const sh=fsheet?.sh; if(!sh) return;
  const h0=sh.offsetHeight; sh.innerHTML=html+'<div class="f-home"></div>';
  if(CALM.matches) return;
  const h1=sh.offsetHeight; sh.style.height=h0+'px'; void sh.offsetHeight;
  sh.style.transition='transform .38s cubic-bezier(.32,.72,0,1),height .32s cubic-bezier(.32,.72,0,1)'; sh.style.height=h1+'px';
  sh.classList.add('ss-sw');
  setTimeout(()=>{ sh.style.height=''; sh.style.transition=''; sh.classList.remove('ss-sw'); },340);
}
function ssSheetAction(b){
  const a=b.dataset.act; if(!a||!a.startsWith('ss')) return false;
  const sh=fsheet?.sh;
  if(a==='ssok'||a==='ssnot'){ closeFlowSheet(); return true; }
  if(a==='ssr'){ SS.reason=+b.dataset.i;
    sh.querySelectorAll('.ss-ro').forEach((r,i)=>{ r.setAttribute('aria-checked',i===SS.reason); r.querySelector('.ss-rd').outerHTML=ssRadio(i===SS.reason); });
    sh.querySelector('[data-act="ssproceed"]').removeAttribute('aria-disabled'); return true; }
  if(a==='ssproceed'){ if(SS.reason!==null) ssSwap(ssTermsSheet(st.m)); return true; }
  if(a==='ssagree'){ SS.agree=!SS.agree; b.setAttribute('aria-checked',SS.agree); b.firstElementChild.outerHTML=ssCheck(SS.agree,st.m);
    const g=sh.querySelector('[data-act="ssotp"]'); SS.agree?g.removeAttribute('aria-disabled'):g.setAttribute('aria-disabled','true'); return true; }
  if(a==='ssotp'){ if(!SS.agree) return true;
    /* the sheet's history entry becomes the OTP screen, so back from OTP returns straight to the list */
    closeFlowSheet(true,true); history.replaceState({d:1},'',hashFor({...st,s:'sotp'})); st={...st,s:'sotp'}; render(); return true; }
  return true;
}

/* ---------- OTP screen (no DLS sheet for this: DLS 2.0 PIN field, circular slots, on its own screen) ---------- */
function otpScreen(m){
  return `${fTop(m)}<div class="f-body ss-ob">${fHead('Enter OTP','OTP sent to your registered mobile number')}
   <label class="ss-pin"><input class="ss-in" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="one-time-code" maxlength="6" aria-label="6-digit OTP">
    <span class="ss-sl" aria-hidden="true">${'<i></i>'.repeat(6)}</span></label>
   <p class="ss-msg" aria-live="polite"></p>
   <div class="ss-rs"><span class="ss-tm"></span><button class="ss-rb" disabled>Resend OTP</button></div>
   <div class="ss-gw"><button class="f-btn p ss-go" aria-disabled="true">Proceed</button></div></div>
   <div class="ss-kp" aria-hidden="true">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>`<i data-k="${k}"${k===''?' class="no"':''}>${k}</i>`).join('')}</div>`;
}
function ssStop(){ clearInterval(SS.t); clearTimeout(SS.mt); SS.t=null; }
function ssOtpMount(ph){
  ssStop();
  if(!SS.sel.size){ setTimeout(back,0); return; }   /* nothing to pause (e.g. history forward after it was done) */
  const inp=ph.querySelector('.ss-in'), slots=[...ph.querySelectorAll('.ss-sl i')], go=ph.querySelector('.ss-go'),
        msg=ph.querySelector('.ss-msg'), tm=ph.querySelector('.ss-tm'), rb=ph.querySelector('.ss-rb'), pin=ph.querySelector('.ss-pin');
  let peek=-1, peekT=null, busy=false, left=59;
  const paint=()=>{ const v=inp.value, f=document.activeElement===inp;
    slots.forEach((s,i)=>{ s.className=(i<v.length?'ss-f':'')+(f&&i===Math.min(v.length,5)&&!(i===5&&v.length===6)?' ss-o':'')+(pin.classList.contains('er')?' ss-e':'');
      s.textContent=i===peek&&i<v.length?v[i]:''; });
    v.length===6&&!busy?go.removeAttribute('aria-disabled'):go.setAttribute('aria-disabled','true'); };
  const say=(t,err)=>{ msg.textContent=t; msg.classList.toggle('err',!!err); };
  const set=v=>{ const old=inp.value; v=v.replace(/\D/g,'').slice(0,6); inp.value=v;
    if(pin.classList.contains('er')){ pin.classList.remove('er'); say(''); }
    clearTimeout(peekT); peek=v.length>old.length?v.length-1:-1; if(peek>=0) peekT=setTimeout(()=>{ peek=-1; paint(); },600); paint(); };
  const clock=()=>{ tm.textContent=left?`Resend OTP in 0:${String(left).padStart(2,'0')}`:'Didn’t get it?'; rb.disabled=left>0; };
  const tick=()=>{ if(!ph.isConnected) return ssStop(); if(left>0){ left--; clock(); } };
  clock(); SS.t=setInterval(tick,1000);
  inp.addEventListener('input',()=>set(inp.value));
  inp.addEventListener('focus',paint); inp.addEventListener('blur',paint);
  inp.addEventListener('keydown',e=>{ if(e.key==='Enter') submit(); });
  rb.addEventListener('click',()=>{ left=59; clock(); set(''); say('We’ve sent a new OTP'); clearTimeout(SS.mt); SS.mt=setTimeout(()=>{ if(!pin.classList.contains('er')) say(''); },2400); inp.focus(); });
  /* desktop frame: stand-in number pad (phones use their own keyboard) */
  ph.querySelector('.ss-kp').addEventListener('pointerdown',e=>{ const k=e.target.closest('i'); e.preventDefault(); if(!k||k.classList.contains('no')||busy) return;
    k.classList.add('dn'); setTimeout(()=>k.classList.remove('dn'),120); inp.focus({preventScroll:true});
    set(k.dataset.k==='⌫'?inp.value.slice(0,-1):inp.value+k.dataset.k); });
  const submit=()=>{ if(busy||inp.value.length<6) return; busy=true; paint();
    go.innerHTML='<span class="ss-dots"><i></i><i></i><i></i></span>'; go.setAttribute('aria-label','Confirming');
    setTimeout(()=>{ if(!ph.isConnected) return;
      if(inp.value==='000000'){ busy=false; go.textContent='Proceed'; go.removeAttribute('aria-label'); pin.classList.add('er'); inp.value=''; peek=-1; say('Incorrect OTP. Check the SMS and try again.',true); paint(); inp.focus(); return; }
      const idx=[...SS.sel].sort(); idx.forEach(i=>SS.paused.add(i)); SS.sel.clear(); SS.just=idx; ssStop(); back(); },1200); };
  go.addEventListener('click',submit);
  paint(); inp.focus({preventScroll:true});
}

/* ---------- UPI Safety history (opens from Home › UPI Safety › View history) ----------
   DLS 2.0: App bar, H2 title + Body Small subtitle, Tabs (pill), cards on Card BG with Outline subtle, Tag · Warning · Subtle */
const HS={tab:'vp'};
const HSTABS=[['vp','Verify payee'],['ss','Safety switch'],['un','UPI number']];
const HSVP=[['neharao@okhdfc','25 Dec 2026, 2:42 AM'],['metromart@ybl','24 Dec 2026, 1:41 PM']];
const HSSS=[{k:'blue',n:'SBI',no:'6317',at:'28 Dec 2026, 1:04 PM'}];
const hsIco=f=>`<span class="hs-ic"><i style="--ic:url(assets/safety/${f}.svg)"></i></span>`;
function hsList(m){
  if(HS.tab==='vp') return HSVP.map(([id,at])=>`<div class="hs-card">${hsIco('verify')}<span class="hs-d"><b>${id}</b><span>${at}</span></span></div>`).join('');
  if(HS.tab==='ss') return HSSS.map(a=>`<div class="hs-card">${mark(a.k,m,'l40')}<span class="hs-d"><b>${a.n}</b><span class="hs-no">xx${a.no}</span><span>${a.at}</span></span><span class="ss-tag">Paused</span></div>`).join('');
  return `<div class="hs-card hs-empty">${hsIco('upi-number')}<b>No history yet</b><span>Changes to your UPI number will show up here</span></div>`;
}
function histScreen(m){
  return `${fTop(m)}<div class="f-body">${fHead('Recent history','Your UPI safety activity across all UPI apps')}
   <div class="cm-tabs hs-tabs" role="tablist" aria-label="History">${HSTABS.map(([k,l])=>`<button role="tab" aria-selected="${HS.tab===k}" data-tab="${k}">${l}</button>`).join('')}</div>
   <div class="hs-list">${hsList(m)}</div></div>`;
}
function hsMount(ph){
  ph.addEventListener('click',e=>{ const t=e.target.closest('.cm-tabs [data-tab]'); if(!t||t.dataset.tab===HS.tab) return; HS.tab=t.dataset.tab;
    ph.querySelectorAll('.cm-tabs [data-tab]').forEach(x=>x.setAttribute('aria-selected',x===t));
    const tb=t.parentNode; tb.scrollTo({left:t.offsetLeft-(tb.clientWidth-t.offsetWidth)/2,behavior:CALM.matches?'auto':'smooth'}); /* bring the tab fully into view */
    const L=ph.querySelector('.hs-list'); L.innerHTML=hsList(st.m); L.classList.remove('in'); void L.offsetWidth; L.classList.add('in'); });
}
