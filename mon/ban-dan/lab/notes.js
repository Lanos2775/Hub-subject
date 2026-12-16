// The lab calls mount when it builds a tab. Particle positions come from the
// renderer, in CSS pixels, after the model's own camera projection.
window.LabNotes = (() => {
  const topics = {
    9: {
      join: 'Khi ghép, electron khuếch tán n → p, lỗ trống p → n. Các ion còn lại tạo điện trường từ n sang p.',
      hill: 'Ở cân bằng, điện trường đẩy hạt ngược chiều khuếch tán. Hai dòng triệt tiêu nhau dù hạt vẫn chuyển động.',
      probe: 'Đưa kim tới x = 0 để tìm nơi điện trường mạnh nhất. Hai mép vùng nghèo là nơi điện trường giảm về 0.',
      rev: 'Cực dương nối n, cực âm nối p. Tăng điện áp ngược kéo hạt đa số xa tiếp giáp, làm vùng nghèo rộng ra và điện dung giảm.',
      cv: 'Hai vùng trung hòa đóng vai trò hai bản tụ. Tăng điện áp ngược làm khoảng cách giữa chúng lớn hơn, nên điện dung giảm.',
      brk: 'Trong chế độ thác lũ, điện trường mạnh gia tốc hạt. Va chạm sinh thêm cặp electron và lỗ trống, khiến dòng ngược tăng nhanh.',
      grad: 'So sánh hai mẫu ở cùng điện áp ngược. Pha tạp biến đổi theo vị trí làm điện tích trong vùng nghèo phân bố khác mẫu đột biến.'
    },
    10: {
      bias: 'Rào thế ngăn hạt đa số vượt qua tiếp giáp. Đổi dấu điện áp để quan sát rào và vùng nghèo cùng thay đổi.',
      edge: 'Vòng màu đánh dấu hạt thiểu số. Đọc nₚ ở biên p và pₙ ở biên n. Bề rộng W được vẽ theo thang log.',
      excess: 'Sau khi vượt biên n, lỗ trống khuếch tán và tái hợp. Sau quãng Lₚ, phần nồng độ dư còn khoảng 37%.',
      iv: 'Dòng tổng gồm dòng electron và dòng lỗ trống. Hai loại hạt đi ngược nhau nhưng đóng góp dòng quy ước cùng chiều.',
      comp: 'Càng xa biên n, lỗ trống dư càng ít. Dòng electron tăng bù cho dòng lỗ trống giảm để giữ dòng tổng không đổi.',
      short: 'Khi Wₙ nhỏ hơn Lₚ, nhiều lỗ trống đến điện cực trước khi tái hợp. Độ dốc nồng độ tăng làm dòng lớn hơn.',
      regions: 'Ở áp thấp, tái hợp trong vùng nghèo đáng kể. Ở dòng lớn, một phần điện áp rơi trên điện trở nối tiếp.',
      gen: 'Điện trường tách cặp mới sinh trong vùng nghèo. Electron bị quét về n, lỗ trống về p, góp vào dòng ngược.',
      small: 'Hướng dòng bên dưới là tại điểm làm việc DC. Tín hiệu AC làm lượng điện tích tích trữ dao động, với độ trễ tăng theo tần số.'
    },
    11: {
      schottky: 'Dấu + trong vùng nghèo là ion donor cố định. Electron trao đổi với kim loại đến khi cân bằng, khi đó dòng tổng bằng 0.',
      bias: 'Phân cực thuận giúp electron từ bán dẫn n vượt rào sang kim loại. Dòng quy ước đi chiều ngược lại.',
      cv: 'Điện áp ngược làm vùng nghèo phía bán dẫn rộng thêm. Máy đo dùng tín hiệu xoay chiều nhỏ để đo điện dung của lớp này.',
      pinning: 'Trạng thái bề mặt có thể giữ electron. Khi bị ghim mạnh, chiều cao rào ít thay đổi dù thay kim loại.',
      ohmic: 'Tiếp xúc điện trở cho phép hạt qua dễ dàng theo cả hai chiều. Đảo điện áp để đổi chiều dòng.',
      tunnel: 'Pha tạp mạnh làm rào hẹp. Electron có thể xuyên hầm qua rào ngay cả khi năng lượng thấp hơn đỉnh rào.',
      anderson: 'Độ lệch đáy dải dẫn cản electron, độ lệch đỉnh dải hóa trị cản lỗ trống. Đổi vật liệu để thấy hai độ lệch thay đổi.',
      heteronp: 'Electron khuếch tán từ n-Ge sang p-GaAs và lỗ trống đi ngược lại. Ở cân bằng, dòng trôi bù dòng khuếch tán.',
      heteronn: 'Electron chuyển từ AlGaAs sang GaAs. Ion donor dương ở lại trong AlGaAs, tách khỏi lớp electron dẫn.',
      twodeg: 'Electron bị giữ theo chiều vuông góc mặt tiếp xúc nhưng có thể chuyển động dọc mặt này.',
      hemt: 'Cổng điều khiển mật độ electron trong kênh. Khi máng dương hơn nguồn, electron đi từ nguồn tới máng, dòng quy ước đi ngược lại.'
    },
    12: {
      mos: 'Điện áp cổng làm lỗ trống ở bề mặt Si loại p tích tụ hoặc bị đẩy đi. Lớp oxit cách điện ngăn dòng dẫn qua cổng.',
      inv: 'Khi cổng đủ dương, electron tập trung sát oxit, tạo lớp đảo loại n trên nền p.',
      vt: 'Ngưỡng đảo phụ thuộc điện tích vùng nghèo và điện dung oxit. Đổi bề dày oxit để quan sát điện áp cần đặt lên cổng.',
      moscv: 'Trong vùng nghèo, điện dung lớp oxit nối tiếp điện dung vùng nghèo. Vùng nghèo càng rộng thì điện dung tổng càng nhỏ.',
      cvfreq: 'Ở tần số cao, hạt thiểu số không kịp đáp ứng dao động nhỏ. So sánh điện dung tại cùng điện áp cổng.',
      pinch: 'Kênh electron mỏng dần về phía máng. Khi thắt, điện trường vẫn cuốn electron qua đoạn cuối nên dòng không biến mất.',
      miller: 'Điện áp máng biến thiên làm điện tích trên tụ cổng–máng thay đổi. Dòng nạp tụ làm chậm chuyển mạch.',
      clm: 'Khi tăng điện áp máng sau bão hòa, điểm thắt dịch về nguồn. Kênh hiệu dụng ngắn lại và dòng tăng.',
      velsat: 'Điện trường mạnh làm vận tốc trôi tiến tới giới hạn. Ở kênh rất ngắn, hạt có thể tới máng trước khi tán xạ.'
    },
    13: {
      base: 'Trong npn thuận tích cực, electron từ emitter E vào base B. Một số tái hợp với lỗ trống, phần lớn bị quét tới collector C.',
      comp: 'Electron phun từ E sang B, lỗ trống phun ngược từ B về E. Tái hợp trong B làm tăng dòng base.',
      mode: 'Ở chế độ ngắt gần như không có dòng. Thuận tích cực có tiếp giáp BE thuận và BC ngược. Bão hòa có cả hai tiếp giáp thuận.',
      amp: 'Tăng điện áp BE làm tăng dòng collector. Sụt áp trên điện trở tải tăng nên điện áp ra tại collector giảm.',
      gain: 'Electron không tới được collector do tái hợp làm giảm hệ số truyền. Lỗ trống phun ngược làm giảm hiệu suất emitter.',
      early: 'Tăng phân cực ngược BC làm vùng nghèo lấn vào base. Base trung hòa mỏng hơn nên ít electron tái hợp trước khi tới C.',
      hl: 'Khi phun mạnh, mật độ hạt dư có thể so được với pha tạp. Tỷ lệ dòng base và collector thay đổi.',
      crowd: 'Điện trở trải của base làm điện áp BE không đều. Nơi có điện áp thuận lớn hơn sẽ tập trung nhiều dòng hơn.',
      brk: 'Xuyên thủng xảy ra khi vùng nghèo ăn hết base trung hòa. Thác lũ xảy ra khi va chạm sinh thêm cặp hạt.',
      fa: 'Thời gian nạp điện và thời gian hạt đi qua các vùng cùng giới hạn tốc độ đáp ứng.',
      sw: 'Khi bão hòa, điện tích dư tích trữ trong base. Phải lấy bớt điện tích này trước khi transistor tắt.'
    }
  };
  const active = new WeakMap();
  function mount(root, log, lesson, tab, three) {
    let toggle = root.querySelector('.lb-notes');
    if (!toggle) {
      toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'lb-notes';
      root.querySelector('.lb-x').before(toggle);
    }
    const text = topics[lesson][tab.id];
    toggle.hidden = !three || !text;
    if (toggle.hidden) return;
    const card = document.createElement('div');
    card.className = 'lab-guide';
    card.innerHTML = '<strong></strong><div class="guide-key"></div><div class="guide-live"></div><p></p>';
    card.querySelector('strong').textContent = tab.name;
    card.querySelector('p').textContent = text;
    const key = card.querySelector('.guide-key');
    const live = card.querySelector('.guide-live');
    const panel = root.querySelector('.lb-p');
    const canvas = panel.querySelector('canvas');
    const state = { live, key, focus: '', visible: true, seen: 0, previous: -1 };
    active.set(canvas, state);
    for (const [kind, label] of [['e','− Electron'],['h','+ Lỗ trống'],['ion','Ion cố định']]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.particle = kind;
      b.hidden = true;
      b.textContent = label;
      b.setAttribute('aria-pressed', 'false');
      b.onclick = () => {
        state.focus = state.focus === kind ? '' : kind;
        for (const choice of key.children) choice.setAttribute('aria-pressed', String(choice.dataset.particle === state.focus));
      };
      key.append(b);
    }
    key.title = 'Chọn một loại để khoanh các hạt tương ứng trên mô hình';
    if (lesson === 13 && !['mode','sw','brk','fa'].includes(tab.id))
      live.textContent = 'npn thuận tích cực · Electron E → B → C · Dòng collector quy ước C → E';
    if (lesson === 9 && tab.id !== 'join') live.textContent = 'Ion nhận A⁻ phía p · Ion cho D⁺ phía n · Điện trường n → p';
    if (lesson === 11) live.textContent = 'Electron mang điện âm, chuyển động ngược chiều dòng điện do chúng tạo ra.';
    if (lesson === 12) live.textContent = 'Electron mang điện âm · Lỗ trống mang điện dương · Ion pha tạp nằm tại nút mạng.';
    log.parentElement.classList.add('has-guide');
    log.before(card);
    const sync = () => {
      state.visible = !root.classList.contains('notes-off');
      card.hidden = !state.visible;
      toggle.setAttribute('aria-pressed', String(state.visible));
      toggle.textContent = state.visible ? 'Ẩn ghi chú' : 'Hiện ghi chú';
    };
    toggle.onclick = () => { root.classList.toggle('notes-off'); sync(); };
    sync();
  }
  function mark(ctx, point, sign, ion = false) {
    const state = active.get(ctx.canvas);
    if (!state?.visible) return;
    const kind = ion ? 'ion' : sign === '+' ? 'h' : sign === '−' || sign === '-' ? 'e' : '';
    if (!kind) return;
    state.seen |= kind === 'e' ? 1 : kind === 'h' ? 2 : 4;
    if (kind !== state.focus) return;
    ctx.save();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#13bfee';
    ctx.beginPath();
    ctx.arc(point[0], point[1], 9, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.restore();
  }
  function finish(canvas) {
    const state = active.get(canvas);
    if (!state || !state.visible) return;
    if (state.previous !== state.seen) {
      [...state.key.children].forEach((button, i) => {
        button.hidden = !(state.seen & (1 << i));
      });
      state.key.hidden = !state.seen;
      state.previous = state.seen;
    }
    state.seen = 0;
  }
  function junction(canvas, voltage) {
    const state = active.get(canvas);
    if (!state || state.voltage === voltage) return;
    state.voltage = voltage;
    const bias = voltage > 0 ? 'Thuận' : voltage < 0 ? 'Ngược' : 'Cân bằng';
    const flows = voltage > 0 ? 'Electron n → p · Lỗ trống p → n\nDòng quy ước p → n' :
      voltage < 0 ? 'Electron p → n · Lỗ trống n → p\nDòng quy ước n → p' :
      'Dòng trôi và dòng khuếch tán triệt tiêu nhau. Dòng tổng bằng 0.';
    state.live.textContent = bias + ' · ' + voltage.toLocaleString('vi-VN',{maximumFractionDigits:4}) + ' V\n' + flows +
      '\nIon A⁻ phía p · Ion D⁺ phía n';
  }
  return { mount, mark, finish, junction };
})();
