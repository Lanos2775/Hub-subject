/* Trình chọn & phát Video Triết học kiểu YouTube (kèm tóm tắt nội dung đầy đủ) */
(() => {
  'use strict';

  const TRIET_VID_ORDER = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'];
  const TRIET_VIDEOS = {
    b1: {
      src: 'video/triet-b1-van-de-co-ban-b6.html',
      thumb: 'video/thumbs/b1.jpg',
      badge: 'CH.1 · Bài 1',
      dur: '5:46',
      sec: 346,
      title: 'Khái lược & Vấn đề cơ bản của Triết học',
      short: 'Nguồn gốc Đông–Tây, thế giới quan, 2 mặt vấn đề cơ bản, CNDV/CNDT, khả tri/bất khả tri, PBC/PSH.',
      lead: 'Giải quyết trọn bộ kiến thức nền tảng Chương 1 qua câu chuyện đối thoại giữa Trâm và Phúc (giữa “manifest tiền tự về” và “phải đi làm mới có lương”).',
      sections: [
        {
          heading: '1. Nguồn gốc & Khái niệm',
          items: [
            'Ra đời khoảng thế kỷ VIII–VI TCN ở cả phương Đông lẫn phương Tây: Trung Hoa (“Triết” = trí, hiểu sâu), Ấn Độ (“Darshana” = chiêm ngưỡng, suy ngẫm), Hy Lạp (“Philosophia” = yêu mến sự thông thái).',
            '2 nguồn gốc: nhận thức (khả năng khái quát, trừu tượng hóa) và xã hội (phân công lao động, trí óc tách khỏi chân tay, xã hội có giai cấp).',
            'Thế giới quan gồm huyền thoại, tôn giáo và triết học — triết học là hạt nhân lý luận của thế giới quan, nghiên cứu quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy.',
            'Đối tượng qua các thời kỳ: từ “triết học tự nhiên” → thần học trung cổ → thế kỷ XV–XVIII các khoa học dần tách riêng (Hegel là người cuối cùng còn coi triết học là “khoa học của mọi khoa học”).'
          ]
        },
        {
          heading: '2. Vấn đề cơ bản của triết học (Ăngghen)',
          items: [
            'Quan hệ giữa tư duy (ý thức) và tồn tại (vật chất), gồm 2 mặt: (1) Cái nào có trước, quyết định cái nào? (2) Con người có nhận thức được thế giới hay không?',
            'Chủ nghĩa duy vật (vật chất có trước): 3 hình thức — chất phác cổ đại (Thales: nước), siêu hình TK XVII–XVIII (cỗ máy đồng hồ), duy vật biện chứng (Mác, Ăngghen xây dựng; Lênin phát triển).',
            'Chủ nghĩa duy tâm (ý thức có trước): chủ quan (Berkeley: “tồn tại là được cảm nhận”) và khách quan (“ý niệm” của Plato, “ý niệm tuyệt đối” của Hegel). Nhị nguyên (Descartes): 2 gốc song song.',
            'Mặt thứ hai: khả tri (nhận thức được) vs bất khả tri (Hume; Kant với “vật tự nó”). Ăngghen bác bỏ bất khả tri bằng thực tiễn.'
          ]
        },
        {
          heading: '3. Hai phương pháp tư duy',
          items: [
            'Siêu hình: xem sự vật cô lập, đứng yên (ví dụ chụp 1 ảnh ngủ gật rồi kết luận “lười”).',
            'Biện chứng: xem sự vật trong mối liên hệ, vận động và phát triển. 3 hình thức: tự phát cổ đại → duy tâm cổ điển Đức → duy vật biện chứng của Mác.'
          ]
        }
      ],
      trap: 'Bẫy đề thi: Duy tâm chưa chắc là bất khả tri — Hegel là nhà duy tâm khách quan nhưng vẫn thuộc thuyết khả tri.'
    },
    b2: {
      src: 'video/triet-b2-mac-lenin-b6.html',
      thumb: 'video/thumbs/b2.jpg',
      badge: 'CH.1 · Bài 2',
      dur: '5:09',
      sec: 309,
      title: 'Triết học Mác – Lênin & Vai trò trong đời sống xã hội',
      short: 'Điều kiện ra đời, 3 nguồn gốc lý luận, 3 tiền đề KHTN, bước ngoặt cách mạng & 2 chức năng cơ bản.',
      lead: 'Lý giải vì sao triết học Mác không “tự nhiên sinh ra trong đầu một thiên tài” mà cần đủ 4 yếu tố: đất (thời đại), giống (lý luận), nắng (khoa học) và người trồng (Mác & Ăngghen).',
      sections: [
        {
          heading: '1. Điều kiện kinh tế – xã hội & Nguồn gốc lý luận',
          items: [
            'Ra đời những năm 40 thế kỷ XIX khi cách mạng công nghiệp phát triển mạnh; phong trào công nhân trở thành lực lượng chính trị độc lập (thợ dệt Lyon ở Pháp, Hiến chương ở Anh, thợ dệt Silesia ở Đức).',
            '3 nguồn gốc lý luận (“triết Đức – kinh tế Anh – xã hội Pháp”): Triết học cổ điển Đức (lấy phép biện chứng của Hegel, chủ nghĩa duy vật của Feuerbach), Kinh tế chính trị cổ điển Anh (Adam Smith, Ricardo), Chủ nghĩa xã hội không tưởng Pháp (Saint-Simon, Fourier).',
            'Nguồn gốc lý luận trực tiếp của riêng triết học Mác là triết học cổ điển Đức.'
          ]
        },
        {
          heading: '2. Ba tiền đề khoa học tự nhiên & Nhân tố chủ quan',
          items: [
            'Định luật bảo toàn và chuyển hóa năng lượng, Thuyết tế bào, Thuyết tiến hóa của Darwin — chứng minh thế giới liên hệ, chuyển hóa và phát triển.',
            'Các mốc phát triển: 1841–1844 (chuyển sang lập trường duy vật & cộng sản), 1844–1848 (đỉnh cao là Tuyên ngôn của Đảng Cộng sản), 1848–1895 (bổ sung, hoàn thiện), sau đó Lênin bảo vệ và phát triển.'
          ]
        },
        {
          heading: '3. Bước ngoặt cách mạng (5 điểm) & Chức năng – Vai trò',
          items: [
            '5 điểm bước ngoặt: thống nhất duy vật + biện chứng; sáng tạo chủ nghĩa duy vật lịch sử; gắn lý luận với thực tiễn (“cải tạo thế giới”); trở thành vũ khí lý luận của giai cấp vô sản; chấm dứt tham vọng làm “khoa học của các khoa học”.',
            '2 chức năng cơ bản: Thế giới quan (cặp kính nhìn đúng thế giới) và Phương pháp luận (la bàn định hướng nghĩ & làm).',
            'Vai trò xã hội: thế giới quan/phương pháp luận khoa học và cách mạng; cơ sở phân tích xu hướng phát triển xã hội; cơ sở lý luận xây dựng CNXH và đổi mới ở Việt Nam (không coi thường, không tuyệt đối hóa).'
          ]
        }
      ],
      trap: 'Bẫy đề thi: Không chọn định luật Newton hay thuyết tương đối vào 3 tiền đề khoa học tự nhiên TK XIX (phải là Bảo toàn năng lượng, Tế bào, Tiến hóa Darwin).'
    },
    b3: {
      src: 'video/triet-b3-vat-chat-y-thuc.html',
      thumb: 'video/thumbs/b3.jpg',
      badge: 'CH.2 · Bài 3',
      dur: '6:57',
      sec: 417,
      title: 'Vật chất, Ý thức & Quan hệ biện chứng',
      short: 'Định nghĩa Vật chất Lênin, 5 hình thức vận động, nguồn gốc tự nhiên–xã hội của Ý thức & mối quan hệ biện chứng.',
      lead: 'Bắt đầu từ câu hỏi đời thường “sóng wifi không sờ thấy được có phải vật chất không?”, cùng Trâm & Phúc du hành từ thời cổ đại, phòng thí nghiệm cuối TK XIX đến thời đồ đá.',
      sections: [
        {
          heading: '1. Vật chất & Định nghĩa của Lênin (1908)',
          items: [
            'Cổ đại đồng nhất vật chất với vật thể cụ thể (Thales: nước, Heraclitus: lửa, Anaximenes: không khí, Democritus: nguyên tử).',
            'Cuối TK XIX: tia X (1895), phóng xạ, electron (1897) phá vỡ giới hạn hiểu biết cũ → khủng hoảng vật lý.',
            'Định nghĩa Lênin: phạm trù triết học chỉ thực tại khách quan, đem lại cho con người trong cảm giác, được cảm giác chép lại/chụp lại/phản ánh và tồn tại không lệ thuộc vào cảm giác.',
            'Thuộc tính quan trọng nhất: thực tại khách quan (tồn tại ngoài ý thức).'
          ]
        },
        {
          heading: '2. Vận động (5 hình thức) & Đứng im',
          items: [
            'Vận động là phương thức tồn tại của vật chất; Ăngghen chia 5 hình thức từ thấp đến cao: Cơ học → Vật lý → Hóa học → Sinh học → Xã hội.',
            'Hình thức cao bao hàm hình thức thấp nhưng không thể quy về hình thức thấp; đứng im chỉ là tương đối, tạm thời.'
          ]
        },
        {
          heading: '3. Ý thức & Mối quan hệ biện chứng với Vật chất',
          items: [
            'Nguồn gốc tự nhiên (bộ óc + thế giới khách quan — điều kiện cần) & nguồn gốc xã hội (lao động + ngôn ngữ — quyết định trực tiếp).',
            'Bản chất: hình ảnh chủ quan của thế giới khách quan, phản ánh năng động, sáng tạo; kết cấu gồm tri thức (cốt lõi), tình cảm, ý chí.',
            'Vật chất quyết định ý thức; ý thức tác động trở lại vật chất thông qua thực tiễn. Bài học: xuất phát từ thực tế khách quan, phát huy tính năng động chủ quan.'
          ]
        }
      ],
      trap: 'Bẫy đề thi: Phản xạ và tâm lý động vật (như mèo nghe tiếng mở hộp pate) CHƯA phải ý thức — ý thức chỉ có ở con người.'
    },
    b4: {
      src: 'video/triet-b4-phep-bien-chung.html',
      thumb: 'video/thumbs/b4.jpg',
      badge: 'CH.2 · Bài 4',
      dur: '7:15',
      sec: 435,
      title: '2 Nguyên lý & 6 Cặp Phạm Trù cơ bản của PBCDV',
      short: 'Liên hệ phổ biến, Phát triển (đường xoáy ốc), và trọn bộ 6 cặp phạm trù: Riêng–Chung, Nhân–Quả, Tất–Ngẫu, ND–HT, Bản chất–HT, KN–HT.',
      lead: 'Bắt đầu từ cơn mưa làm lỡ xe và mất điểm chuyên cần, cùng Trâm & Phúc qua hải đăng, ao ếch, chợ trái cây, bàn domino, ngã tư nắng–mưa, tiệm bánh, hậu trường sân khấu và xưởng gốm.',
      sections: [
        {
          heading: '1. Hai nguyên lý cơ bản',
          items: [
            'Mối liên hệ phổ biến: sự vật không tồn tại cô lập mà ràng buộc, tác động, chuyển hóa nhau. 3 tính chất: khách quan, phổ biến, đa dạng phong phú → nguyên tắc toàn diện & lịch sử – cụ thể.',
            'Sự phát triển: vận động theo hướng đi lên (chất mới ra đời từ cái cũ), quanh co theo đường xoáy ốc. 3 tính chất + kế thừa → quan điểm phát triển.'
          ]
        },
        {
          heading: '2. Ba cặp phạm trù đầu',
          items: [
            'Cái riêng – Cái chung – Cái đơn nhất: cái chung chỉ tồn tại trong cái riêng; riêng phong phú hơn, chung sâu sắc hơn; đơn nhất và chung có thể chuyển hóa.',
            'Nguyên nhân – Kết quả: nguyên nhân là sự tác động gây biến đổi (nối tiếp thời gian như ngày→đêm chưa phải nhân quả).',
            'Tất nhiên – Ngẫu nhiên: tất nhiên do nguyên nhân cơ bản bên trong; ngẫu nhiên do bên ngoài. Dựa vào tất nhiên nhưng có phương án cho ngẫu nhiên.'
          ]
        },
        {
          heading: '3. Ba cặp phạm trù sau',
          items: [
            'Nội dung – Hình thức: hình thức không chỉ là vỏ ngoài mà là cách tổ chức, liên kết bền vững. Nội dung quyết định hình thức; hình thức tác động trở lại.',
            'Bản chất – Hiện tượng: bản chất sâu, ổn định bên trong; hiện tượng phong phú, hay đổi bên ngoài, có khi xuyên tạc bản chất.',
            'Khả năng – Hiện thực: hiện thực là cái đang có; khả năng là cái sẽ có khi đủ điều kiện khách quan và nhân tố chủ quan.'
          ]
        }
      ],
      trap: 'Bẫy đề thi: Xảy ra trước chưa chắc là nguyên nhân (ngày không sinh ra đêm); mặt nạ hay biểu hiện ngoài mới chỉ là hiện tượng, chưa phải bản chất.'
    },
    b5: {
      src: 'video/triet-b5-sau-cap-pham-tru.html',
      thumb: 'video/thumbs/b5.jpg',
      badge: 'CH.2 · Bài 5',
      dur: '7:24',
      sec: 444,
      title: '6 Cặp Phạm Trù cơ bản của PBCDV (Chuyên sâu & Bẫy đề thi)',
      short: 'Riêng–Chung–Đơn nhất, Nhân–Quả, Tất–Ngẫu, Nội dung–Hình thức, Bản chất–Hiện tượng, Khả năng–Hiện thực kèm bẫy đề thi.',
      lead: 'Mỗi cặp phạm trù gắn một câu chuyện riêng và một bẫy đề thi: tiệm mèo, vụ án chậu cây héo, vòng quay hội chợ, phòng nhạc, đài thiên văn và nông trại ấp trứng.',
      sections: [
        {
          heading: '1. Cái riêng – Cái chung & Nguyên nhân – Kết quả',
          items: [
            'Cái chung chỉ là một bộ phận/mặt của cái riêng và tồn tại trong cái riêng; riêng phong phú hơn, chung sâu sắc hơn; đơn nhất và chung chuyển hóa được.',
            'Nguyên nhân gây biến đổi tạo ra kết quả — cần phân biệt với nối tiếp thời gian (gà gáy→trời sáng), nguyên cớ và điều kiện.'
          ]
        },
        {
          heading: '2. Tất nhiên – Ngẫu nhiên & Nội dung – Hình thức',
          items: [
            'Ngẫu nhiên vẫn có nguyên nhân (chủ yếu bên ngoài) và khách quan như tất nhiên; tất nhiên là cái chung nhưng không phải cái chung nào cũng tất nhiên.',
            'Nội dung biến đổi nhanh hơn và quyết định hình thức; hình thức ổn định hơn và tác động trở lại (thúc đẩy hoặc kìm hãm).'
          ]
        },
        {
          heading: '3. Bản chất – Hiện tượng & Khả năng – Hiện thực',
          items: [
            'Bản chất sâu, ổn định bên trong; hiện tượng biểu hiện ra ngoài, có khi ngược bản chất (ống hút khúc xạ, Mặt Trời mọc/lặn).',
            'Khả năng là cái chưa có nhưng sẽ có khi đủ điều kiện; trứng luộc thì không có khả năng thật — trong xã hội cần cả điều kiện khách quan và nhân tố chủ quan.'
          ]
        }
      ],
      trap: 'Bẫy đề thi: Không nói “cái riêng nằm trọn trong cái chung”; không nhầm nguyên cớ / nối tiếp thời gian với nguyên nhân; ngẫu nhiên VẪN có nguyên nhân khách quan.'
    },
    b6: {
      src: 'video/triet-b6-ly-luan-nhan-thuc.html',
      thumb: 'video/thumbs/b6.jpg',
      badge: 'CH.2 · Bài 6',
      dur: '6:26',
      sec: 386,
      title: 'Lý luận Nhận thức duy vật biện chứng',
      short: 'Thực tiễn & 3 hình thức, 4 vai trò với nhận thức, Cảm tính → Lý tính → Thực tiễn, 4 tính chất của Chân lý.',
      lead: 'Từ đĩa trứng ốp la cháy đen vì chỉ đọc công thức, cùng Trâm & Phúc đi qua đồng ruộng, lớp bầu cử, phòng thí nghiệm, sạp sầu riêng, bãi thả máy bay giấy và đỉnh núi nấu mì.',
      sections: [
        {
          heading: '1. Thực tiễn & 4 vai trò đối với nhận thức',
          items: [
            'Thực tiễn: toàn bộ hoạt động vật chất có mục đích, mang tính lịch sử – xã hội nhằm cải biến tự nhiên và xã hội (ngồi nghĩ chưa phải thực tiễn).',
            '3 hình thức: sản xuất vật chất (quan trọng nhất, nền tảng), hoạt động chính trị – xã hội, thực nghiệm khoa học.',
            '4 vai trò: là cơ sở, động lực, mục đích của nhận thức và là tiêu chuẩn kiểm tra chân lý.'
          ]
        },
        {
          heading: '2. Con đường biện chứng của nhận thức (Lênin)',
          items: [
            'Nhận thức cảm tính (trực tiếp, bề ngoài): Cảm giác → Tri giác → Biểu tượng (ví dụ trái sầu riêng).',
            'Nhận thức lý tính (gián tiếp, khái quát, bản chất): Khái niệm → Phán đoán → Suy lý.',
            'Công thức Lênin: từ trực quan sinh động đến tư duy trừu tượng, và từ tư duy trừu tượng đến thực tiễn (lặp lại ở vòng cao hơn).'
          ]
        },
        {
          heading: '3. Chân lý & 4 tính chất',
          items: [
            'Chân lý: tri thức phù hợp với hiện thực khách quan và được thực tiễn kiểm nghiệm.',
            '4 tính chất: khách quan, tương đối (chưa đầy đủ), tuyệt đối (trọn vẹn, góp dần từ tương đối), cụ thể (gắn với điều kiện như nước sôi 100°C ở 1 atm, lên núi cao sôi ~90°C).'
          ]
        }
      ],
      trap: 'Bẫy đề thi: Không được coi số đông là chân lý; không tách rời cảm tính khỏi lý tính (dễ rơi vào duy cảm hoặc duy lý).'
    },
    b7: {
      src: 'video/triet-b7-hinh-thai-kinh-te-xa-hoi.html',
      thumb: 'video/thumbs/b7.jpg',
      badge: 'CH.3 · Bài 7',
      dur: '5:58',
      sec: 358,
      title: 'Học thuyết Hình thái Kinh tế – Xã hội',
      short: 'Sản xuất vật chất, LLSX–QHSX (cái cây & cái chậu), CSHT–KTTT (móng & mái), 5 hình thái & bỏ qua TBCN.',
      lead: 'Từ chiếc rìu đá đến cánh tay robot, cùng Trâm & Phúc qua hang đá, quán trà sữa, vườn cây vỡ chậu, công trường xây nhà và bến cảng để hiểu quy luật vận động của xã hội.',
      sections: [
        {
          heading: '1. Sản xuất vật chất & LLSX – QHSX',
          items: [
            'Sản xuất vật chất là nền tảng tồn tại và phát triển xã hội.',
            'Phương thức sản xuất = Lực lượng sản xuất (người lao động là quan trọng nhất, công cụ là yếu tố động nhất) + Quan hệ sản xuất (sở hữu quyết định tổ chức quản lý và phân phối).',
            'Quy luật: QHSX phải phù hợp với trình độ phát triển của LLSX (như cái chậu phải vừa với cái cây; lạc hậu hay vượt quá xa đều kìm hãm).'
          ]
        },
        {
          heading: '2. Cơ sở hạ tầng & Kiến trúc thượng tầng',
          items: [
            'CSHT là toàn bộ QHSX hợp thành cơ cấu kinh tế (KHÔNG gồm máy móc, nhà xưởng!).',
            'KTTT là các quan điểm tư tưởng (chính trị, pháp luật, đạo đức...) và thiết chế tương ứng (nhà nước tác động mạnh nhất).',
            'CSHT quyết định KTTT (móng quyết mái); KTTT tác động trở lại bảo vệ CSHT.'
          ]
        },
        {
          heading: '3. Quá trình lịch sử – tự nhiên & Việt Nam',
          items: [
            '5 hình thái: Cộng sản nguyên thủy → Chiếm hữu nô lệ → Phong kiến → Tư bản chủ nghĩa → Cộng sản chủ nghĩa.',
            'Việt Nam quá độ lên CNXH bỏ qua chế độ TBCN: bỏ qua địa vị thống trị của QHSX và KTTT tư bản, nhưng vẫn tiếp thu thành tựu nhân loại (nhất là khoa học công nghệ).'
          ]
        }
      ],
      trap: 'Bẫy đề thi: Máy móc, nhà xưởng KHÔNG thuộc cơ sở hạ tầng (chúng thuộc lực lượng sản xuất). Cơ sở hạ tầng chỉ gồm các quan hệ sản xuất.'
    },
    b8: {
      src: 'video/triet-b8-giai-cap-va-dan-toc.html',
      thumb: 'video/thumbs/b8.jpg',
      badge: 'CH.3 · Bài 8',
      dur: '6:16',
      sec: 376,
      title: 'Giai cấp và Dân tộc',
      short: 'Định nghĩa Lênin, nguồn gốc tư hữu, 3 hình thức đấu tranh giai cấp, 5 đặc trưng dân tộc & quan hệ biện chứng với nhân loại.',
      lead: 'Từ chuyện làm quần quật sao người ở lầu trên người trả trọ chật vật, cùng Trâm & Phúc đi qua kho lúa, sân đình đánh trống đồng, bến sông đắp đê và bó đũa đoàn kết.',
      sections: [
        {
          heading: '1. Giai cấp & nguồn gốc giai cấp',
          items: [
            'Định nghĩa Lênin: khác nhau về (1) quan hệ với tư liệu sản xuất (quyết định nhất), (2) vai trò trong tổ chức lao động, (3) cách hưởng và phần hưởng của cải.',
            'Nguồn gốc sâu xa: lực lượng sản xuất phát triển tạo ra của dư. Nguồn gốc trực tiếp: chế độ tư hữu về tư liệu sản xuất.',
            'Kết cấu gồm: giai cấp cơ bản, giai cấp không cơ bản và tầng lớp trung gian (trí thức KHÔNG phải là giai cấp).'
          ]
        },
        {
          heading: '2. Đấu tranh giai cấp (3 hình thức)',
          items: [
            'Là tất yếu và là một động lực quan trọng, trực tiếp (không phải duy nhất — gốc sâu là mâu thuẫn LLSX – QHSX).',
            '3 hình thức của vô sản trước khi giành chính quyền: đấu tranh kinh tế, đấu tranh chính trị (cao nhất, cần đảng tiên phong), đấu tranh tư tưởng.'
          ]
        },
        {
          heading: '3. Dân tộc & quan hệ giai cấp – dân tộc – nhân loại',
          items: [
            'Tiến trình: Thị tộc → Bộ lạc → Bộ tộc → Dân tộc.',
            '5 đặc trưng dân tộc (đất, tiền, tiếng, tính, nhà nước): cùng lãnh thổ, thống nhất kinh tế (cơ sở gắn kết), ngôn ngữ chung, bản sắc tâm lý – văn hóa chung, nhà nước & pháp luật thống nhất.',
            'Quan hệ biện chứng: giai cấp quyết định xu hướng dân tộc; giải phóng dân tộc là tiền đề giải phóng giai cấp; lợi ích nhân loại là tiền đề cho cả hai. Việt Nam: độc lập dân tộc gắn liền với chủ nghĩa xã hội.'
          ]
        }
      ],
      trap: 'Bẫy đề thi: Trí thức là tầng lớp xã hội trung gian, KHÔNG phải là giai cấp; đấu tranh giai cấp là MỘT động lực quan trọng, KHÔNG phải duy nhất.'
    }
  };

  const $ = id => document.getElementById(id);
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const _hubAuth = () => { try { return window.parent && window.parent !== window && window.parent.HubAuth ? window.parent.HubAuth : null; } catch { return null; } };
  const _canVid = () => { const ha = _hubAuth(); return !ha || !ha.canFeature || ha.canFeature('triet-hoc', 'video'); };
  const _vidAcc = id => { const ha = _hubAuth(); return (ha && ha.getVideoAccess) ? ha.getVideoAccess('triet-hoc', String(id)) : 'show'; };
  const _notifyLock = msg => {
    try { if (window.parent && typeof window.parent.toast === 'function') { window.parent.toast(msg); return; } } catch {}
    alert(msg);
  };

  function getVidProgress(id) {
    const info = TRIET_VIDEOS[id];
    if (!info || !info.sec) return 0;
    const keyPart = info.src.split('/').pop();
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('hub_vid_t:') && k.endsWith(keyPart)) {
          const t = parseFloat(localStorage.getItem(k));
          if (!isNaN(t) && t > 1) return Math.min(100, Math.max(2, (t / info.sec) * 100));
        }
      }
    } catch {}
    return 0;
  }

  let vpOv = null, vpHomeEl = null, vpGridEl = null, vpLayoutEl = null;
  let vpFrame = null, vpBody = null, vpTitleEl = null, vpSublineEl = null, vpDescEl = null, vpSideEl = null, vpBackBtn = null;
  let vpMode = 'home', vpCurId = null;

  const getFsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  function syncVidFs() {
    const on = (vpBody && getFsEl() === vpBody) || (vpOv && (vpOv.classList.contains('vp-max') || vpOv.classList.contains('vp-rot')));
    try { vpFrame && vpFrame.contentWindow && vpFrame.contentWindow.postMessage({ type: 'vp-fs-state', fs: !!on }, '*'); } catch {}
  }
  function exitVidFs() {
    if (vpBody && getFsEl() === vpBody) {
      const ex = document.exitFullscreen || document.webkitExitFullscreen;
      if (ex) { try { Promise.resolve(ex.call(document)).catch(() => {}); } catch {} }
    }
    try { screen.orientation && screen.orientation.unlock && screen.orientation.unlock(); } catch {}
    if (vpOv) { vpOv.classList.remove('vp-max'); vpOv.classList.remove('vp-rot'); }
    syncVidFs();
  }
  function lockVidLandscape() {
    try { screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {}); } catch {}
  }
  function toggleVidFs() {
    if (!vpOv || !vpBody) return;
    if (getFsEl() === vpBody || vpOv.classList.contains('vp-max') || vpOv.classList.contains('vp-rot')) { exitVidFs(); return; }
    const isCoarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    if (isCoarse && window.innerHeight > window.innerWidth) {
      const req0 = vpBody.requestFullscreen || vpBody.webkitRequestFullscreen;
      if (req0) {
        try {
          const p0 = req0.call(vpBody);
          if (p0 && typeof p0.then === 'function') {
            p0.then(() => { lockVidLandscape(); syncVidFs(); }, () => { vpOv.classList.add('vp-max', 'vp-rot'); lockVidLandscape(); syncVidFs(); });
            return;
          }
        } catch {}
      }
      vpOv.classList.add('vp-max', 'vp-rot'); lockVidLandscape(); syncVidFs(); return;
    }
    const req = vpBody.requestFullscreen || vpBody.webkitRequestFullscreen;
    if (req) {
      try {
        const res = req.call(vpBody);
        if (res && typeof res.then === 'function') {
          res.then(() => { lockVidLandscape(); syncVidFs(); }, () => { vpOv.classList.add('vp-max'); syncVidFs(); });
          return;
        }
        syncVidFs(); return;
      } catch {}
    }
    vpOv.classList.add('vp-max'); syncVidFs();
  }

  function renderThumbHtml(id, v) {
    const pct = getVidProgress(id);
    const progHtml = pct > 0 ? '<div class="vp-prog"><i style="width:' + pct.toFixed(1) + '%"></i></div>' : '';
    const imgHtml = '<img src="' + v.thumb + '" alt="' + esc(v.badge) + '" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' +
      '<div class="vp-thumb-ph" style="display:none"><small>Triết học Mác – Lênin</small><span>' + esc(v.badge) + '</span></div>';
    return '<div class="vp-thumb">' + imgHtml + '<span class="vp-dur">' + esc(v.dur) + '</span>' + progHtml + '</div>';
  }

  function renderDescHtml(v) {
    const secs = (v.sections || []).map(sec =>
      '<div class="vp-desc-sec"><b>' + esc(sec.heading) + '</b><ul>' +
      (sec.items || []).map(it => '<li>' + esc(it) + '</li>').join('') +
      '</ul></div>'
    ).join('');
    const trapHtml = v.trap ? '<div class="vp-desc-trap">' + esc(v.trap) + '</div>' : '';
    return '<div class="vp-desc-head">Mô tả &amp; tóm tắt nội dung</div>' +
      '<p class="vp-desc-lead">' + esc(v.lead) + '</p>' + secs + trapHtml;
  }

  function renderVidHome() {
    if (!vpGridEl) return;
    vpGridEl.innerHTML = '';
    TRIET_VID_ORDER.forEach(vidId => {
      const acc = _vidAcc(vidId);
      if (acc === 'hide') return;
      const locked = acc === 'lock';
      const v = TRIET_VIDEOS[vidId];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'vp-card' + (locked ? ' is-locked' : '');
      card.innerHTML = renderThumbHtml(vidId, v) +
        '<div class="vp-cinfo">' +
          '<span class="vp-ctitle">' + esc(v.title) + '</span>' +
          '<span class="vp-cmeta"><span class="vp-cbadge">' + esc(v.badge) + '</span><span>' + (locked ? 'Đã khóa' : 'Triết học Mác – Lênin') + '</span></span>' +
        '</div>';
      card.onclick = () => {
        if (locked) { _notifyLock('Video này đang bị khóa với cấp bậc của bạn.'); return; }
        openVidPopup(vidId);
      };
      vpGridEl.appendChild(card);
    });
  }

  function renderVidPlaylist(activeId) {
    if (!vpSideEl) return;
    vpSideEl.innerHTML = '<div class="vp-side-head">Video khác</div>';
    let count = 0;
    TRIET_VID_ORDER.forEach(vidId => {
      if (vidId === activeId) return;
      const acc = _vidAcc(vidId);
      if (acc === 'hide') return;
      const locked = acc === 'lock';
      const v = TRIET_VIDEOS[vidId];
      count++;
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'vp-item' + (locked ? ' is-locked' : '');
      item.innerHTML = renderThumbHtml(vidId, v) +
        '<div class="vp-itxt">' +
          '<span class="vp-ititle">' + esc(v.title) + '</span>' +
          '<span class="vp-ich">' + esc(v.badge) + (locked ? ' · Đã khóa' : '') + '</span>' +
        '</div>';
      item.onclick = () => {
        if (locked) { _notifyLock('Video này đang bị khóa với cấp bậc của bạn.'); return; }
        openVidPopup(vidId);
      };
      vpSideEl.appendChild(item);
    });
    if (!count) vpSideEl.innerHTML += '<div style="font-size:12.5px;color:#8f9196;padding:6px 4px">Sẽ cập nhật thêm B3 → B9 khi hoàn thành.</div>';
  }

  function ensureVidPopup() {
    if (vpOv) return;
    vpOv = document.createElement('div');
    vpOv.id = 'vp-ov';
    vpOv.hidden = true;
    vpOv.setAttribute('role', 'dialog');
    vpOv.setAttribute('aria-modal', 'true');
    vpOv.setAttribute('aria-label', 'Video Triết học');
    const logoSvg =
      '<svg viewBox="0 0 64 64" aria-hidden="true">' +
        '<rect width="64" height="64" rx="16" fill="#d9262e"/>' +
        '<rect x="5" y="5" width="54" height="54" rx="12" fill="#e53935" stroke="#ffffff" stroke-width="3.5"/>' +
        '<path d="M20 20 L32 32 L20 44" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<line x1="36" y1="44" x2="46" y2="44" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>' +
      '</svg>';
    vpOv.innerHTML =
      '<div class="vp-top">' +
        '<button class="vp-logo-btn" type="button" aria-label="Trang chính video" title="Trang chính video">' + logoSvg + '<span>NaN</span></button>' +
        '<div style="display:inline-flex;align-items:center;gap:16px">' +
          '<button class="vp-top-act" id="vp-hub-btn" type="button">Tất cả video Hub</button>' +
          '<button class="vp-top-act" id="vp-back-btn" type="button">Đóng</button>' +
        '</div>' +
      '</div>' +
      '<div id="vp-home" hidden>' +
        '<div class="vp-home-head">' +
          '<h2 class="vp-home-title">Video Triết học Mác – Lênin</h2>' +
          '<span class="vp-home-sub">' + TRIET_VID_ORDER.length + ' video</span>' +
        '</div>' +
        '<div class="vp-grid" id="vp-grid"></div>' +
      '</div>' +
      '<div class="vp-layout" id="vp-layout" hidden>' +
        '<div class="vp-main">' +
          '<div class="vp-body"><iframe id="vp-frame" allow="fullscreen; autoplay" allowfullscreen></iframe></div>' +
          '<div class="vp-meta">' +
            '<h2 class="vp-title" id="vp-title"></h2>' +
            '<div class="vp-subline" id="vp-subline"></div>' +
            '<div class="vp-desc" id="vp-desc"></div>' +
          '</div>' +
        '</div>' +
        '<aside class="vp-side" id="vp-side" aria-label="Danh sách video khác"></aside>' +
      '</div>';
    document.body.appendChild(vpOv);
    vpHomeEl = $('vp-home');
    vpGridEl = $('vp-grid');
    vpLayoutEl = $('vp-layout');
    vpFrame = $('vp-frame');
    vpBody = vpOv.querySelector('.vp-body');
    vpTitleEl = $('vp-title');
    vpSublineEl = $('vp-subline');
    vpDescEl = $('vp-desc');
    vpSideEl = $('vp-side');
    vpBackBtn = $('vp-back-btn');
    document.addEventListener('fullscreenchange', syncVidFs);
    document.addEventListener('webkitfullscreenchange', syncVidFs);
    window.addEventListener('message', e => {
      if (e.data && e.data.type === 'vp-toggle-fs' && vpFrame && e.source === vpFrame.contentWindow) toggleVidFs();
    });
    vpOv.querySelector('.vp-logo-btn').onclick = () => {
      if (vpMode === 'watch') openVidHome();
      else closeVidPopup();
    };
    vpBackBtn.onclick = closeVidPopup;
    const hubBtn = $('vp-hub-btn');
    if (hubBtn) hubBtn.onclick = () => {
      try {
        if (window.parent && window.parent !== window && window.parent.HubVideoPortal) {
          closeVidPopup();
          window.parent.HubVideoPortal.open('triet-hoc');
          return;
        }
      } catch {}
      openVidHome();
    };
  }

  function stopVidFrame() {
    exitVidFs();
    if (!vpFrame) return;
    try { vpFrame.contentWindow && vpFrame.contentWindow.__demo && vpFrame.contentWindow.__demo.pause(); } catch {}
    vpFrame.removeAttribute('data-src');
    vpFrame.src = 'about:blank';
  }

  function openVidHome() {
    if (!_canVid()) { _notifyLock('Video môn Triết học đang bị khóa với cấp bậc của bạn.'); return; }
    ensureVidPopup();
    stopVidFrame();
    vpMode = 'home';
    vpCurId = null;
    vpHomeEl.hidden = false;
    vpLayoutEl.hidden = true;
    renderVidHome();
    vpOv.scrollTop = 0;
    vpOv.hidden = false;
    const bv = $('tb-vid');
    if (bv) { bv.classList.add('on'); bv.setAttribute('aria-pressed', 'true'); }
  }

  function openVidPopup(id) {
    if (!_canVid()) { _notifyLock('Video môn Triết học đang bị khóa với cấp bậc của bạn.'); return; }
    if (!id || !TRIET_VIDEOS[String(id)]) { openVidHome(); return; }
    const key = String(id);
    if (_vidAcc(key) !== 'show') { _notifyLock('Video này đang bị khóa với cấp bậc của bạn.'); return; }
    try { if (window.parent && window.parent.HubMusic && window.parent.HubMusic.pauseForVideo) window.parent.HubMusic.pauseForVideo(); } catch {}
    const info = TRIET_VIDEOS[key];
    ensureVidPopup();
    vpMode = 'watch';
    vpCurId = key;
    vpHomeEl.hidden = true;
    vpLayoutEl.hidden = false;
    if (vpFrame.getAttribute('data-src') !== info.src) {
      vpFrame.setAttribute('data-src', info.src);
      vpFrame.src = info.src;
    }
    vpTitleEl.textContent = info.title;
    vpSublineEl.innerHTML = '<span class="vp-cbadge">' + esc(info.badge) + '</span><span>Thời lượng ' + esc(info.dur) + '</span><span>Trâm &amp; Phúc đối thoại</span>';
    vpDescEl.innerHTML = renderDescHtml(info);
    renderVidPlaylist(vpCurId);
    vpOv.scrollTop = 0;
    vpOv.hidden = false;
    syncVidFs();
    const bv = $('tb-vid');
    if (bv) { bv.classList.add('on'); bv.setAttribute('aria-pressed', 'true'); }
  }

  function closeVidPopup() {
    if (!vpOv || vpOv.hidden) return;
    stopVidFrame();
    vpMode = 'home';
    vpCurId = null;
    vpOv.hidden = true;
    const bv = $('tb-vid');
    if (bv) { bv.classList.remove('on'); bv.setAttribute('aria-pressed', 'false'); }
  }

  window.TrietVideoPopup = { open: openVidPopup, openHome: openVidHome, close: closeVidPopup, toggleFs: toggleVidFs };
  window._applyTrietVidPerms = () => {
    if (!vpOv || vpOv.hidden) return;
    if (!_canVid()) { closeVidPopup(); return; }
    if (vpMode === 'home') renderVidHome();
    else if (vpCurId) {
      if (_vidAcc(vpCurId) !== 'show') openVidHome();
      else renderVidPlaylist(vpCurId);
    }
  };

  function bindUi() {
    const bv = $('tb-vid');
    if (bv) bv.onclick = () => { vpOv && !vpOv.hidden ? closeVidPopup() : openVidHome(); };
    document.addEventListener('keydown', e => {
      const ty = e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
      if (e.key === 'Escape' && vpOv && !vpOv.hidden) { closeVidPopup(); return; }
      if (!ty && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault();
        vpOv && !vpOv.hidden ? closeVidPopup() : openVidHome();
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindUi);
  else bindUi();
})();
