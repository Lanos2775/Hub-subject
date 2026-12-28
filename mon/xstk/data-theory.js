// Lý thuyết chung theo dạng bài (không lấy từ ví dụ cụ thể). Khóa "tuần.dạng".
// Mỗi phần tử: chuỗi = một ý; [lời văn, TeX] = một ý kèm công thức.
window.XSTK_THEORY = Object.assign(window.XSTK_THEORY || {}, {
  "1.1": [
    "**1.1 — Phép đo lặp (một đối tượng đo nhiều lần)**\n• **Đơn vị quan sát:** đối tượng mà **mỗi hàng** trong bảng mô tả (chọn theo câu hỏi nghiên cứu).\n• **Khung dữ liệu gọn (tidy data):** mỗi hàng = **1 đơn vị quan sát**, mỗi cột = **1 biến**.\n• Khi đo nhiều lần trên cùng 1 người/máy/pin: **1 hàng = 1 lượt đo**, không phải 1 đối tượng.",
    "**Khóa nhận diện (key) không được trùng:**\n• Là cột (hoặc tổ hợp cột) định danh **duy nhất** mỗi hàng.\n• Dữ liệu thường: chỉ cần mã đối tượng (vd: `ma_pin`).\n• **Dữ liệu đo lặp:** phải ghép **`(mã đối tượng, lượt đo/điều kiện)`** — nếu chỉ dùng mã đối tượng sẽ bị trùng!",
    ["**Đếm số hàng thực tế `N`:**\n• Cộng số lượt **thực có** của từng đối tượng/điều kiện.\n• **Không** lấy số dự kiến trong kế hoạch nếu có đối tượng bị thiếu lượt hoặc đo thêm.", "N=\\sum_i n_i"],
    ["**Trung bình gộp ≠ trung bình đều (rất hay nhầm!):**\n• **Gộp theo lượt:** nhóm nhiều lượt ($n_j$ lớn) kéo trung bình **mạnh hơn**.\n• **Trung bình đều:** mọi nhóm có trọng số bằng nhau ($1/k$), bất kể đo nhiều hay ít.\n• Ví dụ: P1 đo 2 lần, P2 đo 4 lần, P3 đo 1 lần → gộp thì P2 chiếm $4/7$, đều thì mỗi pin $1/3$.", "\\bar x_{\\text{gộp}}=\\dfrac{\\sum_j n_j\\bar x_j}{\\sum_j n_j},\\quad \\bar x_{\\text{đều}}=\\dfrac1k\\sum_{j=1}^{k}\\bar x_j"],
    "**Python:**\n• `df.shape` → trả về `(số hàng, số cột)` của bảng dữ liệu.",
  ],
  "1.2": [
    "**1.2 — Kiểu biến (biết biến là loại nào mới chọn đúng phép tính)**\n• **Biến phân loại:**\n  – **Danh nghĩa:** chỉ để phân nhóm, **không có thứ tự** (vd: màu mắt, gói dịch vụ, tỉnh thành).\n  – **Thứ bậc:** có thứ tự nhưng khoảng cách giữa các mức không đều/không đo được (vd: thấp / vừa / cao).\n• **Biến số (định lượng):**\n  – **Rời rạc:** đếm được (0, 1, 2, … phiên truy cập).\n  – **Liên tục:** đo được, có đơn vị (giây, mét, kg, độ trễ ms).",
    "**Bẫy hay gặp #1 — Mã số vẫn là biến danh nghĩa:**\n• Mã sinh viên (`101, 102, 103`), số điện thoại, mã bưu điện viết bằng chữ số **nhưng không có nghĩa số học**.\n• Cộng hay lấy trung bình của mã số là **vô nghĩa**.",
    "**Bẫy hay gặp #2 — Số $0$ khác hoàn toàn ô thiếu:**\n• **Số $0$:** **đã đo được** và kết quả bằng 0 (vd: hôm đó dùng 0 phiên).\n• **Ô thiếu (`NaN`):** **chưa có dữ liệu** (mất tín hiệu, không trả lời).\n• Loại bỏ các hàng có ô thiếu có thể làm mẫu còn lại **bị lệch**, không còn đại diện cho tổng thể.",
    ["**Chọn đúng thước đo theo kiểu biến:**\n• **Biến phân loại** → dùng **tỷ lệ** $\\hat p$.\n• **Biến số** → dùng **trung bình** $\\bar x$ (tuyệt đối không tính $\\bar x$ cho mã số/danh nghĩa).", "\\hat p=\\dfrac{\\text{số có đặc điểm}}{\\text{tổng số trong nhóm}},\\quad \\bar x=\\dfrac{\\sum x_i}{n}"],
    "**Python:**\n• `df.dtypes` → cho biết **kiểu lưu trữ** (`int64`, `float64`, `object`), **không** cho biết vai trò thống kê (vd: cột mã SV vẫn lưu là `int64`).",
  ],
  "1.3": [
    "**1.3 — Bốn loại khẳng định từ dữ liệu (đừng kết luận quá tay!)**\n• **Mô tả:** chỉ nói về đúng các quan sát **có trong bảng** (dễ nhất, không cần điều kiện đặc biệt).\n• **Khái quát:** suy từ mẫu ra cả **tổng thể** → **bắt buộc mẫu ngẫu nhiên**.\n• **Liên hệ:** hai biến đi cùng nhau (A cao thì B cao/thấp), **chưa** nói cái nào gây ra cái nào.\n• **Nhân quả:** khẳng định A **gây ra** B → cần **gán can thiệp ngẫu nhiên** (thí nghiệm) hoặc kiểm soát được yếu tố nhiễu.\n• **Dự đoán:** ước lượng giá trị cho **1 đơn vị mới**.",
    "**Bẫy mẫu tự nguyện (volunteer bias):**\n• Khi người tham gia **tự chọn** vào khảo sát/chương trình (vd: tự đăng ký bình chọn, tự nguyện học thêm), họ thường **khác** nhóm không tham gia (năng nổ hơn, bức xúc hơn…).\n• Do đó **không được khái quát** cho toàn bộ tổng thể, và **không được kết luận nhân quả** chỉ từ số liệu quan sát.",
    ["**Trung bình chung luôn phải có trọng số theo cỡ nhóm:**\n• Không được lấy trung bình cộng giản đơn của các trung bình nhóm nếu cỡ nhóm $n_j$ khác nhau.\n• Nhóm đông hơn kéo trung bình chung mạnh hơn.", "\\bar x=\\dfrac{\\sum_j n_j\\bar x_j}{\\sum_j n_j}"],
    "**Python:**\n• `df.head()` → chỉ hiện **vài hàng đầu**, không đại diện cho cả bảng.\n• `df.groupby(\"hoc\").tai_pham.mean()` → tính tỷ lệ tái phạm (trên cột 0/1) theo từng nhóm.",
  ],
});

// Minh họa trực quan (SVG gọn, tự ăn theo màu theme) gắn theo khóa "tuần.dạng".
// Mỗi khóa là mảng slide: { steps: [0,1,...], render: activeIdx => svgString } (hoặc hàm thuần).
const _fo = (x, y, w, h, cls, txt) =>
  `<foreignObject class="fl-viz-fo" x="${x}" y="${y}" width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" class="fl-viz-math${cls ? ' ' + cls : ''}" data-viz-math="${txt.replace(/"/g, '&quot;')}"></div></foreignObject>`;
window.XSTK_THEORY_VIZ = Object.assign(window.XSTK_THEORY_VIZ || {}, {
  "1.1": [
    /* Slide 1: Bảng đo lặp & khóa tổng hợp */
    { steps: [0, 1, 2, 3, 5], render: activeIdx => {
      const hlUnit = activeIdx === 0 || activeIdx === 1;
      const hlKey = activeIdx === 2;
      const hlRows = activeIdx === 3;
      const hlW = activeIdx === 4;
      const hlShape = activeIdx === 5;
      const rows = [
        ['P1', '1', '3,2'], ['P1', '2', '3,4'],
        ['P2', '1', '3,0'], ['P2', '2', '3,1'],
        ['P2', '3', '3,0'], ['P2', '4', '3,2'],
        ['P3', '1', '3,5'],
      ];
      const rowY = i => 38 + i * 19;
      const body = rows.map((r, i) => {
        const y = rowY(i);
        const grpBg = hlW
          ? (r[0] === 'P2' ? 'rgba(226,183,20,.16)' : 'rgba(127,194,155,.1)')
          : (hlUnit && i === 0 ? 'rgba(226,183,20,.15)' : (hlRows ? 'rgba(226,183,20,.08)' : 'transparent'));
        return `<rect x="8" y="${y - 12}" width="324" height="18" rx="3" fill="${grpBg}"/>` +
          `<text x="58" y="${y}" class="vz-t${hlKey ? ' vz-kw' : ''}">${r[0]}</text>` +
          `<text x="158" y="${y}" class="vz-t${hlKey ? ' vz-kw' : ''}">${r[1]}</text>` +
          `<text x="272" y="${y}" class="vz-t">${r[2]}</text>`;
      }).join('');
      const box = hlKey
        ? `<rect x="10" y="7" width="194" height="164" rx="5" fill="none" stroke="var(--main)" stroke-width="1.8"/>`
        : (hlShape ? `<rect x="4" y="4" width="332" height="172" rx="8" fill="none" stroke="var(--main)" stroke-width="2"/>` : '');
      const tag = hlW
        ? `<text x="324" y="50" class="vz-tag" text-anchor="end">n₁=2</text>` +
          `<text x="324" y="108" class="vz-tag vz-kw" text-anchor="end">n₂=4</text>` +
          `<text x="324" y="153" class="vz-tag" text-anchor="end">n₃=1</text>`
        : (hlRows ? `<text x="324" y="171" class="vz-tag vz-kw" text-anchor="end">N = 2 + 4 + 1 = 7</text>`
        : (hlShape ? `<text x="324" y="171" class="vz-tag vz-kw" text-anchor="end">df.shape → (7, 3)</text>`
        : (hlUnit ? `<text x="324" y="171" class="vz-tag vz-kw" text-anchor="end">1 hàng = 1 lượt đo</text>` : '')));
      return `<svg class="fl-viz" viewBox="0 0 340 180" role="img" aria-label="Bảng đo lặp minh họa khóa tổng hợp">
        <rect x="4" y="4" width="332" height="172" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="8" y1="25" x2="332" y2="25" stroke="var(--g)"/>
        <text x="58" y="18" class="vz-h${hlKey ? ' vz-kw' : ''}">ma_pin</text>
        <text x="158" y="18" class="vz-h${hlKey ? ' vz-kw' : ''}">luot</text>
        <text x="272" y="18" class="vz-h">giá trị</text>
        ${box}${body}${tag}
      </svg>`;
    } },

    /* Slide 2: Trọng số trung bình gộp vs trung bình đều */
    { steps: [4], render: activeIdx => {
      const hl = activeIdx === 4;
      const c1 = hl ? 'var(--main)' : 'var(--c5)';
      const c2 = hl ? 'var(--c2)' : 'var(--mut)';
      return `<svg class="fl-viz" viewBox="0 0 340 160" role="img" aria-label="So sánh trọng số trung bình gộp và trung bình đều">
        <rect x="4" y="4" width="332" height="152" rx="8" fill="var(--card)" stroke="${hl ? 'var(--main)' : 'var(--g)'}"/>
        <text x="16" y="26" class="vz-tag${hl ? ' vz-kw' : ''}">Gộp theo lượt (n₁=2, n₂=4, n₃=1)</text>
        <rect x="16" y="34" width="88" height="28" rx="4" fill="rgba(127,194,155,.28)" stroke="${c2}"/>
        <rect x="108" y="34" width="176" height="28" rx="4" fill="rgba(226,183,20,.26)" stroke="${c1}"/>
        <rect x="288" y="34" width="36" height="28" rx="4" fill="rgba(127,194,155,.2)" stroke="${c2}"/>
        <text x="60" y="52" class="vz-t">P1 · 2/7</text>
        <text x="196" y="52" class="vz-t${hl ? ' vz-kw' : ''}">P2 · 4/7</text>
        <text x="306" y="52" class="vz-t" style="font-size:10px">1/7</text>
        <text x="16" y="96" class="vz-tag${hl ? ' vz-ok' : ''}">Trung bình đều theo pin (k = 3)</text>
        <rect x="16" y="104" width="100" height="28" rx="4" fill="rgba(127,194,155,.2)" stroke="var(--c2)"/>
        <rect x="120" y="104" width="100" height="28" rx="4" fill="rgba(127,194,155,.2)" stroke="var(--c2)"/>
        <rect x="224" y="104" width="100" height="28" rx="4" fill="rgba(127,194,155,.2)" stroke="var(--c2)"/>
        <text x="66" y="122" class="vz-t">P1 · 1/3</text>
        <text x="170" y="122" class="vz-t">P2 · 1/3</text>
        <text x="274" y="122" class="vz-t">P3 · 1/3</text>
      </svg>`;
    } },
  ],

  "1.2": [
    /* Slide 1: Bảng phân biệt số 0 vs ô thiếu & mã số */
    { steps: [2, 3, 4, 6], render: activeIdx => {
      const hlId = activeIdx === 2;
      const hlMiss = activeIdx === 3 || activeIdx === 4;
      const hlDtype = activeIdx === 6;
      const rows = [
        ['101', 'free', '3', '120'],
        ['102', 'pro', '8', '80'],
        ['103', 'pro', '0', '—'],
        ['104', 'free', '1', '150'],
      ];
      const body = rows.map((r, i) => {
        const y = 50 + i * 24;
        const isZero = i === 2 && hlMiss;
        return (i === 2 && hlMiss ? `<rect x="8" y="${y - 16}" width="324" height="22" rx="4" fill="rgba(202,71,84,.08)"/>` : '') +
          (isZero ? `<rect x="172" y="${y - 15}" width="54" height="20" rx="4" fill="rgba(127,194,155,.22)" stroke="var(--c2)"/>` : '') +
          (isZero ? `<rect x="252" y="${y - 15}" width="64" height="20" rx="4" fill="rgba(202,71,84,.22)" stroke="var(--err)"/>` : '') +
          `<text x="44" y="${y}" class="vz-t${hlId ? ' vz-kw' : ''}">${r[0]}</text>` +
          `<text x="118" y="${y}" class="vz-t">${r[1]}</text>` +
          `<text x="199" y="${y}" class="vz-t${isZero ? ' vz-ok' : ''}">${r[2]}</text>` +
          `<text x="284" y="${y}" class="vz-t${isZero ? ' vz-err' : ''}">${r[3]}</text>`;
      }).join('');
      const idBox = hlId ? `<rect x="12" y="10" width="64" height="126" rx="5" fill="none" stroke="var(--main)" stroke-width="1.8"/>` : '';
      const note = hlMiss
        ? `<text x="199" y="142" class="vz-tag vz-ok" text-anchor="middle">đã đo = 0</text>` +
          `<text x="284" y="142" class="vz-tag vz-err" text-anchor="middle">chưa có</text>`
        : (hlId ? `<text x="170" y="142" class="vz-tag vz-kw" text-anchor="middle">int64 nhưng là danh nghĩa</text>`
        : (hlDtype ? `<text x="170" y="142" class="vz-tag vz-kw" text-anchor="middle">df.dtypes chỉ báo kiểu lưu trữ</text>` : ''));
      return `<svg class="fl-viz" viewBox="0 0 340 156" role="img" aria-label="Bảng phân biệt số 0 và ô thiếu">
        <rect x="4" y="4" width="332" height="148" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="8" y1="30" x2="332" y2="30" stroke="var(--g)"/>
        <text x="44" y="21" class="vz-h${hlId ? ' vz-kw' : ''}">mã</text>
        <text x="118" y="21" class="vz-h">gói</text>
        <text x="199" y="21" class="vz-h">phiên</text>
        <text x="284" y="21" class="vz-h">trễ</text>
        ${idBox}${body}${note}
      </svg>`;
    } },

    /* Slide 2: Sơ đồ cây phân loại biến */
    { steps: [0, 1], render: activeIdx => {
      const hlCat = activeIdx === 0;
      const hlNum = activeIdx === 1;
      const cCat = hlCat ? 'var(--main)' : 'var(--c4)';
      const cNum = hlNum ? 'var(--main)' : 'var(--c2)';
      return `<svg class="fl-viz" viewBox="0 0 340 156" role="img" aria-label="Sơ đồ phân loại biến thống kê">
        <rect x="4" y="4" width="332" height="148" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="170" y1="38" x2="90" y2="62" stroke="var(--g)" stroke-width="1.5"/>
        <line x1="170" y1="38" x2="250" y2="62" stroke="var(--g)" stroke-width="1.5"/>
        <line x1="90" y1="88" x2="50" y2="110" stroke="var(--g)" stroke-width="1.5"/>
        <line x1="90" y1="88" x2="130" y2="110" stroke="var(--g)" stroke-width="1.5"/>
        <line x1="250" y1="88" x2="210" y2="110" stroke="var(--g)" stroke-width="1.5"/>
        <line x1="250" y1="88" x2="290" y2="110" stroke="var(--g)" stroke-width="1.5"/>
        <rect x="122" y="14" width="96" height="24" rx="5" fill="var(--tint)" stroke="var(--g)"/>
        <text x="170" y="30" class="vz-t">Biến</text>
        <rect x="34" y="62" width="112" height="26" rx="5" fill="var(--tint)" stroke="${cCat}" stroke-width="${hlCat ? 2 : 1.2}"/>
        <text x="90" y="79" class="vz-t${hlCat ? ' vz-kw' : ''}">Phân loại</text>
        <rect x="194" y="62" width="112" height="26" rx="5" fill="var(--tint)" stroke="${cNum}" stroke-width="${hlNum ? 2 : 1.2}"/>
        <text x="250" y="79" class="vz-t${hlNum ? ' vz-kw' : ''}">Biến số</text>
        <rect x="14" y="110" width="72" height="28" rx="5" fill="var(--bg)" stroke="${cCat}"/>
        <text x="50" y="128" class="vz-t" style="font-size:10.5px">Danh nghĩa</text>
        <rect x="94" y="110" width="72" height="28" rx="5" fill="var(--bg)" stroke="${cCat}"/>
        <text x="130" y="128" class="vz-t" style="font-size:10.5px">Thứ bậc</text>
        <rect x="174" y="110" width="72" height="28" rx="5" fill="var(--bg)" stroke="${cNum}"/>
        <text x="210" y="128" class="vz-t" style="font-size:10.5px">Rời rạc</text>
        <rect x="254" y="110" width="72" height="28" rx="5" fill="var(--bg)" stroke="${cNum}"/>
        <text x="290" y="128" class="vz-t" style="font-size:10.5px">Liên tục</text>
      </svg>`;
    } },

    /* Slide 3: Minh họa công thức Tỷ lệ p-hat vs Trung bình x-bar */
    { steps: [5], render: activeIdx => {
      const hl = activeIdx === 5;
      return `<svg class="fl-viz" viewBox="0 0 340 156" role="img" aria-label="So sánh công thức tỷ lệ và trung bình">
        <rect x="4" y="4" width="332" height="148" rx="8" fill="var(--card)" stroke="${hl ? 'var(--main)' : 'var(--g)'}"/>
        ${_fo(16, 10, 260, 22, 'left vz-kw', 'Tỷ lệ $\\hat{p}$ (biến phân loại)')}
        <rect x="16" y="34" width="180" height="24" rx="4" fill="var(--tint)" stroke="var(--g)"/>
        <rect x="16" y="34" width="108" height="24" rx="4" fill="rgba(226,183,20,.28)" stroke="var(--main)"/>
        <text x="70" y="50" class="vz-tag vz-kw" text-anchor="middle">có đặc điểm</text>
        <text x="206" y="50" class="vz-tag">÷ tổng nhóm</text>
        <line x1="16" y1="74" x2="324" y2="74" stroke="var(--g)" stroke-dasharray="3 3"/>
        ${_fo(16, 80, 300, 22, 'left vz-ok', 'Trung bình $\\bar{x}$ (chỉ dùng cho biến số)')}
        <rect x="16" y="106" width="44" height="24" rx="4" fill="rgba(127,194,155,.22)" stroke="var(--c2)"/>${_fo(16, 106, 44, 24, 'vz-t', '$x_1$')}
        <text x="68" y="122" class="vz-t">+</text>
        <rect x="76" y="106" width="44" height="24" rx="4" fill="rgba(127,194,155,.22)" stroke="var(--c2)"/>${_fo(76, 106, 44, 24, 'vz-t', '$x_2$')}
        <text x="128" y="122" class="vz-t">+</text>
        <rect x="136" y="106" width="44" height="24" rx="4" fill="rgba(127,194,155,.22)" stroke="var(--c2)"/>${_fo(136, 106, 44, 24, 'vz-t', '$x_n$')}
        <text x="190" y="122" class="vz-tag vz-ok">÷ n</text>
        <text x="324" y="122" class="vz-tag vz-err" text-anchor="end">≠ mã SV!</text>
      </svg>`;
    } },
  ],

  "1.3": [
    /* Slide 1: 4 loại khẳng định */
    { steps: [0, 1, 2, 3, 4, 5, 7], render: activeIdx => {
      const items = [
        { k: 0, label: 'Mô tả', sub: 'trong mẫu', x: 16, y: 16 },
        { k: 1, label: 'Khái quát', sub: 'ra tổng thể', x: 176, y: 16 },
        { k: 2, label: 'Liên hệ /', sub: 'Nhân quả', x: 16, y: 84 },
        { k: 4, label: 'Dự đoán', sub: '1 đơn vị mới', x: 176, y: 84 },
      ];
      const boxes = items.map(it => {
        const active = activeIdx === it.k || (it.k === 2 && activeIdx === 3);
        return `<rect x="${it.x}" y="${it.y}" width="148" height="56" rx="7" fill="${active ? 'rgba(226,183,20,.14)' : 'var(--tint)'}" stroke="${active ? 'var(--main)' : 'var(--g)'}" stroke-width="${active ? 2 : 1}"/>` +
          `<text x="${it.x + 74}" y="${it.y + 26}" class="vz-t${active ? ' vz-kw' : ''}" style="font-weight:700">${it.label}</text>` +
          `<text x="${it.x + 74}" y="${it.y + 44}" class="vz-tag" text-anchor="middle">${it.sub}</text>`;
      }).join('');
      return `<svg class="fl-viz" viewBox="0 0 340 156" role="img" aria-label="Bốn loại khẳng định thống kê">
        <rect x="4" y="4" width="332" height="148" rx="8" fill="var(--card)" stroke="var(--g)"/>
        ${boxes}
      </svg>`;
    } },

    /* Slide 2: Minh họa trung bình có trọng số theo cỡ nhóm */
    { steps: [6], render: activeIdx => {
      const hl = activeIdx === 6;
      return `<svg class="fl-viz" viewBox="0 0 340 156" role="img" aria-label="Trung bình có trọng số theo cỡ nhóm">
        <rect x="4" y="4" width="332" height="148" rx="8" fill="var(--card)" stroke="${hl ? 'var(--main)' : 'var(--g)'}"/>
        <text x="16" y="26" class="vz-tag vz-kw">Trọng số theo cỡ nhóm (tổng N = 240)</text>
        <rect x="16" y="38" width="96" height="32" rx="4" fill="rgba(143,168,217,.22)" stroke="var(--c5)"/>
        <rect x="118" y="38" width="120" height="32" rx="4" fill="rgba(226,183,20,.26)" stroke="var(--main)"/>
        <rect x="244" y="38" width="72" height="32" rx="4" fill="rgba(127,194,155,.22)" stroke="var(--c2)"/>
        <text x="64" y="58" class="vz-tag" text-anchor="middle">80 × 2,7</text>
        <text x="178" y="58" class="vz-tag vz-kw" text-anchor="middle">100 × 3,0</text>
        <text x="280" y="58" class="vz-tag vz-ok" text-anchor="middle">60 × 3,2</text>
        <line x1="16" y1="88" x2="316" y2="88" stroke="var(--ink)" stroke-width="1.5"/>
        <text x="166" y="108" class="vz-t">80 + 100 + 60 = 240</text>
        <text x="166" y="136" class="vz-tag vz-kw" text-anchor="middle">Nhóm đông (100) kéo trung bình mạnh nhất → 2,95</text>
      </svg>`;
    } },
  ],
});

/* ==================== CHẶNG 1 (TIẾP): TUẦN 2–4 & TUẦN 5 ==================== */
Object.assign(window.XSTK_THEORY, {
  "2.1": [
    "**2.1 — Chọn mẫu số (đọc đúng “trong số…” là ăn điểm)**\n• Trong **bảng tần số hai chiều (2×2)**:\n  – Cộng theo **hàng** → tổng hàng.\n  – Cộng theo **cột** → tổng cột.\n  – Cộng **toàn bảng** → tổng mẫu $N$.",
    ["**Tỷ lệ có điều kiện $P(A \\mid B)$:**\n• Luôn lấy **ô giao** chia cho **tổng của nhóm điều kiện $B$**, **KHÔNG** chia cho $N$.\n• Mẹo dịch đề: thấy chữ **“trong số B”**, **“biết rằng B”**, **“nếu B”** → mẫu số chính là $n(B)$.", "P(A\\mid B)=\\dfrac{n(A\\cap B)}{n(B)}"],
    "**Đảo chiều điều kiện là đổi ngay mẫu số:**\n• $P(A \\mid B)$ thường **rất khác** $P(B \\mid A)$ vì $n(B) \\ne n(A)$.\n• Ví dụ: “tỷ lệ người được chọn thuộc nhóm A” ($n(A\\cap\\text{được})/n(\\text{được})$) khác hẳn “tỷ lệ người nhóm A được chọn” ($n(A\\cap\\text{được})/n(A)$).",
    ["**Tỷ lệ chung có trọng số:**\n• Khi gộp 2 nhóm khác cỡ ($n_1 \\ne n_2$), phải nhân mỗi tỷ lệ với cỡ nhóm rồi chia tổng mẫu.", "p=\\dfrac{n_1 p_1+n_2 p_2}{n_1+n_2}"],
    "**Python:**\n• `t.loc[\"A\", \"được\"] / t[\"được\"].sum()` → chia cho **tổng cột** `\"được\"`.\n• `t.loc[\"Joint\"].sum()` → cộng toàn bộ hàng `\"Joint\"`.",
  ],
  "2.2": [
    ["**2.2 — So sánh độ phân tán (một số trung bình chưa kể hết câu chuyện)**\n• **Trung bình $\\bar x$** và **trung vị**: đo “tâm” dữ liệu (trung vị là số đứng giữa sau khi **sắp xếp tăng dần**).\n• **Hai nhóm có thể cùng trung bình nhưng độ ổn định khác hẳn nhau** → cần thêm độ phân tán.", "\\bar x=\\dfrac{\\sum x_i}{n}"],
    ["**Tổng bình phương độ lệch ($SS$):**\n• Đo xem các điểm nằm xa trung bình tổng cộng cỡ nào.\n• Bình phương để **độ lệch âm và dương không tự triệt tiêu**.", "SS=\\sum_{i=1}^{n}(x_i-\\bar x)^2"],
    ["**Phương sai mẫu $s^2$ và độ lệch chuẩn $s$:**\n• Phương sai mẫu chia cho **$n - 1$** (nhớ **không chia $n$** khi tính tay mẫu!), có đơn vị **bình phương**.\n• Độ lệch chuẩn $s = \\sqrt{s^2}$ đưa về **cùng đơn vị gốc** để dễ đọc.\n• **Nhóm có $s^2$ (hoặc $s$) nhỏ hơn = ổn định hơn, ít dao động hơn.**", "s^2=\\dfrac{SS}{n-1},\\quad s=\\sqrt{s^2}"],
    "**Mất thông tin khi gộp:**\n• Nếu chỉ báo cáo 1 trung bình chung của nhiều máy/nhóm, ta sẽ **mất sạch** thông tin về trung bình và độ biến động riêng của từng nhóm.",
    "**Python:**\n• `df.groupby(\"may\")[\"nhiet_do\"].var(ddof=1)` → tính phương sai mẫu (mẫu số $n - 1$) theo từng nhóm.",
  ],
  "2.3": [
    ["**2.3 — Ngoại lai và thước đo bền vững (outlier)**\n• **Khoảng biến thiên:** $R = \\max - \\min$ (rất nhạy với 1 số cực đoan).\n• **Tứ phân vị:** sắp xếp mẫu tăng dần rồi chia đôi — trung vị nửa dưới là $Q_1$, nửa trên là $Q_3$.\n• **Khoảng tứ phân vị ($\\text{IQR}$):** chứa **50% dữ liệu ở giữa**.", "\\text{IQR}=Q_3-Q_1"],
    ["**Quy tắc phát hiện ngoại lai (hàng rào trên $U$):**\n• Giá trị nào **lớn hơn $U$** được coi là ngoại lai phía trên.\n• (Tương tự hàng rào dưới: $L = Q_1 - 1{,}5\\,\\text{IQR}$.)", "U=Q_3+1{,}5\\,\\text{IQR}"],
    "**Khi kéo giá trị lớn nhất lên cao hơn nữa:**\n• **Nhạy cảm (tăng theo):** trung bình $\\bar x$ và khoảng biến thiên $R$.\n• **Bền vững (thường giữ nguyên):** **trung vị** và **$\\text{IQR}$** (vì chỉ quan tâm thứ tự ở giữa).",
    ["**Tìm $k$ nhỏ nhất để trung bình đạt mốc $m$:**\n• Quy ngay về bất phương trình theo **tổng** để giải cho nhanh và khỏi sai.", "\\sum x_i \\ge n\\cdot m"],
    "**Python:**\n• `np.median(y) - np.median(x)` → hiệu **trung vị** (bền vững).\n• `y.mean() - x.mean()` → hiệu **trung bình** (dễ bị ngoại lai kéo).",
  ],
  "3.1": [
    ["**3.1 — Trục biểu đồ (đừng để mắt bị đánh lừa!)**\n• Khi trục tung của biểu đồ cột bị **cắt ở đáy $h > 0$**, phần cột nhìn thấy **không còn là $y$ nữa** mà chỉ còn **$y - h$**.\n• Phần chênh giữa 2 cột trông sẽ **dài gấp nhiều lần thực tế**.", "h_{\\text{thấy}}=y-h"],
    ["**Tỷ số nhìn thấy bị phóng đại khi $h > 0$:**\n• Ví dụ thực tế $y_1 = 98$, $y_2 = 102$ (chỉ hơn nhau $\\approx 4\\%$), nhưng cắt đáy tại $h = 97$ thì thấy $1$ so với $5$ → **trông như gấp 5 lần!**", "\\dfrac{y_2-h}{y_1-h} \\ne \\dfrac{y_2}{y_1}"],
    "**Quy tắc vàng:**\n• **Biểu đồ cột** bắt buộc đặt gốc trục tung từ **$0$** để chiều cao cột tỷ lệ đúng với giá trị.\n• **Đổi đơn vị** (tỷ → triệu, mét → cm) **KHÔNG** sửa được lỗi cắt trục — vẫn phóng đại y hệt!",
    "**Python:**\n• `plt.ylim(97, 103)` → **cắt trục tung** tại 97 (gây hiểu lầm).\n• `plt.ylim(0, 40)` → **đưa đáy về 0** để giữ đúng tỷ lệ.",
  ],
  "3.2": [
    "**3.2 — Biểu đồ nhiều biến (scatter + màu/ký hiệu)**\n• **Biểu đồ phân tán (scatter):** trục ngang = biến số 1, trục dọc = biến số 2.\n• Muốn thêm **biến phân loại thứ 3** (như loài, nhóm, khu vực): mã hóa bằng **màu sắc** hoặc **hình dạng dấu** (tròn, tam giác, vuông).",
    ["**Tâm của từng nhóm trên biểu đồ:**\n• Tọa độ điểm trung bình của nhóm $g$ chính là cặp trung bình riêng từng biến trong nhóm đó.", "(\\bar x_g,\\,\\bar y_g)"],
    "**Hai lỗi hay gặp khi vẽ & đọc:**\n• **Chỉ giữ 1 điểm trung bình cho mỗi nhóm** → mất hết thông tin về **độ phân tán** và **hình dạng** đám điểm bên trong.\n• **Nối các cá thể rời rạc bằng đường gấp khúc** theo thứ tự nhập → sai, vì thứ tự nhập không phải chuỗi thời gian hay quá trình liên tục.",
    "**Python:**\n• `df.groupby(\"loai\")[[\"canh\",\"khoi_luong\"]].mean()` → trả về mỗi loài một hàng trung bình.\n• `shape=\"species\"` → mã hóa loài bằng hình dạng điểm.",
  ],
  "3.3": [
    "**3.3 — Tỉ lệ có điều kiện & nghịch lý Simpson**\n• **Khôi phục nhóm còn lại bằng phép trừ:** khi đề cho bảng tổng và một nhóm con, luôn lấy **tổng trừ phần đã biết** (tử trừ tử, mẫu trừ mẫu).",
    ["**Tính đúng tỉ lệ trong từng ô/nhóm:**\n• Chia số sự kiện của nhóm $g$ cho **tổng số quan sát của chính nhóm $g$**, không chia cho tổng toàn bảng.", "p_g=\\dfrac{k_g}{n_g}"],
    "**Nghịch lý Simpson (rất hay thi!):**\n• Nhóm A thắng nhóm B **trong từng phân nhóm riêng lẻ**, nhưng khi **gộp chung** lại thì B lại thắng A!\n• **Nguyên nhân:** cỡ mẫu của các phân nhóm **chênh lệch mạnh** (một bên có nhiều ca khó hơn nên bị kéo tỷ lệ chung xuống).",
    "**Bẫy thao tác dữ liệu:**\n• Nếu **lọc bỏ** các hàng không có sự kiện **trước** khi nhóm (`groupby`), ta sẽ **mất mẫu số $n_g$** → không còn tính được tỷ lệ!",
    "**Python:**\n• `df.groupby(g)[\"gian_lan\"].mean()` trên cột 0/1 → tính đúng tỷ lệ theo từng nhóm $g$.",
  ],
  "4.1": [
    ["**Câu hỏi chung cả Tuần 4:**\n“Từ một con số đã biết `x`, làm sao kẻ một đường thẳng để **đoán** con số kia `y`?”\n(Ví dụ: biết điểm đồ ăn của quán → đoán giá bữa ăn.)\n\n**Bước đầu:** tính tâm `(x̄, ȳ)` rồi tính `S_xx` và `S_xy` (tính tay không máy tính):", "S_{xx}=\\sum(x_i-\\bar x)^2,\\quad S_{xy}=\\sum(x_i-\\bar x)(y_i-\\bar y)"],
    ["**4.1 — Hồi quy Zagat (kẻ 1 đường thẳng đoán `y` từ `x`)**\n• Có đám điểm rối trên đồ thị → cần 1 tiêu chuẩn chung để chọn đường **“ít sai nhất”**.\n• Chọn đường làm **tổng bình phương sai lệch dọc (`SSE`) nhỏ nhất**.\n• Đường OLS **luôn đi qua điểm trung bình `(x̄, ȳ)`**.\n• Hệ số góc `b` trả lời: **tăng `x` thêm 1 thì `y` dự đoán đổi bao nhiêu**.", "b=\\dfrac{S_{xy}}{S_{xx}},\\quad a=\\bar y-b\\bar x,\\quad \\hat y=a+bx"],
    ["**Phần dư `e_i` luôn đo theo phương thẳng đứng:**\n• Bằng **giá thật trừ giá dự đoán**.\n• Cho biết đường đoán lệch so với thực tế bao nhiêu.", "e_i=y_i-\\hat y_i,\\quad \\text{SSE}=\\sum e_i^2"],
    "**Khi đổi đơn vị $y$** (nhân $c > 0$, vd: đô la → xu):\n• **$a$ và $b$:** nhân $c$\n• **$\\mathrm{SSE}$:** nhân $c^2$\n• **Tương quan $r$:** giữ nguyên (vì $r$ không có đơn vị).",
    "**Python:**\n• `(u*v).sum()/(u*u).sum()` (với `u = x - x.mean()`, `v = y - y.mean()`) → hệ số góc $b$\n• `np.polyfit(x, y, 1)` → trả về `[b₁, b₀]` (**bậc cao đứng trước**).",
  ],
  "4.2": [
    "**4.2 — Biến chỉ báo (khi dữ liệu có 2 nhóm)**\n• Vẫn đoán `y` từ `x`, nhưng có thêm 2 loại (vd: bìa cứng vs bìa mềm, phía đông vs phía tây).\n• Thay vì làm 2 bài riêng, gắn **công tắc `D`** vào chung 1 phương trình:\n  – **`D = 0`:** nhóm tham chiếu\n  – **`D = 1`:** nhóm còn lại.",
    ["**Mô hình song song:**\n• Hai đường có **cùng độ dốc `b`**.\n• Chỉ lệch độ cao đúng một đoạn **`c`**.", "\\hat y=a+bx+cD"],
    ["**Ba phương trình chuẩn OLS tìm `a, b, c`:**\n(từ đạo hàm riêng bằng 0)", "\\sum e_i=0,\\quad \\sum x_i e_i=0,\\quad \\sum D_i e_i=0"],
    "**Khi nào cần thêm số hạng tương tác `D·x`?**\n• Khi 2 nhóm **khác cả độ dốc** (không song song).\n• Khi đó: **SSE khớp riêng ≤ SSE song song**.",
    "**Python:**\n• `(D*e).sum()` bằng 0 → kiểm tra tổng phần dư riêng nhóm `D = 1` bằng 0.",
  ],
  "4.3": [
    ["**4.3 — Tương quan `r` (hiểu đơn giản nhất)**\n**`r` là thước đo độ “bám sát đường thẳng” giữa `x` và `y`**, luôn nằm từ **`−1` đến `+1`**:\n\n**Dấu của `r` cho biết chiều:**\n• **`r > 0` (dương):** `x` tăng → `y` cũng tăng (vd: điểm đồ ăn cao → giá cao).\n• **`r < 0` (âm):** `x` tăng → `y` giảm (vd: tốt nghiệp cao → nghèo thấp).\n\n**Độ lớn `|r|` cho biết chặt đến đâu:**\n• **`r = +1` hoặc `−1`:** mọi điểm nằm tăm tắp trên đúng 1 đường thẳng.\n• **`r ≈ 0,8`:** khá thẳng, chỉ hơi lệch lác đác quanh đường.\n• **`r = 0`:** không có xu hướng đi thẳng (nửa tăng nửa giảm tự triệt tiêu).", "r=\\dfrac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}"],
    "**Vì sao `y = x²` (chữ U) lại ra `r = 0`?**\nXét 5 điểm: `(−2, 4), (−1, 1), (0, 0), (1, 1), (2, 4)`.\n\n• **Bên trái** (`x` từ `−2 → 0`): `x` tăng mà `y` **đi xuống** (kéo `r` về âm).\n• **Bên phải** (`x` từ `0 → 2`): `x` tăng và `y` **đi lên** (kéo `r` về dương).\n• Hai bên đối xứng hệt nhau → **âm + dương triệt tiêu thành `0`!**",
    "**Hệ quả rất quan trọng:**\n• **`r = 0`** chỉ nói: “không vẽ được đường thẳng dốc lên hay dốc xuống nào hợp lý”.\n• **`r = 0`** **KHÔNG** có nghĩa: “`x` và `y` chẳng liên quan gì đến nhau” (biết `x` là tính ngay ra `y = x²`).\n• **Luôn vẽ biểu đồ nhìn trước!**\n\n**Phân biệt nhanh `r` với `b` (rất hay nhầm khi thi):**\n• **`b` (độ dốc):** “tăng `x` thêm 1 thì `y` đổi bao nhiêu đơn vị?”\n  – Có đơn vị; đổi đô sang xu thì `b` nhân 100.\n• **`r` (tương quan):** “đám điểm bám đường thẳng chặt cỡ nào?”\n  – Không có đơn vị; đổi đô sang xu thì `r` giữ nguyên.\n• Cả hai **luôn cùng dấu** (cùng dương, cùng âm, hoặc cùng `0`).",
    "**Mẹo với đường cong:**\n• **Thu hẹp phạm vi** về riêng 1 nhánh (vd: `x ≥ 0`).\n• Hai phía không còn triệt tiêu nhau → lộ rõ dấu tương quan dương hoặc âm.",
    "**Python:**\n• `np.corrcoef(x, x**2)[0, 1]` → trả hệ số tương quan tuyến tính giữa $x$ và $x^2$.",
  ],
  "5.1": [
    ["**5.1 — Giao và hợp (xung khắc ≠ độc lập!)**\n• **Giao ($A \\cap B$):** cả $A$ **và** $B$ cùng xảy ra.\n• **Hợp ($A \\cup B$):** ít nhất một trong hai xảy ra ($A$ **hoặc** $B$).\n• Khi cộng $P(A) + P(B)$, phần giao $P(A \\cap B)$ bị **đếm hai lần** → phải **trừ bớt 1 lần**.", "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)"],
    "**Xung khắc (disjoint / mutually exclusive):**\n• Hai biến cố **không thể cùng xảy ra** ($A \\cap B = \\emptyset \\implies P(A \\cap B) = 0$).\n• Khi xung khắc, công thức cộng rút gọn thành $P(A \\cup B) = P(A) + P(B)$.",
    ["**Độc lập (independent):**\n• Biết $A$ xảy ra **không làm đổi** xác suất của $B$.\n• Mẹo kiểm tra nhanh: so sánh $P(A \\cap B)$ với tích $P(A)P(B)$.", "P(A\\cap B)=P(A)P(B)\\iff P(B\\mid A)=P(B)"],
    "**Bẫy kinh điển khi thi:**\n• Hai biến cố **xác suất dương** mà **xung khắc** thì **CHẮC CHẮN KHÔNG độc lập!**\n• Vì nếu $A$ đã xảy ra thì $B$ chắc chắn **không** thể xảy ra ($P(B \\mid A) = 0 \\ne P(B)$).",
    "**Python:**\n• `(A & B).mean()` trên mảng Boolean → ước lượng $P(A \\cap B)$.",
  ],
  "5.2": [
    ["**5.2 — Cây xác suất & rút mẫu**\n• **Quy tắc nhân:** đi dọc một nhánh trên cây xác suất thì **nhân** các xác suất lại với nhau.\n• Xác suất của giao $A \\cap B$ luôn bằng xác suất bước 1 nhân xác suất có điều kiện bước 2.", "P(A\\cap B)=P(A)P(B\\mid A)"],
    "**Rút không hoàn lại vs có hoàn lại:**\n• **Không hoàn lại:** lượt sau **thay đổi cả tử lẫn mẫu** vì tổng số phần tử giảm 1 và số phần tử còn lại của nhóm vừa rút cũng giảm 1.\n• **Có hoàn lại:** xác suất ở mọi lượt **giữ nguyên**, các lượt độc lập nhau.",
    ["**Lọc theo điều kiện $B$:**\n• Khi đề hỏi $P(A \\mid B)$, chỉ giữ lại **các nhánh thỏa $B$** rồi cộng chúng làm mẫu số.\n• Tử số là nhánh thỏa **cả $A$ và $B$**.", "P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}"],
    "**Python:**\n• `rng.choice(hop, 2, replace=False)` → mô phỏng rút 2 phần tử **không hoàn lại**.",
  ],
  "5.3": [
    ["**5.3 — Xác suất toàn phần & Bayes (suy ngược nguyên nhân)**\n• **Xác suất toàn phần:** chia trường hợp theo các nguyên nhân xung khắc phủ kín ($A_1, A_2, \\dots$) rồi **cộng các nhánh** cùng dẫn đến kết quả $F$.", "P(F)=\\sum_i P(A_i)P(F\\mid A_i)"],
    ["**Công thức Bayes:**\n• Biết kết quả $F$ **đã xảy ra**, hỏi khả năng nó đến từ nguyên nhân $A_k$ là bao nhiêu?\n• Lấy **đúng nhánh của $A_k$** chia cho **tổng tất cả các nhánh tạo ra $F$**.", "P(A_k\\mid F)=\\dfrac{P(A_k)P(F\\mid A_k)}{P(F)}"],
    "**Mẹo so sánh nhanh:**\n• Khi so sánh $P(A \\mid F)$ và $P(C \\mid F)$, hai phân số **cùng mẫu $P(F) > 0$** → chỉ cần so sánh **hai tử số** $P(A)P(F \\mid A)$ và $P(C)P(F \\mid C)$!\n• Khi bài có **tham số $d$**: giữ nguyên biểu thức theo $d$ rồi mới giải bất phương trình hoặc thay số.",
    "**Python:**\n• `w = p*q; w[0]/w.sum()` → tính $P(\\text{nguồn } 0 \\mid F)$.\n• Trên mảng Boolean: `M[T].mean()` → ước lượng $P(M \\mid T)$.",
  ],
});

Object.assign(window.XSTK_THEORY_VIZ, {
  "2.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlCond = activeIdx === 1 || activeIdx === 2;
      const hlCol = activeIdx === 4;
      const hlPool = activeIdx === 3;
      return `<svg class="fl-viz" viewBox="0 0 340 156" role="img" aria-label="Bảng 2x2 chọn mẫu số">
        <rect x="4" y="4" width="332" height="148" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="8" y1="34" x2="332" y2="34" stroke="var(--g)"/>
        <line x1="8" y1="74" x2="332" y2="74" stroke="var(--g)"/>
        <line x1="8" y1="114" x2="332" y2="114" stroke="var(--g)"/>
        <text x="48" y="23" class="vz-h">Nhóm</text>
        <text x="130" y="23" class="vz-h${hlCol ? ' vz-kw' : ''}">Được</text>
        <text x="210" y="23" class="vz-h">Không</text>
        <text x="290" y="23" class="vz-h">Tổng</text>
        ${hlCond ? `<rect x="86" y="38" width="244" height="32" rx="4" fill="rgba(226,183,20,.14)" stroke="var(--main)" stroke-width="1.6"/>` : ''}
        ${hlCol ? `<rect x="92" y="8" width="76" height="140" rx="5" fill="rgba(226,183,20,.12)" stroke="var(--main)" stroke-width="1.6"/>` : ''}
        <text x="48" y="59" class="vz-t">A</text><text x="130" y="59" class="vz-t${hlCond || hlCol ? ' vz-kw' : ''}">72</text><text x="210" y="59" class="vz-t">48</text><text x="290" y="59" class="vz-t${hlCond ? ' vz-kw' : ''}">120</text>
        <text x="48" y="99" class="vz-t">B</text><text x="130" y="99" class="vz-t">98</text><text x="210" y="99" class="vz-t">182</text><text x="290" y="99" class="vz-t">280</text>
        <text x="48" y="137" class="vz-h">Tổng</text><text x="130" y="137" class="vz-t${hlCol ? ' vz-kw' : ''}">170</text><text x="210" y="137" class="vz-t">230</text><text x="290" y="137" class="vz-t${hlPool ? ' vz-kw' : ''}">400</text>
      </svg>`;
    } },
  ],
  "2.2": [
    { steps: [0, 1, 2, 3, 4, 5], render: activeIdx => {
      const hlB = activeIdx === 2 || activeIdx === 3;
      const dotsA = [68, 70, 71, 72, 74], dotsB = [62, 64, 66, 80, 88];
      const toX = v => 30 + ((v - 58) / 34) * 286;
      const mk = (arr, y, col) => arr.map(v => `<circle cx="${toX(v).toFixed(1)}" cy="${y}" r="5.5" fill="${col}"/>`).join('');
      return `<svg class="fl-viz" viewBox="0 0 340 150" role="img" aria-label="Biểu đồ điểm so sánh độ phân tán">
        <rect x="4" y="4" width="332" height="142" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="24" y1="112" x2="320" y2="112" stroke="var(--g)"/>
        <text x="18" y="46" class="vz-tag vz-ok">A</text>
        <line x1="${toX(68)}" y1="42" x2="${toX(74)}" y2="42" stroke="var(--c2)" stroke-width="2" opacity=".45"/>
        ${mk(dotsA, 42, 'var(--c2)')}
        <text x="18" y="84" class="vz-tag${hlB ? ' vz-kw' : ''}">B</text>
        <line x1="${toX(62)}" y1="80" x2="${toX(88)}" y2="80" stroke="${hlB ? 'var(--main)' : 'var(--err)'}" stroke-width="2" opacity=".45"/>
        ${mk(dotsB, 80, hlB ? 'var(--main)' : 'var(--err)')}
        <text x="${toX(60)}" y="130" class="vz-tag" text-anchor="middle">60</text>
        <text x="${toX(70)}" y="130" class="vz-tag" text-anchor="middle">70</text>
        <text x="${toX(80)}" y="130" class="vz-tag" text-anchor="middle">80</text>
        <text x="${toX(90)}" y="130" class="vz-tag" text-anchor="middle">90</text>
        ${_fo(132, 8, 192, 22, 'right vz-ok', '$s^2(A)$ nhỏ → ổn định hơn')}
      </svg>`;
    } },
  ],
  "2.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlOut = activeIdx === 1 || activeIdx === 2;
      const toX = v => 20 + (v / 32) * 300;
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="Hàng rào ngoại lai Q3 + 1.5 IQR">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="20" y1="80" x2="320" y2="80" stroke="var(--g)" stroke-width="1.5"/>
        <line x1="${toX(4)}" y1="54" x2="${toX(5)}" y2="54" stroke="var(--c5)" stroke-width="2"/>
        <rect x="${toX(5)}" y="38" width="${toX(8) - toX(5)}" height="32" rx="3" fill="rgba(143,168,217,.22)" stroke="var(--c5)" stroke-width="1.6"/>
        <line x1="${toX(6.5)}" y1="38" x2="${toX(6.5)}" y2="70" stroke="var(--c2)" stroke-width="2.4"/>
        <line x1="${toX(8)}" y1="54" x2="${toX(9)}" y2="54" stroke="var(--c5)" stroke-width="2"/>
        <line x1="${toX(12.5)}" y1="26" x2="${toX(12.5)}" y2="84" stroke="${hlOut ? 'var(--main)' : 'var(--mut)'}" stroke-width="1.8" stroke-dasharray="4 3"/>
        <circle cx="${toX(30)}" cy="54" r="6" fill="${hlOut ? 'var(--err)' : 'var(--mut)'}"/>
        <text x="${toX(6.5)}" y="102" class="vz-tag vz-ok" text-anchor="middle">Med</text>
        ${_fo(48, 8, 180, 20, hlOut ? 'vz-kw' : '', '$U = Q_3 + 1{,}5\\,\\mathrm{IQR}$')}
        <text x="326" y="102" class="vz-tag vz-err" text-anchor="end">30 (ngoại lai)</text>
      </svg>`;
    } },
  ],
  "3.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlCut = activeIdx === 0 || activeIdx === 1 || activeIdx === 4;
      return `<svg class="fl-viz" viewBox="0 0 340 148" role="img" aria-label="So sánh trục cắt và trục từ 0">
        <rect x="4" y="4" width="332" height="140" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="170" y1="14" x2="170" y2="134" stroke="var(--g)" stroke-dasharray="3 3"/>
        <text x="86" y="24" class="vz-tag${hlCut ? ' vz-err' : ''}" text-anchor="middle">Cắt trục (h = 97)</text>
        <line x1="28" y1="118" x2="146" y2="118" stroke="var(--g)"/>
        <rect x="48" y="100" width="28" height="18" fill="var(--err)" opacity=".75"/>
        <rect x="96" y="28" width="28" height="90" fill="var(--err)"/>
        <text x="62" y="132" class="vz-tag" text-anchor="middle">98</text>
        <text x="110" y="132" class="vz-tag" text-anchor="middle">102</text>
        <text x="256" y="24" class="vz-tag vz-ok" text-anchor="middle">Gốc từ 0 (đúng)</text>
        <line x1="196" y1="118" x2="314" y2="118" stroke="var(--g)"/>
        <rect x="216" y="40" width="28" height="78" fill="var(--c2)" opacity=".8"/>
        <rect x="264" y="36" width="28" height="82" fill="var(--c2)"/>
        <text x="230" y="132" class="vz-tag" text-anchor="middle">98</text>
        <text x="278" y="132" class="vz-tag" text-anchor="middle">102</text>
      </svg>`;
    } },
  ],
  "3.2": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlMean = activeIdx === 1 || activeIdx === 2;
      return `<svg class="fl-viz" viewBox="0 0 340 150" role="img" aria-label="Biểu đồ phân tán mã hóa nhóm">
        <rect x="4" y="4" width="332" height="142" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="36" y1="122" x2="318" y2="122" stroke="var(--g)"/>
        <line x1="36" y1="18" x2="36" y2="122" stroke="var(--g)"/>
        <circle cx="76" cy="100" r="5" fill="var(--c5)"/><circle cx="96" cy="92" r="5" fill="var(--c5)"/>
        <rect x="148" y="80" width="9" height="9" fill="var(--c2)"/><rect x="172" y="68" width="9" height="9" fill="var(--c2)"/>
        <polygon points="244,44 250,55 238,55" fill="var(--main)"/><polygon points="278,28 284,39 272,39" fill="var(--main)"/>
        ${hlMean ? `<circle cx="86" cy="96" r="8" fill="none" stroke="var(--main)" stroke-width="1.8"/><rect x="155" y="70" width="16" height="16" fill="none" stroke="var(--main)" stroke-width="1.8"/><circle cx="261" cy="42" r="9" fill="none" stroke="var(--main)" stroke-width="1.8"/>` : ''}
        <text x="176" y="138" class="vz-tag" text-anchor="middle">Chiều dài cánh (mm)</text>
        <text x="312" y="26" class="vz-tag" text-anchor="end">○ A  □ B  △ C</text>
      </svg>`;
    } },
  ],
  "3.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlSim = activeIdx === 2;
      return `<svg class="fl-viz" viewBox="0 0 340 148" role="img" aria-label="Nghịch lý Simpson so sánh trong nhóm và gộp">
        <rect x="4" y="4" width="332" height="140" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="210" y1="16" x2="210" y2="132" stroke="var(--g)" stroke-dasharray="3 3"/>
        <text x="110" y="22" class="vz-tag" text-anchor="middle">Trong từng nhóm (B &gt; A)</text>
        <rect x="42" y="44" width="22" height="72" fill="var(--c5)"/><rect x="68" y="38" width="22" height="78" fill="var(--c3)"/>
        <rect x="122" y="102" width="22" height="14" fill="var(--c5)"/><rect x="148" y="92" width="22" height="24" fill="var(--c3)"/>
        <text x="66" y="130" class="vz-tag" text-anchor="middle">Dễ</text><text x="146" y="130" class="vz-tag" text-anchor="middle">Khó</text>
        <text x="274" y="22" class="vz-tag${hlSim ? ' vz-kw' : ''}" text-anchor="middle">Khi gộp (A &gt; B!)</text>
        <rect x="236" y="54" width="28" height="62" fill="${hlSim ? 'var(--main)' : 'var(--c5)'}"/>
        <rect x="278" y="76" width="28" height="40" fill="var(--c3)"/>
        <text x="250" y="130" class="vz-tag" text-anchor="middle">A</text><text x="292" y="130" class="vz-tag" text-anchor="middle">B</text>
      </svg>`;
    } },
  ],
  "4.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlRes = activeIdx === 2;
      const pts = [[54, 112], [112, 92], [170, 56], [228, 76], [286, 36]];
      const lineY = x => 74.4 - (42 / 145) * (x - 170);
      const res = pts.map(([x, y]) => {
        const ly = lineY(x);
        return (hlRes ? `<line x1="${x}" y1="${y}" x2="${x}" y2="${ly.toFixed(1)}" stroke="var(--err)" stroke-width="2.2"/>` : '') +
          `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--c5)"/>`;
      }).join('');
      return `<svg class="fl-viz" viewBox="0 0 340 152" role="img" aria-label="Đường hồi quy OLS và phần dư">
        <rect x="4" y="4" width="332" height="144" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="34" y1="122" x2="314" y2="122" stroke="var(--g)"/>
        <line x1="34" y1="18" x2="34" y2="122" stroke="var(--g)"/>
        <line x1="44" y1="${lineY(44).toFixed(1)}" x2="298" y2="${lineY(298).toFixed(1)}" stroke="var(--main)" stroke-width="2"/>
        ${res}
        <circle cx="170" cy="74.4" r="4" fill="var(--card)" stroke="var(--main)" stroke-width="1.8"/>
        ${_fo(16, 125, 308, 22, hlRes ? 'vz-err' : '', hlRes ? '$e_i = y_i - \\hat{y}_i$ (đoạn đỏ thẳng đứng)' : '$\\hat{y} = a + bx$ đi qua $(\\bar{x},\\, \\bar{y})$')}
      </svg>`;
    } },
  ],
  "4.2": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlInt = activeIdx === 3;
      return `<svg class="fl-viz" viewBox="0 0 340 148" role="img" aria-label="Hai đường hồi quy theo biến chỉ báo D">
        <rect x="4" y="4" width="332" height="140" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="34" y1="124" x2="314" y2="124" stroke="var(--g)"/>
        <line x1="34" y1="18" x2="34" y2="124" stroke="var(--g)"/>
        <line x1="50" y1="92" x2="290" y2="30" stroke="var(--main)" stroke-width="2"/>
        <line x1="50" y1="112" x2="290" y2="${hlInt ? '86' : '50'}" stroke="var(--c2)" stroke-width="2"/>
        ${hlInt
          ? `<line x1="50" y1="92" x2="50" y2="112" stroke="var(--err)" stroke-width="1.6" stroke-dasharray="3 2"/><text x="58" y="106" class="vz-tag vz-err">c</text>`
          : `<line x1="120" y1="74" x2="120" y2="94" stroke="var(--err)" stroke-width="1.6" stroke-dasharray="3 2"/><text x="128" y="88" class="vz-tag vz-err">c</text>`}
        <text x="296" y="34" class="vz-tag vz-kw">D=1</text>
        <text x="296" y="${hlInt ? '90' : '54'}" class="vz-tag vz-ok">D=0</text>
        <text x="174" y="138" class="vz-tag" text-anchor="middle">${hlInt ? 'Thêm D·x → hai độ dốc khác nhau' : 'Mô hình song song: cùng độ dốc b'}</text>
      </svg>`;
    } },
  ],
  "4.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlHalf = activeIdx === 3;
      const pts = [[-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4]];
      const toX = x => 170 + x * 52, toY = y => 112 - y * 20;
      const dots = pts.map(([x, y]) => {
        const hi = !hlHalf || x >= 0;
        return `<circle cx="${toX(x)}" cy="${toY(y)}" r="5" fill="${hi ? 'var(--main)' : 'var(--sub)'}"/>`;
      }).join('');
      return `<svg class="fl-viz" viewBox="0 0 340 144" role="img" aria-label="Quan hệ chữ U có tương quan r bằng 0">
        <rect x="4" y="4" width="332" height="136" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="40" y1="112" x2="300" y2="112" stroke="var(--g)"/>
        <line x1="170" y1="18" x2="170" y2="118" stroke="var(--g)" stroke-dasharray="3 3"/>
        <line x1="50" y1="${toY(2)}" x2="290" y2="${toY(2)}" stroke="var(--c5)" stroke-width="1.5" stroke-dasharray="4 3"/>
        ${dots}
        <text x="170" y="132" class="vz-tag vz-kw" text-anchor="middle">${hlHalf ? 'Chỉ giữ x ≥ 0 → r > 0 rõ rệt' : 'Toàn mẫu chữ U → r = 0 (nhưng vẫn phụ thuộc!)'}</text>
      </svg>`;
    } },
  ],
  "5.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlDisj = activeIdx === 1 || activeIdx === 3;
      return `<svg class="fl-viz" viewBox="0 0 340 146" role="img" aria-label="Biểu đồ Venn giao và hợp">
        <rect x="4" y="4" width="332" height="138" rx="8" fill="var(--card)" stroke="var(--g)"/>
        ${hlDisj
          ? `<circle cx="110" cy="70" r="42" fill="rgba(143,168,217,.22)" stroke="var(--c5)" stroke-width="2"/>
             <circle cx="230" cy="70" r="42" fill="rgba(226,183,20,.2)" stroke="var(--main)" stroke-width="2"/>
             <text x="110" y="74" class="vz-t">A</text><text x="230" y="74" class="vz-t">B</text>
             <text x="170" y="130" class="vz-tag vz-kw" text-anchor="middle">Xung khắc: P(A∩B) = 0 → không độc lập</text>`
          : `<circle cx="142" cy="70" r="44" fill="rgba(143,168,217,.22)" stroke="var(--c5)" stroke-width="2"/>
             <circle cx="198" cy="70" r="44" fill="rgba(226,183,20,.2)" stroke="var(--main)" stroke-width="2"/>
             <text x="122" y="74" class="vz-t">A</text><text x="218" y="74" class="vz-t">B</text>
             <text x="170" y="74" class="vz-tag vz-kw" text-anchor="middle">A∩B</text>
             <text x="170" y="130" class="vz-tag" text-anchor="middle">P(A∪B) = P(A) + P(B) − P(A∩B)</text>`}
      </svg>`;
    } },
  ],
  "5.2": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlRep = activeIdx === 2;
      const hlNoRep = !hlRep;
      return `<svg class="fl-viz" viewBox="0 0 340 148" role="img" aria-label="Cây xác suất hai lượt rút">
        <rect x="4" y="4" width="332" height="140" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <circle cx="38" cy="74" r="5" fill="var(--main)"/>
        <line x1="43" y1="74" x2="140" y2="40" stroke="var(--c2)" stroke-width="1.8"/>
        <line x1="43" y1="74" x2="140" y2="108" stroke="var(--mut)" stroke-width="1.8"/>
        <text x="86" y="48" class="vz-tag vz-ok" text-anchor="middle">Trắng 6/15</text>
        <text x="86" y="106" class="vz-tag" text-anchor="middle">Đen 9/15</text>
        <line x1="140" y1="40" x2="262" y2="24" stroke="${activeIdx === 1 ? 'var(--main)' : 'var(--c2)'}" stroke-width="1.8"/>
        <line x1="140" y1="40" x2="262" y2="56" stroke="var(--mut)" stroke-width="1.4"/>
        <line x1="140" y1="108" x2="262" y2="92" stroke="var(--c2)" stroke-width="1.4"/>
        <line x1="140" y1="108" x2="262" y2="124" stroke="var(--mut)" stroke-width="1.4"/>
        <text x="270" y="28" class="vz-tag${activeIdx === 1 || hlRep ? ' vz-kw' : ''}">${hlNoRep ? 'T: 5/14' : 'T: 6/15'}</text>
        <text x="270" y="60" class="vz-tag">${hlNoRep ? 'Đ: 9/14' : 'Đ: 9/15'}</text>
        <text x="270" y="96" class="vz-tag">${hlNoRep ? 'T: 6/14' : 'T: 6/15'}</text>
        <text x="270" y="128" class="vz-tag">${hlNoRep ? 'Đ: 8/14' : 'Đ: 9/15'}</text>
      </svg>`;
    } },
  ],
  "5.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlRev = activeIdx === 1 || activeIdx === 2;
      return `<svg class="fl-viz" viewBox="0 0 340 164" role="img" aria-label="Sơ đồ suy ngược Bayes">
        <rect x="4" y="4" width="332" height="156" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <rect x="20" y="18" width="76" height="26" rx="5" fill="var(--tint)" stroke="${hlRev ? 'var(--main)' : 'var(--c5)'}"/>
        <rect x="20" y="52" width="76" height="26" rx="5" fill="var(--tint)" stroke="var(--g)"/>
        <rect x="20" y="86" width="76" height="26" rx="5" fill="var(--tint)" stroke="var(--g)"/>
        <text x="58" y="35" class="vz-t">A</text><text x="58" y="69" class="vz-t">B</text><text x="58" y="103" class="vz-t">C</text>
        <line x1="96" y1="31" x2="220" y2="65" stroke="${hlRev ? 'var(--main)' : 'var(--mut)'}" stroke-width="2"/>
        <line x1="96" y1="65" x2="220" y2="65" stroke="var(--mut)" stroke-width="1.5"/>
        <line x1="96" y1="99" x2="220" y2="65" stroke="var(--mut)" stroke-width="1.5"/>
        <rect x="220" y="41" width="96" height="48" rx="7" fill="rgba(226,183,20,.14)" stroke="var(--main)" stroke-width="1.8"/>
        <text x="268" y="63" class="vz-t vz-kw">F (lỗi)</text>
        <text x="268" y="79" class="vz-tag" text-anchor="middle">mẫu số P(F)</text>
        ${_fo(8, 120, 324, 36, hlRev ? 'vz-kw' : '', '$P(A\\mid F) = \\dfrac{P(A\\cap F)}{P(A\\cap F)+P(B\\cap F)+P(C\\cap F)}$')}
      </svg>`;
    } },
  ],
});

/* ==================== CHẶNG 2–3: TUẦN 6–10 ==================== */
Object.assign(window.XSTK_THEORY, {
  "6.1": [
    ["**6.1 — Hàm phân phối tích lũy $F(k)$ (cộng dồn từ trái sang phải)**\n• **Hàm khối xác suất (PMF):** $P(X = k)$ — xác suất rơi **đúng bằng** $k$.\n• **Hàm tích lũy (CDF):** $F_X(k) = P(X \\le k)$ — cộng dồn mọi xác suất **từ nhỏ nhất đến $k$**.\n• Tổng tất cả xác suất trên toàn miền giá trị **luôn bằng $1$**.", "F_X(k)=P(X\\le k)=\\sum_{j\\le k}P(X=j)"],
    ["**Khôi phục PMF từ bảng CDF:**\n• Lấy $F$ tại $k$ **trừ** $F$ ở mốc ngay trước nó (bước nhảy của $F$ chính là xác suất tại $k$).", "P(X=k)=F_X(k)-F_X(k-1)"],
    ["**Xác suất có điều kiện trên biến rời rạc:**\n• Cắt bỏ phần không thỏa điều kiện, rồi **chia cho xác suất phần còn lại** để tổng quay về $1$.", "P(X=k\\mid X\\le m)=\\dfrac{P(X=k)}{P(X\\le m)}"],
    "**Python:**\n• `sum(max(i,j)<=3 for ...) / 36` hoặc `np.mean(np.maximum(a, b) == 6)` → đếm tỷ lệ cặp thỏa mãn khi gieo 2 xúc xắc.",
  ],
  "6.2": [
    ["**6.2 — 1. Nhị thức $\\mathrm{Binomial}(n, p)$**\n• **Bản chất:** Lặp lại **$n$ lần độc lập**, mỗi lần chỉ có 2 kết quả (*thành công / thất bại*), xác suất thành công **luôn giữ nguyên $p$**.\n• **Ví dụ:** Tung đồng xu 10 lần, đếm số lần ngửa. Hoặc rút bóng **có hoàn lại** (rút ra xem màu rồi bỏ lại).", "P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}"],
    ["**2. Siêu bội $\\mathrm{Hypergeom}(N, K, n)$**\n• **Bản chất:** Rút **$n$ phần tử KHÔNG hoàn lại** từ một lô có tổng **$N$ phần tử** (trong đó có **$K$ phần tử đặc biệt / lỗi**). Vì không bỏ lại, xác suất **thay đổi sau mỗi lần rút**.\n• **Ví dụ:** Hộp có $N = 10$ bóng (có $K = 3$ bóng đỏ). Bốc cùng lúc $n = 4$ bóng, tính xác suất được đúng $k = 2$ bóng đỏ.", "P(X=k)=\\dfrac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}"],
    ["**3. Poisson — $\\mathrm{Poisson}(\\lambda)$**\n• **Bản chất:** Không có \"số lần thử $n$\", mà **đếm số sự kiện rơi ngẫu nhiên trong 1 khoảng thời gian hoặc không gian** (cuộc gọi đến, lỗi in trên 1 trang, xe qua trạm).\n• **Ví dụ:** Trung bình 1 giờ có $\\lambda = 3$ khách vào quán. Hỏi xác suất giờ tới có đúng $k = 2$ khách?", "P(X=k)=e^{-\\lambda}\\dfrac{\\lambda^k}{k!}"],
    "**Mẹo phân biệt nhanh khi làm bài:**\n• *\"n lần độc lập\"*, *\"có hoàn lại\"*, xác suất $p$ không đổi → **Nhị thức**.\n• *\"lô $N$ sản phẩm có $K$ lỗi\"*, rút $n$ cái **không hoàn lại** → **Siêu bội**.\n• *\"trung bình $\\lambda$ lần / phút (giờ, mét, trang…)\"* → **Poisson**.\n\n**Python:**\n• `hypergeom.pmf(k, N, K, n)` → xác suất rút được đúng $k$ phần tử đặc biệt (lô $N$, có $K$ đặc biệt, rút $n$ không hoàn lại).",
  ],
  "6.3": [
    ["**6.3 — Xác suất có điều kiện với Poisson**\n• Khi đã biết thêm thông tin (vd: $X \\ge 1$ hoặc $X \\ge 2$), **không dùng thẳng PMF gốc**.\n• Phải **chuẩn hóa lại**: chia tử số cho xác suất biến cố điều kiện.", "P(X=2\\mid X\\ge m)=\\dfrac{P(X=2)}{P(X\\ge m)}"],
    "**Quy luật rất trực quan:**\n• Điều kiện **càng chặt** (mẫu số $P(X \\ge m)$ càng nhỏ) → xác suất có điều kiện của cùng sự kiện **càng lớn**.\n• Khi thi không máy tính: **giữ nguyên dạng phân số chứa $e^{-\\lambda}$** khi phù hợp.",
    "**Python:**\n• `poisson.sf(1, 2)` → tính $P(X > 1) = P(X \\ge 2)$ (lưu ý `sf(k)` là dấu `>`, **không** có dấu `=`).\n• `poisson.pmf(2, 3)/(1 - poisson.cdf(1, 3))` → tính $P(X = 2 \\mid X \\ge 2)$.",
  ],
  "7.1": [
    ["**7.1 — Biến liên tục: Hàm mật độ $f(x)$**\n• Khác rời rạc (đếm bằng cột, dấu $\\sum$): biến liên tục là đại lượng **đo được** (thời gian, chiều cao, cân nặng), tính bằng **diện tích dưới đường cong** (tích phân $\\int$).\n• **Bẫy cực hay thi:** xác suất tại **1 điểm lẻ duy nhất luôn bằng 0**: $P(X = x_0) = 0$ dù $f(x_0) > 0$ (nên có dấu `=` hay không đều như nhau).", "\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1"],
    ["**Hàm tích lũy $F(x) = P(X \\le x)$ & xác suất trên đoạn:**\n• Nhớ viết đủ **3 nhánh**: bằng $0$ bên trái miền, công thức tích phân ở giữa, bằng $1$ bên phải miền.\n• *Quy trình thi:* thấy hằng số $c$ → cho $\\int f(x)\\,dx = 1$; hỏi xác suất đoạn $[a, b]$ → lấy $F(b) - F(a)$.", "F(x)=\\int_{-\\infty}^{x}f(t)\\,dt,\\quad P(a<X\\le b)=F(b)-F(a)"],
    ["**Kỳ vọng, phương sai và trung vị:**\n• **Kỳ vọng $E(X)$** = điểm cân bằng (trung bình nếu lặp rất nhiều lần).\n• **Phương sai $\\mathrm{Var}(X)$** = mức độ dao động/rủi ro quanh $E(X)$ ($\\mathrm{SD} = \\sqrt{\\mathrm{Var}}$).\n• **Trung vị $m$** là mốc chia đôi diện tích: **$F(m) = 1/2$** (nhớ lọc nghiệm nằm trong miền $[a, b]$).", "E(X)=\\int x f(x)\\,dx,\\quad \\mathrm{Var}(X)=E(X^2)-[E(X)]^2"],
    "**Ví dụ nhanh (chờ xe buýt):** $f(x) = c(2-x)$ trên $[0, 2]$ → giải $\\int_0^2 c(2-x)\\,dx = 2c = 1 \\Rightarrow c = 1/2$, $F(x) = x - x^2/4$.\n\n**Python:**\n• `F(1) - F(0.5)` → tính $P(0{,}5 < X \\le 1)$.\n• `np.mean(X**2)` → ước lượng $E(X^2)$.",
  ],
  "7.2": [
    ["**7.2 — Phân phối đều $\\mathrm{U}(a, b)$**\n• Mọi giá trị trong đoạn $[a, b]$ có khả năng **ngang nhau** (mật độ phẳng lì $\\dfrac{1}{b - a}$) → xác suất chỉ là **tỷ lệ độ dài đoạn**.\n• *Ví dụ:* Xe buýt 10 phút/chuyến → chờ từ 2 đến 5 phút có xác suất $(5-2)/(10-0) = 0{,}3$.", "P(c\\le X\\le d)=\\dfrac{d-c}{b-a}"],
    ["**Phân phối chuẩn $\\mathrm{N}(\\mu, \\sigma^2)$ — đưa về chuẩn tắc $Z$:**\n• Hình chuông đối xứng quanh $\\mu$; đổi $X$ sang số độ lệch chuẩn cách $\\mu$ rồi tra bảng $\\Phi(z) = P(Z \\le z)$.\n• **Các mốc tra bảng hay dùng:** $\\Phi(0)=0{,}5$ · $\\Phi(1)=0{,}8413$ · $\\Phi(1{,}645)=0{,}95$ · $\\Phi(1{,}96)=0{,}975$ · $\\Phi(2)=0{,}9772$ · $\\Phi(2{,}576)=0{,}995$ · $\\Phi(3)=0{,}9987$.", "Z=\\dfrac{X-\\mu}{\\sigma},\\quad P(X\\le x)=\\Phi\\!\\left(\\dfrac{x-\\mu}{\\sigma}\\right)"],
    ["**Đoạn và đuôi phải (đối xứng âm $\\Phi(-z) = 1 - \\Phi(z)$):**\n• Đuôi trái: $\\Phi(z)$ · Đuôi phải: $1 - \\Phi(z)$ · Đoạn giữa: $\\Phi(z_b) - \\Phi(z_a)$.", "P(a\\le X\\le b)=\\Phi(z_b)-\\Phi(z_a),\\quad P(X>x)=1-\\Phi(z)"],
    "**Mẹo nhớ nhanh Kỳ vọng & Phương sai (khỏi học vẹt):**\n• **Nhị thức** $\\mathrm{Bin}(n,p)$: $E = np$, $\\mathrm{Var} = np(1-p)$.\n• **Poisson**($\\lambda$): $E = \\mathrm{Var} = \\lambda$ (bằng nhau!).\n• **Đều** $\\mathrm{U}(a,b)$: $E = (a+b)/2$, $\\mathrm{Var} = (b-a)^2/12$.\n• **Chuẩn** $\\mathrm{N}(\\mu,\\sigma^2)$: đọc thẳng trong ngoặc ($E=\\mu$, $\\mathrm{Var}=\\sigma^2$).\n\n**Python:** `norm.cdf(x, loc=μ, scale=σ)` (đuôi trái), `norm.sf(x, loc=μ, scale=σ)` (đuôi phải), `norm.ppf(0.975)` → `1.96`.",
  ],
  "7.3": [
    ["**7.3 — Trung bình mẫu $M_n$ ($n$ phép đo độc lập)**\n• Kỳ vọng **giữ nguyên $\\mu$** · Phương sai **chia $n$** → sai số chuẩn $\\mathrm{SE} = \\dfrac{\\sigma}{\\sqrt{n}}$ (muốn giảm SE một nửa phải tăng $n$ lên **4 lần**).", "E(M_n)=\\mu,\\quad \\mathrm{Var}(M_n)=\\dfrac{\\sigma^2}{n}"],
    ["**Bất đẳng thức Chebyshev & Luật số lớn (LLN):**\n• **Luật số lớn:** *1 lần thử thì hên xui (tung 4 lần dễ ra 75% ngửa), nhưng **nhiều lần thử** ($n$ lớn) thì trung bình $M_n$ sẽ bám sát $\\mu$ (tung 10.000 lần $\\approx$ 50% ngửa).*\n• Chebyshev cho **cận trên bảo thủ** khi không biết dạng phân phối: $n$ ở mẫu càng lớn, xác suất lệch xa $\\mu$ càng tụt về $0$.", "P(|M_n-\\mu|\\ge h)\\le \\dfrac{\\sigma^2}{n h^2}"],
    ["**Định lý giới hạn trung tâm (CLT):**\n• Dù dữ liệu gốc **méo mó** cỡ nào (vd: xúc xắc phẳng lì), miễn lấy trung bình của **$n$ lần đủ lớn**, phân phối của $M_n$ luôn biến thành **hình chuông chuẩn** $\\mathrm{N}(\\mu, \\sigma^2/n)$.\n• *Khác 7.2 duy nhất 1 chỗ:* mẫu số chia cho **$\\sigma / \\sqrt{n}$**, không phải $\\sigma$!", "P(M_n\\le c)\\approx \\Phi\\!\\left(\\dfrac{c-\\mu}{\\sigma/\\sqrt n}\\right)"],
    "**Phân biệt 1 giây:**\n• **Luật số lớn (LLN):** $M_n$ **chạy về đâu?** → Chạy sát về $\\mu$.\n• **CLT:** quanh $\\mu$, $M_n$ **có hình dạng gì?** → **Hình chuông chuẩn** (để tra bảng $\\Phi(z)$).\n\n**Python:** `min(1, v/(n*h**2))` → cận trên Chebyshev (không vượt quá $1$).",
  ],
  "8.1": [
    "**8.1 — Ôn tập bảng tần số & xác suất thực nghiệm**\n• Cỡ mẫu: **$n = \\sum f_i$** · Trung bình: **$\\bar x = \\dfrac{\\sum x_i f_i}{n}$**.\n• **Trung vị:** trải đủ $n$ quan sát theo thứ tự tăng dần rồi lấy số đứng giữa (không lấy trung bình các nhãn giá trị!).",
    ["**Xác suất có điều kiện:**\n• Luôn lọc đúng tập điều kiện làm **mẫu số**.", "P(X\\ge k\\mid \\text{điều kiện})=\\dfrac{n(X\\ge k\\text{ và điều kiện})}{n(\\text{điều kiện})}"],
    "**Bẫy hay gặp:**\n• Các giá trị có tần số $f_i$ khác nhau **không đồng xác suất** khi rút đều từng quan sát.\n• Rút 2 phần tử **không hoàn lại** → dùng **siêu bội**, không dùng nhị thức.\n• Dự báo giai đoạn sau từ tần suất cũ đòi hỏi **điều kiện vận hành tương tự**.",
    "**Python:**\n• `np.mean(x == 1)` → tỷ lệ quan sát bằng 1.\n• `f[2:].sum()/f.sum()` → tỷ lệ từ mốc 2 trở lên trên bảng tần số.",
  ],
  "8.2": [
    "**8.2 — Mẹo tính nhanh Bayes (khỏi nhầm mẫu số!)**\n• Giả sử có **$N = 100$** (hoặc $10.000$) đối tượng.\n• Tách thành 2 nhóm trạng thái thật ($A$ và $A^c$), rồi đếm số ca có dấu hiệu $E$ ở **từng nhóm**.",
    ["**Định lý Bayes (PPV — giá trị tiên đoán dương):**\n• Lấy nhánh **vừa $A$ vừa $E$** chia cho **tổng mọi nhánh tạo ra $E$**.", "P(A\\mid E)=\\dfrac{P(A)\\,P(E\\mid A)}{P(A)\\,P(E\\mid A)+P(A^c)\\,P(E\\mid A^c)}"],
    ["**Đừng nhầm chiều ngược lại:**\n• $P(A^c \\mid E) = 1 - P(A \\mid E)$ **khác hẳn** $P(E \\mid A^c)$ (dương tính giả).\n• **Hiệu ứng tỷ lệ nền (base rate):** khi nhóm $A$ hiếm mà nhóm $A^c$ đông và hay báo nhầm $E$, thấy dấu hiệu $E$ vẫn **chưa đủ kết luận chắc chắn là $A$**!", "P(A^c\\mid E)=1-P(A\\mid E)"],
    "**Python:**\n• `loi[~tin].mean()` trên mảng Boolean → ước lượng $P(\\text{lỗi}\\mid \\text{không nhận tin})$.\n• Theo công thức: `a = p*s; b = (1-p)*f; a/(a+b)`.",
  ],
  "8.3": [
    ["**8.3 — Lãi lỗ kỳ vọng 1 máy & tổng $n$ máy**\n• Lập bảng phân phối lợi nhuận 1 máy $X$ (**ghi số âm cho khoản lỗ**).", "E(X)=\\sum x_i p_i,\\quad \\mathrm{Var}(X)=E(X^2)-[E(X)]^2"],
    ["**Tổng $n$ máy độc lập $S = X_1 + \\dots + X_n$:**\n• Kỳ vọng và phương sai **nhân $n$**, còn độ lệch chuẩn $\\mathrm{SD}$ chỉ **nhân $\\sqrt{n}$**!\n• Tính qua $n$ máy hay qua số máy hỏng $K \\sim \\mathrm{Binomial}(n, p)$ đều cho cùng kết quả; khi $n$ lớn có thể dùng CLT.", "E(S)=nE(X),\\quad \\mathrm{Var}(S)=n\\,\\mathrm{Var}(X),\\quad \\mathrm{SD}(S)=\\sqrt{n}\\,\\mathrm{SD}(X)"],
    "**Bẫy độc lập:**\n• Nếu các máy hỏng theo cụm (**mất độc lập**), bước **cộng phương sai sai ngay** — còn kỳ vọng $E(S) = nE(X)$ **vẫn đúng**.",
    "**Python:**\n• `k = rng.binomial(100, 0.2, 10000); np.mean(100 - 3*k < 0)` → mô phỏng xác suất lỗ cả đợt 100 máy.",
  ],
  "9.1": [
    ["**9.1 — Khoảng tin cậy (CI) cho trung bình $\\mu$ (chưa biết $\\sigma$)**\n• Vì phải dùng $s$ thay $\\sigma$, ta dùng phân phối **Student $t$** với bậc tự do **$\\mathrm{df} = n - 1$**.", "s^2=\\dfrac{\\sum (x_i-\\bar x)^2}{n-1}"],
    ["**Công thức CI $(1 - \\alpha)$ đối xứng quanh $\\bar x$:**\n• Tâm khoảng $= \\dfrac{L + U}{2}$ · Biên sai số $\\mathrm{ME} = \\dfrac{U - L}{2}$.", "\\bar x \\pm t_{\\alpha/2,\\,n-1}\\cdot \\dfrac{s}{\\sqrt n}"],
    "**Hai điểm hay bị hỏi:**\n• **Đổi đơn vị** nhân $c > 0$: $\\bar x, \\mathrm{SD}, L, U$ nhân $c$; phương sai $s^2$ nhân $c^2$.\n• CI nói về **trung bình tổng thể $\\mu$**, **KHÔNG** phải khoảng chứa 95% cá thể hay quan sát mới!",
    "**Python:**\n• `t.ppf(0.975, n-1)` → mốc dương $t^*$ cho khoảng 95% hai phía.\n• `x.std(ddof=1)/np.sqrt(x.size)` → sai số chuẩn $\\mathrm{SE}$.",
  ],
  "9.2": [
    ["**9.2 — Khoảng tin cậy cho tỷ lệ $p$**\n• **Điều kiện xấp xỉ chuẩn:** cả số thành công lẫn thất bại đều **$\\ge 10$**.", "n\\hat p\\ge 10,\\quad n(1-\\hat p)\\ge 10"],
    ["**Công thức CI xấp xỉ chuẩn (dùng $z_{\\alpha/2}$):**", "\\hat p \\pm z_{\\alpha/2}\\sqrt{\\dfrac{\\hat p(1-\\hat p)}{n}}"],
    ["**Tính chất đối xứng bù:**\n• Nếu đã biết $\\mathrm{CI}(p) = [L, U]$ thì đảo lại lấy phần bù ngay.\n• **Lưu ý:** mẫu tự nguyện (không ngẫu nhiên) thì biên sai số **không** khắc phục được sai lệch tự chọn.", "\\mathrm{CI}(1-p)=[1-U,\\; 1-L]"],
    "**Python:**\n• `np.sqrt(p*(1-p)/n)` → sai số chuẩn $\\mathrm{SE}$.\n• `np.ceil(...)` → làm tròn lên cỡ mẫu tối thiểu $n \\ge \\left(\\dfrac{z_{\\alpha/2}}{\\mathrm{ME}}\\right)^2 p^*(1-p^*)$.",
  ],
  "9.3": [
    ["**9.3 — Độ rộng CI & ý nghĩa mức tin cậy**\n• **Biên sai số** $\\mathrm{ME} = z^* \\cdot \\mathrm{SE}$ (độ rộng $= 2\\cdot \\mathrm{ME}$).\n• Vì $\\mathrm{SE} \\propto \\dfrac{1}{\\sqrt{n}}$: **tăng $n$ gấp 4** → khoảng **hẹp còn một nửa**; muốn **giảm $\\mathrm{ME}$ còn $1/3$** → phải **tăng $n$ gấp 9**!", "\\mathrm{ME}=z^*\\cdot \\mathrm{SE},\\quad \\mathrm{SE}\\propto \\dfrac{1}{\\sqrt{n}}"],
    "**Đánh đổi mức tin cậy vs độ rộng:**\n• Tăng mức tin cậy ($95\\% \\to 99\\%$) làm $z^*$ lớn hơn → **khoảng rộng ra** (chắc hơn nhưng kém sắc nét hơn).\n• **Ý nghĩa đúng của 95%:** tỷ lệ dài hạn các khoảng **chứa tham số thật $\\mu$ (hoặc $p$)** khi lặp lại quy trình lấy mẫu rất nhiều lần.",
    "**Python:**\n• `cover.mean()` → tỷ lệ bao phủ thực nghiệm trên mảng Boolean.\n• `z*np.sqrt(p*(1-p)/n)` → biên sai số $\\mathrm{ME}$ (độ rộng là `2*ME`).",
  ],
  "10.1": [
    ["**10.1 — Ý tưởng Bootstrap (tự rút lại từ chính mẫu gốc)**\n• Rút **$n$ phần tử CÓ hoàn lại** từ $n$ vị trí của mẫu gốc (mỗi vị trí có xác suất $1/n$ ở mỗi lượt).\n• Số dãy có thứ tự rút ra được là **$n^n$** (hai vị trí trùng giá trị vẫn **đếm riêng**).", "N_{\\text{dãy}}=n^n"],
    "**Tính chất cốt lõi & giới hạn:**\n• Kỳ vọng của trung bình bootstrap **bằng đúng trung bình mẫu gốc** (nếu rút không hoàn lại thì mẫu nào cũng y hệt mẫu gốc!).\n• Tăng số lần lặp $B$ chỉ **giảm nhiễu mô phỏng**, **KHÔNG** tăng cỡ mẫu gốc hay sửa sai lệch chọn mẫu.",
    "**Python:**\n• `rng.choice(x, n, replace=True)` → tạo 1 mẫu bootstrap.\n• `r.mean(axis=1)` → tính trung bình từng hàng (mỗi hàng 1 mẫu bootstrap).",
  ],
  "10.2": [
    ["**10.2 — Sai số chuẩn & khoảng tin cậy Bootstrap**\n• **$\\mathrm{SE}_{\\text{boot}}$** = độ lệch chuẩn của dãy thống kê bootstrap.\n• **CI đối xứng:** $\\hat\\theta \\pm z^* \\cdot \\mathrm{SE}_{\\text{boot}}$.\n• **CI phân vị 95%:** lấy thẳng phân vị **2,5%** và **97,5%** (có thể bất đối xứng).", "\\mathrm{SE}_{\\text{boot}}=\\mathrm{SD}(\\text{thống kê boot})"],
    "**Bẫy dữ liệu đo lặp / phân cụm:**\n• Nếu dữ liệu là **máy → nhiều lượt đo**, phải rút mẫu bootstrap **theo đơn vị độc lập (máy)** và giữ nguyên các lượt bên trong!\n• Khoảng bootstrap hẹp hơn cho trung vị **không** có nghĩa trung vị luôn tốt hơn trung bình.",
    "**Python:**\n• `np.quantile(m, [0.025, 0.975])` → trả về hai cận của khoảng phân vị 95%.",
  ],
  "10.3": [
    ["**10.3 — Kiểm định giả thuyết & p-value**\n• Đặt **$H_0$** (giả thuyết không) và **$H_1$** (đối thuyết) theo câu hỏi **TRƯỚC** khi xem dữ liệu.\n• Dưới $H_0: p = p_0$, $X \\sim \\mathrm{Binomial}(n, p_0)$.\n• **p-value:** xác suất gặp kết quả **cực đoan ít nhất như dữ liệu vừa quan sát** khi giả sử $H_0$ đúng.", "p_{\\text{1 phía}}=P_{H_0}(X\\ge k),\\quad p_{\\text{2 phía}}=\\min\\!\\big(1,\\;2\\min(P(X\\le k),\\,P(X\\ge k))\\big)"],
    "**Quy tắc quyết định (và hiểu đúng p-value):**\n• **`p-value ≤ α`:** bác bỏ $H_0$ (có bằng chứng chống lại $H_0$).\n• **`p-value > α`:** chưa đủ bằng chứng bác bỏ $H_0$.\n• **CẤM NHẦM:** p-value **KHÔNG** phải xác suất $H_0$ đúng!",
    "**Python:**\n• `X.sf(15)` → tính $P(X > 15) = P(X \\ge 16)$ (nhớ **trừ 1** so với mốc 16).\n• `binom.cdf(k, n, p0)` → đuôi trái $P(X \\le k)$.",
  ],
});

Object.assign(window.XSTK_THEORY_VIZ, {
  "6.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const cols = [1, 2, 3, 4, 5, 6];
      const counts = [1, 3, 5, 7, 9, 11];
      const hlCond = activeIdx === 3;
      const bars = cols.map((k, i) => {
        const h = counts[i] * 6.4;
        const hi = hlCond && k === 5;
        const fade = hlCond && k === 6;
        return `<rect x="${28 + i * 48}" y="${116 - h}" width="32" height="${h}" rx="3" fill="${hi ? 'var(--main)' : (fade ? 'var(--sub)' : 'var(--c5)')}"/>` +
          `<text x="${44 + i * 48}" y="${110 - h}" class="vz-tag${hi ? ' vz-kw' : ''}" text-anchor="middle">${counts[i]}/36</text>` +
          `<text x="${44 + i * 48}" y="132" class="vz-tag" text-anchor="middle">M=${k}</text>`;
      }).join('');
      return `<svg class="fl-viz" viewBox="0 0 340 148" role="img" aria-label="PMF giá trị lớn nhất 2 xúc xắc">
        <rect x="4" y="4" width="332" height="140" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="20" y1="116" x2="320" y2="116" stroke="var(--g)"/>
        ${bars}
        <text x="170" y="20" class="vz-tag${hlCond ? ' vz-kw' : ''}" text-anchor="middle">${hlCond ? 'Biết M ≤ 5 → bỏ cột M = 6 (chuẩn hóa /25)' : 'Số cặp thuận lợi không đều: 1, 3, 5, 7, 9, 11'}</text>
      </svg>`;
    } },
  ],
  "6.2": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const box = (x, title, sub, active) =>
        `<rect x="${x}" y="30" width="98" height="84" rx="7" fill="${active ? 'rgba(226,183,20,.14)' : 'var(--tint)'}" stroke="${active ? 'var(--main)' : 'var(--g)'}" stroke-width="${active ? 2 : 1}"/>` +
        `<text x="${x + 49}" y="58" class="vz-t${active ? ' vz-kw' : ''}" style="font-weight:700">${title}</text>` +
        `<text x="${x + 49}" y="80" class="vz-tag" text-anchor="middle">${sub}</text>`;
      return `<svg class="fl-viz" viewBox="0 0 340 140" role="img" aria-label="Ba phân phối rời rạc">
        <rect x="4" y="4" width="332" height="132" rx="8" fill="var(--card)" stroke="var(--g)"/>
        ${box(14, 'Nhị thức', 'có hoàn lại', activeIdx === 0)}
        ${box(121, 'Siêu bội', 'không hoàn lại', activeIdx === 1 || activeIdx === 4)}
        ${box(228, 'Poisson', 'theo thời gian', activeIdx === 2)}
        <text x="170" y="128" class="vz-tag vz-ok" text-anchor="middle">Mẹo: P(X ≥ 1) = 1 − P(X = 0)</text>
      </svg>`;
    } },
  ],
  "6.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hl = activeIdx === 1 || activeIdx === 2;
      return `<svg class="fl-viz" viewBox="0 0 340 140" role="img" aria-label="Cắt bỏ đuôi khi có điều kiện Poisson">
        <rect x="4" y="4" width="332" height="132" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="20" y1="108" x2="320" y2="108" stroke="var(--g)"/>
        <rect x="34" y="96" width="36" height="12" fill="var(--sub)" opacity=".45"/>
        <rect x="82" y="68" width="36" height="40" fill="var(--sub)" opacity=".45"/>
        <rect x="130" y="40" width="36" height="68" fill="var(--main)"/>
        <rect x="178" y="40" width="36" height="68" fill="var(--c5)"/>
        <rect x="226" y="60" width="36" height="48" fill="var(--c5)"/>
        <rect x="274" y="54" width="36" height="54" fill="var(--c5)"/>
        <line x1="124" y1="22" x2="124" y2="114" stroke="var(--err)" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="52" y="123" class="vz-tag" text-anchor="middle">0</text><text x="100" y="123" class="vz-tag" text-anchor="middle">1</text>
        <text x="148" y="123" class="vz-tag vz-kw" text-anchor="middle">2</text><text x="196" y="123" class="vz-tag" text-anchor="middle">3</text>
        <text x="244" y="123" class="vz-tag" text-anchor="middle">4</text><text x="292" y="123" class="vz-tag" text-anchor="middle">5+</text>
        <text x="222" y="24" class="vz-tag${hl ? ' vz-kw' : ''}" text-anchor="middle">Chia lại cho tổng vùng X ≥ 2</text>
      </svg>`;
    } },
  ],
  "7.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlArea = activeIdx === 1 || activeIdx === 4;
      return `<svg class="fl-viz" viewBox="0 0 340 144" role="img" aria-label="Hàm mật độ f(x) = x/2 trên [0, 2]">
        <rect x="4" y="4" width="332" height="136" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="40" y1="112" x2="300" y2="112" stroke="var(--g)"/>
        <line x1="40" y1="22" x2="40" y2="112" stroke="var(--g)"/>
        ${hlArea ? `<polygon points="100,112 100,92 160,72 160,112" fill="rgba(226,183,20,.28)"/>` : `<polygon points="40,112 280,32 280,112" fill="rgba(143,168,217,.16)"/>`}
        <line x1="40" y1="112" x2="280" y2="32" stroke="var(--main)" stroke-width="2.2"/>
        <text x="40" y="128" class="vz-tag" text-anchor="middle">0</text><text x="100" y="128" class="vz-tag" text-anchor="middle">0,5</text>
        <text x="160" y="128" class="vz-tag" text-anchor="middle">1</text><text x="280" y="128" class="vz-tag" text-anchor="middle">2</text>
        <text x="170" y="24" class="vz-tag${hlArea ? ' vz-kw' : ''}" text-anchor="middle">${hlArea ? 'Diện tích = P(0,5 < X ≤ 1) = F(1) − F(0,5)' : 'Tổng diện tích tam giác = 1; P(X = 2) = 0'}</text>
      </svg>`;
    } },
  ],
  "7.2": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlNorm = activeIdx === 1 || activeIdx === 2 || activeIdx === 4;
      let path = '';
      for (let x = 28; x <= 312; x += 4) {
        const z = (x - 170) / 48;
        const y = 112 - 80 * Math.exp(-0.5 * z * z);
        path += (x === 28 ? 'M' : 'L') + x + ' ' + y.toFixed(1) + ' ';
      }
      let area = 'M122 112 ';
      for (let x = 122; x <= 218; x += 4) {
        const z = (x - 170) / 48;
        const y = 112 - 80 * Math.exp(-0.5 * z * z);
        area += 'L' + x + ' ' + y.toFixed(1) + ' ';
      }
      area += 'L218 112 Z';
      return `<svg class="fl-viz" viewBox="0 0 340 144" role="img" aria-label="Đường cong phân phối chuẩn và vùng [9, 11]">
        <rect x="4" y="4" width="332" height="136" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="20" y1="112" x2="320" y2="112" stroke="var(--g)"/>
        <path d="${area}" fill="${hlNorm ? 'rgba(226,183,20,.26)' : 'rgba(143,168,217,.18)'}"/>
        <path d="${path}" fill="none" stroke="var(--main)" stroke-width="2.2"/>
        <text x="122" y="128" class="vz-tag" text-anchor="middle">μ−σ</text>
        <text x="170" y="128" class="vz-tag vz-kw" text-anchor="middle">μ</text>
        <text x="218" y="128" class="vz-tag" text-anchor="middle">μ+σ</text>
        <text x="170" y="22" class="vz-tag" text-anchor="middle">Φ(1) − Φ(−1) ≈ 68,3%</text>
      </svg>`;
    } },
  ],
  "7.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlClt = activeIdx === 3;
      const bell = (sd, col, fill) => {
        let p = '', a = 'M40 112 ';
        for (let x = 40; x <= 300; x += 4) {
          const z = (x - 170) / sd;
          const y = 112 - 78 * Math.exp(-0.5 * z * z);
          p += (x === 40 ? 'M' : 'L') + x + ' ' + y.toFixed(1) + ' ';
          a += 'L' + x + ' ' + y.toFixed(1) + ' ';
        }
        return `<path d="${a}L300 112 Z" fill="${fill}"/><path d="${p}" fill="none" stroke="${col}" stroke-width="2"/>`;
      };
      return `<svg class="fl-viz" viewBox="0 0 340 164" role="img" aria-label="Phân phối M_n co hẹp khi n tăng">
        <rect x="4" y="4" width="332" height="156" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="28" y1="112" x2="312" y2="112" stroke="var(--g)"/>
        ${bell(62, 'var(--c5)', 'rgba(143,168,217,.14)')}
        ${bell(28, hlClt ? 'var(--main)' : 'var(--c2)', hlClt ? 'rgba(226,183,20,.22)' : 'rgba(127,194,155,.16)')}
        ${_fo(8, 116, 324, 38, 'vz-kw', '$n$ lớn → $\\mathrm{SE} = \\dfrac{\\sigma}{\\sqrt{n}}$ co hẹp quanh $\\mu$')}
      </svg>`;
    } },
  ],
  "8.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const f = [5, 2, 2, 1, 0, 2];
      const hlCond = activeIdx === 1 || activeIdx === 4;
      const bars = f.map((v, i) => {
        const h = v * 15;
        const hi = hlCond && i >= 2;
        return `<rect x="${28 + i * 48}" y="${114 - h}" width="32" height="${h}" rx="3" fill="${hi ? 'var(--main)' : (i === 0 ? 'var(--sub)' : 'var(--c5)')}"/>` +
          `<text x="${44 + i * 48}" y="${108 - h}" class="vz-tag" text-anchor="middle">${v}</text>` +
          `<text x="${44 + i * 48}" y="130" class="vz-tag" text-anchor="middle">${i}</text>`;
      }).join('');
      return `<svg class="fl-viz" viewBox="0 0 340 144" role="img" aria-label="Biểu đồ tần số thực nghiệm">
        <rect x="4" y="4" width="332" height="136" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="20" y1="114" x2="320" y2="114" stroke="var(--g)"/>
        ${bars}
        <text x="170" y="20" class="vz-tag vz-kw" text-anchor="middle">${hlCond ? 'Vùng tô vàng: X ≥ 2 (5 trên 7 quan sát > 0)' : 'Ví dụ bảng tần số: mỗi cột là số lần xuất hiện fᵢ'}</text>
      </svg>`;
    } },
  ],
  "8.2": [
    { steps: [0, 1, 2, 4], render: activeIdx => {
      const hlComp = activeIdx === 2;
      return `<svg class="fl-viz" viewBox="0 0 340 164" role="img" aria-label="Sơ đồ 2 nhánh cập nhật xác suất Bayes">
        <rect x="4" y="4" width="332" height="156" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <circle cx="24" cy="60" r="4.5" fill="var(--main)"/>
        <line x1="28" y1="58" x2="86" y2="34" stroke="var(--main)" stroke-width="2"/>
        <line x1="28" y1="62" x2="86" y2="88" stroke="var(--c5)" stroke-width="2"/>
        <rect x="86" y="18" width="84" height="30" rx="5" fill="rgba(226,183,20,.14)" stroke="var(--main)"/>
        <text x="128" y="37" class="vz-t vz-kw">Nhóm A</text>
        <rect x="86" y="72" width="84" height="30" rx="5" fill="var(--tint)" stroke="var(--c5)"/>
        <text x="128" y="91" class="vz-t">Nhóm khác</text>
        <line x1="170" y1="33" x2="216" y2="33" stroke="${hlComp ? 'var(--mut)' : 'var(--main)'}" stroke-width="2"/>
        <line x1="170" y1="87" x2="216" y2="87" stroke="${hlComp ? 'var(--err)' : 'var(--mut)'}" stroke-width="2"/>
        <rect x="216" y="16" width="108" height="34" rx="5" fill="${hlComp ? 'var(--tint)' : 'rgba(226,183,20,.22)'}" stroke="${hlComp ? 'var(--g)' : 'var(--main)'}"/>
        ${_fo(218, 18, 104, 30, hlComp ? '' : 'vz-kw', '$A \\cap E$ (tử)')}
        <rect x="216" y="70" width="108" height="34" rx="5" fill="${hlComp ? 'rgba(202,71,84,.24)' : 'rgba(202,71,84,.12)'}" stroke="var(--err)"/>
        ${_fo(218, 72, 104, 30, 'vz-err', '$A^c \\cap E$ (giả)')}
        ${_fo(8, 114, 324, 40, hlComp ? 'vz-err' : 'vz-kw', hlComp ? '$P(A^c\\mid E) = \\dfrac{P(A^c\\cap E)}{P(A\\cap E)+P(A^c\\cap E)}$' : '$P(A\\mid E) = \\dfrac{P(A\\cap E)}{P(A\\cap E)+P(A^c\\cap E)}$')}
      </svg>`;
    } },
    { steps: [3], render: activeIdx => {
      const hlLow = activeIdx === 3;
      return `<svg class="fl-viz" viewBox="0 0 340 148" role="img" aria-label="Hiệu ứng tỷ lệ nền (base rate) trên 10.000 người">
        <rect x="4" y="4" width="332" height="140" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="170" y1="24" x2="170" y2="136" stroke="var(--g)" stroke-dasharray="3 3"/>
        <text x="88" y="21" class="vz-tag${hlLow ? ' vz-kw' : ''}" text-anchor="middle">Tỷ lệ nền 2% (N=10.000)</text>
        <rect x="28" y="102" width="44" height="14" fill="var(--c2)"/>
        <rect x="86" y="54" width="44" height="62" fill="var(--err)"/>
        <text x="50" y="96" class="vz-tag vz-ok" text-anchor="middle">192</text>
        <text x="108" y="48" class="vz-tag vz-err" text-anchor="middle">784</text>
        <text x="88" y="133" class="vz-tag" text-anchor="middle">Thật (xanh) / Giả (đỏ)</text>
        <text x="252" y="21" class="vz-tag vz-ok" text-anchor="middle">Tỷ lệ nền 10%</text>
        <rect x="198" y="50" width="44" height="66" fill="var(--c2)"/>
        <rect x="256" y="66" width="44" height="50" fill="var(--err)"/>
        <text x="220" y="44" class="vz-tag vz-ok" text-anchor="middle">960</text>
        <text x="278" y="60" class="vz-tag vz-err" text-anchor="middle">720</text>
        <text x="252" y="133" class="vz-tag" text-anchor="middle">Nền cao → PPV tăng mạnh</text>
      </svg>`;
    } },
  ],
  "8.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlDep = activeIdx === 3;
      return `<svg class="fl-viz" viewBox="0 0 340 140" role="img" aria-label="Sơ đồ tổng lợi nhuận n máy độc lập">
        <rect x="4" y="4" width="332" height="132" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <rect x="14" y="22" width="92" height="58" rx="7" fill="var(--tint)" stroke="var(--c2)"/>
        <text x="60" y="44" class="vz-t">Đạt (1−p)</text><text x="60" y="66" class="vz-tag vz-ok" text-anchor="middle">lãi +a</text>
        <rect x="116" y="22" width="92" height="58" rx="7" fill="var(--tint)" stroke="var(--err)"/>
        <text x="162" y="44" class="vz-t">Hỏng (p)</text><text x="162" y="66" class="vz-tag vz-err" text-anchor="middle">lỗ −b</text>
        <rect x="218" y="22" width="108" height="58" rx="7" fill="rgba(226,183,20,.14)" stroke="var(--main)"/>
        ${_fo(220, 26, 104, 24, 'vz-kw', '$E(S) = n\\mu$')}
        ${_fo(220, 52, 104, 24, '', '$\\mathrm{SD}(S) = \\sqrt{n}\\,\\sigma$')}
        <text x="170" y="114" class="vz-tag${hlDep ? ' vz-err' : ''}" text-anchor="middle">${hlDep ? 'Lỗi theo cụm → mất độc lập → sai phép cộng Var!' : 'Độc lập → cộng kỳ vọng & phương sai, chuẩn hóa CLT'}</text>
      </svg>`;
    } },
  ],
  "9.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hl = activeIdx === 1 || activeIdx === 3;
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="Khoảng tin cậy t cho trung bình">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="28" y1="70" x2="312" y2="70" stroke="var(--g)" stroke-width="1.5"/>
        <line x1="86" y1="70" x2="254" y2="70" stroke="${hl ? 'var(--main)' : 'var(--c2)'}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="170" cy="70" r="7" fill="var(--main)"/>
        ${_fo(28, 30, 116, 26, '', '$\\bar{x} - t^*\\cdot\\mathrm{SE}$')}
        ${_fo(146, 30, 48, 26, 'vz-kw', '$\\bar{x}$')}
        ${_fo(196, 30, 116, 26, '', '$\\bar{x} + t^*\\cdot\\mathrm{SE}$')}
        ${_fo(20, 96, 300, 24, '', '$\\mathrm{CI}\\;95\\%$ ước lượng $\\mu$ ($\\mathrm{df} = n - 1$)')}
      </svg>`;
    } },
  ],
  "9.2": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlComp = activeIdx === 2;
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="Đối xứng bù CI(p) và CI(1-p)">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="26" y1="48" x2="314" y2="48" stroke="var(--g)"/>
        <line x1="70" y1="48" x2="134" y2="48" stroke="var(--main)" stroke-width="6" stroke-linecap="round"/>
        <text x="102" y="34" class="vz-tag vz-kw" text-anchor="middle">CI(p) = [L, U]</text>
        <line x1="26" y1="90" x2="314" y2="90" stroke="var(--g)"/>
        <line x1="206" y1="90" x2="270" y2="90" stroke="${hlComp ? 'var(--main)' : 'var(--c2)'}" stroke-width="6" stroke-linecap="round"/>
        <text x="238" y="76" class="vz-tag${hlComp ? ' vz-kw' : ' vz-ok'}" text-anchor="middle">CI(1−p) = [1−U, 1−L]</text>
        <text x="26" y="118" class="vz-tag">0</text><text x="170" y="118" class="vz-tag" text-anchor="middle">0,5</text><text x="314" y="118" class="vz-tag" text-anchor="end">1</text>
      </svg>`;
    } },
  ],
  "9.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hl = activeIdx === 1 || activeIdx === 2;
      return `<svg class="fl-viz" viewBox="0 0 340 138" role="img" aria-label="So sánh độ rộng khoảng A, B, C">
        <rect x="4" y="4" width="332" height="130" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <text x="16" y="36" class="vz-tag">A (400, 95%)</text>
        <line x1="126" y1="32" x2="306" y2="32" stroke="var(--c5)" stroke-width="6" stroke-linecap="round"/>
        <text x="16" y="72" class="vz-tag${hl ? ' vz-kw' : ''}">B (1600, 95%)</text>
        <line x1="171" y1="68" x2="261" y2="68" stroke="${hl ? 'var(--main)' : 'var(--c2)'}" stroke-width="6" stroke-linecap="round"/>
        <text x="16" y="108" class="vz-tag">C (1600, 99%)</text>
        <line x1="156" y1="104" x2="276" y2="104" stroke="var(--c3)" stroke-width="6" stroke-linecap="round"/>
        <text x="216" y="126" class="vz-tag" text-anchor="middle">n × 4 → độ rộng ÷ 2</text>
      </svg>`;
    } },
  ],
  "10.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="Rút mẫu bootstrap có hoàn lại">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <rect x="20" y="34" width="84" height="58" rx="6" fill="var(--tint)" stroke="var(--c5)"/>
        <text x="62" y="56" class="vz-tag" text-anchor="middle">Mẫu gốc</text>
        <text x="62" y="78" class="vz-t">(1, 1, 4)</text>
        <text x="130" y="68" class="vz-t vz-kw">→</text>
        <rect x="152" y="20" width="168" height="24" rx="5" fill="var(--tint)" stroke="var(--main)"/>
        <text x="236" y="36" class="vz-tag vz-kw" text-anchor="middle">Bootstrap #1: (1, 4, 4)</text>
        <rect x="152" y="51" width="168" height="24" rx="5" fill="var(--tint)" stroke="var(--g)"/>
        <text x="236" y="67" class="vz-tag" text-anchor="middle">Bootstrap #2: (1, 1, 1)</text>
        <rect x="152" y="82" width="168" height="24" rx="5" fill="var(--tint)" stroke="var(--g)"/>
        <text x="236" y="98" class="vz-tag" text-anchor="middle">Bootstrap #B: (4, 1, 4)</text>
        <text x="170" y="122" class="vz-tag" text-anchor="middle">3³ = 27 dãy · đếm riêng từng vị trí</text>
      </svg>`;
    } },
  ],
  "10.2": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlClu = activeIdx === 2;
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="Phân vị bootstrap và rút theo cụm">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        ${hlClu
          ? `<text x="170" y="26" class="vz-tag vz-kw" text-anchor="middle">Dữ liệu đo lặp: rút theo cụm (máy)</text>
             <rect x="28" y="44" width="60" height="50" rx="6" fill="rgba(226,183,20,.16)" stroke="var(--main)" stroke-width="1.8"/><text x="58" y="74" class="vz-t">Máy 1</text>
             <rect x="102" y="44" width="60" height="50" rx="6" fill="var(--tint)" stroke="var(--g)"/><text x="132" y="74" class="vz-t">Máy 2</text>
             <rect x="176" y="44" width="60" height="50" rx="6" fill="rgba(226,183,20,.16)" stroke="var(--main)" stroke-width="1.8"/><text x="206" y="74" class="vz-t">Máy 3</text>
             <rect x="250" y="44" width="60" height="50" rx="6" fill="var(--tint)" stroke="var(--g)"/><text x="280" y="74" class="vz-t">Máy 4</text>
             <text x="170" y="116" class="vz-tag" text-anchor="middle">Giữ nguyên cả 2 lượt đo của máy được chọn</text>`
          : `<line x1="28" y1="68" x2="312" y2="68" stroke="var(--g)"/>
             <line x1="72" y1="68" x2="262" y2="68" stroke="var(--main)" stroke-width="6" stroke-linecap="round"/>
             <circle cx="148" cy="68" r="6" fill="var(--c2)"/>
             <text x="72" y="50" class="vz-tag" text-anchor="middle">2,5%</text>
             <text x="148" y="50" class="vz-tag vz-ok" text-anchor="middle">gốc</text>
             <text x="262" y="50" class="vz-tag" text-anchor="middle">97,5%</text>
             <text x="170" y="108" class="vz-tag" text-anchor="middle">Khoảng phân vị có thể bất đối xứng</text>`}
      </svg>`;
    } },
  ],
  "10.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlTail = activeIdx === 1 || activeIdx === 4;
      return `<svg class="fl-viz" viewBox="0 0 340 138" role="img" aria-label="Đuôi p-value nhị thức trái và phải">
        <rect x="4" y="4" width="332" height="130" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="24" y1="104" x2="316" y2="104" stroke="var(--g)"/>
        <rect x="38" y="86" width="26" height="18" fill="${hlTail ? 'var(--main)' : 'var(--err)'}"/>
        <rect x="128" y="44" width="24" height="60" fill="var(--c5)"/>
        <rect x="158" y="34" width="24" height="70" fill="var(--c5)"/>
        <rect x="188" y="44" width="24" height="60" fill="var(--c5)"/>
        <rect x="276" y="86" width="26" height="18" fill="${hlTail ? 'var(--main)' : 'var(--err)'}"/>
        <text x="51" y="121" class="vz-tag vz-kw" text-anchor="middle">≤ k (trái)</text>
        <text x="170" y="121" class="vz-tag" text-anchor="middle">np₀</text>
        <text x="289" y="121" class="vz-tag vz-kw" text-anchor="middle">≥ k (phải)</text>
        <text x="170" y="21" class="vz-tag${hlTail ? ' vz-kw' : ''}" text-anchor="middle">Đuôi trái: cdf(k) · Đuôi phải: sf(k − 1)</text>
      </svg>`;
    } },
  ],
});

/* ==================== CHẶNG 3 (TIẾP) & CHẶNG 4: TUẦN 11–15 ==================== */
Object.assign(window.XSTK_THEORY, {
  "11.1": [
    ["**11.1 — Kiểm định $t$ cho một trung bình tổng thể**\n• Chọn đối thuyết $H_1$ (một phía hay hai phía) **TRƯỚC** khi xem dữ liệu.\n• Tính thống kê $t$ với bậc tự do **$\\mathrm{df} = n - 1$**.", "t=\\dfrac{\\bar x-\\mu_0}{s/\\sqrt n}"],
    "**Quy tắc bác bỏ (so sánh 1 phía vs 2 phía):**\n• **1 phía ($>$):** bác bỏ khi $t > t_{\\text{tới hạn}}$ (1 phía).\n• **2 phía ($\\ne$):** bác bỏ khi $|t| > t_{\\text{tới hạn}}$ (2 phía).\n• $t_{\\text{tới hạn}}$ **2 phía luôn lớn hơn 1 phía** → kiểm định 2 phía **khó bác bỏ hơn**.",
    "**Python:**\n• `t.sf(T, dfree)` → p-value đuôi phải (1 phía $>$).\n• `2*t.sf(abs(T), dfree)` → p-value kiểm định **2 phía**.",
  ],
  "11.2": [
    ["**11.2 — Kiểm định $z$ cho một tỷ lệ**\n• Điều kiện xấp xỉ chuẩn theo giả thuyết không **$H_0: p = p_0$**.", "np_0\\ge 10,\\quad n(1-p_0)\\ge 10"],
    ["**Thống kê kiểm định $z$ (dùng $p_0$, KHÔNG dùng $\\hat p$ ở mẫu số!):**\n• Vì ta đang giả sử $H_0: p = p_0$ là đúng để tính độ dao động.", "z=\\dfrac{\\hat p-p_0}{\\sqrt{p_0(1-p_0)/n}}"],
    ["**Tìm số thành công tối thiểu $k$ để bác bỏ ($z > z_\\alpha$):**\n• **Lưu ý:** chưa bác bỏ $H_0$ **KHÔNG** chứng minh $H_0$ đúng — chỉ nói bằng chứng chưa đủ.", "k > np_0+z_\\alpha\\sqrt{np_0(1-p_0)}"],
    "**Python:**\n• `(p_hat - p0)/np.sqrt(p0*(1 - p0)/n)` → thống kê $z$ (mẫu số dùng **`p0`**).",
  ],
  "11.3": [
    ["**11.3 — Sai lầm loại I, loại II & lực kiểm định**\n• **Loại I ($\\alpha$):** bác bỏ $H_0$ khi $H_0$ **đúng** (**báo động giả** / dương tính giả).\n• **Loại II ($\\beta$):** không bác bỏ $H_0$ khi $H_0$ **sai** (**bỏ sót**).\n• **Lực kiểm định (Power):** xác suất phát hiện đúng khi thật sự có lỗi/hiệu ứng.", "\\text{Power}=1-\\beta"],
    ["**Tổn thất kỳ vọng trên tổng số ca:**\n• Bằng `(số báo động giả) × c₁ + (số bỏ sót) × c₂`.", "L=N_0\\alpha c_1+N_1\\beta c_2"],
    "**Python:**\n• `(~alarm).mean()` → ước lượng $\\beta$.\n• `fp = 900*np.array([.05,.10]); fn = 100*(1-np.array([.80,.92])); fp + 10*fn`.",
  ],
  "12.1": [
    ["**12.1 — Kết quả tiềm năng, phản thực & tác động nhân quả**\n• Mỗi người $i$ có **2 kết quả tiềm năng**: $Y_i(1)$ (nếu **được xử lý**) và $Y_i(0)$ (nếu **đối chứng**).\n• **Phản thực (counterfactual):** ngoài đời mỗi người chỉ sống **1 kịch bản**, kết quả kia mãi mãi bị khuyết — đó là vấn đề cốt lõi của suy luận nhân quả.", "\\tau_i = Y_i(1) - Y_i(0)"],
    ["**Ba đại lượng trung bình cần phân biệt rõ:**\n• **ATE:** tác động trung bình trên **cả quần thể**.\n• **ATT:** chỉ tính trên **nhóm đã nhận xử lý** ($Z=1$).\n• **ATC:** chỉ tính trên **nhóm đối chứng** ($Z=0$).", "\\text{ATE} = \\dfrac{n_1}{n}\\,\\text{ATT} + \\dfrac{n_0}{n}\\,\\text{ATC}"],
    "**Bẫy hay gặp:**\n• **Chênh lệch quan sát ≠ ATE** do **sai lệch chọn nhóm (selection bias)** — hai nhóm vốn đã khác nhau từ đầu.\n• Dù **$\\text{ATE} > 0$**, vẫn có thể có vài cá thể bị tác động **âm** ($\\tau_i < 0$).",
    "**Python:**\n• `tau[Z == 1].mean()` → tính **ATT**.\n• `tau[Z == 0].mean()` → tính **ATC**.\n• `tau.mean()` → tính **ATE**.",
  ],
  "12.2": [
    "**12.2 — Ba giả định để diễn giải nhân quả**\n• Muốn đọc chênh lệch giữa hai nhóm là **do can thiệp gây ra**, cần đồng thời 3 giả định:\n  – **Chồng lấn (Positivity):** trong **mọi tầng biến nền**, xác suất nhận cả hai phương án đều **$> 0$** (không ai bị ép hay cấm 100%).\n  – **Không nhiễu ẩn (Ignorability):** không còn biến chưa đo nào vừa ảnh hưởng tới việc chọn nhóm, vừa ảnh hưởng kết quả.\n  – **Không lây chéo (SUTVA):** can thiệp của người này **không** làm đổi kết quả của người khác (không lan truyền, không chia sẻ thuốc/mẹo).",
    "**Bẫy đề thi rất hay gài:**\n• Thấy 1 tầng **mẫu nhỏ** tình cờ toàn cùng 1 nhóm → **chưa đủ** để khẳng định tổng thể vi phạm Positivity.\n• Có người nhắn cho bạn bè cách làm bài mới → vi phạm **SUTVA**.\n• Sinh viên giỏi tự chọn lớp mới → vi phạm **Ignorability** (nhiễu ẩn là năng lực).",
    "**Python:**\n• `pd.crosstab(df[\"nam_hoc\"], df[\"phuong_phap\"])` → kiểm tra tầng nào thiếu nhóm.\n• `df.groupby(\"tang\").Z.mean()` → xem tỷ lệ nhận xử lý trong từng tầng (gần 0 hoặc 1 là báo động).",
  ],
  "12.3": [
    ["**12.3 — Thiết kế thí nghiệm ngẫu nhiên & bắt chéo**\n• **Gán ngẫu nhiên (randomization)** giúp cân bằng cả biến nền đo được lẫn **chưa đo** theo kỳ vọng → gỡ bỏ nhiễu ẩn.\n• **Thiết kế bắt chéo (crossover):** mỗi người thử cả hai cách nhưng **ngẫu nhiên hóa thứ tự** (nửa Mới→Cũ, nửa Cũ→Mới) để khử hiệu ứng mệt mỏi/quen tay.", "D_i = T_{i,1} - T_{i,2}"],
    "**Bẫy thứ tự & không tuân thủ:**\n• Gán theo **ai đến sớm** hoặc để **tất cả cùng thử A trước rồi B sau** → **không còn** là thí nghiệm ngẫu nhiên.\n• Khi lập bảng $2\\times 2$ giữa nhóm **ĐƯỢC GÁN** và **THỰC DÙNG**: nếu có người không tuân thủ mà lọc theo *thực dùng* sẽ **phá vỡ cân bằng ngẫu nhiên**.",
    "**Lưu ý:** ngẫu nhiên hóa **không** đảm bảo hai nhóm giống hệt nhau trong **1 mẫu nhỏ** cụ thể — nó chỉ cân bằng **về mặt kỳ vọng**.",
    "**Python:**\n• `rng.choice(ids, size=40, replace=False)` → bốc ngẫu nhiên không lặp.\n• `rng.permutation(ids)[:10]` → lấy 10 người đầu sau khi xáo trộn.",
  ],
  "13.1": [
    "**13.1 — Hiệu lực nội tại vs hiệu lực bên ngoài**\n• **Gán can thiệp ngẫu nhiên** → **Hiệu lực nội tại** (tin được quan hệ nhân quả *trong mẫu*).\n• **Chọn mẫu ngẫu nhiên từ tổng thể** → **Hiệu lực bên ngoài** (suy rộng được *ra tổng thể*).\n• Hai điều này **độc lập nhau**: có thể rất chặt nội tại nhưng không suy rộng được (vd: chỉ thử trên sinh viên một lớp).",
    "**Bẫy phân bổ theo cụm (cluster):**\n• Nếu gán thuốc/giáo án theo **lớp học**, thì **đơn vị phân bổ là SỐ LỚP**, **không** phải tổng số sinh viên.\n• Muốn tăng lực/số đơn vị phân bổ phải **thêm lớp mới**, không chỉ nhồi thêm sinh viên vào lớp cũ.",
    "**Python:**\n• `rng.permutation(ids)[:10]` → bước gán ngẫu nhiên trên danh sách đã tuyển.\n• `df[\"ma_lop\"].nunique()` → đếm đúng số cụm (số lớp).",
  ],
  "13.2": [
    "**13.2 — Chồng lấn theo tầng & chuẩn hóa cơ cấu**\n• Trước khi so tổng thể, kiểm tra từng **tầng biến nền** (vd: trẻ/già) xem có **đủ cả hai nhóm** hay không.\n• Tầng nào thiếu hẳn 1 nhóm (**0 người**) → **không** so sánh trực tiếp trong tầng đó.",
    ["**Vì sao phải chuẩn hóa?**\n• Nếu nhóm Mới toàn người già, nhóm Cũ toàn người trẻ thì so tỷ lệ thô sẽ **bị bóp méo** (nghịch lý Simpson).\n• Phải ghép tỷ lệ từng tầng theo **cùng một bộ trọng số chuẩn** $(w_1, w_2)$.", "p_{\\text{chuẩn}} = w_1\\,p_{\\text{tầng 1}} + w_2\\,p_{\\text{tầng 2}}"],
    "**Lưu ý:** dù mọi tầng đều có chồng lấn đẹp, vẫn có thể còn **biến nhiễu khác chưa đo**.",
    "**Python:**\n• `pd.crosstab(df.tuoi_nhom, df.thuoc)` → soi ô bằng 0.\n• `g[\"v\"].sum() / g[\"n\"].sum()` → tính đúng tỷ lệ thô có trọng số.",
  ],
  "13.3": [
    "**13.3 — Thí nghiệm phân khối (blocked design)**\n• Chia các đơn vị vào **khối** theo biến nền (vd: điểm đầu vào cao/thấp) **TRƯỚC**, rồi **gán ngẫu nhiên riêng trong từng khối**.\n• Cách làm: tính tác động $\\hat\\tau_b = \\bar y_{\\text{mới},b} - \\bar y_{\\text{cũ},b}$ **riêng từng khối**, sau đó mới gộp.",
    ["**Gộp theo cơ cấu quần thể đích:**\n• Trọng số $w_b$ lấy theo **tỷ trọng của quần thể đích**, không nhất thiết chia đều.", "\\widehat{\\text{ATE}} = \\sum_b w_b\\,\\hat\\tau_b"],
    "**Bẫy:** nếu tác động ở các khối **khác nhau** mà cơ cấu quần thể đích thay đổi thì $\\widehat{\\text{ATE}}$ chung cũng **đổi theo**.",
    "**Python:**\n• `np.average([6, 4, -2], weights=[3, 5, 2])` → tự chia trọng số cho tổng (`3+5+2 = 10`).",
  ],
  "13.4": [
    ["**13.4 — Kiểm định $z$ cho hai tỷ lệ (A/B Test)**\n• Đo mức chênh theo **2 cách** (đừng nhầm lẫn!):\n  – **Tuyệt đối:** tính theo **điểm phần trăm** ($\\hat p_B - \\hat p_A$).\n  – **Tương đối:** tính **tăng/giảm bao nhiêu %** so với mốc A.", "\\Delta = \\hat p_B - \\hat p_A,\\quad \\text{tương đối} = \\dfrac{\\hat p_B - \\hat p_A}{\\hat p_A}"],
    ["**Dưới $H_0: p_A = p_B$, bắt buộc dùng tỷ lệ GỘP $\\hat p_{\\text{gộp}}$:**\n• Vì giả thuyết không coi hai nhóm có **chung một tỷ lệ thật**.", "\\hat p = \\dfrac{k_A + k_B}{n_A + n_B},\\quad \\mathrm{SE}_{\\text{gộp}} = \\sqrt{\\hat p(1-\\hat p)\\left(\\dfrac{1}{n_A} + \\dfrac{1}{n_B}\\right)}"],
    ["**Thống kê kiểm định $z$ hai tỷ lệ độc lập:**\n• **Lưu ý:** chỉ kết luận trên **đúng chỉ số đã đo** trong phạm vi test — không suy diễn sang doanh thu cả năm sau.", "z = \\dfrac{\\hat p_B - \\hat p_A}{\\mathrm{SE}_{\\text{gộp}}}"],
    "**Python:**\n• `100 * np.diff(k / n)[0]` → chênh lệch $\\hat p_B - \\hat p_A$ tính bằng **điểm phần trăm**.",
  ],
  "13.5": [
    "**13.5 — Nghiên cứu thuần tập vs bệnh–chứng (RR & OR)**\n• **Thuần tập (cohort):** chọn theo **phơi nhiễm** rồi theo dõi mắc bệnh → tính được **nguy cơ**, **RR** và **OR**.\n• **Bệnh–chứng (case–control):** chọn sẵn **ca bệnh** và **người chứng** rồi hỏi ngược lại phơi nhiễm → **KHÔNG** tính được nguy cơ tổng thể hay RR, **chỉ tính được OR**.",
    ["**Công thức từ bảng $2\\times 2$ ($a$: có–có, $b$: có–không, $c$: không–có, $d$: không–không):**\n• **Mẹo hay thi:** nhân đôi số người chứng ở cả 2 hàng phơi nhiễm → **OR KHÔNG đổi**!", "\\mathrm{RR} = \\dfrac{a/(a+b)}{c/(c+d)},\\quad \\mathrm{OR} = \\dfrac{a\\cdot d}{b\\cdot c}"],
    "**Python:**\n• `(case[0]*ctrl[1]) / (case[1]*ctrl[0])` hoặc `(a*d)/(b*c)` → tính đúng **OR**.",
  ],
  "14.1": [
    ["**14.1 — Tương quan, hồi quy OLS & kiểm định $\\rho = 0$**\n• Từ ba tổng độ lệch **$S_{xx}, S_{yy}, S_{xy}$** tính ngay hệ số tương quan **$r$** và đường thẳng hồi quy **$\\hat y = a + bx$**.", "r = \\dfrac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}},\\quad b = \\dfrac{S_{xy}}{S_{xx}},\\quad a = \\bar y - b\\bar x"],
    ["**Kiểm định $t$ hai phía cho $H_0: \\rho = 0$:**\n• Bậc tự do **$\\mathrm{df} = n - 2$**.\n• **Bẫy cực gắt:** nếu đề cho **bảng tần số**, cỡ mẫu là **$n = \\sum f_i$** (tổng tần số), **KHÔNG** phải số hàng của bảng!", "t = r\\sqrt{\\dfrac{n-2}{1-r^2}},\\quad t^2 = \\dfrac{r^2(n-2)}{1-r^2}"],
    "**Đọc kết luận đúng mức:**\n• Bác bỏ $H_0$ ($|t| > t_{\\alpha/2,\\,n-2}$) chỉ xác nhận **có liên hệ tuyến tính** trong tổng thể — **không** suy ra nhân quả hay dự đoán chính xác từng người.",
    "**Python:**\n• `2 * t.sf(abs(u), n - 2)` → p-value kiểm định **2 phía**.\n• `df.loc[df.index.repeat(df[\"f\"]), [\"x\", \"y\"]].corr()` → bung bảng tần số thành đủ $n$ dòng rồi tính $r$.",
  ],
  "14.2": [
    ["**14.2 — Phần dư, RSS, TSS & hệ số xác định $R^2$**\n• **TSS:** tổng độ lệch bình phương nếu đoán **hằng số** luôn bằng $\\bar y$.\n• **RSS:** tổng bình phương phần dư còn lại sau khi dùng đường hồi quy $\\hat y$.", "\\text{RSS} = \\sum (y_i - \\hat y_i)^2,\\quad \\text{TSS} = \\sum (y_i - \\bar y)^2"],
    ["**Hệ số xác định $R^2$ (phần biến thiên giải thích được):**\n• Trên **cùng bộ dữ liệu**: $R^2$ càng cao ⇔ RSS càng nhỏ.\n• **Không** chứng minh nhân quả và **không** đảm bảo dự báo ngoài mẫu tốt hơn.", "R^2 = 1 - \\dfrac{\\text{RSS}}{\\text{TSS}}"],
    "**Đổi đơn vị đo ($y \\to c\\cdot y$, $c > 0$):**\n• RSS và TSS cùng **nhân $c^2$**.\n• Riêng **$R^2$ giữ nguyên** (không có đơn vị).",
    "**Python:**\n• `1 - ((y - pred)**2).sum() / ((y - y.mean())**2).sum()` → tính $R^2$.",
  ],
  "14.3": [
    ["**14.3 — Sai số chuẩn phần dư (RSE)**\n• Đo **độ lệch điển hình** của điểm dữ liệu quanh đường hồi quy (cùng **đơn vị với $y$**).\n• Chia cho **$n - 2$** vì đường thẳng đã tốn 2 tham số ($a, b$).", "\\text{RSE} = \\sqrt{\\dfrac{\\text{RSS}}{n - 2}}\\iff \\text{RSS} = \\text{RSE}^2 \\cdot (n - 2)"],
    "**Bẫy so sánh hai mô hình khác cỡ mẫu $n$:**\n• Hai mẫu có **cùng $R^2$** vẫn có thể có **RSE khác hẳn**.\n• **Không** được nhìn mỗi **RSS** để chê mẫu lớn (nhiều dòng thì tổng bình phương tự khắc lớn hơn) — phải so **RSE**.",
    "**Python:**\n• `np.sqrt(rss / (n - 2))` → tính RSE.",
  ],
  "15.1": [
    "**15.1 — Quá khớp (Overfitting) & chọn bậc mô hình**\n• Mô hình bậc càng cao càng **học thuộc lòng** dữ liệu train → RMSE train **luôn giảm dần**.\n• Nhưng sang **dữ liệu mới (ngoài mẫu)**, sai số sẽ **vọt tăng** → đó là **quá khớp**.\n• **Nguyên tắc chọn bậc:** luôn chọn theo **RMSE ngoài mẫu nhỏ nhất**, không chọn theo train.",
    ["**Quy đổi giữa RMSE và RSS trên $n$ quan sát:**\n• Khoảng cách `(RMSE ngoài mẫu − RMSE train)` nới rộng dần là dấu hiệu quá khớp rõ rệt.", "\\text{RSS} = n \\cdot \\text{RMSE}^2"],
    "**Python:**\n• `bac[loi.argmin()]` → trả về bậc đa thức có RMSE ngoài mẫu nhỏ nhất.",
  ],
  "15.2": [
    ["**15.2 — Hồi quy Logistic & hàm Sigmoid**\n• Dùng khi biến đầu ra là **0/1 (nhị phân)**.\n• Log-odds $\\eta$ tuyến tính theo $x$, sau đó nén vào khoảng **$(0, 1)$** bằng hàm sigmoid.", "\\eta = a + bx,\\quad \\text{odds} = e^\\eta,\\quad p = \\dfrac{1}{1 + e^{-\\eta}} = \\dfrac{\\text{odds}}{1 + \\text{odds}}"],
    "**Ý nghĩa hệ số góc $b$:**\n• Tăng $x$ thêm 1 đơn vị → log-odds **cộng $b$**, và **odds nhân $e^b$** (tỷ số odds không đổi qua mọi bước 1 đơn vị).",
    ["**Tìm ngưỡng $x$ để đạt xác suất mục tiêu** $p \\ge p^*$**:**\n• Ví dụ hay gặp: $p \\ge 0{,}75 \\iff \\text{odds} \\ge 3 \\iff \\eta \\ge \\ln 3$.", "p \\ge p^* \\iff \\eta \\ge \\ln\\!\\left(\\dfrac{p^*}{1 - p^*}\\right)"],
    "**Python:**\n• `1 / (1 + np.exp(-eta))` → tính xác suất sigmoid (**nhớ dấu trừ** trước `eta`!).",
  ],
  "15.3": [
    "**15.3 — Ngưỡng phân loại & ma trận nhầm lẫn $2\\times 2$**\n• Quy tắc: nếu **$p \\ge \\text{ngưỡng}$** thì đoán **1**, ngược lại đoán **0**.\n• 4 ô: **TN** (đoán 0 đúng), **TP** (đoán 1 đúng), **FP** (báo động giả), **FN** (bỏ sót).",
    ["**Các thước đo cốt lõi từ ma trận nhầm lẫn:**\n• **Precision:** trong số *đoán 1*, bao nhiêu phần là *thật sự 1*.\n• **Recall:** trong số *thật sự 1*, bắt được bao nhiêu phần.", "\\text{Err} = \\dfrac{FP + FN}{n},\\quad \\text{Precision} = \\dfrac{TP}{TP + FP},\\quad \\text{Recall} = \\dfrac{TP}{TP + FN}"],
    ["**Tổng tổn thất khi 2 loại lỗi khác chi phí:**\n• **Bẫy hạ ngưỡng:** khi giảm ngưỡng xuống, số mẫu đoán 1 **không bao giờ giảm** → **Recall không giảm**, nhưng **Precision** và **tổn thất $L$** có thể tăng hoặc giảm.", "L = c_{FP}\\cdot FP + c_{FN}\\cdot FN"],
    "**Python:**\n• `((p >= 0.3) & (y == 0)).sum()` → đếm số **FP** (dương tính giả).",
  ],
});

Object.assign(window.XSTK_THEORY_VIZ, {
  "11.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlTwo = activeIdx === 2 || activeIdx === 3;
      const yAt = x => 112 - 78 * Math.exp(-0.5 * ((x - 170) / 48) ** 2);
      const curve = (x0, x1) => {
        let s = '';
        for (let x = x0; x <= x1; x += 2) s += (x === x0 ? 'M' : 'L') + x + ' ' + yAt(x).toFixed(1) + ' ';
        return s;
      };
      const tail = (x0, x1) => `M${x0} 112 ` + curve(x0, x1).replace(/^M/, 'L') + `L${x1} 112 Z`;
      const cutR = hlTwo ? 256 : 242;
      const cutL = 84;
      return `<svg class="fl-viz" viewBox="0 0 340 142" role="img" aria-label="Miền bác bỏ t một phía và hai phía">
        <rect x="4" y="4" width="332" height="134" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="22" y1="112" x2="318" y2="112" stroke="var(--g)"/>
        ${hlTwo ? `<path d="${tail(26, cutL)}" fill="var(--err)" opacity=".65"/><line x1="${cutL}" y1="30" x2="${cutL}" y2="112" stroke="var(--err)" stroke-width="1.6" stroke-dasharray="4 3"/>` : ''}
        <path d="${tail(cutR, 314)}" fill="var(--main)" opacity=".65"/>
        <path d="${curve(26, 314)}" fill="none" stroke="var(--c5)" stroke-width="2"/>
        <line x1="${cutR}" y1="30" x2="${cutR}" y2="112" stroke="var(--main)" stroke-width="1.6" stroke-dasharray="4 3"/>
        <text x="170" y="128" class="vz-tag vz-kw" text-anchor="middle">${hlTwo ? '2 phía: |t| > 2,064 (ngưỡng chặt hơn)' : '1 phía: t > 1,711 (đuôi phải)'}</text>
      </svg>`;
    } },
  ],
  "11.2": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hl = activeIdx === 1 || activeIdx === 2;
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="Kiểm định z một tỷ lệ dùng SE theo p0">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="24" y1="70" x2="316" y2="70" stroke="var(--g)"/>
        <circle cx="126" cy="70" r="6" fill="var(--c5)"/>
        <circle cx="204" cy="70" r="6" fill="var(--main)"/>
        <line x1="252" y1="34" x2="252" y2="96" stroke="var(--err)" stroke-width="1.8" stroke-dasharray="4 3"/>
        ${_fo(74, 34, 104, 24, '', 'Mốc $p_0$')}
        ${_fo(152, 34, 104, 24, 'vz-kw', 'Mẫu $\\hat{p}$')}
        ${_fo(204, 10, 96, 22, 'vz-err', 'Ngưỡng $z_\\alpha$')}
        ${_fo(16, 100, 308, 22, hl ? 'vz-kw' : '', 'Mẫu số dùng $\\mathrm{SE}(p_0)$, không dùng $\\mathrm{SE}(\\hat{p})$')}
      </svg>`;
    } },
  ],
  "11.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlPow = activeIdx === 2;
      return `<svg class="fl-viz" viewBox="0 0 340 144" role="img" aria-label="Ma trận sai lầm loại I, II và lực kiểm định">
        <rect x="4" y="4" width="332" height="136" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <text x="145" y="24" class="vz-h">H₀ đúng</text><text x="266" y="24" class="vz-h">H₀ sai</text>
        <text x="48" y="60" class="vz-h" style="font-size:10.5px">Không bác bỏ</text><text x="48" y="108" class="vz-h" style="font-size:10.5px">Bác bỏ</text>
        <rect x="92" y="34" width="106" height="44" rx="5" fill="rgba(127,194,155,.15)" stroke="var(--c2)"/>
        <text x="145" y="60" class="vz-tag vz-ok" text-anchor="middle">Đúng (1−α)</text>
        <rect x="204" y="34" width="124" height="44" rx="5" fill="rgba(202,71,84,.16)" stroke="var(--err)"/>
        <text x="266" y="60" class="vz-tag vz-err" text-anchor="middle">Loại II (β · sót)</text>
        <rect x="92" y="86" width="106" height="44" rx="5" fill="rgba(202,71,84,.16)" stroke="var(--err)"/>
        <text x="145" y="112" class="vz-tag vz-err" text-anchor="middle">Loại I (α · giả)</text>
        <rect x="204" y="86" width="124" height="44" rx="5" fill="${hlPow ? 'rgba(226,183,20,.26)' : 'rgba(127,194,155,.18)'}" stroke="${hlPow ? 'var(--main)' : 'var(--c2)'}" stroke-width="${hlPow ? 2 : 1}"/>
        <text x="266" y="112" class="vz-tag${hlPow ? ' vz-kw' : ' vz-ok'}" text-anchor="middle">Lực (1−β)</text>
      </svg>`;
    } },
  ],
  "12.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 138" role="img" aria-label="Bảng kết quả tiềm năng và phản thực">
        <rect x="4" y="4" width="332" height="130" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="8" y1="30" x2="332" y2="30" stroke="var(--g)"/>
        <text x="48" y="21" class="vz-h">Z</text><text x="128" y="21" class="vz-h">Y(1)</text><text x="212" y="21" class="vz-h">Y(0)</text><text x="292" y="21" class="vz-h">τ = Y1−Y0</text>
        <text x="48" y="58" class="vz-t vz-kw">1</text>
        <rect x="92" y="40" width="72" height="26" rx="4" fill="rgba(127,194,155,.2)" stroke="var(--c2)"/>
        <text x="128" y="58" class="vz-t vz-ok">80</text>
        <text x="212" y="58" class="vz-t" opacity=".4">? (70)</text>
        <text x="292" y="58" class="vz-t">+10</text>
        <text x="48" y="96" class="vz-t">0</text>
        <text x="128" y="96" class="vz-t" opacity=".4">? (76)</text>
        <rect x="176" y="78" width="72" height="26" rx="4" fill="rgba(127,194,155,.2)" stroke="var(--c2)"/>
        <text x="212" y="96" class="vz-t vz-ok">72</text>
        <text x="292" y="96" class="vz-t">+4</text>
        <text x="170" y="124" class="vz-tag" text-anchor="middle">Thực tế luôn thiếu 1 trong 2 kết quả (phản thực)</text>
      </svg>`;
    } },
  ],
  "12.2": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const box = (x, title, sub, active) =>
        `<rect x="${x}" y="28" width="98" height="84" rx="7" fill="${active ? 'rgba(226,183,20,.16)' : 'var(--tint)'}" stroke="${active ? 'var(--main)' : 'var(--g)'}" stroke-width="${active ? 2 : 1}"/>` +
        `<text x="${x + 49}" y="58" class="vz-t${active ? ' vz-kw' : ''}" style="font-weight:700">${title}</text>` +
        `<text x="${x + 49}" y="80" class="vz-tag" text-anchor="middle">${sub}</text>`;
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="Ba giả định nhân quả">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        ${box(14, 'Positivity', 'chồng lấn > 0', activeIdx === 0)}
        ${box(121, 'Ignorability', 'không nhiễu ẩn', activeIdx === 1)}
        ${box(228, 'SUTVA', 'không lây chéo', activeIdx === 2)}
      </svg>`;
    } },
  ],
  "12.3": [
    { steps: [0, 1, 4], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="Thiết kế bắt chéo và ngẫu nhiên hóa thứ tự">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <rect x="16" y="22" width="144" height="34" rx="6" fill="rgba(226,183,20,.14)" stroke="var(--main)"/>
        <text x="88" y="43" class="vz-t vz-kw">Nửa 1: Mới → Cũ</text>
        <rect x="180" y="22" width="144" height="34" rx="6" fill="rgba(127,194,155,.14)" stroke="var(--c2)"/>
        <text x="252" y="43" class="vz-t vz-ok">Nửa 2: Cũ → Mới</text>
        ${_fo(16, 68, 308, 26, 'vz-ink', 'Mỗi người tạo 1 cặp đo: $D_i = T_{i,1} - T_{i,2}$')}
        <text x="170" y="114" class="vz-tag" text-anchor="middle">Ngẫu nhiên hóa thứ tự để tách hiệu ứng mệt/quen</text>
      </svg>`;
    } },
    { steps: [2, 3], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="Ngẫu nhiên hóa song song và tuân thủ">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <rect x="20" y="34" width="90" height="58" rx="6" fill="var(--tint)" stroke="var(--c5)"/>
        <text x="65" y="60" class="vz-t">Mẫu</text><text x="65" y="76" class="vz-tag" text-anchor="middle">bốc thăm 50%</text>
        <line x1="110" y1="50" x2="184" y2="34" stroke="var(--main)" stroke-width="2"/>
        <line x1="110" y1="74" x2="184" y2="90" stroke="var(--c2)" stroke-width="2"/>
        <rect x="184" y="18" width="136" height="36" rx="6" fill="rgba(226,183,20,.14)" stroke="var(--main)"/>
        <text x="252" y="40" class="vz-t vz-kw">Nhóm được gán Mới</text>
        <rect x="184" y="72" width="136" height="36" rx="6" fill="rgba(127,194,155,.14)" stroke="var(--c2)"/>
        <text x="252" y="94" class="vz-t vz-ok">Nhóm được gán Cũ</text>
        <text x="170" y="122" class="vz-tag" text-anchor="middle">Phân tích theo nhóm được gán để giữ cân bằng</text>
      </svg>`;
    } },
  ],
  "13.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      const hlIn = activeIdx === 0, hlOut = activeIdx === 1;
      return `<svg class="fl-viz" viewBox="0 0 340 138" role="img" aria-label="Hiệu lực nội tại và bên ngoài">
        <rect x="4" y="4" width="332" height="130" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <rect x="18" y="24" width="144" height="90" rx="7" fill="${hlIn ? 'rgba(226,183,20,.14)' : 'var(--tint)'}" stroke="${hlIn ? 'var(--main)' : 'var(--c2)'}"/>
        <text x="90" y="54" class="vz-t${hlIn ? ' vz-kw' : ''}">Gán ngẫu nhiên</text>
        <text x="90" y="74" class="vz-tag" text-anchor="middle">→ Hiệu lực nội tại</text>
        <text x="90" y="94" class="vz-tag${hlIn ? ' vz-ok' : ''}" text-anchor="middle">(suy luận nhân quả)</text>
        <rect x="178" y="24" width="144" height="90" rx="7" fill="${hlOut ? 'rgba(226,183,20,.14)' : 'var(--tint)'}" stroke="${hlOut ? 'var(--main)' : 'var(--c5)'}"/>
        <text x="250" y="54" class="vz-t${hlOut ? ' vz-kw' : ''}">Chọn mẫu NN</text>
        <text x="250" y="74" class="vz-tag" text-anchor="middle">→ Hiệu lực bên ngoài</text>
        <text x="250" y="94" class="vz-tag${hlOut ? ' vz-ok' : ''}" text-anchor="middle">(khái quát tổng thể)</text>
      </svg>`;
    } },
  ],
  "13.2": [
    { steps: [0, 3, 4], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 136" role="img" aria-label="Chồng lấn theo tầng tuổi và ô thiếu nhóm">
        <rect x="4" y="4" width="332" height="128" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <text x="148" y="23" class="vz-h">Thuốc Mới</text><text x="262" y="23" class="vz-h">Thuốc Cũ</text>
        <text x="48" y="56" class="vz-h" style="font-size:10.5px">Tầng trẻ</text>
        <rect x="96" y="34" width="104" height="34" rx="5" fill="rgba(127,194,155,.18)" stroke="var(--c2)"/>
        <text x="148" y="55" class="vz-tag vz-ok" text-anchor="middle">Có dữ liệu ✓</text>
        <rect x="210" y="34" width="104" height="34" rx="5" fill="rgba(127,194,155,.18)" stroke="var(--c2)"/>
        <text x="262" y="55" class="vz-tag vz-ok" text-anchor="middle">Có dữ liệu ✓</text>
        <text x="48" y="96" class="vz-h" style="font-size:10.5px">Tầng già</text>
        <rect x="96" y="74" width="104" height="34" rx="5" fill="rgba(202,71,84,.2)" stroke="var(--err)"/>
        <text x="148" y="95" class="vz-tag vz-err" text-anchor="middle">0 người ✗</text>
        <rect x="210" y="74" width="104" height="34" rx="5" fill="var(--tint)" stroke="var(--g)"/>
        <text x="262" y="95" class="vz-tag" text-anchor="middle">Có dữ liệu</text>
        <text x="170" y="123" class="vz-tag vz-kw" text-anchor="middle">Chỉ so sánh trực tiếp trong tầng có đủ hai nhóm</text>
      </svg>`;
    } },
    { steps: [1, 2], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="Mất cân bằng cơ cấu và chuẩn hóa theo tầng tuổi">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <text x="16" y="34" class="vz-tag">Nhóm Mới</text>
        <rect x="96" y="20" width="84" height="24" rx="4" fill="var(--main)"/>
        <rect x="184" y="20" width="126" height="24" rx="4" fill="var(--c5)"/>
        <text x="138" y="36" class="vz-tag" text-anchor="middle" style="fill:var(--bg)">40% trẻ</text>
        <text x="247" y="36" class="vz-tag" text-anchor="middle" style="fill:var(--bg)">60% già</text>
        <text x="16" y="74" class="vz-tag">Nhóm Cũ</text>
        <rect x="96" y="60" width="160" height="24" rx="4" fill="var(--main)"/>
        <rect x="260" y="60" width="50" height="24" rx="4" fill="var(--c5)"/>
        <text x="176" y="76" class="vz-tag" text-anchor="middle" style="fill:var(--bg)">76% trẻ</text>
        <text x="285" y="76" class="vz-tag" text-anchor="middle" style="fill:var(--bg)">24%</text>
        <text x="170" y="112" class="vz-tag vz-kw" text-anchor="middle">Mất cân bằng → phải chuẩn hóa cùng cơ cấu tuổi</text>
      </svg>`;
    } },
  ],
  "13.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="Thí nghiệm phân khối theo trọng số">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <rect x="24" y="28" width="132" height="62" rx="7" fill="var(--tint)" stroke="var(--c5)"/>
        <text x="90" y="52" class="vz-t">Khối cao (4 lớp)</text><text x="90" y="74" class="vz-tag vz-kw" text-anchor="middle">τ₁ = +4</text>
        <rect x="184" y="28" width="132" height="62" rx="7" fill="var(--tint)" stroke="var(--c2)"/>
        <text x="250" y="52" class="vz-t">Khối thấp (6 lớp)</text><text x="250" y="74" class="vz-tag vz-ok" text-anchor="middle">τ₂ = +6</text>
        <text x="170" y="114" class="vz-tag" text-anchor="middle">ATE = 0,4·4 + 0,6·6 = 5,2 (theo cơ cấu mẫu)</text>
      </svg>`;
    } },
  ],
  "13.4": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="So sánh tỷ lệ chuyển đổi A và B">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <text x="24" y="46" class="vz-t">A</text>
        <rect x="50" y="30" width="150" height="24" rx="4" fill="var(--c5)"/>
        <text x="210" y="47" class="vz-tag">7,5% (90/1200)</text>
        <text x="24" y="88" class="vz-t vz-kw">B</text>
        <rect x="50" y="72" width="210" height="24" rx="4" fill="var(--main)"/>
        <text x="268" y="89" class="vz-tag vz-kw">10,5%</text>
        <text x="170" y="118" class="vz-tag" text-anchor="middle">+3 điểm % tuyệt đối · +40% tương đối</text>
      </svg>`;
    } },
  ],
  "13.5": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 138" role="img" aria-label="Thuần tập và bệnh chứng">
        <rect x="4" y="4" width="332" height="130" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <rect x="18" y="22" width="144" height="94" rx="7" fill="var(--tint)" stroke="var(--c2)"/>
        <text x="90" y="48" class="vz-t vz-ok">Thuần tập</text>
        <text x="90" y="70" class="vz-tag" text-anchor="middle">Phơi nhiễm → Bệnh</text>
        <text x="90" y="94" class="vz-tag vz-ok" text-anchor="middle">Tính được RR &amp; OR</text>
        <rect x="178" y="22" width="144" height="94" rx="7" fill="var(--tint)" stroke="var(--main)"/>
        <text x="250" y="46" class="vz-t vz-kw">Bệnh – chứng</text>
        <text x="250" y="66" class="vz-tag" text-anchor="middle">Bệnh → Hỏi lại</text>
        ${_fo(182, 76, 136, 36, 'vz-kw', 'Chỉ tính $\\mathrm{OR} = \\dfrac{ad}{bc}$')}
      </svg>`;
    } },
  ],
  "14.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 132" role="img" aria-label="Kiểm định t cho tương quan Pearson">
        <rect x="4" y="4" width="332" height="124" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="28" y1="68" x2="312" y2="68" stroke="var(--g)"/>
        <line x1="90" y1="30" x2="90" y2="94" stroke="var(--err)" stroke-width="1.6" stroke-dasharray="4 3"/>
        <line x1="250" y1="30" x2="250" y2="94" stroke="var(--err)" stroke-width="1.6" stroke-dasharray="4 3"/>
        <circle cx="170" cy="68" r="5" fill="var(--c5)"/>
        <text x="90" y="24" class="vz-tag vz-err" text-anchor="middle">−t*</text>
        <text x="170" y="52" class="vz-tag" text-anchor="middle">ρ = 0</text>
        <text x="250" y="24" class="vz-tag vz-err" text-anchor="middle">+t*</text>
        ${_fo(8, 98, 324, 24, 'vz-kw', 'Cỡ mẫu $n = \\sum f_i$ ($\\mathrm{df} = n - 2$), không phải số hàng!')}
      </svg>`;
    } },
  ],
  "14.2": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 130" role="img" aria-label="Biểu diễn R² = 1 - RSS/TSS">
        <rect x="4" y="4" width="332" height="122" rx="8" fill="var(--card)" stroke="var(--g)"/>
        ${_fo(20, 22, 160, 20, 'left', 'TSS (so với $\\bar{y}$)')}
        <rect x="20" y="46" width="300" height="24" rx="4" fill="var(--c5)" opacity=".55"/>
        ${_fo(20, 76, 220, 20, 'left vz-kw', 'Phần giải thích được ($R^2$)')}
        <rect x="20" y="100" width="210" height="20" rx="4" fill="var(--main)"/>
        <rect x="230" y="100" width="90" height="20" rx="4" fill="var(--err)"/>
        <text x="275" y="114" class="vz-tag" text-anchor="middle" style="fill:var(--bg)">RSS</text>
      </svg>`;
    } },
  ],
  "14.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 128" role="img" aria-label="RSE khác RSS khi n khác nhau">
        <rect x="4" y="4" width="332" height="120" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <rect x="24" y="28" width="132" height="62" rx="7" fill="rgba(127,194,155,.15)" stroke="var(--c2)"/>
        <text x="90" y="52" class="vz-t">A: n = 32</text><text x="90" y="74" class="vz-tag vz-ok" text-anchor="middle">RSS=120 → RSE=2</text>
        <rect x="184" y="28" width="132" height="62" rx="7" fill="rgba(202,71,84,.16)" stroke="var(--err)"/>
        <text x="250" y="52" class="vz-t">B: n = 12</text><text x="250" y="74" class="vz-tag vz-err" text-anchor="middle">RSS=90 → RSE=3</text>
        <text x="170" y="112" class="vz-tag vz-kw" text-anchor="middle">Cùng R² = 0,8 nhưng B phân tán lớn hơn!</text>
      </svg>`;
    } },
  ],
  "15.1": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 144" role="img" aria-label="Đường cong RMSE Train và ngoài mẫu">
        <rect x="4" y="4" width="332" height="136" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="34" y1="116" x2="312" y2="116" stroke="var(--g)"/>
        <polyline points="50,74 112,92 174,102 236,109 298,113" fill="none" stroke="var(--c2)" stroke-width="2.2"/>
        <polyline points="50,70 112,86 174,98 236,52 298,24" fill="none" stroke="var(--err)" stroke-width="2.2"/>
        <circle cx="174" cy="98" r="5.5" fill="var(--main)"/>
        <text x="174" y="130" class="vz-tag vz-kw" text-anchor="middle">Bậc 4 tối ưu · ≥ 8 quá khớp mạnh</text>
        <text x="298" y="18" class="vz-tag vz-err" text-anchor="end">Ngoài mẫu</text>
        <text x="298" y="106" class="vz-tag vz-ok" text-anchor="end">Train</text>
      </svg>`;
    } },
  ],
  "15.2": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      let path = '';
      for (let x = 28; x <= 312; x += 4) {
        const z = (x - 170) / 38;
        const p = 1 / (1 + Math.exp(-z));
        path += (x === 28 ? 'M' : 'L') + x + ' ' + (108 - p * 84).toFixed(1) + ' ';
      }
      return `<svg class="fl-viz" viewBox="0 0 340 158" role="img" aria-label="Hàm sigmoid trong hồi quy logistic">
        <rect x="4" y="4" width="332" height="150" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <line x1="24" y1="108" x2="316" y2="108" stroke="var(--g)"/>
        <line x1="24" y1="45" x2="316" y2="45" stroke="var(--err)" stroke-width="1.2" stroke-dasharray="4 3"/>
        <path d="${path}" fill="none" stroke="var(--main)" stroke-width="2.4"/>
        <text x="312" y="40" class="vz-tag vz-err" text-anchor="end">p = 0,75</text>
        ${_fo(8, 112, 324, 38, 'vz-ink', '$p = \\dfrac{1}{1 + e^{-\\eta}}$ luôn nằm trong $(0, 1)$')}
      </svg>`;
    } },
  ],
  "15.3": [
    { steps: [0, 1, 2, 3, 4], render: activeIdx => {
      return `<svg class="fl-viz" viewBox="0 0 340 138" role="img" aria-label="Ma trận nhầm lẫn 2x2">
        <rect x="4" y="4" width="332" height="130" rx="8" fill="var(--card)" stroke="var(--g)"/>
        <text x="150" y="24" class="vz-h">Đoán 0</text><text x="262" y="24" class="vz-h">Đoán 1</text>
        <text x="52" y="62" class="vz-h">Thật 0</text><text x="52" y="104" class="vz-h">Thật 1</text>
        <rect x="102" y="34" width="98" height="42" rx="5" fill="rgba(127,194,155,.15)" stroke="var(--c2)"/>
        <text x="151" y="59" class="vz-tag vz-ok" text-anchor="middle">TN</text>
        <rect x="210" y="34" width="114" height="42" rx="5" fill="rgba(202,71,84,.16)" stroke="var(--err)"/>
        <text x="267" y="59" class="vz-tag vz-err" text-anchor="middle">FP (giả +)</text>
        <rect x="102" y="84" width="98" height="42" rx="5" fill="rgba(202,71,84,.16)" stroke="var(--err)"/>
        <text x="151" y="109" class="vz-tag vz-err" text-anchor="middle">FN (bỏ sót)</text>
        <rect x="210" y="84" width="114" height="42" rx="5" fill="rgba(226,183,20,.2)" stroke="var(--main)"/>
        <text x="267" y="109" class="vz-tag vz-kw" text-anchor="middle">TP (đúng +)</text>
      </svg>`;
    } },
  ],
});

/* ---------- Diễn giải ký hiệu từng công thức (hiển thị ngay dưới LaTeX) ---------- */
(function(){
  const EXP = {
    "1.1|2": "**Trong đó:** $N$ = tổng số hàng (tổng số lượt đo); $n_i$ = số lượt đo của đơn vị/nhóm thứ $i$.\n**Áp dụng khi:** Đề cho nhiều nhóm/đơn vị với số lượt đo $n_i$ khác nhau và hỏi tổng số hàng của bảng dữ liệu gọn (tidy data).",
    "1.1|3": "**Trong đó:** $n_j$ = cỡ nhóm $j$; $\\bar x_j$ = trung bình riêng nhóm $j$; $k$ = số nhóm; $\\bar x_{\\text{gộp}}$ = trung bình tính đều theo **lượt đo**; $\\bar x_{\\text{đều}}$ = trung bình tính đều theo **nhóm**.\n**Áp dụng khi:** Cần phân biệt trung bình theo **mỗi lượt đo** ($\\bar x_{\\text{gộp}}$) với trung bình công bằng theo **mỗi nhóm/người** ($\\bar x_{\\text{đều}}$).",
    "1.2|3": "**Trong đó:** $\\hat p$ = tỷ lệ mẫu của biến phân loại; $x_i$ = giá trị đo của quan sát thứ $i$; $n$ = số quan sát hợp lệ (đã loại giá trị thiếu).\n**Áp dụng khi:** Đã xác định đúng kiểu biến: biến phân loại tính $\\hat p$, biến định lượng tính $\\bar x$ (loại bỏ giá trị thiếu, không cộng mã ID).",
    "1.3|2": "**Trong đó:** $n_j$ = số người trong nhóm $j$; $\\bar x_j$ = trung bình nhóm $j$; mẫu số $\\sum_j n_j$ là tổng số người cả hai nhóm gộp lại.\n**Áp dụng khi:** Đề cho trung bình riêng từng nhóm và cỡ nhóm, yêu cầu tính trung bình chung của toàn bộ dữ liệu.",
    "2.1|1": "**Trong đó:** $A$ = biến cố cần hỏi; $B$ = điều kiện đã biết; $n(A\\cap B)$ = số phần tử thỏa cả $A$ lẫn $B$; $n(B)$ = tổng số phần tử thỏa điều kiện $B$ (mẫu số).\n**Áp dụng khi:** Đề có từ khóa điều kiện *“biết rằng”, “trong số”, “nếu là”* — phải thu hẹp mẫu số về đúng nhóm $B$.",
    "2.1|3": "**Trong đó:** $n_1, n_2$ = cỡ 2 nhóm con; $p_1, p_2$ = tỷ lệ tương ứng trong từng nhóm; $p$ = tỷ lệ gộp của cả hai nhóm.\n**Áp dụng khi:** Biết tỷ lệ $p_1, p_2$ và cỡ mẫu $n_1, n_2$ của hai nhóm rời nhau, cần tính tỷ lệ chung khi gộp lại.",
    "2.2|0": "**Trong đó:** $x_i$ = giá trị quan sát thứ $i$; $n$ = cỡ mẫu; $\\bar x$ = trung bình mẫu (cùng đơn vị với $x_i$).\n**Áp dụng khi:** Muốn đo mức độ điển hình của biến định lượng khi dữ liệu không bị ngoại lai kéo lệch quá mạnh.",
    "2.2|1": "**Trong đó:** $SS$ = tổng bình phương độ lệch so với trung bình $\\bar x$ (luôn $\\ge 0$, càng lớn dữ liệu càng trải rộng).\n**Áp dụng khi:** Bước trung gian tính phương sai/độ lệch chuẩn mẫu, hoặc đo tổng độ phân tán quanh tâm $\\bar x$.",
    "2.2|2": "**Trong đó:** $s^2$ = phương sai mẫu (đơn vị bình phương); $s$ = độ lệch chuẩn mẫu (cùng đơn vị với dữ liệu); chia $n-1$ để ước lượng không chệch phương sai tổng thể.\n**Áp dụng khi:** Muốn so sánh độ biến thiên (độ trải rộng) của **một mẫu** dữ liệu định lượng ($s$ có cùng đơn vị với dữ liệu).",
    "2.3|0": "**Trong đó:** $Q_1$ = tứ phân vị thứ nhất (mốc 25%); $Q_3$ = tứ phân vị thứ ba (mốc 75%); $\\mathrm{IQR}$ = độ rộng 50% dữ liệu ở giữa (không bị kéo bởi ngoại lai).\n**Áp dụng khi:** Dữ liệu lệch mạnh hoặc có ngoại lai — dùng $\\mathrm{IQR}$ thay cho độ lệch chuẩn $s$ để đo độ trải 50% giữa.",
    "2.3|1": "**Trong đó:** $U$ = hàng rào trên (upper fence); mọi điểm lớn hơn $U$ bị gắn cờ ngoại lai trên (tương tự hàng rào dưới $L = Q_1 - 1{,}5\\,\\mathrm{IQR}$).\n**Áp dụng khi:** Cần kiểm tra xem một giá trị lớn bất thường có bị xem là **ngoại lai trên** theo quy tắc boxplot $1{,}5\\,\\mathrm{IQR}$ hay không.",
    "2.3|3": "**Trong đó:** $m$ = ngưỡng/giá trị nhỏ nhất xét đến; $n$ = số quan sát; nếu mọi $x_i \\ge m$ (và không âm) thì tổng luôn ít nhất bằng $n\\cdot m$.\n**Áp dụng khi:** Cần chặn dưới nhanh cho tổng hoặc trung bình khi biết mọi quan sát đều đạt ít nhất mốc $m$.",
    "3.1|0": "**Trong đó:** $y$ = giá trị thật của cột; $h$ = mốc cắt gốc trục tung; $h_{\\text{thấy}}$ = chiều cao cột người đọc nhìn thấy trên biểu đồ bị cắt trục.\n**Áp dụng khi:** Khi đọc biểu đồ cột bị **cắt gốc trục tung** (bắt đầu từ $h > 0$) để thấy chiều cao thị giác bị bóp méo bao nhiêu.",
    "3.1|1": "**Trong đó:** $y_1, y_2$ = giá trị thật của hai cột; $h > 0$ = mốc bắt đầu trục tung — cắt trục làm tỷ lệ chiều cao bị phóng đại so với tỷ lệ thật.\n**Áp dụng khi:** Cần chứng minh tỷ lệ nhìn thấy giữa hai cột khác với tỷ lệ giá trị thật do trục tung không bắt đầu từ $0$.",
    "3.2|1": "**Trong đó:** $\\bar x_g, \\bar y_g$ = trung bình của biến $x$ và biến $y$ trong riêng nhóm $g$ (tâm cụm của nhóm $g$ trên biểu đồ phân tán).\n**Áp dụng khi:** So sánh vị trí trung tâm của nhiều nhóm trên biểu đồ phân tán hai biến $(x, y)$.",
    "3.3|1": "**Trong đó:** $k_g$ = số ca có đặc điểm cần đếm trong nhóm $g$; $n_g$ = tổng số ca của nhóm $g$; $p_g$ = tỷ lệ có điều kiện trong nhóm $g$.\n**Áp dụng khi:** Đọc bảng tần số hai chiều theo **từng nhóm riêng** (dùng đúng cỡ nhóm $n_g$ làm mẫu số).",
    "4.1|0": "**Trong đó:** $\\bar x, \\bar y$ = trung bình của $x$ và $y$; $S_{xx}$ = tổng bình phương độ lệch của $x$; $S_{xy}$ = tổng tích độ lệch giữa $x$ và $y$ (dấu quyết định chiều dốc).\n**Áp dụng khi:** Bước đầu tiên khi đề cho dãy cặp $(x_i, y_i)$ và yêu cầu tìm đường hồi quy OLS hoặc hệ số tương quan $r$.",
    "4.1|1": "**Trong đó:** $b$ = hệ số góc (khi $x$ tăng 1 đơn vị thì $\\hat y$ đổi $b$ đơn vị); $a$ = hệ số chặn (giá trị dự đoán tại $x=0$); $\\hat y$ = giá trị $y$ dự đoán.\n**Áp dụng khi:** Muốn lập phương trình dự đoán tuyến tính $\\hat y = a + bx$ từ dữ liệu mẫu (biết $S_{xx}, S_{xy}, \\bar x, \\bar y$).",
    "4.1|2": "**Trong đó:** $y_i$ = giá trị thật; $\\hat y_i$ = giá trị dự đoán; $e_i$ = phần dư (dương = thật cao hơn đường); $\\mathrm{SSE}$ = tổng bình phương sai số cần cực tiểu hóa.\n**Áp dụng khi:** Cần kiểm tra mô hình dự đoán cao hay thấp hơn thực tế bao nhiêu tại điểm $i$, hoặc tính tổng bình phương sai số.",
    "4.2|1": "**Trong đó:** $a$ = hệ số chặn khi $x=0, D=0$; $b$ = tác động của $x$ (khi giữ $D$ cố định); $D\\in\\{0,1\\}$ = biến giả chỉ nhóm; $c$ = mức chênh của nhóm $D=1$ so với nhóm $D=0$.\n**Áp dụng khi:** Có **thêm một biến phân loại nhị phân** (vd: nam/nữ, cũ/mới) và muốn tách đường hồi quy song song cho hai nhóm.",
    "4.2|2": "**Trong đó:** Điều kiện tối ưu OLS — phần dư có tổng bằng $0$ và trực giao (không tương quan tuyến tính) với từng biến giải thích $x_i, D_i$.\n**Áp dụng khi:** Kiểm tra nhanh tính đúng đắn của nghiệm hồi quy OLS hoặc giải bài tìm phần dư còn thiếu.",
    "4.3|0": "**Trong đó:** $S_{xy}$ = hiệp phương sai chưa chia; $S_{xx}, S_{yy}$ = tổng bình phương độ lệch của $x$ và $y$; $r\\in[-1,1]$ = hệ số tương quan tuyến tính Pearson (không có đơn vị).\n**Áp dụng khi:** Muốn đo **độ mạnh và chiều** của mối liên hệ **tuyến tính** giữa hai biến định lượng (không bị ảnh hưởng bởi đổi đơn vị).",
    "5.1|0": "**Trong đó:** $A\\cup B$ = ít nhất một trong hai xảy ra; $A\\cap B$ = cả hai cùng xảy ra (trừ một lần để không đếm lặp phần giao).\n**Áp dụng khi:** Tính xác suất *“ít nhất một trong hai”* ($A$ hoặc $B$) khi hai biến cố có thể xảy ra đồng thời.",
    "5.1|2": "**Trong đó:** Hai biến cố $A, B$ **độc lập** khi biết $A$ xảy ra không làm đổi xác suất xảy ra $B$ (dùng tích trực tiếp chỉ đúng khi độc lập).\n**Áp dụng khi:** Đề hỏi hai biến cố $A, B$ có **độc lập** hay không, hoặc cho phép nhân xác suất $P(A)P(B)$ khi đã biết độc lập.",
    "5.2|0": "**Trong đó:** $P(B\\mid A)$ = xác suất $B$ xảy ra sau khi $A$ đã xảy ra; đúng cho **mọi** cặp biến cố, kể cả không độc lập.\n**Áp dụng khi:** Tính xác suất *“cả hai cùng xảy ra”* theo từng bước/nhánh cây (nhất là rút **không hoàn lại** hoặc có phụ thuộc).",
    "5.2|2": "**Trong đó:** $P(A\\cap B)$ = xác suất đồng thời cả $A$ và $B$; $P(B)$ = xác suất biến cố điều kiện (luôn yêu cầu $P(B) > 0$).\n**Áp dụng khi:** Đề hỏi xác suất $A$ *khi biết trước $B$ đã xảy ra* và biết xác suất giao $P(A\\cap B)$ cùng $P(B)$.",
    "5.3|0": "**Trong đó:** $\\{A_i\\}$ = các nhánh phân hoạch đầy đủ (xung khắc đôi một và phủ kín không gian mẫu); $P(F\\mid A_i)$ = xác suất gặp kết quả $F$ ở nhánh $i$.\n**Áp dụng khi:** Tính xác suất một kết quả cuối $F$ khi $F$ có thể xảy ra từ **nhiều nguồn/nhánh** khác nhau ($A_1, A_2, \\dots$).",
    "5.3|1": "**Trong đó:** $P(A_k)$ = xác suất tiên nghiệm (trước khi biết $F$); $P(F\\mid A_k)$ = độ hợp lý; $P(A_k\\mid F)$ = xác suất hậu nghiệm (cập nhật sau khi thấy $F$).\n**Áp dụng khi:** Đề **hỏi ngược nguyên nhân**: đã thấy kết quả $F$ rồi, hỏi xác suất nó xuất phát từ nhánh $A_k$ là bao nhiêu.",
    "6.1|0": "**Trong đó:** $F_X(k)$ = hàm phân phối tích lũy tại mốc $k$; $P(X=j)$ = xác suất rời rạc tại từng giá trị $j$ nhỏ hơn hoặc bằng $k$.\n**Áp dụng khi:** Cần tính xác suất $P(X \\le k)$ (cộng dồn) hoặc dựng bảng CDF từ bảng PMF của biến rời rạc.",
    "6.1|1": "**Trong đó:** $F_X(k)$ = tích lũy đến $k$; $F_X(k-1)$ = tích lũy đến mốc ngay trước $k$ (phần chênh lệch chính là xác suất đúng bằng $k$).\n**Áp dụng khi:** Đề cho bảng CDF $F_X(k)$ và hỏi xác suất rơi **đúng bằng** một mốc $k$ duy nhất.",
    "6.1|2": "**Trong đó:** $m$ = ngưỡng điều kiện cắt trên; tử là xác suất tại $k$ (với $k\\le m$), mẫu là tổng xác suất các mốc thỏa điều kiện.\n**Áp dụng khi:** Đề cho biến rời rạc kèm điều kiện cắt trên ($X \\le m$) và hỏi xác suất tại một giá trị $k$ cụ thể.",
    "6.2|0": "**Trong đó:** $n$ = tổng số lần thử; $k$ = số lần thành công muốn đếm; $p$ = xác suất thành công mỗi lần; $\\binom{n}{k} = \\dfrac{n!}{k!(n-k)!}$ = số cách chọn $k$ vị trí thành công trong $n$ lần.",
    "6.2|1": "**Trong đó:** Tử số = (số cách chọn $k$ phần tử đặc biệt từ $K$) $\\times$ (số cách chọn $n-k$ phần tử còn lại từ $N-K$); Mẫu số = tổng số cách chọn $n$ phần tử từ $N$.",
    "6.2|2": "**Trong đó:** $\\lambda$ = số sự kiện trung bình trong khoảng đang xét ($\\lambda = \\text{tốc độ} \\times \\text{độ dài khoảng}$); $k$ = số sự kiện đếm được.\n• **Mẹo thi:** hỏi *\"ít nhất 1\"* ($X\\ge 1$) luôn tính ngược: $1 - P(X=0) = 1 - e^{-\\lambda}$.",
    "6.3|0": "**Trong đó:** $m$ = ngưỡng điều kiện biết trước (vd: $m=1$ là biết có ít nhất 1 sự kiện); $P(X\\ge m) = 1 - P(X < m)$ là xác suất chuẩn hóa lại mẫu số.\n**Áp dụng khi:** Biến Poisson $X$ đã được lọc theo điều kiện (vd: biết có ít nhất $m$ sự kiện) rồi mới hỏi xác suất $X = 2$.",
    "7.1|0": "**Trong đó:** $f(x) \\ge 0$ = hàm mật độ xác suất (đơn vị là $1/$đơn vị của $x$); tổng diện tích dưới đường cong trên toàn trục số bằng $1$.\n**Áp dụng khi:** Đề cho hàm mật độ $f(x)$ chứa hằng số chưa biết $c$ — lấy tích phân bằng $1$ để tìm $c$.",
    "7.1|1": "**Trong đó:** $F(x)$ = diện tích từ $-\\infty$ đến $x$; với biến liên tục thì dấu $<$ hay $\\le$ đều cho cùng xác suất vì $P(X=a)=0$.\n**Áp dụng khi:** Chuyển từ mật độ $f(x)$ sang tích lũy $F(x)$ hoặc tính xác suất biến liên tục rơi vào khoảng $(a, b]$.",
    "7.1|2": "**Trong đó:** $E(X)$ = giá trị trung bình kỳ vọng; $E(X^2) = \\int x^2 f(x)\\,dx$; $\\mathrm{Var}(X)$ = phương sai (đo mức độ phân tán quanh $E(X)$).\n**Áp dụng khi:** Cần tìm giá trị kỳ vọng (trung bình lý thuyết) và độ phân tán (phương sai) của biến liên tục.",
    "7.2|0": "**Trong đó:** $[a, b]$ = toàn bộ miền giá trị có thể của $X$; $[c, d] \\subseteq [a, b]$ = đoạn con cần tính xác suất.\n**Áp dụng khi:** Mọi giá trị trong đoạn $[a, b]$ có **khả năng xảy ra như nhau** (mật độ phẳng đều).",
    "7.2|1": "**Trong đó:** $\\mu$ = trung bình tổng thể; $\\sigma > 0$ = độ lệch chuẩn tổng thể; $Z$ = số độ lệch chuẩn cách $\\mu$; $\\Phi(z) = P(Z\\le z)$ tra bảng chuẩn tắc.\n**Áp dụng khi:** Biến $X \\sim N(\\mu, \\sigma^2)$, cần tính xác suất $P(X \\le x)$ bằng cách tra bảng chuẩn tắc $\\Phi(z)$.",
    "7.2|2": "**Trong đó:** $z_a = (a-\\mu)/\\sigma$ và $z_b = (b-\\mu)/\\sigma$ là hai mốc đã chuẩn hóa; dùng $1-\\Phi(z)$ khi hỏi lớn hơn $x$.\n**Áp dụng khi:** Cần tính xác suất biến chuẩn nằm trong **một đoạn** $[a, b]$ hoặc vượt **đuôi phải** ($X > x$).",
    "7.3|0": "**Trong đó:** $M_n = \\frac{1}{n}\\sum_{i=1}^n X_i$ = trung bình mẫu cỡ $n$; $\\mu, \\sigma^2$ = trung bình và phương sai của từng quan sát đơn lẻ.\n**Áp dụng khi:** Chuyển từ một quan sát đơn lẻ $X$ sang **trung bình mẫu** $M_n$ của $n$ phép đo độc lập cùng phân phối.",
    "7.3|1": "**Trong đó:** $h > 0$ = ngưỡng sai lệch muốn chặn; $\\sigma^2$ = phương sai gốc; $n$ = cỡ mẫu (cận trên giảm tỷ lệ nghịch với $n$).\n**Áp dụng khi:** **Không biết** phân phối gốc có chuẩn hay không, nhưng đề yêu cầu **chặn trên** xác suất $M_n$ lệch khỏi $\\mu$.",
    "7.3|2": "**Trong đó:** $c$ = mốc cần tính xác suất; $\\sigma/\\sqrt{n}$ = sai số chuẩn của trung bình mẫu $M_n$; xấp xỉ càng sát khi $n$ càng lớn.\n**Áp dụng khi:** Cỡ mẫu **$n$ đủ lớn** (thường $n \\ge 30$), cần xấp xỉ xác suất của trung bình mẫu $M_n$ bằng bảng chuẩn tắc $\\Phi$.",
    "8.1|1": "**Trong đó:** $k$ = ngưỡng cần đạt; tử là số trường hợp thỏa **đồng thời** cả $X\\ge k$ và điều kiện; mẫu là tổng số trường hợp thỏa điều kiện.\n**Áp dụng khi:** Đề hỏi xác suất vượt ngưỡng $X \\ge k$ nhưng **chỉ xét trong nhóm con** thỏa một điều kiện cho trước.",
    "8.2|1": "**Trong đó:** $A$ = trạng thái thật (vd: có bệnh); $A^c$ = không $A$; $E$ = bằng chứng/kết quả test; $P(E\\mid A)$ = độ nhạy; $P(E\\mid A^c)$ = tỷ lệ dương tính giả.\n**Áp dụng khi:** Bài xét nghiệm/báo động: biết tỷ lệ nền $P(A)$, độ nhạy $P(E\\mid A)$ và dương giả $P(E\\mid A^c)$, hỏi **thật sự là $A$ khi test dương** (PPV).",
    "8.2|2": "**Trong đó:** $P(A^c\\mid E)$ = xác suất thật sự **không** bị $A$ dù đã thấy dấu hiệu $E$ (luôn bù với $P(A\\mid E)$ để tổng bằng $1$).\n**Áp dụng khi:** Đã tính được $P(A\\mid E)$ và cần xác suất **báo động giả sau khi thấy dấu hiệu $E$**.",
    "8.3|0": "**Trong đó:** $x_i$ = mức lãi/lỗ (ghi âm nếu lỗ) ở trường hợp $i$; $p_i$ = xác suất xảy ra trường hợp $i$; $E(X^2) = \\sum x_i^2 p_i$.\n**Áp dụng khi:** Bài toán tài chính/bảo hiểm/máy móc: tính lãi/lỗ kỳ vọng và rủi ro (phương sai) cho **một đơn vị**.",
    "8.3|1": "**Trong đó:** $S = X_1 + \\dots + X_n$ = tổng lãi/lỗ của $n$ máy độc lập; $\\mathrm{SD}(S) = \\sqrt{\\mathrm{Var}(S)}$ chỉ tăng theo $\\sqrt{n}$ chứ không tăng theo $n$.\n**Áp dụng khi:** Gộp **$n$ máy/hợp đồng độc lập** giống nhau — cần tìm kỳ vọng, phương sai và độ lệch chuẩn của **tổng**.",
    "9.1|0": "**Trong đó:** $x_i$ = giá trị mẫu thứ $i$; $\\bar x$ = trung bình mẫu; $n$ = cỡ mẫu; chia $n-1$ để tính phương sai mẫu không chệch.\n**Áp dụng khi:** Chưa biết phương sai tổng thể $\\sigma^2$, phải ước lượng từ mẫu để tính $s$ trước khi lập CI hoặc kiểm định $t$.",
    "9.1|1": "**Trong đó:** $t_{\\alpha/2,\\,n-1}$ = giá trị tới hạn phân phối $t$ với bậc tự do $n-1$ (ứng mức tin cậy $1-\\alpha$); $s/\\sqrt{n}$ = sai số chuẩn (SE).\n**Áp dụng khi:** Lập **khoảng tin cậy $(1-\\alpha)$ cho trung bình $\\mu$** khi **chưa biết $\\sigma$** (mẫu gần chuẩn hoặc $n$ đủ lớn).",
    "9.2|0": "**Trong đó:** $n$ = cỡ mẫu; $\\hat p = k/n$ = tỷ lệ thành công trong mẫu; cả số thành công và thất bại đều phải từ $10$ trở lên mới xấp xỉ chuẩn được.\n**Áp dụng khi:** Kiểm tra điều kiện **trước khi** dùng công thức khoảng tin cậy $z$ cho tỷ lệ $p$.",
    "9.2|1": "**Trong đó:** $\\hat p$ = tỷ lệ mẫu; $z_{\\alpha/2}$ = hệ số chuẩn tắc (95% là $1{,}96$; 99% là $2{,}576$); căn thức là sai số chuẩn $\\mathrm{SE}(\\hat p)$.\n**Áp dụng khi:** Lập **khoảng tin cậy $(1-\\alpha)$ cho một tỷ lệ $p$** khi đã thỏa $n\\hat p \\ge 10$ và $n(1-\\hat p) \\ge 10$.",
    "9.2|2": "**Trong đó:** $L$ = cận dưới và $U$ = cận trên của $\\mathrm{CI}(p)$; khi chuyển sang phần bù $1-p$ thì đảo thứ tự cận ($1-U$ là cận dưới mới).\n**Áp dụng khi:** Đã có $\\mathrm{CI}(p) = [L, U]$ và đề hỏi ngay khoảng tin cậy cho **tỷ lệ ngược lại** $1-p$.",
    "9.3|0": "**Trong đó:** $\\mathrm{ME}$ = biên sai số (nửa độ rộng khoảng tin cậy); $z^*$ = hệ số tới hạn theo mức tin cậy; muốn giảm $\\mathrm{ME}$ xuống $k$ lần phải tăng $n$ lên $k^2$ lần.\n**Áp dụng khi:** Cần tính **cỡ mẫu $n$ tối thiểu** để biên sai số $\\mathrm{ME}$ giảm xuống một mức mong muốn.",
    "10.1|0": "**Trong đó:** $n$ = số phần tử mẫu gốc; $N_{\\text{dãy}}$ = tổng số mẫu bootstrap có thứ tự khác nhau có thể rút ra (có hoàn lại).\n**Áp dụng khi:** Đề hỏi có bao nhiêu cách rút lại mẫu bootstrap có thứ tự từ một mẫu gốc cỡ $n$.",
    "10.2|0": "**Trong đó:** $\\mathrm{SE}_{\\text{boot}}$ = sai số chuẩn ước lượng trực tiếp từ độ lệch chuẩn của các giá trị thống kê tính trên nhiều lần rút lại.\n**Áp dụng khi:** Không có công thức $\\mathrm{SE}$ giải tích (hoặc phân phối lệch/mẫu nhỏ) — ước lượng độ dao động bằng mô phỏng bootstrap.",
    "10.3|0": "**Trong đó:** $k$ = số thành công quan sát được; $P_{H_0}$ = xác suất tính dưới giả thuyết không $H_0$; kiểm định 2 phía lấy đuôi nhỏ hơn nhân 2 (không vượt quá $1$).\n**Áp dụng khi:** Kiểm định tỷ lệ **mẫu nhỏ** (chưa thỏa điều kiện chuẩn) bằng phân phối nhị thức chính xác dưới $H_0$.",
    "11.1|0": "**Trong đó:** $\\bar x$ = trung bình mẫu; $\\mu_0$ = giá trị trung bình giả định trong $H_0$; $s$ = độ lệch chuẩn mẫu; $n$ = cỡ mẫu; $t$ theo phân phối Student bậc tự do $n-1$.\n**Áp dụng khi:** Kiểm định giả thuyết cho **một trung bình $\\mu = \\mu_0$** khi **chưa biết $\\sigma$**.",
    "11.2|0": "**Trong đó:** $n$ = cỡ mẫu; $p_0$ = tỷ lệ giả định dưới $H_0$ (khác với CI ở chỗ kiểm điều kiện bằng $p_0$, không dùng $\\hat p$).\n**Áp dụng khi:** Kiểm tra điều kiện **trước khi** dùng kiểm định $z$ cho một tỷ lệ (luôn kiểm theo $p_0$, không theo $\\hat p$).",
    "11.2|1": "**Trong đó:** $\\hat p = k/n$ = tỷ lệ mẫu; $p_0$ = tỷ lệ trong $H_0$; mẫu số là sai số chuẩn tính dưới giả định $H_0$ đúng.\n**Áp dụng khi:** Kiểm định giả thuyết cho **một tỷ lệ $H_0: p = p_0$** khi $np_0 \\ge 10$ và $n(1-p_0) \\ge 10$.",
    "11.2|2": "**Trong đó:** $k$ = số thành công quan sát; $z_\\alpha$ = mốc tới hạn một phía ứng mức ý nghĩa $\\alpha$; $np_0$ là kỳ vọng và $\\sqrt{np_0(1-p_0)}$ là độ lệch chuẩn dưới $H_0$.\n**Áp dụng khi:** Đề hỏi cần ít nhất **bao nhiêu ca thành công $k$** để đủ bằng chứng bác bỏ $H_0$ ở mức ý nghĩa $\\alpha$.",
    "11.3|0": "**Trong đó:** $\\beta$ = xác suất sai lầm loại II (bỏ sót khi $H_0$ sai); lực kiểm định $\\mathrm{Power}$ = xác suất bác bỏ đúng $H_0$ khi thật sự có hiệu ứng.\n**Áp dụng khi:** Biết xác suất bỏ sót $\\beta$ và muốn tính **lực kiểm định** (xác suất phát hiện đúng khi có hiệu ứng).",
    "11.3|1": "**Trong đó:** $N_0, N_1$ = số ca thật sự $H_0$ đúng / sai; $\\alpha, \\beta$ = tỷ lệ báo động giả / bỏ sót; $c_1, c_2$ = chi phí mỗi lần sai loại I / loại II.\n**Áp dụng khi:** Đánh giá phương án kiểm định/ngưỡng quyết định khi **hai loại sai lầm gây chi phí khác nhau** ($c_1 \\ne c_2$).",
    "12.1|0": "**Trong đó:** $Y_i(1)$ = kết quả nếu người $i$ được xử lý; $Y_i(0)$ = kết quả nếu người $i$ đối chứng; $\\tau_i$ = tác động nhân quả riêng của người $i$.\n**Áp dụng khi:** Khi định nghĩa tác động nhân quả riêng cho từng cá thể trong khung kết quả tiềm năng.",
    "12.1|1": "**Trong đó:** $n_1, n_0$ = số người ở nhóm xử lý và nhóm đối chứng ($n = n_1 + n_0$); $\\mathrm{ATT}$ = hiệu ứng trên nhóm đã xử lý; $\\mathrm{ATC}$ = trên nhóm đối chứng.\n**Áp dụng khi:** Đã biết tác động trên nhóm xử lý ($\\mathrm{ATT}$), nhóm đối chứng ($\\mathrm{ATC}$) và tỷ trọng hai nhóm — cần suy ra $\\mathrm{ATE}$ toàn quần thể.",
    "12.3|0": "**Trong đó:** $T_{i,1}, T_{i,2}$ = kết quả của cùng người $i$ ở phương án 1 và 2; $D_i$ = hiệu cặp để triệt tiêu đặc điểm riêng từng cá nhân.\n**Áp dụng khi:** Thiết kế **bắt chéo/ghép cặp**: cùng một đối tượng thử cả hai phương án, so sánh chênh lệch nội tại $D_i$.",
    "13.2|1": "**Trong đó:** $p_{\\text{tầng }1}, p_{\\text{tầng }2}$ = tỷ lệ thành công riêng trong từng tầng; $w_1, w_2$ = trọng số chuẩn (cộng lại bằng $1$) dùng chung cho cả 2 nhóm.\n**Áp dụng khi:** So sánh hai nhóm bị **lệch cơ cấu biến nền** (vd: tuổi, mức độ nặng) — phải chuẩn hóa theo cùng trọng số.",
    "13.3|1": "**Trong đó:** $\\hat\\tau_b$ = ước lượng tác động nhân quả trong khối/tầng $b$; $w_b$ = tỷ trọng của khối $b$ trong quần thể đích ($\\sum w_b = 1$).\n**Áp dụng khi:** Sau thí nghiệm phân khối, cần gộp tác động từng khối $\\hat\\tau_b$ thành ước lượng $\\widehat{\\mathrm{ATE}}$ cho quần thể đích.",
    "13.4|0": "**Trong đó:** $\\hat p_A, \\hat p_B$ = tỷ lệ mẫu của nhóm đối chứng A và nhóm thử nghiệm B; $\\Delta$ = chênh tuyệt đối; vế sau là % tăng/giảm tương đối so với A.\n**Áp dụng khi:** Báo cáo kết quả **A/B test** hai nhóm — nêu rõ chênh tuyệt đối (điểm %) và chênh tương đối (% so với A).",
    "13.4|1": "**Trong đó:** $k_A, k_B$ = số thành công và $n_A, n_B$ = cỡ mẫu mỗi nhóm; $\\hat p$ = tỷ lệ gộp chung dưới $H_0: p_A = p_B$; $\\mathrm{SE}_{\\text{gộp}}$ = sai số chuẩn của $\\hat p_B - \\hat p_A$.\n**Áp dụng khi:** Bước trung gian tính $\\mathrm{SE}_{\\text{gộp}}$ khi kiểm định hai tỷ lệ độc lập dưới giả thuyết $H_0: p_A = p_B$.",
    "13.4|2": "**Trong đó:** $z$ = số lần sai số chuẩn mà mức chênh $\\hat p_B - \\hat p_A$ lệch khỏi $0$; so với $z_{\\alpha/2}$ (hai phía) hoặc $z_\\alpha$ (một phía) để quyết định bác bỏ $H_0$.\n**Áp dụng khi:** Kiểm định sự khác biệt tỷ lệ giữa **hai nhóm độc lập A và B** (A/B test đủ cỡ mẫu).",
    "13.5|1": "**Trong đó:** $a$ = có phơi nhiễm & có bệnh; $b$ = có & không bệnh; $c$ = không & có bệnh; $d$ = không & không bệnh; $\\mathrm{RR}$ = tỷ số nguy cơ; $\\mathrm{OR}$ = tỷ số số chênh.\n**Áp dụng khi:** Nghiên cứu **thuần tập** dùng được cả $\\mathrm{RR}$ và $\\mathrm{OR}$; nghiên cứu **bệnh–chứng** chỉ nên dùng **$\\mathrm{OR}$**.",
    "14.1|0": "**Trong đó:** $S_{xx}, S_{yy}$ = tổng bình phương độ lệch của $x, y$; $S_{xy}$ = tổng tích độ lệch; $r$ = tương quan; $b$ = hệ số góc; $a$ = hệ số chặn đường hồi quy.\n**Áp dụng khi:** Cần tính cả độ mạnh tương quan $r$ và đường hồi quy tuyến tính $\\hat y = a + bx$ từ $S_{xx}, S_{yy}, S_{xy}$.",
    "14.1|1": "**Trong đó:** $r$ = hệ số tương quan mẫu; $n$ = **tổng cỡ mẫu** (với bảng tần số là $\\sum f_i$); bậc tự do $\\mathrm{df} = n - 2$ (trừ 2 tham số $a, b$).\n**Áp dụng khi:** Kiểm định xem mối tương quan tuyến tính quan sát được có **thật sự khác $0$** trên tổng thể hay chỉ do ngẫu nhiên.",
    "14.2|0": "**Trong đó:** $y_i$ = giá trị thật; $\\hat y_i$ = giá trị trên đường hồi quy; $\\bar y$ = trung bình của $y$; $\\mathrm{RSS}$ = phần chưa giải thích; $\\mathrm{TSS}$ = tổng biến thiên ban đầu.\n**Áp dụng khi:** Bước trung gian đánh giá chất lượng khớp của đường hồi quy (so sai số còn lại với biến thiên gốc).",
    "14.2|1": "**Trong đó:** $R^2 \\in [0, 1]$ = phần trăm biến thiên của $y$ được giải thích bởi mô hình tuyến tính theo $x$ (càng gần $1$ đường càng bám sát điểm).\n**Áp dụng khi:** Đánh giá **mức độ giải thích** của mô hình hồi quy tuyến tính trên **cùng một bộ dữ liệu**.",
    "14.3|0": "**Trong đó:** $\\mathrm{RSE}$ = độ lệch chuẩn phần dư (cùng đơn vị với $y$); $\\mathrm{RSS}$ = tổng bình phương phần dư; $n-2$ = bậc tự do của hồi quy đơn.\n**Áp dụng khi:** Muốn biết dự đoán của đường hồi quy thường **lệch khỏi thực tế khoảng bao nhiêu** (cùng đơn vị với $y$), hoặc đổi qua lại $\\mathrm{RSE} \\leftrightarrow \\mathrm{RSS}$.",
    "15.1|1": "**Trong đó:** $n$ = số quan sát trên tập đang xét (train hoặc test); $\\mathrm{RMSE} = \\sqrt{\\mathrm{RSS}/n}$ = căn trung bình bình phương sai số (cùng đơn vị với $y$).\n**Áp dụng khi:** Chuyển đổi qua lại giữa $\\mathrm{RMSE}$ (thường xuất trên báo cáo Python/sklearn) và $\\mathrm{RSS}$ trên cùng tập cỡ $n$.",
    "15.2|0": "**Trong đó:** $\\eta$ = log-odds (tuyến tính theo $x$); $\\text{odds} = p/(1-p)$ = tỷ lệ cơ hội thành công trên thất bại; $p \\in (0, 1)$ = xác suất lớp $1$.\n**Áp dụng khi:** Bài toán **phân loại nhị phân (0/1)**: đổi từ điểm tuyến tính $\\eta$ sang odds và xác suất $p \\in (0, 1)$.",
    "15.2|2": "**Trong đó:** $p^*$ = ngưỡng xác suất mục tiêu cần đạt (ví dụ $0{,}5$ hoặc $0{,}75$); vế phải là mức log-odds tối thiểu tương ứng để quy ra $x$.\n**Áp dụng khi:** Cần tìm giá trị đầu vào **$x$ tối thiểu** để xác suất dự đoán $p$ đạt hoặc vượt ngưỡng mục tiêu $p^*$.",
    "15.3|1": "**Trong đó:** $TP$ = đoán 1 đúng; $FP$ = đoán 1 sai (báo giả); $FN$ = đoán 0 sai (bỏ sót); $n$ = tổng số ca; $\\mathrm{Err}$ = tỷ lệ phân loại sai.\n**Áp dụng khi:** Đánh giá mô hình phân loại khi dữ liệu **mất cân bằng lớp** — không chỉ nhìn $\\mathrm{Err}$ mà phải xem Precision và Recall.",
    "15.3|2": "**Trong đó:** $c_{FP}$ = chi phí mỗi ca báo động giả ($FP$); $c_{FN}$ = chi phí mỗi ca bỏ sót ($FN$); $L$ = tổng tổn thất cần tối thiểu hóa khi chọn ngưỡng.\n**Áp dụng khi:** Chọn **ngưỡng phân loại tối ưu** khi báo động giả ($FP$) và bỏ sót ($FN$) gây thiệt hại khác nhau."
  };
  for (const [key, text] of Object.entries(EXP)) {
    const [sec, idx] = key.split('|');
    const item = window.XSTK_THEORY[sec] && window.XSTK_THEORY[sec][+idx];
    if (Array.isArray(item)) item[2] = text;
  }
})();
