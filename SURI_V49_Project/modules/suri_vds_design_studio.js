/* SURI V49 — Visual & Engineering Design Studio (Canva + AutoCAD inspired, shared vector model) */
(()=>{
'use strict';
const R=window.s36Routes,ROUTE='suri-v49-design-studio',KIND='suri-v49-design-v1';
const UNITS={mm:1,cm:10,m:1000,in:25.4,ft:304.8};
const UNITSEL=[['mm','Millimeters (mm)'],['cm','Centimeters (cm)'],['m','Meters (m)'],['in','Inches (in)'],['ft','Feet (ft)']];
const SCALES=[10,20,50,100,200,500];
const SHEETS={A4:[297,210],A3:[420,297],A2:[594,420],A1:[841,594],A0:[1189,841]};
const ROUTE_LOTO='suri-loto';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>(p||'o')+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const now=()=>new Date().toISOString();
const today=()=>new Date().toISOString().slice(0,10);
const num=v=>Number.isFinite(Number(v))?Number(v):0;

/* ---------- SVG vector symbol library ---------- */
const sym=(id,name,cat,w,h,svg)=>({id,name,cat,w,h,svg});
const S=[
 // Warehouse & Inventory
 sym('rack','Pallet rack','Warehouse & Inventory',100,60,'<rect x="8" y="8" width="8" height="48"/><rect x="84" y="8" width="8" height="48"/><rect x="8" y="18" width="84" height="5"/><rect x="8" y="34" width="84" height="5"/><rect x="24" y="10" width="18" height="8"/><rect x="58" y="10" width="18" height="8"/><rect x="24" y="23" width="18" height="11"/><rect x="58" y="23" width="18" height="11"/><rect x="24" y="39" width="18" height="16"/><rect x="58" y="39" width="18" height="16"/>'),
 sym('pallet','Pallet','Warehouse & Inventory',100,60,'<rect x="10" y="26" width="80" height="12"/><rect x="16" y="38" width="8" height="14"/><rect x="46" y="38" width="8" height="14"/><rect x="76" y="38" width="8" height="14"/><rect x="16" y="12" width="68" height="14"/>'),
 sym('box','Box / stock','Warehouse & Inventory',100,60,'<polygon points="20,22 50,10 80,22 50,34"/><path d="M20 22v26l30 12 30-12V22"/><path d="M50 34v26"/>'),
 sym('forklift','Forklift','Warehouse & Inventory',100,60,'<rect x="16" y="24" width="34" height="22" rx="3"/><rect x="28" y="12" width="16" height="14"/><circle cx="26" cy="48" r="7"/><circle cx="52" cy="48" r="7"/><path d="M60 14v34h24 M60 34h18"/>'),
 sym('conveyor','Conveyor','Warehouse & Inventory',100,60,'<rect x="6" y="30" width="88" height="10" rx="5"/><circle cx="16" cy="35" r="4"/><circle cx="34" cy="35" r="4"/><circle cx="52" cy="35" r="4"/><circle cx="70" cy="35" r="4"/><circle cx="86" cy="35" r="4"/><rect x="20" y="16" width="16" height="14"/><rect x="56" y="18" width="18" height="12"/>'),
 sym('dock','Loading dock','Warehouse & Inventory',100,60,'<rect x="8" y="28" width="84" height="22"/><path d="M8 28l16-12h52l16 12"/><rect x="30" y="34" width="16" height="16"/><rect x="56" y="34" width="16" height="16"/>'),
 sym('shelf','Shelving unit','Warehouse & Inventory',100,60,'<rect x="10" y="8" width="80" height="46"/><path d="M10 24h80 M10 40h80 M40 8v46 M66 8v46"/>'),
 sym('scanner','Barcode scanner','Warehouse & Inventory',100,60,'<rect x="22" y="18" width="34" height="26" rx="4"/><path d="M26 26h8 M38 26h12 M26 34h20"/><path d="M60 14l14 34 M64 16l12 28 M70 14l12 34"/>'),
 // Office & Welfare
 sym('desk','Office desk','Office & Welfare',100,60,'<rect x="10" y="26" width="80" height="8"/><rect x="16" y="34" width="6" height="18"/><rect x="78" y="34" width="6" height="18"/><rect x="24" y="12" width="24" height="14"/><rect x="58" y="18" width="22" height="8" rx="3"/>'),
 sym('chair','Chair','Office & Welfare',100,60,'<rect x="36" y="12" width="28" height="24" rx="5"/><rect x="32" y="36" width="36" height="7" rx="3"/><path d="M42 43v12 M58 43v12 M50 36v10"/>'),
 sym('meeting','Meeting table','Office & Welfare',100,60,'<rect x="14" y="20" width="72" height="28" rx="12"/><circle cx="26" cy="12" r="6"/><circle cx="44" cy="10" r="6"/><circle cx="62" cy="10" r="6"/><circle cx="78" cy="14" r="6"/><circle cx="26" cy="54" r="6"/><circle cx="44" cy="56" r="6"/><circle cx="62" cy="56" r="6"/><circle cx="78" cy="52" r="6"/>'),
 sym('locker','Locker / cabinet','Office & Welfare',100,60,'<rect x="20" y="8" width="60" height="46"/><path d="M50 8v46 M30 20h10 M60 20h10 M34 34h2 M64 34h2"/>'),
 sym('wc','Restroom','Office & Welfare',100,60,'<rect x="10" y="8" width="80" height="46" rx="2"/><circle cx="35" cy="22" r="5"/><path d="M35 27v18 M25 34h20"/><path d="M62 18v26 M52 18h20 M56 44h12"/>'),
 // Electrical & Mechanical
 sym('panel','Electrical panel','Electrical & Mechanical',100,60,'<rect x="24" y="6" width="52" height="50" rx="4"/><path d="M32 16h36 M32 26h36 M32 36h36"/><circle cx="38" cy="16" r="2"/><circle cx="38" cy="26" r="2"/><circle cx="38" cy="36" r="2"/><path d="M64 16l-8 10h8l-6 10"/>'),
 sym('generator','Generator','Electrical & Mechanical',100,60,'<rect x="10" y="20" width="56" height="30" rx="4"/><rect x="66" y="14" width="24" height="28" rx="3"/><circle cx="30" cy="35" r="9"/><path d="M30 26v18 M21 35h18"/><path d="M72 22h12 M72 30h12"/>'),
 sym('transformer','Transformer','Electrical & Mechanical',100,60,'<rect x="20" y="14" width="60" height="36" rx="5"/><path d="M34 10v44 M50 10v44 M66 10v44"/><circle cx="34" cy="20" r="3"/><circle cx="50" cy="20" r="3"/><circle cx="66" cy="20" r="3"/>'),
 sym('motor','Motor','Electrical & Mechanical',100,60,'<circle cx="42" cy="36" r="18"/><circle cx="42" cy="36" r="7"/><rect x="58" y="28" width="26" height="16" rx="3"/><path d="M74 28v-8 M42 18v-8"/>'),
 sym('pump','Pump','Electrical & Mechanical',100,60,'<circle cx="42" cy="34" r="18"/><polygon points="42,22 52,34 42,46 32,34"/><rect x="10" y="30" width="14" height="8"/><rect x="60" y="30" width="26" height="8"/><path d="M70 38v10h14"/>'),
 sym('ahu','Air handling unit','Electrical & Mechanical',100,60,'<rect x="8" y="14" width="84" height="36" rx="4"/><circle cx="28" cy="32" r="11"/><path d="M28 21v22 M17 32h22"/><rect x="48" y="20" width="34" height="24"/><path d="M52 26h26 M52 32h26 M52 38h26"/>'),
 sym('tank','Tank / vessel','Electrical & Mechanical',100,60,'<rect x="22" y="14" width="56" height="36" rx="12"/><path d="M22 30h56 M36 10v8 M64 10v8 M36 50v6 M64 50v6"/>'),
 sym('valve','Pipe valve','Electrical & Mechanical',100,60,'<path d="M6 30h88"/><polygon points="34,16 66,30 34,44"/><polygon points="66,16 34,30 66,44"/><circle cx="50" cy="30" r="4"/>'),
 // Construction Equipment
 sym('crane','Tower crane','Construction Equipment',100,60,'<path d="M24 56V12 M12 20h76 M24 12l-12 8 M24 12l16 8 M68 20v18 M68 38h-8v6h16v-6z"/><path d="M16 56h16"/>'),
 sym('excavator','Excavator','Construction Equipment',100,60,'<rect x="10" y="38" width="44" height="14" rx="6"/><rect x="18" y="22" width="26" height="16"/><path d="M44 26l24-10 6 8-18 14"/><path d="M68 14l10 14-8 8-8-10"/>'),
 sym('bulldozer','Bulldozer','Construction Equipment',100,60,'<rect x="12" y="40" width="60" height="12" rx="5"/><rect x="22" y="22" width="32" height="18"/><path d="M12 32h-6v22h10z M74 32h12v20H74"/>'),
 sym('mixer','Concrete mixer','Construction Equipment',100,60,'<rect x="8" y="34" width="22" height="16" rx="3"/><ellipse cx="62" cy="28" rx="24" ry="18"/><path d="M50 12l16 32 M70 14l-12 30"/><circle cx="20" cy="52" r="6"/><circle cx="48" cy="52" r="6"/><circle cx="72" cy="52" r="6"/>'),
 sym('dtruck','Dump truck','Construction Equipment',100,60,'<rect x="12" y="18" width="44" height="22"/><path d="M6 18h58"/><rect x="58" y="24" width="26" height="16"/><circle cx="26" cy="48" r="7"/><circle cx="70" cy="48" r="7"/>'),
 sym('scaffold','Scaffold','Scaffolding',100,60,'<rect x="16" y="8" width="68" height="42"/><path d="M16 22h68 M16 36h68 M16 8l68 42 M84 8L16 50"/>'),
 // Civil / Structural
 sym('road','Road segment','Civil Engineering',100,60,'<rect x="4" y="16" width="92" height="30"/><path d="M8 31h10 M28 31h10 M48 31h10 M68 31h10 M88 31h4"/>'),
 sym('drain','Drain','Plumbing & Drainage',100,60,'<rect x="20" y="14" width="60" height="32" rx="3"/><path d="M30 20v20 M40 20v20 M50 20v20 M60 20v20 M70 20v20"/>'),
 sym('manhole','Manhole','Civil Engineering',100,60,'<circle cx="50" cy="32" r="22"/><circle cx="50" cy="32" r="15"/><path d="M28 32h44 M50 10v44"/>'),
 sym('trench','Trench','Excavation',100,60,'<path d="M4 46h18l12-28h32l12 28h18"/><path d="M26 46h48 M30 38h40 M34 30h32"/>'),
 sym('column','Column','Structural Components',100,60,'<rect x="34" y="6" width="32" height="48"/><rect x="30" y="6" width="40" height="6"/><rect x="30" y="48" width="40" height="6"/><path d="M38 12v36 M50 12v36 M62 12v36"/>'),
 sym('beam','Beam','Structural Components',100,60,'<rect x="6" y="18" width="88" height="24"/><path d="M6 24h88 M6 36h88 M16 24v12 M34 24v12 M52 24v12 M70 24v12 M84 24v12"/>'),
 sym('footing','Footing','Structural Components',100,60,'<rect x="16" y="34" width="68" height="16"/><rect x="38" y="10" width="24" height="24"/><path d="M28 42h44"/>'),
 sym('truss','Truss','Structural Components',100,60,'<polygon points="8,44 50,12 92,44"/><path d="M8 44h84 M28 30l22 14 22-14 M50 12v32"/>'),
 // Safety & Emergency
 sym('firstaid','First aid','Safety & Emergency',100,60,'<rect x="12" y="14" width="76" height="34" rx="5"/><path d="M42 22h16v6h6v10h-6v6H42v-6h-6V28h6z"/>'),
 sym('eyewash','Eyewash station','Safety & Emergency',100,60,'<rect x="26" y="10" width="32" height="20"/><path d="M42 30v14 M26 44h32"/><circle cx="26" cy="40" r="4"/><circle cx="58" cy="40" r="4"/><path d="M26 44l-6 8 M58 44l6 8"/>'),
 sym('shower','Safety shower','Safety & Emergency',100,60,'<path d="M30 52V14h24"/><rect x="22" y="10" width="28" height="8" rx="3"/><path d="M36 26v6 M44 26v6 M50 38v10 M42 38v10 M34 38v10"/>'),
 sym('assembly','Assembly point','Safety & Emergency',100,60,'<polygon points="50,6 92,34 74,34 74,54 26,54 26,34 8,34"/><circle cx="50" cy="30" r="6"/><path d="M50 36v10 M42 40h16"/>'),
 sym('ppe','PPE station','Safety & Emergency',100,60,'<rect x="14" y="10" width="72" height="40" rx="4"/><circle cx="36" cy="28" r="9"/><path d="M22 42h28 M60 18l8 12h-16z M54 42h24"/>'),
 sym('ext','Fire extinguisher','Fire Protection',100,60,'<rect x="38" y="18" width="24" height="34" rx="5"/><rect x="42" y="8" width="16" height="10"/><path d="M42 12H26 M58 12h12l4 8 M42 26h16"/>'),
 sym('hydrant','Fire hydrant','Fire Protection',100,60,'<rect x="38" y="14" width="24" height="38" rx="4"/><circle cx="50" cy="26" r="5"/><path d="M24 30h14 M62 30h14 M34 52h32"/>'),
 sym('sprinkler','Sprinkler','Fire Protection',100,60,'<path d="M50 8v18"/><circle cx="50" cy="30" r="6"/><path d="M30 42l-8 8 M70 42l8 8 M50 40v14 M38 34l-10 2 M62 34l10 2"/>'),
 sym('alarm','Fire alarm','Fire Protection',100,60,'<circle cx="50" cy="30" r="20"/><path d="M36 30a14 14 0 0 1 28 0 M42 30a8 8 0 0 1 16 0"/><path d="M50 10v4 M26 14l4 4 M74 14l-4 4"/>'),
 sym('hose','Fire hose cabinet','Fire Protection',100,60,'<rect x="14" y="8" width="72" height="46" rx="3"/><circle cx="44" cy="30" r="14"/><circle cx="44" cy="30" r="7"/><path d="M58 30h18v12 M68 18h10"/>'),
 // Traffic
 sym('cone','Traffic cone','Traffic Management',100,60,'<polygon points="50,8 34,52 66,52"/><path d="M42 24h16 M38 38h24"/><rect x="24" y="52" width="52" height="6"/>'),
 sym('barrier','Barrier','Traffic Management',100,60,'<rect x="8" y="22" width="84" height="12"/><path d="M8 28h84" stroke-dasharray="8 6"/><rect x="18" y="34" width="6" height="18"/><rect x="76" y="34" width="6" height="18"/>'),
 sym('sign','Traffic sign','Traffic Management',100,60,'<polygon points="50,6 92,50 8,50"/><path d="M50 18v26 M50 30v6"/><rect x="46" y="50" width="8" height="8"/>'),
 sym('crossing','Pedestrian crossing','Traffic Management',100,60,'<rect x="6" y="10" width="88" height="40"/><path d="M16 14v32 M28 14v32 M40 14v32 M52 14v32 M64 14v32 M76 14v32"/>'),
 sym('arrowboard','Arrow board','Traffic Management',100,60,'<rect x="14" y="10" width="72" height="34" rx="3"/><path d="M26 27h36 M52 17l12 10-12 10"/><rect x="46" y="44" width="8" height="12"/>'),
 sym('parking','Parking','Traffic Management',100,60,'<rect x="10" y="8" width="80" height="44" rx="4"/><path d="M38 42V18h12a8 8 0 0 1 0 16H38"/>'),
 // Environmental
 sym('tree','Tree / vegetation','Environmental Management',100,60,'<circle cx="50" cy="24" r="18"/><path d="M50 42v14 M42 50h16 M34 28a16 16 0 0 1 32 0"/>'),
 sym('bin','Waste bin','Environmental Management',100,60,'<path d="M26 22h48l-5 32H31z"/><rect x="22" y="16" width="56" height="6"/><path d="M40 30v16 M50 30v16 M60 30v16"/>'),
 sym('recycle','Recycling station','Environmental Management',100,60,'<rect x="18" y="16" width="64" height="36" rx="4"/><path d="M36 26l8-6 8 6v10H36z M52 26l8-6 8 6v10H52z M44 26l-8-6-8 6v10h16z"/>'),
 sym('spill','Spill kit','Environmental Management',100,60,'<rect x="18" y="20" width="64" height="32" rx="4"/><path d="M34 20V12h32v8 M38 34h24 M50 24v20"/>'),
 // Plumbing / Drainage
 sym('pipe','Pipe','Plumbing & Drainage',100,60,'<path d="M8 24h38v24h46"/><rect x="18" y="16" width="8" height="16"/><rect x="78" y="40" width="8" height="16"/>'),
 sym('wtank','Water tank','Plumbing & Drainage',100,60,'<rect x="20" y="14" width="60" height="36" rx="8"/><path d="M20 26h60 M34 10v6 M66 10v6 M34 50v6 M66 50v6"/><path d="M38 36h24"/>'),
 // Lifting
 sym('hook','Crane hook','Lifting Operations',100,60,'<path d="M50 8v20"/><path d="M50 28c-16 0-18 22-2 22 12 0 14-12 6-16"/><path d="M40 8h20"/>'),
 sym('spreader','Spreader beam','Lifting Operations',100,60,'<rect x="10" y="26" width="80" height="10"/><path d="M50 12v14 M20 36l-4 14 M80 36l4 14 M20 50h-6 M80 50h6"/>'),
 sym('sling','Sling','Lifting Operations',100,60,'<path d="M50 8v12 M28 20h44 M28 20l22 32 22-32"/><circle cx="50" cy="20" r="4"/><path d="M50 52v-8"/>'),
 // Excavation
 sym('trenchbox','Trench box','Excavation',100,60,'<rect x="18" y="12" width="64" height="40"/><path d="M18 22h64 M18 42h64 M30 12v40 M70 12v40"/>'),
 sym('shoring','Shoring','Excavation',100,60,'<path d="M14 52V12 M14 22h72 M14 40h72"/><path d="M86 12v40 M14 22l72 18 M14 40l72-18"/>'),
 // LOTO
 sym('lock','Lockout lock','LOTO Isolation',100,60,'<rect x="30" y="26" width="40" height="26" rx="4"/><path d="M38 26v-8a12 12 0 0 1 24 0v8"/><circle cx="50" cy="38" r="4"/><path d="M50 42v5"/>'),
 sym('tag','Lockout tag','LOTO Isolation',100,60,'<polygon points="22,12 70,12 86,30 70,48 22,48"/><circle cx="32" cy="24" r="3"/><path d="M44 24h28 M44 34h22"/>'),
 sym('switch','Isolation switch','LOTO Isolation',100,60,'<rect x="24" y="8" width="52" height="46" rx="4"/><circle cx="50" cy="31" r="11"/><path d="M50 31l12-10 M28 16h44"/>'),
 sym('lockpoint','Isolation marker','LOTO Isolation',100,60,'<circle cx="50" cy="30" r="22"/><path d="M50 14v32 M34 30h32"/>'),
 // Organizational charts
 sym('orgperson','Organization position','Organizational Charts',100,60,'<rect x="14" y="22" width="72" height="28" rx="4"/><circle cx="30" cy="36" r="8"/><path d="M42 30h34 M42 38h26"/>'),
 sym('orgunit','Organization unit','Organizational Charts',100,60,'<rect x="12" y="12" width="76" height="36" rx="4"/><path d="M24 30h52 M24 38h34"/>'),
 sym('connector','Org connector','Organizational Charts',100,60,'<path d="M50 8v14 M20 36V22h60v14 M20 36v12 M50 22v26 M80 36v12"/>'),
 // Process flowcharts
 sym('process','Process step','Process Flowcharts',100,60,'<rect x="12" y="14" width="76" height="32" rx="4"/><path d="M24 30h50"/>'),
 sym('decision','Decision','Process Flowcharts',100,60,'<polygon points="50,8 90,30 50,52 10,30"/><path d="M38 30h24"/>'),
 sym('terminator','Start / end','Process Flowcharts',100,60,'<rect x="12" y="16" width="76" height="28" rx="14"/><path d="M32 30h36"/>'),
 sym('flowarrow','Flow arrow','Process Flowcharts',100,60,'<path d="M10 30h58 M52 18l16 12-16 12"/>'),
 // Document design
 sym('doc','Document page','Document Designer',100,60,'<path d="M28 6h32l14 14v34H28z"/><path d="M60 6v14h14 M36 28h28 M36 36h28 M36 44h18"/>'),
 sym('form','Form sheet','Document Designer',100,60,'<rect x="20" y="6" width="60" height="48"/><path d="M28 16h44 M28 26h44 M28 36h44 M28 46h28 M60 42h12"/>'),
 sym('titleblock','Title block','Document Designer',100,60,'<rect x="6" y="30" width="88" height="24"/><path d="M6 42h88 M36 30v24 M64 30v24 M28 36h8 M46 36h18 M74 36h12"/>'),
 sym('stamp','Approval stamp','Document Designer',100,60,'<circle cx="50" cy="30" r="22"/><circle cx="50" cy="30" r="16"/><path d="M40 30h20 M50 20v20"/>'),
 // Safety signage
 sym('exit','Exit sign','Safety Signs',100,60,'<rect x="8" y="10" width="84" height="38" rx="3"/><path d="M26 30h24 M42 20l12 10-12 10 M64 20v20 M64 20h12 M64 30h10 M64 40h12"/>'),
 sym('warning','Warning sign','Safety Signs',100,60,'<polygon points="50,6 94,52 6,52"/><path d="M50 22v16 M50 44v2"/>'),
 sym('mandatory','Mandatory sign','Safety Signs',100,60,'<circle cx="50" cy="30" r="24"/><rect x="38" y="22" width="24" height="16" rx="3"/><path d="M44 30h12"/>'),
 sym('prohibition','Prohibition sign','Safety Signs',100,60,'<circle cx="50" cy="30" r="24"/><path d="M32 12l36 36"/><rect x="38" y="24" width="24" height="12"/>')
];

/* ---------- Templates ---------- */
const TEMPLATES=[
 {id:'warehouse',name:'Warehouse Floor Plan',desc:'Racks, pallets, forklift, loading dock, aisles and equipment layers',sheet:[1100,760],scale:100,units:'mm',mode:'engineering',items:[['rack',80,90,150,90],['rack',80,250,150,90],['rack',300,90,150,90],['rack',300,250,150,90],['pallet',520,120,70,50],['pallet',620,120,70,50],['forklift',760,360,100,70],['dock',820,610,150,80],['box',520,260,60,50],['conveyor',500,480,260,60],['ext',940,90,55,55]]},
 {id:'construction',name:'Construction Site Layout',desc:'Crane, excavator, gate, site office, storage and safety points',sheet:[1200,820],scale:200,units:'mm',mode:'engineering',items:[['crane',250,220,170,110],['excavator',650,280,150,90],['dtruck',760,520,150,80],['desk',920,120,120,70],['assembly',1040,650,80,70],['firstaid',980,420,80,65],['ext',420,620,55,55],['fence',100,680,900,48]]},
 {id:'office',name:'Office Layout',desc:'Workstations, meeting table, lockers, reception and welfare areas',sheet:[1000,700],scale:50,units:'mm',mode:'creative',items:[['desk',120,120,140,80],['desk',300,120,140,80],['desk',480,120,140,80],['chair',170,220,55,55],['chair',350,220,55,55],['meeting',620,120,190,100],['locker',120,360,100,90],['wc',850,360,110,100],['desk',120,520,150,80],['chair',175,620,55,55]]},
 {id:'evacuation',name:'Emergency Evacuation Plan',desc:'Exit routes, assembly point, extinguishers, hydrants and alarms',sheet:[1100,760],scale:100,units:'mm',mode:'engineering',items:[['exit',80,80,110,70],['exit',900,620,110,70],['assembly',500,330,100,90],['ext',220,520,60,60],['ext',760,180,60,60],['hydrant',650,560,65,65],['alarm',920,180,55,55],['road',120,300,760,70]]},
 {id:'traffic',name:'Traffic Management Plan',desc:'Cones, barriers, signage, crossing and vehicle routes',sheet:[1200,760],scale:200,units:'mm',mode:'engineering',items:[['road',80,280,1040,140],['cone',160,460,55,55],['cone',320,460,55,55],['barrier',470,440,140,60],['sign',680,490,70,65],['crossing',820,290,150,80],['arrowboard',980,440,110,70],['parking',160,100,90,65]]},
 {id:'lifting',name:'Lifting Plan',desc:'Crane hook, spreader beam, rigging and exclusion zone',sheet:[1000,760],scale:100,units:'mm',mode:'engineering',items:[['crane',140,240,180,120],['hook',520,160,90,90],['spreader',500,330,190,85],['sling',430,430,120,75],['barrier',640,520,150,65],['cone',460,590,50,55]]},
 {id:'excavation',name:'Excavation Layout',desc:'Trench, shoring, trench box, ladder, spoil and barriers',sheet:[1050,720],scale:100,units:'mm',mode:'engineering',items:[['trench',160,280,620,160],['trenchbox',250,300,120,100],['shoring',440,290,130,100],['barrier',200,500,520,55],['cone',820,340,55,55],['dtruck',760,470,130,75]]},
 {id:'scaffold',name:'Scaffolding Layout',desc:'Scaffold frames, mobile tower, guardrails and access',sheet:[900,680],scale:50,units:'mm',mode:'engineering',items:[['scaffold',140,180,170,120],['scaffold',350,180,170,120],['scaffold',560,180,170,120],['scaffold',260,380,130,95],['barrier',140,520,560,55]]},
 {id:'electrical',name:'Electrical Layout',desc:'Panels, generators, transformers, motors and cable routing',sheet:[1100,720],scale:100,units:'mm',mode:'engineering',items:[['panel',140,140,110,80],['generator',360,140,150,85],['transformer',620,140,140,85],['motor',820,160,95,75],['panel',200,440,110,80],['motor',600,440,95,75],['valve',860,420,85,65]]},
 {id:'mechanical',name:'Mechanical Layout',desc:'Pumps, AHUs, tanks, valves and plant room arrangement',sheet:[1100,720],scale:100,units:'mm',mode:'engineering',items:[['pump',160,160,120,80],['pump',360,160,120,80],['ahu',620,140,170,95],['tank',200,420,130,100],['valve',460,460,85,65],['pipe',160,560,480,60],['motor',860,320,95,75]]},
 {id:'environment',name:'Environmental Layout',desc:'Waste stations, spill kits, trees and monitoring points',sheet:[1050,720],scale:100,units:'mm',mode:'creative',items:[['tree',120,120,80,80],['tree',280,120,80,80],['bin',480,140,80,65],['recycle',640,140,90,70],['spill',820,140,85,65],['bin',360,460,80,65],['tree',760,480,80,80],['spill',160,500,85,65]]},
 {id:'org',name:'Table of Organization',desc:'Org units, positions and reporting connectors',sheet:[1100,720],scale:50,units:'mm',mode:'creative',items:[['orgperson',460,80,170,85],['connector',220,190,600,90],['orgperson',160,300,170,85],['orgperson',420,300,170,85],['orgperson',680,300,170,85],['orgunit',160,500,170,85],['orgunit',420,500,170,85],['orgunit',680,500,170,85]]},
 {id:'document',name:'Document Designer',desc:'Document sheet, form blocks, title block and approval stamp',sheet:[840,594],scale:1,units:'mm',mode:'creative',items:[['doc',300,80,240,150],['form',280,280,280,180],['titleblock',480,470,300,85],['stamp',100,480,100,80]]},
 {id:'loto',name:'LOTO Isolation Diagram',desc:'Equipment isolation points, switches, locks and tags',sheet:[1050,720],scale:100,units:'mm',mode:'engineering',items:[['switch',160,160,120,85],['lock',360,300,90,70],['tag',540,300,100,70],['lockpoint',360,180,60,60],['lockpoint',700,420,60,60],['warning',820,160,80,75]]},
 {id:'fire',name:'Fire Protection Layout',desc:'Extinguishers, hydrants, sprinklers, alarms and hose cabinets',sheet:[1100,740],scale:100,units:'mm',mode:'engineering',items:[['ext',150,160,65,65],['ext',760,160,65,65],['hydrant',460,160,70,70],['sprinkler',300,360,60,60],['sprinkler',640,360,60,60],['alarm',860,400,60,60],['hose',200,520,95,75],['exit',820,560,105,70]]},
 {id:'logistics',name:'Site Logistics Plan',desc:'Loading dock, trucks, storage, routes and material laydown',sheet:[1150,780],scale:200,units:'mm',mode:'engineering',items:[['dock',160,160,180,95],['dtruck',460,160,150,80],['rack',720,150,160,95],['rack',720,330,160,95],['pallet',240,440,80,60],['forklift',560,480,120,80],['road',120,620,880,80]]},
 {id:'process',name:'Process Flow Designer',desc:'Process steps, decisions, start/end and flow arrows',sheet:[1050,720],scale:1,units:'mm',mode:'creative',items:[['terminator',120,90,170,85],['flowarrow',310,110,80,55],['process',410,90,170,85],['flowarrow',600,110,80,55],['decision',700,70,170,110],['process',700,330,170,85],['process',410,330,170,85],['flowarrow',610,350,70,55]]},
 {id:'fishbone',name:'Fishbone Diagram',desc:'Effect box, spine, cause branches and categories',sheet:[1100,680],scale:1,units:'mm',mode:'creative',items:[['process',820,270,180,100],['flowarrow',90,285,700,55],['connector',180,110,60,180],['connector',420,110,60,180],['connector',660,110,60,180]]},
 {id:'signage',name:'Safety Signage Designer',desc:'Warning, mandatory, prohibition, exit and emergency signage',sheet:[1000,680],scale:50,units:'mm',mode:'creative',items:[['warning',150,150,100,90],['mandatory',340,150,100,90],['prohibition',530,150,100,90],['exit',720,150,110,80],['ext',150,380,85,80],['assembly',340,380,90,85],['firstaid',530,380,85,80],['eyewash',720,380,90,85]]},
 {id:'custom',name:'Custom Engineering Drawing',desc:'Blank A3 engineering sheet with grid, layers and title block',sheet:[594,420],scale:100,units:'mm',mode:'engineering',items:[['titleblock',320,330,230,70]]}
];

function loadSaved(){try{return JSON.parse(localStorage.getItem('suri.vds.saved')||'[]')}catch(e){return[]}}
function saveSavedList(v){try{localStorage.setItem('suri.vds.saved',JSON.stringify(v))}catch(e){}}
const DEFAULT_LAYERS=[
 {id:'walls',name:'Walls',color:'#334155',visible:true,locked:false,opacity:1,lineStyle:'solid',lineWeight:3},
 {id:'equipment',name:'Equipment',color:'#2563eb',visible:true,locked:false,opacity:1,lineStyle:'solid',lineWeight:2},
 {id:'storage',name:'Storage',color:'#0891b2',visible:true,locked:false,opacity:1,lineStyle:'solid',lineWeight:2},
 {id:'pedestrian',name:'Pedestrian Routes',color:'#16a34a',visible:true,locked:false,opacity:1,lineStyle:'dashed',lineWeight:2},
 {id:'vehicle',name:'Vehicle Routes',color:'#d97706',visible:true,locked:false,opacity:1,lineStyle:'dashed',lineWeight:3},
 {id:'emergency',name:'Emergency Equipment',color:'#dc2626',visible:true,locked:false,opacity:1,lineStyle:'solid',lineWeight:2},
 {id:'dimensions',name:'Dimensions',color:'#64748b',visible:true,locked:false,opacity:1,lineStyle:'solid',lineWeight:1},
 {id:'annotations',name:'Annotations',color:'#7c3aed',visible:true,locked:false,opacity:1,lineStyle:'solid',lineWeight:1},
 {id:'electrical',name:'Electrical Systems',color:'#ca8a04',visible:true,locked:false,opacity:1,lineStyle:'solid',lineWeight:2},
 {id:'mechanical',name:'Mechanical Systems',color:'#0d9488',visible:true,locked:false,opacity:1,lineStyle:'solid',lineWeight:2},
 {id:'references',name:'Imported References',color:'#64748b',visible:true,locked:true,opacity:.65,lineStyle:'solid',lineWeight:1}
];
function layerById(d,id){return d.layers.find(l=>l.id===id)||d.layers[0]}
function activeLayer(d){return d.layers.find(l=>l.id===d.activeLayer)||d.layers.find(l=>!l.locked)||d.layers[0]}
function nextDocNumber(){let seq=1;try{const y=new Date().getFullYear(),k='suri.v49.design.seq.'+y;seq=(Number(localStorage.getItem(k))||0)+1;localStorage.setItem(k,String(seq));return 'SURI-DSG-'+y+'-'+String(seq).padStart(4,'0')}catch(e){return 'SURI-DSG-'+new Date().getFullYear()+'-0001'}}
function fmtLen_real(w,scale,units){const f=UNITS[units]||1;return Number(w*scale/f).toLocaleString(undefined,{maximumFractionDigits:2})}
function newDesign(tplId){
  const tpl=TEMPLATES.find(t=>t.id===tplId)||TEMPLATES[19];
  const layers=DEFAULT_LAYERS.map(l=>({...l}));
  if(tpl.id==='loto'&&!layers.some(l=>l.id==='loto'))layers.push({id:'loto',name:'LOTO Isolation Points',color:'#e11d48',visible:true,locked:false,opacity:1,lineStyle:'solid',lineWeight:2});
  const objs=[];
  (tpl.items||[]).forEach(([sid,x,y,w,h])=>{const symDef=S.find(s=>s.id===sid);if(!symDef)return;const lay=tpl.id==='loto'&&sid==='lockpoint'?'loto':(/ext|hydrant|alarm|hose|assembly|firstaid/.test(sid)?'emergency':/rack|pallet|box|shelf|dock|conveyor/.test(sid)?'storage':/panel|generator|transformer|motor|switch/.test(sid)?'electrical':/pump|ahu|tank|valve/.test(sid)?'mechanical':/tree|bin|recycle|spill/.test(sid)?'annotations':'equipment');objs.push(makeObj('symbol',{symbolId:sid,name:symDef.name,category:symDef.cat,x,y,w,h,layerId:lay,stroke:layers.find(l=>l.id===lay)?.color||'#2563eb'}))});
  if(tpl.id==='loto'){objs.push(makeObj('text',{x:60,y:40,w:360,h:34,label:'LOTO ISOLATION DIAGRAM — Verify physically before work',stroke:'#7a4a06',layerId:'annotations'}))}
  if(tpl.id==='warehouse'){
    const wallOpt={layerId:'walls',stroke:'#334155',strokeWidth:4,fill:'transparent',category:'Walls'};
    objs.push(makeObj('wall',{x:40,y:40,w:1020,h:10,name:'North wall',...wallOpt}));
    objs.push(makeObj('wall',{x:40,y:710,w:1020,h:10,name:'South wall',...wallOpt}));
    objs.push(makeObj('wall',{x:40,y:40,w:10,h:680,name:'West wall',...wallOpt}));
    objs.push(makeObj('wall',{x:1050,y:40,w:10,h:680,name:'East wall',...wallOpt}));
    objs.push(makeObj('wall',{x:40,y:570,w:760,h:8,name:'Warehouse partition',...wallOpt}));
    objs.push(makeObj('line',{x:70,y:470,w:930,h:0,points:[[0,0],[1,0]],stroke:'#16a34a',strokeWidth:3,lineStyle:'dashed',layerId:'pedestrian',name:'Pedestrian aisle',category:'Pedestrian Routes'}));
    objs.push(makeObj('text',{x:72,y:478,w:120,h:18,label:'PEDESTRIAN AISLE',stroke:'#16a34a',fontSize:11,layerId:'annotations',category:'Annotation'}));
    objs.push(makeObj('line',{x:70,y:620,w:900,h:0,points:[[0,0],[1,0]],stroke:'#d97706',strokeWidth:4,lineStyle:'dashed',layerId:'vehicle',name:'Vehicle route',category:'Vehicle Routes'}));
    objs.push(makeObj('text',{x:72,y:632,w:120,h:18,label:'FORKLIFT / VEHICLE ROUTE',stroke:'#d97706',fontSize:11,layerId:'annotations',category:'Annotation'}));
    objs.push(makeObj('text',{x:70,y:58,w:260,h:22,label:'STORAGE AREA A — PALLET RACKS',stroke:'#2563eb',fontSize:13,layerId:'annotations',category:'Annotation'}));
    objs.push(makeObj('text',{x:820,y:58,w:190,h:22,label:'LOADING / RECEIVING',stroke:'#2563eb',fontSize:13,layerId:'annotations',category:'Annotation'}));
    objs.push(makeObj('dimension',{x:40,y:26,w:1020,h:20,label:fmtLen_real(1020,tpl.scale||100,tpl.units||'mm')+' '+(tpl.units||'mm'),stroke:'#64748b',strokeWidth:1.2,layerId:'dimensions',category:'Dimension'}));
    objs.push(makeObj('dimension',{x:18,y:40,w:20,h:680,rotation:0,label:fmtLen_real(680,tpl.scale||100,tpl.units||'mm')+' '+(tpl.units||'mm'),stroke:'#64748b',strokeWidth:1.2,layerId:'dimensions',category:'Dimension'}));
    objs.push(makeObj('rect',{x:930,y:160,w:90,h:400,name:'First aid / emergency zone',stroke:'#dc2626',strokeWidth:2,fill:'#fee2e2',opacity:.35,layerId:'emergency',category:'Emergency Equipment'}));
  }
  const d={id:null,imsKind:KIND,title:tpl.name,drawingNumber:nextDocNumber(),revision:'00',company:'',project:'',department:tpl.id==='loto'?'Safety Engineering':'Engineering',scale:tpl.scale||100,units:tpl.units||'mm',status:'Draft',preparedBy:'',checkedBy:'',approvedBy:'',date:today(),mode:tpl.mode||'engineering',minor:'',notes:'Conceptual drawing — verify dimensions and engineering requirements before construction or fabrication.',activeLayer:layers.find(l=>!l.locked)?.id||'equipment',layers,pages:[{id:uid('p'),name:'Page 1',width:(tpl.sheet?.[0]||1100),height:(tpl.sheet?.[1]||760),grid:20,snap:true,objects:objs}],currentPage:0,createdAt:now(),updatedAt:now()};
  objs.forEach(o=>o.layerId=layerById(d,o.layerId)?o.layerId:d.layers[0].id);
  return d;
}
function makeObj(type,o={}){
  const base={id:uid('obj'),type,name:o.name||type,category:o.category||'Drafting',layerId:o.layerId||'equipment',x:num(o.x),y:num(o.y),w:Math.max(4,num(o.w)||80),h:Math.max(4,num(o.h)||60),rotation:num(o.rotation)||0,fill:o.fill||'transparent',stroke:o.stroke||'#2563eb',strokeWidth:o.strokeWidth==null?2:num(o.strokeWidth),opacity:o.opacity==null?1:num(o.opacity),locked:!!o.locked,visible:o.visible!==false,label:o.label||'',props:o.props||{},link:o.link||{},symbolId:o.symbolId||'',points:o.points||null,src:o.src||'',srcName:o.srcName||'',fontSize:o.fontSize||14,lineStyle:o.lineStyle||'solid',measureUnit:o.measureUnit||''};
  if(type==='line')base.points=base.points||[[0,0],[1,1]];
  if(type==='polyline'||type==='freehand'||type==='leader')base.points=base.points||[[0,0],[.5,0],[1,1]];
  if(type==='arc')base.points=base.points||null;
  if(type==='dimension')base.name='Dimension';
  return base;
}
function clone(x){return JSON.parse(JSON.stringify(x))}

/* ---------- Runtime state ---------- */
let rootEl=null,rootState=null,pendingFile=null;
const state={design:null,sel:new Set(),tool:'select',zoom:.72,leftCat:'All',libQ:'',rightTab:'props',leftOpen:(()=>{try{const p=JSON.parse(localStorage.getItem('suri.vds.panels')||'null');return p?!!p.left:false}catch(e){return false}})(),rightOpen:(()=>{try{const p=JSON.parse(localStorage.getItem('suri.vds.panels')||'null');return p?!!p.right:false}catch(e){return false}})(),undo:[],redo:[],dirty:false,timer:null,clipboard:null,drag:null,grid:true,ortho:false,snap:true,prec:2,panning:false,recent:[],favorites:[]};
try{state.recent=JSON.parse(localStorage.getItem('suri.vds.recent')||'[]');state.favorites=JSON.parse(localStorage.getItem('suri.vds.fav')||'[]')}catch(e){}

function page(){return state.design.pages[state.design.currentPage]}
function selectedObjects(){return (page()?.objects||[]).filter(o=>state.sel.has(o.id))}
function firstSel(){return (page()?.objects||[]).find(o=>state.sel.has(o.id))}
function unitFactor(){return UNITS[state.design.units]||1}
function realLength(sheetUnits){return sheetUnits*(Number(state.design.scale)||1)/unitFactor()}
function fmtLen(v){return Number(v).toLocaleString(undefined,{maximumFractionDigits:state.prec,minimumFractionDigits:0})}
function unitLabel(){return state.design.units||'mm'}

function pushHistory(){if(!state.design)return;state.undo.push(JSON.stringify(state.design));if(state.undo.length>40)state.undo.shift();state.redo=[]}
function undo(){if(!state.undo.length)return;state.redo.push(JSON.stringify(state.design));state.design=JSON.parse(state.undo.pop());state.sel.clear();renderAll();scheduleAutosave()}
function redo(){if(!state.redo.length)return;state.undo.push(JSON.stringify(state.design));state.design=JSON.parse(state.redo.pop());state.sel.clear();renderAll();scheduleAutosave()}
function markDirty(){state.dirty=true;state.design.updatedAt=now();const el=rootEl?.querySelector('[data-autosave]');if(el)el.textContent='Unsaved changes…';scheduleAutosave()}
function scheduleAutosave(){clearTimeout(state.timer);state.timer=setTimeout(()=>{try{localStorage.setItem('suri.vds.autosave',JSON.stringify({design:state.design,at:Date.now()}));state.dirty=false;const el=rootEl?.querySelector('[data-autosave]');if(el)el.textContent='Autosaved '+new Date().toLocaleTimeString()}catch(e){}},650)}

async function saveDesign(){if(!state.design)return;state.design.updatedAt=now();if(!state.design.drawingNumber){state.design.drawingNumber=nextDocNumber()}if(!state.design.id){state.design.id=uid('dsg');state.design.createdAt=now()}
  await DB.put('contextForms',state.design);try{if(typeof logAudit==='function')logAudit('Save design studio drawing','contextForms',state.design.title+' · '+state.design.drawingNumber)}catch(e){}
  saveSavedList([{id:state.design.id,title:state.design.title,drawingNumber:state.design.drawingNumber,updatedAt:state.design.updatedAt},...loadSaved().filter(x=>x.id!==state.design.id)].slice(0,40));
  state.dirty=false;state.undo=[];state.redo=[];const el=rootEl?.querySelector('[data-autosave]');if(el)el.textContent='Saved '+new Date().toLocaleTimeString();toast('Design saved','ok');renderAll();
}
async function openSavedDesign(id){try{const r=await DB.get('contextForms',id);if(!r||r.imsKind!==KIND)return toast('Saved design not found','warn');state.design=r;if(!state.design.layers)state.design.layers=clone(DEFAULT_LAYERS);if(!state.design.pages)state.design.pages=[{id:uid('p'),name:'Page 1',width:1100,height:760,grid:20,snap:true,objects:r.objects||[]}];state.design.currentPage=state.design.currentPage||0;state.sel.clear();state.undo=[];state.redo=[];renderAll();toast('Opened '+state.design.title,'ok')}catch(e){toast('Unable to open design: '+e.message,'crit')}}

/* ---------- Geometry helpers ---------- */
function rotPoint(x,y,cx,cy,deg){const a=(Number(deg)||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a),dx=x-cx,dy=y-cy;return [cx+dx*c-dy*s,cy+dx*s+dy*c]}
function objCenter(o){return [o.x+o.w/2,o.y+o.h/2]}
function hitObj(o,px,py){if(!o.visible||o.locked)return false;const l=layerById(state.design,o.layerId);if(!l||!l.visible||l.locked)return false;const [cx,cy]=objCenter(o),p=rotPoint(px,py,cx,cy,-(o.rotation||0));return p[0]>=o.x-3&&p[0]<=o.x+o.w+3&&p[1]>=o.y-3&&p[1]<=o.y+o.h+3}
function snapValue(v){if(!state.snap)return v;const g=Math.max(1,Number(page().grid)||20);return Math.round(v/g)*g}
function snapPoint(x,y,excludeIds){if(!state.snap)return [x,y];const g=Math.max(1,Number(page().grid)||20),tol=g*1.2;let bx=Math.round(x/g)*g,by=Math.round(y/g)*g;let best=Math.hypot(x-bx,y-by);const pts=[];for(const o of page().objects){if(excludeIds.has(o.id))continue;pts.push([o.x,o.y],[o.x+o.w,o.y],[o.x,o.y+o.h],[o.x+o.w,o.y+o.h],objCenter(o));}for(const p of pts){const d=Math.hypot(x-p[0],y-p[1]);if(d<=tol&&d<best){bx=p[0];by=p[1];best=d}}return [bx,by]}

/* ---------- Rendering ---------- */
const SVG_ICON={select:'M4 3l7 17 2.5-6.5L20 11z',wall:'M3 5h18v14H3z M3 10h18 M3 15h18 M9 5v5 M15 10v5',line:'M4 20L20 4',polyline:'M3 18l5-9 5 5 8-10',rect:'M4 5h16v14H4z',circle:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',ellipse:'M3 12a9 6 0 1 0 18 0 9 6 0 1 0-18 0',arc:'M4 19A15 15 0 0 1 20 5',freehand:'M3 17c3-6 5-9 8-5s4 6 7-3',text:'M5 5h14 M12 5v14 M9 19h6',dimension:'M3 6v12 M21 6v12 M3 12h18 M6 9l-3 3 3 3 M18 9l3 3-3 3',leader:'M4 18l8-8 M12 10h8 M12 14h6',upload:'M12 16V4 M7 9l5-5 5 5 M4 20h16',calibrate:'M4 20h16 M6 15l4-4 M14 7l3-3 M3 16h4v4 M17 4h4v4'};
const toolDefs=[['select','Select / Move','select'],['wall','Wall','wall'],['line','Line','line'],['polyline','Polyline','polyline'],['rect','Rectangle','rect'],['circle','Circle','circle'],['ellipse','Ellipse','ellipse'],['arc','Arc','arc'],['freehand','Freehand','freehand'],['text','Text','text'],['dimension','Dimension','dimension'],['leader','Leader note','leader'],['upload','Upload image / SVG / PDF','upload'],['calibrate','Calibrate scale','calibrate']];

function renderSymbolSVG(symDef,color,fill){return `<svg viewBox="0 0 100 60" fill="none" stroke="${esc(color||'#2563eb')}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${symDef.svg}</svg>`}
function objMarkup(o){
  const layer=layerById(state.design,o.layerId);if(!o.visible||!layer||!layer.visible)return '';
  const stroke=o.stroke||layer.color||'#2563eb',fill=o.fill||'transparent',op=o.opacity??1,sw=o.strokeWidth??2,cx=o.x+o.w/2,cy=o.y+o.h/2,trans=`translate(${o.x} ${o.y}) rotate(${o.rotation||0} ${o.w/2} ${o.h/2})`;
  let inner='';
  const dash=o.lineStyle==='dashed'?' stroke-dasharray="8 5"':o.lineStyle==='dotted'?' stroke-dasharray="2 4"':'';
  const label=o.label?`<text x="${o.w/2}" y="${o.type==='text'?o.h*.7:o.h+13}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="${o.type==='text'?o.fontSize||14:Math.max(8,Math.min(12,(o.fontSize||12)*.8))}" font-weight="${o.type==='text'?700:600}" fill="${esc(stroke)}" style="pointer-events:none">${esc(o.label)}</text>`:'';
  if(o.type==='symbol'){const sd=S.find(s=>s.id===o.symbolId);inner=`<g opacity="${op}" fill="none" stroke="${esc(stroke)}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><g transform="scale(${o.w/100} ${o.h/60})">${sd?sd.svg:'<rect x="5" y="5" width="90" height="50"/>'}</g></g>${label}`}
  else if(o.type==='rect'||o.type==='wall'){inner=`<rect x="0" y="0" width="${o.w}" height="${o.h}" rx="${o.type==='wall'?0:3}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"${dash} opacity="${op}"/>${label}`}
  else if(o.type==='line'||o.type==='polyline'||o.type==='freehand'||o.type==='leader'){const pts=(o.points||[[0,0],[1,1]]).map(p=>`${(p[0]*o.w).toFixed(2)},${(p[1]*o.h).toFixed(2)}`).join(' ');inner=`<polyline points="${pts}" fill="none" stroke="${esc(stroke)}" stroke-width="${sw}"${dash} opacity="${op}" stroke-linecap="round" stroke-linejoin="round"/>${o.type==='leader'?`<circle cx="0" cy="0" r="${Math.max(2,sw+1)}" fill="${esc(stroke)}"/>`:''}${label}`}
  else if(o.type==='circle'||o.type==='ellipse'){inner=`<ellipse cx="${o.w/2}" cy="${o.h/2}" rx="${o.w/2}" ry="${o.h/2}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"${dash} opacity="${op}"/>${label}`}
  else if(o.type==='arc'){inner=`<path d="M0 ${o.h} A ${o.w} ${o.h} 0 0 1 ${o.w} 0" fill="none" stroke="${esc(stroke)}" stroke-width="${sw}"${dash} opacity="${op}"/>${label}`}
  else if(o.type==='text'){inner=`<text x="0" y="${Math.min(o.h,o.fontSize||14)}" font-family="Inter,Arial,sans-serif" font-size="${o.fontSize||14}" font-weight="700" fill="${esc(stroke)}" opacity="${op}">${esc(o.label||'Text')}</text>`}
  else if(o.type==='dimension'){inner=`<g opacity="${op}"><line x1="0" y1="${o.h/2}" x2="${o.w}" y2="${o.h/2}" stroke="${esc(stroke)}" stroke-width="${sw}"/><line x1="0" y1="0" x2="0" y2="${o.h}" stroke="${esc(stroke)}" stroke-width="${sw}"/><line x1="${o.w}" y1="0" x2="${o.w}" y2="${o.h}" stroke="${esc(stroke)}" stroke-width="${sw}"/><path d="M0 ${o.h/2}l7 -4v8z M${o.w} ${o.h/2}l-7 -4v8z" fill="${esc(stroke)}"/><rect x="${o.w/2-34}" y="${o.h/2-17}" width="68" height="15" fill="#fff" opacity=".88"/><text x="${o.w/2}" y="${o.h/2-6}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="10" font-weight="700" fill="${esc(stroke)}">${esc(o.label||fmtLen(realLength(o.w))+' '+unitLabel())}</text></g>`}
  else if(o.type==='image'){inner=`<image href="${esc(o.src||'')}" x="0" y="0" width="${o.w}" height="${o.h}" opacity="${op}" preserveAspectRatio="none"/>${label}`}
  else inner=`<rect x="0" y="0" width="${o.w}" height="${o.h}" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${sw}"${dash} opacity="${op}"/>${label}`;
  return `<g class="vds-object" data-id="${o.id}" transform="${trans}">${inner}</g>`;
}
function selectionMarkup(){
  const objs=selectedObjects();if(!objs.length)return '';
  let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
  for(const o of objs){minX=Math.min(minX,o.x);minY=Math.min(minY,o.y);maxX=Math.max(maxX,o.x+o.w);maxY=Math.max(maxY,o.y+o.h)}
  const w=maxX-minX,h=maxY-minY;let s=`<g class="vds-selection-box"><rect x="${minX}" y="${minY}" width="${w}" height="${h}" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  if(objs.length===1){const hs=8;s+=`<line x1="${minX+w/2}" y1="${minY}" x2="${minX+w/2}" y2="${minY-24}" stroke="#2563eb" stroke-width="1.5"/><circle class="vds-rotate-handle" data-handle="rotate" cx="${minX+w/2}" cy="${minY-28}" r="6"/>`;
    for(const [dx,dy,k] of [[minX,minY,'nw'],[minX+w,minY,'ne'],[minX,minY+h,'sw'],[minX+w,minY+h,'se'],[minX+w/2,minY,'n'],[minX+w/2,minY+h,'s'],[minX,minY+h/2,'w'],[minX+w,minY+h/2,'e']])s+=`<rect class="vds-handle" data-handle="${k}" x="${dx-hs/2}" y="${dy-hs/2}" width="${hs}" height="${hs}" rx="1.5"/>`;
  }
  s+='</g>';return s;
}

/* ---------- UI layout ---------- */
function renderStudio(root){
  rootEl=root;
  const host=h('div',{class:'vds-root'});
  root.replaceChildren(host);
  host.innerHTML=`
   <div class="vds-top">
     <div class="vds-brand">${iconPath('M4 5h16v14H4z M4 9h16')}<div>SURI Design Studio<small>Visual &amp; Engineering Workspace</small></div></div>
     <div class="vds-mode-toggle" role="group" aria-label="Workspace mode">
       <button type="button" class="vds-mode-btn" data-mode="creative" title="Creative mode" aria-label="Creative mode">${iconPath('M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5z')}</button>
       <button type="button" class="vds-mode-btn" data-mode="engineering" title="Engineering mode" aria-label="Engineering mode">${iconPath('M4 20h16 M6 16L18 4 M4 8h4v4H4z M16 4h4v4h-4z')}</button>
     </div>
     <span class="vds-sep"></span>
     <button class="vds-btn icon" data-act="new" title="New drawing" aria-label="New drawing">${iconPath('M12 5v14 M5 12h14')}</button>
     <button class="vds-btn icon" data-act="templates" title="Templates" aria-label="Templates">${iconPath('M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z')}</button>
     <button class="vds-btn icon pri" data-act="save" title="Save drawing" aria-label="Save drawing">${iconPath('M5 3h11l3 3v15H5z M8 3v6h8V3 M8 14h8v7H8z')}</button>
     <button class="vds-btn icon" data-act="saved" title="Saved drawings" aria-label="Saved drawings">${iconPath('M3 7h7l2 2h9v11H3z')}</button>
     <span class="vds-sep"></span>
     <button class="vds-btn icon" data-act="undo" title="Undo (Ctrl+Z)" aria-label="Undo">${iconPath('M9 14L4 9l5-5 M4 9h9a7 7 0 0 1 7 7v2')}</button>
     <button class="vds-btn icon" data-act="redo" title="Redo (Ctrl+Y)" aria-label="Redo">${iconPath('M15 14l5-5-5-5 M20 9h-9a7 7 0 0 0-7 7v2')}</button>
     <button class="vds-btn icon" data-act="export" title="Export" aria-label="Export">${iconPath('M12 3v12 M7 10l5 5 5-5 M4 20h16')}</button>
     <button class="vds-btn icon" data-act="upload" title="Upload background" aria-label="Upload background">${iconPath('M12 16V4 M7 9l5-5 5 5 M4 20h16')}</button>
     <button class="vds-btn icon" data-act="commands" title="Commands" aria-label="Commands">${iconPath('M5 8h14 M5 12h14 M5 16h9')}</button>
     <span class="vds-spacer" style="flex:1"></span>
     <span data-autosave class="vds-autosave">Ready</span>
     <button class="vds-btn icon" data-act="toggle-left" title="Show element library" aria-label="Toggle element library">${iconPath('M4 5h16v14H4z M10 5v14')}</button>
     <button class="vds-btn icon" data-act="toggle-right" title="Show properties / layers" aria-label="Toggle properties and layers">${iconPath('M4 5h16v14H4z M14 5v14')}</button>
     <button class="vds-btn icon" data-act="focus" title="Focus canvas (hide panels)" aria-label="Focus canvas">${iconPath('M8 3H3v5 M16 3h5v5 M8 21H3v-5 M16 21h5v-5')}</button>
     <button class="vds-btn icon" data-act="fullscreen" title="Fullscreen" aria-label="Fullscreen">${iconPath('M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5')}</button>
   </div>
   <div class="vds-body">
     <div class="vds-rail" aria-label="Drawing tools"></div>
     <aside class="vds-left hidden">
       <div class="vds-panel-head"><span>Element Library <small data-lib-count></small></span><button type="button" class="vds-panel-close" data-act="toggle-left" title="Hide element library" aria-label="Hide element library">×</button></div>
       <div class="vds-lib">
         <div class="vds-lib-search"><input type="search" placeholder="Search symbols…" aria-label="Search element library" data-lib-q><div class="vds-lib-cats"></div></div>
         <div class="vds-lib-scroll" data-lib-scroll></div>
       </div>
     </aside>
     <main class="vds-central">
       <button type="button" class="vds-edge-toggle left" data-act="toggle-left" title="Show element library" aria-label="Show element library">${iconPath('M4 5h16v14H4z M10 5v14')}</button>
       <button type="button" class="vds-edge-toggle right" data-act="toggle-right" title="Show properties and layers" aria-label="Show properties and layers">${iconPath('M4 5h16v14H4z M14 5v14')}</button>
       <div class="vds-canvas-tabs" data-pages></div>
       <div class="vds-floating-bar hidden" data-float></div>
       <div class="vds-work">
         <div class="vds-ruler-corner"></div>
         <div class="vds-ruler top" data-ruler-top></div>
         <div class="vds-ruler left" data-ruler-left></div>
         <div class="vds-scroll" data-scroll><div class="vds-sheet" data-sheet><svg data-canvas xmlns="http://www.w3.org/2000/svg"></svg></div></div>
       </div>
     </main>
     <aside class="vds-right hidden">
       <div class="vds-right-tabs"><button class="vds-rtab active" data-rtab="props">Properties</button><button class="vds-rtab" data-rtab="layers">Layers</button><button type="button" class="vds-rtab-close" data-act="toggle-right" title="Hide properties" aria-label="Hide properties">×</button></div>
       <div class="vds-right-body" data-right-body></div>
     </aside>
   </div>
   <div class="vds-status">
     <span><strong data-coord>X: 0 · Y: 0</strong></span>
     <span>Scale <strong data-scale-label></strong></span>
     <span>Mode <strong data-mode-label></strong></span>
     <span class="vds-spacer"></span>
     <span class="vds-pill" data-toggle="grid">Grid</span>
     <span class="vds-pill" data-toggle="snap">Snap</span>
     <span class="vds-pill" data-toggle="ortho">Ortho</span>
     <span>Zoom <strong data-zoom-label></strong></span>
     <button class="vds-mini" data-act="zoom-out" title="Zoom out" aria-label="Zoom out">−</button>
     <button class="vds-mini" data-act="zoom-in" title="Zoom in" aria-label="Zoom in">+</button>
     <button class="vds-mini" data-act="zoom-fit" title="Fit to view" aria-label="Fit to view">⤢</button>
   </div>`;
  bindStatic(host);
  if(!state.design){loadInitialDesign()}
  renderAll();updatePanelsUI();makeFloatingPanels(host);
  setTimeout(()=>{if(!state._userZoom)fitZoom()},60);
}
function iconPath(d){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`}

async function loadInitialDesign(){
  let loaded=null;
  try{
    const all=(await DB.all('contextForms')).filter(r=>r.imsKind===KIND).sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt)));
    if(all.length)loaded=all[0];
  }catch(e){}
  let auto=null;try{auto=JSON.parse(localStorage.getItem('suri.vds.autosave')||'null')}catch(e){}
  if(auto?.design&&(!loaded||(auto.at||0)>Date.parse(loaded.updatedAt||0)))loaded=auto.design;
  state.design=loaded||newDesign('warehouse');
  if(!state.design.layers)state.design.layers=clone(DEFAULT_LAYERS);
  if(!state.design.pages)state.design.pages=[{id:uid('p'),name:'Page 1',width:1100,height:760,grid:20,snap:true,objects:state.design.objects||[]}];
  state.design.currentPage=state.design.currentPage||0;
  state.zoom=.72;
}
function bindStatic(host){
  host.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{pushHistory();state.design.mode=b.dataset.mode;markDirty();renderAll()});
  host.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>handleAct(b.dataset.act));
  host.querySelectorAll('[data-toggle]').forEach(b=>b.onclick=()=>{const k=b.dataset.toggle;state[k]=!state[k];b.classList.toggle('on',state[k]);renderAll()});
  host.querySelectorAll('[data-rtab]').forEach(b=>b.onclick=()=>{state.rightTab=b.dataset.rtab;renderRight();updateTabs()});
  const q=host.querySelector('[data-lib-q]');q.oninput=()=>{state.libQ=q.value;renderLibrary()};
}
function updateTabs(){rootEl?.querySelectorAll('[data-rtab]').forEach(b=>b.classList.toggle('active',b.dataset.rtab===state.rightTab));rootEl?.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===state.design.mode));const rt=rootEl?.querySelector('.vds-root');if(rt)rt.classList.toggle('vds-tool-active',state.tool!=='select');}

function handleAct(act){
  if(!state.design)return;
  if(act==='new'){if(!confirm('Start a new blank engineering drawing? Unsaved changes will be lost.'))return;state.design=newDesign('custom');state.sel.clear();state.undo=[];state.redo=[];state._userZoom=false;renderAll();setTimeout(fitZoom,50);return}
  if(act==='templates')return openTemplates();
  if(act==='save')return saveDesign();
  if(act==='saved')return openSaved();
  if(act==='undo')return undo();
  if(act==='redo')return redo();
  if(act==='export')return openExport();
  if(act==='upload'){const inp=rootEl.querySelector('[data-bg-file]')||(()=>{const i=document.createElement('input');i.type='file';i.accept='image/*,.svg,.pdf';i.dataset.bgFile='1';i.hidden=true;i.onchange=()=>uploadBackground(i.files[0]);rootEl.append(i);return i})();inp.click();return}
  if(act==='commands')return openCommands();
  if(act==='toggle-left'){state.leftOpen=!state.leftOpen;savePanelState();updatePanelsUI();return}
  if(act==='toggle-right'){state.rightOpen=!state.rightOpen;savePanelState();updatePanelsUI();return}
  if(act==='focus'){const both=!state.leftOpen&&!state.rightOpen;state.leftOpen=both;state.rightOpen=both;savePanelState();updatePanelsUI();return}
  if(act==='fullscreen'){const r=rootEl.querySelector('.vds-root');r.classList.toggle('vds-fullscreen');setTimeout(drawCanvas,50);return}
  if(act==='zoom-in'){state._userZoom=true;state.zoom=Math.min(2.5,state.zoom+.1);drawCanvas();updateStatus();return}
  if(act==='zoom-out'){state._userZoom=true;state.zoom=Math.max(.15,state.zoom-.1);drawCanvas();updateStatus();return}
  if(act==='zoom-fit'){fitZoom();return}
}

function renderTools(){
  const rail=rootEl.querySelector('.vds-rail');rail.replaceChildren();
  rail.innerHTML=toolDefs.map(([id,tip,icon])=>`<button type="button" class="vds-tool${state.tool===id?' active':''}" data-tool="${id}" data-tip="${esc(tip)}" aria-label="${esc(tip)}">${iconPath(SVG_ICON[icon]||SVG_ICON.select)}</button>`).join('');
  rail.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{state.tool=b.dataset.tool;if(state.tool!=='select')state.sel.clear();renderTools();renderCanvasOnly();renderRight();if(state.tool==='upload'){handleAct('upload');state.tool='select';renderTools();renderCanvasOnly();renderRight()}});
  updateTabs();
}
function renderLibrary(){
  if(!rootEl)return;const scroll=rootEl.querySelector('[data-lib-scroll]'),catsEl=rootEl.querySelector('.vds-lib-cats');
  const cats=['All','Favorites','Recent',...[...new Set(S.map(s=>s.cat))]];
  catsEl.innerHTML=`<select class="vds-cat-select" aria-label="Element category">${cats.map(c=>`<option value="${esc(c)}"${state.leftCat===c?' selected':''}>${esc(c)}</option>`).join('')}</select>`;
  catsEl.querySelector('select').onchange=e=>{state.leftCat=e.target.value;renderLibrary()};
  const q=state.libQ.trim().toLowerCase();
  const items=S.filter(s=>{
    if(state.leftCat==='Favorites'&&!state.favorites.includes(s.id))return false;
    if(state.leftCat==='Recent'&&!state.recent.includes(s.id))return false;
    if(!['All','Favorites','Recent'].includes(state.leftCat)&&s.cat!==state.leftCat)return false;
    return !q||[s.name,s.cat,s.id].join(' ').toLowerCase().includes(q);
  }).sort((a,b)=>(state.favorites.includes(b.id)?1:0)-(state.favorites.includes(a.id)?1:0));
  rootEl.querySelector('[data-lib-count]').textContent=items.length+' assets';
  if(!items.length){scroll.innerHTML='<div class="vds-empty">No symbols match this search.</div>';return}
  const groups=new Map();for(const s of items){if(!groups.has(s.cat))groups.set(s.cat,[]);groups.get(s.cat).push(s)}
  scroll.innerHTML=[...groups].map(([cat,arr])=>`<div class="vds-lib-group"><div class="vds-lib-group-head">${esc(cat)} <small>${arr.length}</small></div><div class="vds-lib-group-grid">${arr.map(s=>`<button type="button" class="vds-lib-item${state.favorites.includes(s.id)?' fav':''}" draggable="true" data-symbol="${s.id}" title="${esc(s.name)} — click to add, drag to canvas, double-click to favorite" aria-label="${esc(s.name)}">${renderSymbolSVG(s,'currentColor')}</button>`).join('')}</div></div>`).join('');
  scroll.querySelectorAll('[data-symbol]').forEach(b=>{
    b.ondblclick=()=>{toggleFav(b.dataset.symbol);renderLibrary()};
    b.onclick=()=>addSymbol(b.dataset.symbol);
    b.ondragstart=e=>{e.dataTransfer.setData('text/plain','vds-symbol:'+b.dataset.symbol);e.dataTransfer.effectAllowed='copy'};
  });
}
function toggleFav(id){state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[id,...state.favorites];try{localStorage.setItem('suri.vds.fav',JSON.stringify(state.favorites))}catch(e){}}
function addSymbol(id,x,y){
  const sd=S.find(s=>s.id===id);if(!sd)return;pushHistory();
  const pg=page(),cx=x==null?pg.width/2:snapValue(x),cy=y==null?pg.height/2:snapValue(y);
  const ratio=60/100,w=Math.min(140,Math.max(60,pg.width*.08)),h=w*ratio;
  const lay=activeLayer(state.design);
  const obj=makeObj('symbol',{symbolId:id,name:sd.name,category:sd.cat,x:cx-w/2,y:cy-h/2,w,h,layerId:lay.id,stroke:lay.color,label:''});
  pg.objects.push(obj);state.sel.clear();state.sel.add(obj.id);
  state.recent=[id,...state.recent.filter(x=>x!==id)].slice(0,12);try{localStorage.setItem('suri.vds.recent',JSON.stringify(state.recent))}catch(e){}
  markDirty();renderAll();
}

function renderPages(){
  const el=rootEl.querySelector('[data-pages]');if(!el)return;
  el.innerHTML=state.design.pages.map((p,i)=>`<button type="button" class="vds-page-tab${i===state.design.currentPage?' active':''}" data-page="${i}">${esc(p.name)}</button>`).join('')+
   `<button class="vds-btn" data-page-act="add" title="Add page">+ Page</button><button class="vds-btn" data-page-act="dup" title="Duplicate current page">Duplicate</button><button class="vds-btn" data-page-act="rename" title="Rename page">Rename</button><button class="vds-btn danger" data-page-act="del" title="Delete current page">Delete</button>`;
  el.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{state.design.currentPage=+b.dataset.page;state.sel.clear();renderAll()});
  el.querySelectorAll('[data-page-act]').forEach(b=>b.onclick=()=>{
    const act=b.dataset.pageAct,pg=page();pushHistory();
    if(act==='add'){state.design.pages.push({id:uid('p'),name:'Page '+(state.design.pages.length+1),width:pg.width,height:pg.height,grid:pg.grid,snap:pg.snap,objects:[]});state.design.currentPage=state.design.pages.length-1}
    else if(act==='dup'){const copy=clone(pg);copy.id=uid('p');copy.name=pg.name+' copy';copy.objects.forEach(o=>o.id=uid('obj'));state.design.pages.splice(state.design.currentPage+1,0,copy);state.design.currentPage++}
    else if(act==='rename'){const nm=prompt('Page name:',pg.name);if(nm&&nm.trim())pg.name=nm.trim();else state.undo.pop()}
    else if(act==='del'){if(state.design.pages.length<2)return toast('At least one page is required','warn');if(!confirm('Delete page "'+pg.name+'"?'))return;state.design.pages.splice(state.design.currentPage,1);state.design.currentPage=Math.max(0,state.design.currentPage-1)}
    state.sel.clear();markDirty();renderAll();
  });
}
function renderCanvasOnly(){drawCanvas();updateFloatBar();updateStatus();}
function makeFloatingPanels(host){
  const root=host.querySelector('.vds-root');if(!root||root.__floatBound)return;root.__floatBound=true;
  for(const [panelSel,handleSel] of [['.vds-left','.vds-panel-head'],['.vds-right','.vds-right-tabs']]){
    const panel=root.querySelector(panelSel),handle=root.querySelector(handleSel);if(!panel||!handle)continue;
    handle.style.cursor='move';
    handle.addEventListener('pointerdown',e=>{
      if(e.target.closest('button,input,select,textarea'))return;
      if(window.innerWidth<700)return;
      e.preventDefault();const pr=panel.getBoundingClientRect(),rr=root.getBoundingClientRect();const ox=e.clientX-pr.left,oy=e.clientY-pr.top;
      panel.style.left=(pr.left-rr.left)+'px';panel.style.top=(pr.top-rr.top)+'px';panel.style.right='auto';panel.style.bottom='auto';
      const move=ev=>{const x=Math.max(0,Math.min(rr.width-pr.width-4,ev.clientX-rr.left-ox));const y=Math.max(40,Math.min(rr.height-pr.height-36,ev.clientY-rr.top-oy));panel.style.left=x+'px';panel.style.top=y+'px';};
      const up=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up,{once:true});};
      window.addEventListener('pointermove',move);window.addEventListener('pointerup',up,{once:true,passive:true});
    });
  }
}
function savePanelState(){try{localStorage.setItem('suri.vds.panels',JSON.stringify({left:!!state.leftOpen,right:!!state.rightOpen}))}catch(e){}}
function updatePanelsUI(){
  const r=rootEl?.querySelector('.vds-root');if(!r)return;
  const l=r.querySelector('.vds-left'),rt=r.querySelector('.vds-right');
  if(l)l.classList.toggle('hidden',!state.leftOpen);if(rt)rt.classList.toggle('hidden',!state.rightOpen);
  r.classList.toggle('vds-left-closed',!state.leftOpen);r.classList.toggle('vds-right-closed',!state.rightOpen);
  rootEl.querySelectorAll('[data-act="toggle-left"]').forEach(b=>{b.classList.toggle('active',!!state.leftOpen);b.title=state.leftOpen?'Hide element library':'Show element library'});
  rootEl.querySelectorAll('[data-act="toggle-right"]').forEach(b=>{b.classList.toggle('active',!!state.rightOpen);b.title=state.rightOpen?'Hide properties and layers':'Show properties and layers'});
  rootEl.querySelectorAll('[data-act="focus"]').forEach(b=>b.classList.toggle('active',!state.leftOpen&&!state.rightOpen));
  setTimeout(drawCanvas,0);
}
function renderAll(){
  if(!rootEl||!state.design)return;
  renderTools();renderLibrary();renderPages();drawCanvas();renderRight();updateFloatBar();updateStatus();updateTabs();updatePanelsUI();
  rootEl.querySelector('[data-autosave]').textContent=state.dirty?'Unsaved changes':'Autosaved';
}
function fitZoom(){
  const sc=rootEl.querySelector('[data-scroll]');if(!sc)return;const pg=page();const w=sc.clientWidth-70,h=sc.clientHeight-70;state.zoom=clamp(Math.min(w/pg.width,h/pg.height),.15,1.6);drawCanvas();updateStatus();
}
function drawCanvas(){
  if(!rootEl||!state.design)return;
  const pg=page(),svg=rootEl.querySelector('[data-canvas]'),sheet=rootEl.querySelector('[data-sheet]');
  const W=pg.width,H=pg.height,z=state.zoom;
  sheet.style.width=(W*z)+'px';sheet.style.height=(H*z)+'px';
  sheet.classList.toggle('vds-mode-engineering',state.design.mode==='engineering');
  sheet.style.backgroundImage=state.design.mode==='engineering'&&state.grid?`linear-gradient(rgba(37,99,235,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(37,99,235,.06) 1px,transparent 1px)`:'none';
  sheet.style.backgroundSize=state.grid?`${(pg.grid||20)*z}px ${(pg.grid||20)*z}px`:'auto';
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const layers=state.design.layers;
  const visibleObjs=pg.objects.filter(o=>o.visible&&(layerById(state.design,o.layerId)?.visible!==false));
  const gridDefs=state.grid?`<defs><pattern id="vdsGrid" width="${pg.grid||20}" height="${pg.grid||20}" patternUnits="userSpaceOnUse"><path d="M ${pg.grid||20} 0 L 0 0 0 ${pg.grid||20}" fill="none" stroke="rgba(37,99,235,.10)" stroke-width=".6"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#vdsGrid)"/>`:'';
  const bg=pg.background?`<image href="${esc(pg.background)}" x="${pg.bgX||0}" y="${pg.bgY||0}" width="${pg.bgW||W}" height="${pg.bgH||H}" opacity="${pg.bgOpacity??.6}" preserveAspectRatio="none" style="pointer-events:none"/>`:'';
  svg.innerHTML=`${gridDefs}${bg}${visibleObjs.map(objMarkup).join('')}${selectionMarkup()}`;
  // rulers ticks
  const top=rootEl.querySelector('[data-ruler-top]'),left=rootEl.querySelector('[data-ruler-left]');
  const step=Math.max(6,(pg.grid||20)*z);top.style.backgroundSize=step+'px 100%';left.style.backgroundSize='100% '+step+'px';
  top.style.backgroundRepeat='repeat-x';left.style.backgroundRepeat='repeat-y';
  // attach pointer events only once per svg? use properties
  bindCanvasEvents(svg);
}
function updateStatus(){
  if(!rootEl||!state.design)return;
  const pg=page();rootEl.querySelector('[data-scale-label]').textContent='1:'+state.design.scale+' · '+state.design.units;
  rootEl.querySelector('[data-mode-label]').textContent=state.design.mode==='creative'?'Creative':'Engineering';
  rootEl.querySelector('[data-zoom-label]').textContent=Math.round(state.zoom*100)+'%';
  rootEl.querySelectorAll('[data-toggle]').forEach(b=>b.classList.toggle('on',!!state[b.dataset.toggle]));
}
function updateFloatBar(){
  const bar=rootEl?.querySelector('[data-float]');if(!bar)return;const objs=selectedObjects();
  if(!objs.length){bar.classList.add('hidden');return}
  bar.classList.remove('hidden');
  const ic={'duplicate':'M8 8h11v11H8z M5 5h11','delete':'M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13 M10 11v6 M14 11v6','front':'M12 19V5 M6 11l6-6 6 6','back':'M12 5v14 M6 13l6 6 6-6','rot90':'M20 12a8 8 0 1 1-2.3-5.7 M20 4v5h-5','group':'M4 8h6v6H4z M14 8h6v6h-6z M10 11h4','ungroup':'M4 4h7v7H4z M13 13h7v7h-7z','align-left':'M4 4v16 M8 8h10 M8 16h6','align-center':'M12 4v16 M6 8h12 M8 16h8','align-top':'M4 4h16 M8 8v10 M16 8v6','align-middle':'M4 12h16 M8 6v12 M16 8v8','lock':'M6 11h12v9H6z M9 11V8a3 3 0 0 1 6 0v3'};
  bar.innerHTML=`<span class="vds-float-count">${objs.length} selected</span>`+
   `<button class="vds-btn icon" data-fact="duplicate" title="Duplicate (Ctrl+D)" aria-label="Duplicate">${iconPath(ic.duplicate)}</button>`+
   `<button class="vds-btn icon" data-fact="delete" title="Delete (Del)" aria-label="Delete">${iconPath(ic.delete)}</button>`+
   `<button class="vds-btn icon" data-fact="lock" title="${objs.every(o=>o.locked)?'Unlock':'Lock'}" aria-label="${objs.every(o=>o.locked)?'Unlock':'Lock'}">${iconPath(ic.lock)}</button>`+
   `<button class="vds-btn icon" data-fact="front" title="Bring forward" aria-label="Bring forward">${iconPath(ic.front)}</button>`+
   `<button class="vds-btn icon" data-fact="back" title="Send backward" aria-label="Send backward">${iconPath(ic.back)}</button>`+
   `<button class="vds-btn icon" data-fact="rot90" title="Rotate 90°" aria-label="Rotate 90 degrees">${iconPath(ic.rot90)}</button>`+
   `<button class="vds-btn icon" data-fact="group" title="Group" aria-label="Group">${iconPath(ic.group)}</button>`+
   `<button class="vds-btn icon" data-fact="ungroup" title="Ungroup" aria-label="Ungroup">${iconPath(ic.ungroup)}</button>`+
   `${objs.length>1?`<button class="vds-btn icon" data-fact="align-left" title="Align left" aria-label="Align left">${iconPath(ic['align-left'])}</button><button class="vds-btn icon" data-fact="align-center" title="Align center" aria-label="Align center">${iconPath(ic['align-center'])}</button><button class="vds-btn icon" data-fact="align-top" title="Align top" aria-label="Align top">${iconPath(ic['align-top'])}</button><button class="vds-btn icon" data-fact="align-middle" title="Align middle" aria-label="Align middle">${iconPath(ic['align-middle'])}</button>`:''}`;
  bar.querySelectorAll('[data-fact]').forEach(b=>b.onclick=()=>doObjectAction(b.dataset.fact));
}
function doObjectAction(act){
  const objs=selectedObjects();if(!objs.length)return;pushHistory();const pg=page();
  if(act==='duplicate'){const copies=objs.map(o=>{const c=clone(o);c.id=uid('obj');c.x+=20;c.y+=20;return c});pg.objects.push(...copies);state.sel=new Set(copies.map(c=>c.id))}
  else if(act==='delete'){pg.objects=pg.objects.filter(o=>!state.sel.has(o.id));state.sel.clear()}
  else if(act==='lock'){const lock=!objs.every(o=>o.locked);objs.forEach(o=>o.locked=lock)}
  else if(act==='front'){objs.forEach(o=>{pg.objects=pg.objects.filter(x=>x!==o);pg.objects.push(o)})}
  else if(act==='back'){objs.slice().reverse().forEach(o=>{pg.objects=pg.objects.filter(x=>x!==o);pg.objects.unshift(o)})}
  else if(act==='rot90'){objs.forEach(o=>o.rotation=(Number(o.rotation)||0)+90)}
  else if(act==='group'){const gid=uid('grp');objs.forEach(o=>o.groupId=gid)}
  else if(act==='ungroup'){objs.forEach(o=>delete o.groupId)}
  else if(act.startsWith('align-')&&objs.length>1){const minX=Math.min(...objs.map(o=>o.x)),maxX=Math.max(...objs.map(o=>o.x+o.w)),minY=Math.min(...objs.map(o=>o.y)),maxY=Math.max(...objs.map(o=>o.y+o.h));if(act==='align-left')objs.forEach(o=>o.x=minX);if(act==='align-center')objs.forEach(o=>o.x=(minX+maxX)/2-o.w/2);if(act==='align-top')objs.forEach(o=>o.y=minY);if(act==='align-middle')objs.forEach(o=>o.y=(minY+maxY)/2-o.h/2)}
  markDirty();renderAll();
}

/* ---------- Canvas pointer interaction ---------- */
function bindCanvasEvents(svg){
  if(svg._vdsBound){svg._vdsHandler.abort();}
  const ac=new AbortController();svg._vdsHandler=ac;svg._vdsBound=true;const sig={signal:ac.signal};
  const pt=e=>{const r=svg.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*page().width,y:(e.clientY-r.top)/r.height*page().height,clientX:e.clientX,clientY:e.clientY}};
  svg.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;const p=pt(e);const pg=page();
    // handle?
    const hd=e.target.closest?.('[data-handle]');
    if(hd&&state.sel.size===1){e.preventDefault();const o=firstSel();if(!o||o.locked)return;pushHistory();const key=hd.dataset.handle;const start={x:p.x,y:p.y,o:clone(o)};const move=ev=>{const q=pt(ev),dx=q.x-start.x,dy=q.y-start.y;if(key==='rotate'){const [cx,cy]=objCenter(start.o);let a=Math.atan2(q.y-cy,q.x-cx)*180/Math.PI+90;o.rotation=Math.round(a);}else{let x=start.o.x,y=start.o.y,w=start.o.w,h=start.o.h;if(key.includes('e'))w=Math.max(8,start.o.w+dx);if(key.includes('s'))h=Math.max(8,start.o.h+dy);if(key.includes('w')){const nw=Math.max(8,start.o.w-dx);x=start.o.x+(start.o.w-nw);w=nw}if(key.includes('n')){const nh=Math.max(8,start.o.h-dy);y=start.o.y+(start.o.h-nh);h=nh}o.x=snapValue(x);o.y=snapValue(y);o.w=Math.max(8,w);o.h=Math.max(8,h)}drawCanvas();updateFloatBar();renderRightSoon();};const up=()=>{window.removeEventListener('pointermove',move);markDirty();renderRight();drawCanvas()};window.addEventListener('pointermove',move);window.addEventListener('pointerup',up,{once:true});return}
    if(state.tool==='select'){
      let hit=null;for(let i=pg.objects.length-1;i>=0;i--){if(hitObj(pg.objects[i],p.x,p.y)){const o=pg.objects[i];if(o.groupId){const grp=pg.objects.filter(x=>x.groupId===o.groupId);if(!e.shiftKey)state.sel.clear();grp.forEach(x=>state.sel.add(x.id));hit=o;break}hit=o;break}}
      if(hit){if(e.shiftKey)state.sel.has(hit.id)?state.sel.delete(hit.id):state.sel.add(hit.id);else if(!state.sel.has(hit.id))state.sel=new Set([hit.id]);}
      else if(!e.shiftKey){state.sel.clear()}
      renderCanvasOnly();renderRight();updateFloatBar();if(hit&&!state.rightOpen){state.rightOpen=true;savePanelState();updatePanelsUI();}
      if(hit&&!hit.locked){e.preventDefault();pushHistory();const start={x:p.x,y:p.y,objs:selectedObjects().map(o=>({o,ox:o.x,oy:o.y}))};let moved=false;const ids=new Set(selectedObjects().map(o=>o.id));const move=ev=>{const q=pt(ev);let dx=q.x-start.x,dy=q.y-start.y;if(!moved&&Math.hypot(dx,dy)>.5)moved=true;if(!moved)return;if(state.ortho){if(Math.abs(dx)>Math.abs(dy))dy=0;else dx=0}if(start.objs.length===1){const sp=snapPoint(start.objs[0].ox+dx,start.objs[0].oy+dy,ids);start.objs[0].o.x=sp[0];start.objs[0].o.y=sp[1];}else{start.objs.forEach(s=>{s.o.x=snapValue(s.ox+dx);s.o.y=snapValue(s.oy+dy)})}drawCanvas();updateFloatBar();};const up=()=>{window.removeEventListener('pointermove',move);if(moved){markDirty();renderRight()}else state.undo.pop()};window.addEventListener('pointermove',move);window.addEventListener('pointerup',up,{once:true});}
      return;
    }
    if(state.tool==='text'){const label=prompt('Text / annotation:');if(label&&label.trim()){pushHistory();const lay=activeLayer(state.design);const obj=makeObj('text',{x:snapValue(p.x),y:snapValue(p.y),w:Math.max(100,label.length*8),h:24,label:label.trim(),stroke:lay.color,fontSize:14,layerId:'annotations',category:'Annotation'});pg.objects.push(obj);state.sel=new Set([obj.id]);markDirty();renderAll()}state.tool='select';renderTools();renderCanvasOnly();renderRight();return}
    if(state.tool==='polyline'){
      if(!state.poly){state.poly={pts:[[p.x,p.y]]};return}
      state.poly.pts.push([p.x,p.y]);drawCanvas();return;
    }
    if(state.tool==='freehand'){
      pushHistory();const pts=[[p.x,p.y]];const move=ev=>{const q=pt(ev);pts.push([q.x,q.y]);};const up=()=>{window.removeEventListener('pointermove',move);if(pts.length<2){state.undo.pop();return}const xs=pts.map(a=>a[0]),ys=pts.map(a=>a[1]),minX=Math.min(...xs),minY=Math.min(...ys),w=Math.max(8,Math.max(...xs)-minX),h=Math.max(8,Math.max(...ys)-minY);const rel=pts.map(a=>[(a[0]-minX)/w,(a[1]-minY)/h]);const lay=activeLayer(state.design);pg.objects.push(makeObj('freehand',{x:minX,y:minY,w,h,points:rel,stroke:lay.color,strokeWidth:2,layerId:lay.id,category:'Freehand'}));markDirty();state.tool='select';renderTools();renderAll();};window.addEventListener('pointermove',move);window.addEventListener('pointerup',up,{once:true});return;
    }
    if(state.tool==='calibrate'){
      if(!state.calib){state.calib={a:[p.x,p.y]};toast('Calibration: click second reference point','ok');return}
      const a=state.calib.a,b=[p.x,p.y],dist=Math.hypot(b[0]-a[0],b[1]-a[1]);state.calib=null;const known=prompt('Enter known real-world length in meters between the two points:', '10');const meters=Number(known);if(Number.isFinite(meters)&&meters>0&&dist>0){pushHistory();const knownUnits=meters*1000/unitFactor();state.design.scale=Math.max(.01,knownUnits/dist);markDirty();toast('Scale calibrated to 1:'+Number(state.design.scale).toFixed(2),'ok')}state.tool='select';renderTools();renderAll();return}
    if(['wall','line','rect','circle','ellipse','arc','dimension','leader'].includes(state.tool)){
      pushHistory();const lay=activeLayer(state.design);let obj=makeObj(state.tool,{x:p.x,y:p.y,w:1,h:1,layerId:lay.id,stroke:lay.color,name:state.tool==='dimension'?'Dimension':state.tool==='wall'?'Wall':state.tool.charAt(0).toUpperCase()+state.tool.slice(1),category:state.tool==='dimension'?'Dimension':state.tool==='leader'?'Annotation':state.tool==='wall'?'Walls':'Drafting',strokeWidth:state.tool==='wall'?4:2,fill:state.tool==='wall'?'#dbe7df':'transparent'});pg.objects.push(obj);let moved=false;const move=ev=>{const q=pt(ev);let dx=q.x-p.x,dy=q.y-p.y;if(state.ortho){if(Math.abs(dx)>Math.abs(dy))dy=0;else dx=0}if(state.tool==='dimension'&&Math.abs(dx)>Math.abs(dy)){obj.h=20;obj.y=p.y-10;obj.x=Math.min(p.x,q.x);obj.w=Math.abs(dx);obj.label=fmtLen(realLength(obj.w))+' '+unitLabel();obj.stroke='#64748b';obj.layerId='dimensions'}else{const x2=snapValue(p.x+dx),y2=snapValue(p.y+dy);obj.x=Math.min(p.x,x2);obj.y=Math.min(p.y,y2);obj.w=Math.max(6,Math.abs(dx));obj.h=Math.max(6,Math.abs(dy));if(state.tool==='wall'){if(Math.abs(dx)>Math.abs(dy)){obj.h=10;obj.y=p.y-5}else{obj.w=10;obj.x=p.x-5}}if(state.tool==='line'||state.tool==='leader'){obj.points=dx>=0&&dy>=0?[[0,0],[1,1]]:dx>=0?[[0,1],[1,0]]:dy>=0?[[1,0],[0,1]]:[[1,1],[0,0]]}}moved=true;drawCanvas();};const up=()=>{window.removeEventListener('pointermove',move);if(!moved){pg.objects.pop();state.undo.pop();return}if(state.tool==='leader'){const lab=prompt('Leader annotation text:','Note');if(lab)obj.label=lab.trim()}if(state.tool==='dimension'){obj.label=obj.label||fmtLen(realLength(obj.w))+' '+unitLabel()}state.sel=new Set([obj.id]);markDirty();state.tool='select';renderTools();renderAll();};window.addEventListener('pointermove',move);window.addEventListener('pointerup',up,{once:true});return;
    }
  },sig);
  svg.addEventListener('dblclick',e=>{
    if(state.tool==='polyline'&&state.poly){const pts=state.poly.pts;state.poly=null;if(pts.length>=2){pushHistory();const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),minX=Math.min(...xs),minY=Math.min(...ys),w=Math.max(8,Math.max(...xs)-minX),h=Math.max(8,Math.max(...ys)-minY);const rel=pts.map(p=>[(p[0]-minX)/w,(p[1]-minY)/h]);const lay=activeLayer(state.design);const obj=makeObj('polyline',{x:minX,y:minY,w,h,points:rel,stroke:lay.color,strokeWidth:2,layerId:lay.id,category:'Drafting'});page().objects.push(obj);state.sel=new Set([obj.id]);markDirty();state.tool='select';renderTools();renderAll()}else{state.undo.pop()}return}
    if(e.target.closest?.('.vds-object')&&state.tool==='select'){const id=e.target.closest('.vds-object').dataset.id;const o=page().objects.find(x=>x.id===id);if(o&&o.type==='text'){const lab=prompt('Edit text:',o.label||'');if(lab!==null){pushHistory();o.label=lab.trim();o.w=Math.max(80,lab.length*8);markDirty();renderAll()}}}
  },sig);
  svg.addEventListener('pointermove',e=>{const p=pt(e);const c=rootEl.querySelector('[data-coord]');if(c)c.textContent=`X: ${fmtLen(realLength(p.x))} · Y: ${fmtLen(realLength(p.y))} ${unitLabel()}`;if(state.poly){state.poly.cursor=p;drawPolyPreview(svg)} },sig);
  svg.addEventListener('contextmenu',e=>{e.preventDefault();const p=pt(e);let hit=null;const pg=page();for(let i=pg.objects.length-1;i>=0;i--){if(hitObj(pg.objects[i],p.x,p.y)){hit=pg.objects[i];break}}if(hit&&!state.sel.has(hit.id)){state.sel=new Set([hit.id]);renderCanvasOnly();renderRight();updateFloatBar()}openCanvasMenu(e.clientX,e.clientY,!!hit)},sig);
  svg.addEventListener('dragover',e=>{e.preventDefault();e.dataTransfer.dropEffect='copy'},sig);
  svg.addEventListener('drop',e=>{e.preventDefault();const d=e.dataTransfer.getData('text/plain');if(d.startsWith('vds-symbol:')){const p=pt(e);addSymbol(d.slice(11),p.x,p.y)}},sig);
}
function drawPolyPreview(svg){const poly=state.poly;if(!poly)return;const ns='http://www.w3.org/2000/svg';let g=svg.querySelector('#vdsPolyPreview');if(!g){g=document.createElementNS(ns,'polyline');g.id='vdsPolyPreview';g.setAttribute('fill','none');g.setAttribute('stroke','#2563eb');g.setAttribute('stroke-width','2');g.setAttribute('stroke-dasharray','5 4');svg.append(g)}const pts=poly.cursor?[...poly.pts,poly.cursor]:poly.pts;g.setAttribute('points',pts.map(p=>p[0]+','+p[1]).join(' '));}
function renderRightSoon(){clearTimeout(renderRightSoon._t);renderRightSoon._t=setTimeout(()=>renderRight(),180)}

function openCanvasMenu(x,y,hasHit){
  document.querySelector('.vds-context-menu')?.remove();
  const items=hasHit?[['Duplicate','duplicate'],['Delete','delete'],['Lock / unlock','lock'],['Bring forward','front'],['Send backward','back'],['Rotate 90°','rot90'],['Group','group'],['Ungroup','ungroup']]:[['Select all','selectall'],['Clear selection','clearsel'],['Insert text','text'],['Dimension tool','dimension'],['Toggle grid','grid'],['Toggle snap','snap']];
  const menu=h('div',{class:'vds-context-menu',style:{left:x+'px',top:y+'px'}},...items.map(([l,a])=>h('button',{type:'button',onclick:()=>{
    menu.remove();
    if(a==='selectall'){state.sel=new Set(page().objects.filter(o=>!o.locked&&o.visible).map(o=>o.id));renderCanvasOnly();renderRight();updateFloatBar()}
    else if(a==='clearsel'){state.sel.clear();renderCanvasOnly();renderRight();updateFloatBar()}
    else if(a==='text'){state.tool='text';renderTools()}
    else if(a==='dimension'){state.tool='dimension';renderTools()}
    else if(a==='grid'){state.grid=!state.grid;renderAll()}
    else if(a==='snap'){state.snap=!state.snap;updateStatus()}
    else doObjectAction(a);
  }},l)));
  document.body.append(menu);
  const off=ev=>{if(!menu.contains(ev.target)){menu.remove();document.removeEventListener('pointerdown',off,true)}};setTimeout(()=>document.addEventListener('pointerdown',off,true),0);
}

/* ---------- Right inspector ---------- */
function renderRight(){
  if(!rootEl||!state.design)return;updateTabs();
  const body=rootEl.querySelector('[data-right-body]');if(!body)return;
  if(state.rightTab==='layers')return renderLayersPanel(body);
  const objs=selectedObjects();
  if(!objs.length){
    const d=state.design,pg=page();
    body.innerHTML=`
     <div class="vds-prop-group"><h4>Drawing document</h4><div class="vds-prop-grid">
       <label class="vds-field wide">Drawing title<input data-d="title" value="${esc(d.title||'')}"></label>
       <label class="vds-field">Drawing number<input data-d="drawingNumber" value="${esc(d.drawingNumber||'')}"></label>
       <label class="vds-field">Revision<input data-d="revision" value="${esc(d.revision||'00')}"></label>
       <label class="vds-field">Company<input data-d="company" value="${esc(d.company||'')}"></label>
       <label class="vds-field">Project<input data-d="project" value="${esc(d.project||'')}"></label>
       <label class="vds-field">Department<input data-d="department" value="${esc(d.department||'')}"></label>
       <label class="vds-field">Status<select data-d="status">${['Draft','For Review','Approved','Issued','Superseded'].map(s=>`<option ${d.status===s?'selected':''}>${s}</option>`).join('')}</select></label>
       <label class="vds-field">Scale<select data-d="scale">${[...new Set([...SCALES,d.scale])].sort((a,b)=>a-b).map(s=>`<option value="${s}" ${Number(d.scale)===Number(s)?'selected':''}>1:${s}</option>`).join('')}</select></label>
       <label class="vds-field">Units<select data-d="units">${UNITSEL.map(([v,l])=>`<option value="${v}" ${d.units===v?'selected':''}>${l}</option>`).join('')}</select></label>
       <label class="vds-field">Date<input type="date" data-d="date" value="${esc(d.date||today())}"></label>
       <label class="vds-field">Prepared by<input data-d="preparedBy" value="${esc(d.preparedBy||'')}"></label>
       <label class="vds-field">Checked by<input data-d="checkedBy" value="${esc(d.checkedBy||'')}"></label>
       <label class="vds-field">Approved by<input data-d="approvedBy" value="${esc(d.approvedBy||'')}"></label>
     </div><label class="vds-field wide">Notes / disclaimer<input data-d="notes" value="${esc(d.notes||'')}"></label></div>
     <div class="vds-prop-group"><h4>Page & sheet</h4><div class="vds-prop-grid">
       <label class="vds-field wide">Page name<input data-p="name" value="${esc(pg.name||'')}"></label>
       <label class="vds-field">Sheet<select data-psheet>${Object.keys(SHEETS).map(k=>`<option value="${k}">${k} ${SHEETS[k][0]}×${SHEETS[k][1]} mm</option>`).join('')}<option value="custom">Custom</option></select></label>
       <label class="vds-field">Grid size<input type="number" min="1" data-p="grid" value="${pg.grid||20}"></label>
       <label class="vds-field">Width<input type="number" min="100" data-p="width" value="${pg.width}"></label>
       <label class="vds-field">Height<input type="number" min="100" data-p="height" value="${pg.height}"></label>
     </div><div style="display:flex;gap:5px;flex-wrap:wrap"><button class="vds-btn" data-act="upload-bg">Upload background</button><button class="vds-btn" data-act="calibrate">Calibrate scale</button>${pg.background?`<button class="vds-btn danger" data-act="remove-bg">Remove background</button>`:''}</div></div>
     <div class="vds-prop-group"><h4>Background reference</h4><div class="vds-prop-grid">
       <label class="vds-field">Opacity<input type="range" min="0" max="1" step="0.05" data-bg="bgOpacity" value="${pg.bgOpacity??.6}"></label>
       <label class="vds-field">Locked<input type="checkbox" data-bg="bgLocked" ${pg.bgLocked?'checked':''}></label>
     </div><p class="vds-meta-note">Uploaded floor plans / photos are reference backgrounds only. Dimensions are not inferred from uncalibrated images — use Calibrate scale.</p></div>
     <div class="vds-prop-group"><h4>Document control & connected records</h4><p class="vds-meta-note">Document number ${esc(d.drawingNumber||'—')} · Rev ${esc(d.revision||'00')} · ${esc(d.mode)} mode. Save writes a V49 controlled record with revision history.</p><button class="vds-btn" data-act="go-loto">Open LOTO Management Studio</button></div>`;
    body.querySelectorAll('[data-d]').forEach(el=>el.onchange=()=>{pushHistory();state.design[el.dataset.d]=el.type==='number'?Number(el.value):el.value;markDirty();renderAll()});
    body.querySelectorAll('[data-p]').forEach(el=>el.onchange=()=>{pushHistory();page()[el.dataset.p]=el.dataset.p==='name'?el.value:Number(el.value)||20;markDirty();renderAll()});
    const sh=body.querySelector('[data-psheet]');if(sh){const cur=Object.keys(SHEETS).find(k=>SHEETS[k][0]==pg.width&&SHEETS[k][1]==pg.height)||'custom';sh.value=cur;sh.onchange=()=>{if(sh.value!=='custom'&&SHEETS[sh.value]){pushHistory();pg.width=SHEETS[sh.value][0];pg.height=SHEETS[sh.value][1];markDirty();renderAll()}}}
    body.querySelectorAll('[data-bg]').forEach(el=>el.onchange=()=>{pushHistory();if(el.dataset.bg==='bgOpacity')pg.bgOpacity=Number(el.value);else pg.bgLocked=el.checked;markDirty();drawCanvas()});
    body.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{if(b.dataset.act==='upload-bg')handleAct('upload');else if(b.dataset.act==='calibrate'){state.tool='calibrate';renderTools();toast('Calibration: click two reference points','ok')}else if(b.dataset.act==='remove-bg'){pushHistory();delete pg.background;markDirty();renderAll()}else if(b.dataset.act==='go-loto'){location.hash='#/'+ROUTE_LOTO}});
    return;
  }
  if(objs.length>1){
    body.innerHTML=`<div class="vds-prop-group"><h4>${objs.length} objects selected</h4><div class="vds-prop-grid">
      <label class="vds-field">Fill<input type="color" data-m="fill" value="#2563eb"></label>
      <label class="vds-field">Stroke<input type="color" data-m="stroke" value="#2563eb"></label>
      <label class="vds-field">Opacity<input type="range" min="0" max="1" step="0.05" data-m="opacity" value="1"></label>
      <label class="vds-field">Rotation<input type="number" data-m="rotation" value="0"></label>
      <label class="vds-field wide">Layer<select data-m="layerId">${state.design.layers.filter(l=>!l.locked).map(l=>`<option value="${l.id}">${esc(l.name)}</option>`).join('')}</select></label>
    </div><p class="vds-meta-note">Changes apply to all selected objects.</p></div>`;
    body.querySelectorAll('[data-m]').forEach(el=>el.onchange=()=>{pushHistory();const k=el.dataset.m,v=k==='opacity'||k==='rotation'?Number(el.value):k==='fill'&&el.type==='color'?'#'+el.value.replace('#',''):el.value;objs.forEach(o=>o[k]=v);markDirty();renderAll()});
    return;
  }
  const o=objs[0],d=state.design;
  const numField=(k,l,step='1')=>`<label class="vds-field">${l}<input type="number" step="${step}" data-o="${k}" value="${Number(o[k])||0}"></label>`;
  body.innerHTML=`
   <div class="vds-prop-group"><h4>${esc(o.name||o.type)}</h4><div class="vds-prop-grid">
     <label class="vds-field wide">Label / text<input data-o="label" value="${esc(o.label||'')}"></label>
     <label class="vds-field">Object ID<input value="${esc(o.id)}" readonly></label>
     <label class="vds-field">Category<input data-o="category" value="${esc(o.category||'')}"></label>
     ${numField('x','X ('+unitLabel()+')')}${numField('y','Y')}${numField('w','Width')}${numField('h','Height')}${numField('rotation','Rotation °')}${numField('strokeWidth','Line weight')}
     <label class="vds-field">Fill<input type="color" data-o="fill" value="${/^#/.test(o.fill)?o.fill:'#ffffff'}"></label>
     <label class="vds-field">Border / color<input type="color" data-o="stroke" value="${/^#/.test(o.stroke)?o.stroke:'#2563eb'}"></label>
     <label class="vds-field">Opacity<input type="range" min="0" max="1" step="0.05" data-o="opacity" value="${o.opacity??1}"></label>
     <label class="vds-field">Line style<select data-o="lineStyle">${['solid','dashed','dotted'].map(s=>`<option ${o.lineStyle===s?'selected':''}>${s}</option>`).join('')}</select></label>
     <label class="vds-field wide">Layer<select data-o="layerId">${d.layers.map(l=>`<option value="${l.id}" ${o.layerId===l.id?'selected':''}>${esc(l.name)}${l.locked?' (locked)':''}</option>`).join('')}</select></label>
     <label class="vds-field">Visible<input type="checkbox" data-o="visible" ${o.visible?'checked':''}></label>
     <label class="vds-field">Locked<input type="checkbox" data-o="locked" ${o.locked?'checked':''}></label>
     <label class="vds-field">Font size<input type="number" min="6" data-o="fontSize" value="${o.fontSize||14}"></label>
   </div></div>
   <div class="vds-prop-group"><h4>Technical properties & links</h4><div class="vds-prop-grid">
     <label class="vds-field wide">Technical specifications<input data-o="props.spec" value="${esc(o.props?.spec||'')}"></label>
     <label class="vds-field">Linked company<input data-o="link.companyId" value="${esc(o.link?.companyId||'')}"></label>
     <label class="vds-field">Linked project<input data-o="link.projectId" value="${esc(o.link?.projectId||'')}"></label>
     <label class="vds-field">Linked equipment<input data-o="link.equipmentId" value="${esc(o.link?.equipmentId||'')}"></label>
     <label class="vds-field">Inventory location<input data-o="link.locationId" value="${esc(o.link?.locationId||'')}"></label>
     <label class="vds-field wide">LOTO / verification ref<input data-o="link.lotoRef" value="${esc(o.link?.lotoRef||'')}"></label>
   </div><p class="vds-meta-note">Measured size: ${fmtLen(realLength(o.w))} × ${fmtLen(realLength(o.h))} ${unitLabel()} at 1:${d.scale}. Links are references to existing SURI records; no duplicate master records are created.</p>
   <div style="display:flex;gap:5px;flex-wrap:wrap"><button class="vds-btn" data-act="dup-obj">Duplicate</button><button class="vds-btn" data-act="pick-layer">Move to active layer</button><button class="vds-btn danger" data-act="del-obj">Delete</button></div></div>`;
  const setVal=(el)=>{const path=el.dataset.o;if(!path)return;pushHistory();let v=el.type==='checkbox'?el.checked:el.type==='range'||el.type==='number'?Number(el.value):el.value;if(el.type==='color')v='#'+el.value.replace('#','');if(path.includes('.')){const [a,b]=path.split('.');o[a]=o[a]||{};o[a][b]=v}else o[path]=v;markDirty();if(path==='layerId'){const l=layerById(d,o.layerId);if(l&&l.color&&el.type==='select')o.stroke=l.color}renderCanvasOnly();renderRightSoon();};
  body.querySelectorAll('[data-o]').forEach(el=>el.onchange=()=>setVal(el));
  body.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{if(b.dataset.act==='dup-obj')doObjectAction('duplicate');else if(b.dataset.act==='del-obj')doObjectAction('delete');else if(b.dataset.act==='pick-layer'){pushHistory();o.layerId=activeLayer(d).id;markDirty();renderAll()}});
}
function renderLayersPanel(body){
  const d=state.design;
  const rows=d.layers.map((l,i)=>`<div class="vds-layer${d.activeLayer===l.id?' active':''}" data-layer="${l.id}">
    <input type="color" value="${/^#/.test(l.color)?l.color:'#2563eb'}" data-lcolor="${l.id}" style="width:14px;height:14px;border:0;padding:0;background:none;cursor:pointer" title="Layer color">
    <span class="vds-layer-name" data-lname="${l.id}" title="Double-click to rename">${esc(l.name)}</span>
    <span class="vds-layer-actions">
      <button class="vds-mini${l.visible?'':' off'}" data-lact="vis" data-id="${l.id}" title="Show / hide">${l.visible?'◉':'○'}</button>
      <button class="vds-mini${l.locked?' off':''}" data-lact="lock" data-id="${l.id}" title="Lock / unlock">${l.locked?'🔒':'🔓'}</button>
      <button class="vds-mini" data-lact="up" data-id="${l.id}" title="Move up" ${i===0?'disabled':''}>↑</button>
      <button class="vds-mini" data-lact="down" data-id="${l.id}" title="Move down" ${i===d.layers.length-1?'disabled':''}>↓</button>
      <button class="vds-mini" data-lact="dup" data-id="${l.id}" title="Duplicate layer">⧉</button>
      <button class="vds-mini danger" data-lact="del" data-id="${l.id}" title="Delete layer">×</button>
    </span></div>`).join('');
  body.innerHTML=`<div class="vds-prop-group"><h4>Layers</h4><div style="display:flex;gap:5px"><button class="vds-btn pri" data-lact="add" style="flex:1">+ Add layer</button><button class="vds-btn" data-lact="group">Group layer</button></div></div><div style="display:grid;gap:5px">${rows}</div><p class="vds-meta-note">Active layer receives new objects. Hidden/locked layers are not rendered/selectable. Layer order controls stacking.</p>`;
  body.querySelectorAll('[data-layer]').forEach(row=>row.onclick=e=>{if(e.target.closest('input,button'))return;state.design.activeLayer=row.dataset.layer;markDirty();renderAll()});
  body.querySelectorAll('[data-lname]').forEach(sp=>sp.ondblclick=e=>{e.stopPropagation();const l=layerById(d,sp.dataset.lname);const nm=prompt('Rename layer:',l.name);if(nm&&nm.trim()){pushHistory();l.name=nm.trim();markDirty();renderAll()}});
  body.querySelectorAll('[data-lcolor]').forEach(inp=>inp.oninput=()=>{const l=layerById(d,inp.dataset.lcolor);l.color='#'+inp.value.replace('#','');markDirty();renderCanvasOnly()});
  body.querySelectorAll('[data-lact]').forEach(b=>b.onclick=e=>{e.stopPropagation();const act=b.dataset.lact,id=b.dataset.id;const idx=d.layers.findIndex(l=>l.id===id);if(act==='add'){const name=prompt('New layer name:','New Layer');if(!name||!name.trim())return;pushHistory();const id2=uid('ly');d.layers.unshift({id:id2,name:name.trim(),color:'#2563eb',visible:true,locked:false,opacity:1,lineStyle:'solid',lineWeight:2,groupName:'Custom'});d.activeLayer=id2}
    else if(act==='group'){const l=d.layers[idx];if(!l)return;const g=prompt('Group name for selected layer:',l.groupName||'Engineering');if(g){pushHistory();l.groupName=g.trim()}}
    else if(act==='vis'){pushHistory();d.layers[idx].visible=!d.layers[idx].visible}
    else if(act==='lock'){pushHistory();d.layers[idx].locked=!d.layers[idx].locked}
    else if(act==='up'&&idx>0){pushHistory();[d.layers[idx-1],d.layers[idx]]=[d.layers[idx],d.layers[idx-1]]}
    else if(act==='down'&&idx<d.layers.length-1){pushHistory();[d.layers[idx+1],d.layers[idx]]=[d.layers[idx],d.layers[idx+1]]}
    else if(act==='dup'){pushHistory();const c=clone(d.layers[idx]);c.id=uid('ly');c.name=c.name+' copy';d.layers.splice(idx+1,0,c)}
    else if(act==='del'){if(d.layers.length<2)return toast('At least one layer is required','warn');if(page().objects.some(o=>o.layerId===id)&&!confirm('Layer contains objects. Delete layer and move objects to first layer?'))return;pushHistory();const fallback=d.layers.find(l=>l.id!==id);page().objects.forEach(o=>{if(o.layerId===id)o.layerId=fallback.id});d.layers.splice(idx,1);if(d.activeLayer===id)d.activeLayer=fallback.id}
    markDirty();renderAll();});
}

/* ---------- Modals: templates, saved, export, commands ---------- */
function openTemplates(){
  const body=h('div',{class:'vds-modal-grid'},...TEMPLATES.map(t=>h('button',{type:'button',class:'vds-template-card',onclick:()=>{if(!confirm('Load template "'+t.name+'"? Current drawing will be replaced; export or save first if needed.'))return;m.close();state.design=newDesign(t.id);state.sel.clear();state.undo=[];state.redo=[];state.zoom=.72;state._userZoom=false;renderAll();setTimeout(fitZoom,60);toast('Template loaded: '+t.name,'ok')}},h('strong',{},t.name),h('small',{},t.desc),h('small',{},t.scale?'Scale 1:'+t.scale+' · '+t.units:t.id))));let m;m=modal({title:'Design Studio templates',size:'wide',body,footer:[h('button',{type:'button',class:'btn',onclick:()=>m.close()},'Close')]});
}
async function openSaved(){
  const all=(await DB.all('contextForms')).filter(r=>r.imsKind===KIND).sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt)));
  const body=h('div');body.append(all.length?h('div',{},...all.map(r=>h('div',{class:'vds-saved-item'},h('div',{class:'main'},h('strong',{},r.title||'Untitled drawing'),h('small',{},(r.drawingNumber||'')+' · Rev '+(r.revision||'00')+' · '+new Date(r.updatedAt||r.createdAt).toLocaleString())),h('button',{type:'button',class:'btn sm primary',onclick:()=>{m.close();openSavedDesign(r.id)}},'Open'),h('button',{type:'button',class:'btn sm',style:{color:'#b23a3a'},onclick:async()=>{if(!confirm('Delete saved design "'+r.title+'"?'))return;await DB.del('contextForms',r.id);m.close();openSaved()}},'Delete')))):h('div',{class:'vds-empty'},'No saved designs yet. Click Save to store the current drawing in SURI records.'));
  let m;m=modal({title:'Saved Design Studio drawings',size:'wide',body,footer:[h('button',{type:'button',class:'btn',onclick:()=>m.close()},'Close')]});
}
function snippetSVG(){
  const pg=page(),d=state.design;const W=pg.width,H=pg.height;
  const body=pg.objects.filter(o=>o.visible).map(objMarkup).join('');
  const title=d.titleBlock===false?'':`<g transform="translate(${W-380} ${H-90})"><rect width="370" height="80" fill="#fff" stroke="#18392e" stroke-width="1.5"/><line x1="0" y1="26" x2="370" y2="26" stroke="#18392e"/><line x1="0" y1="53" x2="370" y2="53" stroke="#18392e"/><line x1="180" y1="26" x2="180" y2="80" stroke="#18392e"/><text x="8" y="18" font-family="Inter,Arial" font-size="13" font-weight="700" fill="#18392e">${esc(d.title||'Untitled Drawing')}</text><text x="8" y="45" font-family="Arial" font-size="10" fill="#18392e">${esc(d.company||'SURI')} · ${esc(d.project||'—')}</text><text x="8" y="70" font-family="Arial" font-size="9" fill="#18392e">Scale 1:${esc(d.scale)} · ${esc(d.units)} · Conceptual — verify before use</text><text x="188" y="45" font-family="Arial" font-size="9" fill="#18392e">Dwg ${esc(d.drawingNumber||'')} · Rev ${esc(d.revision||'00')}</text><text x="188" y="70" font-family="Arial" font-size="9" fill="#18392e">${esc(d.status||'Draft')} · ${esc(d.date||'')}</text></g>`;
  const bg=pg.background?`<image href="${esc(pg.background)}" x="${pg.bgX||0}" y="${pg.bgY||0}" width="${pg.bgW||W}" height="${pg.bgH||H}" opacity="${pg.bgOpacity??.6}"/>`:'';
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#ffffff"/>${gridExport(pg)}${bg}${body}${title}</svg>`;
}
function gridExport(pg){if(!state.grid)return '';return `<defs><pattern id="vg" width="${pg.grid}" height="${pg.grid}" patternUnits="userSpaceOnUse"><path d="M${pg.grid} 0H0V${pg.grid}" fill="none" stroke="rgba(37,99,235,.08)" stroke-width=".5"/></pattern></defs><rect width="${pg.width}" height="${pg.height}" fill="url(#vg)"/>`}
function downloadBlob(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function exportFile(kind){
  const d=state.design;let name=(d.drawingNumber||'SURI-DSG')+'_'+String(d.title||'Drawing').replace(/[^A-Za-z0-9]+/g,'-')+'_Rev'+String(d.revision||'00');
  if(kind==='svg'){downloadBlob(name+'.svg',new Blob([snippetSVG()],{type:'image/svg+xml'}));toast('SVG exported','ok');return}
  if(kind==='json'){downloadBlob(name+'.json',new Blob([JSON.stringify(d,null,2)],{type:'application/json'}));toast('JSON design exported','ok');return}
  if(kind==='png'){const svg=snippetSVG(),img=new Image(),url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));img.onload=()=>{const pg=page(),c=document.createElement('canvas'),s=Math.min(2,3000/Math.max(pg.width,pg.height));c.width=Math.round(pg.width*s);c.height=Math.round(pg.height*s);const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.scale(s,s);ctx.drawImage(img,0,0);URL.revokeObjectURL(url);c.toBlob(b=>{if(b){downloadBlob(name+'.png',b);toast('PNG exported','ok')}},'image/png')};img.onerror=()=>{URL.revokeObjectURL(url);toast('PNG export failed — use Print/PDF','crit')};img.src=url;return}
  if(kind==='pdf'){const win=window.open('','_blank');if(!win)return toast('Allow pop-ups to print/PDF','warn');const pg=page();win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(name)}</title><style>@page{size:A3 landscape;margin:8mm}body{margin:0;background:#fff}.sheet{width:100%;height:auto}.sheet svg{width:100%;height:auto;display:block}@media print{body{margin:0}}</style></head><body><div class="sheet">${snippetSVG()}</div></body></html>`);win.document.close();win.focus();setTimeout(()=>win.print(),300);return}
  if(kind==='dxf'){const pg=page(),lines=['0','SECTION','2','HEADER','0','ENDSEC','0','SECTION','2','ENTITIES'];for(const o of pg.objects){if(!o.visible)continue;const x=o.x,y=o.y,w=o.w,h=o.h;if(o.type==='rect'||o.type==='wall'||o.type==='symbol'){lines.push('0','LWPOLYLINE','8',o.layerId||'0','90','4','70','1','10',x,'20',y,'10',x+w,'20',y,'10',x+w,'20',y+h,'10',x,'20',y+h)}else if(o.type==='circle'||o.type==='ellipse'){lines.push('0','CIRCLE','8',o.layerId||'0','10',x+w/2,'20',y+h/2,'40',Math.min(w,h)/2)}else if(o.type==='line'||o.type==='polyline'||o.type==='freehand'||o.type==='leader'){const pts=o.points||[[0,0],[1,1]];for(let i=0;i<pts.length-1;i++)lines.push('0','LINE','8',o.layerId||'0','10',x+pts[i][0]*w,'20',y+pts[i][1]*h,'11',x+pts[i+1][0]*w,'21',y+pts[i+1][1]*h)}}lines.push('0','ENDSEC','0','EOF');downloadBlob(name+'.dxf',new Blob([lines.join('\r\n')],{type:'application/dxf'}));toast('Basic DXF exported','ok');return}
}
function openExport(){
  const body=h('div',{style:{display:'grid',gap:'10px'}},h('p',{class:'vds-meta-note'},'Exports use the current page and drawing title block. Editable SVG/JSON preserves vector objects; PNG/PDF are rendered outputs.'),h('div',{style:{display:'flex',gap:'7px',flexWrap:'wrap'}},...[['svg','Export SVG'],['png','Export PNG'],['json','Export JSON design'],['dxf','Export basic DXF'],['pdf','Print / Save PDF']].map(([k,l])=>h('button',{type:'button',class:'btn primary',onclick:()=>{exportFile(k);m.close()}},l))));let m;m=modal({title:'Export drawing',size:'wide',body,footer:[h('button',{type:'button',class:'btn',onclick:()=>m.close()},'Close')]});
}
function openCommands(){
  const cmds=[
    ...toolDefs.map(([id,tip])=>({label:'Tool: '+tip,run:()=>{state.tool=id;renderTools();renderCanvasOnly();if(id==='upload'){handleAct('upload');state.tool='select';renderTools();renderCanvasOnly()}}})),
    {label:'Save design',run:saveDesign},{label:'Open templates',run:openTemplates},{label:'Open saved designs',run:openSaved},{label:'Export drawing',run:openExport},
    {label:'Undo',run:undo},{label:'Redo',run:redo},{label:'Select all objects',run:()=>{state.sel=new Set(page().objects.filter(o=>!o.locked&&o.visible).map(o=>o.id));renderAll()}},{label:'Clear selection',run:()=>{state.sel.clear();renderAll()}},
    {label:'Toggle grid',run:()=>{state.grid=!state.grid;renderAll()}},{label:'Toggle snap',run:()=>{state.snap=!state.snap;updateStatus()}},{label:'Toggle ortho',run:()=>{state.ortho=!state.ortho;updateStatus()}},
    {label:'Fit page to view',run:fitZoom},{label:'Add page',run:()=>{const pg=page();pushHistory();state.design.pages.push({id:uid('p'),name:'Page '+(state.design.pages.length+1),width:pg.width,height:pg.height,grid:pg.grid,objects:[]});state.design.currentPage=state.design.pages.length-1;renderAll()}},
    {label:'Duplicate selected',run:()=>doObjectAction('duplicate')},{label:'Delete selected',run:()=>doObjectAction('delete')},{label:'Group selected',run:()=>doObjectAction('group')},{label:'Ungroup selected',run:()=>doObjectAction('ungroup')},
    {label:'Upload background image / SVG / PDF',run:()=>handleAct('upload')},{label:'Calibrate scale',run:()=>{state.tool='calibrate';renderTools();toast('Click two reference points','ok')}},
    {label:'Open LOTO Management Studio',run:()=>{location.hash='#/'+ROUTE_LOTO}},{label:'Switch Creative / Engineering mode',run:()=>{state.design.mode=state.design.mode==='creative'?'engineering':'creative';renderAll()}}
  ];
  const list=h('div',{style:{display:'grid',gap:'4px',maxHeight:'55vh',overflow:'auto'}});const inp=h('input',{type:'search',class:'vds-input',placeholder:'Type a command or tool…','aria-label':'Search commands'});let m;
  const draw=()=>{const q=inp.value.trim().toLowerCase();list.replaceChildren(...cmds.filter(c=>c.label.toLowerCase().includes(q)).map(c=>h('button',{type:'button',class:'btn',style:{justifyContent:'flex-start'},onclick:()=>{m.close();c.run()}},c.label)))};
  inp.oninput=draw;draw();const body=h('div',{style:{display:'grid',gap:'8px'}},inp,list);m=modal({title:'Command palette',size:'wide',body,footer:[h('button',{type:'button',class:'btn',onclick:()=>m.close()},'Close')]});
  setTimeout(()=>inp.focus(),80);
}

async function uploadBackground(file){
  if(!file)return;const name=file.name.toLowerCase();
  if(name.endsWith('.pdf')){try{const lib=window.pdfjsLib;if(!lib)throw Error('PDF renderer not loaded');const data=await file.arrayBuffer();const pdf=await lib.getDocument({data}).promise;const p=await pdf.getPage(1),vp=p.getViewport({scale:1.5}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await p.render({canvas:c,canvasContext:c.getContext('2d'),viewport:vp}).promise;setBackground(c.toDataURL('image/jpeg',.85),file.name)}catch(e){toast('PDF upload failed: '+e.message,'crit')}return}
  if(!/^image\//.test(file.type)&&!name.endsWith('.svg'))return toast('Choose JPG, PNG, WEBP, SVG or PDF reference','warn');
  const fr=new FileReader();fr.onload=()=>setBackground(fr.result,file.name);fr.onerror=()=>toast('Unable to read image','crit');fr.readAsDataURL(file);
}
function setBackground(dataUrl,name){
  pushHistory();const pg=page();let w=pg.width,h=pg.height;if(dataUrl.startsWith('data:image')){const img=new Image();img.onload=()=>{const ratio=Math.min(pg.width/img.width,pg.height/img.height);pg.bgW=img.width*ratio;pg.bgH=img.height*ratio;pg.bgX=(pg.width-pg.bgW)/2;pg.bgY=(pg.height-pg.bgH)/2;renderAll()};img.src=dataUrl}
  pg.background=dataUrl;pg.bgOpacity=.55;pg.bgLocked=true;pg.bgName=name;pg.bgW=w;pg.bgH=h;pg.bgX=0;pg.bgY=0;markDirty();renderAll();toast('Reference background added. Use Calibrate scale if needed.','ok');
}

/* ---------- Keyboard shortcuts ---------- */
document.addEventListener('keydown',e=>{
  if(!rootEl||!rootEl.isConnected||!state.design)return;const tag=(e.target.tagName||'').toLowerCase();if(['input','textarea','select'].includes(tag)||e.target.isContentEditable)return;
  const mod=e.ctrlKey||e.metaKey;
  if(mod&&e.key.toLowerCase()==='z'){e.preventDefault();undo();return}
  if(mod&&(e.key.toLowerCase()==='y'||(e.shiftKey&&e.key.toLowerCase()==='z'))){e.preventDefault();redo();return}
  if(mod&&e.key.toLowerCase()==='s'){e.preventDefault();saveDesign();return}
  if(mod&&e.key.toLowerCase()==='d'){e.preventDefault();doObjectAction('duplicate');return}
  if(mod&&e.key.toLowerCase()==='a'){e.preventDefault();state.sel=new Set(page().objects.filter(o=>!o.locked&&o.visible).map(o=>o.id));renderAll();return}
  if(mod&&e.key.toLowerCase()==='g'){e.preventDefault();doObjectAction(e.shiftKey?'ungroup':'group');return}
  if(mod&&e.key.toLowerCase()==='c'){e.preventDefault();state.clipboard=clone(selectedObjects());return}
  if(mod&&e.key.toLowerCase()==='v'){e.preventDefault();if(state.clipboard?.length){pushHistory();const copies=state.clipboard.map(o=>{const c=clone(o);c.id=uid('obj');c.x+=24;c.y+=24;return c});page().objects.push(...copies);state.sel=new Set(copies.map(c=>c.id));markDirty();renderAll()}return}
  if(mod&&e.key.toLowerCase()==='k'){e.preventDefault();openCommands();return}
  if(e.key==='Delete'||e.key==='Backspace'){if(selectedObjects().length){e.preventDefault();doObjectAction('delete')}return}
  if(e.key==='Escape'){if(state.poly){state.poly=null;drawCanvas()}if(state.tool!=='select'){state.tool='select';renderTools();renderCanvasOnly()}else if(state.sel.size){state.sel.clear();renderAll()}return}
  const keymap={v:'select',w:'wall',l:'line',p:'polyline',r:'rect',c:'circle',e:'ellipse',a:'arc',f:'freehand',t:'text',d:'dimension',n:'leader'};
  if(keymap[e.key.toLowerCase()]&&!mod){state.tool=keymap[e.key.toLowerCase()];renderTools();renderCanvasOnly();renderRight();}
});

window.s36Routes[ROUTE]=async function(root){
  rootEl=root;if(!state.design)await loadInitialDesign();renderStudio(root);
};
NAV_LABEL[ROUTE]='Visual & Engineering Design Studio';
(function addNav(){
  const groups=['Engineering','Warehouse & Inventory','Workspace'];
  let g=null;for(const name of groups){g=NAV.find(x=>x.g===name);if(g)break}
  if(g&&!g.items.some(i=>i.id===ROUTE))g.items.splice(1,0,{id:ROUTE,l:'Visual & Engineering Design Studio'});
  const wh=NAV.find(x=>x.g==='Warehouse & Inventory');
  if(wh&&!wh.items.some(i=>i.id===ROUTE))wh.items.push({id:ROUTE,l:'Visual & Engineering Design Studio'});
})();
// Link from legacy warehouse floor plan page
(function linkLegacy(){
  const prev=window.s36Routes['s36-warehouse-floor'];
  if(typeof prev==='function'&&!window.s36Routes['s36-warehouse-floor'].__vdsLinked){
    const wrapped=async function(root){await prev(root);if(!root.isConnected)return;if(!root.querySelector('.vds-legacy-link'))root.prepend(h('div',{class:'card vds-legacy-link',style:{marginBottom:'12px',display:'flex',alignItems:'center',gap:'10px',justifyContent:'space-between',flexWrap:'wrap'}},h('strong',{},'Upgrade: Visual & Engineering Design Studio'),h('button',{type:'button',class:'btn primary',onclick:()=>{location.hash='#/'+ROUTE}},'Open V49 Design Studio')))};
    wrapped.__vdsLinked=true;window.s36Routes['s36-warehouse-floor']=wrapped;
  }
})();
// Warehouse Floor Plan now uses the same full-page Design Studio workspace as Engineering.
window.s36Routes['s36-warehouse-floor']=async function(root){
  rootEl=root;
  if(!state.design){await loadInitialDesign()}
  renderStudio(root);
  const r=root.querySelector('.vds-root');if(r)r.dataset.vdsWorkspace='warehouse';
  const brand=root.querySelector('.vds-brand div');if(brand)brand.firstChild.textContent='SURI Design Studio';
};
const whNav=NAV.find(g=>g.g==='Warehouse & Inventory');
if(whNav){const it=whNav.items.find(x=>x.id==='s36-warehouse-floor');if(it)it.l='Floor Plan & Design Studio'}
window.SuriV49Design={getDesign:()=>state.design,newDesign,renderStudio,SYMBOLS:S,TEMPLATES};
})();
