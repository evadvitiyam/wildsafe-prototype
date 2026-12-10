/* ============================================================
   CROSSING DETAILS VIEW (hero, countdown ring, stats, history)
   ============================================================ */
let ringInterval = null;

function viewDetails(id){
  const b = SIGNBOARDS.find(x=>x.id===id);
  if(!b) return;
  const ex = CROSSING_EXTRA[b.id];
  const maxPeak = Math.max(...b.peak, 1);
  const hours = ['6a','9a','12p','3p','6p','9p','12a','3a'];
  const isSafe = b.clearance<=0;
  const ringColor = isSafe ? 'var(--safe)' : 'var(--danger)';
  const ringR = 57, ringC = 2*Math.PI*ringR;

  const html = `
    <div class="detail-hero">
      <div class="hero-illust" style="background:radial-gradient(140% 100% at 15% 0%, #16321F 0%, #0A0C09 62%); position:relative; display:flex; align-items:center; justify-content:center;">
        <div style="position:absolute; inset:0; opacity:.14; display:flex; align-items:center; justify-content:center; transform:scale(3.4);">${icon('paw')}</div>
        <div style="position:absolute; left:56px; bottom:18px; display:flex; align-items:center; gap:8px; font-family:var(--font-mono); font-size:11.5px; color:var(--text-2);">
          <span style="width:7px; height:7px; border-radius:50%; background:${b.status==='danger'?'var(--danger)':'var(--accent-strong)'}; box-shadow:0 0 8px ${b.status==='danger'?'var(--danger)':'var(--accent-strong)'}; animation:signPulse 1.8s ease-out infinite;"></span>
          CAM-${b.id.toUpperCase()} · LIVE THERMAL FEED
        </div>
      </div>
      <div class="hero-topbar">
        <button class="back-btn" onclick="setView('${b.status==='danger'||b.status==='warn' ? 'home':'crossings'}')">${icon('back')} Back</button>
        <span class="pill ${statusClass(b.status)}" style="font-size:13px; padding:8px 14px;"><span class="pill-dot"></span>${statusLabel(b.status)}</span>
      </div>
      <div class="dh-wrap">
        <div class="dh-top">
          <div>
            <h1 class="dh-name">${b.name}</h1>
            <div class="dh-road">${b.road} · Km ${b.km} · ${b.corridor}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="detail-grid">
      <div>
        <div class="section">
          <div class="section-title">${icon('paw')} Current status</div>
          <div class="card" style="padding:22px;">
            <div class="muted" style="font-size:13.5px;">${b.animal} · ${b.distance} ahead</div>
            <div class="ring-row">
              <div class="ring-wrap">
                <svg class="ring-svg" viewBox="0 0 132 132">
                  <circle class="ring-track" cx="66" cy="66" r="${ringR}"></circle>
                  <circle class="ring-progress" id="ringProgress" cx="66" cy="66" r="${ringR}"
                    style="stroke:${ringColor}" stroke-dasharray="${ringC}" stroke-dashoffset="0"></circle>
                </svg>
                <div class="ring-center">
                  <div class="rc-time" id="ringTime">${isSafe ? 'Clear' : fmtClock(b.clearance)}</div>
                  <div class="rc-label" id="ringLabel">${isSafe ? 'No active crossing' : 'Until clear'}</div>
                </div>
              </div>
              <div class="ring-meta">
                <div class="ring-meta-row"><span class="muted">Recommended speed</span><span class="mono">${b.speed}</span></div>
                <div class="ring-meta-row"><span class="muted">Detection time</span><span class="mono">${ex.detected}</span></div>
                <div class="ring-meta-row"><span class="muted">AI confidence</span><span class="mono">${ex.confidence ? ex.confidence+'%' : '—'}</span></div>
              </div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">${icon('info')} Statistics</div>
          <div class="stat-grid">
            <div class="stat-box card"><div class="lbl">Today's crossings</div><div class="val">${ex.today}</div></div>
            <div class="stat-box card"><div class="lbl">Weekly crossings</div><div class="val">${ex.week}</div></div>
            <div class="stat-box card"><div class="lbl">Peak activity hour</div><div class="val" style="font-size:15px;">${ex.peakHourLabel}</div></div>
            <div class="stat-box card"><div class="lbl">Avg. crossing duration</div><div class="val" style="font-size:15px;">${b.avgDuration}</div></div>
            <div class="stat-box card"><div class="lbl">Migration season</div><div class="val" style="font-size:14px;">${b.migration}</div></div>
            <div class="stat-box card"><div class="lbl">Most active month</div><div class="val" style="font-size:15px;">${ex.activeMonth}</div></div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">${icon('info')} About this crossing</div>
          <div class="card" style="padding:20px;">
            <p style="font-size:13.5px; line-height:1.6; color:var(--text-2);">${b.desc}</p>
            <div class="stat-grid" style="grid-template-columns:1fr 1fr;">
              <div class="stat-box card"><div class="lbl">Protected species</div><div class="val" style="font-size:13.5px;">${b.protected}</div></div>
              <div class="stat-box card"><div class="lbl">Road</div><div class="val" style="font-size:13.5px;">${b.roadType}</div></div>
              <div class="stat-box card"><div class="lbl">Forest zone</div><div class="val" style="font-size:13.5px;">${b.forest}</div></div>
              <div class="stat-box card"><div class="lbl">Protected status</div><div class="val" style="font-size:13.5px;">Schedule I / IUCN listed</div></div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">${icon('megaphone')} Recent updates</div>
          <div class="card" style="padding:8px 20px;">
            ${b.updates.length ? b.updates.map(u=>`
              <div class="update-item">
                <span class="update-tag status-${u.color}">${u.tag}</span>
                <div class="update-text">${u.text}</div>
                <div class="update-date">${u.date}</div>
              </div>`).join('') : `<div class="muted" style="padding:16px 0; font-size:13px;">No recent updates for this crossing.</div>`}
          </div>
        </div>

        <div class="section">
          <div class="section-title">${icon('shield')} Safety tips</div>
          <div class="tip-grid">
            ${SAFETY_TIPS.map(t=>`
              <div class="card tip-card">
                <div class="tip-icon">${icon(t.icon)}</div>
                <div class="tip-name">${t.name}</div>
              </div>`).join('')}
          </div>
        </div>
      </div>

      <div>
        <div class="section">
          <div class="section-title">${icon('history')} History</div>
          <div class="card" style="padding:20px;">
            <div class="muted" style="font-size:12px;">Crossing activity by hour</div>
            <div class="bar-chart">
              ${b.peak.map(v=>`<div class="bar ${v===maxPeak?'peak':''}" style="height:${Math.max(v,4)}%"></div>`).join('')}
            </div>
            <div class="bar-labels">${hours.map(h=>`<span>${h}</span>`).join('')}</div>
            <div class="v-timeline">
              ${ex.history.map(h=>`
                <div class="v-item">
                  <div class="v-date">${h.date}</div>
                  <div class="v-text">${h.text}</div>
                </div>`).join('')}
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">${icon('compass')} Nearby attractions</div>
          ${b.attractions.length ? b.attractions.map(a=>{
            const info = ATTRACTION_INFO[a.name] || {hours:'Hours vary', desc:''};
            return `
            <div class="card attr-card" style="margin-bottom:10px;">
              <div class="attr-img" style="background:linear-gradient(155deg,var(--accent),#1F6B44);">${icon(a.icon)}</div>
              <div class="attr-body">
                <div class="attr-name">${a.name}</div>
                <div class="attr-meta"><span>${icon('compass','style="width:11px;height:11px"')} ${a.meta.split('·')[0].trim()}</span><span>${icon('clock','style="width:11px;height:11px"')} ${info.hours}</span></div>
                <div class="attr-desc">${info.desc}</div>
              </div>
            </div>`;}).join('') : `<div class="card muted" style="padding:16px; font-size:13px;">No listed attractions near this point.</div>`}
        </div>
      </div>
    </div>
    <div style="height:40px;"></div>
  `;
  document.getElementById('detailsContent').innerHTML = html;
  setView('details');
  document.getElementById('view-details').scrollTop = 0;

  if(ringInterval) clearInterval(ringInterval);
  if(!isSafe){
    let remaining = b.clearance;
    const ringEl = document.getElementById('ringProgress');
    const timeEl = document.getElementById('ringTime');
    const labelEl = document.getElementById('ringLabel');
    ringInterval = setInterval(()=>{
      remaining--;
      if(remaining<=0){
        clearInterval(ringInterval);
        if(ringEl){ ringEl.style.stroke = 'var(--safe)'; ringEl.style.strokeDashoffset = 0; }
        if(timeEl) timeEl.textContent = 'Clear';
        if(labelEl) labelEl.textContent = 'Crossing is now safe';
        return;
      }
      if(ringEl) ringEl.style.strokeDashoffset = String(ringC * (1 - remaining/b.clearance));
      if(timeEl) timeEl.textContent = fmtClock(remaining);
    }, 1000);
  }
}
