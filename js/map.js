/* ============================================================
   HOME / MAP — markers, popover, search, navigation, GPS
   ============================================================ */
const mapSvg = document.getElementById('mapSvg');
SIGNBOARDS.forEach(b=>{
  const marker = document.createElement('div');
  marker.className = 'marker';
  marker.style.left = b.x + '%';
  marker.style.top = b.y + '%';
  marker.dataset.id = b.id;
  marker.innerHTML = `
    <div class="marker__label">${b.name} · ${b.distance}</div>
    <div class="marker__ring" style="--m-color:${statusColor(b.status)}">
      <div class="marker__core"></div>
    </div>`;
  marker.addEventListener('click', (e)=>{ e.stopPropagation(); openMarkerPopover(b, marker); });
  document.querySelector('.map-wrap').appendChild(marker);
});

function openMarkerPopover(b, markerEl){
  document.querySelectorAll('.marker').forEach(m=>m.classList.remove('selected'));
  markerEl.classList.add('selected');
  selectedMarkerId = b.id;
  const pop = document.getElementById('markerPopover');
  pop.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
      <div>
        <div style="font-weight:600; font-size:14px;">${b.name}</div>
        <div class="faint" style="font-size:11.5px; margin-top:1px;">${b.road} · Km ${b.km}</div>
      </div>
      <span class="pill ${statusClass(b.status)}"><span class="pill-dot"></span>${statusLabel(b.status)}</span>
    </div>
    <div class="muted" style="font-size:12.5px; margin-bottom:12px;">${b.animal}</div>
    <button class="btn btn-primary" style="width:100%; height:36px; font-size:13px;" onclick="viewDetails('${b.id}')">View full details</button>
  `;
  const rect = markerEl.getBoundingClientRect();
  const wrapRect = document.querySelector('.map-wrap').getBoundingClientRect();
  pop.style.left = (rect.left - wrapRect.left + rect.width/2) + 'px';
  pop.style.top = (rect.top - wrapRect.top) + 'px';
  pop.classList.add('on');
  showNextCard(b);
}
document.querySelector('.map-wrap').addEventListener('click', ()=>{
  document.getElementById('markerPopover').classList.remove('on');
  document.querySelectorAll('.marker').forEach(m=>m.classList.remove('selected'));
});

function showNextCard(b){
  const card = document.getElementById('nextCard');
  card.innerHTML = `
    <div class="nc-top">
      <div>
        <div class="nc-name">${b.name}</div>
        <div class="nc-road">${b.road} · Km ${b.km}</div>
      </div>
      <span class="pill ${statusClass(b.status)}"><span class="pill-dot"></span>${statusLabel(b.status)}</span>
    </div>
    <div class="nc-stats">
      <div class="nc-stat"><div class="lbl">Distance</div><div class="val">${b.distance}</div></div>
      <div class="nc-stat"><div class="lbl">Recommended speed</div><div class="val">${b.speed}</div></div>
      <div class="nc-stat"><div class="lbl">Est. clearance</div><div class="val" id="ncClearance">${fmtClock(b.clearance)}</div></div>
      <div class="nc-stat"><div class="lbl">Detected</div><div class="val" style="font-size:12.5px; line-height:1.3;">${b.animal.split('·')[0]}</div></div>
    </div>
    <div class="nc-actions">
      <button class="btn btn-ghost" onclick="viewDetails('${b.id}')">Details</button>
      <button class="btn btn-primary" onclick="closeNextCard()">Dismiss</button>
    </div>`;
  card.classList.add('on');
  if(b._timer) clearInterval(b._timer);
  if(b.clearance>0){
    let remaining = b.clearance;
    b._timer = setInterval(()=>{
      remaining--;
      const el = document.getElementById('ncClearance');
      if(!el || remaining<=0){ clearInterval(b._timer); if(el) el.textContent='Cleared'; return; }
      el.textContent = fmtClock(remaining);
    }, 1000);
  }
}
function closeNextCard(){ document.getElementById('nextCard').classList.remove('on'); }

/* Search + route */
const searchInput = document.getElementById('searchInput');
const suggestList = document.getElementById('suggestList');
function renderSuggestions(query){
  const q = query.trim().toLowerCase();
  const items = !q ? DESTINATIONS : DESTINATIONS.filter(d=>d.name.toLowerCase().includes(q));
  if(items.length===0){ suggestList.classList.remove('on'); return; }
  suggestList.innerHTML = items.map(d=>`
    <div class="suggest-item" onclick="selectDestination('${d.name.replace(/'/g,"\\'")}')">
      ${icon(d.icon)}
      <div><div class="t1">${d.name}</div><div class="t2">${d.meta}</div></div>
    </div>`).join('');
  suggestList.classList.add('on');
}
searchInput.addEventListener('focus', ()=> renderSuggestions(searchInput.value));
searchInput.addEventListener('input', ()=> renderSuggestions(searchInput.value));
document.addEventListener('click', (e)=>{
  if(!e.target.closest('.searchwrap')) suggestList.classList.remove('on');
});

function selectDestination(name){
  searchInput.value = name;
  suggestList.classList.remove('on');
  previewRoute(name);
}

const ROUTE_PATH_D = 'M60,700 C220,620 260,460 210,340 C160,220 320,150 420,180 C560,220 560,120 700,110 C880,95 900,240 860,330 C820,420 960,440 1020,540 C1070,620 1120,650 1150,730';
const ROUTE_BOARD_IDS = ['b1','b2','b4','b3'];
let navActive = false;
let navTimer = null;
let navRemainingMin = 0;

function previewRoute(destName){
  showGpsDot();
  document.getElementById('rpDist').textContent = '18.4 km';
  document.getElementById('rpEta').textContent = '32 min';
  document.getElementById('routePreview').classList.add('on');
  showToast('Route found to ' + destName);
}

function startNavigation(){
  document.getElementById('routePreview').classList.remove('on');
  const path = document.getElementById('routePath');
  path.setAttribute('d', ROUTE_PATH_D);
  path.classList.add('on');

  const along = SIGNBOARDS.filter(b=>ROUTE_BOARD_IDS.includes(b.id));
  const safe = along.filter(b=>b.status==='safe').length;
  const warn = along.filter(b=>b.status==='warn').length;
  const danger = along.filter(b=>b.status==='danger').length;

  navActive = true;
  navRemainingMin = 32;
  document.getElementById('rsDist').textContent = '18.4 km';
  document.getElementById('rsEta').textContent = navRemainingMin + ' min';
  document.getElementById('rsForestDist').textContent = '11.2 km';
  document.getElementById('rsBoardCount').textContent = along.length + ' active';
  document.getElementById('rsDelay').textContent = danger ? '+6–9 min' : warn ? '+2–3 min' : 'None';
  document.getElementById('rsRoute').textContent = danger ? 'Wildlife-aware (slower)' : 'Fastest route';
  document.getElementById('rsSafe').textContent = safe;
  document.getElementById('rsWarn').textContent = warn;
  document.getElementById('rsDanger').textContent = danger;
  document.getElementById('bsEta').textContent = navRemainingMin + ' min';
  document.getElementById('bsDist').textContent = '18.4 km';
  document.getElementById('bottomSheet').classList.add('on');
  document.getElementById('speedIndicator').classList.add('on');

  const nearest = along.find(b=>b.status==='danger') || along.find(b=>b.status==='warn') || along[0];
  if(nearest) showNextCard(nearest);
  showToast('Navigation started — wildlife safety layer active');

  if(navTimer) clearInterval(navTimer);
  navTimer = setInterval(()=>{
    if(!navActive) return;
    const speed = Math.round(28 + Math.random()*22);
    document.getElementById('speedVal').textContent = speed;
    if(Math.random() < 0.34 && navRemainingMin > 1){
      navRemainingMin--;
      document.getElementById('rsEta').textContent = navRemainingMin + ' min';
      document.getElementById('bsEta').textContent = navRemainingMin + ' min';
    }
  }, 1500);
}

function endNavigation(){
  navActive = false;
  if(navTimer) clearInterval(navTimer);
  document.getElementById('bottomSheet').classList.remove('on', 'expanded');
  document.getElementById('speedIndicator').classList.remove('on');
  document.getElementById('routePath').classList.remove('on');
  showToast('Navigation ended');
}

document.getElementById('startNavBtn').addEventListener('click', startNavigation);
document.getElementById('endNavBtn').addEventListener('click', (e)=>{ e.stopPropagation(); endNavigation(); });
document.getElementById('bottomSheet').addEventListener('click', ()=>{
  document.getElementById('bottomSheet').classList.toggle('expanded');
});

function showGpsDot(){
  const dot = document.getElementById('gpsDot');
  dot.style.left = '9%';
  dot.style.top = '89%';
  dot.classList.add('on');
}
document.getElementById('recenterBtn').addEventListener('click', ()=>{
  showGpsDot();
  showToast('Recentred on your location', 'target');
});
let compassRotation = 0;
document.getElementById('compassBtn').addEventListener('click', ()=>{
  compassRotation += 45;
  document.getElementById('compassIcon').style.transform = `rotate(${compassRotation}deg)`;
  showToast('Map orientation updated', 'target');
});

document.getElementById('reportQuickBtn').addEventListener('click', ()=>{ setView('safety'); });

// Simulate acquiring GPS shortly after load, like a real nav app locating the driver.
setTimeout(showGpsDot, 1200);
