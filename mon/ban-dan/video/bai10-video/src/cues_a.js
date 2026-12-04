/* Kịch bản bài 10 — phần A (Mở đầu → Điện dung).
   Cú pháp: [[cụm tô vàng]] · {ký hiệu hiển thị|lời đọc} */
CUES_SRC.push(
['a0_1','Bạn có bao giờ thắc mắc: chân của con chip nào cũng phải nối ra dây kim loại, vậy tại sao chỗ nối đó không tự biến thành một cái điốt chặn dòng điện lại?'],
['a0_2','Lạ hơn nữa. Cùng là kim loại chạm vào bán dẫn, nhưng chạm kiểu này thì ra [[điốt Schottky]], bật tắt nhanh gấp cả nghìn lần điốt thường. Chạm kiểu kia thì thành [[một sợi dây dẫn tốt]], dòng đi hai chiều thoải mái.'],
['a0_3','Và nếu thay kim loại bằng một bán dẫn thứ hai, ta lại được thứ khác hẳn: một lớp mỏng giam electron thành một [[tấm phẳng]], thứ nằm trong con chip của radar, của vệ tinh và của trạm phát năm G.'],
['a0_4','Hôm nay mình sẽ đi hết hành trình đó, và mình không dùng đồ thị khô khan. Mình dựng cả một thế giới địa hình: chỗ nào cao là [[năng lượng cao]], electron là những viên bi, còn nhiệt độ là cái nền rung lên. Bạn nhìn được là hiểu được.'],
['a0_5','Chuyện chỉ xoay quanh một câu hỏi: electron muốn đi từ phòng này sang phòng kia thì phải leo qua [[một bậc thềm cao bao nhiêu]]? Bậc thấp, bậc cao, hay mỏng đến mức chui xuyên qua được, mỗi trường hợp là một linh kiện khác nhau.'],

['a1_1','Bước đầu tiên: so xem kim loại và bán dẫn, bên nào giữ electron chặt hơn. Để so cho công bằng ta cần một mốc chung. Mốc đó là [[mức chân không]], độ cao mà electron vừa thoát hẳn ra ngoài vật liệu. Cứ tưởng tượng nó là một tấm trần kính phía trên.'],
['a1_2','Bên trong kim loại là cả một biển electron, và mặt biển ấy chính là [[mức Fermi]]. Từ mặt biển leo lên trần kính cần một cú nhảy, gọi là [[công thoát]] {φ_m|phi m}. Kim loại nào công thoát lớn thì giữ electron càng chặt.'],
['a1_3','Nhìn các cột công thoát này. Nhôm khoảng bốn phẩy hai tám vôn, bạc cũng gần bằng. Vàng năm phẩy một. Bạch kim cao nhất, năm phẩy sáu lăm. Vậy vàng và bạch kim giữ electron rất chặt, còn nhôm thì thả lỏng.'],
['a1_4','Bán dẫn loại n thì có một cái sàn dẫn điện, gọi là đáy vùng dẫn. Từ sàn này lên trần kính là [[ái lực điện tử]] {χ|khi}, một con số riêng của từng chất: silic bốn phẩy không một, gali asenua bốn phẩy không bảy.'],
['a1_5','Mặt biển Fermi của bán dẫn loại n nằm thấp hơn sàn dẫn một đoạn {φ_n|phi n}, vì nó chỉ có ít electron do nguyên tử pha tạp nhả ra. Cộng lại, công thoát của bán dẫn bằng {χ + φ_n|khi cộng phi n}. Nhớ giùm mình ba cái cột này, sắp dùng đến rồi.'],

['a2_1','Giờ cho hai vật liệu chạm nhau, giả sử công thoát của kim loại [[lớn hơn]] công thoát của bán dẫn. Nghĩa là mặt biển Fermi bên bán dẫn cao hơn mặt biển bên kim loại. Hai mặt nước ở hai độ cao khác nhau mà đã nối thông nhau, chuyện gì xảy ra?'],
['a2_2','Nước chảy từ chỗ cao sang chỗ thấp, electron cũng vậy. Electron từ bán dẫn tràn sang kim loại cho đến khi hai mặt biển bằng nhau. Ở cân bằng nhiệt, [[mức Fermi là một đường phẳng]] xuyên suốt cả hệ.'],
['a2_3','Nhưng electron đi rồi thì để lại gì? Những ion donor mang điện dương, bị đóng đinh vào tinh thể, không chạy đi đâu được. Một vùng đầy ion dương hình thành sát mặt tiếp xúc, gọi là [[vùng nghèo]], bề rộng W. Trên mặt kim loại thì có một lớp điện tích âm rất mỏng.'],
['a2_4','Điện tích dương cố định kéo electron xuống, làm nền đất bên bán dẫn [[cong vênh lên]] khi tiến sát kim loại. Cái dốc ấy chính là [[hàng rào Schottky]]. Viên bi muốn sang kim loại thì lăn xuống rất dễ, muốn quay lại thì phải leo.'],
['a2_5','Có hai bậc thềm khác nhau. Nhìn từ phía kim loại, bậc cao {φ_B0|hàng rào lý tưởng} bằng công thoát kim loại trừ ái lực điện tử. Nhìn từ phía bán dẫn, bậc thấp hơn, gọi là [[thế tiếp xúc]] {V_bi|vê bi}, bằng {φ_B0|hàng rào lý tưởng} trừ {φ_n|phi n}. Con số đầu không phụ thuộc pha tạp, con số sau thì có.'],
['a2_6','Làm thử với vàng trên silic pha tạp mười mũ mười sáu. Vàng năm phẩy một, silic bốn phẩy không một, nên hàng rào là [[{1,09 V|một phẩy không chín vôn}]]. Khoảng cách {φ_n|phi n} là {0,206 V|không phẩy hai không sáu vôn}. Trừ ra, thế tiếp xúc là [[{0,884 V|không phẩy tám tám bốn vôn}]].'],
['a2_7','Thay vàng bằng nhôm thì sao? Hàng rào tụt còn [[{0,27 V|không phẩy hai bảy vôn}]]. Thấp tè. Đó là lý do muốn làm điốt Schottky tử tế, người ta chọn kim loại có công thoát lớn.'],

['a3_1','Bây giờ ta đặt một điện áp lên tiếp xúc. Câu hỏi: bậc thềm nào thay đổi? Hãy nhớ, có hai bậc, và chỉ [[một trong hai]] biết nghe lời điện áp.'],
['a3_2','Nối cực dương vào bán dẫn, gọi là [[phân cực ngược]]. Cả nền đất bên bán dẫn bị hạ xuống một đoạn {V_R|điện áp ngược}, nên so với nền thì đồi cao thêm. Hàng rào nhìn từ bán dẫn thành {V_bi + V_R|thế tiếp xúc cộng điện áp ngược}, vùng nghèo rộng ra, electron càng khó sang kim loại. Còn bậc nhìn từ kim loại thì đứng yên.'],
['a3_3','Nối cực dương vào kim loại, gọi là [[phân cực thuận]], thì nền đất bán dẫn được nhấc lên. Hàng rào còn {V_bi − V_a|thế tiếp xúc trừ điện áp thuận}. Rất nhiều electron đủ sức vượt qua, dòng điện chảy từ kim loại sang bán dẫn, và nó tăng theo [[hàm mũ]] với điện áp.'],
['a3_4','Ghi nhớ điều này để tránh một lỗi rất hay gặp: bậc thềm phía kim loại [[không đổi]] theo điện áp. Chỉ bậc phía bán dẫn bị kéo lên hạ xuống. Chính sự bất đối xứng đó làm nên tính chỉnh lưu.'],

['a4_1','Giờ tính xem vùng nghèo rộng bao nhiêu. Trong vùng nghèo chỉ có những ion donor dương đứng yên, đều đặn như hàng cọc. Mỗi cọc dương là điểm xuất phát của một đường sức điện, và càng đi sâu vào vùng nghèo thì [[đường sức càng cộng dồn]].'],
['a4_2','Kết quả: điện trường lớn nhất ngay mặt tiếp xúc, rồi giảm đều về không ở mép vùng nghèo. Bề rộng W tỉ lệ với căn bậc hai của {V_bi + V_R|thế tiếp xúc cộng điện áp ngược}, chia cho nồng độ pha tạp. [[Pha tạp càng nhiều, cọc càng dày, vùng nghèo càng mỏng]].'],
['a4_3','Với vàng trên silic: chưa đặt điện áp, W chỉ khoảng [[{0,338 μm|không phẩy ba ba tám micromet}]]. Ngược năm vôn thì W vọt lên {0,873 μm|không phẩy tám bảy ba micromet}, gấp hai phẩy sáu lần. Điện trường cực đại cũng từ năm vạn lên hơn một trăm ba mươi nghìn vôn trên xentimét.'],
['a4_4','Vùng nghèo còn là một [[cái tụ điện]]. Hai bản tụ là mặt kim loại và rìa vùng nghèo, ở giữa là lớp cách điện do chính vùng nghèo tạo ra. Khe càng rộng điện dung càng nhỏ: C bằng {ε|ép xi lon} chia W. Vì vậy ngược năm vôn thì điện dung chỉ còn khoảng [[ba mươi chín phần trăm]].'],
['a4_5','Đây là mẹo đo thực nghiệm. Đo điện dung ở nhiều điện áp ngược, người ta lần ra thế tiếp xúc và nồng độ pha tạp mà không cần biết trước. Còn về mặt hình ảnh, thế tiếp xúc chính là điện áp thuận [[vừa đủ làm phẳng nền đất]], xóa sạch vùng nghèo. Bạn thấy nền đang phẳng dần chưa?'],
['a4_6','Mẫu pha tạp dày thì vùng nghèo mỏng và điện dung lớn, mẫu pha tạp thưa thì ngược lại. Đó là dấu vân tay để đọc ra nồng độ pha tạp từ điện dung.']
);
