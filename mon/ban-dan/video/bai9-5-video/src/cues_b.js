/* Phần B — Phân bố, dòng, phương trình điốt, nhiệt độ, điốt ngắn */
CUES_SRC.push(
['b4_1','Chặng bốn. Kẻ lạ đã có mặt ở mép, giờ chúng đi được bao xa? Mình cho cả đàn kẻ lạ xuất phát từ mép đập. Mỗi bạn đi một quãng ngẫu nhiên rồi gặp lỗ trống và biến mất trong một tia sáng.'],
['b4_2','Nhìn cả đàn, bạn thấy gì? Ở sát mép thì đông nghịt, càng đi xa càng thưa dần. Sự thưa đi này tuân theo đúng một quy luật: [[giảm theo hàm mũ]], với thước đo là độ dài khuếch tán {L_p|e-lờ pê}.'],
['b4_3','Toán học của nó rất gọn. Nghiệm tổng quát có hai số hạng, một cái tắt dần, một cái tăng vô hạn. Xa tiếp giáp thì hạt phải về mức cân bằng nên số hạng tăng bị loại. Ghép với điều kiện ở mép, còn lại đúng một hằng số.'],
['b4_4','Ví dụ: hệ số khuếch tán mười, thời gian sống năm phần mười micro giây thì {L_p|e-lờ pê} bằng hai mươi hai phẩy bốn micro mét. Đi được một {L_p|e-lờ pê} thì còn khoảng ba mươi bảy phần trăm. Đi ba {L_p|e-lờ pê}, tức sáu mươi bảy micro mét, thì chỉ còn năm phần trăm.'],
['b4_5','Để ý nhé: vùng có kẻ lạ dày cỡ vài chục micro mét, trong khi vùng nghèo chỉ cỡ một micro mét. Phần lớn câu chuyện diễn ra [[bên ngoài]] vùng nghèo, trong vùng trung hòa.'],

['b5_1','Chặng năm. Có phân bố rồi, dòng điện nằm ở đâu? Dòng khuếch tán tỷ lệ với [[độ dốc]] của đàn kẻ lạ ngay tại mép. Dốc càng gắt, mỗi giây càng nhiều bạn rời mép đi vào trong.'],
['b5_2','Bạn thấy hai trường hợp. Hạ đập thêm thì đàn kẻ lạ cao hơn, độ dốc gắt hơn, dòng lớn hơn. Đạo hàm hàm mũ ra đúng chính nó, nên dòng tỷ lệ với {e^(V_a/V_t) − 1|e mũ vê a chia vê tê trừ một}.'],
['b5_3','Cộng dòng lỗ trống ở bên n với dòng electron ở bên p, ta được phương trình điốt. {I = I_s [e^(V_a/V_t) − 1]|i bằng i ét nhân, trong ngoặc, e mũ vê a chia vê tê trừ một}. Đây là kết quả trung tâm của cả chương.'],
['b5_4','{I_s|i ét} là dòng bão hòa ngược, phụ thuộc vào vật liệu. Nó tỷ lệ với {n_i²|en i bình phương}, và nhỏ đi khi pha tạp nặng. Điốt pha tạp một phía nặng hơn thì dòng chủ yếu là hạt đa số của phía nặng phun sang phía nhẹ.'],
['b5_5','Một câu hỏi hay: dòng này chạy ở hai mép thì xa mép dòng ai gánh? Câu trả lời là kẻ lạ [[biến thành]] đa số nhờ tái hợp. Mình cho chúng chạy trong một ống thủy tinh. Mỗi khi một kẻ lạ biến mất, lập tức có một hạt đa số từ tiếp xúc kim loại bù vào. Tổng dòng ở mọi mặt cắt luôn bằng nhau.'],

['b6_1','Chặng sáu, đặc tuyến. Ta có một núm vặn điện áp. Phân cực thuận hơn không phẩy một vôn thì số trừ một có thể bỏ, dòng chỉ còn {I_s·e^(V_a/V_t)|i ét nhân e mũ vê a chia vê tê}, tăng mũ.'],
['b6_2','Số thật nhé. Điốt silic, hai bên pha tạp mười mũ mười sáu, diện tích mười mũ trừ bốn xăng-ti-mét vuông. Tính ra {I_s|i ét} cỡ bốn phẩy một sáu nhân mười mũ trừ mười lăm ampe. Nhỏ đến mức khó tin.'],
['b6_3','Đặt không phẩy sáu vôn, dòng ra khoảng bốn mươi tám micro ampe. Muốn dòng một mili ampe thì cần khoảng không phẩy sáu bảy chín vôn. Và muốn dòng tăng [[một trăm lần]], chỉ cần vặn núm thêm khoảng không phẩy một hai vôn.'],
['b6_4','Đó là lý do điện áp thuận của điốt silic gần như bị [[dính]] ở khoảng không phẩy sáu đến không phẩy bảy vôn với mọi dòng thông dụng. Dòng đổi cả trăm lần mà áp chỉ nhích mười hai phần trăm vôn.'],
['b6_5','Còn chiều ngược lại, điện áp ngược chỉ cần lớn hơn vài {V_t|vê tê} là dòng bão hòa ở mức trừ {I_s|i ét}, một giọt rỉ không đổi. Bạn thấy chiếc van này: thuận thì mở toang, ngược thì chỉ nhỏ giọt.'],

['b7_1','Chặng bảy, nhiệt độ. Dòng bão hòa tỷ lệ với {n_i²|en i bình phương}, mà {n_i|en i} tăng cực nhanh theo nhiệt độ. Với silic, cứ nóng thêm [[mười độ]], {I_s|i ét} tăng khoảng bốn đến năm lần.'],
['b7_2','Nhìn theo hình ảnh: nóng lên là nền rung mạnh hơn, nhiều electron đủ sức leo lên đập hơn. Cùng một độ cao đập mà nước tràn qua nhiều hơn hẳn.'],
['b7_3','Hệ quả thú vị: giữ dòng thuận không đổi thì điện áp thuận phải [[giảm]] khi nóng lên, cỡ trừ một phẩy bảy đến trừ hai mili vôn mỗi độ C. Vì nóng làm đập dễ vượt hơn, nên ta chỉ cần hạ đập ít đi mà dòng vẫn giữ nguyên.'],
['b7_4','Ví dụ: từ ba trăm lên ba trăm mười kenvin, điện áp tại một mili ampe tụt từ không phẩy sáu bảy chín xuống không phẩy sáu sáu ba vôn, tức khoảng mười sáu mili vôn trong mười độ. Đó là lý do người ta dùng điốt làm [[cảm biến nhiệt]].'],

['b8_1','Mọi thứ ở trên đúng khi vùng trung hòa dài hơn nhiều so với độ dài khuếch tán. Gọi là điốt dài. Kẻ lạ có đủ chỗ để chết dần theo hàm mũ.'],
['b8_2','Nhưng nếu vùng trung hòa quá [[ngắn]], ngắn hơn {L_p|e-lờ pê}, thì sao? Kẻ lạ chưa kịp tái hợp đã đâm vào tiếp xúc kim loại, và ở đó bị hút sạch ngay. Phân bố không còn là hàm mũ nữa mà thành [[đường dốc thẳng]].'],
['b8_3','Dốc thẳng từ đỉnh ở mép xuống không ở tiếp xúc, nghĩa là độ dốc gắt hơn nhiều. Công thức dòng vẫn như cũ, chỉ cần thay {L_p|e-lờ pê} bằng bề rộng vùng trung hòa {W_n|vê en}.'],
['b8_4','Ví dụ: {L_p|e-lờ pê} hai mươi hai phẩy bốn micro mét, {W_n|vê en} chỉ hai micro mét. Dòng lỗ trống tăng khoảng [[mười một lần]] so với điốt dài ở cùng điện áp. Điốt ngắn là loại điốt dòng lớn và nhanh.']
);
