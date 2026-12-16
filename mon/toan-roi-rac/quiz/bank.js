/* Ngân hàng câu hỏi Quiz Toán Rời Rạc (Tuần 1–15)
 * Mỗi câu gồm: week, exercise, question, choices|answer|textAnswer, hint, principle, lesson, steps.
 */
window.TRR_QUIZ = (() => {
  const bank = [];
  function add(week, exercise, question, answer, hint, principle, ref, ...steps) {
    const isChoice = Array.isArray(answer);
    const isText = !isChoice && answer && typeof answer === 'object' && 'text' in answer;
    const lesson = Array.isArray(ref)
      ? (ref.length === 3
        ? { id: String(ref[0]), heading: ref[1], label: ref[2] }
        : { id: String(week), heading: ref[0], label: ref[1] })
      : null;
    bank.push({
      week,
      exercise,
      question,
      choices: isChoice ? answer : null,
      answer: isChoice ? answer[0] : (isText ? null : Number(answer)),
      textAnswer: isText ? answer : null,
      hint,
      principle,
      lesson,
      steps,
    });
  }

// Ngân hàng câu hỏi Quiz Toán Rời Rạc — Tuần 1 đến Tuần 5 (47 câu: 25 trắc nghiệm, 22 điền đáp án)
// Bám sát BTTT (hw01..05), Slide (tuan01..05) và các mục bài học thật trong toan-roi-rac.html.

// --- Tuần 1: Logic mệnh đề, Tương đương logic, Vị từ & Lượng từ (9 câu: 6 trắc nghiệm, 3 điền đáp án) ---

  add(1, 1,
    String.raw`Cho các mệnh đề cơ sở: $p$ ("Gấu xám từng được nhìn thấy ở khu vực này"), $q$ ("Đi bộ trên đường mòn là an toàn") và $r$ ("Các loại quả mọng đã chín dọc đường mòn"). Biểu thức logic nào diễn đạt đúng câu: "Nếu các loại quả mọng đã chín dọc đường mòn, thì đi bộ trên đường mòn là an toàn khi và chỉ khi gấu xám chưa từng được nhìn thấy ở khu vực này"?`,
    [
      String.raw`$r \rightarrow (q \leftrightarrow \neg p)$`,
      String.raw`$(r \rightarrow q) \leftrightarrow \neg p$`,
      String.raw`$r \land (q \leftrightarrow \neg p)$`,
      String.raw`$(q \leftrightarrow \neg p) \rightarrow r$`
    ],
    String.raw`Trong cấu trúc "Nếu $A$ thì ($B$ khi và chỉ khi $C$)", mệnh đề điều kiện $A$ nằm ở vế nào của phép kéo theo?`,
    String.raw`Cụm "nếu $A$ thì $B$" dịch thành $A \rightarrow B$; mệnh đề kết luận gồm điều kiện hai phía $q \leftrightarrow \neg p$ phải đặt trong ngoặc.`,
    ['1. Tương Đương Logic', 'Phần 1 · 1. Tương đương logic & Biểu diễn mệnh đề'],
    String.raw`Mệnh đề giả thiết là $r$ ("quả mọng đã chín dọc đường mòn").`,
    String.raw`Mệnh đề kết luận "đi bộ an toàn khi và chỉ khi gấu xám chưa từng được nhìn thấy" dịch thành $q \leftrightarrow \neg p$.`,
    String.raw`Ghép hai vế qua phép kéo theo ta được biểu thức đúng là $r \rightarrow (q \leftrightarrow \neg p)$.`);

  add(1, 5,
    String.raw`Xét mệnh đề kéo theo $p \rightarrow q$: "Nếu hôm nay có tuyết rơi ($p$), tôi sẽ đi trượt tuyết vào ngày mai ($q$)." Khẳng định nào sau đây là ĐÚNG về mệnh đề phản đảo (contrapositive) và tính tương đương logic của nó?`,
    [
      String.raw`Phản đảo là $\neg q \rightarrow \neg p$ ("Nếu ngày mai tôi không đi trượt tuyết thì hôm nay không có tuyết rơi") và tương đương logic với $p \rightarrow q$`,
      String.raw`Phản đảo là $q \rightarrow p$ ("Nếu ngày mai tôi đi trượt tuyết thì hôm nay có tuyết rơi") và tương đương logic với $p \rightarrow q$`,
      String.raw`Phản đảo là $\neg p \rightarrow \neg q$ ("Nếu hôm nay không có tuyết rơi thì ngày mai tôi không đi trượt tuyết") và tương đương logic với $p \rightarrow q$`,
      String.raw`Phản đảo là $\neg q \rightarrow \neg p$ nhưng chỉ tương đương logic với mệnh đề đảo $q \rightarrow p$`
    ],
    String.raw`Trong ba biến thể đảo ($q \rightarrow p$), phản đề ($\neg p \rightarrow \neg q$) và phản đảo ($\neg q \rightarrow \neg p$), biến thể nào có bảng chân trị trùng khớp hoàn toàn với $p \rightarrow q$?`,
    String.raw`Mệnh đề kéo theo $p \rightarrow q$ luôn tương đương logic với phản đảo $\neg q \rightarrow \neg p$, còn mệnh đề đảo $q \rightarrow p$ chỉ tương đương với phản đề $\neg p \rightarrow \neg q$.`,
    ['Công thức Trọng tâm 1 (Bài 1)', 'Phần 1 · Công thức trọng tâm 1: Luật kéo theo & phản đảo'],
    String.raw`Phản đảo của $p \rightarrow q$ thu được bằng cách vừa đảo chỗ hai vế vừa phủ định cả hai vế: $\neg q \rightarrow \neg p$.`,
    String.raw`Áp dụng luật phá kéo theo và phủ định kép: $\neg q \rightarrow \neg p \equiv \neg(\neg q) \lor \neg p \equiv q \lor \neg p \equiv \neg p \lor q \equiv p \rightarrow q$.`,
    String.raw`Mệnh đề đảo $q \rightarrow p$ và phản đề $\neg p \rightarrow \neg q$ không tương đương với $p \rightarrow q$ (sai khác khi $p = F, q = T$ hoặc $p = T, q = F$).`);

  add(1, 3,
    String.raw`Xét mệnh đề phức $A = (p \lor q) \rightarrow (p \oplus q)$, trong đó $\oplus$ là phép tuyển loại trừ (XOR). Liệt kê giá trị chân lý ($T$ hoặc $F$) của $A$ theo đúng thứ tự 4 hàng của $(p, q)$ là $(T,T), (T,F), (F,T), (F,F)$ thành một chuỗi 4 ký tự liền nhau (ví dụ: TTFF).`,
    { text: 'FTTT', accept: ['FTTT', 'F T T T', 'F,T,T,T'] },
    String.raw`Phép kéo theo $(p \lor q) \rightarrow (p \oplus q)$ chỉ nhận giá trị $F$ duy nhất ở dòng nào trong bảng chân trị?`,
    String.raw`Phép tuyển loại trừ $p \oplus q$ chỉ đúng khi $p$ và $q$ khác chân trị; phép kéo theo chỉ sai khi vế trái đúng ($T$) còn vế phải sai ($F$).`,
    ['1. Tương Đương Logic', 'Phần 1 · 1. Bảng chân trị & Phân loại mệnh đề'],
    String.raw`Với $(p, q) = (T, T)$: $p \lor q = T$ và $p \oplus q = F$, nên $T \rightarrow F = F$.`,
    String.raw`Với $(T, F)$ và $(F, T)$: $p \lor q = T$ và $p \oplus q = T$, nên cả hai dòng đều cho $T \rightarrow T = T$.`,
    String.raw`Với $(F, F)$: $p \lor q = F$ và $p \oplus q = F$, nên $F \rightarrow F = T$. Ghép 4 dòng theo thứ tự ta được chuỗi FTTT.`);

  add(1, 3,
    String.raw`Xét mệnh đề phức $B = (p \leftrightarrow q) \oplus (\neg p \leftrightarrow q)$ (với $\oplus$ là phép tuyển loại trừ XOR). Dựa vào bảng chân trị hoặc biến đổi tương đương, $B$ thuộc loại mệnh đề nào?`,
    [
      String.raw`Hằng đúng (Tautology) — luôn nhận giá trị $T$ ở cả 4 dòng của bảng chân trị`,
      String.raw`Mâu thuẫn (Contradiction) — luôn nhận giá trị $F$ vì hai vế đối nhau`,
      String.raw`Khả dĩ (Contingency) — đúng khi $p$ và $q$ cùng chân trị, sai khi ngược nhau`,
      String.raw`Khả dĩ (Contingency) — chỉ đúng ở đúng 1 trong 4 dòng của bảng chân trị`
    ],
    String.raw`Mối quan hệ chân trị giữa hai mệnh đề $p \leftrightarrow q$ và $\neg p \leftrightarrow q$ là gì ở mọi dòng của bảng chân trị?`,
    String.raw`Hai mệnh đề $p \leftrightarrow q$ và $\neg p \leftrightarrow q$ luôn trái ngược chân trị nhau, mà phép tuyển loại trừ $X \oplus \neg X$ luôn là hằng đúng.`,
    ['1. Tương Đương Logic', 'Phần 1 · 1. Hằng đúng, Mâu thuẫn & Khả dĩ'],
    String.raw`Nhận xét rằng $\neg p \leftrightarrow q \equiv \neg(p \leftrightarrow q)$ (khi $p, q$ cùng chân trị thì $p \leftrightarrow q = T$ còn $\neg p \leftrightarrow q = F$, và ngược lại).`,
    String.raw`Đặt $X = (p \leftrightarrow q)$, ta có $B \equiv X \oplus \neg X$.`,
    String.raw`Vì $X$ và $\neg X$ luôn khác chân trị ở cả 4 dòng nên $B$ luôn nhận giá trị $T$ — đây là mệnh đề hằng đúng (Tautology).`);

  add(1, 8,
    String.raw`Sử dụng các luật tương đương logic (phá kéo theo, De Morgan, luật hấp thụ) không dùng bảng chân trị, biểu thức $\neg(p \rightarrow q) \lor \big(p \land (p \lor q)\big)$ rút gọn về mệnh đề đơn giản nhất nào?`,
    [
      String.raw`$p$`,
      String.raw`$q$`,
      String.raw`$p \lor q$`,
      String.raw`$\neg p \lor q$`
    ],
    String.raw`Phủ định của $p \rightarrow q$ bằng gì theo luật phá kéo theo kết hợp De Morgan, và $p \land (p \lor q)$ rút gọn thành gì theo luật hấp thụ?`,
    String.raw`Phá kéo theo $\neg(p \rightarrow q) \equiv p \land \neg q$ kết hợp hai lần luật hấp thụ $p \land (p \lor q) \equiv p$ và $p \lor (p \land r) \equiv p$ giúp khử hoàn toàn biến $q$.`,
    ['Bài tập mẫu (Bài 1 & 2)', 'Phần 1 · Chứng minh tương đương bằng luật biến đổi'],
    String.raw`Biến đổi vế thứ nhất: $\neg(p \rightarrow q) \equiv \neg(\neg p \lor q) \equiv p \land \neg q$ (phá kéo theo và De Morgan).`,
    String.raw`Rút gọn vế thứ hai bằng luật hấp thụ: $p \land (p \lor q) \equiv p$.`,
    String.raw`Thay lại vào biểu thức ban đầu và áp dụng luật hấp thụ lần nữa: $(p \land \neg q) \lor p \equiv p \lor (p \land \neg q) \equiv p$.`);

  add(1, 10,
    String.raw`Xét hai mệnh đề $E_1 = (p \rightarrow q) \rightarrow r$ và $E_2 = p \rightarrow (q \rightarrow r)$ trên 3 biến $p, q, r$ (gồm 8 tổ hợp chân trị). Có bao nhiêu bộ giá trị $(p, q, r) \in \{T, F\}^3$ làm cho $E_1$ và $E_2$ nhận giá trị chân lý KHÁC nhau?`,
    2,
    String.raw`Khi $r = T$ thì cả $E_1$ và $E_2$ đều nhận giá trị nào; chỉ cần xét những tổ hợp nào có $r = F$?`,
    String.raw`Phép kéo theo không có tính kết hợp: $E_1$ sai khi $(p \rightarrow q)$ đúng và $r$ sai, còn $E_2$ chỉ sai duy nhất khi $p = T, q = T, r = F$.`,
    ['Công thức Trọng tâm 1 (Bài 1)', 'Phần 1 · Công thức trọng tâm 1: Luật kéo theo & kiểm tra tương đương'],
    String.raw`Khi $r = T$: mọi phép kéo theo có kết luận $T$ đều đúng, nên $E_1 = E_2 = T$ ở cả 4 tổ hợp có $r = T$.`,
    String.raw`Khi $r = F$: $E_2 \equiv \neg p \lor \neg q \lor r$ chỉ nhận $F$ tại duy nhất $(T, T, F)$ và nhận $T$ tại 3 tổ hợp còn lại.`,
    String.raw`Trong khi đó với $r = F$, $E_1$ nhận $F$ tại 3 tổ hợp làm $p \rightarrow q = T$ là $(T, T, F)$, $(F, T, F)$ và $(F, F, F)$.`,
    String.raw`So sánh hai cột, $E_1$ và $E_2$ khác nhau tại đúng 2 bộ giá trị là $(F, T, F)$ và $(F, F, F)$ (chứng tỏ $E_1 \not\equiv E_2$).`);

  add(1, 7,
    String.raw`Xét công thức ở dạng chuẩn hội (CNF) gồm 3 mệnh đề tuyển trên 3 biến $p, q, r$: $F = (p \lor q \lor r) \land (\neg p \lor q) \land (\neg q \lor r)$. Có bao nhiêu bộ chân trị $(p, q, r) \in \{T, F\}^3$ thỏa mãn $F$ (làm cho $F$ nhận giá trị $T$)?`,
    3,
    String.raw`Hai mệnh đề tuyển $(\neg p \lor q)$ và $(\neg q \lor r)$ có thể viết lại dưới dạng chuỗi kéo theo nào?`,
    String.raw`Một công thức CNF khả thỏa mãn khi tồn tại tổ hợp chân trị làm đồng thời tất cả các mệnh đề tuyển đều đúng; đổi $(\neg u \lor v)$ về $u \rightarrow v$ giúp lọc nghiệm rất nhanh.`,
    ['1. Tương Đương Logic', 'Phần 1 · 1. Tương đương logic & Khả thỏa mãn mệnh đề'],
    String.raw`Viết lại hai mệnh đề sau thành phép kéo theo: $\neg p \lor q \equiv p \rightarrow q$ và $\neg q \lor r \equiv q \rightarrow r$.`,
    String.raw`Để đồng thời $p \rightarrow q$ và $q \rightarrow r$ đều đúng, chân trị phải không giảm theo thứ tự $(p, q, r)$, cho 4 bộ: $(F,F,F)$, $(F,F,T)$, $(F,T,T)$ và $(T,T,T)$.`,
    String.raw`Kết hợp điều kiện đầu $(p \lor q \lor r) = T$ loại bỏ bộ $(F,F,F)$, nên còn đúng 3 bộ thỏa mãn $F$: $(F,F,T)$, $(F,T,T)$ và $(T,T,T)$.`);

  add(1, 11,
    String.raw`Trên miền xác định là tập tất cả con người, đặt $S(x)$: "$x$ là sinh viên UET" và $P(x)$: "$x$ biết lập trình C++". Cặp biểu thức nào diễn đạt đúng lần lượt hai phát biểu: (1) "Mọi sinh viên UET đều biết lập trình C++" và (2) "Có một sinh viên UET không biết lập trình C++"?`,
    [
      String.raw`(1) $\forall x\,(S(x) \rightarrow P(x))$ và (2) $\exists x\,(S(x) \land \neg P(x))$`,
      String.raw`(1) $\forall x\,(S(x) \land P(x))$ và (2) $\exists x\,(S(x) \rightarrow \neg P(x))$`,
      String.raw`(1) $\forall x\,(S(x) \rightarrow P(x))$ và (2) $\exists x\,(S(x) \rightarrow \neg P(x))$`,
      String.raw`(1) $\forall x\,(S(x) \land P(x))$ và (2) $\exists x\,(S(x) \land \neg P(x))$`
    ],
    String.raw`Khi thu hẹp miền bằng một vị từ điều kiện $S(x)$, lượng từ $\forall$ đi cặp với kết nối logic nào còn lượng từ $\exists$ đi cặp với kết nối nào?`,
    String.raw`Trong logic vị từ, lượng từ với mọi ($\forall$) giới hạn miền bằng phép kéo theo ($\rightarrow$), còn lượng từ tồn tại ($\exists$) kết hợp thuộc tính bằng phép hội ($\land$).`,
    ['2. Vị Từ', 'Phần 1 · 2. Vị từ & Quy tắc dịch lượng từ'],
    String.raw`Câu (1) nói rằng với mọi người $x$, nếu $x$ là sinh viên UET thì $x$ biết C++, tức $\forall x\,(S(x) \rightarrow P(x))$ (nếu dùng $\land$ sẽ khẳng định sai rằng mọi người trên thế giới đều là sinh viên UET).`,
    String.raw`Câu (2) nói rằng tồn tại ít nhất một người $x$ đồng thời vừa là sinh viên UET vừa không biết C++, tức $\exists x\,(S(x) \land \neg P(x))$ (nếu dùng $\rightarrow$ thì chỉ cần tồn tại 1 người ngoài UET là câu đã đúng một cách rỗng).`);

  add(1, 13,
    String.raw`Trên miền xác định là tập số thực $\mathbb{R}$, tìm biểu thức tương đương với phủ định của mệnh đề $\forall x\,(x \gt 0 \lor x \lt 0)$ sau khi đẩy dấu phủ định vào sát bên trong cùng:`,
    [
      String.raw`$\exists x\,(x \le 0 \land x \ge 0)$ (tức $\exists x\,(x = 0)$)`,
      String.raw`$\exists x\,(x \le 0 \lor x \ge 0)$`,
      String.raw`$\forall x\,(x \le 0 \land x \ge 0)$`,
      String.raw`$\exists x\,(x \lt 0 \land x \gt 0)$`
    ],
    String.raw`Khi đẩy dấu $\neg$ đi qua lượng từ $\forall$ và đi qua phép tuyển $\lor$, cả lượng từ lẫn phép nối biến đổi thế nào theo luật De Morgan?`,
    String.raw`Theo luật De Morgan cho lượng từ và mệnh đề, $\neg\forall x\,A(x) \equiv \exists x\,\neg A(x)$ và $\neg(u \lor v) \equiv \neg u \land \neg v$; đồng thời phủ định của $x \gt 0$ là $x \le 0$ (phải có dấu bằng).`,
    ['Công thức Trọng tâm 2 (Bài 2)', 'Phần 1 · Công thức trọng tâm 2: Luật phủ định De Morgan cho lượng từ'],
    String.raw`Đẩy dấu $\neg$ qua lượng từ với mọi: $\neg\big(\forall x\,(x \gt 0 \lor x \lt 0)\big) \equiv \exists x\,\neg(x \gt 0 \lor x \lt 0)$.`,
    String.raw`Áp dụng luật De Morgan đổi $\lor$ thành $\land$: $\exists x\,\big(\neg(x \gt 0) \land \neg(x \lt 0)\big)$.`,
    String.raw`Phủ định từng bất đẳng thức ngặt thu được $\exists x\,(x \le 0 \land x \ge 0)$, tương đương với $\exists x\,(x = 0)$.`);

// --- Tuần 2: Lượng từ lồng nhau, Quy tắc suy luận, Ngụy biện & Chứng minh (9 câu: 6 trắc nghiệm, 3 điền đáp án) ---

  add(2, 17,
    String.raw`Cho vị từ $L(x, y)$: "sinh viên $x$ thích môn học $y$" (với $x$ chạy trên tập sinh viên, $y$ chạy trên tập môn học). Cặp biểu thức nào diễn đạt đúng lần lượt hai câu: (1) "Mọi sinh viên đều thích ít nhất một môn học" và (2) "Có một môn học mà tất cả sinh viên đều thích"?`,
    [
      String.raw`(1) $\forall x\,\exists y\,L(x, y)$ và (2) $\exists y\,\forall x\,L(x, y)$`,
      String.raw`(1) $\exists y\,\forall x\,L(x, y)$ và (2) $\forall x\,\exists y\,L(x, y)$`,
      String.raw`(1) $\forall x\,\forall y\,L(x, y)$ và (2) $\exists x\,\exists y\,L(x, y)$`,
      String.raw`(1) $\exists x\,\forall y\,L(x, y)$ và (2) $\forall y\,\exists x\,L(x, y)$`
    ],
    String.raw`Trong hai câu trên, câu nào cho phép mỗi sinh viên $x$ chọn một môn $y$ riêng phụ thuộc vào $x$, còn câu nào đòi hỏi một môn $y$ cố định chung cho mọi $x$?`,
    String.raw`Thứ tự giữa hai lượng từ khác loại $\forall$ và $\exists$ làm thay đổi hoàn toàn nghĩa: biến đứng sau được phép phụ thuộc vào biến đứng trước.`,
    ['1. Lượng Từ Lồng Nhau', 'Phần 2 · 1. Lượng từ lồng nhau & Tầm quan trọng của thứ tự'],
    String.raw`Câu (1) cho mỗi sinh viên $x$ tùy chọn một môn $y$ riêng mà $x$ thích, nên $\forall x$ đứng ngoài và $\exists y$ đứng trong: $\forall x\,\exists y\,L(x, y)$.`,
    String.raw`Câu (2) khẳng định tồn tại một môn $y$ cố định trước sao cho mọi sinh viên $x$ đều thích môn đó, nên $\exists y$ đứng ngoài và $\forall x$ đứng trong: $\exists y\,\forall x\,L(x, y)$.`,
    String.raw`Lưu ý rằng (2) mạnh hơn (1) nhiều và tuyệt đối không được đổi chỗ $\forall x\,\exists y$ với $\exists y\,\forall x$.`);

  add(2, 18,
    String.raw`Trên tập số nguyên $\mathbb{Z}$, xét 4 mệnh đề lượng từ lồng nhau sau: (1) $\forall x \exists y (x+y=0)$; (2) $\exists y \forall x (x+y=0)$; (3) $\exists x \forall y (xy=0)$; (4) $\forall x \exists y (xy=1)$. Có bao nhiêu mệnh đề trong 4 mệnh đề trên nhận giá trị ĐÚNG ($T$)?`,
    2,
    String.raw`Với mỗi mệnh đề dạng $\exists u\,\forall v$, có tồn tại một số nguyên $u$ cố định nào làm biểu thức đúng với mọi $v \in \mathbb{Z}$ không?`,
    String.raw`Đọc lượng từ lồng nhau từ trái sang phải như vòng lặp lồng nhau và kiểm tra kỹ trường hợp đặc biệt như $0$ hoặc tính nguyên trên miền $\mathbb{Z}$.`,
    ['1. Lượng Từ Lồng Nhau', 'Phần 2 · 1. Đánh giá chân trị lượng từ lồng nhau'],
    String.raw`Mệnh đề (1) ĐÚNG: với mỗi $x \in \mathbb{Z}$, chọn $y = -x \in \mathbb{Z}$ thì $x + y = 0$.`,
    String.raw`Mệnh đề (2) SAI: không có số nguyên $y$ cố định nào thỏa $x + y = 0$ với mọi $x \in \mathbb{Z}$.`,
    String.raw`Mệnh đề (3) ĐÚNG: chọn $x = 0 \in \mathbb{Z}$, khi đó $0 \cdot y = 0$ đúng với mọi $y \in \mathbb{Z}$.`,
    String.raw`Mệnh đề (4) SAI: với $x = 0$ (hoặc $x = 2$), không tồn tại số nguyên $y$ nào để $x \cdot y = 1$. Vậy có đúng 2 mệnh đề đúng là (1) và (3).`);

  add(2, 18,
    String.raw`Tìm phủ định của biểu thức lượng từ lồng nhau $\forall x\,\exists y\,\big(P(x, y) \rightarrow Q(x, y)\big)$ sao cho không còn dấu phủ định nào đứng trước lượng từ hoặc dấu ngoặc lớn:`,
    [
      String.raw`$\exists x\,\forall y\,\big(P(x, y) \land \neg Q(x, y)\big)$`,
      String.raw`$\exists x\,\forall y\,\big(\neg P(x, y) \rightarrow \neg Q(x, y)\big)$`,
      String.raw`$\exists x\,\forall y\,\big(\neg P(x, y) \lor Q(x, y)\big)$`,
      String.raw`$\forall x\,\exists y\,\big(P(x, y) \land \neg Q(x, y)\big)$`
    ],
    String.raw`Sau khi lật lần lượt từng lượng từ từ trái sang phải, phủ định của phép kéo theo $P(x, y) \rightarrow Q(x, y)$ bằng biểu thức nào?`,
    String.raw`Đẩy dấu $\neg$ qua chuỗi lượng từ thì lật $\forall \leftrightarrow \exists$ từng bước, rồi dùng đẳng thức $\neg(P \rightarrow Q) \equiv P \land \neg Q$.`,
    ['Công thức Trọng tâm 1 (Bài 3)', 'Phần 2 · Công thức trọng tâm 1: Phủ định lượng từ lồng nhau'],
    String.raw`Đẩy dấu phủ định qua lần lượt hai lượng từ: $\neg\big(\forall x\,\exists y\,(P \rightarrow Q)\big) \equiv \exists x\,\forall y\,\neg\big(P(x, y) \rightarrow Q(x, y)\big)$.`,
    String.raw`Áp dụng luật phủ định phép kéo theo $\neg(A \rightarrow B) \equiv \neg(\neg A \lor B) \equiv A \land \neg B$.`,
    String.raw`Kết quả cuối cùng là $\exists x\,\forall y\,\big(P(x, y) \land \neg Q(x, y)\big)$.`);

  add(2, 1,
    String.raw`Xét lập luận: "Nếu có tuyết rơi hôm nay ($p$) thì trường đại học sẽ đóng cửa ($q$). Hôm nay trường đại học không đóng cửa ($\neg q$). Vì vậy, hôm nay không có tuyết rơi ($\neg p$)." Lập luận hợp thức này sử dụng quy tắc suy luận nào?`,
    [
      String.raw`Modus Tollens (phản đảo): từ $p \rightarrow q$ và $\neg q$ suy ra $\neg p$`,
      String.raw`Modus Ponens (luật tách rời): từ $p \rightarrow q$ và $p$ suy ra $q$`,
      String.raw`Tam đoạn luận tuyển (Disjunctive Syllogism): từ $p \lor q$ và $\neg p$ suy ra $q$`,
      String.raw`Tam đoạn luận giả thuyết (Hypothetical Syllogism): từ $p \rightarrow q$ và $q \rightarrow r$ suy ra $p \rightarrow r$`
    ],
    String.raw`Giả thiết thứ hai đang phủ định vế kết luận $q$ hay khẳng định vế giả thiết $p$ của phép kéo theo $p \rightarrow q$?`,
    String.raw`Quy tắc Modus Tollens dựa trên hằng đúng $[\neg q \land (p \rightarrow q)] \rightarrow \neg p$, tức áp dụng Modus Ponens lên mệnh đề phản đảo $\neg q \rightarrow \neg p$.`,
    ['2. Các Quy Tắc Suy Luận', 'Phần 2 · 2. Các quy tắc suy luận hợp thức'],
    String.raw`Mô hình hóa hai giả thiết: (1) $p \rightarrow q$ và (2) $\neg q$, dẫn tới kết luận $\therefore \neg p$.`,
    String.raw`Đây chính là sơ đồ chuẩn của quy tắc Modus Tollens (không phải Modus Ponens vốn dùng $p$ để suy ra $q$).`);

  add(2, 3,
    String.raw`Theo quy tắc Phân giải (Resolution), từ hai giả thiết dạng tuyển $(p \lor q)$ và $(\neg p \lor r)$ ta triệt tiêu cặp đối ngẫu $p, \neg p$ để suy ra mệnh đề nào? Áp dụng với hai câu: "Trời không mưa hoặc tôi đi xe buýt" ($\neg m \lor b$) và "Trời mưa hoặc tôi đi bộ" ($m \lor w$), ta suy ra điều gì?`,
    [
      String.raw`Kết luận tổng quát $q \lor r$; áp dụng suy ra $b \lor w$ ("Tôi đi xe buýt hoặc tôi đi bộ")`,
      String.raw`Kết luận tổng quát $q \land r$; áp dụng suy ra $b \land w$ ("Tôi vừa đi xe buýt vừa đi bộ")`,
      String.raw`Kết luận tổng quát $q \rightarrow r$; áp dụng suy ra $b \rightarrow w$ ("Nếu đi xe buýt thì tôi đi bộ")`,
      String.raw`Kết luận tổng quát $\neg q \lor \neg r$; áp dụng suy ra $\neg b \lor \neg w$ ("Không đi xe buýt hoặc không đi bộ")`
    ],
    String.raw`Khi xét hai khả năng $p = T$ và $p = F$, điều gì buộc phải đúng giữa hai mệnh đề còn lại $q$ và $r$?`,
    String.raw`Quy tắc Phân giải dựa trên hằng đúng $[(p \lor q) \land (\neg p \lor r)] \rightarrow (q \lor r)$ và là nền tảng của chứng minh tự động trong trí tuệ nhân tạo.`,
    ['2. Các Quy Tắc Suy Luận', 'Phần 2 · 2. Quy tắc Phân giải (Resolution)'],
    String.raw`Nếu $p = F$ thì từ $p \lor q$ buộc phải có $q = T$; nếu $p = T$ thì $\neg p = F$ nên từ $\neg p \lor r$ buộc phải có $r = T$.`,
    String.raw`Do đó trong mọi trường hợp ít nhất một trong hai mệnh đề $q$ hoặc $r$ phải đúng, tức là $q \lor r$.`,
    String.raw`Áp dụng với cặp đối ngẫu $m$ và $\neg m$ từ $(\neg m \lor b)$ và $(m \lor w)$, ta triệt tiêu $m$ để suy ra $b \lor w$ ("Tôi đi xe buýt hoặc tôi đi bộ").`);

  add(2, 4,
    String.raw`Xét hai lập luận sai lầm sau: (I) "Nếu một số chia hết cho 4 thì nó là số chẵn. Số $n$ là số chẵn, suy ra $n$ chia hết cho 4." và (II) "Nếu hôm nay mưa thì đường ướt. Hôm nay không mưa, suy ra đường không ướt." Tên gọi chính xác của hai ngụy biện (I) và (II) lần lượt là gì?`,
    [
      String.raw`(I) Ngụy biện khẳng định kết luận; (II) Ngụy biện phủ định giả thiết`,
      String.raw`(I) Ngụy biện phủ định giả thiết; (II) Ngụy biện khẳng định kết luận`,
      String.raw`(I) Hợp thức theo Modus Ponens; (II) Hợp thức theo Modus Tollens`,
      String.raw`(I) Ngụy biện khẳng định kết luận; (II) Hợp thức theo Modus Tollens`
    ],
    String.raw`Trong mỗi lập luận, tiền đề thứ hai đang khẳng định vế phải ($q$) hay phủ định vế trái ($\neg p$) của mệnh đề $p \rightarrow q$?`,
    String.raw`Cả hai dạng $[(p \rightarrow q) \land q] \rightarrow p$ (khẳng định kết luận) và $[(p \rightarrow q) \land \neg p] \rightarrow \neg q$ (phủ định giả thiết) đều KHÔNG phải hằng đúng vì sai khi $p = F, q = T$.`,
    ['2. Các Quy Tắc Suy Luận', 'Phần 2 · 2. Cảnh giác hai lỗi ngụy biện kinh điển'],
    String.raw`Lập luận (I) có dạng $p \rightarrow q$ và $q \implies p$: khẳng định kết luận $q$ (phản ví dụ: $n = 6$ chẵn nhưng không chia hết cho 4).`,
    String.raw`Lập luận (II) có dạng $p \rightarrow q$ và $\neg p \implies \neg q$: phủ định giả thiết $p$ (phản ví dụ: hôm nay không mưa nhưng đường vẫn ướt do xe rửa đường).`,
    String.raw`Cả hai đều là ngụy biện kinh điển thường gặp khi nhầm lẫn với Modus Ponens và Modus Tollens.`);

  add(2, 10,
    String.raw`Để chứng minh định lý "Với $n \in \mathbb{Z}$, nếu $n^3 + 5$ là số lẻ thì $n$ là số chẵn", bạn A bắt đầu: "Giả sử $n$ là số lẻ, đặt $n = 2k+1$, suy ra $n^3 + 5$ là số chẵn." Bạn B bắt đầu: "Giả sử $n^3 + 5$ là số lẻ VÀ $n$ là số lẻ, ta suy ra $n^3 + 5$ chẵn — mâu thuẫn với giả thiết." Cặp phương pháp mà A và B lần lượt sử dụng là gì?`,
    [
      String.raw`A dùng chứng minh phản đảo (gián tiếp); B dùng chứng minh phản chứng`,
      String.raw`A dùng chứng minh trực tiếp; B dùng chứng minh phản đảo (gián tiếp)`,
      String.raw`A dùng chứng minh phản chứng; B dùng chứng minh phản đảo (gián tiếp)`,
      String.raw`Cả A và B đều dùng chứng minh trực tiếp vì cùng đặt $n = 2k + 1$`
    ],
    String.raw`Điểm khác nhau cốt lõi giữa việc chỉ giả sử $\neg q$ để suy ra $\neg p$ và việc giả sử đồng thời $p \land \neg q$ để dẫn tới mâu thuẫn là gì?`,
    String.raw`Chứng minh phản đảo (gián tiếp) chứng minh trực tiếp $\neg q \rightarrow \neg p$; chứng minh phản chứng giả sử $p \land \neg q$ rồi chỉ ra điều vô lý (mâu thuẫn).`,
    ['2. Các Quy Tắc Suy Luận', 'Phần 2 · 2. Quy tắc suy luận & Các phương pháp chứng minh'],
    String.raw`Đặt $p$: "$n^3 + 5$ lẻ" và $q$: "$n$ chẵn". Bạn A chỉ giả sử $\neg q$ ("$n$ lẻ") rồi biến đổi suy ra $\neg p$ ("$n^3 + 5$ chẵn") — đây là chứng minh phản đảo (gián tiếp).`,
    String.raw`Bạn B giả sử mệnh đề cần chứng minh sai, tức giả sử đồng thời cả $p$ và $\neg q$ ("$n^3 + 5$ lẻ và $n$ lẻ"), rồi suy ra $n^3 + 5$ vừa lẻ vừa chẵn (mâu thuẫn) — đây là chứng minh phản chứng.`,
    String.raw`Cả hai đều hợp lệ và đặc biệt hiệu quả khi đi thẳng từ $n^3 + 5$ lẻ về $n$ chẵn bằng chứng minh trực tiếp rất khó.`);

  add(2, 11,
    String.raw`Xét hàm mệnh đề $P(n)$: "Nếu $n$ là số nguyên dương lớn hơn $1$ thì $n^2 \gt n$." Khi thay $n = 0$, ta thu được mệnh đề $P(0)$ có giả thiết "$0$ là số nguyên dương lớn hơn $1$" là Sai. Hỏi $P(0)$ nhận giá trị chân lý Đúng hay Sai? (Nhập T nếu Đúng hoặc F nếu Sai.)`,
    { text: 'T', accept: ['T', 'True', 'Đúng', 'Dung'] },
    String.raw`Trong chứng minh rỗng (vacuous proof), một mệnh đề kéo theo $p \rightarrow q$ có giá trị chân lý bằng gì khi giả thiết $p$ là Sai?`,
    String.raw`Nếu giả thiết $p$ sai thì mệnh đề kéo theo $p \rightarrow q$ luôn đúng bất kể $q$ đúng hay sai — kỹ thuật này gọi là chứng minh rỗng (vacuous proof).`,
    ['2. Các Quy Tắc Suy Luận', 'Phần 2 · 2. Các quy tắc suy luận & Chứng minh rỗng'],
    String.raw`Thay $n = 0$ vào $P(n)$: giả thiết $p$ là "$0$ là số nguyên dương lớn hơn $1$" nhận giá trị $F$; kết luận $q$ là "$0^2 \gt 0$" nhận giá trị $F$.`,
    String.raw`Theo bảng chân trị của phép kéo theo, $F \rightarrow F$ nhận giá trị Đúng ($T$).`,
    String.raw`Do đó $P(0)$ là mệnh đề Đúng (chứng minh rỗng).`);

  add(2, 13,
    String.raw`Xét phát biểu lượng từ: "Với mọi số nguyên tố lẻ $p$, số $p + 2$ cũng là số nguyên tố." Hãy tìm số nguyên tố lẻ $p$ NHỎ NHẤT đóng vai trò phản ví dụ bác bỏ phát biểu này.`,
    7,
    String.raw`Thử kiểm tra lần lượt các số nguyên tố lẻ $p = 3, 5, 7, \dots$ xem giá trị $p + 2$ đầu tiên nào là hợp số?`,
    String.raw`Để bác bỏ một khẳng định phổ quát $\forall x\,P(x)$, chỉ cần chỉ ra đúng một phần tử $c$ thuộc miền xác định sao cho $P(c)$ sai (phản ví dụ).`,
    ['2. Các Quy Tắc Suy Luận', 'Phần 2 · 2. Quy tắc suy luận & Phản ví dụ'],
    String.raw`Kiểm tra lần lượt các số nguyên tố lẻ: $p = 3 \Rightarrow p + 2 = 5$ (nguyên tố); $p = 5 \Rightarrow p + 2 = 7$ (nguyên tố).`,
    String.raw`Với $p = 7$ (là số nguyên tố lẻ): $p + 2 = 9 = 3 \times 3$, là hợp số (không phải số nguyên tố).`,
    String.raw`Vậy số nguyên tố lẻ nhỏ nhất làm phản ví dụ là $p = 7$.`);

// --- Tuần 3: Đại số Bool, Mạch logic, Thuật toán, Big-O & Euclid (10 câu: 5 trắc nghiệm, 5 điền đáp án) ---

  add(3, 1,
    String.raw`Một hàm Bool bậc $n$ là ánh xạ $F: B^n \to B$ với $B = \{0, 1\}$. Có tất cả bao nhiêu hàm Bool khác nhau bậc $n = 4$?`,
    65536,
    String.raw`Bảng chân trị của một hàm Bool $n$ biến có bao nhiêu hàng, và mỗi hàng có mấy cách chọn giá trị đầu ra trong $\{0, 1\}$?`,
    String.raw`Bảng chân trị của $n$ biến Bool có $2^n$ hàng độc lập; mỗi hàng chọn $0$ hoặc $1$ nên số hàm Bool bậc $n$ bằng $2^{2^n}$.`,
    ['Công thức Trọng tâm 1 (Bài 5)', 'Phần 3 · 1. Số hàm Bool & Các đẳng thức rút gọn'],
    String.raw`Với $n = 4$ biến Bool, tập đầu vào $B^4$ có $2^4 = 16$ bộ giá trị (16 hàng trong bảng chân trị).`,
    String.raw`Mỗi hàng có 2 lựa chọn độc lập cho đầu ra ($0$ hoặc $1$), nên tổng số hàm Bool bậc 4 là $2^{2^4} = 2^{16}$.`,
    String.raw`Tính giá trị: $2^{16} = 65536$.`);

  add(3, 7,
    String.raw`Tìm khai triển Tổng-các-Tích (TCT — tổng các tiểu hạng / minterm) của hàm Bool 3 biến $F(x, y, z) = (x + y)\bar{z}$:`,
    [
      String.raw`$xy\bar{z} + x\bar{y}\bar{z} + \bar{x}y\bar{z}$`,
      String.raw`$x\bar{z} + y\bar{z}$`,
      String.raw`$xy\bar{z} + x\bar{y}\bar{z} + \bar{x}y\bar{z} + \bar{x}\bar{y}\bar{z}$`,
      String.raw`$xyz + x\bar{y}z + \bar{x}yz$`
    ],
    String.raw`Mỗi tiểu hạng của hàm 3 biến phải chứa đủ cả 3 biến tử $x, y, z$; những bộ $(x, y, z)$ nào làm cho $(x + y)\bar{z} = 1$?`,
    String.raw`Khai triển TCT biểu diễn hàm Bool thành tổng các tiểu hạng (tích đủ cả $n$ biến tử) tương ứng đúng với các hàng có $F = 1$ trong bảng chân trị.`,
    ['1.1. Biến tử (Literal)', 'Phần 3 · 1.1. Biến tử, Tiểu hạng & Khai triển TCT'],
    String.raw`Để $(x + y)\bar{z} = 1$, bắt buộc $\bar{z} = 1$ (tức $z = 0$) và đồng thời $x + y = 1$ (ít nhất một trong $x, y$ bằng $1$).`,
    String.raw`Có đúng 3 bộ thỏa mãn: $(1,1,0) \mapsto xy\bar{z}$, $(1,0,0) \mapsto x\bar{y}\bar{z}$ và $(0,1,0) \mapsto \bar{x}y\bar{z}$.`,
    String.raw`Hoặc khai triển đại số: $(x+y)\bar{z} = x(y+\bar{y})\bar{z} + (x+\bar{x})y\bar{z} = xy\bar{z} + x\bar{y}\bar{z} + \bar{x}y\bar{z}$ (biểu thức $x\bar{z}+y\bar{z}$ chưa phải dạng TCT vì thiếu biến).`);

  add(3, 13,
    String.raw`Cho hàm Bool 3 biến có khai triển TCT gồm 5 tiểu hạng: $F(x, y, z) = xyz + xy\bar{z} + \bar{x}yz + \bar{x}y\bar{z} + x\bar{y}\bar{z}$. Sử dụng bảng Karnaugh (K-Map) hoặc các đẳng thức Bool để gom nhóm tối đa theo lũy thừa của 2, dạng rút gọn tối giản của $F$ là gì?`,
    [
      String.raw`$y + x\bar{z}$`,
      String.raw`$y + x\bar{y}\bar{z}$`,
      String.raw`$x + y\bar{z}$`,
      String.raw`$y + \bar{z}$`
    ],
    String.raw`Bốn tiểu hạng đầu đều chứa chung biến nào, và ô $x\bar{y}\bar{z}$ có thể ghép cặp với ô kề nào đã nằm trong khối 4 để khử thêm biến?`,
    String.raw`Trên bảng Karnaugh, các ô số $1$ được phép dùng lại trong nhiều khối kề nhau kích thước $2^k$ để đạt số biến tử ít nhất.`,
    ['Công thức Trọng tâm 1 (Bài 5)', 'Phần 3 · 1. Rút gọn biểu thức Bool & Mạch số'],
    String.raw`Bốn tiểu hạng đầu $(1,1,1), (1,1,0), (0,1,1), (0,1,0)$ hợp thành một khối 4 ô ($2 \times 2$) ứng với toàn bộ miền $y = 1$, rút gọn thành $y$.`,
    String.raw`Ô còn lại $x\bar{y}\bar{z}$ tại $(1,0,0)$ kề trực tiếp với ô $xy\bar{z}$ tại $(1,1,0)$; gom cặp 2 ô này cho $x(y + \bar{y})\bar{z} = x\bar{z}$ (tốt hơn giữ nguyên $x\bar{y}\bar{z}$).`,
    String.raw`Tổng hai khối phủ kín cả 5 tiểu hạng và không phủ ô $0$ nào, nên dạng tối giản là $F = y + x\bar{z}$.`);

  add(3, 12,
    String.raw`Xét mạch Bộ bán cộng (Half Adder) cộng hai bit đầu vào $x, y$ cho ra bit tổng $s$ và bit nhớ $c$, cùng khái niệm tính đầy đủ hàm (functional completeness) của tập toán tử Bool. Khẳng định nào sau đây là ĐÚNG?`,
    [
      String.raw`$s = x \oplus y,\ c = xy$; tập một phần tử $\{\text{NAND}\}$ là đầy đủ hàm nhưng $\{+, \cdot\}$ không đầy đủ hàm`,
      String.raw`$s = x + y,\ c = xy$; cả $\{\text{NAND}\}$ lẫn $\{+, \cdot\}$ đều là tập đầy đủ hàm`,
      String.raw`$s = x \oplus y,\ c = x + y$; tập $\{\text{NAND}\}$ không đầy đủ hàm vì thiếu cổng NOT`,
      String.raw`$s = xy,\ c = x \oplus y$; tập $\{+, \cdot\}$ là đầy đủ hàm vì biểu diễn được mọi tiểu hạng`
    ],
    String.raw`Khi $x = 1$ và $y = 1$ thì tổng nhị phân $1 + 1 = (10)_2$ có bit tổng $s$ và bit nhớ $c$ bằng bao nhiêu, và tập $\{+, \cdot\}$ có tạo ra được phép phủ định $\bar{x}$ không?`,
    String.raw`Bộ bán cộng dùng $s = x \oplus y$, $c = xy$; một tập toán tử đầy đủ hàm phải sinh được cả NOT và một trong hai phép AND/OR (NAND làm được vì $\bar{x} = x \mid x$).`,
    ['1.2. Các Ứng Dụng Thiết Kế Mạch', 'Phần 3 · 1.2. Thiết kế mạch số & Bộ bán cộng'],
    String.raw`Cộng 2 bit $x, y$: khi $x = y = 1$ thì tổng là $0$ nhớ $1$, khớp với $s = x \oplus y$ (cổng XOR) và $c = xy$ (cổng AND).`,
    String.raw`Với toán tử NAND ($x \mid y = \overline{xy}$): ta có $\bar{x} = x \mid x$ và $xy = (x \mid y) \mid (x \mid y)$, suy ra $\{\text{NAND}\}$ sinh được $\{\cdot, \bar{}\}$ nên đầy đủ hàm.`,
    String.raw`Ngược lại, tập $\{+, \cdot\}$ bảo toàn giá trị $1$ (nếu mọi biến bằng $1$ thì đầu ra luôn bằng $1$) nên không thể biểu diễn hàm $\bar{x}$, do đó không đầy đủ hàm.`);

  add(3, 17,
    String.raw`Chạy thuật toán Tìm kiếm nhị phân (theo mã giả Slide/Rosen: khởi tạo $i=1, j=n$; khi $i \lt j$, đặt $m = \lfloor(i+j)/2\rfloor$, nếu $x \gt a_m$ thì $i := m + 1$, ngược lại $j := m$) để tìm $x = 7$ trong dãy đã sắp xếp gồm 8 phần tử $\{1, 3, 4, 5, 6, 8, 9, 11\}$ (đánh chỉ số $1..8$). Vòng lặp while thực hiện đúng bao nhiêu lần trước khi dừng?`,
    3,
    String.raw`Sau mỗi lần tính $m = \lfloor(i+j)/2\rfloor$ và so sánh $x \gt a_m$, khoảng chỉ số $[i, j]$ bị thu hẹp đi một nửa như thế nào?`,
    String.raw`Tìm kiếm nhị phân loại bỏ một nửa khoảng tìm kiếm sau mỗi vòng lặp nên chỉ tốn $\Theta(\log n)$ bước (trái với tìm kiếm tuyến tính $\Theta(n)$).`,
    ['3.1. So sánh Tìm kiếm Tuyến tính', 'Phần 3 · 3.1. Tìm kiếm Tuyến tính vs. Nhị phân'],
    String.raw`Khởi tạo $i = 1, j = 8$. Lần 1: $m = \lfloor 9/2 \rfloor = 4$, $a_4 = 5$. Vì $7 \gt 5$ nên cập nhật $i = 5, j = 8$.`,
    String.raw`Lần 2: $m = \lfloor 13/2 \rfloor = 6$, $a_6 = 8$. Vì $7 \gt 8$ sai nên cập nhật $j = 6$ (khoảng còn $i = 5, j = 6$).`,
    String.raw`Lần 3: $m = \lfloor 11/2 \rfloor = 5$, $a_5 = 6$. Vì $7 \gt 6$ nên cập nhật $i = 6$. Lúc này $i = j = 6$, vòng lặp kết thúc (kiểm tra $a_6 = 8 \neq 7 \Rightarrow$ trả về $0$). Tổng cộng đúng 3 lần lặp.`);

  add(3, 23,
    String.raw`Xét thuật toán Sắp xếp nổi bọt (Bubble Sort chuẩn: ở lượt $i = 1, 2, \dots, n - 1$, chỉ so sánh các cặp liền kề $a_j$ và $a_{j+1}$ với $j$ chạy từ $1$ đến $n - i$) áp dụng cho một danh sách có $n = 10$ phần tử. Tổng số phép so sánh cặp phần tử liền kề qua cả 9 lượt bằng bao nhiêu?`,
    45,
    String.raw`Lượt thứ nhất thực hiện bao nhiêu phép so sánh, lượt thứ hai bao nhiêu, và tổng cấp số cộng $1 + 2 + \dots + (n-1)$ bằng công thức nào?`,
    String.raw`Sau mỗi lượt của Bubble Sort, phần tử lớn nhất còn lại được đưa về đúng vị trí cuối nên tổng số phép so sánh luôn là $\frac{n(n-1)}{2} = \Theta(n^2)$ (cùng bậc tồi nhất với Insertion Sort).`,
    ['3.2. Sắp xếp Nổi bọt', 'Phần 3 · 3.2. Sắp xếp Nổi bọt & Sắp xếp Chèn'],
    String.raw`Ở lượt thứ $i$ ($1 \le i \le 9$), thuật toán thực hiện đúng $10 - i$ phép so sánh cặp kề nhau.`,
    String.raw`Tổng số phép so sánh qua cả 9 lượt là $9 + 8 + 7 + \dots + 1 = \frac{10 \times 9}{2} = 45$.`);

  add(3, 25,
    String.raw`Với bộ mệnh giá tiền xu chỉ gồm $\{25, 10, 1\}$ xu (không có đồng $5$ xu, số lượng mỗi mệnh giá không giới hạn), khi đổi số tiền $n = 33$ xu, thuật toán tham lam (luôn chọn tối đa mệnh giá lớn nhất trước) dùng bao nhiêu đồng xu và lời giải tối ưu (dùng ít đồng xu nhất) dùng bao nhiêu đồng xu?`,
    [
      String.raw`Tham lam dùng $9$ đồng ($1 \times 25 + 8 \times 1$), còn tối ưu chỉ cần $6$ đồng ($3 \times 10 + 3 \times 1$)`,
      String.raw`Tham lam dùng $6$ đồng ($3 \times 10 + 3 \times 1$), trùng với lời giải tối ưu`,
      String.raw`Tham lam dùng $9$ đồng ($1 \times 25 + 8 \times 1$), và đây là số đồng xu ít nhất có thể`,
      String.raw`Tham lam dùng $8$ đồng ($1 \times 25 + 1 \times 10 - 2$), còn tối ưu cần $7$ đồng`
    ],
    String.raw`Sau khi thuật toán tham lam lấy 1 đồng 25 xu từ 33 xu thì còn dư bao nhiêu xu, và có cách đổi nào khác tránh đồng 25 xu không?`,
    String.raw`Thuật toán tham lam chọn tối ưu cục bộ ở từng bước nên không phải lúc nào cũng đạt tối ưu toàn cục — bài toán đổi tiền chỉ đảm bảo tối ưu với một số hệ mệnh giá chuẩn như $\{25, 10, 5, 1\}$.`,
    ['3.3. Thuật toán Tham lam', 'Phần 3 · 3.3. Thuật toán Tham lam — Bài toán đổi tiền'],
    String.raw`Theo thuật toán tham lam: lấy $1$ đồng $25$ xu, còn dư $33 - 25 = 8$ xu; không lấy được đồng $10$ xu nên phải lấy $8$ đồng $1$ xu $\Rightarrow$ tổng $1 + 8 = 9$ đồng.`,
    String.raw`Xét phương án không dùng đồng $25$ xu: lấy $3$ đồng $10$ xu ($30$ xu) và $3$ đồng $1$ xu $\Rightarrow$ tổng chỉ có $3 + 3 = 6$ đồng xu.`,
    String.raw`Như vậy với bộ mệnh giá $\{25, 10, 1\}$, thuật toán tham lam không tối ưu tại $n = 33$.`);

  add(3, 30,
    String.raw`Xét hàm $f(n) = (n^3 + n^2\log n)(\log n + 1) + (17\log n + 19)(n^3 + 2)$ với $n \ge 2$. Áp dụng quy tắc tổng và tích cho độ tăng trưởng hàm ($O, \Omega, \Theta$), khẳng định nào sau đây mô tả CHẶT NHẤT tốc độ tăng của $f(n)$?`,
    [
      String.raw`$f(n)$ là $\Theta(n^3 \log n)$ (tức vừa là $O(n^3 \log n)$ vừa là $\Omega(n^3 \log n)$)`,
      String.raw`$f(n)$ là $\Theta(n^3)$ vì bậc đa thức cao nhất trong mỗi ngoặc là $n^3$`,
      String.raw`$f(n)$ là $\Theta(n^2 \log^2 n)$ vì lấy tích của $n^2 \log n$ với $\log n$`,
      String.raw`$f(n)$ là $O(n^3 \log n)$ nhưng không phải $\Omega(n^3 \log n)$`
    ],
    String.raw`Theo quy tắc tích và tổng Big-O, số hạng trội nhất trong từng thừa số ở mỗi tích là gì, và nhân chúng lại thu được bậc nào?`,
    String.raw`Quy tắc tổng giữ số hạng trội $\max(g_1, g_2)$, quy tắc tích nhân hai ước lượng $g_1 g_2$; khi cận trên $O$ và cận dưới $\Omega$ trùng bậc thì $f(n) = \Theta(g(n))$.`,
    ['4.1. Quy tắc Tổng & Tích của Big-O', 'Phần 3 · 4.1. Quy tắc Tổng & Tích của Big-O'],
    String.raw`Số hạng thứ nhất: $n^3 + n^2\log n = \Theta(n^3)$ và $\log n + 1 = \Theta(\log n)$, theo quy tắc tích cho $\Theta(n^3 \log n)$.`,
    String.raw`Số hạng thứ hai: $17\log n + 19 = \Theta(\log n)$ và $n^3 + 2 = \Theta(n^3)$, theo quy tắc tích cũng cho $\Theta(n^3 \log n)$.`,
    String.raw`Theo quy tắc tổng, $f(n)$ có số hạng dẫn đầu là $18 n^3 \log n$, nên vừa là $O(n^3\log n)$ vừa là $\Omega(n^3\log n)$, tức $f(n) = \Theta(n^3 \log n)$.`);

  add(3, 40,
    String.raw`Sử dụng định lý "mọi hợp số $n$ đều có ít nhất một ước nguyên tố không vượt quá $\sqrt{n}$", hãy tìm ước nguyên tố NHỎ NHẤT của số $n = 899$.`,
    29,
    String.raw`Giá trị $\sqrt{899}$ xấp xỉ số nguyên nào, và có thể viết $899$ dưới dạng hiệu hai bình phương $a^2 - b^2$ không?`,
    String.raw`Khi kiểm tra tính nguyên tố của $n$, chỉ cần thử các ước nguyên tố $p \le \lfloor\sqrt{n}\rfloor$; nhận dạng $899 = 30^2 - 1$ giúp phân tích tức thì.`,
    ['5.1. Số nguyên tố (Prime)', 'Phần 3 · 5.1. Số nguyên tố, Hợp số & Kiểm tra căn bậc hai'],
    String.raw`Ta có $\lfloor\sqrt{899}\rfloor = 29$, nên nếu $899$ là hợp số thì ước nguyên tố nhỏ nhất của nó phải $\le 29$.`,
    String.raw`Nhận xét nhanh bằng hằng đẳng thức: $899 = 900 - 1 = 30^2 - 1^2 = (30 - 1)(30 + 1) = 29 \times 31$.`,
    String.raw`Vì $29$ và $31$ đều là số nguyên tố nên ước nguyên tố nhỏ nhất của $899$ là $29$.`);

  add(3, 43,
    String.raw`Dùng thuật toán Euclid tìm ước chung lớn nhất $\gcd(287, 91)$, từ đó áp dụng hệ thức liên hệ $\gcd(a, b) \cdot \operatorname{lcm}(a, b) = a \cdot b$ để tính bội chung nhỏ nhất $\operatorname{lcm}(287, 91)$.`,
    3731,
    String.raw`Áp dụng phép chia có dư liên tiếp $287 = q \cdot 91 + r$ cho đến khi số dư bằng $0$ thì số dư khác $0$ cuối cùng là bao nhiêu?`,
    String.raw`Thuật toán Euclid lặp phép thế $\gcd(a, b) = \gcd(b, a \bmod b)$ để tìm $\gcd$ không cần phân tích thừa số, sau đó suy ra $\operatorname{lcm}(a, b) = \frac{ab}{\gcd(a, b)}$.`,
    ['Công thức Trọng tâm 3 (Bài 5)', 'Phần 3 · 5. Thuật toán Euclid, gcd & lcm'],
    String.raw`Chạy thuật toán Euclid cho $(287, 91)$: $287 = 3 \times 91 + 14$; tiếp theo $91 = 6 \times 14 + 7$; cuối cùng $14 = 2 \times 7 + 0$.`,
    String.raw`Số dư khác $0$ cuối cùng là $7$, nên $\gcd(287, 91) = 7$.`,
    String.raw`Áp dụng công thức liên hệ: $\operatorname{lcm}(287, 91) = \frac{287 \times 91}{7} = 287 \times 13 = 3731$.`);

// --- Tuần 4: Số học đồng dư, Bézout, CRT, Fermat, Caesar, RSA & Diffie-Hellman (10 câu: 4 trắc nghiệm, 6 điền đáp án) ---

  add(4, 1,
    String.raw`Theo định nghĩa chuẩn của phép chia có dư trong số học đồng dư ($a = qm + r$ với $0 \le r \lt m$), tính giá trị chính xác của $(-133) \bmod 11$.`,
    10,
    String.raw`Bội số lớn nhất của $11$ nhưng vẫn nhỏ hơn hoặc bằng $-133$ là số âm nào?`,
    String.raw`Toán tử $a \bmod m$ luôn trả về số dư không âm duy nhất $r \in \{0, 1, \dots, m - 1\}$, khác với dấu đồng dư $a \equiv b \pmod m$ vốn là quan hệ giữa hai số nguyên.`,
    ['Câu 4: Tính nhanh số dư', 'Phần 4 · Câu 4: Tính nhanh số dư kể cả số âm'],
    String.raw`Tìm bội của $11$ nhỏ hơn hoặc bằng $-133$: vì $11 \times 12 = 132$ nên $11 \times (-13) = -143 \le -133$.`,
    String.raw`Viết theo thuật toán chia có dư: $-133 = (-13) \times 11 + 10$, thỏa mãn $0 \le 10 \lt 11$.`,
    String.raw`Vậy $(-133) \bmod 11 = 10$ (tránh bẫy ghi $-1$, dù $-133 \equiv -1 \pmod{11}$).`);

  add(4, 4,
    String.raw`Sử dụng thuật toán Euclid mở rộng (định lý Bézout), tìm nghịch đảo modulo $\bar{a} \in \{1, 2, \dots, 4619\}$ của $a = 101$ theo modulo $m = 4620$ (sao cho $101 \cdot \bar{a} \equiv 1 \pmod{4620}$).`,
    1601,
    String.raw`Sau khi chia Euclid tìm $\gcd(4620, 101) = 1$, làm sao thế ngược các số dư để thu được tổ hợp tuyến tính $s \cdot 101 + t \cdot 4620 = 1$?`,
    String.raw`Khi $\gcd(a, m) = 1$, đẳng thức Bézout $sa + tm = 1$ cho ngay $sa \equiv 1 \pmod m$, nên nghịch đảo modulo duy nhất trong $[1, m-1]$ là $s \bmod m$.`,
    ['2. Định Lý Bézout', 'Phần 4 · 2. Định lý Bézout & Tìm nghịch đảo modulo'],
    String.raw`Chia Euclid xuôi: $4620 = 45 \cdot 101 + 75$; $101 = 1 \cdot 75 + 26$; $75 = 2 \cdot 26 + 23$; $26 = 1 \cdot 23 + 3$; $23 = 7 \cdot 3 + 2$; $3 = 1 \cdot 2 + 1$.`,
    String.raw`Thế ngược lần lượt từ dưới lên: $1 = 3 - 2 = 3 - (23 - 7 \cdot 3) = 8 \cdot 3 - 23 = 8(26 - 23) - 23 = 8 \cdot 26 - 9 \cdot 23$.`,
    String.raw`Tiếp tục thế $23 = 75 - 2 \cdot 26$, $26 = 101 - 75$, $75 = 4620 - 45 \cdot 101$ thu được $1 = 1601 \cdot 101 - 35 \cdot 4620$.`,
    String.raw`Suy ra $101 \times 1601 \equiv 1 \pmod{4620}$, vậy nghịch đảo modulo là $1601$.`);

  add(4, 7,
    String.raw`Xét phương trình đồng dư tuyến tính $6x \equiv 9 \pmod{15}$. Khẳng định nào sau đây là ĐÚNG về tính có nghiệm và tập nghiệm phân biệt theo modulo $15$ của phương trình?`,
    [
      String.raw`Phương trình có đúng $3$ nghiệm phân biệt theo modulo $15$ là $x \in \{4, 9, 14\}$`,
      String.raw`Phương trình vô nghiệm vì $\gcd(6, 15) = 3 \neq 1$ nên $6$ không có nghịch đảo theo modulo $15$`,
      String.raw`Phương trình có nghiệm duy nhất theo modulo $15$ là $x \equiv 4 \pmod{15}$`,
      String.raw`Phương trình có đúng $3$ nghiệm phân biệt theo modulo $15$ là $x \in \{3, 8, 13\}$`
    ],
    String.raw`Đặt $d = \gcd(6, 15) = 3$; vì $d$ có chia hết vế phải $9$ không, và sau khi rút gọn cả phương trình lẫn modulo cho $d$ ta được phương trình nào?`,
    String.raw`Phương trình $ax \equiv b \pmod m$ có nghiệm khi và chỉ khi $d = \gcd(a, m)$ chia hết $b$; khi đó phương trình có đúng $d$ nghiệm phân biệt theo modulo $m$, cách đều nhau $m/d$.`,
    ['Câu 7: Phương trình đồng dư khi', 'Phần 4 · Câu 7: Phương trình đồng dư khi gcd lớn hơn 1'],
    String.raw`Tính $d = \gcd(6, 15) = 3$. Vì $3 \mid 9$ nên phương trình có đúng $d = 3$ nghiệm phân biệt theo modulo $15$.`,
    String.raw`Chia cả hai vế và modulo cho $3$: $2x \equiv 3 \pmod 5$. Nghịch đảo của $2 \pmod 5$ là $3$ (vì $2 \times 3 = 6 \equiv 1$), nên $x \equiv 3 \times 3 = 9 \equiv 4 \pmod 5$.`,
    String.raw`Liệt kê các nghiệm đồng dư $4 \pmod 5$ trong $\{0, \dots, 14\}$: $x = 4,\ 4 + 5 = 9,\ 4 + 10 = 14$.`);

  add(4, 5,
    String.raw`Giải câu đố cổ của Tôn Tử (Định lý Đồng dư Trung Hoa): tìm số nguyên dương NHỎ NHẤT $x$ thỏa mãn đồng thời ba điều kiện $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$ và $x \equiv 2 \pmod 7$.`,
    23,
    String.raw`Ba modulo $3, 5, 7$ đôi một nguyên tố cùng nhau có tích $M = 105$; làm sao lập $M_i = M/m_i$ và nghịch đảo $y_i$ của $M_i \pmod{m_i}$?`,
    String.raw`Với các modulo $m_1, \dots, m_k$ đôi một nguyên tố cùng nhau, nghiệm duy nhất theo modulo $M = \prod m_i$ là $x \equiv \sum a_i M_i y_i \pmod M$ với $M_i y_i \equiv 1 \pmod{m_i}$.`,
    ['1. Số Học Đồng Dư', 'Phần 4 · 1. Số học đồng dư & Hệ đồng dư'],
    String.raw`Đặt $M = 3 \times 5 \times 7 = 105$, suy ra $M_1 = 35$, $M_2 = 21$, $M_3 = 15$.`,
    String.raw`Tìm nghịch đảo từng thành phần: $35 y_1 \equiv 2 y_1 \equiv 1 \pmod 3 \Rightarrow y_1 = 2$; $21 y_2 \equiv 1 \cdot y_2 \equiv 1 \pmod 5 \Rightarrow y_2 = 1$; $15 y_3 \equiv 1 \cdot y_3 \equiv 1 \pmod 7 \Rightarrow y_3 = 1$.`,
    String.raw`Tính $x \equiv 2 \cdot 35 \cdot 2 + 3 \cdot 21 \cdot 1 + 2 \cdot 15 \cdot 1 = 140 + 63 + 30 = 233 \equiv 23 \pmod{105}$. Kiểm tra lại: $23 \bmod 3 = 2$, $23 \bmod 5 = 3$, $23 \bmod 7 = 2$.`);

  add(4, 5,
    String.raw`Áp dụng Định lý Fermat nhỏ (hoặc chu kỳ lũy thừa), tính giá trị chính xác của $3^{202} \bmod 11$.`,
    9,
    String.raw`Vì $p = 11$ là số nguyên tố và $\gcd(3, 11) = 1$, theo Định lý Fermat nhỏ thì $3^{10} \bmod 11$ bằng bao nhiêu?`,
    String.raw`Định lý Fermat nhỏ khẳng định với $p$ nguyên tố và $p \nmid a$ thì $a^{p-1} \equiv 1 \pmod p$, cho phép rút gọn số mũ theo modulo $p - 1$.`,
    ['Câu 5: Số dư của lũy thừa lớn', 'Phần 4 · Câu 5: Số dư lũy thừa lớn nhờ Fermat & chu kỳ'],
    String.raw`Vì $11$ là số nguyên tố và $\gcd(3, 11) = 1$, Định lý Fermat nhỏ cho $3^{10} \equiv 1 \pmod{11}$.`,
    String.raw`Phân tích số mũ theo $10$: $202 = 20 \times 10 + 2$.`,
    String.raw`Suy ra $3^{202} = (3^{10})^{20} \cdot 3^2 \equiv 1^{20} \cdot 9 = 9 \pmod{11}$. Vậy số dư là $9$.`);

  add(4, 6,
    String.raw`Một bảng băm có $111$ ô nhớ đánh số $0..110$ dùng hàm băm $h(k) = k \bmod 111$ và xử lý đụng độ bằng thăm dò tuyến tính $h_i(k) = (k + i) \bmod 111$ (với $i = 0, 1, 2, \dots$ cho đến khi gặp ô trống). Biết ô nhớ $14$ đang bị chiếm bởi mã số $064212848$ còn ô $15$ đang trống. Hồ sơ mới có mã $k = 107405723$ sẽ được gán vào ô nhớ nào và vì sao?`,
    [
      String.raw`Gán vào ô $15$, vì $107405723 \bmod 111 = 14$ bị đụng độ với ô $14$ nên dịch sang ô trống kế tiếp là $15$`,
      String.raw`Gán vào ô $14$, vì phép băm $h(k) = k \bmod 111$ cho giá trị $14$ và ghi đè lên hồ sơ cũ`,
      String.raw`Gán vào ô $13$, vì $107405723 \bmod 111 = 13$ và ô $13$ đang còn trống`,
      String.raw`Gán vào ô $25$, vì khi đụng độ tại ô $14$ phải nhảy thêm bước cố định bằng $11$`
    ],
    String.raw`Nhờ $1000 = 9 \times 111 + 1 \equiv 1 \pmod{111}$, tổng từng nhóm 3 chữ số của $107\,405\,723$ đồng dư bao nhiêu theo modulo $111$?`,
    String.raw`Hàm băm $h(k) = k \bmod m$ ánh xạ khóa lớn về tập địa chỉ $\{0, \dots, m-1\}$; khi xảy ra đụng độ (collision), thăm dò tuyến tính thử lần lượt $(h(k) + 1) \bmod m, (h(k) + 2) \bmod m, \dots$ cho đến ô trống đầu tiên.`,
    ['3.2. Bộ sinh số giả ngẫu nhiên', 'Phần 4 · 3.2. Bộ sinh số giả ngẫu nhiên & Hàm băm'],
    String.raw`Vì $1000 \equiv 1 \pmod{111}$, tách $107405723$ thành các nhóm 3 chữ số: $107 + 405 + 723 = 1235$.`,
    String.raw`Tiếp tục tách $1235 \equiv 1 + 235 = 236 \equiv 236 - 2 \times 111 = 14 \pmod{111}$, nên $h(107405723) = 14$.`,
    String.raw`Do ô $14$ đã bị chiếm, thăm dò tuyến tính chuyển sang $h_1(k) = (14 + 1) \bmod 111 = 15$ (đang trống), nên gán hồ sơ vào ô $15$.`);

  add(4, 8,
    String.raw`Trong mật mã dịch chuyển Caesar với bảng chữ cái tiếng Anh đánh số $A=0, B=1, \dots, Z=25$, hàm mã hóa khóa $k = 11$ là $f(p) = (p + 11) \bmod 26$. Hãy mã hóa từ "STOP" thành chuỗi 4 chữ cái viết liền (không dấu cách).`,
    { text: 'DEZA', accept: ['DEZA'] },
    String.raw`Chuyển từng chữ cái S, T, O, P sang chỉ số trong $0..25$, cộng $11$ rồi lấy dư theo modulo $26$ để đổi lại ra chữ cái nào?`,
    String.raw`Mật mã Caesar dịch vòng mỗi ký tự theo công thức $C = (P + k) \bmod 26$ và giải mã bằng phép dịch ngược $P = (C - k) \bmod 26$.`,
    ['Công thức Trọng tâm 4 (Bài 6)', 'Phần 4 · 4. Hệ mật mã & Mã hóa dịch chuyển Caesar'],
    String.raw`Đổi các chữ cái của "STOP" sang số: $S = 18,\ T = 19,\ O = 14,\ P = 15$.`,
    String.raw`Cộng khóa $k = 11$ và lấy modulo $26$: $18+11 = 29 \equiv 3\ (D)$; $19+11 = 30 \equiv 4\ (E)$; $14+11 = 25\ (Z)$; $15+11 = 26 \equiv 0\ (A)$.`,
    String.raw`Ghép 4 ký tự lại thu được bản mã là DEZA.`);

  add(4, 10,
    String.raw`Trong hệ mật khóa công khai RSA với hai số nguyên tố $p = 43, q = 59$ (nên $n = pq = 2537$) và số mũ mã hóa $e = 13$. Điều kiện hợp lệ của $e$ và cách tìm khóa giải mã bí mật $d$ là gì?`,
    [
      String.raw`Cần $\gcd(e, (p-1)(q-1)) = \gcd(13, 2436) = 1$, và $d$ là nghịch đảo của $e$ theo modulo $(p-1)(q-1) = 2436$ (tính được $d = 937$)`,
      String.raw`Cần $\gcd(e, pq) = \gcd(13, 2537) = 1$, và $d$ là nghịch đảo của $e$ theo modulo $n = 2537$`,
      String.raw`Chỉ cần chọn $e$ là số nguyên tố bất kỳ nhỏ hơn $p + q$, rồi đặt $d = (p - 1)(q - 1) - e$`,
      String.raw`Cần $\gcd(e, p + q) = 1$, và tìm $d$ thỏa mãn $d \cdot e \equiv 1 \pmod{p \cdot q}$`
    ],
    String.raw`Số mũ giải mã $d$ trong RSA là nghịch đảo của $e$ theo modulo $n = pq$ hay theo modulo $\varphi(n) = (p-1)(q-1)$?`,
    String.raw`Tính đúng đắn của RSA ($C^d = M^{ed} \equiv M \pmod{pq}$) đòi hỏi $ed \equiv 1 \pmod{(p-1)(q-1)}$, vì vậy $\varphi(n) = (p-1)(q-1)$ là modulo quyết định việc chọn $e$ và tìm $d$.`,
    ['Công thức Trọng tâm 5 (Bài 6)', 'Phần 4 · 6. Toàn bộ quy trình 3 giai đoạn RSA'],
    String.raw`Tính $\varphi(n) = (p - 1)(q - 1) = 42 \times 58 = 2436$ (chú ý không dùng $n = 2537$ làm modulo cho $e, d$).`,
    String.raw`Kiểm tra điều kiện tồn tại nghịch đảo: $\gcd(13, 2436) = 1$, nên $e = 13$ hợp lệ.`,
    String.raw`Giải $13 d \equiv 1 \pmod{2436}$ bằng thuật toán Euclid mở rộng thu được khóa bí mật $d = 937$ (vì $13 \times 937 = 12181 = 5 \times 2436 + 1$).`);

  add(4, 10,
    String.raw`Cho hệ mật RSA với $p = 7, q = 11$ ($n = 77$, $\varphi(n) = 60$), số mũ công khai $e = 13$ và khóa giải mã bí mật $d = 37$ (vì $13 \times 37 = 481 \equiv 1 \pmod{60}$). Nếu nhận được bản mã $C = 2$, hãy dùng thuật toán lũy thừa mô-đu-lô nhanh để tính bản rõ $M = C^d \bmod 77$.`,
    51,
    String.raw`Biểu diễn số mũ $d = 37$ dưới dạng tổng các lũy thừa của $2$ (nhị phân) rồi tính lần lượt $2^1, 2^2, 2^4, 2^8, 2^{16}, 2^{32} \bmod 77$ ra bao nhiêu?`,
    String.raw`Thuật toán lũy thừa mô-đu-lô nhanh khai triển số mũ ra nhị phân rồi bình phương liên tiếp kết hợp lấy dư sau mỗi bước, giúp giải mã $M = C^d \bmod n$ trong $O(\log d)$ bước.`,
    ['5. Thuật Toán Lũy Thừa Mô-đu-lô Nhanh', 'Phần 4 · 5. Thuật toán Lũy thừa mô-đu-lô nhanh & RSA'],
    String.raw`Đổi số mũ sang nhị phân: $37 = 32 + 4 + 1 = (100101)_2$, nên $2^{37} = 2^{32} \cdot 2^4 \cdot 2^1$.`,
    String.raw`Bình phương liên tiếp theo modulo $77$: $2^1 = 2$, $2^2 = 4$, $2^4 = 16$, $2^8 = 256 \equiv 25$, $2^{16} \equiv 25^2 = 625 \equiv 9$, $2^{32} \equiv 9^2 = 81 \equiv 4 \pmod{77}$.`,
    String.raw`Nhân các thừa số ứng với bit $1$: $M \equiv 4 \times 16 \times 2 = 128 \equiv 51 \pmod{77}$ (kiểm tra ngược: $51^{13} \bmod 77 = 2$).`);

  add(4, 13,
    String.raw`Trong giao thức trao đổi khóa bí mật Diffie–Hellman với số nguyên tố $p = 23$ và căn nguyên thủy $g = 5$, Alice chọn khóa bí mật $a = 6$ (gửi công khai $A = 5^6 \bmod 23 = 8$), Bob chọn khóa bí mật $b = 15$ (gửi công khai $B = 5^{15} \bmod 23 = 19$). Khóa bí mật chung $K$ mà cả hai tính được và bài toán khó bảo vệ tính an toàn của giao thức là gì?`,
    [
      String.raw`$K = 2$ (từ $19^6 \equiv 8^{15} \equiv 2 \pmod{23}$); độ an toàn dựa trên bài toán Lô-ga-rít rời rạc`,
      String.raw`$K = 15$ (từ $8 + 19 \bmod 23$); độ an toàn dựa trên bài toán phân tích thừa số nguyên tố`,
      String.raw`$K = 14$ (từ $8 \times 19 \bmod 23$); độ an toàn dựa trên bài toán tìm ước chung lớn nhất Euclid`,
      String.raw`$K = 2$; nhưng bất kỳ kẻ nghe lén nào biết $p, g, A, B$ đều tính ngay được $K = A \cdot B \bmod p$`
    ],
    String.raw`Alice nâng số công khai $B$ nhận từ Bob lên lũy thừa nào theo modulo $p = 23$, và vì sao kẻ nghe lén biết $g^a \bmod p$ khó tìm ngược lại số mũ $a$?`,
    String.raw`Trong Diffie–Hellman, Alice tính $B^a \bmod p$ còn Bob tính $A^b \bmod p$ để cùng ra $K = g^{ab} \bmod p$; dùng căn nguyên thủy $g$ khiến việc tìm ngược $a = \log_g A \pmod p$ (lô-ga-rít rời rạc) bất khả thi khi $p$ lớn.`,
    ['7. Giao Thức Trao Đổi Khóa Bí Mật Diffie-Hellman', 'Phần 4 · 7. Giao thức trao đổi khóa Diffie-Hellman'],
    String.raw`Alice tính khóa chung $K = B^a \bmod 23 = 19^6 \bmod 23$. Vì $19 \equiv -4 \pmod{23}$ nên $19^6 \equiv (-4)^6 = 16^3 \pmod{23}$.`,
    String.raw`Tính gọn: $16^2 = 256 = 11 \times 23 + 3 \equiv 3 \pmod{23}$, suy ra $16^3 \equiv 3 \times 16 = 48 = 2 \times 23 + 2 \equiv 2 \pmod{23}$.`,
    String.raw`Tương tự Bob tính $A^b \bmod 23 = 8^{15} \bmod 23 = 2$. Kẻ nghe lén chỉ có $(p, g, A, B)$ mà không thể tính $g^{ab}$ nhanh nếu không giải được bài toán Lô-ga-rít rời rạc.`);

// --- Tuần 5: Quy nạp yếu/mạnh, Định nghĩa đệ quy, Fibonacci, Lamé & Thuật toán đệ quy (9 câu: 4 trắc nghiệm, 5 điền đáp án) ---

  add(5, 4,
    String.raw`Xét bất đẳng thức $P(n): n^2 \lt 2^n$. Tìm số nguyên dương $k_0 \ge 2$ NHỎ NHẤT sao cho $P(n)$ đúng với mọi số nguyên $n \ge k_0$ (tức mốc khởi đầu hợp lệ cho bước cơ sở quy nạp).`,
    5,
    String.raw`Thử kiểm tra giá trị của $n^2$ và $2^n$ lần lượt tại $n = 2, 3, 4, 5$ xem bất đẳng thức bắt đầu đúng bền vững từ mốc nào?`,
    String.raw`Bước cơ sở của quy nạp toán học không nhất thiết bắt đầu từ $n = 1$; phải chọn đúng mốc $k_0$ mà từ đó trở đi cả $P(k_0)$ lẫn bước chuyển $P(k) \rightarrow P(k+1)$ đều giữ vững.`,
    ['Ví dụ 1 & Ví dụ 2 (File 3.2)', 'Phần 5 · 1. Quy nạp toán học & Bất đẳng thức mũ'],
    String.raw`Kiểm tra trực tiếp: $n = 2$ có $4 \lt 4$ (Sai); $n = 3$ có $9 \lt 8$ (Sai); $n = 4$ có $16 \lt 16$ (Sai).`,
    String.raw`Tại $n = 5$: $5^2 = 25 \lt 32 = 2^5$ (Đúng).`,
    String.raw`Với mọi $k \ge 5$, ta có $2k + 1 \lt k^2$, nên từ $k^2 \lt 2^k$ suy ra $(k+1)^2 = k^2 + 2k + 1 \lt 2k^2 \lt 2 \cdot 2^k = 2^{k+1}$. Vậy mốc nhỏ nhất $k_0 \ge 2$ là $5$.`);

  add(5, 12,
    String.raw`Để chứng minh bằng quy nạp mạnh rằng mọi số tiền bưu phí $n \ge 30$ xu đều tạo được chỉ từ các con tem $4$ xu và $11$ xu, bước quy nạp viết $n = (n - 4) + 4$ (thêm 1 tem $4$ xu vào cách tạo $n - 4$ xu). Cần kiểm tra tối thiểu bao nhiêu giá trị liên tiếp ở bước cơ sở (từ $n = 30$ trở đi) để bước quy nạp $n - 4 \ge 30$ luôn hợp lệ?`,
    4,
    String.raw`Để mọi số $n$ ngay sau bước cơ sở đều có $n - 4 \ge 30$, các trường hợp cơ sở phải phủ kín từ $30$ đến số nào?`,
    String.raw`Khi bước quy nạp mạnh lùi về $P(n - d)$, ta phải kiểm tra đúng $d$ trường hợp cơ sở liên tiếp $k_0, k_0 + 1, \dots, k_0 + d - 1$ để chuỗi lùi không rơi ra ngoài miền khởi đầu.`,
    ['1. Phép Quy Nạp Toán Học', 'Phần 5 · 1. Phép quy nạp toán học & Quy nạp mạnh'],
    String.raw`Với bước nhảy $d = 4$, nếu chỉ kiểm tra $n = 30, 31, 32, 33$: $30 = 2 \cdot 11 + 2 \cdot 4$; $31 = 1 \cdot 11 + 5 \cdot 4$; $32 = 8 \cdot 4$; $33 = 3 \cdot 11$.`,
    String.raw`Khi đó với mọi $n \ge 34$, ta luôn có $n - 4 \ge 30$, nên theo giả thiết quy nạp mạnh $n - 4$ tạo được, suy ra cộng thêm 1 tem $4$ xu sẽ tạo được $n$.`,
    String.raw`Nếu thiếu bất kỳ số nào trong 4 số này (chẳng hạn thiếu $33$), giá trị $33 - 4 = 29 \lt 30$ không tạo được. Vậy tối thiểu cần kiểm tra đúng $4$ giá trị cơ sở.`);

  add(5, 8,
    String.raw`Xét "chứng minh" sai sau cho phát biểu "Với mọi $n \ge 1$, nếu $x, y \in \mathbb{Z}^+$ thỏa $\max(x, y) = n$ thì $x = y$": Bước cơ sở $n = 1$ đúng vì $x = y = 1$; bước quy nạp giả sử đúng với $k$, khi $\max(x, y) = k + 1$ thì $\max(x - 1, y - 1) = k$, áp dụng giả thiết quy nạp được $x - 1 = y - 1 \Rightarrow x = y$. Lỗi sai logic nằm chính xác ở đâu?`,
    [
      String.raw`Khi $k = 1$, với cặp $x = 1, y = 2$ (có $\max(x, y) = 2$) thì $x - 1 = 0$ không còn là số nguyên dương nên không được áp dụng giả thiết quy nạp $P(1)$`,
      String.raw`Bước cơ sở $P(1)$ sai vì tồn tại hai số nguyên dương khác nhau cùng có $\max(x, y) = 1$`,
      String.raw`Đẳng thức $\max(x - 1, y - 1) = \max(x, y) - 1$ là sai đối với các số nguyên dương`,
      String.raw`Không được dùng quy nạp yếu cho mệnh đề hai biến $x, y$, bắt buộc phải dùng quy nạp mạnh`
    ],
    String.raw`Hãy thử kiểm tra trực tiếp bước chuyển $P(1) \rightarrow P(2)$ với hai số nguyên dương $x = 1, y = 2$: cặp $(x - 1, y - 1)$ có còn thuộc miền $\mathbb{Z}^+$ không?`,
    String.raw`Mọi bước chuyển quy nạp $P(k) \rightarrow P(k+1)$ phải kiểm chứng điều kiện miền áp dụng cho mọi $k \ge k_0$, đặc biệt là tại ngay bước chuyển đầu tiên $k = k_0$.`,
    ['Công thức Trọng tâm 1 (Mục 3.2)', 'Phần 5 · 1. Nguyên lý quy nạp & Bẫy bước chuyển'],
    String.raw`Bước cơ sở $P(1)$ hoàn toàn đúng vì cặp nguyên dương duy nhất có $\max(x, y) = 1$ là $(1, 1)$.`,
    String.raw`Tuy nhiên ở bước quy nạp khi $k = 1$, xét cặp $(x, y) = (1, 2) \in \mathbb{Z}^+ \times \mathbb{Z}^+$ có $\max(1, 2) = 2$: sau khi trừ $1$ ta được $(x - 1, y - 1) = (0, 1)$.`,
    String.raw`Vì $0 \notin \mathbb{Z}^+$, cặp $(0, 1)$ vi phạm giả thiết "hai số nguyên dương" của $P(1)$, khiến mắt xích $P(1) \rightarrow P(2)$ bị đứt gãy hoàn toàn.`);

  add(5, 14,
    String.raw`Cho hàm $f(n)$ định nghĩa đệ quy trên $\mathbb{N}$ bởi $f(0) = -1$, $f(1) = 2$ và $f(n) = f(n - 1) + f(n - 2)$ với mọi $n \ge 2$. Tính giá trị của $f(5)$.`,
    7,
    String.raw`Tính nối tiếp từng giá trị $f(2), f(3), f(4)$ từ hai giá trị khởi đầu $f(0) = -1$ và $f(1) = 2$ như thế nào?`,
    String.raw`Hàm định nghĩa đệ quy được xác định duy nhất bằng cách áp dụng liên tiếp công thức truy hồi bắt đầu từ các điều kiện cơ sở.`,
    ['2. Định Nghĩa Đệ Quy, Dãy Fibonacci', 'Phần 5 · 2. Định nghĩa đệ quy hàm số'],
    String.raw`Từ $f(0) = -1$ và $f(1) = 2$, tính $f(2) = f(1) + f(0) = 2 + (-1) = 1$.`,
    String.raw`Tiếp theo: $f(3) = f(2) + f(1) = 1 + 2 = 3$, và $f(4) = f(3) + f(2) = 3 + 1 = 4$.`,
    String.raw`Cuối cùng: $f(5) = f(4) + f(3) = 4 + 3 = 7$.`);

  add(5, 20,
    String.raw`Cho bảng chữ cái $\Sigma$ và tập mọi xâu $\Sigma^*$ được định nghĩa đệ quy bởi $\lambda \in \Sigma^*$ (xâu rỗng) và nếu $w \in \Sigma^*, a \in \Sigma$ thì $wa \in \Sigma^*$. Định nghĩa đệ quy nào sau đây xác định đúng phép đảo ngược xâu $w^R$?`,
    [
      String.raw`Cơ sở: $\lambda^R = \lambda$; Bước đệ quy: $(wa)^R = a\,w^R$ với mọi $w \in \Sigma^*, a \in \Sigma$`,
      String.raw`Cơ sở: $\lambda^R = \lambda$; Bước đệ quy: $(wa)^R = w^R\,a$ với mọi $w \in \Sigma^*, a \in \Sigma$`,
      String.raw`Cơ sở: $\lambda^R = \lambda$; Bước đệ quy: $(wa)^R = a\,w$ với mọi $w \in \Sigma^*, a \in \Sigma$`,
      String.raw`Cơ sở: $a^R = \lambda$; Bước đệ quy: $(wa)^R = a\,w^R$ với mọi $w \in \Sigma^*, a \in \Sigma$`
    ],
    String.raw`Khi đảo ngược một xâu kết thúc bằng ký tự $a$ (dạng $wa$), ký tự $a$ sẽ nhảy lên vị trí nào và phần còn lại $w$ phải biến đổi ra sao?`,
    String.raw`Định nghĩa đệ quy trên tập xâu $\Sigma^*$ bám theo đúng cấu trúc sinh $wa$: khi đảo ngược, ký tự cuối $a$ lên đầu còn phần tiền tố $w$ phải tiếp tục được đảo ngược thành $w^R$.`,
    ['2. Định Nghĩa Đệ Quy, Dãy Fibonacci', 'Phần 5 · 2. Định nghĩa đệ quy tập hợp & xâu ký tự'],
    String.raw`Bước cơ sở: đảo ngược xâu rỗng vẫn là xâu rỗng, tức $\lambda^R = \lambda$.`,
    String.raw`Bước đệ quy: với xâu $wa$ ($w \in \Sigma^*, a \in \Sigma$), ký tự cuối $a$ trở thành ký tự đầu tiên, theo sau là đảo ngược của $w$, nên $(wa)^R = a\,w^R$.`,
    String.raw`Kiểm tra thử với $abc = (ab)c$: $(abc)^R = c(ab)^R = c b (a)^R = c b a \lambda = cba$ (chính xác).`);

  add(5, 16,
    String.raw`Với dãy Fibonacci chuẩn $f_0 = 0, f_1 = 1, f_n = f_{n-1} + f_{n-2}$ ($n \ge 2$), áp dụng đẳng thức $f_1^2 + f_2^2 + \dots + f_n^2 = f_n f_{n+1}$ để tính tổng $S = f_1^2 + f_2^2 + \dots + f_7^2$.`,
    273,
    String.raw`Hai số hạng Fibonacci $f_7$ và $f_8$ bằng bao nhiêu khi bắt đầu từ $f_0 = 0, f_1 = 1$?`,
    String.raw`Đẳng thức $f_1^2 + f_2^2 + \dots + f_n^2 = f_n f_{n+1}$ (chứng minh dễ dàng bằng quy nạp) biến tổng bình phương thành tích của hai số Fibonacci liên tiếp.`,
    ['Ví dụ 6 & Bài tập 12 trang 273', 'Phần 5 · 2. Các hệ thức Fibonacci kinh điển'],
    String.raw`Liệt kê dãy Fibonacci từ $f_0 = 0$: $f_1 = 1, f_2 = 1, f_3 = 2, f_4 = 3, f_5 = 5, f_6 = 8, f_7 = 13, f_8 = 21$.`,
    String.raw`Áp dụng đẳng thức tại $n = 7$: $S = f_7 \cdot f_8 = 13 \times 21 = 273$.`,
    String.raw`Kiểm tra trực tiếp: $1^2 + 1^2 + 2^2 + 3^2 + 5^2 + 8^2 + 13^2 = 1 + 1 + 4 + 9 + 25 + 64 + 169 = 273$.`);

  add(5, 17,
    String.raw`Theo Định lý Lamé, số phép chia lấy dư khi dùng thuật toán Euclid tìm $\gcd(a, b)$ (với $a \ge b \gt 0$) không vượt quá $5$ lần số chữ số thập phân của $b$. Cho $a = 987654321$ và $b = 123456$, cận trên số phép chia theo Định lý Lamé là bao nhiêu?`,
    30,
    String.raw`Định lý Lamé nhân $5$ với số chữ số thập phân của số lớn $a$ hay của số nhỏ $b$?`,
    String.raw`Nhờ tốc độ tăng hàm mũ của dãy Fibonacci ($f_n \gt \alpha^{n-2}$), Định lý Lamé chặn số bước chia của Euclid theo số chữ số của số NHỎ $b$: $N_{\text{chia}} \le 5 \times (\text{số chữ số của } b)$.`,
    ['Công thức Trọng tâm 2 (Mục 3.3)', 'Phần 5 · 2. Dãy Fibonacci & Định lý Lamé'],
    String.raw`Trong cặp $(a, b) = (987654321, 123456)$, số nhỏ hơn là $b = 123456$, có đúng $6$ chữ số thập phân.`,
    String.raw`Áp dụng Định lý Lamé: số phép chia Euclid tối đa là $5 \times 6 = 30$ (không dùng 9 chữ số của $a$).`);

  add(5, 17,
    String.raw`Để tính lũy thừa $a^{2^n}$ với $n = 10$ (tức $a^{1024}$), so sánh hai thuật toán đệ quy: (1) thuật toán tuyến tính $\text{power}(a, M) = a \cdot \text{power}(a, M - 1)$ (cơ sở $M = 0$ trả về $1$) và (2) thuật toán bình phương liên tiếp $\text{squarePower}(a, n)$ tính $t := \text{squarePower}(a, n - 1)$ rồi trả về $t \cdot t$ (cơ sở $n = 0$ trả về $a$). Số phép nhân mỗi thuật toán thực hiện khi $n = 10$ lần lượt là bao nhiêu?`,
    [
      String.raw`Thuật toán tuyến tính tốn $2^{10} = 1024$ phép nhân, còn thuật toán bình phương liên tiếp chỉ tốn $10$ phép nhân`,
      String.raw`Thuật toán tuyến tính tốn $1024$ phép nhân, còn thuật toán bình phương liên tiếp tốn $20$ phép nhân`,
      String.raw`Thuật toán tuyến tính tốn $100$ phép nhân, còn thuật toán bình phương liên tiếp tốn $10$ phép nhân`,
      String.raw`Cả hai thuật toán đều tốn $\Theta(n)$ phép nhân nhưng khác nhau về hằng số nhân`
    ],
    String.raw`Mỗi lần giảm tham số đi $1$, hai thuật toán đang giảm số mũ đi $1$ đơn vị hay đang lấy căn bậc hai của lũy thừa?`,
    String.raw`Dùng biến tạm $t = a^{2^{n-1}}$ và bình phương $t \cdot t$ giúp giảm số phép nhân từ $2^n$ (hàm mũ) xuống đúng $n$ (tuyến tính theo $n$, tức logarit theo số mũ $M = 2^n$).`,
    ['Bài tập 16 & Bài tập 17 (File 3.4)', 'Phần 5 · 3. Thuật toán đệ quy tính lũy thừa 2^n'],
    String.raw`Thuật toán tuyến tính giảm số mũ $M = 1024$ từng đơn vị về $0$, mỗi bước tốn 1 phép nhân $\Rightarrow$ tổng đúng $2^{10} = 1024$ phép nhân.`,
    String.raw`Thuật toán bình phương liên tiếp chỉ gọi đệ quy 1 lần cho mỗi cấp từ $n = 10$ về $0$ và thực hiện đúng 1 phép nhân $t \cdot t$ ở mỗi cấp $\Rightarrow$ tổng chỉ $10$ phép nhân.`);

  add(5, 18,
    String.raw`Xét thuật toán đệ quy chia để trị $\text{fastPower}(a, n)$: nếu $n = 0$ trả về $1$; ngược lại tính $h := \text{fastPower}(a, \lfloor n/2 \rfloor)$, nếu $n$ chẵn trả về $h \cdot h$ (1 phép nhân), nếu $n$ lẻ trả về $h \cdot h \cdot a$ (2 phép nhân). Khi gọi $\text{fastPower}(a, 13)$, thuật toán thực hiện đúng bao nhiêu phép nhân và có độ phức tạp thời gian theo $n$ là gì?`,
    [
      String.raw`Thực hiện đúng $7$ phép nhân (theo chuỗi $13 \to 6 \to 3 \to 1 \to 0$) và có độ phức tạp $O(\log n)$`,
      String.raw`Thực hiện đúng $13$ phép nhân và có độ phức tạp $O(n)$`,
      String.raw`Thực hiện đúng $4$ phép nhân và có độ phức tạp $O(\log n)$`,
      String.raw`Thực hiện đúng $8$ phép nhân và có độ phức tạp $O(n \log n)$`
    ],
    String.raw`Lần theo chuỗi giá trị $n \mapsto \lfloor n/2 \rfloor$ từ $13$ xuống $0$, có bao nhiêu bước ứng với $n$ lẻ (2 phép nhân) và bao nhiêu bước ứng với $n$ chẵn (1 phép nhân)?`,
    String.raw`Thuật toán chia đôi số mũ mỗi bước nên số lời gọi đệ quy là $\lfloor\log_2 n\rfloor + 1$; mỗi bước tốn 1 phép nhân (bit 0) hoặc 2 phép nhân (bit 1), cho độ phức tạp $O(\log n)$.`,
    ['Bài tập 18* & Bài tập 19* (File 3.4)', 'Phần 5 · 3. Thuật toán đệ quy chia để trị tính lũy thừa'],
    String.raw`Theo dõi chuỗi gọi đệ quy: $13 \text{ (lẻ)} \to 6 \text{ (chẵn)} \to 3 \text{ (lẻ)} \to 1 \text{ (lẻ)} \to 0 \text{ (dừng, 0 phép nhân)}$.`,
    String.raw`Cộng số phép nhân khi trả kết quả ngược lên: $n = 1$ (2 phép), $n = 3$ (2 phép), $n = 6$ (1 phép), $n = 13$ (2 phép) $\Rightarrow 2 + 2 + 1 + 2 = 7$ phép nhân.`,
    String.raw`Tổng quát với mọi $n \ge 1$, thuật toán tốn không quá $2(\lfloor\log_2 n\rfloor + 1)$ phép nhân, nên độ phức tạp là $O(\log n)$.`);

// --- Tuần 6: Phép đếm cơ bản, Bù trừ, Luật chia & Nguyên lý Dirichlet (10 câu: 7 điền số, 3 trắc nghiệm) ---
  add(6, 1, 'Một mã định danh gồm đúng $3$ hoặc $4$ chữ số thập phân (từ $0$ đến $9$, các chữ số được phép lặp lại) và chữ số đầu tiên phải khác $0$. Có bao nhiêu mã định danh hợp lệ?', 9900,
    'Chia thành hai trường hợp rời nhau theo độ dài ($3$ chữ số hoặc $4$ chữ số), rồi đếm từng trường hợp theo từng vị trí.',
    'Khi công việc chia thành nhiều phương án rời nhau ta dùng quy tắc cộng; trong mỗi phương án gồm nhiều bước nối tiếp ta dùng quy tắc nhân.',
    ['1. Quy Tắc Cộng & Quy Tắc Nhân', 'Tuần 6 · 1. Quy tắc cộng & Quy tắc nhân'],
    'Mã dài $3$ chữ số: vị trí đầu có $9$ cách ($1..9$), hai vị trí sau mỗi vị trí có $10$ cách nên có $9 \\times 10 \\times 10 = 900$ mã.',
    'Mã dài $4$ chữ số: tương tự có $9 \\times 10^3 = 9000$ mã.',
    'Hai tập mã dài $3$ và dài $4$ rời nhau nên theo quy tắc cộng có $900 + 9000 = 9900$ mã hợp lệ.');

  add(6, 2, 'Cho tập hợp $A$ có $4$ phần tử và tập hợp $B$ có $7$ phần tử. Có bao nhiêu hàm đơn ánh ($1$-$1$) từ $A$ vào $B$?', 840,
    'Chọn ảnh lần lượt cho từng phần tử của $A$ sao cho ảnh sau không trùng các ảnh đã chọn.',
    'Số đơn ánh từ tập $m$ phần tử vào tập $n$ phần tử ($m \\le n$) là $n(n-1)\\cdots(n-m+1)$ theo quy tắc nhân.',
    ['2.1. Đếm số hàm từ tập', 'Tuần 6 · 2.1. Đếm số hàm & đơn ánh'],
    'Phần tử thứ nhất của $A$ có $7$ lựa chọn ảnh trong $B$.',
    'Vì hàm là đơn ánh (các phần tử khác nhau có ảnh khác nhau), ba phần tử tiếp theo lần lượt có $6$, $5$ và $4$ lựa chọn.',
    'Theo quy tắc nhân, số đơn ánh từ $A$ vào $B$ là $7 \\times 6 \\times 5 \\times 4 = 840$.');

  add(6, 3, 'Cho tập hữu hạn $A$ có $|A| = 5$ và tập $B$ có $|B| = 3$. Khẳng định nào sau đây là đúng về số tập con của $A$, số hàm từ $A$ vào $B$ và số hàm đơn ánh từ $A$ vào $B$?',
    ['Tập $A$ có $2^5 = 32$ tập con, có $3^5 = 243$ hàm từ $A$ vào $B$ và có $0$ hàm đơn ánh từ $A$ vào $B$',
     'Tập $A$ có $2^5 = 32$ tập con, có $5^3 = 125$ hàm từ $A$ vào $B$ và có $0$ hàm đơn ánh từ $A$ vào $B$',
     'Tập $A$ có $5^2 = 25$ tập con, có $3^5 = 243$ hàm từ $A$ vào $B$ và có $P(5, 3) = 60$ hàm đơn ánh từ $A$ vào $B$',
     'Tập $A$ có $2^5 = 32$ tập con, có $3^5 = 243$ hàm từ $A$ vào $B$ và có $3! = 6$ hàm đơn ánh từ $A$ vào $B$'],
    'Mỗi phần tử trong tập nguồn $A$ cần chọn một ảnh trong tập đích $B$; khi $|A| \\gt |B|$ có thể gán ảnh đôi một khác nhau không?',
    'Quy tắc nhân cho $|\\mathcal{P}(A)| = 2^{|A|}$, số hàm $A \\to B$ là $|B|^{|A|}$, và không tồn tại đơn ánh khi $|A| \\gt |B|$.',
    ['2.2. Đếm mật khẩu và số tập con', 'Tuần 6 · 2.2. Đếm tập con & hàm bằng quy tắc nhân'],
    'Mỗi phần tử trong $5$ phần tử của $A$ có $2$ lựa chọn (thuộc hoặc không thuộc tập con) nên $A$ có $2^5 = 32$ tập con.',
    'Mỗi trong $5$ phần tử của $A$ chọn độc lập $1$ trong $3$ giá trị của $B$, nên số hàm là $3^5 = 243$ (đừng nhầm thành $5^3$).',
    'Do $|A| = 5 \\gt 3 = |B|$, theo nguyên lý Dirichlet mọi hàm $A \\to B$ đều có ít nhất hai phần tử trùng ảnh, nên số hàm đơn ánh bằng $0$.');

  add(6, 4, 'Có bao nhiêu số nguyên dương không vượt quá $1000$ và chia hết cho $7$ hoặc chia hết cho $11$?', 220,
    'Đếm số bội của $7$, số bội của $11$ trong đoạn $[1, 1000]$, rồi trừ đi phần bị đếm hai lần là bội chung của $7$ và $11$.',
    'Nguyên lý bù trừ cho hai tập hợp: $|A \\cup B| = |A| + |B| - |A \\cap B|$.',
    ['3. Nguyên Lý Bù Trừ & Luật Chia', 'Tuần 6 · 3. Nguyên lý bù trừ 2 tập'],
    'Gọi $A$ là tập số chia hết cho $7$ và $B$ là tập số chia hết cho $11$ trong $\\{1, \\dots, 1000\\}$. Ta có $|A| = \\lfloor 1000/7 \\rfloor = 142$ và $|B| = \\lfloor 1000/11 \\rfloor = 90$.',
    'Vì $\\operatorname{lcm}(7, 11) = 77$, phần giao $A \\cap B$ gồm các bội của $77$ nên $|A \\cap B| = \\lfloor 1000/77 \\rfloor = 12$.',
    'Theo nguyên lý bù trừ: $|A \\cup B| = 142 + 90 - 12 = 220$.');

  add(6, 5, 'Trong các số nguyên dương từ $1$ đến $120$, có bao nhiêu số chia hết cho ít nhất một trong ba số $2$, $3$ hoặc $5$?', 88,
    'Áp dụng công thức bù trừ $3$ tập: cộng từng tập đơn, trừ các giao đôi (bội của $6, 10, 15$), rồi cộng lại giao ba (bội của $30$).',
    'Nguyên lý bù trừ cho $3$ tập hợp: $|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|$.',
    ['3. Nguyên Lý Bù Trừ & Luật Chia', 'Tuần 6 · 3. Nguyên lý bù trừ 3 tập'],
    'Đếm từng tập trong $[1, 120]$: $|A_2| = 120/2 = 60$, $|A_3| = 120/3 = 40$, $|A_5| = 120/5 = 24$.',
    'Đếm các giao đôi: $|A_6| = 20$, $|A_{10}| = 12$, $|A_{15}| = 8$; và giao ba: $|A_{30}| = 4$.',
    'Vậy số phần tử cần tìm là $60 + 40 + 24 - 20 - 12 - 8 + 4 = 88$.');

  add(6, 6, 'Có bao nhiêu cách sắp xếp $5$ người nam và $5$ người nữ ngồi quanh một bàn tròn sao cho nam và nữ ngồi xen kẽ nhau (hai cách chỉ khác nhau bởi phép xoay bàn được coi là giống nhau)?', 2880,
    'Có thể xếp thẳng hàng xen kẽ rồi chia cho số phép xoay bàn tròn ($10$), hoặc cố định $1$ người nam làm mốc rồi xếp những người còn lại.',
    'Luật chia: nếu đếm thẳng tạo ra $n$ cấu hình và mỗi cấu hình tròn bị đếm đúng $d$ lần do xoay, thì số cách thật là $n/d$.',
    ['3. Nguyên Lý Bù Trừ & Luật Chia', 'Tuần 6 · 3. Luật chia & xếp bàn tròn'],
    'Cách 1 (Luật chia): Xếp $5$ nam và $5$ nữ thành hàng thẳng xen kẽ có $2$ mẫu (Nam-Nữ-… hoặc Nữ-Nam-…), mỗi mẫu có $5! \\times 5!$ cách, tổng cộng $2 \\times 5! \\times 5! = 28800$ cách.',
    'Khi uốn thành bàn tròn $10$ chỗ, mỗi cách ngồi bị lặp đúng $10$ lần theo $10$ phép xoay bàn, nên số cách là $28800 / 10 = 2880$.',
    'Cách 2 (Cố định mốc): Xếp $5$ nam quanh bàn tròn có $5!/5 = 4! = 24$ cách, rồi xếp $5$ nữ vào $5$ chỗ xen giữa có $5! = 120$ cách $\\implies 24 \\times 120 = 2880$.');

  add(6, 7, 'Cần chọn ít nhất bao nhiêu số nguyên phân biệt từ tập $\\{1, 2, \\dots, 10\\}$ để chắc chắn tồn tại ít nhất một cặp số được chọn có tổng bằng $11$?', 6,
    'Chia tập $\\{1, 2, \\dots, 10\\}$ thành các cặp rời nhau có tổng bằng $11$ để làm các "chuồng".',
    'Nguyên lý Dirichlet cơ bản: đặt $k + 1$ vật vào $k$ chuồng thì chắc chắn có một chuồng chứa ít nhất $2$ vật.',
    ['4. Nguyên Lý Dirichlet', 'Tuần 6 · 4. Nguyên lý Dirichlet cơ bản'],
    'Phân hoạch $\\{1, \\dots, 10\\}$ thành $5$ cặp có tổng bằng $11$: $\\{1,10\\}, \\{2,9\\}, \\{3,8\\}, \\{4,7\\}, \\{5,6\\}$ (mỗi cặp là $1$ chuồng).',
    'Nếu chỉ chọn $5$ số, ta có thể né bằng cách lấy mỗi cặp đúng $1$ số, ví dụ $\\{1, 2, 3, 4, 5\\}$, khi đó không có cặp nào tổng bằng $11$.',
    'Khi chọn $5 + 1 = 6$ số, theo nguyên lý Dirichlet chắc chắn có $2$ số rơi vào cùng một cặp và có tổng bằng $11$. Vậy cần ít nhất $6$ số.');

  add(6, 8, 'Cần tối thiểu bao nhiêu sinh viên trong một lớp để chắc chắn có ít nhất $6$ sinh viên nhận cùng một điểm số nguyên trên thang điểm từ $0$ đến $10$?', 56,
    'Trước hết đếm thật cẩn thận số mức điểm nguyên từ $0$ đến $10$ (có tính cả điểm $0$), rồi giải bất phương trình $\\lceil N/b \\rceil \\ge 6$.',
    'Nguyên lý Dirichlet tổng quát: đặt $N$ vật vào $b$ hộp thì luôn có hộp chứa ít nhất $\\lceil N/b \\rceil$ vật; để chắc chắn có $\\ge m$ vật cùng hộp cần tối thiểu $b(m - 1) + 1$ vật.',
    ['4. Nguyên Lý Dirichlet', 'Tuần 6 · 4. Nguyên lý Dirichlet tổng quát'],
    'Thang điểm nguyên từ $0$ đến $10$ gồm $11$ giá trị ($0, 1, 2, \\dots, 10$), tức $b = 11$ chuồng.',
    'Trường hợp xấu nhất chưa đạt $6$ sinh viên cùng điểm là mỗi mức điểm có tối đa $5$ sinh viên: $11 \\times 5 = 55$ sinh viên.',
    'Thêm $1$ sinh viên nữa thì $\\lceil 56/11 \\rceil = 6$, chắc chắn có ít nhất $6$ sinh viên cùng điểm. Đáp số là $56$.');

  add(6, 9, 'Theo định lý Erdős–Szekeres (ứng dụng nguyên lý Dirichlet về dãy con đơn điệu), một dãy gồm ít nhất bao nhiêu số thực đôi một phân biệt thì chắc chắn chứa một dãy con tăng ngặt hoặc giảm ngặt có độ dài $5$?',
    ['$17$ số thực phân biệt (vì với $n = 4$, mọi dãy gồm $n^2 + 1 = 17$ số thực phân biệt đều có dãy con đơn điệu dài $n + 1 = 5$)',
     '$16$ số thực phân biệt (vì chỉ cần $n^2 = 16$ số để tạo $4$ nhóm độ dài $4$)',
     '$26$ số thực phân biệt (vì áp dụng công thức $k^2 + 1$ với $k = 5$ cho $5^2 + 1 = 26$)',
     '$10$ số thực phân biệt (vì chia làm hai loại tăng và giảm nên cần $2 \\times 5 = 10$ số)'],
    'Nhớ định lý trên slide: mọi dãy gồm $n^2 + 1$ số thực phân biệt chứa dãy con tăng ngặt hoặc giảm ngặt độ dài $n + 1$. Với độ dài yêu cầu là $5$, giá trị $n$ bằng mấy?',
    'Gán mỗi phần tử $a_k$ cặp $(i_k, d_k)$ là độ dài dãy tăng và giảm dài nhất bắt đầu từ $a_k$; nếu không có dãy nào dài $n + 1$ thì chỉ có tối đa $n^2$ cặp giá trị khác nhau.',
    ['4. Nguyên Lý Dirichlet', 'Tuần 6 · 4. Dãy con đơn điệu (Erdős–Szekeres)'],
    'Định lý phát biểu: mọi dãy gồm $n^2 + 1$ số thực phân biệt chứa dãy con đơn điệu (tăng ngặt hoặc giảm ngặt) dài $n + 1$.',
    'Để dãy con dài $n + 1 = 5$, ta lấy $n = 4$, suy ra cần $n^2 + 1 = 4^2 + 1 = 17$ số.',
    'Với $16$ số vẫn có thể tránh được dãy đơn điệu dài $5$, ví dụ dãy $(4,3,2,1,8,7,6,5,12,11,10,9,16,15,14,13)$ chỉ có dãy con tăng/giảm dài nhất bằng $4$.');

  add(6, 10, 'Để chứng minh rằng trong $n + 1$ số nguyên dương đôi một khác nhau không vượt quá $2n$, luôn tồn tại hai số mà số này chia hết cho số kia, cách lập $n$ "chuồng" chuẩn xác nhất là gì?',
    ['Phân tích mỗi số thành dạng $a = 2^k \\cdot q$ với $q$ lẻ thuộc $\\{1, 3, \\dots, 2n-1\\}$ và xếp các số có cùng phần lẻ $q$ vào chung một chuồng',
     'Chia tập $\\{1, 2, \\dots, 2n\\}$ thành $n$ cặp số liên tiếp $\\{1,2\\}, \\{3,4\\}, \\dots, \\{2n-1, 2n\\}$ làm $n$ chuồng',
     'Xếp mỗi số vào $n$ chuồng theo số dư của nó khi chia cho $n$ ($0, 1, \\dots, n-1$)',
     'Chia tập $\\{1, 2, \\dots, 2n\\}$ thành $n$ cặp có tổng bằng $2n + 1$: $\\{1, 2n\\}, \\{2, 2n-1\\}, \\dots, \\{n, n+1\\}$'],
    'Hai số khác nhau có cùng tính chất gì thì số nhỏ chắc chắn là ước của số lớn?',
    'Tách hết thừa số $2$ khỏi mỗi số $a = 2^k q$ ($q$ lẻ): trong $[1, 2n]$ chỉ có đúng $n$ số lẻ nên hai trong $n + 1$ số phải có cùng phần lẻ $q$, suy ra một số chia hết cho số kia.',
    ['Câu 2: Hai số chia hết cho nhau', 'Tuần 6 · 6. Câu 2: Hai số chia hết cho nhau'],
    'Mọi số nguyên dương $a \\le 2n$ đều viết duy nhất dưới dạng $a = 2^k \\cdot q$ với $k \\ge 0$ và $q$ lẻ, $1 \\le q \\le 2n - 1$.',
    'Chỉ có đúng $n$ giá trị phần lẻ $q$ trong $[1, 2n]$ (làm $n$ chuồng), nên trong $n + 1$ số được chọn có hai số cùng phần lẻ: $a_i = 2^{k_i} q$ và $a_j = 2^{k_j} q$.',
    'Nếu $k_i \\lt k_j$ thì $a_j / a_i = 2^{k_j - k_i} \\in \\mathbb{Z}$ nên $a_i \\mid a_j$. (Lưu ý: $n$ cặp liên tiếp dùng để chứng minh có hai số nguyên tố cùng nhau; số dư $\\bmod n$ dùng cho bài bội toàn chữ số $0, 1$.)');

// --- Tuần 7: Hoán vị, Chỉnh hợp, Tổ hợp, Dạng lặp & Hệ số nhị thức (9 câu: 5 điền số, 4 trắc nghiệm) ---
  add(7, 1, 'Có bao nhiêu hoán vị của $8$ chữ cái $A, B, C, D, E, F, G, H$ chứa đồng thời cả hai xâu con liên tiếp $BA$ và $FGH$ (đúng thứ tự)?', 120,
    'Dán chặt khối $[BA]$ thành $1$ vật và khối $[FGH]$ thành $1$ vật, rồi đếm tổng số vật cần hoán vị.',
    'Khi các phần tử phải đứng liền nhau đúng thứ tự cho trước, ta gộp mỗi khối thành một đối tượng duy nhất rồi tính hoán vị.',
    ['Câu 3: Hoán vị ABCDEFGH chứa xâu ABC', 'Tuần 7 · 1. Câu 3: Hoán vị chứa xâu con (dán khối)'],
    'Hai xâu $BA$ và $FGH$ không dùng chung chữ cái nào nên có thể dán độc lập thành hai khối $[BA]$ và $[FGH]$.',
    'Cùng với $3$ chữ cái rời $C, D, E$, ta có tổng cộng $2 + 3 = 5$ đối tượng phân biệt: $[BA], [FGH], C, D, E$.',
    'Số hoán vị của $5$ đối tượng là $5! = 120$.');

  add(7, 2, 'Một câu lạc bộ có $25$ thành viên. So sánh hai bài toán: (a) Chọn $4$ thành viên vào ủy ban thường trực (vai trò như nhau); (b) Chọn $4$ thành viên giữ $4$ chức vụ khác nhau gồm Chủ tịch, Phó chủ tịch, Thư ký và Thủ quỹ (mỗi người giữ đúng một chức vụ). Cặp kết quả đúng cho (a) và (b) là:',
    ['(a) $C(25, 4) = 12650$ cách; (b) $P(25, 4) = 303600$ cách',
     '(a) $P(25, 4) = 303600$ cách; (b) $C(25, 4) = 12650$ cách',
     '(a) $C(25, 4) = 12650$ cách; (b) $25^4 = 390625$ cách',
     '(a) $C(25, 4) = 12650$ cách; (b) $4! \\cdot 25 = 600$ cách'],
    'Đổi chỗ $4$ người được chọn có tạo ra phương án mới ở câu (a) hay ở câu (b)?',
    'Chọn không kể thứ tự dùng tổ hợp $C(n, r)$; chọn có phân biệt vị trí/chức vụ (không lặp) dùng chỉnh hợp $P(n, r) = r!\\,C(n, r)$.',
    ['Câu 6: Câu lạc bộ 25 thành viên', 'Tuần 7 · 2. Câu 6: Phân biệt Tổ hợp & Chỉnh hợp'],
    'Ở (a), $4$ thành viên ủy ban bình đẳng (không thứ tự) nên số cách là $C(25, 4) = \\frac{25 \\times 24 \\times 23 \\times 22}{4!} = 12650$.',
    'Ở (b), $4$ chức vụ phân biệt và mỗi người chỉ giữ một chức nên là chỉnh hợp: $P(25, 4) = 25 \\times 24 \\times 23 \\times 22 = 303600$.',
    'Kiểm tra quan hệ: $P(25, 4) = 4! \\times C(25, 4) = 24 \\times 12650 = 303600$.');

  add(7, 3, 'Có bao nhiêu xâu nhị phân độ dài $10$ chứa ít nhất $7$ bit $1$?', 176,
    'Chia theo số lượng bit $1$ có thể có ($7, 8, 9$ hoặc $10$), mỗi trường hợp chọn vị trí đặt bit $1$ bằng tổ hợp.',
    'Số xâu nhị phân độ dài $n$ chứa đúng $k$ bit $1$ bằng $C(n, k)$; điều kiện "ít nhất" được tách thành tổng các trường hợp rời nhau.',
    ['2. Tổ Hợp — Chọn Mà Không Quan Tâm Thứ Tự', 'Tuần 7 · 2. Tổ hợp đếm xâu nhị phân'],
    'Số xâu độ dài $10$ có đúng $k$ bit $1$ là $C(10, k)$ (chọn $k$ vị trí trong $10$ vị trí để điền $1$, còn lại điền $0$).',
    'Với ít nhất $7$ bit $1$, ta xét $k \\in \\{7, 8, 9, 10\\}$: $C(10, 7) = 120$, $C(10, 8) = 45$, $C(10, 9) = 10$, $C(10, 10) = 1$.',
    'Cộng các trường hợp rời nhau: $120 + 45 + 10 + 1 = 176$.');

  add(7, 4, 'Xét hai phép đếm có lặp sau: (I) Từ bình kín chứa $12$ quả bóng đánh số phân biệt, lấy lần lượt $3$ quả có thứ tự và bỏ lại bình sau mỗi lần lấy; (II) Từ cửa hàng có $4$ loại bánh quy (mỗi loại rất nhiều hộp giống nhau), chọn mua $6$ hộp không quan tâm thứ tự. Cặp kết quả đúng cho (I) và (II) là:',
    ['(I) Chỉnh hợp lặp: $12^3 = 1728$; (II) Tổ hợp lặp: $C(4 + 6 - 1, 6) = 84$',
     '(I) Chỉnh hợp không lặp: $P(12, 3) = 1320$; (II) Tổ hợp lặp: $C(4 + 6 - 1, 6) = 84$',
     '(I) Chỉnh hợp lặp: $12^3 = 1728$; (II) Chỉnh hợp lặp: $4^6 = 4096$',
     '(I) Tổ hợp lặp: $C(12 + 3 - 1, 3) = 364$; (II) Tổ hợp lặp: $C(4 + 6 - 1, 6) = 84$'],
    'Cả hai bài đều cho phép lặp lại, nhưng bài nào quan tâm đến thứ tự lấy và bài nào chỉ quan tâm số lượng mỗi loại?',
    'Lặp + có thứ tự dùng chỉnh hợp lặp $n^r$; lặp + không thứ tự dùng tổ hợp lặp $C(n + r - 1, r)$ (ngôi sao – vách ngăn).',
    ['3. Chỉnh Hợp Lặp & Tổ Hợp Lặp', 'Tuần 7 · 3. Chỉnh hợp lặp & Tổ hợp lặp'],
    'Ở (I), mỗi lần trong $3$ lần lấy có $12$ lựa chọn độc lập và thứ tự có ý nghĩa $\\implies$ chỉnh hợp lặp $12^3 = 1728$.',
    'Ở (II), chỉ quan tâm mỗi trong $4$ loại chọn mấy hộp ($x_1+x_2+x_3+x_4=6$, $x_i \\ge 0$) $\\implies$ tổ hợp lặp $C(4 + 6 - 1, 6) = C(9, 3) = 84$.');

  add(7, 5, 'Phương trình $x_1 + x_2 + x_3 + x_4 + x_5 = 21$ có bao nhiêu nghiệm nguyên thỏa mãn $x_i \\ge 2$ với mọi $i = 1, 2, 3, 4, 5$?', 1365,
    'Đặt $y_i = x_i - 2 \\ge 0$ để đưa về bài toán đếm nghiệm nguyên không âm quen thuộc.',
    'Gặp cận dưới $x_i \\ge c_i$, ta đổi biến $y_i = x_i - c_i \\ge 0$ rồi dùng công thức tổ hợp lặp $C(n + r\' - 1, r\')$.',
    ['Câu 10: Nghiệm có điều kiện của', 'Tuần 7 · 4. Câu 10: Nghiệm nguyên có chặn dưới'],
    'Đặt $y_i = x_i - 2$ với $i = 1, \\dots, 5$, khi đó mỗi $y_i$ là số nguyên không âm ($y_i \\ge 0$).',
    'Phương trình trở thành $y_1 + y_2 + y_3 + y_4 + y_5 = 21 - 5 \\times 2 = 11$.',
    'Số nghiệm nguyên không âm với $n = 5$ biến và tổng $r\' = 11$ là $C(5 + 11 - 1, 11) = C(15, 4) = \\frac{15 \\times 14 \\times 13 \\times 12}{24} = 1365$.');

  add(7, 6, 'Để đếm số nghiệm nguyên không âm của bất đẳng thức $x_1 + x_2 + x_3 \\le 11$, phương pháp biến bù đưa bài toán về phương trình nào và cho kết quả bao nhiêu?',
    ['Thêm biến bù $x_4 \\ge 0$ để được $x_1 + x_2 + x_3 + x_4 = 11$, cho kết quả $C(14, 3) = 364$ nghiệm',
     'Thêm biến bù $x_4 \\ge 1$ để được $x_1 + x_2 + x_3 + x_4 = 11$, cho kết quả $C(13, 3) = 286$ nghiệm',
     'Giải trực tiếp $x_1 + x_2 + x_3 = 11$ rồi nhân với $3$, cho kết quả $3 \\cdot C(13, 2) = 234$ nghiệm',
     'Đếm các bộ $(x_1, x_2, x_3)$ với mỗi biến từ $0$ đến $11$, cho kết quả $12^3 = 1728$ nghiệm'],
    'Nếu đặt $x_4 = 11 - (x_1 + x_2 + x_3)$, thì $x_4$ nhận giá trị trong miền nào và tương ứng $1$-$1$ với nghiệm bất đẳng thức ra sao?',
    'Bất đẳng thức $x_1 + \\dots + x_n \\le r$ ($x_i \\ge 0$) tương đương $1$-$1$ với phương trình $x_1 + \\dots + x_n + x_{n+1} = r$ ($x_{n+1} \\ge 0$), có $C(n + r, r)$ nghiệm.',
    ['Câu 11: Bất đẳng thức', 'Tuần 7 · 4. Câu 11: Bất đẳng thức nghiệm nguyên không âm'],
    'Đặt biến bù $x_4 = 11 - (x_1 + x_2 + x_3) \\ge 0$ (phần còn thiếu để tổng đủ $11$).',
    'Mỗi nghiệm nguyên không âm của $x_1 + x_2 + x_3 \\le 11$ tương ứng duy nhất với một nghiệm nguyên không âm của $x_1 + x_2 + x_3 + x_4 = 11$.',
    'Áp dụng tổ hợp lặp với $4$ biến và tổng $11$: $C(4 + 11 - 1, 11) = C(14, 3) = \\frac{14 \\times 13 \\times 12}{6} = 364$.');

  add(7, 7, 'Có bao nhiêu xâu ký tự khác nhau có thể tạo thành bằng cách sắp xếp lại tất cả các chữ cái trong từ "MISSISSIPPI"?', 34650,
    'Đếm tổng số chữ cái và số lần lặp của từng chữ cái $M, I, S, P$, rồi áp dụng công thức hoán vị lặp.',
    'Số hoán vị của $n$ phần tử gồm $k$ loại giống nhau có kích thước $n_1, \\dots, n_k$ là $\\frac{n!}{n_1!\\,n_2!\\cdots n_k!}$.',
    ['4. Hoán Vị Lặp', 'Tuần 7 · 4. Hoán vị lặp (xếp chữ cái)'],
    'Từ "MISSISSIPPI" có tổng cộng $n = 11$ chữ cái, gồm: $1$ chữ $M$, $4$ chữ $I$, $4$ chữ $S$ và $2$ chữ $P$.',
    'Theo công thức hoán vị lặp, số xâu phân biệt là $\\frac{11!}{1!\\,4!\\,4!\\,2!} = \\frac{39916800}{1 \\times 24 \\times 24 \\times 2}$.',
    'Rút gọn: $\\frac{39916800}{1152} = 34650$.');

  add(7, 8, 'Sử dụng định lý nhị thức Newton, tìm hệ số của số hạng $x^6 y^9$ trong khai triển của $(5x^2 + 2y^3)^6$.', 20000,
    'Viết số hạng tổng quát $C(6, j)(5x^2)^{6-j}(2y^3)^j$, đồng nhất số mũ của $x$ và $y$ để tìm $j$.',
    'Trong khai triển $(A + B)^n = \\sum_{j=0}^n C(n, j) A^{n-j} B^j$, hệ số của một đơn thức phải tính đủ cả $C(n, j)$ lẫn lũy thừa của các hệ số hằng bên trong $A, B$.',
    ['Câu 12: Hệ số trong khai triển', 'Tuần 7 · 5. Câu 12: Hệ số trong khai triển nhị thức'],
    'Số hạng tổng quát là $C(6, j)(5x^2)^{6-j}(2y^3)^j = C(6, j)\\,5^{6-j}\\,2^j\\,x^{12-2j}\\,y^{3j}$.',
    'Để có $x^6 y^9$, ta giải $12 - 2j = 6$ và $3j = 9$, cả hai đều cho $j = 3$.',
    'Hệ số cần tìm là $C(6, 3) \\cdot 5^3 \\cdot 2^3 = 20 \\times 125 \\times 8 = 20000$.');

  add(7, 9, 'Đồng nhất thức nào sau đây suy ra trực tiếp từ Định lý Vandermonde $C(m + n, r) = \\sum_{k=0}^{r} C(m, r - k) C(n, k)$ khi chọn $m = n$ và $r = n$?',
    ['$C(2n, n) = \\sum_{k=0}^{n} C(n, k)^2$',
     '$C(2n, n) = \\sum_{k=0}^{n} C(n, k)^n$',
     '$C(n + 1, k) = C(n, k - 1) + C(n, k)$',
     '$\\sum_{k=0}^{n} (-1)^k C(n, k) = 0$'],
    'Thay $m = n$ và $r = n$ vào công thức Vandermonde rồi áp dụng tính đối xứng $C(n, n - k) = C(n, k)$.',
    'Đồng nhất thức Vandermonde với $m = n = r$ kết hợp đối xứng tổ hợp cho tổng bình phương các hệ số nhị thức trên hàng $n$ của tam giác Pascal bằng $C(2n, n)$.',
    ['Câu 13: Chứng minh', 'Tuần 7 · 5. Câu 13: Đồng nhất thức Vandermonde & Tam giác Pascal'],
    'Thế $m = n$ và $r = n$ vào định lý Vandermonde: $C(2n, n) = \\sum_{k=0}^{n} C(n, n - k) C(n, k)$.',
    'Do tính đối xứng $C(n, n - k) = C(n, k)$, mỗi số hạng bằng $C(n, k)^2$, suy ra $C(2n, n) = \\sum_{k=0}^{n} C(n, k)^2$.',
    'Cẩn thận lỗi in sai số mũ $n$ thay vì mũ $2$ trên slide gốc; còn $C(n+1, k) = C(n, k-1) + C(n, k)$ là hằng đẳng thức Pascal.');

// --- Tuần 8: Hệ thức truy hồi, Chia để trị / Quy hoạch động & Hàm sinh (9 câu: 5 điền số, 4 trắc nghiệm) ---
  add(8, 1, 'Có bao nhiêu xâu nhị phân độ dài $7$ không chứa hai bit $1$ nào đứng kề nhau?', 34,
    'Gọi $a_n$ là số xâu hợp lệ dài $n$; xét bit cuối là $0$ hoặc hai bit cuối là $01$ để lập truy hồi từ $a_1 = 2, a_2 = 3$.',
    'Xâu nhị phân không có hai bit $1$ kề nhau thỏa hệ thức truy hồi kiểu Fibonacci $a_n = a_{n-1} + a_{n-2}$.',
    ['Câu 1: Đếm xâu nhị phân dài 5', 'Tuần 8 · 1. Câu 1: Truy hồi đếm xâu nhị phân'],
    'Xâu hợp lệ dài $n$ ($n \\ge 3$) hoặc kết thúc bằng $0$ ($a_{n-1}$ cách) hoặc kết thúc bằng $01$ ($a_{n-2}$ cách), nên $a_n = a_{n-1} + a_{n-2}$.',
    'Các giá trị đầu: $a_1 = 2$ ("0", "1"), $a_2 = 3$ ("00", "01", "10").',
    'Tính tiếp: $a_3 = 5$, $a_4 = 8$, $a_5 = 13$, $a_6 = 21$, $a_7 = 21 + 13 = 34$.');

  add(8, 2, 'Một hệ thống coi xâu chữ số thập phân (mỗi ký tự trong $0..9$) là từ mã hợp lệ nếu nó chứa một số chẵn chữ số $0$. Gọi $a_n$ là số từ mã hợp lệ có độ dài $n$ (với $a_1 = 9$). Hệ thức truy hồi đúng cho $a_n$ ($n \\ge 2$) và giá trị $a_3$ là:',
    ['$a_n = 8a_{n-1} + 10^{n-1}$ và $a_3 = 756$',
     '$a_n = 9a_{n-1} + 10^{n-1}$ và $a_3 = 919$',
     '$a_n = 8a_{n-1} + 9^{n-1}$ và $a_3 = 729$',
     '$a_n = 9a_{n-1} + 9^{n-1}$ và $a_3 = 891$'],
    'Xét chữ số cuối khác $0$ ($9$ cách, ghép sau xâu hợp lệ) hoặc bằng $0$ ($1$ cách, ghép sau xâu KHÔNG hợp lệ có $10^{n-1} - a_{n-1}$ xâu).',
    'Phân loại theo ký tự cuối và dùng phần bù cho nhánh không hợp lệ giúp lập hệ thức truy hồi tuyến tính bậc nhất không thuần nhất.',
    ['Câu 2: Từ mã hợp lệ', 'Tuần 8 · 1. Câu 2: Truy hồi đếm từ mã hợp lệ'],
    'Nếu chữ số cuối khác $0$ ($9$ cách), $n-1$ chữ số đầu phải có số chẵn chữ số $0$: $9a_{n-1}$ cách.',
    'Nếu chữ số cuối là $0$ ($1$ cách), $n-1$ chữ số đầu phải có số lẻ chữ số $0$, tức $10^{n-1} - a_{n-1}$ cách.',
    'Cộng hai nhánh: $a_n = 9a_{n-1} + (10^{n-1} - a_{n-1}) = 8a_{n-1} + 10^{n-1}$. Với $a_1 = 9$: $a_2 = 8(9) + 10 = 82$, $a_3 = 8(82) + 100 = 756$.');

  add(8, 3, 'Cho dãy số $\\{a_n\\}$ thỏa mãn hệ thức truy hồi tuyến tính thuần nhất $a_n = 5a_{n-1} - 6a_{n-2}$ với mọi $n \\ge 2$ và điều kiện đầu $a_0 = 2$, $a_1 = 5$. Hãy tính giá trị $a_5$.', 275,
    'Giải phương trình đặc trưng $r^2 - 5r + 6 = 0$ để tìm hai nghiệm phân biệt $r_1, r_2$, rồi xác định hệ số từ $a_0, a_1$.',
    'Hệ thức $a_n = c_1 a_{n-1} + c_2 a_{n-2}$ có hai nghiệm đặc trưng phân biệt $r_1 \\neq r_2$ thì nghiệm tổng quát có dạng $a_n = \\alpha_1 r_1^n + \\alpha_2 r_2^n$.',
    ['1. Kĩ Thuật Truy Hồi', 'Tuần 8 · 1. Giải truy hồi tuyến tính bậc 2 (nghiệm phân biệt)'],
    'Phương trình đặc trưng: $r^2 - 5r + 6 = (r - 2)(r - 3) = 0 \\implies r_1 = 2, r_2 = 3$. Do đó $a_n = \\alpha_1 2^n + \\alpha_2 3^n$.',
    'Thay điều kiện đầu: $a_0 = \\alpha_1 + \\alpha_2 = 2$ và $a_1 = 2\\alpha_1 + 3\\alpha_2 = 5 \\implies \\alpha_1 = 1, \\alpha_2 = 1$, suy ra $a_n = 2^n + 3^n$.',
    'Tính $a_5 = 2^5 + 3^5 = 32 + 243 = 275$ (kiểm tra truy hồi trực tiếp: $a_2=13, a_3=35, a_4=97, a_5=275$).');

  add(8, 4, 'Tìm công thức tổng quát của dãy số $\\{a_n\\}$ thỏa mãn hệ thức truy hồi tuyến tính thuần nhất $a_n = 6a_{n-1} - 9a_{n-2}$ ($n \\ge 2$) với điều kiện đầu $a_0 = 1$, $a_1 = 6$.',
    ['$a_n = (1 + n)3^n$',
     '$a_n = (1 + 2n)3^n$',
     '$a_n = 2 \\cdot 3^n - 1$',
     '$a_n = 3^n + n \\cdot 3^{n-1}$'],
    'Phương trình đặc trưng $r^2 - 6r + 9 = 0$ có nghiệm kép $r_0 = 3$; nhớ nhân thêm thừa số $n$ vào thành phần thứ hai.',
    'Khi phương trình đặc trưng bậc $2$ có nghiệm kép $r_0$, nghiệm tổng quát có dạng $a_n = (\\alpha_1 + \\alpha_2 n)r_0^n$.',
    ['1. Kĩ Thuật Truy Hồi', 'Tuần 8 · 1. Giải truy hồi tuyến tính bậc 2 (nghiệm kép)'],
    'Phương trình đặc trưng $r^2 - 6r + 9 = (r - 3)^2 = 0$ có nghiệm kép $r_0 = 3$, nên $a_n = (\\alpha_1 + \\alpha_2 n)3^n$.',
    'Thay $n = 0$: $a_0 = \\alpha_1 \\cdot 1 = 1 \\implies \\alpha_1 = 1$. Thay $n = 1$: $a_1 = (1 + \\alpha_2) \\cdot 3 = 6 \\implies \\alpha_2 = 1$.',
    'Vậy $a_n = (1 + n)3^n$. Kiểm tra với $n = 2$: $a_2 = 6(6) - 9(1) = 27 = (1 + 2)3^2$.');

  add(8, 5, 'Cho hệ thức truy hồi tuyến tính không thuần nhất $a_n = 2a_{n-1} + 3$ ($n \\ge 1$) với $a_0 = 1$ (cùng họ với bài toán Tháp Hà Nội $f(n) = 2f(n-1) + 1$). Tính giá trị $a_6$.', 253,
    'Tìm một nghiệm riêng hằng $a_n^{(p)} = c$, cộng với nghiệm thuần nhất $\\alpha \\cdot 2^n$, rồi xác định $\\alpha$ từ $a_0 = 1$.',
    'Nghiệm tổng quát của truy hồi tuyến tính không thuần nhất bằng tổng nghiệm thuần nhất $a_n^{(h)}$ và một nghiệm riêng $a_n^{(p)}$.',
    ['Câu 3: Thỏ 2 và Tháp Hà Nội', 'Tuần 8 · 1. Câu 3: Truy hồi không thuần nhất & Tháp Hà Nội'],
    'Nghiệm thuần nhất của $a_n = 2a_{n-1}$ là $a_n^{(h)} = \\alpha \\cdot 2^n$. Thử nghiệm riêng hằng $a_n^{(p)} = c$: $c = 2c + 3 \\implies c = -3$.',
    'Nghiệm tổng quát là $a_n = \\alpha \\cdot 2^n - 3$. Từ $a_0 = 1 \\implies \\alpha - 3 = 1 \\implies \\alpha = 4$, nên $a_n = 4 \\cdot 2^n - 3 = 2^{n+2} - 3$.',
    'Với $n = 6$: $a_6 = 2^8 - 3 = 256 - 3 = 253$. (Với Tháp Hà Nội $f(n)=2f(n-1)+1, f(1)=1$, cùng phương pháp cho $f(n) = 2^n - 1$.)');

  add(8, 6, 'Theo Định lý Thợ (Master Theorem) cho hệ thức chia để trị $f(n) = a\\,f(n/b) + c\\,n^d$ ($a \\ge 1, b \\gt 1, d \\ge 0$), đánh giá tiệm cận đúng cho hai thuật toán có $T_1(n) = 2T_1(n/2) + n$ và $T_2(n) = 4T_2(n/2) + n$ lần lượt là:',
    ['$T_1(n) = \\Theta(n \\log n)$ và $T_2(n) = \\Theta(n^2)$',
     '$T_1(n) = \\Theta(n)$ và $T_2(n) = \\Theta(n \\log n)$',
     '$T_1(n) = \\Theta(n \\log n)$ và $T_2(n) = \\Theta(n^2 \\log n)$',
     '$T_1(n) = \\Theta(n^2)$ và $T_2(n) = \\Theta(n^4)$'],
    'So sánh số bài toán con $a$ với $b^d$ trong từng hệ thức để chọn nhánh phù hợp của Định lý Thợ.',
    'Định lý Thợ cho $f(n) = a\\,f(n/b) + c\\,n^d$: $\\Theta(n^d)$ nếu $a \\lt b^d$; $\\Theta(n^d \\log n)$ nếu $a = b^d$; $\\Theta(n^{\\log_b a})$ nếu $a \\gt b^d$.',
    ['2. Chia Để Trị & Quy Hoạch Động', 'Tuần 8 · 2. Chia để trị & Định lý Thợ'],
    'Với $T_1(n) = 2T_1(n/2) + n$: $a = 2, b = 2, d = 1$. Vì $a = b^d$ ($2 = 2^1$), suy ra $T_1(n) = \\Theta(n^1 \\log n) = \\Theta(n \\log n)$.',
    'Với $T_2(n) = 4T_2(n/2) + n$: $a = 4, b = 2, d = 1$. Vì $a \\gt b^d$ ($4 \\gt 2^1$), suy ra $T_2(n) = \\Theta(n^{\\log_2 4}) = \\Theta(n^2)$.',
    'Tương tự, tính lũy thừa nhanh $f(n) = f(n/2) + 1$ trên slide có $a = 1, b = 2, d = 0 \\implies a = b^d \\implies \\Theta(\\log n)$.');

  add(8, 7, 'Trong trò chơi lò cò trên đoạn đường dài $6$ mét, mỗi bước người chơi có thể nhảy $1$ mét, $2$ mét hoặc $3$ mét. Có bao nhiêu cách nhảy khác nhau (có phân biệt thứ tự các bước) để tổng độ dài đúng bằng $6$ mét?', 24,
    'Xét bước nhảy cuối cùng dài $1, 2$ hoặc $3$ mét để lập công thức quy hoạch động $f(n) = f(n-1) + f(n-2) + f(n-3)$ từ $f(0) = 1$.',
    'Quy hoạch động lưu kết quả các bài toán con chồng lấn vào bảng để tính dần $f(n)$ từ các giá trị nhỏ hơn.',
    ['Câu 4: Trò chơi lò cò', 'Tuần 8 · 2. Câu 4: Quy hoạch động (Trò chơi lò cò)'],
    'Gọi $f(n)$ là số cách nhảy đủ $n$ mét. Vì bước cuối dài $1, 2$ hoặc $3$ mét nên $f(n) = f(n-1) + f(n-2) + f(n-3)$ với $n \\ge 3$.',
    'Các giá trị cơ sở: $f(0) = 1$ (đứng yên), $f(1) = 1$, $f(2) = 2$ ($1+1$ hoặc $2$).',
    'Lập bảng tính dần: $f(3) = 1 + 2 + 1 = 4$, $f(4) = 4 + 2 + 1 = 7$, $f(5) = 7 + 4 + 2 = 13$, $f(6) = 13 + 7 + 4 = 24$.');

  add(8, 8, 'Sử dụng định nghĩa hệ số nhị thức mở rộng $C(u, k) = \\frac{u(u-1)\\cdots(u-k+1)}{k!}$ và khai triển hàm sinh $(1 - x)^{-n}$, giá trị của $C(-3, 3)$ và hệ số của $x^k$ trong khai triển $(1 - x)^{-3}$ lần lượt là:',
    ['$C(-3, 3) = -10$ và hệ số của $x^k$ trong $(1 - x)^{-3}$ là $C(k + 2, 2)$',
     '$C(-3, 3) = 10$ và hệ số của $x^k$ trong $(1 - x)^{-3}$ là $(-1)^k C(k + 2, 2)$',
     '$C(-3, 3) = -10$ và hệ số của $x^k$ trong $(1 - x)^{-3}$ là $C(k + 3, 3)$',
     '$C(-3, 3) = -20$ và hệ số của $x^k$ trong $(1 - x)^{-3}$ là $C(k + 2, 2)$'],
    'Tính trực tiếp $C(-3, 3) = \\frac{(-3)(-4)(-5)}{3!}$, và nhớ rằng $(1 - x)^{-n} = \\sum_{k=0}^{\\infty} C(-n, k)(-x)^k$ làm hai dấu $(-1)^k$ triệt tiêu nhau.',
    'Hệ số nhị thức mở rộng thỏa $C(-n, k) = (-1)^k C(n + k - 1, k)$, nhờ đó $(1 - x)^{-n} = \\sum_{k=0}^{\\infty} C(n + k - 1, k) x^k$.',
    ['Câu 5: Tính', 'Tuần 8 · 3. Câu 5: Hệ số nhị thức mở rộng & Hàm sinh'],
    'Theo định nghĩa: $C(-3, 3) = \\frac{(-3)(-4)(-5)}{3!} = \\frac{-60}{6} = -10$ (khớp $(-1)^3 C(3 + 3 - 1, 3) = -C(5, 3) = -10$).',
    'Với $(1 - x)^{-3} = \\sum_{k=0}^{\\infty} C(-3, k)(-x)^k = \\sum_{k=0}^{\\infty} (-1)^k C(k + 2, k) (-1)^k x^k = \\sum_{k=0}^{\\infty} C(k + 2, 2) x^k$.',
    'Do hai thừa số $(-1)^k$ triệt tiêu nên mọi hệ số của $(1 - x)^{-3}$ đều dương và bằng $C(k + 2, 2)$.');

  add(8, 9, 'Dùng hàm sinh để đếm số nghiệm nguyên của phương trình $e_1 + e_2 + e_3 = 12$ thỏa mãn đồng thời $1 \\le e_1 \\le 4$, $2 \\le e_2 \\le 5$ và $3 \\le e_3 \\le 6$.', 10,
    'Đổi biến $y_1 = e_1 - 1, y_2 = e_2 - 2, y_3 = e_3 - 3$ để mỗi $y_i \\in [0, 3]$, rồi tìm hệ số của $x^6$ trong $(1 + x + x^2 + x^3)^3 = \\left(\\frac{1 - x^4}{1 - x}\\right)^3$.',
    'Bài toán đếm nghiệm nguyên có cả chặn dưới lẫn chặn trên được chuyển thành tìm hệ số $[x^R]$ trong tích các chuỗi hình học hữu hạn $\\frac{1 - x^{u_i + 1}}{1 - x}$.',
    ['Câu 6: Đếm bằng hàm sinh', 'Tuần 8 · 3. Câu 6: Dùng hàm sinh giải bài toán đếm có chặn trên'],
    'Đặt $y_1 = e_1 - 1$, $y_2 = e_2 - 2$, $y_3 = e_3 - 3$. Khi đó $0 \\le y_i \\le 3$ và $y_1 + y_2 + y_3 = 12 - (1 + 2 + 3) = 6$.',
    'Số nghiệm là hệ số của $x^6$ trong $(1 + x + x^2 + x^3)^3 = (1 - x^4)^3 (1 - x)^{-3} = (1 - 3x^4 + 3x^8 - x^{12}) \\sum_{k=0}^{\\infty} C(k + 2, 2) x^k$.',
    'Lấy hệ số của $x^6$ (chỉ $1 \\cdot x^6$ và $-3x^4 \\cdot x^2$ đóng góp): $C(6 + 2, 2) - 3 C(2 + 2, 2) = C(8, 2) - 3 C(4, 2) = 28 - 18 = 10$.');

// --- Tuần 9: Lý thuyết đồ thị cơ bản, Ma trận kề, Đẳng cấu, Liên thông, Euler & Hamilton (10 câu: 4 điền số, 6 trắc nghiệm) ---
  add(9, 1, 'Để mô hình hóa tất cả các thư điện tử (email) được gửi trong một mạng lưới công ty — biết mỗi email có rõ người gửi và người nhận, một người có thể gửi nhiều email khác nhau cho cùng một người và cũng có thể tự gửi email cho chính mình — mô hình đồ thị phù hợp nhất là:',
    ['Đa đồ thị có hướng có khuyên (Directed multigraph with loops)',
     'Đơn đồ thị có hướng (Simple directed graph)',
     'Đa đồ thị vô hướng không khuyên (Undirected multigraph)',
     'Đơn đồ thị vô hướng (Simple undirected graph)'],
    'Kiểm tra lần lượt ba tiêu chí: quan hệ gửi–nhận có phân biệt chiều không, có nhiều cạnh giữa cùng cặp đỉnh không, và có cạnh nối đỉnh với chính nó không?',
    'Chọn mô hình đồ thị dựa trên $3$ thuộc tính độc lập: hướng cạnh (vô hướng/có hướng), đa cạnh (cho phép hay không) và khuyên (cho phép hay không).',
    ['Phân loại các mô hình đồ thị', 'Tuần 9 · 1. Phân loại các mô hình đồ thị'],
    'Mỗi email đi từ người gửi đến người nhận nên cạnh phải có hướng.',
    'Một người có thể gửi nhiều email cho cùng một người nên cần cho phép đa cạnh; việc tự gửi email cho chính mình tương ứng với khuyên (loop).',
    'Do đó mô hình phù hợp nhất là đa đồ thị có hướng có khuyên.');

  add(9, 2, 'Liệu có tồn tại một đơn đồ thị vô hướng gồm $15$ đỉnh mà mọi đỉnh đều có bậc bằng $5$ hay không? Vì sao?',
    ['Không tồn tại, vì tổng bậc các đỉnh là $15 \\times 5 = 75$ (số lẻ), mâu thuẫn với Định lý bắt tay $\\sum \\deg(v) = 2|E|$',
     'Có tồn tại, vì $5 \\le 15 - 1 = 14$ nên mỗi đỉnh đủ chỗ nối với $5$ đỉnh khác mà không tạo khuyên hay đa cạnh',
     'Có tồn tại, đồ thị đó sẽ có $37$ cạnh nối giữa hai đỉnh phân biệt và $1$ khuyên',
     'Không tồn tại, vì mọi đơn đồ thị vô hướng chính quy đều phải có số đỉnh là số chẵn'],
    'Tính tổng bậc của cả $15$ đỉnh rồi kiểm tra tính chẵn lẻ theo Định lý bắt tay.',
    'Theo Định lý bắt tay $\\sum_{v \\in V} \\deg(v) = 2|E|$, tổng bậc của mọi đồ thị vô hướng luôn là số chẵn (nên số đỉnh bậc lẻ luôn chẵn).',
    ['2. Thuật ngữ cơ bản trên Đồ thị vô hướng', 'Tuần 9 · 2. Bậc đỉnh & Định lý bắt tay'],
    'Nếu đồ thị tồn tại thì tổng bậc tất cả $15$ đỉnh là $\\sum_{v \\in V} \\deg(v) = 15 \\times 5 = 75$.',
    'Theo Định lý bắt tay, $\\sum_{v \\in V} \\deg(v) = 2|E|$ bắt buộc phải là một số chẵn, còn $75$ là số lẻ — vô lý.',
    'Lưu ý rằng một đơn đồ thị chính quy bậc chẵn trên số đỉnh lẻ vẫn tồn tại bình thường (ví dụ $C_5$ có $5$ đỉnh bậc $2$), chỉ có số đỉnh bậc lẻ mới không được phép lẻ.');

  add(9, 3, 'Cho đồ thị có hướng $G = (V, E)$ gồm $6$ đỉnh $\\{a, b, c, d, e, f\\}$. Biết bậc ra của các đỉnh lần lượt là $\\deg^+(a) = 2$, $\\deg^+(b) = 3$, $\\deg^+(c) = 1$, $\\deg^+(d) = 4$, $\\deg^+(e) = 0$, $\\deg^+(f) = 2$, và bậc vào của $5$ đỉnh đầu là $\\deg^-(a) = 1$, $\\deg^-(b) = 2$, $\\deg^-(c) = 3$, $\\deg^-(d) = 2$, $\\deg^-(e) = 1$. Tính bậc vào $\\deg^-(f)$ của đỉnh $f$.', 3,
    'So sánh tổng bậc vào với tổng bậc ra của toàn bộ đồ thị có hướng.',
    'Trong mọi đồ thị có hướng, mỗi cạnh có hướng đóng góp $1$ vào tổng bậc ra và $1$ vào tổng bậc vào nên $\\sum_{v \\in V} \\deg^-(v) = \\sum_{v \\in V} \\deg^+(v) = |E|$.',
    ['3. Thuật ngữ cơ bản trên Đồ thị có hướng', 'Tuần 9 · 3. Bậc vào, bậc ra trên đồ thị có hướng'],
    'Tổng bậc ra của $G$ bằng số cạnh $|E|$: $\\sum \\deg^+(v) = 2 + 3 + 1 + 4 + 0 + 2 = 12$.',
    'Tổng bậc vào cũng phải bằng $12$: $(1 + 2 + 3 + 2 + 1) + \\deg^-(f) = 9 + \\deg^-(f) = 12$.',
    'Suy ra $\\deg^-(f) = 12 - 9 = 3$.');

  add(9, 4, 'Đồ thị siêu khối $5$-chiều $Q_5$ (các đỉnh là mọi xâu nhị phân độ dài $5$, hai đỉnh kề nhau khi và chỉ khi hai xâu khác nhau đúng $1$ bit) có bao nhiêu cạnh?', 80,
    'Đếm số đỉnh của $Q_5$, xác định bậc của mỗi đỉnh, rồi áp dụng Định lý bắt tay $|E| = \\frac{1}{2} \\sum \\deg(v)$.',
    'Đồ thị siêu khối $Q_n$ có $2^n$ đỉnh, mọi đỉnh đều có bậc $n$, nên số cạnh bằng $n \\cdot 2^{n-1}$.',
    ['4.3. Đồ thị siêu khối', 'Tuần 9 · 4.3. Đồ thị siêu khối Qₙ & các họ đặc biệt'],
    'Số đỉnh của $Q_5$ bằng số xâu nhị phân độ dài $5$: $|V| = 2^5 = 32$.',
    'Từ mỗi xâu độ dài $5$, ta có đúng $5$ cách đảo đúng $1$ bit để sang đỉnh kề, nên mỗi đỉnh có bậc $\\deg(v) = 5$.',
    'Theo Định lý bắt tay: $|E| = \\frac{32 \\times 5}{2} = 5 \\cdot 2^4 = 80$ cạnh. (Ôn nhanh các họ khác: $K_n$ có $\\frac{n(n-1)}{2}$ cạnh, $C_n$ có $n$ cạnh, $W_n$ có $n+1$ đỉnh và $2n$ cạnh, $K_{m,n}$ có $mn$ cạnh.)');

  add(9, 5, 'Xét $4$ đồ thị sau: $K_3$, chu trình $C_6$, đồ thị bánh xe $W_4$ (gồm chu trình $C_4$ và $1$ đỉnh tâm nối với tất cả $4$ đỉnh của $C_4$) và siêu khối $Q_3$. Nhóm nào chỉ gồm các đồ thị phân đôi?',
    ['$C_6$ và $Q_3$',
     '$C_6$ và $W_4$',
     '$K_3$, $C_6$ và $Q_3$',
     'Chỉ có $C_6$'],
    'Dùng định lý nhận biết: một đơn đồ thị là đồ thị phân đôi khi và chỉ khi nó không chứa chu trình nào có độ dài lẻ.',
    'Đơn đồ thị $G$ là phân đôi $\\iff$ tô được $2$ màu hợp lệ $\\iff$ không chứa chu trình độ dài lẻ.',
    ['4.4. Đồ thị phân đôi & Định lý nhận biết', 'Tuần 9 · 4.4. Đồ thị phân đôi & chu trình lẻ'],
    '$K_3$ chính là chu trình độ dài $3$ (lẻ), còn $W_4$ chứa nhiều tam giác nối đỉnh tâm với hai đỉnh kề trên $C_4$, nên cả $K_3$ và $W_4$ đều không phân đôi.',
    '$C_6$ chỉ có một chu trình duy nhất độ dài $6$ (chẵn) nên phân đôi thành $\\{v_1, v_3, v_5\\}$ và $\\{v_2, v_4, v_6\\}$.',
    '$Q_3$ phân đôi thành tập các xâu có số bit $1$ chẵn và tập các xâu có số bit $1$ lẻ (vì mỗi cạnh đổi đúng $1$ bit nên luôn nối hai tập khác nhau).');

  add(9, 6, 'Cho đồ thị đầy đủ $K_4$ gồm $4$ đỉnh $\\{v_1, v_2, v_3, v_4\\}$ với ma trận kề $A$ ($a_{ii} = 0$ và $a_{ij} = 1$ với mọi $i \\neq j$). Sử dụng định lý đếm đường đi bằng lũy thừa ma trận kề $A^k$, có bao nhiêu đường đi độ dài $3$ từ đỉnh $v_1$ đến đỉnh $v_2$?', 7,
    'Tính $A^2 = A \\cdot A$ rồi tính phần tử hàng $1$ cột $2$ của $A^3 = A^2 \\cdot A$ (hoặc đếm trực tiếp theo tính đối xứng của $K_4$).',
    'Số đường đi độ dài $r$ từ đỉnh $v_i$ đến đỉnh $v_j$ trong đồ thị có ma trận kề $A$ đúng bằng phần tử $(A^r)_{ij}$.',
    ['6.2. Ma trận kề', 'Tuần 9 · 6.2. Ma trận kề & đếm đường đi bằng Aᵏ'],
    'Với $K_4$, mọi cặp đỉnh phân biệt có $2$ đỉnh chung kề cả hai và mỗi đỉnh có $3$ đỉnh kề, nên $A^2$ có các phần tử đường chéo bằng $3$ và ngoài đường chéo bằng $2$.',
    'Tính phần tử hàng $1$, cột $2$ của $A^3 = A^2 \\cdot A$: $(A^3)_{12} = (A^2)_{11} A_{12} + (A^2)_{12} A_{22} + (A^2)_{13} A_{32} + (A^2)_{14} A_{42}$.',
    'Thay số: $(A^3)_{12} = 3 \\cdot 1 + 2 \\cdot 0 + 2 \\cdot 1 + 2 \\cdot 1 = 3 + 0 + 2 + 2 = 7$ đường đi độ dài $3$.');

  add(9, 7, 'Cho hai đơn đồ thị vô hướng $G$ và $H$ cùng có $6$ đỉnh và $7$ cạnh: $G$ trên $\\{u_1, \\dots, u_6\\}$ có tập cạnh $\\{\\{u_1,u_2\\}, \\{u_2,u_3\\}, \\{u_3,u_4\\}, \\{u_4,u_5\\}, \\{u_5,u_6\\}, \\{u_6,u_1\\}, \\{u_1,u_3\\}\\}$; $H$ trên $\\{v_1, \\dots, v_6\\}$ có tập cạnh $\\{\\{v_1,v_2\\}, \\{v_2,v_3\\}, \\{v_3,v_4\\}, \\{v_4,v_5\\}, \\{v_5,v_6\\}, \\{v_6,v_1\\}, \\{v_1,v_4\\}\\}$. Hai đồ thị $G$ và $H$ có đẳng cấu với nhau không?',
    ['Không đẳng cấu, vì dù cùng có dãy bậc $(3, 3, 2, 2, 2, 2)$, $G$ chứa chu trình độ dài $3$ ($u_1$-$u_2$-$u_3$-$u_1$) còn $H$ không chứa chu trình độ dài $3$',
     'Đẳng cấu, vì cả hai đều liên thông, có $6$ đỉnh, $7$ cạnh và cùng dãy bậc $(3, 3, 2, 2, 2, 2)$',
     'Không đẳng cấu, vì $G$ có một đỉnh bậc $4$ trong khi bậc lớn nhất của $H$ là $3$',
     'Không đẳng cấu, vì $G$ liên thông còn $H$ bị tách thành $2$ thành phần liên thông'],
    'Cùng số đỉnh, số cạnh và dãy bậc chưa đủ để kết luận đẳng cấu; hãy kiểm tra bất biến số chu trình độ dài $3$ (tam giác) của $G$ và $H$.',
    'Hai đồ thị đẳng cấu phải bảo toàn mọi bất biến đồ thị (số đỉnh, số cạnh, dãy bậc, và số chu trình đơn độ dài $k$ với mọi $k$).',
    ['7. Đẳng cấu đồ thị', 'Tuần 9 · 7. Đẳng cấu đồ thị & các bất biến'],
    'Kiểm tra bậc: trong $G$, $\\deg(u_1) = \\deg(u_3) = 3$, các đỉnh còn lại bậc $2$; trong $H$, $\\deg(v_1) = \\deg(v_4) = 3$, các đỉnh còn lại bậc $2$. Cả hai có cùng dãy bậc $(3, 3, 2, 2, 2, 2)$.',
    'Tuy nhiên, dây cung $\\{u_1, u_3\\}$ trong $G$ tạo thành tam giác $u_1 - u_2 - u_3 - u_1$ (chu trình độ dài $3$).',
    'Trong $H$, dây cung $\\{v_1, v_4\\}$ nối hai đỉnh đối diện trên $C_6$ chỉ tạo các chu trình độ dài $4$ và $6$ (không có tam giác). Vì khác bất biến chu trình độ dài $3$, $G$ và $H$ không đẳng cấu.');

  add(9, 8, 'Cho đồ thị phân đôi đầy đủ $K_{3,5}$ (gồm hai tập đỉnh rời nhau $V_1$ có $3$ đỉnh và $V_2$ có $5$ đỉnh, mọi đỉnh thuộc $V_1$ đều nối cạnh với mọi đỉnh thuộc $V_2$). Độ liên thông đỉnh $\\kappa(K_{3,5})$ (số đỉnh ít nhất cần xóa để đồ thị mất liên thông) bằng bao nhiêu?', 3,
    'Nhớ bất đẳng thức $\\kappa(G) \\le \\min_{v \\in V} \\deg(v)$ và thử kiểm tra xem xóa ít hơn $3$ đỉnh có làm $K_{3,5}$ mất liên thông được không.',
    'Với đồ thị phân đôi đầy đủ $K_{m,n}$, độ liên thông đỉnh và độ liên thông cạnh đều bằng bậc nhỏ nhất: $\\kappa(K_{m,n}) = \\lambda(K_{m,n}) = \\min(m, n)$.',
    ['8. Đường đi và Tính liên thông', 'Tuần 9 · 8. Tính liên thông & độ liên thông đỉnh'],
    'Trong $K_{3,5}$, mỗi đỉnh thuộc $V_2$ có bậc $3$ và mỗi đỉnh thuộc $V_1$ có bậc $5$, nên bậc nhỏ nhất là $\\delta = 3$. Suy ra $\\kappa(K_{3,5}) \\le 3$.',
    'Xóa toàn bộ $3$ đỉnh của $V_1$ để lại $5$ đỉnh cô lập thuộc $V_2$ (không liên thông), nên $3$ đỉnh là đủ để tách đồ thị.',
    'Nếu chỉ xóa tối đa $2$ đỉnh thì vẫn còn ít nhất $1$ đỉnh ở $V_1$ và ít nhất $3$ đỉnh ở $V_2$, mọi đỉnh còn lại đều nối thông qua nhau (liên thông). Vậy $\\kappa(K_{3,5}) = 3$.');

  add(9, 9, 'Cho đơn đồ thị vô hướng liên thông $G$ gồm $5$ đỉnh $\\{a, b, c, d, e\\}$ và $8$ cạnh: $\\{a,b\\}, \\{a,c\\}, \\{a,d\\}, \\{b,c\\}, \\{b,d\\}, \\{c,d\\}, \\{c,e\\}, \\{d,e\\}$. Khẳng định nào sau đây đúng về tính chất Euler của $G$?',
    ['$G$ không có chu trình Euler, nhưng có đường đi Euler với hai đầu mút là $a$ và $b$',
     '$G$ có chu trình Euler vì đồ thị liên thông và mọi đỉnh đều có bậc lớn hơn hoặc bằng $2$',
     '$G$ không có cả chu trình Euler lẫn đường đi Euler vì có hai đỉnh bậc lẻ',
     '$G$ có đường đi Euler bắt đầu tại $c$ và kết thúc tại $d$'],
    'Tính chính xác bậc của từng đỉnh $a, b, c, d, e$ rồi đối chiếu với định lý Euler về số đỉnh bậc lẻ.',
    'Đa đồ thị liên thông có chu trình Euler $\\iff$ mọi đỉnh đều bậc chẵn; có đường đi Euler (không khép kín) $\\iff$ có đúng $2$ đỉnh bậc lẻ (là hai đầu mút của đường đi).',
    ['9.1. Chu trình Euler và Đường đi Euler', 'Tuần 9 · 9.1. Điều kiện Chu trình & Đường đi Euler'],
    'Tính bậc từng đỉnh từ $8$ cạnh: $\\deg(a) = 3$, $\\deg(b) = 3$, $\\deg(c) = 4$, $\\deg(d) = 4$, $\\deg(e) = 2$ (tổng bậc $= 16 = 2 \\times 8$).',
    'Đồ thị liên thông và có đúng $2$ đỉnh bậc lẻ là $a$ và $b$, nên không tồn tại chu trình Euler nhưng tồn tại đường đi Euler đi từ $a$ đến $b$ (hoặc từ $b$ đến $a$).',
    'Một đường đi Euler cụ thể qua đủ $8$ cạnh là: $a - b - c - e - d - c - a - d - b$.');

  add(9, 10, 'Cho đơn đồ thị vô hướng $G$ gồm $6$ đỉnh $\\{v_1, v_2, v_3, v_4, v_5, v_6\\}$ và $9$ cạnh: $\\{v_1,v_2\\}, \\{v_2,v_3\\}, \\{v_3,v_4\\}, \\{v_4,v_5\\}, \\{v_5,v_6\\}, \\{v_6,v_1\\}, \\{v_1,v_4\\}, \\{v_2,v_5\\}, \\{v_3,v_6\\}$. Khẳng định nào sau đây là đúng về tính chất Hamilton của $G$?',
    ['Mọi đỉnh của $G$ đều có bậc $3 \\ge 6/2$, nên $G$ thỏa mãn Định lý Dirac và chắc chắn có chu trình Hamilton',
     '$G$ không thỏa mãn Định lý Dirac vì định lý yêu cầu mọi đỉnh phải có bậc lớn hơn hẳn $n/2 = 3$',
     '$G$ chắc chắn không có chu trình Hamilton vì mọi đỉnh của $G$ đều có bậc lẻ',
     'Định lý Dirac là điều kiện cần và đủ nên mọi đơn đồ thị $6$ đỉnh có đỉnh bậc $2$ đều không có chu trình Hamilton'],
    'Tính bậc của mỗi đỉnh trong $G$ ($n = 6$), kiểm tra dấu $\\ge$ trong Định lý Dirac và nhớ phân biệt điều kiện đủ với điều kiện cần và đủ.',
    'Định lý Dirac ($\\deg(v) \\ge n/2$ với mọi $v$) và Định lý Ore ($\\deg(u)+\\deg(v) \\ge n$ với mọi cặp không kề) là các điều kiện ĐỦ để đơn đồ thị $n \\ge 3$ đỉnh có chu trình Hamilton.',
    ['9.2. Chu trình Hamilton và Đường đi Hamilton', 'Tuần 9 · 9.2. Chu trình Hamilton & Định lý Dirac/Ore'],
    'Trong $G$, mỗi đỉnh nằm trên chu trình ngoài $C_6$ ($2$ cạnh) và có thêm $1$ dây cung đối diện nên $\\deg(v_i) = 3$ với mọi $i = 1..6$.',
    'Với $n = 6 \\ge 3$, ta có $\\deg(v) = 3 \\ge n/2 = 3$ với mọi đỉnh (và $\\deg(u)+\\deg(v) = 6 \\ge 6$), nên thỏa mãn cả Dirac lẫn Ore $\\implies G$ chắc chắn có chu trình Hamilton (ví dụ $v_1$-$v_2$-$v_3$-$v_4$-$v_5$-$v_6$-$v_1$).',
    'Chú ý: bậc lẻ chỉ loại trừ chu trình Euler (không liên quan Hamilton), và Dirac/Ore chỉ là điều kiện đủ (ví dụ $C_6$ có mọi đỉnh bậc $2 \\lt 3$ nhưng vẫn có chu trình Hamilton).');

// --- Tuần 10: Dijkstra, Floyd-Warshall, Đồ thị phẳng, Kuratowski & Tô màu đồ thị (9 câu: 5 điền số, 4 trắc nghiệm) ---
  add(10, 1, 'Cho đơn đồ thị vô hướng có trọng số dương $G$ gồm $6$ đỉnh $\\{a, b, c, d, e, z\\}$ với $9$ cạnh và trọng số: $(a,b)=2$, $(a,c)=5$, $(b,c)=2$, $(b,d)=7$, $(c,d)=3$, $(c,e)=6$, $(d,e)=1$, $(d,z)=5$, $(e,z)=2$. Áp dụng thuật toán Dijkstra, tìm độ dài đường đi ngắn nhất từ đỉnh $a$ đến đỉnh $z$.', 10,
    'Khởi tạo $L(a) = 0$, các đỉnh khác bằng $\\infty$; ở mỗi bước chốt đỉnh $u \\notin S$ có nhãn $L(u)$ nhỏ nhất và cập nhật lại nhãn cho các đỉnh kề chưa chốt.',
    'Thuật toán Dijkstra tham lam nạp dần từng đỉnh có khoảng cách tạm thời nhỏ nhất vào tập đã chốt $S$ và nới lỏng các cạnh kề ra ngoài $S$.',
    ['Bài Tập 1: Chạy Thuật Toán Dijkstra', 'Tuần 10 · 4. Bài tập 1: Chạy thuật toán Dijkstra'],
    'Khởi tạo $L(a)=0$. Chốt $a(0)$: $L(b)=2$, $L(c)=5$. Chốt $b(2)$: cập nhật $L(c)=\\min(5, 2+2)=4$, $L(d)=2+7=9$.',
    'Chốt $c(4)$: cập nhật $L(d)=\\min(9, 4+3)=7$, $L(e)=4+6=10$. Chốt $d(7)$: cập nhật $L(e)=\\min(10, 7+1)=8$, $L(z)=7+5=12$.',
    'Chốt $e(8)$: cập nhật $L(z)=\\min(12, 8+2)=10$. Chốt $z(10)$. Đường đi ngắn nhất là $a \\to b \\to c \\to d \\to e \\to z$ có độ dài $2+2+3+1+2 = 10$.');

  add(10, 2, 'Khi chạy thuật toán Dijkstra bắt đầu từ đỉnh $a$ trên đồ thị vô hướng $V = \\{a, b, c, d, e\\}$ với các cạnh trọng số dương $(a,b)=3$, $(a,c)=6$, $(b,c)=2$, $(b,d)=7$, $(c,d)=1$, $(c,e)=4$, $(d,e)=2$, thứ tự các đỉnh được nạp vào tập đã chốt $S$ là gì và vì sao Dijkstra yêu cầu cạnh có trọng số không âm?',
    ['Thứ tự chốt là $a, b, c, d, e$ (với $L(e) = 8$); cần trọng số không âm để đảm bảo một khi đỉnh $u$ đã chốt vào $S$ thì không có đường đi vòng nào qua đỉnh chưa chốt làm giảm $L(u)$',
     'Thứ tự chốt là $a, b, c, e, d$ (với $L(e) = 9$); cần trọng số không âm để tránh tràn số khi cộng dồn',
     'Thứ tự chốt là $a, c, b, d, e$ (với $L(e) = 8$); cần trọng số không âm chỉ để thuật toán đạt độ phức tạp $O(|V|^2)$',
     'Thứ tự chốt là $a, b, d, c, e$ (với $L(e) = 10$); Dijkstra vẫn luôn ra đáp án đúng với mọi cạnh trọng số âm miễn đồ thị không có chu trình âm'],
    'Trace từng bước chọn đỉnh có nhãn nhỏ nhất ngoài $S$, chú ý lúc chốt $c(5)$ thì $L(d)$ giảm xuống $6$ còn $L(e)$ bằng $9$.',
    'Tính đúng đắn của lựa chọn tham lam trong Dijkstra dựa vào tính không giảm của tổng trọng số trên đường đi khi mọi trọng số đều không âm.',
    ['Trace Từng Bước Thuật Toán Dijkstra', 'Tuần 10 · 1. Trace từng bước thuật toán Dijkstra'],
    'Chốt $a(0) \\implies L(b)=3, L(c)=6$. Chốt $b(3) \\implies L(c)=\\min(6, 5)=5, L(d)=10$.',
    'Chốt $c(5) \\implies L(d)=\\min(10, 5+1)=6, L(e)=5+4=9$. Do $6 \\lt 9$, bước kế tiếp chốt $d(6)$ (không phải $e$) và cập nhật $L(e)=\\min(9, 6+2)=8$.',
    'Cuối cùng chốt $e(8)$, vậy thứ tự nạp vào $S$ là $a, b, c, d, e$. Nếu tồn tại cạnh âm, một đường đi vòng qua đỉnh có nhãn tạm lớn hơn có thể quay lại rút ngắn nhãn của đỉnh đã chốt, phá vỡ tính đúng đắn.');

  add(10, 3, 'Cho đồ thị có hướng có trọng số $G$ gồm $4$ đỉnh $\\{1, 2, 3, 4\\}$ với các cung và trọng số: $(1,2)=3$, $(1,4)=10$, $(2,3)=2$, $(2,4)=5$, $(3,4)=1$, $(4,2)=4$, $(3,1)=6$. Áp dụng thuật toán Floyd–Warshall $D^{(k)}[i][j] = \\min\\bigl(D^{(k-1)}[i][j],\\; D^{(k-1)}[i][k] + D^{(k-1)}[k][j]\\bigr)$, tính khoảng cách ngắn nhất từ đỉnh $1$ đến đỉnh $4$, tức $D^{(4)}[1][4]$.', 6,
    'Theo dõi $D^{(k)}[1][4]$ khi lần lượt cho phép đỉnh trung gian là $k = 1, 2, 3, 4$ (chú ý các cung có hướng!).',
    'Thuật toán Floyd–Warshall dùng quy hoạch động xét dần từng đỉnh trung gian $k = 1..n$ để tìm đường đi ngắn nhất giữa mọi cặp đỉnh trong thời gian $\\Theta(|V|^3)$.',
    ['Thuật Toán Floyd-Warshall', 'Tuần 10 · 1. Thuật toán Floyd–Warshall'],
    'Ban đầu ($k = 0$): $D^{(0)}[1][4] = 10$, $D^{(0)}[1][2] = 3$, $D^{(0)}[2][3] = 2$, $D^{(0)}[2][4] = 5$, $D^{(0)}[3][4] = 1$.',
    'Với $k = 2$ (cho phép đi qua đỉnh $2$): $D^{(2)}[1][3] = D^{(1)}[1][2] + D^{(1)}[2][3] = 3 + 2 = 5$, và $D^{(2)}[1][4] = \\min(10, 3 + 5) = 8$.',
    'Với $k = 3$ (cho phép đi qua đỉnh $3$): $D^{(3)}[1][4] = \\min(8, D^{(2)}[1][3] + D^{(2)}[3][4]) = \\min(8, 5 + 1) = 6$. Bước $k = 4$ không làm giảm thêm nên $D^{(4)}[1][4] = 6$ (đường $1 \\to 2 \\to 3 \\to 4$).');

  add(10, 4, 'Một đơn đồ thị phẳng liên thông $G$ có $12$ đỉnh và mọi đỉnh đều có bậc bằng $4$. Biểu diễn phẳng của $G$ chia mặt phẳng thành bao nhiêu miền (tính cả miền vô hạn bên ngoài)?', 14,
    'Dùng Định lý bắt tay tìm số cạnh $e$ từ $v = 12$ và bậc $4$, sau đó thay vào công thức Euler $r = e - v + 2$.',
    'Công thức Euler cho mọi đơn đồ thị phẳng liên thông: $v - e + r = 2$, hay $r = e - v + 2$.',
    ['Công Thức Euler Cho Đồ Thị Phẳng', 'Tuần 10 · 2. Công thức Euler cho đồ thị phẳng'],
    'Áp dụng Định lý bắt tay: $2e = \\sum_{v \\in V} \\deg(v) = 12 \\times 4 = 48 \\implies e = 24$ cạnh.',
    'Thay $v = 12$ và $e = 24$ vào công thức Euler: $r = e - v + 2 = 24 - 12 + 2 = 14$.',
    'Vậy biểu diễn phẳng của $G$ chia mặt phẳng thành đúng $14$ miền (gồm $13$ miền bị chặn và $1$ miền vô hạn bên ngoài).');

  add(10, 5, 'Xét một đơn đồ thị liên thông $G$ có $v = 8$ đỉnh, $e = 13$ cạnh và không chứa chu trình độ dài $3$ (tam giác). Dựa vào các hệ quả của công thức Euler, kết luận nào sau đây là chính xác?',
    ['$G$ chắc chắn không phẳng, vì tuy thỏa $e = 13 \\le 3v - 6 = 18$ nhưng vi phạm điều kiện $e \\le 2v - 4 = 12$ dành cho đồ thị phẳng không có tam giác',
     '$G$ chắc chắn là đồ thị phẳng, vì số cạnh $e = 13$ nhỏ hơn ngưỡng tối đa $3v - 6 = 18$',
     'Chưa thể kết luận tính phẳng của $G$ vì cả hai bất đẳng thức $e \\le 3v - 6$ và $e \\le 2v - 4$ đều được thỏa mãn',
     '$G$ chắc chắn không phẳng vì mọi đồ thị không có tam giác đều phải có số cạnh chẵn'],
    'Với đồ thị không có chu trình độ dài $3$, mỗi miền phẳng có bậc ít nhất bằng $4$ nên hệ quả siết chặt hơn thành $e \\le 2v - 4$.',
    'Nếu $G$ là đơn đồ thị phẳng liên thông ($v \\ge 3$) thì $e \\le 3v - 6$; nếu thêm giả thiết không có chu trình độ dài $3$ thì $e \\le 2v - 4$ (điều kiện cần, vi phạm là đủ kết luận không phẳng).',
    ['Các Hệ Quả Quyết Định Để Chứng Minh Đồ Thị Không Phẳng', 'Tuần 10 · 2. Hệ quả e ≤ 3v − 6 & e ≤ 2v − 4'],
    'Kiểm tra hệ quả 1: $3v - 6 = 3(8) - 6 = 18$. Bất đẳng thức $13 \\le 18$ được thỏa, nhưng đây chỉ là điều kiện cần chứ không phải điều kiện đủ.',
    'Vì $G$ không chứa tam giác (ví dụ như đồ thị phân đôi), ta áp dụng hệ quả siết chặt: $e \\le 2v - 4 = 2(8) - 4 = 12$.',
    'Do $e = 13 \\gt 12$, điều kiện cần bị vi phạm $\\implies G$ chắc chắn không phẳng.');

  add(10, 6, 'Theo Định lý Kuratowski (1930), một đồ thị là không phẳng khi và chỉ khi nó chứa một đồ thị con đồng phôi với $K_5$ hoặc $K_{3,3}$. Xét hai đồ thị: $G_1$ thu được bằng cách xóa đúng $1$ cạnh từ $K_5$; $G_2$ thu được bằng cách chèn thêm $1$ đỉnh bậc $2$ vào giữa một cạnh bất kỳ của $K_{3,3}$ (một phép phân chia sơ cấp). Kết luận nào đúng?',
    ['$G_1$ là đồ thị phẳng, còn $G_2$ là đồ thị không phẳng (vì $G_2$ đồng phôi với $K_{3,3}$)',
     'Cả $G_1$ và $G_2$ đều là đồ thị không phẳng vì đều xuất phát từ $K_5$ và $K_{3,3}$',
     'Cả $G_1$ và $G_2$ đều là đồ thị phẳng vì $G_1$ chỉ có $9$ cạnh còn $G_2$ có $7$ đỉnh và $10$ cạnh thỏa $10 \\le 3(7) - 6$',
     '$G_1$ không phẳng còn $G_2$ phẳng vì việc chèn thêm đỉnh bậc $2$ làm giảm độ dày cạnh của $K_{3,3}$'],
    'Xóa $1$ cạnh khỏi $K_5$ có phá vỡ cấu trúc không phẳng không? Còn chèn thêm đỉnh bậc $2$ lên một cạnh của $K_{3,3}$ có làm thay đổi tính phẳng không?',
    'Phép phân chia sơ cấp (chèn đỉnh bậc $2$ trên cạnh) bảo toàn tính phẳng/không phẳng và tạo ra đồ thị đồng phôi; còn $K_5$ và $K_{3,3}$ là hai đồ thị không phẳng tối tiểu nên xóa $1$ cạnh bất kỳ đều làm chúng trở thành phẳng.',
    ['Định Lý Kuratowski (1930)', 'Tuần 10 · 2. Định lý Kuratowski (K₅ & K₃,₃)'],
    'Đồ thị $G_1 = K_5 - e$ chỉ có $5$ đỉnh và $9$ cạnh nên không thể chứa đồ thị con đồng phôi với $K_5$ ($10$ cạnh) hay $K_{3,3}$ ($6$ đỉnh); thực tế có thể vẽ phẳng dễ dàng.',
    'Đồ thị $G_2$ thu được từ $K_{3,3}$ bằng $1$ phép phân chia sơ cấp, nên theo định nghĩa $G_2$ đồng phôi với $K_{3,3}$.',
    'Theo Định lý Kuratowski, $G_2$ chắc chắn không phẳng (dù $v = 7, e = 10$ thỏa $e \\le 2v - 4 = 10$, nhắc ta rằng bất đẳng thức Euler chỉ là điều kiện cần!).');

  add(10, 7, 'Xét các đồ thị $K_5$, $K_{4,7}$, chu trình $C_7$ và đồ thị bánh xe $W_6$ (gồm chu trình $C_6$ và $1$ đỉnh tâm nối với cả $6$ đỉnh của $C_6$). Bộ giá trị sắc số $\\bigl(\\chi(K_5),\\; \\chi(K_{4,7}),\\; \\chi(C_7),\\; \\chi(W_6)\\bigr)$ lần lượt bằng:',
    ['$(5,\\; 2,\\; 3,\\; 3)$',
     '$(5,\\; 2,\\; 3,\\; 4)$',
     '$(5,\\; 4,\\; 3,\\; 3)$',
     '$(5,\\; 2,\\; 2,\\; 4)$'],
    'Nhớ $\\chi(K_n) = n$, mọi đồ thị phân đôi có cạnh đều có sắc số $2$, $\\chi(C_n)$ phụ thuộc tính chẵn lẻ của $n$, và $\\chi(W_n) = \\chi(C_n) + 1$.',
    'Sắc số các họ cơ bản: $\\chi(K_n) = n$; $\\chi(K_{m,n}) = 2$; $\\chi(C_n) = 2$ ($n$ chẵn) hoặc $3$ ($n$ lẻ); $\\chi(W_n) = \\chi(C_n) + 1$.',
    ['Sắc Số Của Các Đồ Thị Đặc Biệt', 'Tuần 10 · 3. Sắc số của các đồ thị đặc biệt'],
    '$K_5$ có $5$ đỉnh đôi một kề nhau nên $\\chi(K_5) = 5$. $K_{4,7}$ là đồ thị phân đôi có cạnh nên $\\chi(K_{4,7}) = 2$.',
    'Chu trình $C_7$ có số đỉnh lẻ ($7$) nên không thể tô $2$ màu xen kẽ $\\implies \\chi(C_7) = 3$.',
    'Bánh xe $W_6$ có vành ngoài $C_6$ ($6$ chẵn $\\implies \\chi(C_6) = 2$) và đỉnh tâm kề cả $6$ đỉnh ngoài nên cần thêm đúng $1$ màu riêng $\\implies \\chi(W_6) = 2 + 1 = 3$. Bộ sắc số là $(5, 2, 3, 3)$.');

  add(10, 8, 'Khoa Toán có $6$ ủy ban họp mỗi tháng một lần với danh sách thành viên (viết tắt tên): $C_1 = \\{A, B, Z\\}$, $C_2 = \\{B, L, R\\}$, $C_3 = \\{A, R, Z\\}$, $C_4 = \\{L, R, Z\\}$, $C_5 = \\{A, B\\}$, $C_6 = \\{B, R, Z\\}$. Cần ít nhất bao nhiêu khung giờ họp khác nhau để không có thành viên nào bị trùng lịch họp?', 5,
    'Dựng đồ thị xung đột ($6$ đỉnh là $C_1..C_6$, nối cạnh nếu hai ủy ban có chung ít nhất $1$ thành viên), tìm nhóm đầy đủ lớn nhất (clique) và kiểm tra cặp ủy ban nào có thể họp cùng giờ.',
    'Số khung giờ tối thiểu trong bài toán lập lịch (thi/họp) chính bằng sắc số $\\chi(G)$ của đồ thị xung đột.',
    ['Bài Tập 4: Bài Toán Lập Lịch Thi', 'Tuần 10 · 4. Bài tập 4: Lập lịch bằng sắc số'],
    'Mô hình hóa: $6$ đỉnh $C_1..C_6$, nối cạnh khi hai ủy ban có chung thành viên. Kiểm tra nhóm $5$ ủy ban $\\{C_1, C_2, C_3, C_4, C_6\\}$: mọi cặp trong $5$ ủy ban này đều có chung ít nhất $1$ người ($B$, $R$ hoặc $Z$).',
    'Do $\\{C_1, C_2, C_3, C_4, C_6\\}$ tạo thành đồ thị con đầy đủ $K_5$, ta bắt buộc phải có $\\chi(G) \\ge 5$.',
    'Xét ủy ban còn lại $C_5 = \\{A, B\\}$: ta thấy $C_5 \\cap C_4 = \\{A, B\\} \\cap \\{L, R, Z\\} = \\varnothing$, nên $C_5$ có thể xếp chung khung giờ với $C_4$. Vậy cần ít nhất $5$ khung giờ.');

  add(10, 9, 'Cho đơn đồ thị vô hướng $G$ gồm $6$ đỉnh $\\{a, b, c, d, e, f\\}$ và $10$ cạnh: $\\{a,b\\}, \\{b,c\\}, \\{c,d\\}, \\{d,e\\}, \\{e,a\\}, \\{f,a\\}, \\{f,b\\}, \\{f,c\\}, \\{f,d\\}, \\{f,e\\}$. Tìm sắc số $\\chi(G)$ của đồ thị $G$.', 4,
    'Nhận diện cấu trúc chu trình ngoài $a$-$b$-$c$-$d$-$e$-$a$ cùng đỉnh $f$ kề với cả $5$ đỉnh đó — chú ý rằng đồ thị không chứa $K_4$ nhưng vẫn cần mấy màu?',
    'Sắc số có thể lớn hơn kích thước đồ thị con đầy đủ lớn nhất (clique): chu trình lẻ $C_5$ đã cần $3$ màu, thêm đỉnh tâm kề mọi đỉnh của $C_5$ đẩy sắc số lên $4$.',
    ['3. Tô Màu Đồ Thị & Sắc Số', 'Tuần 10 · 3. Tô màu đồ thị & sắc số'],
    'Năm cạnh đầu tạo thành chu trình lẻ $C_5$: $a - b - c - d - e - a$, nên riêng $5$ đỉnh này đã cần ít nhất $3$ màu (ví dụ $a, c$: màu $1$; $b, d$: màu $2$; $e$: màu $3$).',
    'Đỉnh $f$ nối trực tiếp với cả $5$ đỉnh $a, b, c, d, e$ (đồ thị chính là bánh xe $W_5$), nên $f$ không thể dùng bất kỳ màu nào trong $3$ màu của vành ngoài.',
    'Do đó phải dùng màu thứ $4$ cho $f$, và cách tô $4$ màu đó hoàn toàn hợp lệ $\\implies \\chi(G) = 4$.');

// --- Tuần 11: Cây, Cây m-phân đầy đủ, Cây quyết định, Huffman, Duyệt cây, DFS/BFS & MST (10 câu: 5 điền số, 1 điền chuỗi, 4 trắc nghiệm) ---
  add(11, 1, 'Một khu rừng (đồ thị vô hướng không có chu trình) gồm $25$ đỉnh và $19$ cạnh. Hỏi khu rừng này gồm bao nhiêu cây (thành phần liên thông)?', 6,
    'Mỗi cây có $n_i$ đỉnh thì có đúng $n_i - 1$ cạnh; cộng đẳng thức đó trên toàn bộ $k$ cây của khu rừng.',
    'Một cây $n$ đỉnh có đúng $n - 1$ cạnh; tổng quát, một rừng gồm $n$ đỉnh và $k$ cây (thành phần liên thông) có đúng $n - k$ cạnh.',
    ['1. Định Nghĩa Cây, Cây Có Gốc', 'Tuần 11 · 1. Định nghĩa cây, rừng & quan hệ đỉnh–cạnh'],
    'Giả sử khu rừng gồm $k$ cây với số đỉnh lần lượt là $n_1, n_2, \\dots, n_k$ (tổng $\\sum_{i=1}^k n_i = 25$).',
    'Cây thứ $i$ có $n_i - 1$ cạnh, nên tổng số cạnh của cả rừng là $\\sum_{i=1}^k (n_i - 1) = 25 - k$.',
    'Theo đề bài có $19$ cạnh: $25 - k = 19 \\implies k = 6$ cây.');

  add(11, 2, 'Một cây $4$-phân đầy đủ (mỗi đỉnh trong có đúng $4$ con) có đúng $37$ lá. Hỏi cây này có tổng cộng bao nhiêu đỉnh?', 49,
    'Dùng công thức liên hệ số lá $l = (m - 1)i + 1$ để tìm số đỉnh trong $i$, rồi tính tổng số đỉnh $n = i + l = mi + 1$.',
    'Trong cây $m$-phân đầy đủ có $i$ đỉnh trong, số đỉnh là $n = mi + 1$ và số lá là $l = (m - 1)i + 1$.',
    ['Các Công Thức Đếm Cốt Lõi', 'Tuần 11 · 1. Cây m-phân đầy đủ & công thức đếm'],
    'Với $m = 4$ và $l = 37$, thay vào công thức $l = (m - 1)i + 1$: $37 = 3i + 1 \\implies i = 12$ đỉnh trong.',
    'Tổng số đỉnh của cây là $n = i + l = 12 + 37 = 49$ (kiểm tra bằng $n = mi + 1 = 4 \\times 12 + 1 = 49$).',
    'Lưu ý thêm: vì $4^2 = 16 \\lt 37 \\le 64 = 4^3$, chiều cao tối thiểu của cây này là $\\lceil \\log_4 37 \\rceil = 3$.');

  add(11, 3, 'Xét một thuật toán sắp xếp $5$ phần tử phân biệt chỉ dựa trên các phép so sánh nhị phân (mỗi phép so sánh cho $2$ kết quả). Cận dưới số phép so sánh cần dùng trong trường hợp xấu nhất là bao nhiêu và độ phức tạp tiệm cận tổng quát cho bài toán sắp xếp $n$ phần tử dựa trên so sánh là gì?',
    ['Ít nhất $7$ phép so sánh (do $\\lceil \\log_2(5!) \\rceil = \\lceil \\log_2 120 \\rceil = 7$) và độ phức tạp trường hợp xấu nhất là $\\Omega(n \\log n)$',
     'Ít nhất $6$ phép so sánh (do $\\lfloor \\log_2(5!) \\rfloor = 6$) và độ phức tạp trường hợp xấu nhất là $\\Omega(n \\log n)$',
     'Ít nhất $10$ phép so sánh (do $C(5, 2) = 10$) và độ phức tạp trường hợp xấu nhất là $\\Omega(n^2)$',
     'Ít nhất $5$ phép so sánh (do $\\lceil \\log_2 5 \\rceil + 2 = 5$) và độ phức tạp trường hợp xấu nhất là $\\Omega(n)$'],
    'Cây quyết định nhị phân phải phân biệt được đủ $5! = 120$ hoán vị ở các lá; áp dụng bất đẳng thức $l \\le 2^h$.',
    'Cây quyết định nhị phân có ít nhất $n!$ lá nên chiều cao $h \\ge \\lceil \\log_2(n!) \\rceil = \\Omega(n \\log n)$.',
    ['Cây Quyết Định (Decision Tree)', 'Tuần 11 · 2. Cây quyết định & cận dưới sắp xếp'],
    'Có $5! = 120$ thứ tự sắp xếp có thể xảy ra cho $5$ phần tử, nên cây quyết định nhị phân có ít nhất $l = 120$ lá.',
    'Vì cây nhị phân độ cao $h$ có tối đa $2^h$ lá ($2^h \\ge 120$), mà $2^6 = 64 \\lt 120 \\le 128 = 2^7$, ta suy ra $h \\ge \\lceil \\log_2 120 \\rceil = 7$.',
    'Tổng quát, với $n$ phần tử, số phép so sánh trong trường hợp xấu nhất ít nhất là $\\lceil \\log_2(n!) \\rceil = \\Omega(n \\log n)$.');

  add(11, 4, 'Dùng cân đĩa thăng bằng hai bên (mỗi lần cân cho $3$ kết quả: đĩa trái nhẹ hơn, thăng bằng, đĩa phải nhẹ hơn) để tìm đúng $1$ đồng xu giả (biết trước nó nhẹ hơn các đồng xu thật). Theo cận dưới cây quyết định $3$-phân, số lần cân ít nhất cần thiết cho trường hợp $6$ đồng xu và trường hợp $10$ đồng xu lần lượt là:',
    ['$2$ lần cân cho $6$ đồng xu và $3$ lần cân cho $10$ đồng xu (vì $3^2 = 9 \\ge 6$ còn $3^2 = 9 \\lt 10 \\le 27 = 3^3$)',
     '$3$ lần cân cho $6$ đồng xu và $4$ lần cân cho $10$ đồng xu (dùng cận dưới nhị phân $\\lceil \\log_2 k \\rceil$)',
     '$2$ lần cân cho $6$ đồng xu và $2$ lần cân cho $10$ đồng xu (vì có thể chia làm $5$ cặp để cân)',
     '$3$ lần cân cho $6$ đồng xu và $3$ lần cân cho $10$ đồng xu (vì mỗi lần cân chỉ loại được một nửa số đồng xu)'],
    'Mỗi lần cân tạo ra $3$ nhánh nên sau $h$ lần cân, cây quyết định $3$-phân phân biệt được tối đa bao nhiêu đồng xu giả?',
    'Cây quyết định $3$-phân chiều cao $h$ có tối đa $3^h$ lá, nên để nhận diện $1$ đồng xu giả nhẹ hơn trong $k$ đồng xu cần ít nhất $\\lceil \\log_3 k \\rceil$ lần cân.',
    ['Cây Quyết Định (Decision Tree)', 'Tuần 11 · 2. Cây quyết định cân đồng xu giả'],
    'Mỗi lần cân có $3$ kết quả (nhẹ hơn / bằng / nặng hơn), nên $h$ lần cân phân biệt được tối đa $3^h$ trường hợp.',
    'Với $6$ đồng xu: $3^1 = 3 \\lt 6 \\le 9 = 3^2 \\implies$ cần ít nhất $2$ lần cân (lần 1 cân $2$ vs $2$, lần 2 cân $1$ vs $1$ trong nhóm $2$ xu nghi ngờ).',
    'Với $10$ đồng xu: $3^2 = 9 \\lt 10 \\le 27 = 3^3 \\implies$ $2$ lần cân không thể đủ ($9 \\lt 10$), cần tối thiểu $3$ lần cân.');

  add(11, 5, 'Cho $6$ ký tự với tần suất xuất hiện: $A: 0{,}08$, $B: 0{,}10$, $C: 0{,}12$, $D: 0{,}15$, $E: 0{,}20$, $F: 0{,}35$. Áp dụng thuật toán mã hóa Huffman, tính độ dài mã trung bình (số bit kỳ vọng trên mỗi ký tự) của bộ mã tiền tố tối ưu thu được.', 2.45,
    'Ở mỗi bước gộp đúng $2$ cây có tổng tần suất nhỏ nhất thành $1$ cây mới rồi cộng các tích (tần suất $\\times$ độ sâu của từng lá).',
    'Thuật toán Huffman tham lam gộp liên tiếp $2$ cây nhẹ nhất để tạo mã tiền tố có độ dài trung bình $L = \\sum w_i \\ell_i$ nhỏ nhất.',
    ['Mã Tiền Tố & Thuật Toán Nén Dữ Liệu Huffman', 'Tuần 11 · 2. Mã hóa Huffman & độ dài trung bình'],
    'Các bước gộp (không có hòa trọng số): (1) $A(0{,}08)+B(0{,}10) = AB(0{,}18)$; (2) $C(0{,}12)+D(0{,}15) = CD(0{,}27)$; (3) $AB(0{,}18)+E(0{,}20) = ABE(0{,}38)$.',
    '(4) $CD(0{,}27)+F(0{,}35) = CDF(0{,}62)$; (5) $ABE(0{,}38)+CDF(0{,}62) = 1{,}00$.',
    'Độ dài từ mã (độ sâu từ gốc): $F, E$ có $2$ bit; $A, B, C, D$ có $3$ bit. Độ dài trung bình $L = (0{,}35 + 0{,}20)\\times 2 + (0{,}15 + 0{,}12 + 0{,}10 + 0{,}08)\\times 3 = 1{,}10 + 1{,}35 = 2{,}45$ bit/ký tự.');

  add(11, 6, 'Cho cây nhị phân có gốc $a$ với quan hệ cha–con (trái, phải) như sau: $a$ có con trái $b$ và con phải $c$; $b$ có con trái $d$ và con phải $e$; $c$ chỉ có con phải $f$; $e$ có con trái $g$ và con phải $h$. Hãy viết dãy $8$ đỉnh theo thứ tự duyệt hậu tự (Post-order) — nhập các chữ cái cách nhau bởi dấu cách, ví dụ "a b c d e f g h".',
    { text: 'd g h e b f c a',
      accept: ['d g h e b f c a', 'dghebfca', 'd, g, h, e, b, f, c, a', 'd,g,h,e,b,f,c,a', 'd-g-h-e-b-f-c-a'] },
    'Duyệt hậu tự luôn theo quy tắc: Trái $\\to$ Phải $\\to$ Gốc, nên gốc $a$ luôn đứng cuối cùng.',
    'Ba phép duyệt cây nhị phân: Tiền tự (Gốc–Trái–Phải), Trung tự (Trái–Gốc–Phải) và Hậu tự (Trái–Phải–Gốc).',
    ['3 Thứ Tự Duyệt Cây Nhị Phân Kinh Điển', 'Tuần 11 · 3. Duyệt cây Tiền tự, Trung tự, Hậu tự'],
    'Duyệt cây con trái gốc $b$: con trái là $d$ $\\to$ "d"; cây con phải gốc $e$ (trái $g$, phải $h$, gốc $e$) $\\to$ "g h e"; rồi đến gốc $b$ $\\to$ "d g h e b".',
    'Duyệt cây con phải gốc $c$: không có con trái, con phải là $f$, rồi đến gốc $c$ $\\to$ "f c".',
    'Cuối cùng thăm gốc $a$, thu được thứ tự hậu tự: "d g h e b f c a" (tiền tự là "a b d e g h c f", trung tự là "d b g e h a c f").');

  add(11, 7, 'Tính giá trị số học của biểu thức dạng tiền tố (ký pháp Ba Lan) sau: "+ - * 3 4 2 / 18 6".', 13,
    'Duyệt từ phải sang trái (hoặc nhóm mỗi toán tử với đúng hai toán hạng ngay sau nó): "* 3 4", rồi "- 12 2", rồi "/ 18 6", cuối cùng phép "+".',
    'Trong ký pháp tiền tố (Ba Lan), mỗi toán tử đặt trước hai toán hạng của nó (tương ứng duyệt tiền tự cây biểu thức) và không cần dấu ngoặc.',
    ['Biểu Thức Toán Học & Ký Pháp Ba Lan', 'Tuần 11 · 3. Biểu thức toán học & Ký pháp Ba Lan'],
    'Nhóm các cụm con: "* 3 4" $= 3 \\times 4 = 12$; "/ 18 6" $= 18 / 6 = 3$.',
    'Thay vào biểu thức: "+ - 12 2 3". Tiếp tục rút gọn "- 12 2" $= 12 - 2 = 10$.',
    'Cuối cùng "+ 10 3" $= 10 + 3 = 13$. (Dạng trung tố tương ứng là "((3 * 4) - 2) + (18 / 6)" và dạng hậu tố là "3 4 * 2 - 18 6 / +".)');

  add(11, 8, 'Cho đơn đồ thị vô hướng liên thông $G$ gồm $6$ đỉnh $\\{a, b, c, d, e, f\\}$ và $8$ cạnh: $\\{a,b\\}, \\{a,c\\}, \\{b,c\\}, \\{b,d\\}, \\{c,e\\}, \\{d,e\\}, \\{d,f\\}, \\{e,f\\}$. Dựng cây khung bằng thuật toán DFS bắt đầu từ gốc $a$ với quy ước luôn ưu tiên thăm đỉnh kề có thứ tự bảng chữ cái nhỏ nhất trước. Tập $5$ cạnh nào sau đây là cây khung DFS đúng?',
    ['$\\{\\{a,b\\},\\; \\{b,c\\},\\; \\{c,e\\},\\; \\{d,e\\},\\; \\{d,f\\}\\}$',
     '$\\{\\{a,b\\},\\; \\{a,c\\},\\; \\{b,d\\},\\; \\{c,e\\},\\; \\{d,f\\}\\}$',
     '$\\{\\{a,b\\},\\; \\{b,d\\},\\; \\{d,e\\},\\; \\{c,e\\},\\; \\{d,f\\}\\}$',
     '$\\{\\{a,b\\},\\; \\{b,c\\},\\; \\{c,e\\},\\; \\{e,f\\},\\; \\{b,d\\}\\}$'],
    'Từ $a$ đi sâu sang $b$, rồi tại $b$ ưu tiên đỉnh kề chưa thăm nhỏ nhất theo thứ tự chữ cái ($c$ trước $d$) và tiếp tục đi sâu hết nhánh.',
    'DFS đi sâu dọc theo từng nhánh trước khi quay lui (ngăn xếp/đệ quy), khác với BFS mở rộng hết các đỉnh cùng mức trước (hàng đợi).',
    ['4. Cây Khung (Spanning Tree)', 'Tuần 11 · 4. Cây khung DFS & BFS'],
    'Bắt đầu từ $a$: kề $b, c \\implies$ chọn $b$ (cạnh $\\{a,b\\}$). Tại $b$: kề chưa thăm là $c, d \\implies$ chọn $c$ (cạnh $\\{b,c\\}$).',
    'Tại $c$: kề chưa thăm duy nhất là $e \\implies$ chọn $e$ (cạnh $\\{c,e\\}$). Tại $e$: kề chưa thăm là $d, f \\implies$ chọn $d$ (cạnh $\\{d,e\\}$).',
    'Tại $d$: kề chưa thăm duy nhất là $f \\implies$ chọn $f$ (cạnh $\\{d,f\\}$). Đủ $6$ đỉnh! (Lưu ý phương án $\\{\\{a,b\\}, \\{a,c\\}, \\{b,d\\}, \\{c,e\\}, \\{d,f\\}\\}$ chính là cây khung BFS.)');

  add(11, 9, 'Cho đơn đồ thị vô hướng liên thông có trọng số $G$ gồm $6$ đỉnh $\\{a, b, c, d, e, f\\}$ với $10$ cạnh và trọng số: $(a,b)=6$, $(a,c)=1$, $(a,d)=5$, $(b,c)=5$, $(b,e)=3$, $(c,d)=5$, $(c,e)=6$, $(c,f)=4$, $(d,f)=2$, $(e,f)=6$. Tìm tổng trọng số của cây khung nhỏ nhất (MST) của $G$.', 15,
    'Sắp xếp các cạnh theo trọng số tăng dần (Kruskal) hoặc mở rộng dần từ một đỉnh (Prim), chọn đủ $6 - 1 = 5$ cạnh không tạo chu trình.',
    'Cả thuật toán Prim và Kruskal đều xây dựng cây khung gồm $|V| - 1$ cạnh có tổng trọng số nhỏ nhất (MST).',
    ['5. Cây Khung Nhỏ Nhất (MST)', 'Tuần 11 · 5. Tìm cây khung nhỏ nhất (Prim & Kruskal)'],
    'Áp dụng Kruskal, sắp cạnh tăng dần: $(a,c)=1$, $(d,f)=2$, $(b,e)=3$, $(c,f)=4$, $(a,d)=5$, $(b,c)=5$, $(c,d)=5$, $(a,b)=6$, $(c,e)=6$, $(e,f)=6$.',
    'Chọn lần lượt $4$ cạnh đầu không tạo chu trình: $(a,c)=1$, $(d,f)=2$, $(b,e)=3$, $(c,f)=4$ (lúc này có $2$ thành phần $\\{a,c,d,f\\}$ và $\\{b,e\\}$).',
    'Xét nhóm trọng số $5$: $(a,d)$ và $(c,d)$ đều tạo chu trình trong $\\{a,c,d,f\\}$ nên loại; $(b,c)=5$ nối hai thành phần nên nhận. Đủ $5$ cạnh, tổng trọng số MST $= 1 + 2 + 3 + 4 + 5 = 15$.');

  add(11, 10, 'So sánh thuật toán Prim và Kruskal khi tìm cây khung nhỏ nhất (MST) cũng như khi mở rộng cho đồ thị không liên thông gồm $k$ thành phần (tìm rừng khung nhỏ nhất — Minimum Spanning Forest), phát biểu nào sau đây là đúng?',
    ['Kruskal sắp cạnh tăng dần ($O(|E| \\log |E|)$), mạnh trên đồ thị thưa và tự nhiên thu được rừng khung nhỏ nhất gồm $|V| - k$ cạnh; Prim phát triển từ $1$ đỉnh ($O(|V|^2)$ hoặc $O(|E| \\log |V|)$), mạnh trên đồ thị dày và cần chạy lặp cho từng thành phần chưa thăm nếu đồ thị không liên thông',
     'Prim và Kruskal có thể cho ra hai cây khung nhỏ nhất có tổng trọng số khác nhau nếu đồ thị có hai cạnh bằng trọng số',
     'Thuật toán Kruskal chỉ tìm được cây khung nhỏ nhất khi đồ thị ban đầu là đồ thị phẳng, còn Prim áp dụng cho mọi đồ thị có trọng số',
     'Trên đồ thị không liên thông gồm $k$ thành phần, cả Prim và Kruskal đều dừng ngay khi chọn đủ $|V| - 1$ cạnh'],
    'Đối chiếu chiến lược phát triển (theo đỉnh vs theo cạnh), độ phức tạp trên đồ thị dày/thưa, và cách xử lý khi đồ thị có $k \\gt 1$ thành phần liên thông.',
    'Prim và Kruskal luôn cho cùng tổng trọng số tối ưu; Kruskal hợp nhất dần rừng cạnh nên thích hợp đồ thị thưa và tổng quát tự nhiên sang rừng khung nhỏ nhất ($|V| - k$ cạnh).',
    ['So Sánh Thuật Toán Prim & Kruskal', 'Tuần 11 · 5. So sánh Prim vs Kruskal & Rừng khung nhỏ nhất'],
    'Kruskal tốn $O(|E| \\log |E|)$ để sắp cạnh và dùng DSU kiểm tra chu trình (nhanh khi đồ thị thưa); khi duyệt hết cạnh trên đồ thị $k$ thành phần, nó tự động chọn đúng $|V| - k$ cạnh tạo thành rừng khung nhỏ nhất.',
    'Prim phát triển $1$ cây từ đỉnh khởi đầu ($O(|V|^2)$ với mảng, tối ưu trên đồ thị dày), nên với đồ thị không liên thông ta chỉ cần khởi động lại Prim từ một đỉnh chưa thăm cho đến khi hết các thành phần.',
    'Khi có cạnh cùng trọng số, tập cạnh của MST có thể không duy nhất nhưng tổng trọng số tối ưu của Prim và Kruskal luôn bằng nhau tuyệt đối.');

// ==================== TUẦN 12: VĂN PHẠM & NGÔN NGỮ HÌNH THỨC ====================
add(12, 'Slide 12',
  'Trong định nghĩa văn phạm cấu trúc đoạn $G = (V, T, S, P)$ với tập ký hiệu không kết thúc $N = V \\setminus T$, điều kiện bắt buộc đối với mỗi luật sinh $w_0 \\to w_1$ trong $P$ là gì?',
  [
    'Vế trái $w_0$ phải chứa ít nhất một ký hiệu không kết thúc thuộc $N$.',
    'Vế trái $w_0$ chỉ được chứa đúng một ký hiệu kết thúc thuộc $T$.',
    'Vế phải $w_1$ không được phép chứa bất kỳ ký hiệu không kết thúc nào.',
    'Cả $w_0$ và $w_1$ đều phải có độ dài bằng nhau và khác xâu rỗng $\\lambda$.'
  ],
  'Nếu vế trái chỉ toàn ký hiệu kết thúc thì định nghĩa "ký hiệu kết thúc không thể bị thay thế" có còn đúng nữa không?',
  'Ký hiệu kết thúc ($T$) không thể bị thay thế; do đó mọi luật sinh hợp lệ $w_0 \\to w_1$ đều phải có ít nhất một ký hiệu không kết thúc ($N = V \\setminus T$) ở vế trái.',
  ['Từ Vựng, Xâu & Bộ 4 Thành Phần Của Văn Phạm', 'Phần 12 · Từ vựng & bộ 4 thành phần'],
  'Một văn phạm cấu trúc đoạn gồm bộ tứ $G = (V, T, S, P)$, trong đó $N = V \\setminus T$ là tập ký hiệu không kết thúc và $S \\in N$ là ký hiệu xuất phát.',
  'Theo định nghĩa, ký hiệu kết thúc không thể bị thay thế bởi các ký hiệu khác; vì thế mỗi luật sinh $w_0 \\to w_1 \\in P$ bắt buộc có $w_0$ chứa ít nhất một ký hiệu thuộc $N$.',
  'Vế phải $w_1$ có thể thuộc $V^*$ tùy ý (kể cả chứa ký hiệu không kết thúc hoặc xâu rỗng $\\lambda$ trong văn phạm Loại 0).'
);

add(12, '12.4',
  'Cho văn phạm $G_1 = (V, T, S, P)$ với $V = \\{S, 0, 1\\}$, $T = \\{0, 1\\}$, ký hiệu bắt đầu $S$ và $P = \\{S \\to 0S,\\; S \\to S1,\\; S \\to \\lambda\\}$ ($\\lambda$ là xâu rỗng) sinh ngôn ngữ $\\{0^m 1^n \\mid m, n \\ge 0\\}$. Cần chính xác bao nhiêu bước dẫn xuất trực tiếp ($\\Rightarrow$) để sinh xâu $001111$ từ $S$?',
  7,
  'Mỗi lần áp dụng $S \\to 0S$ hoặc $S \\to S1$ sinh thêm bao nhiêu ký hiệu kết thúc, và bước cuối cùng để khử $S$ tốn thêm mấy bước?',
  'Mỗi luật sinh đệ quy $S \\to 0S$ hay $S \\to S1$ chỉ bổ sung đúng $1$ ký hiệu kết thúc vào xâu, cộng thêm đúng $1$ bước dừng $S \\to \\lambda$ để khử $S$.',
  ['Suy Dẫn Trực Tiếp, Suy Dẫn & Ngôn Ngữ L(G)', 'Phần 12 · Suy dẫn & ngôn ngữ L(G)'],
  'Để tạo $2$ chữ số $0$ ở đầu, áp dụng luật $S \\to 0S$ đúng $2$ lần: $S \\Rightarrow 0S \\Rightarrow 00S$.',
  'Để tạo $4$ chữ số $1$ ở cuối, áp dụng luật $S \\to S1$ đúng $4$ lần: $00S \\Rightarrow 00S1 \\Rightarrow 00S11 \\Rightarrow 00S111 \\Rightarrow 00S1111$.',
  'Cuối cùng áp dụng $S \\to \\lambda$ thêm $1$ lần để thu được $001111$. Tổng số bước dẫn xuất là $2 + 4 + 1 = 7$.'
);

add(12, '12.3',
  'Cho văn phạm $G = (V, T, S, P)$ với $V = \\{0, 1, A, B, S\\}$, $T = \\{0, 1\\}$ và $P = \\{S \\to 0A,\\; S \\to 1A,\\; A \\to 0B,\\; B \\to 1A,\\; B \\to 1\\}$. Ngôn ngữ $L(G)$ sinh bởi $G$ là tập nào?',
  [
    '$\\{(0 \\cup 1)(01)^n \\mid n \\ge 1\\}$ (bắt đầu bằng $0$ hoặc $1$, theo sau là ít nhất một cặp $01$).',
    '$\\{(01)^n \\mid n \\ge 1\\}$ (một hay nhiều cặp $01$ liên tiếp).',
    '$\\{(0 \\cup 1)(10)^n \\mid n \\ge 1\\}$ (bắt đầu bằng $0$ hoặc $1$, theo sau là ít nhất một cặp $10$).',
    '$\\{0, 1\\}^*$ (tất cả các xâu nhị phân độ dài bất kỳ kể cả xâu rỗng).'
  ],
  'Hãy thử dẫn xuất bắt đầu từ $S \\Rightarrow 0A$ hoặc $S \\Rightarrow 1A$, rồi theo dõi chu kỳ lặp giữa $A$ và $B$ trước khi dừng ở $B \\to 1$?',
  'Với văn phạm tuyến tính phải, ta đọc $L(G)$ bằng cách lần theo nhánh xuất phát từ $S$, chu kỳ quay lại của ký hiệu không kết thúc, và luật kết thúc duy nhất.',
  ['Bài Tập 1: Dẫn Xuất Xâu & Tìm Ngôn Ngữ L(G)', 'Phần 12 · Dẫn xuất & tìm L(G)'],
  'Bước đầu từ $S$ chỉ có thể sinh $0A$ hoặc $1A$, tức xâu luôn mở đầu bằng $1$ bit $0$ hoặc $1$.',
  'Từ $A$ bắt buộc dùng $A \\to 0B$. Từ $B$ có hai lựa chọn: dừng bằng $B \\to 1$ (sinh thêm cặp $01$) hoặc lặp bằng $B \\to 1A$ (sinh thêm $01$ rồi quay về $A$).',
  'Do đó sau bit đầu tiên là $n \\ge 1$ lần lặp cặp $01$: $L(G) = \\{(0 \\cup 1)(01)^n \\mid n \\ge 1\\}$ (chẳng hạn $10101 \\in L(G)$, còn $10110 \\notin L(G)$).'
);

add(12, 'Slide 12',
  'Cho văn phạm $G = (V, T, S, P)$ với $V = \\{S, 0, 1\\}$, $T = \\{0, 1\\}$ và $P = \\{S \\to 11S,\\; S \\to 0\\}$. Ngôn ngữ $L(G)$ là tập nào sau đây?',
  [
    '$\\{1^{2k}0 \\mid k \\ge 0\\}$ — các xâu gồm một số chẵn bit $1$ (kể cả $0$ bit $1$) theo sau bởi đúng một bit $0$.',
    '$\\{1^{2k+1}0 \\mid k \\ge 0\\}$ — các xâu gồm một số lẻ bit $1$ theo sau bởi đúng một bit $0$.',
    '$\\{1^k 0 \\mid k \\ge 1\\}$ — các xâu gồm ít nhất một bit $1$ theo sau bởi một bit $0$.',
    '$\\{01^{2k} \\mid k \\ge 0\\}$ — bắt đầu bằng bit $0$ và theo sau là số chẵn bit $1$.'
  ],
  'Nếu áp dụng $S \\to 11S$ đúng $k$ lần rồi kết thúc bằng $S \\to 0$ thì có tất cả bao nhiêu bit $1$ đứng trước bit $0$?',
  'Mỗi lần áp dụng luật $S \\to 11S$ bổ sung đúng $2$ bit $1$ vào phía trước $S$, vì vậy số lượng bit $1$ luôn là bội của $2$ (số chẵn, tính cả $0$).',
  ['5 Mẫu Văn Phạm & Ngôn Ngữ Kinh Điển Trong Slide', 'Phần 12 · 5 mẫu văn phạm kinh điển'],
  'Áp dụng trực tiếp $S \\to 0$ ($k = 0$) cho xâu $0$ (có $0$ bit $1$, là số chẵn).',
  'Áp dụng $S \\to 11S$ đúng $k$ lần rồi kết thúc bằng $S \\to 0$ cho $S \\Rightarrow 11S \\Rightarrow 1111S \\Rightarrow \\dots \\Rightarrow 1^{2k}S \\Rightarrow 1^{2k}0$.',
  'Do đó $L(G) = \\{0, 110, 11110, \\dots\\} = \\{1^{2k}0 \\mid k \\ge 0\\}$ (lưu ý tránh nhầm với mô tả lỗi in "số lẻ" trên một số bản slide cũ).'
);

add(12, '12.7c',
  'Xét văn phạm $G = (V, T, S, P)$ với $V = \\{S, A, B, a, b\\}$, $T = \\{a, b\\}$ và $P = \\{S \\to ABa,\\; AB \\to a\\}$. Theo phân cấp Chomsky (quy ước Rosen/Slide), phân loại chính xác nhất của $G$ là gì?',
  [
    'Loại 0 nhưng không phải Loại 1.',
    'Loại 1 nhưng không phải Loại 2.',
    'Loại 2 nhưng không phải Loại 3.',
    'Loại 3 (văn phạm chính quy).'
  ],
  'Hãy so sánh độ dài vế trái và vế phải của luật $AB \\to a$ theo điều kiện không co (noncontracting) của văn phạm Loại 1?',
  'Văn phạm Loại 1 (cảm ngữ cảnh) yêu cầu mọi luật sinh trừ ngoại lệ $S \\to \\lambda$ đều không làm giảm độ dài xâu ($|w_0| \\le |w_1|$) và chỉ thay thế $1$ ký hiệu không kết thúc trong ngữ cảnh $lAr \\to lwr$.',
  ['Bảng So Sánh 4 Loại Văn Phạm Theo Quy Ước Slide & Rosen', 'Phần 12 · 4 loại văn phạm Chomsky'],
  'Luật $AB \\to a$ có vế trái chứa $2$ ký hiệu không kết thúc ($|AB| = 2$) trong khi vế phải chỉ có độ dài $|a| = 1$.',
  'Vì $|w_0| = 2 > |w_1| = 1$ (co ngắn xâu) và không có dạng $lAr \\to lwr$ ($w \\neq \\lambda$), văn phạm vi phạm điều kiện Loại 1 (và tất nhiên không thể là Loại 2 hay Loại 3).',
  'Mọi luật sinh đều có ký hiệu không kết thúc ở vế trái nên $G$ là văn phạm Loại 0 nhưng không phải Loại 1.'
);

add(12, '12.7i',
  'Xét văn phạm $G = (V, T, S, P)$ với $V = \\{S, A, B, a, b\\}$, $T = \\{a, b\\}$, ký hiệu bắt đầu $S$ và $P = \\{S \\to aA,\\; A \\to bB,\\; B \\to b,\\; B \\to \\lambda\\}$ ($\\lambda$ là xâu rỗng). Theo định nghĩa văn phạm Loại 3 của giáo trình Rosen, $G$ thuộc lớp nào?',
  [
    'Loại 2 nhưng không phải Loại 3.',
    'Loại 3 (văn phạm chính quy).',
    'Loại 1 nhưng không phải Loại 2.',
    'Loại 0 nhưng không phải Loại 1.'
  ],
  'Trong định nghĩa văn phạm Loại 3 của Slide/Rosen, ký hiệu không kết thúc nào là ký hiệu DUY NHẤT được phép dẫn trực tiếp ra xâu rỗng $\\lambda$?',
  'Theo định nghĩa chuẩn trong Slide/Rosen, văn phạm Loại 3 chỉ cho phép các luật dạng $A \\to aB$, $A \\to a$, hoặc duy nhất $S \\to \\lambda$; luật $B \\to \\lambda$ ($B \\neq S$) bị loại khỏi Loại 3 nhưng vẫn hợp lệ ở Loại 2.',
  ['Những Quy Ước & Bẫy Cần Chú Ý Khi Phân Loại Văn Phạm', 'Phần 12 · Bẫy phân loại Chomsky'],
  'Mọi luật sinh trong $P$ đều có vế trái là đúng một ký hiệu không kết thúc đơn ($S, A, B \\in N$), nên $G$ chắc chắn là văn phạm Loại 2 (phi ngữ cảnh).',
  'Tuy nhiên, luật $B \\to \\lambda$ có $B \\neq S$, không khớp bất kỳ khuôn nào trong ba khuôn Loại 3 ($A \\to aB$, $A \\to a$, $S \\to \\lambda$).',
  'Vì vậy theo đúng định nghĩa hình thức trong Slide & BTTT, $G$ là văn phạm Loại 2 nhưng không phải Loại 3.'
);

add(12, 'Slide 12',
  'Trong hệ thống phân cấp Chomsky ($\\text{Loại 3} \\subset \\text{Loại 2} \\subset \\text{Loại 1} \\subset \\text{Loại 0}$), cách xếp cặp ba ngôn ngữ kinh điển $\\{0^m 1^n\\}$, $\\{0^n 1^n\\}$, $\\{0^n 1^n 2^n\\}$ (với $m, n \\ge 0$) theo lớp hẹp nhất chứa chúng là phương án nào?',
  [
    '$\\{0^m 1^n\\}$: Loại 3; $\\{0^n 1^n\\}$: Loại 2 (không phải Loại 3); $\\{0^n 1^n 2^n\\}$: Loại 1 (không phải Loại 2).',
    '$\\{0^m 1^n\\}$: Loại 2; $\\{0^n 1^n\\}$: Loại 3; $\\{0^n 1^n 2^n\\}$: Loại 1.',
    'Cả ba ngôn ngữ đều là Loại 2 vì đều chỉ gồm các chữ số nối tiếp nhau.',
    '$\\{0^m 1^n\\}$: Loại 3; $\\{0^n 1^n\\}$: Loại 1; $\\{0^n 1^n 2^n\\}$: Loại 0 (không phải Loại 1).'
  ],
  'Mỗi ngôn ngữ đòi hỏi khả năng "đếm và so khớp" bao nhiêu nhóm ký hiệu có độ dài bằng nhau?',
  'Hệ thống phân cấp Chomsky phản ánh sức mạnh nhớ: Loại 3 không cần so khớp độ dài ($0^m1^n$), Loại 2 khớp được 1 cặp đối xứng ($0^n1^n$), Loại 1 khớp đồng thời 3 nhóm ($0^n1^n2^n$).',
  ['Phân Loại Văn Phạm Theo Hệ Thống Phân Cấp Chomsky', 'Phần 12 · Phân cấp Chomsky'],
  '$\\{0^m 1^n\\}$ sinh được bằng văn phạm chính quy ($S \\to 0S \\mid 1A \\mid 1 \\mid \\lambda,\\; A \\to 1A \\mid 1$) nên là ngôn ngữ Loại 3.',
  '$\\{0^n 1^n\\}$ sinh bởi CFG $S \\to 0S1 \\mid \\lambda$ (Loại 2) nhưng không có automat hữu hạn nhận dạng nên không phải Loại 3.',
  '$\\{0^n 1^n 2^n\\}$ sinh bởi văn phạm cảm ngữ cảnh (Loại 1) có quy tắc hoán vị $BA \\to AB$, nhưng không có văn phạm phi ngữ cảnh nào sinh được.'
);

add(12, '12.10',
  'Cho văn phạm $G = (V, T, S, P)$ với $V = \\{S, A, B, C, a, b, c\\}$, $T = \\{a, b, c\\}$, ký hiệu bắt đầu $S$ và $P = \\{S \\to AB,\\; A \\to Ca,\\; B \\to Cb,\\; B \\to b,\\; C \\to cb,\\; C \\to b\\}$. Khi phân tích cú pháp từ trên xuống (Top-Down), lý do chính xác nhất khẳng định xâu $bbbcba$ KHÔNG thuộc $L(G)$ là gì?',
  [
    'Mọi xâu kết thúc do $B$ sinh ra ($B \\to Cb$ hoặc $B \\to b$) đều buộc kết thúc bằng ký tự $b$, còn $bbbcba$ kết thúc bằng $a$.',
    'Ký hiệu $C$ không thể sinh ra chữ cái $c$ đứng ở giữa xâu.',
    'Văn phạm không sinh được xâu nào có độ dài bằng $6$.',
    'Từ $S$ chỉ sinh ra các xâu chứa duy nhất ký tự $a$ và $b$.'
  ],
  'Từ $S \\Rightarrow AB$, hãy nhìn vào ký tự cuối cùng mà biến $B$ luôn tạo ra ở cuối mỗi luật sinh của nó?',
  'Trong phân tích cú pháp Top-Down, kiểm tra bất biến đầu/cuối của từng ký hiệu không kết thúc giúp loại bỏ nhanh các nhánh vô nghiệm hoặc chứng minh xâu không hợp lệ.',
  ['Phân Tích Cú Pháp Từ Trên Xuống (Top-Down) & Từ Dưới Lên (Bottom-Up)', 'Phần 12 · Top-Down & Bottom-Up'],
  'Mọi dẫn xuất từ $S$ đều bắt đầu bằng $S \\Rightarrow AB$, do đó ký tự cuối cùng của mọi xâu trong $L(G)$ chính là ký tự cuối cùng do $B$ sinh ra.',
  'Hai luật sinh duy nhất của $B$ là $B \\to Cb$ và $B \\to b$; cả hai đều đặt ký tự kết thúc $b$ ở vị trí cuối cùng.',
  'Vì xâu $bbbcba$ kết thúc bằng ký tự $a \\neq b$, chắc chắn $bbbcba \\notin L(G)$ (hơn nữa $L(G)$ gồm đúng $6$ xâu: $bab, babb, bacbb, cbab, cbabb, cbacbb$ đều có đúng $1$ chữ $a$ và kết thúc bằng $b$, trong đó $cbacbb$ có độ dài $6$).'
);

add(12, 'Slide 12',
  'Xét đặc tả dạng Backus–Naur (BNF) của biểu thức số học: $\\langle\\text{expr}\\rangle ::= (\\langle\\text{expr}\\rangle) \\mid \\langle\\text{expr}\\rangle + \\langle\\text{expr}\\rangle \\mid \\langle\\text{expr}\\rangle * \\langle\\text{expr}\\rangle \\mid \\langle\\text{var}\\rangle$ và $\\langle\\text{var}\\rangle ::= x \\mid y$. Dạng BNF này tương đương với tổng cộng bao nhiêu luật sinh riêng lẻ trong văn phạm phi ngữ cảnh?',
  6,
  'Mỗi dấu gạch đứng $|$ ngăn cách các vế phải thay thế của cùng một ký hiệu không kết thúc: mệnh đề thứ nhất có mấy nhánh và mệnh đề thứ hai có mấy nhánh?',
  'Dạng Backus–Naur (BNF) là cách viết gọn cho văn phạm Loại 2 bằng cách gộp mọi luật sinh cùng vế trái thành một mệnh đề dùng $::=$ và ngăn cách các vế phải bằng dấu $|$.',
  ['Dạng Backus–Naur (BNF)', 'Phần 12 · Dạng Backus–Naur (BNF)'],
  'Mệnh đề của $\\langle\\text{expr}\\rangle$ gộp $4$ vế phải phân cách bởi $3$ dấu $|$: $(\\langle\\text{expr}\\rangle)$, $\\langle\\text{expr}\\rangle + \\langle\\text{expr}\\rangle$, $\\langle\\text{expr}\\rangle * \\langle\\text{expr}\\rangle$, và $\\langle\\text{var}\\rangle$ ($4$ luật sinh).',
  'Mệnh đề của $\\langle\\text{var}\\rangle$ gộp $2$ vế phải: $x$ và $y$ ($2$ luật sinh).',
  'Tổng cộng BNF này biểu diễn chính xác $4 + 2 = 6$ luật sinh riêng lẻ.'
);

// ==================== TUẦN 13: AUTOMAT HỮU HẠN (FSM, DFA & NFA) ====================
add(13, 'Slide 13',
  'Máy hữu hạn trạng thái có đầu ra làm trễ $1$ đơn vị thời gian xuất ra xâu $0 x_1 x_2 \\dots x_{k-1}$ khi nhận xâu đầu vào $x_1 x_2 \\dots x_k$. Nhập xâu đầu ra do máy sinh ra khi nhận đầu vào <code>101101</code>:',
  { text: '010110', accept: ['010110'] },
  'Bit đầu tiên của xâu đầu ra luôn là $0$, còn $5$ bit tiếp theo chính là những bit nào của xâu đầu vào $101101$?',
  'Máy trễ $1$ đơn vị thời gian dùng $3$ trạng thái (khởi đầu $s_0$, nhớ bit vừa đọc là $0$ ở $s_1$, hoặc nhớ $1$ ở $s_2$) để dịch toàn bộ xâu đầu vào sang phải $1$ vị trí và chèn bit $0$ vào đầu.',
  ['Các Mô Hình Máy Có Đầu Ra Kinh Điển Trong Slide', 'Phần 13 · Các mô hình máy Mealy'],
  'Gọi đầu vào $x_1 x_2 x_3 x_4 x_5 x_6 = 101101$ ($k = 6$).',
  'Áp dụng công thức máy trễ $1$ bước: đầu ra là $0 x_1 x_2 x_3 x_4 x_5 = 010110$ (bit cuối $x_6 = 1$ chỉ được lưu vào trạng thái mới chứ chưa kịp xuất ra).',
  'Kết quả xâu đầu ra là <code>010110</code>.'
);

add(13, '13.BT1',
  'Xét máy cộng nhị phân Mealy $2$ trạng thái: $s_0$ (nhớ $c = 0$) và $s_1$ (nhớ $c = 1$), bắt đầu ở $s_0$. Mỗi bước, từ trạng thái có bit nhớ hiện tại $c \\in \\{0, 1\\}$, máy đọc cặp bit $(a_i, b_i)$, xuất bit tổng $(a_i + b_i + c) \\bmod 2$ và chuyển sang trạng thái nhớ mới $\\lfloor (a_i + b_i + c)/2 \\rfloor$. Cho dãy $5$ cặp bit đầu vào liên tiếp (từ bit thấp nhất đến cao nhất) là $(1,0), (1,1), (0,1), (1,0), (0,0)$. Nhập xâu $5$ bit đầu ra sinh ra theo đúng thứ tự $5$ bước:',
  { text: '10001', accept: ['10001'] },
  'Hãy theo dõi cặp (trạng thái nhớ hiện tại, bit tổng xuất ra) qua từng bước từ $s_0$ với $c = 0$?',
  'Máy cộng nhị phân chỉ cần đúng $2$ trạng thái ($s_0$: nhớ $0$, $s_1$: nhớ $1$) để cộng hai số nguyên nhị phân có độ dài tùy ý từ phải sang trái.',
  ['Bài Tập 1: Trace Máy Cộng Nhị Phân & Thiết Kế Máy Mealy Chia Hết Cho 3', 'Phần 13 · Trace máy cộng nhị phân'],
  'Bước 1: $s_0$ đọc $(1,0) \\implies 1+0+0=1$: xuất <code>1</code>, sang $s_0$. Bước 2: $s_0$ đọc $(1,1) \\implies 1+1+0=2$: xuất <code>0</code>, sang $s_1$.',
  'Bước 3: $s_1$ đọc $(0,1) \\implies 0+1+1=2$: xuất <code>0</code>, sang $s_1$. Bước 4: $s_1$ đọc $(1,0) \\implies 1+0+1=2$: xuất <code>0</code>, sang $s_1$.',
  'Bước 5: $s_1$ đọc $(0,0) \\implies 0+0+1=1$: xuất <code>1</code>, sang $s_0$. Chuỗi đầu ra là <code>10001</code> (ứng với $1011_2 + 0110_2 = 11 + 6 = 17 = 10001_2$).'
);

add(13, '13.2',
  'Một máy bán nước tự động giá $35$ xu có các trạng thái $s_0, s_1, \\dots, s_7$ biểu diễn tổng số tiền đã nạp ($0, 5, 10, 15, 20, 25, 30, \\ge 35$ xu). Khi tổng chưa đủ $35$ xu máy không trả gì (ký hiệu $n$); khi tổng vượt quá $35$ xu máy dừng ở trạng thái đủ tiền $s_7$ (chờ người dùng bấm chọn nước) và trả lại phần tiền thừa ngay bước đó. Nếu xuất phát từ $s_0$ và nạp liên tiếp hai đồng $10$ xu rồi một đồng $25$ xu, dãy trạng thái và đầu ra ở $3$ bước là gì?',
  [
    'Trạng thái: $s_0 \\to s_2 \\to s_4 \\to s_7$; Đầu ra: không ($n$), không ($n$), trả thừa $10$ xu.',
    'Trạng thái: $s_0 \\to s_1 \\to s_2 \\to s_7$; Đầu ra: không ($n$), không ($n$), trả thừa $15$ xu.',
    'Trạng thái: $s_0 \\to s_2 \\to s_4 \\to s_6$; Đầu ra: không ($n$), không ($n$), trả thừa $5$ xu.',
    'Trạng thái: $s_0 \\to s_2 \\to s_4 \\to s_0$; Đầu ra: không ($n$), không ($n$), ra nước ngay và trả thừa $10$ xu.'
  ],
  'Cộng dồn số tiền sau mỗi đồng xu ($10$, $+10$, $+25$) và so với mức $35$ xu để biết trạng thái kế tiếp và số xu thừa?',
  'Trong máy hữu hạn trạng thái có đầu ra (máy Mealy), mỗi trạng thái mã hóa tổng tiền tích lũy (lượng thông tin quá khứ hữu hạn cần nhớ), còn hàm đầu ra $g(s, i)$ quyết định tiền thừa hay sản phẩm trả ra.',
  ['Định Nghĩa Bộ 6 Thành Phần & Hai Cách Biểu Diễn', 'Phần 13 · Định nghĩa máy Mealy'],
  'Bước 1 (nạp $10$ xu): $0 + 10 = 10$ xu $\\implies s_0 \\to s_2$, chưa đủ $35$ xu nên đầu ra là $n$ (không có gì).',
  'Bước 2 (nạp $10$ xu): $10 + 10 = 20$ xu $\\implies s_2 \\to s_4$, vẫn chưa đủ $35$ xu nên đầu ra là $n$.',
  'Bước 3 (nạp $25$ xu): $20 + 25 = 45$ xu $\\implies s_4 \\to s_7$ (đủ $35$ xu) và trả lại phần tiền thừa $45 - 35 = 10$ xu (chờ người dùng bấm chọn nước).'
);

add(13, 'Slide 13',
  'Cho DFA $M = (S, I, f, s_0, F)$ với $S = \\{s_0, s_1, s_2, s_3\\}$, $I = \\{0, 1\\}$, $F = \\{s_0, s_3\\}$ và hàm chuyển: $f(s_0,0)=s_0, f(s_0,1)=s_1$; $f(s_1,0)=s_0, f(s_1,1)=s_2$; $f(s_2,0)=s_0, f(s_2,1)=s_0$; $f(s_3,0)=s_2, f(s_3,1)=s_1$. Sau khi đọc hết xâu đầu vào <code>11011</code> từ $s_0$, máy dừng ở trạng thái nào? (Nhập <code>s0</code>, <code>s1</code>, <code>s2</code> hoặc <code>s3</code>)',
  { text: 's2', accept: ['s2', 's_2'] },
  'Hãy áp dụng từng bước công thức đệ quy $f(s, xa) = f(f(s, x), a)$ lần lượt cho $5$ ký tự $1, 1, 0, 1, 1$ bắt đầu từ $s_0$?',
  'Hàm chuyển mở rộng $f(s_0, x)$ của DFA xác định một trạng thái đích duy nhất bằng cách lần lượt chuyển trạng thái theo từng ký hiệu của xâu $x$; $x \\in L(M) \\iff f(s_0, x) \\in F$.',
  ['Định Nghĩa DFA, Hàm Chuyển Mở Rộng & Ngôn Ngữ L(M)', 'Phần 13 · Hàm chuyển mở rộng DFA'],
  'Đọc <code>1</code>: $f(s_0, 1) = s_1$. Đọc <code>1</code>: $f(s_1, 1) = s_2$.',
  'Đọc <code>0</code>: $f(s_2, 0) = s_0$. Đọc <code>1</code>: $f(s_0, 1) = s_1$.',
  'Đọc <code>1</code>: $f(s_1, 1) = s_2$. Vậy $f(s_0, 11011) = s_2$ (và vì $s_2 \\notin F$ nên xâu <code>11011</code> không được chấp nhận).'
);

add(13, 'Slide 13',
  'Cho DFA $M = (S, I, f, s_0, F)$ với $S = \\{s_0, s_1, s_2\\}$, $I = \\{0, 1\\}$, trạng thái xuất phát $s_0$, $F = \\{s_2\\}$ và hàm chuyển: $f(s_0,0)=s_1, f(s_0,1)=s_0$; $f(s_1,0)=s_2, f(s_1,1)=s_0$; $f(s_2,0)=s_2, f(s_2,1)=s_0$. Ngôn ngữ $L(M)$ mà máy $M$ nhận dạng là gì?',
  [
    'Tập tất cả các xâu nhị phân kết thúc bằng hai bit $0$ liên tiếp (<code>00</code>).',
    'Tập tất cả các xâu nhị phân chứa ít nhất hai bit $0$ liên tiếp ở bất kỳ vị trí nào.',
    'Tập tất cả các xâu nhị phân bắt đầu bằng hai bit $0$ liên tiếp (<code>00</code>).',
    'Tập tất cả các xâu nhị phân chứa tổng cộng đúng hai bit $0$.'
  ],
  'Hãy giải nghĩa ý nghĩa của $3$ trạng thái $s_0, s_1, s_2$ theo số bit $0$ liên tiếp vừa xuất hiện ở cuối xâu đang đọc?',
  'Mỗi trạng thái DFA đại diện cho độ dài hậu tố khớp với mẫu cần tìm: $s_0$ ($0$ bit $0$ ở cuối), $s_1$ (đúng $1$ bit $0$ ở cuối), $s_2$ (ít nhất $2$ bit $0$ liên tiếp ở cuối).',
  ['Cách Đọc Bảng Trạng Thái & Thiết Kế DFA', 'Phần 13 · Đọc bảng & thiết kế DFA'],
  'Bất cứ khi nào đọc ký tự $1$, cả $s_0, s_1, s_2$ đều bị đẩy về $s_0$ (hậu tố $0$ liên tiếp bị cắt đứt về $0$).',
  'Khi đọc ký tự $0$: $s_0 \\xrightarrow{0} s_1$ (có $1$ bit $0$ ở cuối), $s_1 \\xrightarrow{0} s_2$ (có $2$ bit $0$ liên tiếp ở cuối), và $s_2 \\xrightarrow{0} s_2$ (vẫn kết thúc bằng <code>00</code>).',
  'Vì $F = \\{s_2\\}$ nên $M$ chấp nhận xâu khi và chỉ khi xâu kết thúc bằng <code>00</code>.'
);

add(13, '13.BT2',
  'Để thiết kế một DFA nhận dạng tập tất cả các xâu nhị phân đồng thời thỏa mãn hai điều kiện: chứa <b>số chẵn bit $0$</b> và chứa <b>số lẻ bit $1$</b>, cần tối thiểu bao nhiêu trạng thái?',
  4,
  'Với hai biến nhị phân độc lập (tính chẵn/lẻ của số bit $0$ và tính chẵn/lẻ của số bit $1$), có bao nhiêu tổ hợp trạng thái có thể xảy ra?',
  'Khi kết hợp hai điều kiện độc lập, kỹ thuật tích Đề-các trạng thái ($S = S_1 \\times S_2$) tạo ra số trạng thái bằng tích số lớp tương đương của từng điều kiện.',
  ['Bài Tập 2: Thiết Kế DFA Với Hai Điều Kiện Đồng Thời (Chẵn 0 & Lẻ 1)', 'Phần 13 · Thiết kế DFA 2 điều kiện'],
  'Số bit $0$ có $2$ khả năng (Chẵn $E_0$, Lẻ $O_0$) và số bit $1$ có $2$ khả năng (Chẵn $E_1$, Lẻ $O_1$).',
  'Tổ hợp đầy đủ gồm $2 \\times 2 = 4$ trạng thái phân biệt đôi một: $(E_0,E_1)$ (xuất phát), $(E_0,O_1)$ (trạng thái kết thúc duy nhất), $(O_0,E_1)$, $(O_0,O_1)$.',
  'Bốn trạng thái này không thể gộp thêm vì từ mỗi cặp đều tồn tại xâu phân biệt hậu tố, do đó số trạng thái tối thiểu là $4$.'
);

add(13, 'Slide 13',
  'Điểm khác biệt bản chất nhất trong định nghĩa toán học giữa automat hữu hạn không tất định (NFA) và automat hữu hạn tất định (DFA) là gì?',
  [
    'Hàm chuyển của NFA ánh xạ vào tập lũy thừa $f: S \\times I \\to \\mathcal{P}(S)$ (có thể có $0, 1$ hoặc nhiều trạng thái kế tiếp), và $x \\in L(M) \\iff f(s_0, x) \\cap F \\neq \\emptyset$.',
    'NFA có thể nhận dạng được nhiều ngôn ngữ hơn hẳn DFA, bao gồm cả ngôn ngữ $\\{0^n 1^n\\}$.',
    'NFA có tập trạng thái $S$ vô hạn còn DFA có tập trạng thái $S$ hữu hạn.',
    'NFA chỉ chấp nhận xâu $x$ khi TẤT CẢ các nhánh trạng thái trong $f(s_0, x)$ đều thuộc tập kết thúc $F$.'
  ],
  'Trong NFA, một cặp $(s, a)$ có thể đi tới tập con các trạng thái (kể cả $\\emptyset$), và chỉ cần mấy nhánh đạt tới $F$ để xâu được chấp nhận?',
  'NFA mở rộng hàm chuyển sang $f: S \\times I \\to \\mathcal{P}(S)$ và chấp nhận theo quy tắc "tồn tại ít nhất một đường đi tới $F$" ($f(s_0, x) \\cap F \\neq \\emptyset$), nhưng về sức mạnh nhận dạng ngôn ngữ thì hoàn toàn tương đương DFA.',
  ['Định Nghĩa NFA & So Sánh Với DFA', 'Phần 13 · Định nghĩa NFA vs DFA'],
  'Ở DFA, mỗi cặp $(s, a)$ xác định duy nhất một trạng thái trong $S$; ở NFA, $f(s, a) \\subseteq S$ là một tập con (có thể rỗng hoặc nhiều phần tử).',
  'Một xâu $x$ được NFA chấp nhận khi và chỉ khi tồn tại ít nhất một trạng thái kết thúc trong $f(s_0, x)$, tức $f(s_0, x) \\cap F \\neq \\emptyset$.',
  'Theo Định lý tương đương NFA–DFA, lớp ngôn ngữ NFA nhận dạng trùng khít với lớp ngôn ngữ DFA (đều là tập chính quy).'
);

add(13, 'Slide 13',
  'Xét NFA $M_0 = (S, I, f, s_0, F_0)$ với $S = \\{s_0, s_1, s_2, s_3, s_4\\}$, $I = \\{0, 1\\}$, trạng thái xuất phát $s_0$, $F_0 = \\{s_0, s_4\\}$ và hàm chuyển: $f(s_0,0)=\\{s_0,s_2\\}, f(s_0,1)=\\{s_1\\}$; $f(s_1,0)=\\{s_3\\}, f(s_1,1)=\\{s_4\\}$; $f(s_2,0)=\\emptyset, f(s_2,1)=\\{s_4\\}$; $f(s_3,0)=\\{s_3\\}, f(s_3,1)=\\emptyset$; $f(s_4,0)=\\{s_3\\}, f(s_4,1)=\\{s_3\\}$. Tập trạng thái $f(s_0, 01)$ và kết luận về xâu <code>01</code> là gì?',
  [
    '$f(s_0, 01) = \\{s_1, s_4\\}$; xâu <code>01</code> ĐƯỢC chấp nhận vì $s_4 \\in F_0$.',
    '$f(s_0, 01) = \\{s_1, s_4\\}$; xâu <code>01</code> KHÔNG được chấp nhận vì $s_1 \\notin F_0$.',
    '$f(s_0, 01) = \\{s_0, s_4\\}$; xâu <code>01</code> ĐƯỢC chấp nhận vì cả hai thuộc $F_0$.',
    '$f(s_0, 01) = \\{s_1, s_3\\}$; xâu <code>01</code> KHÔNG được chấp nhận vì giao $F_0$ bằng $\\emptyset$.'
  ],
  'Sau khi đọc <code>0</code> từ $s_0$ thu được $\\{s_0, s_2\\}$, hãy lấy hợp $f(s_0, 1) \\cup f(s_2, 1)$ rồi kiểm tra giao với $F_0 = \\{s_0, s_4\\}$?',
  'Với tập trạng thái $Q \\subseteq S$ trong NFA, đọc ký hiệu $a$ cho $f(Q, a) = \\bigcup_{s \\in Q} f(s, a)$, và chỉ cần một phần tử thuộc $F_0$ là đủ để chấp nhận.',
  ['Ví Dụ NFA Chuẩn Trong Slide & Giản Đồ Trạng Thái', 'Phần 13 · Ví dụ NFA chuẩn'],
  'Đọc bit đầu <code>0</code>: $f(s_0, 0) = \\{s_0, s_2\\}$.',
  'Đọc bit thứ hai <code>1</code>: $f(\\{s_0, s_2\\}, 1) = f(s_0, 1) \\cup f(s_2, 1) = \\{s_1\\} \\cup \\{s_4\\} = \\{s_1, s_4\\}$.',
  'Vì $\\{s_1, s_4\\} \\cap F_0 = \\{s_4\\} \\neq \\emptyset$, xâu <code>01</code> ĐƯỢC máy $M_0$ chấp nhận.'
);

add(13, '13.10',
  'Khi chuyển đổi một NFA gồm đúng $n = 4$ trạng thái sang DFA tương đương bằng thuật toán Xây dựng Tập con (Subset Construction), về mặt lý thuyết DFA có thể có tối đa bao nhiêu trạng thái (tính cả trạng thái rỗng $\\emptyset$)?',
  16,
  'Mỗi trạng thái của DFA tương đương là một tập con của tập trạng thái $S$ của NFA; một tập $4$ phần tử có bao nhiêu tập con?',
  'Thuật toán Tập con biến mỗi tập con $Q \\subseteq S$ thành một trạng thái của DFA, do đó không gian trạng thái lý thuyết tối đa là $|\\mathcal{P}(S)| = 2^{|S|}$ (dù thực tế chỉ giữ các tập con đạt tới được từ $\\{s_0\\}$).',
  ['Định Lý Tương Đương NFA–DFA & Thuật Toán Xây Dựng Tập Con', 'Phần 13 · Thuật toán xây dựng tập con'],
  'Tập trạng thái của NFA có lực lượng $|S| = 4$.',
  'Số tập con có thể tạo thành từ $S$ (bao gồm cả $\\emptyset$) là $|\\mathcal{P}(S)| = 2^4 = 16$.',
  'Vì vậy DFA xây dựng bằng Subset Construction có tối đa $16$ trạng thái.'
);

// ==================== TUẦN 14: TẬP CHÍNH QUY & ĐOÁN NHẬN NGÔN NGỮ ====================
add(14, '13.4',
  'Cho tập các xâu nhị phân $A = \\{0, 11\\}$. Tập lũy thừa $A^2 = AA$ gồm bao nhiêu xâu phân biệt?',
  4,
  'Hãy liệt kê tất cả các phép ghép $xy$ với $x \\in \\{0, 11\\}$ và $y \\in \\{0, 11\\}$ xem có xâu nào bị trùng nhau không?',
  'Phép ghép hai tập xâu $AB = \\{xy \\mid x \\in A, y \\in B\\}$ luôn thỏa $|AB| \\le |A|\\cdot|B|$; dấu bằng xảy ra khi mọi cách ghép tạo ra xâu phân biệt.',
  ['Phép Ghép, Lũy Thừa và Bao Đóng Kleene A*', 'Phần 14 · Phép ghép, lũy thừa & A*'],
  'Thực hiện ghép từng phần tử của $A = \\{0, 11\\}$ với chính nó: $0 \\cdot 0 = 00$, $0 \\cdot 11 = 011$, $11 \\cdot 0 = 110$, $11 \\cdot 11 = 1111$.',
  'Cả $4$ xâu $00, 011, 110, 1111$ đều đôi một khác nhau.',
  'Do đó $|A^2| = 4$.'
);

add(14, 'Slide 14',
  'Cho $A$ là một tập con bất kỳ của $V^*$. Đẳng thức hoặc bao hàm thức nào sau đây <b>LUÔN ĐÚNG</b> với mọi tập $A$ (kể cả khi $A = \\emptyset$ hoặc $\\lambda \\notin A$)?',
  [
    '$(A^*)^* = A^*$.',
    '$A \\subseteq A^2$.',
    '$A^* A = A^*$.',
    '$|A^n| = |A|^n$ với mọi $n \\ge 1$ và $A$ hữu hạn.'
  ],
  'Hãy thử phản ví dụ đơn giản $A = \\{0\\}$ và $A = \\{0, 00\\}$ cho từng đáp án?',
  'Bao đóng Kleene có tính lũy đẳng $(A^*)^* = A^*$ và luôn chứa $A^0 = \\{\\lambda\\}$ (kể cả $\\emptyset^* = \\{\\lambda\\}$), trong khi các tính chất trực giác như $A \\subseteq A^2$, $A^*A = A^*$ hay $|A^n| = |A|^n$ đều có phản ví dụ.',
  ['Các Đẳng Thức & Bẫy Đúng/Sai Kinh Điển Về Tập Xâu', 'Phần 14 · Đẳng thức & bẫy tập xâu'],
  'Bác bỏ $A \\subseteq A^2$: chọn $A = \\{0\\} \\implies A^2 = \\{00\\}$, rõ ràng $0 \\notin A^2$.',
  'Bác bỏ $A^*A = A^*$: chọn $A = \\{0\\}$, khi đó $\\lambda \\in A^*$ nhưng $\\lambda \\notin A^*A = \\{0^k \\mid k \\ge 1\\}$. Bác bỏ $|A^n|=|A|^n$: chọn $A = \\{0, 00\\}$, $|A^2| = |\\{00, 000, 0000\\}| = 3 < 2^2 = 4$.',
  'Với $(A^*)^* = A^*$: mọi phép ghép hữu hạn các xâu thuộc $A^*$ vẫn là phép ghép hữu hạn các xâu thuộc $A$, nên $(A^*)^* = A^*$ luôn đúng.'
);

add(14, 'Slide 14',
  'Xâu nhị phân <code>1011</code> <b>KHÔNG</b> thuộc tập chính quy nào trong các biểu thức chính quy sau đây?',
  [
    '$1(00)^*(11)^*$',
    '$10^*1^*$',
    '$1(01)^*1^*$',
    '$(10)^*(11)^*$'
  ],
  'Trong biểu thức $1(00)^*(11)^*$, số lượng chữ số $0$ đứng sau bit $1$ đầu tiên bắt buộc phải có tính chất chẵn hay lẻ?',
  'Kiểm tra một xâu có khớp biểu thức chính quy hay không thực chất là tìm cách phân rã xâu thành các mảnh con khớp từng thành phần nối tiếp, hợp ($\\cup$) và lặp ($^*$).',
  ['Định Nghĩa Đệ Quy Biểu Thức Chính Quy', 'Phần 14 · Định nghĩa biểu thức chính quy'],
  'Kiểm tra <code>1011</code> với $10^*1^*$: tách <code>1</code> + <code>0</code> + <code>11</code> (khớp). Với $1(01)^*1^*$: tách <code>1</code> + <code>01</code> + <code>1</code> (khớp). Với $(10)^*(11)^*$: tách <code>10</code> + <code>11</code> (khớp).',
  'Với $1(00)^*(11)^*$: sau bit <code>1</code> đầu tiên chỉ có thể có một số <b>chẵn</b> bit <code>0</code> ($0, 2, 4, \\dots$), tiếp theo là một số chẵn bit <code>1</code>.',
  'Xâu <code>1011</code> có đúng $1$ bit <code>0</code> (số lẻ), nên <code>1011</code> KHÔNG thuộc $1(00)^*(11)^*$.'
);

add(14, '14.2c',
  'Trên bảng chữ cái $I = \\{0, 1\\}$, biểu thức chính quy nào mô tả chính xác tập tất cả các xâu nhị phân mà <b>mọi chữ số $1$ đều được theo sau ngay lập tức bởi hai chữ số $0$</b>?',
  [
    '$(0 \\cup 100)^*$',
    '$(100)^*$',
    '$0^*(100)^*$',
    '$(0 \\cup 1)^* 100$'
  ],
  'Mỗi khi gặp số $1$ ta buộc phải gom thành khối nguyên vẹn <code>100</code>, còn những số $0$ tự do có thể đứng ở đâu trong xâu?',
  'Khi ràng buộc áp đặt cho mọi lần xuất hiện của một ký tự (như mỗi bit <code>1</code> phải kéo theo <code>00</code>), hãy đóng gói nó thành khối nguyên tử <code>100</code> rồi lặp tùy ý cùng các ký tự tự do <code>0</code>.',
  ['Đọc Hiểu & Chuyển Đổi Hai Chiều (Ngôn Ngữ Tự Nhiên ↔ Biểu Thức Chính Quy)', 'Phần 14 · Ngôn ngữ ↔ biểu thức chính quy'],
  'Một xâu hợp lệ (kể cả xâu rỗng $\\lambda$ hay xâu chỉ toàn bit $0$) được tạo bằng cách nối tùy ý hai loại khối: khối đơn <code>0</code> và khối nguyên tử <code>100</code>.',
  'Loại $(100)^*$ vì bỏ sót các xâu có bit <code>0</code> dư như <code>0</code> hoặc <code>01000</code>; loại $0^*(100)^*$ vì bỏ sót <code>1000100</code>; loại $(0 \\cup 1)^*100$ vì chứa <code>1100</code> (bit <code>1</code> đầu không có <code>00</code> theo sau).',
  'Do đó biểu thức chính quy chính xác là $(0 \\cup 100)^*$.'
);

add(14, '14.2e',
  'Biểu thức chính quy nào sau đây mô tả chính xác tập tất cả các xâu nhị phân chứa <b>một số chẵn các chữ số $1$</b> (tính cả $0$ chữ số $1$)?',
  [
    '$0^*(10^*10^*)^*$',
    '$0^*(11)^*0^*$',
    '$(0 \\cup 11)^*$',
    '$(10^*1)^*$'
  ],
  'Giữa hai bit $1$ tạo thành một cặp chẵn có thể chen bao nhiêu bit $0$ tùy ý, và ở đầu/cuối xâu thì sao?',
  'Để bảo đảm tổng số bit $1$ chẵn trong khi số bit $0$ hoàn toàn tự do, ta ghép từng cặp $10^*1$ xen kẽ tùy ý với các đoạn $0^*$.',
  ['Bài Tập 1: Kiểm Tra Xâu & Viết Biểu Thức Chính Quy (BTVN Tuần 14)', 'Phần 14 · Bài tập biểu thức chính quy'],
  'Mỗi cặp bit $1$ kẹp giữa số lượng tùy ý bit $0$ có dạng $10^*1$; lặp lại $k \\ge 0$ cặp cùng các đoạn $0^*$ ở đầu và sau mỗi cặp tạo ra $0^*(10^*10^*)^*$.',
  'Khi $k = 0$ ta thu được $0^*$ (mọi xâu có $0$ bit $1$, kể cả $\\lambda$); khi $k \\ge 1$ mọi vị trí bit $0$ giữa các cặp bit $1$ đều sinh được (ví dụ <code>010010</code>).',
  'Các phương án còn lại đều thiếu xâu hợp lệ: $0^*(11)^*0^*$ và $(0 \\cup 11)^*$ bỏ sót <code>101</code>; $(10^*1)^*$ bỏ sót <code>0</code> và <code>011</code>.'
);

add(14, 'Slide 14',
  'Nội dung cốt lõi của <b>Định lý Kleene</b> (1956) khẳng định điều gì về tập chính quy và automat hữu hạn?',
  [
    'Một tập ngôn ngữ $L$ là tập chính quy khi và chỉ khi tồn tại một automat hữu hạn (DFA hoặc NFA) nhận dạng được $L$.',
    'Mọi ngôn ngữ phi ngữ cảnh (Loại 2) đều có thể biểu diễn bằng một biểu thức chính quy.',
    'Một ngôn ngữ là chính quy khi và chỉ khi nó có lực lượng hữu hạn.',
    'Tồn tại những biểu thức chính quy chỉ NFA mới nhận dạng được mà không có DFA nào nhận dạng được.'
  ],
  'Định lý Kleene thiết lập cầu nối tương đương hai chiều ("khi và chỉ khi") giữa hai khái niệm nào?',
  'Định lý Kleene đồng nhất hoàn toàn $3$ cách mô tả lớp ngôn ngữ Loại 3: Biểu thức chính quy $\\iff$ Automat hữu hạn (DFA/NFA) $\\iff$ Văn phạm chính quy.',
  ['Định Lý Kleene: Tập Chính Quy ↔ Automat Hữu Hạn', 'Phần 14 · Định lý Kleene'],
  'Chiều thuận: từ $3$ máy cơ sở cho $\\emptyset, \\{\\lambda\\}, \\{a\\}$ cùng $3$ phép lắp ghép NFA cho hợp $A \\cup B$, nối $AB$ và bao đóng Kleene $A^*$, mọi tập chính quy đều được nhận dạng bởi một NFA (và do đó bởi một DFA).',
  'Chiều đảo: mọi ngôn ngữ nhận dạng bởi automat hữu hạn đều có thể biểu diễn thành một biểu thức chính quy.',
  'Lưu ý tập chính quy vẫn có thể vô hạn (như $0^*$), và mọi ngôn ngữ NFA đều tương đương DFA.'
);

add(14, '14.4b',
  'Cho văn phạm chính quy $G = (V, T, S, P)$ với $V = \\{S, A, B, 0, 1\\}$, $T = \\{0, 1\\}$, ký hiệu bắt đầu $S$ và $P = \\{S \\to 1A,\\; S \\to 0,\\; S \\to \\lambda,\\; A \\to 0B,\\; B \\to 1B,\\; B \\to 1\\}$ ($\\lambda$ là xâu rỗng). Khi chuyển $G$ sang NFA tương đương $M = (S_M, I, f, s_0, F)$ với $I = \\{0, 1\\}$ và tập trạng thái $S_M = \\{s_0, s_A, s_B, s_F\\}$ (trong đó $s_0, s_A, s_B$ lần lượt ứng với $S, A, B$ và $s_F$ là trạng thái kết thúc bổ sung), tập trạng thái kết thúc $F$ và ngôn ngữ $L(G)$ là gì?',
  [
    '$F = \\{s_0, s_F\\}$ và $L(G) = \\{\\lambda, 0\\} \\cup \\{101^n \\mid n \\ge 1\\}$.',
    '$F = \\{s_F\\}$ và $L(G) = \\{0\\} \\cup \\{101^n \\mid n \\ge 1\\}$.',
    '$F = \\{s_0, s_B, s_F\\}$ và $L(G) = \\{\\lambda, 0, 10\\} \\cup \\{101^n \\mid n \\ge 1\\}$.',
    '$F = \\{s_0, s_F\\}$ và $L(G) = \\{\\lambda, 0\\} \\cup \\{10^n 1 \\mid n \\ge 1\\}$.'
  ],
  'Khi văn phạm chính quy có luật $S \\to \\lambda$, ngoài trạng thái kết thúc mới $s_F$ thì trạng thái nào nữa phải nằm trong $F$?',
  'Chuyển văn phạm chính quy sang NFA tạo trạng thái $s_X$ cho mỗi biến $X$ cộng thêm $s_F$: luật $X \\to aY$ thành chuyển $s_X \\xrightarrow{a} s_Y$, luật $X \\to a$ thành $s_X \\xrightarrow{a} s_F$, và có $S \\to \\lambda$ thì đưa $s_0$ vào $F$.',
  ['Quy Tắc Chuyển Đổi Hai Chiều (Văn Phạm ↔ Máy Hữu Hạn)', 'Phần 14 · Văn phạm chính quy ↔ Automat'],
  'Tạo tập trạng thái $\\{s_0, s_A, s_B, s_F\\}$. Vì có luật $S \\to \\lambda$, trạng thái xuất phát $s_0$ cũng thuộc $F$, nên $F = \\{s_0, s_F\\}$.',
  'Từ $S$: sinh trực tiếp $\\lambda$ hoặc $0$; hoặc đi theo nhánh $S \\to 1A \\to 10B$.',
  'Từ $B$, lặp $B \\to 1B$ ($k \\ge 0$ lần) rồi dừng bằng $B \\to 1$ sinh $1^n$ ($n \\ge 1$). Vậy $L(G) = \\{\\lambda, 0\\} \\cup \\{101^n \\mid n \\ge 1\\}$.'
);

add(14, 'Slide 14',
  'Trong chứng minh phản chứng ngôn ngữ $L = \\{0^n 1^n \\mid n \\ge 0\\}$ <b>không phải</b> tập chính quy bằng Nguyên lý Dirichlet: giả sử tồn tại DFA $M$ có $N = |S|$ trạng thái nhận dạng $L$. Xét $N+1$ tiền tố $0^0, 0^1, \\dots, 0^N$, theo Dirichlet tồn tại $0 \\le i < j \\le N$ sao cho $f(s_0, 0^i) = f(s_0, 0^j)$. Mâu thuẫn lập tức xảy ra vì máy $M$ buộc phải chấp nhận thêm xâu không hợp lệ nào?',
  [
    '$0^j 1^i$ (hoặc $0^i 1^j$), trong khi $i \\neq j$ nên xâu này không thuộc $L$.',
    '$0^N 1^N$, trong khi $0^N 1^N$ không thuộc $L$.',
    '$0^{i+j} 1^{i+j}$, vì độ dài vượt quá số trạng thái $N$.',
    '$1^i 0^j$, vì trạng thái $f(s_0, 0^i)$ là trạng thái kết thúc.'
  ],
  'Vì từ hai tiền tố $0^i$ và $0^j$ máy rơi vào CÙNG một trạng thái, điều gì xảy ra khi ta nối tiếp cùng một hậu tố $1^i$ (hoặc $1^j$) vào sau cả hai tiền tố đó?',
  'DFA chỉ có hữu hạn $N$ trạng thái nên không thể phân biệt vô hạn tiền tố $0^k$; hai tiền tố $0^i, 0^j$ ($i < j$) trùng trạng thái dẫn tới chấp nhận sai $0^j 1^i \\notin \\{0^n 1^n\\}$.',
  ['Chứng Minh {0ⁿ1ⁿ | n ≥ 0} Không Phải Tập Chính Quy', 'Phần 14 · Phản chứng {0ⁿ1ⁿ} không chính quy'],
  'Có $N + 1$ tiền tố $0^0, 0^1, \\dots, 0^N$ nhưng chỉ có $N$ trạng thái, nên theo Nguyên lý Dirichlet tồn tại $0 \\le i < j \\le N$ để $f(s_0, 0^i) = f(s_0, 0^j)$.',
  'Đọc tiếp cùng hậu tố $1^i$: $f(s_0, 0^j 1^i) = f(f(s_0, 0^j), 1^i) = f(f(s_0, 0^i), 1^i) = f(s_0, 0^i 1^i) \\in F$ (do $0^i 1^i \\in L$).',
  'Suy ra máy $M$ buộc phải chấp nhận $0^j 1^i$, mâu thuẫn vì $j > i$ nên $0^j 1^i \\notin L$.'
);

add(14, 'Slide 14',
  'Cách ghép cặp <b>chính xác</b> giữa $4$ lớp ngôn ngữ trong phân cấp Chomsky và mô hình máy nhận dạng tương ứng là phương án nào?',
  [
    'Loại 3 ↔ Automat hữu hạn (FA); Loại 2 ↔ Automat đẩy xuống (PDA); Loại 1 ↔ Máy giới hạn tuyến tính (LBA); Loại 0 ↔ Máy Turing (TM).',
    'Loại 3 ↔ PDA; Loại 2 ↔ FA; Loại 1 ↔ TM; Loại 0 ↔ LBA.',
    'Loại 3 ↔ DFA; Loại 2 ↔ NFA; Loại 1 ↔ PDA; Loại 0 ↔ Máy Turing.',
    'Loại 3 ↔ FA; Loại 2 ↔ LBA; Loại 1 ↔ PDA; Loại 0 ↔ Máy Turing.'
  ],
  'Mô hình máy nào bổ sung thêm đúng $1$ ngăn xếp (stack) không giới hạn để nhận dạng ngôn ngữ phi ngữ cảnh $\\{0^n 1^n\\}$?',
  'Mỗi bậc trong phân cấp Chomsky tương ứng chặt chẽ với cấu trúc bộ nhớ của máy nhận dạng: hữu hạn (FA) → ngăn xếp (PDA) → băng giới hạn tuyến tính (LBA) → băng vô hạn 2 phía (TM).',
  ['Vượt Ra Ngoài Tập Chính Quy: Automat Đẩy Xuống (PDA) & Phân Cấp Chomsky', 'Phần 14 · PDA & phân cấp Chomsky'],
  'Automat hữu hạn (DFA/NFA — bộ nhớ hữu hạn) nhận đúng lớp Loại 3 (ngôn ngữ chính quy).',
  'Automat đẩy xuống (PDA — FA kèm ngăn xếp) nhận đúng lớp Loại 2 (ngôn ngữ phi ngữ cảnh, như $\\{0^n 1^n\\}$).',
  'Máy có giới hạn tuyến tính (LBA) nhận lớp Loại 1 (cảm ngữ cảnh, như $\\{0^n 1^n 2^n\\}$), còn Máy Turing (TM) nhận tổng quát lớp Loại 0.'
);

// ==================== TUẦN 15: NHẬN DẠNG NGÔN NGỮ & MÁY TURING ====================
add(15, 'Slide 15',
  'Trong định nghĩa Máy Turing $T = (S, I, f, s_0)$ với quy tắc chuyển viết dưới dạng bộ năm $(s, x, s\', x\', d)$, phát biểu nào sau đây là <b>ĐÚNG</b>?',
  [
    'Khi ở trạng thái $s$ và đọc ký hiệu $x$, máy chuyển sang $s\'$, ghi đè $x\'$ lên ô hiện tại rồi dịch đầu đọc sang trái/phải $1$ ô theo $d \\in \\{L, R\\}$; máy dừng lại khi cặp $(s, x)$ không được định nghĩa trong $f$.',
    'Máy Turing chỉ được phép dịch đầu đọc sang phải ($R$) và chỉ dừng khi đọc hết toàn bộ dải băng vô hạn.',
    'Ở mỗi bước, máy ghi đè ký hiệu $x$ lên ô kế tiếp rồi giữ nguyên trạng thái $s$.',
    'Ký hiệu khoảng trống $B$ không nằm trong bộ chữ cái băng $I$ và không bao giờ xuất hiện trong bộ năm.'
  ],
  'Hãy đối chiếu ý nghĩa của từng thành phần trong bộ năm $(s, x, s\', x\', d)$ và điều kiện dừng của hàm cục bộ $f$?',
  'Máy Turing là máy hữu hạn trạng thái kết hợp dải băng vô hạn $2$ phía chứa ký hiệu trống $B \\in I$; hàm chuyển bộ phận $f: S \\times I \\rightharpoonup S \\times I \\times \\{R, L\\}$ dừng ngay khi không có luật cho $(s, x)$.',
  ['Bộ Tứ T = (S, I, f, s₀) và Quy Ước Bộ Năm (s, x, s\', x\', d)', 'Phần 15 · Bộ tứ & bộ năm Máy Turing'],
  'Bộ năm $(s, x, s\', x\', d)$ quy định: nếu đang ở trạng thái $s$ và ô hiện tại chứa $x$, máy chuyển sang trạng thái $s\'$, xóa $x$ để ghi $x\'$, rồi dịch đầu đọc $1$ ô sang phải ($d=R$) hoặc sang trái ($d=L$).',
  'Hàm $f$ là hàm bộ phận; nếu cặp $(s, x)$ không xuất hiện làm hai phần tử đầu của bất kỳ bộ năm nào, máy Turing dừng lại.',
  'Ký hiệu khoảng trống $B$ luôn thuộc bộ chữ cái băng $I$, và tại mọi thời điểm chỉ có hữu hạn ô khác $B$.'
);

add(15, '15.1',
  'Cho Máy Turing $T$ gồm $6$ bộ năm (với $B$ là ký hiệu khoảng trống trên các ô còn lại của băng): $(s_0, 0, s_0, 0, R)$, $(s_0, 1, s_1, 0, R)$, $(s_0, B, s_2, B, R)$, $(s_1, 0, s_1, 0, R)$, $(s_1, 1, s_0, 1, R)$, $(s_1, B, s_2, B, R)$. Xuất phát từ $s_0$ tại bit trái nhất của xâu đầu vào <code>11011</code>, hãy nhập xâu bit còn lại trên băng khi máy dừng:',
  { text: '01001', accept: ['01001'] },
  'Mỗi khi máy ở trạng thái $s_0$ và gặp bit <code>1</code> thì máy ghi gì và đổi sang trạng thái nào; còn khi ở $s_1$ gặp bit <code>1</code> thì máy làm gì?',
  'Trạng thái $s_0$ và $s_1$ đóng vai trò đếm chẵn/lẻ số bit <code>1</code> đã gặp: máy đổi các bit <code>1</code> ở vị trí xuất hiện lẻ (thứ 1, thứ 3, …) thành <code>0</code> và giữ nguyên các bit <code>1</code> chẵn cùng mọi bit <code>0</code>.',
  ['Bài Tập 1: Trace & Tìm Quy Luật Máy Turing (BTVN Tuần 15 — Bài 1)', 'Phần 15 · Trace Máy Turing (BTVN 1)'],
  'Bước 1: $(s_0, 1) \\to (s_1, 0, R)$ (băng <code>01011</code>). Bước 2: $(s_1, 1) \\to (s_0, 1, R)$ (băng <code>01011</code>).',
  'Bước 3: $(s_0, 0) \\to (s_0, 0, R)$ (băng <code>01011</code>). Bước 4: $(s_0, 1) \\to (s_1, 0, R)$ (băng <code>01001</code>).',
  'Bước 5: $(s_1, 1) \\to (s_0, 1, R)$ (băng <code>01001</code>). Bước 6: $(s_0, B) \\to (s_2, B, R)$ rồi dừng ở $s_2$. Kết quả trên băng là <code>01001</code>.'
);

add(15, 'Slide 15',
  'Cho Máy Turing gồm $7$ bộ năm (với $B$ là ký hiệu khoảng trống trên các ô còn lại của băng): $(s_0,0,s_0,0,R)$, $(s_0,1,s_1,1,R)$, $(s_0,B,s_3,B,R)$, $(s_1,0,s_0,0,R)$, $(s_1,1,s_2,0,L)$, $(s_1,B,s_3,B,R)$, $(s_2,1,s_3,0,R)$. Xuất phát từ $s_0$ tại bit đầu tiên của xâu <code>01101</code>, nhập xâu bit còn lại trên băng khi máy dừng:',
  { text: '00001', accept: ['00001'] },
  'Khi gặp cặp <code>11</code> đầu tiên ở trạng thái $s_1$, máy lùi đầu đọc sang trái ($L$) để làm gì với bit <code>1</code> đứng trước đó?',
  'Máy Turing này tìm cặp hai bit <code>11</code> liên tiếp đầu tiên trên băng, thay cả hai bit đó thành <code>00</code> nhờ bước lùi đầu đọc $(s_1, 1, s_2, 0, L)$, rồi lập tức dừng ở $s_3$.',
  ['Trace Từng Bước Máy Turing Mẫu Trong Slide', 'Phần 15 · Trace Máy Turing mẫu'],
  'Bước 1 (ô 0, <code>0</code>): $(s_0, 0) \\to (s_0, 0, R)$. Bước 2 (ô 1, <code>1</code>): $(s_0, 1) \\to (s_1, 1, R)$.',
  'Bước 3 (ô 2, <code>1</code>): $(s_1, 1) \\to (s_2, 0, L)$ — đổi ô 2 thành <code>0</code> (băng <code>01001</code>) và lùi về ô 1.',
  'Bước 4 (ô 1, <code>1</code>): $(s_2, 1) \\to (s_3, 0, R)$ — đổi ô 1 thành <code>0</code> (băng <code>00001</code>), sang $s_3$ không có luật chuyển nên dừng. Xâu còn lại trên băng là <code>00001</code>.'
);

add(15, 'Slide 15',
  'Theo quy ước của Rosen và Slide Tuần 15, một <b>trạng thái kết thúc</b> của Máy Turing $T$ và điều kiện để $T$ <b>chấp nhận</b> xâu $x \\in V^*$ được định nghĩa như thế nào?',
  [
    'Trạng thái kết thúc là trạng thái không phải trạng thái đầu tiên của bất kỳ bộ năm nào; $x$ được chấp nhận $\\iff$ máy dừng lại ở một trạng thái kết thúc.',
    'Trạng thái kết thúc là trạng thái bất kỳ mà máy dừng lại sau hữu hạn bước, bất kể trạng thái đó có xuất hiện ở đầu bộ năm khác hay không.',
    'Máy Turing chấp nhận $x$ $\\iff$ sau khi dừng trên băng chỉ còn toàn ký hiệu trống $B$.',
    'Nếu máy không dừng (lặp vô hạn) thì $x$ vẫn được coi là được chấp nhận nếu máy đã đi qua trạng thái $s_0$ nhiều hơn $1$ lần.'
  ],
  'Nếu máy dừng ở trạng thái $s_2$ khi gặp $B$, nhưng vẫn có một bộ năm $(s_2, 0, s_2, 0, R)$, thì $s_2$ có phải là trạng thái kết thúc không?',
  'Trong giáo trình Rosen/Slide 15, trạng thái kết thúc được nhận diện thuần túy bằng cú pháp: không bao giờ đứng ở vị trí đầu tiên của bất kỳ bộ năm nào; xâu bị từ chối nếu máy lặp vô hạn hoặc dừng ở trạng thái không kết thúc.',
  ['Trạng Thái Kết Thúc & Điều Kiện Chấp Nhận Xâu', 'Phần 15 · Trạng thái kết thúc & chấp nhận'],
  'Theo định nghĩa, trạng thái kết thúc là trạng thái không làm thành phần thứ nhất của bất kỳ bộ năm nào trong định nghĩa hàm chuyển $f$.',
  'Xâu $x$ được $T$ chấp nhận khi và chỉ khi bắt đầu từ $s_0$ tại ô đầu của $x$, máy $T$ dừng lại tại một trạng thái kết thúc.',
  'Ngược lại, nếu $T$ chạy vô hạn hoặc dừng ở trạng thái không kết thúc (chỉ thiếu luật cho ký hiệu hiện tại) thì $x$ không được chấp nhận.'
);

add(15, 'Slide 15',
  'Xét Máy Turing $12$ bộ năm nhận dạng ngôn ngữ phi chính quy $\\{0^n 1^n \\mid n \\ge 1\\}$ với $I = \\{0, 1, M, B\\}$ ($B$ là ký hiệu khoảng trống trên các ô còn lại của băng): $(s_0,0,s_1,M,R)$, $(s_1,0,s_1,0,R)$, $(s_1,1,s_1,1,R)$, $(s_1,M,s_2,M,L)$, $(s_1,B,s_2,B,L)$, $(s_2,1,s_3,M,L)$, $(s_3,1,s_3,1,L)$, $(s_3,0,s_4,0,L)$, $(s_3,M,s_5,M,R)$, $(s_4,0,s_4,0,L)$, $(s_4,M,s_0,M,R)$, $(s_5,M,s_6,M,R)$. Khi băng chứa đầu vào <code>01</code> và máy xuất phát từ trạng thái $s_0$ tại ký hiệu trái nhất, máy cần đúng bao nhiêu bước chuyển (áp dụng bộ năm) để dừng ở trạng thái kết thúc $s_6$?',
  6,
  'Hãy trace từng bước từ cấu hình đầu $(s_0, \\text{ô } 0 = 0)$ trên băng <code>01B</code> cho tới khi vào trạng thái kết thúc $s_6$?',
  'Máy Turing nhận dạng $\\{0^n 1^n\\}$ hoạt động bằng cách lặp đi lặp lại việc đánh dấu từng cặp gồm chữ số <code>0</code> trái nhất và chữ số <code>1</code> phải nhất thành ký hiệu <code>M</code> cho đến khi mọi ký hiệu đều đã ghép cặp.',
  ['Ví Dụ 2 (Slide): Nhận Dạng Ngôn Ngữ Phi Chính Quy {0ⁿ1ⁿ | n ≥ 1}', 'Phần 15 · Máy Turing nhận {0ⁿ1ⁿ}'],
  'Bước 1: $(s_0, 0) \\to (s_1, M, R)$ (băng <code>M1</code>, ô 1). Bước 2: $(s_1, 1) \\to (s_1, 1, R)$ (ô 2 là <code>B</code>).',
  'Bước 3: $(s_1, B) \\to (s_2, B, L)$ (lùi về ô 1 là <code>1</code>). Bước 4: $(s_2, 1) \\to (s_3, M, L)$ (băng <code>MM</code>, lùi về ô 0 là <code>M</code>).',
  'Bước 5: $(s_3, M) \\to (s_5, M, R)$ (sang ô 1 là <code>M</code>). Bước 6: $(s_5, M) \\to (s_6, M, R)$ rồi dừng ở trạng thái kết thúc $s_6$. Tổng cộng đúng $6$ bước.'
);

add(15, 'Slide 15',
  'Theo quy ước biểu diễn nhất phân (unary representation) trên Máy Turing, mỗi số nguyên không âm $n$ được biểu diễn bởi xâu gồm $n + 1$ chữ số <code>1</code>, còn bộ các số nguyên được ngăn cách bằng ký hiệu <code>*</code>. Hãy nhập xâu trên băng biểu diễn cặp số $(2, 0)$:',
  { text: '111*1', accept: ['111*1'] },
  'Số $2$ cần bao nhiêu chữ số <code>1</code>, và số $0$ cần bao nhiêu chữ số <code>1</code> theo quy tắc $n \\mapsto 1^{n+1}$?',
  'Biểu diễn nhất phân dùng $n+1$ ký tự <code>1</code> cho số nguyên không âm $n$ (để số $0$ vẫn có biểu diễn khác rỗng là <code>1</code>), ngăn cách các đối số bởi dấu <code>*</code>.',
  ['Biểu Diễn Nhất Phân Số Nguyên & Bộ k Số Nguyên', 'Phần 15 · Biểu diễn nhất phân'],
  'Theo quy ước, số $n_1 = 2$ được biểu diễn bằng $2 + 1 = 3$ chữ số <code>1</code>, tức <code>111</code>.',
  'Số $n_2 = 0$ được biểu diễn bằng $0 + 1 = 1$ chữ số <code>1</code>, tức <code>1</code>.',
  'Ngăn cách hai số bằng dấu <code>*</code>, ta thu được biểu diễn của cặp $(2, 0)$ là <code>111*1</code>.'
);

add(15, 'Slide 15',
  'Xét Máy Turing tính tổng $f(n_1, n_2) = n_1 + n_2$ gồm $5$ bộ năm (với $B$ là ký hiệu khoảng trống trên các ô còn lại của băng): $(s_0,1,s_1,B,R)$, $(s_1,*,s_3,B,R)$, $(s_1,1,s_2,B,R)$, $(s_2,1,s_2,1,R)$, $(s_2,*,s_3,1,R)$. Khi băng ban đầu chứa biểu diễn của cặp $(3, 2)$ là <code>1111*111</code> và máy xuất phát từ trạng thái $s_0$ tại ký hiệu trái nhất, sau khi máy dừng trên băng còn lại bao nhiêu chữ số <code>1</code>?',
  6,
  'Cặp $(3, 2)$ có tổng $n_1 + n_2 = 5$; theo biểu diễn nhất phân $1^{(n_1+n_2)+1}$, tổng $5$ cần mấy chữ số <code>1</code> (hoặc trace xem máy xóa mấy <code>1</code> và đổi <code>*</code> thành gì)?',
  'Để chuyển $1^{n_1+1}*1^{n_2+1}$ thành $1^{n_1+n_2+1}$, máy xóa hai chữ số <code>1</code> đầu tiên (bớt $2$) rồi ghi đè dấu <code>*</code> thành <code>1</code> (cộng $1$), tổng cộng giảm đúng $1$ chữ số <code>1</code> so với tổng số <code>1</code> ban đầu.',
  ['Ví Dụ Trọng Tâm Slide: Máy Turing Tính Tổng f(n₁, n₂) = n₁ + n₂', 'Phần 15 · Máy Turing tính tổng'],
  'Bước 1: $(s_0, 1) \\to (s_1, B, R)$ xóa <code>1</code> đầu (<code>B111*111</code>). Bước 2: $(s_1, 1) \\to (s_2, B, R)$ xóa <code>1</code> thứ hai (<code>BB11*111</code>).',
  'Bước 3 & 4: $(s_2, 1) \\to (s_2, 1, R)$ đi qua $2$ ký tự <code>1</code> còn lại tới dấu <code>*</code>.',
  'Bước 5: $(s_2, *) \\to (s_3, 1, R)$ thay <code>*</code> thành <code>1</code> rồi dừng ở $s_3$. Băng cuối là <code>111111</code> gồm đúng $6$ chữ số <code>1</code> (biểu diễn nhất phân của $3 + 2 = 5$).'
);

add(15, 'Slide 15',
  'Về khả năng quyết định (decidability) và <b>Bài toán Dừng (Halting Problem)</b>, khẳng định nào dưới đây là <b>ĐÚNG</b>?',
  [
    'Bài toán Dừng là một bài toán quyết định không giải được: không tồn tại Máy Turing nào xác định được với mọi cặp $(T, x)$ liệu $T$ có dừng trên đầu vào $x$ hay không.',
    'Theo Luận đề Church–Turing, vì Máy Turing có bộ nhớ vô hạn nên mọi bài toán quyết định đều giải được bằng một Máy Turing đủ lớn.',
    'Bài toán Dừng không giải được trên Máy Turing $1$ băng, nhưng giải được nếu dùng Máy Turing nhiều băng hoặc không tất định.',
    'Bài toán kiểm tra một số nguyên dương $n$ có phải số nguyên tố không cũng là bài toán không quyết định được giống Bài toán Dừng.'
  ],
  'Mọi biến thể Máy Turing (nhiều băng, $2$ chiều, không tất định) có giải được Bài toán Dừng không, và đâu là ví dụ bài toán giải được vs không giải được?',
  'Luận đề Church–Turing khẳng định mọi thuật toán hiệu quả đều tương đương Máy Turing (và các biến thể như nhiều băng hay không tất định đều tương đương nhau về khả năng tính toán), nhưng vẫn tồn tại những bài toán không có thuật toán nào giải nổi — tiêu biểu là Bài toán Dừng.',
  ['Bài Toán Quyết Định & Bài Toán Dừng (Halting Problem)', 'Phần 15 · Bài toán Dừng'],
  'Bài toán Dừng hỏi liệu máy Turing $T$ có dừng lại trên đầu vào $x$ hay không — đây là bài toán quyết định (có/không) đã được chứng minh là không giải được (undecidable).',
  'Các biến thể như Máy Turing nhiều băng, băng $2$ chiều hay không tất định chỉ có thể cải thiện tốc độ chứ không thay đổi tập các bài toán giải được.',
  'Kiểm tra số nguyên tố là bài toán quyết định giải được (decidable), trái ngược với Bài toán Dừng và Bài toán Hilbert thứ $10$.'
);

add(15, 'Slide 15',
  'Theo định nghĩa dựa trên Máy Turing, sự khác biệt chính xác giữa lớp độ phức tạp <b>$P$</b> và lớp độ phức tạp <b>$NP$</b> là gì?',
  [
    'Lớp $P$ gồm các bài toán quyết định giải được bởi Máy Turing <b>tất định</b> trong thời gian đa thức; lớp $NP$ gồm các bài toán quyết định giải được bởi Máy Turing <b>không tất định</b> trong thời gian đa thức.',
    'Lớp $NP$ là viết tắt của "Non-Polynomial" — tức tập hợp các bài toán chỉ giải được trong thời gian hàm mũ.',
    'Lớp $P$ chỉ gồm các bài toán không quyết định được, còn lớp $NP$ gồm các bài toán quyết định được.',
    'Một bài toán thuộc lớp $P$ thì không thể đồng thời thuộc lớp $NP$ ($P \\cap NP = \\emptyset$).'
  ],
  'Chữ "N" trong $NP$ là viết tắt của "Nondeterministic" (không tất định) hay "Non-Polynomial"?',
  'Lớp $P$ (Polynomial) dùng Máy Turing tất định trong thời gian đa thức $p(n)$, còn lớp $NP$ (Nondeterministic Polynomial) dùng Máy Turing không tất định trong thời gian đa thức $p(n)$; vì mọi máy tất định cũng là trường hợp riêng của máy không tất định nên luôn có $P \\subseteq NP$.',
  ['Máy Turing Tất Định vs Không Tất Định — Lớp P, Lớp NP & NP-Đầy Đủ', 'Phần 15 · Lớp P, NP & NP-đầy đủ'],
  'Máy Turing tất định không có hai bộ năm nào bắt đầu bằng cùng một cặp $(s, x)$, còn Máy Turing không tất định cho phép nhiều lựa chọn từ cùng $(s, x)$.',
  'Bài toán quyết định thuộc $P$ nếu giải được trong thời gian $\\le p(n)$ bước trên Máy Turing tất định; thuộc $NP$ nếu giải được trong thời gian $\\le p(n)$ bước trên Máy Turing không tất định.',
  'Lưu ý bẫy kinh điển: $NP$ KHÔNG phải "không đa thức" mà là "đa thức không tất định", và luôn có $P \\subseteq NP$.'
);

  // Gắn hình minh họa SVG chính xác 1-1 cho các câu vẽ mạch, đồ thị, cây, automat và máy Turing
  const DIAGRAMS = {
    '3-2': ['t3-23-1.svg', 'Bìa Karnaugh 3 biến rút gọn thành y + x¬z'],
    '3-3': ['t3-21-1.svg', 'Mạch bộ bán cộng (Half Adder)'],
    '9-6': ['q9-7-1.svg', 'So sánh đồ thị G (có tam giác) và H (không có tam giác)'],
    '9-8': ['q9-9-1.svg', 'Đồ thị 5 đỉnh 8 cạnh có đường đi Euler từ a tới b'],
    '9-9': ['q9-10-1.svg', 'Chu trình Hamilton trên đồ thị 6 đỉnh bậc 3'],
    '10-0': ['q10-1-1.svg', 'Đường đi ngắn nhất Dijkstra từ a đến z bằng 10'],
    '10-5': ['10-3-1.svg', 'Biểu diễn phẳng của đồ thị K₅ xóa 1 cạnh'],
    '10-7': ['t10-BT11-1.svg', 'Đồ thị xung đột 6 ủy ban tô 5 màu'],
    '10-8': ['q10-3-1.svg', 'Đồ thị bánh xe W₅ tô tối thiểu 4 màu'],
    '11-4': ['q11-3-1.svg', 'Cây Huffman 6 ký tự (A..F), độ dài trung bình 2,45 bit'],
    '11-5': ['q11-2-1.svg', 'Cây nhị phân 8 đỉnh duyệt hậu tự d g h e b f c a'],
    '11-7': ['q11-8-1.svg', 'Cây khung DFS từ gốc a theo thứ tự chữ cái'],
    '11-8': ['q11-4-1.svg', 'Cây khung nhỏ nhất (MST) có tổng trọng số 15'],
    '12-2': ['12-1-1.svg', 'Cây dẫn xuất của xâu 10101 trong văn phạm BTTT 3'],
    '13-0': ['t13-8-1.svg', 'Máy Mealy làm trễ 1 đơn vị thời gian'],
    '13-1': ['13-1-1.svg', 'Máy Mealy cộng nhị phân 2 trạng thái'],
    '13-3': ['t13-16-1.svg', 'Giản đồ DFA 4 trạng thái từ bảng hàm chuyển Slide 16'],
    '13-4': ['t13-19-4.svg', 'DFA 3 trạng thái nhận các xâu kết thúc bằng 00'],
    '13-5': ['13-2-1.svg', 'DFA tối thiểu 4 trạng thái nhận xâu chẵn 0, lẻ 1'],
    '13-7': ['t13-27-1.svg', 'NFA 5 trạng thái nhận {0ⁿ, 0ⁿ01, 0ⁿ11}'],
    '14-3': ['t14-16-3.svg', 'DFA nhận các xâu mà mọi bit 1 theo sau bởi 00'],
    '14-4': ['t14-16-5.svg', 'DFA 2 trạng thái nhận các xâu có số chẵn bit 1'],
    '14-6': ['14-3-1.svg', 'NFA chuyển từ văn phạm chính quy S → 1A | 0 | λ, A → 0B, B → 1B | 1'],
    '15-1': ['15-1-1.svg', 'Máy Turing đổi các bit 1 ở lượt xuất hiện lẻ thành 0'],
    '15-4': ['t15-15-1.svg', 'Máy Turing 12 bộ năm nhận dạng {0ⁿ1ⁿ | n ≥ 1}'],
    '15-6': ['t15-19-1.svg', 'Máy Turing cộng hai số nguyên không âm biểu diễn nhất phân'],
  };
  const weekCounts = {};
  for (const q of bank) {
    const idx = weekCounts[q.week] || 0;
    weekCounts[q.week] = idx + 1;
    const hit = DIAGRAMS[`${q.week}-${idx}`];
    if (hit) q.diagram = { file: hit[0], alt: hit[1] };
  }

  return bank;
})();
