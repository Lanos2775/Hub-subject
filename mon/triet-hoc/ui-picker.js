/* ==========================================================================
   ui-picker.js — Màn hình chọn giao diện (1: Cổ điển | 2: Hiện đại)
   - Cổ điển: giữ nguyên bản gốc triet-hoc.html của bạn bạn.
   - Hiện đại: chuyển sang modern.html (giao diện XSTK tách riêng).
   ========================================================================== */
(() => {
  const params = new URLSearchParams(location.search);
  if (params.get('ui') === 'classic' || params.get('open') || params.get('lesson')) return;
  /* Luôn luôn hỏi chọn giao diện mỗi khi vào Triết học */
  const VID_ICON_SVG =
    '<svg viewBox="0 0 64 64" width="68" height="68" aria-hidden="true">' +
      '<rect width="64" height="64" rx="16" fill="#d9262e"/>' +
      '<rect x="5" y="5" width="54" height="54" rx="12" fill="#e53935" stroke="#ffffff" stroke-width="3.5"/>' +
      '<path d="M20 20 L32 32 L20 44" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<line x1="36" y1="44" x2="46" y2="44" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>' +
    '</svg>';
  function mount() {
    const ov = document.createElement('div');
    ov.id = 'triet-ui-pick';
    ov.style.cssText = 'position:fixed;inset:0;z-index:999;background:var(--bg,#323437);display:flex;align-items:center;justify-content:center;padding:24px;font-family:"Roboto Mono",ui-monospace,monospace;color:var(--ink,#d1d0c5);';
    ov.innerHTML = `
      <div style="width:min(420px,100%);display:flex;flex-direction:column;gap:14px;">
        <button type="button" data-open-videos aria-label="Xem video bài giảng Triết học" title="Xem video bài giảng Triết học" style="appearance:none;border:0;background:transparent;padding:0 0 6px;margin:0 auto;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .16s ease,filter .16s ease">${VID_ICON_SVG}</button>
        <h1 style="margin:0 0 4px;font-size:22px;font-weight:700;color:var(--main,#e2b714);text-align:center;">Chọn giao diện học</h1>
        <button type="button" data-m="classic" style="appearance:none;text-align:left;padding:15px 18px;border:1.5px solid var(--g,#46484c);border-radius:8px;background:var(--card,#2c2e31);color:var(--ink,#d1d0c5);font:600 15px/1.3 inherit;cursor:pointer;">
          1. Cổ điển
        </button>
        <button type="button" data-m="modern" style="appearance:none;text-align:left;padding:15px 18px;border:1.5px solid var(--g,#46484c);border-radius:8px;background:var(--card,#2c2e31);color:var(--ink,#d1d0c5);font:600 15px/1.3 inherit;cursor:pointer;">
          2. Hiện đại
        </button>
      </div>`;
    const vidBtn = ov.querySelector('[data-open-videos]');
    if (vidBtn) {
      vidBtn.onmouseenter = () => { vidBtn.style.transform = 'scale(1.08)'; vidBtn.style.filter = 'brightness(1.08)'; };
      vidBtn.onmouseleave = () => { vidBtn.style.transform = ''; vidBtn.style.filter = ''; };
      vidBtn.onclick = () => {
        if (window.TrietVideoPopup && typeof window.TrietVideoPopup.openHome === 'function') {
          ov.remove();
          window.TrietVideoPopup.openHome();
        }
      };
    }
    ov.querySelectorAll('button[data-m]').forEach(btn => {
      btn.onmouseenter = () => { btn.style.borderColor = 'var(--main,#e2b714)'; btn.style.color = 'var(--main,#e2b714)'; };
      btn.onmouseleave = () => { btn.style.borderColor = 'var(--g,#46484c)'; btn.style.color = 'var(--ink,#d1d0c5)'; };
      btn.onclick = () => {
        if (btn.dataset.m === 'modern') location.replace('modern.html');
        else ov.remove();
      };
    });
    document.body.appendChild(ov);
    const onKey = e => {
      if (!document.body.contains(ov)) { document.removeEventListener('keydown', onKey); return; }
      if (e.key === '1') ov.querySelector('[data-m="classic"]').click();
      if (e.key === '2') ov.querySelector('[data-m="modern"]').click();
    };
    document.addEventListener('keydown', onKey);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
