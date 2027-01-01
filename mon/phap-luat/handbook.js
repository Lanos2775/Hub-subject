// Sổ bẫy từ khóa & Khớp gợi ý — Nhà nước & Pháp luật đại cương (THL1057)
(() => {
  const TRAPS = [
    {
      id: 't1', ch: 'BÀI 1', chNum: 1, lesson: 'b1',
      title: '1. Xã hội cộng sản nguyên thủy: Quyền lực xã hội & KHÔNG có NN/PL',
      body: '• Trong XH cộng sản nguyên thủy <b>chưa có Nhà nước và chưa có Pháp luật</b>; quyền lực là <b>quyền lực xã hội</b> (KHÔNG phải quyền lực công cộng đặc biệt!), điều chỉnh bằng <b>tập quán & tín điều tôn giáo</b> (thực hiện tự nguyện, thể hiện ý chí toàn thể thị tộc, bộ lạc).<br>• Nhà nước & Pháp luật chỉ ra đời khi xuất hiện <b>tư hữu</b> và <b>mâu thuẫn giai cấp không thể điều hòa</b> (sau 3 lần phân công LĐXH).',
      kw: ['cộng sản nguyên thủy', 'thị tộc', 'bộ lạc', 'ba lần phân công', 'phân công lao động', 'tư hữu', 'mâu thuẫn giai cấp', 'quyền lực xã hội', 'tín điều tôn giáo', 'thuyết thần quyền', 'khế ước xã hội', 'gia trưởng', 'bạo lực', 'vĩnh cửu bất biến']
    },
    {
      id: 't2', ch: 'BÀI 1', chNum: 1, lesson: 'b1',
      title: '2. 5 Đặc trưng Nhà nước & Bản chất (Tính giai cấp vs Tính xã hội)',
      body: '• <b>Tính giai cấp</b> là yếu tố <i>quyết định bản chất</i> Nhà nước; luôn thống nhất với <b>tính xã hội</b>.<br>• 5 đặc trưng riêng: ① <b>Quyền lực công cộng đặc biệt</b>; ② Quản lý dân cư theo <b>lãnh thổ</b>; ③ <b>Chủ quyền quốc gia</b> (tối cao đối nội, độc lập đối ngoại); ④ Ban hành <b>pháp luật</b>; ⑤ Quy định & <b>thu thuế</b>.',
      kw: ['đặc trưng của nhà nước', 'dấu hiệu đặc trưng', 'quyền lực công cộng đặc biệt', 'chủ quyền quốc gia', 'thuế', 'tính giai cấp của nhà nước', 'bản chất nhà nước', 'bản chất của nhà nước', 'quyền lực nhà nước', 'đối nội', 'đối ngoại', 'chức năng nhà nước', 'chức năng của nhà nước']
    },
    {
      id: 't3', ch: 'BÀI 1', chNum: 1, lesson: 'b1',
      title: '3. Hình thức Chính thể (Mỹ ≠ Pháp!) & Cấu trúc (Đơn nhất ≠ Liên bang)',
      body: '• <b>Chính thể</b>: <i>Quân chủ lập hiến/hạn chế</i> (Anh, Nhật, Thái Lan, Campuchia — có Vua); <i>Cộng hòa Tổng thống</i> (<b>Mỹ</b>); <i>Cộng hòa Đại nghị</i> (Đức, Ý); <i>Cộng hòa Lưỡng tính/Hỗn hợp</i> (<b>Pháp, Nga</b> — Bẫy: Pháp KHÔNG phải CH Tổng thống!).<br>• <b>Nhà nước Đơn nhất</b> (VN, Pháp, Nhật): 1 Hiến pháp, 1 hệ thống PL, 1 quốc tịch, địa phương <b>KHÔNG có chủ quyền riêng</b>.<br>• <b>Nhà nước Liên bang</b> (Mỹ, Đức, Nga): có <b>2 hệ thống pháp luật</b>, các bang có chủ quyền riêng.',
      kw: ['chính thể', 'cấu trúc nhà nước', 'đơn nhất', 'liên bang', 'quân chủ', 'cộng hòa tổng thống', 'cộng hòa đại nghị', 'cộng hòa lưỡng tính', 'danh xưng vua', 'chủ quyền riêng', 'chế độ chính trị', 'hình thức nhà nước']
    },
    {
      id: 't4', ch: 'BÀI 1', chNum: 1, lesson: 'b1',
      title: '4. Bộ máy Nhà nước CHXHCN VN (Hiến pháp 2013) — Cực dễ nhầm vai trò!',
      body: '• <b>Quốc hội</b>: quyền lực NN cao nhất, <b>lập hiến, lập pháp, giám sát tối cao</b>; thành lập <i>Hội đồng bầu cử quốc gia</i> & <i>Kiểm toán nhà nước</i>; nhiệm kỳ 5 năm; bầu cử từ đủ <b>18 tuổi</b>, ứng cử ĐBQH từ đủ <b>21 tuổi</b>.<br>• <b>Chính phủ</b>: hành chính NN cao nhất, <b>hành pháp</b> (Thủ tướng bổ nhiệm Giám đốc ĐHQGHN!).<br>• <b>Tòa án nhân dân</b>: <b>xét xử</b> (quyền tư pháp). <b>Viện kiểm sát</b>: <b>công tố & kiểm sát hoạt động tư pháp</b>.<br>• <b>Đảng Cộng sản VN</b> lãnh đạo NN nhưng <b>KHÔNG nằm trong Bộ máy Nhà nước</b>! Quyền lực NN VN là <b>thống nhất</b> (phân công – phối hợp – kiểm soát), KHÔNG phải tam quyền phân lập.',
      kw: ['quốc hội', 'chủ tịch nước', 'chính phủ', 'thủ tướng', 'tòa án nhân dân', 'toà án nhân dân', 'viện kiểm sát', 'hội đồng nhân dân', 'ủy ban nhân dân', 'hội đồng bầu cử', 'kiểm toán nhà nước', 'bộ máy nhà nước', 'đảng cộng sản', 'nhà nước pháp quyền', 'lập pháp', 'hành pháp', 'tư pháp', 'ứng cử', 'bầu cử', 'giám đốc đại học quốc gia']
    },
    {
      id: 't5', ch: 'BÀI 2', chNum: 2, lesson: 'b2',
      title: '5. Con đường hình thành & 3 Thuộc tính đặc trưng của Pháp luật',
      body: '• Pháp luật chỉ hình thành bằng <b>con đường nhà nước</b> (2 cách: <i>ban hành</i> hoặc <i>thừa nhận</i>).<br>• 3 thuộc tính đặc trưng: ① <b>Tính quy phạm phổ biến</b> (tính bắt buộc chung); ② <b>Tính xác định chặt chẽ về mặt hình thức</b>; ③ <b>Tính được bảo đảm thực hiện bằng Nhà nước</b> (đặc trưng điển hình nhất là <i>biện pháp cưỡng chế nhà nước</i>).',
      kw: ['thuộc tính của pháp luật', 'thuộc tính đặc trưng', 'tính quy phạm phổ biến', 'tính xác định chặt chẽ', 'tính bắt buộc chung', 'cưỡng chế nhà nước', 'con đường nhà nước', 'bản chất của pháp luật', 'bản chất pháp luật', 'tính giai cấp của pháp luật', 'pháp luật mang tính giai cấp', 'chức năng của pháp luật', 'pháp luật ra đời', 'đảm bảo thực hiện', 'bảo đảm thực hiện']
    },
    {
      id: 't6', ch: 'BÀI 2', chNum: 2, lesson: 'b2',
      title: '6. Nguồn của Pháp luật: Tập quán pháp · Tiền lệ pháp (Án lệ) · VBQPPL',
      body: '• <b>Tập quán pháp</b>: ưu điểm = <i>ổn định lâu bền, tự nguyện thực hiện</i>; nhược = <i>cục bộ, tản mạn, khó thay đổi</i>.<br>• <b>Án lệ / Tiền lệ pháp</b>: ưu = <i>linh hoạt, kịp thời</i>; ở VN do <b>HĐTP TANDTC</b> lựa chọn và <b>Chánh án TANDTC</b> công bố.<br>• <b>VBQPPL</b>: nguồn chủ yếu nhất ở VN; ưu = <i>thống nhất cao, minh bạch, có tính định hướng</i>; nhược = <i>ban hành chậm, dễ lạc hậu</i>.<br>• <b>Hiệu lực hồi tố</b>: nguyên tắc là <b>KHÔNG hồi tố</b>, ngoại lệ khi <i>có lợi hơn</i> cho người vi phạm/phạm tội.',
      kw: ['nguồn pháp luật', 'nguồn của pháp luật', 'tập quán pháp', 'tiền lệ pháp', 'án lệ', 'văn bản quy phạm', 'hiệu lực trở về trước', 'hồi tố', 'hiệu lực theo thời gian', 'học thuyết pháp lý', 'nghị định', 'pháp lệnh', 'thông tư', 'hệ thống pháp luật', 'ngành luật', 'chế định pháp luật']
    },
    {
      id: 't7', ch: 'BÀI 3', chNum: 3, lesson: 'b3',
      title: '7. Cơ cấu 3 bộ phận của Quy phạm pháp luật (Giả định – Quy định – Chế tài)',
      body: '• <b>Giả định</b>: <i>Ai? Điều kiện, hoàn cảnh nào?</i> → xác định <b>phạm vi tác động</b>.<br>• <b>Quy định</b>: <i>Được làm gì? Phải làm gì? Không được làm gì?</i> → bộ phận <b>trung tâm, chứa mệnh lệnh NN</b>.<br>• <b>Chế tài</b>: <i>Gánh chịu hậu quả bất lợi gì?</i> → <b>bảo đảm PL được thực hiện</b> (4 loại: Hình sự, Hành chính, Dân sự, Kỷ luật).',
      kw: ['giả định', 'bộ phận quy định', 'chế tài', 'cơ cấu của quy phạm', 'cấu thành quy phạm', 'bộ phận của quy phạm', 'quy phạm pháp luật']
    },
    {
      id: 't8', ch: 'BÀI 3', chNum: 3, lesson: 'b3',
      title: '8. Bẫy kinh điển Bài 3: 1 QPPL có BẮT BUỘC đủ 3 bộ phận không?',
      body: '• <b>KHÔNG!</b> Một QPPL hoặc một điều luật <b>không nhất thiết phải có đủ cả 3 bộ phận</b> (ví dụ các điều BLHS thường ẩn Quy định, chỉ hiện Giả định + Chế tài; nhiều điều Hiến pháp/BLDS chỉ có Giả định + Quy định, Chế tài ở điều khác).<br>• Phân biệt <b>QP cấm đoán</b> (cấm làm) · <b>QP bắt buộc</b> (buộc làm) · <b>QP cho phép</b> (được chọn làm hoặc không).',
      kw: ['đầy đủ cả ba', 'đủ ba bộ phận', 'đủ 3 bộ phận', 'quy phạm cấm đoán', 'quy phạm bắt buộc', 'quy phạm cho phép', 'quy phạm định nghĩa', 'dứt khoát', 'tùy nghi', 'cố định', 'điều luật']
    },
    {
      id: 't9', ch: 'BÀI 4', chNum: 4, lesson: 'b4',
      title: '9. Năng lực pháp luật vs Năng lực hành vi (Cá nhân ≠ Pháp nhân!)',
      body: '• <b>NLPL</b> là <b>thuộc tính pháp lý</b> (KHÔNG phải tự nhiên!), phụ thuộc <i>pháp luật từng nước</i>; ở cá nhân có <b>từ khi sinh ra</b> đến khi chết.<br>• <b>NLHV</b> của cá nhân phụ thuộc <b>độ tuổi + sức khỏe/nhận thức + quyết định cơ quan NN</b> (đầy đủ từ đủ <b>18 tuổi</b>).<br>• <b>Bẫy Pháp nhân</b>: NLHV của pháp nhân xuất hiện <b>ĐỒNG THỜI (cùng lúc) với NLPL</b> khi được thành lập hợp pháp!',
      kw: ['năng lực pháp luật', 'năng lực hành vi', 'năng lực chủ thể', 'pháp nhân', 'tư cách pháp nhân', 'từ khi sinh ra', 'đủ 18 tuổi', 'thuộc tính pháp lý']
    },
    {
      id: 't10', ch: 'BÀI 4', chNum: 4, lesson: 'b4',
      title: '10. Quan hệ pháp luật: Chủ thể, Quyền/Nghĩa vụ & Khách thể',
      body: '• Điều kiện phát sinh QHPL phải có <b>ĐỦ 3 yếu tố</b>: <i>QPPL + Chủ thể có năng lực + Sự kiện pháp lý</i>.<br>• Cá nhân là chủ thể gồm đủ 3 nhóm: <b>công dân, người nước ngoài, người không quốc tịch</b>. Nhà nước chỉ tham gia <i>một số QHPL quan trọng</i> (không phải mọi QHPL).<br>• <b>Quyền chủ thể</b> = tự chọn xử sự / yêu cầu bên kia làm nghĩa vụ / yêu cầu NN bảo vệ (<i>"đáp ứng quyền của chủ thể khác"</i> là <b>nghĩa vụ</b>, không phải quyền!).',
      kw: ['quan hệ pháp luật', 'chủ thể của quan hệ', 'quyền chủ thể', 'nghĩa vụ pháp lý', 'khách thể của quan hệ', 'người không quốc tịch', 'thành phần của quan hệ', 'đặc điểm của quan hệ']
    },
    {
      id: 't11', ch: 'BÀI 4', chNum: 4, lesson: 'b4',
      title: '11. Sự biến pháp lý vs Hành vi pháp lý (Ví dụ kết hôn, thiên tai)',
      body: '• <b>Sự biến pháp lý</b>: xảy ra <b>khách quan, ngoài ý chí</b> con người (<i>động đất, núi lửa, sét đánh, chết tự nhiên, hết thời hạn</i>).<br>• <b>Hành vi pháp lý</b>: phụ thuộc <b>ý chí con người</b> (<i>ký hợp đồng, tặng cho, đơn phương chấm dứt HĐLĐ, xây dựng trái phép</i>).<br>• <b>Bẫy hôn nhân</b>: Sự kiện pháp lý làm phát sinh quan hệ vợ chồng là <b>được cấp Giấy chứng nhận đăng ký kết hôn</b> (KHÔNG phải tổ chức đám cưới hay chung sống!).',
      kw: ['sự kiện pháp lý', 'sự biến pháp lý', 'hành vi pháp lý', 'đăng ký kết hôn', 'giấy chứng nhận đăng ký kết hôn', 'núi lửa', 'thiên tai', 'hôn nhân gia đình']
    },
    {
      id: 't12', ch: 'BÀI 5', chNum: 5, lesson: 'b5',
      title: '12. Phân biệt 4 hình thức Thực hiện pháp luật (Siêu hay ra thi!)',
      body: '• <b>Tuân thủ PL</b> = kiềm chế <b>KHÔNG làm</b> điều cấm (↔ QP cấm đoán: <i>không gây thương tích, không buôn lậu</i>).<br>• <b>Thi hành / Chấp hành PL</b> = chủ động <b>LÀM</b> nghĩa vụ bắt buộc (↔ QP bắt buộc: <i>đóng thuế, đi NVQS</i>).<br>• <b>Sử dụng PL</b> = <b>tự chọn</b> thực hiện quyền cho phép (↔ QP cho phép: <i>kết hôn, ly hôn, khiếu nại</i>).<br>• <b>Áp dụng PL</b> = <b>CHỈ cơ quan NN / người có thẩm quyền</b> thực hiện (<i>CSGT xử phạt, Tòa tuyên án</i>).',
      kw: ['thực hiện pháp luật', 'tuân thủ pháp luật', 'thi hành pháp luật', 'chấp hành pháp luật', 'sử dụng pháp luật', 'áp dụng pháp luật', 'văn bản áp dụng']
    },
    {
      id: 't13', ch: 'BÀI 5', chNum: 5, lesson: 'b5',
      title: '13. Bẫy Vi phạm pháp luật: Ý nghĩ, Người tâm thần & Người say rượu!',
      body: '• <b>Ý nghĩ, tư tưởng</b> chưa biểu lộ ra hành vi → <b>KHÔNG phải VPPL/tội phạm</b>.<br>• <b>Người tâm thần</b> mất khả năng nhận thức, <b>phòng vệ chính đáng, tình thế cấp thiết</b> → <b>KHÔNG phải VPPL</b> (vì thiếu lỗi / không có NLTNPL / không trái PL).<br>• <b>Người say rượu</b> (tự gây ra tình trạng mất kiểm soát) phạm tội → <b>VẪN là VPPL và VẪN chịu TNPL!</b><br>• Không phải mọi hành vi trái PL đều là VPPL hoặc đều bị truy cứu TNPL.',
      kw: ['vi phạm pháp luật', 'tâm thần', 'say rượu', 'hành vi trái pháp luật', 'ý nghĩ', 'tư tưởng', 'ý thức pháp luật', 'văn hóa pháp luật', 'văn hoá pháp luật', 'pháp chế']
    },
    {
      id: 't14', ch: 'BÀI 5', chNum: 5, lesson: 'b5',
      title: '14. Phân biệt 4 hình thức LỖI & Khách thể vs Động cơ VPPL',
      body: '• <b>Cố ý trực tiếp</b>: thấy trước hậu quả & <b>mong muốn</b> xảy ra.<br>• <b>Cố ý gián tiếp</b>: thấy trước hậu quả, không mong muốn nhưng <b>để mặc</b> xảy ra (<i>chăng điện, sửa hỏng phanh</i>).<br>• <b>Vô ý quá tự tin</b>: thấy trước nhưng <b>tin ngăn ngừa được</b>.<br>• <b>Vô ý do cẩu thả</b>: <b>không thấy trước</b> dù phải thấy trước (<i>sơ suất bắn nhầm, tiêm nhầm</i>).<br>• <b>Khách thể VPPL</b> là <b>quan hệ xã hội / quyền được PL bảo vệ</b> (vd quyền sở hữu tài sản), KHÔNG phải đồ vật bị trộm! <b>Động cơ</b> = động lực bên trong (<i>ghen tuông, trốn nợ</i>).',
      kw: ['lỗi cố ý', 'cố ý trực tiếp', 'cố ý gián tiếp', 'lỗi vô ý', 'quá tự tin', 'cẩu thả', 'mặt khách quan của vi phạm', 'mặt chủ quan của vi phạm', 'mặt khách quan', 'mặt chủ quan', 'động cơ vi phạm', 'động cơ của vi phạm', 'mục đích vi phạm', 'khách thể của vi phạm', 'mối quan hệ nhân quả']
    },
    {
      id: 't15', ch: 'BÀI 5', chNum: 5, lesson: 'b5',
      title: '15. Trách nhiệm pháp lý: Cơ sở truy cứu & 4 loại TNPL',
      body: '• <b>Cơ sở truy cứu TNPL</b> là <b>vi phạm pháp luật</b> (KHÔNG phải nhân chứng/vật chứng).<br>• TNPL là <b>sự thực hiện chế tài</b> của QPPL, chỉ do cơ quan/tổ chức được NN trao quyền áp dụng.<br>• <b>Trách nhiệm hình sự</b> mang tính cá nhân tuyệt đối: <b>KHÔNG được chuyển giao</b> cho cá nhân hay tổ chức khác! Vi phạm <b>hình sự</b> gây hậu quả nguy hiểm nhất cho xã hội.',
      kw: ['trách nhiệm pháp lý', 'truy cứu trách nhiệm', 'cơ sở truy cứu', 'trách nhiệm hình sự', 'trách nhiệm hành chính', 'trách nhiệm dân sự', 'trách nhiệm kỷ luật', 'vi phạm kỷ luật']
    },
    {
      id: 't16', ch: 'BÀI 6', chNum: 6, lesson: 'b6',
      title: '16. Hiến pháp 2013: Quyền con người ≠ Quyền công dân & Thẩm quyền hạn chế',
      body: '• <b>Quyền con người KHÔNG đồng nhất với quyền công dân</b> (quyền công dân gắn với quốc tịch VN).<br>• Quyền con người, quyền công dân chỉ có thể bị hạn chế <b>theo quy định của LUẬT</b> (Bộ trưởng không được ban hành quy định hạn chế quyền sở hữu 1 xe gắn máy!).<br>• Sửa đổi Hiến pháp cần ít nhất <b>2/3 tổng số ĐBQH</b> tán thành.',
      kw: ['quyền con người', 'quyền công dân', 'sửa đổi hiến pháp', 'luật hiến pháp', 'xe gắn máy', 'hạn chế quyền con người', 'hạn chế quyền công dân']
    },
    {
      id: 't17', ch: 'BÀI 6', chNum: 6, lesson: 'b6',
      title: '17. Luật Hình sự: Khung hình phạt, Tuổi TNHS, Phòng vệ & Đồng phạm',
      body: '• <b>Tù có thời hạn</b>: tối thiểu <b>3 tháng</b>, tối đa <b>20 năm</b> (tổng hợp nhiều tội ≤ 30 năm).<br>• <b>Cải tạo không giam giữ</b>: <b>6 tháng – 3 năm</b>.<br>• <b>Phạt tiền & Trục xuất</b>: <b>vừa là hình phạt chính vừa là hình phạt bổ sung</b>.<br>• <b>Tuổi TNHS</b>: đủ 16 tuổi chịu mọi tội; đủ 14–<16 chỉ tội rất/đặc biệt nghiêm trọng nhất định.<br>• <b>Phòng vệ chính đáng, tình thế cấp thiết</b> → <b>KHÔNG phải tội phạm</b>. <b>Đồng phạm</b> luôn nguy hiểm hơn tội đơn lẻ.',
      kw: ['luật hình sự', 'tội phạm', 'tù có thời hạn', 'cải tạo không giam giữ', 'phạt tiền', 'trục xuất', 'phòng vệ chính đáng', 'tình thế cấp thiết', 'đồng phạm', 'hình phạt chính', 'hình phạt bổ sung', 'tử hình', 'chung thân', 'chuẩn bị phạm tội', 'phạm tội chưa đạt'],
      exclude: ['tố tụng hình sự']
    },
    {
      id: 't18', ch: 'BÀI 6', chNum: 6, lesson: 'b6',
      title: '18. Luật Dân sự & Hôn nhân–GĐ: Sở hữu, Hợp đồng, Vay nợ & Thừa kế',
      body: '• Phương pháp Luật Dân sự: <b>bình đẳng, tự định đoạt, tự do ý chí, tự chịu trách nhiệm</b>, làm tất cả những gì luật không cấm.<br>• Chủ sở hữu <b>không được lạm dụng</b> gây ồn ào/thiệt hại cho hàng xóm. Hợp đồng trái đạo đức XH (<i>chu cấp tình nhân đã có vợ</i>) → <b>vô hiệu</b>.<br>• <b>Vay tiền đến hạn không trả</b> (không lừa đảo/bỏ trốn) là <b>quan hệ dân sự</b>, KHÔNG xử lý hình sự!<br>• <b>Hàng thừa kế 1</b>: vợ/chồng, cha mẹ đẻ/nuôi, con đẻ/nuôi; thừa kế không phụ thuộc di chúc hưởng <b>2/3 một suất</b>. Tuổi kết hôn: Nam ≥ 20, Nữ ≥ 18.',
      kw: ['luật dân sự', 'quan hệ dân sự', 'quyền sở hữu', 'biệt thự', 'hợp đồng dân sự', 'hợp đồng vô hiệu', 'vay nợ', '200 triệu', 'thừa kế', 'di chúc', 'hàng thừa kế', 'bồi thường thiệt hại', 'kết hôn', 'ly hôn', 'hoa khôi'],
      exclude: ['tố tụng dân sự']
    },
    {
      id: 't19', ch: 'BÀI 6', chNum: 6, lesson: 'b6',
      title: '19. Luật Hành chính, Lao động & Phòng chống tham nhũng',
      body: '• <b>Hành chính</b>: phương pháp <i>mệnh lệnh – phục tùng</i>; cá nhân và tổ chức đều có quyền <b>khiếu nại VÀ khởi kiện hành chính</b> đối với QĐHC trái luật.<br>• <b>Lao động (BLLĐ 2019)</b>: 2 loại HĐLĐ (không xác định thời hạn & xác định thời hạn ≤ 36 tháng); giờ làm ≤ <b>8h/ngày, 48h/tuần</b>; tuổi lao động ≥ <b>15 tuổi</b>.<br>• <b>Tham nhũng</b>: hành vi của <b>người có chức vụ, quyền hạn</b> lợi dụng chức vụ, quyền hạn <b>vì vụ lợi</b>.',
      kw: ['luật hành chính', 'quyết định hành chính', 'khiếu nại', 'khởi kiện hành chính', 'xử phạt vi phạm hành chính', 'luật lao động', 'hợp đồng lao động', 'thử việc', 'tham nhũng', 'hối lộ', 'tham ô', 'vụ lợi', 'công chức'],
      exclude: ['địa giới đơn vị hành chính', 'đơn vị hành chính']
    },
    {
      id: 't20', ch: 'BÀI 6', chNum: 6, lesson: 'b6',
      title: '20. Luật Tố tụng (Hình sự & Dân sự): 5 giai đoạn & 2 cấp xét xử',
      body: '• <b>Tố tụng hình sự</b> gồm 5 giai đoạn: <b>Khởi tố → Điều tra → Truy tố → Xét xử → Thi hành án</b> (khởi tố bị can, hỏi cung bị can thuộc <i>Tố tụng hình sự</i>, KHÔNG phải Luật Hình sự!).<br>• <b>Tố tụng dân sự</b>: phương pháp <i>mệnh lệnh kết hợp tôn trọng quyền tự định đoạt</i>; nếu các đương sự <b>hòa giải thành</b> tại Tòa → Tòa <b>không xét xử</b> mà ra quyết định <b>công nhận sự thỏa thuận</b>.<br>• Hệ thống Tòa án thực hiện chế độ <b>2 cấp xét xử</b>: <i>Sơ thẩm & Phúc thẩm</i> (Giám đốc thẩm, Tái thẩm là thủ tục xét lại đặc biệt).',
      kw: ['tố tụng', 'khởi tố', 'hỏi cung', 'truy tố', 'sơ thẩm', 'phúc thẩm', 'giám đốc thẩm', 'tái thẩm', 'hòa giải', 'đương sự', 'tự định đoạt', 'thi hành án']
    }
  ];

  const LESSON_META = {
    b1: { id: 'b1', idx: 0, ch: 1, short: 'Bài 1 · Nhà nước & Bộ máy NN VN' },
    b2: { id: 'b2', idx: 1, ch: 2, short: 'Bài 2 · Bản chất, Thuộc tính & Nguồn PL' },
    b3: { id: 'b3', idx: 2, ch: 3, short: 'Bài 3 · Quy phạm Pháp luật' },
    b4: { id: 'b4', idx: 3, ch: 4, short: 'Bài 4 · Quan hệ PL & Sự kiện pháp lý' },
    b5: { id: 'b5', idx: 4, ch: 5, short: 'Bài 5 · Thực hiện PL, VPPL & TNPL' },
    b6: { id: 'b6', idx: 5, ch: 6, short: 'Bài 6 · Các ngành luật chuyên ngành VN' }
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
  const BOILERPLATE_RE = /(?:theo\s+(?:quan\s+điểm\s+)?(?:của\s+)?(?:chủ\s+nghĩa\s+mác\s*-?\s*lênin|hiến\s+pháp\s*2013)[,: ]*)/giu;

  function matchQuestion(q) {
    if (!q) return null;
    const rawQText = norm(q.q || '');
    const qText = rawQText.replace(BOILERPLATE_RE, ' ').replace(/\s+/g, ' ').trim() || rawQText;
    const opts = (q.o || []).map(norm);
    const ansIdx = new Set(q.a || []);
    const ansRaw = [...ansIdx].map(i => opts[i] || '');
    const isMetaPos = ansRaw.some(s => META_ANS_RE.test(s) && !META_WRONG_RE.test(s));
    const ansText = isMetaPos
      ? opts.filter(s => !META_ANS_RE.test(s)).join(' ')
      : ansRaw.join(' ');
    const otherText = opts.filter((_, i) => !ansIdx.has(i) && !META_ANS_RE.test(opts[i])).join(' ');

    let best = null, bestScore = 0;

    for (const t of TRAPS) {
      // Câu đã gắn bài rõ ràng (Bài 1–6) chỉ khớp đúng thẻ cùng bài, tránh lệch bài
      if (q.ch && t.chNum !== q.ch) continue;
      if (t.exclude && t.exclude.some(ex => hasKw(qText, ex))) continue;
      let raw = 0;
      for (const kw of t.kw) {
        const w = Math.min(20, kw.length) + (kw.includes(' ') ? 6 : 0);
        if (hasKw(qText, kw)) raw += w * 1.6;
        else if (hasKw(ansText, kw)) raw += w * 1.1;
        else if (hasKw(otherText, kw)) raw += w * 0.25;
      }
      if (raw < 12) continue;
      if (raw > bestScore) {
        bestScore = raw;
        best = t;
      }
    }

    if (best) {
      return { trap: best, lesson: LESSON_META[best.lesson] || null };
    }
    const fbKey = q.ch >= 1 && q.ch <= 6 ? ('b' + q.ch) : 'b1';
    return { trap: null, lesson: LESSON_META[fbKey] || LESSON_META.b1 };
  }

  function renderDialog(filter = '') {
    const list = document.getElementById('hb-list');
    if (!list) return;
    const q = norm(filter).trim();
    const items = q ? TRAPS.filter(t => norm(t.title + ' ' + t.body + ' ' + t.ch + ' ' + t.kw.join(' ')).includes(q)) : TRAPS;
    if (!items.length) {
      list.innerHTML = '<div class="mut" style="text-align:center;padding:24px">Không tìm thấy từ khóa phù hợp.</div>';
      return;
    }
    const chCls = n => n <= 2 ? 'b1' : n <= 4 ? 'b2' : 'b5';
    list.innerHTML = items.map(t => {
      const l = LESSON_META[t.lesson];
      return `<div class="hb-card">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap">
          <span class="k ${chCls(t.chNum)}">${t.ch}</span>
          <h4 style="margin:0">${t.title}</h4>
          ${l ? `<button type="button" class="hb-jump" data-hb-lesson="${l.id}" style="margin-left:auto">📖 ${l.short}</button>` : ''}
        </div>
        <div style="line-height:1.68">${t.body}</div>
      </div>`;
    }).join('');
    list.querySelectorAll('[data-hb-lesson]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dlg = document.getElementById('hb');
        dlg?.close();
        const qm = document.getElementById('qm');
        if (qm?.open) qm.close();
        window.PldcApp?.goLesson(btn.dataset.hbLesson);
      });
    });
  }

  function bindDialog() {
    const dlg = document.getElementById('hb');
    if (!dlg || dlg.dataset.pldcBound) return;
    dlg.dataset.pldcBound = '1';
    const inp = document.getElementById('hb-search');
    document.getElementById('hb-close')?.addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    inp?.addEventListener('input', () => renderDialog(inp.value));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindDialog);
  else bindDialog();

  window.PldcHandbook = {
    TRAPS,
    LESSON_META,
    match: matchQuestion,
    open(initialFilter = '') {
      bindDialog();
      const dlg = document.getElementById('hb');
      if (!dlg) return;
      const inp = document.getElementById('hb-search');
      if (inp) inp.value = initialFilter;
      renderDialog(initialFilter);
      dlg.showModal();
      setTimeout(() => inp?.focus(), 40);
    }
  };
})();
