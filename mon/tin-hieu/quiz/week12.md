# Lời Giải Chi Tiết: Quiz 12 - Biến Đổi Laplace Và Tính Chất Của Hệ Thống

## I. Cơ sở lý thuyết về hệ thống tuyến tính bất biến (TTBB)

Cho một hệ thống TTBB liên tục có đáp ứng xung $h(t)$ và hàm truyền đạt (hàm chuyển) $H(s) = \mathcal{L}\{h(t)\}$ với miền hội tụ $\text{ROC}$:

1. **Tính nhớ (Memory):**
   * Hệ thống **không nhớ** (không cần bộ nhớ) khi và chỉ khi $h(t) = K\delta(t)$ (với $K$ là hằng số).
   * Ngược lại, nếu $h(t) \neq 0$ tại bất kỳ thời điểm $t \neq 0$ nào thì hệ thống **có nhớ** (cần bộ nhớ).

2. **Tính nhân quả (Causality):**
   * **Trong miền thời gian:** Hệ thống **nhân quả** $\iff h(t) = 0$ với mọi $t < 0$.
     * *Lưu ý thuật ngữ:* Nếu $h(t) = 0$ với mọi $t > 0$ (và khác $0$ với $t < 0$), hệ thống được gọi là **phản nhân quả** (anti-causal). Nếu $h(t)$ khác $0$ ở cả miền $t < 0$ và $t > 0$ (hoặc nói chung vi phạm điều kiện nhân quả), hệ thống gọi là **phi nhân quả** (non-causal).
   * **Trong miền tần số $s$ (đối với $H(s)$ là phân thức hữu tỷ):**
     * Hệ thống **nhân quả** $\iff$ $\text{ROC}$ của $H(s)$ là nửa mặt phẳng bên phải của điểm cực ngoài cùng bên phải (tức là $\text{Re}(s) > \max \text{Re}(p_i)$).
     * Hệ thống **phản nhân quả** $\iff$ $\text{ROC}$ của $H(s)$ là nửa mặt phẳng bên trái của điểm cực ngoài cùng bên trái (tức là $\text{Re}(s) < \min \text{Re}(p_i)$).

3. **Tính ổn định (BIBO Stability):**
   * **Trong miền thời gian:** Hệ thống **ổn định** $\iff$ đáp ứng xung khả tích tuyệt đối:
     $$\int_{-\infty}^{+\infty} |h(t)| \, dt < +\infty$$
   * **Trong miền tần số $s$:**
     * Một hệ thống TTBB **có thể ổn định** $\iff$ $\text{ROC}$ của $H(s)$ **chứa trục ảo** ($\text{Re}(s) = 0$).
     * **Hệ quả 1:** Nếu $H(s)$ có ít nhất một điểm cực nằm ngay trên trục ảo ($\text{Re}(p_i) = 0$), thì vì $\text{ROC}$ không bao giờ chứa điểm cực nên $\text{ROC}$ không thể chứa trục ảo $\implies$ Hệ thống **KHÔNG THỂ ổn định** với mọi lựa chọn $\text{ROC}$.
     * **Hệ quả 2 (Hệ thống vừa nhân quả vừa ổn định):** Một hệ thống nhân quả ổn định $\iff$ **Tất cả** các điểm cực của $H(s)$ đều nằm hoàn toàn bên trái trục ảo ($\text{Re}(p_i) < 0$ với mọi $i$).

---

## II. Lời giải chi tiết từng câu

### Câu 1
* **Đề bài:** Cho hệ thống TTBB có hàm truyền (hàm chuyển) $H(s) = \frac{s+2}{s^2+10s+100}$. Phát biểu nào sau đây đúng?
  * Hệ thống ổn định khi nó nhân quả
  * Hệ thống không thể ổn định
  * Hệ thống ổn định khi nó phản nhân quả
  * Hệ thống không thể vừa nhân quả vừa ổn định
* **Lời giải & Giải thích:**
  * **Bước 1 (Tìm các điểm cực của $H(s)$):** Giải phương trình mẫu số bằng $0$:
    $$s^2 + 10s + 100 = 0$$
    Ta có $\Delta' = 5^2 - 1 \cdot 100 = -75 < 0 \implies s_{1,2} = -5 \pm j5\sqrt{3}$.
  * **Bước 2 (Xét phần thực của điểm cực):** Cả hai điểm cực đều có phần thực là $\text{Re}(s_{1,2}) = -5 < 0$ (nằm hoàn toàn bên trái trục ảo).
  * **Bước 3 (Kết luận):**
    * Nếu hệ thống **nhân quả**, miền hội tụ là $\text{Re}(s) > -5$. Miền này chứa trục ảo $\text{Re}(s) = 0$ nên hệ thống **ổn định**.
    * Nếu hệ thống phản nhân quả, miền hội tụ là $\text{Re}(s) < -5$, không chứa trục ảo nên không ổn định.
* **Đáp án đúng:** Hệ thống ổn định khi nó nhân quả

---

### Câu 2
* **Đề bài:** Cho hệ thống TTBB có hàm truyền (hàm chuyển) $H(s) = \frac{1}{s^2+4s+5}$. Phát biểu nào sau đây đúng?
  * Hệ thống ổn định khi nó nhân quả
  * Hệ thống không thể ổn định
  * Hệ thống ổn định khi nó phản nhân quả
  * Hệ thống không thể vừa nhân quả vừa ổn định
* **Lời giải & Giải thích:**
  * **Bước 1 (Tìm điểm cực):** Giải phương trình $s^2 + 4s + 5 = 0$:
    $$\Delta' = 2^2 - 5 = -1 \implies s_{1,2} = -2 \pm j$$
  * **Bước 2 (Phân tích):** Hai điểm cực đều có phần thực $\text{Re}(s_{1,2}) = -2 < 0$ (nằm bên trái trục ảo).
  * **Bước 3 (Kết luận):** Khi hệ thống nhân quả, $\text{ROC}$ là $\text{Re}(s) > -2$, chứa trục ảo $\text{Re}(s) = 0$ nên hệ thống ổn định.
* **Đáp án đúng:** Hệ thống ổn định khi nó nhân quả

---

### Câu 3
* **Đề bài:** Cho hệ thống TTBB có hàm truyền (hàm chuyển) $H(s) = \frac{s+2}{s^2+2}$. Phát biểu nào sau đây đúng?
  * Hệ thống ổn định khi nó nhân quả
  * Hệ thống không thể ổn định
  * Hệ thống ổn định khi nó phản nhân quả
  * Hệ thống ổn định khi nó phi nhân quả
* **Lời giải & Giải thích:**
  * **Bước 1 (Tìm điểm cực):** Giải phương trình $s^2 + 2 = 0 \iff s_{1,2} = \pm j\sqrt{2}$.
  * **Bước 2 (Phân tích):** Hai điểm cực có phần thực bằng $0$ ($\text{Re}(s_{1,2}) = 0$), tức là chúng nằm **ngay trên trục ảo**.
  * **Bước 3 (Kết luận):** Vì miền hội tụ $\text{ROC}$ không bao giờ chứa điểm cực (mà các lựa chọn chỉ có $\text{Re}(s) > 0$ hoặc $\text{Re}(s) < 0$), nên $\text{ROC}$ **không bao giờ chứa trục ảo** $\text{Re}(s) = 0$. Do đó, hệ thống **không thể ổn định** dù nhân quả hay phản nhân quả.
* **Đáp án đúng:** Hệ thống không thể ổn định

---

### Câu 4
* **Đề bài:** Cho hệ thống TTBB có hàm truyền (hàm chuyển) $H(s) = \frac{1}{s^2+s-6}$. Phát biểu nào sau đây đúng?
  * Hệ thống ổn định khi nó nhân quả
  * Hệ thống không thể ổn định
  * Hệ thống ổn định khi nó phản nhân quả
  * Hệ thống không thể vừa nhân quả vừa ổn định
* **Lời giải & Giải thích:**
  * **Bước 1 (Tìm điểm cực):** Giải phương trình $s^2 + s - 6 = 0 \iff (s - 2)(s + 3) = 0 \implies p_1 = -3$ và $p_2 = 2$.
  * **Bước 2 (Phân tích các trường hợp $\text{ROC}$):**
    * Nếu hệ thống **nhân quả**: $\text{ROC}$ là $\text{Re}(s) > 2$ $\implies$ không chứa trục ảo $\text{Re}(s) = 0$ $\implies$ **không ổn định**.
    * Nếu hệ thống **phản nhân quả**: $\text{ROC}$ là $\text{Re}(s) < -3$ $\implies$ không chứa trục ảo $\text{Re}(s) = 0$ $\implies$ **không ổn định**.
    * Hệ thống **chỉ ổn định** khi là hệ thống hai phía (phi nhân quả) với $\text{ROC}$ là $-3 < \text{Re}(s) < 2$ (chứa trục ảo $\text{Re}(s) = 0$).
  * **Bước 3 (Kết luận):** Đối chiếu với 4 lựa chọn, phát biểu chính xác nhất là hệ thống không thể đồng thời vừa nhân quả vừa ổn định.
* **Đáp án đúng:** Hệ thống không thể vừa nhân quả vừa ổn định

---

### Câu 5
* **Đề bài:** Cho hệ thống TTBB được mô tả bởi phương trình $y''(t) + \frac{5}{2}y'(t) + y(t) = x(t)$. Trong các phát biểu sau đây, phát biểu nào đúng?
  * Hệ thống ổn định nếu nó nhân quả
  * Hệ thống ổn định nếu nó phản nhân quả
  * Hệ thống không thể đồng thời vừa ổn định vừa nhân quả
  * Hệ thống không thể ổn định
* **Lời giải & Giải thích:**
  * **Bước 1 (Tìm hàm truyền $H(s)$):** Biến đổi Laplace hai vế phương trình vi phân (với điều kiện đầu bằng $0$):
    $$s^2 Y(s) + \frac{5}{2} s Y(s) + Y(s) = X(s) \implies H(s) = \frac{Y(s)}{X(s)} = \frac{1}{s^2 + \frac{5}{2}s + 1}$$
  * **Bước 2 (Tìm điểm cực):** Giải phương trình $s^2 + \frac{5}{2}s + 1 = 0 \iff 2s^2 + 5s + 2 = 0$:
    $$\Delta = 5^2 - 4(2)(2) = 9 \implies s_1 = -2, \quad s_2 = -\frac{1}{2}$$
  * **Bước 3 (Kết luận):** Cả hai điểm cực đều âm ($-2 < 0$ và $-0.5 < 0$), nằm hoàn toàn bên trái trục ảo. Khi hệ thống nhân quả, $\text{ROC}$ là $\text{Re}(s) > -0.5$, chứa trục ảo $\text{Re}(s) = 0$ nên hệ thống ổn định.
* **Đáp án đúng:** Hệ thống ổn định nếu nó nhân quả

---

### Câu 6
* **Đề bài:** Tìm hàm truyền (hàm chuyển) của hệ thống và xem xét tính ổn định của hệ thống nhân quả được biểu diễn bởi phương trình vi phân sau đây:
  $$\frac{d^2y(t)}{dt^2} + 5\frac{dy(t)}{dt} + 6y(t) = \frac{dx(t)}{dt} + 6x(t)$$
  * $H(s) = \frac{s+6}{s^2+5s+6}$ hệ thống ổn định
  * $H(s) = \frac{s+6}{s^2+5s+6}$ hệ thống không ổn định
  * $H(s) = \frac{6s+1}{6s^2+5s+1}$ hệ thống ổn định
  * $H(s) = \frac{6s+1}{6s^2+5s+1}$ hệ thống không ổn định
* **Lời giải & Giải thích:**
  * **Bước 1 (Tìm hàm truyền $H(s)$):** Áp dụng tính chất đạo hàm của biến đổi Laplace ($\frac{d^n f(t)}{dt^n} \longleftrightarrow s^n F(s)$):
    $$\left(s^2 + 5s + 6\right)Y(s) = \left(s + 6\right)X(s) \implies H(s) = \frac{Y(s)}{X(s)} = \frac{s+6}{s^2+5s+6}$$
  * **Bước 2 (Xét tính ổn định của hệ thống nhân quả):** Giải phương trình mẫu số bằng $0$:
    $$s^2 + 5s + 6 = 0 \iff (s + 2)(s + 3) = 0 \implies s_1 = -2, \quad s_2 = -3$$
    Vì hệ thống nhân quả và cả hai điểm cực đều có phần thực âm ($-2 < 0, -3 < 0$) nên hệ thống **ổn định**.
* **Đáp án đúng:** $H(s) = \frac{s+6}{s^2+5s+6}$ hệ thống ổn định

---

### Câu 7
* **Đề bài:** Trong các hệ thống được biểu diễn bởi các hàm truyền (hàm chuyển) sau đây, hệ thống nào KHÔNG THỂ ổn định?
  * $H(s) = \frac{s}{(s+1)^2}$
  * $H(s) = \frac{s}{(s-1)^2}$
  * $H(s) = \frac{s}{s^2+1}$
  * $H(s) = \frac{s}{s^2-1}$
* **Lời giải & Giải thích:**
  * **Nguyên tắc:** Một hệ thống **không thể ổn định** khi và chỉ khi nó có ít nhất một điểm cực nằm ngay trên trục ảo ($\text{Re}(p_i) = 0$), khiến cho không có bất kỳ dải $\text{ROC}$ nào có thể chứa trục ảo.
  * **Xét từng phương án:**
    1. $H(s) = \frac{s}{(s+1)^2}$: Có điểm cực kép $s = -1$ (nằm bên trái trục ảo) $\implies$ ổn định nếu nhân quả ($\text{Re}(s) > -1$).
    2. $H(s) = \frac{s}{(s-1)^2}$: Có điểm cực kép $s = 1$ (nằm bên phải trục ảo) $\implies$ ổn định nếu phản nhân quả ($\text{Re}(s) < 1$).
    3. $H(s) = \frac{s}{s^2+1}$: Có hai điểm cực $s_{1,2} = \pm j$ nằm **ngay trên trục ảo** ($\text{Re}(s) = 0$) $\implies$ **KHÔNG THỂ ổn định** với mọi $\text{ROC}$.
    4. $H(s) = \frac{s}{s^2-1}$: Có hai điểm cực $s_1 = -1, s_2 = 1$ $\implies$ ổn định nếu là hệ hai phía với $\text{ROC}$: $-1 < \text{Re}(s) < 1$.
* **Đáp án đúng:** $H(s) = \frac{s}{s^2+1}$

---

### Câu 8
* **Đề bài:** Trong các hệ thống nhân quả được biểu diễn bởi các hàm truyền (hàm chuyển) sau đây, hệ thống nào ổn định?
  * $H(s) = \frac{s}{(s+1)^2}$
  * $H(s) = \frac{s}{(s-1)^2}$
  * $H(s) = \frac{s}{s^2+1}$
  * $H(s) = \frac{s}{s^2-1}$
* **Lời giải & Giải thích:**
  * **Nguyên tắc:** Vì đề bài đã cho trước các hệ thống này đều là **hệ thống nhân quả**, nên hệ thống ổn định khi và chỉ khi **mọi điểm cực đều có phần thực âm** ($\text{Re}(p_i) < 0$).
  * **Xét các điểm cực của từng hàm truyền:**
    1. $H(s) = \frac{s}{(s+1)^2}$: Điểm cực kép $s = -1 < 0$ (thỏa mãn).
    2. $H(s) = \frac{s}{(s-1)^2}$: Điểm cực kép $s = 1 > 0$ (không ổn định).
    3. $H(s) = \frac{s}{s^2+1}$: Điểm cực $s = \pm j$ có phần thực bằng $0$ (không ổn định).
    4. $H(s) = \frac{s}{s^2-1}$: Điểm cực $s = 1 > 0$ và $s = -1 < 0$ (có cực dương nên không ổn định).
* **Đáp án đúng:** $H(s) = \frac{s}{(s+1)^2}$

---

### Câu 9
* **Đề bài:** Một hệ thống TTBB có đáp ứng xung $h(t) = t^{-2} u(t-1)$. Phát biểu nào sau đây đúng?
  * Hệ thống nhân quả và ổn định
  * Hệ thống phi nhân quả và không ổn định
  * Hệ thống phi nhân quả và ổn định
  * Hệ thống nhân quả và không ổn định
* **Lời giải & Giải thích:**
  * **Bước 1 (Xét tính nhân quả):**
    Hàm bước nhảy đơn vị $u(t-1) = 1$ khi $t \ge 1$ và bằng $0$ khi $t < 1$.
    Do đó, $h(t) = 0$ với mọi $t < 1$, suy ra chắc chắn $h(t) = 0$ với mọi $t < 0$ $\implies$ Hệ thống **nhân quả**.
  * **Bước 2 (Xét tính ổn định):**
    Tính tích phân trị tuyệt đối của $h(t)$:
    $$\int_{-\infty}^{+\infty} |h(t)| \, dt = \int_{1}^{+\infty} t^{-2} \, dt = \left. -\frac{1}{t} \right\vert{}_{1}^{+\infty} = 0 - (-1) = 1 < +\infty$$
    Tích phân hội tụ về giá trị hữu hạn nên hệ thống **ổn định**.
* **Đáp án đúng:** Hệ thống nhân quả và ổn định

---

### Câu 10
* **Đề bài:** Một hệ thống TTBB có đáp ứng xung $h(t) = t^{-2} u(t+1)$. Phát biểu nào sau đây đúng?
  * Hệ thống nhân quả và ổn định
  * Hệ thống phi nhân quả và không ổn định
  * Hệ thống phi nhân quả và ổn định
  * Hệ thống nhân quả và không ổn định
* **Lời giải & Giải thích:**
  * **Bước 1 (Xét tính nhân quả):**
    Hàm $u(t+1) = 1$ khi $t \ge -1$. Trong khoảng $-1 \le t < 0$, ta có $h(t) = t^{-2} \neq 0$ (ví dụ tại $t = -0.5$, $h(-0.5) = 4 \neq 0$).
    Vì $h(t)$ khác $0$ ở miền thời gian âm ($t < 0$) nên hệ thống **phi nhân quả**.
  * **Bước 2 (Xét tính ổn định):**
    Lưu ý rằng trong khoảng tích phân $[-1, +\infty)$ có chứa điểm kỳ dị $t = 0$ làm cho hàm $t^{-2} \to +\infty$. Ta tách tích phân thành 2 phần:
    $$\int_{-1}^{+\infty} t^{-2} \, dt = \int_{-1}^{0} t^{-2} \, dt + \int_{0}^{+\infty} t^{-2} \, dt$$
    Xét riêng phần tích phân từ $0$ đến $+\infty$:
    $$\int_{0}^{+\infty} t^{-2} \, dt = \lim_{\epsilon \to 0^+} \left[ -\frac{1}{t} \right]_{\epsilon}^{+\infty} = \lim_{\epsilon \to 0^+} \left(0 + \frac{1}{\epsilon}\right) = +\infty$$
    Tích phân phân kỳ ra vô cùng nên hệ thống **không ổn định**.
* **Đáp án đúng:** Hệ thống phi nhân quả và không ổn định

---

### Câu 11
* **Đề bài:** Một hệ thống TTBB có đáp ứng xung $h(t) = t^{-2} u(-t-1)$. Phát biểu nào sau đây đúng?
  * Hệ thống nhân quả và ổn định
  * Hệ thống phản nhân quả và không ổn định
  * Hệ thống phản nhân quả và ổn định
  * Hệ thống nhân quả và không ổn định
* **Lời giải & Giải thích:**
  * **Bước 1 (Xét tính nhân quả):**
    Ta có $u(-t-1) = 1 \Leftrightarrow -t - 1 \ge 0 \Leftrightarrow t \le -1$.
    Như vậy $h(t) = 0$ với mọi $t > -1$ (nên đương nhiên $h(t) = 0$ với mọi $t > 0$) và chỉ khác $0$ khi $t \le -1 < 0$. Theo định nghĩa, đây là hệ thống **phản nhân quả**.
  * **Bước 2 (Xét tính ổn định):**
    Tính tích phân trị tuyệt đối của $h(t)$ trên miền $(-\infty, -1]$ (lưu ý miền này không chứa điểm $t = 0$):
    $$\int_{-\infty}^{+\infty} |h(t)| \, dt = \int_{-\infty}^{-1} t^{-2} \, dt = \left. -\frac{1}{t} \right\vert{}_{-\infty}^{-1} = -\frac{1}{-1} - 0 = 1 < +\infty$$
    Tích phân hội tụ về $1$ (hữu hạn) nên hệ thống **ổn định**.
* **Đáp án đúng:** Hệ thống phản nhân quả và ổn định

---

### Câu 12
* **Đề bài:** Một hệ thống TTBB có đáp ứng xung $h(t) = t^{-2}[u(t+1) - u(t-1)]$. Phát biểu nào sau đây đúng?
  * Hệ thống nhân quả và ổn định
  * Hệ thống phi nhân quả và không ổn định
  * Hệ thống phi nhân quả và ổn định
  * Hệ thống nhân quả và không ổn định
* **Lời giải & Giải thích:**
  * **Bước 1 (Xét tính nhân quả):**
    Hiệu hai hàm bước nhảy $u(t+1) - u(t-1)$ tạo thành một xung chữ nhật có giá trị bằng $1$ trong khoảng $-1 < t < 1$ và bằng $0$ ở ngoài khoảng này.
    Vì $h(t) = t^{-2} \neq 0$ trên khoảng $-1 < t < 0$ (miền thời gian âm) nên hệ thống **phi nhân quả**.
  * **Bước 2 (Xét tính ổn định):**
    Tính tích phân trị tuyệt đối trên khoảng $(-1, 1)$ (có chứa điểm $t = 0$ ở giữa):
    $$\int_{-\infty}^{+\infty} |h(t)| \, dt = \int_{-1}^{1} t^{-2} \, dt = 2 \int_{0}^{1} t^{-2} \, dt = 2 \lim_{\epsilon \to 0^+} \left[ -\frac{1}{t} \right]_{\epsilon}^{1} = 2 \lim_{\epsilon \to 0^+} \left(-1 + \frac{1}{\epsilon}\right) = +\infty$$
    Tích phân phân kỳ ra vô cùng nên hệ thống **không ổn định**.
* **Đáp án đúng:** Hệ thống phi nhân quả và không ổn định

---

### Câu 13
* **Đề bài:** Cho một hệ thống TTBB có đáp ứng xung $h(t) = e^{2t} \sin(t-1) u(1-t)$. Phát biểu nào sau đây đúng về hệ thống này?
  * Cần bộ nhớ, phi nhân quả, ổn định
  * Cần bộ nhớ, nhân quả, không ổn định
  * Cần bộ nhớ, nhân quả, ổn định
  * Không cần bộ nhớ, phi nhân quả, ổn định
* **Lời giải & Giải thích:**
  * **Bước 1 (Xét tính nhớ):**
    Đáp ứng xung $h(t)$ là một hàm liên tục trải dài trên miền $t < 1$ (không phải dạng xung Dirac $K\delta(t)$ tập trung duy nhất tại $t=0$), do đó đầu ra phụ thuộc vào các giá trị đầu vào tại các thời điểm khác hiện tại $\implies$ Hệ thống **cần bộ nhớ**.
  * **Bước 2 (Xét tính nhân quả):**
    Ta có $u(1-t) = 1 \Leftrightarrow 1 - t > 0 \Leftrightarrow t < 1$.
    Như vậy $h(t) \neq 0$ trên toàn bộ miền $(-\infty, 1)$, bao gồm cả miền $t < 0$ $\implies$ Hệ thống **phi nhân quả**.
  * **Bước 3 (Xét tính ổn định):**
    Đánh giá tích phân trị tuyệt đối của $h(t)$:
    $$\int_{-\infty}^{+\infty} |h(t)| \, dt = \int_{-\infty}^{1} \left|e^{2t} \sin(t-1)\right| dt$$
    Vì $|\sin(t-1)| \le 1$ với mọi $t \in \mathbb{R}$ và $e^{2t} > 0$, ta có bất đẳng thức:
    $$\int_{-\infty}^{1} e^{2t} |\sin(t-1)| \, dt \le \int_{-\infty}^{1} e^{2t} \, dt = \left. \frac{e^{2t}}{2} \right\vert{}_{-\infty}^{1} = \frac{e^2}{2} - 0 = \frac{e^2}{2} < +\infty$$
    Vì tích phân bị chặn trên bởi một số hữu hạn nên nó hội tụ $\implies$ Hệ thống **ổn định**.
* **Đáp án đúng:** Cần bộ nhớ, phi nhân quả, ổn định