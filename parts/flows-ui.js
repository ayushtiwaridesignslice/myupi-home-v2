/* ---------- Autopay + Transactions: interaction (sheets, back, filters) ---------- */
let fsheet=null;
function openFlowSheet(html){
  const ph=stage.querySelector('.ph.scr'); if(!ph) return;
  closeFlowSheet(true,true);
  ph.insertAdjacentHTML('beforeend',`<div class="f-scrim"></div><div class="f-sheet" role="dialog" aria-modal="true">${html}<div class="f-home"></div></div>`);
  const sh=ph.lastElementChild, sc=sh.previousElementSibling;
  fsheet={sc,sh};
  void sh.offsetWidth; sc.classList.add('on'); sh.classList.add('on');
  history.pushState({d:1,sh:1},'',location.href);
  sh.querySelector('button')?.focus({preventScroll:true});
}
/* fromPop: the history entry is already gone (back gesture / history.back()); instant: no slide out */
function closeFlowSheet(fromPop,instant){
  if(!fsheet) return false;
  if(!fromPop&&history.state&&history.state.sh){ history.back(); return true; }
  const {sc,sh}=fsheet; fsheet=null;
  if(instant||CALM.matches){ sc.remove(); sh.remove(); return true; }
  sc.classList.remove('on'); sh.classList.remove('on'); sh.style.transform='';
  setTimeout(()=>{sc.remove();sh.remove();},380);
  return true;
}
function flowsInit(){
  stage.addEventListener('click',e=>{
    if(st.s==='home') return;
    const t=e.target;
    if(t.closest('.f-scrim')) return closeFlowSheet();
    if(t.closest('.scr .f-back')) return back();
    if(t.closest('.scr [data-act="fclearlist"]')){ FSEL={}; return applyFilters(); }
    const sb=t.closest('.f-sheet [data-act]');
    if(sb){ return sheetAction(sb); }
    const row=t.closest('.scr [data-tx]'); if(row) return openFlowSheet(txSheet(TXN[+row.dataset.tx],st.m));
    const ap=t.closest('.scr [data-ap]'); if(ap) return openFlowSheet(apSheet(AUTOPAY[+ap.dataset.ap],st.m));
    if(t.closest('.scr .f-filter')) return openFlowSheet(filterSheet(st.m));
    const tab=t.closest('.f-sheet .fl-tab'); if(tab) return pickFilterTab(tab);
    const ck=t.closest('.f-sheet .fl-opt'); if(ck) return toggleFilter(ck);
  });
  addEventListener('keydown',e=>{ if(e.key==='Escape'&&fsheet) closeFlowSheet(); });
  /* drag a sheet down to close */
  let y0=null,dy=0,t0=0,el=null;
  stage.addEventListener('pointerdown',e=>{ const sh=e.target.closest('.f-sheet'); if(!sh||e.target.closest('button,.fl-list,.ss-sc')) return;
    el=sh; y0=e.clientY; dy=0; t0=performance.now(); sh.classList.add('drag'); sh.setPointerCapture(e.pointerId); });
  stage.addEventListener('pointermove',e=>{ if(y0===null) return; dy=Math.max(0,(e.clientY-y0)/(parseFloat(getComputedStyle(root).getPropertyValue('--z'))||1)); el.style.transform=`translateY(${dy}px)`; });
  const end=()=>{ if(y0===null) return; el.classList.remove('drag'); const v=dy/Math.max(1,performance.now()-t0); y0=null;
    if(dy>el.offsetHeight*.3||v>.6) closeFlowSheet(); else el.style.transform=''; };
  stage.addEventListener('pointerup',end); stage.addEventListener('pointercancel',end);
}
