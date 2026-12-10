/* ============================================================
   SETTINGS VIEW
   ============================================================ */
const SETTINGS_ROWS = [
  {icon:'eye', name:'Dark mode', desc:'Always on — tuned for outdoor and night visibility', type:'toggle-disabled', on:true},
  {icon:'globe', name:'Language', desc:'Interface and voice alert language', type:'select', options:['English','हिन्दी','ಕನ್ನಡ','தமிழ்']},
  {icon:'volume', name:'Voice alerts', desc:'Spoken warnings as you approach a crossing', type:'toggle', on:true},
  {icon:'eye', name:'High contrast', desc:'Increase contrast for bright daylight driving', type:'toggle', on:false},
  {icon:'eye', name:'Large text', desc:'Increase text size across the app', type:'toggle', on:false},
  {icon:'wifi', name:'Offline maps', desc:'Download this route\'s map for low-signal forest stretches', type:'toggle', on:true},
  {icon:'bell2', name:'Notification distance', desc:'How far ahead you\'re warned of a crossing', type:'range'},
];
function renderSettings(){
  const list = document.getElementById('settingsList');
  list.innerHTML = SETTINGS_ROWS.map((r,i)=>{
    let control = '';
    if(r.type==='toggle') control = `<button class="toggle ${r.on?'on':''}" data-i="${i}"></button>`;
    else if(r.type==='toggle-disabled') control = `<button class="toggle on disabled"></button>`;
    else if(r.type==='select') control = `<select class="set-select">${r.options.map(o=>`<option>${o}</option>`).join('')}</select>`;
    else if(r.type==='range') control = `<div class="range-wrap"><input type="range" min="100" max="2000" step="100" value="800"><span class="mono faint" style="font-size:12px; width:50px;" id="rangeVal">800m</span></div>`;
    return `<div class="card set-row">
      <div class="set-left">
        <div class="set-icon">${icon(r.icon)}</div>
        <div><div class="set-name">${r.name}</div><div class="set-desc">${r.desc}</div></div>
      </div>
      ${control}
    </div>`;
  }).join('');
  list.querySelectorAll('.toggle:not(.disabled)').forEach(t=>{
    t.addEventListener('click', ()=>{
      t.classList.toggle('on');
      showToast(t.classList.contains('on') ? 'Setting turned on' : 'Setting turned off', 'check');
    });
  });
  const range = list.querySelector('input[type=range]');
  if(range) range.addEventListener('input', ()=>{ document.getElementById('rangeVal').textContent = range.value + 'm'; });
}
renderSettings();

