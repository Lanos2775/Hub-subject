// Dữ liệu bài tập tự luận mẫu (có lời giải trình bày chuẩn) trích từ MAT1052 Study Hub (GK2: 37 dạng).
window.XSTK_GK2_HUB = {
  "1.1": {
    "dang": "1.1",
    "week": 1,
    "title": "Chọn đơn vị quan sát và tổ chức khung dữ liệu",
    "stem": "Một nhóm nghiên cứu đo thời gian gõ lại một đoạn văn của 30 người. Theo kế hoạch, mỗi người thực hiện 4 lượt ở từng mức 40, 55 và 70 dB. Dữ liệu thực có đủ 4 lượt ở mỗi mức 40 và 55 dB, nhưng ở 70 dB mỗi người chỉ có 3 lượt đo.",
    "parts": [
      {
        "q": "Đề xuất cấu trúc một khung dữ liệu trong đó mỗi hàng là một lượt đo thực có: nêu tên và ý nghĩa các cột cần thiết, chỉ ra cột hoặc tổ hợp cột nhận diện duy nhất một lượt đo. Phân biệt một lượt đo với một người tham gia.",
        "a": "Các cột: `ma_nguoi` (mã người), `muc_on` (mức ồn), `luot` (số thứ tự lượt trong mức đó), `thoi_gian` (thời gian gõ). Tổ hợp (`ma_nguoi`, `muc_on`, `luot`) nhận diện duy nhất một hàng. Một người ứng với 11 hàng, nên số hàng không phải số người."
      },
      {
        "q": "Tính số hàng của khung dữ liệu ở ý a. Nếu lập bảng tóm tắt có một hàng cho mỗi cặp (người tham gia, mức ồn), bảng đó có bao nhiêu hàng?",
        "a": "Khung dữ liệu có $30(4+4+3)=330$ hàng. Bảng tóm tắt có $30\\times3=90$ hàng."
      },
      {
        "q": "Mô tả cách tính một giá trị thời gian gõ trung bình cho mỗi người sao cho ba mức có trọng số bằng nhau. So sánh với cách lấy trung bình trực tiếp tất cả các lượt đo thực có của người đó.",
        "a": "Tính trung bình riêng ở từng mức rồi lấy trung bình cộng của ba số đó, mỗi mức có trọng số $\\dfrac13$. Lấy trung bình trực tiếp 11 lượt thì ba mức có trọng số $\\dfrac{4}{11},\\ \\dfrac{4}{11},\\ \\dfrac{3}{11}$, nên mức 70 dB được tính nhẹ hơn."
      },
      {
        "q": "Hai cách tính có thể khác nhau vì đâu?\n Mức ồn được lưu bằng số.\n Số lượt đo ở ba mức khác nhau.\n Mỗi người đều được đo ở đủ ba mức.",
        "a": "B. Nếu ba mức có số lượt bằng nhau thì hai cách cho cùng kết quả."
      }
    ]
  },
  "1.2": {
    "dang": "1.2",
    "week": 1,
    "title": "Phân biệt kiểu biến thống kê với kiểu lưu trữ",
    "stem": "Một thư viện lưu mã thẻ, loại thẻ, số lượt mượn, số ngày giữ sách trung bình và việc có trả sách trễ hạn trong tháng. Bảng dưới là một trích đoạn.\n Mã thẻ Loại thẻ Số lượt mượn Số ngày giữ sách Trễ hạn \n $201$ thường $3$ $12$ có \n $202$ thường $1$ $5{,}5$ không \n $203$ ưu tiên $5$ $8{,}5$ có \n $204$ ưu tiên $0$ — không \n $205$ ưu tiên $7$ $10$ có",
    "parts": [
      {
        "q": "Phân loại từng biến trong năm cột theo ý nghĩa thống kê (phân loại hoặc số; với biến phân loại nêu danh nghĩa/thứ bậc, với biến số nêu rời rạc/liên tục). Giải thích sự khác nhau giữa số 0 ở cột số lượt mượn và dấu thiếu ở cột số ngày giữ sách.",
        "a": "Mã thẻ: phân loại danh nghĩa. Loại thẻ: phân loại danh nghĩa (thứ bậc nếu coi ưu tiên cao hơn thường). Số lượt mượn: số, rời rạc. Số ngày giữ sách: số, liên tục. Trễ hạn: phân loại danh nghĩa, hai giá trị. Số 0 là giá trị đếm được: bạn đọc đó không mượn lượt nào. Dấu — nghĩa là không có giá trị để ghi, không phải bằng 0."
      },
      {
        "q": "Trong bảng đã cho, tính tỷ lệ trễ hạn riêng cho mỗi loại thẻ. Tính số lượt mượn trung bình của nhóm ưu tiên trước và sau khi loại mọi hàng có ô thiếu.",
        "a": "Tỷ lệ trễ hạn: thường $\\dfrac{1}{2}$, ưu tiên $\\dfrac{2}{3}$. Số lượt mượn trung bình của nhóm ưu tiên: trước khi loại $4$, sau khi loại $6$."
      },
      {
        "q": "Nếu dùng bảng sau khi loại hàng thiếu để mô tả toàn bộ nhóm ưu tiên, loại bạn đọc nào có thể bị bỏ sót? Dựa vào hàng bị loại để giải thích.",
        "a": "Bỏ sót những bạn đọc thuộc nhóm ưu tiên không mượn lượt nào. Hàng mã 204 bị loại vì thiếu số ngày giữ sách, mà số ngày giữ sách thiếu chính vì số lượt mượn bằng 0. Bỏ hàng này làm số lượt mượn trung bình cao lên."
      },
      {
        "q": "Nếu đổi các mã 201–205 thành chữ cái A, B, C,… thì kết quả nào thay đổi?\n Số bạn đọc thuộc nhóm ưu tiên.\n Tỷ lệ trễ hạn của mỗi loại thẻ.\n Giá trị trung bình số học của cột mã không còn tính được.",
        "a": "C. Mã chỉ dùng để nhận diện nên đổi nhãn không ảnh hưởng các phép đếm và tỷ lệ."
      }
    ]
  },
  "1.3": {
    "dang": "1.3",
    "week": 1,
    "title": "Phân biệt khẳng định mô tả, khái quát hóa, liên hệ, nhân quả và dự đoán",
    "stem": "Một công ty đăng phiếu khảo sát tự nguyện về số giờ đào tạo và điểm đánh giá công việc (thang 5).\n Số giờ đào tạo Số nhân viên Điểm đánh giá trung bình \n Dưới 10 $100$ $3{,}7$ \n Từ 10 đến 20 $60$ $4$ \n Trên 20 $70$ $4{,}1$",
    "parts": [
      {
        "q": "Tính điểm đánh giá trung bình của toàn bộ người trả lời theo đúng trọng số.",
        "a": "$\\dfrac{100\\cdot3{,}7+60\\cdot4+70\\cdot4{,}1}{230}=\\dfrac{897}{230}=3{,}9$."
      },
      {
        "q": "Dựa vào bảng, viết một khẳng định mô tả về người trả lời, một khẳng định liên hệ giữa số giờ đào tạo và điểm đánh giá, và một câu hỏi dự đoán điểm đánh giá cho một nhân viên mới.",
        "a": "Mô tả: trong 230 người trả lời, 60 người thuộc nhóm “Từ 10 đến 20”. Liên hệ: trong số người trả lời, nhóm có số giờ đào tạo nhiều hơn có điểm đánh giá trung bình cao hơn. Dự đoán: một nhân viên chưa có điểm đánh giá, thuộc nhóm “Trên 20”, có thể đạt điểm đánh giá khoảng bao nhiêu? Chấp nhận cách viết khác nếu đúng loại."
      },
      {
        "q": "Nêu loại dữ liệu cần bổ sung để có cơ sở suy rộng kết quả về điểm đánh giá ra toàn công ty. Giải thích vì sao bảng tự nguyện hiện có chưa đủ.",
        "a": "Cần dữ liệu từ một mẫu chọn ngẫu nhiên trong danh sách nhân viên toàn công ty và theo dõi tỷ lệ không trả lời. Bảng hiện có chỉ gồm người tự nguyện; họ có thể khác những người không trả lời về cả số giờ đào tạo lẫn điểm đánh giá."
      },
      {
        "q": "Kết luận nào được bảng hỗ trợ trực tiếp?\n Điểm đánh giá của một người mới ở nhóm giữa chắc chắn bằng 4.\n Trong số người trả lời, điểm đánh giá trung bình tăng qua ba nhóm.\n Đào tạo thêm giờ sẽ làm điểm của mỗi nhân viên tăng.",
        "a": "B. Bảng chỉ cho trung bình từng nhóm của người trả lời, không cho thấy tác động lên từng người hay giá trị của người mới."
      }
    ]
  },
  "2.1": {
    "dang": "2.1",
    "week": 2,
    "title": "Lập bảng tần số và chọn mẫu số khi tính tỷ lệ",
    "stem": "Một xưởng kiểm tra sản phẩm của hai dây chuyền.\n Dây chuyền Đạt Không đạt \n A $48$ $72$ \n B $32$ $8$",
    "parts": [
      {
        "q": "Bổ sung vào bảng số sản phẩm của từng dây chuyền, tổng số sản phẩm đạt và không đạt, và tổng số sản phẩm của cả hai dây chuyền. Tính tỷ lệ đạt trong từng dây chuyền.",
        "a": "Tổng theo hàng: A 120, B 40. Tổng theo cột: đạt 80, không đạt 80. Tổng chung 160. Tỷ lệ đạt: A $\\dfrac{48}{120}=40\\%$, B $\\dfrac{32}{40}=80\\%$."
      },
      {
        "q": "Trong số sản phẩm đạt, bao nhiêu phần trăm thuộc A? So sánh với tỷ lệ đạt trong A.",
        "a": "$\\dfrac{48}{80}=60\\%$, khác $40\\%$ ở ý a. Hai tỷ lệ có cùng tử số 48 nhưng mẫu số khác nhau: 80 sản phẩm đạt và 120 sản phẩm thuộc A."
      },
      {
        "q": "Giả sử hai dây chuyền có số sản phẩm bằng nhau và tỷ lệ đạt trong từng dây chuyền không đổi. Tính tỷ lệ đạt chung của cả hai dây chuyền.",
        "a": "$\\dfrac{40\\%+80\\%}{2}=60\\%$."
      },
      {
        "q": "Vì sao tỷ lệ đạt chung trong tình huống ở ý c khác tỷ lệ chung tính từ bảng ban đầu?\n Tổng hai tỷ lệ riêng phải bằng $100\\%$.\n Trọng số của hai dây chuyền thay đổi.\n Tỷ lệ riêng của A tăng.",
        "a": "B. Tỷ lệ chung ban đầu là $\\dfrac{80}{160}=50\\%$, với trọng số theo số sản phẩm thực tế."
      }
    ]
  },
  "2.2": {
    "dang": "2.2",
    "week": 2,
    "title": "Tính và so sánh đặc trưng trung tâm, độ phân tán",
    "stem": "Thời gian phục vụ (giây) của năm lượt khách tại hai quầy được ghi như sau.\n Quầy Lượt 1 Lượt 2 Lượt 3 Lượt 4 Lượt 5 \n A $93$ $96$ $97$ $99$ $100$ \n B $86$ $92$ $95$ $98$ $104$",
    "parts": [
      {
        "q": "Với từng quầy, tính trung bình, trung vị và tổng bình phương độ lệch của năm giá trị so với trung bình của chính quầy đó.",
        "a": "A: trung bình 97, trung vị 97, tổng bình phương độ lệch 30. B: trung bình 95, trung vị 95, tổng bình phương độ lệch 180."
      },
      {
        "q": "Tính phương sai mẫu của từng quầy. Dựa vào phương sai, xác định quầy có thời gian phục vụ ổn định hơn theo nghĩa ít biến động hơn. Ghi đơn vị của phương sai.",
        "a": "$s_A^2=\\dfrac{30}{4}=7{,}5$ và $s_B^2=\\dfrac{180}{4}=45$, đơn vị là bình phương của giây. Quầy A ít biến động hơn vì có phương sai nhỏ hơn."
      },
      {
        "q": "Trắc nghiệm. Nếu chỉ giữ trung bình gộp của cả 10 lượt phục vụ và không giữ dữ liệu riêng từng quầy, cặp thông tin nào không xác định được chỉ từ trung bình gộp?\n Số lượt phục vụ và số quầy đã nêu trong đề.\n Tổng của 10 giá trị và trung bình gộp (biết có 10 lượt phục vụ).\n Trung bình và phương sai mẫu riêng của từng quầy.\n Trung bình gộp và số quầy đã nêu trong đề.",
        "a": "C. Tổng của 10 giá trị bằng 10 lần trung bình gộp, nhưng không tách được tổng này thành phần của A và của B."
      },
      {
        "q": "Để thể hiện cả vị trí và độ phân tán với 5 điểm mỗi nhóm, chọn hình nào?\n Một biểu đồ tròn.\n Hai biểu đồ điểm dùng chung thang đo.\n Hai cột biểu diễn trung bình.",
        "a": "B. Biểu đồ điểm giữ lại từng giá trị; hai cột trung bình làm mất độ phân tán."
      }
    ]
  },
  "2.3": {
    "dang": "2.3",
    "week": 2,
    "title": "Ảnh hưởng của một giá trị ngoại lai đến các đặc trưng",
    "stem": "Thời gian chờ xe buýt (phút) đã sắp xếp là 4, 4, 5, 5, 6, 8, 9, 10, 10, 13. Sau kiểm tra, giá trị cuối được sửa thành 35.",
    "parts": [
      {
        "q": "Tính trung bình, trung vị, khoảng biến thiên và IQR trước và sau khi sửa. Lấy tứ phân vị là trung vị của hai nửa mẫu.",
        "a": "Trước: trung bình 7,4, trung vị 7, khoảng biến thiên 9, IQR $=10-5=5$. Sau: trung bình 9,6, trung vị 7, khoảng biến thiên 31, IQR 5. Đơn vị phút."
      },
      {
        "q": "Tính hàng rào trên $Q_3+1{,}5\\,\\mathrm{IQR}$ cho dữ liệu ban đầu và dữ liệu đã sửa. Trong mỗi trường hợp, xác định giá trị cuối có phải ngoại lai theo quy tắc này không.",
        "a": "Hàng rào trên là $10+1{,}5\\cdot5=17{,}5$ trong cả hai trường hợp. 13 không vượt hàng rào nên không phải ngoại lai; 35 vượt hàng rào nên là ngoại lai."
      },
      {
        "q": "Thay giá trị 13 ban đầu bằng $k\\ge13$, giữ nguyên chín giá trị còn lại. Tìm $k$ nhỏ nhất để trung bình của 10 giá trị đạt ít nhất 8 phút.",
        "a": "Chín giá trị đầu có tổng 61. Cần $\\dfrac{61+k}{10}\\ge8$, suy ra $k\\ge19$. Giá trị nhỏ nhất là $k=19$."
      },
      {
        "q": "Chọn nhận định đúng cho phép sửa trên.\n Trung vị và IQR có thể cùng giữ nguyên dù trung bình tăng.\n Trung vị tăng vì tổng tăng.\n IQR tăng cùng lượng với khoảng biến thiên.",
        "a": "A. Trung vị và tứ phân vị chỉ phụ thuộc các giá trị ở giữa mỗi nửa, không phụ thuộc giá trị lớn nhất."
      }
    ]
  },
  "3.1": {
    "dang": "3.1",
    "week": 3,
    "title": "Thiết kế, đọc biểu đồ và ảnh hưởng của lựa chọn trục",
    "stem": "Sản lượng hai quý liên tiếp là 50 và 54 nghìn tấn. Báo cáo dùng biểu đồ cột có đáy ở 49 nghìn tấn.",
    "parts": [
      {
        "q": "Tính phần trăm tăng từ quý thứ nhất sang quý thứ hai và tỷ số chiều cao phần cột nhìn thấy của quý thứ hai so với quý thứ nhất khi trục tung bắt đầu tại 49 nghìn tấn.",
        "a": "Mức tăng $\\dfrac{54-50}{50}=8\\%$. Tỷ số chiều cao nhìn thấy $\\dfrac{54-49}{50-49}=\\dfrac{5}{1}=5$."
      },
      {
        "q": "Mô tả đặc tả biểu đồ cột đúng bằng giấy bút: nêu biến trên mỗi trục, đơn vị, giới hạn dưới của trục tung, chiều cao hai cột và một câu chú thích về mức tăng. Có thể vẽ phác thay cho mô tả nếu thể hiện đủ các thành phần.",
        "a": "Trục hoành: quý (thứ nhất, thứ hai). Trục tung: sản lượng (nghìn tấn), bắt đầu từ 0. Hai cột cao 50 và 54. Chú thích: “Sản lượng tăng $8\\%$ so với quý trước.”"
      },
      {
        "q": "Tìm giá trị $h (nghìn tấn) làm giới hạn dưới của trục tung sao cho phần cột nhìn thấy của quý thứ hai cao gấp hai phần cột nhìn thấy của quý thứ nhất, giữ nguyên số liệu.",
        "a": "$54-h=2(50-h)$, suy ra $h=46$."
      },
      {
        "q": "Điều nào giải thích sự phóng đại trong báo cáo?\n Sản lượng thực tế đã tăng gấp 5 lần.\n Cắt trục làm giảm phần chiều cao dùng làm mẫu số khi so sánh hai cột.\n Đổi sang đơn vị nhỏ hơn sẽ khắc phục được.",
        "a": "B. Đáy cột càng gần giá trị nhỏ thì phần nhìn thấy của cột thấp càng ngắn và tỷ số càng lớn. Đổi đơn vị không làm tỷ số thay đổi."
      },
      {
        "q": "Trắc nghiệm Python. Biểu đồ sau thể hiện dữ liệu thế nào?\n `plt.bar([1, 2], [50, 54])\nplt.ylim(49, 55)` Phần cột nhìn thấy cao 1 và 5, dù giá trị chỉ tăng 4 nghìn tấn.\n Chiều cao nhìn thấy có tỷ số $\\frac{54}{50}$.\n Dữ liệu đã được chuẩn hóa về phần trăm.\n Lệnh đã đổi hai giá trị thành 49 và 55.",
        "a": "A. `ylim` chỉ đổi khoảng hiển thị của trục tung, không đổi dữ liệu."
      }
    ]
  },
  "3.2": {
    "dang": "3.2",
    "week": 3,
    "title": "Trực quan hóa đồng thời nhiều biến",
    "stem": "Sáu chiếc điện thoại thuộc ba dòng có số đo sau.\n Dòng Dung lượng pin (mAh) Khối lượng (g) \n A $3.100$ $150$ \n A $3.400$ $154$ \n B $3.700$ $166$ \n B $4.300$ $182$ \n C $4.550$ $186$ \n C $5.450$ $210$",
    "parts": [
      {
        "q": "Nêu đặc tả biểu đồ phân tán của sáu chiếc: biến và đơn vị trên mỗi trục, dấu hiệu phân biệt ba dòng, chú giải và sáu tọa độ điểm. Không bắt buộc vẽ đúng tỷ lệ.",
        "a": "Trục hoành: dung lượng pin (mAh). Trục tung: khối lượng (g). Mỗi dòng một ký hiệu, ví dụ A chấm tròn, B tam giác, C hình vuông, ghi trong chú giải. A: $\\left(3.100;150\\right)$, $\\left(3.400;154\\right)$. B: $\\left(3.700;166\\right)$, $\\left(4.300;182\\right)$. C: $\\left(4.550;186\\right)$, $\\left(5.450;210\\right)$."
      },
      {
        "q": "Tính dung lượng pin trung bình và khối lượng trung bình riêng cho từng dòng. Ghi ba cặp tọa độ trung bình vào một bảng.",
        "a": "Dòng Dung lượng pin trung bình (mAh) Khối lượng trung bình (g) \n A $3.250$ $152$ \n B $4.000$ $174$ \n C $5.000$ $198$"
      },
      {
        "q": "Giả sử chỉ giữ lại ba điểm trung bình và bỏ sáu điểm cá thể. Nêu một câu hỏi cụ thể về mức biến thiên trong một dòng mà bảng rút gọn không trả lời được. Minh họa bằng dữ liệu của C.",
        "a": "Ví dụ: hai chiếc thuộc C chênh nhau bao nhiêu về khối lượng? Dữ liệu gốc cho 186 và 210 g, chênh 24 g. Bảng rút gọn chỉ còn trung bình 198 g nên không tính được chênh lệch này."
      },
      {
        "q": "Có nên nối sáu điểm bằng đường theo thứ tự nhập dữ liệu?\n Không, thứ tự nhập không biểu thị một quá trình liên tục.\n Có, vì đã dùng ký hiệu để phân biệt dòng.\n Có, vì dung lượng pin là biến số.",
        "a": "A. Đường nối gợi ý một thứ tự như thời gian, trong khi sáu hàng có thể đổi chỗ mà dữ liệu không đổi."
      },
      {
        "q": "Trắc nghiệm Python. `df` chứa sáu chiếc; các cột `dong`, `pin`, `khoi_luong` lần lượt là dòng, dung lượng pin và khối lượng. Kết quả của lệnh sau có bao nhiêu hàng và mỗi hàng là gì?\n `df.groupby(\"dong\")[[\"pin\", \"khoi_luong\"]].mean()` Ba hàng, mỗi hàng chứa hai giá trị trung bình của một dòng.\n Ba hàng, mỗi hàng là độ lệch chuẩn trong một dòng.\n Hai hàng, mỗi hàng là một biến.\n Sáu hàng, mỗi hàng là một chiếc.",
        "a": "A. `groupby` gom theo dòng nên có một hàng cho mỗi dòng."
      }
    ]
  },
  "3.3": {
    "dang": "3.3",
    "week": 3,
    "title": "So sánh kết quả có điều kiện với kết quả gộp",
    "stem": "Bảng dưới thống kê các yêu cầu; mỗi ô là số yêu cầu xử lý lỗi trên tổng số yêu cầu.\n Phạm vi Máy chủ 1 Máy chủ 2 \n Toàn bộ 27 trên 600 20 trên 800 \n Giờ cao điểm 2 trên 100 16 trên 400",
    "parts": [
      {
        "q": "Khôi phục số yêu cầu xử lý lỗi và tổng số yêu cầu ngoài giờ cao điểm cho từng máy chủ.",
        "a": "Ngoài giờ cao điểm: Máy chủ 1 có 25 trên 500; Máy chủ 2 có 4 trên 400."
      },
      {
        "q": "Tính tỷ lệ xử lý lỗi của từng máy chủ trong giờ cao điểm, ngoài giờ cao điểm và trên toàn bộ dữ liệu. Với mỗi phạm vi, xác định máy chủ có tỷ lệ cao hơn và chỉ ra phạm vi có hướng so sánh khác.",
        "a": "Phạm vi Máy chủ 1 Máy chủ 2 Cao hơn \n Giờ cao điểm $2\\%$ $4\\%$ Máy chủ 2 \n Ngoài giờ cao điểm $5\\%$ $1\\%$ Máy chủ 1 \n Toàn bộ $4{,}5\\%$ $2{,}5\\%$ Máy chủ 1 \n Giờ cao điểm có hướng so sánh khác hai phạm vi còn lại."
      },
      {
        "q": "Trắc nghiệm. Giả sử bảng gốc có một hàng cho mỗi yêu cầu, gồm khung giờ, máy chủ và trạng thái xử lý lỗi. Để so sánh tỷ lệ xử lý lỗi giữa hai máy chủ trong từng khung giờ bằng biểu đồ cột, đặc tả nào đúng?\n Giữ toàn bộ yêu cầu; trong mỗi khung giờ, chia số yêu cầu xử lý lỗi của từng máy chủ cho tổng số yêu cầu của cả hai máy chủ.\n Chỉ giữ các yêu cầu xử lý lỗi; chiều cao cột là số yêu cầu xử lý lỗi chia cho số yêu cầu còn lại sau khi lọc.\n Giữ toàn bộ yêu cầu; tính tỷ lệ xử lý lỗi theo máy chủ trên toàn bộ dữ liệu rồi dùng cùng hai tỷ lệ đó cho cả hai khung giờ.\n Giữ toàn bộ yêu cầu; trong mỗi cặp (khung giờ, máy chủ), chia số yêu cầu xử lý lỗi cho tổng số yêu cầu của cặp đó; vẽ hai ô theo khung giờ, trục tung là tỷ lệ $\\left(\\%\\right)$ dùng chung thang bắt đầu từ 0.",
        "a": "D. Tỷ lệ cần so sánh có điều kiện theo cả khung giờ lẫn máy chủ, nên mẫu số là tổng số yêu cầu của từng cặp."
      },
      {
        "q": "Một người lọc bỏ tất cả các yêu cầu xử lý thành công trước khi nhóm. Kết quả nào còn tính được trực tiếp?\n Tỷ lệ xử lý lỗi theo máy chủ.\n Tỷ lệ xử lý lỗi trên toàn bộ yêu cầu của mỗi khung giờ.\n Số yêu cầu xử lý lỗi theo máy chủ và khung giờ.",
        "a": "C. Lọc như vậy làm mất mẫu số, chỉ còn đếm được tử số."
      },
      {
        "q": "Trắc nghiệm Python. `df` có một hàng cho mỗi yêu cầu; `khung_gio` là khung giờ, `may_chu` là máy chủ, `loi` bằng 1 nếu xử lý lỗi và 0 nếu xử lý thành công. Chọn đoạn tính đúng tỷ lệ cần vẽ ở ý c.\n `g = [\"khung_gio\", \"may_chu\"]` `df[df.loi == 1].groupby(g)[\"loi\"].mean()`\n `df.groupby(g)[\"loi\"].sum()`\n `df.groupby(g).size()`\n `df.groupby(g)[\"loi\"].mean()`",
        "a": "D. Trung bình của biến chỉ nhận 0 và 1 trong mỗi nhóm chính là tỷ lệ số 1 của nhóm đó."
      }
    ]
  },
  "4.1": {
    "dang": "4.1",
    "week": 4,
    "title": "Đường hồi quy bình phương tối thiểu",
    "stem": "Để dự đoán $y$ từ $x$, nhóm nghiên cứu thu năm cặp số.\n $x$ $1$ $2$ $3$ $4$ $5$ \n $y$ $4$ $3$ $6$ $9$ $8$",
    "parts": [
      {
        "q": "Tính trung bình của $x$ và $y$, các tổng $S_{xx}=\\sum(x_i-\\bar x)^2$, $S_{xy}=\\sum(x_i-\\bar x)(y_i-\\bar y)$. Tìm phương trình đường hồi quy bình phương tối thiểu dự đoán $y$ từ $x$, có hệ số chặn.",
        "a": "$\\bar x=3$, $\\bar y=6$, $S_{xx}=10$, $S_{xy}=14$. Hệ số góc $\\dfrac{14}{10}=1{,}4$, hệ số chặn $6-1{,}4\\cdot3=1{,}8$. Đường hồi quy $\\hat y=1{,}8+1{,}4x$."
      },
      {
        "q": "Tính giá trị dự đoán và phần dư (giá trị quan sát trừ giá trị dự đoán) ở $x=1$ và $x=3$. Vẽ phác năm điểm và đường hồi quy, đánh dấu hai phần dư bằng đoạn thẳng đứng tương ứng.",
        "a": "Tại $x=1$: dự đoán $3{,}2$, phần dư $4-3{,}2=0{,}8$. Tại $x=3$: dự đoán $6$, phần dư $6-6=0$. Điểm có phần dư dương nằm trên đường, phần dư âm nằm dưới đường."
      },
      {
        "q": "Tính tổng bình phương phần dư của cả năm quan sát đối với từng đường: đường hồi quy ở ý a và đường $y=x+3$. So sánh hai kết quả.",
        "a": "Đường hồi quy: phần dư $0{,}8$; $-1{,}6$; $0$; $1{,}6$; $-0{,}8$, tổng bình phương $6{,}4$. Đường còn lại: phần dư $0$; $-2$; $0$; $2$; $0$, tổng bình phương $8$. Đường hồi quy cho tổng nhỏ hơn, đúng với cách xây dựng của nó."
      },
      {
        "q": "Nếu đổi đơn vị $y$ bằng cách nhân mọi giá trị với 10, đại lượng nào giữ nguyên?\n Hệ số tương quan.\n Hệ số góc.\n Tổng bình phương phần dư.",
        "a": "A. Hệ số góc nhân với 10, tổng bình phương phần dư nhân với 100, còn hệ số tương quan không có đơn vị."
      }
    ]
  },
  "4.2": {
    "dang": "4.2",
    "week": 4,
    "title": "Hai đường hồi quy và biến chỉ báo",
    "stem": "Bốn hộp bánh có số đo dưới đây. Thể tích $x$ tính theo đơn vị 100 cm³ và khối lượng $y$ theo đơn vị 100 g. Đặt $D=1$ cho vỏ kim loại và $D=0$ cho vỏ giấy.\n Hộp $x$ $y$ Vỏ \n $I$ $1$ $1$ Giấy \n II $3$ $5$ Giấy \n III $1$ $4$ Kim loại \n IV $3$ $12$ Kim loại",
    "parts": [
      {
        "q": "Vẽ phác biểu đồ phân tán của bốn hộp (trục hoành $x$, trục tung $y$, ký hiệu phân biệt loại vỏ). Với mô hình dự đoán $\\hat y=a+bx+cD$, viết phần dư $e_i=y_i-\\hat y_i$ của từng hộp theo $a,b,c$.\n Phương pháp bình phương tối thiểu chọn $a,b,c$ để tổng bình phương phần dư $S(a,b,c)=\\sum e_i^2$ nhỏ nhất. Cho biết ba điều kiện thu được khi đặt các đạo hàm riêng của $S$ bằng 0:\n $\\sum e_i=0,\\qquad \\sum x_ie_i=0,\\qquad \\sum D_ie_i=0.$ \n Thay bốn phần dư vào ba điều kiện này và lập hệ ba phương trình theo $a,b,c$. Không yêu cầu tự lấy đạo hàm.",
        "a": "$e_1=1-a-b$, $e_2=5-a-3b$, $e_3=4-a-b-c$, $e_4=12-a-3b-c$. Hệ phương trình: $4a+8b+2c=22$; $8a+20b+4c=56$; $2a+4b+2c=16$."
      },
      {
        "q": "Giải hệ ở ý a. Viết phương trình đường dự đoán cho vỏ giấy và vỏ kim loại theo mô hình chung, vẽ cả hai đường lên biểu đồ ở ý a. Diễn giải hệ số của $D$ bằng gam khi so sánh hai hộp cùng thể tích. Tính phần dư của từng hộp và tổng bình phương phần dư (SSE).",
        "a": "$a=-3$, $b=3$, $c=5$. Vỏ giấy: $\\hat y=-3+3x$; vỏ kim loại: $\\hat y=2+3x$. Với cùng thể tích, mô hình dự đoán hộp vỏ kim loại nặng hơn 500 g. Phần dư: $1$; $-1$; $-1$; $1$. SSE $=4$ (đơn vị $(100\\text{ g})^2$ )."
      },
      {
        "q": "Một sinh viên khớp riêng một đường thẳng qua hai điểm của mỗi loại vỏ. Tính hệ số góc của từng đường và SSE của cách khớp riêng. So sánh với mô hình chung ở ý b, giải thích ràng buộc đối với hệ số góc trong mô hình chung và vì sao SSE khác nhau.",
        "a": "Hệ số góc riêng: vỏ giấy $\\dfrac{5-1}{2}=2$, vỏ kim loại $\\dfrac{12-4}{2}=4$; SSE bằng 0 vì mỗi đường đi qua đúng hai điểm. Mô hình chung buộc hai đường có cùng hệ số góc $3$ nên không đi qua cả bốn điểm và SSE bằng $4$. SSE bằng 0 ở đây không chứng tỏ khớp riêng dự đoán tốt hơn, vì mỗi đường chỉ dựa trên hai điểm."
      },
      {
        "q": "Nếu đổi sang $D'=1$ cho vỏ giấy, phép đổi hệ số nào cho cùng dự đoán?\n Hệ số chặn thành $a+c$, hệ số của $x$ vẫn là $b$, hệ số của $D'$ thành $-c$.\n Giữ nguyên cả ba hệ số.\n Giữ nguyên $a$ và chỉ đổi dấu $c$.\n Đổi dấu cả $b$ và $c$.",
        "a": "A. Vì $D=1-D'$ nên $a+bx+cD=(a+c)+bx-cD'$."
      }
    ]
  },
  "4.3": {
    "dang": "4.3",
    "week": 4,
    "title": "Tương quan bằng 0 nhưng vẫn có quan hệ",
    "stem": "Cho $x$ lần lượt là $-2$, $-1$, $0$, $1$, $2$ và $y=x^2+1$.",
    "parts": [
      {
        "q": "Lập bảng năm cặp $(x, y)$, vẽ biểu đồ phân tán với $x$ trên trục hoành và $y$ trên trục tung, rồi tính hệ số tương quan Pearson của năm cặp.",
        "a": "$x$ $-2$ $-1$ $0$ $1$ $2$ \n $y$ $5$ $2$ $1$ $2$ $5$ \n $\\bar x=0$ nên $S_{xy}=\\sum x_iy_i=0$ do các cặp $\\pm x$ triệt tiêu. $S_{xx}$ và $S_{yy}$ đều dương nên $r=0$."
      },
      {
        "q": "Dựng đường hồi quy tuyến tính $y$ theo $x$ và tính phần dư ở $x=0$ và $x=2$.",
        "a": "Hệ số góc bằng 0 nên $\\hat y=\\bar y=3$ với mọi $x$. Phần dư tại $x=0$: $1-3=-2$; tại $x=2$: $5-3=2$."
      },
      {
        "q": "Chỉ giữ ba cặp có $x\\ge0$. Dự đoán dấu của hệ số tương quan Pearson trên ba cặp này, rồi tính tổng $S_{xy}$ (sử dụng trung bình của ba cặp) để kiểm tra dự đoán.",
        "a": "Khi $x\\ge0$, $y$ tăng theo $x$ nên $r$ dương. Trung bình ba cặp: $\\bar x=1$, $\\bar y=\\dfrac{8}{3}$. $S_{xy}=\\sum(x_i-1)y_i=4$, dương như dự đoán."
      },
      {
        "q": "Vì sao mô hình tuyến tính toàn mẫu dễ gây hiểu nhầm?\n Vì quan hệ dạng chữ $U$ có thể cho tương quan tuyến tính bằng 0.\n Vì $y$ luôn không đổi.\n Vì tương quan bằng 0 chứng minh hai biến độc lập.",
        "a": "A. $y$ được xác định hoàn toàn bởi $x$, nhưng quan hệ này không phải tuyến tính."
      }
    ]
  },
  "5.1": {
    "dang": "5.1",
    "week": 5,
    "title": "Phân biệt biến cố xung khắc và biến cố độc lập",
    "stem": "Hai người kiểm tra A và B đánh dấu các mối hàn. Trong 200 mối hàn, A đánh dấu 40 mối hàn, B đánh dấu 65 mối hàn và có 13 mối hàn bị cả hai đánh dấu. Chọn ngẫu nhiên một trong 200 mối hàn, mỗi mối hàn có xác suất được chọn như nhau.",
    "parts": [
      {
        "q": "Lập bảng tần số liên hợp $2\\times2$ cho 200 mối hàn: hàng biểu thị A có đánh dấu hay không, cột biểu thị B có đánh dấu hay không. Điền bốn ô và bổ sung tổng hàng, tổng cột. Tính xác suất mối hàn được chọn chỉ bị một trong hai người đánh dấu.",
        "a": "B có B không Tổng \n A có $13$ $27$ $40$ \n A không $52$ $108$ $160$ \n Tổng $65$ $135$ $200$ \n Xác suất đúng một người: $\\dfrac{27+52}{200}=\\dfrac{79}{200}$."
      },
      {
        "q": "Gọi $A$ và $B$ lần lượt là biến cố mối hàn được chọn bị A và bị B đánh dấu. Kiểm tra riêng hai biến cố có độc lập không và có xung khắc không; dùng xác suất để giải thích từng kết luận.",
        "a": "$P(A)P(B)=\\dfrac{40}{200}\\cdot\\dfrac{65}{200}=\\dfrac{13}{200}$ và $P(A\\cap B)=\\dfrac{13}{200}$. Hai số bằng nhau nên $A,B$ độc lập. Vì $P(A\\cap B)>0$ nên $A,B$ không xung khắc."
      },
      {
        "q": "Giả sử vẫn có 200 mối hàn, A đánh dấu 40, B đánh dấu 65, nhưng không có mối hàn nào bị cả hai đánh dấu. Tính lại xác suất mối hàn được chọn bị ít nhất một người đánh dấu và xét xem $A,B$ có độc lập không.",
        "a": "$P(A\\cup B)=\\dfrac{40+65}{200}=\\dfrac{21}{40}$. Khi đó $P(A\\cap B)=0$, còn $P(A)P(B)>0$, nên $A,B$ không độc lập."
      },
      {
        "q": "Với hai biến cố có xác suất dương, khi chúng xung khắc thì điều gì xảy ra?\n Hai biến cố độc lập.\n Biết một biến cố xảy ra làm xác suất biến cố kia bằng 0.\n Xác suất của hợp luôn bằng 1.",
        "a": "B. $P(B\\mid A)=\\dfrac{P(A\\cap B)}{P(A)}=0$, khác $P(B)>0$, nên hai biến cố xung khắc này phụ thuộc nhau."
      }
    ]
  },
  "5.2": {
    "dang": "5.2",
    "week": 5,
    "title": "Quy tắc cộng, quy tắc nhân và xác suất có điều kiện",
    "stem": "Túi có 5 thẻ đỏ và 8 thẻ xanh. Rút hai thẻ liên tiếp, không hoàn lại; ở mỗi lượt, mọi thẻ còn lại có khả năng được chọn như nhau.",
    "parts": [
      {
        "q": "Vẽ cây xác suất cho hai lượt rút, mỗi nhánh ghi loại thẻ và xác suất tương ứng tại lượt đó. Tính xác suất trong hai thẻ rút được có đúng một thẻ đỏ.",
        "a": "Lượt 1: đỏ $\\dfrac{5}{13}$, xanh $\\dfrac{8}{13}$. Lượt 2 sau đỏ: đỏ $\\dfrac{4}{12}$, xanh $\\dfrac{8}{12}$; sau xanh: đỏ $\\dfrac{5}{12}$, xanh $\\dfrac{7}{12}$. Đúng một thẻ đỏ: $2\\cdot\\dfrac{5\\cdot8}{13\\cdot12}=\\dfrac{20}{39}$."
      },
      {
        "q": "Biết có ít nhất một thẻ đỏ, tính xác suất cả hai đều đỏ.",
        "a": "$P(\\text{cả hai})=\\dfrac{5}{39}$, $P(\\text{ít nhất một})=1-\\dfrac{8\\cdot7}{13\\cdot12}=\\dfrac{25}{39}$. Xác suất cần tìm $\\dfrac{1}{5}$."
      },
      {
        "q": "Nếu hoàn lại thẻ thứ nhất rồi trộn đều trước khi rút lượt hai, tính lại xác suất ở ý a và ý b. Chỉ ra các xác suất trên nhánh của cây thay đổi so với cách rút không hoàn lại.",
        "a": "Đúng một thẻ đỏ: $2\\cdot\\dfrac{5}{13}\\cdot\\dfrac{8}{13}=\\dfrac{80}{169}$. Cả hai đỏ khi biết có ít nhất một: $\\dfrac{5^2}{13^2-8^2}=\\dfrac{5}{21}$. Chỉ các nhánh ở lượt 2 thay đổi: mẫu số trở lại 13 và xác suất không còn phụ thuộc lượt 1."
      },
      {
        "q": "Trong phép rút không hoàn lại, biết lượt đầu được thẻ đỏ sẽ làm xác suất lượt sau được thẻ đỏ thế nào?\n Tăng, vì đã rút được một thẻ đỏ.\n Giữ nguyên, vì hai lượt có vai trò như nhau.\n Giảm, vì tỷ lệ thẻ đỏ còn lại giảm.",
        "a": "C. Tỷ lệ giảm từ $\\dfrac{5}{13}$ xuống $\\dfrac{4}{12}$."
      }
    ]
  },
  "5.3": {
    "dang": "5.3",
    "week": 5,
    "title": "Xác suất toàn phần và công thức Bayes",
    "stem": "Khay có 15 phiếu giao hàng. Chọn ngẫu nhiên một phiếu (mỗi phiếu có xác suất được chọn như nhau), sau đó theo dõi đúng một đơn của kho ghi trên phiếu. Số phiếu cho trong bảng (trong đó $d$ là chữ số hàng đơn vị của ngày sinh).\n Kho Số phiếu Xác suất giao trễ \n A $d+1$ $\\dfrac1{4}$ \n B $4$ $\\dfrac1{6}$ \n C $10-d$ $\\dfrac1{3}$",
    "parts": [
      {
        "q": "Nêu ba biến cố xung khắc (tương ứng ba kho) có hợp là biến cố $F$ “giao trễ”. Tính xác suất của từng biến cố đó theo $d$.",
        "a": "Ba biến cố $A\\cap F$, $B\\cap F$, $C\\cap F$ với xác suất lần lượt $\\dfrac{d+1}{15}\\cdot\\dfrac1{4}=\\dfrac{d+1}{60}$, $\\dfrac{4}{15}\\cdot\\dfrac1{6}=\\dfrac{2}{45}$, $\\dfrac{10-d}{15}\\cdot\\dfrac1{3}=\\dfrac{10-d}{45}$."
      },
      {
        "q": "Tính $P(F)$ và $P(A\\mid F)$ theo $d$, trong đó $A$ là biến cố chọn kho A. Giải thích vì sao mẫu số trong $P(A\\mid F)$ phải là xác suất giao trễ từ mọi kho.",
        "a": "$P(F)=\\dfrac{51-d}{180}$, $P(A\\mid F)=\\dfrac{3(d+1)}{51-d}$. Khi đã biết $F$ xảy ra, tập kết quả còn lại gồm mọi trường hợp giao trễ, dù đến từ kho nào."
      },
      {
        "q": "Tìm tất cả giá trị nguyên $d$ từ 0 đến 9 sao cho $P(A\\mid F)>P(C\\mid F)$, trong đó $C$ là biến cố chọn kho C. Giải thích vì sao có thể so sánh trực tiếp hai tử số trong công thức Bayes.",
        "a": "Hai xác suất có cùng mẫu số $P(F)>0$ nên chỉ cần so tử số: $\\dfrac{d+1}{4}>\\dfrac{10-d}{3}$. Các giá trị thỏa mãn: $d\\in\\{6,7,8,9\\}$."
      },
      {
        "q": "Biết đã giao trễ, phát biểu nào đúng?\n Xác suất hậu nghiệm của từng kho tỷ lệ với tích của tỷ trọng kho và xác suất giao trễ tại kho đó.\n Cả ba kho có xác suất như nhau vì chỉ kiểm tra một đơn.\n Kho có nhiều phiếu nhất luôn có xác suất hậu nghiệm lớn nhất.\n Kho A luôn có xác suất hậu nghiệm bằng $\\dfrac1{4}$.",
        "a": "A. Tử số của công thức Bayes là tích hai số đó, còn mẫu số chung cho cả ba kho."
      }
    ]
  },
  "6.1": {
    "dang": "6.1",
    "week": 6,
    "title": "Lập bảng phân phối xác suất và hàm phân phối tích lũy",
    "stem": "Gieo hai xúc xắc sáu mặt cân đối, độc lập; các mặt ghi số từ 1 đến 6. $M$ là giá trị lớn nhất của hai số xuất hiện.",
    "parts": [
      {
        "q": "Với mỗi số nguyên $k$ từ 1 đến 6, đếm số cặp kết quả có thứ tự của hai xúc xắc thỏa mãn $M\\le k$. Lập bảng gồm $k$, số cặp thỏa mãn và giá trị hàm phân phối tích lũy $F_M(k)=P(M\\le k)$.",
        "a": "$M\\le k$ khi cả hai số không vượt $k$, nên có $k^2$ cặp.\n $k$ $1$ $2$ $3$ $4$ $5$ $6$ \n Số cặp $1$ $4$ $9$ $16$ $25$ $36$ \n $F_M(k)$ $\\dfrac{1}{36}$ $\\dfrac{1}{9}$ $\\dfrac{1}{4}$ $\\dfrac{4}{9}$ $\\dfrac{25}{36}$ $1$"
      },
      {
        "q": "Dùng hàm phân phối tích lũy ở ý a để lập bảng hàm khối xác suất gồm 6 giá trị $k$ và xác suất $P(M=k)$. Kiểm tra tổng các xác suất bằng 1.",
        "a": "$P(M=k)=F_M(k)-F_M(k-1)=\\dfrac{2k-1}{36}$.\n $k$ $1$ $2$ $3$ $4$ $5$ $6$ \n $P(M=k)$ $\\dfrac{1}{36}$ $\\dfrac{3}{36}$ $\\dfrac{5}{36}$ $\\dfrac{7}{36}$ $\\dfrac{9}{36}$ $\\dfrac{11}{36}$ \n Tổng $\\dfrac{1+3+5+7+9+11}{36}=1$."
      },
      {
        "q": "Tính $P(2 và $P(M=4\\mid M\\le4)$.",
        "a": "$P(2. $P(M=4\\mid M\\le4)=\\dfrac{7}{16}$."
      },
      {
        "q": "Vì sao 6 giá trị của $M$ không đồng khả năng?\n Chúng tương ứng với số cặp kết quả khác nhau.\n Các số lớn có xác suất xuất hiện cao hơn ở mỗi lượt.\n Kết quả của hai xúc xắc phụ thuộc nhau.",
        "a": "A. Có $2k-1$ cặp cho $M=k$, số này tăng theo $k$ dù 36 cặp đều đồng khả năng."
      }
    ]
  },
  "6.2": {
    "dang": "6.2",
    "week": 6,
    "title": "Nhận biết mô hình nhị thức, siêu bội hoặc Poisson",
    "stem": "Một chồng có 30 hồ sơ, trong đó 7 hồ sơ thiếu giấy tờ. Xét hai quy trình riêng biệt, đều bắt đầu từ chồng này và kiểm tra 3 lượt. Ở mỗi lượt, chọn ngẫu nhiên một hồ sơ trong số còn trong chồng, mỗi hồ sơ còn lại có xác suất được chọn như nhau. Quy trình thứ nhất hoàn lại hồ sơ và trộn đều sau mỗi lượt; quy trình thứ hai không hoàn lại.",
    "parts": [
      {
        "q": "Với từng quy trình, gọi $X$ là số lượt gặp hồ sơ thiếu giấy tờ. Xác định phân phối của $X$ và các tham số, rồi viết xác suất $X=1$; có thể giữ dạng tổ hợp.",
        "a": "Có hoàn lại: $X$ nhị thức với $n=3$, $p=\\dfrac{7}{30}$; $P(X=1)=3\\cdot\\dfrac{7}{30}\\left(\\dfrac{23}{30}\\right)^{2}$. Không hoàn lại: $X$ siêu bội với cỡ chồng 30, số hồ sơ thiếu giấy tờ 7, số lượt 3; $P(X=1)=\\dfrac{\\binom{7}{1}\\binom{23}{2}}{\\binom{30}{3}}$."
      },
      {
        "q": "Với mỗi quy trình, tính xác suất gặp ít nhất một hồ sơ thiếu giấy tờ bằng biến cố bù.",
        "a": "Có hoàn lại: $1-\\left(\\dfrac{23}{30}\\right)^{3}$. Không hoàn lại: $1-\\dfrac{\\binom{23}{3}}{\\binom{30}{3}}$."
      },
      {
        "q": "Xét một quầy tiếp nhận khác: số hồ sơ thiếu giấy tờ gặp phải trong một khoảng thời gian có phân phối Poisson với tham số bằng 6 nhân số phút quan sát. Tính xác suất phát hiện ít nhất một hồ sơ thiếu giấy tờ trong 15 giây. So sánh cách xác định số lần kiểm tra hoặc khoảng thời gian quan sát của mô hình này với hai quy trình ở ý a–b.",
        "a": "15 giây là $\\dfrac{1}{4}$ phút nên $\\lambda=6\\cdot\\dfrac{1}{4}=1{,}5$ và xác suất cần tìm là $1-e^{-1{,}5}$. Hai quy trình trên cố định số lượt kiểm tra (3); mô hình Poisson cố định thời gian quan sát, số lần gặp không có chặn trên định trước."
      },
      {
        "q": "Khi lấy không hoàn lại, biết lượt đầu gặp hồ sơ thiếu giấy tờ có ảnh hưởng gì?\n Xác suất gặp hồ sơ thiếu giấy tờ ở lượt sau tăng.\n Số lượt kiểm tra trở thành ngẫu nhiên.\n Tỷ lệ hồ sơ thiếu giấy tờ còn lại giảm từ $\\frac{7}{30}$ xuống $\\frac{6}{29}$.",
        "a": "C. Sau lượt đầu còn 29 hồ sơ, trong đó 6 hồ sơ thiếu giấy tờ."
      }
    ]
  },
  "6.3": {
    "dang": "6.3",
    "week": 6,
    "title": "Kết hợp mô hình đếm rời rạc với xác suất có điều kiện",
    "stem": "Gọi $X$ là số lỗi ghi nhận trong một ca; $X$ có phân phối Poisson với tham số 2, tức $P(X=k)=\\dfrac{2^k}{k!}e^{-2}$. Hai báo cáo lần lượt cho biết “có ít nhất một lỗi” và “có ít nhất hai lỗi”.",
    "parts": [
      {
        "q": "Tính $P(X=3)$ và $P(X\\ge2)$.",
        "a": "$P(X=3)=\\dfrac{4}{3}e^{-2}$. $P(X\\ge2)=1-P(X=0)-P(X=1)=1-3e^{-2}$."
      },
      {
        "q": "Tính riêng $P(X=3\\mid X\\ge1)$ và $P(X=3\\mid X\\ge2)$. Có thể giữ kết quả dưới dạng chứa $e^{-2}$.",
        "a": "$P(X=3\\mid X\\ge1)=\\dfrac{\\dfrac{4}{3}e^{-2}}{1-e^{-2}}$, $P(X=3\\mid X\\ge2)=\\dfrac{\\dfrac{4}{3}e^{-2}}{1-3e^{-2}}$."
      },
      {
        "q": "So sánh hai xác suất có điều kiện ở ý b và giải thích bằng cách so sánh hai mẫu số.",
        "a": "Hai phân số có cùng tử số vì $X=3$ thỏa cả hai điều kiện. Mẫu số thứ hai nhỏ hơn do loại thêm khả năng $X=1$, nên $P(X=3\\mid X\\ge2)$ lớn hơn."
      },
      {
        "q": "Biết có ít nhất một lỗi, còn có thể dùng nguyên hàm khối xác suất $\\operatorname{Poisson}\\left(2\\right)$ cho $X$ không?\n Không, phải chuẩn hóa lại trên các giá trị còn có thể xảy ra.\n Có, vì độ dài khoảng quan sát không đổi.\n Có, vì tham số là số nguyên.",
        "a": "A. Khi loại $X=0$, tổng các xác suất còn lại là $1-e^{-2}, nên phải chia cho số này."
      }
    ]
  },
  "7.1": {
    "dang": "7.1",
    "week": 7,
    "title": "Hàm mật độ, hàm phân phối tích lũy, kỳ vọng và phương sai",
    "stem": "Độ dài chuẩn hóa $X$ có mật độ $f(x)=cx$ trên $[0,1]$ và bằng 0 ở ngoài đoạn $[0,1]$.",
    "parts": [
      {
        "q": "Tìm hằng số $c$ để $f$ là mật độ xác suất. Viết công thức hàm phân phối tích lũy $F(x)=P(X\\le x)$ cho mọi $x$ thực, kể cả ngoài đoạn $[0,1]$.",
        "a": "$\\int_0^{1}cx\\,dx=\\dfrac{c\\cdot1^2}{2}=1$ nên $c=2$. $F(x)=0$ khi $x; $F(x)=x^2$ khi $0\\le x\\le1$; $F(x)=1$ khi $x>1$."
      },
      {
        "q": "Tính $P\\left(\\dfrac{1}{4}, $E(X)$ và $\\operatorname{Var}(X)$.",
        "a": "$P=F\\left(\\dfrac{3}{4}\\right)-F\\left(\\dfrac{1}{4}\\right)=\\dfrac{9}{16}-\\dfrac{1}{16}=\\dfrac{1}{2}$. $E(X)=\\displaystyle\\int_0^{1}x\\cdot2x\\,dx=\\dfrac{2}{3}$. $E(X^2)=\\dfrac{1}{2}$ nên $\\operatorname{Var}(X)=\\dfrac{1}{18}$."
      },
      {
        "q": "Tìm trung vị bằng hàm phân phối tích lũy rồi so sánh với kỳ vọng.",
        "a": "$F(m)=\\dfrac12$ cho $m=\\dfrac1{\\sqrt2}\\approx0{,}707$, lớn hơn $E(X)=\\dfrac{2}{3}\\approx0{,}667$. Mật độ dồn về bên phải nên đuôi dài nằm bên trái và kéo kỳ vọng xuống."
      },
      {
        "q": "Tại $x=1$, $f(1)=2$ có ý nghĩa gì?\n Đó là giá trị mật độ ở biên, còn $P(X=1)$ bằng 0.\n Xác suất để $X=1$ bằng $2$.\n Mọi quan sát đều bằng 1.",
        "a": "A. Mật độ không phải xác suất; với biến liên tục, xác suất tại một điểm luôn bằng 0. Giá trị mật độ có thể lớn hơn 1."
      }
    ]
  },
  "7.2": {
    "dang": "7.2",
    "week": 7,
    "title": "Nhận biết và áp dụng phân phối đều, phân phối chuẩn",
    "stem": "Hai dây chuyền có thời gian xử lý trung bình 10 giây. A phân phối đều trên $[-2;22]$. B phân phối chuẩn với độ lệch chuẩn 3 giây. Cho $\\Phi(1)=0{,}8413$ và $\\Phi(2)=0{,}9772$.",
    "parts": [
      {
        "q": "Tính xác suất vượt 13 giây và vượt 16 giây cho từng dây chuyền.",
        "a": "A: $\\dfrac{22-13}{24}=\\dfrac{3}{8}$ và $\\dfrac{1}{4}$. B: $1-\\Phi(1)=0{,}1587$ và $1-\\Phi(2)=0{,}0228$."
      },
      {
        "q": "Tính xác suất nằm trong $[7;13]$ cho mỗi dây chuyền.",
        "a": "A: $\\dfrac{13-7}{24}=\\dfrac{1}{4}$. B: $2\\Phi(1)-1=0{,}6826$."
      },
      {
        "q": "Một yêu cầu dịch vụ quy định ít nhất $70\\%$ số lượt xử lý nằm trong $[7;13]$. Dùng kết quả ở ý b để đánh giá từng dây chuyền.",
        "a": "A đạt $25\\%$ nên không đáp ứng. B đạt $68{,}26\\%$, thấp hơn $70\\%$ nên cũng không đáp ứng."
      },
      {
        "q": "Vì sao cùng trung bình mà xác suất vượt 16 giây của hai dây chuyền khác nhau?\n Hai phân phối có miền giá trị và hình dạng khác nhau.\n Phân phối đều có xác suất dương tại từng điểm.\n Phân phối chuẩn có kỳ vọng lớn hơn 10.",
        "a": "A. Trung bình chỉ cho biết tâm; xác suất đuôi phụ thuộc cách phân bố quanh tâm."
      }
    ]
  },
  "7.3": {
    "dang": "7.3",
    "week": 7,
    "title": "Luật số lớn và định lý giới hạn trung tâm",
    "stem": "Một thiết bị ghi thời gian xử lý $X$ bằng $d+1$ hoặc $d+3$ mili giây, mỗi giá trị có xác suất $\\dfrac12$ (trong đó $d$ là chữ số hàng đơn vị của ngày sinh). Gọi $M_n$ là trung bình của $n$ phép đo độc lập, cùng phân phối.",
    "parts": [
      {
        "q": "Từ hai giá trị có thể xảy ra, tính $E(X)$, $\\operatorname{Var}(X)$, $E(M_n)$ và $\\operatorname{Var}(M_n)$. Chỉ rõ bước dùng giả định độc lập.",
        "a": "$E(X)=d+2$, $\\operatorname{Var}(X)=1$, $E(M_n)=d+2$, $\\operatorname{Var}(M_n)=\\dfrac{1}{n}$. Giả định độc lập dùng ở bước cộng phương sai: $\\operatorname{Var}(X_1+\\cdots+X_n)=n\\operatorname{Var}(X)$. Phần kỳ vọng không cần độc lập."
      },
      {
        "q": "Dùng bất đẳng thức Chebyshev để tìm cận trên của $P\\left(|M_n-(d+2)|\\ge\\dfrac12\\right)$ theo $n$. Tính cận khi $n=64$ và tìm số phép đo nhỏ nhất để cận này không quá $\\dfrac1{25}$. Theo luật số lớn, xác suất trên tiến tới giá trị nào khi $n$ tăng vô hạn?",
        "a": "Cận $\\dfrac{1/n}{(1/2)^2}=\\dfrac{4}{n}$. Khi $n=64$, cận bằng $\\dfrac{1}{16}$. Cần $\\dfrac{4}{n}\\le\\dfrac1{25}$ nên $n\\ge100$, nhỏ nhất là 100. Xác suất tiến tới 0."
      },
      {
        "q": "Đặt $n=64$. Dùng định lý giới hạn trung tâm, bỏ qua hiệu chỉnh liên tục, để xấp xỉ $P\\left(M_n\\le d+2+\\dfrac{d-5}{16}\\right)$. Viết rõ sai số chuẩn và giữ đáp số dưới dạng $\\Phi(z)$. Kiểm tra xem kết quả lớn hơn hay nhỏ hơn $\\dfrac12$ khi $d=4$ và khi $d=7$.",
        "a": "Sai số chuẩn $\\dfrac{1}{\\sqrt{64}}=\\dfrac{1}{8}$. $z=\\dfrac{d-5}{16}:\\dfrac{1}{8}=\\dfrac{d-5}{2}$, xác suất xấp xỉ $\\Phi\\left(\\dfrac{d-5}2\\right)$. Khi $d=4$, $z nên kết quả nhỏ hơn $\\dfrac12$; khi $d=7$, $z>0$ nên lớn hơn $\\dfrac12$."
      },
      {
        "q": "Chọn nhận định đúng về hai kết quả ở ý b và ý c.\n Định lý giới hạn trung tâm cho xấp xỉ xác suất sau chuẩn hóa, còn Chebyshev cho cận trên dựa vào phương sai.\n Cận Chebyshev là xác suất chính xác.\n Độ lệch chuẩn của một phép đo giảm khi tăng $n$.\n Luật số lớn khẳng định $M_n$ bằng kỳ vọng ở mọi cỡ mẫu đủ lớn.",
        "a": "A. Chebyshev đúng với mọi phân phối có phương sai hữu hạn nên thường cho cận rộng; độ lệch chuẩn của $M_n$ giảm theo $n$, còn của từng $X$ thì không."
      }
    ]
  },
  "8.1": {
    "dang": "8.1",
    "week": 8,
    "title": "Từ dữ liệu quan sát đến thống kê mô tả và xác suất thực nghiệm",
    "stem": "Bảng ghi số lỗi phát hiện trong mỗi ca sản xuất.\n Số lỗi $0$ $1$ $2$ $3$ $4$ $5$ \n Số ca $7$ $3$ $3$ $0$ $1$ $1$",
    "parts": [
      {
        "q": "Tính tổng số ca quan sát (cỡ mẫu), trung vị và trung bình của số lỗi mỗi ca, kể cả những ca không có lỗi.",
        "a": "Cỡ mẫu 15. Trung vị 1 lỗi. Trung bình $\\dfrac{18}{15}=1{,}2$ lỗi."
      },
      {
        "q": "Chọn ngẫu nhiên một ca trong bảng, mỗi ca có xác suất được chọn như nhau. Tính xác suất ca đó có ít nhất 2 lỗi. Sau đó tính xác suất này khi biết ca được chọn có lỗi.",
        "a": "$\\dfrac{5}{15}=\\dfrac{1}{3}$; khi biết có lỗi: $\\dfrac{5}{8}$."
      },
      {
        "q": "Đặt một thẻ cho mỗi ca trong bảng và bổ sung $d$ thẻ mới, mỗi thẻ ghi 0 (trong đó $d$ là chữ số hàng đơn vị của ngày sinh). Rút lần lượt hai thẻ, chọn ngẫu nhiên không hoàn lại. Gọi $K$ là số thẻ trong hai thẻ ứng với ca có ít nhất 2 lỗi. Xác định các giá trị có thể của $K$, lập bảng hàm khối xác suất $P(K=k)$ theo $d$, kiểm tra tổng xác suất bằng 1 và tính $F_K(1)=P(K\\le1)$. Giải thích vì sao trạng thái của hai thẻ rút được không độc lập.",
        "a": "Có $15+d$ thẻ, trong đó 5 thẻ thỏa điều kiện và $10+d$ thẻ không. $K\\in\\{0,1,2\\}$, mẫu số chung $D=(15+d)(14+d)$: $P(K=0)=\\dfrac{(10+d)(9+d)}{D}$, $P(K=1)=\\dfrac{10(10+d)}{D}$, $P(K=2)=\\dfrac{20}{D}$; tổng bằng 1. $F_K(1)=1-\\dfrac{20}{D}$. Hai thẻ không độc lập vì rút không hoàn lại: loại thẻ ở lượt đầu làm thay đổi tỷ lệ thẻ còn lại."
      },
      {
        "q": "Muốn dùng tỷ lệ ca có ít nhất 2 lỗi trong bảng để dự báo tỷ lệ tương ứng ở tuần tới, cần giả định gì?\n Các ca quan sát đại diện hợp lý cho điều kiện vận hành sắp tới.\n Dữ liệu có trung vị bằng trung bình.\n Tổng tần số là số chẵn.",
        "a": "A. Nếu điều kiện vận hành thay đổi, tỷ lệ trong quá khứ không còn là ước lượng phù hợp."
      }
    ]
  },
  "8.2": {
    "dang": "8.2",
    "week": 8,
    "title": "Kết hợp xác suất toàn phần và Bayes theo bối cảnh",
    "stem": "Trong một quần thể, $4\\%$ người có tình trạng cần phát hiện. Phép kiểm tra cho kết quả dương tính ở $90\\%$ số người có tình trạng và $8\\%$ số người còn lại.",
    "parts": [
      {
        "q": "Giả sử có 10.000 người thuộc quần thể thứ nhất. Lập bảng $2\\times2$ về số người kỳ vọng: hàng là có tình trạng/không có tình trạng, cột là kết quả dương tính/âm tính. Bổ sung tổng hàng và cột. Tính xác suất một người có tình trạng khi biết người đó có kết quả dương tính.",
        "a": "Dương tính Âm tính Tổng \n Có tình trạng $360$ $40$ $400$ \n Không có tình trạng $768$ $8.832$ $9.600$ \n Tổng $1.128$ $8.872$ $10.000$ \n Xác suất cần tìm: $\\dfrac{360}{1128}=\\dfrac{15}{47}$."
      },
      {
        "q": "Ở quần thể thứ hai, tỷ lệ người có tình trạng là $25\\%$ còn hai đặc tính của phép kiểm tra giữ nguyên. Tính lại xác suất trên.",
        "a": "$\\dfrac{0{,}25\\cdot0{,}9}{0{,}25\\cdot0{,}9+0{,}75\\cdot0{,}08}=\\dfrac{15}{19}$."
      },
      {
        "q": "Trong hai quần thể, nơi nào có tỷ lệ người không có tình trạng trong số những người có kết quả dương tính cao hơn? Tính tỷ lệ này ở mỗi quần thể và giải thích vì sao mẫu số khác với mẫu số của tỷ lệ $8\\%$ trong đề.",
        "a": "Quần thể thứ nhất: $\\dfrac{32}{47}$; quần thể thứ hai: $\\dfrac{4}{19}$. Tỷ lệ ở quần thể thứ nhất cao hơn. Ở đây mẫu số là số người có kết quả dương tính, còn $8\\%$ có mẫu số là số người không có tình trạng."
      },
      {
        "q": "Vì sao cùng một kết quả dương tính ở hai nơi có giá trị thông tin khác nhau?\n Tỷ lệ phát hiện đúng tăng lên ở nơi có nhiều người có tình trạng.\n Mỗi lần kiểm tra chỉ có hai kết quả.\n Tỷ lệ người có tình trạng ban đầu khác nhau.",
        "a": "C. Hai đặc tính của phép kiểm tra không đổi; chỉ tỷ lệ người có tình trạng ban đầu khác nhau, nên kết quả Bayes khác nhau."
      }
    ]
  },
  "8.3": {
    "dang": "8.3",
    "week": 8,
    "title": "Lập phân phối lợi nhuận và đánh giá nhiều lần bán độc lập",
    "stem": "Mỗi đơn giao thành công mang lại lãi 2 chục nghìn đồng, đơn giao hỏng gây lỗ 1 chục nghìn đồng. Xác suất giao hỏng là 0,1 và các đơn độc lập.",
    "parts": [
      {
        "q": "Gọi $X$ là lợi nhuận từ một đơn (chục nghìn đồng). Lập bảng hàm khối xác suất gồm các giá trị của $X$ và xác suất tương ứng. Tính kỳ vọng, phương sai và ghi đơn vị.",
        "a": "$P(X=2)=0{,}9$, $P(X=-1)=0{,}1$. $E(X)=1{,}7$ chục nghìn đồng. $\\operatorname{Var}(X)=0{,}81$ (chục nghìn đồng)²."
      },
      {
        "q": "Gọi $K$ là số đơn hỏng trong 400 đơn và $S$ là tổng lợi nhuận (chục nghìn đồng). Biểu diễn $S$ theo $K$, rồi tính kỳ vọng và độ lệch chuẩn của $S$ theo hai cách: từ tổng lợi nhuận từng đơn và từ phân phối của $K$.",
        "a": "$S=2(400-K)-1K=800-3K$. Cách 1: $E(S)=400\\cdot1{,}7=680$, $\\operatorname{SD}(S)=\\sqrt{400\\cdot0{,}81}=18$. Cách 2: $K$ nhị thức $(400;0{,}1)$ có $E(K)=40$, $\\operatorname{SD}(K)=6$, nên $E(S)=800-3\\cdot40=680$ và $\\operatorname{SD}(S)=3\\cdot6=18$."
      },
      {
        "q": "Dùng định lý giới hạn trung tâm xấp xỉ xác suất tổng lợi nhuận dưới 662 chục nghìn đồng, bỏ qua hiệu chỉnh liên tục. Cho $\\Phi(-1)=0{,}1587$.",
        "a": "$z=\\dfrac{662-680}{18}=-1$ nên xác suất xấp xỉ $\\Phi(-1)=0{,}1587$."
      },
      {
        "q": "Nếu các đơn hỏng thường xuất hiện cùng nhau theo đợt, bước nào phải xem lại trước tiên?\n Phép cộng phương sai dựa trên độc lập.\n Công thức lợi nhuận theo số đơn hỏng.\n Tính tuyến tính của kỳ vọng.",
        "a": "A. Kỳ vọng của tổng luôn bằng tổng kỳ vọng; phương sai của tổng chỉ bằng tổng phương sai khi các hiệp phương sai bằng 0."
      }
    ]
  },
  "9.1": {
    "dang": "9.1",
    "week": 9,
    "title": "Khoảng tin cậy cho trung bình khi chưa biết phương sai",
    "stem": "Thời gian hoàn thành của một mẫu bài tập của sinh viên được ghi theo tần số. Giả sử các quan sát được chọn ngẫu nhiên, độc lập từ một tổng thể chuẩn.\n Thời gian hoàn thành (phút) $35$ $38$ $41$ $44$ $47$ \n Số sinh viên $1$ $1$ $6$ $1$ $1$",
    "parts": [
      {
        "q": "Tính cỡ mẫu $n$, trung bình mẫu và phương sai mẫu (mẫu số $n-1$ ) từ bảng tần số.",
        "a": "$n=10$, $\\bar x=41$ phút, $\\sum f_i(x_i-\\bar x)^2=90$ nên $s^2=\\dfrac{90}{9}=10$ phút²."
      },
      {
        "q": "Chọn phân phối dùng để xác định giá trị tới hạn và lập khoảng tin cậy hai phía $95\\%$ cho trung bình tổng thể. Cho $t$ tới hạn bằng 2,262 với 9 bậc tự do.",
        "a": "Chưa biết phương sai tổng thể và tổng thể chuẩn nên dùng phân phối $t$ với 9 bậc tự do. $\\widehat{SE}=\\sqrt{\\dfrac{s^2}{n}}=\\sqrt{\\dfrac{90}{9\\cdot10}}=1$. Khoảng tin cậy: $41\\pm2{,}262\\cdot1$, tức $(38{,}738;\\ 43{,}262)$ phút."
      },
      {
        "q": "Nếu chỉ đổi đơn vị từ phút sang giây, trung bình, phương sai và hai đầu mút thay đổi thế nào?",
        "a": "Trung bình và hai đầu mút nhân với 60; phương sai nhân với $60^2=3600$."
      },
      {
        "q": "Khoảng vừa lập ước lượng đại lượng nào?\n Thời gian hoàn thành trung bình của tổng thể.\n Thời gian hoàn thành của sinh viên tiếp theo, với xác suất $95\\%$.\n Khoảng chứa đúng $95\\%$ số sinh viên.",
        "a": "A. Khoảng tin cậy được lập cho tham số $\\mu$, không phải cho từng quan sát."
      }
    ]
  },
  "9.2": {
    "dang": "9.2",
    "week": 9,
    "title": "Khoảng tin cậy xấp xỉ chuẩn cho tỷ lệ",
    "stem": "Một mẫu ngẫu nhiên đơn từ tổng thể rất lớn được hỏi có hài lòng với dịch vụ hay không. Kết quả như sau.\n Kết quả Hài lòng Không hài lòng Tổng \n Khảo sát $320$ $80$ $400$",
    "parts": [
      {
        "q": "Kiểm tra điều kiện xấp xỉ và lập khoảng tin cậy $95\\%$ cho tỷ lệ hài lòng, dùng $z=1{,}96$.",
        "a": "Số hài lòng 320 và số không hài lòng 80 đều không nhỏ hơn 10. $\\hat p=\\dfrac{320}{400}=0{,}8$, $\\widehat{SE}=\\sqrt{\\dfrac{0{,}8\\cdot0{,}2}{400}}=0{,}02$. Khoảng tin cậy $0{,}8\\pm1{,}96\\cdot0{,}02=(0{,}7608;\\ 0{,}8392)$."
      },
      {
        "q": "Từ khoảng ở ý a, suy ra khoảng tin cậy cho tỷ lệ không hài lòng. Kiểm tra bằng cách lập khoảng trực tiếp từ số không hài lòng.",
        "a": "Lấy 1 trừ hai đầu mút rồi đổi thứ tự: $(0{,}1608;\\ 0{,}2392)$. Lập trực tiếp: $0{,}2\\pm1{,}96\\sqrt{\\dfrac{0{,}2\\cdot0{,}8}{400}}$, cho cùng kết quả vì sai số chuẩn không đổi."
      },
      {
        "q": "Dùng tỷ lệ mẫu ở ý a làm tỷ lệ dự kiến, tính cỡ mẫu tối thiểu để biên sai số của khoảng tin cậy xấp xỉ chuẩn $95\\%$ không quá 0,03. Có thể giữ biểu thức làm tròn lên.",
        "a": "$n=\\left\\lceil\\dfrac{1{,}96^2\\cdot0{,}8\\cdot0{,}2}{0{,}03^2}\\right\\rceil=683$."
      },
      {
        "q": "Nếu 400 khách này thực ra tự nguyện tham gia, vấn đề nào xuất hiện?\n Tỷ lệ chắc chắn bị ước lượng quá cao.\n Tỷ lệ mẫu không còn tính được.\n Biên sai số không phản ánh được sai lệch do tự chọn tham gia.",
        "a": "C. Công thức biên sai số chỉ tính dao động của việc chọn ngẫu nhiên. Chiều của sai lệch do tự nguyện chưa biết được từ dữ liệu này."
      }
    ]
  },
  "9.3": {
    "dang": "9.3",
    "week": 9,
    "title": "Diễn giải mức tin cậy, sai số chuẩn và biên sai số",
    "stem": "Ba nhóm lấy mẫu ngẫu nhiên đơn từ cùng một tổng thể rất lớn để ước lượng tỷ lệ người dùng bật thông báo. Cả ba đều quan sát tỷ lệ mẫu bằng 0,2 và lập khoảng tin cậy hai phía bằng phương pháp xấp xỉ chuẩn, dùng sai số chuẩn ước lượng từ tỷ lệ mẫu.\n Nhóm Cỡ mẫu Mức tin cậy Giá trị tới hạn \n A $400$ $95\\%$ $1{,}96$ \n B $1600$ $95\\%$ $1{,}96$ \n C $1600$ $99\\%$ $2{,}576$",
    "parts": [
      {
        "q": "Tính sai số chuẩn ước lượng của tỷ lệ mẫu và biên sai số của khoảng tin cậy cho từng nhóm. Trong hai đại lượng đó, đại lượng nào phụ thuộc vào mức tin cậy khi cỡ mẫu và tỷ lệ mẫu giữ nguyên?",
        "a": "Nhóm Sai số chuẩn Biên sai số \n A $0{,}02$ $0{,}0392$ \n B $0{,}01$ $0{,}0196$ \n C $0{,}01$ $0{,}02576$ \n Chỉ biên sai số phụ thuộc mức tin cậy, qua giá trị tới hạn."
      },
      {
        "q": "Tính tỷ số độ rộng toàn khoảng của B so với A và của C so với B. Mỗi phép so sánh cho thấy ảnh hưởng của yếu tố nào (cỡ mẫu hay mức tin cậy)?",
        "a": "B so với A: $\\dfrac1{2}$, do cỡ mẫu gấp 4 lần. C so với B: $\\dfrac{2{,}576}{1{,}96}\\approx1{,}31$, do mức tin cậy cao hơn."
      },
      {
        "q": "Một nhóm khác dùng cùng phương pháp, mức tin cậy $95\\%$ và tỷ lệ mẫu 0,2, nhưng biên sai số bằng $\\dfrac1{4}$ biên sai số của A. Suy ra cỡ mẫu của nhóm đó.",
        "a": "Biên sai số tỷ lệ với $\\dfrac1{\\sqrt n}$ nên cỡ mẫu gấp $4^2=16$ lần: $400\\cdot16=6400$."
      },
      {
        "q": "Qua nhiều mẫu ngẫu nhiên, mức $95\\%$ nói về điều gì?\n Tỷ lệ dài hạn các khoảng do quy trình tạo ra chứa tham số.\n $95\\%$ cá thể có tỷ lệ riêng nằm trong khoảng.\n Mọi khoảng lập được đều chứa tỷ lệ tổng thể.",
        "a": "A. Tham số cố định; khoảng thay đổi theo mẫu, và khoảng $95\\%$ số khoảng như vậy chứa tham số."
      }
    ]
  },
  "10.1": {
    "dang": "10.1",
    "week": 10,
    "title": "Phân biệt mẫu gốc, mẫu bootstrap và phân phối bootstrap",
    "stem": "Mẫu thời gian tự học của bốn sinh viên độc lập là $\\left(4;4;4;8\\right)$ giờ. Mỗi mẫu bootstrap gồm bốn lượt chọn ngẫu nhiên độc lập, có hoàn lại từ bốn vị trí của mẫu gốc (mỗi vị trí có xác suất $\\dfrac1{4}$ ở mỗi lượt).",
    "parts": [
      {
        "q": "Có bao nhiêu dãy gồm bốn vị trí được rút có thứ tự từ mẫu gốc? Vì sao ba vị trí cùng mang giá trị 4 vẫn phải đếm riêng khi xác định xác suất?",
        "a": "$4^{4}=256$ dãy. Mỗi vị trí ứng với một sinh viên và có xác suất được chọn $\\dfrac1{4}$, nên giá trị 4 có xác suất $\\dfrac{3}{4}$ ở mỗi lượt. Gộp các vị trí lại thành một sẽ làm sai xác suất này."
      },
      {
        "q": "Gọi $K$ là số lần rút trúng vị trí mang giá trị 8. Lập bảng gồm mỗi giá trị có thể của $K$, trung bình của mẫu bootstrap tương ứng và xác suất của giá trị $K$ đó.",
        "a": "$K$ nhị thức với $n=4$, $p=\\dfrac1{4}$; trung bình bằng $4+K$.\n $K$ $0$ $1$ $2$ $3$ $4$ \n Trung bình $4$ $5$ $6$ $7$ $8$ \n Xác suất $\\dfrac{81}{256}$ $\\dfrac{108}{256}$ $\\dfrac{54}{256}$ $\\dfrac{12}{256}$ $\\dfrac{1}{256}$"
      },
      {
        "q": "Tính kỳ vọng của trung bình bootstrap, rồi so sánh với trung bình mẫu gốc.",
        "a": "$E(K)=4\\cdot\\dfrac1{4}=1$ nên kỳ vọng bằng $4+1=5$, đúng bằng trung bình mẫu gốc $\\dfrac{20}{4}=5$."
      },
      {
        "q": "Tăng số lần mô phỏng từ một nghìn lên một triệu cải thiện điều gì?\n Loại bỏ sai lệch trong cách tuyển sinh viên.\n Tăng số sinh viên độc lập trong mẫu gốc.\n Giảm dao động mô phỏng khi xấp xỉ phân phối bootstrap.",
        "a": "C. Mẫu gốc vẫn chỉ có bốn quan sát; lặp nhiều hơn chỉ làm phép xấp xỉ bằng mô phỏng chính xác hơn."
      }
    ]
  },
  "10.2": {
    "dang": "10.2",
    "week": 10,
    "title": "Sai số chuẩn và khoảng tin cậy bằng bootstrap",
    "stem": "Tám lượt tải trang độc lập cho trung bình 30,9 và trung vị 30,2 mili giây. Từ cùng các mẫu bootstrap thu được bảng sau.\n Thống kê Độ lệch chuẩn bootstrap Phân vị $2{,}5\\%$ Phân vị $97{,}5\\%$ \n Trung bình $0{,}7$ $29{,}5$ $32{,}9$ \n Trung vị $0{,}6$ $29{,}2$ $31{,}2$",
    "parts": [
      {
        "q": "Từ bảng, xác định sai số chuẩn bootstrap ước lượng và khoảng tin cậy bootstrap $95\\%$ theo phương pháp phân vị cho từng tham số: trung bình tổng thể và trung vị tổng thể.",
        "a": "Trung bình tổng thể: sai số chuẩn 0,7, khoảng $\\left(29{,}5;32{,}9\\right)$. Trung vị tổng thể: sai số chuẩn 0,6, khoảng $\\left(29{,}2;31{,}2\\right)$. Đơn vị mili giây."
      },
      {
        "q": "Với mỗi khoảng ở ý a, tính độ rộng toàn khoảng và khoảng cách từ từng đầu mút đến thống kê tương ứng của mẫu gốc. Xác định khoảng nào đối xứng quanh thống kê gốc.",
        "a": "Trung bình: độ rộng 3,4, khoảng cách 1,4 và 2, không đối xứng. Trung vị: độ rộng 2, khoảng cách 1 và 1, đối xứng."
      },
      {
        "q": "Trắc nghiệm. Xét tình huống khác: tám lượt tải trang gồm hai lượt tải trang của mỗi máy chủ trong bốn máy chủ độc lập, đại diện cho tổng thể máy chủ cần nghiên cứu. Hai lượt tải trang của cùng máy chủ có thể phụ thuộc. Nếu mục tiêu là suy rộng cho các máy chủ, khi sinh một mẫu bootstrap nên rút thế nào?\n Rút 4 máy chủ có hoàn lại; mỗi lần chọn một máy chủ, giữ nguyên cả hai lượt tải trang của máy chủ đó.\n Rút 8 lượt tải trang có hoàn lại như 8 quan sát độc lập.\n Rút 4 lượt tải trang có hoàn lại; bỏ lượt tải trang còn lại của mỗi máy chủ.\n Rút 4 máy chủ không hoàn lại; giữ nguyên cả hai lượt tải trang của mỗi máy chủ.",
        "a": "A. Đơn vị độc lập là máy chủ. Rút đủ 4 máy chủ không hoàn lại luôn trả lại đúng mẫu gốc nên không có dao động."
      },
      {
        "q": "Khoảng cho trung vị hẹp hơn cho phép kết luận gì từ bảng?\n Độ lệch chuẩn của tám quan sát bằng 0,6.\n Ở mẫu và quy trình này, khoảng cho trung vị hẹp hơn; hai khoảng ước lượng hai tham số khác nhau.\n Trung vị luôn là lựa chọn tốt hơn trung bình.",
        "a": "B. 0,6 là độ lệch chuẩn của các trung vị bootstrap, không phải của tám quan sát."
      }
    ]
  },
  "10.3": {
    "dang": "10.3",
    "week": 10,
    "title": "Xây dựng kiểm định từ câu hỏi thực tế và phân phối dưới giả thuyết không",
    "stem": "Trước khi thử nghiệm, nhóm thiết kế đặt câu hỏi liệu xác suất một người chọn giao diện mới thay vì giao diện cũ có lớn hơn $\\frac{1}{2}$ hay không. Trong 16 người được hỏi độc lập có 12 người chọn giao diện mới.",
    "parts": [
      {
        "q": "Gọi $p$ là xác suất một người chọn giao diện mới. Viết giả thuyết không và đối thuyết theo câu hỏi đã đặt trước, chọn thống kê kiểm định và nêu phân phối của thống kê đó dưới giả thuyết không.",
        "a": "$H_0:p=\\dfrac12$, $H_A:p>\\dfrac12$. Thống kê $X$ là số người chọn giao diện mới; dưới $H_0$, $X$ nhị thức với $n=16$, $p=\\dfrac12$."
      },
      {
        "q": "Viết giá trị $p$ một phía dưới dạng tổng tổ hợp. Dùng số dãy cho 12, 13, 14, 15, 16 người chọn giao diện mới lần lượt là 1.820; 560; 120; 16; 1 trên tổng $2^{16}=65\\,536$ dãy.",
        "a": "$P(X\\ge12)=\\dfrac{\\binom{16}{12}+\\binom{16}{13}+\\binom{16}{14}+\\binom{16}{15}+\\binom{16}{16}}{2^{16}}=\\dfrac{2517}{65\\,536}\\approx0{,}0384$."
      },
      {
        "q": "Giả sử ngay từ đầu câu hỏi là $p$ có khác $\\frac{1}{2}$ hay không. Dùng khoảng cách từ số người chọn giao diện mới đến 8 để xác định các kết quả ít nhất cũng cực đoan như 12, tính giá trị $p$ hai phía. So sánh cả hai giá trị $p$ với mức ý nghĩa 0,05; nêu quyết định của từng kiểm định.",
        "a": "Các kết quả cực đoan: $X\\ge12$ hoặc $X\\le4$. Phân phối đối xứng nên giá trị $p$ hai phía bằng $\\dfrac{5034}{65\\,536}\\approx0{,}0768$. Một phía: nhỏ hơn 0,05, bác bỏ $H_0$. Hai phía: lớn hơn 0,05, chưa bác bỏ $H_0$."
      },
      {
        "q": "Giá trị $p$ một phía mô tả gì?\n Xác suất có đúng 12 người chọn giao diện mới nếu làm lại.\n Xác suất thu ít nhất 12 người chọn giao diện mới nếu mỗi người chọn ngẫu nhiên giữa hai giao diện.\n Xác suất để điều “mỗi người chọn ngẫu nhiên giữa hai giao diện” đúng, tính sau thí nghiệm.",
        "a": "B. Giá trị $p$ được tính với giả thiết $H_0$ đúng, nên không thể là xác suất của chính $H_0$."
      }
    ]
  },
  "11.1": {
    "dang": "11.1",
    "week": 11,
    "title": "Kiểm định một trung bình tổng thể",
    "stem": "Một trang web cam kết thời gian tải trung bình không vượt 300 mili giây. Mẫu ngẫu nhiên có 16 lượt tải độc lập, trung bình 302 mili giây, độ lệch chuẩn mẫu 4 mili giây. Giả sử tổng thể chuẩn.",
    "parts": [
      {
        "q": "Gọi $\\mu$ là thời gian tải trung bình tổng thể. Để kiểm tra trang web có vượt cam kết 300 mili giây hay không, viết giả thuyết không và đối thuyết, rồi tính thống kê kiểm định tại $\\mu=300$.",
        "a": "$H_0:\\mu\\le300$ (xét tại biên $\\mu=300$ ), $H_A:\\mu>300$. $T=\\dfrac{302-300}{4/\\sqrt{16}}=\\dfrac{2}{1}=2$ với 15 bậc tự do."
      },
      {
        "q": "Dùng thống kê ở ý a để quyết định có bác bỏ giả thuyết không ở mức ý nghĩa $5\\%$ hay không. Kết luận theo câu hỏi về thời gian tải trung bình. Cho $t$ tới hạn một phía 1,753 và hai phía 2,131.",
        "a": "$2>1{,}753$ nên bác bỏ $H_0$. Có bằng chứng ở mức $5\\%$ rằng thời gian tải trung bình vượt 300 mili giây."
      },
      {
        "q": "Nếu câu hỏi nghiên cứu được đặt trước là thời gian tải trung bình có khác 300 mili giây hay không (theo cả hai hướng), hãy nêu đối thuyết và quyết định kiểm định ở mức $5\\%$. So sánh với ý b.",
        "a": "$H_A:\\mu\\ne300$, bác bỏ khi $|T|>2{,}131$. $2 nên chưa bác bỏ $H_0$. Quyết định khác ý b vì kiểm định hai phía chia $5\\%$ cho hai đuôi nên ngưỡng cao hơn."
      },
      {
        "q": "Vì sao cần chọn đối thuyết trước khi xem số liệu?\n Để luôn thu được giá trị $p$ nhỏ hơn.\n Để độ lệch chuẩn mẫu bằng 0.\n Để hướng kiểm định phản ánh câu hỏi đặt ra và giữ đúng mức sai lầm đã chọn.",
        "a": "C. Xem số liệu rồi mới chọn hướng làm xác suất sai lầm loại $I$ lớn hơn mức đã công bố."
      }
    ]
  },
  "11.2": {
    "dang": "11.2",
    "week": 11,
    "title": "Kiểm định một tỷ lệ tổng thể bằng xấp xỉ chuẩn",
    "stem": "Phòng đào tạo muốn biết tỷ lệ đạt chuẩn có vượt $50\\%$ không. Trong 100 sinh viên lấy ngẫu nhiên, độc lập, 65 sinh viên đạt chuẩn. Dùng kiểm định $z$ một phía cho tỷ lệ với giả thuyết không tại biên $p=0{,}5$.",
    "parts": [
      {
        "q": "Tính tỷ lệ mẫu. Kiểm tra điều kiện xấp xỉ và tính sai số chuẩn theo giả thuyết không.",
        "a": "$\\hat p=\\dfrac{65}{100}=0{,}65$. Dưới $H_0$, số kỳ vọng đạt chuẩn và không đạt chuẩn là 50 và 50, đều không nhỏ hơn 10. $SE_0=\\sqrt{\\dfrac{0{,}5\\cdot0{,}5}{100}}=0{,}05$."
      },
      {
        "q": "Tính thống kê $z$ cho kiểm định một phía tỷ lệ đạt chuẩn vượt $50\\%$. Quyết định bác bỏ hay không bác bỏ giả thuyết không và kết luận theo ngữ cảnh ở mức ý nghĩa $5\\%$, dùng ngưỡng 1,645.",
        "a": "$z=\\dfrac{0{,}65-0{,}5}{0{,}05}=3$. $z>1{,}645$ nên bác bỏ $H_0$: có bằng chứng tỷ lệ đạt chuẩn vượt $50\\%$."
      },
      {
        "q": "Vẫn với 100 sinh viên, tìm số sinh viên đạt chuẩn nhỏ nhất để bác bỏ theo cùng quy tắc.",
        "a": "Cần $\\dfrac{x-50}{\\sqrt{100\\cdot0{,}5\\cdot0{,}5}}>1{,}645$, tức $x>50+1{,}645\\cdot5=58{,}225$. Số nhỏ nhất là 59."
      },
      {
        "q": "Nếu chưa bác bỏ giả thuyết không, kết luận nào phù hợp?\n Tỷ lệ thật chắc chắn bằng $50\\%$.\n Bằng chứng chưa đủ để kết luận tỷ lệ vượt $50\\%$.\n Tỷ lệ thật chắc chắn nhỏ hơn $50\\%$.",
        "a": "B. Chưa bác bỏ $H_0$ không có nghĩa là đã chứng minh $H_0$ đúng."
      }
    ]
  },
  "11.3": {
    "dang": "11.3",
    "week": 11,
    "title": "Sai lầm loại I, sai lầm loại II và lực kiểm định",
    "stem": "Hai ngưỡng chặn giao dịch có đặc tính dưới đây. Giả thuyết không là giao dịch hợp lệ.\n Ngưỡng Chặn khi hợp lệ Chặn khi gian lận \n A $2\\%$ $75\\%$ \n B $8\\%$ $91\\%$",
    "parts": [
      {
        "q": "Mô tả sai lầm loại $I$, loại II và xác định lực kiểm định của từng ngưỡng đối với trường hợp gian lận.",
        "a": "Loại $I$: chặn khi giao dịch thực ra hợp lệ, xác suất $2\\%$ (A) và $8\\%$ (B). Loại II: không chặn khi giao dịch thực ra gian lận, xác suất $25\\%$ (A) và $9\\%$ (B). Lực kiểm định: $75\\%$ (A), $91\\%$ (B)."
      },
      {
        "q": "Trong 1.000 giao dịch gồm 950 giao dịch hợp lệ và 50 giao dịch gian lận, tính số lần chặn nhầm và số lần bỏ sót kỳ vọng ở mỗi ngưỡng.",
        "a": "A: chặn nhầm $950\\cdot0{,}02=19$, bỏ sót $50\\cdot0{,}25=12{,}5$. B: chặn nhầm 76, bỏ sót 4,5."
      },
      {
        "q": "Mỗi lần chặn nhầm tốn 1 đơn vị, mỗi giao dịch gian lận bị bỏ sót tốn 10 đơn vị, các kết quả còn lại không phát sinh chi phí. Tính tổn thất kỳ vọng cho mỗi ngưỡng trên 1.000 giao dịch ở ý b và chọn ngưỡng có tổn thất nhỏ hơn. Tính lại và chọn ngưỡng nếu chi phí bỏ sót giảm còn 1 đơn vị.",
        "a": "Chi phí bỏ sót 10: A $19+10\\cdot12{,}5=144$, B $76+10\\cdot4{,}5=121$, chọn B. Chi phí bỏ sót 1: A 31,5, B 80,5, chọn A."
      },
      {
        "q": "Lực $91\\%$ có nghĩa nào?\n $91\\%$ số lần chặn là đúng.\n $91\\%$ mọi giao dịch được phân loại đúng.\n Trong các giao dịch gian lận, xác suất phát hiện là $91\\%$.",
        "a": "C. Lực kiểm định là xác suất bác bỏ $H_0$ khi $H_0$ sai, nên mẫu số chỉ gồm các giao dịch gian lận."
      }
    ]
  },
  "12.2": {
    "dang": "12.2",
    "week": 12,
    "title": "Đánh giá ba giả định để diễn giải nhân quả",
    "stem": "Công ty quy định nhân viên thử việc chỉ dùng phần mềm mới. Nhân viên chính thức tự chọn phần mềm. Kỹ năng máy tính ảnh hưởng cả lựa chọn lẫn số việc hoàn thành nhưng không được ghi. Mẫu báo cáo của nhóm mới còn được gửi cho nhóm cũ dùng.",
    "parts": [
      {
        "q": "Với mỗi chi tiết sau — quy định với nhân viên thử việc, kỹ năng máy tính không được ghi, chia sẻ mẫu báo cáo giữa hai nhóm — xác định giả định nhân quả tương ứng bị đe dọa (positivity/chồng lấn, ignorability/không nhiễu có điều kiện, hoặc SUTVA/giả định về xử lý ổn định). Giải thích vì sao chi tiết đó gây vấn đề.",
        "a": "Quy định với nhân viên thử việc: positivity, vì nhân viên thử việc không có khả năng nhận phần mềm cũ. Kỹ năng máy tính không được ghi: ignorability, vì yếu tố này ảnh hưởng cả lựa chọn lẫn số việc hoàn thành mà không thể điều chỉnh. Chia sẻ mẫu báo cáo: SUTVA, vì số việc hoàn thành của người ở nhóm cũ phụ thuộc phương án của người khác."
      },
      {
        "q": "Trắc nghiệm. Giả sử có thể thay đổi quy định và tổ chức để hai nhóm không dùng chung mẫu báo cáo. Phương án nào đồng thời xử lý ba vấn đề ở ý a và diễn giải đúng phạm vi nếu vẫn phải loại nhân viên thử việc?\n Chỉ đo kỹ năng máy tính, giữ nguyên quy định và việc chia sẻ mẫu báo cáo; suy rộng cho mọi nhân viên.\n Cho phép cả hai phần mềm, phân bổ ngẫu nhiên trong từng loại hợp đồng, hai nhóm không dùng chung mẫu báo cáo; nếu buộc loại nhân viên thử việc, quần thể đích chỉ gồm nhân viên chính thức.\n Giữ quy định cũ, chỉ tăng số nhân viên; nếu loại nhân viên thử việc vẫn suy rộng ngay cho họ.\n Chỉ ngừng chia sẻ mẫu báo cáo, giữ cơ chế tự chọn và quy định cũ; coi mọi giả định đã thỏa mãn.",
        "a": "B. Mỗi vấn đề cần một thay đổi riêng: bỏ quy định cho positivity, gán ngẫu nhiên cho ignorability, tách hai nhóm cho SUTVA."
      },
      {
        "q": "Xét một tình huống khác: trong một loại hợp đồng, cả hai phần mềm đều được phép và mẫu của tầng đó chỉ có 5 nhân viên, tình cờ cả 5 người chọn cùng một phần mềm. Có quan sát được cả hai phần mềm trong tầng mẫu này không? Chỉ từ kết quả đó có thể kết luận rằng một phần mềm có xác suất được chọn bằng 0 trong tổng thể của tầng không? Giải thích.",
        "a": "Không quan sát được cả hai trong mẫu này. Cũng không thể kết luận xác suất bằng 0: với 5 người, việc cả nhóm chọn giống nhau có thể xảy ra ngẫu nhiên. Ví dụ nếu mỗi người chọn phần mềm cũ với xác suất 0,2 thì khả năng không ai chọn là $0{,}8^{5}\\approx0{,}33$."
      },
      {
        "q": "Khi chia dữ liệu theo loại hợp đồng, nhận định nào đúng về khả năng so sánh hai phần mềm và vấn đề nhiễu?\n Tạo lại được nhóm đối chứng cho nhân viên thử việc.\n So sánh được trong mỗi tầng có đủ hai nhóm, nhưng chưa xử lý được kỹ năng máy tính chưa đo.\n Loại bỏ mọi nhiễu do kỹ năng máy tính.",
        "a": "B. Chia tầng chỉ cân bằng theo loại hợp đồng; tầng chỉ có một phần mềm vẫn không có gì để so sánh."
      }
    ]
  },
  "12.3": {
    "dang": "12.3",
    "week": 12,
    "title": "Thiết kế thí nghiệm ngẫu nhiên phù hợp với tình huống",
    "stem": "Có 80 nhân viên đủ điều kiện và đồng ý thử hai quy trình nhập liệu trong hai tuần. Phương án $I$ gán 40 người đăng ký sớm nhất dùng quy trình mới, 40 người còn lại dùng quy trình cũ. Phương án II bốc thăm ngẫu nhiên không hoàn lại 40 trong 80 mã nhân viên (mọi tập 40 mã có xác suất như nhau) để gán quy trình mới, 40 mã còn lại được gán quy trình cũ.",
    "parts": [
      {
        "q": "Xác định đơn vị được gán, can thiệp và đối chứng. Đề xuất một biến kết quả đo bằng cùng quy trình ở cả hai nhóm sau hai tuần.",
        "a": "Đơn vị được gán: từng nhân viên. Can thiệp: quy trình mới. Đối chứng: quy trình cũ. Biến kết quả: số bản ghi nhập đúng trong cùng một ca, đếm theo cùng cách. Chấp nhận biến khác nếu hai nhóm được đo như nhau."
      },
      {
        "q": "So sánh cách xác định ai được dùng quy trình mới trong hai phương án. Nêu một đặc điểm của nhân viên có thể liên quan đồng thời đến thời điểm đăng ký và kết quả, làm sai lệch so sánh trong phương án $I$.",
        "a": "Phương án $I$ gán theo thời điểm đăng ký; phương án II gán theo bốc thăm, không phụ thuộc đặc điểm của nhân viên. Ví dụ mức thành thạo máy tính: người thành thạo vừa hay đăng ký sớm vừa nhập nhanh hơn. Khi đó chênh lệch ở phương án $I$ trộn tác động của quy trình với khác biệt có sẵn."
      },
      {
        "q": "Theo phương án II, 6 người được gán quy trình mới lại dùng quy trình cũ; giả sử 40 người được gán quy trình cũ đều tuân thủ. Lập bảng $2\\times2$, hàng là quy trình được gán, cột là quy trình thực dùng, kèm tổng hàng và cột. Giải thích vì sao so sánh kết quả theo quy trình thực dùng có thể làm mất lợi thế của gán ngẫu nhiên.",
        "a": "Được gán Dùng mới Dùng cũ Tổng \n Mới $34$ $6$ $40$ \n Cũ $0$ $40$ $40$ \n Tổng $34$ $46$ $80$ \n 6 người tự bỏ quy trình mới có thể khác những người còn lại. Nhóm theo thực dùng do cả bốc thăm lẫn lựa chọn cá nhân tạo ra nên không còn so sánh được như hai nhóm được gán."
      },
      {
        "q": "Ngẫu nhiên hóa bảo đảm điều gì trong thiết kế này?\n Mẫu tự nguyện đại diện cho mọi nhân viên.\n Mọi đặc điểm nền sẽ giống hệt nhau giữa hai nhóm.\n Mỗi nhân viên có xác suất được gán quy trình mới bằng $\\frac{1}{2}$.",
        "a": "C. Hai nhóm chỉ cân bằng về mặt trung bình qua nhiều lần bốc thăm; một lần bốc thăm vẫn có thể lệch. Gán ngẫu nhiên cũng không làm mẫu tự nguyện trở thành đại diện."
      }
    ]
  },
  "14.2": {
    "dang": "14.2",
    "week": 14,
    "title": "Hệ số xác định của hai mô hình",
    "stem": "Hai mô hình cho dự đoán trên cùng năm quan sát.\n Quan sát $1$ $2$ $3$ $4$ $5$ \n Thời gian thật (giờ) $8$ $7$ $9$ $6$ $10$ \n Mô hình A $7{,}5$ $6{,}5$ $8{,}5$ $6{,}1$ $9{,}9$ \n Mô hình B $8$ $6$ $10$ $7$ $11$",
    "parts": [
      {
        "q": "Lập bảng phần dư (thời gian thật trừ thời gian dự đoán) của từng quan sát cho cả hai mô hình. Tính tổng bình phương phần dư (RSS) của mỗi mô hình.",
        "a": "Quan sát $1$ $2$ $3$ $4$ $5$ \n Phần dư A $0{,}5$ $0{,}5$ $0{,}5$ $-0{,}1$ $0{,}1$ \n Phần dư B $0$ $1$ $-1$ $-1$ $-1$ \n RSS $_A=0{,}77$ giờ², RSS $_B=4$ giờ²."
      },
      {
        "q": "Tính tổng bình phương độ lệch của thời gian thật so với trung bình mẫu (TSS), rồi tính $R^2$ của mỗi mô hình trên năm quan sát. Tính thêm RSS nếu dùng trung bình thời gian thật làm dự đoán hằng cho cả năm quan sát.",
        "a": "$\\bar y=8$, TSS $=10$ giờ². $R^2_A=1-\\dfrac{0{,}77}{10}=0{,}923$; $R^2_B=1-\\dfrac{4}{10}=0{,}6$. Dự đoán hằng bằng trung bình cho RSS $=$ TSS $=10$, tức $R^2=0$."
      },
      {
        "q": "Nếu đổi toàn bộ số đo và dự đoán từ giờ sang phút, RSS và $R^2$ thay đổi như thế nào?",
        "a": "RSS nhân với $60^2=3600$. $R^2$ không đổi vì RSS và TSS cùng nhân một hệ số."
      },
      {
        "q": "$R^2$ cao hơn trên cùng bộ dữ liệu cho biết điều gì?\n Dự báo cho quan sát mới luôn tốt hơn.\n RSS nhỏ hơn trên bộ dữ liệu đó.\n Mô hình đã nhận diện quan hệ nhân quả.",
        "a": "B. TSS như nhau nên $R^2$ cao hơn tương đương RSS nhỏ hơn. Điều này chưa nói gì về dữ liệu mới."
      }
    ]
  },
  "14.3": {
    "dang": "14.3",
    "week": 14,
    "title": "Sai số chuẩn phần dư và hệ số xác định",
    "stem": "Hai mô hình hồi quy tuyến tính đơn có hệ số chặn, cùng biến kết quả là thời gian xử lý (giây), được khớp trên hai mẫu khác nhau. RSS là tổng bình phương phần dư, TSS là tổng bình phương độ lệch của kết quả quan sát so với trung bình mẫu.\n Mẫu $n$ RSS (giây²) TSS (giây²) \n A $14$ $300$ $1.500$ \n B $42$ $360$ $1.800$",
    "parts": [
      {
        "q": "Tính sai số chuẩn phần dư $\\mathrm{RSE}=\\sqrt{\\dfrac{\\mathrm{RSS}}{n-2}}$ và $R^2$ trên từng mẫu. Ghi đơn vị của các đại lượng.",
        "a": "A: RSE $=\\sqrt{\\dfrac{300}{12}}=5$ giây, $R^2=1-\\dfrac{300}{1500}=0{,}8$. B: RSE $=\\sqrt{\\dfrac{360}{40}}=3$ giây, $R^2=1-\\dfrac{360}{1800}=0{,}8$. $R^2$ không có đơn vị."
      },
      {
        "q": "Dựa vào RSE, xác định mẫu nào có mức phân tán phần dư quanh đường hồi quy lớn hơn (theo thang đo giây). Hai giá trị $R^2$ có đưa đến cùng cách xếp hạng không? Giải thích.",
        "a": "Mẫu A phân tán hơn vì RSE lớn hơn. Hai giá trị $R^2$ bằng nhau nên không xếp hạng được hai mẫu, dù RSE khác nhau. $R^2$ so RSS với TSS của chính mẫu đó, còn RSE đo cỡ phần dư theo giây."
      },
      {
        "q": "Dùng RSE ở ý a và cỡ mẫu để tính lại RSS cho mỗi mẫu. So sánh thứ tự của hai mẫu theo RSS với thứ tự theo RSE và giải thích vì sao chúng khác nhau.",
        "a": "RSS $_A=12\\cdot5^2=300$, RSS $_B=40\\cdot3^2=360$. Mẫu B có RSS lớn hơn nhưng RSE nhỏ hơn, vì RSS cộng dồn trên nhiều quan sát hơn, còn RSE đã chia cho bậc tự do."
      },
      {
        "q": "Cùng $R^2$ có bảo đảm cùng sai số chuẩn phần dư không?\n Có nếu cùng đơn vị đo.\n Có vì đều là hồi quy đơn.\n Không, $R^2$ đo tỷ phần biến thiên, còn RSE phụ thuộc quy mô sai số và bậc tự do.",
        "a": "C. Hai mẫu có thể cùng $R^2$ nhưng TSS và cỡ mẫu khác nhau, khi đó RSE khác nhau."
      }
    ]
  }
};
