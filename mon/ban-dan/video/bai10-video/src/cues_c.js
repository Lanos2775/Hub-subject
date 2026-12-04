/* Kịch bản bài 10 — phần C (Ohmic → Dị tiếp giáp → 2-DEG → HEMT → Tổng kết). */
CUES_SRC.push(
['a9_1','Giờ lật ngược câu chuyện. Ta không còn muốn hàng rào nữa. Chân chip cần một chỗ nối điện trở thật nhỏ, dòng đi hai chiều, đặc tuyến gần như đường thẳng. Đó là [[tiếp xúc ohmic]].'],
['a9_2','Cách đơn giản nhất: đảo dấu. Với bán dẫn loại n, chọn kim loại có công thoát [[nhỏ hơn]] bán dẫn. Lần này electron chảy từ kim loại sang bán dẫn, dồn lại thành một hồ chứa sát mặt tiếp xúc, gọi là [[lớp tích lũy]]. Không còn vùng nghèo, không còn đồi, electron qua lại tự do.'],
['a9_3','Với bán dẫn loại p thì ngược lại: kim loại công thoát lớn hơn mới ra ohmic, vì lỗ trống dồn lại thành lớp tích lũy. Nhớ quy tắc: loại n mà công thoát kim loại lớn hơn là Schottky, nhỏ hơn là ohmic; [[loại p thì đảo ngược]].'],
['a9_4','Nhưng nhớ chuyện ghim mức Fermi không? Thực tế bề mặt cứ dựng lên một cái đồi dù bạn chọn kim loại nào. Vậy làm sao? Mẹo: không làm đồi thấp, mà làm đồi [[thật mỏng]].'],
['a9_5','Pha tạp cực nặng lớp bề mặt. Bề rộng vùng nghèo tỉ lệ nghịch với căn bậc hai nồng độ pha tạp. Pha mười mũ mười bảy thì vùng nghèo dày khoảng [[một trăm nanomet]]. Pha mười mũ mười chín thì chỉ còn [[mười nanomet]], mỏng hơn mười lần.'],
['a9_6','Khi bức tường mỏng đến thế, electron không cần leo nữa. Nó [[xuyên hầm lượng tử]], như bóng ma đi xuyên qua tường. Đỉnh đồi vẫn cao y nguyên, nhưng vô nghĩa với electron.'],
['a9_7','Hiệu quả khủng khiếp: số mũ trong điện trở tiếp xúc giảm từ hai trăm ba mươi tám xuống còn hai mươi bốn, nên điện trở tiếp xúc rơi theo hàm mũ, cỡ [[hàng triệu lần]]. Đó là cách mọi con chip thật được nối ra ngoài.'],

['a10_1','Phần cuối: thay kim loại bằng một bán dẫn thứ hai, khác vật liệu, gọi là [[dị tiếp giáp]]. Ghép hai bán dẫn cùng loại, như n với N, gọi là đẳng loại. Khác loại, như n với P, gọi là dị loại. Chữ thường cho vùng cấm hẹp, chữ hoa cho vùng cấm rộng.'],
['a10_2','Giờ mỗi vật liệu không chỉ có sàn mà còn có trần: sàn dẫn điện ở trên, đỉnh vùng hóa trị ở dưới, và ở giữa là [[vùng cấm]], một căn phòng trống không electron nào được ở. Mỗi vật liệu là một tòa nhà với căn phòng trống cao thấp khác nhau.'],
['a10_3','Quy tắc Anderson rất đơn giản: xếp các tòa nhà theo trần kính chung, tức mức chân không. Sàn dẫn của mỗi tòa cách trần đúng bằng ái lực điện tử. Chênh ái lực cho ta bậc thang {ΔE_c|đen ta E c} ở vùng dẫn. Phần còn lại của chênh vùng cấm rơi vào vùng hóa trị.'],
['a10_4','Ví dụ gecmani và gali asenua. Chênh ái lực chỉ không phẩy không sáu, nên bậc ở vùng dẫn bé tí. Chênh vùng cấm là không phẩy bảy sáu, nên gần như toàn bộ, [[{0,70 eV|không phẩy bảy electronvôn}]], tức chín mươi hai phần trăm, dồn vào bậc vùng hóa trị.'],
['a10_5','Tùy cách xếp, có ba kiểu. [[Bao trùm]]: phòng trống hẹp nằm gọn trong phòng trống rộng. [[So le]]: hai phòng trống chồng lên nhau một phần. Và [[vùng cấm gãy]]: hai phòng trống tách hẳn nhau.'],
['a10_6','Với nhôm asenua so với gali asenua: bậc vùng dẫn không phẩy năm bảy, bậc vùng hóa trị không phẩy một bảy. Nhớ là số liệu thực nghiệm có thể lệch đôi chút, vì ái lực điện tử trong bảng là giá trị lý tưởng.'],

['a11_1','Ghép gecmani loại n với gali asenua loại P ở cân bằng. Quy luật cũ vẫn đúng: [[mức Fermi phẳng]] xuyên suốt. Electron khuếch tán từ n sang P, lỗ trống đi ngược lại, dựng nên vùng nghèo hai phía và uốn cong cả hai bên.'],
['a11_2','Nhưng chỗ mặt phân cách có thêm một chi tiết hay: các bậc thang gián đoạn. Bậc dẫn tạo ra một cái [[mỏm nhô lên]] và một cái [[khe lõm xuống]] ngay mặt phân cách. Đó là đặc sản của dị tiếp giáp.'],
['a11_3','Vì mỗi vật liệu có hằng số điện môi riêng, điện trường bị gãy khúc ở mặt phân cách. Đại lượng liên tục là điện dịch, bằng {ε|ép xi lon} nhân E. Phía {ε|ép xi lon} nhỏ có điện trường mạnh hơn, và chịu phần thế lớn hơn.'],
['a11_4','Trung hòa điện vẫn là luật: {N_d x_n = N_a x_P|nồng độ donor nhân bề rộng phía n bằng nồng độ acceptor nhân bề rộng phía P}. Đừng nhân thêm {ε|ép xi lon} vào hai vế, sẽ sai. Với hai phía đều pha mười mũ mười sáu, vùng nghèo mỗi phía [[{0,284 μm|không phẩy hai tám bốn micromet}]]; phía gali asenua có {ε|ép xi lon} nhỏ nên nhận thế không phẩy năm năm sáu vôn, phía gecmani nhận không phẩy bốn năm lăm.'],
['a11_5','Giờ đến loại đẳng loại: N-AlGaAs nối với n-GaAs. N-AlGaAs có mức Fermi cao hơn nên electron tràn sang gali asenua. Ở mặt phân cách, sàn của gali asenua bị uốn cong xuống [[thấp hơn cả mức Fermi]].'],
['a11_6','Kết quả: một [[khe hình tam giác]], một cái phễu thế năng, và electron dồn hết vào đó. Nhớ cái khe này, vì cả phần sau xoay quanh nó.'],
['a11_7','Còn dòng điện qua dị tiếp giáp thì sao? Cũng là phát xạ nhiệt electron vượt các bậc hàng rào, vẫn chỉnh lưu. Điểm hay là ta [[thiết kế được chiều cao hàng rào]] bằng cách chọn vật liệu.'],

['a12_1','Cái khe tam giác ấy hẹp cỡ vài chục nanomet. Ở kích thước đó vật lý lượng tử lên tiếng. Electron trong khe như sóng bị nhốt trong hộp: chỉ có vài mức năng lượng rời rạc được phép, gọi là {E_0|E không} và {E_1|E một}.'],
['a12_2','Chiều thẳng đứng bị nhốt chặt thành các tầng. Nhưng trong mặt phẳng song song với mặt phân cách, electron [[hoàn toàn tự do]], trượt đi như quả bóng trên bàn khúc côn cầu. Đó là [[khí điện tử hai chiều]], gọi tắt 2-DEG.'],
['a12_3','Với gali asenua, điện trường mười mũ năm vôn trên xentimét: tầng thấp nhất khoảng [[{89 meV|tám mươi chín milivôn}]], tầng kế tiếp khoảng {157 meV|một trăm năm mươi bảy milivôn}. Điện trường mạnh hơn thì khe hẹp hơn, các tầng dâng cao theo lũy thừa hai phần ba.'],
['a12_4','Hai tầng cách nhau sáu mươi tám milivôn, lớn hơn năng lượng nhiệt {kT|ca tê} là hai mươi sáu milivôn ở nhiệt độ phòng. Nên electron [[chủ yếu chui hết vào tầng thấp nhất]].'],

['a13_1','Tất cả ghép lại thành [[transistor HEMT]]. Từ trên xuống: ba điện cực Source, Gate, Drain. Dưới là lớp N-AlGaAs chứa nguyên tử donor, gọi là lớp cung cấp. Dưới cùng là lớp gali asenua sạch, không pha tạp, gọi là lớp dẫn.'],
['a13_2','Electron từ donor ở lớp trên rơi xuống khe tam giác ở lớp dưới và tụ lại thành kênh 2-DEG. Điểm thiên tài: [[electron đã rời khỏi chỗ có ion donor]]. Kênh nằm trong lớp sạch nên electron chạy mà không va vào cọc ion nào.'],
['a13_3','So sánh nhé. Trong khối bán dẫn pha tạp, electron chạy qua rừng ion donor, va chạm liên tục, mất tốc độ. Trong kênh 2-DEG đường sạch bóng, nên [[độ linh động rất cao]], ít nhiễu.'],
['a13_4','Cổng điều khiển kênh như một cái van. Cổng và kênh tạo thành một tụ phẳng: càng đặt điện áp cổng âm, kênh càng cạn; đến điện áp ngưỡng thì [[kênh tắt hẳn]], dòng giữa Source và Drain bằng không.'],
['a13_5','Đó là lý do HEMT có mặt trong radar, vệ tinh, và mạng năm G, sáu G: nó [[nhanh, ít nhiễu]], và chạy được ở tần số rất cao.'],

['a14_1','Ta đã đi một vòng lớn. Hãy gom lại. Kim loại chạm bán dẫn: electron chạy sang, vùng nghèo hình thành, nền uốn lên, và ta có [[hàng rào Schottky]] bằng công thoát trừ ái lực điện tử.'],
['a14_2','Đặt điện áp chỉ làm đổi bậc phía bán dẫn, nên có [[chỉnh lưu]]. Vùng nghèo rộng theo căn bậc hai điện áp, điện dung giảm theo. Lực ảnh hạ hàng rào, trạng thái bề mặt ghim hàng rào.'],
['a14_3','Dòng là phát xạ nhiệt, nằm hết trong số mũ hàng rào. Schottky mở sớm và chuyển mạch nhanh vì dòng bão hòa lớn và không có xô điện tích. Muốn ohmic thì tích lũy, hoặc [[pha tạp cực nặng để xuyên hầm]].'],
['a14_4','Ghép hai bán dẫn: quy tắc Anderson cho các bậc, n-N tạo khe tam giác, khe tam giác lượng tử hóa thành [[2-DEG]], và [[HEMT]] là sản phẩm cuối cùng.'],
['a14_5','Một câu để đóng lại: chỗ nào cũng là chuyện electron leo qua một bậc thềm. [[Cao thì chặn, thấp thì thông, mỏng thì xuyên hầm]]. Hiểu được điều đó, bạn đã hiểu một nửa linh kiện bán dẫn. Hẹn gặp bạn ở buổi sau, nơi ta dùng các tiếp xúc này để dựng transistor.']
);
