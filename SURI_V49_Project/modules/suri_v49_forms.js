/* SURI V49 — Master Forms Library, Universal Form Engine, Document Numbering, Evidence Manager, LOTO Studio */
(()=>{
'use strict';
const CAT=window.SURI_V49_CATALOG||{forms:[]},FORMS=CAT.forms||[];
const R=window.s36Routes,CC=window.SuriColor;
const KIND='suri-v49-form-v1',ROUTE='suri-v49-forms',LOTO_ROUTE='suri-loto',LOTO_KIND='suri-v49-loto-v1';
const PREF='suri.v49.prefs.v1',PREF_NS='suri.v49.numbering.v1',DRAFT_KEY='suri.v49.draft.v1';
const STATUS=['Draft','For Review','Returned for Revision','For Approval','Approved','Issued','Superseded','Archived'];
const DEPT_CODE={'QA/QC':'QC','Project Management':'PM','Operations Management':'OPS','Production & Manufacturing':'PRD','Procurement & Purchasing':'PUR','Warehouse & Inventory':'WH','Security & Guard Management':'SEC','Audit, ISO & IMS':'AUD','Safety Management & Safety Engineering':'HSE','Human Resources & Administration':'HR','Finance & Accounting':'FIN','Maintenance & Engineering':'MNT','Logistics & Fleet Management':'LOG','Environmental Management':'ENV','Occupational Health & Clinic':'OCH','Document Control':'DOC','Legal, Human Rights & Labor Compliance':'LEG','IT & Information Security':'IT','Sales & Customer Relations':'SLS','Facilities Management':'FAC','Executive Management':'EXE','Training & Competency Management':'TRN','Emergency Management':'EMR','Contractor & Subcontractor Management':'CON','Asset Management':'AST'};
const deptCode=d=>DEPT_CODE[d]||String(d||'GEN').replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase()||'GEN';
const now=()=>new Date().toISOString(),today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const txt=x=>String(x??''),clone=x=>structuredClone(x);
const cleanCode=s=>txt(s).toUpperCase().replace(/[^A-Z0-9]+/g,'').slice(0,8)||'GEN';
function loadPrefs(){try{const p=JSON.parse(localStorage.getItem(PREF)||'{}');return {favorites:Array.isArray(p.favorites)?p.favorites:[],recent:Array.isArray(p.recent)?p.recent:[],view:p.view||'departments',density:p.density||'comfortable'}}catch(e){return {favorites:[],recent:[],view:'departments',density:'comfortable'}}}
function savePrefs(p){try{localStorage.setItem(PREF,JSON.stringify(p))}catch(e){}}
function loadNumCfg(){try{return {mode:'full',custom:'',sequences:{},...(JSON.parse(localStorage.getItem(PREF_NS)||'{}'))}}catch(e){return {mode:'full',custom:'',sequences:{}}}}
function saveNumCfg(c){try{localStorage.setItem(PREF_NS,JSON.stringify(c))}catch(e){}}
function yearNow(){return new Date().getFullYear()}
function makeDocNumber(form,meta={},cfg=loadNumCfg()){
  const year=yearNow(),cfmt=cfg.mode||'full';
  const company=cleanCode(meta.companyCode||meta.company||'CO'),project=cleanCode(meta.projectCode||meta.project||'001'),dept=deptCode(form.department),ftype=form.formType||form.code.split('-')[0];
  let template=cfmt==='simplified'?'SURI-[DEPT]-[FORM TYPE]-[YEAR]-[SEQUENCE]':cfmt==='custom'&&cfg.custom?cfg.custom:'SURI-[COMPANY]-[PROJECT]-[DEPT]-[FORM TYPE]-[YEAR]-[SEQUENCE]';
  const seqKey=[company,project,dept,ftype,year].join('|'),next=(cfg.sequences[seqKey]||0)+1;
  return {key:seqKey,seq:next,number:template.replace(/\[COMPANY\]/g,company).replace(/\[PROJECT\]/g,project).replace(/\[DEPARTMENT\]|\[DEPT\]/g,dept).replace(/\[FORM TYPE\]/g,ftype).replace(/\[YEAR\]/g,year).replace(/\[SEQUENCE\]/g,String(next).padStart(4,'0'))};
}
function commitDocNumber(key,seq){const cfg=loadNumCfg();cfg.sequences[key]=Math.max(cfg.sequences[key]||0,seq);saveNumCfg(cfg)}
const CSS_LINK=h('link',{rel:'stylesheet',href:'#suri-v49-css'});
const ic=(name,size=18)=>suriSidebarIcon(name)||SVG('M4 5h16v14H4z',size);
const btn=(label,fn,primary=false,title=label,cls='')=>h('button',{type:'button',class:'btn '+(primary?'primary ':'')+cls,title,onclick:fn},h('span',{},label));
function fieldControl(f,value,onChange){
  const v=txt(value);let el;
  if(f.type==='select'){el=h('select',{'aria-label':f.label},...f.options.map(o=>h('option',{value:o},o)));el.value=v||f.options[0]||''}
  else if(f.type==='textarea'){el=h('textarea',{'aria-label':f.label,rows:3},v)}
  else if(f.type==='checkbox'){el=h('input',{type:'checkbox','aria-label':f.label});el.checked=!!value}
  else{el=h('input',{type:f.type==='number'?'number':f.type==='date'?'date':f.type==='time'?'time':'text','aria-label':f.label,value:v});if(f.type==='number')el.step='any'}
  if(f.type==='checkbox')el.onchange=()=>onChange(el.checked);else{el.oninput=()=>onChange(el.value);el.onchange=()=>onChange(el.value)}
  return el;
}
function formById(code){return FORMS.find(f=>f.code===code)}
function formSearchIndex(){return FORMS.map(f=>({f,text:[f.code,f.title,f.department,f.category].join(' ').toLowerCase()}))}
let SEARCH_INDEX=null;const searchIndex=()=>SEARCH_INDEX||(SEARCH_INDEX=formSearchIndex());
function statusBadge(s){const tone=CC.statusTone(s||'Draft');return CC.apply(h('span',{class:'v49-chip v49-status'},s||'Draft'),CC.tones[tone])}
function deptChip(d){return CC.apply(h('span',{class:'v49-chip'},d),CC.dept(d))}
function catChip(c){return CC.apply(h('span',{class:'v49-chip'},c),CC.categoryColor(c))}
function optionsFor(field){return field.options&&field.options.length?field.options:[]}

/* ---------- Universal Form Editor ---------- */
function openEditor(form,existing,refresh,preset={},wizardMeta={}){
  const isExisting=!!existing;
  const state={
    values:existing?.values?clone(existing.values):{},
    rows:existing?.rows?clone(existing.rows):(form.tables||[]).map(()=>[[]]),
    tableCols:existing?.tableCols?clone(existing.tableCols):(form.tables||[]).map(t=>clone(t.cols)),
    attachments:existing?.attachments?clone(existing.attachments):[],
    signatures:existing?.signatures?clone(existing.signatures):{prepared:'',reviewed:'',approved:''},
    meta:existing?.meta?clone(existing.meta):{},
    status:existing?.status||'Draft',
    revision:existing?.revision||'00',
    history:existing?.history?clone(existing.history):[]
  };
  const draft=loadDraft();
  const useDraft=draft&&draft.formCode===form.code&&!existing;
  if(useDraft){try{state.values={...draft.values};state.rows=draft.rows;state.tableCols=draft.tableCols;state.attachments=draft.attachments||[];if(draft.signatures)state.signatures=draft.signatures;toast('Recovered autosaved draft','ok')}catch(e){}}
  const commonDefs=[
    {key:'Document number',label:'Document number',type:'text',required:true},
    {key:'Revision',label:'Revision',type:'text'},{key:'Previous revision',label:'Previous revision',type:'text'},
    {key:'Date prepared',label:'Date prepared',type:'date',required:true},{key:'Effective date',label:'Effective date',type:'date'},
    {key:'Review date',label:'Review date',type:'date'},{key:'Expiration date',label:'Expiration date',type:'date'},
    {key:'Company',label:'Company'},{key:'Company code',label:'Company code'},{key:'Project',label:'Project'},{key:'Project code',label:'Project code'},
    {key:'Department',label:'Department'},{key:'Document owner',label:'Document owner'},
    {key:'Classification',label:'Classification',type:'select',options:['Internal','Confidential','Restricted','Public']},
    {key:'Status',label:'Status',type:'select',options:STATUS},
    {key:'Prepared by',label:'Prepared by'},{key:'Reviewed by',label:'Reviewed by'},{key:'Verified by',label:'Verified by'},
    {key:'Approved by',label:'Approved by'},{key:'Acknowledged by',label:'Acknowledged by'},
    {key:'Distribution list',label:'Distribution list'},{key:'Page number',label:'Page number'},{key:'Total pages',label:'Total pages'}
  ];
  // defaults
  if(!state.values['Department'])state.values['Department']=preset.Department||form.department;
  if(!state.values['Status'])state.values['Status']=state.status;
  if(!state.values['Date prepared'])state.values['Date prepared']=preset['Date prepared']||today();
  if(!state.values['Revision'])state.values['Revision']='00';
  if(!state.values['Classification'])state.values['Classification']='Internal';
  if(!state.values['Total pages'])state.values['Total pages']='1';
  if(!state.values['Page number'])state.values['Page number']='1';
  if(preset.Company&&!state.values.Company)state.values.Company=preset.Company;
  if(preset['Company code']&&!state.values['Company code'])state.values['Company code']=preset['Company code'];
  if(preset.Project&&!state.values.Project)state.values.Project=preset.Project;
  if(preset['Project code']&&!state.values['Project code'])state.values['Project code']=preset['Project code'];
  if(!state.values['Document number']){const dn=makeDocNumber(form,{companyCode:state.values['Company code']||state.values.Company,projectCode:state.values['Project code']||state.values.Project});state.values['Document number']=dn.number;state._docKey=dn.key;state._docSeq=dn.seq}
  let undo=[],redo=[];let busy=false;let autoTimer=null;let fieldsDirty=false;
  const wrap=h('div',{class:'v49-editor'});
  const banner=h('div',{class:'v49-banner'});const undoHost=h('div',{class:'v49-undo'});const statusNote=h('p',{class:'v49-autosave',role:'status'});
  const fieldsHost=h('div',{class:'v49-form-fields'});const sectionsHost=h('div',{class:'v49-form-sections'});const tablesHost=h('div',{class:'v49-form-tables'});const attachHost=h('div',{class:'v49-attachments'});
  const snapshot=()=>JSON.stringify({values:state.values,rows:state.rows,tableCols:state.tableCols,attachments:state.attachments,signatures:state.signatures,status:state.status,revision:state.revision});
  function pushSnapshot(){undo.push(snapshot());if(undo.length>40)undo.shift();redo=[];fieldsDirty=true;queueDraft()}
  function restore(js){const o=JSON.parse(js);state.values=o.values;state.rows=o.rows;state.tableCols=o.tableCols;state.attachments=o.attachments;state.signatures=o.signatures||{prepared:'',reviewed:'',approved:''};state.status=o.status;state.revision=o.revision;fieldsDirty=true;drawAll()}
  function loadDraft(){try{const d=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');return d&&d.savedAt?d:null}catch(e){return null}}
  function saveDraftNow(){if(existing)return;try{localStorage.setItem(DRAFT_KEY,JSON.stringify({formCode:form.code,values:state.values,rows:state.rows,tableCols:state.tableCols,attachments:state.attachments,signatures:state.signatures,savedAt:now()}))}catch(e){}}
  function queueDraft(){if(existing)return;clearTimeout(autoTimer);autoTimer=setTimeout(()=>{saveDraftNow();statusNote.textContent='Draft autosaved '+new Date().toLocaleTimeString()},700)}
  function markDirty(){fieldsDirty=true;queueDraft()}
  function setValue(k,v){state.values[k]=v;markDirty()}
  function drawBanner(){
    const docNo=state.values['Document number']||'—';
    banner.replaceChildren(deptChip(form.department),catChip(form.category),h('span',{class:'v49-chip'},form.code),h('strong',{},form.title),h('span',{class:'v49-docno'},docNo),statusBadge(state.values.Status||state.status));
  }
  function drawUndo(){
    const u=btn('Undo',()=>{if(!undo.length)return;redo.push(snapshot());restore(undo.pop());statusNote.textContent='Undo applied'},false,'Undo');
    const r=btn('Redo',()=>{if(!redo.length)return;undo.push(snapshot());restore(redo.pop());statusNote.textContent='Redo applied'},false,'Redo');
    u.disabled=!undo.length;r.disabled=!redo.length;
    undoHost.replaceChildren(u,r,btn('Save draft',()=>{saveRecord(true)},true,'Save as draft'));
  }
  function drawCommon(){
    fieldsHost.replaceChildren(...commonDefs.map(def=>{
      const el=fieldControl(def,state.values[def.key],v=>{setValue(def.key,v);if(def.key==='Document number'||def.key==='Revision'||def.key==='Status'){state.status=def.key==='Status'?v:state.status;drawBanner()}});
      return h('label',{class:'v49-field'+(def.type==='textarea'?' wide':'')},h('span',{},def.label+(def.required?' *':'')),el);
    }));
  }
  function fieldRow(def){
    const el=fieldControl(def,state.values[def.key],v=>setValue(def.key,v));
    return h('label',{class:'v49-field'+(def.type==='textarea'?' wide':'')},h('span',{},def.label+(def.required?' *':'')),el);
  }
  function drawSections(){
    const blocks=[];
    if((form.fields||[]).length){
      const grid=h('div',{class:'v49-grid-fields'});
      (form.fields||[]).forEach(def=>grid.append(fieldRow(def)));
      blocks.push(h('section',{class:'v49-section'},h('h3',{},'Form information'),grid));
    }
    for(const sec of form.sections||[]){
      const grid=h('div',{class:'v49-grid-fields'});
      (sec.fields||[]).forEach(def=>grid.append(fieldRow(def)));
      blocks.push(h('section',{class:'v49-section'},h('h3',{},sec.title),grid));
    }
    sectionsHost.replaceChildren(...blocks);
  }
  function drawTables(){
    const blocks=[];
    (form.tables||[]).forEach((t,ti)=>{
      const cols=state.tableCols[ti]||t.cols;const rows=state.rows[ti]||[];
      const tbody=h('tbody');
      function drawRows(){
        tbody.replaceChildren(...rows.map((row,ri)=>h('tr',{},
          ...cols.map((c,ci)=>{const el=fieldControl(c,row[ci],v=>{row[ci]=v;markDirty()});el.classList.add('v49-cell-input');return h('td',{},el)}),
          h('td',{class:'v49-row-actions'},h('button',{type:'button',class:'v49-icon-btn',title:'Move row up','aria-label':'Move row up',onclick:()=>{pushSnapshot();if(ri>0){[rows[ri-1],rows[ri]]=[rows[ri],rows[ri-1]];drawAll()}}},'↑'),h('button',{type:'button',class:'v49-icon-btn',title:'Move row down','aria-label':'Move row down',onclick:()=>{pushSnapshot();if(ri<rows.length-1){[rows[ri+1],rows[ri]]=[rows[ri],rows[ri+1]];drawAll()}}},'↓'),h('button',{type:'button',class:'v49-icon-btn',title:'Duplicate row','aria-label':'Duplicate row',onclick:()=>{pushSnapshot();rows.splice(ri+1,0,row.slice());drawAll()}},'⧉'),h('button',{type:'button',class:'v49-icon-btn danger',title:'Delete row','aria-label':'Delete row',onclick:()=>{pushSnapshot();rows.splice(ri,1);drawAll()}},'×'))
        )));
        if(!rows.length)tbody.append(h('tr',{},h('td',{colspan:cols.length+1,class:'v49-no-rows'},'No rows yet. Click Add row.')));
      }
      drawRows();
      const head=h('tr',{},...cols.map((c,ci)=>h('th',{},h('span',{},c.label),cols.length>2?h('button',{type:'button',class:'v49-col-del',title:'Remove column','aria-label':'Remove column '+c.label,onclick:()=>{if(!confirm('Remove column "'+c.label+'" and its values from this record?'))return;pushSnapshot();cols.splice(ci,1);rows.forEach(r=>r.splice(ci,1));drawAll()}},'×'):null)),h('th',{},'Actions'));
      blocks.push(h('section',{class:'v49-section v49-table-section'},h('h3',{},t.title),h('div',{class:'v49-table-scroll'},h('table',{class:'v49-edit-table'},h('thead',{},head),tbody)),h('div',{class:'v49-table-tools'},btn('Add row',()=>{pushSnapshot();rows.push([]);drawAll()},false,'Add row','primary'),btn('Add column',()=>{const name=prompt('New column label:');if(!name||!name.trim())return;pushSnapshot();cols.push({key:'custom_'+Date.now(),label:name.trim(),type:'text',options:[]});rows.forEach(r=>r.push(''));drawAll()}),btn('Duplicate table rows',()=>{pushSnapshot();const copy=rows.filter(r=>r.some(x=>txt(x).trim()));rows.push(...copy.map(r=>r.slice()));drawAll()})))); 
    });
    tablesHost.replaceChildren(...blocks);
  }
  function drawAttachments(){
    const addInput=h('input',{type:'file',multiple:true,accept:'image/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,application/pdf',hidden:true});
    addInput.onchange=async()=>{
      for(const f of [...addInput.files]){
        if(f.size>8*1024*1024){toast('File exceeds 8 MB: '+f.name,'warn');continue}
        pushSnapshot();
        try{
          let data=null,mime=f.type||'application/octet-stream',size=f.size,kind=/^image\//.test(mime)?'image':'file';
          if(kind==='image'&&/^image\/(png|jpeg|webp|gif|bmp)$/i.test(mime)){
            data=await compressImage(f);
          }else data=await readData(f);
          state.attachments.push({id:uid(),name:f.name,mime,size,kind,data,caption:'',addedAt:now()});
        }catch(e){toast('Attachment failed: '+f.message,'crit')}
      }
      addInput.value='';drawAll();
    };
    const items=state.attachments.map((a,i)=>{
      const caption=h('input',{type:'text',class:'v49-caption',placeholder:'Caption / description',value:a.caption||'',oninput:()=>{a.caption=caption.value;markDirty()}});
      const preview=()=>openAttachmentPreview(a,()=>drawAll());
      return h('article',{class:'v49-attachment'},a.kind==='image'?h('img',{src:a.data,alt:a.name,onclick:preview}):h('div',{class:'v49-file-icon'},ic('document')),h('div',{class:'v49-attach-main'},h('strong',{},a.name),h('small',{},(a.mime||'file')+' · '+Math.max(1,Math.round(a.size/1024))+' KB'),caption,h('div',{class:'v49-attach-actions'},btn('Preview',preview),a.kind==='image'?btn('Annotate',()=>{window.__v49CurrentSink=(copy)=>{pushSnapshot();state.attachments.push(copy);drawAll()};openAnnotator(a,()=>drawAll())}):null,btn('Remove',()=>{if(confirm('Remove attachment '+a.name+'?')){pushSnapshot();state.attachments.splice(i,1);drawAll()}}))));
    });
    attachHost.replaceChildren(h('div',{class:'v49-attach-head'},h('h3',{},'Photo, logo and evidence manager'),btn('Upload evidence / photo',()=>addInput.click(),true),addInput),h('p',{class:'v49-hint'},'Multiple images and supporting files. Images up to 8 MB are compressed for storage; original document evidence is preserved as data in this local record.'),...(items.length?[h('div',{class:'v49-attach-grid'},...items)]:[h('p',{class:'v49-empty-small'},'No evidence attached yet.')]));
  }
  const sigHost=h('section',{class:'v49-section v49-sig-section'});
  function drawSignatures(){
    if(!state.signatures)state.signatures={prepared:'',reviewed:'',approved:''};
    const pads=[['prepared','Prepared by'],['reviewed','Reviewed by'],['approved','Approved by']];
    const cards=pads.map(([key,label])=>{
      const canvas=h('canvas',{class:'v49-sig-canvas',width:'520',height:'150','aria-label':label+' signature pad'});
      const pad=h('div',{class:'v49-sig-pad'},canvas,state.signatures[key]?null:h('span',{class:'v49-sig-hint'},'Sign here'));
      const clear=btn('Clear',()=>{const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);state.signatures[key]='';pad.querySelector('.v49-sig-hint')?.remove();markDirty()});
      function imageToCanvas(){
        const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);
        if(!state.signatures[key])return;
        const img=new Image();img.onload=()=>{const scale=Math.min(canvas.width/img.width,canvas.height/img.height);const w=img.width*scale,h=img.height*scale;c.drawImage(img,(canvas.width-w)/2,(canvas.height-h)/2,w,h)};img.src=state.signatures[key];
      }
      imageToCanvas();
      let drawing=false,last=null;
      const pos=e=>{const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}};
      canvas.onpointerdown=e=>{e.preventDefault();drawing=true;last=pos(e);canvas.setPointerCapture(e.pointerId)};
      canvas.onpointermove=e=>{if(!drawing)return;const p=pos(e),c=canvas.getContext('2d');c.lineWidth=3;c.lineCap='round';c.lineJoin='round';c.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--forest').trim()||'#18392e';c.beginPath();c.moveTo(last.x,last.y);c.lineTo(p.x,p.y);c.stroke();last=p;pad.querySelector('.v49-sig-hint')?.remove()};
      const finish=()=>{if(!drawing)return;drawing=false;state.signatures[key]=canvas.toDataURL('image/png');markDirty()};
      canvas.onpointerup=finish;canvas.onpointercancel=finish;
      return h('div',{class:'v49-sig-card'},h('strong',{},label),pad,h('div',{class:'v49-sig-actions'},clear,btn('Use typed name',()=>{const nm=state.values[key==='prepared'?'Prepared by':key==='reviewed'?'Reviewed by':'Approved by'];if(!nm)return toast('Enter '+label+' name first','warn');const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);c.font='italic 48px Georgia, serif';c.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--forest').trim()||'#18392e';c.textBaseline='middle';c.fillText(nm,22,canvas.height/2+4);pad.querySelector('.v49-sig-hint')?.remove();state.signatures[key]=canvas.toDataURL('image/png');markDirty()})));
    });
    sigHost.replaceChildren(h('h3',{},'Signatures'),h('p',{class:'v49-hint'},'Draw a signature on each pad or use the typed name fallback. Signatures are stored with this controlled record and included in print/preview.'),h('div',{class:'v49-sig-grid'},...cards));
  }
  function drawAll(){drawBanner();drawUndo();drawCommon();drawSections();drawTables();drawAttachments();drawSignatures();statusNote.textContent=existing?'Editing saved record':'New record · changes autosave as local draft'}
  const formBody=h('div',{class:'v49-editor-wrap'},banner,h('p',{class:'v49-instructions'},form.instructions||''),h('div',{class:'v49-toolbar-editor'},undoHost,statusNote),h('section',{class:'v49-section'},h('h3',{},'Document control'),fieldsHost),sectionsHost,tablesHost,sigHost,attachHost);
  wrap.append(formBody);
  // autosave alert when closing with dirty draft handled by footer close
  function validate(){
    const req=[...commonDefs,...(form.fields||[]),...(form.sections||[]).flatMap(s=>s.fields||[])].filter(f=>f.required);
    for(const f of req){if(!txt(state.values[f.key]).trim())throw Error('Complete required field: '+f.label)}
  }
  function buildRecord(){
    validate();
    const values={...state.values};values.Status=state.values.Status||state.status||'Draft';values.Revision=values.Revision||'00';
    const existingDocs=(window.__v49Records||[]).filter(r=>r.id!==existing?.id&&r.imsKind===KIND&&r.meta?.['Document number']===values['Document number']&&r.revision===values.Revision&&!existing);
    if(existingDocs.length&&!existing)throw Error('Duplicate document number and revision: '+values['Document number']);
    const rec={...(existing||{}),id:existing?.id||uid(),imsKind:KIND,route:ROUTE,templateCode:form.code,title:form.title,department:form.department,category:form.category,industry:form.industry||[],status:values.Status,revision:values.Revision,previousRevision:values['Previous revision']||existing?.previousRevision||'',values,rows:state.rows,tableCols:state.tableCols,attachments:state.attachments,signatures:state.signatures,meta:{'Document number':values['Document number'],'Revision':values.Revision,'Document title':form.title,'Template code':form.code,'Company':values.Company,'Project':values.Project,'Department':values.Department,'Date prepared':values['Date prepared'],'Status':values.Status},workflow:values.Status,history:[...(state.history||[]),{at:now(),by:values['Prepared by']||'',from:existing?.status||'',to:values.Status,action:existing?'Updated':'Created',revision:values.Revision}],createdAt:existing?.createdAt||now(),updatedAt:now(),archived:values.Status==='Archived'};
    return rec;
  }
  async function saveRecord(asDraft){
    if(busy)return;busy=true;
    try{
      if(asDraft&&!state.values.Status)state.values.Status='Draft';
      const rec=buildRecord();rec.status=asDraft?'Draft':(state.values.Status||'Draft');rec.values.Status=rec.status;rec.meta.Status=rec.status;rec.archived=rec.status==='Archived';
      if(!existing&&state._docKey&&state._docSeq)commitDocNumber(state._docKey,state._docSeq);
      await DB.put('contextForms',rec);logAudit('V49 form '+(existing?'updated':'saved'),'contextForms',rec.title+' · '+rec.meta['Document number']);
      try{localStorage.removeItem(DRAFT_KEY)}catch(e){}
      state.history=rec.history;existing=rec;m.close();toast(asDraft?'Draft saved':'Record saved','ok');await refresh?.();
    }catch(e){toast(e.message,'crit')}finally{busy=false}
  }
  let m=modal({title:form.title+' · '+(existing?'Edit record':'New record'),size:'wide',body:wrap,footer:[btn('Save record',()=>saveRecord(false),true),btn('Preview',()=>{try{const rec=buildRecord();openPreview(rec,form);localStorage.removeItem(DRAFT_KEY)}catch(e){toast(e.message,'crit')}}),btn('Close',()=>m.close())]});
  drawAll();
  window.SuriV49Editor={openPreview,makePaper,exportPdf,exportDocx,exportXlsx,exportHTML};
}

  // preview/export shared builder
  function makePaper(rec,formData){
    const paper=h('article',{class:'v49-paper'});
    const title=rec.title||formData.title,meta=rec.meta||{},v=rec.values||{};
    paper.append(h('header',{class:'v49-paper-head'},h('div',{},h('small',{},'SURI · '+formData.department.toUpperCase()),h('h2',{},title),h('p',{},formData.code+' · '+(formData.industry||[]).join(' · '))),h('div',{class:'v49-paper-badge'},h('b',{},meta['Document number']||'—'),h('span',{},'Rev '+txt(rec.revision||'00')),h('span',{},txt(v['Status']||rec.status||'Draft')))));
    const metaFields=['Date prepared','Effective date','Review date','Expiration date','Company','Project','Department','Document owner','Classification','Prepared by','Reviewed by','Verified by','Approved by','Distribution list'];
    paper.append(h('div',{class:'v49-paper-meta'},...metaFields.map(k=>h('div',{},h('b',{},k),h('span',{},txt(v[k])||'—')))));
    if(formData.fields?.length)paper.append(h('section',{class:'v49-paper-sec'},h('h3',{},'Form information'),h('div',{class:'v49-paper-grid'},...formData.fields.map(f=>h('div',{class:'v49-paper-field'},h('b',{},f.label),h('span',{},f.type==='checkbox'?(v[f.key]?'Yes':'No'):(txt(v[f.key])||'—')))))));
    for(const sec of formData.sections||[])paper.append(h('section',{class:'v49-paper-sec'},h('h3',{},sec.title),h('div',{class:'v49-paper-grid'},...sec.fields.map(f=>h('div',{class:'v49-paper-field'},h('b',{},f.label),h('span',{},f.type==='checkbox'?(v[f.key]?'Yes':'No'):(txt(v[f.key])||'—')))))));
    (formData.tables||[]).forEach((t,ti)=>{const cols=rec.tableCols?.[ti]||t.cols;const rows=(rec.rows?.[ti]||[]).filter(r=>r.some(x=>txt(x).trim()));paper.append(h('section',{class:'v49-paper-sec'},h('h3',{},t.title),rows.length?h('div',{class:'v49-paper-table-wrap'},h('table',{class:'v49-paper-table'},h('thead',{},h('tr',{},...cols.map(c=>h('th',{},c.label)))),h('tbody',{},...rows.map(r=>h('tr',{},...cols.map((c,ci)=>h('td',{},txt(r[ci])||'—'))))))):h('p',{class:'v49-paper-empty'},'No table entries recorded.')))});
    if(rec.attachments&&rec.attachments.length){
      const photos=h('div',{class:'v49-paper-photos'});
      rec.attachments.forEach(a=>{
        const media=a.kind==='image'?h('img',{src:a.data,alt:a.name}):h('div',{class:'v49-paper-file'},'📎 '+a.name);
        photos.append(h('figure',{},media,h('figcaption',{},a.caption||a.name)));
      });
      paper.append(h('section',{class:'v49-paper-sec'},h('h3',{},'Evidence and attachments'),photos));
    }
    const approvers=formData.approvals||['Prepared by','Reviewed by','Approved by'];
    const sigs=rec.signatures||{};
    paper.append(h('div',{class:'v49-paper-sign'},...approvers.map(k=>{const key=/prepared/i.test(k)?'prepared':/reviewed/i.test(k)?'reviewed':/approved/i.test(k)?'approved':'';const sig=key&&sigs[key]?h('img',{src:sigs[key],alt:k+' signature',style:{maxHeight:'46px',maxWidth:'100%'}}):null;return h('div',{},sig||h('span',{},txt(v[k])||'________________'),h('b',{},k+' · Signature / Date'))})),h('p',{class:'v49-paper-foot'},'SURI V49 local controlled record · '+formData.code+' · Verify signatures, attachments and approvals before official use.'));
    return paper;
  }
  function printNode(title,node){const win=window.open('','_blank');if(!win)return toast('Allow pop-ups to print','warn');win.document.write('<!doctype html><html><head><meta charset="utf-8"><title>'+txt(title).replace(/[<>&]/g,'')+'</title><style>'+V49_PRINT_CSS+'</style></head><body>'+node.outerHTML+'</body></html>');win.document.close();win.focus();setTimeout(()=>win.print(),250)}
  function exportHTML(rec,formData,paper){const doc='<!doctype html><html><head><meta charset="utf-8"><title>'+txt((rec.meta||{})['Document number']||rec.title)+'</title><style>'+V49_PRINT_CSS+'</style></head><body>'+paper.outerHTML+'</body></html>';suriMasterDownload(((rec.meta||{})['Document number']||formData.code)+'_'+(rec.title||formData.title).replace(/[^A-Za-z0-9]+/g,'-')+'_Rev'+txt(rec.revision||'00')+'.html',new Blob([doc],{type:'text/html'}));toast('HTML exported','ok')}
  function exportJSON(rec,formData){suriMasterDownload(((rec.meta||{})['Document number']||formData.code)+'.json',new Blob([JSON.stringify({form:formData.code,record:rec},null,2)],{type:'application/json'}));toast('JSON exported','ok')}
  function exportCSV(rec,formData){const lines=[];const esc=v=>'"'+txt(v).replace(/"/g,'""')+'"';lines.push(['Field','Value'].map(esc).join(','));Object.entries(rec.values||{}).forEach(([k,v])=>lines.push([k,v].map(esc).join(',')));suriMasterDownload(((rec.meta||{})['Document number']||formData.code)+'.csv',new Blob([lines.join('\r\n')],{type:'text/csv'}));toast('CSV exported','ok')}
  async function exportDocx(rec,formData){
    try{
      if(!window.docx)throw Error('Word library not loaded. Connect to the internet and retry.');
      const D=window.docx;
      const children=[];
      children.push(new D.Paragraph({text:formData.title,heading:D.HeadingLevel.HEADING_1}));
      children.push(new D.Paragraph({children:[new D.TextRun({text:'Document number: '+((rec.meta||{})['Document number']||'-')+' | Revision '+txt(rec.revision||'00')+' | Status '+txt(rec.values?.Status||rec.status||'Draft')})]}));
      Object.entries(rec.values||{}).forEach(([k,v])=>children.push(new D.Paragraph({children:[new D.TextRun({text:k+': '+txt(v)})]})));
      (formData.tables||[]).forEach((t,ti)=>{
        const cols=rec.tableCols?.[ti]||t.cols;
        const rows=(rec.rows?.[ti]||[]).filter(r=>r.some(x=>txt(x).trim()));
        children.push(new D.Paragraph({text:t.title,heading:D.HeadingLevel.HEADING_2}));
        if(rows.length){
          const header=new D.TableRow({children:cols.map(c=>new D.TableCell({children:[new D.Paragraph({children:[new D.TextRun({text:c.label,bold:true})]})]}))});
          const bodyRows=rows.map(r=>new D.TableRow({children:cols.map((c,ci)=>new D.TableCell({children:[new D.Paragraph(txt(r[ci])||'-')]}))}));
          children.push(new D.Table({rows:[header,...bodyRows],width:{size:100,type:D.WidthType.PERCENTAGE}}));
        }
      });
      const doc=new D.Document({sections:[{children}]});
      const blob=await D.Packer.toBlob(doc);
      suriMasterDownload(((rec.meta||{})['Document number']||formData.code)+'.docx',blob);
      toast('Word exported','ok');
    }catch(e){toast(e.message,'crit')}
  }
  async function exportXlsx(rec,formData){
    try{
      if(!window.XLSX)throw Error('Excel library not loaded. Connect to the internet and retry.');
      const wb=XLSX.utils.book_new();
      const info=[['Field','Value'],...Object.entries(rec.values||{})];
      XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(info),'Document');
      (formData.tables||[]).forEach((t,ti)=>{
        const cols=(rec.tableCols?.[ti]||t.cols).map(c=>c.label);
        const rows=(rec.rows?.[ti]||[]).filter(r=>r.some(x=>txt(x).trim())).map(r=>r.slice(0,cols.length));
        const name=((t.title||('Table'+(ti+1))).replace(/[\\/?*\[\]:]/g,' ').slice(30))||('Table'+(ti+1));
        XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([cols,...rows]),name.replace(/[\\/?*\[\]:]/g,' ').slice(0,31)||('Table'+(ti+1)));
      });
      XLSX.writeFile(wb,((rec.meta||{})['Document number']||formData.code)+'.xlsx');
      toast('Excel exported','ok');
    }catch(e){toast(e.message,'crit')}
  }
  async function exportPdf(rec,formData){
    try{
      const L=window.SuriPDFLib;if(!L)throw Error('Bundled PDF library unavailable');
      const {PDFDocument,StandardFonts,rgb}=L;const doc=await PDFDocument.create();let page=doc.addPage([595,842]);const font=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold);let y=805;const margin=42,maxW=595-margin*2;
      const ensure=(h)=>{if(y-h<50){page=doc.addPage([595,842]);y=805}};
      const write=(text,size=10,f=font)=>{const s=txt(text);const words=s.split(/\s+/);let line='';const lines=[];for(const w of words){const test=line?line+' '+w:w;if(f.widthOfTextAtSize(test,size)>maxW){lines.push(line);line=w}else line=test}if(line)lines.push(line);for(const ln of lines){ensure(size*1.4);page.drawText(ln,{x:margin,y,size,font:f,color:rgb(.08,.16,.12)});y-=size*1.4}};
      write(formData.title,16,bold);write('SURI · '+formData.department+' · '+formData.code,9);write('Document number: '+((rec.meta||{})['Document number']||'—')+'   Revision: '+txt(rec.revision||'00')+'   Status: '+txt(rec.values?.Status||rec.status||'Draft'),9);y-=6;
      for(const [k,v] of Object.entries(rec.values||{}))write(k+': '+txt(v),9);y-=6;
      (formData.tables||[]).forEach((t,ti)=>{const cols=rec.tableCols?.[ti]||t.cols,rows=(rec.rows?.[ti]||[]).filter(r=>r.some(x=>txt(x).trim()));write(t.title,11,bold);rows.forEach(r=>write(cols.map((c,ci)=>c.label+': '+txt(r[ci])).join('  |  '),8.5));y-=6});
      const bytes=await doc.save();suriMasterDownload(((rec.meta||{})['Document number']||formData.code)+'.pdf',new Blob([bytes],{type:'application/pdf'}));toast('PDF exported','ok');
    }catch(e){toast(e.message,'crit')}
  }
  function openPreview(rec,formData){
    const paper=makePaper(rec,formData);let m;
    m=modal({title:formData.title+' · Preview',size:'wide',body:h('div',{class:'v49-preview-wrap'},paper),footer:[btn('Print / Save PDF',()=>printNode((rec.meta||{})['Document number']||formData.title,paper),true),btn('Export HTML',()=>exportHTML(rec,formData,paper)),btn('Export PDF',()=>exportPdf(rec,formData)),btn('Export Word',()=>exportDocx(rec,formData)),btn('Export Excel',()=>exportXlsx(rec,formData)),btn('Export JSON',()=>exportJSON(rec,formData)),btn('Export CSV',()=>exportCSV(rec,formData)),btn('Close',()=>m.close())]});
  }

/* ---------- Evidence helpers ---------- */
function readData(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(file)})}
async function compressImage(file){const url=URL.createObjectURL(file);try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(Error('Cannot decode image'));i.src=url});const max=1600,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));const ctx=c.getContext('2d');ctx.drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.82)}finally{URL.revokeObjectURL(url)}}
function openAttachmentPreview(a,after){
  const img=h('img',{src:a.data,alt:a.name,class:'v49-full-img'});const m=modal({title:a.name,size:'wide',body:h('div',{class:'v49-full-preview'},img,a.caption?h('p',{},a.caption):null),footer:[a.kind==='image'?btn('Annotate',()=>{m.close();openAnnotator(a,after)}):null,btn('Close',()=>m.close())]});
}
function openAnnotator(a,after){
  const m=modal({title:'Annotate evidence · '+a.name,size:'wide',body:h('div',{class:'v49-annotator'}),footer:[]});
  const body=m.el.querySelector('.mb-body');const canvas=h('canvas',{class:'v49-canvas'}),img=new Image();let tool='rect',drawing=false,start=null,sx=0,sy=0;let base=null;const ctxRef={};
  const controls=h('div',{class:'v49-annot-tools'},btn('Rectangle',()=>{tool='rect'},true),btn('Arrow',()=>{tool='arrow'}),btn('Freehand',()=>{tool='pen'}),btn('Clear',()=>{if(base){const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);c.drawImage(base,0,0,canvas.width,canvas.height)}}),btn('Save annotated copy',()=>{const data=canvas.toDataURL('image/jpeg',.85);const copy={id:uid(),name:a.name.replace(/\.[^.]+$/,'')+'_annotated.jpg',mime:'image/jpeg',size:Math.round(data.length*.75),kind:'image',data,caption:(a.caption||a.name)+' (annotated)',addedAt:now()};window.__v49AttachSink?.(copy);m.close();after?.();toast('Annotated copy saved','ok')},true));
  function fitCanvas(){if(!img.naturalWidth)return;const maxW=Math.min(920,innerWidth-120);const scale=Math.min(1,maxW/img.naturalWidth,640/img.naturalHeight);canvas.width=Math.round(img.naturalWidth*scale);canvas.height=Math.round(img.naturalHeight*scale);const c=canvas.getContext('2d');c.drawImage(img,0,0,canvas.width,canvas.height);base=document.createElement('canvas');base.width=canvas.width;base.height=canvas.height;base.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height)}
  img.onload=()=>{fitCanvas();body.append(controls,canvas)};img.src=a.data;
  const pos=e=>{const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}};
  canvas.onpointerdown=e=>{drawing=true;start=pos(e);sx=start.x;sy=start.y;canvas.setPointerCapture(e.pointerId);canvas._ctx=canvas.getContext('2d')};
  canvas.onpointermove=e=>{if(!drawing)return;const p=pos(e),c=canvas.getContext('2d');if(base){c.clearRect(0,0,canvas.width,canvas.height);c.drawImage(base,0,0,canvas.width,canvas.height)}c.strokeStyle='#ff3b30';c.fillStyle='#ff3b30';c.lineWidth=3;c.beginPath();if(tool==='rect'){c.strokeRect(start.x,start.y,p.x-start.x,p.y-start.y)}else if(tool==='arrow'){c.moveTo(start.x,start.y);c.lineTo(p.x,p.y);c.stroke();const ang=Math.atan2(p.y-start.y,p.x-start.x);c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-12*Math.cos(ang-.4),p.y-12*Math.sin(ang-.4));c.lineTo(p.x-12*Math.cos(ang+.4),p.y-12*Math.sin(ang+.4));c.closePath();c.fill()}else{c.moveTo(sx,sy);c.lineTo(p.x,p.y);c.stroke();sx=p.x;sy=p.y}};
  canvas.onpointerup=canvas.onpointercancel=()=>{drawing=false};
  // attach sink for caller context in editor
  window.__v49AttachSink=null;
  // footer buttons
  const footer=m.el.querySelector('.mf');if(footer){footer.append(btn('Close',()=>m.close()))}
  // hook save copy to re-open? We need editor state; openAnnotator callback receives copy via window hook; set in openEditor before calling annotator
  // re-bind controls handlers if footer replaced? controls already in body.
  controls.children[4].onclick=()=>{const data=canvas.toDataURL('image/jpeg',.85);const copy={id:uid(),name:a.name.replace(/\.[^.]+$/,'')+'_annotated.jpg',mime:'image/jpeg',size:Math.round(data.length*.75),kind:'image',data,caption:(a.caption||a.name)+' (annotated)',addedAt:now()};const sink=window.__v49CurrentSink;if(sink)sink(copy);else{a.annotated=data}a.annotatedData=data;m.close();after?.();toast('Annotated copy saved','ok')};
}
const V49_PRINT_CSS='@page{size:A4 landscape;margin:10mm}body{font:11px/1.45 Arial,sans-serif;color:#18392e;margin:0;background:#fff}.v49-paper{max-width:1100px;margin:0 auto;padding:24px;background:#fff}.v49-paper-head{display:flex;justify-content:space-between;gap:14px;border-bottom:3px solid #18392e;padding-bottom:10px;margin-bottom:12px}.v49-paper-head small{letter-spacing:.12em;font-weight:700;color:#4b6b5a}.v49-paper-head h2{margin:4px 0 0;font-size:20px}.v49-paper-head p{margin:3px 0 0;font-size:10px;color:#5a7365}.v49-paper-badge{text-align:right;display:grid;gap:3px;font-size:10.5px}.v49-paper-meta{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:10px}.v49-paper-meta div,.v49-paper-field{border:1px solid #cbd8d0;border-radius:5px;padding:5px 6px;background:#f7faf8}.v49-paper-meta b,.v49-paper-field b{display:block;font-size:8.5px;text-transform:uppercase;letter-spacing:.05em;color:#5a7365;margin-bottom:2px}.v49-paper-sec{margin:10px 0;break-inside:avoid}.v49-paper-sec h3{font-size:12px;margin:0 0 5px;border-left:4px solid #18392e;padding-left:6px}.v49-paper-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}.v49-paper-table-wrap{overflow:auto}.v49-paper-table{width:100%;border-collapse:collapse;font-size:9.5px}.v49-paper-table th,.v49-paper-table td{border:1px solid #b9c9bf;padding:4px 5px;text-align:left;vertical-align:top}.v49-paper-table th{background:#e9f1eb}.v49-paper-photos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.v49-paper-photos figure{margin:0;border:1px solid #cbd8d0;border-radius:5px;padding:5px;background:#f7faf8;break-inside:avoid}.v49-paper-photos img{max-width:100%;max-height:220px;display:block;margin:0 auto}.v49-paper-photos figcaption{font-size:9px;color:#5a7365;margin-top:3px}.v49-paper-sign{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:20px}.v49-paper-sign div{border-top:1px solid #18392e;padding-top:4px;text-align:center;font-size:9.5px}.v49-paper-sign b{display:block;font-weight:400;color:#5a7365;margin-top:2px}.v49-paper-foot{font-size:8.5px;color:#64786d;margin-top:14px}@media print{tr,figure{break-inside:avoid}}';

/* ---------- Library UI ---------- */
const state={dept:'',query:'',viewMode:'grid',tab:'Templates',category:'All',favOnly:false,page:1,selectedRecord:null};
const PAGE=24;
function openWizard(){
  const departments=[...new Set(FORMS.map(f=>f.department))];
  const body=h('div',{class:'v49-wizard'});
  const deptSel=h('select',{'aria-label':'Department'},...departments.map(d=>h('option',{value:d},d)));
  const formSel=h('select',{'aria-label':'Form template'}),companySel=h('select',{'aria-label':'Company'},h('option',{value:''},'No company selected')),projectSel=h('select',{'aria-label':'Project'},h('option',{value:''},'No project selected'));
  const docNo=h('input',{'aria-label':'Document number'}),rev=h('input',{'aria-label':'Revision',value:'00'}),date=h('input',{type:'date','aria-label':'Date prepared',value:today()}),prep=h('input',{'aria-label':'Prepared by'});
  function refreshForms(){const fs=FORMS.filter(f=>f.department===deptSel.value);formSel.replaceChildren(...fs.map(f=>h('option',{value:f.code},f.code+' · '+f.title)));refreshDoc()}
  function refreshDoc(){const f=formById(formSel.value);if(!f)return;const dn=makeDocNumber(f,{companyCode:companySel.value?cleanCode(companySel.options[companySel.selectedIndex].text):'',projectCode:projectSel.value?cleanCode(projectSel.options[projectSel.selectedIndex].text):''});docNo.value=dn.number}
  deptSel.onchange=refreshForms;formSel.onchange=refreshDoc;companySel.onchange=refreshDoc;projectSel.onchange=refreshDoc;
  refreshForms();
  body.append(h('p',{class:'v49-hint'},'Guided form generation: Department → Form template → Company / Project → Document information → Editor → Preview → Approval → Save or Export.'),h('div',{class:'v49-wizard-grid'},h('label',{},'1. Department',deptSel),h('label',{},'2. Form template',formSel),h('label',{},'3. Company',companySel),h('label',{},'4. Project',projectSel),h('label',{},'5. Document number',docNo),h('label',{},'6. Revision',rev),h('label',{},'7. Date prepared',date),h('label',{},'8. Prepared by',prep)));
  let m;m=modal({title:'Form generation wizard',size:'wide',body,footer:[btn('Cancel',()=>m.close()),btn('Open form editor',()=>{const f=formById(formSel.value);if(!f)return;m.close();const company=companySel.value?companySel.options[companySel.selectedIndex].text:'',project=projectSel.value?projectSel.options[projectSel.selectedIndex].text:'';openEditor(f,null,()=>renderLibrary(document.querySelector('main.content')),{'Document number':docNo.value,'Revision':rev.value,'Date prepared':date.value,'Prepared by':prep.value,'Company':company,'Company code':company?cleanCode(company):'','Project':project,'Project code':project?cleanCode(project):''})},true)]});
  Promise.all([DB.all('companies').catch(()=>[]),DB.all('projects').catch(()=>[])]).then(([cs,ps])=>{cs.filter(c=>!c.archived).forEach(c=>companySel.append(h('option',{value:c.id},c.name||c.companyName||c.title||c.id)));ps.filter(p=>!p.archived).forEach(p=>projectSel.append(h('option',{value:p.id},p.name||p.title||p.projectCode||p.id)));refreshDoc()}).catch(()=>{});
}
function openNumberingSettings(){
  const cfg=loadNumCfg();const mode=h('select',{'aria-label':'Numbering mode'},h('option',{value:'full'},'Full: SURI-COMPANY-PROJECT-DEPT-TYPE-YEAR-SEQUENCE'),h('option',{value:'simplified'},'Simplified: SURI-DEPT-TYPE-YEAR-SEQUENCE'),h('option',{value:'custom'},'Custom format'));mode.value=cfg.mode||'full';const custom=h('input',{'aria-label':'Custom numbering format',value:cfg.custom||'',placeholder:'SURI-[COMPANY]-[PROJECT]-[DEPT]-[FORM TYPE]-[YEAR]-[SEQUENCE]'});const seqInfo=h('p',{class:'v49-hint'},'Active sequence counters: '+Object.keys(cfg.sequences||{}).length);let m;m=modal({title:'Document numbering settings',body:h('div',{class:'v49-form-fields'},h('label',{},'Numbering format',mode),h('label',{},'Custom format',custom),seqInfo,h('p',{class:'v49-hint'},'Supported tokens: [COMPANY], [PROJECT], [DEPT] / [DEPARTMENT], [FORM TYPE], [YEAR], [SEQUENCE]. Document numbers remain editable with duplicate detection on save.')),footer:[btn('Reset sequence counters',()=>{if(!confirm('Reset all document sequence counters to 1?'))return;const c=loadNumCfg();c.sequences={};saveNumCfg(c);seqInfo.textContent='Active sequence counters: 0';toast('Sequences reset','ok')}),btn('Save settings',()=>{const c=loadNumCfg();c.mode=mode.value;c.custom=custom.value.trim();saveNumCfg(c);m.close();toast('Numbering settings saved','ok')},true)]});
}
function loadDraft(){try{const d=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');return d&&d.savedAt?d:null}catch(e){return null}}
function openRecordActions(rec){
  const f=formById(rec.templateCode)||{code:rec.templateCode,title:rec.title,department:rec.department,category:rec.category};
  let m;const body=h('div',{class:'v49-record-modal'});
  const paper=window.SuriV49Editor?window.SuriV49Editor.makePaper(rec,f):h('pre',{},JSON.stringify(rec,null,2));
  body.append(h('div',{class:'v49-banner'},deptChip(rec.department),catChip(rec.category),h('span',{class:'v49-chip'},f.code),h('strong',{},rec.title),statusBadge(rec.status)),h('div',{class:'v49-preview-wrap'},paper));
  m=modal({title:rec.title+' · record',size:'wide',body,footer:[btn('Preview / Print / Export',()=>{m.close();window.SuriV49Editor.openPreview(rec,f)}),btn('Edit record',()=>{m.close();openEditor(f,rec,()=>renderLibrary(document.querySelector('main.content')))}),btn('New revision',()=>{m.close();newRevision(rec,f)}),btn('Create task',async()=>{await createLinkedTask(rec);toast('Task created in Calendar & Tasks','ok');m.close()}),btn('Create corrective action',async()=>{await createLinkedCA(rec);toast('Corrective action created','ok');m.close()}),btn('Close',()=>m.close())]});
}
async function createLinkedTask(rec){await DB.put('tasks',{id:uid(),title:'Follow-up: '+rec.title,description:'Linked SURI V49 form '+(rec.meta?.['Document number']||''),status:'To Do',priority:'Medium',dueDate:today(),department:rec.department,sourceRecordId:rec.id,sourceModule:'suri-v49-forms',createdAt:now(),updatedAt:now()});logAudit('Create task from V49 form','tasks',rec.title);document.dispatchEvent(new Event('suri-action-data'))}
async function createLinkedCA(rec){await DB.put('correctiveActions',{id:uid(),description:'Corrective action from '+rec.title+' ('+(rec.meta?.['Document number']||'')+')',responsible:'',targetDate:today(),status:'Open',department:rec.department,sourceRecordId:rec.id,sourceModule:'suri-v49-forms',createdAt:now(),updatedAt:now()});logAudit('Create corrective action from V49 form','correctiveActions',rec.title);document.dispatchEvent(new Event('suri-action-data'))}
function newRevision(rec,f){
  const vals=clone(rec.values||{});const prev=txt(rec.revision||'00');const next=String((parseInt(prev,10)||0)+1).padStart(2,'0');vals['Previous revision']=prev;vals.Revision=next;vals.Status='Draft';const draft={...rec,id:null,values:vals,revision:next,previousRevision:prev,status:'Draft',history:[...(rec.history||[]),{at:now(),action:'New revision',from:prev,to:next}]};
  // open editor as new record but preserving previous revision link
  const m=openEditor(f,{...draft,id:undefined},()=>renderLibrary(document.querySelector('main.content')));
}
function renderLibrary(root){
  const prefs=loadPrefs();
  const wrap=h('div',{class:'v49-lib'}),head=h('header',{class:'v49-lib-head'}),stats=h('div',{class:'v49-stats'}),toolbar=h('div',{class:'v49-lib-toolbar'}),crumbs=h('div',{class:'v49-crumbs'}),content=h('div',{class:'v49-lib-content'}),pager=h('div',{class:'v49-pager'}),note=h('p',{class:'v49-hint'});
  const departments=[...new Set(FORMS.map(f=>f.department))];
  const search=h('input',{type:'search',placeholder:'Search forms, codes, departments or categories…','aria-label':'Search Master Forms Library'});
  const deptSel=h('select',{'aria-label':'Department filter'},h('option',{value:'All'},'All departments'),...departments.map(d=>h('option',{value:d},d)));
  const catSel=h('select',{'aria-label':'Category filter'},h('option',{value:'All'},'All categories'),...[...new Set(FORMS.map(f=>f.category))].sort().map(c=>h('option',{value:c},c)));
  const tabSel=h('select',{'aria-label':'Library view'},...['Templates','Favorites','Recent','Records','Drafts','For Review','Approved','Archived'].map(t=>h('option',{value:t},t)));
  const viewToggle=h('div',{class:'v49-view-toggle'},...['grid','list','table'].map(v=>h('button',{type:'button',class:'v49-view-btn'+(state.viewMode===v?' active':''),title:'Switch to '+v+' view',onclick:()=>{state.viewMode=v;draw()}},v==='grid'?'Grid':v==='list'?'List':'Table')));
  let records=[];
  const loadRecords=async()=>{records=(await DB.all('contextForms')).filter(r=>r.imsKind===KIND);window.__v49Records=records};
  const drawCrumbs=()=>{crumbs.replaceChildren(h('button',{type:'button',class:'v49-crumb',onclick:()=>{state.dept='';state.page=1;draw()}},ic('folder'),'All departments'),...(state.dept?[h('span',{},'/'),h('strong',{},state.dept)]:[]))};
  const drawStats=()=>{
    const saved=records.filter(r=>!r.archived).length,pending=records.filter(r=>!r.archived&&!/approved|issued|closed/i.test(r.status||'')).length;
    stats.replaceChildren(...[
      ['Departments',departments.length,CC.palette[1]],['Numbered forms',FORMS.filter(f=>f.primary).length,CC.palette[0]],['Additional forms',FORMS.filter(f=>!f.primary).length,CC.palette[3]],['Saved records',saved,CC.palette[2]],['Pending approvals',pending,CC.palette[4]]
    ].map(([l,v,c])=>CC.apply(h('div',{class:'v49-stat'},h('strong',{},v),h('small',{},l)),c)));
  };
  function formCard(f){
    const fav=prefs.favorites.includes(f.code);const dc=CC.dept(f.department);
    return CC.apply(h('article',{class:'v49-card'},h('div',{class:'v49-card-head'},h('span',{class:'v49-card-ico'},ic(f.department.includes('Warehouse')?'warehouse':f.department.includes('Security')?'shield':f.department.includes('Safety')?'safety':f.department.includes('Finance')?'chart':'document')),h('div',{class:'v49-card-title'},h('small',{},f.code+' · '+f.category),h('h3',{},f.title))),h('div',{class:'v49-card-meta'},deptChip(f.department),catChip(f.category),h('span',{class:'v49-chip'},(f.fields?.length||0)+' fields'),h('span',{class:'v49-chip'},(f.tables||[]).reduce((n,t)=>n+t.cols.length,0)+' columns')),h('div',{class:'v49-card-actions'},btn('Use template',()=>{prefs.recent=[f.code,...prefs.recent.filter(x=>x!==f.code)].slice(0,20);savePrefs(prefs);openEditor(f,null,()=>renderLibrary(root))},true),btn(fav?'★ Favorite':'☆ Favorite',()=>{prefs.favorites=fav?prefs.favorites.filter(x=>x!==f.code):[f.code,...prefs.favorites];savePrefs(prefs);draw()}),btn('Details',()=>openFormDetails(f)))),dc);
  }
  function openFormDetails(f){
    let m;const body=h('div',{class:'v49-details'},h('div',{class:'v49-banner'},deptChip(f.department),catChip(f.category),h('span',{class:'v49-chip'},f.code),h('strong',{},f.title)),h('p',{class:'v49-instructions'},f.instructions||''),h('div',{class:'v49-detail-grid'},h('div',{},h('h3',{},'Fields ('+(f.fields?.length||0)+')'),h('ul',{},...(f.fields||[]).map(x=>h('li',{},x.label)))),h('div',{},h('h3',{},'Tables'),...(f.tables||[]).length?[h('ul',{},...(f.tables||[]).map(t=>h('li',{},t.title+' — '+t.cols.map(c=>c.label).join(', '))))]:[h('p',{},'No table sections for this form.')]),h('div',{},h('h3',{},'Approval'),h('ul',{},...(f.approvals||[]).map(a=>h('li',{},a))),h('h3',{},'Suggested numbering'),h('p',{},f.numbering||''))));
    m=modal({title:f.code+' · '+f.title,size:'wide',body,footer:[btn('Use template',()=>{m.close();openEditor(f,null,()=>renderLibrary(root))},true),btn('Close',()=>m.close())]});
  }
  function recordCard(r){
    const f=formById(r.templateCode)||{code:r.templateCode,title:r.title,department:r.department,category:r.category};const tone=CC.statusTone(r.status);
    return CC.apply(h('article',{class:'v49-record'},h('span',{class:'v49-record-ico'},ic('document')),h('div',{class:'v49-record-main'},h('div',{class:'v49-record-title'},h('strong',{},r.title),statusBadge(r.status)),h('small',{},(r.meta?.['Document number']||'—')+' · Rev '+txt(r.revision||'00')+' · '+txt(r.values?.['Date prepared']||'')),h('div',{class:'v49-card-meta'},deptChip(r.department),catChip(r.category),r.values?.Company?h('span',{class:'v49-chip'},r.values.Company):null,r.values?.Project?h('span',{class:'v49-chip'},r.values.Project):null)),h('div',{class:'v49-record-actions'},btn('Open',()=>openRecordActions(r),true),btn('Preview',()=>window.SuriV49Editor.openPreview(r,f)),btn('Edit',()=>openEditor(f,r,()=>renderLibrary(root))),btn('Archive',async()=>{const cur=await DB.get('contextForms',r.id);if(!cur)return;cur.archived=!cur.archived;cur.status=cur.archived?'Archived':(cur.status==='Archived'?'Draft':cur.status);cur.updatedAt=now();await DB.put('contextForms',cur);await loadRecords();draw()}))),tone);
  }
  function draw(){
    drawCrumbs();drawStats();
    const q=state.query.trim().toLowerCase();
    tabSel.value=state.tab;const tab=state.tab;deptSel.value=state.dept||'All';catSel.value=state.category||'All';
    const draft=loadDraft();
    // record-based tabs
    if(['Records','Drafts','For Review','Approved','Archived'].includes(tab)){
      let rs=records.filter(r=>{
        if(tab==='Archived')return !!r.archived;
        if(tab==='Records')return !r.archived;
        if(tab==='Drafts')return !r.archived&&/draft/i.test(r.status||'');
        if(tab==='For Review')return !r.archived&&/review|approval/i.test(r.status||'');
        if(tab==='Approved')return !r.archived&&/approved|issued|closed/i.test(r.status||'');
        return true;
      }).filter(r=>(!state.dept||r.department===state.dept)&&(state.category==='All'||r.category===state.category)&&[r.title,r.department,r.category,r.status,r.meta?.['Document number'],r.values?.Company,r.values?.Project].join(' ').toLowerCase().includes(q)).sort((a,b)=>txt(b.updatedAt).localeCompare(txt(a.updatedAt)));
      const pages=Math.max(1,Math.ceil(rs.length/PAGE));state.page=Math.min(state.page,pages);const shown=rs.slice((state.page-1)*PAGE,state.page*PAGE);
      content.replaceChildren(...(shown.length?[h('div',{class:'v49-record-list'},...shown.map(recordCard))]:[h('div',{class:'v49-empty'},h('h3',{},tab==='Archived'?'No archived records':'No saved records yet'),h('p',{},'Choose a template to create a record.'))]));
      pager.replaceChildren(btn('Previous',()=>{state.page=Math.max(1,state.page-1);draw()}),h('span',{},'Page '+state.page+' / '+pages),btn('Next',()=>{state.page=Math.min(pages,state.page+1);draw()}));
      note.textContent=rs.length+' record(s) in '+tab;
      return;
    }
    let forms;
    if(q){
      forms=FORMS.filter(f=>(state.category==='All'||f.category===state.category)&&[f.code,f.title,f.department,f.category].join(' ').toLowerCase().includes(q));
      if(tab==='Favorites')forms=forms.filter(f=>prefs.favorites.includes(f.code));
      if(tab==='Recent')forms=forms.filter(f=>prefs.recent.includes(f.code));
    }else if(state.dept)forms=FORMS.filter(f=>f.department===state.dept);
    else if(catSel.value!=='All'||tab==='Favorites'||tab==='Recent')forms=FORMS.filter(f=>{
      if(tab==='Favorites'&&!prefs.favorites.includes(f.code))return false;
      if(tab==='Recent'&&!prefs.recent.includes(f.code))return false;
      if(state.category!=='All'&&f.category!==state.category)return false;
      return !q||[f.code,f.title,f.department,f.category].join(' ').toLowerCase().includes(q);
    });
    else forms=[];
    if(tab==='Templates'&&!state.dept&&!q&&catSel.value==='All'){
      // department folders
      const pages=Math.max(1,Math.ceil(departments.length/PAGE));state.page=Math.min(state.page,pages);const shown=departments.slice((state.page-1)*PAGE,state.page*PAGE);
      const folderGrid=h('div',{class:'v49-folder-grid'},...shown.map(d=>{const list=FORMS.filter(f=>f.department===d);const col=CC.dept(d);return CC.apply(h('button',{type:'button',class:'v49-folder',onclick:()=>{state.dept=d;state.page=1;state.tab='Templates';draw()}},h('span',{class:'v49-folder-ico'},ic(d.includes('Project')?'folder':d.includes('Audit')?'checklist':d.includes('Warehouse')?'warehouse':d.includes('Security')?'shield':d.includes('Safety')?'safety':'document')),h('div',{class:'v49-folder-main'},h('strong',{},d),h('small',{},list.length+' template'+(list.length===1?'':'s')),h('small',{class:'v49-expandable'},list.some(f=>f.primary)?'Primary numbered library':'Expandable library')),h('span',{class:'v49-folder-arrow'},'→')),col)}));
      content.replaceChildren(folderGrid);pager.replaceChildren();note.textContent=departments.length+' departments · '+FORMS.length+' total templates ('+FORMS.filter(f=>f.primary).length+' numbered primary forms). Choose a department folder to open its Forms Library.';
      return;
    }
    // if dept selected but tab Favorites etc filter
    if(state.dept&&tab==='Favorites')forms=forms.filter(f=>prefs.favorites.includes(f.code));
    if(state.dept&&tab==='Recent')forms=forms.filter(f=>prefs.recent.includes(f.code));
    if(state.dept&&state.category!=='All')forms=forms.filter(f=>f.category===state.category);
    if(state.dept&&q)forms=forms.filter(f=>[f.code,f.title,f.department,f.category].join(' ').toLowerCase().includes(q));
    const pages=Math.max(1,Math.ceil(forms.length/PAGE));state.page=Math.min(state.page,pages);const shown=forms.slice((state.page-1)*PAGE,state.page*PAGE);
    if(!shown.length)content.replaceChildren(h('div',{class:'v49-empty'},h('h3',{},'No matching forms'),h('p',{},'Try another search, department or category.')));
    else if(state.viewMode==='table')content.replaceChildren(h('div',{class:'v49-table-wrap'},h('table',{class:'v49-library-table'},h('thead',{},h('tr',{},...['Code','Form title','Department','Category','Fields','Actions'].map(x=>h('th',{},x)))),h('tbody',{},...shown.map(f=>h('tr',{},h('td',{},f.code),h('td',{},h('strong',{},f.title),h('small',{},f.category)),h('td',{},deptChip(f.department)),h('td',{},catChip(f.category)),h('td',{},(f.fields?.length||0)+(f.tables||[]).reduce((n,t)=>n+t.cols.length,0)),h('td',{},btn('Use template',()=>openEditor(f,null,()=>renderLibrary(root)),true))))))));
    else content.replaceChildren(h('div',{class:'v49-card-grid'+(state.viewMode==='list'?' list-view':'')},...shown.map(formCard)));
    pager.replaceChildren(...(pages>1?[btn('Previous',()=>{state.page=Math.max(1,state.page-1);draw()}),h('span',{},'Page '+state.page+' / '+pages),btn('Next',()=>{state.page=Math.min(pages,state.page+1);draw()})]:[]));
    note.textContent=(state.dept?state.dept+': ':'')+forms.length+' template'+(forms.length===1?'':'s')+(draft?' · Autosaved draft available ('+draft.formCode+')':'');
    if(draft&&!wrap.querySelector('.v49-draft-banner')){
      const b=h('div',{class:'v49-draft-banner'},h('span',{},'Recovered unsaved draft: '+draft.formCode+' · '+new Date(draft.savedAt).toLocaleString()),btn('Resume draft',()=>{const f=formById(draft.formCode);if(f)openEditor(f,null,()=>renderLibrary(root))},true),btn('Discard',()=>{localStorage.removeItem(DRAFT_KEY);draw()}));toolbar.after(b);
    }
  }
  search.oninput=()=>{state.query=search.value;state.page=1;if(state.query)state.tab='Templates';draw()};
  deptSel.onchange=()=>{state.dept=deptSel.value==='All'?'':deptSel.value;state.page=1;draw()};
  catSel.onchange=()=>{state.category=catSel.value;state.page=1;draw()};
  tabSel.onchange=()=>{state.tab=tabSel.value;state.page=1;draw()};
  head.append(h('div',{},h('small',{},'SURI · UNIFIED RECORD INSIGHT'),h('h1',{},'Master Forms Library'),h('p',{},'One centralized enterprise forms library connected across all departmental workspaces.')),h('div',{class:'v49-head-actions'},btn('Form Wizard',openWizard,true),btn('Numbering settings',openNumberingSettings),btn('Refresh',async()=>{await loadRecords();draw()})));
  toolbar.append(search,deptSel,catSel,tabSel,viewToggle);
  wrap.append(head,stats,toolbar,crumbs,note,content,pager);
  root.replaceChildren(wrap);
  viewToggle.querySelectorAll('button').forEach(b=>b.onclick=()=>{state.viewMode=b.textContent.toLowerCase();viewToggle.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));draw()});
  loadRecords().then(()=>{draw()});
}
/* ---------- LOTO Studio ---------- */
async function renderLoto(root){
  const records=(await DB.all('contextForms')).filter(r=>r.imsKind===LOTO_KIND);
  const wrap=h('div',{class:'v49-loto'}),head=h('header',{class:'v49-lib-head'},h('div',{},h('small',{},'SAFETY ENGINEERING · LOTO'),h('h1',{},'LOTO Management Studio'),h('p',{},'Lockout/Tagout procedures, isolation registers and visual isolation sheets.')),h('div',{class:'v49-head-actions'},btn('New isolation sheet',()=>openLotoEditor(null,()=>renderLoto(root)),true),btn('LOTO forms',()=>{const f=FORMS.find(x=>/LOTO/i.test(x.title));if(f)openEditor(f,null,()=>renderLibrary(document.querySelector('main.content')));else toast('Open Master Forms Library for LOTO forms','warn')}))),stats=h('div',{class:'v49-stats'}),grid=h('div',{class:'v49-record-list'}),note=h('p',{class:'v49-hint'},'Safety notice: photographs and diagrams are documentation only. Never assume equipment is isolated from a photograph. Physical verification by an authorized person and approved equipment-specific procedures are mandatory.');
  stats.replaceChildren(...[['Saved isolation sheets',records.length,CC.palette[1]],['LOTO templates',FORMS.filter(f=>/LOTO|Lockout|Isolation/i.test(f.title)).length,CC.palette[0]],['Saved LOTO records',(await DB.all('contextForms')).filter(r=>r.imsKind===KIND&&/LOTO|Lockout|Isolation/i.test(r.title||'')).length,CC.palette[2]]].map(([l,v,c])=>CC.apply(h('div',{class:'v49-stat'},h('strong',{},v),h('small',{},l)),c)));
  const cards=records.slice().sort((a,b)=>txt(b.updatedAt).localeCompare(txt(a.updatedAt))).map(r=>{
    const main=h('div',{class:'v49-record-main'},
      h('div',{class:'v49-record-title'},h('strong',{},r.title||'Isolation sheet'),statusBadge(r.status||'Draft')),
      h('small',{},[r.equipmentId,r.location,r.updatedAt&&new Date(r.updatedAt).toLocaleString()].filter(Boolean).join(' · ')),
      h('div',{class:'v49-card-meta'},h('span',{class:'v49-chip'},(r.points||[]).length+' isolation points'),deptChip('Safety Engineering'))
    );
    const actions=h('div',{class:'v49-record-actions'},
      btn('Open',()=>openLotoEditor(r,()=>renderLoto(root)),true),
      btn('Print sheet',()=>printLotoSheet(r)),
      btn('Delete',async()=>{if(confirm('Delete isolation sheet?')){await DB.del('contextForms',r.id);renderLoto(root)}})
    );
    const article=h('article',{class:'v49-record'},h('span',{class:'v49-record-ico'},ic('safety')),main,actions);
    return CC.apply(article,CC.palette[0]);
  });
  grid.append(...(cards.length?cards:[h('div',{class:'v49-empty'},h('h3',{},'No isolation sheets yet'),h('p',{},'Create an equipment isolation sheet with uploaded photos and numbered isolation point markers.'))]));
  wrap.append(head,stats,note,grid);root.replaceChildren(wrap);
}
function printLotoSheet(r){const win=window.open('','_blank');if(!win)return toast('Allow pop-ups to print','warn');const pts=(r.points||[]).map((p,i)=>'<tr><td>'+(i+1)+'</td><td>'+(p.label||'')+'</td><td>'+(p.energy||'')+'</td><td>'+(p.method||'')+'</td><td>'+(p.lock||'')+'</td><td>'+(p.responsible||'')+'</td><td>'+(p.status||'Pending')+'</td></tr>').join('');const html='<!doctype html><html><head><meta charset="utf-8"><title>'+txt(r.title||'LOTO Isolation Sheet').replace(/[<>&]/g,'')+'</title><style>body{font:11px Arial;color:#172d26;margin:20px}h1{font-size:19px}img{max-width:100%;max-height:480px;border:1px solid #bbb}table{width:100%;border-collapse:collapse;margin-top:12px}td,th{border:1px solid #9aada1;padding:5px;text-align:left}th{background:#e9f1eb}.notice{margin-top:14px;padding:8px;border:1px solid #c93;background:#fff5e6;font-weight:700}@media print{@page{size:A4 landscape;margin:10mm}}</style></head><body><h1>'+txt(r.title||'LOTO Equipment Isolation Sheet')+'</h1><p><b>Equipment:</b> '+txt(r.equipment)+' · <b>ID:</b> '+txt(r.equipmentId)+' · <b>Location:</b> '+txt(r.location)+' · <b>Date:</b> '+txt(r.date)+'</p>'+(r.photo?'<img src="'+r.photo+'">':'')+'<table><thead><tr><th>#</th><th>Isolation point</th><th>Energy source</th><th>Approved method</th><th>Lock / tag ID</th><th>Authorized person</th><th>Verification</th></tr></thead><tbody>'+pts+'</tbody></table><p class="notice">Documentation only — never infer safe isolation from a photograph. Physical verification and authorized approval are mandatory.</p></body></html>';win.document.write(html);win.document.close();win.focus();setTimeout(()=>win.print(),300)}
function openLotoEditor(existing,refresh){
  const st=existing?clone(existing):{id:null,imsKind:LOTO_KIND,title:'LOTO Equipment Isolation Sheet',equipment:'',equipmentId:'',location:'',date:today(),preparedBy:'',approvedBy:'',status:'Draft',photo:'',points:[],createdAt:now()};
  const body=h('div',{class:'v49-loto-editor'});let m;
  const titleIn=h('input',{'aria-label':'Sheet title',value:st.title||''}),eqIn=h('input',{'aria-label':'Equipment',value:st.equipment||''}),idIn=h('input',{'aria-label':'Equipment ID',value:st.equipmentId||''}),locIn=h('input',{'aria-label':'Location',value:st.location||''}),dateIn=h('input',{type:'date','aria-label':'Date',value:st.date||today()}),prepIn=h('input',{'aria-label':'Prepared by',value:st.preparedBy||''}),apprIn=h('input',{'aria-label':'Approved by',value:st.approvedBy||''});
  const file=h('input',{type:'file',accept:'image/*',hidden:true}),photoHost=h('div',{class:'v49-loto-canvas'}),pointsHost=h('div',{class:'v49-loto-points'});
  file.onchange=async()=>{const f=file.files[0];if(!f)return;try{st.photo=await compressImage(f);draw()}catch(e){toast(e.message,'crit')}};
  function drawPoints(){pointsHost.replaceChildren(...(st.points||[]).map((p,i)=>h('div',{class:'v49-loto-point'},h('strong',{},'#'+(i+1)),h('input',{'aria-label':'Point label '+(i+1),placeholder:'Isolation point / device',value:p.label||'',oninput:e=>p.label=e.target.value}),h('input',{'aria-label':'Energy source '+(i+1),placeholder:'Energy source (electrical, pressure, chemical…)',value:p.energy||'',oninput:e=>p.energy=e.target.value}),h('input',{'aria-label':'Isolation method '+(i+1),placeholder:'Approved isolation method',value:p.method||'',oninput:e=>p.method=e.target.value}),h('input',{'aria-label':'Lock tag ID '+(i+1),placeholder:'Lock ID / Tag ID',value:p.lock||'',oninput:e=>p.lock=e.target.value}),h('input',{'aria-label':'Responsible '+(i+1),placeholder:'Responsible authorized person',value:p.responsible||'',oninput:e=>p.responsible=e.target.value}),h('select',{'aria-label':'Verification status '+(i+1),onchange:e=>p.status=e.target.value},...['Pending','Verified','Removed / restored'].map(x=>h('option',{value:x},x))),h('button',{type:'button',class:'v49-icon-btn danger',title:'Delete point',onclick:()=>{st.points.splice(i,1);draw()}},'×'))));if(!(st.points||[]).length)pointsHost.append(h('p',{class:'v49-empty-small'},'No isolation points yet. Upload a photo then click on the image to place numbered markers.'))}
  function draw(){photoHost.replaceChildren();if(st.photo){const img=h('img',{src:st.photo,alt:'Equipment photo',class:'v49-loto-img'});photoHost.append(img);(st.points||[]).forEach((p,i)=>{const b=h('button',{type:'button',class:'v49-loto-marker',title:p.label||('Point '+(i+1)),style:{left:(p.x*100)+'%',top:(p.y*100)+'%'},onclick:e=>{e.stopPropagation();const del=confirm('Delete isolation point #'+(i+1)+'?');if(del){st.points.splice(i,1);draw()}}},String(i+1));b.setAttribute('aria-label','Isolation point '+(i+1));photoHost.append(b)});photoHost.onclick=e=>{const r=img.getBoundingClientRect();const x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));st.points.push({id:uid(),x,y,label:'Isolation point '+(st.points.length+1),energy:'',method:'',lock:'',responsible:'',status:'Pending'});draw()}}else photoHost.append(h('div',{class:'v49-loto-placeholder'},ic('image'),h('p',{},'Upload an equipment overview photo, panel photo, switch or valve photo to place numbered isolation markers.'),btn('Upload equipment photo',()=>file.click(),true)));drawPoints()}
  body.append(h('section',{class:'v49-section'},h('h3',{},'Equipment and document information'),h('div',{class:'v49-grid-fields'},...[['Sheet title',titleIn],['Equipment',eqIn],['Equipment ID',idIn],['Location',locIn],['Date',dateIn],['Prepared by',prepIn],['Approved by',apprIn]].map(([l,el])=>h('label',{class:'v49-field'},h('span',{},l),el)))),h('section',{class:'v49-section'},h('h3',{},'Equipment isolation diagram'),h('div',{class:'v49-toolbar-editor'},btn('Upload / replace photo',()=>file.click()),btn('Add point manually',()=>{st.points.push({id:uid(),x:.5,y:.5,label:'Isolation point '+(st.points.length+1),energy:'',method:'',lock:'',responsible:'',status:'Pending'});draw()}),file),photoHost),h('section',{class:'v49-section'},h('h3',{},'Isolation points register'),pointsHost),h('p',{class:'v49-warning'},'Documentation only — never infer safe isolation from a photograph. Physical verification by an authorized person and approved equipment-specific procedures are mandatory.'));
  m=modal({title:existing?'Edit LOTO isolation sheet':'New LOTO isolation sheet',size:'wide',body,footer:[btn('Save sheet',async()=>{try{const rec={...st,id:st.id||uid(),title:titleIn.value.trim()||'LOTO Equipment Isolation Sheet',equipment:eqIn.value.trim(),equipmentId:idIn.value.trim(),location:locIn.value.trim(),date:dateIn.value,preparedBy:prepIn.value.trim(),approvedBy:apprIn.value.trim(),updatedAt:now(),createdAt:st.createdAt||now()};await DB.put('contextForms',rec);logAudit('Save LOTO isolation sheet','contextForms',rec.title);m.close();toast('Isolation sheet saved','ok');refresh?.()}catch(e){toast(e.message,'crit')}},true),btn('Print sheet',()=>printLotoSheet({...st,title:titleIn.value,equipment:eqIn.value,equipmentId:idIn.value,location:locIn.value,date:dateIn.value})),btn('Close',()=>m.close())]});
  draw();
}
/* ---------- Wiring ---------- */
R[ROUTE]=renderLibrary;
R[LOTO_ROUTE]=renderLoto;
NAV_LABEL[ROUTE]='Master Forms Library';
NAV_LABEL[LOTO_ROUTE]='LOTO Management Studio';
(function addNav(){
  const g=NAV.find(x=>x.g==='Document Management')||NAV.find(x=>x.g==='Workspace')||NAV[0];
  if(g&&!g.items.some(i=>i.id===ROUTE))g.items.splice(0,0,{id:ROUTE,l:'Master Forms Library'});
  const sg=NAV.find(x=>x.g==='Safety Engineering')||NAV.find(x=>x.g==='Safety Management');
  if(sg&&!sg.items.some(i=>i.id===LOTO_ROUTE))sg.items.push({id:LOTO_ROUTE,l:'LOTO Management Studio'});
  const wg=NAV.find(x=>x.g==='Workspace');
  if(wg&&!wg.items.some(i=>i.id===ROUTE))wg.items.splice(1,0,{id:ROUTE,l:'Master Forms Library'});
})();
async function openRecordById(id){
  const r=await DB.get('contextForms',id).catch(()=>null);
  if(!r)return toast('Source record not found','warn');
  const root=document.querySelector('main.content');
  if(r.imsKind===LOTO_KIND){openLotoEditor(r,()=>renderLoto(root));return}
  if(r.imsKind===KIND){const f=formById(r.templateCode);if(!f)return toast('Template not found for this record','warn');openEditor(f,r,()=>renderLibrary(root));return}
  toast('Source record opened in its module','ok');
}
window.SuriV49={catalog:CAT,openEditor,openPreview,renderLibrary,newDocNumber:makeDocNumber,openRecordById,version:'V49'};
})();
