
(function(){
'use strict';
const BUILD='suri-v49-2026-12-28-modern-forms-vds';
const KEY='suri.v49.updateStar.v1';
const MODULES=[
 {name:'Document Transmittal & construction forms',route:'suri-construction-forms-document-control',match:/Transmittal|Construction/i},
 {name:'Visual & Engineering Design Studio / Floor Plan',route:'suri-v49-design-studio',match:/Design Studio|Floor Plan/i},
 {name:'Uploaded Form Studio & Master Forms',route:'suri-form-studio',match:/Form Studio|Forms/i},
 {name:'User Profile & Admin',route:'suri-user-admin',match:/Admin|Profile/i},
 {name:'LOTO Management Studio',route:'suri-loto',match:/LOTO/i}
];
let st=null;try{st=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
if(!st||st.build!==BUILD){st={build:BUILD,at:Date.now()};try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
const expires=st.at+600000,remaining=expires-Date.now();
if(remaining<=0)return;
function addStars(){
  if(Date.now()>=expires){cleanup();return}
  document.querySelectorAll('.nav-link').forEach(el=>{
    const route=el.dataset.route||'';const match=MODULES.find(m=>m.route===route||(!route&&m.match&&m.match.test(el.textContent||'')));
    if(match&&!el.querySelector('.suri-new-star')){el.style.position='relative';const s=document.createElement('span');s.className='suri-new-star';s.title='New update: '+match.name;s.textContent='★';el.append(s)}
  });
  document.querySelectorAll('.vds-root,.ufs-library,.ufs-studio,.cf-workspace,.cf-editor,.v49-lib,.ua-root,.sfs-workspace,.mdw-workspace,.notif-modern').forEach(el=>{
    if(!el.querySelector(':scope > .suri-new-star-corner')){if(getComputedStyle(el).position==='static')el.style.position='relative';const s=document.createElement('span');s.className='suri-new-star-corner';s.title='New update';s.textContent='★';el.append(s)}
  });
}
function cleanup(){document.querySelectorAll('.suri-new-star,.suri-new-star-corner').forEach(e=>e.remove())}
function showBanner(){
  if(document.getElementById('suri-update-banner'))return;
  const b=document.createElement('div');b.id='suri-update-banner';b.className='suri-update-banner';b.setAttribute('role','status');
  b.innerHTML='<button type="button" class="suri-update-star" title="New update">★</button><div><strong>New SURI V49 update available</strong><small>Updated modules: '+MODULES.map(m=>m.name).join(' · ')+'</small><div class="suri-update-links">'+MODULES.map(m=>'<button type="button" data-route="'+m.route+'">'+m.name+'</button>').join('')+'</div></div><button type="button" class="suri-update-close" aria-label="Dismiss update notification">×</button>';
  document.body.append(b);
  b.querySelectorAll('[data-route]').forEach(btn=>btn.onclick=()=>{location.hash='#/'+btn.dataset.route;b.remove()});
  b.querySelector('.suri-update-close').onclick=()=>b.remove();
  setTimeout(()=>{if(b.isConnected){b.classList.add('fade');setTimeout(()=>b.remove(),1600)}},remaining);
}
const obs=new MutationObserver(addStars);obs.observe(document.body,{childList:true,subtree:true});
const init=()=>{addStars();showBanner()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
setTimeout(()=>{document.querySelectorAll('.suri-new-star,.suri-new-star-corner,.suri-update-banner').forEach(el=>{el.classList.add('fade');setTimeout(()=>el.remove(),1600)});obs.disconnect()},remaining);
window.SuriUpdateStars={build:BUILD,modules:MODULES,expiresAt:expires};
})();
