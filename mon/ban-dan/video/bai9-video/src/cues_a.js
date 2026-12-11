/* Kịch bản Buổi 9 — A: mở đầu, hình thành vùng nghèo, V_bi. [[tô vàng]] · {hiển thị|lời đọc} */
CUES_SRC.push(
['b0_1','Mình hỏi bạn một câu nhé. Lấy một khối silic pha tạp, bất kể pha tạp thế nào, nó cũng chỉ là một cái điện trở. Dòng đi hai chiều như nhau, chẳng có gì thú vị.'],
['b0_2','Vậy mà chỉ cần ghép hai khối khác loại lại với nhau, ta được thứ làm nên điốt, transistor, pin mặt trời và cả đèn LED. Chỗ ghép đó gọi là [[tiếp giáp p-n]].'],
['b0_3','Hình dung hai căn phòng thông nhau. Phòng bên trái đầy bi sắt, là các electron. Phòng bên phải đầy bong bóng, là các lỗ trống. Giữa hai phòng có một cánh cửa.'],
['b0_4','Mở cửa ra. Bi sắt chạy sang phòng bong bóng, bong bóng bay sang phòng bi sắt, vì chỗ nào đông thì hạt muốn tràn sang chỗ vắng. Chuyện này gọi là [[khuếch tán]].'],
['b0_5','Điều bất ngờ là cuộc tràn này tự dừng lại, không cần ai chặn. Hôm nay mình sẽ chỉ ra tại sao, rồi tính xem vùng tự dừng đó dày bao nhiêu, điện trường mạnh cỡ nào, bị đánh thủng ra sao, và điện dung của nó là bao nhiêu.'],

['b1_1','Bước một. Ghép hai khối lại. Lỗ trống từ bên p khuếch tán sang n, electron từ n khuếch tán sang p. Mỗi bên đều đông ở nhà và vắng ở nhà hàng xóm.'],
['b1_2','Bước hai, và đây là điểm mấu chốt. Mỗi bạn rời đi sẽ để lại một [[tấm biển cố định]]. Lỗ trống bỏ đi thì để lại ion acceptor mang điện âm. Electron bỏ đi thì để lại ion donor mang điện dương. Mấy ion này bị gắn chặt trong tinh thể, không chạy đi đâu được.'],
['b1_3','Cạnh chỗ tiếp giáp xuất hiện hai lớp điện tích trái dấu, gần như không còn hạt tải tự do. Ta gọi đó là [[vùng nghèo]], hay vùng điện tích không gian.'],
['b1_4','Bước ba. Hai lớp điện tích dựng lên một [[điện trường nội]], hướng từ n sang p. Điện trường này đẩy lỗ trống về p, đẩy electron về n, tức là ngược hẳn với chiều khuếch tán.'],
['b1_5','Bước bốn. Khuếch tán càng mạnh thì điện trường càng lớn, cho đến lúc hai lực cân bằng. Dòng tổng bằng không, vùng nghèo ngừng nở. Đó là tiếp giáp ở [[cân bằng]]. Lưu ý là vùng nghèo không trung hòa, nó mang điện cố định. Chỉ phần còn lại của hai khối mới trung hòa.'],

['b2_1','Chặng hai: ở cân bằng, hiệu thế ngang tiếp giáp là bao nhiêu? Có một quy tắc bất di bất dịch: mức Fermi phải [[phẳng]] suốt cả tiếp giáp, như mặt nước yên trong hai bình thông nhau.'],
['b2_2','Nhưng bên n mức Fermi nằm sát đáy vùng dẫn, còn bên p nó nằm xa tít bên dưới. Mặt nước thì phẳng mà đáy hai bên lệch nhau, nghĩa là địa hình buộc phải [[uốn cong]] một đoạn đúng bằng e nhân {V_bi|vê bi}. Đó là hàng rào thế.'],
['b2_3','Hàng rào này gồm hai phần cộng lại. Phần bên n là khoảng cách từ mức Fermi tới mức giữa vùng cấm, phần bên p cũng vậy. Bạn thấy hai khối xếp chồng lên nhau: [[{V_bi|vê bi} bằng tổng hai phần]].'],
['b2_4','Mỗi phần tính từ nồng độ hạt tải mà mình đã học, ra phần bên n là {V_t|vê tê} nhân logarit của {N_d|en đê} chia {n_i|en i}, phần bên p là {V_t|vê tê} nhân logarit của {N_a|en a} chia {n_i|en i}. Cộng lại ta có [[{V_bi = V_t ln(N_a N_d / n_i²)|vê bi bằng vê tê nhân logarit của en a nhân en đê chia en i bình phương}]].'],
['b2_5','Ví dụ silic ở ba trăm kenvin, {N_a|en a} hai nhân mười mũ mười bảy, {N_d|en đê} mười mũ mười lăm, cho {V_bi|vê bi} bằng không phẩy bảy mười ba vôn. Giảm {N_a|en a} đi hai mươi lần, {V_bi|vê bi} chỉ còn không phẩy sáu ba lăm vôn. Pha tạp đổi cả chục lần mà hàng rào gần như đứng yên, vì nó phụ thuộc theo [[logarit]].'],
['b2_6','Hai lưu ý nhỏ. {V_bi|vê bi} luôn nhỏ hơn bề rộng vùng cấm. Và bạn không thể lấy vôn kế đo hai đầu điốt để thấy {V_bi|vê bi}, vì ở các tiếp xúc kim loại còn có những thế tiếp xúc khác, bù trừ hết.'],

['b3_1','Chặng ba: bên trong vùng nghèo, điện trường thay đổi thế nào? Ta dùng phương trình Poisson, nói gọn là: điện tích sinh ra điện trường, điện trường sinh ra thế.'],
['b3_2','Trong vùng nghèo, điện tích chỉ do ion cố định. Bên p là một lớp âm mật độ đều, bên n là một lớp dương cũng đều. Mật độ đều nghĩa là điện trường [[tăng đều]] từ mép vào giữa, đạt cực đại đúng tại tiếp giáp luyện kim, rồi giảm đều ra mép bên kia. Bạn nhìn các mũi tên: dài nhất ở giữa, ngắn dần ra hai mép.'],
['b3_3','Có một điều kiện rất quan trọng: điện tích âm bên p phải bằng điện tích dương bên n, tức {N_a x_p = N_d x_n|en a nhân xi p bằng en đê nhân xi en}. Mình đếm ion: hai bên đều có mười hai ion, nhưng bên pha tạp nhẹ phải trải ra dài hơn mới đủ số.'],
['b3_4','Hệ quả: vùng nghèo lấn sâu vào phía pha tạp [[nhẹ]]. Tỉ lệ {x_p|xi p} trên {x_n|xi en} bằng {N_d|en đê} trên {N_a|en a}. Nếu tiếp giáp rất lệch thì gần như toàn bộ vùng nghèo nằm ở phía nhẹ.'],
['b3_5','Tích phân điện trường thêm một lần nữa thì ra thế, là hàm bậc hai, uốn thành một đường cong mượt. Tại mép ngoài, thế đúng bằng {V_bi|vê bi}. Có cách nhớ nhanh: {V_bi|vê bi} bằng một nửa {E_max|e max} nhân {W|vê}, chính là diện tích cái tam giác của điện trường.'],

['b4_1','Chặng bốn: vùng nghèo dày bao nhiêu? Từ điều kiện trung hòa điện và công thức thế, ta giải ra {W|vê} bằng căn của hai ê-sờ {V_bi|vê bi} chia e, nhân {N_a|en a} cộng {N_d|en đê}, chia {N_a|en a} nhân {N_d|en đê}.'],
['b4_2','Ví dụ: silic với {N_a|en a} mười mũ mười sáu, {N_d|en đê} mười mũ mười lăm, {V_bi|vê bi} bằng không phẩy sáu ba lăm vôn. Tổng bề rộng {W|vê} chỉ khoảng [[không phẩy chín năm micro mét]]. Mỏng hơn sợi tóc cả trăm lần.'],
['b4_3','Chia ra hai phía: bên n pha tạp nhẹ dày không phẩy tám sáu micro mét, bên p chỉ không phẩy không tám sáu. Đúng tỉ lệ mười một lần, phía nhẹ chiếm gần hết.'],
['b4_4','Điện trường cực đại cỡ [[một vạn ba nghìn bốn trăm vôn]] trên xăng-ti-mét, một con số rất lớn. Kiểm tra bằng công thức hai {V_bi|vê bi} chia {W|vê} cũng ra đúng như vậy.'],
['b4_5','Nhưng đừng sợ điện trường lớn này. Trong vùng nghèo không còn hạt tải di động, nên không có dòng trôi đáng kể.']
);
