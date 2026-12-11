/* C: phi lý tưởng, hybrid-pi, tần số, chuyển mạch, tổng kết */
CUES_SRC.push(
['b9_1','Giờ đến các hiệu ứng phi lý tưởng, năm chỗ BJT thật lệch khỏi lý thuyết. Chỗ thứ nhất là [[hiệu ứng Early]]. Khi điện áp ngược trên tiếp giáp cơ sở collector tăng, vùng nghèo của nó nở rộng ra và lấn vào cơ sở.'],
['b9_2','Phần cơ sở trung hòa vì thế bị thu hẹp. Cơ sở mỏng đi thì cầu trượt dốc hơn, bi lăn nhiều hơn, dòng collector tăng theo điện áp {V_CE|vê xê ê}. Đường đặc tuyến vì thế không nằm ngang mà dốc lên.'],
['b9_3','Độ dốc đó cho {g_o = I_C/(V_CE + V_A)|gờ ô bằng i xê chia vê xê ê cộng vê a}, với {V_A|vê a} gọi là điện áp Early, cỡ một trăm đến ba trăm vôn. {V_A|vê a} càng lớn thì điện trở ra càng lớn, càng gần nguồn dòng lý tưởng. Ví dụ {V_A|vê a} một trăm năm mươi vôn, một mili ampe cho điện trở ra khoảng một trăm năm mươi lăm ki-lô-ôm.'],

['b10_1','Chỗ thứ hai: [[phun mức cao]]. Khi điện áp lên cao, electron phun vào cơ sở nhiều đến mức ngang bằng số lỗ trống đa số, và lỗ trống dư cũng bị kéo theo để giữ trung hòa điện tích.'],
['b10_2','Hệ quả là nồng độ ở mép chỉ còn tăng theo {exp(eV_BE/2kT)|mũ của e vê bê ê chia hai ca tê}, thay vì chia một lần. Hai khối lập phương: khối bên trái tăng gấp mười mỗi sáu mươi mili vôn, khối bên phải phải mất một trăm hai mươi. Độ dốc giảm một nửa, và {β|bê-ta} cũng tụt ở dòng rất lớn.'],
['b10_3','Chỗ thứ ba: [[hẹp vùng cấm]] ở emitter. Pha emitter nặng thì {γ|ga-ma} tiến về một, nhưng pha quá nặng thì các mức donor chen nhau, bung thành một dải rồi nhập vào dải dẫn, làm vùng cấm hiệu dụng hẹp đi một lượng {ΔE_g|đen-ta e gờ}.'],
['b10_4','Vùng cấm hẹp thì số hạt thiểu số trong emitter nhân lên {exp(ΔE_g/kT)|mũ của đen-ta e gờ chia ca tê}. Hẹp một trăm mili electron vôn ở nhiệt độ phòng là nhân lên khoảng bốn mươi bảy lần: lỗ trống phun ngược nhiều hơn hẳn, {γ|ga-ma} xấu đi. Pha emitter nặng không có nghĩa là {γ|ga-ma} tăng mãi.'],

['b11_1','Chỗ thứ tư: [[dồn dòng]] ở emitter. Cơ sở mỏng dưới một micro mét nên điện trở cơ sở đáng kể. Dòng cơ sở chạy ngang qua nó làm điện thế tụt dần từ mép vào giữa dưới emitter.'],
['b11_2','Mà dòng phun phụ thuộc hàm mũ vào điện áp cơ sở emitter. Mép có điện áp lớn hơn giữa chỉ một chút, nhưng nhờ hàm mũ, một chút đó thành chênh lệch rất lớn: dòng bị dồn ra hai mép, những cột sáng cao ở mép, còn phần giữa gần như nguội.'],
['b11_3','Mật độ dòng lớn ở mép gây nóng cục bộ và phun mức cao cục bộ. Cách chữa là chia emitter thành nhiều ngón hẹp. Tổng chu vi mép tăng lên nên dùng được nhiều dòng hơn. Đó là vì sao transistor công suất có emitter hình ngón tay.'],

['b12_1','Chỗ thứ năm: [[đánh thủng]]. Kiểu thứ nhất là xuyên thấu. Điện áp ngược trên tiếp giáp cơ sở collector tăng thì vùng nghèo lấn sâu vào cơ sở, và có thể xuyên hoàn toàn qua cơ sở, chạm tới vùng nghèo của emitter.'],
['b12_2','Khi chạm nhau, hàng rào cơ sở emitter bị hạ thấp bởi điện áp collector, và dòng tăng vọt chỉ với một chút điện áp thêm. Điện áp xuyên thấu {V_pt|vê pê tê} càng nhỏ khi cơ sở càng mỏng và pha càng nhẹ.'],
['b12_3','Kiểu thứ hai liên quan đến {I_CEO|i xê e ô}. Để hở cơ sở, tiếp giáp cơ sở collector ngược vẫn có một dòng rò rất nhỏ {I_CBO|i xê bê ô}, gồm lỗ trống thiểu số trôi vào cơ sở. Một giọt nhỏ thôi.'],
['b12_4','Lỗ trống tích tụ ở cơ sở nâng nó dương hơn emitter, làm tiếp giáp cơ sở emitter thuận, và transistor tự khuếch đại chính giọt đó: {I_CEO = I_CBO/(1 − α) ≈ β·I_CBO|i xê e ô bằng i xê bê ô chia một trừ an-pha, xấp xỉ bê-ta nhân i xê bê ô}. Vì vậy đánh thủng thác lũ ở mạch emitter chung xảy ra ở điện áp thấp hơn mạch cơ sở chung.'],

['b13_1','BJT dùng cho hai việc: đóng cắt và khuếch đại. Để khuếch đại tín hiệu nhỏ, ta thay transistor bằng mạch tương đương [[hybrid pi]]. Mình không vẽ sơ đồ mạch, mà gắn từng phần tử vào đúng chỗ của nó trong linh kiện.'],
['b13_2','Điện trở cơ sở {r_b|rê bê} là lớp cơ sở mỏng mà dòng phải chui qua. Hai tụ {C_π|xê pi} và {C_je|xê giê ê} nằm hai bên tiếp giáp cơ sở emitter, tụ {C_μ|xê muy} là vùng nghèo cơ sở collector. Nguồn dòng {g_m·V_be|gờ em nhân vê bê ê} là chiếc bơm kéo electron sang collector, và {r_o|rê ô} là chỗ rò do hiệu ứng Early.'],
['b13_3','Độ truyền dẫn rút thẳng từ hàm mũ: {g_m = I_CQ/V_t|gờ em bằng i xê quy chia vê tê}. Một mili ampe cho ba mươi tám phẩy sáu mili xi-men, và với {β|bê-ta} một trăm năm mươi ba thì điện trở vào {r_π|rê pi} bằng {β/g_m|bê-ta chia gờ em}, cỡ [[bốn ki-lô-ôm]]. Các điện dung chính là thứ làm độ lợi phụ thuộc tần số.'],

['b14_1','Vậy BJT chạy nhanh tới đâu? BJT là linh kiện [[thời gian bay]]: tăng điện áp thì hạt tải phải được phun, khuếch tán qua cơ sở, rồi mới được thu ở collector. Tín hiệu đổi nhanh quá thì hạt tải không kịp bay xong.'],
['b14_2','Tổng thời gian trễ từ emitter đến collector có bốn khâu: {τ_ec = τ_e + τ_b + τ_d + τ_c|tau e xê bằng tau e cộng tau bê cộng tau đê cộng tau xê}. Nạp tụ tiếp giáp cơ sở emitter, bay qua cơ sở, bay qua vùng nghèo collector, nạp tụ collector. Như bốn chặng chạy tiếp sức của cùng một vận động viên.'],
['b14_3','Tần số cắt {f_α = 1/(2π·τ_ec)|ép an-pha bằng một chia hai pi nhân tau e xê}. Ví dụ tổng trễ hai mươi pi-cô-giây cho khoảng tám giga héc. Muốn nhanh hơn, hãy rút ngắn chặng dài nhất, thường là chặng bay qua cơ sở: làm cơ sở mỏng hơn.'],
['b14_4','Ở tần số thấp, dòng ra bám sát dòng vào. Tần số tăng, thời gian bay so sánh được với chu kỳ, dòng ra trễ pha và độ lớn giảm. Tới {f_α|ép an-pha}, độ lớn còn một phần căn hai: quả cầu bên phải vẫn lắc, nhưng yếu và chậm hơn hẳn.'],

['b15_1','Giờ dùng BJT làm công tắc, một thay đổi tín hiệu lớn: chuyển giữa ngắt và bão hòa. Mình hình dung một bồn tắm có ống tràn: mực nước là điện tích tích trữ trong cơ sở, vòi ở cạnh bồn là dòng collector, và vành của vòi là mức bão hòa mà đường tải cho phép.'],
['b15_2','Quá trình bật. Bước đầu là thời gian trễ {t_d|tê đê}: dòng cơ sở phải trung hòa điện tích ở tiếp giáp, bồn còn gần trống, dòng collector mới lên mười phần trăm. Sau đó là thời gian lên {t_r|tê rê}: nước dâng, dòng collector đi từ mười lên chín mươi phần trăm.'],
['b15_3','Nhưng người ta thường cho dòng cơ sở dư. Nước dâng vượt qua vành vòi: dòng collector đã chạm trần và không tăng thêm, phần nước nằm trên vành là điện tích dư, ở lại trong cơ sở và collector. Càng quá kích, phần dư càng lớn.'],
['b15_4','Giờ tắt. Dòng cơ sở đảo chiều bơm nước ra. Nhưng chừng nào mực nước còn cao hơn vành thì vòi vẫn chảy đầy: dòng collector chưa đổi. Quãng thời gian rút phần dư là [[thời gian tích trữ]] {t_s|tê ét}, và thường là thành phần chính giới hạn tốc độ chuyển mạch.'],
['b15_5','Chỉ khi mực nước xuống dưới vành, dòng collector mới bắt đầu giảm. Đi từ chín mươi xuống mười phần trăm là thời gian xuống {t_f|tê ép}. Slide chỉ mô tả định tính, phân tích đầy đủ dùng mô hình Ebers Moll và biến đổi Laplace, nên ở đây ta chỉ cần nắm bốn pha.'],

['b16_1','Gom lại thành sáu thẻ công thức. Thẻ một: dòng lý tưởng, hàm mũ, an-pha và bê-ta. Thẻ hai: bốn chế độ và đường tải. Thẻ ba: ga-ma, an-pha tê, đen-ta. Thẻ bốn: hiệu ứng Early. Thẻ năm: phun mức cao, hẹp vùng cấm, xuyên thấu và I C E O. Thẻ sáu: thời gian trễ, tần số cắt và chuyển mạch.'],
['b16_2','Nếu chỉ nhớ một đoạn thì nhớ thế này. Tiếp giáp cơ sở emitter thuận phun electron, cơ sở mỏng cho chúng khuếch tán sang, tiếp giáp cơ sở collector ngược quét hết vào collector. Dòng collector theo hàm mũ của điện áp cơ sở emitter, và bê-ta bằng an-pha chia một trừ an-pha. Emitter pha nặng, cơ sở mỏng, ít tái hợp thì bê-ta lớn.'],
['b16_3','Vậy là bạn đã có hai loại transistor chính: MOSFET điều khiển bằng điện trường, BJT điều khiển bằng dòng khuếch tán qua tiếp giáp. Chúng là nền tảng cho các linh kiện và mạch ở những buổi sau. Hẹn gặp bạn ở buổi sau.'],
);
