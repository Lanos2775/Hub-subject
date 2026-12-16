// Theo slide Tuan1–15 và các dạng bài hw01–15. Trong mỗi bộ lựa chọn,
// phương án đầu là đáp án đúng. quiz.js xáo trộn khi hiển thị.
(() => {
  const bank = [];
  function add(week, section, question, result, hint, principle, ...steps) {
    const choices = Array.isArray(result) ? result : null;
    bank.push({
      week, question, choices, answer: choices ? choices[0] : result,
      hint, principle, steps,
      lesson: { id: week, section, label: `Tuần ${week} · Mục ${section}` }
    });
  }

  // Tuần 1
  add(1, 1, 'Mệnh đề phản đảo của p → q là gì?',
    ['¬q → ¬p', 'q → p', '¬p → ¬q', 'p ∧ ¬q'],
    'Đổi chỗ hai vế rồi phủ định từng vế.', 'Phản đảo tương đương với mệnh đề gốc.',
    'Đảo chiều được q → p.', 'Phủ định cả hai vế được ¬q → ¬p.');
  add(1, 1, 'Có bao nhiêu dòng trong bảng chân trị làm p → q sai?', 1,
    'Xét riêng trường hợp p đúng.', 'Kéo theo chỉ sai khi giả thiết đúng và kết luận sai.',
    'Nếu p sai, cả hai giá trị của q đều cho kết quả đúng.', 'Nếu p đúng, chỉ q sai làm kéo theo sai.');
  add(1, 2, 'Phủ định của “Mọi sinh viên đều đã nộp bài” là gì?',
    ['Có sinh viên chưa nộp bài', 'Không ai nộp bài', 'Có sinh viên đã nộp bài', 'Mọi sinh viên đều nộp muộn'],
    'Một phản ví dụ có đủ không?', 'Phủ định lượng từ phổ dụng chuyển nó thành lượng từ tồn tại.',
    'Đổi “mọi” thành “có ít nhất một”.', 'Phủ định “đã nộp” thành “chưa nộp”.');
  add(1, 1, 'Trong bảng chân trị của (p ⊕ q) → (p ∨ q), có bao nhiêu dòng đúng?', 4,
    'Khi XOR đúng thì OR lấy giá trị nào?', 'XOR đúng khi chính xác một vế đúng.',
    'Hai dòng khác giá trị đều làm OR đúng.', 'Hai dòng còn lại có tiền đề sai nên kéo theo cũng đúng.');

  // Tuần 2
  add(2, 2, 'Từ p → q và ¬q suy ra ¬p theo quy tắc nào?',
    ['Modus tollens', 'Modus ponens', 'Tam đoạn luận tuyển', 'Hội'],
    'Kết luận đến từ việc bác bỏ hệ quả.', 'Modus tollens sử dụng phản đảo.',
    'Viết p → q thành ¬q → ¬p.', 'Dùng ¬q để suy ra ¬p.');
  add(2, 1, 'Trên tập số nguyên, phát biểu nào đúng?',
    ['∀x ∃y (y > x)', '∃y ∀x (y > x)', '∀x ∀y (y > x)', '∃x ∀y (x > y)'],
    'Thử chọn y phụ thuộc vào x.', 'Thứ tự lượng từ quyết định biến nào được chọn trước.',
    'Với x bất kỳ, chọn y = x + 1.', 'Không có số nguyên lớn nhất nên không thể chọn một cận trên chung.');
  add(2, 2, 'Có bao nhiêu cách gán p, q làm cả hai giả thiết p → q và q đúng nhưng kết luận p sai?', 1,
    'Cố định kết luận sai trước.', 'Chỉ một phản ví dụ cũng bác bỏ một suy luận.',
    'Bắt buộc p sai và q đúng.', 'Khi đó p → q đúng. Đây là cách gán duy nhất.');
  add(2, 1, 'Miền của x và y là {1, 2, 3}. Có bao nhiêu x thỏa ∀y (x ≥ y)?', 1,
    'Thử y lớn nhất.', 'Mệnh đề phải đúng với từng y trong miền.',
    'Đặt y = 3, suy ra x ≥ 3.', 'Chỉ x = 3 thỏa cả ba phép so sánh.');

  // Tuần 3
  add(3, 1, 'Trong đại số Bool, xy + x¬y rút gọn thành gì?',
    ['x', 'y', '1', 'xy'], 'Đặt x làm nhân tử chung.', 'Một biến OR với phủ định của nó luôn bằng 1.',
    'Ta có x(y + ¬y).', 'Do y + ¬y = 1, kết quả là x.');
  add(3, 1, 'Hàm F(x,y,z) = x¬y + y¬z bằng 1 ở bao nhiêu bộ ba bit?', 4,
    'Chia theo hai giá trị của y.', 'Hai trường hợp y = 0 và y = 1 rời nhau.',
    'Nếu y = 0 thì x = 1 và z tùy ý, có 2 bộ.', 'Nếu y = 1 thì z = 0 và x tùy ý, thêm 2 bộ.');
  add(3, 4, 'Bậc tăng chặt của 5n² + 20n + 7 khi n tăng là gì?',
    ['Θ(n²)', 'Θ(n)', 'Θ(n³)', 'Θ(log n)'], 'Chia biểu thức cho n².', 'Tỉ số tiến tới một hằng số dương xác nhận cùng bậc tăng.',
    'Tỉ số bằng 5 + 20/n + 7/n².', 'Giới hạn là 5 nên hàm thuộc Θ(n²).');
  add(3, 5, 'Dùng Euclid tìm ƯCLN của 252 và 105.', 21,
    'Chia 252 cho 105 lấy dư.', 'Thay cặp số bằng số chia và số dư đến khi dư bằng 0.',
    '252 = 2 × 105 + 42 và 105 = 2 × 42 + 21.', '42 = 2 × 21 nên ƯCLN là 21.');

  // Tuần 4
  add(4, 2, 'Tìm nghịch đảo dương nhỏ nhất của 101 modulo 4620.', 1601,
    'Dùng Euclid mở rộng hoặc kiểm tra tích có dư 1.', 'Nghịch đảo là hệ số của 101 trong đẳng thức Bézout cho 1.',
    'Các số dư liên tiếp là 75, 26, 23, 3, 2, 1.', 'Thế ngược được 1 = 1601 × 101 − 35 × 4620.');
  add(4, 1, 'Phân tích nguyên tố nào đúng cho 7007?',
    ['7² × 11 × 13', '7 × 11² × 13', '7 × 11 × 13²', '7³ × 11'],
    'Tách 7007 thành 7 × 1001.', 'Chia tiếp cho các thừa số nguyên tố đến khi thương bằng 1.',
    '1001 = 7 × 143.', '143 = 11 × 13, vậy có hai thừa số 7.');
  add(4, 5, 'Số dư của 3¹³ khi chia cho 17 là bao nhiêu?', 12,
    'Viết 13 = 8 + 4 + 1.', 'Bình phương liên tiếp và lấy dư sau mỗi bước.',
    '3⁴ ≡ 13 và 3⁸ ≡ 16 (mod 17).', '16 × 13 × 3 = 624, chia 17 dư 12.');
  add(4, 6, 'Trong RSA với p = 5, q = 11, e = 3, số nào là số mũ bí mật d?',
    ['27', '17', '13', '3'], 'Tính φ(55) trước.', 'Chọn d sao cho ed ≡ 1 modulo φ(n).',
    'φ(55) = 4 × 10 = 40.', '3 × 27 = 81 = 2 × 40 + 1.');

  // Tuần 5
  add(5, 1, 'Khi chứng minh công thức tổng lập phương từ 1 đến n, cần cộng gì vào tổng đến k để có tổng đến k + 1?',
    ['(k + 1)³', 'k³', '(k + 1)²', '3k²'], 'Xác định số hạng mới.', 'Bước quy nạp tách tổng mới thành tổng cũ và số hạng cuối.',
    'Tổng cũ đã chứa k³.', 'Số hạng tiếp theo là lập phương của k + 1.');
  add(5, 1, 'Tính 1·1! + 2·2! + 3·3! + 4·4!.', 119,
    'Viết k·k! dưới dạng hiệu hai giai thừa.', 'Tổng dạng hiệu liên tiếp triệt tiêu các số hạng giữa.',
    'k·k! = (k + 1)! − k!.', 'Tổng bằng 5! − 1! = 119.');
  add(5, 2, 'Cho F₀ = 0, F₁ = 1 và mỗi số sau là tổng hai số liền trước. Tính F₈.', 21,
    'Viết dãy kèm chỉ số bắt đầu từ 0.', 'Công thức đệ quy cần hai giá trị đầu.',
    'F₂ đến F₆ lần lượt là 1, 2, 3, 5, 8.', 'F₇ = 13 nên F₈ = 13 + 8 = 21.');
  add(5, 1, 'Để chứng minh 2ⁿ nhỏ hơn n! với mọi n ≥ 4 bằng quy nạp bước 1, cần kiểm tra cơ sở nào?',
    ['16 nhỏ hơn 24', '8 nhỏ hơn 6', '32 nhỏ hơn 120', '4 nhỏ hơn 2'],
    'Xét giá trị đầu tiên trong miền.', 'Bước chuyển chỉ chứng minh các trường hợp sau cơ sở.',
    'Thay n = 4 cho hai vế.', '2⁴ = 16 và 4! = 24.');

  // Tuần 6
  add(6, 1, 'Có bao nhiêu chuỗi bit độ dài 10?', 1024,
    'Mỗi vị trí có hai lựa chọn.', 'Dùng quy tắc nhân cho các vị trí độc lập.',
    'Mỗi lần thêm một bit, số chuỗi tăng gấp đôi.', 'Có 2¹⁰ = 1024 chuỗi.');
  add(6, 3, 'Có bao nhiêu chuỗi 8 bit bắt đầu bằng 101 hoặc kết thúc bằng 11?', 88,
    'Đừng đếm hai lần chuỗi thỏa cả hai.', 'Số phần tử hợp bằng tổng hai số lượng trừ phần giao.',
    'Hai nhóm có 2⁵ = 32 và 2⁶ = 64 chuỗi.', 'Phần giao còn 3 bit tự do, nên có 32 + 64 − 8 = 88 chuỗi.');
  add(6, 4, 'Cần ít nhất bao nhiêu người để chắc chắn có 3 người cùng tháng sinh?',
    ['25', '24', '36', '13'], 'Xếp tối đa hai người mỗi tháng.', 'Dirichlet xét số phần tử lớn nhất vẫn tránh được điều cần chứng minh.',
    '12 tháng có thể chứa 24 người mà mỗi tháng chỉ có hai.', 'Người thứ 25 buộc một tháng có ít nhất ba người.');
  add(6, 1, 'Có bao nhiêu số nguyên dương có ba chữ số chia hết cho 7?',
    ['128', '127', '129', '142'], 'Tìm bội đầu và bội cuối.', 'Đếm các chỉ số nguyên trong đoạn đóng.',
    'Bội đầu là 105 = 15 × 7, bội cuối là 994 = 142 × 7.', 'Có 142 − 15 + 1 = 128 chỉ số.');

  // Tuần 7
  add(7, 1, 'Có bao nhiêu hoán vị của tập {a, b, c, d, e, f, g}?', 5040,
    'Sau mỗi lần đặt một chữ, còn ít đi một lựa chọn.', 'Sắp xếp n phần tử phân biệt có n! cách.',
    'Số lựa chọn giảm từ 7 xuống 1.', 'Tích 7 × 6 × 5 × 4 × 3 × 2 × 1 bằng 5040.');
  add(7, 2, 'Có bao nhiêu chuỗi 10 bit chứa đúng ba bit 0?', 120,
    'Chọn vị trí cho ba số 0.', 'Đổi thứ tự các vị trí đã chọn không tạo chuỗi mới.',
    'Chọn 3 vị trí trong 10, các vị trí còn lại là 1.', 'C(10,3) = 10 × 9 × 8 / 6 = 120.');
  add(7, 5, 'Hệ số của x⁵y⁸ trong (x + y)¹³ bằng bao nhiêu?',
    ['1287', '715', '1716', '8192'], 'Có bao nhiêu cách chọn năm thừa số cho x?', 'Mỗi số hạng ứng với một lựa chọn từ từng ngoặc.',
    'Chọn x từ 5 trong 13 ngoặc và y từ 8 ngoặc còn lại.', 'C(13,5) = 13! / (5!8!) = 1287.');
  add(7, 4, 'Có thể xếp các chữ của BANANA thành bao nhiêu xâu phân biệt?',
    ['60', '720', '120', '30'], 'Đếm số lần lặp của A và N.', 'Chia cho các hoán vị nội bộ của từng nhóm chữ giống nhau.',
    'Sáu chữ có ba A, hai N và một B.', '6! / (3!2!) = 60.');

  // Tuần 8
  add(8, 3, 'Có bao nhiêu xâu nhị phân khác rỗng có độ dài dưới 7?', 126,
    'Cộng số xâu theo từng độ dài.', 'Mỗi hệ số bậc k trong hàm sinh 1/(1 − 2x) đếm 2ᵏ xâu.',
    'Các độ dài được phép là 1 đến 6.', 'Cộng 2 + 4 + 8 + 16 + 32 + 64 = 126.');
  add(8, 1, 'Có bao nhiêu xâu 5 bit không chứa hai bit 1 liên tiếp?', 13,
    'Xâu hợp lệ kết thúc bằng 0 hoặc 01.', 'Bỏ đuôi tương ứng cho truy hồi aₙ = aₙ₋₁ + aₙ₋₂ với n ≥ 2.',
    'Có một xâu rỗng và hai xâu dài 1.', 'Các giá trị tiếp theo là 3, 5, 8 và 13.');
  add(8, 2, 'Với n là lũy thừa của 2, T(1) = 1 và T(n) = 2T(n/2) + n khi n > 1. T(8) bằng bao nhiêu?',
    ['32', '24', '16', '64'], 'Tính lần lượt từ T(2).', 'Mỗi bài toán tạo hai bài toán con và tốn thêm n đơn vị.',
    'T(2) = 4 và T(4) = 12.', 'T(8) = 2 × 12 + 8 = 32.');
  add(8, 3, 'Hệ số của x⁴ trong (1 + x + x² + …)² là bao nhiêu?',
    ['5', '4', '8', '16'], 'Ghép hai số mũ có tổng bằng 4.', 'Hệ số của tích là tổng các tích hệ số có bậc cộng lại đúng yêu cầu.',
    'Số mũ thứ nhất nhận các giá trị từ 0 đến 4.', 'Mỗi giá trị xác định đúng một số mũ còn lại nên có 5 cách.');

  // Tuần 9
  add(9, 2, 'Vì sao không tồn tại đơn đồ thị vô hướng có 15 đỉnh đều bậc 5?',
    ['Tổng bậc là số lẻ', 'Bậc 5 vượt số đỉnh', 'Mọi bậc phải chẵn', 'Số đỉnh phải chẵn'],
    'Tính tổng bậc.', 'Mỗi cạnh vô hướng đóng góp hai đơn vị vào tổng bậc.',
    'Tổng bậc yêu cầu là 15 × 5 = 75.', 'Không có số cạnh nguyên nào khi nhân đôi cho 75.');
  add(9, 4, 'Đồ thị hai phía đầy đủ K₃,₅ có bao nhiêu cạnh?', 15,
    'Mỗi đỉnh bên thứ nhất nối tới toàn bộ bên thứ hai.', 'Mỗi cặp đỉnh khác phía xác định một cạnh.',
    'Có 3 cách chọn đầu bên trái.', 'Mỗi đầu trái có 5 cách chọn đầu phải nên có 15 cạnh.');
  add(9, 9, 'Một đồ thị vô hướng liên thông có đúng hai đỉnh bậc lẻ. Điều gì chắc chắn đúng?',
    ['Có đường đi Euler mở', 'Có chu trình Euler', 'Có chu trình Hamilton', 'Là cây'],
    'Hai đầu mút có vai trò gì?', 'Đường đi Euler sử dụng mỗi cạnh đúng một lần.',
    'Ở đỉnh trung gian, cạnh vào và ra ghép thành cặp.', 'Theo định lý Euler, hai đỉnh lẻ là hai đầu mút của đường đi mở.');
  add(9, 6, 'Ma trận kề của đơn đồ thị vô hướng có 18 số 1. Đồ thị có bao nhiêu cạnh?', 9,
    'So sánh hai ô đối xứng qua đường chéo chính.', 'Mỗi cạnh xuất hiện ở cả hai hướng trong ma trận kề.',
    'Cạnh uv đóng góp tại ô (u,v) và (v,u).', 'Chia 18 cho 2 được 9 cạnh.');

  // Tuần 10
  add(10, 1, 'Đồ thị vô hướng chỉ có các cạnh AB = 2, AC = 7, BC = 1, BD = 6, CD = 3. Khoảng cách từ A tới D là bao nhiêu?', 6,
    'Thử cập nhật khoảng cách đến C qua B.', 'Dijkstra chốt lần lượt đỉnh có khoảng cách tạm nhỏ nhất khi các trọng số không âm.',
    'Qua B, khoảng cách đến C giảm từ 7 xuống 3, đến D là 8.', 'Qua C, khoảng cách đến D giảm còn 3 + 3 = 6.');
  add(10, 2, 'Một đồ thị phẳng liên thông có 8 đỉnh, 12 cạnh. Hình vẽ phẳng có bao nhiêu miền kể cả miền ngoài?', 6,
    'Dùng công thức Euler.', 'Số đỉnh trừ số cạnh cộng số miền bằng 2.',
    'Thay vào được 8 − 12 + f = 2.', 'Suy ra f = 6.');
  add(10, 3, 'Sắc số của chu trình C₅ bằng bao nhiêu?',
    ['3', '2', '4', '5'], 'Thử tô xen kẽ hai màu.', 'Chu trình lẻ không thể tô hợp lệ bằng hai màu.',
    'Nếu tô xen kẽ thì đỉnh thứ năm trùng màu đỉnh đầu.', 'Dùng màu thứ ba cho đỉnh cuối là đủ.');
  add(10, 2, 'Đơn đồ thị phẳng có 7 đỉnh có tối đa bao nhiêu cạnh?',
    ['15', '21', '14', '10'], 'Dùng cận 3v − 6.', 'Cận đạt được khi mọi miền đều là tam giác.',
    'Thay v = 7 được 3 × 7 − 6 = 15.', 'Từ một tam giác, thêm 4 đỉnh lần lượt vào các miền tam giác và nối tới ba góc để đạt 15 cạnh.');

  // Tuần 11
  add(11, 4, 'DFS tạo cây khung cho đồ thị liên thông 18 đỉnh. Cây khung có bao nhiêu cạnh?', 17,
    'Mỗi đỉnh ngoài gốc được phát hiện qua một cạnh.', 'Cây khung chứa tất cả các đỉnh và không có chu trình.',
    'Có 18 − 1 đỉnh ngoài gốc.', 'Mỗi đỉnh đóng góp một cạnh đến cha nên có 17 cạnh.');
  add(11, 3, 'Gốc A có con trái B và con phải C. B chỉ có con phải D. C và D là lá. Thứ tự duyệt trung tự là gì?',
    ['B D A C', 'A B D C', 'D B C A', 'B A D C'],
    'Duyệt hết cây trái trước khi thăm gốc.', 'Trung tự đi theo thứ tự trái, gốc, phải.',
    'Cây gốc B cho B rồi D.', 'Tiếp theo thăm A và cuối cùng là C.');
  add(11, 2, 'Huffman bắt đầu với các trọng số 2, 3, 7, 9. Nút mới ở lần gộp thứ hai có trọng số bao nhiêu?', 12,
    'Đưa nút vừa gộp vào lại tập ứng viên.', 'Mỗi lần chọn hai trọng số nhỏ nhất còn lại.',
    'Gộp 2 và 3 thành 5, còn 5, 7, 9.', 'Gộp 5 và 7 thành 12.');
  add(11, 5, 'Kruskal xét AB = 1, BC = 2, AC = 3, CD = 4, AD = 5 theo thứ tự đó. Cạnh nào bị bỏ qua đầu tiên?',
    ['AC', 'AB', 'BC', 'CD'], 'Sau hai cạnh đầu, A và C đã liên thông chưa?', 'Kruskal bỏ cạnh nối hai đỉnh đã cùng thành phần liên thông.',
    'AB và BC tạo đường A–B–C.', 'Thêm AC khép tam giác nên cạnh này bị loại.');

  // Tuần 12
  add(12, 1, 'Với S → 0A | 1A, A → 0B, B → 1A | 1, xâu nào sinh được từ S?',
    ['10101', '10110', '10001', '10100'], 'Sau bit đầu, mỗi vòng thêm khối 01.', 'Một suy dẫn thành công phải kết thúc với toàn ký hiệu kết thúc.',
    'S ⇒ 1A ⇒ 10B ⇒ 101A.', 'Tiếp tục 101A ⇒ 1010B ⇒ 10101.');
  add(12, 1, 'Cho S → 0S1 | λ với λ là xâu rỗng. Cần bao nhiêu lần áp dụng luật, kể cả luật kết thúc, để sinh 000111?', 4,
    'Mỗi lần đệ quy thêm một cặp ký hiệu.', 'Luật đệ quy vẫn để lại S cho đến khi dùng luật rỗng.',
    'Ba lần sinh cặp cho 000S111.', 'Thay S bằng λ thêm một lần, tổng cộng 4 lần.');
  add(12, 2, 'Trong phân cấp Chomsky, loại hẹp nhất của văn phạm S → aS | b là gì?',
    ['Loại 3', 'Loại 2', 'Loại 1', 'Loại 0'], 'Quan sát vị trí ký hiệu chưa kết thúc.', 'Văn phạm tuyến tính phải với các luật dạng A → aB hoặc A → a là chính quy.',
    'aS có S ở tận cùng bên phải.', 'b là ký hiệu kết thúc nên cả hai luật đều đạt loại 3.');
  add(12, 3, 'Cây dẫn xuất theo S → AB, A → aA | a, B → b cho xâu aaab có bao nhiêu lá?', 4,
    'Đọc lá từ trái qua phải.', 'Trong cây này mỗi lá là một ký hiệu kết thúc.',
    'Cây con A cho ba lá a.', 'Cây con B thêm một lá b, tổng bằng 4.');

  // Tuần 13
  add(13, 2, 'Cho A = {0, 11}, B = {00, 01}. Có bao nhiêu xâu phân biệt trong AB?', 4,
    'Nối từng xâu của A với từng xâu của B.', 'Phép nối ngôn ngữ chỉ giữ một bản của mỗi xâu.',
    'Từ 0 được 000 và 001.', 'Từ 11 được 1100 và 1101. Bốn xâu đều khác nhau.');
  add(13, 1, 'Máy Mealy có trạng thái E, O, bắt đầu ở E. Đọc 1 thì đổi trạng thái, đọc 0 thì giữ nguyên. Máy xuất 1 nếu trạng thái mới là O, ngược lại xuất 0. Đầu ra với 101 là gì?',
    ['110', '101', '011', '100'], 'Ghi trạng thái ngay sau từng bit.', 'Mỗi bước của máy Mealy sinh một ký hiệu đầu ra.',
    'Các trạng thái mới lần lượt là O, O, E.', 'Đổi chúng thành các bit 1, 1, 0.');
  add(13, 4, 'Khi chuyển NFA có 3 trạng thái sang DFA bằng thuật toán tập con, có tối đa bao nhiêu tập trạng thái kể cả tập rỗng?', 8,
    'Mỗi trạng thái có thể có mặt hoặc vắng mặt.', 'Tập lũy thừa của tập n phần tử có 2ⁿ phần tử.',
    'Ba quyết định nhị phân cho 2³ = 8 tập.', 'DFA thực tế có thể dùng ít hơn nếu có tập không đạt tới.');
  add(13, 3, 'DFA tối thiểu nhận các xâu nhị phân có số bit 1 chẵn cần bao nhiêu trạng thái?',
    ['2', '1', '3', '4'], 'Chỉ cần nhớ tính chẵn lẻ.', 'Hai tiền tố cần phân biệt nếu cùng một hậu tố khiến chỉ một xâu được nhận.',
    'Xâu rỗng được nhận và xâu 1 bị loại nên cần ít nhất hai trạng thái.', 'Hai trạng thái chẵn và lẻ là đủ vì chỉ bit 1 làm đổi tính chẵn lẻ.');

  // Tuần 14
  add(14, 2, 'Biểu thức 001* mô tả tập xâu nào?',
    ['Hai số 0 rồi tùy ý số bit 1', 'Lặp cả khối 001', 'Hai số 0 rồi ít nhất một bit 1', 'Một số 0 rồi lặp khối 01'],
    'Dấu sao tác động lên ký hiệu ngay trước nó.', 'Sao Kleene cho phép lặp từ 0 lần.',
    'Hai bit 0 đầu là bắt buộc.', 'Phần 1* có thể rỗng hoặc gồm một hay nhiều bit 1.');
  add(14, 1, 'Có bao nhiêu xâu trong (01)* có độ dài không quá 8, kể cả xâu rỗng?', 5,
    'Độ dài mỗi khối bằng 2.', 'Mỗi số lần lặp xác định duy nhất một xâu.',
    'Độ dài có thể là 0, 2, 4, 6, 8.', 'Có 5 giá trị khác nhau.');
  add(14, 5, 'Ngôn ngữ nào không chính quy trên bảng chữ {0, 1}?',
    ['Các xâu 0ⁿ1ⁿ với n ≥ 0', 'Các xâu kết thúc bằng 01', 'Các xâu có số bit 1 chẵn', 'Các xâu chỉ gồm bit 0'],
    'Xét số lượng tiền tố chỉ gồm 0 mà máy cần phân biệt.', 'DFA chỉ có hữu hạn trạng thái.',
    'Với N trạng thái, hai trong N + 1 tiền tố từ 0⁰ đến 0ᴺ phải dẫn đến cùng trạng thái.', 'Gọi độ dài hai tiền tố là i và j khác nhau. Nối 1ⁱ phải cho hai kết quả khác nhau, mâu thuẫn.');
  add(14, 2, 'Có bao nhiêu xâu dài đúng 5 thuộc 0(11 ∪ 0)*?', 5,
    'Sau bit đầu, chia 4 vị trí thành các khối dài 1 hoặc 2.', 'Mỗi khối 0 hoặc 11 có thể nhận biết từ bit đầu của khối.',
    'Đuôi có thể là 0000, 0011, 0110, 1100 hoặc 1111.', 'Thêm 0 phía trước cho 5 xâu khác nhau.');

  // Tuần 15
  add(15, 1, 'Máy bắt đầu ở s₀ trên bit đầu của 11. Khi đọc 1, s₀ ghi 0 rồi sang s₁, s₁ ghi 1 rồi về s₀. Mỗi bước đi phải. Sau hai bước, hai ô ban đầu chứa gì?',
    ['01', '00', '10', '11'], 'Theo dõi cả trạng thái và ký hiệu ghi.', 'Hàm chuyển phụ thuộc trạng thái hiện tại và ký hiệu đang đọc.',
    'Bước đầu ghi 0 rồi đến ô thứ hai ở s₁.', 'Bước sau giữ bit 1, kết quả là 01.');
  add(15, 1, 'Máy luôn dịch phải một ô mỗi bước. Từ bit đầu của 10110, máy dừng sau khi thực hiện chuyển trên ô trống ngay sau xâu. Tổng số bước là bao nhiêu?', 6,
    'Tính cả bước xử lý ô trống.', 'Một lần áp dụng hàm chuyển được tính là một bước.',
    'Có 5 lần chuyển trên 5 bit.', 'Thêm một lần trên ô trống được 6 bước.');
  add(15, 3, 'Theo quy ước n được mã hóa bằng n + 1 ký hiệu 1, đầu ra của f(n) = max(0, n − 3) với n = 7 có bao nhiêu ký hiệu 1?', 5,
    'Tính giá trị rồi mới mã hóa.', 'Số ký hiệu lớn hơn giá trị biểu diễn một đơn vị.',
    'f(7) = max(0, 4) = 4.', 'Mã của 4 có 4 + 1 = 5 ký hiệu 1.');
  add(15, 5, 'Máy quyết định một ngôn ngữ phải đáp ứng điều kiện nào?',
    ['Dừng và trả lời đúng trên mọi đầu vào', 'Chỉ cần dừng trên xâu thuộc ngôn ngữ', 'Chỉ được dịch phải', 'Phải chạy trong thời gian đa thức'],
    'Xét cả xâu ngoài ngôn ngữ.', 'Tính quyết định yêu cầu luôn có câu trả lời sau hữu hạn bước.',
    'Với xâu thuộc ngôn ngữ, máy dừng và chấp nhận.', 'Với xâu ngoài ngôn ngữ, máy phải dừng và từ chối.');

  window.TRR_QUIZ = bank;
})();
