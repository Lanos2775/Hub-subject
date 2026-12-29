/* ==========================================================================
   ui-picker.js — Màn hình chọn giao diện Nhà nước & Pháp luật đại cương
   (1: Cổ điển | 2: Hiện đại)
   - Cổ điển: phap-luat.html (bài giảng 6 bài + Lab + Quiz M + Sổ bẫy giống Triết học)
   - Hiện đại: modern.html (giao diện 3 cột XSTK)
   ========================================================================== */
(() => {
  const params = new URLSearchParams(location.search);
  if (params.get('ui') === 'classic' || params.get('open') || params.get('lesson')) return;

  function mount() {
    const ov = document.createElement('div');
    ov.id = 'pldc-ui-pick';
    ov.style.cssText = 'position:fixed;inset:0;z-index:999;background:var(--bg,#323437);display:flex;align-items:center;justify-content:center;padding:24px;font-family:"Roboto Mono",ui-monospace,monospace;color:var(--ink,#d1d0c5);';
    ov.innerHTML = `
      <div style="width:min(420px,100%);display:flex;flex-direction:column;gap:14px;">
        <h1 style="margin:0 0 4px;font-size:22px;font-weight:700;color:var(--main,#e2b714);">Chọn giao diện học</h1>
        <p style="margin:0 0 4px;font-size:12.5px;color:var(--mut,#8a8d93);">Nhà nước &amp; Pháp luật đại cương (THL1057) · Dùng chung tiến độ</p>
        <button type="button" data-m="classic" style="appearance:none;text-align:left;padding:15px 18px;border:1.5px solid var(--g,#46484c);border-radius:8px;background:var(--card,#2c2e31);color:var(--ink,#d1d0c5);font:600 15px/1.3 inherit;cursor:pointer;">
          1. Cổ điển
        </button>
        <button type="button" data-m="modern" style="appearance:none;text-align:left;padding:15px 18px;border:1.5px solid var(--g,#46484c);border-radius:8px;background:var(--card,#2c2e31);color:var(--ink,#d1d0c5);font:600 15px/1.3 inherit;cursor:pointer;">
          2. Hiện đại
        </button>
      </div>`;
    ov.querySelectorAll('button').forEach(btn => {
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
