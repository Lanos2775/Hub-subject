/* A: giới thiệu, cấu trúc, nguyên lý, cầu trượt nồng độ, hàm mũ, ngã ba dòng */
CUES_SRC.push(
['b0_1','Ở Buổi mười một, MOSFET điều khiển dòng bằng điện trường xuyên qua lớp oxit. Hôm nay mình gặp họ hàng lâu đời hơn của nó: [[transistor lưỡng cực]], viết tắt là B J T. Ý tưởng rất gọn: đặt hai tiếp giáp p n sát nhau, thật sát.'],
['b0_2','Hình dung một cái đập nước. Bên trái là hồ chứa đầy nước, đó là emitter. Ở giữa là một đoạn kênh rất ngắn, đó là cơ sở. Bên phải là một vực sâu, đó là collector. Điện áp giữa cơ sở và emitter chính là độ cao của cửa đập: nâng cửa lên một chút, nước tràn vào kênh rất mạnh.'],
['b0_3','Vì kênh quá ngắn nên gần như toàn bộ nước chảy tuột xuống vực, không kịp thấm vào đất. Lượng nước thấm đi rất nhỏ, đó chính là [[dòng cơ sở]]. Dòng lớn ở vực được điều khiển bởi cái cửa đập ở đầu kia. Đó là tác dụng transistor.'],

['b1_1','Cấu trúc thì có ba vùng pha tạp và hai tiếp giáp: emitter, cơ sở và collector. Có hai loại, npn và pnp, cùng nguyên lý. Mình sẽ phân tích loại npn, tức là hai vùng n kẹp một vùng p ở giữa.'],
['b1_2','Có ba điều kiện hình học. Một: cơ sở rất mỏng, mỏng hơn nhiều so với độ dài khuếch tán của electron. Hai: emitter pha tạp [[rất nặng]], như một đám đông chen chúc. Ba: cơ sở pha vừa phải, còn collector pha nhẹ hơn emitter.'],
['b1_3','Đừng tưởng hai vùng n giống nhau thì đổi chỗ được. Emitter và collector khác nhau rất nhiều về pha tạp và kích thước, nên BJT là linh kiện [[không đối xứng]]. Cắm ngược thì vẫn chạy, nhưng tệ hơn nhiều.'],

['b2_1','Phân cực bình thường cho npn gọi là chế độ thuận tích cực. Tiếp giáp cơ sở emitter phân cực thuận, hàng rào hạ thấp, nên electron từ emitter được [[phun]] qua vào cơ sở.'],
['b2_2','Electron vừa phun vào là hạt thiểu số trong vùng p, đông đúc dư ra ở sát emitter. Còn tiếp giáp cơ sở collector phân cực ngược, nên ở mép bên kia gần như không còn electron nào. Chênh lệch nồng độ giữa hai đầu rất lớn.'],
['b2_3','Chênh lệch đó kéo electron [[khuếch tán]] qua cơ sở, như người đông chen ra phía chỗ vắng. Tới mép vùng nghèo của collector, điện trường mạnh quét thẳng chúng sang collector, giống nước đổ xuống vực.'],
['b2_4','Nếu cơ sở đủ mỏng thì chặng đường ngắn, rất ít electron kịp gặp lỗ trống để tái hợp, gần như tất cả sang được collector. Cơ sở dài thì ngược lại: phần lớn chết giữa đường, và ta chẳng có transistor nào cả.'],
['b2_5','Điểm hay là hai tiếp giáp [[tương tác]] với nhau: nhờ cơ sở mỏng, nồng độ electron trong cơ sở bị chi phối bởi cả hai điện áp. Chính điều này làm cho điện áp ở tiếp giáp thứ nhất điều khiển được dòng ở tiếp giáp thứ hai.'],

['b3_1','Mình biến nồng độ electron trong cơ sở thành một cái cầu trượt. Đầu cao nằm phía emitter, độ cao bằng nồng độ electron vừa phun vào. Đầu thấp nằm phía collector, bằng không vì tiếp giáp ngược hút sạch. Electron là những viên bi lăn xuống.'],
['b3_2','Dòng khuếch tán tỉ lệ với [[độ dốc]] của cầu trượt. Điện áp cơ sở emitter nâng đầu cao lên theo hàm mũ: tăng sáu mươi mili vôn thì đầu cao tăng gấp mười lần, cầu trượt dốc gấp mười lần, bi lăn nhiều gấp mười lần.'],
['b3_3','Khi cơ sở mỏng, cầu trượt là một đường thẳng. Khi cơ sở dài hơn độ dài khuếch tán, nó võng xuống thành đường cong vì electron tái hợp giữa đường, và đoạn cuối thoải hẳn. Đoạn dốc ở cuối mới là dòng thật sự tới collector.'],
['b3_4','Kết quả cho dòng collector: {i_C = I_S·exp(v_BE/V_t)|i xê bằng i ét nhân mũ của vê bê ê chia vê tê}. Dòng bão hòa {I_S|i ét} tỉ lệ với diện tích tiếp giáp, và tỉ lệ nghịch với bề rộng cơ sở. Điện áp ở hai cực điều khiển dòng ở cực thứ ba.'],

['b4_1','Mình muốn bạn cảm nhận được sức mạnh của hàm mũ. Đây là một khối lập phương, thể tích của nó là dòng collector. Mỗi lần mình tăng điện áp cơ sở emitter thêm khoảng [[sáu mươi mili vôn]] ở nhiệt độ phòng, thể tích tăng gấp mười.'],
['b4_2','Chỉ vài lần nhích như vậy, từ một hạt cát thành một khối khổng lồ. Vì thế BJT cực kỳ nhạy: điện áp đổi vài chục mili vôn là dòng đổi cả chục lần. Đó cũng là lý do người ta phải phân cực nó rất cẩn thận.'],
['b4_3','Giờ nhìn dòng emitter. Tiếp giáp cơ sở emitter thuận không chỉ phun electron vào cơ sở, mà còn để lỗ trống từ cơ sở phun ngược vào emitter. Dòng emitter gồm hai phần: {i_E = i_E1 + i_E2|i e bằng i e một cộng i e hai}. Phần thứ hai không đi vào collector, nên ta muốn nó càng nhỏ càng tốt.'],

['b5_1','Mọi thành phần đều tỉ lệ với cùng một hàm mũ, nên tỉ số giữa chúng là hằng số. Dòng collector bằng {α|an-pha} nhân dòng emitter, với {α|an-pha} nhỏ hơn một chút xíu. Mình vẽ thành một ngã ba ống: ống emitter chia ra một ống lớn sang collector, và một ống rất nhỏ rò đi.'],
['b5_2','Ống rò đó là dòng cơ sở: lỗ trống phun ngược vào emitter, cộng với lỗ trống bổ sung cho phần electron tái hợp trong cơ sở. Nhờ thế ta có {i_C = β·i_B|i xê bằng bê-ta nhân i bê}, với {β|bê-ta} rất lớn, cỡ một trăm hoặc hơn.'],
['b5_3','Quan hệ giữa hai hệ số: {β = α/(1 − α)|bê-ta bằng an-pha chia một trừ an-pha}. Hãy để ý, {α|an-pha} chỉ cần là không phẩy chín chín thì {β|bê-ta} đã là chín mươi chín. Rò thêm một phần trăm nữa, {β|bê-ta} tụt xuống còn khoảng bốn chín. Bê-ta [[cực kỳ nhạy]] với phần rò.'],
);
