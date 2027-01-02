(() => {
  const TRAPS = [
    {
      id: 't1', ch: 'CH.1', chNum: 1, lesson: 'b1',
      title: '1. Có MẤY vấn đề cơ bản của triết học?',
      body: '<b>CHỈ CÓ 1</b> vấn đề cơ bản (mối quan hệ giữa Tư duy và Tồn tại), nhưng có <b>2 MẶT</b>: Mặt 1 (Bản thể luận: VC hay YT có trước?) và Mặt 2 (Nhận thức luận: có nhận thức được thế giới không?).',
      kw: ['vấn đề cơ bản của triết học', 'vấn đề cơ bản', 'bản thể luận', 'nhận thức luận', 'mặt thứ nhất', 'mặt thứ hai', 'tư duy và tồn tại', 'nhất nguyên', 'nhị nguyên', 'khả tri', 'bất khả tri', 'vật tự nó', 'cantơ', 'kant', 'hium', 'hume', 'thuyết không thể biết', 'thuyết có thể biết'],
      pairs: [['tư duy', 'tồn tại'], ['bản thể', 'nhận thức']]
    },
    {
      id: 't2', ch: 'CH.1', chNum: 1, lesson: 'b1',
      title: '2. Duy tâm CHỦ QUAN vs Duy tâm KHÁCH QUAN',
      body: '• <b>Chủ quan:</b> cảm giác, tri giác, ý chí của <i>cá nhân con người</i> (Béccli, Hium).<br>• <b>Khách quan:</b> tinh thần tồn tại <i>độc lập bên ngoài con người</i> (Ý niệm – Platôn; Ý niệm tuyệt đối – Hêghen; Trời/Chúa).',
      kw: ['duy tâm chủ quan', 'duy tâm khách quan', 'chủ nghĩa duy tâm', 'duy tâm', 'béccli', 'berkeley', 'platôn', 'platon', 'ý niệm tuyệt đối', 'tinh thần thế giới', 'duy vật chất phác', 'duy vật siêu hình', 'duy vật cổ đại', 'phương pháp siêu hình', 'siêu hình', 'talét', 'hêraclít', 'đêmôcrít', 'đêmôcrit', 'ngũ hành', 'nhà triết học cổ đại', 'ý niệm'],
      softExclude: ['duy vật biện chứng', 'duy vật lịch sử', 'điện tử', 'phóng xạ', 'quần chúng']
    },
    {
      id: 't3', ch: 'CH.1', chNum: 1, lesson: 'b1',
      title: '3. Thời điểm ra đời Triết học & Trình tự Thế giới quan',
      body: '• Ra đời khoảng <b>thế kỷ VIII – VI TCN</b> (KHÔNG cùng lúc với loài người!).<br>• Trình tự thế giới quan: <b>Thần thoại → Tôn giáo → Triết học</b> (Triết học là hạt nhân lý luận).',
      kw: ['triết học ra đời', 'ra đời triết học', 'sự ra đời của triết học', 'nguồn gốc ra đời của triết học', 'nguồn gốc nhận thức của triết học', 'nguồn gốc xã hội của triết học', 'thế kỷ viii', 'thế kỷ vi', 'thế giới quan thần thoại', 'thế giới quan tôn giáo', 'thế giới quan triết học', 'hạt nhân lý luận của thế giới quan', 'thế giới quan', 'philosophia', 'darshana', 'chiêm ngưỡng', 'thông thái', 'thần thoại', 'nô tỳ của thần học', 'khoa học của mọi khoa học'],
      exclude: ['mác', 'mácxít', 'ăngghen', 'lênin', 'giai cấp vô sản']
    },
    {
      id: 't4', ch: 'CH.1', chNum: 1, lesson: 'b2',
      title: '4. Điều kiện ra đời, Tiền đề & Nguồn gốc Triết học Mác – Lênin',
      body: '• <b>ĐK KT–XH:</b> PTSX TBCN phát triển (mâu thuẫn KT: <b>LLSX xã hội hóa &gt;&lt; QHSX tư nhân TBCN</b>, khủng hoảng 1825; mâu thuẫn CT–XH: <b>GCVS &gt;&lt; GCTS</b>) + GCVS bước lên vũ đài độc lập + thực tiễn CM của GCVS (cơ sở chủ yếu nhất).<br>• <b>Nguồn gốc lý luận trực tiếp nhất:</b> <b>Triết học cổ điển Đức</b> (kế thừa <i>PBC</i> của Hêghen + <i>CNDV</i> của Phoiơbắc).<br>• <b>3 phát minh KHTN:</b> <b>Bảo toàn & chuyển hóa năng lượng · Học thuyết tế bào · Thuyết tiến hóa Đácuyn</b>.<br>• <b>Mốc chính:</b> <b>Tuyên ngôn ĐCS (2/1848)</b> · <b>Công xã Paris (1871)</b> (NN chuyên chính vô sản đầu tiên) · <b>CM Tháng Mười Nga (1917)</b> (quá độ từ CNTB lên CNXH).',
      kw: ['triết học mác', 'chủ nghĩa mác', 'triết học mácxít', 'mácxít', 'mác - lênin', 'điều kiện kinh tế - xã hội', 'phương thức sản xuất tư bản chủ nghĩa', 'tư bản chủ nghĩa', 'cách mạng công nghiệp', 'giai cấp vô sản', 'tiền đề lý luận', 'tiền đề khoa học tự nhiên', 'nguồn gốc lý luận', 'triết học cổ điển đức', 'cổ điển đức', 'phoiơbắc', 'hêghen', 'bảo toàn và chuyển hóa', 'học thuyết tế bào', 'thuyết tiến hóa', 'đácuyn', 'tuyên ngôn của đảng cộng sản', 'tuyên ngôn', 'bước ngoặt cách mạng', 'bước chuyển cách mạng', 'chức năng của triết học mác', 'c. mác', 'c.mác', 'ph. ăngghen', 'ph.ăngghen', 'ăngghen', 'v.i. lênin', 'v.i.lênin', 'kinh tế chính trị cổ điển anh', 'chủ nghĩa xã hội không tưởng', 'cách mạng tháng mười', 'chuyên chính vô sản', 'công xã paris', '1871', '1917'],
      pairs: [['ra đời', 'mác'], ['giai cấp vô sản', 'mác'], ['cách mạng công nghiệp', 'mác'], ['mác', 'ăngghen']]
    },
    {
      id: 't5', ch: 'CH.2', chNum: 2, lesson: 'b3',
      title: '5. Thuộc tính cơ bản nhất của Vật chất (Lênin)',
      body: 'Là <b>THỰC TẠI KHÁCH QUAN</b> (tồn tại bên ngoài, độc lập với cảm giác) — ĐỪNG nhầm với "có khối lượng" hay "cầm nắm được"!',
      kw: ['định nghĩa vật chất', 'thực tại khách quan', 'phạm trù vật chất', 'thuộc tính cơ bản nhất của vật chất', 'thuộc tính chung nhất của vật chất', 'rơnghen', 'béc cơ ren', 'beccơren', 'tômxơn', 'điện tử', 'phóng xạ', 'tia x', 'khủng hoảng vật lý', 'vật chất tiêu tan', 'chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán', 'kinh nghiệm phê phán', 'đem lại cho con người trong cảm giác', 'nguyên tử không phải là phần tử nhỏ nhất'],
      pairs: [['vật chất', 'cảm giác'], ['vật chất', 'chụp lại'], ['định nghĩa', 'vật chất'], ['vật chất', 'lênin']]
    },
    {
      id: 't6', ch: 'CH.2', chNum: 2, lesson: 'b3',
      title: '6. Vận động vs Đứng im & Không gian – Thời gian',
      body: '• <b>Vận động</b> là <i>phương thức tồn tại</i>, thuộc tính cố hữu, <b>tuyệt đối</b>. 5 hình thức thấp→cao: <b>Cơ → Lý → Hóa → Sinh → Xã hội</b>.<br>• <b>Đứng im</b> là <b>tương đối, tạm thời</b> (chỉ trong 1 quan hệ & 1 hình thức vận động).<br>• <b>Không gian (3 chiều) – Thời gian (1 chiều)</b> là <i>hình thức tồn tại</i> của vật chất.',
      kw: ['phương thức tồn tại của vật chất', 'phương thức tồn tại', 'hình thức tồn tại của vật chất', 'hình thức tồn tại', 'vận động', 'đứng im', 'không gian và thời gian', 'không gian', 'thời gian', 'tính thống nhất vật chất của thế giới', 'tính thống nhất vật chất', 'vận động cơ học', 'vận động vật lý', 'vận động hóa học', 'vận động sinh học', 'vận động xã hội']
    },
    {
      id: 't7', ch: 'CH.2', chNum: 2, lesson: 'b3',
      title: '7. Nguồn gốc Ý thức & Yếu tố cốt lõi nhất',
      body: '• Nguồn gốc tự nhiên (điều kiện CẦN): Bộ óc người + Thế giới khách quan.<br>• Nguồn gốc xã hội (QUYẾT ĐỊNH TRỰC TIẾP): <b>Lao động</b> (quan trọng nhất) + <b>Ngôn ngữ</b> ("vỏ vật chất của tư duy").<br>• Kết cấu Ý thức: <b>TRI THỨC</b> là yếu tố cốt lõi, quan trọng nhất!',
      kw: ['nguồn gốc của ý thức', 'nguồn gốc tự nhiên của ý thức', 'nguồn gốc xã hội của ý thức', 'bản chất của ý thức', 'kết cấu của ý thức', 'bộ óc người', 'bộ óc', 'phản ánh ý thức', 'hình thức phản ánh', 'trình độ phản ánh', 'phản ánh', 'vỏ vật chất của tư duy', 'ngôn ngữ', 'tự ý thức', 'tiềm thức', 'vô thức', 'tri thức là yếu tố', 'mối quan hệ giữa vật chất và ý thức', 'vật chất quyết định ý thức', 'ý thức tác động trở lại', 'lao động và ngôn ngữ'],
      pairs: [['ý thức', 'lao động'], ['ý thức', 'ngôn ngữ'], ['ý thức', 'tri thức'], ['ý thức', 'tình cảm'], ['ý thức', 'ý chí'], ['ý thức', 'bộ óc'], ['ý thức', 'vật chất'], ['ý thức', 'nguồn gốc']]
    },
    {
      id: 't8', ch: 'CH.2', chNum: 2, lesson: 'b4',
      title: '8. Vị trí 3 Quy luật cơ bản PBCDV (cực dễ đổi chéo!)',
      body: '• <b>Lượng – Chất:</b> chỉ ra <b>CÁCH THỨC</b> phát triển (chống Tả khuynh nóng vội & Hữu khuynh bảo thủ).<br>• <b>Mâu thuẫn:</b> là <b>HẠT NHÂN</b> PBCDV, chỉ ra <b>NGUỒN GỐC & ĐỘNG LỰC</b> (thống nhất = tương đối; đấu tranh = tuyệt đối).<br>• <b>Phủ định của phủ định:</b> chỉ ra <b>KHUYNH HƯỚNG</b> phát triển theo <b>đường xoáy ốc</b>.',
      kw: ['quy luật lượng - chất', 'quy luật chuyển hóa', 'lượng - chất', 'lượng và chất', 'chất và lượng', 'thay đổi về lượng', 'thay đổi về chất', 'tích lũy về lượng', 'điểm nút', 'bước nhảy', 'tả khuynh', 'hữu khuynh', 'quy luật mâu thuẫn', 'mâu thuẫn biện chứng', 'mặt đối lập', 'thống nhất và đấu tranh', 'hạt nhân của phép biện chứng', 'phủ định của phủ định', 'phủ định biện chứng', 'đường xoáy ốc', 'xoáy ốc', 'mối liên hệ phổ biến', 'nguyên lý về mối liên hệ', 'nguyên lý về sự phát triển', 'nguyên tắc toàn diện', 'nguyên tắc lịch sử - cụ thể', 'nguyên tắc phát triển', 'ba quy luật cơ bản', '3 quy luật cơ bản', 'cách thức của sự phát triển', 'nguồn gốc và động lực của sự phát triển', 'khuynh hướng của sự phát triển', 'giới hạn độ', 'phạm trù độ'],
      pairs: [['chất', 'lượng'], ['độ', 'điểm nút'], ['độ', 'bước nhảy'], ['mâu thuẫn', 'đối lập'], ['mâu thuẫn', 'phát triển'], ['phủ định', 'kế thừa'], ['phủ định', 'phát triển'], ['toàn diện', 'mối liên hệ']]
    },
    {
      id: 't9', ch: 'CH.2', chNum: 2, lesson: 'b5',
      title: '9. Bẫy 6 Cặp Phạm Trù',
      body: '• <b>Cái đơn nhất ↔ Cái chung</b> chuyển hóa cho nhau (KHÔNG phải Cái riêng → Cái chung!).<br>• <b>Cả Tất nhiên & Ngẫu nhiên ĐỀU có nguyên nhân</b>.<br>• <b>Giả tượng</b> vẫn là sự biểu hiện (xuyên tạc) của bản chất.<br>• Có trước thời gian CHƯA CHẮC là nguyên nhân (phân biệt Nguyên nhân / Nguyên cớ / Điều kiện).',
      kw: ['cặp phạm trù', 'cái riêng', 'cái chung', 'cái đơn nhất', 'đơn nhất', 'nguyên nhân và kết quả', 'nguyên nhân - kết quả', 'nguyên cớ', 'tất nhiên và ngẫu nhiên', 'tất nhiên - ngẫu nhiên', 'tất nhiên', 'ngẫu nhiên', 'nội dung và hình thức', 'nội dung - hình thức', 'bản chất và hiện tượng', 'bản chất - hiện tượng', 'giả tượng', 'khả năng và hiện thực', 'khả năng - hiện thực'],
      pairs: [['nguyên nhân', 'kết quả'], ['nội dung', 'hình thức'], ['bản chất', 'hiện tượng'], ['khả năng', 'hiện thực'], ['tất nhiên', 'ngẫu nhiên'], ['cái riêng', 'cái chung']]
    },
    {
      id: 't10', ch: 'CH.2', chNum: 2, lesson: 'b6',
      title: '10. Thực tiễn & 2 giai đoạn Nhận thức',
      body: '• 3 hình thức Thực tiễn: <b>Sản xuất vật chất</b> (cơ bản nhất!) · Chính trị–XH · Thực nghiệm KH.<br>• <b>Cảm tính:</b> Cảm giác → Tri giác → <b>Biểu tượng</b> (bước chuyển tiếp).<br>• <b>Lý tính:</b> Khái niệm → Phán đoán → Suy lý.<br>• <b>Thực tiễn</b> là tiêu chuẩn <b>DUY NHẤT</b> kiểm tra chân lý (vừa tuyệt đối vừa tương đối).',
      kw: ['hoạt động thực tiễn', 'hình thức của thực tiễn', 'hình thức cơ bản của thực tiễn', 'hình thức thực tiễn', 'vai trò của thực tiễn', 'thực tiễn là tiêu chuẩn', 'thực tiễn', 'nhận thức cảm tính', 'nhận thức lý tính', 'giai đoạn cảm tính', 'giai đoạn lý tính', 'trực quan sinh động', 'tư duy trừu tượng', 'biểu tượng', 'phán đoán', 'suy lý', 'chân lý', 'tiêu chuẩn của chân lý', 'lý luận nhận thức', 'bản chất của nhận thức', 'con đường biện chứng của sự nhận thức'],
      pairs: [['cảm giác', 'tri giác'], ['khái niệm', 'phán đoán'], ['cảm tính', 'lý tính'], ['nhận thức', 'thực tiễn']],
      exclude: ['thực tiễn cách mạng của giai cấp vô sản']
    },
    {
      id: 't11', ch: 'CH.3', chNum: 3, lesson: 'b7',
      title: '11. Yếu tố quyết định & động nhất trong LLSX và QHSX',
      body: '• Trong <b>LLSX</b>: <b>Người lao động</b> = quyết định nhất; <b>Công cụ lao động</b> = động nhất, cách mạng nhất.<br>• Trong <b>QHSX</b>: <b>Quan hệ sở hữu về TLSX</b> = quyết định, xuất phát, trung tâm.',
      kw: ['lực lượng sản xuất', 'llsx', 'quan hệ sản xuất', 'qhsx', 'công cụ lao động', 'tư liệu sản xuất', 'tư liệu lao động', 'đối tượng lao động', 'quan hệ sở hữu', 'phương thức sản xuất', 'sản xuất vật chất', 'người lao động là yếu tố', 'quan hệ tổ chức quản lý', 'quan hệ phân phối']
    },
    {
      id: 't12', ch: 'CH.3', chNum: 3, lesson: 'b7',
      title: '12. Bẫy SỐ 1 Chương 3: Cơ sở hạ tầng (CSHT) là gì?',
      body: '<b>CSHT KHÔNG PHẢI đường sá, cầu cống, điện nước!</b> CSHT là toàn bộ các <b>Quan hệ sản xuất (QHSX)</b> hợp thành cơ cấu kinh tế xã hội (trong đó QHSX thống trị giữ vai trò đặc trưng).',
      kw: ['cơ sở hạ tầng', 'csht', 'tàn dư', 'mầm mống', 'cơ cấu kinh tế của xã hội', 'cơ cấu kinh tế']
    },
    {
      id: 't13', ch: 'CH.3', chNum: 3, lesson: 'b7',
      title: '13. Kiến trúc thượng tầng (KTTT) & Bộ phận mạnh nhất',
      body: 'KTTT gồm hệ thống <b>hình thái ý thức xã hội</b> + <b>các thiết chế CT–XH tương ứng</b>. Trong đó <b>NHÀ NƯỚC</b> là bộ phận có quyền lực mạnh nhất, tác động trực tiếp nhất đến CSHT.',
      kw: ['kiến trúc thượng tầng', 'kttt', 'thiết chế chính trị', 'thiết chế xã hội']
    },
    {
      id: 't14', ch: 'CH.3', chNum: 3, lesson: 'b7',
      title: '14. Hình thái KT–XH & "Bỏ qua chế độ TBCN" ở VN',
      body: '• 3 yếu tố HTKT–XH: <b>LLSX + QHSX (CSHT) + KTTT</b>.<br>• "Bỏ qua TBCN" = bỏ qua xác lập vị trí thống trị của QHSX & KTTT TBCN, <b>NHƯNG KẾ THỪA thành tựu KHKT & quản lý</b> nhân loại đạt được dưới CNTB.',
      kw: ['hình thái kinh tế - xã hội', 'hình thái kinh tế', 'htkt', 'quá trình lịch sử - tự nhiên', 'lịch sử - tự nhiên', 'bỏ qua chế độ tư bản', 'bỏ qua cntb', 'bỏ qua tbcn', 'thời kỳ quá độ']
    },
    {
      id: 't15', ch: 'CH.3', chNum: 3, lesson: 'b8',
      title: '15. Giai cấp & 3 Đặc trưng của Nhà nước',
      body: '• Giai cấp ra đời sâu xa do LLSX phát triển, <b>trực tiếp do chế độ TƯ HỮU về TLSX</b>.<br>• Nhà nước ra đời trực tiếp khi <b>mâu thuẫn giai cấp không thể điều hòa</b>.<br>• 3 đặc trưng Nhà nước: ① Quản lý theo <b>lãnh thổ</b>, ② <b>Bộ máy quyền lực cưỡng chế chuyên nghiệp</b>, ③ <b>Hệ thống thuế khóa</b>.',
      kw: ['đấu tranh giai cấp', 'nguồn gốc giai cấp', 'nguồn gốc của giai cấp', 'định nghĩa giai cấp', 'giai cấp cơ bản', 'giai cấp không cơ bản', 'giai cấp', 'nguồn gốc nhà nước', 'nguồn gốc của nhà nước', 'bản chất nhà nước', 'đặc trưng của nhà nước', 'chức năng nhà nước', 'nhà nước', 'thuế khóa', 'chuyên chính vô sản', 'dân tộc', 'bộ lạc', 'thị tộc', 'bộ tộc', 'chế độ tư hữu'],
      exclude: ['điều kiện kinh tế - xã hội', 'sự ra đời chủ nghĩa mác', 'sự ra đời triết học mác', 'ra đời của chủ nghĩa mác', 'triết học mác ra đời']
    },
    {
      id: 't16', ch: 'CH.3', chNum: 3, lesson: 'b8',
      title: '16. Cách mạng XH vs Tiến hóa / Cải cách / Đảo chính',
      body: '• Vấn đề cơ bản mọi CMXH: <b>CHÍNH QUYỀN NHÀ NƯỚC</b>.<br>• <i>CMXH</i> đổi căn bản về <b>chất</b> (lật đổ chế độ cũ); <i>Tiến hóa</i> đổi dần về <b>lượng</b>; <i>Cải cách</i> sửa bộ phận trong chế độ cũ; <i>Đảo chính</i> chỉ thay nhóm cầm quyền.',
      kw: ['cách mạng xã hội', 'cmxh', 'vấn đề cơ bản của cách mạng', 'chính quyền nhà nước', 'cải cách xã hội', 'cải cách', 'đảo chính', 'tiến hóa xã hội', 'tình thế cách mạng', 'nguyên nhân sâu xa của cách mạng xã hội']
    },
    {
      id: 't17', ch: 'CH.3', chNum: 3, lesson: 'b9',
      title: '17. Tồn tại XH & 5 biểu hiện Độc lập tương đối YTXH',
      body: '• TTXH gồm 3 yếu tố: <b>Phương thức SX vật chất</b> (quyết định nhất!) · Điều kiện tự nhiên · Dân số.<br>• 5 biểu hiện độc lập tương đối của YTXH: ① Thường lạc hậu hơn TTXH, ② Có thể vượt trước (tư tưởng KH), ③ Có tính kế thừa, ④ Tác động qua lại giữa các hình thái YTXH, ⑤ Tác động trở lại TTXH.',
      kw: ['tồn tại xã hội', 'ý thức xã hội', 'tâm lý xã hội', 'hệ tư tưởng', 'độc lập tương đối của ý thức xã hội', 'độc lập tương đối', 'lạc hậu hơn', 'vượt trước', 'hình thái ý thức xã hội', 'ý thức chính trị', 'ý thức pháp quyền', 'ý thức đạo đức', 'ý thức thẩm mỹ', 'ý thức tôn giáo', 'ý thức khoa học', 'hoàn cảnh địa lý', 'điều kiện tự nhiên', 'dân số và mật độ']
    },
    {
      id: 't18', ch: 'CH.3', chNum: 3, lesson: 'b9',
      title: '18. Bản chất Con người & Quần chúng nhân dân',
      body: '• Mác: <i>“Bản chất con người là <b>tổng hòa những quan hệ xã hội</b>.”</i><br>• <b>Quần chúng nhân dân</b> (nòng cốt là người lao động SX vật chất) là chủ thể <b>sáng tạo chân chính ra lịch sử</b>; lãnh tụ không thay thế được quần chúng nhưng có thể thúc đẩy hoặc kìm hãm tiến trình lịch sử.',
      kw: ['bản chất con người', 'bản chất của con người', 'tổng hòa những quan hệ xã hội', 'tổng hòa các quan hệ xã hội', 'tổng hòa', 'quần chúng nhân dân', 'vai trò của quần chúng', 'sáng tạo ra lịch sử', 'vĩ nhân', 'lãnh tụ', 'tha hóa con người', 'tha hóa', 'giải phóng con người', 'thực thể sinh học - xã hội', 'sinh học - xã hội', 'cá nhân và xã hội', 'vấn đề con người', 'triết học về con người', 'con người là chủ thể']
    }
  ];

  const LESSON_META = {
    b1: { id: 'b1', idx: 0, ch: 1, short: 'Bài 1 · Khái lược & Vấn đề cơ bản' },
    b2: { id: 'b2', idx: 1, ch: 1, short: 'Bài 2 · Triết học Mác–Lênin & Vai trò' },
    b3: { id: 'b3', idx: 2, ch: 2, short: 'Bài 3 · Vật chất, Ý thức & Quan hệ BC' },
    b4: { id: 'b4', idx: 3, ch: 2, short: 'Bài 4 · 2 Nguyên lý & 3 Quy luật PBCDV' },
    b5: { id: 'b5', idx: 4, ch: 2, short: 'Bài 5 · 6 Cặp Phạm Trù PBCDV' },
    b6: { id: 'b6', idx: 5, ch: 2, short: 'Bài 6 · Lý luận Nhận thức DVBC' },
    b7: { id: 'b7', idx: 6, ch: 3, short: 'Bài 7 · Học thuyết Hình thái KT–XH' },
    b8: { id: 'b8', idx: 7, ch: 3, short: 'Bài 8 · Giai cấp, Nhà nước & CMXH' },
    b9: { id: 'b9', idx: 8, ch: 3, short: 'Bài 9 · Ý thức XH & Con người' }
  };

  function norm(s) {
    return String(s || '').normalize('NFC').toLowerCase().replace(/[–—−]/g, '-').replace(/\s+/g, ' ').trim();
  }

  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const kwReCache = new Map();
  function hasKw(text, kw) {
    if (!text) return false;
    let re = kwReCache.get(kw);
    if (!re) {
      re = new RegExp(`(?<![\\p{L}\\p{N}])${escRe(kw)}(?![\\p{L}\\p{N}])`, 'u');
      kwReCache.set(kw, re);
    }
    return re.test(text);
  }

  const META_ANS_RE = /^(cả\s+[a-d]|cả\s+(hai|ba|bốn|2|3|4)|tất\s+cả|gồm\s+cả|bao\s+gồm\s+cả)(?![\p{L}\p{N}])/iu;
  const META_WRONG_RE = /đều\s+sai|không\s+có\s+(đáp|phương)\s+án/iu;
  const BOILERPLATE_RE = /(?:chọn\s+(?:phương\s+án|đáp\s+án|câu\s+trả\s+lời)\s+đúng(?:\s+nhất)?[:.,]?|theo\s+(?:quan\s+điểm\s+)?(?:của\s+)?(?:triết\s+học\s+mác\s*-\s*lênin|chủ\s+nghĩa\s+mác\s*-\s*lênin|chủ\s+nghĩa\s+duy\s+vật\s+biện\s+chứng|chủ\s+nghĩa\s+duy\s+vật\s+lịch\s+sử|phép\s+biện\s+chứng\s+duy\s+vật)[,: ]*)/giu;

  // Khớp câu hỏi với Bẫy TTM & Bài học chính xác (bỏ câu dẫn khuôn mẫu + ranh giới từ tiếng Việt + mở rộng đáp án "Cả A, B, C")
  function matchQuestion(q) {
    if (!q) return null;
    const rawQText = norm(`${q.q || ''} ${q.topic || ''}`);
    const qText = rawQText.replace(BOILERPLATE_RE, ' ').replace(/\s+/g, ' ').trim() || rawQText;
    const opts = (q.o || []).map(norm);
    const ansIdx = new Set(q.a || []);
    const ansRaw = [...ansIdx].map(i => opts[i] || '');
    const isMetaPos = ansRaw.some(s => META_ANS_RE.test(s) && !META_WRONG_RE.test(s));
    const ansText = isMetaPos
      ? opts.filter(s => !META_ANS_RE.test(s)).join(' ')
      : ansRaw.join(' ');
    const otherText = opts.filter((_, i) => !ansIdx.has(i) && !META_ANS_RE.test(opts[i])).join(' ');
    const full = `${qText} ${ansText}`;

    let best = null, bestScore = 0;

    for (const t of TRAPS) {
      // Câu đã gắn chương rõ ràng (Chương 1/2/3) chỉ khớp đúng thẻ cùng chương, tránh lệch chương
      if (q.ch && q.ch !== 0 && t.chNum !== q.ch) continue;
      if (t.exclude && t.exclude.some(ex => hasKw(qText, ex))) continue;
      let raw = 0;
      for (const kw of t.kw) {
        const w = Math.min(20, kw.length) + (kw.includes(' ') ? 6 : 0);
        if (hasKw(qText, kw)) raw += w * 1.6;
        else if (hasKw(ansText, kw)) raw += w * 1.1;
        else if (hasKw(otherText, kw)) raw += w * 0.25;
      }
      if (t.pairs) {
        for (const [a, b] of t.pairs) {
          if (hasKw(full, a) && hasKw(full, b)) raw += 26;
        }
      }
      if (raw <= 0) continue;
      if (t.softExclude && t.softExclude.some(ex => hasKw(qText, ex))) raw *= 0.4;
      if (raw < 12) continue;
      if (raw > bestScore) {
        bestScore = raw;
        best = t;
      }
    }

    if (best) {
      return { trap: best, lesson: LESSON_META[best.lesson] || null };
    }
    // Fallback theo chương khi không khớp thẻ bẫy nào cụ thể (chỉ gợi ý bài học đúng chủ đề, tránh gắn thẻ sai đề)
    let fallbackLesson = null;
    if (q.ch === 1) {
      fallbackLesson = (hasKw(full, 'mác') || hasKw(full, 'mácxít') || hasKw(full, 'ăngghen') || hasKw(full, 'lênin')) ? LESSON_META.b2 : LESSON_META.b1;
    } else if (q.ch === 2) {
      if (hasKw(full, 'thực tiễn') || hasKw(full, 'nhận thức') || hasKw(full, 'chân lý')) fallbackLesson = LESSON_META.b6;
      else if (hasKw(full, 'phạm trù')) fallbackLesson = LESSON_META.b5;
      else if (hasKw(full, 'quy luật') || hasKw(full, 'biện chứng')) fallbackLesson = LESSON_META.b4;
      else fallbackLesson = LESSON_META.b3;
    } else if (q.ch === 3) {
      if (hasKw(full, 'tôn giáo') || hasKw(full, 'đạo đức') || hasKw(full, 'ý thức xã hội') || hasKw(full, 'con người')) fallbackLesson = LESSON_META.b9;
      else if (hasKw(full, 'giai cấp') || hasKw(full, 'nhà nước') || hasKw(full, 'dân tộc') || hasKw(full, 'cách mạng')) fallbackLesson = LESSON_META.b8;
      else fallbackLesson = LESSON_META.b7;
    }
    return fallbackLesson ? { trap: null, lesson: fallbackLesson } : null;
  }

  function render(filter = '') {
    const list = document.getElementById('hb-list');
    if (!list) return;
    const q = norm(filter).trim();
    const items = q ? TRAPS.filter(t => norm(t.title + ' ' + t.body + ' ' + t.ch + ' ' + t.kw.join(' ')).includes(q)) : TRAPS;
    if (!items.length) {
      list.innerHTML = '<div class="mut" style="text-align:center;padding:24px">Không tìm thấy từ khóa phù hợp.</div>';
      return;
    }
    list.innerHTML = items.map(t => {
      const cls = t.ch === 'CH.1' ? 'b1' : t.ch === 'CH.2' ? 'b2' : 'b5';
      const l = LESSON_META[t.lesson];
      return `<div class="hb-card">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap">
          <span class="k ${cls}">${t.ch}</span>
          <h4 style="margin:0">${t.title}</h4>
          ${l ? `<button type="button" class="hb-jump" data-hb-lesson="${l.id}" style="margin-left:auto">📖 ${l.short}</button>` : ''}
        </div>
        <div style="line-height:1.68">${t.body}</div>
      </div>`;
    }).join('');
    list.querySelectorAll('[data-hb-lesson]').forEach(btn => {
      btn.addEventListener('click', () => {
        dlg?.close();
        const qm = document.getElementById('qm');
        if (qm?.open) qm.close();
        window.TrietApp?.goLesson(btn.dataset.hbLesson);
      });
    });
  }

  const dlg = document.getElementById('hb');
  const inp = document.getElementById('hb-search');
  document.getElementById('hb-close')?.addEventListener('click', () => dlg.close());
  dlg?.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  inp?.addEventListener('input', () => render(inp.value));

  window.TrietHandbook = {
    TRAPS,
    LESSON_META,
    match: matchQuestion,
    open(initialFilter = '') {
      if (inp) inp.value = initialFilter;
      render(initialFilter);
      dlg.showModal();
      setTimeout(() => inp?.focus(), 40);
    }
  };
})();
