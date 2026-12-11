/* B: phân cực ngược, điện dung, đo C-V, đánh thủng */
CUES_SRC.push(
['b5_1','Chặng năm: phân cực ngược. Mình nối cực dương của pin vào phía n. Hệ không còn cân bằng, hai mức Fermi tách nhau một đoạn e nhân {V_R|vê R}, và điện áp rơi gần hết trên vùng nghèo, vì đó là chỗ điện trở cao nhất.'],
['b5_2','Hàng rào tổng thành {V_bi + V_R|vê bi cộng vê R}. Muốn cân bằng với hàng rào cao hơn thì phải lộ thêm ion, nên vùng nghèo [[rộng ra]]. Bạn thấy hai lớp ion bị kéo giãn ra hai phía.'],
['b5_3','Mọi công thức cũ vẫn đúng, chỉ thay {V_bi|vê bi} bằng {V_bi + V_R|vê bi cộng vê R}. Bề rộng {W|vê} tỉ lệ với căn của {V_bi + V_R|vê bi cộng vê R}, và điện trường cực đại cũng tăng theo.'],
['b5_4','Ví dụ: tiếp giáp vừa rồi, đặt ngược năm vôn. {W|vê} nhảy từ không phẩy chín năm lên [[hai phẩy tám ba micro mét]], gấp khoảng ba lần, đúng với căn của năm phẩy sáu ba chia không phẩy sáu ba.'],
['b5_5','Một ví dụ thiết kế: muốn điện trường cực đại bằng hai phẩy năm nhân mười mũ năm vôn trên xăng-ti-mét ở hai mươi lăm vôn ngược, với {N_a|en a} hai nhân mười mũ mười bảy, thì phải chọn {N_d|en đê} cỡ tám phẩy bốn nhân mười mũ mười lăm. Đúng như dự đoán, phía nhẹ pha tạp thấp hơn nhiều.'],

['b6_1','Chặng sáu: điện dung. Vùng nghèo có điện tích cố định ở hai bên và hai vùng trung hòa dẫn điện ở ngoài. Nó chính là một cái [[tụ điện]]: hai bản cách nhau một khe cách điện dày {W|vê}.'],
['b6_2','Tăng điện áp ngược thì khe này dày thêm, nên điện dung giảm. Điện dung trên đơn vị diện tích bằng ê-sờ chia {W|vê}, giảm theo căn bậc hai của {V_bi + V_R|vê bi cộng vê R}.'],
['b6_3','Số thật: tiếp giáp ở năm vôn ngược cho điện dung [[ba phẩy sáu sáu nano fara]] trên xăng-ti-mét vuông. Với diện tích mười mũ trừ bốn xăng-ti-mét vuông, điện dung toàn phần chỉ không phẩy ba sáu sáu pico fara. Nhỏ xíu.'],
['b6_4','Nhưng nhờ điện dung đổi theo điện áp, ta có thể dùng tiếp giáp như một [[tụ chỉnh được bằng điện áp]]. Mình sẽ quay lại chuyện này ở chặng cuối.'],

['b7_1','Chặng bảy: làm sao đo được pha tạp? Ta không đếm được từng nguyên tử, nhưng đo được điện dung. Xét tiếp giáp một phía, ví dụ p cộng n, bên p pha tạp rất nặng. Khi đó vùng nghèo nằm gần hết ở phía n.'],
['b7_2','Công thức lúc này rất gọn: một chia điện dung, rồi bình phương, bằng hai nhân {V_bi + V_R|vê bi cộng vê R} chia e ê-sờ {N_d|en đê}. Nghĩa là nó là một hàm [[bậc nhất]] của điện áp ngược.'],
['b7_3','Hình dung bằng một cái thước. Mỗi lần ta tăng một vôn ngược, đầu thước trượt thêm đúng một đoạn bằng nhau. Dù pha tạp cao hay thấp, thước vẫn trượt đều, chỉ khác là pha tạp càng thấp thì mỗi vôn thước trượt càng xa.'],
['b7_4','Cái thước này cho ta hai thông tin. Kéo ngược về phía âm, điểm khởi đầu của thước nằm ở trừ {V_bi|vê bi}. Còn tốc độ trượt, tức độ dốc, cho ta nồng độ pha tạp phía nhẹ.'],
['b7_5','Ví dụ đo được {V_bi|vê bi} bằng không phẩy bảy hai lăm vôn, độ dốc sáu phẩy mười lăm nhân mười mũ mười lăm. Suy ra {N_d|en đê} bằng [[một phẩy chín sáu nhân mười mũ mười lăm]]. Biết {N_d|en đê} và {V_bi|vê bi} rồi thì tính ngược ra phía nặng, {N_a|en a} cỡ một phẩy sáu bốn nhân mười mũ mười bảy.'],

['b8_1','Chặng tám: đánh thủng. Tăng điện áp ngược mãi thì điện trường trong vùng nghèo cũng tăng mãi. Đến một lúc dòng ngược bùng lên. Đó là đánh thủng, và nó xảy ra theo hai cách.'],
['b8_2','Cách thứ nhất là Zener, ở tiếp giáp pha tạp nặng, nơi vùng nghèo rất mỏng. Bức tường mỏng đến mức electron [[xuyên hầm]] qua, như bóng ma đi xuyên tường.'],
['b8_3','Cách thứ hai là thác lũ, ở pha tạp thấp hơn, vùng nghèo rộng. Một electron được điện trường tăng tốc đến lúc đủ năng lượng, đập vào nguyên tử và bật ra thêm một cặp electron lỗ trống mới. Hạt mới lại được tăng tốc, lại đập tiếp. Giống hệt một [[quả cầu tuyết]] lăn xuống dốc.'],
['b8_4','Điều kiện toán học là: trung bình mỗi hạt đi qua vùng nghèo tạo ra đúng một cặp mới. Lúc đó chuỗi phản ứng không bao giờ tắt, hệ số nhân tiến tới vô cực.'],
['b8_5','Từ đó người ta tính được điện áp đánh thủng {V_B|vê bê} bằng ê-sờ nhân {E_crit|e tới hạn} bình phương, chia hai e {N_B|en bê}. Pha tạp phía nhẹ càng thấp thì điện áp đánh thủng càng cao. Điốt chịu áp cao phải pha tạp nhẹ.'],
['b8_6','Ví dụ thiết kế: muốn {V_B|vê bê} khoảng một trăm vôn, phía nhẹ cần cỡ bốn nhân mười mũ mười lăm, với điện trường tới hạn khoảng ba phẩy bảy nhân mười mũ năm vôn trên xăng-ti-mét. Công thức ra khoảng một trăm mười vôn, khớp tốt.']
);
