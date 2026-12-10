/* ============================================================
   STATE + HELPERS + VIEW SWITCHING
   ============================================================ */
let currentView = 'home';
let selectedMarkerId = null;

function statusColor(s){ return s==='safe' ? 'var(--safe)' : s==='warn' ? 'var(--warn)' : 'var(--danger)'; }
function statusClass(s){ return s==='safe' ? 'status-safe' : s==='warn' ? 'status-warn' : 'status-danger'; }
function statusLabel(s){ return s==='safe' ? 'Safe' : s==='warn' ? 'Caution' : 'Active crossing'; }
function fmtClock(sec){
  if(!sec) return '—';
  const m = Math.floor(sec/60), s = sec%60;
  return `${m}m ${String(s).padStart(2,'0')}s`;
}

function showToast(msg, iconName='check'){
  const region = document.getElementById('toast-region');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = icon(iconName) + `<span>${msg}</span>`;
  region.appendChild(el);
  setTimeout(()=>{ el.classList.add('leaving'); setTimeout(()=>el.remove(),260); }, 2600);
}

/* ============================================================
   VIEW SWITCHING
   ============================================================ */
function setView(name){
  currentView = name;
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+name).classList.add('active');
  document.querySelectorAll('.rail__btn').forEach(b=>b.classList.toggle('active', b.dataset.view===name));
}
document.querySelectorAll('.rail__btn').forEach(btn=>{
  btn.addEventListener('click', ()=> setView(btn.dataset.view));
});
