/* ============================================================
   APP-LEVEL: misc global listeners
   ============================================================ */
/* Keep popover position correct if window resizes */
window.addEventListener('resize', ()=>{
  document.getElementById('markerPopover').classList.remove('on');
});
