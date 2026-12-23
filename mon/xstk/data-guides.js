// Khóa là tuần.dạng trong đề cương. Mỗi ý có tiêu đề riêng.
// Ý e tách từng biểu thức Python khỏi lời giải nghĩa để giữ nguyên cú pháp.
window.XSTK_GUIDES = (() => {
  const hints = {
    "1.1": {
      a: { title: "Khóa của một lượt đo", text: "Khóa là tập cột có giá trị không trùng giữa hai hàng. Thử xem hai pin có thể cùng có lượt số 1 hay một pin có thể cho hai nhiệt độ bằng nhau." },
      b: { title: "Số hàng", text: "nᵢ là số lần đo pin thứ i. Viết mỗi lượt thành một hàng, kể cả khi nhiệt độ lặp lại. Cộng các nᵢ để đếm số hàng." },
      c: { title: "Trung bình theo pin", text: "Gọi $\\bar{x}_i$ là nhiệt độ trung bình riêng của pin $i$. Muốn mỗi pin có một phiếu ngang nhau, lấy tổng các $\\bar{x}_i$ chia cho số pin." },
      d: { title: "Trọng số", text: "Trọng số là phần đóng góp vào trung bình. So sánh nᵢ/N khi gộp N lượt với 1/k khi chia đều cho k pin. Hãy xét riêng pin P2." },
      e: { title: "Kích thước bảng pandas", lines: [
        ["df", "DataFrame là bảng dữ liệu. Ở đây một hàng ghi một lượt đo, một cột ghi một thuộc tính."],
        [".shape", "Thuộc tính trả về cặp (số hàng, số cột). Đọc không có dấu ngoặc gọi hàm."],
        ["df.shape", "Đếm tất cả lượt của ba pin cho vị trí đầu. Đặt số cột đã cho ở vị trí sau."],
      ] },
    },
    "1.2": {
      a: { title: "Mã hay số đo?", text: "Thử thay từng mã sinh viên bằng một tên riêng. Nếu ý nghĩa vẫn giữ nguyên, phép cộng hoặc lấy trung bình các mã có ý nghĩa gì?" },
      b: { title: "Thứ tự mức độ", text: "So sánh hai câu hỏi «mức 5 có cao hơn mức 4?» và «khoảng từ 4 đến 5 có bằng khoảng từ 1 đến 2?». Thang đo có thể chỉ trả lời được câu đầu." },
      c: { title: "Đếm và đo", text: "Biến rời rạc có các giá trị tách biệt. Đại lượng liên tục có thể nhận giá trị trung gian dù dụng cụ làm tròn. Xét từng biến theo cách thu thập." },
      d: { title: "Giá trị thiếu", text: "Hãy phân biệt câu trả lời đã ghi với trường hợp chưa có câu trả lời. Nếu tự điền 0 vào mọi ô trống, mẫu số khi tính trung bình sẽ thay đổi." },
      e: { title: "Kiểu dữ liệu trong pandas", lines: [
        ["df", "Bảng có nhiều cột, mỗi cột có thể được lưu theo một kiểu khác nhau."],
        ["df.dtypes", "Trả về một Series, tức danh sách có nhãn tên cột và kiểu dữ liệu tương ứng. Ví dụ int64 là kiểu số nguyên."],
        ["student_id", "Tên cột gợi ý vai trò của biến. Hai cột cùng là số nguyên vẫn có thể là mã định danh và số đếm."],
      ] },
    },
    "1.3": {
      a: { title: "Tỉ lệ chung", text: "Gọi kᵢ là số người tái phạm và nᵢ là số người của nhóm i. Cộng các kᵢ làm tử và các nᵢ làm mẫu. Hai nhóm khác cỡ nên cần tính theo người." },
      b: { title: "Điểm phần trăm", text: "Đổi tỉ lệ mỗi nhóm ra phần trăm. Cụm «thấp hơn bao nhiêu điểm» yêu cầu lấy tỉ lệ nhóm đối chiếu trừ tỉ lệ nhóm học. Ví dụ từ 50% xuống 45% là giảm 5 điểm." },
      c: { title: "Đọc từ chỉ tác động", text: "So sánh «nhóm học có tỉ lệ thấp hơn» với «việc học làm giảm tỉ lệ». Câu nào đòi hỏi biết điều sẽ xảy ra nếu cùng một người không tham gia?" },
      d: { title: "Tự chọn tham gia", text: "Biến nhiễu là yếu tố có trước chương trình, có thể ảnh hưởng cả quyết định tham gia và tái phạm. Tìm một yếu tố như vậy trước khi quy chênh lệch cho khóa học." },
      e: { title: "Tính theo nhóm trong pandas", lines: [
        ["df.groupby(\"hoc\")", "Chia các hàng theo giá trị cột hoc. Người cùng tình trạng tham gia nằm trong một nhóm."],
        [".tai_pham", "Chỉ lấy cột kết quả trong từng nhóm. Mỗi người tái phạm đóng góp 1, người khác đóng góp 0."],
        [".mean()", "Cộng giá trị rồi chia cho số giá trị có dữ liệu trong từng nhóm. Ví dụ nhóm có [1, 0, 0] cho 1/3."],
      ] },
    },
    "2.1": {
      a: { title: "Điều kiện là hồ sơ chung", text: "Gọi $A$ là thuê nhà, $B$ là hồ sơ chung. Trong $P(A \\mid B)$, phần sau vạch dọc xác định những hồ sơ được giữ. Đếm số thuê nhà trong số đó." },
      b: { title: "Điều kiện là thuê nhà", text: "Bắt đầu từ danh sách người thuê nhà. Tử số là phần giao giữa thuê nhà và hồ sơ chung. Mẫu số đếm toàn bộ danh sách vừa lọc." },
      c: { title: "Phần còn lại của một nhóm", text: "Chia các hồ sơ chung thành hai phần rời nhau, thuê và không thuê. Lấy tổng của nhóm chung trừ phần đã biết." },
      d: { title: "Đảo điều kiện", text: "Vẽ hai vòng tròn cho hai loại hồ sơ. Khi đổi chiều câu hỏi, vùng giao giữ nguyên. Kiểm tra xem vòng tròn dùng để so với vùng giao có đổi không." },
      e: { title: "Đọc một hàng của bảng pandas", lines: [
        ["t", "Mỗi ô là số hồ sơ thuộc một loại hồ sơ và một loại nhà."],
        [".loc[\"Joint\"]", "loc chọn theo nhãn. Một nhãn ở đây lấy cả hàng Joint, giữ lại các cột loại nhà."],
        [".sum()", "Cộng các ô của hàng đã chọn. Nếu bảng có thêm cột tổng, cần tránh cộng trùng."],
      ] },
    },
    "2.2": {
      a: { title: "Trung bình gộp", text: "Đơn vị quan sát là từng con chim. Cộng khối lượng của cả hai nhóm rồi chia cho tổng số con. Kết quả vẫn tính bằng kg." },
      b: { title: "Phương sai mẫu A", text: "$\\bar{x}$ là trung bình riêng của A. Lấy từng khối lượng A trừ $\\bar{x}$, bình phương rồi cộng. Chia cho số chim A trừ một. Đơn vị là $\\text{kg}^2$." },
      c: { title: "Phương sai mẫu B", text: "Tìm tâm của B trước. Hai số đo ngoài cùng cách tâm bằng nhau nên có thể tính một bình phương độ lệch rồi nhân đôi. Mẫu số là $n_B - 1$." },
      d: { title: "So độ biến động", text: "Phương sai đo mức phân tán quanh tâm từng nhóm. Khi cùng đơn vị, so các bình phương độ lệch trung bình đã hiệu chỉnh. Hai nhóm có thể cùng tâm nhưng khác độ phân tán." },
      e: { title: "Phương sai theo nhóm trong pandas", lines: [
        ["df.groupby(\"nhom\").kg", "Tách bảng theo nhóm rồi lấy riêng cột khối lượng kg."],
        [".var(ddof=1)", "var tính phương sai. ddof là số trừ khỏi số quan sát hợp lệ khi lập mẫu số. Với n quan sát, ở đây chia cho n − 1."],
        [".var() và .std()", "var có đơn vị kg². std lấy căn của phương sai nên có đơn vị kg. Kết quả được gắn nhãn từng nhóm."],
      ] },
    },
    "2.3": {
      a: { title: "Thay một giá trị", text: "Mức thay đổi của tổng bằng điểm mới trừ điểm cũ. Vì số điểm n giữ nguyên, mức thay đổi của trung bình bằng thay đổi của tổng chia n." },
      b: { title: "Hai vị trí giữa", text: "Sắp lại mẫu sau khi sửa. Khi n chẵn, trung vị là trung bình hai giá trị ở vị trí n/2 và n/2 + 1 nếu đếm từ 1." },
      c: { title: "Rào trên", text: "Chia dãy đã sắp thành hai nửa. Trung vị mỗi nửa lần lượt là Q₁ và Q₃. Lấy IQR = Q₃ − Q₁ rồi cộng 1,5 lần IQR vào Q₃." },
      d: { title: "Kiểm tra ngoại lai", text: "Đánh dấu vị trí dùng để lấy Q₁, Q₃ và trung vị. Xem vị trí nào bị sửa, rồi so điểm mới với rào trên. Điểm vượt rào chỉ là dấu hiệu cần xem xét." },
      e: { title: "Hiệu hai trung vị trong NumPy", lines: [
        ["np.median(x)", "np là NumPy. median tìm giá trị giữa sau khi sắp xếp, lấy trung bình hai số giữa nếu mẫu chẵn. x là mẫu gốc."],
        ["np.median(y)", "Làm cùng thao tác trên mẫu đã sửa. Xem điểm cuối có chen vào hai vị trí giữa không."],
        ["np.median(y)-np.median(x)", "Đọc là sau trừ trước. Kết quả đo mức thay đổi của trung vị, cùng đơn vị với điểm thi."],
      ] },
    },
    "3.1": {
      a: { title: "Tỉ số số đếm", text: "Lấy số chim Adelie làm tử và số chim Chinstrap làm mẫu. Mốc đáy chỉ tác động đến chiều dài phần nhìn thấy trên biểu đồ." },
      b: { title: "Chiều cao hiển thị", text: "Gọi b là mốc đáy. Với mỗi giá trị y, phần cột nhìn thấy cao y − b. Tính riêng hai chiều cao rồi mới lấy tỉ số." },
      c: { title: "Tìm mốc đáy", text: "Gọi b là đáy chưa biết. Viết chiều cao cột lớn bằng ba lần chiều cao cột nhỏ sau khi đã trừ b ở cả hai bên. Kiểm tra b thấp hơn cả hai số đếm." },
      d: { title: "Ảnh hưởng của việc cắt trục", text: "So phần chiều cao bị cắt với chiều cao gốc của từng cột. Cắt cùng số đơn vị có thể làm mất các tỉ lệ rất khác nhau." },
      e: { title: "Giới hạn trục trong Matplotlib", lines: [
        ["plt", "Tên viết tắt thường dùng cho matplotlib.pyplot, mô đun vẽ biểu đồ."],
        ["plt.ylim(0,40)", "ylim đặt giới hạn trục tung. Đối số đầu là đáy, đối số sau là đỉnh của vùng nhìn thấy."],
        ["0 và 40", "Với cột bắt đầu từ 0, kiểm tra đỉnh từng cột có nằm trong khoảng này không. Lệnh không sửa số liệu."],
      ] },
    },
    "3.2": {
      a: { title: "Hai biến số và một biến nhóm", text: "Mỗi con chim có hai tọa độ là chiều dài mỏ và cân nặng. Cần giữ được cặp số của từng con và một dấu hiệu để phân biệt loài." },
      b: { title: "Trung bình mỏ Adelie", text: "Mỗi cặp ghi chiều dài mỏ ở bên trái mũi tên. Lọc loài Adelie rồi cộng các số bên trái và chia số con đã chọn. Giữ đơn vị mm." },
      c: { title: "Trung bình cân nặng Gentoo", text: "Chọn các cặp Gentoo. Giá trị bên phải mũi tên là khối lượng theo gam. Chia tổng khối lượng cho số cá thể Gentoo." },
      d: { title: "Trong loài và giữa loài", text: "Khoảng cách giữa hai cụm phản ánh khác biệt giữa loài. Muốn kết luận về xu hướng trong một loài phải xem các điểm bên trong cụm và số cá thể được quan sát." },
      e: { title: "Ánh xạ trong Plotnine", lines: [
        ["aes(...)", "Viết tắt của aesthetics. Hàm ghép cột dữ liệu với đặc điểm hiển thị của biểu đồ."],
        ["x=\"bill\", y=\"mass\"", "bill xác định vị trí ngang, mass xác định vị trí dọc của mỗi điểm."],
        ["shape=\"species\"", "shape điều khiển hình dạng dấu điểm, chẳng hạn tròn hay tam giác. species là cột phân nhóm. color sẽ điều khiển màu."],
      ] },
    },
    "3.3": {
      a: { title: "Gộp các loài", text: "Mỗi phân số ghi số chim nặng trên 4000 g chia cho số chim có cân nặng của loài đó. Gộp riêng các tử số và các mẫu số trước khi chia." },
      b: { title: "Loại Gentoo", text: "Bỏ cả số chim nặng lẫn tổng số chim của Gentoo. Cộng lại hai loài còn giữ, theo đúng thứ tự số vượt ngưỡng trên số đã cân." },
      c: { title: "Đổi nhóm tham chiếu", text: "Cụm «trong số chim vượt ngưỡng» giới hạn mẫu số ở những con trên 4000 g. Trong tập đó, tử số đếm số con thuộc loài Gentoo." },
      d: { title: "Trọng số của loài", text: "Trung bình đơn đặt mỗi loài ngang nhau. Tỉ lệ gộp đặt mỗi con chim ngang nhau. So số chim của mỗi loài để biết hai cách có tương đương không." },
      e: { title: "Trung bình chỉ báo theo loài", lines: [
        ["H", "Biến chỉ báo nhận 1 nếu con chim vượt 4000 g, nhận 0 nếu không."],
        ["df.groupby(\"species\").H", "Tách hàng theo loài rồi chọn cột H. Các loài có thể có số hàng khác nhau."],
        [".mean()", "Trong mỗi nhóm, tổng các số 1 được chia cho số giá trị H hợp lệ. Hãy xác định nhóm nào cung cấp mẫu số."],
      ] },
    },
    "4.1": {
      a: { title: "Tổng tích độ lệch", text: "$x$ là điểm món ăn, $y$ là giá USD. $\\bar{x}$ và $\\bar{y}$ là trung bình hai cột. Với từng nhà hàng, nhân $(x_i - \\bar{x})$ với $(y_i - \\bar{y})$ rồi cộng các tích để được $S_{xy}$. Giữ dấu của mỗi tích." },
      b: { title: "Hệ số góc OLS", text: "OLS chọn đường có tổng bình phương phần dư nhỏ nhất. $S_{xy}$ là tổng tích độ lệch của điểm và giá. $S_{xx}$ là tổng bình phương độ lệch của điểm. Lấy $S_{xy}$ chia $S_{xx}$ để được độ dốc $b_1$." },
      c: { title: "Phần dư tại một điểm", text: "$\\hat{y}$ là giá mà đường hồi quy dự đoán tại đúng điểm $x$ của nhà hàng. Phần dư $e = y - \\hat{y}$. Với chỉ hai mức $x$, đường có chặn đi qua giá trung bình của mỗi mức." },
      d: { title: "Đơn vị của độ dốc", text: "Trong $\\hat{y} = b_0 + b_1 x$, $b_0$ là giá dự đoán tại $x = 0$, $b_1$ đo thay đổi của giá dự đoán khi điểm tăng một đơn vị. Đọc đơn vị theo thứ tự USD trên điểm." },
      e: { title: "Khớp đường thẳng bằng NumPy", lines: [
        ["np.polyfit(x, y, 1)", "`np` là NumPy. `polyfit` tìm đa thức có tổng bình phương sai số nhỏ nhất. Số 1 chỉ bậc của đa thức, nên ta khớp đường thẳng $\\hat{y} = b_1 x + b_0$."],
        ["x, y", "`x` chứa điểm món ăn, `y` chứa giá USD. Hai phần tử cùng vị trí thuộc cùng một nhà hàng."],
        ["b₁, b₀", "$b_1$ là hệ số góc, tính bằng USD trên điểm. $b_0$ là hệ số chặn, tức giá dự đoán khi $x = 0$. NumPy trả hệ số từ bậc cao xuống thấp, nên hệ số của $x$ đứng trước hằng số."],
        ["Sxy, Sxx", "Trừ trung bình khỏi từng cột. $S_{xy}$ cộng các tích độ lệch của $x$ và $y$ theo cặp. $S_{xx}$ cộng các bình phương độ lệch của $x$. Dùng $b_1 = \\dfrac{S_{xy}}{S_{xx}}$ rồi $b_0 = \\bar{y} - b_1\\bar{x}$."],
      ] },
    },
    "4.2": {
      a: { title: "Dốc của bìa cứng", text: "Chọn hai điểm cùng thuộc bìa cứng. Lấy thay đổi khối lượng chia cho thay đổi thể tích. Giữ cùng thứ tự hai điểm ở tử và mẫu." },
      b: { title: "Chặn của bìa mềm", text: "Với đường y = a + bx của riêng bìa mềm, tính độ dốc b từ hai điểm rồi thay một điểm vào a = y − bx." },
      c: { title: "Hệ số tương tác", text: "I bằng 0 cho bìa cứng và 1 cho bìa mềm. Trong a + bx + cI + dIx, d đo độ dốc bìa mềm trừ độ dốc bìa cứng. Tính hai dốc riêng trước." },
      d: { title: "Hai đường có song song?", text: "Số hạng cI dịch cả đường lên hoặc xuống một lượng cố định. Số hạng dIx thay đổi theo thể tích. Kiểm tra xem khoảng cách giữa hai đường có cố định không." },
      e: { title: "Đọc biểu thức có biến chỉ báo", lines: [
        ["I", "Chữ I viết hoa là biến chỉ báo. Giá trị 1 bật các số hạng cho bìa mềm, 0 loại chúng khỏi biểu thức."],
        ["2*x và I*x", "Dấu * là phép nhân. Python nhân trước rồi mới cộng trừ. x là thể tích."],
        ["2+2*x-I-I*x", "Thay I theo đề ở cả hai vị trí. Gom các số không chứa x, rồi gom các hệ số nhân với x. Dấu trừ đứng trước cả tích I*x."],
      ] },
    },
    "4.3": {
      a: { title: "Trung bình của hàm số", text: "Tính yᵢ = 180 + xᵢ² ở từng vị trí rồi lấy trung bình các yᵢ. Bình phương từng số trước khi cộng khác với bình phương của số trung bình." },
      b: { title: "Đối xứng và Pearson", text: "$r$ dùng tổng tích độ lệch $S_{xy}$ ở tử. Ghép hai điểm có $x$ đối nhau, so giá trị $y$ và dấu của hai tích $(x_i - \\bar{x})(y_i - \\bar{y})$." },
      c: { title: "Đường thẳng khớp dữ liệu cong", text: "Câu hỏi yêu cầu dự đoán bằng đường OLS. Dùng $b_1 = \\dfrac{S_{xy}}{S_{xx}}$ và $\\hat{y} = \\bar{y} + b_1(x - \\bar{x})$. Phân biệt giá trị khớp với $y$ thật từ hàm bậc hai." },
      d: { title: "Giới hạn của r", text: "Pearson đo xu hướng tuyến tính. Để kiểm tra còn quan hệ nào khác hay không, thử xem biết x có xác định được y qua công thức đã cho không." },
      e: { title: "Dựng đồ thị điểm", lines: [
        ["np.arange(-2,3)", "NumPy tạo dãy bắt đầu ở −2, bước mặc định 1 và dừng trước 3."],
        ["180 + x**2", "Hai dấu sao là lũy thừa. NumPy bình phương từng phần tử rồi cộng 180. Hai x đối nhau cho cùng độ cao."],
        ["plt.scatter(x,y)", "Matplotlib đặt mỗi cặp cùng vị trí thành một điểm, x ngang và y dọc. So độ cao ở giữa với hai đầu để nhận dạng hình."],
      ] },
    },
    "5.1": {
      a: { title: "Đếm phần giao", text: "A ∩ B gồm mối hàn cả hai cùng đánh dấu. A ∪ B gồm mối có ít nhất một dấu. Cộng hai số đếm riêng sẽ tính phần giao hai lần, nên so tổng đó với số thuộc hợp." },
      b: { title: "Chỉ có dấu B", text: "Từ số mối B đánh dấu, trừ số có cả hai dấu. Muốn tìm xác suất khi chọn đều từ cả lô, chia số còn lại cho tổng số mối của lô." },
      c: { title: "Biết A đã đánh dấu", text: "Trong $P(B \\mid A)$, $A$ là điều kiện. Chỉ xét mối có dấu $A$ rồi đếm số cũng có dấu $B$. Phần giao có thể tìm bằng cách cộng hai số riêng và trừ hợp." },
      d: { title: "Hai phép kiểm tra riêng", text: "Xung khắc đòi hỏi giao rỗng. Độc lập đòi hỏi xác suất giao bằng tích hai xác suất riêng. Tính số mối trùng rồi kiểm tra lần lượt cả hai điều kiện." },
      e: { title: "Phép giao trên mảng Boolean", lines: [
        ["A, B", "Mỗi vị trí ứng với một mối hàn. True nghĩa là người đó đã đánh dấu, False nghĩa là chưa đánh dấu."],
        ["A & B", "Dấu & xét từng cặp cùng vị trí. Kết quả chỉ là True nếu cả hai đều True."],
        ["np.mean(...)", "NumPy tính True như 1 và False như 0. Trung bình của mảng điều kiện là số vị trí đúng chia cho số mối đã xét."],
      ] },
    },
    "5.2": {
      a: { title: "Cập nhật hộp thẻ", text: "Gạch thẻ đã rút khỏi danh sách. Trên các thẻ còn lại, đếm bao nhiêu số lớn hơn hoặc bằng 1 rồi chia cho số thẻ còn trong hộp." },
      b: { title: "Hai lượt có thứ tự", text: "Số 0 là số chẵn. Liệt kê từng khả năng chẵn ở lượt đầu rồi đếm các lượt sau hợp lệ. Mẫu số đếm mọi cặp có thứ tự gồm hai thẻ khác nhau." },
      c: { title: "Biết lượt đầu chẵn", text: "Chỉ giữ những cặp có số đầu chẵn. Hai khả năng ở lượt đầu đồng xác suất nhưng để lại hai hộp thẻ khác nhau. Tính tỉ lệ đạt trên toàn bộ cặp đã giữ." },
      d: { title: "Khi hoàn lại", text: "Thẻ thứ nhất được trả vào hộp trước khi rút tiếp. Viết lại đầy đủ các số có thể xuất hiện ở lượt sau rồi đếm số đạt điều kiện." },
      e: { title: "Rút ngẫu nhiên bằng NumPy", lines: [
        ["rng.choice(4,2,replace=False)", "rng là bộ sinh số ngẫu nhiên. choice lấy một mẫu từ tập giá trị cho trước."],
        ["4, 2", "Đối số đầu là số nguyên 4 nên tập lựa chọn là 0, 1, 2, 3. Đối số thứ hai yêu cầu rút hai phần tử."],
        ["replace=False", "Không hoàn lại. Kiểm tra cả miền giá trị lẫn việc lặp thẻ khi xét từng cặp đề xuất."],
      ] },
    },
    "5.3": {
      a: { title: "Xác suất một nhánh", text: "Gọi $M$ là mưa, $T$ là đi muộn. Đi theo nhánh mưa rồi nhánh muộn khi đã mưa. Nhân $P(M)$ với $P(T \\mid M)$ để được xác suất cùng xảy ra." },
      b: { title: "Cộng hai nhánh thời tiết", text: "Trong mỗi nhánh mưa hoặc khô, lấy 1 trừ xác suất muộn để được xác suất không muộn. Nhân với xác suất nhánh thời tiết tương ứng rồi cộng." },
      c: { title: "Suy ngược từ việc đúng giờ", text: "Mẫu số là xác suất không muộn, gồm cả ngày mưa và ngày khô. Tử số chỉ giữ nhánh vừa mưa vừa không muộn. Điều kiện ở đây là không muộn." },
      d: { title: "Cập nhật xác suất mưa", text: "So khả năng đi muộn trong ngày mưa với ngày khô. Nếu một dấu hiệu xuất hiện thường hơn dưới một giả thuyết, quan sát dấu hiệu đó làm giả thuyết ấy có trọng lượng hơn." },
      e: { title: "Lọc ngày bằng điều kiện", lines: [
        ["M, T", "Hai mảng đúng hoặc sai theo cùng thứ tự ngày. M ghi trời mưa, T ghi Joe muộn."],
        ["M[T]", "Ngoặc vuông dùng T làm bộ lọc. Chỉ giữ giá trị mưa ở những ngày T đúng. Đảo thành T[M] sẽ đổi mẫu số."],
        [".mean()", "Đếm tỉ lệ True trong các ngày còn lại. Đọc điều kiện từ trong ngoặc vuông trước, rồi xem biến nào được lấy trung bình."],
      ] },
    },
    "6.1": {
      a: { title: "Cực đại không vượt ngưỡng", text: "M là số lớn hơn trong hai mặt. Muốn M ≤ k, cả hai mặt phải ≤ k. Mỗi xúc xắc cân đối có k mặt đạt với k nguyên từ 1 đến 6. Dùng tính độc lập." },
      b: { title: "Từ tích lũy sang xác suất điểm", text: "F(k) đếm xác suất M không quá k. Với M nguyên, muốn lấy riêng khối tại k thì trừ F(k − 1) khỏi F(k)." },
      c: { title: "Mốc nằm giữa hai số nguyên", text: "F(t) = P(M ≤ t). Vì M chỉ nhận số nguyên, tìm số nguyên lớn nhất không vượt t rồi dùng mốc đó cho cả hai xúc xắc." },
      d: { title: "Đều ở cấp nào?", text: "Hai xúc xắc tạo các cặp có thứ tự đồng khả năng. Thử đếm số cặp cho cực đại nhỏ nhất và số cặp cho cực đại lớn nhất trước khi kết luận M phân phối đều." },
      e: { title: "Cực đại theo từng lượt", lines: [
        ["np.maximum(a,b)", "NumPy so hai số cùng vị trí và giữ số lớn hơn. Kết quả là một mảng, mỗi lượt gieo có một cực đại."],
        ["== 6", "Hai dấu bằng kiểm tra bằng nhau. Mỗi lượt được đổi thành True hoặc False theo cực đại vừa tính."],
        ["np.mean(...)", "Lấy trung bình mảng điều kiện để ước lượng tần suất. Phân biệt với np.max(a), vốn lấy một cực đại của cả mảng a."],
      ] },
    },
    "6.2": {
      a: { title: "Nhận diện mô hình đếm", text: "X đếm số sinh viên trong một mẫu có cỡ cố định. Ghi rõ tổng số người, số sinh viên, số lượt chọn và việc một người có được chọn lại hay không." },
      b: { title: "Đúng một sinh viên", text: "Dùng tổ hợp vì thứ tự trong ban không quan trọng. Nhân số cách chọn một sinh viên với số cách chọn một giáo viên rồi chia số cách chọn hai người bất kỳ." },
      c: { title: "Rút có hoàn lại", text: "Gọi p là tỉ lệ sinh viên ban đầu. Hoàn lại giúp hai lượt có cùng p và độc lập. Đúng một sinh viên có thể xảy ra theo hai thứ tự, mỗi thứ tự có xác suất p(1 − p)." },
      d: { title: "Điều kiện của nhị thức", text: "Nhị thức cần số phép thử cố định, các lượt độc lập và cùng xác suất thành công. So thành phần còn lại nếu người đầu là giáo viên với khi người đầu là sinh viên." },
      e: { title: "Phân phối siêu bội trong SciPy", lines: [
        ["hypergeom.pmf(k, M, n, N)", "hypergeom mô tả lấy mẫu không hoàn lại. pmf là xác suất nhận đúng một số đếm k, khác với xác suất tích lũy."],
        ["M=5, n=3", "M là tổng số người trong danh sách. n là số người thuộc loại đang đếm, ở đây là sinh viên."],
        ["N=2, k=0", "N là số người được chọn. k là số sinh viên yêu cầu trong nhóm đã chọn. Chú ý k đứng đầu khi gọi pmf."],
      ] },
    },
    "6.3": {
      a: { title: "Ít nhất một cuộc", text: "X là số cuộc gọi. Biến cố đối của X ≥ 1 chỉ có X = 0. Thay k = 0 vào công thức Poisson, nhớ 0! = 1 và a là exp(−2)." },
      b: { title: "Ít nhất hai cuộc", text: "Biến cố đối gồm đúng hai trường hợp X = 0 và X = 1. Tính hai khối bằng tham số λ = 2 trước khi lấy phần bù." },
      c: { title: "Giờ được ghi nhận", text: "Gọi G là sự kiện có ít nhất một cuộc gọi. Muốn tìm tỉ lệ trong dữ liệu được ghi, dùng P(X = 1 và G) chia P(G). Mọi giờ có đúng một cuộc đều thuộc G." },
      d: { title: "Trung bình có điều kiện", text: "Hình dung một danh sách số cuộc theo giờ rồi gạch mọi số 0. So tổng số cuộc và số giờ dùng làm mẫu số trước và sau thao tác này." },
      e: { title: "Đuôi phải của Poisson", lines: [
        ["poisson", "Phân phối Poisson trong scipy.stats mô tả số sự kiện trong một khoảng có số sự kiện trung bình đã biết."],
        [".sf(k, mu)", "sf là xác suất vượt hẳn mốc k, tức 1 − P(X ≤ k). mu là trung bình của phân phối."],
        ["poisson.sf(1,2)", "Ở đây 1 là mốc và 2 là số cuộc trung bình mỗi giờ. Khi đổi dấu lớn hơn thành lớn hơn hoặc bằng, nhớ X nhận giá trị nguyên."],
      ] },
    },
    "7.1": {
      a: { title: "Chuẩn hóa mật độ", text: "c điều chỉnh chiều cao đồ thị f. Tổng diện tích dưới đường mật độ trên (0,1) phải bằng 1. Có thể dùng diện tích tam giác với đáy 1 và chiều cao c." },
      b: { title: "Diện tích bên trái", text: "Trước hết chọn c để diện tích toàn miền bằng 1. Sau đó lấy tích phân cx từ 0 đến mốc cần xét. Nguyên hàm theo x là cx²/2." },
      c: { title: "Hai mômen của X", text: "Kỳ vọng E(X) là tích phân x f(x), còn E(X²) là tích phân x² f(x) trên miền có mật độ. Tính từng số rồi lấy E(X²) trừ bình phương E(X)." },
      d: { title: "Chiều cao và diện tích", text: "f(x) là độ cao đường mật độ. Xác suất của một khoảng là diện tích dưới đường đó. Thử nghĩ đến một hình chữ nhật rất hẹp có diện tích bằng 1." },
      e: { title: "Bình phương trước khi lấy trung bình", lines: [
        ["X", "Mảng NumPy chứa nhiều giá trị quan sát từ cùng phân phối."],
        ["X**2", "Dấu `**` là phép nâng lũy thừa. Mỗi giá trị được bình phương riêng, vẫn giữ nguyên số phần tử."],
        ["np.mean(X**2)", "`mean` cộng các bình phương rồi chia cho số quan sát. So thứ tự với `np.mean(X)**2`, nơi cả mẫu được lấy trung bình trước."],
      ] },
    },
    "7.2": {
      a: { title: "Độ dài trên phân phối đều", text: "Với X đều trên [a,b], các đoạn cùng độ dài có xác suất bằng nhau. Lấy chiều dài phần bên phải mốc cần xét chia cho độ dài toàn đoạn." },
      b: { title: "Điểm chuẩn hóa", text: "μ là thời gian trung bình và σ là độ lệch chuẩn, cùng tính bằng giây. Lấy thời gian quan sát trừ μ rồi chia cho σ để biết mốc cách tâm bao nhiêu độ lệch chuẩn." },
      c: { title: "Đọc Φ", text: "Φ(z) là diện tích bên trái z dưới đường chuẩn tắc. Chuẩn hóa mốc thời gian thành z rồi xem đề hỏi phía trái hay phía phải trước khi dùng giá trị đã cho." },
      d: { title: "Xác suất đúng một độ dài", text: "X đo chiều dài liên tục. Hình dung khoảng hẹp bao quanh 1205 mm rồi thu chiều rộng về 0. Phân biệt diện tích của khoảng với độ cao mật độ tại mốc." },
      e: { title: "Đuôi phải của phân phối chuẩn", lines: [
        ["norm.sf(...)", "norm là phân phối chuẩn của SciPy. sf tính phần diện tích bên phải một mốc, còn cdf tính phần bên trái."],
        ["0.45", "Đối số đầu là mốc thời gian tính theo giây. Không cần chuẩn hóa trước khi đã truyền trung bình và độ lệch chuẩn gốc."],
        ["loc=0.4, scale=0.05", "loc là trung bình. scale là độ lệch chuẩn, không phải phương sai. Hai tham số cùng đơn vị với mốc."],
      ] },
    },
    "7.3": {
      a: { title: "Cận Chebyshev", text: "$\\bar{X}$ là trung bình của $n$ sản phẩm độc lập. Phương sai của $\\bar{X}$ là $\\dfrac{\\sigma^2}{n}$. Với mức lệch $a$, chia phương sai này cho $a^2$ để chặn xác suất lệch ít nhất $a$ về hai phía." },
      b: { title: "Sai số chuẩn", text: "$\\mathrm{SE}$ là độ lệch chuẩn của các trung bình mẫu nếu lặp lấy mẫu. Khi đề cho phương sai $\\sigma^2$, lấy căn để có $\\sigma$ rồi chia cho $\\sqrt{n}$." },
      c: { title: "Xấp xỉ trung bình bằng chuẩn", text: "CLT là định lý giới hạn trung tâm. Chuẩn hóa mốc bằng $\\dfrac{\\text{mốc} - \\mu}{\\mathrm{SE}}$ với $\\mathrm{SE}$ của trung bình. $\\Phi$ cho đuôi trái, nên xem có cần phần bù không." },
      d: { title: "Luật số lớn", text: "Phân biệt một phép đo $X_i$, tổng $S_n$ và trung bình $\\bar{X}$. Khi $n$ tăng, định luật mô tả khả năng $\\bar{X}$ lệch khỏi trung bình tổng thể quá một mức cố định." },
      e: { title: "Chọn trục trong NumPy", lines: [
        ["x.shape", "Kích thước (500, 100) nghĩa là 500 hàng và 100 cột. Mỗi hàng là một lần lấy mẫu."],
        ["x.mean(axis=1)", "axis xác định chiều bị gộp. Với axis=1, NumPy đi dọc các cột trong từng hàng để lấy trung bình."],
        ["axis=0", "Nếu đổi sang 0, các hàng được gộp cho mỗi cột. Xác định chiều còn giữ lại để đọc số kết quả."],
      ] },
    },
    "8.1": {
      a: { title: "Tần số làm trọng số", text: "Gọi fᵢ là số thẻ mang giá trị xᵢ. Mỗi thẻ có một phiếu nên giá trị xuất hiện fᵢ lần đóng góp xᵢ × fᵢ vào tổng. Chia cho số thẻ." },
      b: { title: "Trung vị dãy thẻ", text: "Đếm từng thẻ từ trái sang phải, kể cả số trùng. Với số thẻ chẵn, tìm hai vị trí giữa rồi lấy trung bình hai số ghi tại đó." },
      c: { title: "Biến cố ít nhất ba", text: "«Ít nhất» bao gồm cả giá trị tại ngưỡng. Đếm mọi thẻ đạt rồi chia cho số thẻ trong hộp, kể cả những thẻ mang số 0." },
      d: { title: "Thẻ và giá trị", text: "Phân biệt một thẻ vật lý với con số ghi trên thẻ. Xác suất của một số bằng tổng xác suất của tất cả các thẻ cùng mang số ấy." },
      e: { title: "Tần suất bằng một giá trị", lines: [
        ["x == 1", "NumPy so từng phần tử với 1. Kết quả là một mảng Boolean, nghĩa là mỗi vị trí nhận True hoặc False."],
        ["np.mean(...)", "True được tính là 1 và False là 0. Lấy trung bình trên tất cả thẻ, kể cả các thẻ trùng số."],
        ["np.sum(x==1)", "sum sẽ dừng ở số thẻ thỏa điều kiện. mean còn chia cho kích thước mẫu."],
      ] },
    },
    "8.2": {
      a: { title: "Nhánh có thể nhận tin", text: "Gọi L là có lỗi và T là nhận tin. Bản lỗi không thể nhận tin. Xác suất đi theo nhánh tốt rồi nhận tin là xác suất tốt nhân xác suất nhận tin khi tốt." },
      b: { title: "Phần bù của nhận tin", text: "Không nhận tin có hai đường đi, bản lỗi và bản tốt nhưng không được gửi tin. Có thể cộng hai nhánh hoặc lấy 1 trừ xác suất nhận tin." },
      c: { title: "Xác suất lỗi sau khi quan sát", text: "Gọi $N$ là không nhận tin. $P(L \\mid N)$ chỉ xét các bản thuộc $N$. Tử số cần cả lỗi lẫn không tin, mẫu số còn bao gồm bản tốt không nhận tin." },
      d: { title: "Điều kiện một chiều", text: "Quy tắc «có lỗi thì không nhận tin» có đảo ngược được không? Tìm một tình huống bản tốt cũng dẫn đến việc không nhận được thông báo." },
      e: { title: "Lọc bằng điều kiện phủ định", lines: [
        ["~tin", "Với mảng Boolean, dấu ~ đảo True thành False và ngược lại. Các vị trí được giữ là bản không nhận tin."],
        ["loi[~tin]", "Lấy giá trị của cột lỗi ở những vị trí đã giữ. Biến trong ngoặc quyết định nhóm được xét."],
        [".mean()", "Lấy số bản lỗi trong nhóm đã lọc chia kích thước nhóm đó. Mẫu số thay đổi nếu đổi chỗ hai mảng."],
      ] },
    },
    "8.3": {
      a: { title: "Kỳ vọng lợi nhuận", text: "Gọi X là lãi của một máy theo triệu đồng. Ghi số âm khi bị lỗ. Nhân mỗi mức lãi với xác suất tương ứng rồi cộng hai tích." },
      b: { title: "Phương sai lợi nhuận", text: "Tính riêng E(X²) bằng cách bình phương từng mức lãi trước khi nhân xác suất. Sau đó trừ E(X)². Đơn vị của kết quả là bình phương đơn vị tiền." },
      c: { title: "Chuẩn hóa lợi nhuận cả đợt", text: "S là tổng lợi nhuận. Đề đã cho trung bình và độ lệch chuẩn của S nên dùng trực tiếp để chuẩn hóa mốc 28. «Dưới» chỉ diện tích đuôi trái." },
      d: { title: "Từ số máy hỏng đến lãi", text: "Nếu K máy hỏng thì có 100 − K máy đạt. Viết riêng khoản thu từ máy đạt và khoản mất từ máy hỏng. Kiểm tra biểu thức ở K = 0 và K = 100." },
      e: { title: "Mô phỏng nhiều đợt bán", lines: [
        ["rng.binomial(100,.2,10000)", "Bộ sinh ngẫu nhiên mô phỏng 10.000 đợt. Mỗi đợt có 100 máy độc lập, xác suất hỏng mỗi máy là 0,2. k chứa số máy hỏng từng đợt."],
        ["100-3*k", "Nếu mọi máy đều đạt thì lãi 100 triệu. Mỗi máy hỏng chuyển từ lãi 1 sang lỗ 2, làm tổng giảm 3 triệu."],
        ["np.mean(100-3*k < 0)", "So tổng lãi từng đợt với 0. mean lấy tỉ lệ đợt thỏa điều kiện trong 10.000 lần mô phỏng."],
      ] },
    },
    "9.1": {
      a: { title: "Tâm khoảng t", text: "Gọi L và U là cận dưới và cận trên. Vì hai cận cách trung bình mẫu một khoảng bằng nhau, lấy trung điểm của L và U." },
      b: { title: "Biên sai số", text: "Biên E là khoảng cách từ tâm đến một cận. Chiều dài U − L gồm hai đoạn như vậy. Phân biệt E với toàn bộ độ rộng." },
      c: { title: "Khôi phục độ lệch chuẩn", text: "Khoảng $t$ có biên $E = t^* \\cdot \\dfrac{s}{\\sqrt{n}}$. Tính nửa độ rộng, chia cho mốc $t^*$ để được sai số chuẩn, rồi nhân $\\sqrt{n}$ để khôi phục $s$." },
      d: { title: "Chọn t hay z", text: "σ mô tả toàn bộ tổng thể, còn s được ước lượng từ mẫu. Với mẫu chuẩn độc lập, kiểm tra đại lượng nào đã biết khi chuẩn hóa trung bình. Việc dùng s làm thay đổi phân phối của thống kê." },
      e: { title: "Tìm phân vị trong SciPy", lines: [
        ["t.ppf(q, df)", "t là phân phối Student. ppf tìm mốc có diện tích bên trái bằng q. df là số bậc tự do. Với trung bình một mẫu, df = n − 1."],
        ["q", "Đổi mức tin cậy ra số thập phân. Lấy phần xác suất còn lại chia đều cho hai đuôi. Mốc dương nằm ngay trước phần đuôi phải."],
        ["norm.ppf(q)", "Đây là phân vị chuẩn tắc. Kiểm tra tên phân phối trong đề trước khi chọn hàm."],
      ] },
    },
    "9.2": {
      a: { title: "Ước lượng tỉ lệ", text: "$k$ là số vi mạch qua kiểm tra, $n$ là số được kiểm tra. $\\hat{p} = \\dfrac{k}{n}$ là tỉ lệ quan sát được. Dùng giá trị từ 0 đến 1 khi thay vào công thức." },
      b: { title: "Độ dao động của tỉ lệ", text: "$\\mathrm{SE}$ ước lượng độ lệch chuẩn của $\\hat{p}$ qua các mẫu cùng cỡ. Nhân $\\hat{p}$ với tỉ lệ trượt $1 - \\hat{p}$, chia cho $n$ rồi lấy căn bậc hai toàn bộ." },
      c: { title: "Cận dưới Wald", text: "Tâm là tỉ lệ mẫu $\\hat{p}$. Biên sai số bằng mốc $z^*$ nhân $\\mathrm{SE}$. Từ tâm đi về phía nhỏ hơn một đoạn đúng bằng biên." },
      d: { title: "Kiểm tra xấp xỉ", text: "Đếm riêng số vi mạch qua và trượt. So từng số với ngưỡng 10. Điều kiện về số đếm bổ sung cho giả định độc lập của các phép thử." },
      e: { title: "Đọc căn bậc hai trong NumPy", lines: [
        ["p, n", "Trong đoạn mã, p lưu tỉ lệ đạt của mẫu và n là cỡ mẫu. 1-p là tỉ lệ trượt."],
        ["p*(1-p)/n", "Dấu * là nhân, dấu / là chia. Biểu thức trong căn ước lượng phương sai của tỉ lệ mẫu."],
        ["np.sqrt(...)", "sqrt lấy căn bậc hai. Kiểm tra xem ngoài dấu căn có nhân thêm mốc z hay cộng trừ với tỉ lệ ban đầu không."],
      ] },
    },
    "9.3": {
      a: { title: "Tâm khoảng đối xứng", text: "Hai cận có dạng ước lượng trừ biên và ước lượng cộng biên. Cộng chúng để hai phần biên triệt tiêu, sau đó chia đôi. Đơn vị là phút." },
      b: { title: "Khoảng cách đến cận", text: "Từ cận dưới đến cận trên đi qua tâm, nên độ rộng bằng hai lần biên sai số. Đề hỏi một đoạn từ tâm đến cận." },
      c: { title: "Cỡ mẫu và độ chính xác", text: "Khi mốc và độ phân tán giữ nguyên, $\\dfrac{E_{\\text{mới}}}{E_{\\text{cũ}}} = \\sqrt{\\dfrac{n_{\\text{cũ}}}{n_{\\text{mới}}}}$. Lấy nửa độ rộng ban đầu rồi nhân với tỉ số này." },
      d: { title: "Ý nghĩa mức tin cậy", text: "Hình dung mỗi lần chọn 64 người lại dựng một khoảng mới. Thời gian chờ trung bình của tổng thể là mốc cố định. Theo dõi những khoảng đi qua mốc đó." },
      e: { title: "Đo độ bao phủ bằng mô phỏng", lines: [
        ["cover", "Mỗi vị trí ứng với một lần lấy mẫu và lập khoảng. True nếu khoảng đó chứa trung bình tổng thể μ, False nếu bỏ sót."],
        ["cover.mean()", "Đếm mỗi True là 1 rồi chia cho số khoảng đã lập. Đơn vị đếm ở đây là khoảng tin cậy, không phải bệnh nhân."],
      ] },
    },
    "10.1": {
      a: { title: "Dãy vị trí có thứ tự", text: "Mỗi lượt chọn lại từ đủ n vị trí vì có hoàn lại. Vẽ n ô theo thứ tự rút, ghi số lựa chọn của từng ô rồi dùng quy tắc nhân." },
      b: { title: "Từ vị trí sang giá trị", text: "Các số trong dãy rút là số thứ tự, bắt đầu từ 1 theo đề. Tra từng vị trí trong mẫu thời gian. Nếu vị trí lặp lại thì thời gian đó cũng xuất hiện nhiều lần." },
      c: { title: "Không xuất hiện lần nào", text: "Mỗi lượt phải tránh một vị trí trong n vị trí. Tìm xác suất tránh được ở một lượt, rồi nhân qua các lượt độc lập nhờ hoàn lại." },
      d: { title: "Lấy đủ không hoàn lại", text: "Hãy viết hai thứ tự khác nhau chứa đủ bốn vị trí. Xem phép đổi thứ tự có làm thay đổi tổng hay số hạng trong trung bình không." },
      e: { title: "Tạo mẫu bootstrap", lines: [
        ["rng.choice(x,4,replace=True)", "rng là bộ sinh số ngẫu nhiên của NumPy. choice chọn phần tử trong mảng dữ liệu gốc x."],
        ["4 và replace=True", "4 là số giá trị cần rút. True cho phép chọn lại vị trí vừa rút, nên mẫu có thể lặp hoặc thiếu một số giá trị gốc."],
        [".mean()", "Muốn có trung bình của một mẫu phải thêm thao tác này. Muốn có phân phối của trung bình cần lặp cả bước rút mẫu và tính trung bình."],
      ] },
    },
    "10.2": {
      a: { title: "Sai số chuẩn bootstrap", text: "Mỗi lần rút lại tạo ra một trung bình. SE bootstrap được ước lượng bằng độ lệch chuẩn của dãy trung bình đó. Phân biệt với độ lệch chuẩn tuổi thọ từng viên pin." },
      b: { title: "Khoảng theo phân vị", text: "Sắp các trung bình bootstrap theo thứ tự tăng. Khoảng giữa 95% chừa ra hai đuôi bằng nhau. Dùng trực tiếp các phân vị biên được cung cấp." },
      c: { title: "Khoảng đối xứng theo SE", text: "Tâm là trung bình mẫu ban đầu. Nhân mốc cho trước với sai số chuẩn bootstrap để được biên, rồi trừ khỏi tâm. Cách này khác cách đọc hai phân vị." },
      d: { title: "Số lần lấy mẫu lại", text: "n là số pin thực được đo. B là số lần lấy lại từ chính những pin ấy. Tăng B giúp ước lượng ổn định hơn khi chạy lại mô phỏng, nhưng lượng dữ liệu ban đầu vẫn giữ nguyên." },
      e: { title: "Đọc phân vị của mẫu bootstrap", lines: [
        ["m", "Mỗi phần tử là một trung bình từ một mẫu rút lại. Các phần tử dùng chung đơn vị giờ."],
        ["np.quantile(m, [q1, q2])", "NumPy lấy hai mốc theo thứ tự mức phân vị q1, q2 trong khoảng từ 0 đến 1. Với khoảng giữa 95%, chia phần dư đều hai đuôi."],
        ["np.mean(m), np.std(m)", "mean đo tâm và std đo độ phân tán. Mỗi lệnh này chỉ trả một số khi dùng mặc định trên mảng một chiều."],
      ] },
    },
    "10.3": {
      a: { title: "Hướng của giả thuyết", text: "p là tỉ lệ lỗi thật, p₀ là mốc tham chiếu. Viết H₁ theo điều người quản lý muốn kiểm tra trước khi lấy mẫu. Từ «giảm» quyết định hướng so sánh." },
      b: { title: "Số lỗi kỳ vọng", text: "Dưới H₀, mỗi sản phẩm có xác suất lỗi p₀. Với n sản phẩm, số lỗi kỳ vọng là n × p₀. Phân biệt số dự kiến theo mốc với số thực tế đã thấy." },
      c: { title: "So giá trị p với mức ý nghĩa", text: "P₀ chỉ xác suất tính theo H₀. Vì xét giảm, cộng cả trường hợp ít lỗi hơn và bằng mức đã thấy. Bác bỏ nếu xác suất đuôi này không vượt α." },
      d: { title: "Xấp xỉ hay tính chính xác?", text: "Tính n × p₀ và n × (1 − p₀) theo giả thuyết không. Nếu một số nhỏ hơn 10, quy tắc xấp xỉ chuẩn trong đề chưa thỏa. Có thể cộng xác suất nhị thức trực tiếp." },
      e: { title: "Chọn đúng đuôi nhị thức", lines: [
        ["binom", "Phân phối nhị thức trong SciPy. Với các lệnh ở đây, k là số lỗi quan sát, n là số sản phẩm và p là xác suất lỗi theo H₀."],
        ["cdf(k,n,p) và sf(k,n,p)", "cdf cộng từ 0 đến hết k. sf cộng các giá trị lớn hơn k. Hãy xét hướng giảm và nhớ đưa cả kết quả quan sát vào đuôi cần tính."],
        ["pmf(k,n,p)", "pmf chỉ lấy xác suất đúng k lỗi. Giá trị p của kiểm định còn xét những kết quả cực đoan hơn theo hướng đối thuyết."],
      ] },
    },
    "11.1": {
      a: { title: "Đổi đơn vị trước khi so", text: "μ là thời gian thoát trung bình của tổng thể. Đổi mốc phút sang giây bằng cách nhân 60. Dùng từ «vượt» để đặt hướng của H₁." },
      b: { title: "Thống kê một mẫu", text: "$\\bar{x}$ là trung bình mẫu, $\\mu_0$ là mốc đã đổi ra giây, $s$ là độ lệch chuẩn mẫu. Lấy $\\bar{x} - \\mu_0$ chia cho $\\dfrac{s}{\\sqrt{n}}$ để biết chênh lệch bằng bao nhiêu sai số chuẩn." },
      c: { title: "So hai miền bác bỏ", text: "Tính t từ số liệu. Kiểm định phía phải so t với mốc một phía, còn kiểm định hai phía so trị tuyệt đối của t với mốc hai phía. Xét từng phép so sánh riêng." },
      d: { title: "Chọn hướng trước khi xem mẫu", text: "α là xác suất bác bỏ nhầm H₀ khi H₀ đúng. Hãy hình dung người nghiên cứu nhìn dấu của t rồi mới chọn đuôi thuận lợi. Khi đó cả hai phía đều có cơ hội được chọn." },
      e: { title: "Đuôi phải của phân phối t", lines: [
        ["t.sf(u, df)", "Trong SciPy, t là phân phối Student. sf trả diện tích phía trên thống kê u. df là bậc tự do, bằng n − 1 cho trung bình một mẫu."],
        ["t.cdf(u, df)", "cdf cho phần bên trái u. Hai phần trái và phải của phân phối liên tục cộng thành 1."],
        ["2*t.sf(abs(u), df)", "abs lấy trị tuyệt đối. Nhân đôi đuôi tại độ lớn đó áp dụng cho kiểm định hai phía đối xứng. Xem đề yêu cầu mấy phía."],
      ] },
    },
    "11.2": {
      a: { title: "Tỉ lệ quan sát", text: "$\\hat{p}$ là số khách thích công thức mới chia cho số khách được hỏi. $p_0$ là tỉ lệ tham chiếu đặt trước. Hai đại lượng này đóng vai trò khác nhau." },
      b: { title: "Kỳ vọng theo mốc", text: "Dưới $H_0$, mỗi khách có xác suất thích bằng $p_0$. Nhân xác suất này với $n$ để được số người dự kiến. Số thực tế là dữ liệu dùng để so sánh sau đó." },
      c: { title: "Chuẩn hóa chênh lệch", text: "Lấy $\\hat{p} - p_0$ rồi chia toàn bộ hiệu cho $\\mathrm{SE}_0$ đã cho. Đổi các phần trăm về số thập phân để tử và mẫu cùng thang đo." },
      d: { title: "Kiểm định phía phải", text: "z cho biết tỉ lệ quan sát nằm cao hơn mốc bao nhiêu sai số chuẩn. Bằng chứng ủng hộ hướng tăng phải nằm bên phải ngưỡng bác bỏ." },
      e: { title: "Sai số chuẩn dưới giả thuyết không", lines: [
        ["p0 và n", "p0 ký hiệu tỉ lệ giả định khi H₀ đúng, n là số lần thử. Trong mã Python, .24 viết gọn cho 0.24."],
        ["p0*(1-p0)/n", "Tích hai xác suất đối nhau chia cỡ mẫu cho phương sai của tỉ lệ dưới giả thuyết đang xét."],
        ["np.sqrt(...)", "NumPy lấy căn bậc hai của cả biểu thức. Đối chiếu lần lượt tỉ lệ được dùng, cỡ mẫu và vị trí dấu căn của từng lựa chọn."],
      ] },
    },
    "11.3": {
      a: { title: "Sai loại I", text: "Xét tình huống μ đúng bằng giới hạn cho phép. Sai loại I là bác bỏ H₀ khi nó đúng. Tìm xác suất báo động trong đúng tình huống này." },
      b: { title: "Sai loại II", text: "Khi μ thực sự vượt giới hạn, β là xác suất hệ thống im lặng. Báo và không báo là hai kết quả đối nhau tại cùng một nhiệt độ." },
      c: { title: "Lực tại một mức cụ thể", text: "Lực là khả năng phát hiện khi giả thuyết không sai. Giữ μ tại 155°F và xét tỉ lệ phát hiện. Lực có thể thay đổi nếu đổi nhiệt độ thực." },
      d: { title: "Dịch sang tình huống thực", text: "Tách sự thật về nước thải khỏi quyết định của thiết bị. Sai loại II xảy ra khi có vi phạm thật nhưng phép thử không phát hiện được." },
      e: { title: "Tỉ lệ sự kiện đảo ngược", lines: [
        ["alarm", "Mỗi lượt mô phỏng ở 155°F trả True khi có báo động. Ở nhiệt độ này thực sự có vi phạm."],
        ["~alarm", "Dấu ~ phủ định từng phần tử Boolean. Ngoặc đơn buộc đảo kết quả trước khi lấy trung bình."],
        [".mean()", "Tính tỉ lệ True của mảng sau khi đảo. So với alarm.mean() để phân biệt xác suất bỏ sót với xác suất phát hiện."],
      ] },
    },
    "12.1": {
      a: { title: "Tác động cá thể", text: "Yᵢ(1) là điểm nếu người i học cách mới, Yᵢ(0) là điểm nếu học cách cũ. Tác động τᵢ lấy số đầu trừ số sau của cùng người. Giữ cả dấu âm nếu có." },
      b: { title: "ATE", text: "Average Treatment Effect là tác động trung bình trên toàn bộ người trong bảng. Tìm hiệu mới trừ cũ ở từng cặp, cộng các hiệu rồi chia cho tổng số người." },
      c: { title: "ATT", text: "Average Treatment Effect on the Treated là trung bình tác động ở người thực sự nhận can thiệp. Lọc nhóm nhận trước khi tính trung bình các hiệu cá thể." },
      d: { title: "So ATT với ATE", text: "ATC là tác động trung bình ở nhóm không nhận. ATE là trung bình có trọng số của ATT và ATC theo cỡ nhóm. Xem nhóm nào kéo mức chung lên hoặc xuống." },
      e: { title: "Chọn nhóm để tính tác động", lines: [
        ["d, z", "d chứa hiệu điểm mới trừ cũ của từng người. z là mảng chỉ báo cùng thứ tự, 1 nếu nhận can thiệp, 0 nếu không."],
        ["d[z==0]", "Dấu == so sánh từng vị trí. Ngoặc vuông lấy các tác động thỏa điều kiện, không thay các giá trị còn lại bằng số 0."],
        [".mean()", "Chia tổng tác động đã lọc cho số người được giữ lại. Phân biệt tác động của một nhóm với trung bình trên tất cả cá nhân."],
      ] },
    },
    "12.2": {
      a: { title: "Ảnh hưởng giữa các cá nhân", text: "Giả sử giữ nguyên can thiệp của một người và chỉ đổi can thiệp của hàng xóm. Nếu kết quả người đó thay đổi thì mô hình chỉ dùng can thiệp của chính họ đã bỏ sót điều gì?" },
      b: { title: "Yếu tố gây nhiễu", text: "Một yếu tố có trước điều trị có thể đồng thời tác động đến quyết định chọn thuốc và kết quả sức khỏe. Hãy kiểm tra dữ liệu có ghi yếu tố đó để điều chỉnh không." },
      c: { title: "Khả năng nhận can thiệp", text: "Với mỗi nhóm đặc điểm $X$, xét khả năng nhận thuốc mới $P(Z = 1 \\mid X)$. Phân biệt trường hợp quy định cấm với tình cờ chưa quan sát người nhận trong mẫu nhỏ." },
      d: { title: "Thiếu chồng lấn do quy định", text: "Đặt câu hỏi một người mới thuộc đúng tầng này có được phép nhận thuốc mới không. Tăng số người quan sát không làm thay đổi quy tắc phân thuốc." },
      e: { title: "Kiểm tra chồng lấn trong pandas", lines: [
        ["df.groupby(\"tang\")", "Tách người theo từng tầng đặc điểm nền. Mỗi tầng được tính riêng."],
        [".Z.mean()", "Z là cột 0 hoặc 1. Trung bình là tỉ lệ nhận thuốc mới trong số người có dữ liệu Z ở tầng đó."],
        ["Giá trị 0", "Phân biệt tỉ lệ quan sát trong mẫu với xác suất thật. Muốn kết luận một phương án bị cấm, cần xem thêm quy định chọn thuốc."],
      ] },
    },
    "12.3": {
      a: { title: "Đơn vị ghép cặp", text: "Mỗi vận động viên thử cả hai áo. Ghép thời gian hai lượt theo mã người. Số cặp được xác định bởi số người có đủ hai lần đo." },
      b: { title: "Thứ tự phép trừ", text: "Gọi Dᵢ là thời gian áo nano trừ thời gian áo thường của cùng người. Với môn bơi, thời gian ít hơn biểu thị nhanh hơn, nên cần diễn giải cả dấu của hiệu." },
      c: { title: "Cân bằng thứ tự", text: "Có hai trình tự, nano trước hoặc áo thường trước. Mỗi người chỉ theo một trình tự dù bơi hai lượt. Chia số người cho số trình tự." },
      d: { title: "Tác động của lượt bơi", text: "Lượt sau có thể chịu ảnh hưởng của mệt mỏi hoặc làm quen. Xem yếu tố nào đi cùng loại áo nếu ai cũng mặc nano ở lượt đầu." },
      e: { title: "Hoán vị để chia nhóm", lines: [
        ["ids", "Danh sách mã người, mỗi người có một mã duy nhất."],
        ["rng.permutation(ids)", "NumPy xáo thứ tự toàn bộ mã. Mỗi mã xuất hiện trong hoán vị đúng số lần có trong danh sách gốc."],
        ["[:10]", "Cắt từ đầu đến trước chỉ số 10. Python đếm từ 0. Các mã còn lại có thể nhận thứ tự mặc áo ngược lại."],
      ] },
    },
    "13.1": {
      a: { title: "Phân bổ đều", text: "Đơn vị được gán là từng tình nguyện viên. Mỗi người chỉ ở một nhóm. Chia số người đã tuyển cho số nhóm có cùng quy mô." },
      b: { title: "Từ mẫu ra tổng thể", text: "Chọn mẫu quyết định ai đại diện cho tổng thể. Gán can thiệp quyết định ai được điều trị trong mẫu. Xem khảo sát đã thực hiện bước nào." },
      c: { title: "Hai bước ngẫu nhiên", text: "Muốn suy rộng, cần quan tâm cơ chế tuyển người. Muốn so tác động nhân quả, cần kiểm soát sự khác biệt ban đầu giữa các nhóm điều trị. Xét riêng từng mục tiêu." },
      d: { title: "Giới hạn của mẫu tự nguyện", text: "Hình dung người từ chối tham gia có đặc điểm khác người đồng ý. Việc chia nhóm diễn ra trong số người đã đăng ký. Hãy xét ai không có mặt ở bước này." },
      e: { title: "Nhận diện bước ngẫu nhiên", lines: [
        ["ids", "Đây là danh sách những người đã được tuyển. Xác định danh sách này được lập trước hay sau khi chọn nhóm điều trị."],
        ["rng.permutation(ids)", "Xáo ngẫu nhiên thứ tự các mã sẵn có. Hàm không đưa người ngoài danh sách vào nghiên cứu."],
        ["[:10]", "Lấy 10 mã đầu sau khi xáo. Để gọi tên bước này, xem những người được lấy sẽ gia nhập nghiên cứu hay nhận một phương án điều trị."],
      ] },
    },
    "13.2": {
      a: { title: "So sánh trong một tầng", text: "Tầng là nhóm có cùng đặc điểm nền, ở đây là nhóm tuổi. Dùng hai trung bình huyết áp của người đến 65 tuổi. Giữ đúng thứ tự mới trừ cũ và đơn vị mmHg." },
      b: { title: "Mẫu số theo thuốc", text: "Giữ những người dùng thuốc cũ của cả hai tầng tuổi. Đếm số trên 65 trong nhóm này, rồi chia cho tổng số người dùng thuốc cũ." },
      c: { title: "Chồng lấn quan sát được", text: "Đánh dấu tầng nào có ít nhất một người dùng mỗi loại thuốc. Trong các tầng đủ cả hai, cộng số người của cả hai phương án." },
      d: { title: "Thiếu nhóm đối chiếu", text: "Muốn tính hiệu trong từng tầng, cần cả trung bình của thuốc mới và trung bình của thuốc cũ. Xem ô nào trong bảng tuổi và thuốc không có dữ liệu để ước lượng." },
      e: { title: "Bảng chéo trong pandas", lines: [
        ["pd.crosstab(...)", "pd là pandas. crosstab lập bảng chéo giữa các biến phân loại. Mặc định mỗi ô đếm số hàng dữ liệu có tổ hợp tương ứng."],
        ["df.tuoi_nhom", "Đối số thứ nhất cung cấp nhãn hàng. Mỗi hàng ứng với một nhóm tuổi."],
        ["df.thuoc", "Đối số thứ hai cung cấp nhãn cột. So hai ô cùng hàng để xem cả hai loại thuốc có được quan sát trong tầng đó không."],
      ] },
    },
    "13.3": {
      a: { title: "Chiều của tác động", text: "Trong khối thấp, đọc số trước là điểm mới, số sau là điểm cũ. Lấy mới trừ cũ, không lấy trị tuyệt đối vì dấu cho biết hướng thay đổi." },
      b: { title: "Trung bình theo người", text: "$\\Delta_g$ là hiệu điểm mới trừ cũ ở khối $g$. Nhân từng hiệu với số người trong khối, cộng các tích rồi chia tổng số người. Khối đông hơn đóng góp nhiều hơn." },
      c: { title: "Trung bình theo khối", text: "Mỗi khối đóng góp đúng một hiệu dù số người khác nhau. Tính ba hiệu, giữ dấu của khối thấp rồi chia tổng cho số khối." },
      d: { title: "Đổi quần thể đích", text: "Hãy giữ nguyên hiệu điểm trong từng khối và thử tăng tỉ trọng khối có hiệu âm. Xem đại lượng nào trong tổng có trọng số đã thay đổi." },
      e: { title: "Trung bình có trọng số trong NumPy", lines: [
        ["np.average([6,4,-2],weights=[3,5,2])", "average ghép từng giá trị với trọng số cùng vị trí. Dấu âm của giá trị cuối vẫn được giữ khi nhân."],
        ["weights", "Trọng số biểu thị mức đóng góp tương đối. Hàm chia tổng các tích cho tổng trọng số, nên các trọng số đầu vào không cần cộng thành 1."],
        ["wᵢ / Σw", "Muốn đọc phần trăm đóng góp của một khối, lấy trọng số của khối chia tổng trọng số rồi nhân 100."],
      ] },
    },
    "13.4": {
      a: { title: "Điểm phần trăm", text: "Chia số chuyển đổi từng giao diện cho số người của giao diện đó. Lấy tỉ lệ B trừ tỉ lệ A rồi nhân 100. Chỉ chia thêm cho tỉ lệ A nếu đề hỏi mức tăng tương đối." },
      b: { title: "Tỉ lệ dưới H₀", text: "Giả thuyết không đặt hai tỉ lệ tổng thể bằng nhau. Ước lượng tỉ lệ chung bằng tổng số chuyển đổi hai nhóm chia tổng số người hai nhóm." },
      c: { title: "Thống kê z gộp", text: "Tử số là tỉ lệ B trừ tỉ lệ A ở dạng thập phân. Chia cho SE gộp được cho trong đề. Nếu vừa tính bằng điểm phần trăm, đổi lại trước khi chia." },
      d: { title: "Phạm vi kết luận", text: "Kiểm định hai phía so độ lớn của z với ngưỡng. Xác định đúng biến được đo trong thử nghiệm. Tỉ lệ chuyển đổi và doanh thu là hai đại lượng khác nhau." },
      e: { title: "Hiệu liên tiếp trong NumPy", lines: [
        ["np.array([90,126])/1200", "array tạo mảng theo thứ tự A rồi B. Dấu / chia riêng từng phần tử cho 1200 để tạo mảng tỉ lệ p."],
        ["np.diff(p)", "diff lấy phần tử sau trừ phần tử ngay trước. Với hai tỉ lệ, kết quả là mảng có một phần tử."],
        ["[0] và 100*", "Chỉ số 0 lấy phần tử đầu. Nhân hiệu tỉ lệ với 100 để đọc theo điểm phần trăm. Tăng tương đối còn cần một bước chia cho mức gốc."],
      ] },
    },
    "13.5": {
      a: { title: "Cách chọn người ban đầu", text: "Thuần tập bắt đầu từ nhóm phơi nhiễm và theo dõi bệnh mới. Bệnh–chứng bắt đầu từ tình trạng bệnh rồi nhìn lại phơi nhiễm. Đọc cách lập nhóm của từng nghiên cứu." },
      b: { title: "Tỉ số nguy cơ RR", text: "Nguy cơ là số ca mắc mới chia cho số người có nguy cơ ban đầu trong cùng nhóm. RR lấy nguy cơ ở người phơi nhiễm chia nguy cơ ở người không phơi nhiễm." },
      c: { title: "Tỉ số odds OR", text: "Odds phơi nhiễm bằng số từng phơi nhiễm chia số chưa phơi nhiễm trong cùng nhóm. Trừ số đã phơi khỏi tổng để tìm số chưa phơi. Chia odds của ca bệnh cho odds của chứng." },
      d: { title: "Tỉ lệ trong mẫu bệnh–chứng", text: "Tìm xem số ca và số chứng là kết quả theo dõi tự nhiên hay số người được tuyển theo từng tình trạng. Thử đổi số chứng được tuyển và xem tỉ lệ ca trong mẫu có đổi không." },
      e: { title: "Đọc phép tính trên bảng 2 × 2", lines: [
        ["a, b, c, d", "Python gán lần lượt bốn giá trị cho bốn biến. a, b thuộc nhóm ca bệnh. c, d thuộc nhóm chứng. Trong mỗi nhóm, số đã phơi đứng trước."],
        ["a/b và c/d", "Dấu / là phép chia. Mỗi thương tính odds phơi nhiễm trong một nhóm. Mẫu số của odds là số chưa phơi nhiễm."],
        ["OR", "Muốn so ca với chứng, chia odds thứ nhất cho odds thứ hai. Khi rút gọn phép chia hai phân số, đảo phân số thứ hai rồi nhân. Dấu * là phép nhân."],
      ] },
    },
    "14.1": {
      a: { title: "Bậc tự do Pearson", text: "n đếm số cặp quan sát độc lập. Kiểm định tương quan có thể xem qua hồi quy đơn ước lượng hệ số chặn và hệ số góc. Trừ hai tham số khỏi số cặp." },
      b: { title: "Bình phương thống kê", text: "r là tương quan mẫu, n là số cặp. Bình phương cả hai vế để bỏ căn. Khi đó tử số là r² nhân (n − 2) và mẫu số là 1 − r²." },
      c: { title: "So mốc hai phía", text: "Mốc dương đã cho là ngưỡng cho độ lớn của t. Vùng bác bỏ gồm hai đuôi đối xứng, nên so trị tuyệt đối của t với ngưỡng." },
      d: { title: "Tương quan tổng thể", text: "ρ là hệ số tương quan tuyến tính của tổng thể, r là giá trị tính từ mẫu. Xem giả thuyết đang kiểm tra ρ bằng 0 hay đang đo tác động của một can thiệp." },
      e: { title: "Giá trị p hai phía", lines: [
        ["abs(u)", "abs lấy trị tuyệt đối. Thống kê âm và dương cách 0 như nhau đều cực đoan như nhau trong kiểm định này."],
        ["t.sf(v, df)", "SciPy trả xác suất đuôi phải trên mốc v của phân phối Student. Với Pearson, df là số cặp trừ 2."],
        ["sf và pdf", "sf đo diện tích, pdf đo độ cao mật độ tại một điểm. Phân phối t đối xứng nên hai đuôi ngoài ±abs(u) có diện tích bằng nhau."],
      ] },
    },
    "14.2": {
      a: { title: "Phần biến thiên do A giải thích", text: "$\\mathrm{RSS}_A$ cộng bình phương phần dư của mô hình đầu. $\\mathrm{TSS}$ đo tổng biến thiên quanh trung bình. $\\dfrac{\\mathrm{RSS}_A}{\\mathrm{TSS}}$ là phần còn lại, nên lấy phần bù để ra $R^2$." },
      b: { title: "Đánh giá B trên cùng mẫu", text: "Chọn $\\mathrm{RSS}$ thứ hai và giữ nguyên $\\mathrm{TSS}$ vì dữ liệu thật không đổi. Lấy $1$ trừ tỉ lệ giữa sai số bình phương của B và tổng biến thiên." },
      c: { title: "Đổi thang đo", text: "Gọi $c$ là hệ số đổi kg sang g. Cả $y$ và $\\hat{y}$ đều nhân $c$ nên hiệu của chúng cũng nhân $c$. $\\mathrm{RSS}$ cộng các hiệu đã bình phương, vì vậy phải xét $c^2$." },
      d: { title: "So R² của hai mô hình", text: "Khi cùng dữ liệu thật, hai mô hình có chung $\\mathrm{TSS}$. Xem $1 - \\dfrac{\\mathrm{RSS}}{\\mathrm{TSS}}$ thay đổi thế nào khi $\\mathrm{RSS}$ giảm. Phạm vi so sánh là chính mẫu đang có." },
      e: { title: "Đọc biểu thức đánh giá dự đoán", lines: [
        ["y - pred", "NumPy trừ theo từng vị trí. `y` chứa giá trị thật, `pred` chứa dự đoán tương ứng. Hiệu là phần dư."],
        ["((y-pred)**2).sum()", "`**2` bình phương từng phần dư. `sum` cộng các bình phương thành $\\mathrm{RSS}$."],
        ["((y-y.mean())**2).sum()", "`mean` lấy trung bình giá trị thật. Trừ trung bình, bình phương rồi cộng cho tổng biến thiên $\\mathrm{TSS}$."],
        ["1 - ...", "Dấu `/` lấy tỉ số giữa hai tổng. Phép trừ ngoài cùng lấy phần bù của tỉ lệ sai số so với dự đoán hằng bằng trung bình."],
      ] },
    },
    "14.3": {
      a: { title: "RSE của mẫu A", text: "RSS là tổng bình phương phần dư. Lấy RSS của A chia cho số quan sát của A trừ hai tham số đã khớp, rồi lấy căn. Kết quả trở về đơn vị kg." },
      b: { title: "RSE của mẫu B", text: "Dùng riêng n và RSS của B. Đặt trọn n − 2 ở mẫu số trước khi khai căn. Nếu dừng trước bước lấy căn thì đơn vị vẫn là kg²." },
      c: { title: "So sai số theo kg", text: "Tính RSE riêng từ mỗi cặp (n, RSS) rồi lấy RSE của B trừ RSE của A. Không trừ trực tiếp hai RSS vì chúng ở thang bình phương và có cỡ mẫu khác nhau." },
      d: { title: "Ảnh hưởng của cỡ mẫu", text: "RSS cộng dồn sai số, còn RSE tính theo bậc tự do còn lại. So các thương RSS/(n − 2) trước khi lấy căn để thấy vai trò của mẫu số." },
      e: { title: "Tính trên hai mảng NumPy", lines: [
        ["n, rss", "Hai mảng xếp các mô hình cùng thứ tự. Các phép toán tương ứng ghép phần tử cùng vị trí."],
        ["n - 2", "Hồi quy đơn có hệ số chặn ước lượng hai tham số. Phép trừ này tạo mảng bậc tự do phần dư."],
        ["np.sqrt(...)", "sqrt lấy căn từng phần tử. Kiểm tra ngoặc để bảo đảm phép chia tổng bình phương cho bậc tự do nằm trọn bên trong căn."],
      ] },
    },
    "15.1": {
      a: { title: "Chọn theo lỗi kiểm tra", text: "RMSE đo độ lớn sai số theo đơn vị của kết quả. Đọc hàng kiểm tra, tìm giá trị thấp nhất rồi đối chiếu vị trí với dãy bậc. Đề hỏi bậc của mô hình." },
      b: { title: "Khoảng cách giữa hai lỗi", text: "Cố định bậc 8 trước khi lấy số từ hai dãy. Lấy lỗi trên tập kiểm tra trừ lỗi trên tập huấn luyện của chính mô hình đó." },
      c: { title: "Từ RMSE về RSS", text: "RMSE là căn của trung bình bình phương sai số. Bình phương để bỏ căn rồi nhân số điểm kiểm tra để đổi trung bình về tổng. Chọn đúng lỗi kiểm tra của bậc 4." },
      d: { title: "Dấu hiệu quá khớp", text: "Đọc từng bước tăng bậc. Tìm bước có lỗi huấn luyện giảm trong khi lỗi trên dữ liệu chưa dùng để khớp lại tăng." },
      e: { title: "Tìm vị trí nhỏ nhất trong NumPy", lines: [
        ["b = np.array([2,4,8])", "b lưu các bậc mô hình cùng thứ tự với dãy sai số kiểm tra."],
        ["np.argmin(...)", "argmin trả chỉ số của giá trị nhỏ nhất, đếm từ 0. np.min sẽ trả chính giá trị nhỏ nhất."],
        ["b[...]", "Dùng chỉ số vừa tìm để tra phần tử trong mảng b. Phân biệt ba đại lượng là lỗi, vị trí và bậc mô hình."],
      ] },
    },
    "15.2": {
      a: { title: "Từ log-odds đến xác suất", text: "η là logarit tự nhiên của odds. Thay x vào biểu thức tuyến tính trước, rồi tính p = 1/(1 + exp(−η)). Nhớ exp(0) bằng 1." },
      b: { title: "Hệ số nhân của odds", text: "Nếu x tăng Δx, log-odds tăng 0,08 × Δx. Lấy hàm mũ của mức tăng này để đổi từ hiệu log-odds sang tỉ số odds sau và trước." },
      c: { title: "Giải ngược ngưỡng", text: "Đổi xác suất yêu cầu p thành odds p/(1 − p), sau đó lấy ln để tìm ngưỡng η. Giải bất đẳng thức theo x và làm tròn lên vì cần số nguyên nhỏ nhất." },
      d: { title: "Diễn giải hệ số logistic", text: "Hệ số của x nằm trong phương trình của η. Khi tăng x một đơn vị, η thay đổi theo phép cộng, odds theo phép nhân. Mức thay đổi của xác suất còn phụ thuộc điểm bắt đầu." },
      e: { title: "Hàm logistic trong NumPy", lines: [
        ["eta", "Tên biến Python của η, tức logarit tự nhiên của p/(1 − p). Giá trị này có thể âm, bằng 0 hoặc dương."],
        ["np.exp(eta)", "exp tính e mũ eta. Kết quả này là odds. Để về xác suất, lấy odds chia cho tổng của 1 và odds."],
        ["-eta và np.log(...)", "Dấu trừ đổi dấu trước khi lấy hàm mũ. log là logarit tự nhiên. Thử kiểm tra biểu thức nào cho p = 0,5 tại eta = 0 và tăng khi eta tăng."],
      ] },
    },
    "15.3": {
      a: { title: "Gán nhãn theo ngưỡng", text: "Đọc từng xác suất theo thứ tự. Ghi 1 nếu đạt hoặc vượt mốc, ghi 0 nếu thấp hơn. Chưa cần dùng nhãn thật ở bước dự đoán." },
      b: { title: "Tỉ lệ phân loại sai", text: "Đối chiếu nhãn dự đoán với nhãn thật ở cùng vị trí. Đếm cả dương giả và âm giả rồi chia cho tổng số trường hợp, kể cả các trường hợp đúng." },
      c: { title: "Tổn thất theo loại lỗi", text: "FP là số lần dự đoán 1 khi thật là 0. FN là số lần dự đoán 0 khi thật là 1. Sau khi áp ngưỡng, nhân từng số lỗi với mức phí tương ứng rồi cộng." },
      d: { title: "Đổi ngưỡng dự đoán", text: "Tìm những xác suất đạt mốc mới nhưng vẫn thấp hơn mốc cũ. Chỉ các vị trí đó đổi từ 0 sang 1. Xem nhãn thật tại đó để biết loại lỗi thay đổi." },
      e: { title: "Ghép điều kiện để đếm lỗi", lines: [
        ["p >= .3", "p là mảng xác suất. Dấu >= kiểm tra từng phần tử có đạt ngưỡng 0,3, kể cả bằng ngưỡng."],
        ["y == 0", "y là mảng nhãn thực. Hai dấu bằng tạo điều kiện đúng tại các vị trí thuộc lớp âm thật."],
        ["(...) & (...)", "Dấu & giữ những vị trí thỏa đồng thời hai điều kiện. Cần ngoặc quanh từng phép so sánh."],
        [".sum()", "Cộng các giá trị Boolean, mỗi True đóng góp 1. Kết quả là số trường hợp, chưa chia cho tổng số quan sát."],
      ] },
    },
  };

  return (group, part, choices) => {
    const key = group.week + '.' + group.topic;
    const hint = hints[key][part];
    const countOnly = key === '1.1' && 'abe'.includes(part);
    const formula = countOnly ? String.raw`N=\sum_i n_i` : group.formula;
    const legend = countOnly ? 'nᵢ đếm lượt đo của pin i. N là tổng số lượt.' : group.legend;
    const principle = hint.text || hint.title;
    if (!formula) return { hint, principle };
    const machine = choices
      ? 'Đọc dữ kiện và đối chiếu công thức bằng tay.'
      : 'MENU 1 → Tính toán · Có thể giữ phân số khi tính tay.';
    return { hint, principle, formula, legend, machine };
  };
})();
