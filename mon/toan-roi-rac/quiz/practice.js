// Các câu luyện theo từng bước của BTTT. Nối cuối để giữ khóa kết quả tuần–thứ tự.
(() => {
  const hw15Tapes = {
    '2a': ['restore', '11'], '3': ['zero', '1100'], '4': ['first', '0010110'],
    '5': ['suffix', '10'], '6': ['even', '101'], '7': ['subtract', '111']
  };
  function practice(week, source, topic, question, answer, hint, principle, ...steps) {
    const choices = Array.isArray(answer) ? answer : null;
    window.TRR_QUIZ.push({
      week, source: 'HW' + String(week).padStart(2, '0') + ' · ' + source,
      tape: week === 15 ? hw15Tapes[source] : undefined,
      topic, question, choices, answer: choices ? choices[0] : answer,
      hint, principle, steps,
      lesson: { id: String(week), heading: 'Luyện theo BTTT', label: 'Tuần ' + week + ' · ' + topic, topic }
    });
  }

  practice(1,'2a–c','Kéo theo','Trong ba câu sau có bao nhiêu câu đúng? (a) Nếu 1 + 1 = 2 thì 2 + 2 = 5. (b) Nếu 1 + 1 = 3 thì 2 + 2 = 4. (c) Nếu 1 + 1 = 3 thì 2 + 2 = 5.',2,
    'Tìm trường hợp lời hứa bị vi phạm.', 'P → Q chỉ sai khi P đúng mà Q sai.',
    'Ở (a), vế trước đúng và vế sau sai nên cả câu sai.',
    'Ở (b) và (c), vế trước đều sai. Điều kiện để buộc Q đúng chưa xảy ra nên cả hai phép kéo theo đều đúng, kể cả (c).');
  practice(1,'4','Dịch hai chiều','Gọi p là trời nóng, q là bạn mua kem. Viết gọn “Nếu trời nóng thì bạn mua kem và nếu bạn mua kem thì trời nóng”.',['p ↔ q','p → q','p ∧ q','q → p'],
    'Tách câu ở chữ “và”.','Mỗi chữ “nếu” mở đầu một điều kiện.',
    'Nửa đầu là p → q. Nửa sau đổi vai thành q → p. Hai điều cùng phải đúng nên nối bằng ∧.',
    'Theo định nghĩa, (p → q) ∧ (q → p) là p ↔ q. Nếu trời mát và bạn không mua kem thì cả hai chiều vẫn đúng, còn p ∧ q sai.');
  practice(1,'6','Lập bảng chân trị','Có bao nhiêu dòng sai trong bảng của (p ⊕ q) → (p ∧ q)?',2,
    'Lập hai cột trung gian cho XOR và AND.','XOR đúng khi hai đầu vào khác nhau. AND chỉ đúng khi cả hai cùng đúng.',
    'Với 00 và 11, XOR bằng 0 nên kéo theo đúng bất kể vế phải.',
    'Với 01 và 10, XOR bằng 1 nhưng AND bằng 0. Cả hai dòng này đều sai. Theo thứ tự 00, 01, 10, 11 ta được 1, 0, 0, 1.');
  practice(1,'15','Chọn miền lượng từ','Miền là mọi người. L(x) nghĩa là x thuộc lớp bạn, P(x) nghĩa là x từng đóng phim. Viết “Có người trong lớp từng đóng phim”.',['∃x (L(x) ∧ P(x))','∃x (L(x) → P(x))','∀x (L(x) → P(x))'],
    'Người được chọn phải thỏa đồng thời mấy điều kiện?','Một nhân chứng phải vừa ở trong lớp vừa từng đóng phim.',
    '“Có người” cho ∃x. Ghép hai yêu cầu bằng ∧ để cùng áp dụng cho x.',
    'Với dấu →, chỉ cần chọn người ngoài lớp là mệnh đề kéo theo đã đúng. Điều đó không chứng tỏ lớp có ai từng đóng phim.');
  practice(1,'16','Kiểm tra yêu cầu tìm phản ví dụ','Đề yêu cầu tìm phản ví dụ cho “mọi số nguyên x đều thỏa x² ≥ x”. Kết luận nào đúng?',['Không có phản ví dụ nguyên','x = 1/2','x = −1','x = 0'],
    'Đưa về tích x(x − 1).','Muốn bác bỏ phải có x nguyên và x² nhỏ hơn x.',
    'Nếu x ≤ 0 thì cả hai thừa số x và x − 1 đều không dương. Nếu x ≥ 1 thì cả hai đều không âm. Tích luôn ≥ 0.',
    'Hai trường hợp phủ hết số nguyên. Ở 0 và 1 xảy ra dấu bằng, vẫn đúng. Giá trị 1/2 cho 1/4 nhỏ hơn 1/2 nhưng nằm ngoài miền đề bài.');

  practice(2,'5','Chứng minh trực tiếp','Với m, n, p nguyên, biết m + n = 2a, n + p = 2b với a, b nguyên. Viết m + p dưới dạng nào?',['2(a + b − n)','2(a + b)','2(a − b)','2(a + b) − n'],
    'Cộng rồi đếm số lần n xuất hiện.','Để chứng minh chẵn, hãy chỉ ra thừa số 2 nhân với một số nguyên.',
    'Cộng hai đẳng thức được m + p + 2n = 2a + 2b. Trừ 2n ở cả hai vế.',
    'Ta có m + p = 2(a + b − n). Biểu thức trong ngoặc nguyên. Đây là chứng minh trực tiếp vì đi từ giả thiết đến kết luận.');
  practice(2,'7','Xét phần dư','Nếu n là số chính phương, n + 2 có thể là số chính phương không?',['Không, vì bình phương chỉ dư 0 hoặc 1 khi chia 4','Có, nếu n chẵn','Có, nếu n lẻ'],
    'Viết căn bậc hai nguyên dưới dạng 2k hoặc 2k + 1.','Chỉ cần tìm một tính chất mà mọi số chính phương đều có nhưng n + 2 không có.',
    '(2k)² = 4k² còn (2k + 1)² = 4k(k + 1) + 1. Vậy n dư 0 hoặc 1.',
    'Cộng 2 làm số dư thành 2 hoặc 3. Cả hai đều nằm ngoài danh sách số dư có thể có của bình phương.');
  practice(2,'9','Phủ định kết luận','Cho x + y ≥ 2 trên số thực. Muốn chứng minh x ≥ 1 hoặc y ≥ 1 bằng phản chứng, cần giả sử gì?',['x < 1 và y < 1','x < 1 hoặc y < 1','x ≤ 1 và y ≤ 1'],
    'Khi nào cả mệnh đề “hoặc” sai?','Phủ định một phép tuyển đòi hỏi cả hai vế cùng sai.',
    'Phủ định x ≥ 1 là x < 1. Làm tương tự với y và nối bằng “và”.',
    'Cộng hai bất đẳng thức nghiêm được x + y < 2, mâu thuẫn giả thiết. Dùng ≤ sẽ bỏ sót việc x = y = 1 đã thỏa kết luận.');
  practice(2,'14','Chứng minh vét cạn','Để kiểm tra a³ + b³ = c³ < 1000 với a, b, c nguyên dương, có bao nhiêu cặp 1 ≤ a ≤ b ≤ 8 trước khi thử tổng?',36,
    'Chặn c trước, rồi tận dụng tính giao hoán.','Mỗi số hạng dương nhỏ hơn tổng nên a và b đều nhỏ hơn c.',
    'Vì 10³ = 1000 nên c ≤ 9. Chỉ cần a, b ≤ 8. Với mỗi b có b cách chọn a, tổng là 1 + … + 8 = 36.',
    'Để kết thúc chứng minh, so từng hàng tổng với 8, 27, 64, 125, 216, 343, 512, 729. Các hàng b = 1 đến 4 là [2], [9,16], [28,35,54], [65,72,91,128].',
    'Bốn hàng còn lại là [126,133,152,189,250], [217,224,243,280,341,432], [344,351,370,407,468,559,686], [513,520,539,576,637,728,855,1024]. Không có số nào trùng.');

  practice(3,'2d','Rút gọn XOR','Giá trị x ⊕ ¬x bằng bao nhiêu với mọi bit x?',1,
    'Thử cả hai giá trị của x.','XOR trả về 1 khi hai đầu vào khác nhau.',
    'Nếu x = 0, ta tính 0 ⊕ 1 = 1. Nếu x = 1, ta tính 1 ⊕ 0 = 1.',
    'Đã xét hết miền Boolean. Đừng nhầm với x ⊕ x, khi đó hai bit luôn giống nhau nên kết quả là 0.');
  practice(3,'11','Mạch bốn công tắc','Ban đầu 0000 thì đèn tắt. Mỗi lần đảo một công tắc, đèn phải đổi trạng thái. Hàm nào phù hợp?',['a ⊕ b ⊕ c ⊕ d','a ∨ b ∨ c ∨ d','a ∧ b ∧ c ∧ d'],
    'So hai cấu hình 1000 và 1100.','Đảo một bit làm số bit 1 tăng hoặc giảm đúng một, nên đổi tính chẵn lẻ.',
    'Từ 0000, sau một lần gạt đèn sáng, sau hai lần đèn tắt. OR vẫn sáng ở 1100, còn AND không sáng ở 1000.',
    'XOR nối tiếp cho 1 đúng khi số bit 1 lẻ. Ghép hai cặp qua hai cổng XOR, rồi XOR hai kết quả để được đầu ra.');
  practice(3,'12','Bộ bán trừ','Khi trừ bit y khỏi x, công thức bit mượn là gì?',['¬x ∧ y','x ∧ y','x ⊕ y','x ∧ ¬y'],
    'Trường hợp nào có x nhỏ hơn y?','Mượn một đơn vị ở hàng kế tiếp tương đương cộng 2 vào hàng đang xét.',
    '00, 10 và 11 đều trừ được ngay. Chỉ 01 cần mượn vì 0 − 1 âm. Khi đó 2 + 0 − 1 = 1.',
    'Nhận diện 01 bằng cách đảo x rồi AND với y. Bit hiệu bằng 1 ở 01 và 10 nên dùng (¬x ∧ y) ∨ (x ∧ ¬y).');
  practice(3,'14 · luyện ghép','Quine–McCluskey','Theo thứ tự wxyz, ghép hai tiểu hạng 1111 và 1110 ở vòng đầu được gì?',['111−','11−−','−111','Không ghép được'],
    'Đếm số vị trí khác nhau.','Hai mẫu đầy đủ khác đúng một bit có thể gom thành một mẫu bỏ qua bit đó.',
    'Ba bit w, x, y cùng bằng 1. Chỉ z thay đổi nên thay vị trí cuối bằng dấu gạch.',
    'Thật vậy, wxyz ∨ wxy¬z = wxy(z ∨ ¬z) = wxy. Mẫu 11−− còn phủ cả 1100 và 1101 nên chưa thể suy ra từ cặp này.');
  practice(3,'22 và 37','Tổng tiền tố','Để in các phần tử lớn hơn tổng mọi phần tử đứng trước, nếu giữ tổng chạy thì thời gian xấu nhất là gì (mỗi phép toán tốn thời gian hằng)?',['Θ(n)','Θ(n²)','Θ(log n)'],
    'So sánh trước hay sau khi cộng phần tử hiện tại?','Ngay trước lần xét i, tổng phải chỉ chứa các phần tử trước i.',
    'Khởi tạo t = 0. Với mỗi x, in x nếu x > t rồi mới gán t = t + x. Ví dụ với 2, 3, 4 ta so với 0, 2, 5 và in 2, 3.',
    'Mỗi phần tử cần một phép so sánh, một phép cộng và tối đa một lần in. Duyệt đủ n phần tử nên thời gian Θ(n). Tính lại từng tổng mới làm số phép cộng tăng bậc hai.');
  practice(3,'38a','Đổi sang nhị phân','Biểu diễn nhị phân của 321 là gì?',['101000001','100100001','10100001'],
    'Tìm lũy thừa lớn nhất của 2 không vượt 321.','Mỗi vị trí i có trọng số 2 mũ i, tính từ phải sang và bắt đầu bằng 0.',
    '321 − 256 = 65, tiếp tục trừ 64 còn 1. Ba trọng số cần dùng là 2⁸, 2⁶ và 2⁰.',
    'Đặt 1 ở ba vị trí ấy, điền 0 ở các vị trí còn lại. Đọc từ 8 xuống 0 được 101000001.');

  practice(4,'1','Đổi sang bát phân','Số 12345 trong hệ thập phân được viết thế nào trong hệ 8?',['30071','17003','3071'],
    'Chia liên tiếp cho 8 và ghi lại cả số dư 0.','Số dư đầu tiên là chữ số hàng đơn vị.',
    '12345 = 8 × 1543 + 1. Chia tiếp 1543 được 192 dư 7, rồi 192 được 24 dư 0, 24 được 3 dư 0 và 3 được 0 dư 3.',
    'Đọc ngược các số dư được 30071. Kiểm tra bằng 3 × 4096 + 7 × 8 + 1 = 12345.');
  practice(4,'3','Phân tích thừa số','Trong phân tích nguyên tố của 7007, số mũ của 7 là bao nhiêu?',2,
    'Tách 7007 thành 7 × 1001.','Số mũ đếm số lần chia hết liên tiếp.',
    '1001 = 7 × 143 nên đã tách được hai thừa số 7.',
    '143 = 11 × 13 không chia hết cho 7. Vậy 7007 = 7² × 11 × 13.');
  practice(4,'7','Kiểm tra chẵn lẻ','Giả sử dùng kiểm tra chẵn, chuỗi nào trong 01100101 và 11010110 bị phát hiện lỗi?',['Chỉ 11010110','Chỉ 01100101','Cả hai','Không chuỗi nào'],
    'Tính cả bit cuối.','Theo quy ước chẵn, tổng số bit 1 trên toàn từ mã phải chẵn.',
    '01100101 có 4 bit 1 nên qua kiểm tra. 11010110 có 5 bit 1 nên bị báo lỗi.',
    'Qua kiểm tra chưa đảm bảo truyền đúng, vì đảo hai bit vẫn giữ tính chẵn lẻ. Nếu dùng quy ước lẻ thì kết quả kiểm tra đảo lại.');
  practice(4,'9a','Hoán vị vị trí','Với σ(1,2,3,4) = (3,1,4,2), chuyển chữ ở vị trí i tới vị trí σ(i). Khối PIRA của PIRATE ATTACK biến thành gì?',['IAPR','RPAI','PAIR'],
    'Vẽ bốn ô đích rồi điền từng chữ.','Phải phân biệt nơi ghi chữ với thứ tự đọc chữ.',
    'P vào ô 3, I vào ô 1, R vào ô 4, A vào ô 2. Đọc các ô từ trái qua phải được IAPR.',
    'Kiểm tra ngược bằng cách đọc IAPR theo các vị trí 3, 1, 4, 2. Ta thu lại PIRA.');
  practice(4,'10','Đọc bản rõ RSA','Cho n = 43 × 59 = 2537, e = 13 và bản mã 0981 0461. HW04 cho sẵn d = 937. Với A = 00 đến Z = 25, thông điệp là gì?',['HELP','HELL','HELO'],
    'Mỗi khối phải chứa đúng hai mã chữ, mỗi mã dài hai chữ số.','Phép tính số học làm mất số 0 đầu khối.',
    'Kiểm tra d bằng bảng với a = (43 − 1)(59 − 1) = 2436 và b = 13. Sau đó tính M = C<sup>d</sup> mod 2537 cho từng khối.',
    bezoutTable(2436, 13), powerTable(981, 937, 2537), powerTable(461, 937, 2537),
    'Viết lại thành 0704 và 1115. Tách thành 07, 04, 11, 15.',
    'Đếm từ A = 0 được H, E, L, P. Nếu bỏ số 0 đầu tiên sẽ đọc nhầm thành 70, vượt miền 00 đến 25.');

  practice(5,'2','Quy nạp đẳng thức','Biết tổng i·i! từ i = 1 đến k bằng (k + 1)! − 1. Phải cộng gì vào tổng để sang k + 1?',['(k + 1)·(k + 1)!','(k + 2)!','(k + 1)!'],
    'Thay i bằng k + 1 trong số hạng.','Tổng mới giữ nguyên k số hạng cũ và có thêm đúng một số hạng.',
    'Cơ sở n = 1 cho 1 = 2! − 1. Giả sử công thức đúng tại k.',
    'Cộng (k + 1)·(k + 1)! vào (k + 1)! − 1. Đặt (k + 1)! ra ngoài được [1 + (k + 1)]·(k + 1)! − 1 = (k + 2)! − 1, đúng công thức cần chứng minh.');
  practice(5,'7','Quy nạp chia hết','Đặt f(n) = n³ + 2n. Hiệu f(k + 1) − f(k) là gì?',['3(k² + k + 1)','3k(k + 1)','3k² + 2'],
    'Khai triển lập phương và nhớ hiệu của hai số hạng bậc nhất.','Nếu số đầu và mỗi lượng tăng đều chia hết cho 3 thì mọi số sau cũng vậy.',
    'f(1) = 3. Trong hiệu, phần lập phương còn 3k² + 3k + 1, phần tuyến tính còn 2.',
    'Gộp được 3(k² + k + 1). Giả sử f(k) chia hết cho 3, cộng thêm bội của 3 này thì f(k + 1) vẫn chia hết cho 3.');
  practice(5,'9','Quy nạp mạnh','Để viết mọi n nguyên dương thành 2ᵏm với m lẻ, nếu n chẵn thì áp dụng giả thiết mạnh cho số nào?',['n/2','n + 1','2n'],
    'Tách một thừa số 2.','Giả thiết mạnh dùng được cho mọi số nguyên dương nhỏ hơn n.',
    'Nếu n lẻ, lấy k = 0 và m = n. Trường hợp này bao gồm cơ sở n = 1.',
    'Nếu n chẵn thì 1 ≤ n/2 < n. Viết n/2 = 2ʳm theo giả thiết. Nhân lại với 2 được n = 2ʳ⁺¹m, m vẫn lẻ.');
  practice(5,'15','Định nghĩa đệ quy','Tập nhỏ nhất chứa 1 và đóng với phép nào chính là tập các lũy thừa của 2 với số mũ nguyên không âm?',['x ↦ 2x','x ↦ x + 2','x ↦ x²'],
    'Thử sinh 1, 2, 4, 8.','Cần kiểm tra cả sinh đủ và không sinh thừa.',
    'Bắt đầu từ 1 = 2⁰. Mỗi lần nhân 2 tăng số mũ đúng một, nên sau k lần sinh được 2ᵏ.',
    'Mọi bước đều bảo toàn dạng lũy thừa của 2. Cộng 2 sinh ngay số 3, còn bình phương từ 1 luôn kẹt ở 1.');
  practice(5,'18','Quy nạp cấu trúc','Bắt đầu ở (0,0), mỗi bước cộng (1,0), (0,1) hoặc (1,1). Tập điểm sinh ra là gì?',['Mọi cặp số nguyên không âm','Chỉ các điểm có hai tọa độ bằng nhau','Mọi cặp số nguyên'],
    'Tách việc chứng minh thành hai chiều.','Muốn nhận diện tập sinh, cần vừa giới hạn điểm tới được vừa dựng đường tới từng điểm hợp lệ.',
    'Gốc có tọa độ nguyên không âm. Ba phép cộng giữ tính chất đó nên không thể sinh tọa độ âm.',
    'Với (a,b) nguyên không âm, đi ngang a bước rồi dọc b bước là tới. Bước chéo chỉ giúp đi nhanh hơn.');

  practice(6,'2','Đếm bội trong đoạn','Có bao nhiêu số nguyên dương có ba chữ số chia hết cho 7?',128,
    'Loại các bội từ 1 tới 99.','Mỗi bội dương có dạng 7k với k nguyên dương.',
    'Đến 999 có 142 bội vì 7 × 142 = 994, còn 7 × 143 = 1001.',
    'Đến 99 có 14 bội. Hiệu là 142 − 14 = 128. Có thể đếm k từ 15 đến 142, nhớ cộng 1 vì lấy cả hai đầu.');
  practice(6,'3','Cộng trừ phần giao','Có bao nhiêu xâu 8 bit bắt đầu bằng 101 hoặc kết thúc bằng 11?',88,
    'Đếm riêng mẫu 101_____ và ______11.','Mỗi ô tự do có hai cách điền. Xâu thỏa cả hai điều kiện bị tính hai lần.',
    'Cố định đầu còn 5 ô nên có 32 xâu. Cố định cuối còn 6 ô nên có 64 xâu.',
    'Giao là 101___11 với 3 ô tự do, tức 8 xâu. Trừ một lần được 32 + 64 − 8 = 88.');
  practice(6,'8','Mật khẩu có chữ số','Mật khẩu dài 6 đến 8 ký tự, dùng 26 chữ cái và 10 chữ số, được lặp. Với độ dài k cố định, số mật khẩu chứa ít nhất một chữ số là gì?',['36ᵏ − 26ᵏ','36ᵏ − 10ᵏ','10 × 36ᵏ⁻¹'],
    'Đếm trường hợp không có chữ số.','Đếm phần bù tránh phải chọn một chữ số làm dấu trong mật khẩu có nhiều chữ số.',
    'Mỗi vị trí có 36 lựa chọn. Nếu cấm hết chữ số thì còn 26 lựa chọn mỗi vị trí.',
    'Lấy 36ᵏ − 26ᵏ rồi cộng kết quả tại k = 6, 7, 8 vì các độ dài rời nhau. Ép vị trí đầu là chữ số sẽ bỏ sót mật khẩu bắt đầu bằng chữ cái.');
  practice(6,'12','Số người quen','Trong 10 người, quan hệ quen biết đối xứng và không tính chính mình. Hai số người quen nào không thể cùng xuất hiện?',['0 và 9','1 và 8','2 và 7'],
    'Nếu có một người quen tất cả thì ai còn có thể không quen ai?','Muốn dùng Dirichlet, hãy đếm số giá trị có thể xuất hiện cùng lúc.',
    'Một người quen 9 người thì từng người còn lại quen ít nhất người đó. Vậy không ai có số quen bằng 0.',
    'Trong 10 giá trị 0 đến 9 chỉ xuất hiện tối đa 9 giá trị cùng lúc. Phân 10 người vào tối đa 9 nhóm thì có hai người cùng số người quen.');
  practice(6,'18','Ba người cùng quan hệ','Trong nhóm 6 người, chọn An. Trong 5 người còn lại, chắc chắn có ít nhất bao nhiêu người cùng quen An hoặc cùng không quen An? Hỏi cận bảo đảm lớn nhất.',3,
    'Chia năm người vào hai nhóm.','Nếu mỗi nhóm có nhiều nhất hai người thì chỉ có bốn người.',
    'Vậy có nhóm ít nhất ba người. Chia 3 và 2 cho thấy không đảm bảo được bốn.',
    'Nếu ba người cùng quen An, chỉ cần một cặp trong ba người quen nhau là có bộ ba quen nhau với An. Nếu không có cặp nào, cả ba đôi một không quen. Đổi vai quen và không quen cho trường hợp còn lại.');

  practice(7,'2b','Liệt kê tổ hợp','Liệt kê các bộ ba từ {1,2,3,4,5} theo thứ tự tăng trong từng bộ. Có bao nhiêu bộ?',10,
    'Nhóm theo phần tử nhỏ nhất.','Viết tăng dần giúp mỗi tập con chỉ xuất hiện một lần.',
    'Bắt đầu bằng 1 có 123, 124, 125, 134, 135, 145. Bắt đầu bằng 2 có 234, 235, 245. Bắt đầu bằng 3 chỉ có 345.',
    'Tổng 6 + 3 + 1 = 10. Nếu đề yêu cầu có thứ tự thì mỗi bộ có 3! cách sắp, thành 60.');
  practice(7,'5b','Đối xứng xâu bit','Có bao nhiêu xâu 10 bit có nhiều số 0 hơn số 1?',386,
    'Loại xâu hòa trước khi chia đôi.','Đổi toàn bộ 0 thành 1 và ngược lại ghép từng xâu nhiều 0 với đúng một xâu nhiều 1.',
    'Có 2¹⁰ = 1024 xâu. Hòa nghĩa là có 5 bit 0, chọn 5 trong 10 vị trí được 252 xâu.',
    'Còn 772 xâu không hòa. Hai nhóm bằng nhau nên mỗi nhóm có 386 xâu.');
  practice(7,'8','Khai triển có dấu','Trong (3x − y²)⁴, hệ số của xy⁶ là bao nhiêu?',-12,
    'Muốn y⁶ thì phải chọn −y² mấy lần?','Mỗi ngoặc đóng góp đúng một hạng tử.',
    'Chọn −y² từ ba ngoặc và 3x từ một ngoặc. Có 4 cách đặt ngoặc cho 3x.',
    'Mỗi cách cho 3 × (−1)³ = −3. Cộng bốn cách được −12. Số mũ 6 của y chẵn nhưng có ba dấu âm.');
  practice(7,'10c','Kiểm tra số mũ','Hệ số của x³y¹² trong (5x² + 2y³)⁶ là bao nhiêu?',0,
    'Xét riêng số mũ của x.','Mỗi lần lấy 5x² làm số mũ của x tăng đúng 2.',
    'Lấy 5x² từ k ngoặc cho x mũ 2k. Phương trình 2k = 3 không có nghiệm nguyên.',
    'Kiểm tra từ phía y cũng thấy cần bốn ngoặc cho y¹², còn hai ngoặc cho x⁴. Do đó x³y¹² không xuất hiện.');

  practice(8,'P1 · 9a','Đếm chuỗi RNA','Có bao nhiêu chuỗi dài 4 trên {A,U,C,G} chứa ít nhất một U?',175,
    'Thử gạch U khỏi bảng chữ cái.','Phần bù là các chuỗi hoàn toàn không có U.',
    'Có 4⁴ = 256 chuỗi. Khi bỏ U, mỗi ô còn ba lựa chọn nên có 3⁴ = 81 chuỗi bị loại.',
    'Hiệu là 175. Chọn trước một vị trí U rồi điền tùy ý sẽ tính UUUU tới bốn lần.');
  practice(8,'P1 · 12','Đếm đoạn bit liên tiếp','Có bao nhiêu xâu 10 bit chứa ít nhất năm số 0 liên tiếp hoặc năm số 1 liên tiếp?',222,
    'Đếm theo vị trí bắt đầu đầu tiên của 00000.','Đếm mọi cửa sổ sẽ tính trùng các đoạn dài như 000000.',
    'Nếu 00000 bắt đầu ở vị trí 1 thì còn 5 bit tự do, có 32 cách. Với mỗi vị trí từ 2 đến 6, bit ngay trước phải là 1, còn 4 bit tự do. Trước bit 1 ấy có tối đa 4 ô nên không thể có đoạn 00000 sớm hơn.',
    'Có 32 + 5 × 16 = 112 xâu chứa 00000. Đổi vai 0 và 1 cũng được 112. Chỉ 0000011111 và 1111100000 chứa cả hai, nên lấy 224 − 2 = 222.');
  practice(8,'P2 · 1','Tổng tích lũy','Đội bóng đá mỗi ngày ít nhất một trận trong 30 ngày, tổng tối đa 45. Gọi Sᵢ là tổng đến ngày i. Để tìm đoạn đúng 14 trận, ghép 30 số Sᵢ với 30 số nào?',['Sᵢ + 14','14Sᵢ','Sᵢ + 30'],
    'Tổng một đoạn bằng hiệu hai tổng tích lũy.','Tìm hai số có hiệu 14 bằng cách cộng 14 vào số nhỏ rồi tìm giá trị trùng.',
    'Cả 60 số đều thuộc 1 đến 59. Có hai số bằng nhau. Mỗi dãy tăng nghiêm ngặt do ngày nào cũng đá nên hai số trùng phải khác dãy.',
    'Vậy Sⱼ = Sᵢ + 14 với j > i. Bỏ i ngày đầu, các ngày từ i + 1 đến j có đúng 14 trận.');
  practice(8,'P3 · 5','Xếp vào khe','Xếp 8 nam thành hàng trước. Có bao nhiêu cách chọn các khe cho 5 nữ để không hai nữ nào kề nhau, chưa phân người vào khe?',126,
    'Tính cả hai đầu hàng.','Mỗi khe chứa tối đa một nữ.',
    'Giữa 8 nam có 7 khe, cộng 2 đầu là 9. Chọn 5 khe không xét thứ tự được C(9,5) = 126.',
    'Nếu đếm toàn bộ cách xếp người phân biệt như đề gốc, còn phải nhân 8! cho hàng nam và 5! cho thứ tự nữ trong các khe đã chọn.');
  practice(8,'P4 · 4','Chứng minh bằng hai cách đếm','Chọn r người từ hai nhóm rời nhau có m và n người, r ≤ min(m,n). Có bao nhiêu cách chọn đúng k người nhóm đầu với 0 ≤ k ≤ r?',['C(m,k)C(n,r−k)','C(m,k) + C(n,r−k)','C(m,k)C(n,k)'],
    'Sau khi chọn k người còn thiếu bao nhiêu?','Hai việc cùng phải làm thì nhân. Các trường hợp loại trừ nhau thì cộng.',
    'Mỗi cách chọn k người nhóm đầu ghép được với mọi cách chọn r − k người nhóm sau, cho tích hai tổ hợp.',
    'Mỗi đội r người có duy nhất một giá trị k. Cộng các tích từ k = 0 đến r đếm mỗi đội một lần, bằng C(m+n,r).');
  practice(8,'P5 · 3','Chia vật giống nhau','Phân 12 viên bi giống nhau vào 6 hộp phân biệt, hộp có thể rỗng. Có bao nhiêu cách?',6188,
    'Xếp bi thành hàng rồi chèn vách ngăn.','Sáu hộp cần năm vách. Hai vách kề nhau biểu diễn một hộp rỗng.',
    'Mỗi cách phân phối cho đúng một dãy 12 dấu bi và 5 vách khi đọc theo thứ tự hộp.',
    'Chọn 5 vị trí vách trong 17 ô được C(17,5) = 6188. Không nhân thêm 12! vì đổi hai viên bi không làm thay đổi kết quả.');

  practice(9,'12b','Phân lớp đẳng cấu','Có bao nhiêu đơn đồ thị vô hướng không đẳng cấu trên ba đỉnh?',4,
    'Phân nhóm theo số cạnh.','Đổi tên đỉnh không làm thay đổi số cạnh.',
    'Ba đỉnh có ba cặp nên số cạnh có thể là 0, 1, 2, 3. Tương ứng là ba đỉnh cô lập, một cạnh kèm đỉnh lẻ, đường hai cạnh và tam giác.',
    'Hai cạnh bất kỳ buộc chung một đỉnh nên trường hợp hai cạnh chỉ có một dạng. Mỗi nhóm trên cho đúng một lớp.');
  practice(9,'15 · trường hợp cụ thể','Liên thông đỉnh','Với đồ thị phân đôi đầy đủ K₃,₅, ít nhất phải xóa mấy đỉnh để đồ thị mất liên thông?',3,
    'Thử xóa hết phía nhỏ.','Cần chứng minh xóa đủ và xóa ít hơn không được.',
    'Xóa cả ba đỉnh phía nhỏ để lại năm đỉnh không có cạnh nối. Vậy ba là đủ.',
    'Xóa nhiều nhất hai đỉnh thì cả hai phía vẫn còn. Hai đỉnh khác phía nối trực tiếp, cùng phía đi qua một đỉnh phía kia. Do đó vẫn liên thông.');
  practice(9,'16','Tô hai màu','Để chia đôi một đồ thị không có chu trình lẻ, trong mỗi thành phần liên thông hãy dựng cây BFS. Phân nhóm đỉnh theo gì?',['Tính chẵn lẻ của độ sâu','Tính chẵn lẻ của bậc','Thứ tự tên đỉnh'],
    'Xét đường trên cây giữa hai đỉnh cùng màu.','Trong cây, mỗi bước đổi tính chẵn lẻ của độ sâu.',
    'Hai đỉnh cùng màu có đường trên cây dài chẵn. Nếu có cạnh nối chúng thì cạnh ấy khép một chu trình lẻ, trái giả thiết.',
    'Vậy mọi cạnh đều nối khác màu. Chiều ngược lại, đi trên đồ thị phân đôi phải đổi phía mỗi bước nên quay về điểm đầu cần số bước chẵn.');
  practice(9,'18a','Chu trình Euler','Với n ≥ 3, đồ thị đầy đủ Kₙ có chu trình Euler khi nào?',['n lẻ','n chẵn','Mọi n'],
    'Mỗi đỉnh nối tới bao nhiêu đỉnh khác?','Đồ thị liên thông có chu trình Euler khi và chỉ khi mọi bậc đều chẵn.',
    'Kₙ liên thông và mỗi đỉnh có bậc n − 1. Muốn n − 1 chẵn thì n phải lẻ.',
    'K₃ đi trọn tam giác. K₄ có bậc 3 ở mỗi đỉnh, không thể ghép hết lượt vào với lượt ra.');

  practice(10,'3','Cập nhật Floyd','Đồ thị vô hướng có ab=2, ac=3, bd=5, be=2, ce=5, de=1, dz=2, ez=4. Sau khi lần lượt cho phép a,b,c,d,e làm trung gian, khoảng cách a đến z bằng bao nhiêu?',7,
    'So đường đi qua e với đường tốt nhất trước khi cho phép e.','Khi thêm trung gian k, so khoảng cách cũ với tổng hai đoạn qua k.',
    'Qua b ta có a đến d dài 7 và a đến e dài 4. Qua c không cải thiện vì 3 + 5 > 4.',
    'Qua d có a đến z dài 9 và e đến z giảm từ 4 xuống 1 + 2 = 3. Qua e, a đến z giảm tiếp còn 4 + 3 = 7. Đường tương ứng là a–b–e–d–z.');
  practice(10,'5','Cận cạnh đồ thị phẳng','Trong đơn đồ thị phẳng liên thông phân đôi có ít nhất 3 đỉnh, khi đếm độ dài biên các miền, ta có bất đẳng thức nào với f miền và e cạnh?',['4f ≤ 2e','4f ≥ 2e','4f ≤ e'],
    'Đếm cả miền ngoài và cả hai phía mỗi cạnh.','Đồ thị phân đôi không có chu trình lẻ, đặc biệt không có tam giác.',
    'Mỗi biên có ít nhất 4 lượt cạnh. Không có khuyên hay cạnh song song, còn biên chỉ đi và về trên một cầu sẽ đòi cả thành phần chỉ có hai đỉnh.',
    'Tổng độ dài biên là 2e, kể cả cầu được tính hai lần. Suy ra f ≤ e/2. Thay vào 2 = v − e + f ≤ v − e/2 được e ≤ 2v − 4.');
  practice(10,'7','Chứng minh sắc số','Đồ thị có vành a–b–c–d–e–f–a và tâm g kề cả sáu đỉnh. Sắc số bằng bao nhiêu?',3,
    'Dùng tam giác để chặn dưới rồi tô thử vành.','Cần chứng minh ít màu hơn không đủ và chỉ ra cách tô đạt cận.',
    'Ba đỉnh a,b,g đôi một kề nhau nên cần ít nhất ba màu.',
    'Tô a,c,e màu thứ nhất và b,d,f màu thứ hai. Tâm g dùng màu thứ ba. Mọi cạnh đều khác màu hai đầu nên ba màu là đủ.');

  practice(11,'Duyệt cây 1','DFS theo bảng chữ cái','Ở đầu đồ thị HW11, a kề b,g và b kề a,c,g. DFS từ a ưu tiên chữ cái nhỏ, ba đỉnh đầu được thăm là gì?',['a,b,c','a,b,g','a,g,b'],
    'Sau khi vào b, xét hàng xóm của b.','DFS đi sâu ngay khi tìm thấy một đỉnh chưa thăm.',
    'Từ a chọn b vì b đứng trước g. Tại b bỏ a đã thăm, còn c và g nên chọn c.',
    'Hai cạnh cây đầu là ab và bc. Thăm cả b,g trước khi đi tới c là cách duyệt theo lớp.');
  practice(11,'Duyệt cây 2 · hình 13','BFS theo lớp','Đồ thị vô hướng có cạnh ab, ac, bc, cd, de, df, ef, eh, fg, gh, hi, gj. BFS từ a. Có bao nhiêu đỉnh ở khoảng cách đúng 4?',2,
    'Mỗi lớp chỉ thêm đỉnh chưa gặp.','Khoảng cách là số cạnh ít nhất từ gốc.',
    'Lớp 0 gồm a. Lớp 1 là b,c. Cạnh bc không tạo đỉnh mới. Lớp 2 chỉ có d, lớp 3 có e,f.',
    'Từ e,f tìm được h,g ở lớp 4. Hai đỉnh i,j nằm ở lớp 5 nên không tính.');
  practice(11,'Cây khung 1 · hình 2','Chọn cạnh Prim','Đồ thị có ab=1, cd=1, ae=2, ed=2, be=3, ec=3, bd=3, ac=4. Chạy Prim từ a, cạnh thứ hai là gì?',['ae','cd','be'],
    'Sau ab, khoanh tập {a,b}.','Prim chỉ chọn cạnh có đúng một đầu trong cây hiện tại.',
    'Từ a, ab nhẹ nhất. Lúc này cd dù có trọng số 1 nhưng cả hai đầu đều ở ngoài.',
    'Các cạnh cắt qua là ae, be, bd, ac. Lấy ae có trọng số 2, tiếp theo ed rồi dc. Tổng là 1 + 2 + 2 + 1 = 6.');
  practice(11,'Cây khung 2 · hình 2','Ghép thành phần Kruskal','Với ab=1, cd=1, ae=2, ed=2, be=3, ec=3, bd=3, ac=4, Kruskal cho cây khung trọng số bao nhiêu?',6,
    'Xếp toàn bộ cạnh theo trọng số tăng dần.','Chấp nhận cạnh nếu hai đầu thuộc hai thành phần khác nhau.',
    'Lấy ab và cd, còn ba thành phần {a,b}, {c,d}, {e}. Lấy ae để ghép e với {a,b}.',
    'ed nối hai thành phần cuối. Đủ 4 cạnh cho 5 đỉnh, tổng 1 + 1 + 2 + 2 = 6. Đổi thứ tự hai cạnh cùng trọng số ở đây vẫn được cùng cây.');

  practice(12,'1, 2 và 9','Đọc cây dẫn xuất','Theo đề, runs là nội động từ, passes là ngoại động từ. Cụm nội động từ chỉ gồm nội động từ và có thể thêm trạng từ. Vì sao “the hare runs the sleepy tortoise” bị loại?',['Sau runs còn thừa cụm danh từ','Thiếu tính từ trước hare','Thiếu trạng từ sau runs'],
    'Tách chủ ngữ rồi xét phần còn lại.','Mỗi nhánh cây phải khớp một luật, và đọc các lá phải thu được trọn câu.',
    'Nhánh chủ ngữ sinh the hare qua mạo từ và danh từ. Nhánh vị ngữ bắt đầu bằng runs nên phải dùng cụm nội động từ.',
    'Nhánh này có thể dừng ở runs hoặc thêm trạng từ như quickly. Không có chỗ cho the sleepy tortoise. Đổi runs thành passes thì nhánh ngoại động từ có thể nhận cụm danh từ ấy.');
  practice(12,'5b','Dựng văn phạm','Luật nào sinh đúng các xâu gồm một số 0 ở đầu rồi một lượng chẵn bit 1, kể cả không có bit 1?',['S → 0A, A → 11A | λ','S → 0A, A → 1A | λ','S → 0A, A → 11A | 11'],
    'Thử hai xâu ngắn 0 và 01.','Ép phần đầu một lần, rồi sinh phần lặp theo cặp.',
    'S → 0A đặt đúng một bit 0. Mỗi lần A → 11A thêm hai bit 1. A → λ xóa biến còn lại mà không thêm bit.',
    'Lặp k lần sinh đúng 2k bit 1 sau 0. Lặp 0 lần được 0. Cho thêm từng bit sẽ sinh sai 01, còn kết thúc bằng 11 làm mất xâu 0.');
  practice(12,'8b','Ghép hai văn phạm','Cho hai văn phạm phi ngữ cảnh đã đổi tên biến để không trùng nhau, bắt đầu ở A và B. Muốn sinh tích L₁L₂, thêm luật nào với S mới?',['S → AB','S → A | B','S → BA'],
    'Một xâu kết quả phải dùng cả hai phần theo thứ tự.','Tích ngôn ngữ gồm mọi xâu uv với u thuộc L₁ và v thuộc L₂.',
    'S → AB giữ A bên trái B. Hai bộ biến tách rời nên có thể thay A bằng u và B bằng v độc lập.',
    'Mọi dẫn xuất hoàn chỉnh đều có hai phần đó. Ngược lại mọi cặp u,v đều ghép được. Dùng dấu | chỉ chọn một nhánh nên cho phép hợp.');

  practice(13,'3','Ghi nhớ hậu tố','Muốn báo 1 khi bit cuối là 1 và bit thứ ba từ cuối là 0, ba bit cuối phải thuộc tập nào?',['{001,011}','{010,011}','{100,110}'],
    'Viết ba ô theo chiều đọc từ trái sang phải.','Trong ba ô cuối, ô trái là bit thứ ba tính từ cuối.',
    'Điền 0 vào ô trái và 1 vào ô phải. Ô giữa tự do nên có 001 và 011.',
    'Để dựng máy có đầu ra, lưu tối đa hai bit vừa đọc, ban đầu rỗng. Khi nhận bit mới, ghép vào bộ nhớ và xuất 1 nếu được một trong hai mẫu, còn lại xuất 0. Sau đó chỉ giữ tối đa hai bit cuối.');
  practice(13,'4a','Nối ngôn ngữ','Với A = {0,11}, B = {00,01}, tập AB là gì?',['{000,001,1100,1101}','{000,0011,010,0111}','{0,11,00,01}'],
    'Cố định từng phần tử bên trái.','Nối xâu giữ nguyên mọi bit, kể cả số 0 đầu.',
    'Lấy 0 nối lần lượt 00 và 01 được 000 và 001. Lấy 11 làm tương tự được 1100 và 1101.',
    'Bốn kết quả khác nhau. Đảo thứ tự lấy xâu của B trước sẽ cho BA, chẳng hạn 010 xuất hiện trong BA nhưng không trong AB.');
  practice(13,'5','Tách xâu thành khối','11101 có thuộc {111}*{0}*{1} không?',['Có, tách 111 · 0 · 1','Không, vì số bit 1 không chia hết cho 3','Không, vì chỉ có một bit 0'],
    'Tách phần bắt buộc bên phải trước.','Dấu sao cho phép lặp cả khối ngay trước nó từ không lần trở lên.',
    'Bỏ 1 cuối bắt buộc còn 1110. Phần 0 ở cuối đoạn này là một lần lặp khối 0.',
    'Còn đúng một khối 111. Ghép lại thu được 11101. Chỉ số bit 1 ở phần đầu phải chia hết cho 3.');
  practice(13,'9','Dựng NFA cho phép hợp','Với 01* ∪ 00*1, dùng hai nhánh độc lập từ s₀, không dùng cạnh rỗng. Đọc bit 0 đầu, máy cần mở những nhánh nào?',['Cả hai nhánh','Chỉ nhánh 01*','Chỉ nhánh 00*1'],
    'Thử 0 và 001.','NFA giữ mọi khả năng hợp lệ và nhận khi có ít nhất một đường đọc hết xâu tới đích.',
    'Từ s₀ đọc 0 tới cả s₁ và s₂. Cho s₁ là trạng thái nhận, lặp 1 tại s₁ để nhận 0, 01, 011…',
    's₂ chưa là đích. Lặp 0 tại s₂ rồi đọc 1 sang đích s₃ không có cạnh ra. Nhờ đó 001 được nhận nhưng 00 bị loại. Ngoài các cạnh đã nêu không thêm cạnh nào.');

  practice(14,'1c','Phạm vi dấu sao','Biểu thức 01 ∪ 001* nhận xâu nào trong các lựa chọn sau?',['00','0101','0','0010'],
    'Dấu sao chỉ gắn với ký hiệu ngay trước nó.','Tách hai nhánh tại dấu hợp.',
    'Nhánh trái chỉ nhận 01. Nhánh phải yêu cầu hai số 0 rồi lặp bit 1 tùy ý.',
    'Lặp 0 lần cho 00. Không thể dùng dấu sao để lặp cả 01 hay thêm 0 sau 1.');
  practice(14,'2d','Ghép khối tránh 11','Biểu thức nào nhận đúng xâu kết thúc bằng 00 và không chứa 11?',['(0 ∪ 10)* (λ ∪ 1) 00','(0 ∪ 10)* 00','(0 ∪ 1)* 00'],
    'Kiểm tra cả 100 và 1100.','Tách riêng hai số 0 cuối. Phần trước có thể kết thúc bằng một bit 1.',
    'Đọc tiền tố từ trái sang phải. Gặp 0 thì lấy khối 0. Gặp 1 chưa ở cuối tiền tố thì kế nó bắt buộc là 0, lấy khối 10. Nếu còn một bit 1 đơn lẻ ở cuối, dùng nhánh 1 của (λ ∪ 1).',
    'Ghép lại với 00 không tạo 11. Bỏ phần tùy chọn sẽ mất 100. Cho tiền tố tùy ý lại nhận nhầm 1100.');
  practice(14,'3c','Tách nhánh NFA','Với 00(1* ∪ 10), sau khi đọc 00 rồi thêm một bit 1, vì sao phải giữ cả khả năng dừng lẫn khả năng chờ 0?',['Để nhận cả 001 và 0010','Để nhận 000','Để nhận 00110'],
    'Tách 00 cố định khỏi hai xâu.','Một bit 1 có thể thuộc phần lặp hoặc mở đầu khối 10.',
    'Từ s₀ qua hai cạnh 0 liên tiếp đến s₁ rồi s₂. Đánh dấu s₂ là đích vì 1* có thể rỗng. Từ s₂ đọc 1 đến cả s₃ và s₄.',
    's₃ là đích chỉ lặp 1. Từ s₄ chỉ đọc thêm 0 tới đích s₅ không có cạnh ra. Như vậy 001 có thể dừng tại s₃, 0010 tới s₅. Sau 0011 chỉ còn s₃ nên 00110 bị loại.');
  practice(14,'4c','Biến không tới được','Với S → 1B | 0, A → 1A | 0B | 1 | 0, B → 1, ngôn ngữ sinh từ S là gì?',['{0,11}','{0,1,11}','Mọi xâu kết thúc bằng 1'],
    'Có cách nào xuất hiện A lần đầu không?','Chỉ các luật có vế trái tới được từ ký hiệu bắt đầu mới tham gia dẫn xuất.',
    'Ứng với S, A, B, vẽ s₀, s<sub>A</sub>, s<sub>B</sub>. Thêm s<sub>F</sub> để kết thúc. Không có S → λ nên chỉ s<sub>F</sub> có vòng kép.',
    'S → 0 cho cạnh 0 từ s₀ tới s<sub>F</sub>. S → 1B cho cạnh 1 từ s₀ tới s<sub>B</sub>. B → 1 cho cạnh 1 từ s<sub>B</sub> tới s<sub>F</sub>. Hai đường này nhận 0 và 11.',
    'Vẽ đủ luật của A dù chưa biết có đến được s<sub>A</sub> hay không. A → 1A cho vòng lặp 1 tại s<sub>A</sub>. A → 0B cho cạnh 0 từ s<sub>A</sub> sang s<sub>B</sub>. A → 1 và A → 0 cho hai cạnh từ s<sub>A</sub> tới s<sub>F</sub>, gộp nhãn 0,1.',
    'Từ s₀ chỉ đi được tới s<sub>F</sub> hoặc s<sub>B</sub>. Từ s<sub>B</sub> chỉ đến s<sub>F</sub>, còn s<sub>F</sub> không có cạnh ra. Không đường nào tới s<sub>A</sub>. Xâu 1 hết ở s<sub>B</sub> nên bị loại. Chỉ 0 và 11 được nhận.');
  practice(14,'5','Đổi DFA sang văn phạm','DFA bắt đầu tại s₀, nhận tại s₀ và s₁. Theo thứ tự bit 0,1, các đích từ s₀ là s₁,s₂, từ s₁ là s₂,s₁ và từ s₂ là s₂,s₁. Gọi các biến tương ứng với s₀, s₁, s₂ là S, A, B. Giữ mỗi cạnh và thêm luật dừng khi tới đích. Các luật từ S là gì?',['S → λ | 0A | 0 | 1B','S → 0A | 1B','S → λ | 0A | 1 | 1B'],
    'Kiểm tra xâu rỗng và hai xâu dài một.','Cạnh tới trạng thái nhận cho phép dừng ngay hoặc đi tiếp.',
    's₀ là đích nên có S → λ. Đọc 0 tới s₁ là đích nên có cả 0A và 0. Đọc 1 tới s₂ chưa là đích nên chỉ có 1B.',
    'Làm tương tự được A → 0B | 1A | 1 và B → 0B | 1A | 1. Thử 11 bằng S ⇒ 1B ⇒ 11, còn 1 riêng lẻ không thể kết thúc.');

  practice(15,'2a','Dừng khi thiếu luật','Máy bắt đầu ở bit trái của 11. Các luật liên quan là (s₀,1,s₁,0,R), (s₁,1,s₁,1,R), (s₁,0,s₂,0,R). Không có luật cho (s₁,B), B là ô trắng. Khi dừng, hai ô đầu là gì?',['01','11','00'],
    'Ghi riêng trạng thái và ô đang đọc.','Bộ năm cho biết trạng thái cũ, ký hiệu đọc, trạng thái mới, ký hiệu ghi và hướng đi.',
    'Tại ô 1, s₀ đọc 1, ghi 0 rồi sang phải trong s₁. Tại ô 2, s₁ giữ nguyên 1 và đi phải.',
    'Ô 3 là B chứ không phải bit 0. Không còn luật áp dụng nên máy dừng, băng còn 01.');
  practice(15,'3','Đổi số 0 đầu tiên','Máy bắt đầu ở s₀ và quét sang phải, giữ nguyên mọi bit 1. Khi gặp 0 đầu tiên, cần bộ năm nào để đổi riêng bit 0 đó thành 1 rồi dừng ở trạng thái s₁ không có luật đi ra?',['(s₀,0,s₁,1,R)','(s₀,0,s₀,1,R)','(s₀,0,s₁,0,R)'],
    'Thử đầu vào 100.','Sau khi sửa một lần, phải ngừng sửa các ô phía sau.',
    'Dùng (s₀,1,s₀,1,R) để bỏ qua dãy 1 đầu. Với 0, ghi 1 và chuyển sang s₁ không có luật ra nên đầu đọc dịch sang phải rồi dừng, không sửa thêm.',
    '100 thành 110. Quay về s₀ sẽ cho 111, sai yêu cầu. Nếu toàn 1, không cần luật cho (s₀,B) để máy dừng ở ô trắng mà không đổi băng.');
  practice(15,'4','Giữ bit 1 đầu tiên','Để giữ bit 1 đầu tiên và đổi mọi bit 1 sau đó thành 0, cần nhớ điều gì khi quét phải?',['Đã thấy bit 1 nào chưa','Bit vừa đọc có phải 1 không','Số bit 0 chẵn hay lẻ'],
    'Thử 101 để thấy tác dụng của bit 0 ở giữa.','Dùng hai trạng thái trước và sau lần gặp 1 đầu tiên.',
    'Ở trạng thái đầu, giữ 0 và đi phải. Khi gặp 1, giữ nguyên nó rồi chuyển sang trạng thái thứ hai.',
    'Ở trạng thái thứ hai, gặp 0 hay 1 đều ghi 0 và đi phải. Cả hai trạng thái dừng ở ô trắng. Vì 0 không xóa trí nhớ nên 101 thành 100.');
  practice(15,'5','Nhận xâu kết thúc bằng 0','Quét từ trái sang phải theo quy ước s₀, s₁, s₂: s₀ là trạng thái đầu (chưa đọc hoặc bit vừa đọc là 1), s₁ nhớ bit vừa đọc là 0, còn s₂ là trạng thái nhận (không có luật đi ra). Khi nào chuyển sang s₂?',['Khi s₁ đọc ô trắng B ở cuối xâu','Ngay khi gặp 0 đầu tiên','Khi s₀ đọc ô trắng B ở cuối xâu'],
    'Thử 01 và xâu rỗng.','Chỉ khi chạm ô trắng mới biết chắc bit vừa qua là bit cuối.',
    'Từ cả s₀ và s₁, giữ nguyên bit và đi phải: đọc 0 thì vào s₁, đọc 1 thì vào s₀ — tức (s₀,0,s₁,0,R), (s₀,1,s₀,1,R), (s₁,0,s₁,0,R), (s₁,1,s₀,1,R).',
    'Thêm (s₁,B,s₂,B,R) để chấp nhận khi bit cuối là 0. Khi s₀ đọc B không có luật nên máy dừng và từ chối. Do đó 10 được nhận, còn 01 và xâu rỗng bị loại.');
  practice(15,'6','Nhớ tính chẵn lẻ','Theo quy ước slide tuần 15, đặt s₀ nhớ số bit 1 chẵn (trạng thái đầu), s₁ nhớ số bit 1 lẻ và s₂ là trạng thái nhận (không có luật đi ra). Quy tắc nào nhận các xâu có số bit 1 chẵn?',['Gặp 1 đổi s₀ ↔ s₁, gặp 0 giữ nguyên trạng thái','Gặp 0 đổi s₀ ↔ s₁, gặp 1 giữ nguyên trạng thái','Gặp 1 luôn chuyển vào s₁'],
    'Thêm một bit 1 thay đổi điều gì?','Trạng thái ghi tính chẵn lẻ của số bit 1 trong phần đã đọc.',
    'Mỗi bước giữ nguyên bit và đi phải: (s₀,0,s₀,0,R), (s₀,1,s₁,1,R), (s₁,0,s₁,0,R), (s₁,1,s₀,1,R). Thêm 0 không đổi số bit 1, thêm 1 đổi chẵn thành lẻ hoặc ngược lại.',
    'Khi đọc B, thêm (s₀,B,s₂,B,R) để chấp nhận, còn (s₁,B) không có luật nên dừng và từ chối. Với 101 ta đi s₀ → s₁ → s₁ → s₀ → s₂. Xâu rỗng cũng được nhận vì 0 là số chẵn.');
  practice(15,'7','Trừ có chặn dưới','Theo quy ước tuần 15, n được viết bằng n + 1 dấu 1. Máy tính max(n − 3, 0). Từ băng 111, phải để lại bao nhiêu dấu 1?',1,
    'Giải mã đầu vào trước khi trừ.','Số 0 vẫn cần một dấu 1.',
    'Ba dấu biểu diễn n = 2. Kết quả là 0 nên băng phải còn đúng một dấu.',
    'Có thể quét đến cuối rồi xóa từ phải sang trái tối đa ba dấu. Trước mỗi lần xóa, nhìn sang trái xem còn một dấu khác không. Nếu gặp trắng thì giữ dấu cuối và dừng. Dùng trạng thái để đếm số lần đã xóa.');

  practice(3,'21','Tìm cặp số gần nhất','Với n ≥ 2 số thực đã sắp tăng không nghiêm ngặt, chỉ cần xét nhóm cặp nào để tìm khoảng cách nhỏ nhất?',['n − 1 cặp kề nhau','Chỉ hai đầu dãy','Chỉ các cặp đối xứng qua giữa dãy'],
    'Viết hiệu của hai phần tử cách xa thành tổng các khoảng cách liên tiếp.','Sau khi sắp, các khoảng cách liên tiếp đều không âm.',
    'Nếu a ≤ b ≤ c thì c − a = (c − b) + (b − a), không thể nhỏ hơn cả hai khoảng ngắn.',
    'Vì thế chỉ cần lấy min của n − 1 hiệu kề. Trước khi sắp, vét cạn phải thử n(n − 1)/2 cặp. Nếu có số trùng nhau, chúng nằm cạnh nhau và cho khoảng cách 0.');
  practice(3,'24','Đếm phép so sánh','Chèn trực tiếp từ phải sang trái trong phần đã sắp của dãy n, n−1, …, 1. Chỉ đếm so sánh giữa các giá trị. Tổng là bao nhiêu?',['n(n−1)/2','n−1','n(n+1)/2'],
    'Phần tử mới luôn nhỏ hơn tất cả phần tử trước.','Khi chèn vào đầu một đoạn dài k, phải so với cả k giá trị.',
    'Bắt đầu từ phần tử thứ hai, số lần so sánh lần lượt là 1, 2, …, n − 1. Kiểm tra biên chỉ số không tính vào đây.',
    'Cộng cấp số cộng được n(n − 1)/2. Với 4,3,2,1 cần 1 + 2 + 3 = 6 lần.');
  practice(3,'27','Bác bỏ cận Big-O','Vì sao x⁴ không là O(x³) khi x dương tăng vô hạn?',['Tỉ số x⁴/x³ không bị chặn trên','Vì x⁴ lớn hơn x³ tại x = 2','Vì hai hàm có số mũ khác nhau'],
    'Hằng số C trong cận phải cố định.','Để có cận cần x⁴ ≤ Cx³ với mọi x đủ lớn.',
    'Chia cho x³ dương được x ≤ C. Với bất kỳ C và ngưỡng ban đầu nào ta đều chọn được x lớn hơn cả hai, gây mâu thuẫn.',
    'Chiều ngược lại đúng vì x³ ≤ x⁴ khi x ≥ 1. Chỉ so tại một điểm không đủ bác bỏ cận cho mọi x lớn.');
  practice(3,'35a','Lược đồ Horner','Tính 3x² + x + 1 tại x = 2 bằng Horner. Giá trị cuối là bao nhiêu?',15,
    'Viết lại thành (3x + 1)x + 1.','Bắt đầu ở hệ số cao nhất, mỗi bước nhân với x rồi cộng hệ số kế tiếp.',
    'Bắt đầu ở 3, lần thứ nhất được 3 × 2 + 1 = 7. Lần tiếp theo được 7 × 2 + 1 = 15.',
    'Kiểm tra trực tiếp bằng 3 × 4 + 2 + 1 = 15. Với bậc n có n bước như vậy, tức n phép nhân và n phép cộng.');
  practice(3,'36f','Giới hạn thời gian','Mỗi phép toán mất 10⁻¹¹ giây. Thuật toán cần 2 mũ n phép toán. Trong một ngày, n nguyên lớn nhất là bao nhiêu?',52,
    'Đổi một ngày ra giây trước.','Ngân sách phép toán bằng thời gian cho phép chia thời gian mỗi phép.',
    '24 × 60 × 60 = 86400 giây, đủ cho 8,64 × 10¹⁵ phép.',
    '2⁵² xấp xỉ 4,50 × 10¹⁵ còn 2⁵³ xấp xỉ 9,01 × 10¹⁵ đã vượt giới hạn. Vì vậy dừng ở 52.');
  practice(5,'10','Đếm số bước chia xấp','Chia một xấp n tem thành từng tem rời. Mỗi bước tách một xấp thành hai xấp không rỗng. Cần bao nhiêu bước?',['n − 1','n','Phụ thuộc cách chia'],
    'Theo dõi số xấp thay vì kích thước từng xấp.','Mỗi lần bỏ đi một xấp và thêm hai xấp nên số xấp tăng đúng một.',
    'Ban đầu có một xấp. Sau k bước có k + 1 xấp. Khi còn ít hơn n xấp thì vẫn có xấp chứa ít nhất hai tem.',
    'Khi có n xấp, mỗi xấp buộc chứa đúng một tem. Giải k + 1 = n được k = n − 1, kể cả n = 1.');
  practice(6,'19','Đoạn có tổng chia hết','Với n số nguyên, đặt S₀ = 0 và Sᵢ là tổng i số đầu. Xét S₀ đến Sₙ modulo n. Vì sao chắc chắn có hai tổng cùng dư?',['Có n + 1 tổng nhưng chỉ n số dư','Mọi tổng đều chia hết cho n','Các tổng luôn tăng'],
    'Tính cả tổng rỗng.','Hai số cùng dư khi và chỉ khi hiệu chia hết cho môđun.',
    'Xếp n + 1 tổng vào n nhóm dư 0 đến n − 1. Có hai chỉ số i < j chung nhóm.',
    'Sⱼ − Sᵢ là tổng đoạn từ i + 1 đến j, chia hết cho n. Đoạn này không rỗng và lập luận vẫn đúng khi có số âm.');
  practice(8,'P2 · 13','Cận dưới và cách nối','Có 100 máy tính và 20 máy in. Muốn 20 máy tính bất kỳ dùng được đồng thời 20 máy in khác nhau, mỗi lượt dùng cần cáp trực tiếp. Cần ít nhất bao nhiêu cáp?',1620,
    'Mỗi máy in được phép thiếu kết nối tới tối đa bao nhiêu máy tính?','Phải chứng minh không thể ít hơn rồi dựng một cách nối đạt cận.',
    'Nếu một máy in bỏ qua 20 máy tính thì chọn đúng nhóm đó sẽ chỉ còn 19 máy in dùng được. Mỗi máy in cần ít nhất 81 dây, tổng ít nhất 20 × 81 = 1620.',
    'Cho 80 máy tính nối tới mọi máy in. Mỗi máy trong 20 máy còn lại nối riêng tới một máy in khác nhau. Với nhóm bất kỳ, cấp máy in riêng trước rồi phân các máy in còn trống cho các máy nối toàn bộ. Đúng 80 × 20 + 20 dây.');
  practice(8,'P3 · 4e','Ghép các khối chồng nhau','Có bao nhiêu hoán vị của ABCDEFGH chứa đồng thời CAB và BED?',24,
    'Hai khối dùng chung chữ B.','Mỗi chữ chỉ xuất hiện một lần nên hai vị trí B phải trùng nhau.',
    'CAB kết thúc ở B và BED bắt đầu ở B. Ghép được duy nhất CABED.',
    'Coi CABED là một vật cùng F, G, H, tổng cộng bốn vật. Mỗi hoán vị của chúng cho một đáp án, nên có 4! = 24.');
  practice(8,'P3 · 8','Đếm xâu bằng khối','Xâu có đúng 5 bit 0 và 14 bit 1. Ngay sau mỗi bit 0 phải là bit 1. Có bao nhiêu xâu?',2002,
    'Ghép mỗi 0 với bit 1 ngay sau nó.','Mỗi bit 0 tạo một khối 01 riêng và không hai khối nào chồng nhau.',
    'Dùng 5 bit 1 để tạo 5 khối 01, còn 9 bit 1 đứng riêng. Có 14 vật thuộc hai loại.',
    'Chọn 5 vị trí cho khối 01 được C(14,5) = 2002. Tách khối khôi phục xâu duy nhất nên không cần nhân 5!.');
  practice(9,'2','Vẽ đồ thị giải đấu','Tigers thắng cả ba đội còn lại. Blue Jays thắng Cardinals và Orioles. Cardinals thắng Orioles. Vẽ cung từ đội thắng đến đội thua. Bậc vào của Cardinals là bao nhiêu?',2,
    'Đếm những đội thắng Cardinals.','Mỗi trận cho đúng một cung. Đầu mũi tên nằm ở đội thua.',
    'Hai cung Tigers → Cardinals và Blue Jays → Cardinals đi vào. Cung Cardinals → Orioles đi ra.',
    'Bậc vào bằng 2 và bậc ra bằng 1. Tổng là 3, khớp ba đối thủ của Cardinals.');

  practice(14,'4a','Hai nhánh cùng kết thúc bằng 0','Với S → 0A | 1B, A → 0, B → 0, máy bắt đầu ở s₀ ứng với biến S nhận chính xác tập xâu nào?',['{00,10}','{0,1}','{0,00,10}','{00,01}'],
    'Sau bit đầu, máy còn phải đọc gì để hết biến?', 'Khi vế phải còn biến, đọc bit rồi chuyển tới trạng thái ứng với biến đó. Khi vế phải chỉ có một bit, đọc bit đó rồi đến s<sub>F</sub>.',
    'Vẽ s₀, s<sub>A</sub>, s<sub>B</sub> lần lượt ứng với S, A, B và thêm s<sub>F</sub>. Đặt mũi tên bắt đầu vào s₀. Không có S → λ nên s₀ không nhận xâu rỗng. Chỉ s<sub>F</sub> có vòng kép.',
    'Nhánh đầu dùng S → 0A. Vẽ cạnh 0 từ s₀ tới s<sub>A</sub>. Luật A → 0 cho cạnh 0 từ s<sub>A</sub> tới s<sub>F</sub>. Ghép hai nhãn được 00, tương ứng S ⇒ 0A ⇒ 00.',
    'Nhánh sau dùng S → 1B. Vẽ cạnh 1 từ s₀ tới s<sub>B</sub>, rồi cạnh 0 từ s<sub>B</sub> tới s<sub>F</sub> theo B → 0. Ta có S ⇒ 1B ⇒ 10.',
    'Cả hai nhánh đều cần đúng hai bit. Xâu 0 hết ở s<sub>A</sub>, xâu 01 thiếu cạnh 1 từ s<sub>A</sub>, còn 000 dư một bit sau s<sub>F</sub>. Vậy chỉ nhận 00 và 10.');

  for (const [part, machine, file] of [['a','hwA','t14-23-1.svg'], ['b','hw','14-3-1.svg'], ['c','hwC','t14-23-2.svg']]) {
    const q = window.TRR_QUIZ.find(item => item.source === 'HW14 · 4' + part);
    q.lesson = { id: '14', part, label: 'Slide 23 · Ý ' + part };
    q.machine = machine;
    q.diagram = { file, alt: 'NFA của slide 23, ý ' + part };
  }
})();
