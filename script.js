window.addEventListener('error',e=>{const el=document.getElementById('status'); if(el) el.textContent='Xato: '+e.message;});
// Kategoriyalar: [kalit, belgi, nom, OSM teg, (ixtiyoriy) qoʻshimcha teg filtri]


const CATS = {
  toilets:['🚻','Hojatxona','amenity','toilets'],
  water:['🚰','Ichimlik suvi','amenity','drinking_water'],
  playground:['🛝','Oʻyin maydoni','leisure','playground'],
  cafe:['☕','Kafe','amenity','cafe',null,true],
  fuel:['⛽','Yoqilgʻi quyish','amenity','fuel'],
  pharmacy:['💊','Dorixona','amenity','pharmacy'],
  charging:['🔌','Zaryad stansiyasi','amenity','charging_station'],
  parking:['🅿️','Toʻxtash joyi','amenity','parking'],
  post:['📮','Pochta qutisi','amenity','post_box'],
  recycling:['♻️','Qayta ishlash','amenity','recycling'],
  viewpoint:['🔭','Manzara nuqtasi','tourism','viewpoint'],
  picnic:['🧺','Piknik joyi','tourism','picnic_site'],
  mosque:['🕌','Masjid','amenity','place_of_worship',['religion','muslim']],
  bin:['🗑️','Axlat qutisi','amenity','waste_basket'],
  shelter:['🛖','Panohgoh','amenity','shelter'],
  bench:['🪑','Skameyka','amenity','bench'],
  bank:['🏦','Bank','amenity','bank'],
  notary:['⚖️','Notarius','office','notary'],
  gym:['🏋️','Ochiq sport maydoni','leisure','fitness_station']
};
const PRESETS = {
  'Hammasi':Object.keys(CATS),
  'Toshkent yoʻli':['water','charging','fuel','toilets','playground'],
  'Oila':['playground','toilets'],
  'Yoʻl safari':['fuel','charging','toilets','parking'],
  'Tashqarida':['viewpoint','picnic','water','gym'],
  'Ibodat':['mosque','water','toilets'],
  'Yumushlar':['bank','post','recycling','pharmacy','notary']
};
const $ = id => document.getElementById(id);
const ACTIVE_KEY='yoldosh_active_categories';
let active = new Set(['water','charging','fuel','toilets','playground']);
try{
  const saved=JSON.parse(localStorage.getItem(ACTIVE_KEY)||'null');
  if(Array.isArray(saved)){
    const valid=saved.filter(k=>CATS[k]);
    if(valid.length) active=new Set(valid);
  }
}catch{}
let lastCat = 'water';

// URL hash: #lat/lng/zoom/kat1,kat2
function readHash(){
  const p = location.hash.slice(1).split('/');
  if(p.length>=3 && !isNaN(p[0])){
    if(p.length>=4){
      const hashCategories=p[3].split(',').filter(k=>CATS[k]);
      if(hashCategories.length) active=new Set(hashCategories);
    }
    return [+p[0],+p[1],+p[2]];
  }
  return [41.3111,69.2797,14]; // Toshkent
}
const [lat0,lng0,z0] = readHash();
const map = L.map('map',{zoomControl:false}).setView([lat0,lng0],z0);
let baseTile = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
window.applyMapType = function(type){
  if(!map || typeof L==='undefined') return;
  if(baseTile) map.removeLayer(baseTile);
  const types={
    standard:{url:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',options:{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}},
    satellite:{url:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',options:{maxZoom:19,attribution:'Tiles © Esri'}}
  };
  const config=types[type]||types.standard;
  baseTile=L.tileLayer(config.url,config.options).addTo(map);
  try{localStorage.setItem('yoldosh_map_type',type);}catch{}
};
const savedMapType=localStorage.getItem('yoldosh_map_type')||'standard';
if(savedMapType==='satellite') window.applyMapType('satellite');
else if(savedMapType==='night'||savedMapType==='minimal'){
  try{localStorage.setItem('yoldosh_map_type','standard');}catch{}
}
const clusterOpts = {
  maxClusterRadius:45, disableClusteringAtZoom:16, showCoverageOnHover:false, spiderfyOnMaxZoom:true,
  iconCreateFunction:c=>L.divIcon({className:'',html:`<div class="cl">${c.getChildCount()}</div>`,iconSize:[36,36]})
};
// Har bir kategoriya uchun alohida qatlam: tugma oʻchirilsa belgilar darhol yoʻqoladi, yoqilsa paydo boʻladi
const layers = {};
// Guruh (klaster) belgisi ham kategoriya rangida: sariq = yoqilgʻi, yashil = zaryad, koʻk = suv va hokazo
for(const k of Object.keys(CATS)) layers[k] = L.markerClusterGroup ? L.markerClusterGroup(Object.assign({},clusterOpts,{
  maxClusterRadius:35, disableClusteringAtZoom:18,
  iconCreateFunction:c=>L.divIcon({className:'',iconSize:[38,38],
    html:`<div class="cl" style="background:${PINCOL[k]||'#3b8fe0'};border:3px solid #fff;color:#fff;width:38px;height:38px;box-shadow:0 1px 4px rgba(0,0,0,.4)">${c.getChildCount()}</div>`})
})) : L.layerGroup();

window.setMarkerClustering = function(enabled){
  for(const k of Object.keys(CATS)){
    if(map.hasLayer(layers[k])) map.removeLayer(layers[k]);
    layers[k] = enabled && L.markerClusterGroup
      ? L.markerClusterGroup(Object.assign({},clusterOpts,{
          maxClusterRadius:35,
          disableClusteringAtZoom:18,
          iconCreateFunction:c=>L.divIcon({className:'',iconSize:[38,38],
            html:`<div class="cl" style="background:${PINCOL[k]||'#3b8fe0'};border:3px solid #fff;color:#fff;width:38px;height:38px;box-shadow:0 1px 4px rgba(0,0,0,.4)">${c.getChildCount()}</div>`})
        }))
      : L.layerGroup();
  }
  syncLayers();
  requestAnimationFrame(()=>{
    for(const k of Object.keys(store)){
      if(store[k] && active.has(k)) buildCat(k);
    }
  });
  try{ localStorage.setItem('settings_clusters', enabled?'on':'off'); }catch{}
};
function syncLayers(){
  for(const k in layers){
    const on = active.has(k), has = map.hasLayer(layers[k]);
    if(on && !has) map.addLayer(layers[k]);
    else if(!on && has) map.removeLayer(layers[k]);
  }
}

// Wayside'dagidek vektor belgilar (qolganlari emoji)
const ico = (color,inner)=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="${color}">${inner}</svg>`;
const pump = (color,bolt)=>`<path fill-rule="evenodd" d="M5 3h9v18H5z${bolt?'':'M7 5v5h5V5z'}"/>${bolt?'<path fill="#fff" d="M10.5 6.5l-2.5 5h2l-1 4 3.2-5.2h-2l.8-3.8z"/>':''}<path d="M15 9h1.5a1.5 1.5 0 0 1 1.5 1.5v6a1 1 0 0 0 2 0V9l-2-2" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
const SVG = {
  toilets:ico('#1e7fe0','<circle cx="6.5" cy="4.5" r="2"/><path d="M4.5 8h4a1 1 0 0 1 1 1v6H8.1V21H6.6v-6H6v6H4.5v-6H3.5V9a1 1 0 0 1 1-1z"/><circle cx="17.5" cy="4.5" r="2"/><path d="M17.5 8c1 0 1.6.6 1.9 1.4L21.5 16h-2.2V21h-1.5v-5h-.6v5h-1.5v-5H13.5l2.1-6.6c.3-.8.9-1.4 1.9-1.4z"/>'),
  water:ico('#0288d1','<path d="M12 2.5C9 7 6 10.2 6 14a6 6 0 0 0 12 0c0-3.8-3-7-6-11.5z"/>'),
  playground:ico('#2e7d32','<path d="M12 2l5 7h-3l4 6h-4l3 4H7l3-4H6l4-6H7z"/><rect x="11" y="19" width="2" height="3"/>'),
  fuel:ico('#f5a800',pump('#f5a800',false)),
  charging:ico('#2e9e4f',pump('#2e9e4f',true)),
  parking:ico('#1e6fd0','<rect x="4" y="4" width="16" height="16" rx="3"/><path fill="#fff" fill-rule="evenodd" d="M10 7h3.2a2.7 2.7 0 0 1 0 5.4h-1.6V17H10zm1.6 1.5v2.4h1.5a1.2 1.2 0 0 0 0-2.4z"/>'),
  post:ico('#d32f2f','<path d="M3 5h18v14H3z"/><path d="M3.5 6l8.5 7 8.5-7" fill="none" stroke="#fff" stroke-width="1.8"/>'),
  recycling:ico('#2e9e4f','<path d="M12 4a8 8 0 1 0 8 8h-2.2A5.8 5.8 0 1 1 12 6.2V9l4-4-4-4z"/>'),
  viewpoint:ico('#7b1fa2','<path fill-rule="evenodd" d="M12 5C6.5 5 2.7 9 1.5 12c1.2 3 5 7 10.5 7s9.3-4 10.5-7C21.3 9 17.5 5 12 5zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/><circle cx="12" cy="12" r="2"/>'),
  picnic:ico('#8d6e63','<path d="M3 9h18v2H3zM6 11l-2 8h2l1.5-6h9L18 19h2l-2-8zM8 6h8v2H8z"/>'),
  mosque:ico('#00796b','<path d="M12 2.5c1.2 1.8 4.5 3 4.5 7h-9c0-4 3.3-5.2 4.5-7z"/><rect x="6" y="10.5" width="12" height="7.5"/><rect x="2.5" y="8" width="2.5" height="10"/><rect x="19" y="8" width="2.5" height="10"/><rect x="2" y="18" width="20" height="2.5"/>'),
  bin:ico('#546e7a','<path d="M9 3h6l1 1h4v2H4V4h4zM6 8h12l-1 13H7z"/>'),
  cafe:ico('#6d4c41','<path d="M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 9h2a3 3 0 0 1 0 6h-2v-1.6h2a1.4 1.4 0 0 0 0-2.8h-2z"/><path d="M7 3h2v3H7zM11 3h2v3h-2z"/>'),
  shelter:ico('#795548','<path fill-rule="evenodd" d="M12 3L2 11h3v9h14v-9h3zM10 20v-6h4v6z"/>'),
  bench:ico('#8d6e63','<path d="M3 10h18v3H3zM4 14h2v5H4zM18 14h2v5h-2zM5 6h14v3H5z"/>'),
  gym:ico('#ef6c00','<path d="M2 10h2V8h2v8H4v-2H2zM22 10h-2V8h-2v8h2v-2h2zM7 11h10v2H7z"/>'),
  bank:ico('#1565c0','<path d="M12 2L2 7v2h20V7zM4 10h3v7H4zM10.5 10h3v7h-3zM17 10h3v7h-3zM2 19h20v3H2z"/>'),
  pharmacy:ico('#d32f2f','<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"/>'),
  notary:ico('#5b4b8a','<rect x="5" y="2" width="15" height="20" rx="2" fill="#fff" stroke="#5b4b8a" stroke-width="1.2"/><rect x="2" y="5" width="5" height="17" rx="2" fill="#eef2f4" stroke="#5b4b8a" stroke-width="1.2"/><path d="M8 7h9M8 10h9M8 13h9M8 16h9" fill="none" stroke="#5b4b8a" stroke-width="1.4" stroke-linecap="round"/><circle cx="17" cy="17" r="4" fill="#e63d74"/><circle cx="17" cy="17" r="2.4" fill="none" stroke="#ffd5e2" stroke-width=".8"/><path d="M15.7 17l1 1 1.7-2" fill="none" stroke="#fff" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 20l6-5" fill="none" stroke="#bd4d37" stroke-width="4" stroke-linecap="round"/><circle cx="10" cy="15" r="4" fill="#c85a45"/>')
};

function renderChips(){
  $('presets').innerHTML = Object.keys(PRESETS).map(n=>{
    const on = PRESETS[n].length===active.size && PRESETS[n].every(k=>active.has(k));
    return `<button data-p="${n}" class="${on?'on':''}">${I18N[LANG].pre[n] || n}</button>`;}).join('');
  $('cats').innerHTML = Object.entries(CATS).map(([k,c])=>
    `<button data-c="${k}" class="${active.has(k)?'on':''}">${SVG[k]||c[0]} ${catName(k)}</button>`).join('');
  const aboutCategories = $('aboutCategories');
  if(aboutCategories) aboutCategories.innerHTML = Object.entries(CATS).map(([k,c])=>
    `<span class="about-category"><span class="about-category-icon" aria-hidden="true">${SVG[k]||c[0]}</span><span class="about-category-label">${catName(k)}</span></span>`).join('');
}
$('presets').onclick = e=>{
  const n=e.target.closest('button')?.dataset.p;
  if(!n) return;
  const selected=PRESETS[n].length===active.size && PRESETS[n].every(k=>active.has(k));
  active=selected ? new Set() : new Set(PRESETS[n]);
  lastCat=PRESETS[n][0];
  changed();
};
$('cats').onclick = e=>{const k=e.target.closest('button')?.dataset.c; if(!k) return;
  if(active.has(k)){            // oʻchirish: belgilar darhol yoʻqoladi, serverga soʻrov kerak emas
    active.delete(k); renderChips(); syncHash(); syncLayers(); renderMine();
    if(emptyCategories.has(k)) delete store[k];
    $('status').textContent = active.size ? `"${CATS[k][1]}" yashirildi.` : 'Kamida bitta kategoriyani tanlang.';
    return;
  }
  active.add(k); lastCat=k; changed();   // yoqish: belgilar paydo boʻladi
};
function changed(){
  renderChips(); syncHash();
  syncLayers(); renderMine();
  for(const k of active) failed.delete(k);
  renderCategoryIssues();
  if(active.size) ensure();
  else $('status').textContent=T('pickOne');
}

function syncHash(){
  const c=map.getCenter();
  try{localStorage.setItem(ACTIVE_KEY,JSON.stringify([...active].filter(k=>CATS[k])));}catch{}
  history.replaceState(null,'',`#${c.lat.toFixed(5)}/${c.lng.toFixed(5)}/${map.getZoom()}/${[...active].join(',')}`);
}

const esc = s => String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
let ctl = null, timer = null, addrMarker = null;
const OVERPASS = ['https://overpass.osm.ch/api/interpreter','https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass.private.coffee/api/interpreter'];


// Barcha serverlarga bir vaqtda soʻrov; birinchi javob beradigani olinadi, 15 soniyada tugaydi
function overpass(query, signal, ms=15000){
  return Promise.any(OVERPASS.map(async url=>{
    const c = new AbortController();
    const t = setTimeout(()=>c.abort(),ms);
    signal.addEventListener('abort',()=>c.abort());
    try{
      const r = await fetch(url,{method:'POST',body:'data='+encodeURIComponent(query),
        headers:{'Content-Type':'application/x-www-form-urlencoded'},signal:c.signal});
      if(!r.ok) throw new Error(r.status);
      const data=await r.json();
      const timestamp=data.osm3s?.timestamp_osm_base;
      const snapshot=typeof timestamp==='string'&&/^\d{4}-\d{2}-\d{2}T/.test(timestamp)
        ? Date.parse(timestamp)
        : NaN;
      if(Number.isFinite(snapshot)&&Date.now()-snapshot>7*24*3600*1000){
        throw new Error('Overpass serveridagi OSM maʼlumoti eskirgan.');
      }
      return data;
    }finally{ clearTimeout(t); }
  }));
}

// ===== Belgilar: butun Toshkent uchun bir marta yuklanadi va joyida turadi =====
const CITY_BB = [41.15,69.08,41.45,69.48].join(',');   // janub,gʻarb,shimol,sharq
const KEEP = ['name','name:uz','addr:street','addr:housenumber','opening_hours','fee','wheelchair'];
const store = {};            // kategoriya -> [{la,lo,t}]
const failed = new Set();
const emptyCategories = new Set();
const TTL = 7*24*3600*1000;  // brauzerda 7 kun saqlanadi (sayt tez ochilishi uchun)
const readCache = k=>{ try{ const o=JSON.parse(localStorage.getItem('yoldosh_c2_'+k)); return o && Date.now()-o.t<TTL ? o.d : null; }catch{ return null; } };
const writeCache = (k,d)=>{ try{ localStorage.setItem('yoldosh_c2_'+k,JSON.stringify({t:Date.now(),d})); }catch{} };

const PINCOL = {toilets:'#1e7fe0',water:'#0288d1',playground:'#2e7d32',fuel:'#f5a800',charging:'#2e9e4f',parking:'#1e6fd0',post:'#d32f2f',recycling:'#2e9e4f',viewpoint:'#7b1fa2',picnic:'#8d6e63',mosque:'#00796b',bin:'#546e7a',cafe:'#6d4c41',shelter:'#795548',bench:'#8d6e63',gym:'#ef6c00',bank:'#1565c0',pharmacy:'#d32f2f',notary:'#5b4b8a'};
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
.mpin{position:relative;width:40px;height:52px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35));transform-origin:50% 100%;transition:transform .12s}
.mpin .bg{display:block}
.mpin .in{position:absolute;left:9px;top:8px;width:22px;height:22px}
.mpin .in svg{display:block}
.mpin.mine .bg path{stroke:#14281a;stroke-dasharray:3 2}
.mpin.sel{transform:scale(1.2)}
.route-brand{margin-left:5px;font-size:1.1em;vertical-align:-1px}
`}));
// Tomchi (pin) shaklidagi belgi: rangli tomchi, ichida oq doira va ikonka
function pinIcon(key, mine){
  return L.divIcon({className:'',iconSize:[40,52],iconAnchor:[20,50],popupAnchor:[0,-46],
    html:`<div class="mpin${mine?' mine':''}"><svg class="bg" viewBox="0 0 40 52" width="40" height="52"><path d="M20 1.5C9.7 1.5 1.5 9.6 1.5 19.8 1.5 33 20 50.5 20 50.5S38.5 33 38.5 19.8C38.5 9.6 30.3 1.5 20 1.5z" fill="${PINCOL[key]||'#5f7f96'}" stroke="#fff" stroke-width="2"/><circle cx="20" cy="19.5" r="13" fill="#fff"/></svg><div class="in">${SVG[key]||CATS[key][0]}</div></div>`});
}
function popupHtml(key,x){
  const c = CATS[key], t = x.t;
  let h = `<b>${c[0]} ${esc(t.name||c[1])}</b>`;
  if(t.name) h += `<br>${c[1]}`;
  const addr=[t['addr:street'],t['addr:housenumber']].filter(Boolean).join(' ');
  h += addr ? `<br>📍 ${esc(addr)}` : `<br><span class="addr" data-lat="${x.la}" data-lng="${x.lo}">📍 Manzil aniqlanmoqda…</span>`;
  if(t.opening_hours) h += `<br>🕒 ${esc(t.opening_hours)}`;
  if(t.fee) h += `<br>💰 Toʻlov: ${t.fee==='yes'?'bor':t.fee==='no'?'yoʻq':esc(t.fee)}`;
  if(t.wheelchair) h += `<br>♿ ${t.wheelchair==='yes'?'Mos':t.wheelchair==='no'?'Mos emas':esc(t.wheelchair)}`;
  h += `<br><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${x.la},${x.lo}">Google Maps: Yoʻnalish → <i class="fa-brands fa-google route-brand" aria-hidden="true"></i></a>`;
  h += `<br><a target="_blank" rel="noopener" href="https://yandex.com/maps/?rtext=~${x.la},${x.lo}&rtt=auto">Yandex Maps: Yoʻnalish → <i class="fa-brands fa-yandex route-brand" aria-hidden="true"></i></a>`;
  return h;
}
const buildGeneration = {};
const searchMarkers = new Map();
const normalizeSearchText = s => String(s||'')
  .toLocaleLowerCase('uz')
  .normalize('NFKC')
  .replace(/[ʻʼ'‘`]/g, '')
  .replace(/[^a-z0-9а-яўқғҳёӢүöğşç\- ]/gi,' ')
  .replace(/\s+/g,' ')
  .trim();
function searchLocalMarkers(query){
  const needle=normalizeSearchText(query);
  if(!needle) return [];
  const matches=[];
  for(const [key,data] of Object.entries(store)){
    if(!active.has(key)) continue;
    for(const x of data||[]){
      const t=x.t||{};
      const haystack=normalizeSearchText([
        t.name,
        t['name:uz'],
        t['addr:street'],
        t['addr:housenumber'],
        CATS[key]?.[1]
      ].filter(Boolean).join(' '));
      if(haystack.includes(needle) || needle.split(' ').every(part=>haystack.includes(part))){
        matches.push({key,lat:x.la,lng:x.lo,name:t['name:uz']||t.name||CATS[key][1]});
      }
    }
  }
  for(const p of [...MENING_JOYLARIM,...mineData]){
    if(!active.has(p.key)) continue;
    const haystack=normalizeSearchText([p.name,CATS[p.key]?.[1]].filter(Boolean).join(' '));
    if(haystack.includes(needle) || needle.split(' ').every(part=>haystack.includes(part))){
      matches.push({key:p.key,lat:p.lat,lng:p.lng,name:p.name||CATS[p.key][1],mine:true});
    }
  }
  return matches;
}
function buildCat(key){
  const g = layers[key], data = store[key] || [];
  const generation = (buildGeneration[key] || 0) + 1;
  buildGeneration[key] = generation;
  g.clearLayers();
  const icon = pinIcon(key);
  let index = 0;
  const addBatch = ()=>{
    if(buildGeneration[key] !== generation) return;
    const end = Math.min(index + 150, data.length), markers = [];
    for(; index < end; index++){
      const x = data[index];
      const marker=L.marker([x.la,x.lo],{icon})
        .bindPopup(popupHtml(key,x))
        .bindTooltip(esc(x.t['name:uz']||x.t.name||CATS[key][1]),{permanent:true,direction:'top',offset:[0,-46],className:'lbl'});
      marker._yoldoshKey=key;
      marker._yoldoshName=x.t['name:uz']||x.t.name||CATS[key][1];
      searchMarkers.set(`${key}:${x.la}:${x.lo}:${marker._yoldoshName}`,marker);
      markers.push(marker);
    }
    if(g.addLayers) g.addLayers(markers);
    else markers.forEach(m=>g.addLayer(m));
    if(index < data.length) requestAnimationFrame(addBatch);
  };
  addBatch();
}
// Bir nechta kategoriya bitta soʻrov bilan olinadi (serverni kam qiynaydi, birin-ketin tiqilib qolmaydi)
async function fetchMany(keys, bb, ms){
  const parts = keys.map(k=>`nwr["${CATS[k][2]}"="${CATS[k][3]}"]${CATS[k][4]?`["${CATS[k][4][0]}"="${CATS[k][4][1]}"]`:''}(${bb});`).join('');
  const q = `[out:json][timeout:60];(${parts});out center 20000;`;
  const data = await overpass(q, new AbortController().signal, ms);
  if(data.remark && /error|timeout|killed|out of memory/i.test(data.remark)) throw new Error(data.remark);
  const res = {}; keys.forEach(k=>res[k]=[]);
  for(const el of data.elements||[]){
    const la = el.lat ?? el.center?.lat, lo = el.lon ?? el.center?.lon;
    if(la==null) continue;
    const key = keys.find(k=>el.tags?.[CATS[k][2]]===CATS[k][3] && (!CATS[k][4] || el.tags[CATS[k][4][0]]===CATS[k][4][1]));
    if(!key) continue;
    const t = {}; for(const k of KEEP) if(el.tags?.[k]) t[k]=el.tags[k];
    res[key].push({la,lo,t});
  }
  return res;
}
function renderCategoryIssues(){
  const root=$('categoryIssues');
  if(!root) return;
  root.textContent='';
  const issues=[];
  for(const k of Object.keys(CATS)){
    if(CATS[k][5]&&!(window.JOYLAR?.[k]?.length)) issues.push([k,'categoryMissingStatic']);
    else if(failed.has(k)) issues.push([k,'categoryFetchFailed']);
    else if(emptyCategories.has(k)) issues.push([k,'categoryNoResults']);
  }
  if(!issues.length){
    root.textContent=T('categoryIssuesEmpty');
    return;
  }
  const list=document.createElement('ul');
  for(const [key,message] of issues){
    const item=document.createElement('li');
    item.textContent=T(message,catName(key));
    list.append(item);
  }
  root.append(list);
}
function updateStatus(){
  renderCategoryIssues();
  if(!active.size){ $('status').textContent=T('pickOne'); return; }
  const n = [...active].reduce((s,k)=>s+(store[k]?.length||0),0);
  const unavailable = [...active].filter(k=>failed.has(k)).map(catName);
  if(unavailable.length){
    $('status').textContent = `${T('categoryFail',unavailable.join(', '))} ${T('retry')}`;
    return;
  }
  const part = [...active].some(k=>partial.has(k));
  const miss = [...active].some(k=>CATS[k][5] && !(window.JOYLAR?.[k]?.length));
  $('status').textContent = n ? (part ? T('partial',n) : T('done',n)) : (miss ? T('noStatic') : T('none'));
}
const partial = new Set();   // faqat koʻrinib turgan hudud yuklangan kategoriyalar
// joylar.js index.html ichida defer tartibida yuklanadi.
// Xaritaga tegishli maʼlumotlar tayyor bo‘lishini kutib olib, soʻrovni birdaniga boshlaymiz.
const staticReady = Promise.resolve();
let running = false;
let ensureRequested = false;
async function ensure(){
  if(running){
    ensureRequested = true;
    return;
  }
  running = true;
  ensureRequested = false;
  try{
    await staticReady;
    let todo;
    while((todo=[...active].filter(k=>(!store[k] || partial.has(k)) && !failed.has(k))).length){
      const need = [];
      for(const k of todo){
        const c = window.JOYLAR?.[k] || readCache(k);
        if(c){ store[k]=c; if(c.length) emptyCategories.delete(k); else emptyCategories.add(k); partial.delete(k); buildCat(k); }
        else if(CATS[k][5]){ store[k]=[]; emptyCategories.delete(k); partial.delete(k); buildCat(k); }
        else need.push(k);
      }
      if(!need.length){ updateStatus(); continue; }
      need.forEach(k=>emptyCategories.delete(k));
      $('status').textContent = `Yuklanmoqda: ${need.map(k=>CATS[k][1]).join(', ')}…`;
      // 1) avval koʻrinib turgan hudud (tez)
      const fresh = need.filter(k=>!store[k]);
      if(fresh.length){
        try{
          const b = map.getBounds(), bb = [b.getSouth(),b.getWest(),b.getNorth(),b.getEast()].map(v=>v.toFixed(5)).join(',');
          const results = await Promise.allSettled(fresh.map(k=>fetchMany([k], bb, 20000)));
          for(let i=0;i<fresh.length;i++){
            const k=fresh[i], result=results[i];
            if(result.status==='fulfilled'){
              store[k]=result.value[k]||[];
              partial.add(k);
              buildCat(k);
            }
          }
          updateStatus();
        }catch{}
      }
      // 2) keyin butun Toshkent
      try{
        const results = await Promise.allSettled(need.map(k=>fetchMany([k], CITY_BB, 50000)));
        for(let i=0;i<need.length;i++){
          const k=need[i], result=results[i];
          if(result.status==='fulfilled'){
            const data=result.value[k]||[];
            store[k]=data;
            partial.delete(k);
            failed.delete(k);
            if(data.length) emptyCategories.delete(k);
            else emptyCategories.add(k);
            if(data.length) writeCache(k,data);
            buildCat(k);
          }else{
            failed.add(k);
            emptyCategories.delete(k);
          }
        }
        updateStatus();
      }catch(e){
        need.forEach(k=>failed.add(k));
        need.forEach(k=>emptyCategories.delete(k));
        renderCategoryIssues();
        const why = e?.errors?.[0]?.message || e?.message || '';
        $('status').textContent = (need.some(k=>store[k]?.length)
          ? 'Butun Toshkentni yuklab boʻlmadi, faqat koʻrinib turgan hudud koʻrsatilmoqda.'
          : 'Nuqtalar serveriga ulanib boʻlmadi (internet yoki VPN tekshiring).') + (why?` [${why}]`:'') + ' Tugmani oʻchirib-yoqib koʻring.';
      }
    }
  } finally {
    running = false;
    if(ensureRequested){
      ensureRequested = false;
      ensure();
    }
  }
}

map.on('moveend',()=>{syncHash(); clearTimeout(timer); timer=setTimeout(loadBuildings,500);});

$('sf').onsubmit = async e=>{
  e.preventDefault(); const q=$('q').value.trim(); if(!q) return;
  $('status').textContent='Qidirilmoqda…';
  const localMatches=searchLocalMarkers(q);
  if(localMatches.length){
    const hit=localMatches[0];
    map.setView([hit.lat,hit.lng],17,{animate:true});
    const marker=[...searchMarkers.values()].find(item=>{
      const distance=Math.abs(item.getLatLng().lat-hit.lat)+Math.abs(item.getLatLng().lng-hit.lng);
      return item._yoldoshName===hit.name && distance<0.000001;
    });
    if(marker){
      setTimeout(()=>marker.openPopup(),350);
    }else if(hit.mine){
      const mineMarker=[...mine.getLayers()].find(item=>item._yoldoshName===hit.name);
      if(mineMarker) setTimeout(()=>mineMarker.openPopup(),350);
    }
    $('status').textContent=`${hit.name} topildi${localMatches.length>1?` — ${localMatches.length} ta mos joy`:''}.`;
    return;
  }
  try{
    const r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=uz,ru,en&q='+encodeURIComponent(q));
    const d = await r.json();
    if(d[0]){
      const bb=d[0].boundingbox;
      map.fitBounds([[+bb[0],+bb[2]],[+bb[1],+bb[3]]],{maxZoom:16});
      if(addrMarker) map.removeLayer(addrMarker);
      addrMarker = L.marker([+d[0].lat,+d[0].lon],{zIndexOffset:1000,icon:L.divIcon({className:'',html:'<div class="addr-pin">📍</div>',iconSize:[34,40],iconAnchor:[17,38],popupAnchor:[0,-34]})})
        .bindPopup(`<b>📍 Manzil</b><br>${esc(d[0].display_name)}`).addTo(map).openPopup();
      $('status').textContent='Manzil topildi.';
    }
    else $('status').textContent='Joy topilmadi.';
  }catch{ $('status').textContent='Qidiruv ishlamadi.'; }
};
const MARKED_LOCATION_KEY = 'yoldosh_marked_location';
let markedLocation = null, locPickMode = false, locMarker = null;
try{
  const saved = localStorage.getItem(MARKED_LOCATION_KEY);
  if(saved){
    const point = JSON.parse(saved);
    if(point && Number.isFinite(point.lat) && Number.isFinite(point.lng) &&
       Math.abs(point.lat) <= 90 && Math.abs(point.lng) <= 180) markedLocation = point;
    else localStorage.removeItem(MARKED_LOCATION_KEY);
  }
}catch(e){ console.warn('Saqlangan joyni oʻqib boʻlmadi.',e); }

function setLocPickMode(on, statusKey){
  locPickMode = on;
  $('loc').classList.toggle('on',on);
  document.body.classList.toggle('loc-pick',on);
  if(statusKey) $('status').textContent = T(statusKey);
}
function showMarkedLocation(){
  if(!markedLocation) return;
  if(locMarker) map.removeLayer(locMarker);
  const {lat,lng} = markedLocation;
  locMarker = L.marker([lat,lng],{zIndexOffset:1000,icon:L.divIcon({
    className:'',html:'<div class="addr-pin">📍</div>',iconSize:[34,40],iconAnchor:[17,38],popupAnchor:[0,-34]
  })}).bindPopup(`<b>📍 ${T('markedPoint')}</b><br>${lat.toFixed(5)}, ${lng.toFixed(5)}<br><button type="button" class="delete-marked-location">${T('deletePoint')}</button>`);
  locMarker.on('mouseover',()=>locMarker.openPopup());
  locMarker.on('popupopen',e=>{
    e.popup.getElement()?.querySelector('.delete-marked-location')?.addEventListener('click',deleteMarkedLocation);
  });
  locMarker.addTo(map);
}
function deleteMarkedLocation(){
  try{ localStorage.removeItem(MARKED_LOCATION_KEY); }
  catch(e){ console.warn('Joyni oʻchirib boʻlmadi.',e); $('status').textContent=T('deletePointFailed'); return; }
  if(locMarker) map.removeLayer(locMarker);
  locMarker = null;
  markedLocation = null;
  setLocPickMode(true,'pickPoint');
}
function saveMarkedLocation(point){
  try{ localStorage.setItem(MARKED_LOCATION_KEY,JSON.stringify(point)); return true; }
  catch(e){ console.warn('Joyni saqlab boʻlmadi.',e); return false; }
}
showMarkedLocation();
let gpsMarker = null;
let gpsAccuracy = null;
let gpsWatchId = null;
let locationBannerTimer = null;
let gpsHasInitialFix = false;

function showLocationBanner(type,title,detail,timeout=3000){
  let banner=document.querySelector('.location-banner');
  if(!banner){
    banner=document.createElement('div');
    banner.className='location-banner';
    banner.setAttribute('role','status');
    banner.setAttribute('aria-live','polite');
    let touchStart=null;
    banner.addEventListener('touchstart',event=>{
      const touch=event.changedTouches[0];
      if(touch) touchStart={x:touch.clientX,y:touch.clientY};
    },{passive:true});
    banner.addEventListener('touchend',event=>{
      if(!touchStart) return;
      const touch=event.changedTouches[0];
      if(touch){
        const deltaX=touch.clientX-touchStart.x;
        const deltaY=touch.clientY-touchStart.y;
        if(deltaX < -60 && Math.abs(deltaX)>Math.abs(deltaY)){
          clearTimeout(locationBannerTimer);
          banner.classList.add('swiped-left');
          banner.classList.remove('visible');
        }
      }
      touchStart=null;
    },{passive:true});
    banner.addEventListener('touchcancel',()=>{touchStart=null;},{passive:true});
    document.body.appendChild(banner);
  }
  banner.className=`location-banner visible ${type||''}`;
  banner.innerHTML=`<i class="fa-solid ${type==='error'?'fa-location-crosshairs':type==='success'?'fa-location-dot':'fa-satellite-dish'}" aria-hidden="true"></i><div><strong>${esc(title)}</strong><span>${esc(detail)}</span></div>`;
  clearTimeout(locationBannerTimer);
  locationBannerTimer=setTimeout(()=>{
    banner.classList.remove('visible');
  },timeout);
}

function showGpsLocation(position){
  const point = {lat:position.coords.latitude,lng:position.coords.longitude};
  const latLng=[point.lat,point.lng];
  if(gpsAccuracy){
    gpsAccuracy.setLatLng(latLng).setRadius(position.coords.accuracy || 25);
  }else{
    gpsAccuracy=L.circle(latLng,{
      radius:position.coords.accuracy||25,
      color:'#2878ff',
      weight:1,
      fillColor:'#2878ff',
      fillOpacity:0.12
    }).addTo(map);
  }

  if(gpsMarker){
    gpsMarker.setLatLng(latLng);
  }else{
    gpsMarker=L.marker(latLng,{
      zIndexOffset:1200,
      icon:L.divIcon({
        className:'',
        html:'<div class="gps-pulse"></div><div class="gps-dot"></div>',
        iconSize:[58,58],
        iconAnchor:[29,29],
        popupAnchor:[0,-25]
      })
    }).bindPopup(`<b>📍 ${esc(T('mine'))}</b><br>${point.lat.toFixed(5)}, ${point.lng.toFixed(5)}<br><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${point.lat},${point.lng}">${esc(T('route'))}</a>`).addTo(map);
  }

  $('status').textContent=T('addrFound');
  $('loc').classList.add('on');
  if(!gpsHasInitialFix){
    gpsHasInitialFix=true;
    map.panTo(latLng,{animate:true,duration:0.35});
    showLocationBanner('success',T('addrFound'),'Joriy joylashuvingiz xaritada aniqlandi.');
  }
}

function stopGpsLocation(){
  if(gpsWatchId===null) return;
  navigator.geolocation.clearWatch(gpsWatchId);
  gpsWatchId=null;
  gpsHasInitialFix=false;
  if(gpsMarker){
    map.removeLayer(gpsMarker);
    gpsMarker=null;
  }
  if(gpsAccuracy){
    map.removeLayer(gpsAccuracy);
    gpsAccuracy=null;
  }
  $('loc').classList.remove('on');
  $('status').textContent=T('gpsStopped');
  clearTimeout(locationBannerTimer);
  const banner=document.querySelector('.location-banner');
  if(banner) banner.classList.remove('visible','swiped-left');
}

function requestGpsLocation(){
  if(!navigator.geolocation){
    $('status').textContent=T('noGeo');
    showLocationBanner('error',T('noGeo'),T('noGeoHelp'));
    return;
  }
  const locationManager=window.Telegram?.WebApp?.LocationManager;
  if(locationManager){
    locationManager.init(()=>{
      if(!locationManager.isLocationAvailable) locationManager.openSettings();
    });
  }
  if(addMode) setAddMode(false);
  if(locPickMode) setLocPickMode(false);
  setLocPickMode(false);
  gpsHasInitialFix=false;
  $('status').textContent=T('loading','Joylashuv');
  showLocationBanner('',T('loading','Joylashuv'),T('locationRequestHelp'));
  if(gpsWatchId!==null){
    navigator.geolocation.clearWatch(gpsWatchId);
  }
  gpsWatchId=navigator.geolocation.watchPosition(showGpsLocation,error=>{
    const keepWatching=error.code===error.POSITION_UNAVAILABLE || error.code===error.TIMEOUT;
    if(!keepWatching && gpsWatchId!==null){
      navigator.geolocation.clearWatch(gpsWatchId);
      gpsWatchId=null;
    }
    if(keepWatching){
      $('loc').classList.add('on');
    }else{
      gpsHasInitialFix=false;
      $('loc').classList.remove('on');
    }
    const denied=error.code===error.PERMISSION_DENIED;
    const unavailable=error.code===error.POSITION_UNAVAILABLE;
    const timedOut=error.code===error.TIMEOUT;
    const message=denied ? T('geoDenied')
      : unavailable ? T('locationUnavailable')
      : timedOut ? T('locationTimeout')
      : T('noGeo');
    const detail=denied ? T('geoDeniedHelp')
      : unavailable ? T('locationUnavailableHelp')
      : timedOut ? T('locationTimeoutHelp')
      : T('noGeoHelp');
    $('status').textContent=message;
    showLocationBanner('error',message,detail,keepWatching ? 8000 : 3000);
  },{
    enableHighAccuracy:true,
    timeout:15000,
    maximumAge:30000
  });
}

$('loc').onclick = ()=>{
  if(gpsWatchId!==null){
    stopGpsLocation();
    return;
  }
  requestGpsLocation();
};
$('share').onclick = async ()=>{
  syncHash();
  try{ await navigator.clipboard.writeText(location.href); $('status').textContent='Havola nusxalandi.'; }
  catch{ prompt('Havolani nusxalang:',location.href); }
};

// ===== Oʻz joylarimni qoʻshish (brauzerda saqlanadi) =====
// Joyni kodga qoʻlda yozish uchun shu roʻyxatga qator qoʻshing (// belgisini olib tashlang va lat/lng ni oʻzgartiring).
// key: kategoriya kaliti (toilets, water, playground, fuel, charging, parking, post,
// recycling, viewpoint, picnic, mosque, bin, camp, shelter, bench, gym, bank, pharmacy)
// Koordinata: Google Maps'da joyni oʻng tugma bilan bosing, tepada "41.31…, 69.27…" chiqadi (birinchisi lat, ikkinchisi lng).
const MENING_JOYLARIM = [
  // {key:'water',    name:'Ichimlik suvi (nomi)',     lat:41.0000, lng:69.0000},
  // {key:'charging', name:'Zaryad stansiyasi (nomi)', lat:41.0000, lng:69.0000},
  // {key:'fuel',     name:'Yoqilgʻi quyish (nomi)',   lat:41.0000, lng:69.0000},
];
let mineData = [];
try{ mineData = JSON.parse(localStorage.getItem('yoldosh_places')||'[]'); }catch{}
const mine = L.layerGroup().addTo(map);
let addMode = false;
const saveMine = ()=>{ try{ localStorage.setItem('yoldosh_places',JSON.stringify(mineData)); }catch{} };

function renderMine(){
  mine.clearLayers();
  for(const p of [...MENING_JOYLARIM,...mineData]){
    if(!active.has(p.key)) continue;
    const c = CATS[p.key];
    const icon = pinIcon(p.key,true);
    const marker=L.marker([p.lat,p.lng],{icon,zIndexOffset:500}).bindPopup(
      `<b>${c[0]} ${esc(p.name||c[1])}</b><br>${c[1]} · mening joyim<br><span class="addr" data-lat="${p.lat}" data-lng="${p.lng}">📍 Manzil aniqlanmoqda…</span>${p.id?`<br><a href="#" onclick="delPlace(${p.id});return false">Oʻchirish</a>`:''}`).bindTooltip(esc(p.name||c[1]),{permanent:true,direction:'top',offset:[0,-46],className:'lbl'});
    marker._yoldoshKey=p.key;
    marker._yoldoshName=p.name||c[1];
    marker._yoldoshMine=true;
    searchMarkers.set(`mine:${p.key}:${p.lat}:${p.lng}:${marker._yoldoshName}`,marker);
    marker.addTo(mine);
  }
}
window.delPlace = id=>{ mineData = mineData.filter(p=>p.id!==id); saveMine(); renderMine(); map.closePopup(); };

function setAddMode(on){
  addMode = on;
  document.body.classList.toggle('addmode',on);
  $('add').classList.toggle('on',on);
  if(on){
    const key = active.has(lastCat)?lastCat:[...active][0];
    if(!key){ addMode=false; document.body.classList.remove('addmode'); $('add').classList.remove('on'); $('status').textContent='Avval kategoriyani tanlang.'; return; }
    lastCat = key;
    $('status').textContent=`Xaritada joyni bosing — "${CATS[key][1]}" qoʻshiladi.`;
  }
}
$('add').onclick = ()=>{
  if(locPickMode) setLocPickMode(false);
  setAddMode(!addMode);
};
map.on('click',e=>{
  if(locPickMode){
    const point = {lat:e.latlng.lat,lng:e.latlng.lng};
    markedLocation = point;
    showMarkedLocation();
    setLocPickMode(false);
    $('status').textContent = saveMarkedLocation(point) ? T('markedPoint') : T('savePointFailed');
    if(locMarker) locMarker.openPopup();
    return;
  }
  if(!addMode) return;
  const key = lastCat;
  const name = prompt(`${CATS[key][1]} nomi (ixtiyoriy):`,'');
  if(name===null){ setAddMode(false); return; }
  mineData.push({id:Date.now(),key,lat:e.latlng.lat,lng:e.latlng.lng,name:name.trim()});
  saveMine(); renderMine(); setAddMode(false);
  $('status').textContent='Joy qoʻshildi.';
});

// ===== Bino nomlari: yaqinlashganda (16+) binolar ustiga nomi yoziladi =====
const bLayer = L.layerGroup().addTo(map);
let bctl = null, bKey = '';
async function loadBuildings(){
  if(map.getZoom()<16){ bLayer.clearLayers(); bKey=''; return; }
  const b = map.getBounds(), bb = [b.getSouth(),b.getWest(),b.getNorth(),b.getEast()].map(v=>v.toFixed(4)).join(',');
  if(bb===bKey) return; bKey = bb;
  if(bctl) bctl.abort(); bctl = new AbortController(); const my = bctl;
  try{
    const data = await overpass(`[out:json][timeout:25];nwr["building"]["name"](${bb});out center 150;`, my.signal);
    if(my.signal.aborted) return;
    bLayer.clearLayers();
    for(const el of data.elements){
      const la = el.lat ?? el.center?.lat, lo = el.lon ?? el.center?.lon, t = el.tags||{};
      const name = t['name:uz']||t.name;
      if(la==null || !name) continue;
      L.marker([la,lo],{interactive:false,keyboard:false,icon:L.divIcon({className:'bname',html:`<span>${esc(name)}</span>`,iconSize:[0,0]})}).addTo(bLayer);
    }
  }catch{ bKey=''; }
}
const toggleLbl = ()=>map.getContainer().classList.toggle('show-lbl', map.getZoom()>=15);
map.on('zoomend',toggleLbl); toggleLbl();

// Nuqta oynasi ochilganda manzilni aniqlash (Nominatim, kesh bilan)
const addrCache = {};
map.on('popupopen',async e=>{
  const el = e.popup.getElement()?.querySelector('.addr');
  if(!el) return;
  const k = el.dataset.lat+','+el.dataset.lng;
  if(!addrCache[k]){
    try{
      const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&accept-language=uz,ru,en&lat=${el.dataset.lat}&lon=${el.dataset.lng}`);
      const d = await r.json(), a = d.address||{};
      addrCache[k] = [a.road,a.house_number,a.suburb||a.neighbourhood,a.city||a.town||a.village].filter(Boolean).join(', ') || d.display_name || '';
    }catch{ addrCache[k]=''; }
  }
  el.textContent = addrCache[k] ? '📍 '+addrCache[k] : '📍 Manzil topilmadi';
});

// Ochilgan nuqta belgisi kattalashib, koʻk halqa bilan ajralib turadi
map.on('popupopen',e=>e.popup._source?._icon?.querySelector('.mpin')?.classList.add('sel'));
map.on('popupclose',e=>e.popup._source?._icon?.querySelector('.mpin')?.classList.remove('sel'));

renderChips(); syncLayers(); renderMine();
syncHash();
if(typeof applyLang === 'function') applyLang();
if(localStorage.getItem('settings_clusters')==='off') window.setMarkerClustering(false);
const startMapDataLoad = ()=>{
  map.invalidateSize({pan:false});
  if(active.size) ensure();
  else $('status').textContent=T('pickOne');
  loadBuildings();
};
if(map._loaded) startMapDataLoad();
else map.whenReady(startMapDataLoad);

window.addEventListener('resize',()=>{
  clearTimeout(timer);
  timer=setTimeout(()=>{
    map.invalidateSize({pan:false});
  },120);
});

