/* Kịch bản bài 10 — phần B (Lực ảnh → So sánh Schottky/p-n). */
CUES_SRC.push(
['a5_1','Đến giờ mọi con số đều là hàng rào lý tưởng. Thực tế đo ra thì lệch. Có hai thủ phạm, và thủ phạm đầu tiên rất thú vị: [[lực ảnh]].'],
['a5_2','Một electron bay lại gần mặt kim loại. Kim loại dẫn điện, nên các electron bên trong tự sắp xếp sao cho trông như có một [[điện tích dương ảnh gương]] nằm đối xứng phía bên kia mặt kim loại. Viên bi và ảnh của nó cách nhau hai x, và chúng hút nhau.'],
['a5_3','Lực hút này kéo thế năng của electron xuống ở sát mặt kim loại. Cộng nó với cái dốc do điện trường trong vùng nghèo, ta được đường tổng: [[đỉnh hàng rào bị cắt thấp xuống]] và dịch lại gần mặt tiếp xúc. Độ hạ {Δφ|đen ta phi} tỉ lệ với căn bậc hai của điện trường.'],
['a5_4','Với điện trường mười mũ năm vôn trên xentimét, đỉnh hàng rào nằm cách mặt kim loại chỉ [[{1,75 nm|một phẩy bảy lăm nanomet}]], và bị hạ [[{35 mV|ba mươi lăm milivôn}]]. Nghe nhỏ, nhưng dòng điện phụ thuộc mũ vào hàng rào nên vẫn đổi nhiều lần.'],
['a5_5','Hệ quả đẹp: điện áp ngược càng lớn, điện trường càng mạnh, hàng rào càng thấp, nên [[dòng ngược cứ tăng nhẹ]] chứ không bão hòa phẳng lì. Điện trường tăng mười lần thì độ hạ chỉ tăng căn mười lần, khoảng một trăm mười một milivôn.'],

['a6_1','Thủ phạm thứ hai còn rắc rối hơn: [[trạng thái bề mặt]]. Mặt tiếp xúc thực ra không sạch sẽ. Có lớp oxit mỏng, có những nguyên tử lủng lẳng liên kết thừa, tạo thành vô số cái cốc nhỏ chực chờ bắt electron.'],
['a6_2','Các cốc này bắt electron rồi tích điện, và tự uốn vùng theo cách riêng. Nếu số cốc rất ít, hàng rào vẫn theo công thức lý tưởng: [[đổi kim loại là hàng rào đổi theo]].'],
['a6_3','Nhưng nếu số cốc rất nhiều, chúng nuốt hết mọi chênh lệch. Bạn thay vàng bằng nhôm, hay bằng bạch kim, đỉnh hàng rào gần như không nhúc nhích. Mức Fermi bị [[ghim cứng]] ở một vị trí do chính bề mặt quyết định, chứ không do kim loại.'],
['a6_4','Gali asenua là ví dụ điển hình: số cốc bề mặt khổng lồ, nên chọn kim loại gần như vô dụng. Đây là lý do làm tiếp xúc ohmic không thể chỉ chọn kim loại công thoát nhỏ. Cần một mẹo khác, mình sẽ kể ở phần sau.'],

['a7_1','Giờ tính dòng điện. Trong điốt Schottky, dòng do electron đa số, và cơ chế gọi là [[phát xạ nhiệt]]: electron nào đủ nóng, đủ năng lượng, thì vượt đỉnh hàng rào. Hình dung một đám bi trên nền đang rung lắc, bi nào bật đủ cao thì qua đồi.'],
['a7_2','Có hai dòng ngược chiều nhau. Dòng từ bán dẫn sang kim loại, và dòng từ kim loại sang bán dẫn. Ở cân bằng hai dòng bằng nhau nên tổng bằng không. Đặt điện áp thuận thì đồi phía bán dẫn hạ xuống, dòng từ bán dẫn sang [[tăng vọt]], còn dòng chiều kia không đổi.'],
['a7_3','Kết quả là phương trình điốt quen thuộc: dòng bằng {J_sT|J s T} nhân [[e mũ {eV_a|e vê a} trên {kT|ca tê}, trừ một]]. Trong đó dòng bão hòa {J_sT|J s T} bằng hằng số Richardson nhân T bình phương, nhân e mũ trừ {eφ_Bn|e phi B n} trên {kT|ca tê}. Dòng thuận tăng theo hàm mũ, dòng ngược tiến về trừ {J_sT|J s T}.'],
['a7_4','Điểm cốt lõi là hàng rào nằm ngay trong số mũ. Nâng hàng rào thêm chỉ [[một phần mười vôn]], dòng bão hòa nhỏ đi khoảng [[bốn mươi tám lần]]. Nhìn hai ngọn đồi cao thấp khác nhau này: cùng nhiệt độ, nhưng số bi qua đồi chênh nhau cả chục lần.'],
['a7_5','Ví dụ: hàng rào không phẩy tám vôn ở ba trăm kelvin, dòng bão hòa cỡ bốn nhân mười mũ trừ bảy ampe trên xentimét vuông, và cần khoảng [[{0,44 V|không phẩy bốn bốn vôn}]] để đạt mười ampe. Hạ hàng rào xuống không phẩy bảy, điện áp mở chỉ còn [[{0,34 V|không phẩy ba bốn vôn}]].'],
['a7_6','Nhiệt độ cũng có tiếng nói. Nóng lên thì nền rung mạnh hơn, nhiều bi đủ năng lượng hơn, dòng bão hòa tăng. Vậy điốt Schottky có hai núm vặn: [[chiều cao hàng rào]] và [[nhiệt độ]].'],

['a8_1','Giờ đặt điốt Schottky cạnh anh em họ, điốt p-n. Cả hai đều có đặc tuyến dạng mũ, nhưng cơ chế khác hẳn. Schottky chạy bằng [[hạt đa số]] vượt đồi nhờ nhiệt. P-n chạy bằng [[hạt thiểu số]] khuếch tán và tái hợp.'],
['a8_2','Hệ quả là dòng bão hòa của Schottky lớn hơn của p-n nhiều bậc. Ở cùng mật độ dòng mười ampe trên xentimét vuông, Schottky chỉ cần khoảng [[{0,312 V|không phẩy ba một hai vôn}]] để mở, còn p-n cần [[{0,682 V|không phẩy sáu tám hai vôn}]].'],
['a8_3','Để ý: dòng bão hòa lệch nhau tới sáu bậc độ lớn, nhưng điện áp mở chỉ lệch khoảng không phẩy ba bảy vôn. Vì quan hệ là logarit: nhân triệu lần dòng mà điện áp chỉ nhích một chút. Điều này giải thích vì sao Schottky luôn tiết kiệm hơn trong mạch chỉnh lưu.'],
['a8_4','Giờ đến thứ quan trọng hơn: tốc độ chuyển mạch. Điốt p-n khi bật sẽ bơm hạt thiểu số vào, chúng tích trữ lại như [[nước trong một cái xô]]. Muốn tắt điốt phải múc cạn xô ấy trước. Khoảng thời gian đó gọi là thời gian phục hồi ngược.'],
['a8_5','Điốt Schottky không có cái xô nào. Hạt chạy là hạt đa số có sẵn, không bơm thêm gì, nên đổi từ thuận sang ngược gần như tức thì: cỡ [[picô giây]], trong khi p-n cỡ [[nanô giây]], chậm hơn cả nghìn lần.'],
['a8_6','Vậy Schottky dùng ở đâu? Chỉnh lưu tốc độ cao, kẹp điện áp, chuyển mạch tần số vô tuyến. Còn khi cần dòng rò thật nhỏ thì p-n vẫn là lựa chọn.']
);
