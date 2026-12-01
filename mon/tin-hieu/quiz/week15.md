# Lời Giải Chi Tiết: Quiz 15 - Biến Đổi Laplace Và Tín Hiệu Vào Ra

## I. Cơ sở lý thuyết áp dụng

Để tìm đáp ứng đầu ra $y(t)$ của hệ thống tuyến tính bất biến (TTBB) khi biết tín hiệu vào $x(t)$ và đặc trưng của hệ thống ($H(\omega)$, $H(s)$ hoặc $h(t)$), ta thường dùng hai phương pháp chính:

1. **Phương pháp biến đổi Laplace (Miền tần số phức** $s$**):**

   * **Bước 1:** Từ đáp ứng tần số $H(\omega)$ (hoặc đáp ứng xung $h(t)$), suy ra hàm truyền đạt $H(s)$ bằng cách thay $j\omega \to s$ (hoặc biến đổi Laplace $h(t)$).

   * **Bước 2:** Tìm biến đổi Laplace của tín hiệu vào $X(s) = \mathcal{L}\{x(t)\}$.

     * *Lưu ý biến đổi của tín hiệu dịch thời gian:*
       

       $$
       e^{-a t} u(t - t_0) = e^{-a t_0} \cdot e^{-a(t - t_0)} u(t - t_0) \longleftrightarrow \frac{e^{-(s+a)t_0}}{s + a}
       $$

   * **Bước 3:** Tính biến đổi Laplace của đầu ra:
     

     $$
     Y(s) = H(s) \cdot X(s)
     $$

   * **Bước 4:** Phân tích $Y(s)$ thành các phân thức đơn giản và biến đổi Laplace ngược về miền thời gian (kết hợp tính chất dịch thời gian $e^{-s t_0} F(s) \longleftrightarrow f(t - t_0)$).

2. **Phương pháp tích chập trực tiếp với xung Dirac** $\delta(t)$**:**

   * Áp dụng tính chất dịch của xung đơn vị:
     

     $$
     x(t) * \delta(t - t_0) = x(t - t_0)
     $$

   * Nếu đáp ứng xung có dạng $h(t) = \sum_k c_k \delta(t - t_k)$, thì đáp ứng đầu ra là:
     

     $$
     y(t) = x(t) * h(t) = \sum_k c_k x(t - t_k)
     $$

## II. Lời giải chi tiết từng câu

### Câu 1

* **Đề bài:** Tìm đáp ứng của hệ thống có đáp ứng tần số $H(\omega) = \frac{1}{1 + j\omega}$ với tín hiệu vào $x(t) = e^{-t} u(t-1)$.

  * $y(t) = (t-1)e^{-t}u(t-1)$

  * $y(t) = (t-1)e^{-t+1}u(t-1)$

  * $y(t) = te^{-t}u(t-1)$

  * $y(t) = te^{-t+1}u(t-1)$

* **Lời giải & Giải thích:**

  * **Bước 1 (Tìm** $H(s)$ **và** $X(s)$**):**

    * Thay $j\omega = s$ vào $H(\omega)$:
      

      $$
      H(s) = \frac{1}{s + 1}
      $$

    * Biến đổi lại tín hiệu vào $x(t)$ để làm xuất hiện biến dịch $(t - 1)$:
      

      $$
      x(t) = e^{-t} u(t-1) = e^{-1} \cdot e^{-(t-1)} u(t-1)
      $$

      
      Áp dụng tính chất dịch thời gian ($t_0 = 1$) cho cặp $e^{-t}u(t) \longleftrightarrow \frac{1}{s+1}$:
      

      $$
      X(s) = e^{-1} \cdot \frac{e^{-s}}{s + 1} = \frac{e^{-(s+1)}}{s + 1}
      $$

  * **Bước 2 (Tính** $Y(s)$**):**
    

    $$
    Y(s) = H(s)X(s) = \frac{1}{s+1} \cdot \frac{e^{-(s+1)}}{s+1} = e^{-1} \cdot \frac{e^{-s}}{(s+1)^2}
    $$

  * **Bước 3 (Biến đổi Laplace ngược):**
    Ta có cặp biến đổi cơ bản: $t e^{-t} u(t) \longleftrightarrow \frac{1}{(s+1)^2}$.
    Áp dụng tính chất dịch thời gian $e^{-s} \cdot \frac{1}{(s+1)^2} \longleftrightarrow (t-1)e^{-(t-1)}u(t-1)$:
    

    $$
    y(t) = e^{-1} \cdot (t-1)e^{-(t-1)}u(t-1) = (t-1)e^{-t}u(t-1)
    $$

* **Đáp án đúng:** $y(t) = (t-1)e^{-t}u(t-1)$

### Câu 2

* **Đề bài:** Tìm đáp ứng của hệ thống có đáp ứng tần số $H(\omega) = \frac{1}{2 + j\omega}$ với tín hiệu vào $x(t) = e^{-3t}u(t)$.

  * $y(t) = (e^{-2t} - e^{-3t})u(t)$

  * $y(t) = (e^{-3t} - e^{-2t})u(t)$

  * $y(t) = (e^{-2t} + e^{-3t})u(t)$

  * $y(t) = -(e^{-2t} + e^{-3t})u(t)$

* **Lời giải & Giải thích:**

  * **Bước 1 (Tìm** $H(s)$ **và** $X(s)$**):**
    

    $$
    H(s) = \frac{1}{s + 2}, \qquad X(s) = \frac{1}{s + 3}
    $$

  * **Bước 2 (Tính** $Y(s)$ **và phân tích phân thức đơn giản):**
    

    $$
    Y(s) = H(s)X(s) = \frac{1}{(s+2)(s+3)} = \frac{A}{s+2} + \frac{B}{s+3}
    $$

    * $A = \left. \frac{1}{s+3} \right\vert{}_{s=-2} = \frac{1}{-2+3} = 1$

    * $B = \left. \frac{1}{s+2} \right\vert{}_{s=-3} = \frac{1}{-3+2} = -1$
      Vậy:
      

      $$
      Y(s) = \frac{1}{s+2} - \frac{1}{s+3}
      $$

  * **Bước 3 (Biến đổi Laplace ngược):**
    

    $$
    y(t) = \left(e^{-2t} - e^{-3t}\right)u(t)
    $$

* **Đáp án đúng:** $y(t) = (e^{-2t} - e^{-3t})u(t)$

### Câu 3

* **Đề bài:** Tìm đáp ứng của hệ thống có đáp ứng tần số $H(\omega) = \frac{1}{j\omega + 2}$ với tín hiệu vào $x(t) = e^{-t} u(t-1)$.

  * $y(t) = (e^{-t} - e^{-2t+1})u(t-1)$

  * $y(t) = (e^{-t+1} - e^{-2t})u(t-1)$

  * $y(t) = (e^{-t} - e^{-2t})u(t-1)$

  * $y(t) = (e^{-t+1} - e^{-2t+1})u(t-1)$

* **Lời giải & Giải thích:**

  * **Bước 1 (Tìm** $H(s)$ **và** $X(s)$**):**
    

    $$
    H(s) = \frac{1}{s + 2}
    $$

    
    Viết lại $x(t) = e^{-1} e^{-(t-1)} u(t-1) \implies X(s) = e^{-1} \frac{e^{-s}}{s + 1}$.

  * **Bước 2 (Tính** $Y(s)$ **và tách phân thức):**
    

    $$
    Y(s) = H(s)X(s) = e^{-1} e^{-s} \cdot \frac{1}{(s+1)(s+2)} = e^{-1} e^{-s} \left(\frac{1}{s+1} - \frac{1}{s+2}\right)
    $$

  * **Bước 3 (Biến đổi Laplace ngược):**
    Áp dụng tính chất dịch thời gian $t_0 = 1$ (thay $t$ bằng $t - 1$):
    

    $$
    y(t) = e^{-1} \left[e^{-(t-1)} - e^{-2(t-1)}\right] u(t-1) = \left[e^{-1 - t + 1} - e^{-1 - 2t + 2}\right] u(t-1) = \left(e^{-t} - e^{-2t+1}\right)u(t-1)
    $$

* **Đáp án đúng:** $y(t) = (e^{-t} - e^{-2t+1})u(t-1)$

### Câu 4

* **Đề bài:** Tìm đáp ứng của hệ thống có đáp ứng xung $h(t) = e^{-t}u(t)$ với tín hiệu vào $x(t) = e^{-t}u(t-1)$.

  * $y(t) = (t-1)e^{-t}u(t-1)$

  * $y(t) = (t-1)e^{-t+1}u(t-1)$

  * $y(t) = te^{-t}u(t-1)$

  * $y(t) = te^{-t+1}u(t-1)$

* **Lời giải & Giải thích:**

  * Ta có $h(t) = e^{-t}u(t) \implies H(s) = \frac{1}{s+1}$ (tương đương $H(\omega) = \frac{1}{1+j\omega}$).

  * Bài toán này hoàn toàn trùng khớp về mặt toán học với **Câu 1**.

  * **Cách giải kiểm tra bằng tích chập trực tiếp:**
    

    $$
    y(t) = \int_{-\infty}^{+\infty} x(\tau) h(t-\tau) \, d\tau = \int_{-\infty}^{+\infty} e^{-\tau}u(\tau-1) \cdot e^{-(t-\tau)}u(t-\tau) \, d\tau
    $$

    
    Điều kiện cận tích phân: $\tau - 1 \ge 0 \implies \tau \ge 1$, và $t - \tau \ge 0 \implies \tau \le t$. Vậy tích phân khác $0$ khi $t \ge 1$:
    

    $$
    y(t) = u(t-1) \int_{1}^{t} e^{-\tau} e^{-t+\tau} \, d\tau = e^{-t} u(t-1) \int_{1}^{t} 1 \, d\tau = (t-1)e^{-t}u(t-1)
    $$

* **Đáp án đúng:** $y(t) = (t-1)e^{-t}u(t-1)$

### Câu 5

* **Đề bài:** Tìm đáp ứng của hệ thống TTBB biểu diễn bởi đáp ứng xung $h(t) = \delta(t + \pi/2) - \delta(t) + 2\delta(t - \pi)$ với tín hiệu vào $x(t) = \sin(t)$.

  * $y(t) = \cos(t) - 3\sin(t)$

  * $y(t) = 2\cos(t)$

  * $y(t) = \cos(t) + \sin(t)$

  * $y(t) = -2\cos(t)$

* **Lời giải & Giải thích:**

  * **Bước 1 (Áp dụng tính chất tích chập với xung Dirac):**
    

    $$
    y(t) = x(t) * h(t) = x\left(t + \frac{\pi}{2}\right) - x(t) + 2x(t - \pi)
    $$

  * **Bước 2 (Thay** $x(t) = \sin(t)$ **và biến đổi lượng giác):**
    

    $$
    y(t) = \sin\left(t + \frac{\pi}{2}\right) - \sin(t) + 2\sin(t - \pi)
    $$

    
    Sử dụng các công thức lượng giác cơ bản:

    * $\sin\left(t + \frac{\pi}{2}\right) = \cos(t)$

    * $\sin(t - \pi) = -\sin(\pi - t) = -\sin(t)$
      Thay vào biểu thức của $y(t)$:
      

      $$
      y(t) = \cos(t) - \sin(t) + 2\left(-\sin(t)\right) = \cos(t) - 3\sin(t)
      $$

* **Đáp án đúng:** $y(t) = \cos(t) - 3\sin(t)$

### Câu 6

* **Đề bài:** Tìm đáp ứng của hệ thống TTBB có đáp ứng xung $h(t) = \delta(t) - 2\delta(t-1) + \delta(t-2)$ với tín hiệu vào $x(t) = u(t)$.

  * $y(t) = \begin{cases} 1 & \text{với } t \in [0, 1) \\ -1 & \text{với } t \in [1, 2) \\ 0 & \text{còn lại} \end{cases}$

  * $y(t) = \begin{cases} -1 & \text{với } t \in [0, 1) \\ 1 & \text{với } t \in [1, 2) \\ 0 & \text{còn lại} \end{cases}$

  * $y(t) = \begin{cases} 0 & \text{với } t < 0 \\ 1 & \text{với } t \in [0, 1) \text{ hoặc } t > 2 \\ -2 & \text{với } t \in [1, 2) \end{cases}$

  * $y(t) = \begin{cases} 1 & \text{với } t \in [0, 1) \\ 0 & \text{còn lại} \end{cases}$

* **Lời giải & Giải thích:**

  * **Bước 1 (Biểu diễn** $y(t)$ **theo hàm bước nhảy đơn vị** $u(t)$**):**
    

    $$
    y(t) = x(t) * h(t) = u(t) - 2u(t-1) + u(t-2)
    $$

  * **Bước 2 (Xét giá trị của** $y(t)$ **trên từng khoảng thời gian):**

    * **Với** $t < 0$**:** Cả ba hàm bước nhảy đều bằng $0 \implies y(t) = 0 - 0 + 0 = 0$.

    * **Với** $t \in [0, 1)$**:** Chỉ có $u(t) = 1$, hai hàm sau bằng $0 \implies y(t) = 1 - 2(0) + 0 = 1$.

    * **Với** $t \in [1, 2)$**:** Có $u(t) = 1$ và $u(t-1) = 1$, còn $u(t-2) = 0 \implies y(t) = 1 - 2(1) + 0 = -1$.

    * **Với** $t \ge 2$**:** Cả ba hàm bước nhảy đều bằng $1 \implies y(t) = 1 - 2(1) + 1 = 0$.

* **Đáp án đúng:** $y(t) = \begin{cases} 1 & \text{với } t \in [0, 1) \\ -1 & \text{với } t \in [1, 2) \\ 0 & \text{còn lại} \end{cases}$

### Câu 7

* **Đề bài:** Tìm đáp ứng của hệ thống TTBB có đáp ứng xung $h(t) = e^{-t}u(t)$ với tín hiệu vào $x(t) = u(t-1)$.

  * $(1 - e^{-t+1})u(t-1)$

  * $(1 - e^{-t})u(t-1)$

  * $e^{-t+1}u(t-1)$

  * $e^{-t}u(t-1)$

* **Lời giải & Giải thích:**

  * **Bước 1 (Tìm** $H(s)$ **và** $X(s)$**):**
    

    $$
    H(s) = \frac{1}{s + 1}, \qquad X(s) = \frac{e^{-s}}{s}
    $$

  * **Bước 2 (Tính** $Y(s)$ **và phân tích phân thức):**
    

    $$
    Y(s) = H(s)X(s) = e^{-s} \cdot \frac{1}{s(s+1)} = e^{-s} \left(\frac{1}{s} - \frac{1}{s+1}\right)
    $$

  * **Bước 3 (Biến đổi Laplace ngược):**
    Ta có $\frac{1}{s} - \frac{1}{s+1} \longleftrightarrow (1 - e^{-t})u(t)$.
    Nhân thêm $e^{-s}$ tương ứng với việc dịch thời gian sang phải $1$ đơn vị ($t \to t - 1$):
    

    $$
    y(t) = \left(1 - e^{-(t-1)}\right)u(t-1) = \left(1 - e^{-t+1}\right)u(t-1)
    $$

* **Đáp án đúng:** $(1 - e^{-t+1})u(t-1)$

### Câu 8

* **Đề bài:** Tìm đáp ứng của hệ thống TTBB được biểu diễn bởi đáp ứng xung $h(t) = \delta(t+1) - \delta(t) + 2\delta(t-2)$ với tín hiệu vào $x(t) = \cos\left(\frac{\pi}{2}t\right)$.

  * $y(t) = -\sin\left(\frac{\pi}{2}t\right) - 3\cos\left(\frac{\pi}{2}t\right)$

  * $y(t) = 2\sin\left(\frac{\pi}{2}t\right)$

  * $y(t) = -2\sin\left(\frac{\pi}{2}t\right)$

  * $y(t) = \sin\left(\frac{\pi}{2}t\right) + \cos\left(\frac{\pi}{2}t\right)$

* **Lời giải & Giải thích:**

  * **Bước 1 (Áp dụng tính chất dịch của xung Dirac):**
    

    $$
    y(t) = x(t+1) - x(t) + 2x(t-2)
    $$

  * **Bước 2 (Thay** $x(t) = \cos\left(\frac{\pi}{2}t\right)$ **và rút gọn lượng giác):**
    

    $$
    y(t) = \cos\left[\frac{\pi}{2}(t+1)\right] - \cos\left(\frac{\pi}{2}t\right) + 2\cos\left[\frac{\pi}{2}(t-2)\right]
    $$

    $$
    y(t) = \cos\left(\frac{\pi}{2}t + \frac{\pi}{2}\right) - \cos\left(\frac{\pi}{2}t\right) + 2\cos\left(\frac{\pi}{2}t - \pi\right)
    $$

    
    Áp dụng các công thức lượng giác:

    * $\cos\left(\alpha + \frac{\pi}{2}\right) = -\sin(\alpha) \implies \cos\left(\frac{\pi}{2}t + \frac{\pi}{2}\right) = -\sin\left(\frac{\pi}{2}t\right)$

    * $\cos(\alpha - \pi) = -\cos(\alpha) \implies \cos\left(\frac{\pi}{2}t - \pi\right) = -\cos\left(\frac{\pi}{2}t\right)$
      Thay vào $y(t)$:
      

      $$
      y(t) = -\sin\left(\frac{\pi}{2}t\right) - \cos\left(\frac{\pi}{2}t\right) + 2\left[-\cos\left(\frac{\pi}{2}t\right)\right] = -\sin\left(\frac{\pi}{2}t\right) - 3\cos\left(\frac{\pi}{2}t\right)
      $$

* **Đáp án đúng:** $y(t) = -\sin\left(\frac{\pi}{2}t\right) - 3\cos\left(\frac{\pi}{2}t\right)$

### Câu 9

* **Đề bài:** Tìm đáp ứng của hệ thống có đáp ứng tần số $H(\omega) = \frac{1}{1 + j\omega}$ với tín hiệu vào $x(t) = e^{-t} u(t-1)$.

  * $y(t) = (t-1)e^{-t}u(t-1)$

  * $y(t) = (t-1)e^{-t+1}u(t-1)$

  * $y(t) = te^{-t}u(t-1)$

  * $y(t) = te^{-t+1}u(t-1)$

* **Lời giải & Giải thích:**

  * *(Lưu ý: Câu hỏi này trùng lặp hoàn toàn với Câu 1 trong ngân hàng câu hỏi).*

  * $H(s) = \frac{1}{s+1}$, $X(s) = \frac{e^{-(s+1)}}{s+1} \implies Y(s) = e^{-1} \frac{e^{-s}}{(s+1)^2}$.

  * Biến đổi ngược thu được: $y(t) = (t-1)e^{-t}u(t-1)$.

* **Đáp án đúng:** $y(t) = (t-1)e^{-t}u(t-1)$