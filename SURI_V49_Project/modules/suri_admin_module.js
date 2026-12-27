/* SURI V49 — User Profile & Admin integrated module (SURI-styled, theme-aware) */
(()=>{
'use strict';
const KEYS={users:'suri_users_v1',roles:'suri_roles_v1',audit:'suri_audit_v1',settings:'suri_settings_v1',current:'suri_current_user_v1'};
const ROUTE='suri-user-admin';
const CC=window.SuriColor||{palette:[{bg:'#e7f0fb',border:'#a9c8ea',text:'#1e4c7d'},{bg:'#e5f4ea',border:'#9fd1b0',text:'#1c5734'},{bg:'#fff3dc',border:'#efcf97',text:'#7a4a06'},{bg:'#f0eafb',border:'#c9b6e8',text:'#4d3678'}],apply:(el,c)=>{if(!el||!c)return el;el.style.setProperty('--cc',c.color||c.border);el.style.setProperty('--cc-bg',c.bg);el.style.setProperty('--cc-border',c.border);el.style.setProperty('--cc-text',c.text||c.text);return el}};
const MODULES=['forms','monitoring','reports','preview','users','roles','settings','audit'];
const ACTIONS=['view','create','edit','delete','export'];
const AV_COLORS=['#2563eb','#0891b2','#0d9488','#16a34a','#ca8a04','#ea580c','#dc2626','#7c3aed','#db2777'];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const icon=(name,size=16)=>{try{const el=suriSidebarIcon(name);if(el){el.setAttribute('width',size);el.setAttribute('height',size);return el.outerHTML}}catch(e){}return ''};
function load(k,d){try{const r=localStorage.getItem(k);return r?JSON.parse(r):d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function emptyPerms(){const p={};MODULES.forEach(m=>{p[m]={};ACTIONS.forEach(a=>p[m][a]=false)});return p}
function fullPerms(){const p={};MODULES.forEach(m=>{p[m]={};ACTIONS.forEach(a=>p[m][a]=true)});return p}
const DEFAULT_ROLES=[
 {id:'r-admin',name:'Administrator',color:'#dc2626',perms:fullPerms()},
 {id:'r-manager',name:'HSE Manager',color:'#7c3aed',perms:(()=>{const p=emptyPerms();['forms','monitoring','reports','preview','audit'].forEach(m=>{p[m].view=true;p[m].export=true});['forms','reports'].forEach(m=>{p[m].create=true;p[m].edit=true});p.users.view=true;return p})()},
 {id:'r-officer',name:'HSE Officer',color:'#2563eb',perms:(()=>{const p=emptyPerms();p.forms.view=p.forms.create=p.forms.edit=true;p.monitoring.view=p.monitoring.export=true;p.reports.view=p.reports.create=p.reports.export=true;p.preview.view=true;return p})()},
 {id:'r-supervisor',name:'Supervisor',color:'#0891b2',perms:(()=>{const p=emptyPerms();p.forms.view=p.forms.create=true;p.monitoring.view=true;p.preview.view=true;return p})()},
 {id:'r-viewer',name:'Viewer',color:'#64748b',perms:(()=>{const p=emptyPerms();['forms','monitoring','reports','preview'].forEach(m=>p[m].view=true);return p})()}
];
const DEFAULT_USERS=[
 {id:'u-1',name:'Maria Santos',email:'maria.santos@suri.com',phone:'+63 917 555 0101',position:'HSE Director',department:'Health, Safety & Environment',roleId:'r-admin',status:'active',projects:['WIE-2026-014'],createdAt:'2025-03-12',lastLogin:new Date().toISOString()},
 {id:'u-2',name:'Juan Reyes',email:'juan.reyes@suri.com',phone:'+63 917 555 0102',position:'HSE Manager',department:'Health, Safety & Environment',roleId:'r-manager',status:'active',projects:['WIE-2026-014'],createdAt:'2025-04-02',lastLogin:new Date(Date.now()-3600e3).toISOString()},
 {id:'u-3',name:'Rosa Torres',email:'rosa.torres@suri.com',phone:'+63 917 555 0103',position:'HSE Officer',department:'Health, Safety & Environment',roleId:'r-officer',status:'active',projects:['WIE-2026-014'],createdAt:'2025-05-18',lastLogin:new Date(Date.now()-7200e3).toISOString()},
 {id:'u-4',name:'Carlos Mendoza',email:'carlos.mendoza@suri.com',phone:'+63 917 555 0104',position:'HSE Officer',department:'Health, Safety & Environment',roleId:'r-officer',status:'active',projects:['WIE-2026-014'],createdAt:'2025-06-10',lastLogin:new Date(Date.now()-86400e3).toISOString()},
 {id:'u-5',name:'Ana Lopez',email:'ana.lopez@suri.com',phone:'+63 917 555 0105',position:'Site Supervisor',department:'Operations',roleId:'r-supervisor',status:'active',projects:['WIE-2026-014'],createdAt:'2025-07-01',lastLogin:new Date(Date.now()-2*86400e3).toISOString()},
 {id:'u-6',name:'Pedro Garcia',email:'pedro.garcia@suri.com',phone:'+63 917 555 0106',position:'Site Supervisor',department:'Operations',roleId:'r-supervisor',status:'inactive',projects:['WIE-2026-014'],createdAt:'2025-07-15',lastLogin:new Date(Date.now()-30*86400e3).toISOString()},
 {id:'u-7',name:'Luis Ramos',email:'luis.ramos@suri.com',phone:'+63 917 555 0107',position:'Client Representative',department:'Client',roleId:'r-viewer',status:'active',projects:['WIE-2026-014'],createdAt:'2025-08-20',lastLogin:new Date(Date.now()-5*86400e3).toISOString()}
];
const DEFAULT_SETTINGS={company:'SURI Construction Group',contract:'WIE-2026-014',client:'SURI Logistics Corp.',prefix:'HSE-RPT',autosave:false,notify:true,email:false,strong:true};
let users=load(KEYS.users,null)||(save(KEYS.users,DEFAULT_USERS),DEFAULT_USERS);
let roles=load(KEYS.roles,null)||(save(KEYS.roles,DEFAULT_ROLES),DEFAULT_ROLES);
let audit=load(KEYS.audit,[]);
let settings=Object.assign({},DEFAULT_SETTINGS,load(KEYS.settings,{}));
let currentUserId=load(KEYS.current,users[0]?.id);
if(!users.some(u=>u.id===currentUserId))currentUserId=users[0]?.id;
let tab='profile',sub='users',userQ='',userRole='',userStatus='';
const state={editingUserId:null,editingRoleId:null};
const $=(s,root=document)=>root.querySelector(s),$$=(s,root=document)=>[...root.querySelectorAll(s)];
const todayISO=()=>new Date().toISOString().slice(0,10);
function timeAgo(iso){if(!iso)return '—';const d=new Date(iso),s=Math.floor((Date.now()-d)/1000);if(s<60)return 'just now';if(s<3600)return Math.floor(s/60)+'m ago';if(s<86400)return Math.floor(s/3600)+'h ago';if(s<604800)return Math.floor(s/86400)+'d ago';return d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}
const dateLabel=iso=>iso?new Date(iso).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}):'—';
const roleOf=id=>roles.find(r=>r.id===id)||{name:'Unknown',color:'#64748b',perms:emptyPerms()};
const userOf=id=>users.find(u=>u.id===id);
const currentUser=()=>userOf(currentUserId);
function logAction(action,target,detail){const entry={id:'a'+Date.now()+Math.random().toString(36).slice(2,5),action,target,detail:detail||'',userId:currentUserId,time:new Date().toISOString()};audit.unshift(entry);if(audit.length>500)audit.length=500;save(KEYS.audit,audit);try{if(typeof logAudit==='function')logAudit(action,target,detail||'')}catch(e){}}
function avatarHTML(u,size=36){if(u.avatar)return `<span class="ua-av" style="width:${size}px;height:${size}px;flex-basis:${size}px"><img src="${u.avatar}" alt=""></span>`;const initials=String(u.name||'?').split(' ').filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase();const color=AV_COLORS[String(u.name||'').length%AV_COLORS.length];return `<span class="ua-av" style="width:${size}px;height:${size}px;flex-basis:${size}px;background:${color};font-size:${Math.round(size*.38)}px">${initials}</span>`}
function toastMsg(msg){try{toast(msg,'ok')}catch(e){alert(msg)}}
function iconBtn(label,iconName,fn,cls='ua-btn'){const b=h('button',{type:'button',class:cls,onclick:fn},suriSidebarIcon(iconName),h('span',{},label));return b}

function renderProfile(host){
  const u=currentUser(),role=roleOf(u.roleId);
  const storedEntries=load('suri_hse_entries_v2',[])||[];
  const myEntries=storedEntries.filter(e=>e.preparedBy===u.name).length;
  const wrap=h('div',{class:'ua-profile'});
  const phead=h('div',{class:'ua-panel'},
    h('div',{class:'ua-phead'},
      h('div',{class:'ua-avatar'},h('span',{class:'ua-avimg'},u.avatar?h('img',{src:u.avatar,alt:''}):u.name.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase()),h('button',{type:'button',class:'ua-cam',title:'Change photo','aria-label':'Change profile photo',onclick:()=>avatarInput.click()},suriSidebarIcon('upload'))),
      h('div',{class:'ua-pinfo'},h('h2',{},u.name),h('div',{class:'ua-meta-row'},h('span',{class:'ua-role-badge',style:{background:role.color+'22',color:role.color}},role.name),h('span',{},u.position||'—'),h('span',{},'·'),h('span',{},u.department||'—')),h('div',{class:'ua-meta-row'},h('span',{},'✉ '+u.email),h('span',{},'·'),h('span',{},'☎ '+(u.phone||'—')))),
      h('div',{class:'ua-spacer'}),
      iconBtn('Save changes','save',saveProfile,'ua-btn pri')
    )
  );
  const avatarInput=h('input',{type:'file',accept:'image/*',hidden:true});
  avatarInput.onchange=()=>{const f=avatarInput.files[0];if(!f)return;const r=new FileReader();r.onload=async ev=>{u.avatar=await resizeImageData(ev.target.result,240);save(KEYS.users,users);logAction('profile.update',u.name,'Updated profile photo');toastMsg('Photo updated');render();};r.readAsDataURL(f)};
  phead.append(avatarInput);
  const stats=[
    ['Member since',dateLabel(u.createdAt),CC.palette[1]],['Last login',timeAgo(u.lastLogin),CC.palette[0]],['My entries',String(myEntries),CC.palette[2]],['Assigned projects',String((u.projects||[]).length),CC.palette[3]]
  ].map(([l,v,col])=>CC.apply(h('div',{class:'ua-stat'},h('div',{class:'l'},l),h('div',{class:'v'},v)),col));
  const infoCard=h('section',{class:'ua-card'},h('div',{class:'ua-card-h'},'Personal information'),
    h('div',{class:'ua-row2'},h('label',{class:'ua-field'},'Full name',h('input',{id:'ua-p-name',value:u.name})),h('label',{class:'ua-field'},'Email',h('input',{id:'ua-p-email',type:'email',value:u.email}))),
    h('div',{class:'ua-row2'},h('label',{class:'ua-field'},'Phone',h('input',{id:'ua-p-phone',value:u.phone||''})),h('label',{class:'ua-field'},'Position',h('input',{id:'ua-p-position',value:u.position||''}))),
    h('label',{class:'ua-field'},'Department',h('input',{id:'ua-p-dept',value:u.department||''}))
  );
  const sigCanvas=h('canvas',{id:'ua-sig-canvas'}),sigPad=h('div',{class:'ua-sigpad'+(u.signature?' has-sig':''),id:'ua-sig-pad'},sigCanvas,u.signature?null:h('div',{class:'ua-hint'},'Sign here with mouse, stylus or finger'));
  const sigPreviewImg=u.signature?h('img',{src:u.signature,alt:'Signature preview'}):null;
  const sigCard=h('section',{class:'ua-card'},h('div',{class:'ua-card-h'},'Signature'),sigPad,h('div',{class:'ua-sig-actions'},iconBtn('Clear','close',()=>clearSig(),'ua-btn sm'),iconBtn('Save signature','save',()=>saveSig(),'ua-btn pri sm')),h('div',{class:'ua-sig-preview'},h('div',{class:'ua-field'},'Preview on reports'),h('div',{class:'ua-sig-line'},sigPreviewImg),h('div',{class:'role'},'Prepared by'),h('div',{class:'nm'},u.name+' · '+(u.position||role.name))));
  const pref=Object.assign({lang:'en',tz:'Asia/Manila',datefmt:'dd MMM yyyy',notify:true,email:false},load('suri_admin_profile_prefs',{}));
  const prefCard=h('section',{class:'ua-card'},h('div',{class:'ua-card-h'},'Preferences'),
    h('label',{class:'ua-field'},'Language',selectEl('ua-p-lang',[['en','English'],['fil','Filipino'],['es','Español']],pref.lang)),
    h('label',{class:'ua-field'},'Time zone',selectEl('ua-p-tz',[['Asia/Manila','Asia/Manila (GMT+8)'],['Asia/Singapore','Asia/Singapore (GMT+8)'],['UTC','UTC']],pref.tz)),
    h('label',{class:'ua-field'},'Date format',selectEl('ua-p-datefmt',[['dd MMM yyyy','14 Dec 2026'],['yyyy-MM-dd','2026-12-14'],['MM/dd/yyyy','12/14/2026']],pref.datefmt)),
    switchRow('In-app notifications','Show SURI notification center alerts',!!pref.notify,'ua-p-notify'),switchRow('Email weekly summary','Weekly digest preference',!!pref.email,'ua-p-email')
  );
  const secCard=h('section',{class:'ua-card'},h('div',{class:'ua-card-h'},'Security'),
    h('label',{class:'ua-field'},'Current password',h('input',{type:'password',id:'ua-curpass',placeholder:'••••••••'})),
    h('label',{class:'ua-field'},'New password',h('input',{type:'password',id:'ua-newpass',placeholder:'Minimum 12 characters'})),
    h('label',{class:'ua-field'},'Confirm new password',h('input',{type:'password',id:'ua-confpass',placeholder:'Repeat new password'})),
    iconBtn('Change password','shield',changePassword,'ua-btn pri'),
    h('p',{class:'ua-note',style:{marginTop:'10px'}},'Local browser interface only — this profile is not server-enforced authentication. Created '+dateLabel(u.createdAt)+' · Role: '+role.name+' · Status: '+u.status+'.')
  );
  wrap.append(phead,h('div',{class:'ua-stats'},...stats),h('div',{class:'ua-grid'},infoCard,sigCard,prefCard,secCard));
  host.replaceChildren(wrap);
  initSignaturePad(u,sigCanvas,sigPad);
  // bind pref selectors/toggles
  ['ua-p-lang','ua-p-tz','ua-p-datefmt'].forEach(id=>{const el=$('#'+id,host);if(el)el.onchange=()=>{const p=load('suri_admin_profile_prefs',{});p.lang=$('#ua-p-lang',host).value;p.tz=$('#ua-p-tz',host).value;p.datefmt=$('#ua-p-datefmt',host).value;save('suri_admin_profile_prefs',p);toastMsg('Preferences saved')}});
  const n=$('#ua-p-notify',host),e=$('#ua-p-email',host);
  if(n)n.onclick=()=>{n.classList.toggle('on');const p=load('suri_admin_profile_prefs',{});p.notify=n.classList.contains('on');save('suri_admin_profile_prefs',p)};
  if(e)e.onclick=()=>{e.classList.toggle('on');const p=load('suri_admin_profile_prefs',{});p.email=e.classList.contains('on');save('suri_admin_profile_prefs',p)};
}
function selectEl(id,opts,val){const s=h('select',{id},...opts.map(([v,l])=>h('option',{value:v},l)));s.value=val||opts[0][0];return s}
function switchRow(title,desc,on,id){const t=h('button',{type:'button',class:'ua-toggle'+(on?' on':''),id,'aria-label':title,'aria-pressed':String(on)});return h('div',{class:'ua-switch-row'},h('div',{},h('div',{class:'l'},title),h('div',{class:'d'},desc)),t)}
function saveProfile(){const u=currentUser();u.name=$('#ua-p-name').value.trim()||u.name;u.email=$('#ua-p-email').value.trim()||u.email;u.phone=$('#ua-p-phone').value.trim();u.position=$('#ua-p-position').value.trim();u.department=$('#ua-p-dept').value.trim();save(KEYS.users,users);logAction('profile.update',u.name,'Updated personal information');toastMsg('Profile saved');render()}
function changePassword(){const cur=$('#ua-curpass').value,nw=$('#ua-newpass').value,cf=$('#ua-confpass').value;if(!cur||!nw||!cf)return toastMsg('Fill all password fields');if(settings.strong&&nw.length<12)return toastMsg('Password must be at least 12 characters');if(nw!==cf)return toastMsg('Passwords do not match');logAction('profile.update',currentUser().name,'Password changed');toastMsg('Password updated (local demo)');$('#ua-curpass').value='';$('#ua-newpass').value='';$('#ua-confpass').value=''}
function resizeImageData(dataUrl,max){return new Promise(res=>{const img=new Image();img.onload=()=>{const scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));const ctx=c.getContext('2d');ctx.drawImage(img,0,0,c.width,c.height);try{res(c.toDataURL('image/jpeg',.82))}catch(e){res(dataUrl)}};img.onerror=()=>res(dataUrl);img.src=dataUrl})}
function initSignaturePad(u,canvas,pad){
  let ctx=canvas.getContext('2d'),drawing=false,last=null,hasExisting=!!u.signature;
  function setup(){const r=canvas.getBoundingClientRect();if(r.width<10)return;const dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.lineWidth=2.4;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--forest').trim()||'#e6f7fb';if(hasExisting&&u.signature){const img=new Image();img.onload=()=>ctx.drawImage(img,0,0,r.width,r.height);img.src=u.signature}}
  requestAnimationFrame(setup);window.addEventListener('resize',()=>{if(document.body.contains(canvas))setup()},{passive:true});
  const pos=e=>{const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}};
  canvas.onpointerdown=e=>{e.preventDefault();drawing=true;last=pos(e);hasExisting=false;canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{if(!drawing)return;const p=pos(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p;pad.classList.add('has-sig')};
  canvas.onpointerup=canvas.onpointercancel=()=>{drawing=false};
  function clearSig(){const r=canvas.getBoundingClientRect();ctx.clearRect(0,0,r.width,r.height);pad.classList.remove('has-sig');hasExisting=false}
  function saveSig(){const uu=currentUser();uu.signature=canvas.toDataURL('image/png');save(KEYS.users,users);logAction('profile.update',uu.name,'Updated signature');toastMsg('Signature saved');render()}
  window.__uaSig={clear:clearSig,save:saveSig};
}

function renderUsers(host){
  const wrap=h('div',{class:'ua-users'});
  const search=h('input',{type:'search',placeholder:'Search name, email, role…','aria-label':'Search users',value:userQ});
  const roleSel=h('select',{'aria-label':'Filter role'},h('option',{value:''},'All roles'),...roles.map(r=>h('option',{value:r.id},r.name)));roleSel.value=userRole;
  const statusSel=h('select',{'aria-label':'Filter status'},...[['','All status'],['active','Active'],['inactive','Inactive'],['suspended','Suspended']].map(([v,l])=>h('option',{value:v},l)));statusSel.value=userStatus;
  search.oninput=()=>{userQ=search.value;drawTable()};roleSel.onchange=()=>{userRole=roleSel.value;drawTable()};statusSel.onchange=()=>{userStatus=statusSel.value;drawTable()};
  const toolbar=h('div',{class:'ua-toolbar'},search,roleSel,statusSel,h('div',{class:'ua-spacer'}),iconBtn('Add user','plus',()=>openUserModal(null),'ua-btn pri'));
  const head=h('div',{class:'ua-panel-head'},h('div',{},h('h2',{},'User management'),h('div',{class:'ua-sub',id:'ua-users-sub'},'—')));
  const tableWrap=h('div',{class:'ua-table-wrap'});
  wrap.append(toolbar,h('section',{class:'ua-panel'},head,tableWrap));
  function drawTable(){
    let list=users.slice();
    const q=userQ.trim().toLowerCase();
    if(q)list=list.filter(u=>[u.name,u.email,u.position,u.department,roleOf(u.roleId).name].join(' ').toLowerCase().includes(q));
    if(userRole)list=list.filter(u=>u.roleId===userRole);
    if(userStatus)list=list.filter(u=>u.status===userStatus);
    $('#ua-users-sub',host).textContent=list.length+' of '+users.length+' user'+(users.length===1?'':'s');
    if(!list.length){tableWrap.replaceChildren(h('div',{class:'ua-empty'},h('strong',{},'No users match the current filter'),h('p',{},'Adjust search or filters.')));return}
    const tbody=h('tbody');
    list.forEach(u=>{const role=roleOf(u.roleId);tbody.append(h('tr',{},
      h('td',{},h('div',{class:'ua-user-cell'},h('span',{html:avatarHTML(u,36)}),h('div',{},h('div',{class:'nm'},u.name+(u.id===currentUserId?' (you)':'')),h('div',{class:'em'},u.email)))),
      h('td',{},u.position||'—'),
      h('td',{},h('span',{class:'ua-role-badge',style:{background:role.color+'22',color:role.color}},role.name)),
      h('td',{},h('span',{class:'ua-badge '+u.status},u.status)),
      h('td',{},timeAgo(u.lastLogin)),
      h('td',{style:{whiteSpace:'nowrap'}},h('button',{type:'button',class:'ua-mini',onclick:()=>openUserModal(u.id)},'Edit'),' ',h('button',{type:'button',class:'ua-mini',onclick:()=>toggleUser(u.id)},u.status==='active'?'Deactivate':'Activate'),' ',h('button',{type:'button',class:'ua-mini danger',onclick:()=>deleteUser(u.id)},'Delete'))
    ))});
    // avatarHTML uses html string; need replace span placeholder
    const table=h('table',{class:'ua-table'},h('thead',{},h('tr',{},...['User','Position','Role','Status','Last login','Actions'].map(x=>h('th',{},x)))),tbody);
    tableWrap.replaceChildren(table);
    table.querySelectorAll('.ua-user-cell > span[html]').forEach(sp=>{const tmp=document.createElement('div');tmp.innerHTML=sp.getAttribute('html');sp.replaceWith(tmp.firstElementChild)});
  }
  drawTable();
  host.replaceChildren(wrap);
}
function toggleUser(id){const u=userOf(id);if(!u)return;if(u.id===currentUserId)return toastMsg('Cannot deactivate your own account');u.status=u.status==='active'?'inactive':'active';save(KEYS.users,users);logAction('user.update',u.name,'Status changed to '+u.status);toastMsg(u.name+' is now '+u.status);render()}
function deleteUser(id){if(id===currentUserId)return toastMsg('Cannot delete your own account');const u=userOf(id);if(!u)return;if(!confirm('Delete user "'+u.name+'"? This cannot be undone.'))return;users=users.filter(x=>x.id!==id);save(KEYS.users,users);logAction('user.delete',u.name,'User deleted');toastMsg('User deleted');render()}
function openUserModal(id){
  state.editingUserId=id||null;const isEdit=!!id;
  const u=isEdit?userOf(id):{name:'',email:'',phone:'',position:'',department:'',roleId:roles[0]?.id||'',status:'active',projects:[settings.contract||'']};
  const name=h('input',{value:u.name||'','aria-label':'Full name'}),email=h('input',{type:'email',value:u.email||'','aria-label':'Email'}),phone=h('input',{value:u.phone||'','aria-label':'Phone'}),position=h('input',{value:u.position||'','aria-label':'Position'}),dept=h('input',{value:u.department||'','aria-label':'Department'});
  const roleSel=h('select',{'aria-label':'Role'},...roles.map(r=>h('option',{value:r.id},r.name)));roleSel.value=u.roleId||roles[0]?.id;
  const statusSel=h('select',{'aria-label':'Status'},...['active','inactive','suspended'].map(s=>h('option',{value:s},s)));statusSel.value=u.status||'active';
  const projects=h('input',{value:(u.projects||[]).join(', '),'aria-label':'Assigned projects'});
  const body=h('div',{class:'ua-modal-form'},h('div',{class:'ua-row2'},h('label',{class:'ua-field'},'Full name *',name),h('label',{class:'ua-field'},'Email *',email)),h('div',{class:'ua-row2'},h('label',{class:'ua-field'},'Phone',phone),h('label',{class:'ua-field'},'Position',position)),h('div',{class:'ua-row2'},h('label',{class:'ua-field'},'Department',dept),h('label',{class:'ua-field'},'Role *',roleSel)),h('div',{class:'ua-row2'},h('label',{class:'ua-field'},'Status',statusSel),h('label',{class:'ua-field'},'Assigned projects',projects)));
  let m;m=modal({title:isEdit?'Edit user':'Add user',size:'wide',body,footer:[h('button',{type:'button',class:'btn',onclick:()=>m.close()},'Cancel'),h('button',{type:'button',class:'btn primary',onclick:()=>{
    const data={name:name.value.trim(),email:email.value.trim(),phone:phone.value.trim(),position:position.value.trim(),department:dept.value.trim(),roleId:roleSel.value,status:statusSel.value,projects:projects.value.split(',').map(s=>s.trim()).filter(Boolean)};
    if(!data.name||!data.email)return toastMsg('Name and email are required');
    if(state.editingUserId){const target=userOf(state.editingUserId);Object.assign(target,data);logAction('user.update',target.name,'User details updated');toastMsg('User updated')}
    else{const nu=Object.assign({id:'u-'+Date.now(),avatar:null,signature:null,createdAt:todayISO(),lastLogin:new Date().toISOString()},data);users.push(nu);logAction('user.create',nu.name,'New user created');toastMsg('User created')}
    save(KEYS.users,users);m.close();render();
  }},'Save user')]});
}

function renderRoles(host){
  const grid=h('div',{class:'ua-role-grid'});
  roles.forEach(r=>{const count=users.filter(u=>u.roleId===r.id).length;const chips=MODULES.map(m=>{const p=r.perms?.[m]||{};const acts=ACTIONS.filter(a=>p[a]);if(!acts.length)return null;return h('span',{class:'ua-perm-chip'},m+(acts.length===1&&acts[0]==='view'?'':':'+acts.join(',')))}).filter(Boolean);
    grid.append(h('div',{class:'ua-role-card',style:{'--role-color':r.color}},h('h3',{},r.name),h('div',{class:'users'},count+' user'+(count===1?'':'s')),h('div',{class:'ua-perm-summary'},...(chips.length?chips:[h('span',{class:'ua-perm-chip'},'No permissions')])),h('div',{class:'actions'},h('button',{type:'button',class:'ua-mini',onclick:()=>openRoleModal(r.id)},'Edit permissions'))));
  });
  const toolbar=h('div',{class:'ua-toolbar'},h('div',{class:'ua-spacer'}),iconBtn('Add role','plus',()=>openRoleModal(null),'ua-btn pri'));
  host.replaceChildren(toolbar,h('section',{class:'ua-panel'},h('div',{class:'ua-panel-head'},h('div',{},h('h2',{},'Roles & permissions'),h('div',{class:'ua-sub'},'Define what each role can view, create, edit, delete and export.'))),grid));
}
function openRoleModal(id){
  state.editingRoleId=id||null;const isEdit=!!id;const r=isEdit?roles.find(x=>x.id===id):{name:'',color:'#2563eb',perms:emptyPerms()};
  const name=h('input',{value:r.name,'aria-label':'Role name'});const color=h('select',{'aria-label':'Role color'},...[['#dc2626','Red — Admin'],['#7c3aed','Violet — Manager'],['#2563eb','Blue — Officer'],['#0891b2','Teal — Supervisor'],['#16a34a','Green — Staff'],['#64748b','Gray — Viewer']].map(([v,l])=>h('option',{value:v},l)));color.value=r.color;
  const matrixBody=h('tbody');const boxes=[];
  MODULES.forEach(m=>{const tr=h('tr',{},h('td',{},m));ACTIONS.forEach(a=>{const cb=h('input',{type:'checkbox','aria-label':m+' '+a});cb.checked=!!(r.perms?.[m]?.[a]);boxes.push({m,a,cb});tr.append(h('td',{},cb))});matrixBody.append(tr)});
  const matrix=h('div',{style:{overflowX:'auto'}},h('table',{class:'ua-perm-matrix'},h('thead',{},h('tr',{},h('th',{},'Module'),...ACTIONS.map(a=>h('th',{},a)))),matrixBody));
  const body=h('div',{class:'ua-modal-form'},h('div',{class:'ua-row2'},h('label',{class:'ua-field'},'Role name *',name),h('label',{class:'ua-field'},'Color',color)),h('div',{class:'ua-field'},'Permissions matrix',matrix));
  let m;const footer=[];
  if(isEdit)footer.push(h('button',{type:'button',class:'btn',style:{marginRight:'auto',color:'#a32d2d'},onclick:()=>{
    const count=users.filter(u=>u.roleId===id).length;if(count>0)return toastMsg('Cannot delete — '+count+' user(s) assigned to this role');if(!confirm('Delete role "'+r.name+'"?'))return;roles=roles.filter(x=>x.id!==id);save(KEYS.roles,roles);logAction('role.delete',r.name,'Role deleted');m.close();render();
  }},'Delete role'));
  footer.push(h('button',{type:'button',class:'btn',onclick:()=>m.close()},'Cancel'));footer.push(h('button',{type:'button',class:'btn primary',onclick:()=>{
    const nm=name.value.trim();if(!nm)return toastMsg('Role name is required');const perms=emptyPerms();boxes.forEach(({m:mod,a,cb})=>perms[mod][a]=cb.checked);
    if(state.editingRoleId){const target=roles.find(x=>x.id===state.editingRoleId);target.name=nm;target.color=color.value;target.perms=perms;logAction('role.update',nm,'Role permissions updated');toastMsg('Role updated')}
    else{roles.push({id:'r-'+Date.now(),name:nm,color:color.value,perms});logAction('role.create',nm,'New role created');toastMsg('Role created')}
    save(KEYS.roles,roles);m.close();render();
  }},'Save role'));
  m=modal({title:isEdit?'Edit role':'Add role',size:'wide',body,footer});
}

function renderSettings(host){
  const org=h('div',{class:'ua-card'},h('div',{class:'ua-card-h'},'Organization'),
    h('label',{class:'ua-field'},'Company name',h('input',{id:'ua-s-company',value:settings.company||''})),
    h('label',{class:'ua-field'},'Contract number',h('input',{id:'ua-s-contract',value:settings.contract||''})),
    h('label',{class:'ua-field'},'Client',h('input',{id:'ua-s-client',value:settings.client||''})),
    h('label',{class:'ua-field'},'Report prefix',h('input',{id:'ua-s-prefix',value:settings.prefix||''})),
    iconBtn('Save organization','save',()=>{['company','contract','client','prefix'].forEach(k=>settings[k]=$('#ua-s-'+k).value.trim());save(KEYS.settings,settings);logAction('settings.update','Organization','Organization settings updated');toastMsg('Settings saved')},'ua-btn pri')
  );
  const pref=h('div',{class:'ua-card'},h('div',{class:'ua-card-h'},'Preferences'),
    ...[['autosave','Auto-save form entries','Save every change without clicking Save'],['notify','In-app notifications','Show SURI notifications and toasts'],['email','Email weekly digest','Send weekly summary to admins'],['strong','Require strong passwords','Minimum 12 characters with symbols']].map(([k,t,d])=>switchRow(t,d,!!settings[k],'ua-t-'+k))
  );
  pref.querySelectorAll('.ua-toggle').forEach(btn=>{btn.onclick=()=>{const k=btn.id.replace('ua-t-','');settings[k]=!settings[k];btn.classList.toggle('on',settings[k]);btn.setAttribute('aria-pressed',String(settings[k]));save(KEYS.settings,settings)}});
  const data=h('div',{class:'ua-card',style:{gridColumn:'1/-1'}},h('div',{class:'ua-card-h'},'Data management'),
    h('div',{class:'ua-row2'},h('div',{},h('p',{class:'ua-note',style:{marginBottom:'10px'}},'Export all users, roles, settings and audit log as a JSON backup file.'),iconBtn('Export backup','download',()=>{const payload={exportedAt:new Date().toISOString(),users,roles,settings,audit};suriMasterDownload('suri-admin-backup-'+todayISO()+'.json',new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));toastMsg('Backup exported')})),h('div',{},h('p',{class:'ua-note',style:{marginBottom:'10px'}},'Danger zone — permanently delete local admin profile data in this browser. Existing SURI records are not deleted.'),iconBtn('Clear local admin data','trash',()=>{if(!confirm('Delete ALL local users, roles, settings and audit log? This cannot be undone.'))return;Object.values(KEYS).forEach(k=>localStorage.removeItem(k));users=cloneDefault(DEFAULT_USERS);roles=cloneDefault(DEFAULT_ROLES);audit=[];settings=Object.assign({},DEFAULT_SETTINGS);currentUserId=users[0].id;save(KEYS.users,users);save(KEYS.roles,roles);save(KEYS.settings,settings);toastMsg('Local admin data reset');render()},'ua-btn danger')))
  );
  host.replaceChildren(h('div',{class:'ua-grid'},org,pref,data));
}
function cloneDefault(v){return JSON.parse(JSON.stringify(v))}

function renderAudit(host){
  const userSel=h('select',{'aria-label':'Filter audit user'},h('option',{value:''},'All users'),...users.map(u=>h('option',{value:u.id},u.name)));
  const actionSel=h('select',{'aria-label':'Filter audit action'},h('option',{value:''},'All actions'),...['user.create','user.update','user.delete','role.create','role.update','role.delete','profile.update','settings.update'].map(a=>h('option',{value:a},a)));
  const listHost=h('div',{class:'ua-audit-list'});
  function draw(){
    let list=audit.slice();if(userSel.value)list=list.filter(a=>a.userId===userSel.value);if(actionSel.value)list=list.filter(a=>a.action===actionSel.value);
    if(!list.length){listHost.replaceChildren(h('div',{class:'ua-empty'},h('strong',{},'No audit events match the filter'),h('p',{},'Actions performed in User Profile & Admin will appear here.')));return}
    listHost.replaceChildren(...list.map(a=>{const u=userOf(a.userId)||{name:'System'};const verb=a.action.split('.').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ');return h('div',{class:'ua-audit-item'},h('span',{html:avatarHTML(u,32)}),h('div',{class:'body'},h('div',{class:'a'},h('b',{},u.name),' — '+verb+(a.target?': '+a.target:'')),h('div',{class:'m'},a.detail||'')),h('div',{class:'time'},timeAgo(a.time)))}));
    listHost.querySelectorAll('.ua-audit-item > span[html]').forEach(sp=>{const tmp=document.createElement('div');tmp.innerHTML=sp.getAttribute('html');sp.replaceWith(tmp.firstElementChild)});
  }
  userSel.onchange=draw;actionSel.onchange=draw;draw();
  const toolbar=h('div',{class:'ua-toolbar'},userSel,actionSel,h('div',{class:'ua-spacer'}),iconBtn('Export audit CSV','download',()=>{if(!audit.length)return toastMsg('No audit events');const header=['Time','User','Action','Target','Detail'];const rows=audit.map(a=>[a.time,(userOf(a.userId)||{name:'System'}).name,a.action,a.target,a.detail]);const csv=[header,...rows].map(r=>r.map(v=>{const s=String(v??'');return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}).join(',')).join('\n');suriMasterDownload('suri-audit-log.csv',new Blob([csv],{type:'text/csv;charset=utf-8'}));toastMsg('Audit log exported')}));
  host.replaceChildren(toolbar,h('section',{class:'ua-panel'},h('div',{class:'ua-panel-head'},h('div',{},h('h2',{},'Audit log'),h('div',{class:'ua-sub'},audit.length+' event'+(audit.length===1?'':'s')+' · local browser activity'))),listHost));
}

function renderAdmin(host){
  const subbar=h('div',{class:'ua-subtabs'});
  const subhost=h('div',{class:'ua-subhost'});
  ['users','roles','settings','audit'].forEach(([key,label,ico])=>{});
  const subs=[['users','users','Users'],['roles','shield','Roles & Permissions'],['settings','settings','Settings'],['audit','checklist','Audit Log']];
  function drawSubs(){subbar.replaceChildren(...subs.map(([k,ico,l])=>h('button',{type:'button',class:'ua-subtab'+(sub===k?' on':''),onclick:()=>{sub=k;drawSubs();drawSub()}},suriSidebarIcon(ico),h('span',{},l))));}
  function drawSub(){if(sub==='users')renderUsers(subhost);else if(sub==='roles')renderRoles(subhost);else if(sub==='settings')renderSettings(subhost);else renderAudit(subhost)}
  drawSubs();drawSub();host.replaceChildren(subbar,subhost);
}

let rootHost=null;
function render(){
  if(!rootHost||!rootHost.isConnected)return;
  const u=currentUser();
  if(!u)return;
  const wrap=h('div',{class:'ua-root'});
  const switchSel=h('select',{'aria-label':'Viewing as user'},...users.filter(x=>x.status==='active').map(x=>h('option',{value:x.id},x.name+' · '+roleOf(x.roleId).name)));switchSel.value=currentUserId;
  switchSel.onchange=()=>{currentUserId=switchSel.value;save(KEYS.current,currentUserId);const cu=currentUser();cu.lastLogin=new Date().toISOString();save(KEYS.users,users);toastMsg('Now viewing as '+cu.name);render()};
  const hero=h('header',{class:'ua-hero'},h('div',{},h('small',{class:'ua-eyebrow'},'SURI · Administration'),h('h1',{},'User Profile & Admin'),h('p',{},'Manage your SURI profile, signature, preferences, users, roles, organization settings and local audit log.')),h('label',{class:'ua-switch'},h('span',{},'Viewing as'),switchSel));
  const tabs=h('div',{class:'ua-tabs'},h('button',{type:'button',class:'ua-tab'+(tab==='profile'?' on':''),onclick:()=>{tab='profile';render()}},suriSidebarIcon('users'),h('span',{},'Profile')),h('button',{type:'button',class:'ua-tab'+(tab==='admin'?' on':''),onclick:()=>{tab='admin';render()}},suriSidebarIcon('settings'),h('span',{},'Admin')));
  const host=h('div',{class:'ua-host'});
  wrap.append(hero,tabs,host);
  rootHost.replaceChildren(wrap);
  if(tab==='profile')renderProfile(host);else renderAdmin(host);
}

function renderRoute(root){
  rootHost=root;
  root.classList.add('ua-route');
  const host=h('div',{class:'ua-root'});
  root.replaceChildren(host);rootHost=host;
  render();
}

if(!audit.length){audit.unshift({id:'a-init1',action:'user.create',target:'Maria Santos',detail:'Initial admin account',userId:users[0]?.id||'u-1',time:new Date().toISOString()});save(KEYS.audit,audit)}
window.s36Routes[ROUTE]=renderRoute;
NAV_LABEL[ROUTE]='User Profile & Admin';
(function addNav(){
  const g=NAV.find(x=>x.g==='System')||NAV.find(x=>x.g==='Administration')||NAV[NAV.length-1];
  if(g&&!g.items.some(i=>i.id===ROUTE))g.items.splice(Math.max(0,g.items.length-1),0,{id:ROUTE,l:'User Profile & Admin'});
})();
window.SuriAdmin={render:renderRoute,users:()=>users,roles:()=>roles,audit:()=>audit,settings:()=>settings};
})();
