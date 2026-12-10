/* ============================================================
   ICONS — small custom line-icon set, 24x24, stroke=currentColor
   ============================================================ */
/* ============================================================
   ICONS — small custom line-icon set, 24x24, stroke=currentColor
   ============================================================ */
const ICONS = {
  home: `<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"/>`,
  list: `<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>`,
  shield: `<path d="M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6l-8-3Z"/>`,
  settings: `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1.08 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.14.5.63.99 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>`,
  paw: `<circle cx="7" cy="9" r="2"/><circle cx="17" cy="9" r="2"/><circle cx="4.5" cy="14.5" r="1.6"/><circle cx="19.5" cy="14.5" r="1.6"/><path d="M12 13c-3 0-5 2-5 4.2 0 1.5 1.2 2.6 2.7 2.3.9-.2 1.5-.7 2.3-.7s1.4.5 2.3.7c1.5.3 2.7-.8 2.7-2.3 0-2.2-2-4.2-5-4.2Z"/>`,
  clock: `<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 16 12"/>`,
  gauge: `<path d="M12 15l3.5-5.5"/><circle cx="12" cy="15" r="1"/><path d="M4.5 17a9 9 0 1 1 15 0"/>`,
  chevron: `<polyline points="9 18 15 12 9 6"/>`,
  back: `<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>`,
  tree: `<path d="M12 2 7 10h3l-4 6h4v6h4v-6h4l-4-6h3z"/>`,
  info: `<circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="11"/><line x1="12" y1="8" x2="12.01" y2="8"/>`,
  history: `<path d="M3 3v5h5"/><path d="M3.05 13a9 9 0 1 0 2.13-6.36L3 8"/><path d="M12 7v5l4 2"/>`,
  waterfall: `<path d="M4 4h16"/><path d="M7 4v6c0 3 2 6 5 6"/><path d="M17 4v6c0 3-2 6-5 6"/><path d="M9 20l1-4"/><path d="M15 20l-1-4"/>`,
  bell: `<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>`,
  camera: `<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/>`,
  phone: `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13 1 .34 1.99.63 2.94a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.14-1.2a2 2 0 0 1 2.11-.45c.95.29 1.94.5 2.94.63A2 2 0 0 1 22 16.92Z"/>`,
  cross: `<path d="M12 6v12M6 12h12"/><rect x="4" y="4" width="16" height="16" rx="3"/>`,
  compass: `<circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10 16 8"/>`,
  x: `<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>`,
  upload: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>`,
  target: `<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>`,
  megaphone: `<path d="M3 11v3a1 1 0 0 0 1 1h1l2 5h2l-1-5h4l7 4V6l-7 4H7L5 8H4a1 1 0 0 0-1 1Z"/>`,
  volume: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>`,
  globe: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 0 1 0 18 13 13 0 0 1 0-18Z"/>`,
  eye: `<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`,
  wifi: `<path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><line x1="12" y1="19.5" x2="12" y2="19.51"/>`,
  bell2: `<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>`,
  check: `<polyline points="20 6 9 17 4 12"/>`,
  beam: `<circle cx="9" cy="12" r="3.2"/><path d="M13.5 8.5 20 6M13.5 12H21M13.5 15.5 20 18"/>`,
};
function icon(name, extra=''){
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONS[name]||''}</svg>`;
}
document.getElementById('ic-logo').innerHTML = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#06110A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS.paw}</svg>`;
document.getElementById('navHome').innerHTML += icon('home');
document.getElementById('navCrossings').innerHTML += icon('list');
document.getElementById('navSafety').innerHTML += icon('shield');
document.getElementById('navSettings').innerHTML += icon('settings');
document.getElementById('ic-emg-police').innerHTML = icon('shield');
document.getElementById('ic-emg-ambulance').innerHTML = icon('cross');
document.getElementById('ic-emg-forest').innerHTML = icon('tree');
document.getElementById('ic-emg-highway').innerHTML = icon('compass');
