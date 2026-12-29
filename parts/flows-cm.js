/* ---------- Side menu + My complaints + Raise a complaint (NPCI's flow redrawn in slice DLS 2.0) ----------
   Home ☰ → menu (white page, outline cards on Card BG, no shadows) → My complaints (DLS pill tabs: All / Under review / Resolved)
   → complaint detail (details card, your complaint, status timeline). Raise a complaint: pick a payment → reason sheet (DLS radio)
   → raised. Entry points: menu, My complaints app bar, Home's UPI Safety row, a payment's "Raise a complaint" button.
   icons: DLS 2.0 Buildings/House, Documents/File filled, Messaging/Message, Profile/Profile, General/Star, Status/Info, Status/Add, Documents/Edit (fill = currentColor) */
const CMI={
  /* official DLS 2.0 paths (Documents/Contacts, General/Privacy, Devices/Mobile phone) from assets/light */
  contacts:'<path d="M12.02 12.36C12.9975 12.36 13.79 11.5675 13.79 10.59C13.79 9.61246 12.9975 8.82 12.02 8.82C11.0425 8.82 10.25 9.61246 10.25 10.59C10.25 11.5675 11.0425 12.36 12.02 12.36Z"/><path d="M12.02 13.06C10.78 13.06 9.7 13.75 9.14 14.77C8.75 15.47 9.31 16.34 10.11 16.34H13.92C14.72 16.34 15.28 15.48 14.89 14.77C14.33 13.75 13.25 13.06 12.01 13.06H12.02Z"/><path d="M14.78 22H9.22C6.34 22 4 19.66 4 16.79V7.21C4 4.34 6.34 2 9.22 2H14.78C17.66 2 20 4.34 20 7.21V16.79C20 19.66 17.66 22 14.78 22ZM9.22 4.48C7.71 4.48 6.49 5.7 6.49 7.21V16.79C6.49 18.3 7.72 19.52 9.22 19.52H14.78C16.29 19.52 17.51 18.3 17.51 16.79V7.21C17.51 5.7 16.28 4.48 14.78 4.48H9.22Z"/>',
  privacy:'<path d="M15.9765 11.8671C17.3675 11.8671 18.4984 12.982 18.4984 14.3535V17.0472C18.4984 18.4186 17.3675 19.5336 15.9765 19.5336H8.02394C6.63291 19.5336 5.50207 18.4186 5.50207 17.0472V14.3535C5.50207 12.982 6.63291 11.8671 8.02394 11.8671H15.9765ZM15.9765 9.40039H8.02394C5.25189 9.40039 3.00022 11.6204 3.00022 14.3535V17.0472C3.00022 19.7803 5.25189 22.0003 8.02394 22.0003H15.9765C18.7485 22.0003 21.0002 19.7803 21.0002 17.0472V14.3535C21.0002 11.6204 18.7485 9.40039 15.9765 9.40039Z"/><path d="M12.0178 4.4667C10.3556 4.4667 9.24579 5.51731 9.24579 6.9038C9.24579 7.58496 8.68573 8.13715 7.99486 8.13715C7.304 8.13715 6.74394 7.58496 6.74394 6.9038C6.74394 3.90943 9.23681 2 12.0178 2C14.7989 2 17.2918 3.90943 17.2918 6.9038C17.2918 7.58496 16.7317 8.13715 16.0408 8.13715C15.35 8.13715 14.7899 7.58496 14.7899 6.9038C14.7899 5.51731 13.6801 4.4667 12.0178 4.4667Z" fill-rule="evenodd" clip-rule="evenodd"/><path d="M11.9824 17.7119C12.6728 17.7119 13.2324 17.1523 13.2324 16.4619C13.2324 15.7716 12.6728 15.2119 11.9824 15.2119C11.2921 15.2119 10.7324 15.7716 10.7324 16.4619C10.7324 17.1523 11.2921 17.7119 11.9824 17.7119Z"/>',
  phone:'<path d="M9.7019 5.71936H14.4548C14.6335 5.71962 14.7628 5.86882 14.7429 6.03772C14.6434 6.75391 14.1756 8.44401 11.989 8.49377C10.6471 8.5236 9.49424 7.53901 9.26538 6.25647C9.17591 5.70955 9.71265 5.70959 9.71265 5.70959L9.7019 5.71936Z"/><path d="M14.5339 1.99377C16.997 1.99378 18.9938 3.99099 18.9939 6.45471V17.5328C18.9938 19.9966 16.997 21.9938 14.5339 21.9938H9.45386C6.99076 21.9938 4.99401 19.9966 4.9939 17.5328V6.45471C4.99401 3.99099 6.99076 1.99378 9.45386 1.99377H14.5339ZM9.45386 4.49182C8.37025 4.49183 7.49206 5.37084 7.49194 6.45471V17.5328C7.49206 18.6167 8.37025 19.4957 9.45386 19.4957H14.5339C15.6175 19.4957 16.4957 18.6167 16.4958 17.5328V6.45471C16.4957 5.37084 15.6175 4.49183 14.5339 4.49182H9.45386Z" fill-rule="evenodd" clip-rule="evenodd"/>',

 edit:'<path d="M20.5422 3.45828C21.0331 3.94638 21.1333 4.63371 20.7626 5.00228L13.4592 12.2939L11.195 13.2203C10.9446 13.3199 10.664 13.051 10.7642 12.792L11.6859 10.5407L18.9893 3.2491C19.36 2.88053 20.0613 2.97018 20.5522 3.45828H20.5422Z"/><path fill-rule="evenodd" d="M8.30963 5.49032C6.76715 5.49032 5.50448 6.74579 5.50448 8.27947V15.7205C5.50448 17.2542 6.76715 18.5097 8.30963 18.5097H15.6901C17.2326 18.5097 18.4953 17.2542 18.4953 15.7205V10.2717C18.4953 9.58404 19.056 9.02656 19.7476 9.02656C20.4392 9.02656 20.9999 9.58404 20.9999 10.2717V15.7205C20.9999 18.6296 18.6159 21 15.6901 21H8.30963C5.3839 21 2.99988 18.6296 2.99988 15.7205V8.27947C2.99988 5.37043 5.3839 3 8.30963 3H14.3106C15.0023 3 15.5629 3.55748 15.5629 4.24516C15.5629 4.93284 15.0023 5.49032 14.3106 5.49032H8.30963Z"/>',
 add:'<path d="M14.6939 3H9.30605C5.82511 3 3 5.82511 3 9.30605V14.6939C3 18.1749 5.82511 21 9.30605 21H14.6939C18.1749 21 21 18.1749 21 14.6939V9.30605C21 5.82511 18.1749 3 14.6939 3ZM18.4776 14.6939C18.4776 16.7825 16.7825 18.4776 14.6939 18.4776H9.30605C7.21749 18.4776 5.52242 16.7825 5.52242 14.6939V9.30605C5.52242 7.21749 7.21749 5.52242 9.30605 5.52242H14.6939C16.7825 5.52242 18.4776 7.21749 18.4776 9.30605V14.6939Z"/><path d="M14.6637 10.8901H13.0998V9.32623C13.0998 8.71076 12.6054 8.21637 11.9899 8.21637C11.3744 8.21637 10.88 8.71076 10.88 9.32623V10.8901H9.31614C8.70067 10.8901 8.20628 11.3845 8.20628 12C8.20628 12.6155 8.70067 13.1099 9.31614 13.1099H10.88V14.6738C10.88 15.2892 11.3744 15.7836 11.9899 15.7836C12.6054 15.7836 13.0998 15.2892 13.0998 14.6738V13.1099H14.6637C15.2791 13.1099 15.7735 12.6155 15.7735 12C15.7735 11.3845 15.2791 10.8901 14.6637 10.8901Z"/>',
 home:'<path d="M18.4084 12.2469C17.5841 12.2469 16.9187 12.9016 16.9187 13.7128V17.1821C16.9187 18.218 16.0547 19.0682 15.0021 19.0682H8.84487C7.79219 19.0682 6.9282 18.218 6.9282 17.1821V13.7128C6.9282 12.9016 6.26282 12.2469 5.43856 12.2469C4.61429 12.2469 3.94891 12.9016 3.94891 13.7128V17.1821C3.94891 19.8403 6.14365 22.0001 8.84487 22.0001H15.0021C17.7033 22.0001 19.898 19.8403 19.898 17.1821V13.7128C19.898 12.9016 19.2326 12.2469 18.4084 12.2469Z"/><path d="M21.4273 8.16176L14.6147 2.92356C13.0059 1.68242 10.7615 1.69219 9.16259 2.95288L2.55851 8.17153C1.91299 8.67971 1.81369 9.59835 2.33009 10.2336C2.8465 10.8688 3.78001 10.9665 4.42552 10.4584L11.0395 5.2397C11.5559 4.83902 12.271 4.82925 12.7874 5.22993L19.6 10.4681C19.8681 10.6734 20.1959 10.7809 20.5137 10.7809C20.9606 10.7809 21.3975 10.5854 21.6855 10.214C22.192 9.57881 22.0728 8.65039 21.4273 8.15198V8.16176Z"/><path d="M12.2512 12.1393H11.7448C10.9933 12.1393 10.3842 12.7387 10.3842 13.4782V15.98C10.3842 16.7194 10.9933 17.3188 11.7448 17.3188H12.2512C13.0026 17.3188 13.6118 16.7194 13.6118 15.98V13.4782C13.6118 12.7387 13.0026 12.1393 12.2512 12.1393Z"/>',
 file:'<path d="M19.1231 6.68293L15.4744 2.90732C14.9087 2.32195 14.1544 2 13.353 2H9.89274C6.63994 2 3.99999 4.73171 3.99999 8.09756V15.9024C3.99999 19.2683 6.63994 22 9.89274 22H14.1072C17.36 22 20 19.2683 20 15.9024V8.87805C20 8.04878 19.6889 7.26829 19.1231 6.68293ZM17.6429 15.9024C17.6429 17.922 16.0589 19.561 14.1072 19.561H9.89274C7.94106 19.561 6.35709 17.922 6.35709 15.9024V8.09756C6.35709 6.07805 7.94106 4.43902 9.89274 4.43902H13.353C13.353 4.43902 13.4284 4.45854 13.4661 4.45854V7.20976C13.4661 8.04878 14.1167 8.72195 14.9275 8.72195H17.6146C17.624 8.77073 17.6429 8.81951 17.6429 8.87805V15.9024Z"/><path d="M14.2155 10.9858H9.76513C9.09319 10.9858 8.54784 11.5481 8.54784 12.2409C8.54784 12.9336 9.09319 13.4959 9.76513 13.4959H14.2155C14.8875 13.4959 15.4328 12.9336 15.4328 12.2409C15.4328 11.5481 14.8875 10.9858 14.2155 10.9858Z"/><path d="M12.0926 14.6606H9.76513C9.09319 14.6606 8.54784 15.2229 8.54784 15.9157C8.54784 16.6084 9.09319 17.1707 9.76513 17.1707H12.0926C12.7645 17.1707 13.3099 16.6084 13.3099 15.9157C13.3099 15.2229 12.7645 14.6606 12.0926 14.6606Z"/>',
 msg:'<path fill-rule="evenodd" d="M15 5.5H9C7.067 5.5 5.5 7.067 5.5 9V17.2404L6.91961 16.6449C7.96072 16.2082 9.07839 15.9833 10.2074 15.9833H15C16.933 15.9833 18.5 14.4163 18.5 12.4833V9C18.5 7.067 16.933 5.5 15 5.5ZM7.8866 18.9503C8.6215 18.6421 9.41045 18.4833 10.2074 18.4833H15C18.3137 18.4833 21 15.797 21 12.4833V9C21 5.68629 18.3137 3 15 3H9C5.68629 3 3 5.68629 3 9V21L7.8866 18.9503Z"/>',
 profile:'<path fill-rule="evenodd" d="M14.85 7.27C14.85 5.62 13.49 4.28 11.82 4.28C10.15 4.28 8.79 5.62 8.79 7.27C8.79 8.92 10.15 10.26 11.82 10.26C13.49 10.26 14.85 8.92 14.85 7.27ZM6.48 7.27C6.48 4.36 8.87 2 11.82 2C14.77 2 17.16 4.36 17.16 7.27C17.16 10.18 14.77 12.54 11.82 12.54C8.87 12.54 6.48 10.17 6.48 7.27ZM12 13.55C9.58 13.55 7.38 14.37 5.75 15.63C4.15 16.88 3 18.67 3 20.65C3 21.4 3.61 22 4.37 22C5.13 22 5.74 21.4 5.74 20.65C5.74 19.73 6.3 18.65 7.45 17.75C8.59 16.86 10.2 16.25 12 16.25C13.8 16.25 15.41 16.86 16.55 17.75C17.71 18.65 18.26 19.73 18.26 20.65C18.26 21.4 18.87 22 19.63 22C20.39 22 21 21.4 21 20.65C21 18.67 19.85 16.88 18.25 15.63C16.63 14.37 14.42 13.55 12 13.55Z"/>',
 star:'<path d="M11.7214 2.0836C11.6375 2.13824 11.5698 2.21639 11.5259 2.30924L9.21715 7.21589C9.06487 7.53916 8.83996 7.81878 8.56179 8.03068C8.28362 8.24259 7.96052 8.38042 7.62029 8.43233L2.45576 9.22407C2.35747 9.23864 2.26506 9.28187 2.18906 9.34884C2.11306 9.4158 2.05652 9.50381 2.02588 9.60283C1.99524 9.70185 1.99173 9.80791 2.01576 9.90891C2.03979 10.0099 2.09039 10.1018 2.16179 10.1741L5.89745 13.9881C6.14403 14.2399 6.3285 14.5509 6.43494 14.8942C6.54137 15.2375 6.56658 15.6027 6.50839 15.9585L5.62747 21.3476C5.61033 21.45 5.62095 21.5555 5.65813 21.6519C5.6953 21.7483 5.75753 21.8319 5.83775 21.8931C5.91796 21.9543 6.01294 21.9906 6.11188 21.998C6.21082 22.0054 6.30974 21.9835 6.3974 21.9348L11.014 19.3887C11.3182 19.2211 11.6567 19.1336 12.0004 19.1336C12.344 19.1336 12.6826 19.2211 12.9868 19.3887L17.6044 21.9348C17.6921 21.9838 17.7911 22.0059 17.8902 21.9987C17.9893 21.9914 18.0845 21.9551 18.1649 21.8939C18.2453 21.8327 18.3076 21.749 18.3448 21.6524C18.382 21.5558 18.3926 21.4502 18.3753 21.3476L17.4934 15.9575C17.4355 15.6019 17.4608 15.2368 17.5672 14.8937C17.6737 14.5507 17.858 14.2399 18.1043 13.9881L21.84 10.1731C21.9108 10.1007 21.9609 10.0089 21.9846 9.90825C22.0083 9.80754 22.0046 9.7019 21.974 9.60327C21.9434 9.50463 21.8871 9.41694 21.8115 9.35011C21.7359 9.28329 21.6439 9.23999 21.546 9.22511L16.3805 8.43233C16.0407 8.38002 15.718 8.242 15.4402 8.03012C15.1624 7.81825 14.9378 7.53884 14.7856 7.21589L12.4759 2.30924C12.432 2.21639 12.3643 2.13824 12.2804 2.0836C12.1965 2.02896 12.0997 2 12.0009 2C11.9021 2 11.8053 2.02896 11.7214 2.0836Z"/>',
};
const cmIcon=k=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${CMI[k]||SSI[k]}</svg>`;

/* ---------- data ---------- */
const CMR=['I paid but the money didn’t reach the receiver','I didn’t receive the goods or services I paid for','I paid twice or used another payment method by mistake','Money was debited but the payment failed','I didn’t make this payment'];
const CMSTEP=['Complaint raised','Your bank’s review','Receiver’s bank review','Resolution'];
/* st: raised (with your bank) · review (with the receiver's bank) · done; at = time each finished step was reached */
let CMPS=[
  {tx:0,id:'UPI26122481878',reason:2,st:'review',at:['24 Dec 2026, 3:21 PM','24 Dec 2026, 5:12 PM'],note:'Your bank has passed it to the receiver’s bank to check.'},
  {tx:3,id:'UPI26121281102',reason:1,st:'done',at:['13 Dec 2026, 10:04 AM','13 Dec 2026, 4:40 PM','15 Dec 2026, 11:15 AM','16 Dec 2026, 9:30 AM'],note:'₹734 refunded to SBI on 16th Dec 2026.'},
];
const CM={tab:'all',cur:0,pick:null,reason:null,pre:null,lastTx:null};
const CMTABS=[['all','All'],['open','Under review'],['done','Actioned']];
const cmTag=c=>c.st==='done'?'<span class="cm-tag ok">Actioned</span>':c.st==='review'?'<span class="cm-tag inf">In review</span>':'<span class="cm-tag wr">Raised</span>';
const cmDay=s=>s.split(',')[0];
const cmWhen=s=>s.replace(/ ([A-Z]{3}) /,(m,x)=>' '+x[0]+x.slice(1).toLowerCase()+' ');
function cmNow(){ const d=new Date(), h=d.getHours(); return `28 Dec 2026, ${h%12||12}:${String(d.getMinutes()).padStart(2,'0')} ${h<12?'AM':'PM'}`; }

/* ---------- side menu: a side sheet over Home (scrim tap, drag left, back or Esc closes); icons on Text&Icons tertiary ---------- */
const mnRow=(k,ic,label)=>`<button class="mn-r" data-mn="${k}"><span class="mn-i">${cmIcon(ic)}</span><span class="mn-l">${label}</span><span class="mn-ch">${ssIcon('chev')}</span></button>`;
const mnInfo=(ic,label)=>`<div class="mn-r st"><span class="mn-i">${cmIcon(ic)}</span><span class="mn-l">${label}</span></div>`;
function menuSheet(m){
  return `<div class="mn-hd"><div class="lock">${logo(st.h,m)}<span class="vl"><div><div><img src="${A(m,'imgLine1')}" alt=""></div></div></span><span class="my"><b>My</b>${upi(m)}</span>${lgTag()}</div><button class="mn-new" data-mn="new">${cmIcon('edit')}New chat</button></div>
   <div class="mn-bd">
    <div class="mn-card">${mnRow('cmp','file','My complaints')}</div>
    <div class="mn-rc"><div class="mn-rh">Recent chats</div>
     <div class="mn-rl">${['Recent fraud analysis','Missing transaction enquiry','Raise complaint: ZOMATO LIMITED'].map(t=>mnInfo('msg',t)).join('')}</div>
     <button class="mn-rva" data-mn="chats">View all</button></div>
    <div class="mn-rc"><div class="mn-rh">UPI safety history</div>
     <div class="mn-rl">${mnInfo('contacts','Pay safe')}${mnInfo('privacy','Safety switch')}${mnInfo('phone','UPI number')}</div></div>
    <div class="mn-more"><div class="mn-card">${mnInfo('profile','Profile')}${mnInfo('info','About MyUPI')}${mnInfo('star','Rate MyUPI')}</div></div>
   </div>`;
}
function openSide(){
  const ph=stage.querySelector('.ph'); if(!ph) return;
  closeFlowSheet(true,true);
  ph.insertAdjacentHTML('beforeend',`<div class="mn-scrim"></div><div class="mn-side" role="dialog" aria-modal="true" aria-label="Menu">${menuSheet(st.m)}</div>`);
  const sh=ph.lastElementChild, sc=sh.previousElementSibling;
  /* Home is taller than the screen: pin the sheet and scrim to the part of the page that is on screen */
  const place=()=>{ if(!sh.isConnected) return removeEventListener('scroll',place);
    const r=ph.getBoundingClientRect(), z=r.height/ph.offsetHeight||1;
    const top=Math.max(0,-r.top)/z, h=(Math.min(innerHeight,r.bottom)-Math.max(0,r.top))/z;
    for(const el of [sh,sc]){ el.style.top=top+'px'; el.style.height=h+'px'; el.style.bottom='auto'; } };
  place(); addEventListener('scroll',place,{passive:true});
  fsheet={sc,sh}; /* shares the sheet slot: back, Esc and closeFlowSheet() all work */
  void sh.offsetWidth; sc.classList.add('on'); sh.classList.add('on');
  history.pushState({d:1,sh:1},'',location.href);
  sh.querySelector('button')?.focus({preventScroll:true});
}

/* ---------- My complaints ---------- */
const cmName=n=>n===n.toUpperCase()?n[0]+n.slice(1).toLowerCase():n; /* "ZOMATO LIMITED" → "Zomato limited" */
function cmCard(c,i){
  const t=TXN[c.tx];
  return `<button class="cm-card" data-cm="${i}">
   <span class="cm-hd"><span class="cm-nm"><b>${cmName(t.n)}</b><span>Complaint #${c.id}</span></span>${cmTag(c)}</span>
   <span class="cm-kv"><span><i>Amount</i><b>${t.v}</b></span><span><i>Raised on</i><b>${c.at[0]}</b></span></span>
   <span class="cm-rs">${CMR[c.reason]}</span></button>`;
}
function cmList(){
  const rows=CMPS.map((c,i)=>({c,i})).filter(({c})=>CM.tab==='all'||(CM.tab==='done')===(c.st==='done'));
  return rows.length?rows.map(({c,i})=>cmCard(c,i)).join(''):`<div class="cm-empty"><b>Nothing here yet</b><span>${CM.tab==='done'?'Actioned complaints show up here':'Complaints being looked into show up here'}</span></div>`;
}
function complaintsScreen(m){
  const top=fTop(m).replace(/<\/div><\/div>$/,`<button class="cm-new" data-cmgo="rc">${cmIcon('add')}New complaint</button></div></div>`);
  return `${top}<div class="f-body">${fHead('My complaints','Raise and track status of all UPI complaints')}
   <div class="cm-tabs" role="tablist" aria-label="Filter complaints">${CMTABS.map(([k,l])=>`<button role="tab" aria-selected="${CM.tab===k}" data-tab="${k}">${l}</button>`).join('')}</div>
   <div class="cm-list">${cmList()}</div></div>`;
}

/* ---------- complaint detail ---------- */
function cmSteps(c){
  const done=c.st==='done'?4:c.st==='review'?2:1; /* finished steps; the next one is in progress */
  /* Figma 165:4446 / 193:24064: an open complaint's note is warning text under "In progress"; an actioned one gets an Info box below the timeline */
  return CMSTEP.map((s,i)=>{ const k=i<done?'done':i===done?'cur':'next';
    const note=k==='cur'?`<p class="cm-note">${c.st==='raised'?'We’ve shared your complaint with your bank to review.':c.note}</p>`:'';
    return `<li class="cm-s ${k}"><span class="cm-dot">${k==='done'?ssIcon('tick'):k==='cur'?'<i></i>':''}</span>
     <div><b>${s}</b>${c.at[i]?`<span>${c.at[i]}</span>`:k==='cur'?'<span>In progress</span>':''}${note}</div></li>`; }).join('');
}
function complaintScreen(m){
  const c=CMPS[CM.cur]||CMPS[0], t=TXN[c.tx], d=TXD[c.tx];
  return `${fTop(m)}<div class="f-body">
   <div class="cmd-hd"><div class="cmd-tr"><h1>${t.n}</h1>${cmTag(c)}</div><p>Complaint #${c.id}</p></div>
   <div class="cm-box"><div class="f-prs">${pair('Amount',t.v)}${pair('Paid on',cmWhen(d.when))}${pair('Debited from',d.acct[1],mark(d.acct[0],m))}${pair('UPI app',t.a,appMark(t.a,m))}${pair('Transaction ID',d.id)}</div></div>
   <div class="cm-box"><div class="f-prs">${pair('Reason',CMR[c.reason])}${pair('Raised on',c.at[0])}</div></div>
   <div class="f-sh cm-sth">Status</div>
   <ol class="cm-tl${c.st==='done'?' fin':''}">${cmSteps(c)}</ol>${c.st==='done'?`<div class="cm-ib"><span>${cmIcon('info')}</span><span>${c.note}</span></div>`:''}</div>`;
}

/* ---------- raise a complaint ---------- */
function raiseScreen(m){
  let mon='', rows='';
  txnRows().forEach((t,i)=>{ if(t.dir!=='out') return; if(t.mon!==mon){mon=t.mon; rows+=`<div class="f-sh">${mon}</div>`;}
    rows+=txRowF(t,i,m).replace('data-tx=','data-rc='); });
  return `${fTop(m)}<div class="f-body">${fHead('Raise a complaint','Pick the payment you need help with')}${rows}</div>`;
}
function cmReasonSheet(ti){
  const t=TXN[ti];
  return `<div class="f-sb ss-sc"><div class="cm-sq"><h2 class="ss-st">What went wrong?</h2><p>${t.v} to ${t.n} · ${t.d}</p></div>
    <div class="ss-ros" role="radiogroup" aria-label="What went wrong?">${CMR.map((r,i)=>`<button class="ss-ro" role="radio" aria-checked="${CM.reason===i}" data-act="cmr" data-i="${i}"><span>${r}</span>${ssRadio(CM.reason===i)}</button>`).join('')}</div></div>
   <div class="f-bg"><div class="f-btns"><button class="f-btn p cm-go" data-act="cmgo"${CM.reason===null?' aria-disabled="true"':''}>Raise complaint</button></div></div>`;
}
function cmDoneSheet(c,m){
  return `<div class="f-sb"><div class="f-hero"><span class="f-st ok"><img src="${FA(m,'check-36.svg')}" alt=""></span>
    <div class="f-txt"><h2>Complaint raised</h2><p>We’ve shared it with your bank. You can track it in My complaints.</p><small>Complaint #${c.id}</small></div></div></div>
   <div class="f-bg"><div class="f-btns two"><button class="f-btn o" data-act="cmlist">Close</button><button class="f-btn p" data-act="cmview">View complaint</button></div></div>`;
}
function cmOpenReason(ti){
  const have=CMPS.findIndex(c=>c.tx===ti);
  if(have>=0){ CM.cur=have; return go('cmpd'); } /* already raised: show where it stands */
  CM.pick=ti; CM.reason=null; openFlowSheet(cmReasonSheet(ti));
}
/* swap the current screen without adding a step to the back stack */
function goReplace(s){ st={...st,s}; history.replaceState(history.state,'',hashFor(st)); render(); }
/* the sheet owns a history entry: leave it first, then move */
function afterSheet(fn){ addEventListener('popstate',()=>setTimeout(fn,0),{once:true}); closeFlowSheet(); }

function cmSheetAction(b){
  const a=b.dataset.act, sh=b.closest('.f-sheet');
  if(a==='cmr'){ CM.reason=+b.dataset.i;
    sh.querySelectorAll('.ss-ro').forEach((r,i)=>{ r.setAttribute('aria-checked',i===CM.reason); r.querySelector('.ss-rd').outerHTML=ssRadio(i===CM.reason); });
    sh.querySelector('.cm-go').removeAttribute('aria-disabled'); return true; }
  if(a==='cmgo'){ if(b.getAttribute('aria-disabled')||b.dataset.busy) return true;
    b.dataset.busy=1; b.innerHTML='<span class="ss-dots" aria-label="Raising complaint"><i></i><i></i><i></i></span>';
    setTimeout(()=>{ const now=cmNow(), c={tx:CM.pick,id:'UPI261228'+String(4810000+CMPS.length*7919).slice(-5),reason:CM.reason,st:'raised',at:[now]};
      CMPS.unshift(c); CM.cur=0; if(!fsheet) return;
      fsheet.sh.innerHTML=cmDoneSheet(c,st.m)+'<div class="f-home"></div>'; fsheet.sh.classList.add('ss-sw'); },CALM.matches?200:1000);
    return true; }
  if(a==='cmview'){ afterSheet(()=>goReplace('cmpd')); return true; }
  if(a==='cmlist'){ CM.tab='all'; afterSheet(()=>goReplace('cmp')); return true; }
  if(a==='complaint'&&CM.lastTx!==null){ const ti=CM.lastTx; afterSheet(()=>{ CM.pre=ti; go('rc'); }); return true; }
  return false;
}

function cmMount(ph){
  if(st.s==='rc'&&CM.pre!==null){ const ti=CM.pre; CM.pre=null; setTimeout(()=>{ if(st.s==='rc') cmOpenReason(ti); },CALM.matches?0:260); }
  ph.addEventListener('click',e=>{
    const t=e.target;
    const tab=t.closest('.cm-tabs [data-tab]'); if(tab){ CM.tab=tab.dataset.tab;
      ph.querySelectorAll('.cm-tabs [data-tab]').forEach(x=>x.setAttribute('aria-selected',x===tab));
      const L=ph.querySelector('.cm-list'); L.innerHTML=cmList(); L.classList.remove('in'); void L.offsetWidth; L.classList.add('in'); return; }
    const card=t.closest('[data-cm]'); if(card){ CM.cur=+card.dataset.cm; return go('cmpd'); }
    if(t.closest('[data-cmgo="rc"]')) return go('rc');
    const r=t.closest('[data-rc]'); if(r) return cmOpenReason(+r.dataset.rc);
  });
}
/* entry points outside these screens: Home ☰ and UPI Safety row; remember which payment's sheet is open */
function cmInit(){
  stage.addEventListener('click',e=>{
    const t=e.target;
    const row=t.closest('.scr [data-tx]'); if(row) CM.lastTx=+row.dataset.tx;
    if(st.s!=='home') return;
    if(t.closest('.mn-scrim')){ e.stopPropagation(); return closeFlowSheet(); }
    const mn=t.closest('.mn-side [data-mn]');
    if(mn){ e.stopPropagation(); const k=mn.dataset.mn;
      if(k==='cmp'){ CM.tab='all'; return afterSheet(()=>go('cmp')); }
      return closeFlowSheet(); } /* Home, New chat: back to Home */
    if(t.closest('.mn-side')){ e.stopPropagation(); return; }
    if(t.closest('.ph .ab .ib[aria-label="Menu"]')){ e.stopPropagation(); return openSide(); }
    if(t.closest('.ph .mr.rc')){ e.stopPropagation(); return go('rc'); }
  },true);
  /* drag the side sheet left to close */
  let x0=null,dx=0,t0=0,el=null;
  stage.addEventListener('pointerdown',e=>{ const sh=e.target.closest('.mn-side'); if(!sh) return;
    el=sh; x0=e.clientX; dx=0; t0=performance.now(); });
  stage.addEventListener('pointermove',e=>{ if(x0===null) return;
    const d=(e.clientX-x0)/(parseFloat(getComputedStyle(root).getPropertyValue('--z'))||1);
    if(!el.classList.contains('drag')){ if(d>-6) return; el.classList.add('drag'); el.setPointerCapture(e.pointerId); }
    dx=Math.min(0,d); el.style.transform=`translateX(${dx}px)`; });
  const end=()=>{ if(x0===null) return; x0=null; if(!el.classList.contains('drag')) return;
    el.classList.remove('drag'); const v=-dx/Math.max(1,performance.now()-t0);
    if(-dx>el.offsetWidth*.3||v>.6){ el.addEventListener('click',ev=>ev.stopPropagation(),{once:true,capture:true}); closeFlowSheet(); } else el.style.transform=''; };
  stage.addEventListener('pointerup',end); stage.addEventListener('pointercancel',end);
}
