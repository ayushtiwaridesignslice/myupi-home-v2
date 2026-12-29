/* ---------- Ask MyUPI: Home search bar → AI chat ---------- */
let AIQ=[]; try{AIQ=JSON.parse(sessionStorage.getItem('myupi-aiq')||'[]')}catch(e){}
const aiSave=()=>{try{sessionStorage.setItem('myupi-aiq',JSON.stringify(AIQ))}catch(e){}};
const aiEsc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* one bar for Home and the chat dock: Send stays disabled until something is typed, then takes the host's CTA colour */
const aiBar=(m,cls='')=>`<form class="srch${cls?' '+cls:''}" style="--spark:url(${A('light','imgIcon1')});--send:url(${A('light','imgSendMask')})"><span class="lead"><i></i>${cls?'':'<button type="button" class="asbk" aria-label="Close search" tabindex="-1"><i></i></button>'}</span><input type="text" enterkeyhint="send" autocomplete="off" placeholder="Ask anything about UPI" aria-label="Ask anything about UPI"><button type="submit" aria-label="Send" disabled><i></i></button></form>`;
const aiTurn=q=>`<div class="ai-turn"><div class="ai-q"><p>${aiEsc(q)}</p></div>
 <div class="ai-a" role="status" aria-label="MyUPI is thinking"><span class="ai-sp"><i></i></span><div class="ai-th"><span class="ai-tl">Thinking</span><span class="ai-sk"><i></i><i></i><i></i></span></div></div></div>`;
function aiScreen(m){
  return `${fTop(m)}<div class="f-body ai-body" style="--spark:url(${A('light','imgIcon1')})">${AIQ.map(aiTurn).join('')}</div><div class="ai-dock">${aiBar(m,'aib')}</div>`;
}
function aiMount(ph){ const b=ph.querySelector('.ai-body'); if(b) b.scrollTop=b.scrollHeight; }
document.addEventListener('input',e=>{ const f=e.target.closest('.ph .srch'); if(f) f.querySelector('button[type=submit]').disabled=!e.target.value.trim(); });
document.addEventListener('submit',e=>{ const f=e.target.closest('.ph .srch'); if(!f) return; e.preventDefault();
  const inp=f.querySelector('input'), q=inp.value.trim(); if(!q) return;
  AIQ.push(q); aiSave(); inp.value=''; f.querySelector('button[type=submit]').disabled=true; inp.blur();
  if(st.s!=='ai') return asOn()?asAsk():go('ai');
  const b=document.querySelector('.ph .ai-body'); b.insertAdjacentHTML('beforeend',aiTurn(q)); b.scrollTo({top:b.scrollHeight,behavior:CALM.matches?'auto':'smooth'});
});

/* ---------- Home search, active state (Figma 222:61399) ----------
   Focus the Home bar → it lifts into the app bar (brand border, spark turns into back), Home fades under a white page,
   then attachments + "Try asking" fade up. Back chevron, the phone's back gesture or Esc puts everything back. */
const AS_Q=[['autopay','assets/flows/light/autopay.svg','Which subscriptions am I paying for?'],
  ['safe','assets/safety/verify.svg','Pay safe: know more about a payee'],
  ['myupi',A('light','imgIcon1'),'What can MyUPI do?']];
let asSkipPop=false;
const asPh=()=>document.querySelector('#stage > .ph:not(.scr)');
const asOn=()=>!!asPh()?.classList.contains('as-on');
function asMarkup(){
  return `<div class="as-bd" aria-hidden="true"></div><div class="as-pn" role="region" aria-label="Search suggestions">
   <div class="as-sec as-it"><div class="as-lb">Add attachments</div><div class="as-chips">
    <button type="button" class="as-chip" data-as="cam"><i style="--ic:url(assets/flows/light/camera.svg)"></i>Open camera</button>
    <button type="button" class="as-chip" data-as="gal"><i style="--ic:url(assets/flows/light/gallery.svg)"></i>Open gallery</button></div></div>
   <div class="as-sec"><div class="as-lb as-it">Try asking</div><div class="as-qs">${AS_Q.map(q=>`<button type="button" class="as-q as-it" data-q="${aiEsc(q[2])}"><span class="as-av"><i style="--ic:url(${q[1]})"></i></span><span class="as-qt">${q[2]}</span><img class="as-ch" src="${A(st.m,'imgInterfaceChevron')}" alt=""></button>`).join('')}</div></div>
   <input type="file" accept="image/*" capture="environment" class="as-f" data-f="cam" hidden><input type="file" accept="image/*" class="as-f" data-f="gal" hidden></div>`;
}
function asOpen(){
  const ph=asPh(); if(!ph||ph.classList.contains('as-on')) return;
  if(!ph.querySelector('.as-pn')) ph.insertAdjacentHTML('beforeend',asMarkup());
  clearTimeout(ph._asT); root.classList.add('as-act'); ph.classList.add('as'); ph.offsetWidth; ph.classList.add('as-on');
  ph.querySelector(':scope > .srch .asbk').tabIndex=0;
  history.pushState({as:1},'',location.hash);
  if(scrollY>0) scrollTo({top:0,behavior:CALM.matches?'auto':'smooth'});
}
function asClose(fromPop){
  const ph=asPh(); if(!ph||!ph.classList.contains('as-on')) return false;
  const f=ph.querySelector(':scope > .srch'), i=f.querySelector('input');
  i.value=''; f.querySelector('button[type=submit]').disabled=true; i.blur(); if(f.contains(document.activeElement)) document.activeElement.blur(); /* the back arrow kept focus → :focus-within stroke stayed on the closed bar */ f.querySelector('.asbk').tabIndex=-1;
  ph.classList.remove('as-on'); root.classList.remove('as-act');
  ph._asT=setTimeout(()=>ph.classList.remove('as'),CALM.matches?0:240);
  if(!fromPop){ asSkipPop=true; history.back(); }
  return true;
}
/* leave for the chat: the search's history entry becomes the chat's, so back from the chat lands on Home */
function asAsk(q){
  if(q){ AIQ.push(q); aiSave(); }
  root.classList.remove('as-act');
  history.replaceState({d:1},'',hashFor({...st,s:'ai'})); st={...st,s:'ai'}; render();
}
document.addEventListener('focusin',e=>{ if(st.s==='home'&&e.target.matches('#stage > .ph > .srch input')) asOpen(); });
document.addEventListener('click',e=>{
  if(e.target.closest('.ph > .srch .asbk')){ e.preventDefault(); asClose(); return; }
  const c=e.target.closest('.as-chip'); if(c){ asPh().querySelector(`.as-f[data-f="${c.dataset.as}"]`).click(); return; }
  const q=e.target.closest('.as-q'); if(q) asAsk(q.dataset.q);
});
document.addEventListener('change',e=>{ if(e.target.matches('.as-f')&&e.target.files.length) asAsk('Photo attached'); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&asOn()){ e.preventDefault(); asClose(); } });
