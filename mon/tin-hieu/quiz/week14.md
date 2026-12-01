# Lời Giải Chi Tiết: Biến Đổi Laplace - Định Lý Giá Trị Đầu Và Giá Trị Cuối

## I. Cơ sở lý thuyết áp dụng

Cho tín hiệu nhân quả $x(t)$ (tức là $x(t) = 0$ với mọi $t < 0$) có biến đổi Laplace một phía là $X(s)$. Để tìm giá trị của tín hiệu tại thời điểm ban đầu ($t = 0^+$) và tại thời điểm xác lập ($t \to +\infty$) mà không cần biến đổi ngược về miền thời gian, ta sử dụng hai định lý sau:

1. **Định lý giá trị đầu (Initial Value Theorem):**
   $$x(0) = \lim_{t \to 0^+} x(t) = \lim_{s \to \infty} sX(s)$$
   * **Điều kiện áp dụng:** Hàm $X(s)$ là phân thức hữu tỷ thực sự (bậc của đa thức tử số nhỏ hơn bậc của đa thức mẫu số), nghĩa là $x(t)$ không chứa xung Dirac $\delta(t)$ hay các đạo hàm của nó tại gốc tọa độ $t = 0$.
   * **Mẹo tính nhanh:** Khi $s \to \infty$, giới hạn của một phân thức hữu tỷ bằng tỷ số hệ số của số hạng có bậc cao nhất ở tử số và mẫu số (nếu bậc tử bằng bậc mẫu), hoặc bằng $0$ (nếu bậc tử nhỏ hơn bậc mẫu).

2. **Định lý giá trị cuối (Final Value Theorem):**
   $$x(+\infty) = \lim_{t \to +\infty} x(t) = \lim_{s \to 0} sX(s)$$
   * **Điều kiện áp dụng:** Tất cả các điểm cực (nghiệm của mẫu số) của hàm $sX(s)$ đều phải nằm hoàn toàn bên trái trục ảo trên mặt phẳng phức (tức là phần thực của mọi điểm cực đều phải âm: $\text{Re}(p_i) < 0$). Điều này đảm bảo tín hiệu hội tụ về một giá trị hữu hạn khi $t \to +\infty$.

---

## II. Lời giải chi tiết từng câu

### Câu 1
* **Đề bài:** Tính giá trị $x(0)$, biết $x(t)$ là tín hiệu nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{s-10}{(s+1)(s+10)}$$
  *(Các lựa chọn: $-1$, $0$, $1$, $\infty$)*
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Khai triển mẫu số ta được $X(s) = \frac{s-10}{s^2 + 11s + 10}$. Bậc của tử số là $1$, nhỏ hơn bậc của mẫu số là $2$, do đó thỏa mãn điều kiện áp dụng định lý giá trị đầu.
  * **Bước 2 (Tính giới hạn):** Áp dụng công thức $x(0) = \lim_{s \to \infty} sX(s)$:
    $$x(0) = \lim_{s \to \infty} s \cdot \frac{s-10}{s^2 + 11s + 10} = \lim_{s \to \infty} \frac{s^2 - 10s}{s^2 + 11s + 10}$$
  * Chia cả tử và mẫu cho $s^2$ (bậc cao nhất):
    $$x(0) = \lim_{s \to \infty} \frac{1 - \frac{10}{s}}{1 + \frac{11}{s} + \frac{10}{s^2}} = \frac{1 - 0}{1 + 0 + 0} = 1$$
* **Đáp án:** $1$

---

### Câu 2
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=0$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{3s+1}{2s^2+2s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Bậc tử số của $X(s)$ là $1$, nhỏ hơn bậc mẫu số là $2$. Thỏa mãn điều kiện định lý giá trị đầu.
  * **Bước 2 (Tính giới hạn):**
    $$x(0) = \lim_{s \to \infty} s \cdot \frac{3s+1}{2s^2+2s} = \lim_{s \to \infty} s \cdot \frac{3s+1}{s(2s+2)}$$
  * Rút gọn $s$ ở tử và mẫu:
    $$x(0) = \lim_{s \to \infty} \frac{3s+1}{2s+2} = \lim_{s \to \infty} \frac{3 + \frac{1}{s}}{2 + \frac{2}{s}} = \frac{3}{2} = 1.5$$
* **Đáp án:** $1.5$ (hoặc $\frac{3}{2}$)

---

### Câu 3
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=+\infty$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{5s+\frac{1}{4}}{4s^2+s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Tìm biểu thức $sX(s)$ để xét điểm cực:
    $$sX(s) = s \cdot \frac{5s+\frac{1}{4}}{s(4s+1)} = \frac{5s+\frac{1}{4}}{4s+1}$$
    Mẫu số $4s + 1 = 0 \Leftrightarrow s = -\frac{1}{4}$. Điểm cực duy nhất này có phần thực âm ($-\frac{1}{4} < 0$), nên tín hiệu ổn định và áp dụng được định lý giá trị cuối.
  * **Bước 2 (Tính giới hạn):** Thay $s = 0$ vào biểu thức đã rút gọn của $sX(s)$:
    $$x(+\infty) = \lim_{s \to 0} \frac{5s+\frac{1}{4}}{4s+1} = \frac{5(0) + \frac{1}{4}}{4(0) + 1} = \frac{1}{4} = 0.25$$
* **Đáp án:** $0.25$ (hoặc $\frac{1}{4}$)

---

### Câu 4
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=0$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{4(s+25)}{s(s+10)}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Bậc tử số là $1$, bậc mẫu số là $2$ ($1 < 2$), thỏa mãn điều kiện áp dụng định lý giá trị đầu.
  * **Bước 2 (Tính giới hạn):**
    $$x(0) = \lim_{s \to \infty} s \cdot \frac{4(s+25)}{s(s+10)} = \lim_{s \to \infty} \frac{4s+100}{s+10}$$
  * Chia cả tử và mẫu cho $s$:
    $$x(0) = \lim_{s \to \infty} \frac{4 + \frac{100}{s}}{1 + \frac{10}{s}} = \frac{4}{1} = 4$$
* **Đáp án:** $4$

---

### Câu 5
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=+\infty$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{4(s+25)}{s(s+10)}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Xét biểu thức $sX(s)$:
    $$sX(s) = s \cdot \frac{4(s+25)}{s(s+10)} = \frac{4(s+25)}{s+10}$$
    Mẫu số $s + 10 = 0 \Leftrightarrow s = -10 < 0$. Điểm cực nằm bên trái trục ảo nên thỏa mãn điều kiện áp dụng định lý giá trị cuối.
  * **Bước 2 (Tính giới hạn):**
    $$x(+\infty) = \lim_{s \to 0} \frac{4(s+25)}{s+10} = \frac{4(0+25)}{0+10} = \frac{100}{10} = 10$$
* **Đáp án:** $10$

---

### Câu 6
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=0$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{s-10}{(s+1)(s+10)}$$
* **Lời giải & Giải thích:**
  *(Câu hỏi này trùng nội dung với Câu 1 dưới dạng điền đáp án trực tiếp)*
  * **Bước 1 (Kiểm tra điều kiện):** $X(s) = \frac{s-10}{s^2+11s+10}$ có bậc tử ($1$) nhỏ hơn bậc mẫu ($2$).
  * **Bước 2 (Tính giới hạn):**
    $$x(0) = \lim_{s \to \infty} s \cdot \frac{s-10}{s^2+11s+10} = \lim_{s \to \infty} \frac{s^2-10s}{s^2+11s+10} = 1$$
* **Đáp án:** $1$

---

### Câu 7
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=0$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{1-6s}{4s^2+2s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Bậc tử số là $1$, bậc mẫu số là $2$ ($1 < 2$), thỏa mãn định lý giá trị đầu.
  * **Bước 2 (Tính giới hạn):**
    $$x(0) = \lim_{s \to \infty} s \cdot \frac{1-6s}{s(4s+2)} = \lim_{s \to \infty} \frac{1-6s}{4s+2}$$
  * Lưu ý dấu âm trước $6s$ ở tử số. Chia cả tử và mẫu cho $s$:
    $$x(0) = \lim_{s \to \infty} \frac{\frac{1}{s} - 6}{4 + \frac{2}{s}} = \frac{-6}{4} = -1.5$$
* **Đáp án:** $-1.5$ (hoặc $-\frac{3}{2}$)

---

### Câu 8
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=0$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{6s-1}{4s^2+2s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Bậc tử số là $1$, bậc mẫu số là $2$ ($1 < 2$), thỏa mãn định lý giá trị đầu.
  * **Bước 2 (Tính giới hạn):**
    $$x(0) = \lim_{s \to \infty} s \cdot \frac{6s-1}{s(4s+2)} = \lim_{s \to \infty} \frac{6s-1}{4s+2}$$
  * Chia cả tử và mẫu cho $s$:
    $$x(0) = \lim_{s \to \infty} \frac{6 - \frac{1}{s}}{4 + \frac{2}{s}} = \frac{6}{4} = 1.5$$
* **Đáp án:** $1.5$ (hoặc $\frac{3}{2}$)

---

### Câu 9
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=+\infty$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{0.75s+3}{s^2+3s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Xét biểu thức $sX(s)$:
    $$sX(s) = s \cdot \frac{0.75s+3}{s(s+3)} = \frac{0.75s+3}{s+3}$$
    Điểm cực của $sX(s)$ là $s = -3 < 0$, nằm bên trái trục ảo nên thỏa mãn định lý giá trị cuối.
  * **Bước 2 (Tính giới hạn):**
    $$x(+\infty) = \lim_{s \to 0} \frac{0.75s+3}{s+3} = \frac{0.75(0) + 3}{0 + 3} = \frac{3}{3} = 1$$
* **Đáp án:** $1$

---

### Câu 10
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=0$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{0.75s+3}{s^2+3s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Bậc tử số là $1$, bậc mẫu số là $2$ ($1 < 2$), thỏa mãn định lý giá trị đầu.
  * **Bước 2 (Tính giới hạn):**
    $$x(0) = \lim_{s \to \infty} s \cdot \frac{0.75s+3}{s(s+3)} = \lim_{s \to \infty} \frac{0.75s+3}{s+3}$$
  * Chia cả tử và mẫu cho $s$:
    $$x(0) = \lim_{s \to \infty} \frac{0.75 + \frac{3}{s}}{1 + \frac{3}{s}} = \frac{0.75}{1} = 0.75$$
* **Đáp án:** $0.75$ (hoặc $\frac{3}{4}$)

---

### Câu 11
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=+\infty$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{3s+1}{2s^2+2s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Xét biểu thức $sX(s)$:
    $$sX(s) = s \cdot \frac{3s+1}{s(2s+2)} = \frac{3s+1}{2s+2}$$
    Mẫu số $2s + 2 = 0 \Leftrightarrow s = -1 < 0$. Điểm cực nằm bên trái trục ảo, thỏa mãn định lý giá trị cuối.
  * **Bước 2 (Tính giới hạn):**
    $$x(+\infty) = \lim_{s \to 0} \frac{3s+1}{2s+2} = \frac{3(0) + 1}{2(0) + 2} = \frac{1}{2} = 0.5$$
* **Đáp án:** $0.5$ (hoặc $\frac{1}{2}$)

---

### Câu 12
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=+\infty$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{1-6s}{4s^2+2s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Xét biểu thức $sX(s)$:
    $$sX(s) = s \cdot \frac{1-6s}{s(4s+2)} = \frac{1-6s}{4s+2}$$
    Mẫu số $4s + 2 = 0 \Leftrightarrow s = -\frac{1}{2} < 0$. Thỏa mãn điều kiện định lý giá trị cuối.
  * **Bước 2 (Tính giới hạn):**
    $$x(+\infty) = \lim_{s \to 0} \frac{1-6s}{4s+2} = \frac{1 - 6(0)}{4(0) + 2} = \frac{1}{2} = 0.5$$
* **Đáp án:** $0.5$ (hoặc $\frac{1}{2}$)

---

### Câu 13
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=+\infty$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{6s-1}{4s^2+2s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Xét biểu thức $sX(s)$:
    $$sX(s) = s \cdot \frac{6s-1}{s(4s+2)} = \frac{6s-1}{4s+2}$$
    Mẫu số $4s + 2 = 0 \Leftrightarrow s = -\frac{1}{2} < 0$. Thỏa mãn điều kiện định lý giá trị cuối.
  * **Bước 2 (Tính giới hạn):**
    $$x(+\infty) = \lim_{s \to 0} \frac{6s-1}{4s+2} = \frac{6(0) - 1}{4(0) + 2} = -\frac{1}{2} = -0.5$$
* **Đáp án:** $-0.5$ (hoặc $-\frac{1}{2}$)

---

### Câu 14
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=0$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{1}{3s^2+s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Tử số là hằng số (bậc $0$), mẫu số có bậc $2$ ($0 < 2$), thỏa mãn định lý giá trị đầu.
  * **Bước 2 (Tính giới hạn):**
    $$x(0) = \lim_{s \to \infty} s \cdot \frac{1}{s(3s+1)} = \lim_{s \to \infty} \frac{1}{3s+1}$$
  * Khi $s \to \infty$, mẫu số tiến ra vô cùng trong khi tử số là hằng số $1$, nên giới hạn bằng $0$:
    $$x(0) = 0$$
* **Đáp án:** $0$

---

### Câu 15
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=+\infty$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{1}{3s^2+s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Xét biểu thức $sX(s)$:
    $$sX(s) = s \cdot \frac{1}{s(3s+1)} = \frac{1}{3s+1}$$
    Mẫu số $3s + 1 = 0 \Leftrightarrow s = -\frac{1}{3} < 0$. Thỏa mãn điều kiện định lý giá trị cuối.
  * **Bước 2 (Tính giới hạn):**
    $$x(+\infty) = \lim_{s \to 0} \frac{1}{3s+1} = \frac{1}{3(0) + 1} = 1$$
* **Đáp án:** $1$

---

### Câu 16
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=0$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{5s+4}{2s^2+s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Bậc tử số là $1$, bậc mẫu số là $2$ ($1 < 2$), thỏa mãn định lý giá trị đầu.
  * **Bước 2 (Tính giới hạn):**
    $$x(0) = \lim_{s \to \infty} s \cdot \frac{5s+4}{s(2s+1)} = \lim_{s \to \infty} \frac{5s+4}{2s+1}$$
  * Chia cả tử và mẫu cho $s$:
    $$x(0) = \lim_{s \to \infty} \frac{5 + \frac{4}{s}}{2 + \frac{1}{s}} = \frac{5}{2} = 2.5$$
* **Đáp án:** $2.5$ (hoặc $\frac{5}{2}$)

---

### Câu 17
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=+\infty$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{5s+4}{2s^2+s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Xét biểu thức $sX(s)$:
    $$sX(s) = s \cdot \frac{5s+4}{s(2s+1)} = \frac{5s+4}{2s+1}$$
    Mẫu số $2s + 1 = 0 \Leftrightarrow s = -\frac{1}{2} < 0$. Thỏa mãn điều kiện định lý giá trị cuối.
  * **Bước 2 (Tính giới hạn):**
    $$x(+\infty) = \lim_{s \to 0} \frac{5s+4}{2s+1} = \frac{5(0) + 4}{2(0) + 1} = \frac{4}{1} = 4$$
* **Đáp án:** $4$

---

### Câu 18
* **Đề bài:** Xác định giá trị của $x(t)$ tại $t=0$ biết nó nhân quả và có biến đổi Laplace là:
  $$X(s) = \frac{5s+\frac{1}{4}}{4s^2+s}$$
* **Lời giải & Giải thích:**
  * **Bước 1 (Kiểm tra điều kiện):** Bậc tử số là $1$, bậc mẫu số là $2$ ($1 < 2$), thỏa mãn định lý giá trị đầu.
  * **Bước 2 (Tính giới hạn):**
    $$x(0) = \lim_{s \to \infty} s \cdot \frac{5s+\frac{1}{4}}{s(4s+1)} = \lim_{s \to \infty} \frac{5s+\frac{1}{4}}{4s+1}$$
  * Chia cả tử và mẫu cho $s$:
    $$x(0) = \lim_{s \to \infty} \frac{5 + \frac{1}{4s}}{4 + \frac{1}{s}} = \frac{5}{4} = 1.25$$
* **Đáp án:** $1.25$ (hoặc $\frac{5}{4}$)