/* ==========================================================================
   ui-picker.js — Màn hình chọn giao diện (1: Cổ điển | 2: Hiện đại)
   - Cổ điển: giữ nguyên bản gốc triet-hoc.html của bạn bạn.
   - Hiện đại: chuyển sang modern.html (giao diện XSTK tách riêng).
   ========================================================================== */
(() => {
  const params = new URLSearchParams(location.search);
  if (params.get('ui') === 'classic' || params.get('open') || params.get('lesson')) return;
  /* Luôn luôn hỏi chọn giao diện mỗi khi vào Triết học */
  function mount() {
    const ov = document.createElement('div');
    ov.id = 'triet-ui-pick';
    ov.style.cssText = 'position:fixed;inset:0;z-index:999;background:var(--bg,#323437);display:flex;align-items:center;justify-content:center;padding:24px;font-family:"Roboto Mono",ui-monospace,monospace;color:var(--ink,#d1d0c5);';
    ov.innerHTML = `
      <div style="width:min(420px,100%);display:flex;flex-direction:column;gap:14px;">
        <h1 style="margin:0 0 4px;font-size:22px;font-weight:700;color:var(--main,#e2b714);">Chọn giao diện học</h1>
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
