/* ==========================================================================
   hub-videos.js — Trang chính Video toàn Hub (chứa video của tất cả các môn)
   - Bấm logo góc trên trái (#brandToggle) để chuyển giữa Hub và Trang Video.
   - Các trang video bên trong từng môn (Bán dẫn, Triết học...) là trang con,
     liên kết trực tiếp về đây qua window.HubVideoPortal.open().
   - Bố cục phẳng, không bọc khung thừa, dùng đúng màu nền của Hub.
   ========================================================================== */
(() => {
  'use strict';

  const SUBJECT_TABS = [
    { id: 'all', label: 'Tất cả' },
    { id: 'triet-hoc', label: 'Triết học' },
    { id: 'ban-dan', label: 'Vật lý bán dẫn' }
  ];

  // Nguồn video dùng chung cho toàn Hub (Triết học xếp trước Bán dẫn)
  const VIDEOS = [
    // Triết học Mác – Lênin (4 video kèm tóm tắt đủ ý)
    {
      key: 'triet-hoc:b1', subj: 'triet-hoc', vidId: 'b1', subjName: 'Triết học', badge: 'CH.1 · Bài 1', dur: '5:46', sec: 346,
      src: 'mon/triet-hoc/video/triet-b1-van-de-co-ban-b6.html', thumb: 'mon/triet-hoc/video/thumbs/b1.jpg',
      title: 'Khái lược & Vấn đề cơ bản của Triết học',
      short: 'Nguồn gốc Đông–Tây, thế giới quan, 2 mặt vấn đề cơ bản, CNDV/CNDT, khả tri/bất khả tri, PBC/PSH.',
      lead: 'Giải quyết trọn bộ kiến thức nền tảng Chương 1 qua câu chuyện đối thoại giữa Trâm và Phúc (giữa “manifest tiền tự về” và “phải đi làm mới có lương”).',
      sections: [
        { heading: '1. Nguồn gốc & Khái niệm', items: ['Ra đời khoảng thế kỷ VIII–VI TCN: Trung Hoa (“Triết” = trí), Ấn Độ (“Darshana” = chiêm ngưỡng), Hy Lạp (“Philosophia” = yêu mến sự thông thái).', '2 nguồn gốc: nhận thức (khái quát, trừu tượng hóa) và xã hội (phân công lao động, trí óc tách khỏi chân tay, giai cấp).', 'Triết học là hạt nhân lý luận của thế giới quan, nghiên cứu quy luật chung nhất của tự nhiên, xã hội và tư duy.', 'Đối tượng qua các thời kỳ: triết học tự nhiên → thần học → TK XV–XVIII các khoa học tách riêng.'] },
        { heading: '2. Vấn đề cơ bản của triết học (Ăngghen)', items: ['Gồm 2 mặt: (1) Vật chất hay ý thức có trước, quyết định cái nào? (2) Con người có nhận thức được thế giới hay không?', 'Chủ nghĩa duy vật: chất phác cổ đại (Thales: nước), siêu hình TK XVII–XVIII (cỗ máy), duy vật biện chứng (Mác, Ăngghen, Lênin).', 'Chủ nghĩa duy tâm: chủ quan (Berkeley) & khách quan (Plato, Hegel). Nhị nguyên (Descartes): 2 gốc song song.', 'Mặt 2: khả tri vs bất khả tri (Hume; Kant với “vật tự nó”). Ăngghen bác bỏ bất khả tri bằng thực tiễn.'] },
        { heading: '3. Hai phương pháp tư duy', items: ['Siêu hình: xem sự vật cô lập, đứng yên.', 'Biện chứng: xem sự vật trong mối liên hệ, vận động và phát triển (tự phát cổ đại → duy tâm cổ điển Đức → duy vật của Mác).'] }
      ],
      trap: 'Bẫy đề thi: Duy tâm chưa chắc là bất khả tri — Hegel là nhà duy tâm khách quan nhưng vẫn thuộc thuyết khả tri.'
    },
    {
      key: 'triet-hoc:b2', subj: 'triet-hoc', vidId: 'b2', subjName: 'Triết học', badge: 'CH.1 · Bài 2', dur: '5:09', sec: 309,
      src: 'mon/triet-hoc/video/triet-b2-mac-lenin-b6.html', thumb: 'mon/triet-hoc/video/thumbs/b2.jpg',
      title: 'Triết học Mác – Lênin & Vai trò trong đời sống xã hội',
      short: 'Điều kiện ra đời, 3 nguồn gốc lý luận, 3 tiền đề KHTN, bước ngoặt cách mạng & 2 chức năng cơ bản.',
      lead: 'Lý giải vì sao triết học Mác cần đủ 4 yếu tố: đất (thời đại), giống (lý luận), nắng (khoa học) và người trồng (Mác & Ăngghen).',
      sections: [
        { heading: '1. Điều kiện KT–XH & Nguồn gốc lý luận', items: ['Ra đời những năm 40 TK XIX khi cách mạng công nghiệp phát triển mạnh; phong trào công nhân trở thành lực lượng chính trị độc lập (Lyon, Hiến chương, Silesia).', '3 nguồn gốc lý luận (“triết Đức – kinh tế Anh – xã hội Pháp”): Triết học cổ điển Đức (Hegel, Feuerbach), KTCT cổ điển Anh (Adam Smith, Ricardo), CNXH không tưởng Pháp (Saint-Simon, Fourier).', 'Nguồn gốc trực tiếp của riêng triết học Mác là triết học cổ điển Đức.'] },
        { heading: '2. Ba tiền đề KHTN & Các giai đoạn phát triển', items: ['Định luật bảo toàn & chuyển hóa năng lượng, Thuyết tế bào, Thuyết tiến hóa Darwin.', 'Mốc phát triển: 1841–1844, 1844–1848 (Tuyên ngôn của Đảng Cộng sản), 1848–1895, và Lênin phát triển trong giai đoạn mới.'] },
        { heading: '3. Bước ngoặt cách mạng & Chức năng – Vai trò', items: ['5 điểm bước ngoặt: thống nhất duy vật + biện chứng; sáng tạo CNDV lịch sử; gắn lý luận với thực tiễn; vũ khí lý luận của giai cấp vô sản; chấm dứt tham vọng làm “khoa học của các khoa học”.', '2 chức năng: Thế giới quan và Phương pháp luận. Vai trò: định hướng nhận thức – thực tiễn, phân tích xu hướng xã hội, cơ sở xây dựng CNXH & đổi mới ở Việt Nam.'] }
      ],
      trap: 'Bẫy đề thi: Không chọn định luật Newton hay thuyết tương đối vào 3 tiền đề khoa học tự nhiên TK XIX.'
    },
    {
      key: 'triet-hoc:b3', subj: 'triet-hoc', vidId: 'b3', subjName: 'Triết học', badge: 'CH.2 · Bài 3', dur: '6:57', sec: 417,
      src: 'mon/triet-hoc/video/triet-b3-vat-chat-y-thuc.html', thumb: 'mon/triet-hoc/video/thumbs/b3.jpg',
      title: 'Vật chất, Ý thức & Quan hệ biện chứng',
      short: 'Định nghĩa Vật chất Lênin, 5 hình thức vận động, nguồn gốc tự nhiên–xã hội của Ý thức & mối quan hệ biện chứng.',
      lead: 'Bắt đầu từ câu hỏi đời thường “sóng wifi không sờ thấy được có phải vật chất không?”, cùng Trâm & Phúc du hành từ thời cổ đại, phòng thí nghiệm cuối TK XIX đến thời đồ đá.',
      sections: [
        { heading: '1. Vật chất & Định nghĩa của Lênin (1908)', items: ['Cổ đại đồng nhất vật chất với vật thể cụ thể (Thales: nước, Heraclitus: lửa, Anaximenes: không khí, Democritus: nguyên tử).', 'Cuối TK XIX: tia X (1895), phóng xạ, electron (1897) phá vỡ giới hạn hiểu biết cũ → khủng hoảng vật lý.', 'Định nghĩa Lênin: phạm trù triết học chỉ thực tại khách quan, đem lại cho con người trong cảm giác, được cảm giác chép lại/chụp lại/phản ánh và tồn tại không lệ thuộc vào cảm giác.', 'Thuộc tính quan trọng nhất: thực tại khách quan (tồn tại ngoài ý thức).'] },
        { heading: '2. Vận động (5 hình thức) & Đứng im', items: ['Vận động là phương thức tồn tại của vật chất; Ăngghen chia 5 hình thức từ thấp đến cao: Cơ học → Vật lý → Hóa học → Sinh học → Xã hội.', 'Hình thức cao bao hàm hình thức thấp nhưng không thể quy về hình thức thấp; đứng im chỉ là tương đối, tạm thời.'] },
        { heading: '3. Ý thức & Mối quan hệ biện chứng với Vật chất', items: ['Nguồn gốc tự nhiên (bộ óc + thế giới khách quan — điều kiện cần) & nguồn gốc xã hội (lao động + ngôn ngữ — quyết định trực tiếp).', 'Bản chất: hình ảnh chủ quan của thế giới khách quan, phản ánh năng động, sáng tạo; kết cấu gồm tri thức (cốt lõi), tình cảm, ý chí.', 'Vật chất quyết định ý thức; ý thức tác động trở lại vật chất thông qua thực tiễn. Bài học: xuất phát từ thực tế khách quan, phát huy tính năng động chủ quan.'] }
      ],
      trap: 'Bẫy đề thi: Phản xạ và tâm lý động vật (như mèo nghe tiếng mở hộp pate) CHƯA phải ý thức — ý thức chỉ có ở con người.'
    },
    {
      key: 'triet-hoc:b4', subj: 'triet-hoc', vidId: 'b4', subjName: 'Triết học', badge: 'CH.2 · Bài 4', dur: '7:15', sec: 435,
      src: 'mon/triet-hoc/video/triet-b4-phep-bien-chung.html', thumb: 'mon/triet-hoc/video/thumbs/b4.jpg',
      title: '2 Nguyên lý & 6 Cặp Phạm Trù cơ bản của PBCDV',
      short: 'Liên hệ phổ biến, Phát triển (đường xoáy ốc), và trọn bộ 6 cặp phạm trù: Riêng–Chung, Nhân–Quả, Tất–Ngẫu, ND–HT, Bản chất–HT, KN–HT.',
      lead: 'Bắt đầu từ cơn mưa làm lỡ xe và mất điểm chuyên cần, cùng Trâm & Phúc qua hải đăng, ao ếch, chợ trái cây, bàn domino, ngã tư nắng–mưa, tiệm bánh, hậu trường sân khấu và xưởng gốm.',
      sections: [
        { heading: '1. Hai nguyên lý cơ bản', items: ['Mối liên hệ phổ biến: sự vật không tồn tại cô lập mà ràng buộc, tác động, chuyển hóa nhau. 3 tính chất: khách quan, phổ biến, đa dạng phong phú → nguyên tắc toàn diện & lịch sử – cụ thể.', 'Sự phát triển: vận động theo hướng đi lên (chất mới ra đời từ cái cũ), quanh co theo đường xoáy ốc. 3 tính chất + kế thừa → quan điểm phát triển.'] },
        { heading: '2. Ba cặp phạm trù đầu', items: ['Cái riêng – Cái chung – Cái đơn nhất: cái chung chỉ tồn tại trong cái riêng; riêng phong phú hơn, chung sâu sắc hơn; đơn nhất và chung có thể chuyển hóa.', 'Nguyên nhân – Kết quả: nguyên nhân là sự tác động gây biến đổi (nối tiếp thời gian như ngày→đêm chưa phải nhân quả).', 'Tất nhiên – Ngẫu nhiên: tất nhiên do nguyên nhân cơ bản bên trong; ngẫu nhiên do bên ngoài. Dựa vào tất nhiên nhưng có phương án cho ngẫu nhiên.'] },
        { heading: '3. Ba cặp phạm trù sau', items: ['Nội dung – Hình thức: hình thức không chỉ là vỏ ngoài mà là cách tổ chức, liên kết bền vững. Nội dung quyết định hình thức; hình thức tác động trở lại.', 'Bản chất – Hiện tượng: bản chất sâu, ổn định bên trong; hiện tượng phong phú, hay đổi bên ngoài, có khi xuyên tạc bản chất.', 'Khả năng – Hiện thực: hiện thực là cái đang có; khả năng là cái sẽ có khi đủ điều kiện khách quan và nhân tố chủ quan.'] }
      ],
      trap: 'Bẫy đề thi: Xảy ra trước chưa chắc là nguyên nhân (ngày không sinh ra đêm); mặt nạ hay biểu hiện ngoài mới chỉ là hiện tượng, chưa phải bản chất.'
    },
    {
      key: 'triet-hoc:b5', subj: 'triet-hoc', vidId: 'b5', subjName: 'Triết học', badge: 'CH.2 · Bài 5', dur: '7:24', sec: 444,
      src: 'mon/triet-hoc/video/triet-b5-sau-cap-pham-tru.html', thumb: 'mon/triet-hoc/video/thumbs/b5.jpg',
      title: '6 Cặp Phạm Trù cơ bản của PBCDV (Chuyên sâu & Bẫy đề thi)',
      short: 'Riêng–Chung–Đơn nhất, Nhân–Quả, Tất–Ngẫu, Nội dung–Hình thức, Bản chất–Hiện tượng, Khả năng–Hiện thực kèm bẫy đề thi.',
      lead: 'Mỗi cặp phạm trù gắn một câu chuyện riêng và một bẫy đề thi: tiệm mèo, vụ án chậu cây héo, vòng quay hội chợ, phòng nhạc, đài thiên văn và nông trại ấp trứng.',
      sections: [
        { heading: '1. Cái riêng – Cái chung & Nguyên nhân – Kết quả', items: ['Cái chung chỉ là một bộ phận/mặt của cái riêng và tồn tại trong cái riêng; riêng phong phú hơn, chung sâu sắc hơn; đơn nhất và chung chuyển hóa được.', 'Nguyên nhân gây biến đổi tạo ra kết quả — cần phân biệt với nối tiếp thời gian (gà gáy→trời sáng), nguyên cớ và điều kiện.'] },
        { heading: '2. Tất nhiên – Ngẫu nhiên & Nội dung – Hình thức', items: ['Ngẫu nhiên vẫn có nguyên nhân (chủ yếu bên ngoài) và khách quan như tất nhiên; tất nhiên là cái chung nhưng không phải cái chung nào cũng tất nhiên.', 'Nội dung biến đổi nhanh hơn và quyết định hình thức; hình thức ổn định hơn và tác động trở lại (thúc đẩy hoặc kìm hãm).'] },
        { heading: '3. Bản chất – Hiện tượng & Khả năng – Hiện thực', items: ['Bản chất sâu, ổn định bên trong; hiện tượng biểu hiện ra ngoài, có khi ngược bản chất (ống hút khúc xạ, Mặt Trời mọc/lặn).', 'Khả năng là cái chưa có nhưng sẽ có khi đủ điều kiện; trứng luộc thì không có khả năng thật — trong xã hội cần cả điều kiện khách quan và nhân tố chủ quan.'] }
      ],
      trap: 'Bẫy đề thi: Không nói “cái riêng nằm trọn trong cái chung”; không nhầm nguyên cớ / nối tiếp thời gian với nguyên nhân; ngẫu nhiên VẪN có nguyên nhân khách quan.'
    },
    {
      key: 'triet-hoc:b6', subj: 'triet-hoc', vidId: 'b6', subjName: 'Triết học', badge: 'CH.2 · Bài 6', dur: '6:26', sec: 386,
      src: 'mon/triet-hoc/video/triet-b6-ly-luan-nhan-thuc.html', thumb: 'mon/triet-hoc/video/thumbs/b6.jpg',
      title: 'Lý luận Nhận thức duy vật biện chứng',
      short: 'Thực tiễn & 3 hình thức, 4 vai trò với nhận thức, Cảm tính → Lý tính → Thực tiễn, 4 tính chất của Chân lý.',
      lead: 'Từ đĩa trứng ốp la cháy đen vì chỉ đọc công thức, cùng Trâm & Phúc đi qua đồng ruộng, lớp bầu cử, phòng thí nghiệm, sạp sầu riêng, bãi thả máy bay giấy và đỉnh núi nấu mì.',
      sections: [
        { heading: '1. Thực tiễn & 4 vai trò đối với nhận thức', items: ['Thực tiễn: toàn bộ hoạt động vật chất có mục đích, mang tính lịch sử – xã hội nhằm cải biến tự nhiên và xã hội (ngồi nghĩ chưa phải thực tiễn).', '3 hình thức: sản xuất vật chất (quan trọng nhất, nền tảng), hoạt động chính trị – xã hội, thực nghiệm khoa học.', '4 vai trò: là cơ sở, động lực, mục đích của nhận thức và là tiêu chuẩn kiểm tra chân lý.'] },
        { heading: '2. Con đường biện chứng của nhận thức (Lênin)', items: ['Nhận thức cảm tính (trực tiếp, bề ngoài): Cảm giác → Tri giác → Biểu tượng (ví dụ trái sầu riêng).', 'Nhận thức lý tính (gián tiếp, khái quát, bản chất): Khái niệm → Phán đoán → Suy lý.', 'Công thức Lênin: từ trực quan sinh động đến tư duy trừu tượng, và từ tư duy trừu tượng đến thực tiễn (lặp lại ở vòng cao hơn).'] },
        { heading: '3. Chân lý & 4 tính chất', items: ['Chân lý: tri thức phù hợp với hiện thực khách quan và được thực tiễn kiểm nghiệm.', '4 tính chất: khách quan, tương đối (chưa đầy đủ), tuyệt đối (trọn vẹn, góp dần từ tương đối), cụ thể (gắn với điều kiện như nước sôi 100°C ở 1 atm, lên núi cao sôi ~90°C).'] }
      ],
      trap: 'Bẫy đề thi: Không được coi số đông là chân lý; không tách rời cảm tính khỏi lý tính (dễ rơi vào duy cảm hoặc duy lý).'
    },
    {
      key: 'triet-hoc:b7', subj: 'triet-hoc', vidId: 'b7', subjName: 'Triết học', badge: 'CH.3 · Bài 7', dur: '5:58', sec: 358,
      src: 'mon/triet-hoc/video/triet-b7-hinh-thai-kinh-te-xa-hoi.html', thumb: 'mon/triet-hoc/video/thumbs/b7.jpg',
      title: 'Học thuyết Hình thái Kinh tế – Xã hội',
      short: 'Sản xuất vật chất, LLSX–QHSX (cái cây & cái chậu), CSHT–KTTT (móng & mái), 5 hình thái & bỏ qua TBCN.',
      lead: 'Từ chiếc rìu đá đến cánh tay robot, cùng Trâm & Phúc qua hang đá, quán trà sữa, vườn cây vỡ chậu, công trường xây nhà và bến cảng để hiểu quy luật vận động của xã hội.',
      sections: [
        { heading: '1. Sản xuất vật chất & LLSX – QHSX', items: ['Sản xuất vật chất là nền tảng tồn tại và phát triển xã hội.', 'Phương thức sản xuất = Lực lượng sản xuất (người lao động là quan trọng nhất, công cụ là yếu tố động nhất) + Quan hệ sản xuất (sở hữu quyết định tổ chức quản lý và phân phối).', 'Quy luật: QHSX phải phù hợp với trình độ phát triển của LLSX (như cái chậu phải vừa với cái cây; lạc hậu hay vượt quá xa đều kìm hãm).'] },
        { heading: '2. Cơ sở hạ tầng & Kiến trúc thượng tầng', items: ['CSHT là toàn bộ QHSX hợp thành cơ cấu kinh tế (KHÔNG gồm máy móc, nhà xưởng!).', 'KTTT là các quan điểm tư tưởng (chính trị, pháp luật, đạo đức...) và thiết chế tương ứng (nhà nước tác động mạnh nhất).', 'CSHT quyết định KTTT (móng quyết mái); KTTT tác động trở lại bảo vệ CSHT.'] },
        { heading: '3. Quá trình lịch sử – tự nhiên & Việt Nam', items: ['5 hình thái: Cộng sản nguyên thủy → Chiếm hữu nô lệ → Phong kiến → Tư bản chủ nghĩa → Cộng sản chủ nghĩa.', 'Việt Nam quá độ lên CNXH bỏ qua chế độ TBCN: bỏ qua địa vị thống trị của QHSX và KTTT tư bản, nhưng vẫn tiếp thu thành tựu nhân loại (nhất là khoa học công nghệ).'] }
      ],
      trap: 'Bẫy đề thi: Máy móc, nhà xưởng KHÔNG thuộc cơ sở hạ tầng (chúng thuộc lực lượng sản xuất). Cơ sở hạ tầng chỉ gồm các quan hệ sản xuất.'
    },
    {
      key: 'triet-hoc:b8', subj: 'triet-hoc', vidId: 'b8', subjName: 'Triết học', badge: 'CH.3 · Bài 8', dur: '6:16', sec: 376,
      src: 'mon/triet-hoc/video/triet-b8-giai-cap-va-dan-toc.html', thumb: 'mon/triet-hoc/video/thumbs/b8.jpg',
      title: 'Giai cấp và Dân tộc',
      short: 'Định nghĩa Lênin, nguồn gốc tư hữu, 3 hình thức đấu tranh giai cấp, 5 đặc trưng dân tộc & quan hệ biện chứng với nhân loại.',
      lead: 'Từ chuyện làm quần quật sao người ở lầu trên người trả trọ chật vật, cùng Trâm & Phúc đi qua kho lúa, sân đình đánh trống đồng, bến sông đắp đê và bó đũa đoàn kết.',
      sections: [
        { heading: '1. Giai cấp & nguồn gốc giai cấp', items: ['Định nghĩa Lênin: khác nhau về (1) quan hệ với tư liệu sản xuất (quyết định nhất), (2) vai trò trong tổ chức lao động, (3) cách hưởng và phần hưởng của cải.', 'Nguồn gốc sâu xa: lực lượng sản xuất phát triển tạo ra của dư. Nguồn gốc trực tiếp: chế độ tư hữu về tư liệu sản xuất.', 'Kết cấu gồm: giai cấp cơ bản, giai cấp không cơ bản và tầng lớp trung gian (trí thức KHÔNG phải là giai cấp).'] },
        { heading: '2. Đấu tranh giai cấp (3 hình thức)', items: ['Là tất yếu và là một động lực quan trọng, trực tiếp (không phải duy nhất — gốc sâu là mâu thuẫn LLSX – QHSX).', '3 hình thức của vô sản trước khi giành chính quyền: đấu tranh kinh tế, đấu tranh chính trị (cao nhất, cần đảng tiên phong), đấu tranh tư tưởng.'] },
        { heading: '3. Dân tộc & quan hệ giai cấp – dân tộc – nhân loại', items: ['Tiến trình: Thị tộc → Bộ lạc → Bộ tộc → Dân tộc.', '5 đặc trưng dân tộc (đất, tiền, tiếng, tính, nhà nước): cùng lãnh thổ, thống nhất kinh tế (cơ sở gắn kết), ngôn ngữ chung, bản sắc tâm lý – văn hóa chung, nhà nước & pháp luật thống nhất.', 'Quan hệ biện chứng: giai cấp quyết định xu hướng dân tộc; giải phóng dân tộc là tiền đề giải phóng giai cấp; lợi ích nhân loại là tiền đề cho cả hai. Việt Nam: độc lập dân tộc gắn liền với chủ nghĩa xã hội.'] }
      ],
      trap: 'Bẫy đề thi: Trí thức là tầng lớp xã hội trung gian, KHÔNG phải là giai cấp; đấu tranh giai cấp là MỘT động lực quan trọng, KHÔNG phải duy nhất.'
    },
    // Vật lý bán dẫn (11 video)
    { key: 'ban-dan:0', subj: 'ban-dan', vidId: '0', subjName: 'Vật lý bán dẫn', badge: 'Tổng quan', dur: '9:01', sec: 541, src: 'mon/ban-dan/video/bai0-video/phan-0-tong-quan.html', thumb: 'mon/ban-dan/video/thumbs/b0.webp', title: 'Từ nắm cát đến con chip: hành trình 10 chặng Vật lý Bán dẫn' },
    { key: 'ban-dan:4', subj: 'ban-dan', vidId: '4', subjName: 'Vật lý bán dẫn', badge: 'Bài 4', dur: '22:06', sec: 1326, src: 'mon/ban-dan/video/bai4-video/buoi-4-video.html', thumb: 'mon/ban-dan/video/thumbs/b4.webp', title: 'Lý thuyết lượng tử của chất rắn: dải năng lượng, khối lượng hiệu dụng, mật độ trạng thái, Fermi–Dirac' },
    { key: 'ban-dan:5', subj: 'ban-dan', vidId: '5', subjName: 'Vật lý bán dẫn', badge: 'Bài 5', dur: '17:29', sec: 1049, src: 'mon/ban-dan/video/bai5-video/buoi-5-video.html', thumb: 'mon/ban-dan/video/thumbs/b5.webp', title: 'Bán dẫn ở cân bằng: đếm hạt tải, mức Fermi, donor và acceptor' },
    { key: 'ban-dan:6', subj: 'ban-dan', vidId: '6', subjName: 'Vật lý bán dẫn', badge: 'Bài 6', dur: '24:53', sec: 1493, src: 'mon/ban-dan/video/bai6-video/buoi-6-video.html', thumb: 'mon/ban-dan/video/thumbs/b6.webp', title: 'Bán dẫn pha tạp: mức Fermi, ion hóa, bù trừ, nhiệt độ, thế nội tại' },
    { key: 'ban-dan:7', subj: 'ban-dan', vidId: '7', subjName: 'Vật lý bán dẫn', badge: 'Bài 7', dur: '24:57', sec: 1497, src: 'mon/ban-dan/video/bai7-video/buoi-7-video.html', thumb: 'mon/ban-dan/video/thumbs/b7.webp', title: 'Vận chuyển hạt tải: trôi, khuếch tán, Einstein, pha tạp không đều, Hall' },
    { key: 'ban-dan:8', subj: 'ban-dan', vidId: '8', subjName: 'Vật lý bán dẫn', badge: 'Bài 8', dur: '22:19', sec: 1339, src: 'mon/ban-dan/video/bai8-video/buoi-8-video.html', thumb: 'mon/ban-dan/video/thumbs/b8.webp', title: 'Hạt tải dư & Vận chuyển lưỡng cực' },
    { key: 'ban-dan:9', subj: 'ban-dan', vidId: '9', subjName: 'Vật lý bán dẫn', badge: 'Bài 9', dur: '20:11', sec: 1211, src: 'mon/ban-dan/video/bai9-video/buoi-9-video.html', thumb: 'mon/ban-dan/video/thumbs/b9.webp', title: 'Tiếp giáp p-n: Cân bằng, Ngược & Đánh thủng' },
    { key: 'ban-dan:10', subj: 'ban-dan', vidId: '10', subjName: 'Vật lý bán dẫn', badge: 'Bài 10', dur: '23:49', sec: 1429, src: 'mon/ban-dan/video/bai10-video/buoi-10-video.html', thumb: 'mon/ban-dan/video/thumbs/b10.webp', title: 'Điốt tiếp giáp p-n' },
    { key: 'ban-dan:11', subj: 'ban-dan', vidId: '11', subjName: 'Vật lý bán dẫn', badge: 'Bài 11', dur: '28:02', sec: 1682, src: 'mon/ban-dan/video/bai11-video/buoi-11-video.html', thumb: 'mon/ban-dan/video/thumbs/b11.webp', title: 'Tiếp xúc kim loại–bán dẫn và dị tiếp giáp' },
    { key: 'ban-dan:12', subj: 'ban-dan', vidId: '12', subjName: 'Vật lý bán dẫn', badge: 'Bài 12', dur: '33:58', sec: 2038, src: 'mon/ban-dan/video/bai12-video/buoi-12-video.html', thumb: 'mon/ban-dan/video/thumbs/b12.webp', title: 'Transistor hiệu ứng trường MOSFET' },
    { key: 'ban-dan:13', subj: 'ban-dan', vidId: '13', subjName: 'Vật lý bán dẫn', badge: 'Bài 13', dur: '20:16', sec: 1216, src: 'mon/ban-dan/video/bai13-video/buoi-13-video.html', thumb: 'mon/ban-dan/video/thumbs/b13.webp', title: 'Transistor lưỡng cực BJT' }
  ];

  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const canWatchGlobal = () => !window.HubAuth || !window.HubAuth.can || window.HubAuth.can('watch_video');
  const getVidAcc = v => {
    if (!window.HubAuth || !window.HubAuth.getVideoAccess) return 'show';
    if (!canWatchGlobal()) return 'lock';
    if (window.HubAuth.isSubjectHidden && window.HubAuth.isSubjectHidden(v.subj)) return 'hide';
    if (window.HubAuth.isSubjectLocked && window.HubAuth.isSubjectLocked(v.subj)) return 'lock';
    return window.HubAuth.getVideoAccess(v.subj, v.vidId);
  };
  const notifyLock = msg => { if (typeof window.toast === 'function') window.toast(msg); else alert(msg); };

  function getProgress(v) {
    if (!v.sec) return 0;
    const fname = v.src.split('/').pop();
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('hub_vid_t:') && k.endsWith(fname)) {
          const t = parseFloat(localStorage.getItem(k));
          if (!isNaN(t) && t > 1) return Math.min(100, Math.max(2, (t / v.sec) * 100));
        }
      }
    } catch {}
    return 0;
  }

  let cssAdded = false;
  function injectCss() {
    if (cssAdded) return;
    cssAdded = true;
    const st = document.createElement('style');
    st.id = 'hub-vid-css';
    st.textContent = `
#hubVidOv,#hubVidOv *{-webkit-tap-highlight-color:transparent;box-sizing:border-box}
#hubVidOv{position:fixed;inset:0;z-index:30;background:var(--mt-bg,var(--bg,#323437));color:var(--mt-text,var(--ink,#d1d0c5));overflow-y:auto;overflow-x:hidden;padding-top:64px;font-family:var(--mt-font,"Be Vietnam Pro",sans-serif)}
#hubVidOv[hidden]{display:none!important}
.hv-wrap{max-width:1440px;margin:0 auto;padding:8px 24px 48px}
.hv-head{display:flex;align-items:baseline;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:14px}
.hv-title{margin:0;font:700 22px/1.25 var(--mt-font,"Be Vietnam Pro",sans-serif);color:var(--mt-text,var(--ink,#f1f1f1))}
.hv-tabs{display:flex;align-items:center;gap:18px;border-bottom:1px solid color-mix(in srgb,var(--mt-sub,#646669) 35%,transparent);margin-bottom:22px;overflow-x:auto}
.hv-tabs .hv-count{margin-left:auto;font:500 12px/1.2 var(--mt-font,sans-serif);color:var(--mt-sub,var(--mut,#9a9da3));white-space:nowrap}
.hv-tab{appearance:none;border:0;border-bottom:2px solid transparent;background:transparent;color:var(--mt-sub,var(--mut,#8f9196));font:600 13.5px/1.2 var(--mt-font,"Be Vietnam Pro",sans-serif);padding:9px 2px;cursor:pointer;white-space:nowrap;transition:color .15s,border-color .15s}
.hv-tab.on{color:var(--mt-main,var(--main,#e2b714));border-bottom-color:var(--mt-main,var(--main,#e2b714))}
.hv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:26px 20px}
.hv-card{appearance:none;border:0;padding:0;background:transparent;color:inherit;text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:9px;transition:opacity .15s}
.hv-card:hover{opacity:.9}.hv-card.is-locked{opacity:.45}
.hv-thumb{position:relative;width:100%;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:color-mix(in srgb,var(--mt-bg,var(--bg,#323437)) 75%,#000)}
.hv-thumb img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .2s ease}
.hv-card:hover .hv-thumb img{transform:scale(1.03)}
.hv-thumb-ph{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--mt-main,#e2b714);font:700 17px/1.2 var(--mt-font,sans-serif)}
.hv-dur{position:absolute;right:6px;bottom:6px;padding:2px 5px;border-radius:4px;background:rgba(0,0,0,.8);color:#fff;font:600 11px/1.1 sans-serif;font-variant-numeric:tabular-nums}
.hv-prog{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.22)}
.hv-prog i{display:block;height:100%;background:#ff0033}
.hv-ctitle{font:600 14.5px/1.38 var(--mt-font,"Be Vietnam Pro",sans-serif);color:var(--mt-text,var(--ink,#f1f1f1));display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hv-cmeta{display:flex;align-items:center;gap:8px;font:500 12px/1.2 var(--mt-font,sans-serif);color:var(--mt-sub,var(--mut,#9a9da3))}
.hv-cbadge{font-weight:700;color:var(--mt-main,var(--main,#e2b714))}
.hv-csum{font:400 12.2px/1.42 var(--mt-font,sans-serif);color:var(--mt-sub,var(--mut,#8f949c));display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hv-top-back{position:fixed;top:calc(env(safe-area-inset-top,0px) + .75rem);left:calc(env(safe-area-inset-left,0px) + var(--mt-pad,1.5rem) + 6.4rem);z-index:45;height:1.9rem;appearance:none;border:0;background:transparent;color:var(--mt-sub,var(--mut,#9a9da3));font:600 13px/1 var(--mt-font,"Be Vietnam Pro",sans-serif);padding:0 6px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;transition:color .15s}
.hv-top-back:hover{color:var(--mt-text,#fff)}
.hv-top-back[hidden]{display:none!important}
.hv-watch{max-width:1480px;margin:0 auto;padding:6px 24px 48px;display:grid;grid-template-columns:minmax(0,1fr) 368px;gap:24px;align-items:start}
.hv-watch[hidden],.hv-home[hidden]{display:none!important}
.hv-player{position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#070a0f}
.hv-player iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}
.hv-wtitle{margin:14px 0 0;font:700 20px/1.35 var(--mt-font,sans-serif);color:var(--mt-text,var(--ink,#f1f1f1))}
.hv-wmeta{margin-top:6px;display:flex;gap:12px;flex-wrap:wrap;font:500 12.5px/1.2 var(--mt-font,sans-serif);color:var(--mt-sub,var(--mut,#9a9da3))}
.hv-desc{margin-top:16px;padding-top:16px;border-top:1px solid color-mix(in srgb,var(--mt-sub,#646669) 35%,transparent);font:400 14.5px/1.6 var(--mt-font,sans-serif);color:var(--mt-text,var(--ink,#d7dae0))}
.hv-desc-head{font:700 12.5px/1.2 var(--mt-font,sans-serif);letter-spacing:.04em;text-transform:uppercase;color:var(--mt-main,#e2b714);margin-bottom:8px}
.hv-desc-sec{margin-top:12px}.hv-desc-sec ul{margin:6px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:4px}
.hv-desc-trap{margin-top:12px;padding-left:12px;border-left:2px solid var(--mt-main,#e2b714);color:var(--mt-main,#e2b714);font-size:13.8px}
.hv-side{display:flex;flex-direction:column;gap:10px}
.hv-item{appearance:none;border:0;padding:4px;border-radius:8px;background:transparent;color:inherit;text-align:left;cursor:pointer;display:grid;grid-template-columns:152px minmax(0,1fr);gap:10px;align-items:start}
.hv-item:hover{background:color-mix(in srgb,var(--mt-text,#fff) 6%,transparent)}.hv-item.is-locked{opacity:.45}
.hv-item .hv-thumb{border-radius:7px}
.hv-ititle{font:600 13px/1.36 var(--mt-font,sans-serif);color:var(--mt-text,#e6e6e1);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#hubVidOv.hv-max .hv-player{position:fixed;inset:0;width:100vw;height:100dvh;aspect-ratio:auto;border-radius:0;z-index:250}
#hubVidOv.hv-rot .hv-player{
  position:fixed!important;top:50%!important;left:50%!important;
  width:100dvh!important;height:100vw!important;aspect-ratio:auto!important;
  border-radius:0!important;z-index:250!important;
  transform:translate(-50%,-50%) rotate(90deg)!important;
}
@media(max-width:960px){.hv-watch{grid-template-columns:1fr;padding:6px 14px 32px}.hv-wrap{padding:8px 14px 36px}}
@media(max-width:560px){
  .hv-grid{grid-template-columns:1fr;gap:16px}
  .hv-tabs{gap:14px;overflow-x:auto;flex-wrap:nowrap;padding-bottom:6px}
  .hv-watch{padding:4px 10px 28px;gap:14px}
  .hv-wrap{padding:6px 12px 28px}
}
`;
    document.head.appendChild(st);
  }

  let ov = null, homeEl = null, watchEl = null, gridEl = null, tabsEl = null, frameEl = null, topBackBtn = null;
  let curSubj = 'all', curKey = null, mode = 'home', lastScroll = 0;

  // Thuật toán đề xuất thông minh:
  // 1) Bài tiếp theo ngay sau trong cùng môn
  // 2) Các bài cùng môn còn lại (ưu tiên gần nhất, chưa xem xong trước)
  // 3) Video môn khác (ưu tiên bài đầu/tổng quan mỗi môn)
  function rankRecommendations(cur) {
    const sameOrder = VIDEOS.filter(x => x.subj === cur.subj).map(x => x.key);
    const curIdx = sameOrder.indexOf(cur.key);
    const candidates = VIDEOS.filter(x => x.key !== cur.key && getVidAcc(x) !== 'hide');
    return candidates.sort((a, b) => {
      const aSame = a.subj === cur.subj ? 0 : 1;
      const bSame = b.subj === cur.subj ? 0 : 1;
      if (aSame !== bSame) return aSame - bSame;
      if (aSame === 0) {
        const ai = sameOrder.indexOf(a.key), bi = sameOrder.indexOf(b.key);
        const aNext = ai > curIdx ? 0 : 1;
        const bNext = bi > curIdx ? 0 : 1;
        if (aNext !== bNext) return aNext - bNext;
        const aDist = aNext === 0 ? (ai - curIdx) : (curIdx - ai);
        const bDist = bNext === 0 ? (bi - curIdx) : (curIdx - bi);
        const aDone = getProgress(a) >= 92 ? 1 : 0;
        const bDone = getProgress(b) >= 92 ? 1 : 0;
        if (aDone !== bDone) return aDone - bDone;
        return aDist - bDist;
      }
      // Môn khác: ưu tiên bài mở đầu / tổng quan và chưa xem xong
      const aFirst = (a.vidId === '0' || a.vidId === 'b1') ? 0 : 1;
      const bFirst = (b.vidId === '0' || b.vidId === 'b1') ? 0 : 1;
      if (aFirst !== bFirst) return aFirst - bFirst;
      const aDone = getProgress(a) >= 92 ? 1 : 0;
      const bDone = getProgress(b) >= 92 ? 1 : 0;
      if (aDone !== bDone) return aDone - bDone;
      return VIDEOS.indexOf(a) - VIDEOS.indexOf(b);
    });
  }

  function thumbHtml(v) {
    const pct = getProgress(v);
    return '<div class="hv-thumb">' +
      '<img src="' + v.thumb + '" alt="' + esc(v.badge) + '" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' +
      '<div class="hv-thumb-ph" style="display:none"><small>' + esc(v.subjName) + '</small><span>' + esc(v.badge) + '</span></div>' +
      '<span class="hv-dur">' + esc(v.dur) + '</span>' +
      (pct > 0 ? '<div class="hv-prog"><i style="width:' + pct.toFixed(1) + '%"></i></div>' : '') +
      '</div>';
  }

  function renderTabs() {
    const cnt = VIDEOS.filter(v => (curSubj === 'all' || v.subj === curSubj) && getVidAcc(v) !== 'hide').length;
    tabsEl.innerHTML = SUBJECT_TABS.map(t =>
      '<button type="button" class="hv-tab' + (t.id === curSubj ? ' on' : '') + '" data-hs="' + t.id + '">' + esc(t.label) + '</button>'
    ).join('') + '<span class="hv-count" id="hvCount">' + cnt + ' video</span>';
    tabsEl.querySelectorAll('[data-hs]').forEach(b => {
      b.onclick = () => { curSubj = b.dataset.hs; renderTabs(); renderGrid(); };
    });
  }

  function renderGrid() {
    gridEl.innerHTML = '';
    const list = VIDEOS.filter(v => (curSubj === 'all' || v.subj === curSubj) && getVidAcc(v) !== 'hide');
    if (!list.length) {
      gridEl.innerHTML = '<div style="color:var(--mt-sub,#8f9196);padding:24px 0">Chưa có video khả dụng cho mục này.</div>';
      return;
    }
    list.forEach(v => {
      const locked = getVidAcc(v) === 'lock';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hv-card' + (locked ? ' is-locked' : '');
      btn.innerHTML = thumbHtml(v) +
        '<span class="hv-ctitle">' + esc(v.title) + '</span>' +
        '<span class="hv-cmeta"><span class="hv-cbadge">' + esc(v.badge) + '</span><span>' + esc(locked ? 'Đã khóa' : v.subjName) + '</span></span>';
      btn.onclick = () => {
        if (locked) { notifyLock('Video này đang bị khóa với cấp bậc của bạn.'); return; }
        openVideo(v.key);
      };
      gridEl.appendChild(btn);
    });
  }

  function descHtml(v) {
    if (!v.lead && !v.sections) return '';
    const secs = (v.sections || []).map(sec =>
      '<div class="hv-desc-sec"><b>' + esc(sec.heading) + '</b><ul>' +
      (sec.items || []).map(it => '<li>' + esc(it) + '</li>').join('') + '</ul></div>'
    ).join('');
    return '<div class="hv-desc"><div class="hv-desc-head">Mô tả &amp; tóm tắt nội dung</div>' +
      (v.lead ? '<p style="margin:0">' + esc(v.lead) + '</p>' : '') + secs +
      (v.trap ? '<div class="hv-desc-trap">' + esc(v.trap) + '</div>' : '') + '</div>';
  }

  function pauseFrameOnly() {
    if (!frameEl) return;
    try { frameEl.contentWindow && frameEl.contentWindow.__demo && frameEl.contentWindow.__demo.pause(); } catch {}
    if (ov) ov.classList.remove('hv-max');
  }

  function stopFrame() {
    if (!frameEl) return;
    try { frameEl.contentWindow && frameEl.contentWindow.__demo && frameEl.contentWindow.__demo.pause(); } catch {}
    frameEl.removeAttribute('data-src');
    frameEl.src = 'about:blank';
    if (ov) ov.classList.remove('hv-max');
  }

  function openVideo(key) {
    const v = VIDEOS.find(x => x.key === key);
    if (!v) return;
    if (getVidAcc(v) !== 'show') { notifyLock('Video này đang bị khóa với cấp bậc của bạn.'); return; }
    if (window.HubMusic && typeof window.HubMusic.pauseForVideo === 'function') window.HubMusic.pauseForVideo();
    ensure();
    mode = 'watch'; curKey = key;
    homeEl.hidden = true; watchEl.hidden = false;
    if (topBackBtn) topBackBtn.hidden = false;
    const playerBox = watchEl.querySelector('.hv-player');
    frameEl = watchEl.querySelector('#hvFrame');
    if (frameEl.getAttribute('data-src') !== v.src) {
      frameEl.setAttribute('data-src', v.src);
      frameEl.src = v.src;
    }
    watchEl.querySelector('#hvWTitle').textContent = v.title;
    watchEl.querySelector('#hvWMeta').innerHTML = '<span class="hv-cbadge">' + esc(v.badge) + '</span><span>' + esc(v.subjName) + '</span><span>' + esc(v.dur) + '</span>';
    watchEl.querySelector('#hvDescBox').innerHTML = descHtml(v);
    const side = watchEl.querySelector('#hvSide');
    side.innerHTML = '';
    rankRecommendations(v).forEach(x => {
      const lk = getVidAcc(x) === 'lock';
      const it = document.createElement('button');
      it.type = 'button';
      it.className = 'hv-item' + (lk ? ' is-locked' : '');
      it.innerHTML = thumbHtml(x) +
        '<div style="min-width:0;display:flex;flex-direction:column;gap:4px">' +
          '<span class="hv-ititle">' + esc(x.title) + '</span>' +
          '<span class="hv-cmeta">' + esc(x.badge) + ' · ' + esc(lk ? 'Đã khóa' : x.subjName) + '</span>' +
        '</div>';
      it.onclick = () => { if (lk) { notifyLock('Video này đang bị khóa với cấp bậc của bạn.'); return; } openVideo(x.key); };
      side.appendChild(it);
    });
    ov.scrollTop = 0; ov.hidden = false;
    syncBtn(true);
    if (playerBox) playerBox.dataset.ready = '1';
  }

  function ensure() {
    if (ov) return;
    injectCss();
    ov = document.createElement('div');
    ov.id = 'hubVidOv';
    ov.hidden = true;
    ov.innerHTML = `
      <button type="button" class="hv-top-back" id="hvTopBack" hidden title="Quay lại danh sách video" aria-label="Quay lại danh sách video">
        <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5"/></svg>
        <span>Danh sách</span>
      </button>
      <div class="hv-home" id="hvHome">
        <div class="hv-wrap">
          <div class="hv-tabs" id="hvTabs"></div>
          <div class="hv-grid" id="hvGrid"></div>
        </div>
      </div>
      <div class="hv-watch" id="hvWatch" hidden>
        <div style="min-width:0">
          <div class="hv-player"><iframe id="hvFrame" allow="fullscreen; autoplay" allowfullscreen></iframe></div>
          <h2 class="hv-wtitle" id="hvWTitle"></h2>
          <div class="hv-wmeta" id="hvWMeta"></div>
          <div id="hvDescBox"></div>
        </div>
        <aside class="hv-side" id="hvSide" aria-label="Video đề xuất"></aside>
      </div>`;
    document.body.appendChild(ov);
    homeEl = ov.querySelector('#hvHome');
    watchEl = ov.querySelector('#hvWatch');
    gridEl = ov.querySelector('#hvGrid');
    tabsEl = ov.querySelector('#hvTabs');
    frameEl = ov.querySelector('#hvFrame');
    topBackBtn = ov.querySelector('#hvTopBack');
    topBackBtn.onclick = () => {
      const cur = VIDEOS.find(x => x.key === curKey);
      openHome(cur ? cur.subj : curSubj);
    };
    window.addEventListener('message', e => {
      if (e.data && e.data.type === 'vp-toggle-fs' && frameEl && e.source === frameEl.contentWindow) {
        const box = ov.querySelector('.hv-player');
        const isCoarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
        const lockLand = () => { try { screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {}); } catch {} };
        const unlockOri = () => { try { screen.orientation && screen.orientation.unlock && screen.orientation.unlock(); } catch {} };
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        if (fsEl || ov.classList.contains('hv-max') || ov.classList.contains('hv-rot')) {
          if (fsEl) {
            const ex = document.exitFullscreen || document.webkitExitFullscreen;
            if (ex) { try { Promise.resolve(ex.call(document)).catch(() => {}); } catch {} }
          }
          ov.classList.remove('hv-max', 'hv-rot');
          unlockOri();
          return;
        }
        if (isCoarse && window.innerHeight > window.innerWidth) {
          // Ưu tiên Fullscreen + lock ngang (Android Chrome), fallback xoay CSS (iOS Safari)
          const req = box && (box.requestFullscreen || box.webkitRequestFullscreen);
          if (req) {
            try {
              const p = req.call(box);
              if (p && typeof p.then === 'function') {
                p.then(() => { lockLand(); }, () => { ov.classList.add('hv-max', 'hv-rot'); lockLand(); });
                return;
              }
            } catch {}
          }
          ov.classList.add('hv-max', 'hv-rot');
          lockLand();
          return;
        }
        const req = box && (box.requestFullscreen || box.webkitRequestFullscreen);
        if (req) {
          try {
            const p = req.call(box);
            if (p && typeof p.then === 'function') { p.then(lockLand, () => ov.classList.add('hv-max')); return; }
          } catch {}
        }
        ov.classList.add('hv-max');
      }
    });
    const onFsChange = () => {
      if (!(document.fullscreenElement || document.webkitFullscreenElement) && !ov.classList.contains('hv-rot')) {
        try { screen.orientation && screen.orientation.unlock && screen.orientation.unlock(); } catch {}
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
  }

  function syncBtn(on) {
    const bt = document.getElementById('brandToggle');
    if (bt) { bt.setAttribute('aria-pressed', on ? 'true' : 'false'); bt.classList.toggle('is-vid-open', !!on); }
  }

  function openHome(subj) {
    if (!canWatchGlobal()) { notifyLock('Tài khoản của bạn chưa có quyền xem video.'); return; }
    ensure();
    if (document.body.classList.contains('viewing')) {
      const back = document.getElementById('vBackMenu');
      if (back) back.click();
    }
    stopFrame();
    mode = 'home'; curKey = null;
    if (topBackBtn) topBackBtn.hidden = true;
    if (subj) curSubj = subj;
    homeEl.hidden = false; watchEl.hidden = true;
    renderTabs(); renderGrid();
    ov.scrollTop = 0; ov.hidden = false;
    syncBtn(true);
  }

  function resumeLast() {
    if (!canWatchGlobal()) { notifyLock('Tài khoản của bạn chưa có quyền xem video.'); return; }
    ensure();
    if (document.body.classList.contains('viewing')) {
      const back = document.getElementById('vBackMenu');
      if (back) back.click();
    }
    if (mode === 'watch' && curKey) {
      homeEl.hidden = true; watchEl.hidden = false;
      if (topBackBtn) topBackBtn.hidden = false;
      ov.hidden = false;
      ov.scrollTop = lastScroll;
      syncBtn(true);
      return;
    }
    homeEl.hidden = false; watchEl.hidden = true;
    if (topBackBtn) topBackBtn.hidden = true;
    renderTabs(); renderGrid();
    ov.hidden = false;
    ov.scrollTop = lastScroll;
    syncBtn(true);
  }

  function close() {
    if (!ov || ov.hidden) return;
    lastScroll = ov.scrollTop || 0;
    pauseFrameOnly();
    ov.hidden = true;
    syncBtn(false);
  }

  function toggle() {
    if (ov && !ov.hidden) close();
    else resumeLast();
  }

  window.HubVideoPortal = { open: openHome, openVideo, resume: resumeLast, close, toggle, isOpen: () => !!(ov && !ov.hidden) };
})();
