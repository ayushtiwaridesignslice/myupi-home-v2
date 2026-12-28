/* ---------- Ask MyUPI: Home search bar → AI chat ---------- */
let AIQ=[]; try{AIQ=JSON.parse(sessionStorage.getItem('myupi-aiq')||'[]')}catch(e){}
const aiSave=()=>{try{sessionStorage.setItem('myupi-aiq',JSON.stringify(AIQ))}catch(e){}};
const aiEsc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* one bar for Home and the chat dock: Send stays disabled until something is typed, then takes the host's CTA colour */
const aiBar=(m,cls='')=>`<form class="srch${cls?' '+cls:''}" style="--spark:url(${A('light','imgIcon1')});--send:url(${A('light','imgGeneralTapToPay')})"><span class="lead"><i></i></span><input type="text" enterkeyhint="send" autocomplete="off" placeholder="Ask anything about UPI" aria-label="Ask anything about UPI"><button type="submit" aria-label="Send" disabled><i></i></button></form>`;
const aiTurn=q=>`<div class="ai-turn"><div class="ai-q"><p>${aiEsc(q)}</p></div>
 <div class="ai-a" role="status" aria-label="MyUPI is thinking"><span class="ai-sp"><i></i></span><div class="ai-th"><span class="ai-tl">Thinking</span><span class="ai-sk"><i></i><i></i><i></i></span></div></div></div>`;
function aiScreen(m){
  return `${fTop(m)}<div class="f-body ai-body" style="--spark:url(${A('light','imgIcon1')})">${AIQ.map(aiTurn).join('')}</div><div class="ai-dock">${aiBar(m,'aib')}</div>`;
}
function aiMount(ph){ const b=ph.querySelector('.ai-body'); if(b) b.scrollTop=b.scrollHeight; }
document.addEventListener('input',e=>{ const f=e.target.closest('.ph .srch'); if(f) f.querySelector('button').disabled=!e.target.value.trim(); });
document.addEventListener('submit',e=>{ const f=e.target.closest('.ph .srch'); if(!f) return; e.preventDefault();
  const inp=f.querySelector('input'), q=inp.value.trim(); if(!q) return;
  AIQ.push(q); aiSave(); inp.value=''; f.querySelector('button').disabled=true; inp.blur();
  if(st.s!=='ai') return go('ai');
  const b=document.querySelector('.ph .ai-body'); b.insertAdjacentHTML('beforeend',aiTurn(q)); b.scrollTo({top:b.scrollHeight,behavior:CALM.matches?'auto':'smooth'});
});
