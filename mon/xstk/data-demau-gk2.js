/* ==========================================================================
   5 Đề mẫu Kiểm tra Giữa kỳ UET.MAT1052 — Xác suất Thống kê (Mã đề 901–905)
   Cấu trúc mỗi đề:
   - Phần I: 20 câu Trắc nghiệm (0,25 điểm/câu = 5,00 điểm)
   - Phần II: 3 bài Tự luận (5,00 điểm): Bài 1 (2đ), Bài 2 (2đ), Bài 3 (1đ)
     Mỗi bài gồm ý (a), (b) trả lời số ngắn và ý (c) chọn Đúng/Sai + giải thích ngắn.
   ========================================================================== */
window.XSTK_DEMAU_GK2 = [
  /* ========================== ĐỀ MẪU 1 — MÃ 901 ========================== */
  {
    id: '901',
    num: 1,
    title: 'Đề mẫu 1',
    code: '901',
    duration: 120,
    note: 'Thời gian: 120 phút · Thang điểm: 10 · Giấy bút, không máy tính bỏ túi. Ô số tối đa 4 chữ số phần nguyên và 2 chữ số thập phân (không làm tròn).',
    mcqs: [
      {
        n: 1, ref: 'C1-35-TN',
        stem: 'Phiếu khảo sát chỉ được gửi qua email công ty. Không có thông tin nào khác về tính đại diện. Dữ liệu cho phép kết luận về đối tượng nào?',
        opts: [
          'Nguyên nhân dẫn đến kết quả đã quan sát.',
          'Quan điểm của toàn bộ lao động thời vụ ngoài hệ thống.',
          'Không kết luận được gì, vì mẫu không đại diện.',
          'Phản hồi của người có email và trả lời khảo sát.'
        ],
        ans: 3,
        sol: 'Khảo sát chỉ tiếp cận người có email công ty và thực sự phản hồi (mẫu tiện lợi/tự chọn), nên không khái quát ra lao động ngoài hệ thống hay kết luận nhân quả, nhưng vẫn mô tả được chính nhóm người có email và đã trả lời khảo sát.'
      },
      {
        n: 2, ref: 'C2-64-TN',
        stem: 'Bảng kiểm tra: nhóm A có 15 đạt, 14 chưa đạt; nhóm B có 8 đạt, 23 chưa đạt. Trong nhóm A, tỉ lệ đạt là bao nhiêu?',
        opts: ['$\\dfrac{23}{60}$', '$\\dfrac{15}{23}$', '$\\dfrac{1}{4}$', '$\\dfrac{15}{29}$'],
        ans: 3,
        sol: 'Tổng số quan sát trong nhóm A là $15 + 14 = 29$. Tỉ lệ đạt trong nhóm A là $\\dfrac{15}{29}$.'
      },
      {
        n: 3, ref: 'C3-32-TN',
        stem: 'Bảng có 3 cảm biến, mỗi cảm biến đo 5 thời điểm. Cần một đường theo thời gian cho từng cảm biến. Với `ggplot(df, aes("time", "value"))`, cần bổ sung gì để tách nhóm đường?',
        opts: [
          'Chỉ đặt một màu cố định ngoài `aes`.',
          'Đặt `title="sensor_id"` trong `labs`.',
          'Thêm `group="sensor_id"` trong `aes`.',
          'Đổi nhãn y thành “sensor_id”.'
        ],
        ans: 2,
        sol: 'Trong `ggplot` / `plotnine`, để nối từng đường riêng theo từng cảm biến cần ánh xạ biến phân nhóm vào thẩm mỹ `group="sensor_id"` (hoặc `color="sensor_id"`) bên trong `aes(...)`.'
      },
      {
        n: 4, ref: 'C4-106-TN',
        stem: 'Dữ liệu quan sát cho hệ số hồi quy giữa giờ làm thêm và điểm học; hoàn cảnh gia đình chưa được đo. Kết luận nào phù hợp?',
        opts: [
          'Hệ số mô tả liên hệ trong mô hình; chưa đủ loại trừ nhiễu do hoàn cảnh gia đình.',
          'Thêm càng nhiều biến bất kỳ luôn bảo đảm nhân quả.',
          'Hệ số khác 0 chứng minh mọi yếu tố nhiễu đều không tồn tại.',
          'Tăng giờ làm thêm chắc chắn làm điểm học đổi đúng bằng hệ số.'
        ],
        ans: 0,
        sol: 'Trong nghiên cứu quan sát, biến chưa đo (hoàn cảnh gia đình) có thể đồng thời ảnh hưởng cả giờ làm thêm lẫn điểm học (biến gây nhiễu), nên hệ số hồi quy chỉ mô tả liên hệ thống kê trong mô hình, chưa chứng minh quan hệ nhân quả.'
      },
      {
        n: 5, ref: 'C5-42-TN',
        stem: '$P(A) = 0{,}27$, $P(B \\mid A) = 0{,}4$, $P(C \\mid A \\cap B) = 0{,}6$. Tính $P(A \\cap B \\cap C)$ theo đơn vị %.',
        opts: ['$16{,}2\\%$', '$10{,}8\\%$', '$6{,}48\\%$', '$24\\%$'],
        ans: 2,
        sol: 'Áp dụng công thức nhân xác suất (quy tắc dây chuyền): $P(A \\cap B \\cap C) = P(A)\\,P(B\\mid A)\\,P(C\\mid A\\cap B) = 0{,}27 \\times 0{,}4 \\times 0{,}6 = 0{,}0648 = 6{,}48\\%$.'
      },
      {
        n: 6, ref: 'C5-64-TN, C5-74-TN',
        stem: 'Kho A cung cấp 25% số đơn, còn lại từ kho B. Tỉ lệ thiếu hàng của kho A là 15%, của kho B là 2%. Chọn ngẫu nhiên một đơn thì thấy đơn này thiếu hàng. Xác suất đơn đến từ kho A là bao nhiêu?',
        opts: ['$\\dfrac{3}{80}$', '$\\dfrac{5}{7}$', '$\\dfrac{1}{4}$', '$\\dfrac{15}{17}$'],
        ans: 1,
        sol: 'Áp dụng định lý Bayes: $P(A \\mid \\text{thiếu}) = \\dfrac{0{,}25 \\times 0{,}15}{0{,}25 \\times 0{,}15 + 0{,}75 \\times 0{,}02} = \\dfrac{0{,}0375}{0{,}0375 + 0{,}015} = \\dfrac{375}{525} = \\dfrac{5}{7}$.'
      },
      {
        n: 7, ref: 'C6-14-TN',
        stem: 'Xếp một chuỗi gồm đúng 5 ký hiệu A, 2 ký hiệu B và 3 ký hiệu C; các ký hiệu cùng loại không phân biệt. Có bao nhiêu chuỗi khác nhau?',
        opts: ['$C_{10}^5$', '$\\dfrac{10!}{5!\\,2!\\,3!}$', '$10!$', '$3^{10}$'],
        ans: 1,
        sol: 'Tổng có $5 + 2 + 3 = 10$ ký hiệu. Số hoán vị lặp là $\\dfrac{10!}{5!\\,2!\\,3!}$.'
      },
      {
        n: 8, ref: 'C6-135-TN, C6-112-TN',
        stem: 'Trong một phút, số khách đến quầy 1 và quầy 2 độc lập, có phân phối Poisson với tham số $1{,}5$ và $2{,}5$. Biết cả hai quầy có tổng cộng đúng 2 khách. Xác suất mỗi quầy có một khách là bao nhiêu?',
        opts: ['$\\dfrac{15}{64}$', '$\\dfrac{17}{32}$', '$\\dfrac{15}{32}$', '$\\dfrac{1}{2}$'],
        ans: 2,
        sol: 'Với $X \\sim \\text{Pois}(1{,}5)$, $Y \\sim \\text{Pois}(2{,}5)$ độc lập thì $X \\mid (X+Y=2) \\sim B\\!\\left(2;\\, \\dfrac{1{,}5}{1{,}5+2{,}5}\\right) = B\\!\\left(2;\\, \\dfrac{3}{8}\\right)$. Do đó $P(X=1 \\mid X+Y=2) = C_2^1 \\cdot \\dfrac{3}{8} \\cdot \\dfrac{5}{8} = \\dfrac{30}{64} = \\dfrac{15}{32}$.'
      },
      {
        n: 9, ref: 'C7-14-TN',
        stem: '$X$ nhận $3$; $5$; $15$ với xác suất tương ứng $0{,}25$; $0{,}5$; $0{,}25$. Tính $\\operatorname{Var}(X)$.',
        opts: ['$49$', '$71$', '$4{,}69$', '$22$'],
        ans: 3,
        sol: '$E(X) = 3(0{,}25) + 5(0{,}5) + 15(0{,}25) = 0{,}75 + 2{,}5 + 3{,}75 = 7$. $E(X^2) = 9(0{,}25) + 25(0{,}5) + 225(0{,}25) = 2{,}25 + 12{,}5 + 56{,}25 = 71$. Vậy $\\operatorname{Var}(X) = 71 - 7^2 = 22$.'
      },
      {
        n: 10, ref: 'C7-72-TN',
        stem: '$X_1, \\dots, X_n$ độc lập cùng phân phối, $n = 15$ và $\\operatorname{Var}(X_i) = 6$. Tính $\\operatorname{Var}(\\bar X_n)$.',
        opts: ['$0{,}03$', '$90$', '$0{,}4$', '$0{,}63$'],
        ans: 2,
        sol: 'Với các biến độc lập cùng phân phối, $\\operatorname{Var}(\\bar X_n) = \\dfrac{\\operatorname{Var}(X_i)}{n} = \\dfrac{6}{15} = 0{,}4$.'
      },
      {
        n: 11, ref: 'C7-54-TN, C7-45-TN',
        stem: 'Cho $\\operatorname{Var}(X) = 7$, $\\operatorname{Var}(Y) = 12$, $\\operatorname{Cov}(X, Y) = -2$. Tính $\\operatorname{Var}(2X - Y)$.',
        opts: ['$48$', '$32$', '$34$', '$40$'],
        ans: 0,
        sol: '$\\operatorname{Var}(2X - Y) = 2^2\\operatorname{Var}(X) + (-1)^2\\operatorname{Var}(Y) + 2(2)(-1)\\operatorname{Cov}(X, Y) = 4(7) + 12 - 4(-2) = 28 + 12 + 8 = 48$.'
      },
      {
        n: 12, ref: 'C9-21-TN',
        stem: 'Mục tiêu là mọi sinh viên toàn trường, nhưng mẫu 500 quan sát chỉ gồm sinh viên có mặt ở thư viện lúc 22 giờ. Tăng số quan sát trong cùng cách tuyển mẫu tác động thế nào tới thiên lệch?',
        opts: [
          'Không tự loại bỏ thiên lệch do cách tuyển mẫu.',
          'Đảm bảo sai số tổng bằng 0.',
          'Chắc chắn làm mẫu thành SRS.',
          'Chắc chắn loại bỏ thiên lệch khi $n \\ge 30$.'
        ],
        ans: 0,
        sol: 'Tăng cỡ mẫu $n$ chỉ làm giảm sai số ngẫu nhiên (phương sai ước lượng), **không** khử được thiên lệch chọn mẫu (selection bias) vốn do khung lấy mẫu lệch gây ra.'
      },
      {
        n: 13, ref: 'C9-62-TN',
        stem: '$X_1, \\dots, X_n$ độc lập $\\text{Bernoulli}(p)$, với $n = 120$, $p = 0{,}21$. Tỉ lệ mẫu là $\\hat p = \\dfrac{\\sum X_i}{n}$. Tính sai số chuẩn của $\\hat p$.',
        opts: [
          '$\\sqrt{0{,}21 \\cdot 0{,}79}$',
          '$\\sqrt{120 \\cdot 0{,}21 \\cdot 0{,}79}$',
          '$\\dfrac{0{,}21 \\cdot 0{,}79}{120}$',
          '$\\sqrt{\\dfrac{0{,}21 \\cdot 0{,}79}{120}}$'
        ],
        ans: 3,
        sol: 'Phương sai của tỉ lệ mẫu là $\\operatorname{Var}(\\hat p) = \\dfrac{p(1-p)}{n}$, nên sai số chuẩn (độ lệch chuẩn của $\\hat p$) là $\\text{SE}(\\hat p) = \\sqrt{\\dfrac{p(1-p)}{n}} = \\sqrt{\\dfrac{0{,}21 \\cdot 0{,}79}{120}}$.'
      },
      {
        n: 14, ref: 'C9-162-TN, C9-16-TN',
        stem: 'Biết $\\sigma = 10$. Muốn khoảng tin cậy $z$ 95% cho $\\mu$ (hệ số $1{,}96$) có biên sai số không quá $0{,}7$. Tỉ lệ trả lời dự kiến là 80%. Theo kỳ vọng, cần mời ít nhất bao nhiêu người?',
        opts: ['$627{,}2$', '$980$', '$784$', '$941$'],
        ans: 1,
        sol: 'Cỡ mẫu phản hồi cần có: $n_{\\text{cần}} \\ge \\left(\\dfrac{1{,}96 \\times 10}{0{,}7}\\right)^2 = 28^2 = 784$. Với tỉ lệ trả lời $80\\%$, số người cần mời tối thiểu là $\\dfrac{784}{0{,}8} = 980$.'
      },
      {
        n: 15, ref: 'C10-40-TN',
        stem: 'Lấy bootstrap cỡ $n = 15$ từ 15 vị trí. Xác suất một vị trí xác định xuất hiện đúng 2 lần bằng bao nhiêu?',
        opts: [
          '$\\left(\\dfrac{1}{15}\\right)^2 \\left(\\dfrac{14}{15}\\right)^{13}$',
          '$C_{15}^2 \\left(\\dfrac{1}{15}\\right)^2 \\left(\\dfrac{14}{15}\\right)^{13}$',
          '$\\dfrac{2}{15}$',
          '$C_{15}^2 \\left(\\dfrac{1}{15}\\right)^{13} \\left(\\dfrac{14}{15}\\right)^2$'
        ],
        ans: 1,
        sol: 'Số lần xuất hiện của một vị trí xác định trong $n = 15$ lượt rút có hoàn lại tuân theo phân phối nhị thức $B\\!\\left(15; \\dfrac{1}{15}\\right)$, nên xác suất xuất hiện đúng 2 lần là $C_{15}^2 \\left(\\dfrac{1}{15}\\right)^2 \\left(\\dfrac{14}{15}\\right)^{13}$.'
      },
      {
        n: 16, ref: 'C10-90-TN',
        stem: 'Các phân vị $2{,}5\\%$, $50\\%$, $97{,}5\\%$ của phân phối bootstrap trung vị thời gian lần lượt là $13{,}6$; $14{,}6$; $16{,}1$ giây. Độ rộng khoảng phân vị 95% cho trung vị là bao nhiêu giây?',
        opts: ['$2{,}5$', '$1{,}25$', '$1{,}5$', '$29{,}7$'],
        ans: 0,
        sol: 'Khoảng phân vị 95% là $[q_{2{,}5\\%};\\, q_{97{,}5\\%}] = [13{,}6;\\, 16{,}1]$, có độ rộng $16{,}1 - 13{,}6 = 2{,}5$ giây.'
      },
      {
        n: 17, ref: 'C10-186-TN',
        stem: 'Mẫu Bernoulli độc lập $n = 200$, có 105 thành công. Dùng kiểm định $z$ cho $H_0 : p = 0{,}4$. Thống kê $z$ bằng biểu thức nào?',
        opts: [
          '$\\dfrac{\\frac{105}{200} - 0{,}4}{\\sqrt{0{,}4 \\cdot 0{,}6 / 200}}$',
          '$\\dfrac{\\frac{105}{200} - 0{,}4}{\\sqrt{\\frac{105}{200}\\left(1 - \\frac{105}{200}\\right)/200}}$',
          '$\\dfrac{\\frac{105}{200} - 0{,}4}{0{,}4 \\cdot 0{,}6 / 200}$',
          '$\\dfrac{\\frac{105}{200} - 0{,}4}{\\sqrt{0{,}4 \\cdot 0{,}6}}$'
        ],
        ans: 0,
        sol: 'Kiểm định $z$ cho một tỉ lệ luôn dùng $p_0 = 0{,}4$ (giá trị dưới $H_0$) để tính sai số chuẩn ở mẫu số: $z = \\dfrac{\\hat p - p_0}{\\sqrt{p_0(1-p_0)/n}} = \\dfrac{\\frac{105}{200} - 0{,}4}{\\sqrt{0{,}4 \\cdot 0{,}6 / 200}}$.'
      },
      {
        n: 18, ref: 'C10-202-TN, C10-228-TN',
        stem: 'Mẫu 9 quan sát từ tổng thể chuẩn có $\\bar x = 51{,}2$, $s = 2$. Kiểm định $H_0 : \\mu = 50$ ở mức 5% theo hai cách: một phía $H_A : \\mu > 50$ (ngưỡng $1{,}86$) và hai phía $H_A : \\mu \\ne 50$ (ngưỡng $2{,}31$). Kết luận nào đúng?',
        opts: [
          '$t = 1{,}8$; chỉ bác bỏ $H_0$ ở kiểm định một phía',
          '$t = 0{,}6$; chưa bác bỏ $H_0$ ở cả hai kiểm định',
          '$t = 1{,}8$; chưa bác bỏ $H_0$ ở cả hai kiểm định',
          '$t = 1{,}8$; bác bỏ $H_0$ ở cả hai kiểm định'
        ],
        ans: 2,
        sol: '$t = \\dfrac{51{,}2 - 50}{2/\\sqrt{9}} = \\dfrac{1{,}2}{2/3} = 1{,}8$. Vì $1{,}8 < 1{,}86$ (một phía) và $|1{,}8| < 2{,}31$ (hai phía), ta chưa bác bỏ $H_0$ ở cả hai kiểm định.'
      },
      {
        n: 19, ref: 'C12-35-TN',
        stem: 'Giá ưu đãi ở cửa hàng A làm khách đổi từ cửa hàng B sang A. Vấn đề ở đây là gì?',
        opts: [
          'Chắc chắn hai nhóm có kích thước bằng nhau.',
          'Can thiệp chưa được định nghĩa thành phiên bản rõ ràng.',
          'Không ảnh hưởng giữa các đơn vị bị vi phạm.',
          'Chắc chắn vi phạm việc lấy mẫu ngẫu nhiên.'
        ],
        ans: 2,
        sol: 'Can thiệp ở cửa hàng A làm thay đổi kết quả của cửa hàng B (hiệu ứng tràn / chuyển dịch khách hàng) — đây là vi phạm giả định không can nhiễu giữa các đơn vị (no interference trong SUTVA).'
      },
      {
        n: 20, ref: 'C12-19-TN',
        stem: 'Khu phố giàu dễ được mở cửa hàng mới và cư dân vốn chi tiêu nhiều. Cách hiểu nào đúng?',
        opts: [
          'Cỡ mẫu đủ lớn sẽ tự loại bỏ đường gây nhiễu này.',
          'Kiểm định có $p < 0{,}05$ là đủ để chứng minh nhân quả.',
          'Chênh lệch quan sát chắc chắn hoàn toàn do can thiệp.',
          'Thu nhập khu phố trước khi mở là một biến gây nhiễu.'
        ],
        ans: 3,
        sol: 'Thu nhập khu phố (đo trước khi mở cửa hàng) đồng thời ảnh hưởng tới cả việc được mở cửa hàng (can thiệp) lẫn mức chi tiêu (kết quả), nên là một biến gây nhiễu (confounder).'
      }
    ],
    essays: [
      {
        n: 1, pts: 2,
        title: 'Kiểm tra linh kiện',
        stem: 'Tỉ lệ linh kiện lỗi là 10%. Máy kiểm tra báo dương với 80% số linh kiện lỗi và 5% số linh kiện không lỗi. Dùng một linh kiện lỗi gây thiệt hại 80 nghìn đồng; loại bỏ một linh kiện tốn 10 nghìn đồng.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.75, ref: 'C5-79-TL, C5-68-TL',
            q: 'Một linh kiện báo dương. Tính xác suất linh kiện này bị lỗi, đơn vị %.',
            ans: 64, unit: '%',
            sol: 'Gọi $L$ là biến cố linh kiện lỗi ($P(L)=0{,}1$; $P(L^c)=0{,}9$), $+$ là báo dương ($P(+\\mid L)=0{,}8$; $P(+\\mid L^c)=0{,}05$). Xác suất báo dương toàn phần: $P(+) = 0{,}1 \\cdot 0{,}8 + 0{,}9 \\cdot 0{,}05 = 0{,}08 + 0{,}045 = 0{,}125$. Theo Bayes: $P(L \\mid +) = \\dfrac{0{,}08}{0{,}125} = 0{,}64 = 64\\%$.'
          },
          {
            k: 'b', type: 'num', pts: 0.75, ref: 'C8-28-TL, C7-120-TL',
            q: 'Quy tắc: loại bỏ linh kiện báo dương, dùng linh kiện báo âm. Tính chi phí kỳ vọng cho một linh kiện chọn ngẫu nhiên (nghìn đồng).',
            ans: 2.85, unit: 'nghìn đồng',
            sol: 'Có hai trường hợp phát sinh chi phí: (1) Báo dương ($P(+) = 0{,}125$) → loại bỏ, tốn $10$ nghìn đồng; (2) Bị lỗi nhưng báo âm ($P(L \\cap -) = 0{,}1 \\times 0{,}2 = 0{,}02$) → đem dùng, thiệt hại $80$ nghìn đồng. Chi phí kỳ vọng: $E(C) = 10 \\times 0{,}125 + 80 \\times 0{,}02 = 1{,}25 + 1{,}60 = 2{,}85$ nghìn đồng.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C8-30-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Riêng với một linh kiện đã báo dương, dùng tiếp có chi phí kỳ vọng thấp hơn loại bỏ.”',
            ans: false,
            shortAns: 'Sai. Với linh kiện đã báo dương, xác suất bị lỗi là $64\\%$ nên chi phí kỳ vọng nếu dùng tiếp là $0{,}64 \\times 80 = 51{,}2$ nghìn đồng, cao hơn nhiều so với chi phí loại bỏ ($10$ nghìn đồng).',
            rubric: [
              'Tính chi phí kỳ vọng khi dùng tiếp một linh kiện đã báo dương: $P(L\\mid +) \\times 80 = 0{,}64 \\times 80 = 51{,}2$ nghìn đồng.',
              'So sánh $51{,}2 > 10$ nghìn đồng (chi phí loại bỏ) nên loại bỏ rẻ hơn → nhận định Sai.'
            ]
          }
        ]
      },
      {
        n: 2, pts: 2,
        title: 'Lực kiểm định',
        stem: 'Độ bền của một loại dây có phân phối chuẩn với $\\sigma = 8$ đã biết. Kiểm định $H_0 : \\mu = 40$ với $H_A : \\mu > 40$ ở mức 5% trên mẫu 16 sợi dây, dùng $z_{0{,}95} = 1{,}64$. Cho $\\Phi(1{,}36) = 0{,}91$.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.75, ref: 'C11-203-TL, C9-43-TL',
            q: 'Trung bình mẫu phải vượt giá trị nào thì bác bỏ $H_0$?',
            ans: 43.28, unit: '',
            sol: 'Sai số chuẩn $\\text{SE} = \\dfrac{\\sigma}{\\sqrt{n}} = \\dfrac{8}{\\sqrt{16}} = 2$. Ngưỡng bác bỏ một phía phải: $\\bar x_c = \\mu_0 + z_{0{,}95}\\cdot\\text{SE} = 40 + 1{,}64 \\times 2 = 43{,}28$.'
          },
          {
            k: 'b', type: 'num', pts: 0.75, ref: 'C11-205-TL, C9-87-TL',
            q: 'Giả sử thực tế $\\mu = 46$. Tính lực kiểm định, đơn vị %.',
            ans: 91, unit: '%',
            sol: 'Khi $\\mu = 46$, $\\bar X \\sim N(46;\\, 2^2)$. Lực kiểm định là $P(\\bar X > 43{,}28 \\mid \\mu = 46) = P\\!\\left(Z > \\dfrac{43{,}28 - 46}{2}\\right) = P(Z > -1{,}36) = \\Phi(1{,}36) = 0{,}91 = 91\\%$.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C11-215-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Nếu tăng cỡ mẫu lên 64 và giữ mức 5%, lực tại $\\mu = 46$ tăng mà xác suất sai lầm loại I vẫn là 5%.”',
            ans: true,
            shortAns: 'Đúng. Vì giữ mức ý nghĩa $\\alpha = 5\\%$ nên xác suất sai lầm loại I vẫn là $5\\%$ (ngưỡng $\\bar x_c$ tự điều chỉnh theo $n$). Tăng $n$ từ $16$ lên $64$ làm giảm sai số chuẩn $\\sigma/\\sqrt{n}$ từ $2$ xuống $1$, nên lực kiểm định tại $\\mu = 46$ tăng lên.',
            rubric: [
              'Khẳng định giữ mức ý nghĩa $\\alpha = 5\\%$ thì xác suất sai lầm loại I vẫn bằng $5\\%$.',
              'Giải thích tăng $n$ làm giảm $\\text{SE} = \\sigma/\\sqrt{n}$ (từ $2$ xuống $1$), giúp phân biệt rõ hơn $\\mu = 46$ với $\\mu_0 = 40$ nên lực kiểm định tăng.'
            ]
          }
        ]
      },
      {
        n: 3, pts: 1,
        title: 'Gộp hai lớp',
        stem: 'Lớp A có 15 sinh viên, điểm trung bình 5, $\\sum(x_i - 5)^2 = 40$. Lớp B có 30 sinh viên, điểm trung bình 8, $\\sum(x_i - 8)^2 = 60$.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.25, ref: 'C2-79-TL',
            q: 'Tính điểm trung bình chung của hai lớp.',
            ans: 7, unit: '',
            sol: '$\\bar x = \\dfrac{n_A \\bar x_A + n_B \\bar x_B}{n_A + n_B} = \\dfrac{15 \\cdot 5 + 30 \\cdot 8}{15 + 30} = \\dfrac{75 + 240}{45} = \\dfrac{315}{45} = 7$.'
          },
          {
            k: 'b', type: 'num', pts: 0.25, ref: 'C2-86-TL, C2-29-TL',
            q: 'Tính tổng bình phương độ lệch của toàn bộ sinh viên quanh điểm trung bình chung.',
            ans: 190, unit: '',
            sol: '$SS_{\\text{chung}} = SS_A + SS_B + n_A(\\bar x_A - \\bar x)^2 + n_B(\\bar x_B - \\bar x)^2 = 40 + 60 + 15(5 - 7)^2 + 30(8 - 7)^2 = 100 + 60 + 30 = 190$.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C2-89-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Tổng bình phương độ lệch của điểm toàn khóa bằng tổng của hai số đã cho ở hai lớp.”',
            ans: false,
            shortAns: 'Sai. Vì điểm trung bình hai lớp khác nhau ($5 \\ne 8$), tổng bình phương toàn khóa ngoài $SS_A + SS_B = 100$ còn phải cộng thêm phần biến thiên giữa hai nhóm $n_A(\\bar x_A - \\bar x)^2 + n_B(\\bar x_B - \\bar x)^2 = 90$, nên tổng là $190 > 100$.',
            rubric: [
              'Chỉ ra còn thiếu thành phần biến thiên giữa các nhóm $n_A(\\bar x_A - \\bar x)^2 + n_B(\\bar x_B - \\bar x)^2 = 90 > 0$ do $\\bar x_A \\ne \\bar x_B$.',
              'Kết luận $SS_{\\text{chung}} = 190 \\ne 40 + 60 = 100$ → nhận định Sai.'
            ]
          }
        ]
      }
    ]
  },

  /* ========================== ĐỀ MẪU 2 — MÃ 902 ========================== */
  {
    id: '902',
    num: 2,
    title: 'Đề mẫu 2',
    code: '902',
    duration: 120,
    note: 'Thời gian: 120 phút · Thang điểm: 10 · Giấy bút, không máy tính bỏ túi. Ô số tối đa 4 chữ số phần nguyên và 2 chữ số thập phân (không làm tròn).',
    mcqs: [
      {
        n: 1, ref: 'C1-62-TN',
        stem: 'Hai cột được sắp xếp riêng rồi đặt cạnh nhau. Nhận xét nào đúng?',
        opts: [
          'Đặt lại tên cột cho rõ là đủ để phân tích đúng.',
          'Thêm dữ liệu cùng dạng sẽ khắc phục được vấn đề này.',
          'Sắp xếp riêng luôn giữ nguyên mọi cặp dữ liệu.',
          'Quan hệ giữa các biến của cùng một đơn vị có thể bị phá.'
        ],
        ans: 3,
        sol: 'Sắp xếp độc lập từng cột làm lệch hàng giữa hai biến, phá vỡ sự ghép cặp đúng của từng đơn vị quan sát.'
      },
      {
        n: 2, ref: 'C2-45-TN',
        stem: 'Một mẫu có $Q_1 = 14$, $Q_3 = 26$. Theo quy tắc $1{,}5 \\cdot \\text{IQR}$, ngưỡng trên để đánh dấu ngoại lai tiềm năng là bao nhiêu?',
        opts: ['$44$', '$-4$', '$38$', '$39$'],
        ans: 0,
        sol: '$\\text{IQR} = Q_3 - Q_1 = 26 - 14 = 12$. Ngưỡng trên $= Q_3 + 1{,}5 \\cdot \\text{IQR} = 26 + 18 = 44$.'
      },
      {
        n: 3, ref: 'C3-57-TN',
        stem: 'Quy trình A giữ các giao dịch có giá trị $> 11$ triệu rồi đếm theo cửa hàng. Quy trình B đếm mọi giao dịch theo cửa hàng rồi giữ cửa hàng có số đếm $> 2$. Nhận xét nào đúng?',
        opts: [
          'A đếm giao dịch vượt ngưỡng tiền; B chọn cửa hàng vượt ngưỡng số giao dịch.',
          'B lọc theo giá trị tiền của từng giao dịch.',
          'A và B luôn cho cùng bảng.',
          'A chỉ sắp xếp hàng, không loại hàng.'
        ],
        ans: 0,
        sol: 'Thứ tự lọc và gom nhóm khác nhau dẫn tới ý nghĩa khác nhau: A lọc từng giao dịch trước (theo tiền) rồi mới đếm; B đếm tất cả giao dịch theo cửa hàng rồi mới lọc nhóm cửa hàng (theo số đếm).'
      },
      {
        n: 4, ref: 'C4-93-TN',
        stem: 'Mô hình $\\hat y = 20 + 1{,}4x - 0{,}7z$. So sánh hai trường hợp có $x$ tăng 4 và $z$ tăng 3. Giá trị dự đoán thay đổi bao nhiêu?',
        opts: ['$7{,}7$', '$0{,}7$', '$3{,}5$', '$23{,}5$'],
        ans: 2,
        sol: '$\\Delta\\hat y = 1{,}4\\,\\Delta x - 0{,}7\\,\\Delta z = 1{,}4(4) - 0{,}7(3) = 5{,}6 - 2{,}1 = 3{,}5$.'
      },
      {
        n: 5, ref: 'C5-12-TN',
        stem: '$P(A) = 21{,}3\\%$, $P(B) = 25{,}8\\%$, $P(A \\cap B) = 5{,}3\\%$. Tính $P(A \\cup B)$.',
        opts: ['$58{,}2\\%$', '$5{,}3\\%$', '$47{,}1\\%$', '$41{,}8\\%$'],
        ans: 3,
        sol: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 21{,}3\\% + 25{,}8\\% - 5{,}3\\% = 41{,}8\\%$.'
      },
      {
        n: 6, ref: 'C5-163-TN, C5-34-TN',
        stem: '$A$, $B$ và bộ điều khiển $C$ hoạt động độc lập với xác suất lần lượt là $0{,}9$; $0{,}6$; $0{,}95$. Hệ hoạt động khi $C$ hoạt động và ít nhất một trong $A$, $B$ hoạt động. Biết hệ đang hoạt động, xác suất $A$ hoạt động là bao nhiêu?',
        opts: ['$\\dfrac{171}{200}$', '$\\dfrac{9}{10}$', '$\\dfrac{15}{16}$', '$\\dfrac{5}{8}$'],
        ans: 2,
        sol: 'Gọi $H = C \\cap (A \\cup B)$. Khi $A$ và $C$ hoạt động thì hệ chắc chắn hoạt động, nên $A \\cap H = A \\cap C$. Do độc lập: $P(A \\mid H) = \\dfrac{P(A)P(C)}{P(C)P(A \\cup B)} = \\dfrac{0{,}9}{1 - 0{,}1 \\cdot 0{,}4} = \\dfrac{0{,}9}{0{,}96} = \\dfrac{15}{16}$.'
      },
      {
        n: 7, ref: 'C6-132-TN',
        stem: '$X \\sim \\text{Poisson}(1{,}1)$, $Y \\sim \\text{Poisson}(2{,}2)$ độc lập. Tính $P(X + Y = 3)$.',
        opts: [
          '$\\dfrac{1{,}1^3 + 2{,}2^3}{6}e^{-3{,}3}$',
          '$\\dfrac{3{,}3^3}{6}e^{-3{,}3}$',
          '$1 - \\dfrac{3{,}3^3}{6}e^{-3{,}3}$',
          '$\\dfrac{2{,}2^3}{6}e^{-2{,}2}$'
        ],
        ans: 1,
        sol: 'Tổng hai biến Poisson độc lập có phân phối $X + Y \\sim \\text{Poisson}(1{,}1 + 2{,}2) = \\text{Poisson}(3{,}3)$. Do đó $P(X+Y=3) = \\dfrac{3{,}3^3}{3!}e^{-3{,}3} = \\dfrac{3{,}3^3}{6}e^{-3{,}3}$.'
      },
      {
        n: 8, ref: 'C6-63-TN, C6-72-TN',
        stem: 'Thực hiện 2 lần thử độc lập, mỗi lần thành công với xác suất $0{,}3$. Biết có ít nhất một lần thành công. Xác suất có đúng một lần thành công là bao nhiêu?',
        opts: ['$\\dfrac{14}{17}$', '$\\dfrac{3}{17}$', '$\\dfrac{21}{50}$', '$\\dfrac{51}{100}$'],
        ans: 0,
        sol: '$P(X=1) = C_2^1(0{,}3)(0{,}7) = 0{,}42$; $P(X \\ge 1) = 1 - 0{,}7^2 = 0{,}51$. Do đó $P(X=1 \\mid X \\ge 1) = \\dfrac{0{,}42}{0{,}51} = \\dfrac{14}{17}$.'
      },
      {
        n: 9, ref: 'C7-24-TN',
        stem: '$X$ nhận $-4$; $0$; $8$ với xác suất tương ứng $0{,}25$; $0{,}5$; $0{,}25$. Đặt $Y = X^2$. Tính $E(Y)$.',
        opts: ['$1$', '$80$', '$26{,}67$', '$20$'],
        ans: 3,
        sol: '$E(Y) = E(X^2) = (-4)^2(0{,}25) + 0^2(0{,}5) + 8^2(0{,}25) = 4 + 0 + 16 = 20$.'
      },
      {
        n: 10, ref: 'C7-94-TN',
        stem: 'Có 7 loại thẻ đồng khả năng. Rút độc lập có hoàn lại 6 lần; $D$ là số loại khác nhau đã xuất hiện. Tính $E(D)$.',
        opts: [
          '$6$',
          '$7\\left[1 - \\left(\\dfrac{6}{7}\\right)^6\\right]$',
          '$7 \\cdot \\left(\\dfrac{6}{7}\\right)^6$',
          '$1 - \\left(\\dfrac{6}{7}\\right)^6$'
        ],
        ans: 1,
        sol: 'Đặt $I_j = 1$ nếu loại thẻ $j$ xuất hiện ít nhất 1 lần ($j=1,\\dots,7$). Ta có $E(I_j) = 1 - \\left(\\dfrac{6}{7}\\right)^6$. Theo tính tuyến tính của kỳ vọng: $E(D) = \\sum_{j=1}^7 E(I_j) = 7\\left[1 - \\left(\\dfrac{6}{7}\\right)^6\\right]$.'
      },
      {
        n: 11, ref: 'C7-4-TN, C7-12-TN',
        stem: '$X$ nhận các giá trị $0$; $2$; $4$. Biết $P(X = 0) = 0{,}2$ và $E(X) = 3$. Tính $\\operatorname{Var}(X)$.',
        opts: ['$9$', '$2{,}6$', '$11{,}6$', '$8{,}6$'],
        ans: 1,
        sol: 'Đặt $p_2 = P(X=2)$, $p_4 = P(X=4)$. Ta có $p_2 + p_4 = 0{,}8$ và $2p_2 + 4p_4 = 3 \\Rightarrow p_4 = 0{,}7$, $p_2 = 0{,}1$. Suy ra $E(X^2) = 4(0{,}1) + 16(0{,}7) = 11{,}6$, nên $\\operatorname{Var}(X) = 11{,}6 - 3^2 = 2{,}6$.'
      },
      {
        n: 12, ref: 'C9-208-TN',
        stem: 'Mẫu nhị phân $n = 45$ không có thành công. Công thức Wald $\\hat p \\pm 1{,}96\\sqrt{\\hat p(1-\\hat p)/n}$ cho $[0;\\, 0]$. Nhận xét nào đúng?',
        opts: [
          'Đã chứng minh tổng thể không thể có thành công.',
          '$\\text{SE} = 0$ trong công thức chứng minh không còn bất định.',
          'Khoảng Wald suy biến ở biên; kết quả không chứng minh $p = 0$.',
          'Tăng $B$ bootstrap chắc chắn làm khoảng percentile có độ rộng dương.'
        ],
        ans: 2,
        sol: 'Khi $\\hat p = 0$, công thức Wald tính ra $\\text{SE} = 0$ nên bị suy biến thành $[0;\\, 0]$. Việc mẫu 45 quan sát chưa gặp thành công không chứng minh $p = 0$ trong tổng thể.'
      },
      {
        n: 13, ref: 'C9-82-TN',
        stem: 'Các $X_i$ độc lập, có phân phối chuẩn với $\\mu = 41$, $\\sigma^2 = 36$. Với $n = 9$, cho $\\Phi(0{,}5) = 0{,}69$, $\\Phi(1{,}5) = 0{,}93$. Tính $P(\\bar X > 44)$.',
        opts: ['$0{,}69$', '$0{,}31$', '$0{,}07$', '$0{,}93$'],
        ans: 2,
        sol: '$\\sigma = 6 \\Rightarrow \\text{SE}(\\bar X) = \\dfrac{6}{\\sqrt{9}} = 2$. $P(\\bar X > 44) = P\\!\\left(Z > \\dfrac{44 - 41}{2}\\right) = P(Z > 1{,}5) = 1 - \\Phi(1{,}5) = 1 - 0{,}93 = 0{,}07$.'
      },
      {
        n: 14, ref: 'C9-128-TN, C9-171-TN',
        stem: 'Khoảng tin cậy $z$ 95% cho $\\mu$ từ mẫu cỡ 40 là $[14;\\, 26]$. Một mẫu mới cỡ 160 cho cùng $\\bar x$, $\\sigma$ không đổi. Khoảng tin cậy 95% từ mẫu mới là khoảng nào?',
        opts: ['$[8;\\, 32]$', '$[17;\\, 23]$', '$[14;\\, 26]$', '$[18{,}5;\\, 21{,}5]$'],
        ans: 1,
        sol: 'Tâm khoảng là $\\bar x = \\dfrac{14+26}{2} = 20$, biên sai số cũ $\\text{ME}_1 = 6$. Cỡ mẫu tăng 4 lần ($40 \\to 160$) nên biên sai số giảm một nửa: $\\text{ME}_2 = 6 / \\sqrt{4} = 3$. Khoảng mới là $[20 - 3;\\, 20 + 3] = [17;\\, 23]$.'
      },
      {
        n: 15, ref: 'C10-92-TN',
        stem: 'Có 9 cặp $(x_i, y_i)$ độc lập, cùng phân phối. Dùng pairs bootstrap để ước lượng bất định của hệ số góc hồi quy. Nên rút dữ liệu thế nào?',
        opts: [
          'Rút chỉ số $i$ có hoàn lại rồi lấy đồng thời cả $x_i$ và $y_i$ ở từng chỉ số.',
          'Chỉ hoán vị $y$, giữ $x$ để ước lượng bất định chung của hệ số.',
          'Rút không hoàn lại đủ các cặp.',
          'Rút các $x$ và $y$ độc lập rồi ghép tùy ý.'
        ],
        ans: 0,
        sol: 'Pairs bootstrap giữ nguyên cấu trúc cặp $(x_i, y_i)$ của từng quan sát bằng cách rút ngẫu nhiên có hoàn lại các chỉ số $i \\in \\{1,\\dots,9\\}$ và lấy cả cặp $(x_i, y_i)$.'
      },
      {
        n: 16, ref: 'C10-58-TN',
        stem: 'Mẫu nhị phân $n = 110$ có 31 số 1. Lấy lại $n$ lượt có hoàn lại từ mẫu. Kỳ vọng có điều kiện của tỉ lệ $\\hat p^*$ là bao nhiêu?',
        opts: ['$31$', '$\\dfrac{1}{2}$', '$\\dfrac{31}{110}$', '$\\dfrac{79}{110}$'],
        ans: 2,
        sol: 'Khi rút bootstrap có hoàn lại từ mẫu gốc, mỗi lượt chọn ra số 1 với xác suất $\\hat p = \\dfrac{31}{110}$, nên $E(\\hat p^* \\mid \\text{mẫu}) = \\hat p = \\dfrac{31}{110}$.'
      },
      {
        n: 17, ref: 'C10-246-TN',
        stem: 'Trong mô phỏng $n = 80$, biết $H_0$ sai; kiểm định bác bỏ $H_0$. Phân loại kết quả.',
        opts: [
          'Sai lầm loại II.',
          'Sai lầm loại I.',
          'Không thể phân loại dù đã biết thực trạng và quyết định.',
          'Không phải sai lầm loại I hay II trong tình huống đã cho.'
        ],
        ans: 3,
        sol: '$H_0$ sai và kiểm định bác bỏ $H_0$ là một quyết định **đúng** (không phải sai lầm loại I hay II).'
      },
      {
        n: 18, ref: 'C10-182-TN, C10-121-TN',
        stem: 'Trong 100 người chọn ngẫu nhiên có 55 người đồng ý. Kiểm định $H_0 : p = 0{,}5$ với $H_A : p > 0{,}5$ bằng xấp xỉ chuẩn, không hiệu chỉnh liên tục. Cho $\\Phi(1) = 0{,}84$. Giá trị $p$ của kiểm định bằng bao nhiêu?',
        opts: ['$0{,}34$', '$0{,}16$', '$0{,}84$', '$0{,}32$'],
        ans: 1,
        sol: '$z = \\dfrac{0{,}55 - 0{,}5}{\\sqrt{0{,}5 \\cdot 0{,}5 / 100}} = \\dfrac{0{,}05}{0{,}05} = 1$. Vì kiểm định một phía phải ($H_A: p > 0{,}5$), $p\\text{-value} = P(Z \\ge 1) = 1 - \\Phi(1) = 1 - 0{,}84 = 0{,}16$.'
      },
      {
        n: 19, ref: 'C12-31-TN',
        stem: 'Bốn tầng đều có tỉ trọng dương trong tổng thể. Xác suất gán như sau. Tầng nào vi phạm positivity cho so sánh hai phương án?',
        table: {
          headers: ['Tầng $X$', '$P(Z = 1 \\mid X)$'],
          rows: [['1', '0,2'], ['2', '0,35'], ['3', '1'], ['4', '0,8']]
        },
        opts: ['Tầng 3.', 'Tầng 1.', 'Tầng 4.', 'Tầng 2.'],
        ans: 0,
        sol: 'Giả định positivity yêu cầu $0 < P(Z = 1 \\mid X) < 1$ ở mọi tầng có tỉ trọng dương. Tầng 3 có $P(Z = 1 \\mid X=3) = 1$ (không có đơn vị đối chứng $Z=0$) nên vi phạm positivity.'
      },
      {
        n: 20, ref: 'C12-17-TN',
        stem: 'Đất màu làm nông dân dễ chọn giống mới và làm năng suất tăng. Cách hiểu nào đúng?',
        opts: [
          'Kiểm định có $p < 0{,}05$ là đủ để chứng minh nhân quả.',
          'Độ phì đo trước gieo là một biến gây nhiễu.',
          'Cỡ mẫu đủ lớn sẽ tự loại bỏ đường gây nhiễu này.',
          'Chênh lệch quan sát chắc chắn hoàn toàn do can thiệp.'
        ],
        ans: 1,
        sol: 'Độ phì của đất (có trước khi gieo) vừa làm tăng khả năng chọn giống mới vừa trực tiếp làm tăng năng suất, nên là biến gây nhiễu (confounder).'
      }
    ],
    essays: [
      {
        n: 1, pts: 2,
        title: 'Lấy mẫu từ lô hàng',
        stem: 'Một lô có 25 linh kiện, trong đó 4 linh kiện lỗi. Lấy ngẫu nhiên 2 linh kiện không hoàn lại; $X$ là số linh kiện lỗi trong mẫu. Kiểm tra mẫu tốn 5 nghìn đồng cố định và thêm 30 nghìn đồng cho mỗi linh kiện lỗi tìm thấy. Nếu $X \\ge 1$ thì phải trả lại lô, tốn thêm 50 nghìn đồng.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.75, ref: 'C6-108-TL, C5-89-TL',
            q: 'Tính xác suất phải trả lại lô, đơn vị %.',
            ans: 30, unit: '%',
            sol: '$P(X = 0) = \\dfrac{C_{21}^2}{C_{25}^2} = \\dfrac{21 \\cdot 20}{25 \\cdot 24} = \\dfrac{420}{600} = 0{,}7$. Suy ra $P(X \\ge 1) = 1 - 0{,}7 = 0{,}3 = 30\\%$.'
          },
          {
            k: 'b', type: 'num', pts: 0.75, ref: 'C8-6-TL, C7-39-TL',
            q: 'Tính tổng chi phí kỳ vọng (nghìn đồng).',
            ans: 29.6, unit: 'nghìn đồng',
            sol: 'Kỳ vọng số lỗi trong 2 linh kiện rút ra: $E(X) = n\\dfrac{K}{N} = 2 \\cdot \\dfrac{4}{25} = 0{,}32$. Tổng chi phí $C = 5 + 30X + 50\\,\\mathbf{1}_{X \\ge 1}$, nên $E(C) = 5 + 30(0{,}32) + 50(0{,}30) = 5 + 9{,}6 + 15 = 29{,}6$ nghìn đồng.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C6-109-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Nếu lấy mẫu có hoàn lại thì $P(X \\ge 1)$ nhỏ hơn so với cách lấy ở trên.”',
            ans: true,
            shortAns: 'Đúng. Khi lấy có hoàn lại, $P(X \\ge 1) = 1 - \\left(\\dfrac{21}{25}\\right)^2 = 1 - 0{,}7056 = 29{,}44\\%$, nhỏ hơn $30\\%$ khi lấy không hoàn lại (vì $\\dfrac{20}{24} < \\dfrac{21}{25}$).',
            rubric: [
              'Tính xác suất khi lấy có hoàn lại: $1 - (21/25)^2 = 1 - 0{,}7056 = 29{,}44\\%$ (hoặc so sánh $P(X=0)$: $\\frac{21}{25}\\cdot\\frac{21}{25} > \\frac{21}{25}\\cdot\\frac{20}{24}$).',
              'Kết luận $P_{\\text{có hoàn lại}}(X \\ge 1) < P_{\\text{không hoàn lại}}(X \\ge 1) = 30\\%$ → nhận định Đúng.'
            ]
          }
        ]
      },
      {
        n: 2, pts: 2,
        title: 'Kiểm định một tỉ lệ',
        stem: 'Trước đây 20% số người xem trang giới thiệu đăng ký học. Sau khi sửa trang, chọn ngẫu nhiên 225 người xem thì có 60 người đăng ký. Kiểm định $H_0 : p = 0{,}2$ với $H_A : p > 0{,}2$ bằng xấp xỉ chuẩn, mức ý nghĩa 5%, ngưỡng $1{,}64$, không hiệu chỉnh liên tục.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.75, ref: 'C10-183-TL, C10-127-TL',
            q: 'Tính thống kê kiểm định $z$.',
            ans: 2.5, unit: '',
            sol: '$\\hat p = \\dfrac{60}{225} = \\dfrac{4}{15}$, $\\text{SE}_0 = \\sqrt{\\dfrac{0{,}2 \\cdot 0{,}8}{225}} = \\dfrac{0{,}4}{15} = \\dfrac{2}{75}$. Thống kê $z = \\dfrac{\\frac{4}{15} - \\frac{3}{15}}{\\frac{0{,}4}{15}} = \\dfrac{1}{0{,}4} = 2{,}5$.'
          },
          {
            k: 'b', type: 'num', pts: 0.75, ref: 'C10-189-TL, C9-63-TL',
            q: 'Với 225 người, cần ít nhất bao nhiêu người đăng ký để bác bỏ $H_0$?',
            ans: 55, unit: 'người',
            sol: 'Bác bỏ $H_0$ khi $z > 1{,}64 \\iff k > n p_0 + 1{,}64\\sqrt{n p_0(1-p_0)} = 225(0{,}2) + 1{,}64 \\cdot \\sqrt{36} = 45 + 1{,}64 \\times 6 = 54{,}84$. Vì $k$ nguyên nên cần ít nhất $55$ người.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C10-184-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Khi tính $z$, phải dùng tỉ lệ mẫu $\\dfrac{60}{225}$ thay cho $0{,}2$ trong sai số chuẩn.”',
            ans: false,
            shortAns: 'Sai. Khi kiểm định giả thuyết $H_0: p = 0{,}2$, phân phối của thống kê kiểm định được tính dưới giả định $H_0$ đúng nên phải dùng $p_0 = 0{,}2$ trong $\\text{SE}_0 = \\sqrt{p_0(1-p_0)/n}$ (chỉ dùng $\\hat p$ khi lập khoảng tin cậy).',
            rubric: [
              'Nêu rõ thống kê kiểm định $z$ được xây dựng dưới giả định $H_0$ đúng nên phải dùng $p_0 = 0{,}2$ trong công thức sai số chuẩn $\\sqrt{p_0(1-p_0)/n}$.',
              'Không thay bằng $\\hat p = 60/225$ (đó là sai số chuẩn của khoảng tin cậy Wald) → nhận định Sai.'
            ]
          }
        ]
      },
      {
        n: 3, pts: 1,
        title: 'Bổ sung một quan sát',
        stem: '9 lần chạy thử có thời gian trung bình 30 giây và $\\sum(x_i - 30)^2 = 36$. Chạy thêm một lần, mất 10 giây.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.25, ref: 'C2-6-TL',
            q: 'Tính thời gian trung bình của 10 lần chạy (giây).',
            ans: 28, unit: 'giây',
            sol: '$\\bar x_{10} = \\dfrac{9 \\times 30 + 10}{10} = \\dfrac{280}{10} = 28$ giây.'
          },
          {
            k: 'b', type: 'num', pts: 0.25, ref: 'C2-30-TL, C2-87-TL',
            q: 'Tính phương sai mẫu của 10 lần chạy (mẫu số 9).',
            ans: 44, unit: '',
            sol: '$SS_{10} = SS_9 + \\dfrac{9}{10}(x_{10} - \\bar x_9)^2 = 36 + \\dfrac{9}{10}(10 - 30)^2 = 36 + 360 = 396$. Phương sai mẫu: $s_{10}^2 = \\dfrac{396}{9} = 44$.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C2-26-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Sau khi bổ sung, phương sai mẫu lớn hơn phương sai mẫu ban đầu.”',
            ans: true,
            shortAns: 'Đúng. Phương sai mẫu ban đầu là $s_9^2 = \\dfrac{36}{8} = 4{,}5$; sau khi thêm quan sát $10$ cách xa trung bình cũ ($30$), phương sai mẫu tăng lên $s_{10}^2 = 44 > 4{,}5$.',
            rubric: [
              'Tính phương sai mẫu ban đầu: $s_9^2 = 36/8 = 4{,}5$ (mẫu số $9-1=8$).',
              'So sánh $s_{10}^2 = 44 > 4{,}5$ (do thêm quan sát $10$ lệch rất xa trung bình $30$) → nhận định Đúng.'
            ]
          }
        ]
      }
    ]
  },

  /* ========================== ĐỀ MẪU 3 — MÃ 903 ========================== */
  {
    id: '903',
    num: 3,
    title: 'Đề mẫu 3',
    code: '903',
    duration: 120,
    note: 'Thời gian: 120 phút · Thang điểm: 10 · Giấy bút, không máy tính bỏ túi. Ô số tối đa 4 chữ số phần nguyên và 2 chữ số thập phân (không làm tròn).',
    mcqs: [
      {
        n: 1, ref: 'C1-61-TN',
        stem: 'Ghép bảng sinh viên với bảng học phần; một sinh viên học nhiều môn. Nhận xét nào đúng?',
        opts: [
          'Sau ghép, mỗi hàng có thể là cặp sinh viên–học phần.',
          'Thêm dữ liệu cùng dạng sẽ khắc phục được vấn đề này.',
          'Đặt lại tên cột cho rõ là đủ để phân tích đúng.',
          'Số hàng sau ghép luôn bằng số sinh viên.'
        ],
        ans: 0,
        sol: 'Đây là phép ghép một–nhiều (one-to-many): mỗi sinh viên xuất hiện ở nhiều dòng tương ứng với từng học phần họ học, nên đơn vị mỗi hàng sau ghép là cặp sinh viên–học phần.'
      },
      {
        n: 2, ref: 'C2-3-TN',
        stem: '9 lần chạy có thời gian trung bình 24 giây. Một lần chạy bổ sung mất 12 giây. Trung bình của 10 lần là bao nhiêu giây?',
        opts: ['$24$', '$25{,}2$', '$22{,}8$', '$18$'],
        ans: 2,
        sol: 'Trung bình 10 lần: $\\dfrac{9 \\times 24 + 12}{10} = \\dfrac{228}{10} = 22{,}8$ giây.'
      },
      {
        n: 3, ref: 'C3-24-TN',
        stem: 'Biến `nhom` có 13 mức đều xuất hiện. Plotnine dùng `facet_wrap("~ nhom", ncol=4)`. Bố trí cần bao nhiêu hàng ô?',
        opts: ['$5$', '$13$', '$52$', '$4$'],
        ans: 3,
        sol: 'Mỗi hàng có tối đa $4$ ô, nên với $13$ mức cần $\\lceil 13 / 4 \\rceil = 4$ hàng (3 hàng đủ 4 ô + 1 hàng 1 ô).'
      },
      {
        n: 4, ref: 'C4-123-TN',
        stem: 'Cho $X$ nhận các giá trị $-6$; $-3$; $0$; $3$; $6$ và $Y$ tương ứng là $36$; $9$; $0$; $9$; $36$, trong đó $y = x^2$. Hệ số tương quan Pearson của năm cặp bằng bao nhiêu?',
        opts: ['$1$', '$-1$', '$0$', '$0{,}5$'],
        ans: 2,
        sol: 'Vì $\\bar x = 0$ và cặp dữ liệu đối xứng hoàn toàn qua trục tung ($y = x^2$), ta có $\\sum (x_i - \\bar x)(y_i - \\bar y) = (-6)(36) + (-3)(9) + 0 + 3(9) + 6(36) = 0$, suy ra $r = 0$ dù $Y$ phụ thuộc tất định (phi tuyến) vào $X$.'
      },
      {
        n: 5, ref: 'C5-24-TN',
        stem: 'Có $P(A) = 33\\%$, $P(B) = 40\\%$, $P(A \\cap B) = 6{,}5\\%$. Xác suất đúng một trong $A$, $B$ xảy ra là bao nhiêu?',
        opts: ['$60\\%$', '$6{,}5\\%$', '$73\\%$', '$66{,}5\\%$'],
        ans: 0,
        sol: '$P(\\text{đúng một}) = P(A) + P(B) - 2P(A \\cap B) = 33\\% + 40\\% - 2(6{,}5\\%) = 60\\%$.'
      },
      {
        n: 6, ref: 'C5-92-TN, C5-72-TN',
        stem: 'Hộp A có 3 thẻ đỏ, 4 thẻ xanh; hộp B có 3 thẻ đỏ, 6 thẻ xanh. Chuyển ngẫu nhiên một thẻ từ A sang B rồi rút ngẫu nhiên một thẻ từ B thì được thẻ đỏ. Xác suất thẻ đã chuyển là thẻ đỏ bằng bao nhiêu?',
        opts: ['$\\dfrac{3}{7}$', '$\\dfrac{12}{35}$', '$\\dfrac{2}{5}$', '$\\dfrac{1}{2}$'],
        ans: 3,
        sol: 'Áp dụng Bayes: $P(\\text{chuyển Đ} \\mid \\text{rút Đ}) = \\dfrac{\\frac{3}{7}\\cdot\\frac{4}{10}}{\\frac{3}{7}\\cdot\\frac{4}{10} + \\frac{4}{7}\\cdot\\frac{3}{10}} = \\dfrac{12}{12 + 12} = \\dfrac{1}{2}$.'
      },
      {
        n: 7, ref: 'C6-84-TN',
        stem: '$X \\sim B(13;\\, 0{,}34)$. Tính $P(3 \\le X \\le 5)$.',
        opts: [
          '$\\sum_{k=3}^{5} C_{13}^k \\cdot 0{,}34^k \\cdot 0{,}66^{13-k}$',
          '$\\sum_{k=4}^{5} C_{13}^k \\cdot 0{,}34^k \\cdot 0{,}66^{13-k}$',
          '$1 - \\sum_{k=3}^{5} C_{13}^k \\cdot 0{,}34^k \\cdot 0{,}66^{13-k}$',
          '$\\sum_{k=3}^{4} C_{13}^k \\cdot 0{,}34^k \\cdot 0{,}66^{13-k}$'
        ],
        ans: 0,
        sol: 'Vì bất đẳng thức có dấu bằng ở cả hai đầu ($3 \\le X \\le 5$), ta cộng các giá trị $k = 3, 4, 5$: $\\sum_{k=3}^{5} C_{13}^k \\cdot 0{,}34^k \\cdot 0{,}66^{13-k}$.'
      },
      {
        n: 8, ref: 'C6-65-TN',
        stem: 'Thực hiện 7 phép thử Bernoulli độc lập có cùng xác suất thành công $p$ ($0 < p < 1$). Xác suất có đúng một thành công gấp ba xác suất không có thành công nào. Tính $p$.',
        opts: ['$\\dfrac{3}{10}$', '$\\dfrac{7}{10}$', '$\\dfrac{3}{7}$', '$\\dfrac{1}{11}$'],
        ans: 0,
        sol: '$P(X=1) = 3P(X=0) \\iff 7p(1-p)^6 = 3(1-p)^7 \\iff 7p = 3(1-p) \\iff 10p = 3 \\iff p = \\dfrac{3}{10}$.'
      },
      {
        n: 9, ref: 'C7-33-TN',
        stem: 'Biết $E(X) = 6$, $E(Y) = 9$; $X$, $Y$ có thể phụ thuộc. Tính $E(4X - Y + 5)$.',
        opts: ['$15$', '$38$', '$20$', '$25$'],
        ans: 2,
        sol: 'Kỳ vọng luôn có tính tuyến tính bất kể $X, Y$ độc lập hay phụ thuộc: $E(4X - Y + 5) = 4(6) - 9 + 5 = 20$.'
      },
      {
        n: 10, ref: 'C7-101-TN',
        stem: '$X$ chọn đều từ $\\{-1;\\, 0;\\, 1\\}$, $Y = X^2$. Nhận xét nào đúng?',
        opts: [
          '$\\operatorname{Cov}(X, Y) = 0$ nhưng $X$, $Y$ không độc lập.',
          '$\\operatorname{Cov}(X, Y)$ khác 0 vì $Y$ không âm.',
          'Không có quan hệ nào giữa $X$, $Y$.',
          '$X$, $Y$ độc lập vì $Y$ được xác định từ $X$.'
        ],
        ans: 0,
        sol: '$E(X) = 0$ và $E(XY) = E(X^3) = \\frac{(-1)+0+1}{3} = 0 \\Rightarrow \\operatorname{Cov}(X,Y) = 0$. Tuy nhiên biết $X=0$ chắc chắn suy ra $Y=0$ (phụ thuộc chặt chẽ), nên $X, Y$ không độc lập.'
      },
      {
        n: 11, ref: 'C7-75-TN, C7-124-TN',
        stem: '$X_1, \\dots, X_n$ độc lập cùng phân phối với kỳ vọng $\\mu$, $\\operatorname{Var}(X_i) = 12$ và $n = 20$. Theo bất đẳng thức Chebyshev, cận trên của $P(|\\bar X_n - \\mu| \\ge 1)$ là bao nhiêu?',
        opts: ['$1{,}2$', '$0{,}6$', '$0{,}4$', '$0{,}3$'],
        ans: 1,
        sol: '$\\operatorname{Var}(\\bar X_{20}) = \\dfrac{12}{20} = 0{,}6$. Theo Chebyshev: $P(|\\bar X_n - \\mu| \\ge 1) \\le \\dfrac{\\operatorname{Var}(\\bar X_n)}{1^2} = 0{,}6$.'
      },
      {
        n: 12, ref: 'C9-158-TN',
        stem: 'Theo cách hiểu tần suất, một khoảng 95% cho trung bình $\\mu$ đã được tính là $[27;\\, 32{,}4]$. Diễn giải nào về mức 95% là đúng?',
        opts: [
          'Qua các mẫu lấy đúng thiết kế, quy trình tạo khoảng chứa $\\mu$ với tỉ lệ 95% theo mô hình.',
          '95% cá thể có giá trị trong khoảng đã tính.',
          'Xác suất $\\mu$ cố định rơi vào khoảng đã tính bằng 95% theo phân tích này.',
          'Khoảng đã tính chắc chắn chứa $\\mu$.'
        ],
        ans: 0,
        sol: 'Trong thống kê tần suất, tham số $\\mu$ là hằng số chưa biết còn khoảng tin cậy là ngẫu nhiên theo mẫu; mức 95% nói về tỉ lệ bao phủ lâu dài của quy trình tạo khoảng qua nhiều mẫu lặp lại.'
      },
      {
        n: 13, ref: 'C9-48-TN',
        stem: 'Các quan sát độc lập cùng phân phối có độ lệch chuẩn $\\sigma = 15$. Lấy mẫu cỡ $n = 144$. Sai số chuẩn của trung bình mẫu là bao nhiêu?',
        opts: ['$0{,}1$', '$180$', '$15$', '$1{,}25$'],
        ans: 3,
        sol: '$\\text{SE}(\\bar X) = \\dfrac{\\sigma}{\\sqrt{n}} = \\dfrac{15}{\\sqrt{144}} = \\dfrac{15}{12} = 1{,}25$.'
      },
      {
        n: 14, ref: 'C9-138-TN, C9-218-TN',
        stem: 'Khoảng tin cậy $z$ 95% cho $\\mu$ là $[38{,}04;\\, 41{,}96]$, dùng hệ số $1{,}96$. Với cùng dữ liệu, cận trên của khoảng tin cậy 99% (hệ số $2{,}58$) là bao nhiêu?',
        opts: ['$45{,}06$', '$42{,}58$', '$44{,}54$', '$41{,}96$'],
        ans: 1,
        sol: 'Tâm $\\bar x = \\dfrac{38{,}04 + 41{,}96}{2} = 40$, biên $\\text{ME}_{95} = 1{,}96 \\Rightarrow \\text{SE} = \\dfrac{1{,}96}{1{,}96} = 1$. Cận trên KTC 99% là $40 + 2{,}58 \\times 1 = 42{,}58$.'
      },
      {
        n: 15, ref: 'C10-6-TN',
        stem: 'Mẫu có 8 vị trí phân biệt. Mỗi mẫu bootstrap rút 8 lần có hoàn lại, mỗi lần chọn đều một vị trí. Có bao nhiêu dãy vị trí có thứ tự?',
        opts: ['$8!$', '$1$', '$8^2$', '$8^8$'],
        ans: 3,
        sol: 'Mỗi trong 8 lượt rút có 8 cách chọn độc lập, nên có $8^8$ dãy vị trí có thứ tự.'
      },
      {
        n: 16, ref: 'C10-78-TN',
        stem: 'Năm giá trị trung bình bootstrap dùng để minh họa là $9$; $10$; $10$; $12$; $14$. Tính ước lượng sai số chuẩn bootstrap bằng độ lệch chuẩn mẫu của năm giá trị này, dùng mẫu số $B - 1$.',
        opts: ['$1{,}79$', '$2$', '$0{,}89$', '$4$'],
        ans: 1,
        sol: 'Trung bình 5 số là $\\dfrac{9+10+10+12+14}{5} = 11$. Tổng bình phương độ lệch: $(-2)^2 + (-1)^2 + (-1)^2 + 1^2 + 3^2 = 16$. Chia $B - 1 = 4$ được phương sai $4$, lấy căn được $\\text{SE}_{\\text{boot}} = \\sqrt{4} = 2$.'
      },
      {
        n: 17, ref: 'C10-190-TN',
        stem: 'Mẫu Bernoulli độc lập $n = 280$, có 149 thành công. Dùng kiểm định $z$ cho $H_0 : p = 0{,}4$. Thống kê $z$ bằng biểu thức nào?',
        opts: [
          '$\\dfrac{\\frac{149}{280} - 0{,}4}{0{,}4 \\cdot 0{,}6 / 280}$',
          '$\\dfrac{\\frac{149}{280} - 0{,}4}{\\sqrt{0{,}4 \\cdot 0{,}6}}$',
          '$\\dfrac{\\frac{149}{280} - 0{,}4}{\\sqrt{0{,}4 \\cdot 0{,}6 / 280}}$',
          '$\\dfrac{\\frac{149}{280} - 0{,}4}{\\sqrt{\\frac{149}{280}\\left(1 - \\frac{149}{280}\\right)/280}}$'
        ],
        ans: 2,
        sol: 'Thống kê kiểm định $z$ cho một tỉ lệ dùng $p_0 = 0{,}4$ trong sai số chuẩn dưới mẫu căn: $z = \\dfrac{\\frac{149}{280} - 0{,}4}{\\sqrt{0{,}4 \\cdot 0{,}6 / 280}}$.'
      },
      {
        n: 18, ref: 'C11-201-TN, C10-242-TN',
        stem: 'Mẫu 16 quan sát độc lập từ tổng thể chuẩn có $\\sigma = 10$. Quy tắc: bác bỏ $H_0 : \\mu = 30$ khi $\\bar X > 35$. Cho $\\Phi(1) = 0{,}84$, $\\Phi(2) = 0{,}98$. Tính xác suất sai lầm loại I ($\\alpha$) và xác suất sai lầm loại II ($\\beta$) khi $\\mu = 37{,}5$.',
        opts: [
          '$\\alpha = 0{,}16;\\; \\beta = 0{,}02$',
          '$\\alpha = 0{,}02;\\; \\beta = 0{,}16$',
          '$\\alpha = 0{,}02;\\; \\beta = 0{,}84$',
          '$\\alpha = 0{,}98;\\; \\beta = 0{,}16$'
        ],
        ans: 1,
        sol: '$\\text{SE} = 10/\\sqrt{16} = 2{,}5$. $\\alpha = P(\\bar X > 35 \\mid \\mu = 30) = P(Z > 2) = 1 - 0{,}98 = 0{,}02$. $\\beta = P(\\bar X \\le 35 \\mid \\mu = 37{,}5) = P(Z \\le -1) = 1 - \\Phi(1) = 0{,}16$.'
      },
      {
        n: 19, ref: 'C12-26-TN',
        stem: 'Bốn tầng đều có tỉ trọng dương trong tổng thể. Xác suất gán như sau. Tầng nào vi phạm positivity cho so sánh hai phương án?',
        table: {
          headers: ['Tầng $X$', '$P(Z = 1 \\mid X)$'],
          rows: [['1', '0,2'], ['2', '0'], ['3', '0,6'], ['4', '0,8']]
        },
        opts: ['Tầng 4.', 'Tầng 3.', 'Tầng 1.', 'Tầng 2.'],
        ans: 3,
        sol: 'Tầng 2 có $P(Z = 1 \\mid X = 2) = 0$ (không có đơn vị nào được nhận can thiệp $Z=1$) nên vi phạm điều kiện $0 < P(Z = 1 \\mid X) < 1$ (positivity).'
      },
      {
        n: 20, ref: 'C12-42-TN',
        stem: 'Gán ngẫu nhiên trong một nhóm tình nguyện của một trường. Kết luận nào đúng?',
        opts: [
          'Một lần gán ngẫu nhiên luôn cân bằng mọi thuộc tính chính xác.',
          'Thiết kế hỗ trợ so sánh nhân quả trong nhóm nghiên cứu; khái quát sang mọi trường cần thêm căn cứ.',
          'Ngẫu nhiên hóa cho phép quan sát đồng thời hai phản thực của từng người.',
          'Gán ngẫu nhiên bảo đảm đại diện cho mọi tổng thể.'
        ],
        ans: 1,
        sol: 'Gán ngẫu nhiên tạo hiệu lực nội tại (so sánh nhân quả trong nhóm nghiên cứu), nhưng vì mẫu là tình nguyện tại một trường nên hiệu lực bên ngoài (khái quát sang mọi trường) chưa được bảo đảm và cần thêm căn cứ.'
      }
    ],
    essays: [
      {
        n: 1, pts: 2,
        title: 'Hệ có dự phòng',
        stem: 'Một hệ gồm hai máy chủ $A$, $B$ và bộ điều khiển $C$, hoạt động độc lập với xác suất lần lượt là $0{,}6$; $0{,}9$; $0{,}8$. Hệ hoạt động khi $C$ hoạt động và có ít nhất một trong hai máy chủ hoạt động.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.75, ref: 'C5-170-TL, C5-156-TL',
            q: 'Tính xác suất hệ hoạt động, đơn vị %.',
            ans: 76.8, unit: '%',
            sol: '$P(A \\cup B) = 1 - (1 - 0{,}6)(1 - 0{,}9) = 1 - 0{,}04 = 0{,}96$. Do độc lập, $P(\\text{hệ}) = P(C)\\cdot P(A \\cup B) = 0{,}8 \\times 0{,}96 = 0{,}768 = 76{,}8\\%$.'
          },
          {
            k: 'b', type: 'num', pts: 0.75, ref: 'C5-38-TL',
            q: 'Biết hệ đang hoạt động, tính xác suất máy chủ $A$ hoạt động, đơn vị %.',
            ans: 62.5, unit: '%',
            sol: '$P(A \\mid \\text{hệ}) = \\dfrac{P(A \\cap C)}{P(C)P(A \\cup B)} = \\dfrac{P(A)}{P(A \\cup B)} = \\dfrac{0{,}6}{0{,}96} = 0{,}625 = 62{,}5\\%$.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C5-58-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Nếu thay $C$ bằng hai bộ điều khiển như $C$, hoạt động độc lập và chỉ cần ít nhất một bộ chạy, xác suất hệ hoạt động vượt 85%.”',
            ans: true,
            shortAns: 'Đúng. Hai bộ điều khiển song song có xác suất hoạt động $1 - (1-0{,}8)^2 = 0{,}96$, nên xác suất hệ mới hoạt động là $0{,}96 \\times 0{,}96 = 92{,}16\\% > 85\\%$.',
            rubric: [
              'Tính xác suất ít nhất một trong hai bộ điều khiển chạy: $1 - (1 - 0{,}8)^2 = 0{,}96$.',
              'Nhân với $P(A \\cup B) = 0{,}96$ ra $0{,}96 \\times 0{,}96 = 92{,}16\\% > 85\\%$ → nhận định Đúng.'
            ]
          }
        ]
      },
      {
        n: 2, pts: 2,
        title: 'Kiểm định t một mẫu',
        stem: 'Nhà sản xuất công bố thời gian phản hồi trung bình là 60 ms. Đo 25 lần độc lập, tổng thời gian là 1540 ms, độ lệch chuẩn mẫu $s = 5$ ms. Giả sử thời gian phản hồi có phân phối chuẩn. Kiểm định $H_0 : \\mu = 60$ với $H_A : \\mu > 60$. Giá trị $t$ tới hạn mức 5% với 24 bậc tự do: một phía $1{,}71$, hai phía $2{,}06$.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.75, ref: 'C10-209-TL, C11-275-TL',
            q: 'Tính thống kê kiểm định $t$.',
            ans: 1.6, unit: '',
            sol: '$\\bar x = \\dfrac{1540}{25} = 61{,}6$ ms, $\\text{SE} = \\dfrac{5}{\\sqrt{25}} = 1$ ms. Thống kê $t = \\dfrac{61{,}6 - 60}{1} = 1{,}6$.'
          },
          {
            k: 'b', type: 'num', pts: 0.75, ref: 'C9-117-TL',
            q: 'Tính cận dưới của khoảng tin cậy $t$ hai phía 95% cho $\\mu$ (ms).',
            ans: 59.54, unit: 'ms',
            sol: 'Dùng giá trị tới hạn $t$ hai phía ($2{,}06$): cận dưới $= \\bar x - t_{0{,}025;\\,24}\\cdot\\text{SE} = 61{,}6 - 2{,}06 \\times 1 = 59{,}54$ ms.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C10-223-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Vì chưa bác bỏ $H_0$ ở mức 5% nên đã chứng minh được $\\mu = 60$.”',
            ans: false,
            shortAns: 'Sai. Chưa bác bỏ $H_0$ ($t = 1{,}6 < 1{,}71$) chỉ có nghĩa là mẫu hiện tại chưa đủ bằng chứng thống kê để bác bỏ $H_0$ ở mức 5%, không chứng minh được $\\mu = 60$ đúng (ví dụ KTC 95% còn chứa nhiều giá trị $\\mu > 60$).',
            rubric: [
              'Giải thích “chưa bác bỏ $H_0$” chỉ nghĩa là chưa đủ bằng chứng chống lại $H_0$ ở mức 5%, không đồng nghĩa với chứng minh $H_0$ đúng.',
              'Có thể bổ sung $t = 1{,}6 < 1{,}71$ hoặc các giá trị $\\mu$ khác 60 vẫn phù hợp với dữ liệu (trong KTC 95%) → nhận định Sai.'
            ]
          }
        ]
      },
      {
        n: 3, pts: 1,
        title: 'Hồi quy từ năm cặp số liệu',
        stem: 'Số giờ tự học $x$ và điểm $y$ của năm sinh viên (lập đường hồi quy OLS của $y$ theo $x$, có hệ số chặn):',
        table: {
          headers: ['Biến', '1', '2', '3', '4', '5'],
          rows: [['$x$', '1', '2', '3', '4', '5'], ['$y$', '4', '4', '5', '9', '8']]
        },
        parts: [
          {
            k: 'a', type: 'num', pts: 0.25, ref: 'C4-50-TL',
            q: 'Tính hệ số góc.',
            ans: 1.3, unit: '',
            sol: '$\\bar x = 3$, $\\bar y = \\dfrac{4+4+5+9+8}{5} = 6$. $S_{xx} = (-2)^2 + (-1)^2 + 0^2 + 1^2 + 2^2 = 10$; $S_{xy} = (-2)(-2) + (-1)(-2) + 0(-1) + 1(3) + 2(2) = 4 + 2 + 0 + 3 + 4 = 13$. Hệ số góc $b_1 = \\dfrac{13}{10} = 1{,}3$.'
          },
          {
            k: 'b', type: 'num', pts: 0.25, ref: 'C4-39-TL, C4-16-TL',
            q: 'Tính phần dư $y - \\hat y$ của sinh viên có $x = 1$.',
            ans: 0.6, unit: '',
            sol: 'Hệ số chặn $b_0 = \\bar y - b_1\\bar x = 6 - 1{,}3(3) = 2{,}1$. Tại $x = 1$: $\\hat y = 2{,}1 + 1{,}3(1) = 3{,}4$, nên phần dư $e_1 = y_1 - \\hat y_1 = 4 - 3{,}4 = 0{,}6$.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C4-8-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Dự đoán của mô hình tại $x = 20$ đáng tin như tại $x = 3$.”',
            ans: false,
            shortAns: 'Sai. $x = 20$ nằm rất xa miền dữ liệu quan sát $[1;\\, 5]$ (ngoại suy — extrapolation), nơi quan hệ tuyến tính có thể không còn đúng (điểm thi thậm chí vượt thang 10) và sai số dự đoán lớn hơn nhiều so với tại trung tâm $x = 3$.',
            rubric: [
              'Chỉ ra $x = 20$ nằm ngoài rất xa miền quan sát $[1;\\, 5]$ (ngoại suy / extrapolation), trong khi $x = 3$ là trung tâm dữ liệu.',
              'Quan hệ tuyến tính có thể không còn giữ ngoài miền (tại $x=20$ cho $\\hat y = 28{,}1$ vô lý với điểm) và bất định dự đoán tăng mạnh → nhận định Sai.'
            ]
          }
        ]
      }
    ]
  },

  /* ========================== ĐỀ MẪU 4 — MÃ 904 ========================== */
  {
    id: '904',
    num: 4,
    title: 'Đề mẫu 4',
    code: '904',
    duration: 120,
    note: 'Thời gian: 120 phút · Thang điểm: 10 · Giấy bút, không máy tính bỏ túi. Ô số tối đa 4 chữ số phần nguyên và 2 chữ số thập phân (không làm tròn).',
    mcqs: [
      {
        n: 1, ref: 'C1-74-TN',
        stem: 'Muốn phân biệt chậm mạng và chậm máy chủ; chỉ ghi tổng thời gian. Còn thiếu điều gì?',
        opts: [
          'Thêm nhiều hàng cùng dạng với bảng hiện có.',
          'Tổng số yêu cầu trong ngày.',
          'Các mốc thời gian hoặc phép đo tách thành phần phù hợp.',
          'Không thiếu gì, có thể tính ngay từ bảng này.'
        ],
        ans: 2,
        sol: 'Chỉ có tổng thời gian (mạng + máy chủ) thì không tách được phần đóng góp của từng khâu dù có thêm bao nhiêu hàng; cần ghi thêm các mốc thời gian hoặc phép đo tách riêng từng thành phần.'
      },
      {
        n: 2, ref: 'C2-31-TN',
        stem: 'Dãy tăng $1$; $3$; $4$; $6$; $9$; $10$; $12$; $18$. Quy ước: chia thành hai nửa 4 số, $Q_1$ và $Q_3$ là trung vị từng nửa. Tính $\\text{IQR}$.',
        opts: ['$7{,}5$', '$17$', '$11$', '$3{,}5$'],
        ans: 0,
        sol: 'Nửa dưới $(1, 3, 4, 6) \\Rightarrow Q_1 = \\dfrac{3+4}{2} = 3{,}5$. Nửa trên $(9, 10, 12, 18) \\Rightarrow Q_3 = \\dfrac{10+12}{2} = 11$. Vậy $\\text{IQR} = 11 - 3{,}5 = 7{,}5$.'
      },
      {
        n: 3, ref: 'C3-78-TN',
        stem: 'Hai ô facet dùng `scales="free_y"`: ô A có $y$ từ 17 đến 29, ô B từ 170 đến 220. Cột cao bằng nhau trên màn hình cho phép kết luận nào?',
        opts: [
          'Ô có ít quan sát luôn có $y$ nhỏ hơn.',
          'Chưa thể suy ra hai giá trị bằng nhau; cần đọc thang $y$ từng ô.',
          'Hai giá trị chắc chắn bằng nhau.',
          'Dữ liệu đã được chuẩn hóa thành z-score.'
        ],
        ans: 1,
        sol: 'Khi bật `scales="free_y"`, mỗi ô facet có trục tung độc lập với phạm vi khác hẳn nhau, nên chiều cao bằng nhau trên màn hình không có nghĩa là giá trị bằng nhau.'
      },
      {
        n: 4, ref: 'C4-111-TN',
        stem: 'Có $r = 0{,}3$, $s_X = 3$, $s_Y = 9$. Cần hồi quy $X$ theo $Y$ (có hệ số chặn). Độ dốc bằng bao nhiêu?',
        opts: ['$1{,}11$', '$0{,}9$', '$0{,}1$', '$0{,}33$'],
        ans: 2,
        sol: 'Chú ý thứ tự biến: hồi quy $X$ theo $Y$ ($X$ là biến phụ thuộc) có độ dốc $b_{X\\mid Y} = r\\,\\dfrac{s_X}{s_Y} = 0{,}3 \\times \\dfrac{3}{9} = 0{,}1$.'
      },
      {
        n: 5, ref: 'C5-122-TN',
        stem: '$A$, $B$ xung khắc; $P(A) = 0{,}12$ và $P(B) = 0{,}21$. Kết luận nào đúng?',
        opts: [
          '$A$ và $B$ độc lập vì không xảy ra cùng lúc.',
          '$A$ và $B$ không độc lập.',
          '$P(A \\cap B) = P(A)P(B) > 0$.',
          '$A$ và $B$ nhất thiết là hai biến cố đối.'
        ],
        ans: 1,
        sol: 'Vì $A, B$ xung khắc nên $P(A \\cap B) = 0$, trong khi $P(A)P(B) = 0{,}12 \\times 0{,}21 = 0{,}0252 > 0$. Do $P(A \\cap B) \\ne P(A)P(B)$, hai biến cố không độc lập.'
      },
      {
        n: 6, ref: 'C5-21-TN, C5-31-TN',
        stem: 'Biết $P(A) = 0{,}3$, $P(B) = 0{,}45$ và xác suất đúng một trong hai biến cố $A$, $B$ xảy ra là $0{,}65$. Tính $P(A \\mid B)$.',
        opts: ['$\\dfrac{1}{6}$', '$\\dfrac{1}{20}$', '$\\dfrac{1}{9}$', '$\\dfrac{3}{10}$'],
        ans: 2,
        sol: 'Ta có $P(A) + P(B) - 2P(A \\cap B) = 0{,}65 \\Rightarrow 0{,}75 - 2P(A \\cap B) = 0{,}65 \\Rightarrow P(A \\cap B) = 0{,}05$. Do đó $P(A \\mid B) = \\dfrac{0{,}05}{0{,}45} = \\dfrac{1}{9}$.'
      },
      {
        n: 7, ref: 'C6-5-TN',
        stem: 'Có 11 sinh viên khác nhau; chọn và phân công 3 chức vụ phân biệt, mỗi người nhiều nhất một chức vụ. Có bao nhiêu cách?',
        opts: ['$165$', '$33$', '$1331$', '$990$'],
        ans: 3,
        sol: 'Chức vụ phân biệt (có thứ tự), không lặp người: chỉnh hợp $A_{11}^3 = 11 \\times 10 \\times 9 = 990$ cách.'
      },
      {
        n: 8, ref: 'C6-21-TN',
        stem: 'Có 8 kỹ sư và 6 nhà thiết kế. Chọn một nhóm 3 người, không phân vai, có ít nhất một kỹ sư và ít nhất một nhà thiết kế. Có bao nhiêu cách chọn?',
        opts: ['$344$', '$288$', '$576$', '$308$'],
        ans: 1,
        sol: 'Lấy tổng số cách trừ các nhóm toàn kỹ sư hoặc toàn nhà thiết kế: $C_{14}^3 - C_8^3 - C_6^3 = 364 - 56 - 20 = 288$ (hoặc $C_8^2 C_6^1 + C_8^1 C_6^2 = 168 + 120 = 288$).'
      },
      {
        n: 9, ref: 'C7-45-TN',
        stem: '$\\operatorname{Var}(X) = 7$. Tính $\\operatorname{Var}(3X + 12)$.',
        opts: ['$21$', '$63$', '$7$', '$75$'],
        ans: 1,
        sol: '$\\operatorname{Var}(3X + 12) = 3^2 \\operatorname{Var}(X) = 9 \\times 7 = 63$.'
      },
      {
        n: 10, ref: 'C7-124-TN',
        stem: '$X$ có kỳ vọng $\\mu$ và $\\operatorname{Var}(X) = 7$. Theo bất đẳng thức Chebyshev, cận trên của $P(|X - \\mu| \\ge 7)$ bằng bao nhiêu?',
        opts: ['$1$', '$\\dfrac{1}{14}$', '$\\dfrac{1}{7}$', '$\\dfrac{6}{7}$'],
        ans: 2,
        sol: 'Theo bất đẳng thức Chebyshev: $P(|X - \\mu| \\ge 7) \\le \\dfrac{\\operatorname{Var}(X)}{7^2} = \\dfrac{7}{49} = \\dfrac{1}{7}$.'
      },
      {
        n: 11, ref: 'C7-61-TN, C7-175-TN',
        stem: 'Khối lượng mỗi kiện hàng có trung bình 12 kg, độ lệch chuẩn 2 kg; các kiện độc lập. Cho $\\Phi(1{,}5) = 0{,}93$, $\\Phi(2) = 0{,}98$. Theo định lý giới hạn trung tâm, xác suất tổng khối lượng 16 kiện lớn hơn 180 kg xấp xỉ bằng bao nhiêu?',
        opts: ['$0{,}07$', '$0{,}98$', '$0{,}5$', '$0{,}93$'],
        ans: 3,
        sol: 'Tổng 16 kiện $S_{16}$ có $E(S_{16}) = 16 \\times 12 = 192$ kg, $\\text{SD}(S_{16}) = 2\\sqrt{16} = 8$ kg. $P(S_{16} > 180) \\approx P\\!\\left(Z > \\dfrac{180 - 192}{8}\\right) = P(Z > -1{,}5) = \\Phi(1{,}5) = 0{,}93$.'
      },
      {
        n: 12, ref: 'C9-271-TN',
        stem: 'Một CI 95% cho trung bình thời gian xử lý từ $n = 30$ tác vụ là $[100;\\, 102]$ ms. Người vận hành muốn biết khoảng cho thời gian của một tác vụ mới. Có thể dùng ngay CI này không?',
        opts: [
          'Có, vì cùng đơn vị ms.',
          'Khoảng dự đoán cá thể luôn hẹp hơn CI trung bình.',
          'Có, vì 95% luôn nói về cá thể.',
          'Cần khoảng dự đoán cá thể; CI cho trung bình chưa tính đầy đủ biến thiên của tác vụ mới.'
        ],
        ans: 3,
        sol: 'Khoảng tin cậy (CI) ước lượng trung bình tổng thể $\\mu$, hẹp hơn nhiều so với khoảng dự đoán (prediction interval) vốn phải cộng thêm phương sai biến thiên riêng của một tác vụ cá thể mới.'
      },
      {
        n: 13, ref: 'C9-12-TN',
        stem: 'Khảo sát cần kỳ vọng ít nhất 200 phiếu hợp lệ. Tỉ lệ trả lời dự kiến là $57{,}5\\%$. Theo phép tính kỳ vọng, tối thiểu cần mời bao nhiêu người? Không yêu cầu bảo đảm xác suất đạt mục tiêu.',
        opts: ['$348$', '$346$', '$200$', '$115$'],
        ans: 0,
        sol: 'Cần $0{,}575 N \\ge 200 \\iff N \\ge \\dfrac{200}{0{,}575} \\approx 347{,}83$, nên tối thiểu cần mời $348$ người.'
      },
      {
        n: 14, ref: 'C9-232-TN, C9-38-TN',
        stem: 'Tổng thể gồm tầng A chiếm 30% với trung bình 22 và tầng B chiếm phần còn lại với trung bình 40. Khảo sát lấy số người bằng nhau ở hai tầng rồi tính trung bình cộng của toàn mẫu. Thiên lệch khi dùng số này ước lượng trung bình tổng thể là bao nhiêu?',
        opts: ['$-3{,}6$', '$0$', '$3{,}6$', '$-7{,}2$'],
        ans: 0,
        sol: 'Trung bình tổng thể thật: $\\mu = 0{,}3(22) + 0{,}7(40) = 6{,}6 + 28 = 34{,}6$. Khi lấy hai tầng bằng nhau ($50\\% - 50\\%$), kỳ vọng ước lượng là $0{,}5(22) + 0{,}5(40) = 31$. Thiên lệch $= E(\\hat\\mu) - \\mu = 31 - 34{,}6 = -3{,}6$.'
      },
      {
        n: 15, ref: 'C10-11-TN',
        stem: 'Lấy một mẫu bootstrap cỡ $n = 4$ từ 4 vị trí bằng các lần rút độc lập có hoàn lại. Xác suất vị trí số 1 không xuất hiện lần nào bằng bao nhiêu?',
        opts: ['$\\dfrac{3}{4}$', '$1 - \\left(\\dfrac{3}{4}\\right)^4$', '$\\left(\\dfrac{3}{4}\\right)^4$', '$\\dfrac{1}{4}$'],
        ans: 2,
        sol: 'Mỗi lượt rút không trúng vị trí 1 có xác suất $\\dfrac{3}{4}$. Qua 4 lượt độc lập, xác suất không xuất hiện lần nào là $\\left(\\dfrac{3}{4}\\right)^4$.'
      },
      {
        n: 16, ref: 'C10-26-TN',
        stem: 'Một mẫu bootstrap rút $n = 20$ lượt có hoàn lại từ 20 vị trí. Kỳ vọng số vị trí khác nhau xuất hiện ít nhất một lần là bao nhiêu?',
        opts: [
          '$19$',
          '$1 - \\left(\\dfrac{19}{20}\\right)^{20}$',
          '$20\\left[1 - \\left(\\dfrac{19}{20}\\right)^{20}\\right]$',
          '$20 \\cdot \\left(\\dfrac{19}{20}\\right)^{20}$'
        ],
        ans: 2,
        sol: 'Xác suất mỗi vị trí xuất hiện ít nhất một lần là $1 - \\left(\\dfrac{19}{20}\\right)^{20}$. Tổng kỳ vọng trên 20 vị trí là $20\\left[1 - \\left(\\dfrac{19}{20}\\right)^{20}\\right]$.'
      },
      {
        n: 17, ref: 'C10-208-TN',
        stem: 'Mẫu chuẩn độc lập $n = 25$, $\\bar x = 52$, $s = 5$, $\\sigma$ chưa biết. Kiểm định $H_0 : \\mu = 50$ hai phía. Cho $P(T_{24} \\ge 2) = 0{,}03$. Tính giá trị $p$ theo phân phối $t$.',
        opts: ['$0{,}97$', '$0{,}06$', '$0{,}03$', '$0{,}94$'],
        ans: 1,
        sol: '$t = \\dfrac{52 - 50}{5/\\sqrt{25}} = 2$ (với $24$ bậc tự do). Kiểm định hai phía có $p\\text{-value} = 2\\,P(T_{24} \\ge 2) = 2 \\times 0{,}03 = 0{,}06$.'
      },
      {
        n: 18, ref: 'C9-120-TN, C10-228-TN',
        stem: 'Khoảng tin cậy $t$ hai phía 95% cho $\\mu$ là $[28{,}4;\\, 31{,}6]$. Xét hai giả thuyết $\\mu = 29$ và $\\mu = 27$, mỗi giả thuyết được kiểm định hai phía bằng thống kê $t$ trên cùng dữ liệu. Kết luận nào đúng?',
        opts: [
          'Bác bỏ $\\mu = 29$ ở mức 5%; chưa bác bỏ $\\mu = 27$ ở mức 5%',
          'Bác bỏ $\\mu = 27$ ở mức 5% và chắc chắn cả ở mức 1%',
          'Bác bỏ $\\mu = 27$ ở mức 5%; $\\mu = 29$ đã được chứng minh là đúng',
          'Bác bỏ $\\mu = 27$ ở mức 5%; chưa bác bỏ $\\mu = 29$ ở mức 5% và mức 1%'
        ],
        ans: 3,
        sol: 'Theo tính đối ngẫu KTC–kiểm định hai phía: $27 \\notin [28{,}4;\\, 31{,}6]$ nên bác bỏ $\\mu = 27$ ở mức 5% (nhưng chưa chắc bác bỏ ở mức 1%). Còn $29 \\in [28{,}4;\\, 31{,}6]$ nên chưa bác bỏ $\\mu = 29$ ở mức 5%, và vì KTC 99% rộng hơn KTC 95% nên chắc chắn cũng chứa $29$ → chưa bác bỏ ở cả mức 1%.'
      },
      {
        n: 19, ref: 'C12-27-TN',
        stem: 'Bốn tầng đều có tỉ trọng dương trong tổng thể. Xác suất gán như sau. Tầng nào vi phạm positivity cho so sánh hai phương án?',
        table: {
          headers: ['Tầng $X$', '$P(Z = 1 \\mid X)$'],
          rows: [['1', '0,2'], ['2', '0,35'], ['3', '0'], ['4', '0,8']]
        },
        opts: ['Tầng 3.', 'Tầng 2.', 'Tầng 1.', 'Tầng 4.'],
        ans: 0,
        sol: 'Tầng 3 có $P(Z = 1 \\mid X = 3) = 0$ nên không có đơn vị nào thuộc nhóm can thiệp $Z=1$, vi phạm điều kiện positivity $0 < P(Z = 1 \\mid X) < 1$.'
      },
      {
        n: 20, ref: 'C12-74-TN',
        stem: 'Ghép người dùng theo tuổi tài khoản; nhu cầu sử dụng trước đăng ký chưa được đo. Hai nhóm cân bằng tốt ở các biến đã ghép. Phát biểu nào đúng?',
        opts: [
          '$p$-value kiểm tra cân bằng lớn chứng minh hai nhóm giống nhau về mọi yếu tố.',
          'Đã chứng minh mọi kết quả tiềm năng độc lập với can thiệp.',
          'Ghép cặp tự biến nghiên cứu thành gán ngẫu nhiên thật.',
          'Vẫn cần giả định không có nhiễu còn lại sau điều chỉnh các biến đã đo.'
        ],
        ans: 3,
        sol: 'Ghép cặp (matching) chỉ cân bằng được các biến **đã đo** (tuổi tài khoản), không loại bỏ được biến nhiễu chưa đo (nhu cầu sử dụng trước đăng ký). Muốn suy luận nhân quả vẫn cần giả định không còn nhiễu chưa đo (ignorability).'
      }
    ],
    essays: [
      {
        n: 1, pts: 2,
        title: 'Thời gian xử lý phân phối chuẩn',
        stem: 'Thời gian xử lý một yêu cầu có phân phối chuẩn với trung bình 60 giây; 98% số yêu cầu được xử lý trong không quá 80 giây. Các yêu cầu độc lập. Cho $\\Phi(1{,}5) = 0{,}93$, $\\Phi(2) = 0{,}98$.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.75, ref: 'C7-170-TL',
            q: 'Tính độ lệch chuẩn của thời gian xử lý một yêu cầu (giây).',
            ans: 10, unit: 'giây',
            sol: 'Ta có $P(X \\le 80) = \\Phi\\!\\left(\\dfrac{80 - 60}{\\sigma}\\right) = 0{,}98 = \\Phi(2) \\Rightarrow \\dfrac{20}{\\sigma} = 2 \\Rightarrow \\sigma = 10$ giây.'
          },
          {
            k: 'b', type: 'num', pts: 0.75, ref: 'C7-178-TL, C7-79-TL',
            q: 'Gọi $\\bar X$ là thời gian xử lý trung bình của 25 yêu cầu. Tính $P(\\bar X > 63)$, đơn vị %.',
            ans: 7, unit: '%',
            sol: '$\\bar X \\sim N\\!\\left(60;\\, \\left(\\dfrac{10}{\\sqrt{25}}\\right)^2\\right) = N(60;\\, 2^2)$. Do đó $P(\\bar X > 63) = P\\!\\left(Z > \\dfrac{63 - 60}{2}\\right) = P(Z > 1{,}5) = 1 - \\Phi(1{,}5) = 1 - 0{,}93 = 0{,}07 = 7\\%$.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C7-166-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Khoảng $[40;\\, 80]$ chứa thời gian xử lý của hơn 90% số yêu cầu. Cho $\\Phi(2) = 0{,}98$.”',
            ans: true,
            shortAns: 'Đúng. Vì $\\mu = 60$, $\\sigma = 10$ nên $[40;\\, 80] = [\\mu - 2\\sigma;\\, \\mu + 2\\sigma]$, suy ra $P(40 \\le X \\le 80) = 2\\Phi(2) - 1 = 2(0{,}98) - 1 = 96\\% > 90\\%$.',
            rubric: [
              'Chuẩn hóa hai đầu mút: $z_1 = (40-60)/10 = -2$ và $z_2 = (80-60)/10 = 2$.',
              'Tính $P(-2 \\le Z \\le 2) = 2\\Phi(2) - 1 = 0{,}96 = 96\\% > 90\\%$ → nhận định Đúng.'
            ]
          }
        ]
      },
      {
        n: 2, pts: 2,
        title: 'Đọc lại một khoảng tin cậy',
        stem: 'Một báo cáo chỉ ghi: “Từ mẫu ngẫu nhiên 64 sinh viên, khoảng tin cậy $z$ 95% cho thời gian tự học trung bình $\\mu$ là $[24{,}02;\\, 25{,}98]$ (giờ mỗi tháng)”. Khoảng này dùng hệ số $1{,}96$ và $\\sigma$ đã biết.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.75, ref: 'C9-135-TL, C9-53-TL',
            q: 'Tính $\\sigma$ đã dùng trong báo cáo (giờ).',
            ans: 4, unit: 'giờ',
            sol: 'Tâm $\\bar x = \\dfrac{24{,}02 + 25{,}98}{2} = 25$; biên sai số $\\text{ME} = \\dfrac{25{,}98 - 24{,}02}{2} = 0{,}98$. Suy ra $\\text{SE} = \\dfrac{0{,}98}{1{,}96} = 0{,}5$ và $\\sigma = \\text{SE}\\sqrt{n} = 0{,}5 \\times \\sqrt{64} = 4$ giờ.'
          },
          {
            k: 'b', type: 'num', pts: 0.75, ref: 'C9-123-TL, C10-337-TL',
            q: 'Dùng cùng mẫu để kiểm định $H_0 : \\mu = 25{,}75$. Tính thống kê $z$.',
            ans: -1.5, unit: '',
            sol: 'Với $\\bar x = 25$ và $\\text{SE} = 0{,}5$, thống kê kiểm định $z = \\dfrac{\\bar x - \\mu_0}{\\text{SE}} = \\dfrac{25 - 25{,}75}{0{,}5} = -1{,}5$.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C9-213-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Khoảng tin cậy 99% (hệ số $2{,}58$) tính từ cùng mẫu có thể không chứa $25{,}75$.”',
            ans: false,
            shortAns: 'Sai. Khoảng tin cậy 99% rộng hơn khoảng 95% (vì $2{,}58 > 1{,}96$): cụ thể $25 \\pm 2{,}58(0{,}5) = [23{,}71;\\, 26{,}29]$, chắc chắn chứa $25{,}75$ (ngay KTC 95% $[24{,}02;\\, 25{,}98]$ đã chứa $25{,}75$).',
            rubric: [
              'Chỉ ra KTC 99% luôn chứa trọn KTC 95% từ cùng mẫu (hoặc tính thẳng KTC 99% $= [23{,}71;\\, 26{,}29]$).',
              'Vì $25{,}75$ nằm trong KTC 95% nên chắc chắn nằm trong KTC 99% → nhận định Sai.'
            ]
          }
        ]
      },
      {
        n: 3, pts: 1,
        title: 'Hai thuật toán, hai loại tác vụ',
        stem: 'Hai thuật toán A và B, mỗi thuật toán chạy 100 tác vụ gồm hai loại dễ và khó:',
        table: {
          headers: ['Thuật toán', 'Số tác vụ dễ', 'Thành công (dễ)', 'Số tác vụ khó', 'Thành công (khó)'],
          rows: [
            ['A', '20', '85%', '80', '30%'],
            ['B', '70', '80%', '30', '20%']
          ]
        },
        parts: [
          {
            k: 'a', type: 'num', pts: 0.25, ref: 'C2-78-TL',
            q: 'Tính tỉ lệ thành công chung của A trên 100 tác vụ đã chạy, đơn vị %.',
            ans: 41, unit: '%',
            sol: 'Số tác vụ thành công của A: $20 \\times 85\\% + 80 \\times 30\\% = 17 + 24 = 41$ trên $100$ tác vụ, tức $41\\%$.'
          },
          {
            k: 'b', type: 'num', pts: 0.25, ref: 'C3-67-TL',
            q: 'Tính tỉ lệ thành công của B khi chuẩn hóa theo cơ cấu mục tiêu 60% tác vụ dễ, 40% tác vụ khó, đơn vị %.',
            ans: 56, unit: '%',
            sol: 'Tỉ lệ chuẩn hóa của B: $0{,}60 \\times 80\\% + 0{,}40 \\times 20\\% = 48\\% + 8\\% = 56\\%$.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C3-66-TL, C2-67-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Thuật toán có tỉ lệ thành công cao hơn trên từng loại tác vụ cũng có tỉ lệ thành công chung cao hơn trong 100 tác vụ đã chạy.”',
            ans: false,
            shortAns: 'Sai (nghịch lý Simpson). A thắng B ở cả hai loại tác vụ (dễ: $85\\% > 80\\%$, khó: $30\\% > 20\\%$), nhưng tỉ lệ chung của A chỉ là $41\\%$, thấp hơn B ($70\\cdot 0{,}8 + 30\\cdot 0{,}2 = 62\\%$) do A chạy nhiều tác vụ khó hơn.',
            rubric: [
              'Chỉ ra A có tỉ lệ thành công cao hơn B ở cả tác vụ dễ ($85\\% > 80\\%$) lẫn khó ($30\\% > 20\\%$).',
              'Tính tỉ lệ chung của B là $62\\% > 41\\%$ của A (nghịch lý Simpson do khác cơ cấu độ khó) → nhận định Sai.'
            ]
          }
        ]
      }
    ]
  },

  /* ========================== ĐỀ MẪU 5 — MÃ 905 ========================== */
  {
    id: '905',
    num: 5,
    title: 'Đề mẫu 5',
    code: '905',
    duration: 120,
    note: 'Thời gian: 120 phút · Thang điểm: 10 · Giấy bút, không máy tính bỏ túi. Ô số tối đa 4 chữ số phần nguyên và 2 chữ số thập phân (không làm tròn).',
    mcqs: [
      {
        n: 1, ref: 'C1-27-TN',
        stem: 'Trong một bảng dữ liệu, mỗi hàng là một giao dịch mua hàng. Đơn vị quan sát là gì?',
        opts: ['Một nhân viên.', 'Một ngày.', 'Một người dùng duy nhất.', 'Một giao dịch.'],
        ans: 3,
        sol: 'Trong bảng dữ liệu gọn (tidy data), mỗi hàng ứng với một đơn vị quan sát — ở đây là một giao dịch mua hàng.'
      },
      {
        n: 2, ref: 'C2-92-TN',
        stem: 'Dữ liệu $X$ có độ lệch chuẩn mẫu 4. Đổi thang $Y = -3X + 11$. Độ lệch chuẩn mẫu của $Y$ bằng bao nhiêu?',
        opts: ['$36$', '$4$', '$12$', '$23$'],
        ans: 2,
        sol: 'Cộng hằng số không đổi độ phân tán; nhân với $-3$ làm độ lệch chuẩn nhân với $|-3|$: $s_Y = |-3|\\,s_X = 3 \\times 4 = 12$.'
      },
      {
        n: 3, ref: 'C3-44-TN',
        stem: 'Có 83 bản ghi: 27 thỏa A, 24 thỏa B, 10 thỏa cả hai. Lọc giữ bản ghi thỏa A và B. Còn bao nhiêu bản ghi?',
        opts: ['$73$', '$10$', '$51$', '$41$'],
        ans: 1,
        sol: 'Điều kiện “A và B” giữ đúng phần giao của hai tập hợp, gồm $10$ bản ghi thỏa cả hai.'
      },
      {
        n: 4, ref: 'C4-32-TN',
        stem: 'Đường OLS có hệ số chặn, với $\\bar x = 5$, $\\bar y = 31$, $b_1 = 1{,}3$. Tính $b_0$.',
        opts: ['$37{,}5$', '$6{,}2$', '$6{,}5$', '$24{,}5$'],
        ans: 3,
        sol: 'Đường hồi quy OLS có hệ số chặn luôn đi qua điểm $(\\bar x, \\bar y)$, nên $b_0 = \\bar y - b_1\\bar x = 31 - 1{,}3(5) = 31 - 6{,}5 = 24{,}5$.'
      },
      {
        n: 5, ref: 'C5-15-TN',
        stem: '$P(A) = 25{,}2\\%$, $P(B) = 28{,}2\\%$, $P(A \\cap B) = 6{,}2\\%$. Tính $P(A \\cup B)$.',
        opts: ['$53{,}4\\%$', '$47{,}2\\%$', '$6{,}2\\%$', '$52{,}8\\%$'],
        ans: 1,
        sol: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 25{,}2\\% + 28{,}2\\% - 6{,}2\\% = 47{,}2\\%$.'
      },
      {
        n: 6, ref: 'C5-54-TN',
        stem: 'Mỗi lần kiểm tra độc lập phát hiện được lỗi với xác suất $0{,}5$. Cần kiểm tra ít nhất bao nhiêu lần để xác suất phát hiện lỗi (ở ít nhất một lần) không nhỏ hơn $0{,}8$?',
        opts: ['$3$', '$2$', '$4$', '$5$'],
        ans: 0,
        sol: 'Cần $1 - 0{,}5^n \\ge 0{,}8 \\iff 0{,}5^n \\le 0{,}2$. Với $n=2$: $0{,}5^2 = 0{,}25 > 0{,}2$; với $n=3$: $0{,}5^3 = 0{,}125 \\le 0{,}2$. Vậy cần ít nhất $3$ lần.'
      },
      {
        n: 7, ref: 'C6-174-TN',
        stem: 'Chuỗi dài 3 dùng bảng ký hiệu gồm 7 chữ và 2 chữ số; cho phép lặp, không có ràng buộc đầu chuỗi. Có bao nhiêu chuỗi chứa ít nhất một chữ số?',
        opts: ['$3 \\cdot 2 \\cdot 7^2$', '$9^3$', '$9^3 - 7^3$', '$2^3$'],
        ans: 2,
        sol: 'Tổng có $7+2 = 9$ ký hiệu nên có $9^3$ chuỗi dài 3. Số chuỗi không chứa chữ số nào (chỉ gồm 7 chữ) là $7^3$. Vậy số chuỗi có ít nhất một chữ số là $9^3 - 7^3$.'
      },
      {
        n: 8, ref: 'C6-104-TN, C6-92-TN',
        stem: 'Lô 8 linh kiện có 5 linh kiện lỗi. Lấy ngẫu nhiên 3 linh kiện không hoàn lại; lô bị loại nếu mẫu có từ 2 linh kiện lỗi trở lên. Xác suất lô bị loại là bao nhiêu?',
        opts: ['$\\dfrac{15}{56}$', '$\\dfrac{2}{7}$', '$\\dfrac{5}{7}$', '$\\dfrac{55}{56}$'],
        ans: 2,
        sol: 'Theo phân phối siêu bội: $P(X \\ge 2) = \\dfrac{C_5^2 C_3^1 + C_5^3 C_3^0}{C_8^3} = \\dfrac{10 \\cdot 3 + 10 \\cdot 1}{56} = \\dfrac{40}{56} = \\dfrac{5}{7}$.'
      },
      {
        n: 9, ref: 'C7-53-TN',
        stem: '$\\operatorname{Var}(X) = 6$, $\\operatorname{Var}(Y) = 11$, $\\operatorname{Cov}(X, Y) = 1{,}4$. Tính $\\operatorname{Var}(X + Y)$.',
        opts: ['$14{,}2$', '$19{,}8$', '$17$', '$18{,}4$'],
        ans: 1,
        sol: '$\\operatorname{Var}(X + Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y) + 2\\operatorname{Cov}(X, Y) = 6 + 11 + 2(1{,}4) = 19{,}8$.'
      },
      {
        n: 10, ref: 'C7-85-TN',
        stem: '$I_1, \\dots, I_n$ độc lập $\\text{Bernoulli}(p = 0{,}36)$, $n = 80$. Tỉ lệ $\\hat p = \\dfrac{I_1 + \\cdots + I_n}{n}$ có phương sai bằng bao nhiêu?',
        opts: [
          '$80 \\cdot 0{,}36 \\cdot 0{,}64$',
          '$0{,}36 \\cdot 0{,}64$',
          '$\\sqrt{\\dfrac{0{,}36 \\cdot 0{,}64}{80}}$',
          '$\\dfrac{0{,}36 \\cdot 0{,}64}{80}$'
        ],
        ans: 3,
        sol: 'Đề hỏi **phương sai** (không lấy căn): $\\operatorname{Var}(\\hat p) = \\dfrac{p(1-p)}{n} = \\dfrac{0{,}36 \\cdot 0{,}64}{80}$.'
      },
      {
        n: 11, ref: 'C7-175-TN, C7-161-TN',
        stem: 'Thời gian xử lý một yêu cầu có trung bình 20 giây, độ lệch chuẩn 8 giây. Gọi $\\bar X$ là thời gian trung bình của 64 yêu cầu độc lập. Cho $\\Phi(1) = 0{,}84$, $\\Phi(2) = 0{,}98$. Theo định lý giới hạn trung tâm, $P(19 \\le \\bar X \\le 22)$ xấp xỉ bằng bao nhiêu?',
        opts: ['$0{,}98$', '$0{,}18$', '$0{,}82$', '$0{,}14$'],
        ans: 2,
        sol: '$\\text{SE}(\\bar X) = \\dfrac{8}{\\sqrt{64}} = 1$. Do đó $P(19 \\le \\bar X \\le 22) \\approx P(-1 \\le Z \\le 2) = \\Phi(2) - [1 - \\Phi(1)] = 0{,}98 - 0{,}16 = 0{,}82$.'
      },
      {
        n: 12, ref: 'C9-248-TN',
        stem: 'Đo cùng một cảm biến 31 lần mỗi ngày trong 55 ngày. Dữ liệu có tự tương quan mạnh. Một báo cáo áp dụng $\\text{SE} = s / \\sqrt{1705}$ vì số dòng lớn. Nhận xét nào đúng?',
        opts: [
          'CLT luôn đúng cho mọi dạng phụ thuộc.',
          'Cần mô hình hóa phụ thuộc hoặc phương pháp giữ cấu trúc thời gian trước khi dùng SE.',
          '$n$ lớn bảo đảm công thức độc lập.',
          'Mỗi dòng có thời điểm khác nhau nên độc lập.'
        ],
        ans: 1,
        sol: 'Công thức $s / \\sqrt{n}$ đòi hỏi các quan sát độc lập. Khi có tự tương quan dương mạnh, cỡ mẫu hiệu dụng nhỏ hơn nhiều so với 1705 nên công thức này đánh giá thấp sai số chuẩn nghiêm trọng; cần mô hình hóa phụ thuộc hoặc block bootstrap.'
      },
      {
        n: 13, ref: 'C9-148-TN',
        stem: 'Một quy trình khoảng có độ bao phủ chính xác $93{,}5\\%$. Áp dụng cho 480 mẫu. Kỳ vọng số khoảng chứa tham số thật là bao nhiêu?',
        opts: ['$448{,}8$', '$93{,}5$', '$31{,}2$', '$480$'],
        ans: 0,
        sol: 'Kỳ vọng số khoảng bao phủ $= 480 \\times 0{,}935 = 448{,}8$.'
      },
      {
        n: 14, ref: 'C9-38-TN, C9-221-TN',
        stem: 'Mỗi phép đo độc lập cho $Y = X + 3$ do thiết bị lệch chuẩn; $X$ có trung bình $\\mu$, độ lệch chuẩn 4. Dùng trung bình $\\bar Y$ của 100 phép đo để ước lượng $\\mu$. Sai số bình phương trung bình $E[(\\bar Y - \\mu)^2]$ bằng bao nhiêu?',
        opts: ['$9{,}16$', '$9$', '$0{,}16$', '$3{,}16$'],
        ans: 0,
        sol: '$\\text{Bias} = E(\\bar Y) - \\mu = 3$, $\\operatorname{Var}(\\bar Y) = \\dfrac{4^2}{100} = 0{,}16$. Vậy $\\text{MSE} = \\text{Bias}^2 + \\operatorname{Var}(\\bar Y) = 3^2 + 0{,}16 = 9{,}16$.'
      },
      {
        n: 15, ref: 'C10-16-TN',
        stem: 'Lấy một mẫu bootstrap cỡ $n = 14$ từ 14 vị trí bằng các lần rút độc lập có hoàn lại. Xác suất vị trí số 1 không xuất hiện lần nào bằng bao nhiêu?',
        opts: [
          '$1 - \\left(\\dfrac{13}{14}\\right)^{14}$',
          '$\\dfrac{13}{14}$',
          '$\\left(\\dfrac{13}{14}\\right)^{14}$',
          '$\\dfrac{1}{14}$'
        ],
        ans: 2,
        sol: 'Mỗi lượt rút tránh vị trí 1 với xác suất $\\dfrac{13}{14}$. Qua 14 lượt độc lập, xác suất không xuất hiện lần nào là $\\left(\\dfrac{13}{14}\\right)^{14}$.'
      },
      {
        n: 16, ref: 'C10-60-TN',
        stem: 'Mẫu nhị phân $n = 130$ có 37 số 1. Lấy lại $n$ lượt có hoàn lại từ mẫu. Kỳ vọng có điều kiện của tỉ lệ $\\hat p^*$ là bao nhiêu?',
        opts: ['$\\dfrac{1}{2}$', '$\\dfrac{93}{130}$', '$37$', '$\\dfrac{37}{130}$'],
        ans: 3,
        sol: 'Kỳ vọng có điều kiện của tỉ lệ bootstrap $\\hat p^*$ đúng bằng tỉ lệ trong mẫu gốc: $E(\\hat p^* \\mid \\text{mẫu}) = \\dfrac{37}{130}$.'
      },
      {
        n: 17, ref: 'C10-241-TN',
        stem: 'Trong mô phỏng $n = 30$, biết $H_0$ đúng; kiểm định chưa bác bỏ $H_0$. Phân loại kết quả.',
        opts: [
          'Không phải sai lầm loại I hay II trong tình huống đã cho.',
          'Không thể phân loại dù đã biết thực trạng và quyết định.',
          'Sai lầm loại II.',
          'Sai lầm loại I.'
        ],
        ans: 0,
        sol: '$H_0$ đúng và kiểm định chưa bác bỏ $H_0$ là quyết định **đúng**, không phải sai lầm loại I hay loại II.'
      },
      {
        n: 18, ref: 'C11-218-TN, C11-202-TN',
        stem: 'Kiểm định một phía phải $H_0 : \\mu = \\mu_0$ ở mức 5%, tổng thể chuẩn đã biết $\\sigma$. Với $n = 16$, lực kiểm định tại $\\mu_0 + 5$ bằng $0{,}5$. Cho $\\Phi(0{,}41) = 0{,}66$, $\\Phi(1{,}64) = 0{,}95$. Đổi cỡ mẫu thành $n = 25$, lực kiểm định tại $\\mu_0 + 5$ bằng bao nhiêu?',
        opts: ['$0{,}5$', '$0{,}68$', '$0{,}66$', '$0{,}34$'],
        ans: 2,
        sol: 'Với $n_1 = 16$, lực bằng $0{,}5$ khi ngưỡng bác bỏ trùng đúng $\\mu_0 + 5$, tức $1{,}64\\,\\dfrac{\\sigma}{4} = 5$. Với $n_2 = 25$, $\\text{SE}_{25} = \\dfrac{4}{5}\\text{SE}_{16}$ nên $z_{\\text{mới}} = 1{,}64\\!\\left(\\sqrt{\\dfrac{25}{16}} - 1\\right) = 1{,}64(0{,}25) = 0{,}41$. Vậy lực mới $= \\Phi(0{,}41) = 0{,}66$.'
      },
      {
        n: 19, ref: 'C12-36-TN',
        stem: 'Thử đường mới làm lưu lượng trên đường đối chứng giảm dù người ở đó không nhận can thiệp. Vấn đề ở đây là gì?',
        opts: [
          'Chắc chắn vi phạm việc lấy mẫu ngẫu nhiên.',
          'Can thiệp chưa được định nghĩa thành phiên bản rõ ràng.',
          'Chắc chắn hai nhóm có kích thước bằng nhau.',
          'Không ảnh hưởng giữa các đơn vị bị vi phạm.'
        ],
        ans: 3,
        sol: 'Can thiệp ở tuyến đường mới làm thay đổi kết quả (lưu lượng) trên tuyến đường đối chứng — đây là vi phạm giả định không ảnh hưởng giữa các đơn vị (no interference / SUTVA).'
      },
      {
        n: 20, ref: 'C12-22-TN',
        stem: 'Doanh nghiệp lớn dễ mua phần mềm quản lý và cũng có doanh thu cao hơn. Cách hiểu nào đúng?',
        opts: [
          'Kiểm định có $p < 0{,}05$ là đủ để chứng minh nhân quả.',
          'Chênh lệch quan sát chắc chắn hoàn toàn do can thiệp.',
          'Cỡ mẫu đủ lớn sẽ tự loại bỏ đường gây nhiễu này.',
          'Quy mô trước khi mua là một biến gây nhiễu.'
        ],
        ans: 3,
        sol: 'Quy mô doanh nghiệp (trước khi mua phần mềm) tác động đồng thời lên quyết định mua phần mềm lẫn doanh thu, nên là một biến gây nhiễu (confounder).'
      }
    ],
    essays: [
      {
        n: 1, pts: 2,
        title: 'Bảng phân phối còn thiếu',
        stem: 'Số lỗi $X$ trong một ca làm việc nhận các giá trị $0$; $1$; $2$; $3$. Biết $P(X = 0) = 0{,}1$, $P(X = 3) = 0{,}2$ và trung bình mỗi ca có $1{,}4$ lỗi.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.75, ref: 'C7-9-TL, C6-36-TL',
            q: 'Tính $P(X = 1)$.',
            ans: 0.6, unit: '',
            sol: 'Đặt $p_1 = P(X=1)$, $p_2 = P(X=2)$. Ta có hệ: $p_1 + p_2 = 1 - 0{,}1 - 0{,}2 = 0{,}7$ và $0(0{,}1) + 1p_1 + 2p_2 + 3(0{,}2) = 1{,}4 \\Rightarrow p_1 + 2p_2 = 0{,}8$. Trừ hai phương trình được $p_2 = 0{,}1$ và $p_1 = 0{,}6$.'
          },
          {
            k: 'b', type: 'num', pts: 0.75, ref: 'C7-17-TL, C7-26-TL',
            q: 'Tính phương sai của $X$.',
            ans: 0.84, unit: '',
            sol: '$E(X^2) = 0^2(0{,}1) + 1^2(0{,}6) + 2^2(0{,}1) + 3^2(0{,}2) = 0 + 0{,}6 + 0{,}4 + 1{,}8 = 2{,}8$. Vậy $\\operatorname{Var}(X) = 2{,}8 - 1{,}4^2 = 2{,}8 - 1{,}96 = 0{,}84$.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C7-70-TL, C7-50-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Tổng số lỗi của 5 ca độc lập có phương sai bằng $\\operatorname{Var}(5X)$.”',
            ans: false,
            shortAns: 'Sai. Tổng 5 ca độc lập $S = X_1 + \\cdots + X_5$ có $\\operatorname{Var}(S) = 5\\operatorname{Var}(X) = 4{,}2$, trong khi $\\operatorname{Var}(5X) = 5^2\\operatorname{Var}(X) = 25\\operatorname{Var}(X) = 21$ (gấp 5 lần).',
            rubric: [
              'Viết đúng phương sai tổng 5 ca độc lập: $\\operatorname{Var}(X_1+\\cdots+X_5) = 5\\operatorname{Var}(X)$ ($= 4{,}2$).',
              'So sánh với $\\operatorname{Var}(5X) = 25\\operatorname{Var}(X)$ ($= 21$) khác nhau (vì $\\operatorname{Var}(X) > 0$) → nhận định Sai.'
            ]
          }
        ]
      },
      {
        n: 2, pts: 2,
        title: 'Bootstrap trên mẫu nhỏ',
        stem: 'Thời gian chờ (phút) của bốn khách trong mẫu gốc là $17$; $17$; $37$; $37$. Mỗi mẫu bootstrap gồm bốn lượt rút độc lập, có hoàn lại từ bốn vị trí của mẫu gốc; $\\bar x^*$ là trung bình của mẫu bootstrap.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.75, ref: 'C10-37-TL, C10-3-TL',
            q: 'Tính xác suất $\\bar x^*$ lớn hơn 17 phút, đơn vị %.',
            ans: 93.75, unit: '%',
            sol: 'Mỗi lượt rút chọn giá trị 17 với xác suất $2/4 = 1/2$. Ta có $\\bar x^* > 17$ trừ khi cả 4 lượt đều rút ra 17, nên $P(\\bar x^* > 17) = 1 - \\left(\\dfrac{1}{2}\\right)^4 = 1 - \\dfrac{1}{16} = \\dfrac{15}{16} = 93{,}75\\%$.'
          },
          {
            k: 'b', type: 'num', pts: 0.75, ref: 'C10-67-TL, C9-47-TL',
            q: 'Tính độ lệch chuẩn của $\\bar x^*$ theo cách rút bootstrap (phút).',
            ans: 5, unit: 'phút',
            sol: 'Mỗi lượt rút $X_i^*$ nhận 17 hoặc 37 với xác suất $0{,}5$ như nhau, nên $E(X_i^*) = 27$ và $\\operatorname{Var}(X_i^*) = 0{,}5(17-27)^2 + 0{,}5(37-27)^2 = 100$ (chia $n = 4$). Vì 4 lượt rút độc lập: $\\operatorname{Var}(\\bar x^*) = \\dfrac{100}{4} = 25 \\Rightarrow \\text{SD}(\\bar x^*) = 5$ phút.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C10-14-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Xác suất một vị trí cho trước của mẫu gốc không được rút lần nào trong một mẫu bootstrap lớn hơn 25%.”',
            ans: true,
            shortAns: 'Đúng. Xác suất một vị trí xác định không được rút trong 4 lượt có hoàn lại là $\\left(\\dfrac{3}{4}\\right)^4 = \\dfrac{81}{256} \\approx 31{,}64\\% > 25\\%$.',
            rubric: [
              'Tính xác suất vị trí đó không xuất hiện sau 4 lượt rút có hoàn lại: $(3/4)^4 = 81/256 \\approx 31{,}64\\%$.',
              'So sánh $81/256 > 64/256 = 1/4 = 25\\%$ → nhận định Đúng.'
            ]
          }
        ]
      },
      {
        n: 3, pts: 1,
        title: 'Sửa một giá trị ghi nhầm',
        stem: 'Thời gian chờ (phút) đã sắp xếp: $3$; $4$; $14$; $15$; $16$; $18$; $19$; $20$. Sau kiểm tra, giá trị cuối được sửa từ 20 thành 56. Lấy $Q_1$, $Q_3$ là trung vị của nửa dưới và nửa trên.',
        parts: [
          {
            k: 'a', type: 'num', pts: 0.25, ref: 'C2-118-TL',
            q: 'Sau khi sửa, trung bình tăng bao nhiêu phút?',
            ans: 4.5, unit: 'phút',
            sol: 'Tổng tăng $56 - 20 = 36$ phút trên $8$ quan sát, nên trung bình tăng $\\dfrac{36}{8} = 4{,}5$ phút.'
          },
          {
            k: 'b', type: 'num', pts: 0.25, ref: 'C2-38-TL, C2-50-TL',
            q: 'Tính ngưỡng trên $Q_3 + 1{,}5 \\cdot \\text{IQR}$ (phút).',
            ans: 32.75, unit: 'phút',
            sol: 'Nửa dưới $(3, 4, 14, 15) \\Rightarrow Q_1 = \\dfrac{4+14}{2} = 9$. Nửa trên $(16, 18, 19, 56) \\Rightarrow Q_3 = \\dfrac{18+19}{2} = 18{,}5$. Suy ra $\\text{IQR} = 18{,}5 - 9 = 9{,}5$ và ngưỡng trên $= 18{,}5 + 1{,}5 \\times 9{,}5 = 32{,}75$ phút.'
          },
          {
            k: 'c', type: 'tf', pts: 0.5, ref: 'C2-116-TL, C2-40-TL',
            q: 'Nhận định sau đúng hay sai? Giải thích.',
            quote: '“Việc sửa giá trị cuối làm phương sai mẫu tăng nhưng $\\text{IQR}$ không đổi.”',
            ans: true,
            shortAns: 'Đúng. $Q_1 = 9$ và $Q_3 = 18{,}5$ chỉ phụ thuộc các vị trí giữa hai nửa (không đụng giá trị lớn nhất) nên $\\text{IQR} = 9{,}5$ không đổi; trong khi tăng giá trị lớn nhất từ $20$ lên $56$ kéo lệch rất xa trung bình nên phương sai mẫu tăng mạnh.',
            rubric: [
              'Giải thích $Q_1, Q_3$ (lấy từ vị trí 2, 3 và 6, 7) không bị ảnh hưởng khi tăng cực đại ở vị trí 8 từ 20 lên 56, nên $\\text{IQR}$ không đổi (tính kháng ngoại lai).',
              'Giải thích phương sai mẫu nhạy với giá trị lớn nhất bị đẩy xa hẳn khỏi trung bình nên tăng lên → nhận định Đúng.'
            ]
          }
        ]
      }
    ]
  }
];
