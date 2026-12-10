/* ============================================================
   SAFETY HUB — hazard report + simulated AI image analysis
   ============================================================ */
const hazardGrid = document.getElementById('hazardGrid');
let selectedHazards = new Set();
hazardGrid.innerHTML = HAZARD_TYPES.map(h=>`<button class="hazard-chip" data-h="${h}">${h}</button>`).join('');
hazardGrid.querySelectorAll('.hazard-chip').forEach(chip=>{
  chip.addEventListener('click', ()=>{
    const h = chip.dataset.h;
    if(selectedHazards.has(h)){ selectedHazards.delete(h); chip.classList.remove('on'); }
    else { selectedHazards.add(h); chip.classList.add('on'); }
  });
});

const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('fileInput');
const fileChips = document.getElementById('fileChips');
let uploadedFiles = [];
dropzone.addEventListener('click', ()=> fileInput.click());
['dragover','dragenter'].forEach(evt=> dropzone.addEventListener(evt, e=>{ e.preventDefault(); dropzone.classList.add('drag'); }));
['dragleave','dragend','drop'].forEach(evt=> dropzone.addEventListener(evt, e=>{ e.preventDefault(); dropzone.classList.remove('drag'); }));
dropzone.addEventListener('drop', e=>{ handleFiles(e.dataTransfer.files); });
fileInput.addEventListener('change', e=> handleFiles(e.target.files));
function handleFiles(files){
  const list = Array.from(files);
  list.forEach(f=> uploadedFiles.push(f.name));
  renderFileChips();
  if(list[0]) runAiAnalysis(list[0]);
}
function renderFileChips(){
  fileChips.innerHTML = uploadedFiles.map((name,i)=>`
    <span class="file-chip">${icon('camera','style="width:13px;height:13px"')} ${name}
      <button onclick="removeFile(${i})">${icon('x')}</button>
    </span>`).join('');
}
function removeFile(i){
  uploadedFiles.splice(i,1);
  renderFileChips();
  if(uploadedFiles.length===0) document.getElementById('analysisCard').classList.remove('on');
}

const AI_HAZARD_GUESSES = [
  {label:'Fallen tree', matches:'Fallen Tree'},
  {label:'Animal on road', matches:'Animal Sighting'},
  {label:'Pothole', matches:'Pothole'},
  {label:'Road surface damage', matches:'Road Damage'},
];
function runAiAnalysis(file){
  const row = document.getElementById('analyzingRow');
  const card = document.getElementById('analysisCard');
  card.classList.remove('on');
  row.style.display = 'flex';

  const reader = new FileReader();
  reader.onload = (e)=>{ document.getElementById('analysisThumb').src = e.target.result; };
  reader.readAsDataURL(file);

  setTimeout(()=>{
    row.style.display = 'none';
    const guess = AI_HAZARD_GUESSES[Math.floor(Math.random()*AI_HAZARD_GUESSES.length)];
    const confidence = Math.round(84 + Math.random()*14);
    document.getElementById('analysisHazard').textContent = guess.label;
    document.getElementById('analysisLocation').textContent = '11.66° N, 76.63° E';
    document.getElementById('analysisConfidence').textContent = confidence + '%';
    document.getElementById('analysisConfidenceBar').style.width = confidence + '%';
    card.classList.add('on');
    if(!selectedHazards.has(guess.matches)){
      const chip = hazardGrid.querySelector(`[data-h="${guess.matches}"]`);
      if(chip){ selectedHazards.add(guess.matches); chip.classList.add('on'); }
    }
    showToast('AI analysis complete', 'check');
  }, 1400);
}

document.getElementById('gpsBtn').addEventListener('click', ()=>{
  document.getElementById('gpsField').value = '11.6614° N, 76.6320° E (accuracy ±6m)';
  showToast('Location detected', 'target');
});
document.getElementById('shareLocationBtn').addEventListener('click', ()=>{
  showToast('Live location shared with nearest responders', 'target');
});
document.getElementById('submitReportBtn').addEventListener('click', ()=>{
  if(selectedHazards.size===0){ showToast('Select at least one hazard type', 'info'); return; }
  showToast('Report submitted — thank you for keeping drivers safe');
  selectedHazards.clear();
  hazardGrid.querySelectorAll('.hazard-chip').forEach(c=>c.classList.remove('on'));
  uploadedFiles = []; renderFileChips();
  document.getElementById('analysisCard').classList.remove('on');
  document.getElementById('gpsField').value = '';
});
