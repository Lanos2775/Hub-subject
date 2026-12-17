/* C: thống kê, Fermi-Dirac, Boltzmann, N(E), tổng kết */
CUES_SRC.push(
['b9_1','Có ghế rồi, nhưng electron ngồi vào ghế nào? Phải biết xác suất ghế được lấp. Với hạt cổ điển như phân tử khí, ta dùng Maxwell Boltzmann: hạt phân biệt được, ghế nào cũng chứa được bao nhiêu hạt tùy ý. Với photon, Bose Einstein: hạt giống nhau, nhiều hạt có thể ngồi chung một trạng thái.'],
['b9_2','Còn electron theo thống kê Fermi Dirac: hạt giống nhau nhưng nguyên lý Pauli nói một trạng thái chứa tối đa một electron. Mỗi ghế chỉ ngồi được một người, thế nên khi nhiệt độ thấp, họ phải ngồi lần lượt từ ghế thấp lên cao.'],

['b10_1','Xác suất một trạng thái năng lượng {E|e} có electron là hàm Fermi Dirac: {f_F(E) = 1/(1 + e^((E − E_F)/kT))|ép ép của e bằng một chia một cộng e mũ e trừ e ép chia ca ta}. Trong đó {E_F|e ép} là mức Fermi.'],
['b10_2','Ở không độ tuyệt đối, hàm là một bậc thang. Mọi ghế dưới {E_F|e ép} đều có người, mọi ghế trên đều trống. Mực nước đổ đầy bể dừng đúng tại mức Fermi.'],
['b10_3','Khi nhiệt độ tăng, bậc thang mềm lại. Một số electron sát mực nước nhận nhiệt và nhảy lên ghế cao hơn một chút, để lại ghế trống bên dưới. Nhiệt càng cao, vùng mờ càng rộng, cỡ vài lần {kT|ca ta}.'],
['b10_4','Tại đúng mức Fermi, {E = E_F|e bằng e ép}, hàm bằng một nửa, ở mọi nhiệt độ. Ghế ngay tại mực nước có năm mươi phần trăm cơ hội có người.'],
['b10_5','Hàm này đối xứng gương: xác suất có electron ở trên mức Fermi một đoạn {ΔE|đen-ta e} bằng xác suất thiếu electron ở dưới mức Fermi cùng đoạn đó. Ghế cao thêm một đoạn có người bao nhiêu thì ghế thấp hơn một đoạn tương ứng trống bấy nhiêu.'],
['b10_6','Ví dụ: ghế cao hơn mức Fermi {3kT|ba ca ta} ở ba trăm kenvin thì xác suất có electron là {1/(1 + e³) = 0,0474|một chia một cộng e mũ ba bằng không phẩy không bốn bảy tư}, tức bốn phẩy bảy tư phần trăm.'],

['b11_1','Khi ghế cao hơn mức Fermi từ ba {kT|ca ta} trở lên, mẫu số có số một nhỏ so với số mũ, nên ta bỏ số một đi: {f_F ≈ e^(−(E − E_F)/kT)|ép ép xấp xỉ e mũ âm e trừ e ép chia ca ta}. Đây là xấp xỉ [[Boltzmann]], đơn giản hơn nhiều khi tích phân.'],
['b11_2','Sai số tương đối của xấp xỉ này là {e^(−x)|e mũ âm x}, với {x = (E − E_F)/kT|x bằng e trừ e ép chia ca ta}. Cho sai số năm phần trăm thì {x ≈ 3|x xấp xỉ ba}. Vì vậy ta nói xấp xỉ tốt khi {E − E_F ≥ 3kT|e trừ e ép lớn hơn hoặc bằng ba ca ta}.'],
['b11_3','Cuối cùng ghép hai món lại. Số electron ở mức {E|e} trong dải dẫn là {N(E) = g_c(E)·f_F(E)|en của e bằng gờ c của e nhân ép ép của e}. Ghế ít ở đáy, xác suất lấp giảm ở trên cao, nên tích có một đỉnh nhỏ sát đáy dải dẫn. Lỗ trống ở dải hóa trị cũng vậy, tính bằng {g_v(E)·[1 − f_F(E)]|gờ v của e nhân một trừ ép ép của e}.'],

['b12_1','Tóm lại: các nguyên tử xích lại thì mức tách thành dải, silic có hai dải cách nhau vùng cấm một phẩy một hai electron vôn. Độ dốc của ray cho vận tốc, độ cong cho khối lượng hiệu dụng, và lỗ trống là ghế trống mang điện dương.'],
['b12_2','Có bao nhiêu ghế thì tính bằng mật độ trạng thái tỉ lệ căn của năng lượng. Ghế nào có người thì tính bằng Fermi Dirac. Buổi sau ta nhân hai thứ đó rồi cộng lại để ra nồng độ electron và lỗ trống. Mình dừng ở đây, hẹn gặp bạn ở buổi kế tiếp!'],
);
