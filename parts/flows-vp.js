/* ---------- Verify payee: one screen for both NPCI options — scan a QR, or type a UPI ID / mobile number ---------- */
/* icons: slice DLS 2.0 (Objects/Flash, General/Gallery, Status/Verified), fill = currentColor; search icon from the Figma wireframe */
const VPI={
 torch:'<path d="M17.58 2.22C16.49 2.11 14.71 2 12.01 2c-2.71 0-4.49.11-5.58.22C5.59 2.31 5 2.99 5 3.82v1.95c0 .2.18.34.38.31.86-.13 2.87-.34 6.61-.34 3.74 0 5.76.22 6.62.34.2.03.38-.12.39-.31V3.81c0-.83-.59-1.52-1.43-1.6Z"/><path d="M5.41 7.77c.68 1.45 2.45 2.79 2.45 2.79.16 3.33.42 8.05.56 9.83.05.71.55 1.31 1.29 1.44.58.09 1.36.17 2.31.17.95 0 1.73-.08 2.31-.17.73-.11 1.24-.71 1.29-1.43.15-1.79.41-6.5.56-9.83 0 0 2.08-2.18 2.45-2.78.04-.06 0-.14-.07-.15-.66-.11-2.55-.35-6.52-.35-3.97 0-5.86.24-6.52.35-.08.01-.11.08-.09.14Zm7.39 5.86v1.69c0 .42-.36.76-.79.76-.44 0-.8-.34-.8-.76v-1.69c0-.42.36-.77.8-.77.43 0 .79.35.79.77Z"/>',
 gallery:'<path d="M15.39 8.31a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M16.97 4A5.03 5.03 0 0 1 22 9.03v5.94A5.03 5.03 0 0 1 16.97 20H7.03A5.03 5.03 0 0 1 2 14.97V9.03A5.03 5.03 0 0 1 7.03 4h9.94Zm-7.12 8.93a1.15 1.15 0 0 0-1.7-.23l-3.51 3.05a2.52 2.52 0 0 0 2.39 1.73h5.91l-3.09-4.55ZM7.03 6.52a2.52 2.52 0 0 0-2.52 2.51v3.51l1.99-1.73a3.6 3.6 0 0 1 5.43.72l4.04 5.95h1a2.52 2.52 0 0 0 2.52-2.51V9.03a2.52 2.52 0 0 0-2.52-2.51H7.03Z"/>',
 search:'<path d="M17.94 16.06l-3.4-3.4a7.04 7.04 0 0 0 1.21-3.95A7.04 7.04 0 0 0 8.71 1.67a7.04 7.04 0 1 0 0 14.08c1.47 0 2.83-.44 3.95-1.21l3.4 3.4c.25.26.6.39.94.39.34 0 .68-.13.94-.39.52-.52.52-1.36 0-1.88ZM4.17 8.71a4.54 4.54 0 1 1 9.08 0 4.54 4.54 0 0 1-9.08 0Z"/>',
 cross:'<path d="M13.89 12l4.72-4.72a1.34 1.34 0 1 0-1.89-1.89L12 10.11 7.28 5.4a1.34 1.34 0 0 0-1.88 1.88L10.1 12l-4.7 4.71a1.34 1.34 0 1 0 1.88 1.89L12 13.89l4.72 4.72a1.34 1.34 0 0 0 1.88 0c.53-.53.53-1.37 0-1.89L13.89 12Z"/>',
 verified:'<path d="M12 21.99C6.49 21.99 2 17.51 2 11.99 2 6.47 6.49 2 12 2a1.24 1.24 0 0 1 0 2.47A7.53 7.53 0 1 0 19.53 12a1.24 1.24 0 0 1 2.47 0c0 1.34-.26 2.63-.77 3.85A9.98 9.98 0 0 1 12 22v-.01Z"/><path d="M12 14.5c-.28 0-.55-.09-.78-.29L8.53 12a1.24 1.24 0 0 1 1.57-1.91l1.8 1.48 5.62-5.81a1.24 1.24 0 0 1 1.78 1.72l-6.41 6.64c-.24.25-.56.37-.89.37v.01Z"/>',
};
const vpIcon=(k,vb=24)=>`<svg viewBox="0 0 ${vb} ${vb}" fill="currentColor" aria-hidden="true">${VPI[k]}</svg>`;

/* mock NPCI directory for the prototype. Anything with "fake" / "test", or 9999999999, comes back "not found". */
const VPDIR={
 'neha.rao@okhdfcbank':['Neha Rao','HDFC Bank'], '9876543210':['Kabir Shah','ICICI Bank'],
 'bluetokai@ybl':['Blue Tokai Coffee Roasters','Yes Bank'], 'meera.iyer@oksbi':['Meera Iyer','State Bank of India'],
};
const VPNAMES=['Rahul Verma','Ananya Singh','Arjun Mehta','Priya Nair','Rohan Gupta','Sneha Kulkarni'];
const VPBANKS=['HDFC Bank','ICICI Bank','State Bank of India','Axis Bank','Kotak Mahindra Bank','slice small finance bank'];
const vpClean=v=>v.trim().replace(/\s+/g,'').replace(/^\+?91(?=[6-9]\d{9}$)/,'');
const vpKind=v=>/^[6-9]\d{9}$/.test(v)?'mobile':/^[a-z0-9._-]{2,256}@[a-z][a-z0-9]{1,63}$/i.test(v)?'upi':'';
function vpLookup(raw){
  const v=vpClean(raw).toLowerCase();
  if(/fake|test/.test(v)||v==='9999999999') return null;
  if(VPDIR[v]) return {id:v,name:VPDIR[v][0],bank:VPDIR[v][1]};
  const h=[...v].reduce((a,c)=>a+c.charCodeAt(0),0);
  let name=v.includes('@')?v.split('@')[0].replace(/\d+/g,'').split(/[._-]+/).filter(w=>w.length>1).map(w=>w[0].toUpperCase()+w.slice(1)).join(' '):'';
  if(!name) name=VPNAMES[h%VPNAMES.length];
  return {id:v,name,bank:VPBANKS[h%VPBANKS.length]};
}
const vpInit=n=>n.split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();

function verifyScreen(m){
  return `<div class="vp-cam"><video playsinline muted></video><div class="vp-fake"></div></div>
  ${fTop('dark')}
  <div class="vp-hd"><b>Verify payee</b><span>Scan a QR or enter a UPI ID</span></div>
  <div class="vp" >
   <div class="vp-cut"><i class="vp-c tl"></i><i class="vp-c tr"></i><i class="vp-c bl"></i><i class="vp-c br"></i><i class="vp-line"></i><p class="vp-off" hidden>Camera is off. Enter a UPI ID or mobile number below.</p></div>
   <div class="vp-acts">
    <button class="vp-a" data-vp="torch" aria-pressed="false"><span>${vpIcon('torch')}</span>Torch</button>
    <button class="vp-a" data-vp="zoom"><span><b>1x</b></span>Zoom</button>
    <button class="vp-a" data-vp="gallery"><span>${vpIcon('gallery')}</span>Gallery</button>
    <input type="file" accept="image/*" hidden>
   </div>
   <div class="vp-dim"></div>
   <div class="vp-bot">
    <p class="vp-help" aria-live="polite">UPI ID like name@bank, or a 10-digit mobile number</p>
    <form class="vp-bar" autocomplete="off">
     <span class="vp-si">${vpIcon('search',20)}</span>
     <input type="text" inputmode="email" enterkeyhint="go" autocapitalize="off" spellcheck="false" placeholder="UPI ID or mobile number" aria-label="UPI ID or mobile number">
     <button type="button" class="vp-x" aria-label="Clear" hidden>${vpIcon('cross')}</button>
     <button type="submit" class="vp-go" disabled>Verify</button>
    </form>
    <div class="vp-pw" aria-label="Powered by UPI">${upi('dark')}</div>
   </div>
   <div class="vp-toast" role="status"></div>
   <div class="vp-kb" aria-hidden="true">${['1234567890','qwertyuiop','asdfghjkl','zxcvbnm.⌫','@ _'].map(r=>`<div>${(r==='@ _'?['@','space','done']:[...r]).map(k=>`<i data-k="${k}" class="${k.length>1||k==='⌫'?'w '+(k==='done'?'d':k==='space'?'s':''):''}">${k==='space'?'space':k==='done'?'done':k}</i>`).join('')}</div>`).join('')}</div>
  </div>`;
}

/* ---------- live behaviour ---------- */
let VP=null;
function vpStop(){ if(!VP) return; clearInterval(VP.scanT); VP.stream?.getTracks().forEach(t=>t.stop()); vpVV(false); VP=null; }
function vpToast(msg){ const t=VP?.root.querySelector('.vp-toast'); if(!t) return; t.textContent=msg; t.classList.add('on'); clearTimeout(VP.toastT); VP.toastT=setTimeout(()=>t.classList.remove('on'),2400); }

function vpMount(root){
  vpStop();
  VP={root,zoom:1,torch:false,stream:null,track:null,typing:false,busy:false};
  const inp=root.querySelector('.vp-bar input'), go=root.querySelector('.vp-go'), clr=root.querySelector('.vp-x'), help=root.querySelector('.vp-help'), vpEl=root.querySelector('.vp');
  const refresh=()=>{ const v=vpClean(inp.value), ok=!!vpKind(v); go.disabled=!ok||VP.busy; clr.hidden=!inp.value;
    const bad=!ok&&v.length>=10&&(v.includes('@')?/@.+/.test(v)&&!/@[a-z]/i.test(v.split('@')[1]):/^\d+$/.test(v)?v.length!==10||!/^[6-9]/.test(v):false);
    help.classList.toggle('err',bad);
    help.textContent=bad?(/^\d+$/.test(v)?'Mobile numbers have 10 digits and start with 6, 7, 8 or 9':'That doesn’t look like a UPI ID'):ok?'Looks right. Tap Verify to check the name':'UPI ID like name@bank, or a 10-digit mobile number'; };
  /* typing mode: scanner steps back, bar rides up above the keyboard */
  const enter=()=>{ if(VP.typing) return; VP.typing=true; vpEl.classList.add('typing'); root.classList.add('vp-typing'); vpVV(true); vpLift(); };
  const leave=()=>{ if(!VP.typing) return; VP.typing=false; vpEl.classList.remove('typing'); root.classList.remove('vp-typing'); vpVV(false);  inp.blur(); };
  VP.enter=enter; VP.leave=leave; VP.inp=inp; VP.refresh=refresh;
  root.querySelector('.f-back').addEventListener('click',e=>{ if(VP?.typing){ e.stopPropagation(); leave(); } });
  root.addEventListener('scroll',()=>{ if(root.scrollTop) root.scrollTop=0; });
  inp.addEventListener('focus',enter);
  root.querySelector('.vp-bar').addEventListener('click',e=>{ if(e.target.closest('.vp-go,.vp-x')) return; enter(); inp.focus({preventScroll:true}); });
  inp.addEventListener('input',refresh);
  root.querySelector('.vp-dim').addEventListener('click',leave);
  clr.addEventListener('pointerdown',e=>e.preventDefault());
  clr.addEventListener('click',()=>{ inp.value=''; refresh(); inp.focus(); });
  root.querySelector('.vp-bar').addEventListener('submit',e=>{ e.preventDefault(); if(!go.disabled) vpVerify(vpClean(inp.value),'typed'); });
  /* desktop frame: an on-screen keyboard stands in for the phone's own */
  root.querySelector('.vp-kb').addEventListener('pointerdown',e=>{ const k=e.target.closest('i'); e.preventDefault(); if(!k) return; k.classList.add('dn'); setTimeout(()=>k.classList.remove('dn'),120);
    const c=k.dataset.k; if(c==='done'){ if(!go.disabled) vpVerify(vpClean(inp.value),'typed'); else leave(); return; }
    inp.value=c==='⌫'?inp.value.slice(0,-1):inp.value+(c==='space'?' ':c); refresh(); });
  /* scanner controls */
  const file=root.querySelector('.vp-acts input');
  root.querySelector('.vp-acts').addEventListener('click',e=>{ const b=e.target.closest('[data-vp]'); if(!b) return; const k=b.dataset.vp;
    if(k==='torch'){ VP.torch=!VP.torch; b.setAttribute('aria-pressed',VP.torch); b.classList.toggle('on',VP.torch);
      const cap=VP.track?.getCapabilities?.(); if(cap?.torch) VP.track.applyConstraints({advanced:[{torch:VP.torch}]}).catch(()=>{});
      else if(VP.stream&&VP.torch) vpToast('This camera has no torch'); }
    if(k==='zoom'){ VP.zoom=VP.zoom===1?2:1; b.querySelector('b').textContent=VP.zoom+'x';
      const cap=VP.track?.getCapabilities?.(); if(cap?.zoom){ VP.track.applyConstraints({advanced:[{zoom:Math.min(cap.zoom.max,cap.zoom.min*VP.zoom)}]}).catch(()=>{}); root.querySelector('.vp-cam').style.setProperty('--zm',1); }
      else root.querySelector('.vp-cam').style.setProperty('--zm',VP.zoom); }
    if(k==='gallery') file.click(); });
  file.addEventListener('change',async()=>{ const f=file.files[0]; file.value=''; if(!f) return;
    if(!('BarcodeDetector' in window)) return vpToast('Can’t read QR codes from photos on this device');
    try{ const bm=await createImageBitmap(f), r=await new BarcodeDetector({formats:['qr_code']}).detect(bm); if(!r.length) return vpToast('No QR code found in this photo'); vpQR(r[0].rawValue); }
    catch(_){ vpToast('Couldn’t read that photo'); } });
  refresh(); vpCamera(root);
}

/* keyboard height in frame pixels: visualViewport on phones, the on-screen keyboard in the desktop frame */
function vpLift(){ if(!VP?.typing) return; const z=parseFloat(getComputedStyle(root).getPropertyValue('--z'))||1;
  let kb; if(root.classList.contains('mob')){ const vv=visualViewport; kb=vv?Math.max(0,innerHeight-vv.height-vv.offsetTop)/z:0; } else kb=VP.root.querySelector('.vp-kb').offsetHeight;
  VP.root.querySelector('.vp').style.setProperty('--kb',kb+'px'); }
function vpVV(on){ const vv=window.visualViewport; if(!vv) return; vv[on?'addEventListener':'removeEventListener']('resize',vpLift); vv[on?'addEventListener':'removeEventListener']('scroll',vpLift); }

async function vpCamera(root){
  const off=root.querySelector('.vp-off');
  if(!root.ownerDocument.documentElement.classList.contains('mob')||!navigator.mediaDevices?.getUserMedia){ return; }
  try{
    const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false});
    if(!VP||VP.root!==root){ s.getTracks().forEach(t=>t.stop()); return; }
    VP.stream=s; VP.track=s.getVideoTracks()[0];
    const v=root.querySelector('.vp-cam video'); v.srcObject=s; await v.play().catch(()=>{}); root.querySelector('.vp-cam').classList.add('live');
    if('BarcodeDetector' in window){ const det=new BarcodeDetector({formats:['qr_code']});
      VP.scanT=setInterval(async()=>{ if(!VP||VP.typing||VP.busy||fsheet||v.readyState<2) return;
        try{ const r=await det.detect(v); if(r.length) vpQR(r[0].rawValue); }catch(_){} },350); }
  }catch(_){ off.hidden=false; }
}

/* a scanned code: UPI QRs carry upi://pay?pa=<id>&pn=<name> */
function vpQR(raw){
  if(!VP||VP.busy) return;
  let pa='',pn='';
  try{ if(/^upi:/i.test(raw)){ const u=new URL(raw.replace(/^upi:\/\//i,'https://x/')); pa=u.searchParams.get('pa')||''; pn=u.searchParams.get('pn')||''; } }catch(_){}
  if(!pa) return vpToast('This isn’t a UPI QR code');
  if(navigator.userActivation?.hasBeenActive) navigator.vibrate?.(30);
  VP.root.querySelector('.vp-cut').classList.add('hit');
  setTimeout(()=>VP?.root.querySelector('.vp-cut').classList.remove('hit'),700);
  vpVerify(pa,'qr',pn);
}

function vpVerify(id,src,qrName){
  if(!VP||VP.busy) return;
  VP.busy=true; const go=VP.root.querySelector('.vp-go'); go.classList.add('ld'); go.disabled=true;
  setTimeout(()=>{ if(!VP) return; VP.busy=false; go.classList.remove('ld'); VP.refresh();
    const r=vpLookup(id); if(r&&qrName&&!VPDIR[r.id]) r.name=decodeURIComponent(qrName);
    VP.leave(); VP.last={id,src}; openFlowSheet(vpSheet(r,id,src)); }, 900);
}

function vpSheet(r,id,src){
  /* Figma 178:15178: left-aligned, 48 status icon, 12 gap, title + subtext (8 gap) */
  if(!r) return `<div class="f-sb"><div class="vp-nf"><img class="vp-st" src="${FA(st.m,'status-failed-48.svg')}" alt="">
     <div class="vp-nft"><h2>No payee found</h2><p>We couldn’t find any user or bank account with “${id}”</p></div></div></div>
   <div class="f-bg"><div class="f-btns"><button class="f-btn p" data-act="vpretry">Try again</button></div></div>`;
  /* Figma 178:13899: payee block (48 avatar, 16 gap, name block 4 gap) · 24 · details · 24 · note */
  return `<div class="f-sb"><div class="vp-res">
    <span class="vp-av">${vpInit(r.name)}</span>
    <span class="vp-nm"><span class="vp-ok">${vpIcon('verified')}Verified payee</span><h2>${r.name}</h2><p>${id}</p></span>
    <div class="vp-rows"><div><span>Name as per bank</span><b>${r.name}</b></div><div><span>Bank</span><b>${r.bank}</b></div><div><span>Checked by</span><b>${src==='qr'?'Scanning QR':'UPI ID'} · NPCI</b></div></div>
    <span class="vp-note">Make sure this is the person you want to pay.</span></div></div>
   <div class="f-bg"><div class="f-btns two"><button class="f-btn o" data-act="vpagain">Verify another</button><button class="f-btn p" data-act="vpdone">Done</button></div></div>`;
}
/* sheet buttons */
function vpSheetAction(a){
  if(a==='vpdone'){ closeFlowSheet(); setTimeout(back,60); return true; }
  if(a==='vpagain'||a==='vpretry'){ closeFlowSheet(); if(a==='vpagain'&&VP){ VP.inp.value=''; VP.refresh(); } setTimeout(()=>VP?.inp.focus(),340); return true; }
  return false;
}
