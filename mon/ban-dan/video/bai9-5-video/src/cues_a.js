/* Kịch bản Buổi 9.5 — phần A (Mở đầu → Điều kiện biên). [[tô vàng]] · {hiển thị|lời đọc} */
CUES_SRC.push(
['b0_1','Bạn thử nhìn cái điốt nằm trong bộ sạc điện thoại của bạn. Nó chỉ có hai chân thôi, vậy mà cho dòng đi một chiều rất thoải mái, còn chiều ngược lại thì gần như chặn đứng.'],
['b0_2','Điều kỳ lạ hơn là đồ thị dòng theo điện áp của nó không phải đường thẳng như điện trở. Nó là [[hàm mũ]]. Tăng điện áp thêm một chút xíu, dòng nhảy lên cả trăm lần.'],
['b0_3','Hôm nay mình sẽ giải thích tại sao, từ gốc vật lý. Hình dung hàng rào thế của tiếp giáp p-n là một [[con đập]] giữ nước hai bên. Phân cực thuận là hạ đập xuống, phân cực ngược là nâng đập lên.'],
['b0_4','Nước tràn qua đập sang bờ bên kia trở thành [[nước lạ]], mình gọi là hạt thiểu số. Nước lạ ấy thấm dần vào đất rồi biến mất, đó là tái hợp. Toàn bộ dòng điện của điốt chính là câu chuyện của những giọt nước lạ này.'],
['b0_5','Mình đi theo từng chặng. Hạt tải đi đâu khi cắm điện. Có bao nhiêu hạt lạ ở mép đập. Chúng đi được bao xa. Rồi công thức điốt, điốt thật lệch lý tưởng ra sao, và cuối cùng là mô hình tín hiệu nhỏ để dùng trong mạch. Không đồ thị khô khan, bạn chỉ cần nhìn thôi.'],

['b1_1','Chặng một. Cùng một tiếp giáp p-n, ta xét ba trạng thái. Đầu tiên là cân bằng, chưa cắm điện. Bên n đầy electron, bên p đầy lỗ trống, và ở giữa là hàng rào thế cao [[{V_bi|vê bi}]].'],
['b1_2','Ở cân bằng, hạt đa số vẫn thỉnh thoảng thử leo lên đập, một vài bạn đủ năng lượng thì vượt qua. Nhưng ở phía bên kia cũng có dòng trôi chạy ngược lại, hai dòng bằng nhau và triệt tiêu. Tổng dòng bằng [[không]].'],
['b1_3','Giờ nối pin theo chiều ngược. Hàng rào bị nâng lên thành {V_bi + V_R|vê bi cộng vê R}. Vùng nghèo rộng ra, điện trường mạnh lên, và gần như không con electron nào leo nổi. Chỉ còn vài giọt rỉ nhỏ xíu. Đó là [[dòng ngược]].'],
['b1_4','Còn nối pin theo chiều thuận thì hạ đập xuống thành {V_bi − V_a|vê bi trừ vê a}. Vùng nghèo hẹp lại, điện trường yếu đi, và hạt đa số tràn sang bên kia ào ào. Dòng lớn, và tăng theo hàm mũ.'],
['b1_5','Có một ý bạn nhớ giùm mình. Phân cực thuận [[không tạo thêm hạt tải]]. Nó chỉ hạ hàng rào xuống để những electron có sẵn đi sang phía bên kia dễ hơn rất nhiều. Dòng của điốt là dòng khuếch tán của hạt thiểu số được phun vào.'],

['b2_1','Chặng hai. Mình theo chân một electron vừa tràn qua đập sang phía p. Ở bên n nó là đa số, nhưng sang tới đây, giữa một biển lỗ trống, nó trở thành [[kẻ lạ]], tức hạt thiểu số.'],
['b2_2','Kẻ lạ không đứng yên. Nó khuếch tán ra xa, va chạm lung tung, và sớm hay muộn sẽ gặp một lỗ trống rồi tái hợp, cả hai biến mất. Quãng đường trung bình đi được trước khi biến mất gọi là [[độ dài khuếch tán]].'],
['b2_3','Để ra công thức gọn, người ta đặt vài giả thiết cho điốt lý tưởng. Tiếp giáp đột biến, bên ngoài vùng nghèo là trung hòa điện, và quan trọng nhất là [[phun mức thấp]]: kẻ lạ rất ít so với dân bản địa.'],
['b2_4','Bạn nhìn nhé, bên p có hàng nghìn lỗ trống xám, còn kẻ lạ chỉ lác đác vài chấm. Dù mình nói ít, thực ra nó vẫn nhiều hơn mức cân bằng hàng chục bậc độ lớn, chỉ là so với đa số thì nó vẫn bé. Cũng giả thiết thêm là trong vùng nghèo không có sinh hay tái hợp.'],

['b3_1','Chặng ba. Ngay sát mép vùng nghèo, có bao nhiêu kẻ lạ? Ở cân bằng, con số là {n_p0 = n_i² / N_a|en p không bằng en i bình chia en a}, cực nhỏ. Hàng rào thế giữ nồng độ hai bên chênh nhau theo hàm mũ trừ {V_bi|vê bi} chia {V_t|vê tê}.'],
['b3_2','Khi phân cực thuận, hàng rào chỉ còn {V_bi − V_a|vê bi trừ vê a}. Thay vào là ra ngay: kẻ lạ ở mép bằng giá trị cân bằng nhân với [[e mũ {V_a/V_t|vê a chia vê tê}]].'],
['b3_3','Hàm mũ này đáng sợ lắm. Ở nhiệt độ phòng, cứ tăng khoảng [[sáu mươi mili vôn]] là số kẻ lạ tăng mười lần. Bạn xem, mình bước ba nấc, mỗi nấc sáu mươi mili vôn: một, mười, rồi một trăm.'],
['b3_4','Ví dụ thật nhé. Silic ở ba trăm kenvin, pha tạp mười mũ mười sáu. Lỗ trống thiểu số cân bằng chỉ khoảng hai vạn hai nghìn rưỡi mỗi xăng-ti-mét khối. Đặt không phẩy sáu vôn, nó vọt lên cỡ [[hai trăm sáu mươi nghìn tỷ]]. Tăng hơn mười bậc độ lớn, và vẫn mới chỉ hai phẩy sáu phần trăm dân bản địa, nên phun mức thấp vẫn đúng.'],
['b3_5','Còn phân cực ngược thì sao? Hạt thiểu số ở mép bị hút sạch, nồng độ tụt về gần [[không]] khi điện áp ngược lớn hơn vài lần {V_t|vê tê}.']
);
