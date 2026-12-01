# Lời Giải Chi Tiết: Quiz 11 - Biến Đổi Laplace Và Biến Đổi Ngược

## I. Tóm tắt công thức và tính chất thường dùng

1. **Định nghĩa biến đổi Laplace hai phía:**
   $$X(s) = \int_{-\infty}^{+\infty} x(t) e^{-st} \, dt$$

2. **Các cặp biến đổi cơ bản:**
   * $\delta(t) \longleftrightarrow 1, \quad \text{ROC: toàn mặt phẳng } s$
   * $u(t) \longleftrightarrow \frac{1}{s}, \quad \text{ROC: } \text{Re}(s) > 0$
   * $-u(-t) \longleftrightarrow \frac{1}{s}, \quad \text{ROC: } \text{Re}(s) < 0$
   * $t u(t) \longleftrightarrow \frac{1}{s^2}, \quad \text{ROC: } \text{Re}(s) > 0$
   * $e^{at} u(t) \longleftrightarrow \frac{1}{s-a}, \quad \text{ROC: } \text{Re}(s) > \text{Re}(a)$
   * $-e^{at} u(-t) \longleftrightarrow \frac{1}{s-a}, \quad \text{ROC: } \text{Re}(s) < \text{Re}(a)$
   * $\cos(\omega_0 t) u(t) \longleftrightarrow \frac{s}{s^2 + \omega_0^2}, \quad \text{ROC: } \text{Re}(s) > 0$
   * $\sin(\omega_0 t) u(t) \longleftrightarrow \frac{\omega_0}{s^2 + \omega_0^2}, \quad \text{ROC: } \text{Re}(s) > 0$

3. **Các tính chất quan trọng:**
   * **Dịch thời gian:** $x(t - t_0) \longleftrightarrow e^{-s t_0} X(s)$ (không làm thay đổi ROC).
   * **Dịch tần số (điều chế hàm mũ):** $e^{s_0 t} x(t) \longleftrightarrow X(s - s_0)$, với $\text{ROC}_{\text{mới}} = \text{ROC}_{\text{cũ}} + \text{Re}(s_0)$.
   * **Tích chập trong miền thời gian:** $x_1(t) * x_2(t) \longleftrightarrow X_1(s) X_2(s)$.
   * **Điều kiện hội tụ của biến đổi Fourier:** Biến đổi Fourier của $x(t)$ tồn tại (hội tụ) khi và chỉ khi miền hội tụ (ROC) của $X(s)$ chứa trục ảo (tức là chứa đường thẳng $\text{Re}(s) = 0$).

---

## II. Lời giải chi tiết từng câu

### Câu 1
* **Đề bài:** Tìm biến đổi Laplace và vùng hội tụ (ROC) của biến đổi cho tín hiệu:
  $$x(t) = e^{5t} u(-t+3)$$
  * Các lựa chọn:
    * $X(s) = -\frac{e^{-3(s-5)}}{s-5}$, ROC: $\text{Re}(s) < 5$
    * $X(s) = \frac{e^{-3(s-5)}}{s-5}$, ROC: $\text{Re}(s) < 5$
    * $X(s) = \frac{e^{-3(s+5)}}{s+5}$, ROC: $\text{Re}(s) < -5$
    * $X(s) = -\frac{e^{-3(s+5)}}{s+5}$, ROC: $\text{Re}(s) < -5$
* **Lời giải & Giải thích:**
  * **Bước 1 (Xác định khoảng thời gian tín hiệu khác $0$):**
    Ta có $u(-t+3) = 1 \Leftrightarrow -t + 3 > 0 \Leftrightarrow t < 3$. Do đó, đây là tín hiệu phía trái.
  * **Bước 2 (Tính tích phân Laplace):**
    $$X(s) = \int_{-\infty}^{3} e^{5t} e^{-st} \, dt = \int_{-\infty}^{3} e^{-(s-5)t} \, dt$$
  * **Bước 3 (Xét điều kiện hội tụ ROC):**
    Để tích phân hội tụ khi $t \to -\infty$, hệ số của $t$ trên số mũ phải dương:
    $$-(s - 5) > 0 \iff \text{Re}(s) < 5$$
  * **Bước 4 (Tính giá trị tích phân):**
    $$X(s) = \left. \frac{e^{-(s-5)t}}{-(s-5)} \right|_{-\infty}^{3} = -\frac{e^{-3(s-5)}}{s-5} - 0 = -\frac{e^{-3(s-5)}}{s-5}$$
* **Đáp án đúng:** $X(s) = -\frac{e^{-3(s-5)}}{s-5}$, ROC: $\text{Re}(s) < 5$

---

### Câu 2
* **Đề bài:** Tìm biến đổi Laplace của tín hiệu:
  $$x(t) = \left(e^{3t} u(t)\right) * \left(t u(t)\right)$$
  * Các lựa chọn:
    * $X(s) = \frac{1}{s^2(s-3)}$
    * $X(s) = \frac{1}{s^2(s+3)}$
    * $X(s) = \frac{1}{s(s+3)}$
    * $X(s) = \frac{1}{s(s-3)^2}$
* **Lời giải & Giải thích:**
  * **Bước 1 (Áp dụng tính chất tích chập):** Phép tích chập trong miền thời gian tương ứng với phép nhân trong miền tần số $s$:
    $$X(s) = X_1(s) \cdot X_2(s)$$
  * **Bước 2 (Tra bảng biến đổi Laplace cơ bản):**
    * Với $x_1(t) = e^{3t} u(t) \implies X_1(s) = \frac{1}{s-3}$ (ROC: $\text{Re}(s) > 3$).
    * Với $x_2(t) = t u(t) \implies X_2(s) = \frac{1}{s^2}$ (ROC: $\text{Re}(s) > 0$).
  * **Bước 3 (Nhân hai biểu thức):**
    $$X(s) = \frac{1}{s-3} \cdot \frac{1}{s^2} = \frac{1}{s^2(s-3)}$$
    *(Miền hội tụ giao nhau là $\text{Re}(s) > 3$)*.
* **Đáp án đúng:** $X(s) = \frac{1}{s^2(s-3)}$

---

### Câu 3
* **Đề bài:** Tìm tín hiệu nhân quả $x(t)$ có biến đổi Laplace:
  $$X(s) = \frac{s^2+s-3}{s^2+3s+2}$$
  * Các lựa chọn:
    * $x(t) = \delta(t) - 3e^{-t}u(t) + e^{-2t}u(t)$
    * $x(t) = \delta(t) + 3e^{-t}u(t) - e^{-2t}u(t)$
    * $x(t) = -3e^{-t}u(t) + e^{-2t}u(t)$
    * $x(t) = 3e^{-t}u(t) - e^{-2t}u(t)$
* **Lời giải & Giải thích:**
  * **Bước 1 (Chia đa thức vì bậc tử bằng bậc mẫu):**
    $$X(s) = \frac{(s^2+3s+2) - 2s - 5}{s^2+3s+2} = 1 + \frac{-2s-5}{(s+1)(s+2)}$$
  * **Bước 2 (Phân tích thành phân thức đơn giản):**
    $$\frac{-2s-5}{(s+1)(s+2)} = \frac{A}{s+1} + \frac{B}{s+2}$$
    * Tìm $A$: $A = \left. \frac{-2s-5}{s+2} \right|_{s=-1} = \frac{-2(-1)-5}{-1+2} = \frac{-3}{1} = -3$.
    * Tìm $B$: $B = \left. \frac{-2s-5}{s+1} \right|_{s=-2} = \frac{-2(-2)-5}{-2+1} = \frac{-1}{-1} = 1$.
    Do đó:
    $$X(s) = 1 - \frac{3}{s+1} + \frac{1}{s+2}$$
  * **Bước 3 (Biến đổi Laplace ngược cho tín hiệu nhân quả):**
    Vì $x(t)$ nhân quả nên các thành phần mũ đều nhân với $u(t)$:
    $$x(t) = \delta(t) - 3e^{-t}u(t) + e^{-2t}u(t)$$
* **Đáp án đúng:** $x(t) = \delta(t) - 3e^{-t}u(t) + e^{-2t}u(t)$

---

### Câu 4
* **Đề bài:** Tìm biến đổi Laplace và miền hội tụ (ROC) của biến đổi cho tín hiệu:
  $$x(t) = e^{-t} u(t+2)$$
  * Các lựa chọn:
    * $X(s) = \frac{e^{2(s+1)}}{s+1}$; ROC: $\text{Re}(s) > -1$
    * $X(s) = \frac{e^{2s}}{s+1}$; ROC: $\text{Re}(s) < -1$
    * $X(s) = \frac{e^{2(s+1)}}{s+1}$; ROC: $\text{Re}(s) < -1$
    * $X(s) = \frac{e^{2s}}{s+1}$; ROC: $\text{Re}(s) > -1$
* **Lời giải & Giải thích:**
  * **Bước 1 (Xác định cận tích phân):**
    Ta có $u(t+2) = 1 \Leftrightarrow t + 2 > 0 \Leftrightarrow t > -2$. Đây là tín hiệu phía phải.
  * **Bước 2 (Tính tích phân Laplace):**
    $$X(s) = \int_{-2}^{+\infty} e^{-t} e^{-st} \, dt = \int_{-2}^{+\infty} e^{-(s+1)t} \, dt$$
  * **Bước 3 (Xét điều kiện hội tụ ROC):**
    Để tích phân hội tụ khi $t \to +\infty$, phần thực của số mũ phải âm:
    $$-\text{Re}(s+1) < 0 \iff \text{Re}(s) > -1$$
  * **Bước 4 (Tính giá trị tích phân):**
    $$X(s) = \left. \frac{e^{-(s+1)t}}{-(s+1)} \right|_{-2}^{+\infty} = 0 - \frac{e^{-(s+1)(-2)}}{-(s+1)} = \frac{e^{2(s+1)}}{s+1}$$
* **Đáp án đúng:** $X(s) = \frac{e^{2(s+1)}}{s+1}$; ROC: $\text{Re}(s) > -1$

---

### Câu 5
* **Đề bài:** Tìm biến đổi Laplace và miền hội tụ (ROC) của biến đổi cho tín hiệu:
  $$x(t) = -e^{2t} u(-t+2)$$
  * Các lựa chọn:
    * $X(s) = \frac{e^{-2(s+2)}}{s+2}$, ROC: $\text{Re}(s) < -2$
    * $X(s) = \frac{e^{-2(s+2)}}{s+2}$; ROC: $\text{Re}(s) > -2$
    * $X(s) = \frac{e^{-2(s-2)}}{s-2}$, ROC: $\text{Re}(s) < 2$
    * $X(s) = \frac{e^{-2(s-2)}}{s-2}$; ROC: $\text{Re}(s) > 2$
* **Lời giải & Giải thích:**
  * **Bước 1 (Xác định cận tích phân):**
    $u(-t+2) = 1 \Leftrightarrow -t + 2 > 0 \Leftrightarrow t < 2$. Đây là tín hiệu phía trái.
  * **Bước 2 (Tính tích phân Laplace):**
    $$X(s) = \int_{-\infty}^{2} \left(-e^{2t}\right) e^{-st} \, dt = -\int_{-\infty}^{2} e^{-(s-2)t} \, dt$$
  * **Bước 3 (Xét điều kiện hội tụ ROC):**
    Để tích phân hội tụ khi $t \to -\infty$, hệ số của $t$ trên số mũ phải dương:
    $$-(s - 2) > 0 \iff \text{Re}(s) < 2$$
  * **Bước 4 (Tính giá trị tích phân):**
    $$X(s) = -\left[ \frac{e^{-(s-2)t}}{-(s-2)} \right]_{-\infty}^{2} = \frac{e^{-2(s-2)}}{s-2} - 0 = \frac{e^{-2(s-2)}}{s-2}$$
* **Đáp án đúng:** $X(s) = \frac{e^{-2(s-2)}}{s-2}$, ROC: $\text{Re}(s) < 2$

---

### Câu 6
* **Đề bài:** Tìm biến đổi Laplace và miền hội tụ (ROC) của biến đổi cho tín hiệu:
  $$x(t) = u(-t+3)$$
  * Các lựa chọn:
    * $X(s) = \frac{e^{-3s}}{s}$, ROC: $\text{Re}(s) > 0$
    * $X(s) = -\frac{e^{-3s}}{s}$, ROC: $\text{Re}(s) < 0$
    * $X(s) = -\frac{e^{-3s}}{s}$, ROC: $\text{Re}(s) > 0$
    * $X(s) = \frac{e^{-3s}}{s}$, ROC: $\text{Re}(s) < 0$
* **Lời giải & Giải thích:**
  * **Cách 1 (Tính trực tiếp bằng định nghĩa):**
    $u(-t+3) = 1$ khi $t < 3$. Tích phân Laplace là:
    $$X(s) = \int_{-\infty}^{3} 1 \cdot e^{-st} \, dt$$
    Điều kiện hội tụ khi $t \to -\infty$: $-s > 0 \iff \text{Re}(s) < 0$.
    Giá trị tích phân:
    $$X(s) = \left. \frac{e^{-st}}{-s} \right|_{-\infty}^{3} = -\frac{e^{-3s}}{s}$$
  * **Cách 2 (Dùng tính chất dịch thời gian):**
    Ta biết $-u(-t) \longleftrightarrow \frac{1}{s}$ với ROC: $\text{Re}(s) < 0 \implies u(-t) \longleftrightarrow -\frac{1}{s}$ (ROC: $\text{Re}(s) < 0$).
    Viết lại $x(t) = u(-(t-3))$, áp dụng tính chất dịch thời gian với $t_0 = 3$:
    $$X(s) = e^{-3s} \left(-\frac{1}{s}\right) = -\frac{e^{-3s}}{s}, \quad \text{ROC: } \text{Re}(s) < 0$$
* **Đáp án đúng:** $X(s) = -\frac{e^{-3s}}{s}$, ROC: $\text{Re}(s) < 0$

---

### Câu 7
* **Đề bài:** Tìm tín hiệu nhân quả $x(t)$ có biến đổi Laplace:
  $$X(s) = \frac{3s^2+4}{s(s^2+4)}$$
  * Các lựa chọn:
    * $x(t) = [1 + \cos(2t)]u(t)$
    * $x(t) = [1 + \sin(2t)]u(t)$
    * $x(t) = [1 + 2\cos(2t)]u(t)$
    * $x(t) = [1 + 2\sin(2t)]u(t)$
* **Lời giải & Giải thích:**
  * **Bước 1 (Phân tích thành phân thức đơn giản):**
    $$\frac{3s^2+4}{s(s^2+4)} = \frac{A}{s} + \frac{Bs + C}{s^2+4}$$
    Quy đồng mẫu số và đồng nhất tử số:
    $$A(s^2+4) + (Bs+C)s = 3s^2 + 4 \iff (A+B)s^2 + Cs + 4A = 3s^2 + 4$$
    Giải hệ phương trình hệ số:
    * $4A = 4 \implies A = 1$
    * $C = 0$
    * $A + B = 3 \implies 1 + B = 3 \implies B = 2$
    Vậy:
    $$X(s) = \frac{1}{s} + \frac{2s}{s^2 + 2^2}$$
  * **Bước 2 (Biến đổi Laplace ngược):**
    * $\frac{1}{s} \longleftrightarrow u(t)$
    * $\frac{s}{s^2+2^2} \longleftrightarrow \cos(2t)u(t)$
    Kết hợp lại ta được:
    $$x(t) = [1 + 2\cos(2t)]u(t)$$
* **Đáp án đúng:** $x(t) = [1 + 2\cos(2t)]u(t)$

---

### Câu 8
* **Đề bài:** Tìm biến đổi Laplace của tín hiệu $y(t) = e^{-t} x(t)$ biết rằng tín hiệu $x(t)$ có biến đổi Laplace là:
  $$X(s) = \frac{2s}{s^2+2}$$
  * Các lựa chọn:
    * $Y(s) = \frac{2s+2}{s^2+2s+3}$
    * $Y(s) = \frac{2s-2}{s^2-2s+3}$
    * $Y(s) = \frac{2s}{s^2+2}e^{-s}$
    * $Y(s) = \frac{2s}{s^2+2}e^{s}$
* **Lời giải & Giải thích:**
  * **Bước 1 (Áp dụng tính chất dịch tần số):**
    Theo tính chất điều chế hàm mũ: $e^{s_0 t} x(t) \longleftrightarrow X(s - s_0)$.
    Ở đây $y(t) = e^{-1 \cdot t} x(t)$, tức là $s_0 = -1$, nên:
    $$Y(s) = X(s - (-1)) = X(s + 1)$$
  * **Bước 2 (Thay $s$ bằng $s+1$ vào biểu thức $X(s)$):**
    $$Y(s) = \frac{2(s+1)}{(s+1)^2 + 2} = \frac{2s + 2}{(s^2 + 2s + 1) + 2} = \frac{2s+2}{s^2+2s+3}$$
* **Đáp án đúng:** $Y(s) = \frac{2s+2}{s^2+2s+3}$

---

### Câu 9
* **Đề bài:** Tìm tín hiệu nhân quả $x(t)$ có biến đổi Laplace:
  $$X(s) = \frac{s^2+s-3}{s^2+3s+2}$$
  * Các lựa chọn:
    * $x(t) = (1 - 3e^{-t} + e^{-2t})u(t)$
    * $x(t) = (1 + 3e^{-t} - e^{-2t})u(t)$
    * $x(t) = \delta(t) - (3e^{-t} - e^{-2t})u(t)$
    * $x(t) = \delta(t) + (3e^{-t} - e^{-2t})u(t)$
* **Lời giải & Giải thích:**
  * *(Lưu ý: Đề bài câu này giống hệt Câu 3, chỉ khác cách đặt dấu ngoặc ở các phương án trắc nghiệm).*
  * Từ kết quả phân tích ở Câu 3:
    $$X(s) = 1 - \frac{3}{s+1} + \frac{1}{s+2}$$
  * Biến đổi ngược về miền thời gian:
    $$x(t) = \delta(t) - 3e^{-t}u(t) + e^{-2t}u(t) = \delta(t) - \left(3e^{-t} - e^{-2t}\right)u(t)$$
* **Đáp án đúng:** $x(t) = \delta(t) - (3e^{-t} - e^{-2t})u(t)$

---

### Câu 10
* **Đề bài:** Tìm tín hiệu nhân quả $x(t)$ biết biến đổi Laplace của nó là:
  $$X(s) = \frac{s+2}{s^2+1}$$
  * Các lựa chọn:
    * $x(t) = [\cos(t) + 2\sin(t)]u(t)$
    * $x(t) = [\cos(t) - 2\sin(t)]u(t)$
    * $x(t) = [\sin(t) + 2\cos(t)]u(t)$
    * $x(t) = [\sin(t) - 2\cos(t)]u(t)$
* **Lời giải & Giải thích:**
  * **Bước 1 (Tách phân thức theo hai hàm lượng giác cơ bản):**
    $$X(s) = \frac{s}{s^2+1^2} + 2 \cdot \frac{1}{s^2+1^2}$$
  * **Bước 2 (Biến đổi Laplace ngược cho tín hiệu nhân quả):**
    * $\frac{s}{s^2+1^2} \longleftrightarrow \cos(t)u(t)$
    * $\frac{1}{s^2+1^2} \longleftrightarrow \sin(t)u(t)$
    Vậy:
    $$x(t) = [\cos(t) + 2\sin(t)]u(t)$$
* **Đáp án đúng:** $x(t) = [\cos(t) + 2\sin(t)]u(t)$

---

### Câu 11
* **Đề bài:** Tìm tín hiệu $x(t)$ có biến đổi Laplace là:
  $$X(s) = \frac{5-s}{s^2-s-2}$$
  biết rằng biến đổi Fourier của $x(t)$ hội tụ.
  * Các lựa chọn:
    * $x(t) = e^{2t}u(t) - 2e^{-t}u(t)$
    * $x(t) = -e^{2t}u(-t) + 2e^{-t}u(-t)$
    * $x(t) = -e^{2t}u(-t) - 2e^{-t}u(t)$
    * $x(t) = e^{2t}u(-t) - 2e^{-t}u(t)$
* **Lời giải & Giải thích:**
  * **Bước 1 (Phân tích mẫu số và tách phân thức đơn giản):**
    Ta có $s^2 - s - 2 = (s - 2)(s + 1)$.
    $$X(s) = \frac{5-s}{(s-2)(s+1)} = \frac{A}{s-2} + \frac{B}{s+1}$$
    * Tìm $A$: $A = \left. \frac{5-s}{s+1} \right|_{s=2} = \frac{5-2}{2+1} = \frac{3}{3} = 1$.
    * Tìm $B$: $B = \left. \frac{5-s}{s-2} \right|_{s=-1} = \frac{5-(-1)}{-1-2} = \frac{6}{-3} = -2$.
    Do đó:
    $$X(s) = \frac{1}{s-2} - \frac{2}{s+1}$$
  * **Bước 2 (Xác định miền hội tụ ROC dựa vào điều kiện biến đổi Fourier):**
    * Hàm $X(s)$ có hai điểm cực là $p_1 = 2$ và $p_2 = -1$.
    * Đề bài cho biết **biến đổi Fourier của $x(t)$ hội tụ**, điều này có nghĩa là miền hội tụ (ROC) của $X(s)$ phải **chứa trục ảo $\text{Re}(s) = 0$**.
    * Giữa hai đường thẳng $\text{Re}(s) = -1$ và $\text{Re}(s) = 2$, dải hội tụ chứa đường $\text{Re}(s) = 0$ duy nhất chính là dải kẹp ở giữa:
      $$-1 < \text{Re}(s) < 2$$
  * **Bước 3 (Biến đổi Laplace ngược ứng với dải ROC $-1 < \text{Re}(s) < 2$):**
    * Thành phần $\frac{1}{s-2}$ có ROC là $\text{Re}(s) < 2$ (nằm bên trái điểm cực $s = 2$) $\implies$ đây là tín hiệu **phía trái**:
      $$\frac{1}{s-2} \longleftrightarrow -e^{2t} u(-t)$$
    * Thành phần $-\frac{2}{s+1}$ có ROC là $\text{Re}(s) > -1$ (nằm bên phải điểm cực $s = -1$) $\implies$ đây là tín hiệu **phía phải**:
      $$-\frac{2}{s+1} \longleftrightarrow -2e^{-t} u(t)$$
    * Cộng hai thành phần lại ta được tín hiệu hai phía:
      $$x(t) = -e^{2t}u(-t) - 2e^{-t}u(t)$$
* **Đáp án đúng:** $x(t) = -e^{2t}u(-t) - 2e^{-t}u(t)$