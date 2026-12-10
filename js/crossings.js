/* ============================================================
   CROSSINGS LIST VIEW
   ============================================================ */
function renderCrossingsList(){
  const list = document.getElementById('crossingsList');
  const sorted = [...SIGNBOARDS].sort((a,b)=>{
    const order = {danger:0, warn:1, safe:2};
    return order[a.status]-order[b.status];
  });
  list.innerHTML = sorted.map(b=>`
    <div class="card crossing-row" onclick="viewDetails('${b.id}')">
      <div class="cr-icon">${icon('paw')}</div>
      <div class="cr-mid">
        <div class="cr-name">${b.name}</div>
        <div class="cr-road">${b.road} · Km ${b.km} · ${b.corridor}</div>
      </div>
      <div class="cr-right">
        <div class="cr-dist">${b.distance}<div class="faint" style="font-size:10.5px;">ahead</div></div>
        <span class="pill ${statusClass(b.status)}"><span class="pill-dot"></span>${statusLabel(b.status)}</span>
        ${icon('chevron', 'style="width:16px;height:16px;color:var(--text-3)"')}
      </div>
    </div>`).join('');
}
renderCrossingsList();
