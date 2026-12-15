/* Phần C — Điốt thật, tín hiệu nhỏ, tổng kết */
CUES_SRC.push(
['b9_1','Chặng tám. Đo một điốt silic thật thì ta không thấy đúng như lý thuyết. Có ba thứ làm nó lệch: sinh hạt tải trong vùng nghèo, tái hợp trong vùng nghèo, và phun mức cao. Cộng thêm điện trở nối tiếp, mình để dành cho chặng cuối.'],
['b9_2','Bắt đầu với phân cực ngược. Điện trường quét sạch hạt tải khỏi vùng nghèo, biến nó thành một [[hành lang trống]]. Trong hành lang có những cái bẫy ở giữa vùng cấm, liên tục [[đẻ ra từng cặp]] electron và lỗ trống.'],
['b9_3','Điện trường lập tức tách cặp và quét hai bạn về hai phía, tạo thêm dòng ngược. Dòng sinh này tỷ lệ với bề rộng vùng nghèo, mà bề rộng lại tăng theo căn bậc hai của điện áp ngược. Bạn xem hành lang nở ra: càng nhiều bẫy, càng nhiều cặp được đẻ.'],
['b9_4','Hệ quả là dòng ngược thật [[không bão hòa phẳng]], mà cứ nhích lên theo điện áp. Ví dụ ở năm vôn ngược, dòng sinh lớn hơn dòng bão hòa lý tưởng cỡ [[bảy nghìn lần]]. Lên hai mươi lăm vôn thì tăng thêm hơn gấp đôi.'],

['b10_1','Giờ sang phân cực thuận. Cả electron và lỗ trống đều bị phun vào hành lang. Một phần trong số chúng gặp nhau ngay giữa đường và tái hợp qua bẫy, trước khi kịp đi vào vùng trung hòa. Chỗ tái hợp mạnh nhất là chính giữa hành lang.'],
['b10_2','Nhìn nhé: electron và lỗ trống đi vào từ hai đầu, gặp nhau ở giữa, bùm, biến mất. Phần dòng bị mất này phải được nguồn cấp thêm. Cái giá là số mũ của nó chỉ có [[một nửa]]: dòng tái hợp tăng theo e mũ {V_a|vê a} chia hai {V_t|vê tê}.'],
['b10_3','Gộp hai cơ chế lại, người ta viết phương trình với hệ số lý tưởng [[n]], nằm giữa một và hai. Cứ n nhân sáu mươi mili vôn thì dòng tăng mười lần. n bằng một là khuếch tán thắng, n bằng hai là tái hợp thắng.'],
['b10_4','Với điốt ở ví dụ trước, hai dòng này bằng nhau ở khoảng [[không phẩy ba chín vôn]]. Dưới ngưỡng đó, tái hợp chiếm ưu thế, đường dốc thoải, nên điốt silic ở dòng rất nhỏ trông kém lý tưởng. Trên ngưỡng đó, khuếch tán lên ngôi.'],

['b11_1','Tiếp tục tăng điện áp nữa thì sao? Đàn kẻ lạ phun vào ngày càng đông, đến một lúc nó [[ngang bằng]] với dân bản địa. Lúc đó giả thiết phun mức thấp sụp đổ. Cả vùng trung hòa ngập trong kẻ lạ.'],
['b11_2','Để giữ trung hòa điện, electron dư và lỗ trống dư phải bằng nhau, và tích của chúng bị ràng buộc. Kết quả là số hạt dư chỉ tăng theo e mũ {V_a|vê a} chia hai {V_t|vê tê}. Đường dốc lại [[thoải xuống]] một lần nữa.'],
['b11_3','Điện áp mà phun mức cao bắt đầu, với pha tạp mười mũ mười sáu, tính ra khoảng không phẩy sáu chín lăm vôn. Con số này trùng đúng với {V_bi|vê bi} của tiếp giáp. Nghĩa là hàng rào gần như đã bị [[xóa sạch]].'],
['b11_4','Cộng thêm điện trở nối tiếp của bán dẫn và tiếp xúc nữa, ta có ba vùng của đặc tuyến thuận. Điện áp thấp là tái hợp, hệ số hai. Điện áp vừa là khuếch tán lý tưởng, hệ số một. Điện áp cao là phun mức cao cộng điện trở nối tiếp, dòng tăng chậm hơn lý tưởng.'],

['b12_1','Chặng cuối: dùng điốt trong mạch. Trong mạch khuếch đại, điốt chịu một điện áp một chiều làm điểm làm việc, cộng thêm một tín hiệu xoay chiều rất bé chồng lên. Ta muốn thay cả cái phi tuyến này bằng vài linh kiện tuyến tính đơn giản.'],
['b12_2','Hình ảnh: điện áp một chiều giữ độ cao của đập. Tín hiệu nhỏ làm đập rung lên xuống một chút. Dòng nước qua đập cũng rung theo. Tỷ số giữa rung của áp và rung của dòng chính là [[điện trở khuếch tán]], {r_d|rờ đê}.'],
['b12_3','Lấy đạo hàm phương trình điốt, ta được {r_d = V_t / I_DQ|rờ đê bằng vê tê chia i đê kiu}. Ở nhiệt độ phòng là hai mươi lăm phẩy chín mili vôn chia dòng phân cực. Với một mili ampe, {r_d|rờ đê} là hai mươi lăm phẩy chín ôm.'],
['b12_4','Bạn xem hai chiếc đập. Một cái chạy một mili ampe, một cái chạy một phần mười mili ampe, và cùng bị rung một lượng áp như nhau. Cái dòng nhỏ chỉ rung nhẹ, nghĩa là điện trở lớn gấp mười lần, hai trăm năm mươi chín ôm. Dòng phân cực càng lớn, {r_d|rờ đê} càng nhỏ.'],
['b12_5','Cẩn thận, đừng nhầm. Điện trở một chiều, áp chia dòng, ở điểm một mili ampe là sáu trăm tám mươi ôm, gấp khoảng hai mươi sáu lần {r_d|rờ đê}. Hai khái niệm này khác hẳn nhau. {r_d|rờ đê} là nghịch đảo độ dốc tại điểm làm việc.'],

['b13_1','Còn một hiệu ứng nữa. Khi điện áp thay đổi, số kẻ lạ tích trữ trong vùng trung hòa cũng phải thay đổi, tức là điện tích được nạp vào rồi xả ra. Việc nạp xả này hoạt động như một tụ điện, gọi là [[điện dung khuếch tán]] {C_d|xê đê}.'],
['b13_2','Hình dung vùng trung hòa là một cái bể chứa kẻ lạ. Hạ đập thì bể đầy lên, nâng đập thì bể vơi dần. Nhưng bể không đầy hay vơi tức thì, nó cần thời gian, và thời gian đó chính là thời gian sống của hạt tải.'],
['b13_3','Công thức là một phần hai {V_t|vê tê} nhân tổng của dòng nhân thời gian sống của hai loại hạt. Với dòng một mili ampe và thời gian sống năm phần mười micro giây, {C_d|xê đê} khoảng chín phẩy bảy nano fara. Rất lớn so với điện dung tiếp giáp.'],
['b13_4','Và nhìn tích {r_d|rờ đê} nhân {C_d|xê đê}: dòng tăng thì {r_d|rờ đê} giảm, {C_d|xê đê} tăng, bù trừ nhau, nên tích luôn bằng một nửa thời gian sống, tức hai trăm năm mươi nano giây. Tần số cắt cỡ [[sáu trăm bốn mươi ki-lô-héc]]. Thời gian sống càng ngắn, điốt càng nhanh.'],
['b13_5','Bây giờ ráp điốt thật. Điện dung tiếp giáp {C_j|xê giê} song song, là thứ chiếm ưu thế khi phân cực ngược. Rồi điện trở nối tiếp {r_s|rờ ét} nối tiếp ở ngoài. Ở một trăm mili ampe với {r_s|rờ ét} bằng hai ôm, điện áp ngoài đã là không phẩy chín chín tám vôn, và {r_d|rờ đê} chỉ còn không phẩy hai năm chín ôm, bé hơn {r_s|rờ ét} rất nhiều. Dòng lớn thì đừng bao giờ bỏ {r_s|rờ ét}.'],

['b14_1','Tổng kết nhé. Phân cực thuận hạ hàng rào xuống, hạt đa số được phun thành kẻ lạ ở bên kia. Ở mép, kẻ lạ nhiều gấp e mũ {V_a|vê a} chia {V_t|vê tê} lần, cứ sáu mươi mili vôn là mười lần.'],
['b14_2','Kẻ lạ giảm theo hàm mũ vì tái hợp, độ dốc ở mép sinh ra dòng, và ta có phương trình điốt: {I = I_s [e^(V_a/V_t) − 1]|i bằng i ét nhân e mũ vê a chia vê tê trừ một}. Nhiệt độ tăng thì {I_s|i ét} tăng, áp thuận giảm khoảng hai mili vôn mỗi độ.'],
['b14_3','Điốt thật thì ngược có dòng sinh, thuận có tái hợp, rồi phun mức cao và điện trở nối tiếp. Còn dùng trong mạch thì thay bằng {r_d|rờ đê}, {C_d|xê đê}, {C_j|xê giê} và {r_s|rờ ét}.'],
['b14_4','Và đây là thứ nối tiếp theo. Nếu mình ghép hai tiếp giáp p-n sát nhau, hai cái đập với một cái hồ nhỏ ở giữa, ta được [[transistor lưỡng cực]], nơi kẻ lạ phun vào hồ được dùng trực tiếp. Hẹn bạn ở bài sau.']
);
