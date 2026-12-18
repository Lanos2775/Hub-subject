// Cùng một đề có phần học từng bước và phần trình bày trên giấy.
window.TRRWork = (() => {
  const node = (tag, cls, html = '') => {
    const el = document.createElement(tag);
    el.className = cls;
    el.innerHTML = html;
    return el;
  };
  function table(head, rows) {
    const row = (values, tag) => '<tr>' + values.map(v => '<' + tag + '>' + v + '</' + tag + '>').join('') + '</tr>';
    return node('div', 'trr-scroll work-table', '<table><thead>' + row(head,'th') +
      '</thead><tbody>' + rows.map(r => row(r,'td')).join('') + '</tbody></table>');
  }

  // Dòng cuối của mỗi bộ dữ liệu chứa lời giải thích cho chính hàng đó.
  function compare(title, columns, rows) {
    const box = node('div','work-look','<b>' + title + '</b><div>Chọn từng hàng để xem cách tính.</div>');
    const grid = table(columns, rows.map(r => r.slice(0,-1)));
    const note = node('div','work-note');
    note.setAttribute('aria-live','polite');
    const lines = [...grid.querySelectorAll('tbody tr')];
    const pick = i => {
      lines.forEach((tr,j) => {
        tr.classList.toggle('chosen',i===j);
        tr.querySelector('button').setAttribute('aria-pressed',String(i===j));
      });
      note.textContent = rows[i].at(-1);
    };
    lines.forEach((tr,i) => {
      const cell = tr.cells[0];
      const button = node('button','',cell.innerHTML);
      button.type = 'button';
      cell.replaceChildren(button);
      tr.onclick = () => pick(i);
    });
    box.append(grid,note);
    pick(0);
    return box;
  }

  const examples = {
    truth: ['Vì sao chỉ FT đúng?', ['p, q','p → q','¬p','¬p ↔ q','Kết quả'], [
      ['TF','F','F','T','F','Ở hàng TF, ¬p và q đều sai nên ↔ đúng. Nhưng T → F sai, do đó phép ∧ cuối cùng sai.'],
      ['FT','T','T','T','T','Đổi thành FT. Vế trái của → sai nên → đúng. ¬p và q cùng đúng, vì vậy cả hai cột ghép bởi ∧ đều đúng.'],
      ['TT','T','F','F','F','¬p là F, khác q là T. Cột ↔ đã sai nên không thể được T ở cột cuối.'],
      ['FF','T','T','F','F','¬p là T, khác q là F. Kết quả vẫn sai dù F → F đúng.']
    ]],
    weather: ['Ghép đúng hai tiền đề', ['Cần suy ra','Dữ kiện 1','Dữ kiện 2','Luật'], [
      ['¬r','r → p','¬p','Modus tollens','Tìm p ở phía sau mũi tên. Vì ¬p đã biết từ ¬p ∧ q, giả sử r sẽ dẫn đến mâu thuẫn.'],
      ['s','¬r → s','¬r','Modus ponens','Kết quả hàng trên trùng toàn bộ vế trái ¬r, nên lấy được vế phải s.'],
      ['t','s → t','s','Modus ponens','Muốn về trước hoàng hôn cần t. Dòng trước đã cung cấp đúng s để áp dụng s → t.']
    ]],
    kmap: ['Đọc biến cố định trong một nhóm', ['Nhóm','Các ô xyz','Biến thay đổi','Tích'], [
      ['4 ô','010, 011, 110, 111','x, z','y','So 010 với 110 thấy x đổi. So 010 với 011 thấy z đổi. Cả bốn ô đều có bit giữa bằng 1 nên giữ y.'],
      ['2 ô','100, 110','y','x·¬z','So từng vị trí. Bit đầu cùng bằng 1, bit cuối cùng bằng 0. Do đó giữ x và ¬z. Ô 110 được dùng lại để phủ 100.']
    ]],
    adder: ['Đọc hai bit của tổng', ['x y cᵢ','Tổng','Nhớ ra','Bit tổng'], [
      ['1 0 1','10₂','1','0','1 + 0 + 1 = 2. Khi viết 10₂, bit trái chuyển sang cột kế tiếp, bit phải ở lại cột hiện tại.'],
      ['1 1 1','11₂','1','1','Tăng thêm một đơn vị làm bit phải đổi từ 0 thành 1. Bit nhớ vẫn bằng 1 vì tổng còn ít nhất 2.']
    ]],
    root: ['So thời điểm quay về 1', ['Cơ số','Dư trước','Nhân tiếp','Số dư'], [
      ['2⁴','8','8 × 2','5','16 = 11 + 5. Lấy 5 làm đầu vào của lần nhân kế tiếp, được 10.'],
      ['3⁵','4','4 × 3','1','12 = 11 + 1. Từ 1 sẽ lặp lại dãy cũ nên chu kỳ chỉ dài 5, thiếu 5 phần tử.'],
      ['2¹⁰','6','6 × 2','1','Các lũy thừa từ 1 đến 9 chưa có số dư 1. Lần thứ 10 mới trở lại 1, đúng bằng 11 − 1.']
    ]],
    tree: ['Đếm trước và sau khi ghép', ['Cây con','Đỉnh cũ','Cạnh cũ','Thêm vào'], [
      ['1 cây','n₁','n₁ − 1','1 đỉnh, 1 cạnh','Gốc mới chỉ nối một lần vào cây con. Không có đường thứ hai để quay về gốc mà không lặp cạnh.'],
      ['3 cây','N = n₁+n₂+n₃','N − 3','1 đỉnh, 3 cạnh','Cộng ba số nᵢ − 1 được N − 3. Sau khi ghép có N + 1 đỉnh, N cạnh và mọi đỉnh đều đi được tới gốc.'],
      ['k cây','N = Σ nᵢ','N − k','1 đỉnh, k cạnh','Mỗi cây rời nhau làm hụt đúng một cạnh so với số đỉnh. k cạnh nối gốc bù đủ, nên cây mới liên thông và có số cạnh bằng số đỉnh trừ một.']
    ]],
    union: ['Tìm phần bị đếm hai lần', ['Điều kiện','Nhóm A','Nhóm B','Giao','Hợp'], [
      ['Bội số','166','111','55','222','18 là số nhỏ nhất chia hết cho cả 6 và 9. Mỗi bội của 18 đã được cộng hai lần, nên trừ ⌊1000/18⌋ = 55 đúng một lần.'],
      ['Xâu bit','128','64','32','160','Ghép hai điều kiện được 1_____00. Năm ô tự do cho 2⁵ = 32 xâu thuộc cả hai nhóm, nên trừ 32.']
    ]],
    stars: ['Đếm khe giữa các nhóm', ['Bài','Sao','Vạch','Số cách'], [
      ['4 loại bánh','6','3','C(9,3)','Hai bên ngoài đã là biên. Chỉ cần 3 vạch ở giữa 4 loại. Chọn 3 trong 9 vị trí, phần còn lại là sao.'],
      ['3 ẩn','11','2','C(13,2)','Mỗi ẩn là số sao của một nhóm. Hai vạch cạnh nhau cho phép nhóm giữa có 0 sao, phù hợp với điều kiện không âm.']
    ]],
    jump: ['Đọc theo độ dài bước cuối', ['n','Cuối 1','Cuối 2','Cuối 3','D(n)'], [
      ['3','2','1','1','4','Nếu kết thúc bằng 3 thì phần trước dài 0. Chỉ có một cách để trống phần trước, nên ô này là D(0) = 1.'],
      ['4','4','2','1','7','Bỏ bước cuối 1 thì còn đúng 3 mét, lấy 4 từ hàng trước. Hai cột còn lại lấy D(2) và D(1). Các nhóm khác bước cuối nên cộng được.']
    ]],
    schedule: ['So phương án chọn và bỏ', ['Bài','p(j)','Bỏ','Chọn','D(j)'], [
      ['A','0','0','20','20','Chưa có bài trước A nên chọn A được 20 + D(0) = 20.'],
      ['B','0','20','35','35','A kết thúc lúc 10 giờ, muộn hơn lúc B bắt đầu là 9 giờ. Không thể cộng A vào B.'],
      ['C','1','35','25 + 20','45','C bắt đầu lúc 11 giờ. Đọc ngược cột kết thúc, bỏ B vì 12 > 11, giữ A vì 10 ≤ 11. Do đó p(3) = 1 và phải cộng D(1), không cộng D(2).']
    ]],
    euler: ['Kiểm tra điều kiện trước khi ghép chu trình', ['Đỉnh','Số đỉnh','Bậc','Tổng bậc'], [
      ['a, c, j, k','4','2','8','Mỗi lần đi vào có đúng một cạnh để đi ra. Bốn đỉnh góp 4 × 2 = 8 đầu cạnh.'],
      ['Các đỉnh khác','7','4','28','Có 8 + 28 = 36 đầu cạnh. Mỗi cạnh có hai đầu nên chu trình phải dùng 18 cạnh và ghi 19 đỉnh, kể cả đỉnh đầu được lặp lại.']
    ]],
    colour: ['Khi nào nối hai ủy ban?', ['Cặp','Người chung','Cạnh','Cùng giờ?'], [
      ['C₁, C₂','Brand','Có','Không','Dò danh sách thứ hai thấy Brand cũng có trong danh sách thứ nhất. Một người chung đã đủ để phải tách giờ.'],
      ['C₄, C₅','∅','Không','Được','C₅ chỉ có Arlinghaus và Brand. Không ai trong hai người thuộc C₄ nên hai đỉnh có thể cùng màu.']
    ]],
    traversal: ['Cùng xuất phát ở a', ['Cách duyệt','Sau a','Sau b','Đỉnh kế'], [
      ['DFS','a → b','b → c','c','Tại b chọn đỉnh kề chưa thăm nhỏ nhất là c. Giữ e lại để xét sau khi quay lui hoặc gặp nó trên nhánh khác.'],
      ['BFS','[b, e]','[e, c, f]','e','Lấy b ở đầu hàng đợi, thêm c và f vào cuối. e đã được phát hiện từ a nên không thêm lần nữa, và vẫn đứng trước c.']
    ]],
    mst: ['Cạnh nhẹ nhất có được chọn ngay?', ['Thuật toán','Đã chọn','Xét cd','Lý do'], [
      ['Prim từ a','ab','Chưa','c, d đều ở ngoài','Cây đang có a và b. Cạnh tiếp theo phải có đúng một đầu thuộc cây, nên có thể lấy ae, không thể lấy cd.'],
      ['Kruskal','ab','Được','Hai thành phần khác nhau','Kruskal cho phép nhiều cây tạm thời. Nếu đang xét cd cùng trọng số 1 thì c và d chưa nối với nhau nên thêm cd không tạo chu trình.']
    ]],
    derive: ['Đọc phần chưa sinh của bcbba', ['Còn lại','Chọn luật','Đã sinh'], [
      ['bcbba','S → bcS','bc','Hai chữ đầu là bc. Luật bbS sai ở chữ thứ hai. Chọn bcS để còn biến sinh tiếp bba.'],
      ['bba','S → bbS','bcbb','Lần này hai chữ đầu đều là b. S bên phải giữ chỗ cho chữ a còn lại.'],
      ['a','S → a','bcbba','Đã khớp đúng phần cuối, dùng luật không có biến. Đọc các lá từ trái sang phải để kiểm tra.']
    ]],
    mealy: ['Tách nhãn vào/ra', ['Đang ở','Đọc','Nhãn cạnh','Tới','Đã xuất'], [
      ['s₀','1','1/0','s₃','0','Dò cạnh bắt đầu tại s₀ có phần trước dấu / là 1. Ghi phần sau là 0 và chuyển tới s₃.'],
      ['s₃','0','0/0','s₁','00','Đọc tiếp từ đích của hàng trên. Cạnh 0/0 cho thêm một bit 0.'],
      ['s₁','1','1/1','s₂','001','Phần sau dấu / là 1. Đến đây đã đọc ba ký tự và có ba ký tự đầu ra.']
    ]],
    dfa: ['Từ một hàng thành các cạnh', ['Nguồn','0','1','Cách vẽ'], [
      ['s₀','s₀','s₁','Vòng 0, cạnh 1','Ô 0 trùng tên hàng nên vẽ vòng. Ô 1 khác tên hàng nên kéo mũi tên tới s₁.'],
      ['s₁','s₀','s₂','Hai cạnh','Cột 0 chỉ về s₀, cột 1 chỉ đến s₂. Không ghi nhãn đầu ra vì đây là DFA.'],
      ['s₂','s₀','s₀','Một cạnh 0,1','Hai ô có chung đích s₀ nên gộp hai nhãn trên cùng một cạnh. Mỗi lần vẫn chỉ đọc một bit.'],
      ['s₃','s₂','s₁','Hai cạnh','Dù không đến được s₃ từ s₀, đề yêu cầu vẽ đúng bảng nên giữ s₃ cùng cả hai cạnh ra.']
    ]],
    split: ['So hai cách đặt dấu sao', ['Biểu thức','Phần đầu','Phần lặp','Kết quả'], [
      ['1(01)*1*','1','01 · 1','Có','Bỏ chữ 1 đầu của 1011 còn 011. Lấy một khối 01 rồi một chữ 1 là vừa hết.'],
      ['1(00)*(11)*','1','00 hoặc 11','Không','Còn 011 nhưng chữ 0 đứng lẻ. Mỗi lần lặp 00 luôn thêm hai số 0, nên không thể khớp.']
    ]]
  };
  // Bài làm gọn đi cùng hình bắt buộc của đề, không kèm mô phỏng.
  const papers = {
    truth: 'Theo bảng, hai cột p → q và ¬p ↔ q chỉ cùng đúng tại (p,q) = (F,T). Do đó mệnh đề đúng khi và chỉ khi p sai, q đúng.',
    weather: 'Gọi p, q, r, s, t lần lượt là trời nắng, trời lạnh hơn hôm qua, đi bơi, đi du thuyền, về trước hoàng hôn. Giả thiết là ¬p ∧ q, r → p, ¬r → s, s → t.<br>Tách ¬p từ ¬p ∧ q. Từ r → p và ¬p suy ra ¬r (modus tollens). Áp dụng modus ponens hai lần được s rồi t. Vậy ta về trước hoàng hôn.',
    nand: 'Đặt N(x,y) = ¬(xy), a = N(x,x), b = N(y,y). Ta có ¬x = a và x + y = N(a,b) theo De Morgan. Suy ra F = N(N(x,y), N(a,b)) = xy + ¬x·¬y.',
    gates: 'a) (x + y)·¬x = y·¬x.<br>b) ¬x·¬(y + ¬z) = ¬x·¬y·z.<br>c) Đặt t = x + y + z. Đầu ra là t·¬t = 0.',
    vote: 'Ít nhất hai phiếu thuận ⇔ có một cặp cùng thuận, nên F = xy + xz + yz. Đèn tắt ở trạng thái toàn 0 và đảo khi đổi một bit nên đầu ra bằng tính lẻ của số công tắc bật. Với hai và ba công tắc, lần lượt được x ⊕ y và x ⊕ y ⊕ z.',
    adder: 'Bán cộng cho p = x ⊕ y và nhớ xy. Cộng p với cᵢ cho s = p ⊕ cᵢ và nhớ p·cᵢ. Vậy cᵢ₊₁ = xy + p·cᵢ.',
    kmap: 'Nhóm {010,011,110,111} cho y. Nhóm {100,110} cho x·¬z. Vậy F = y + x·¬z. Một tích duy nhất không thể phủ đúng 5 ô vì số ô của một tích phải là lũy thừa của 2.',
    root: 'Các lũy thừa liên tiếp của 2 modulo 11 cho 2, 4, 8, 5, 10, 9, 7, 3, 6, 1. Cấp của 2 bằng 10. Với 3 ta có 3, 9, 5, 4, 1 nên cấp bằng 5. Vì φ(11) = 10, chỉ 2 là căn nguyên thủy trong hai số đã cho.',
    tree: 'Cơ sở gồm một đỉnh làm gốc. Với k cây có gốc đôi một rời nhau, thêm gốc mới nối đến mỗi gốc cũ bằng một cạnh. Nếu các cây con có tổng N đỉnh, cây mới có N + 1 đỉnh và N − k + k = N cạnh. Mọi đỉnh đều nối được tới gốc mới, nên đồ thị liên thông và là cây.',
    union: 'Gọi k là số người học cả hai ngành. Có 18·325 − k cách chọn hai đại diện khác nhau và 18 + 325 − k cách chọn một người. Với k = 0 được 5850 và 343.<br>BCNN(6,9) = 18 nên số bội cần tìm là ⌊1000/6⌋ + ⌊1000/9⌋ − ⌊1000/18⌋ = 222.<br>Phần giao có dạng 1_____00. Theo bù trừ, số xâu là 2⁷ + 2⁶ − 2⁵ = 160.',
    stars: 'Mỗi cách chọn ứng với một dãy 6 sao và 3 vạch ngăn. Số cách là C(9,3) = 84. Tương tự, nghiệm nguyên không âm của x₁ + x₂ + x₃ = 11 ứng với 11 sao và 2 vạch, có C(13,2) = 78 nghiệm.',
    tile: 'Với n = 1, ba ô còn lại tạo thành một viên L. Giả sử lát được bảng khuyết cạnh 2ⁿ. Chia bảng cạnh 2ⁿ⁺¹ thành bốn phần bằng nhau. Đặt một viên L ở tâm che một ô của mỗi phần không chứa ô khuyết. Mỗi phần còn lại là bảng khuyết cạnh 2ⁿ, lát được theo giả thiết quy nạp.',
    jump: 'Đặt D(0) = 1 và D(n) = 0 khi n < 0. Phân hoạch theo bước cuối 1, 2 hoặc 3 mét. Bỏ bước cuối cho song ánh với các đường còn lại dài n−1, n−2, n−3 tương ứng. Vậy D(n) = D(n−1) + D(n−2) + D(n−3) với n ≥ 1.',
    palindrome: 'Đặt D(u,v) là số đường đối xứng từ u tới v theo hướng cho phép. Nếu v không tới được từ u hoặc hai chữ khác nhau, D = 0. Nếu hai chữ giống nhau và khoảng cách bằng 0 hoặc 1, D = 1. Còn lại D(u,v) = Σ D(u′,v′), với u′ kề sau u và v′ kề trước v. Mỗi đường có duy nhất một cặp bước ngoài cùng. Tính theo khoảng cách tăng dần và lấy D ở hai góc đã cho.',
    schedule: 'Sắp theo giờ kết thúc. Đặt p(j) = max({i < j | eᵢ ≤ tⱼ} ∪ {0}), D(0) = 0. Nếu bỏ j được D(j−1), nếu chọn j được wⱼ + D(p(j)). Do đó D(j) = max(D(j−1), wⱼ + D(p(j))). Truy vết từ D(n) để lấy lịch. Với ví dụ, chọn A và C được 45.',
    people: 'Mỗi cặp quen biết cho một cạnh vô hướng. Tổng bậc là 20 nên có 10 cạnh. Trong giải đấu, hướng mỗi cung từ đội thắng đến đội thua. Bậc ra của Tigers, Blue Jays, Cardinals, Orioles lần lượt là 3, 2, 1, 0. Có 6 cung.',
    graphs: 'Các cặp (số đỉnh, số cạnh) lần lượt là K₇ (7,21), K₁,₈ (9,8), K₄,₄ (8,16), C₇ (7,7), W₇ (8,14), Q₄ (16,32). Với Q₄ mỗi đỉnh có 4 láng giềng nên có 16·4/2 cạnh.',
    euler: 'Đồ thị liên thông và mọi bậc đều chẵn nên có chu trình Euler. Ghép các chu trình con tại đỉnh chung được a–b–c–d–f–e–i–j–h–g–k–h–i–f–g–d–b–e–a. Đường khép kín dùng đủ 18 cạnh phân biệt.',
    colour: 'Nối hai ủy ban có thành viên chung. Các đỉnh 1,2,3,4,6 tạo K₅ nên cần ít nhất 5 khung giờ. C₄ và C₅ rời nhau nên lịch {1}, {2}, {3}, {4,5}, {6} hợp lệ. Số khung giờ tối thiểu là 5.',
    preorder: 'Theo thứ tự gốc rồi các cây con từ trái qua phải, được a, b, e, j, k, n, o, p, f, c, d, g, l, m, h, i.',
    polish: 'Gốc là phép cộng, hai cây con có gốc ↑ và /.<br>Tiền tố: + ↑ + x y 2 / − x 4 3.<br>Hậu tố: x y + 2 ↑ x 4 − 3 / +.',
    traversal: 'Ưu tiên thứ tự chữ cái. DFS đi sâu từ a qua b, c, d, f, e, j rồi quay lui khi hết đỉnh kề mới. BFS bắt đầu với lớp {a}, {b,e}, {c,f,j}. Chỉ giữ cạnh phát hiện đầu tiên của mỗi đỉnh khác a. Mỗi cây có 20 đỉnh và 19 cạnh.',
    mst: 'Prim thêm cạnh nhẹ nhất vượt qua biên cây. Kruskal thêm cạnh nhẹ nhất nối hai thành phần khác nhau. Mỗi cây dưới đây có 15 cạnh, tổng 4·1 + 9·2 + 2·3 = 28. Chỉ có 4 cạnh nặng 1 và phải dùng ít nhất 2 cạnh nặng từ 3 để nối j, k vào cây. Vậy 28 là tối thiểu.',
    derive: 'a) S ⇒ bcS ⇒ bcbbS ⇒ bcbba.<br>b) S ⇒ bbS ⇒ bbbcS ⇒ bbbcbbS ⇒ bbbcbba.<br>c) S ⇒ bcS ⇒ bcabS ⇒ bcabbbS ⇒ bcabbbbbS ⇒ bcabbbbbcb.',
    postfix: 'E ::= chữ | E E phép, với phép ::= + | − | * | /.<br>abc*+ cho a+(b*c). xy++ sai vì dấu + cuối thiếu toán hạng. xy−z* cho (x−y)*z. wxyz−*/ cho w/(x*(y−z)). ade−* cho a*(d−e).',
    english: 'Câu thứ nhất có chủ ngữ “the happy hare” và nội động từ “runs”. Câu thứ hai có chủ ngữ “the sleepy hare”, ngoại động từ “passes” và tân ngữ “the happy tortoise”. Các lá theo thứ tự trái sang phải tạo đúng hai câu.',
    suffix: 'Trạng thái lưu ab, khởi tạo 11. Khi đọc c, chuyển tới bc và xuất ¬a·c. Hai bit đệm 1 bảo đảm hai lần đọc đầu xuất 0.',
    mealy: 'Đọc 101011, dãy trạng thái là s₀ → s₃ → s₁ → s₂ → s₃ → s₀ → s₃. Ghép phần sau dấu / trên các cạnh, được 001000.',
    delay: 'Khởi đầu tại s₀. Với i,x ∈ {0,1}, từ sᵢ đọc x, xuất i rồi sang sₓ. Vì vậy x₁…xₖ cho đầu ra 0x₁…xₖ₋₁.',
    branch: 'Từ s₀ đọc 0 tới cả s₁ và s₂. s₁ nhận và lặp 1. s₂ lặp 0 rồi đọc 1 tới s₃ nhận. Các chuyển còn lại rỗng. Hai nhánh cho đúng 01* ∪ 00*1.',
    triple: 'Lưu số bit 1 liên tiếp cuối xâu, chặn tại 2. Đọc 0 thì đặt lại 0 và xuất 0. Đọc 1 thì tăng bộ đếm đến tối đa 2, xuất 1 khi và chỉ khi giá trị cũ là 2.',
    pin: 'Lưu (r,i,b) gồm số lần sai, số chữ số đã đọc trong lượt và cờ khớp. Khởi tạo (0,0,đúng). Đọc x thì cập nhật b thành b ∧ (x = mã[i+1]) rồi tăng i. Khi i = 4, chào nếu b đúng. Nếu sai, báo lỗi, khóa khi r = 2, còn lại trở về (r+1,0,đúng).',
    count: 'a) Đếm độ dài modulo 3. Cả hai bit đều tăng số dư thêm 1 modulo 3. Xuất 1 khi trở về dư 0.<br>b) Đếm số bit 1 liên tiếp cuối xâu, chặn tại 4. Xuất 1 đúng khi đang ở mức 4 và đọc 1. Đọc 0 thì đặt lại mức 0.',
    dfa: 'Trạng thái đầu s₀, F = {s₀,s₃}. Theo thứ tự đầu vào 0,1, các hàng chuyển là s₀ → (s₀,s₁), s₁ → (s₀,s₂), s₂ → (s₀,s₀), s₃ → (s₂,s₁).',
    languages: 'L₁ = 1* vì chỉ có thể lặp 1 ở đầu. L₂ = {1,01} do chỉ có hai đường đến đích. Với Σ = {0,1}, L₃ = 0* ∪ 0*10Σ* vì sau số 1 đầu tiên phải có 0 để tới trạng thái nhận mọi hậu tố.',
    zeros: 'a) Kiểm tra đúng hai bit đầu, sai thì vào bẫy.<br>b) Khi gặp 00, giữ trạng thái nhận.<br>c) Đổi tập nhận thành phần bù trong DFA đầy đủ của b.<br>d) Đếm đuôi 0 đến mức 2, đọc 1 đặt lại 0.<br>e) Đếm tổng số 0 đến mức 2, đọc 1 giữ nguyên.',
    odd: 'Dùng s₀ khi số bit 1 chẵn. Khi số bit 1 lẻ, s₁, s₂, s₃ lần lượt ứng với 0, 1, ít nhất 2 bit 0 ở cuối. Đọc 1 đổi chẵn lẻ và xóa đuôi 0. Đọc 0 giữ s₀ hoặc tăng độ dài đuôi đến mức 2. F = {s₃}.',
    pairlang: 'Đặt Σ = {0,1}. Phân theo các đường tới vòng kép được<br>L₁ = {λ} ∪ 01*0 ∪ 1ΣΣ* ∪ 01*00*1Σ*.<br>L₂ = 0* ∪ 0*1 ∪ 0*1(0 ∪ 11)01*.',
    parity: 'a) Đếm số 0, chặn tại 3. Chỉ mức 3 nhận.<br>b) Lưu cặp số dư (số 0, số 1) modulo 2. Đọc mỗi bit chỉ đảo thành phần tương ứng. Bắt đầu (0,0), nhận tại (0,1).',
    subset: 'DFA bắt đầu ở {s₀}. Với tập U và bit a, lấy hợp các δ(s,a) với s ∈ U. Tập nhận gồm mọi U chứa s₀ hoặc s₄. Có 8 tập tới được, trong đó 5 tập nhận.',
    reduce: 'Bỏ s₅ vì không có đường tới đích. Bỏ s₃ vì mỗi nhánh nhận qua s₁ → s₃ → s₄ đều có nhánh qua s₂ đọc cùng 10. Đặt D = 0*(0 ∪ 1)0*. Khi đó L = 0* ∪ D ∪ D10*(0 ∪ 1)0*.',
    minimal: 'a) Một cạnh 0, cần 2 trạng thái vì λ bị loại.<br>b) Dùng đường 00 và cạnh tắt 1, cần 3 trạng thái.<br>c) Dùng đường 11 và lặp 1 tại đích, cần 3 trạng thái. Ở b và c nếu đường nhận độ dài 2 lặp trạng thái thì bỏ vòng sẽ nhận 0 hoặc λ ở b, 1 hoặc λ ở c, vô lý.',
    kleene: 'F = {s₀,s₁,s₃}. Từ s₀, đọc 1 sang s₁ rồi lặp 1. Đọc 0 sang s₂ rồi đọc 1 tới s₃. Các chuyển còn thiếu đều tới bẫy s₄. Máy nhận đúng 1* ∪ 01.',
    split: 'Các cách tách theo thứ tự đề là 1·0·11, λ·10·11, 1·01·1, 1·01·1, 10·11, không có, λ·1011, 1·01·1. Chỉ biểu thức thứ sáu loại 1011 vì (00)* buộc số bit 0 chẵn.',
    regex: 'a) (λ ∪ 0 ∪ 1)².<br>b) 001*0.<br>c) (0 ∪ 100)*, do mỗi 1 phải đi cùng 00.<br>d) (0 ∪ 10)*(00 ∪ 100), tách đuôi 00 hoặc 100.<br>e) 0*(10*10*)*, ghép các bit 1 thành từng cặp.',
    construct: 'a) Đọc 0 rồi lặp 1 ở đích.<br>b) Đọc 0 hoặc 1 rồi lặp 1 ở đích.<br>c) Sau 00 cho phép dừng, hoặc theo nhánh 1⁺, hoặc đọc đúng 10. Máy bên phải nhận λ, 0 và mọi xâu dài ít nhất hai kết thúc bằng 1. Biểu thức là λ ∪ 0 ∪ (0 ∪ 1)(0 ∪ 1)*1.',
    grammar: 'Đặt s₀, s₁ ứng với S, A và s₂ là đích mới. F = {s₀,s₂} vì S → λ. Từ s₀ đọc 0 tới s₂, đọc 1 tới s₁. Từ s₁ đọc 0 tới s₁, đọc 1 tới cả s₁ và s₂. Các chuyển khác rỗng.',
    machine: 'Đặt s₀, s₁, s₂ tương ứng với S, A, B. Mỗi cạnh X đi tới Y nhãn a cho X → aY. Nếu đích nhận, thêm X → a. Vì s₀ nhận nên thêm S → λ.<br>G = (V,T,S,P), V = {S,A,B,0,1}, T = {0,1}. Tập P gồm<br>S → 0A | 1B | 1 | λ<br>A → 0A | 1B | 1<br>B → 0A | 1B | 1.',
    reverse: 'Đặt G = (V,T,S,P), T = {0,1}. Đặt S,A,B,C lần lượt ứng với s₀,s₁,s₂,s₃ nếu có. V gồm T và các biến của máy tương ứng. Với mỗi cạnh ghi luật đi tiếp và thêm luật dừng nếu đích nhận.<br>a) S → 1A | 1 | 0C, A → 1A | 1 | 0C, B → 0B | 1B | 0 | 1, C → 0C | 1B | 1.<br>b) S → λ | 0A | 0 | 1B, A → 0B | 1A | 1, B → 0B | 1A | 1.',
    restore: 'Với 11, máy dừng tại s₁ khi gặp B, để lại 01. Tổng quát s₀ chỉ xử lý bit 1. Máy đổi tạm bit này thành 0, tìm hai số 0 phía sau. Nếu thiếu, dừng và giữ dấu tạm. Nếu đủ, đổi số 0 thứ hai thành 1, phục hồi dấu tạm thành 1 và lặp ở ô kế tiếp. Mỗi vòng thành công tăng vị trí bắt đầu một ô, nên máy dừng.',
    zero: 's₀ bỏ qua các bit 1. Khi gặp 0 đầu tiên, máy ghi 1 rồi vào s₁ dừng. Nếu gặp B trước thì dừng và giữ nguyên xâu.',
    endzero: 's₁ biểu thị vừa đọc 0, s₀ biểu thị chưa đọc hoặc vừa đọc 1. Khi gặp B chỉ s₁ chuyển tới s₂ nhận. Xâu rỗng dừng tại s₀ nên bị loại.',
    second: 's₁ kiểm tra bit thứ hai. Chỉ khi đọc 1 mới tới s₃ nhận. Xâu ngắn hơn hai hoặc có bit thứ hai bằng 0 đi tới s₂, không nhận.',
    match: 'Mỗi vòng thay 0 đầu và 1 cuối của phần chưa ghép bằng M. Khi quay về, máy kiểm tra thứ tự các khối. Chỉ nhận ở s₆ sau khi ghép hết và đã có ít nhất một cặp. Mỗi vòng thành công giảm hai ký tự chưa ghép nên máy dừng.',
    sum: 'Nếu số đầu bằng 0, xóa 1 và dấu *. Nếu không, xóa hai dấu 1 đầu và thay * bằng 1. Cả hai trường hợp còn m+n+1 dấu 1 liền nhau, biểu diễn m+n.'
  };
  function grammarTable(title, graph, transitions, finals) {
    const names = 'SABC', label = i => 's' + '₀₁₂₃'[i];
    const box = node('div','work-look','<b>'+title+'</b><p>Chọn ô đích để tìm mũi tên trên hình và đọc luật tương ứng.</p>');
    const picture = node('div','work-picture');
    const shadow = picture.attachShadow({mode:'open'});
    shadow.append(node('style','', 'svg{width:100%;height:auto;display:block} .dim{opacity:.22} .focus path{stroke:#ffda75;stroke-width:3} .focus polygon{fill:#ffda75;stroke:#ffda75} .focus text{font-weight:bold;font-size:17px}'));
    shadow.append(document.getElementById('edges-'+graph).content.cloneNode(true));
    const edges = [...shadow.querySelectorAll('.edge')];
    const grid = table(['Nguồn','Đọc 0','Đọc 1','Nhận?'], transitions.map(([u,v],i) =>
      [label(i)+' · '+names[i],label(u),label(v),finals.includes(i)?'Có':'Không']));
    const note = node('div','work-note');
    note.setAttribute('aria-live','polite');
    const rows = [...grid.querySelectorAll('tbody tr')];
    function pick(i,bit) {
      const j = transitions[i][bit], from = names[i], to = names[j];
      edges.forEach(edge => {
        const id = edge.querySelector('title').textContent;
        const hit = id === 'q'+i+'->q'+j;
        edge.classList.toggle('focus',hit);
        edge.classList.toggle('dim',!hit && !id.startsWith('start'));
      });
      rows.forEach((row,k) => row.querySelectorAll('button').forEach((b,c) =>
        b.setAttribute('aria-pressed',String(i===k && c===bit))));
      note.innerHTML = '<b>'+label(i)+' đọc '+bit+' đến '+label(j)+'</b><br>Hàng '+label(i)+' cho vế trái '+from+
        '. Cột '+bit+' cho ký hiệu '+bit+'. Ô '+label(j)+' cho biến '+to+'. Viết <b>'+from+' → '+bit+to+'</b>. '+
        (finals.includes(j) ? 'Đích có vòng kép nên cũng có thể dừng tại đây. Thêm <b>'+from+' → '+bit+'</b>.'
        : 'Đích không nhận. Phải sinh tiếp nên không thêm '+from+' → '+bit+'.');
    }
    rows.forEach((row,i) => transitions[i].forEach((dest,bit) => {
      const b = node('button','',label(dest));
      b.type='button';
      b.setAttribute('aria-label',label(i)+' đọc '+bit+' tới '+label(dest));
      b.onclick=()=>pick(i,bit);
      row.cells[bit+1].replaceChildren(b);
    }));
    box.append(picture,grid,note);
    pick(0,1);
    return box;
  }

  function dijkstra(quiz) {
    const header = ['Chốt','b','c','d','e','z'];
    const rows = quiz ? [
      ['a','2,a','5,a','∞','∞','∞'],
      ['b','2,a','4,b','9,b','∞','∞'],
      ['c','2,a','4,b','7,c','10,c','∞'],
      ['d','2,a','4,b','7,c','8,d','12,d'],
      ['e','2,a','4,b','7,c','8,d','10,e'],
      ['z','2,a','4,b','7,c','8,d','10,e']
    ] : [
      ['a','4,a','2,a','∞','∞','∞','So b = 4 và c = 2. Chọn c vì 2 nhỏ nhất trong các nhãn chưa chốt.'],
      ['c','3,c','2,a','10,c','12,c','∞','Nhìn cột b ở hàng a. Đường trực tiếp dài 4, qua c dài 2 + 1 = 3. Ghi 3,c để nhớ đi qua c.'],
      ['b','3,c','2,a','8,b','12,c','∞','So cột d của hai hàng c và b. Qua b được 3 + 5 = 8 < 10 nên đổi cả độ dài và đỉnh trước.'],
      ['d','3,c','2,a','8,b','10,d','14,d','Qua d cập nhật e thành 8 + 2 = 10 và z thành 8 + 6 = 14. Chưa chốt z vì e nhỏ hơn.'],
      ['e','3,c','2,a','8,b','10,d','13,e','Ở cột z, so 14 với 10 + 3 = 13. Nhãn mới của z là 13,e.'],
      ['z','3,c','2,a','8,b','10,d','13,e','Đọc chữ sau dấu phẩy từ z ngược về e, d, b, c, a. Đảo thứ tự để có a → c → b → d → e → z.']
    ];
    return quiz ? table(header,rows) : compare('Mỗi nhãn ghi độ dài và đỉnh trước',header,rows);
  }

  function subsets() {
    const delta = [[[0,2],[1]],[[3],[4]],[[],[4]],[[3],[]],[[3],[3]]];
    const setName = a => a.length ? '{'+a.map(i=>'s'+'₀₁₂₃₄'[i]).join(',')+'}' : '∅';
    const queue = [[0]], seen = new Set(['0']), rows = [];
    for (const from of queue) {
      const row = [setName(from)];
      for (const bit of [0,1]) {
        const to = [...new Set(from.flatMap(i => delta[i][bit]))].sort();
        if (!seen.has(to.join())) {
          queue.push(to);
          seen.add(to.join());
        }
        row.push(setName(to));
      }
      rows.push([...row,from.includes(0)||from.includes(4)?'Có':'Không']);
    }
    const box = node('div','');
    box.append(table(['NFA','0','1'],delta.map(([a,b],i)=>['s'+'₀₁₂₃₄'[i],setName(a),setName(b)])),
      table(['DFA','0','1','Nhận?'],rows));
    return box;
  }

  function tapePaper(kind,input) {
    const frames = tapeTrace(kind,input);
    const name = i => 's'+'₀₁₂₃₄₅₆'[i];
    return table(['Bước','Trạng thái','Băng · [ô đọc]','Ghi, đi'],frames.map(({head,state,cells,rule},i)=>{
      const word = Array.from({length: Math.max(input.length+1,head+1)},(_,j)=>{
        const x = cells[j] ?? 'B';
        return head===j ? '['+x+']' : x;
      }).join('');
      return [i,name(state),word,rule ? rule[3]+', '+rule[4] : 'Dừng'];
    }));
  }

  function rulesPaper(kind) {
    const row = turingRules[kind].map(([s,x,t,y,d]) =>
      '(s'+'₀₁₂₃₄₅₆'[s]+', '+x+', s'+'₀₁₂₃₄₅₆'[t]+', '+y+', '+d+')');
    return node('div','work-rules',row.map(r=>'<span>'+r+'</span>').join(''));
  }

  const drawings = new Set('nand vote adder kmap people graphs colour polish traversal mst derive postfix english suffix delay branch triple pin count dfa zeros odd parity subset reduce minimal kleene construct grammar'.split(' '));
  function slidePaper(key,guide) {
    const paper = node('div','work-paper');
    if (key === 'truth') paper.append(table(examples.truth[1],[2,0,1,3].map(i=>examples.truth[2][i].slice(0,-1))));
    if (key === 'subset') paper.append(subsets());
    if (key === 'restore') paper.append(tapePaper('restore','11'));
    if (['zero','endzero','second','match','sum'].includes(key)) paper.append(rulesPaper(key==='endzero'?'suffix':key));
    paper.append(node('p','',papers[key]));
    if (drawings.has(key)) {
      for (const link of guide.querySelectorAll('figure a[href*="hinh/"]')) {
        if (key==='construct' && link.href.endsWith('t14-24-2.svg')) continue;
        const fig = node('figure','solution-diagram');
        const caption = link.parentElement.querySelector('figcaption');
        if (caption) fig.append(caption.cloneNode(true));
        fig.append(link.cloneNode(true));
        paper.append(fig);
      }
    }
    return paper;
  }
  // Khóa theo mã trên phiếu bài tập để thứ tự câu hỏi không ảnh hưởng lời giải.
  const homework = {
    '01 · 2a–c':'Phép kéo theo chỉ sai khi tiền đề đúng và kết luận sai. Trường hợp (a) sai, (b) và (c) có tiền đề sai nên đúng. Có 2 mệnh đề đúng.',
    '01 · 4':'Hai chiều lần lượt là p → q và q → p. Hội của chúng tương đương p ↔ q.',
    '01 · 6':'Kéo theo sai khi p ⊕ q = 1 và p ∧ q = 0. Điều này xảy ra đúng với (0,1) và (1,0), nên có 2 dòng sai.',
    '01 · 15':'Cùng một người phải thỏa cả hai điều kiện. Trên miền mọi người, công thức là ∃x (L(x) ∧ P(x)).',
    '01 · 16':'Với x nguyên, hoặc x ≤ 0 hoặc x ≥ 1. Trong mỗi trường hợp x và x−1 cùng không dương hoặc cùng không âm. Do đó x(x−1) ≥ 0, không có phản ví dụ nguyên.',
    '02 · 5':'Cộng hai đẳng thức được m + 2n + p = 2a + 2b. Suy ra m + p = 2(a + b − n) chẵn vì a + b − n nguyên.',
    '02 · 7':'Vì (2k)² ≡ 0 và (2k+1)² ≡ 1 (mod 4), số chính phương n chỉ dư 0 hoặc 1. Khi ấy n+2 dư 2 hoặc 3 nên không thể là số chính phương.',
    '02 · 9':'Phủ định (x ≥ 1 hoặc y ≥ 1) được x < 1 và y < 1. Cộng lại được x+y < 2, trái giả thiết.',
    '02 · 14':'Vì c³ < 1000 nên c ≤ 9. Từ 1 ≤ a ≤ b < c suy ra b ≤ 8. Mỗi b cho b cách chọn a. Có 1 + … + 8 = 36 cặp cần xét.',
    '03 · 2d':'x ⊕ ¬x = x·x + ¬x·¬x = x + ¬x = 1.',
    '03 · 11':'Từ 0000, mỗi lần đổi một bit làm đảo tính chẵn lẻ của số bit 1 và đảo trạng thái đèn. Vậy F = a ⊕ b ⊕ c ⊕ d.',
    '03 · 12':'Chỉ phải mượn khi x = 0 và y = 1. Bit mượn là ¬x ∧ y.',
    '03 · 14 · luyện ghép':'1111 và 1110 chỉ khác ở z. Vì wxyz ∨ wxy¬z = wxy(z ∨ ¬z) = wxy nên mẫu ghép là 111−.',
    '03 · 22 và 37':'Đặt t = 0. Với từng x, in x nếu x > t rồi gán t ← t + x. Trước mỗi lần so sánh, t bằng tổng các phần tử trước x. Mỗi phần tử cần thời gian hằng, tổng thời gian Θ(n).',
    '03 · 38a':'321 = 256 + 64 + 1 = 2⁸ + 2⁶ + 2⁰ = (101000001)₂.',
    '03 · 21':'Với i < j, aⱼ − aᵢ là tổng các hiệu kề không âm từ i tới j−1. Do đó khoảng cách nhỏ nhất đạt được ở một trong n−1 cặp kề.',
    '03 · 24':'Khi chèn phần tử thứ i, cả i−1 phần tử trước đều lớn hơn nó. Tổng số so sánh là 1 + 2 + … + (n−1) = n(n−1)/2.',
    '03 · 27':'Giả sử x⁴ ≤ Cx³ với mọi x ≥ x₀. Chọn x > max(0,C,x₀). Chia hai vế cho x³ được x ≤ C, mâu thuẫn. Vậy x⁴ không thuộc O(x³).',
    '03 · 35a':'3x² + x + 1 = (3x + 1)x + 1. Tại x = 2, lần lượt thu được 3, 3·2 + 1 = 7, 7·2 + 1 = 15.',
    '03 · 36f':'2ⁿ·10⁻¹¹ ≤ 86400 ⇔ 2ⁿ ≤ 8,64·10¹⁵. Vì 2⁵² ≤ 8,64·10¹⁵ < 2⁵³ nên n lớn nhất là 52.',
    '04 · 1':'Chia liên tiếp cho 8 được các số dư 1, 7, 0, 0, 3. Đọc ngược lại được 12345₁₀ = 30071₈.',
    '04 · 3':'7007 = 7·1001 = 7²·11·13. Số mũ của 7 là 2.',
    '04 · 7':'Hai xâu 01100101 và 11010110 có lần lượt 4 và 5 bit 1. Với kiểm tra chẵn, chỉ 11010110 bị báo lỗi.',
    '04 · 9a':'Ảnh của các vị trí 1, 2, 3, 4 lần lượt là 3, 1, 4, 2. Đặt P vào ô 3, I vào ô 1, R vào ô 4, A vào ô 2 được IAPR.',
    '04 · 10':'Dùng d = 937 theo đề. Modulo 2537, ta có 981⁹³⁷ ≡ 704 và 461⁹³⁷ ≡ 1115. Viết đủ bốn chữ số mỗi khối được 0704 1115. Theo A = 00, tách 07, 04, 11, 15 được HELP.',
    '05 · 2':'Theo giả thiết quy nạp tổng đến k bằng (k+1)! − 1. Cộng số hạng (k+1)·(k+1)! được (k+2)(k+1)! − 1 = (k+2)! − 1.',
    '05 · 7':'f(k+1) − f(k) = (k+1)³ − k³ + 2 = 3k² + 3k + 3 = 3(k²+k+1).',
    '05 · 9':'Nếu n lẻ thì n = 2⁰n. Nếu n chẵn dương thì 1 ≤ n/2 < n. Áp dụng giả thiết quy nạp mạnh cho n/2 = 2ᵏm với m lẻ, được n = 2ᵏ⁺¹m.',
    '05 · 15':'Chọn phép x ↦ 2x. Từ 1 = 2⁰, sau k lần được 2ᵏ, nên sinh đúng tập lũy thừa của 2 với số mũ không âm.',
    '05 · 18':'Các phép cộng giữ hai tọa độ nguyên không âm. Ngược lại, từ (0,0) cộng (1,0) m lần và (0,1) n lần được (m,n). Vậy tập sinh gồm mọi cặp số nguyên không âm.',
    '05 · 10':'Sau k lần chia, số xấp là 1+k vì mỗi lần tăng đúng một xấp. Khi mỗi xấp có một tem thì 1+k = n, suy ra k = n−1.',
    '06 · 2':'Có ⌊999/7⌋ − ⌊99/7⌋ = 142 − 14 = 128 bội của 7 có ba chữ số.',
    '06 · 3':'Cố định đầu 101 còn 5 bit tự do, cố định cuối 11 còn 6 bit. Giao có dạng 101___11. Theo bù trừ, có 2⁵ + 2⁶ − 2³ = 88 xâu.',
    '06 · 8':'Có 36ᵏ mật khẩu độ dài k, trong đó 26ᵏ mật khẩu toàn chữ. Số có ít nhất một chữ số là 36ᵏ − 26ᵏ.',
    '06 · 12':'Nếu có người quen cả 9 người còn lại thì mọi người khác đều quen người ấy. Hai giá trị 0 và 9 không thể cùng xuất hiện.',
    '06 · 18':'Chia 5 người còn lại thành hai nhóm quen và không quen An. Theo Dirichlet, một nhóm có ít nhất ⌈5/2⌉ = 3 người. Cách chia 3 và 2 cho thấy cận này đạt được.',
    '06 · 19':'Có n+1 tổng S₀,…,Sₙ nhưng chỉ n lớp dư modulo n. Theo Dirichlet tồn tại i < j sao cho Sᵢ ≡ Sⱼ (mod n). Do đó tổng đoạn từ i+1 đến j chia hết cho n.',
    '07 · 2b':'Các tổ hợp là 123, 124, 125, 134, 135, 145, 234, 235, 245, 345. Tổng cộng C(5,3) = 10.',
    '07 · 5b':'Có C(10,5) = 252 xâu có số bit 0 và 1 bằng nhau. Đổi 0 ↔ 1 ghép cặp hai trường hợp còn lại, nên có (2¹⁰ − 252)/2 = 386 xâu.',
    '07 · 8':'Để được xy⁶ cần chọn một lần 3x và ba lần −y². Hệ số bằng C(4,1)·3·(−1)³ = −12.',
    '07 · 10c':'Mọi số mũ của x đều có dạng 2k với k nguyên. Vì 2k = 3 vô nghiệm nguyên nên hệ số cần tìm bằng 0.',
    '08 · P1 · 9a':'Loại các chuỗi không chứa U được 4⁴ − 3⁴ = 175 chuỗi.',
    '08 · P1 · 12':'Đếm theo vị trí bắt đầu đầu tiên của 00000. Vị trí 1 cho 2⁵ cách, mỗi vị trí 2 đến 6 buộc bit ngay trước là 1 nên cho 2⁴ cách. Đổi vai 0 và 1, trừ hai xâu có cả hai khối. Kết quả là 2(2⁵ + 5·2⁴) − 2 = 222.',
    '08 · P2 · 1':'Xét hai dãy Sᵢ và Sᵢ + 14. Có 60 số trong đoạn 1 đến 59. Mỗi dãy tăng nghiêm ngặt nên hai số bằng nhau thuộc hai dãy khác nhau. Sⱼ = Sᵢ + 14 cho đoạn từ i+1 đến j có 14 trận.',
    '08 · P2 · 13':'Nếu một máy in thiếu 20 kết nối thì nhóm 20 máy tính đó chỉ dùng được 19 máy in. Cần ít nhất 20·81 = 1620 cáp. Nối 80 máy tính với mọi máy in và 20 máy còn lại mỗi máy với một máy in riêng. Ưu tiên các máy có một kết nối rồi phân chỗ trống cho các máy còn lại, nên đạt cận.',
    '08 · P3 · 4e':'Hai khối dùng chung B nên bắt buộc ghép thành CABED. Hoán vị khối này với F, G, H cho 4! = 24 cách.',
    '08 · P3 · 5':'Có 7 khe giữa 8 nam và 2 khe ngoài. Chọn 5 khe phân biệt được C(9,5) = 126 cách.',
    '08 · P3 · 8':'Ghép mỗi 0 với 1 ngay sau nó. Có 5 khối 01 và 9 bit 1 lẻ. Chọn vị trí cho 5 khối trong 14 vật được C(14,5) = 2002 xâu.',
    '08 · P4 · 4':'Chọn k người nhóm thứ nhất và r−k người nhóm thứ hai. Hai lựa chọn độc lập nên số cách bằng C(m,k)C(n,r−k).',
    '08 · P5 · 3':'Mỗi cách phân phối ứng với 12 sao và 5 vạch. Chọn 5 vị trí đặt vạch được C(17,5) = 6188 cách.',
    '09 · 2':'Cardinals thua Tigers và Blue Jays, thắng Orioles. Theo chiều thắng → thua, có hai cung đi vào Cardinals nên bậc vào bằng 2.',
    '09 · 12b':'Trên ba đỉnh, các trường hợp 0, 1, 2, 3 cạnh lần lượt cho ba đỉnh cô lập, một cạnh và đỉnh cô lập, đường đi dài 2, tam giác. Mỗi trường hợp là một lớp đẳng cấu, có 4 lớp.',
    '09 · 15 · trường hợp cụ thể':'Xóa ít hơn 3 đỉnh thì cả hai phía còn đỉnh, đồ thị vẫn liên thông. Xóa hết phía có 3 đỉnh thì 5 đỉnh còn lại cô lập. Vậy κ(K₃,₅) = 3.',
    '09 · 16':'Tô màu theo tính chẵn lẻ của độ sâu trong mỗi cây khung. Nếu hai đỉnh cùng màu kề nhau, đường trên cây giữa chúng có độ dài chẵn, ghép cạnh ấy tạo chu trình lẻ, mâu thuẫn.',
    '09 · 18a':'Kₙ liên thông và mọi đỉnh đều bậc n−1. Theo định lý Euler, có chu trình Euler ⇔ n−1 chẵn ⇔ n lẻ.',
    '10 · 3':'Qua b được d(a,d) = 7 và d(a,e) = 4. Qua c không giảm. Qua d được d(a,z) = 9 và d(e,z) = 3. Qua e được min(9,4+3) = 7, theo đường a–b–e–d–z.',
    '10 · 5':'Đồ thị đơn phân đôi không có chu trình độ dài 3. Với ít nhất 3 đỉnh và liên thông, mỗi biên mặt dài ít nhất 4. Mỗi cạnh được đếm hai lần, nên 4f ≤ 2e.',
    '10 · 7':'Tam giác abg buộc dùng ít nhất 3 màu. Tô xen kẽ 2 màu trên vành chẵn, tô màu thứ ba cho g. Vậy χ = 3.',
    '11 · Duyệt cây 1':'Từ a, chọn b trước g. Tại b, bỏ a đã thăm, chọn c trước g. Ba đỉnh đầu của DFS là a,b,c.',
    '11 · Duyệt cây 2 · hình 13':'BFS từ a cho các lớp đầu {a}, {b,c}, {d}, {e,f}. Từ e thêm h, từ f thêm g. Lớp 4 gồm {g,h}, có 2 đỉnh.',
    '11 · Cây khung 1 · hình 2':'Sau ab, tập đỉnh đã chọn là {a,b}. Cạnh cd không cắt biên này. Cạnh nhẹ nhất nối ra ngoài là ae, trọng số 2.',
    '11 · Cây khung 2 · hình 2':'Theo Kruskal, lấy ab, cd, ae, ed. Mỗi cạnh nối hai thành phần khác nhau. Đã có 4 cạnh trên 5 đỉnh liên thông. Tổng trọng số là 1+1+2+2 = 6.',
    '12 · 1, 2 và 9':'Chủ ngữ “the hare” là cụm danh từ. “runs” là nội động từ nên vị ngữ kết thúc tại đó. Cụm danh từ còn lại không được sinh bởi luật nào của vị ngữ này.',
    '12 · 5b':'Chọn S → 0A, A → 11A | λ. Sau k lần lặp, S ⇒ 0A ⇒* 0(11)ᵏA ⇒ 0(11)ᵏ. Mọi dẫn xuất kết thúc đều có dạng này.',
    '12 · 8b':'Đổi tên để hai tập biến rời nhau, giữ các luật cũ và thêm biến đầu mới S với S → AB. Khi đó S ⇒ AB ⇒* uv với u ∈ L₁, v ∈ L₂. Mọi cặp u,v đều sinh được độc lập, nên L = L₁L₂.',
    '13 · 3':'Ba bit cuối có dạng 0x1 với x ∈ {0,1}. Hai khả năng là 001 và 011.',
    '13 · 4a':'AB = {uv | u ∈ A, v ∈ B} = {000,001,1100,1101}.',
    '13 · 5':'11101 = 111 · 0 · 1. Chọn một lần khối 111 và một lần khối 0, nên xâu thuộc ngôn ngữ đã cho.',
    '13 · 9':'Cả 01* và 00*1 đều bắt đầu bằng 0. Vì thế từ s₀ đọc 0, NFA chuyển tới tập gồm cả hai trạng thái đầu của phần còn lại.',
    '14 · 1c':'Trong 001*, dấu * chỉ tác động lên 1. Lặp 1 đúng 0 lần cho 00, nên 00 ∈ 01 ∪ 001*.',
    '14 · 2d':'Tách đuôi 00. Phần trước không có 11 nên mỗi 1 đi cùng 0 tiếp theo, ngoại trừ 1 ở cuối phần này. Biểu thức là (0 ∪ 10)*(λ ∪ 1)00.',
    '14 · 3c':'Sau 00, bit 1 có thể thuộc 1* hoặc là đầu của 10. Phải giữ cả hai nhánh để nhận được 001 và 0010.',
    '14 · 4a':'S ⇒ 0A ⇒ 00 hoặc S ⇒ 1B ⇒ 10. Không còn luật khác, nên L(G) = {00,10}.',
    '14 · 4b':'S sinh trực tiếp λ và 0. Nhánh S ⇒ 1A ⇒ 10B cho B ⇒* 1ⁿ với n ≥ 1. Do đó F = {s₀,s<sub>F</sub>} và L(G) = {λ,0} ∪ {101ⁿ | n ≥ 1}.',
    '14 · 4c':'Từ S chỉ có S ⇒ 0 hoặc S ⇒ 1B ⇒ 11. Biến A không tới được, nên L(G) = {0,11}.',
    '14 · 5':'s₀ nhận nên thêm S → λ. Đọc 0 tới s₁ nhận nên thêm S → 0A và S → 0. Đọc 1 tới s₂ không nhận nên chỉ thêm S → 1B. Vậy S → λ | 0A | 0 | 1B.',
    '15 · 2a':'(s₀,1,s₁,0,R) đổi bit đầu thành 0. (s₁,1,s₁,1,R) giữ bit sau. Không có luật cho (s₁,B), máy dừng với 01.',
    '15 · 3':'Khi gặp 0 đầu tiên, ghi 1 rồi đi phải vào trạng thái dừng s₁. Bộ năm là (s₀,0,s₁,1,R).',
    '15 · 4':'Dùng s₀ khi chưa gặp 1, s₁ khi đã gặp 1. Ở s₀ giữ bit 1 đầu rồi sang s₁. Ở s₁ đổi mọi 1 thành 0. Chỉ cần nhớ đã gặp 1 hay chưa.',
    '15 · 5':'Sau mỗi bit, s₁ tương ứng với bit cuối là 0. Chỉ khi s₁ đọc B mới chuyển vào trạng thái nhận bằng (s₁,B,s₂,B,R).',
    '15 · 6':'Khởi đầu với 0 bit 1 ở s₀. Đọc 1 làm đổi tính chẵn lẻ nên chuyển s₀ ↔ s₁. Đọc 0 giữ nguyên trạng thái. Hết xâu chỉ nhận từ s₀.',
    '15 · 7':'Băng 111 biểu diễn n = 3−1 = 2. Khi đó max(2−3,0) = 0. Biểu diễn của 0 có 0+1 = 1 dấu 1.'
  };
  function questionPaper(q, format = String) {
    const body = node('div','work-paper');
    const written = homework[q.source?.slice(2)];
    if (q.diagram?.file === 'q10-1-1.svg') {
      body.append(node('p','','Khởi tạo d(a) = 0, các đỉnh còn lại có nhãn ∞. Mỗi ô ghi khoảng cách và đỉnh trước. Chốt đỉnh chưa xét có nhãn nhỏ nhất rồi cập nhật các đỉnh kề.'),
        dijkstra(true),node('p','','Lần theo đỉnh trước từ z về a rồi đảo thứ tự, được a → b → c → d → e → z. Độ dài bằng 2 + 2 + 3 + 1 + 2 = 10.'));
    } else if (written) {
      if (q.source === 'HW15 · 2a') body.append(tapePaper(...q.tape));
      body.append(node('p','',written));
    } else if (q.tape) {
      body.append(tapePaper(...q.tape),node('p','',format(q.steps.at(-1))));
    } else {
      for (const step of q.steps) {
        if (step.includes('class="trr-calc"')) {
          body.append(node('div','',step));
        } else body.append(node('p','',format(step)));
      }
    }
    return body;
  }

  function modes(host, guide, paper, examFirst = false) {
    const controls = node('div','work-modes');
    controls.setAttribute('role','group');
    controls.setAttribute('aria-label','Cách trình bày lời giải');
    const learn = node('button','','Cách suy luận');
    const exam = node('button','','Bài làm khi thi');
    learn.type = exam.type = 'button';
    function select(showExam) {
      guide.hidden = showExam;
      paper.hidden = !showExam;
      exam.setAttribute('aria-pressed',String(showExam));
      learn.setAttribute('aria-pressed',String(!showExam));
    }
    exam.onclick = () => select(true);
    learn.onclick = () => select(false);
    if (examFirst) controls.append(exam,learn);
    else controls.append(learn,exam);
    host.append(controls,guide,paper);
    select(examFirst);
  }

  function showQuestion(host,q,format) {
    const guide = node('div','work-guide','<p>'+format(q.principle)+'</p><ol>'+
      q.steps.map(s=>'<li>'+format(s)+'</li>').join('')+'</ol>');
    if (q.diagram) {
      const link = node('a','solution-diagram');
      link.href='hinh/'+q.diagram.file;
      link.target='_blank';
      link.rel='noopener';
      const img = new Image();
      img.alt=q.diagram.alt;
      img.src=link.href;
      link.append(img);
      guide.append(link);
    }
    extendPractice(guide,q);
    if (q.machine) guide.append(machineDemo(q.machine));
    modes(host,guide,questionPaper(q,format),true);
  }

  function extendPractice(guide,q) {
    if (q.tape) guide.append(turingExample(...q.tape));
    if (q.source==='HW14 · 5') guide.prepend(grammarTable('Chỉ xét hàng S để trả lời câu hỏi','t14-24-2',[[1,2],[2,1],[2,1]],[0,1]));
    if (q.source==='HW10 · 3') guide.append(compare('Floyd · Cố định hai đầu a và z', ['Qua','Nhãn cũ','Ứng viên','Nhãn mới'],[
      ['d','∞','7 + 2','9','Dùng khoảng cách a đến d đã cập nhật qua b. Đồng thời e đến z qua d giảm từ 4 xuống 1 + 2 = 3.'],
      ['e','9','4 + 3','7','Lấy a đến e bằng 4 ở giai đoạn trước và e đến z bằng 3 vừa tính. Vì 7 < 9 nên thay nhãn.']
    ]));
    if (q.source==='HW01 · 6') guide.append(compare('So hai cột trước khi kéo theo',['p,q','XOR','AND','Kết quả'],[
      ['00','0','0','1','Tiền đề bằng 0 nên phép kéo theo đúng.'],
      ['01','1','0','0','Hai bit khác nhau nhưng không cùng bằng 1. Đây là trường hợp 1 → 0.'],
      ['10','1','0','0','Đổi thứ tự hai bit không làm đổi XOR hay AND.'],
      ['11','0','1','1','Hai bit giống nhau nên XOR bằng 0. Phép kéo theo đúng.']
    ]));
  }

  function prepare(details) {
    const guide = node('div','work-guide');
    const summary = details.querySelector(':scope > summary');
    for (const child of [...details.childNodes]) if (child !== summary) guide.append(child);
    return guide;
  }

  function install(root,week) {
    const slides = root.querySelector('.slide-solutions');
    slides.id = 'loigiai';
    if (week===10) root.querySelector('[data-labels]').append(dijkstra(false));
    for (const panel of root.querySelectorAll('.panel[id]')) {
      const answer = window.TRRChapterPapers[panel.id];
      if (!answer) continue;
      const guide = prepare(panel);
      const paper = node('div','work-paper',answer);
      if (panel.id === 's-13-1') paper.prepend(table(['Vào','Trước','Sau','Ra'],[
        ['11','s₀','s₁',0],['11','s₁','s₁',1],['01','s₁','s₁',0],['10','s₁','s₁',0],['00','s₁','s₀',1]
      ]));
      if (panel.id === 's-13-4') paper.prepend(table(['Tập','0','1'],[
        ['A₀','A₁','A₀'],['A₁','A₁','A₂'],['A₂','A₁','A₀']
      ]));
      if (panel.id === 's-14-3') guide.append(grammarTable('Ý b · Từ đích nhận tới luật dừng','14-3-2',[[1,2],[1,2],[1,2]],[0,2]));
      if (panel.id === 's-15-1') paper.prepend(tapePaper('odd','11'));
      if (['s-15-2','s-15-3','s-15-4'].includes(panel.id)) {
        paper.prepend(rulesPaper(guide.querySelector('trr-tape').dataset.kind));
      }
      if (['sol-10-3','sol-11-2','sol-11-3','sol-11-4','s-13-1','s-13-2','s-13-4','s-14-2','s-14-3'].includes(panel.id)) {
        for (const figure of guide.querySelectorAll('figure')) {
          const copy = figure.cloneNode(true);
          copy.querySelector('p')?.remove();
          paper.append(copy);
        }
      }
      modes(panel,guide,paper);
    }
    for (const details of slides.querySelectorAll('[data-work]')) {
      const key = details.dataset.work;
      const guide = prepare(details);
      if (examples[key]) guide.prepend(compare(...examples[key]));
      if (key==='machine') {
        guide.prepend(grammarTable('Từ cạnh có nhãn đến luật sinh','14-3-2',[[1,2],[1,2],[1,2]],[0,2]),
          node('div','trr-explain','<b>So sánh hai hàng s₀ và s₁.</b> Cả hai đều đi tới s₁ khi đọc 0 và s₂ khi đọc 1. Vì vậy giữ nguyên các vế phải 0A, 1B, 1 và đổi vế trái từ S thành A. Chỉ S có thêm λ vì máy nhận ngay ở vị trí xuất phát. Nếu thêm A → 0 sẽ sinh được S ⇒ 0A ⇒ 00, nhưng 00 dừng ở s₁ nên bị loại.'));
      }
      if (key==='reverse') guide.prepend(
        grammarTable('Máy trái · So các đích s₁ và s₃','t14-24-1',[[3,1],[3,1],[2,2],[3,2]],[1,2]),
        grammarTable('Máy phải · Kiểm tra thêm xâu rỗng','t14-24-2',[[1,2],[2,1],[2,1]],[0,1]));
      if (key==='subset') guide.querySelector('ol').after(subsets());
      if (week===15 && key!=='restore') {
        const kind = guide.querySelector('trr-tape').dataset.kind;
        guide.querySelector('ol').after(rulesPaper(kind));
      }
      modes(details,guide,slidePaper(key,guide));
    }
  }
  function practice(details,q) {
    const guide = prepare(details);
    extendPractice(guide,q);
    const paper = questionPaper(q);
    if (q.lesson.part) {
      const fig = node('figure','solution-diagram');
      fig.append(guide.querySelector('a'));
      details.append(fig);
    }
    modes(details,guide,paper);
  }
  return { install, practice, showQuestion };
})();
