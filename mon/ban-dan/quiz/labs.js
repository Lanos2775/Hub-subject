// Each preset is tied to the exercise, not just the formula (e.g. edge also occurs in BJT).
window.QuizLabs = (() => {
  const pn = { Na: 2e17, Nd: 1e15, mat: 'Si' };
  const diode = { T: 300, Na: 1e16, Nd: 1e18, Dn: 25, Dp: 10, A: 1e-4, tau: 1e-6, tauP: 1e-6 };
  const gold = { metal: 'Au', semi: 'Si', Nd: 1e16 };
  const preset = (lesson, tab, label, state) => ({ lesson, tab, label, state });
  const voltages = (tab, state, values) => values.map(Va =>
    preset(10, tab, 'Vₐ = ' + Va.toFixed(2).replace('.', ',').replace('-', '−') + ' V', { ...state, Va }));
  const targets = {
    'Rào thế tiếp xúc': [preset(9, 'hill', 'Vᵦᵢ', { ...pn, T: 300 })],
    'Phân chia vùng nghèo': [preset(9, 'probe', 'Hai biên', { ...pn, pos: 0 })],
    'Điện trường cực đại': [preset(9, 'probe', 'E tại x = 0', { ...pn, pos: 0 })],
    'Phân cực ngược': [preset(9, 'rev', 'Vᴿ = 5 V', { ...pn, VR: 5, A: 1e-4 })],
    'Điện dung chuyển tiếp': [preset(9, 'rev', 'Vᴿ = 5 V', { ...pn, VR: 5, A: 1e-4 })],
    'Chuyển tiếp một phía': [preset(9, 'rev', 'Vᴿ = 10 V', { ...pn, VR: 10, A: 1e-4 })],
    'Đo pha tạp bằng C–V': [preset(9, 'cv', 'Đo C–V')],
    'Giới hạn pha tạp': [preset(9, 'rev', 'Vᴿ = 25 V', { ...pn, VR: 25, A: 1e-4 })],
    'Đánh thủng thác lũ': [preset(9, 'brk', 'Thác lũ', { mode: 'avalanche', NB: 4e15, mat: 'Si', VR: 90 })],
    'Pha tạp tuyến tính': [preset(9, 'grad', 'a = 10²¹', { a: 1e21, VR: 0, cmp: 'linear' })],
    'Tăng dòng thuận': [preset(10, 'iv', 'Dòng thuận', { ...diode, Nd: 1e16, tau: 5e-7, tauP: 5e-7, Va: .5 })],
    'Hạt thiểu số ở biên': voltages('edge', { T: 300, Na: 8e15, Nd: 2e15, mat: 'si' }, [.45, .55, -.55]),
    'Dòng thuận và ngược': voltages('iv', diode, [.5, -.5]),
    'Tỷ phần dòng hạt tải': [preset(10, 'iv', 'Tỷ phần dòng', { ...diode, Nd: 1e16, tau: 5e-7, tauP: 1e-7, Va: .5 })],
    'Chọn độ linh động thiểu số': [preset(10, 'iv', 'Dòng khuếch tán', { ...diode, Na: 5e15, Nd: 1e17, Va: .5, tauP: 1e-7, Dn: 1250*.0259, Dp: 320*.0259 })],
    'Diode có vùng n ngắn': [preset(10, 'short', 'Vùng n ngắn', { Na: 2e17, Nd: 2e15, WnL: Math.log10(.07), Va: .551635, tau: 5e-7, tauP: 1e-7, A: 1e-3 })],
    'Tạo sinh trong vùng nghèo': [preset(10, 'gen', 'Vᴿ = 5 V', { Va: 5, Na: 4e16, Nd: 4e16, tau: 1e-7, T: 300 })],
    'Tín hiệu nhỏ': [1.2, .12].map(mA => preset(10, 'small', 'I_Q = ' + mA.toLocaleString('vi-VN') + ' mA',
      { tau: 5e-7, Na: 1e16, Nd: 1e16, A: 1e-4, rs: 0, f: 1e3, holesOnly: 0, biasCurrent: mA / 1000 })),
    'Giới hạn điện dung': [preset(10, 'small', 'τ = 0,1 µs', { tau: 1e-7, Na: 4e17, Nd: 8e15, A: 5e-4, rs: 0, f: 1e3, holesOnly: 1, biasCurrent: .518e-3 })],
    'Nhôm trên n-Si': [preset(11, 'schottky', 'Al / n-Si', { ...gold, metal: 'Al' })],
    'Vàng trên n-Si': [1,5].map(VR => preset(11, 'cv', 'Vᴿ = ' + VR + ' V', { ...gold, VR })),
    'Đo rào Schottky': [preset(11, 'cv', 'GaAs', { ...gold, semi: 'GaAs', VR: 0 })],
    'Dị thể AlGaAs/GaAs': [preset(11, 'heteronn', 'AlGaAs / GaAs')],
    'Dị thể n-Ge/p-GaAs': [preset(11, 'heteronp', 'Ge / GaAs', { Nd: 1e15, Na: 1e15 })],
    'Thiết kế lớp HEMT': [preset(11, 'hemt', 'HEMT')],
    'Dòng ba cực': [.58,.65,.72].map(VBE => preset(13, 'comp', 'Vᵦₑ = ' + VBE.toFixed(2).replace('.', ',') + ' V', { VBE })),
    'Phân bố hạt thiểu số': [preset(13, 'base', 'Vᵦₑ = 0,64 V', { VBE: .64 })],
    'Hiệu suất và khuếch đại': [preset(13, 'gain', 'Hệ số dòng')],
    'Hiệu ứng Early': [preset(13, 'early', 'Hiệu ứng Early')],
  };

  function attach(card, task) {
    const ref = card.querySelector('.qm-ref-item');
    if (!ref) return;
    for (const { lesson, tab, label, state } of targets[task.title] || []) {
      const lab = window['LabB' + lesson];
      if (!lab?.is3D(tab)) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'qm-lab';
      button.textContent = (state ? 'Lab 3D · ' : 'Lab 3D minh họa · ') + label;
      button.onclick = () => {
        // A native quiz dialog is above every body z-index. Keep quiz state and scroll intact.
        const host = document.createElement('dialog');
        host.className = 'qm-lab-host';
        host.setAttribute('aria-label', task.title);
        document.body.append(host);
        lab.open(tab, 0, state);
        const root = document.getElementById('lab' + lesson);
        host.append(root);
        host.showModal();
        root.querySelector('.lb-x').focus();
        host.oncancel = e => { e.preventDefault(); lab.close(); };
        const observer = new MutationObserver(() => {
          if (!root.hidden) return;
          observer.disconnect();
          host.close();
          document.body.append(root);
          host.remove();
          button.focus({ preventScroll: true });
        });
        observer.observe(root, { attributes: true, attributeFilter: ['hidden'] });
      };
      ref.append(button);
    }
  }
  return { attach };
})();
