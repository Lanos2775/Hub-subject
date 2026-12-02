// 8 Đề luyện tự luận đầy đủ (cấu trúc 6 câu giống hệt Đề mẫu, độ khó tăng dần từ Đề 1 -> Đề 8)
const ES_=(q,subs,c)=>({t:'es',q,subs,c});
const SVG=(body)=>`<svg class="uml-svg" viewBox="0 0 700 230" xmlns="http://www.w3.org/2000/svg" font-family="JetBrains Mono, monospace" font-size="11.5" fill="#e2e1d8"><defs><marker id="i2" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M1,1 L11,6 L1,11 Z" fill="#1e2023" stroke="#e2b714" stroke-width="1.5"/></marker></defs>${body}</svg>`;

const EXTRA_EX = [
/* ==================== ĐỀ 1 ==================== */
{id:'n1',name:'Đề luyện số 1 (Cơ bản – OOP & Ngoại lệ)',qs:[
ES_('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Output của chương trình là gì?',sol:'<p><code>1 1 2</code></p>'},
{q:'<b>2.</b> Giải thích sự khác nhau giữa biến <code>n</code> và <code>total</code>.',sol:'<p><code>n</code> là biến instance (mỗi đối tượng có bản sao riêng trên Heap). <code>total</code> là biến <code>static</code> (thuộc lớp, lưu ở Method Area, dùng chung cho mọi đối tượng).</p>'},
{q:'<b>3.</b> Nếu đổi <code>static int total = 0;</code> thành <code>final int total = 0;</code> thì chuyện gì xảy ra?',sol:'<p><b>Lỗi biên dịch</b> tại dòng <code>total++</code> vì biến <code>final</code> chỉ được gán giá trị một lần.</p>'},
{q:'<b>4.</b> Có thể truy cập <code>n</code> bên trong một phương thức <code>static void reset()</code> không? Vì sao?',sol:'<p><b>Không</b>, vì phương thức <code>static</code> không có tham chiếu <code>this</code> nên không truy cập trực tiếp được thành viên non-static.</p>'},
{q:'<b>5.</b> Nếu tạo thêm <code>Counter c3 = c1;</code> thì giá trị <code>Counter.total</code> là bao nhiêu?',sol:'<p>Vẫn là <code>2</code>, vì phép gán tham chiếu không gọi constructor.</p>'}
],`class Counter {
  int n = 0;
  static int total = 0;
  Counter() {
    n++;
    total++;
  }
  public static void main(String[] args) {
    Counter c1 = new Counter();
    Counter c2 = new Counter();
    System.out.println(c1.n + " " + c2.n + " " + Counter.total);
  }
}`),
ES_('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>6.</b> Output của chương trình là gì?',sol:'<p><code>CF1</code></p>'},
{q:'<b>7.</b> Vì sao <code>finally</code> vẫn chạy dù <code>catch</code> đã có lệnh <code>return 1;</code>?',sol:'<p>Khối <code>finally</code> luôn được JVM thực thi trước khi phương thức thực sự trả về kết quả cho nơi gọi.</p>'},
{q:'<b>8.</b> Nếu trong <code>finally</code> có thêm lệnh <code>return 2;</code> thì output đổi thành gì?',sol:'<p><code>CF2</code> — lệnh <code>return</code> trong <code>finally</code> ghi đè giá trị trả về của <code>catch</code>.</p>'},
{q:'<b>9.</b> Nếu đổi <code>catch (Exception e)</code> lên trước <code>catch (ArithmeticException e)</code> thì sao?',sol:'<p><b>Lỗi biên dịch</b> (unreachable catch block) vì <code>ArithmeticException</code> là lớp con của <code>Exception</code>.</p>'},
{q:'<b>10.</b> Phép chia <code>1.0 / 0</code> có ném <code>ArithmeticException</code> không?',sol:'<p><b>Không</b>, chia số thực cho 0 theo chuẩn IEEE 754 trả về <code>Infinity</code>.</p>'}
],`public class TestExc {
  static int f() {
    try {
      int x = 10 / 0;
      return 0;
    } catch (ArithmeticException e) {
      System.out.print("C");
      return 1;
    } finally {
      System.out.print("F");
    }
  }
  public static void main(String[] args) {
    System.out.println(f());
  }
}`),
ES_('<b>Bài 1 – Đoạn code 3 (Tự luận).</b>',[
{q:'<b>11.</b> Chương trình có biên dịch được không? Nếu lỗi, chỉ rõ dòng lỗi.',sol:'<p><b>Không biên dịch được</b> tại dòng <code>a.fetch();</code> vì kiểu khai báo của <code>a</code> là <code>Animal</code> không có phương thức <code>fetch()</code>.</p>'},
{q:'<b>12.</b> Nếu bỏ dòng <code>a.fetch();</code> thì <code>a.sound()</code> in ra gì?',sol:'<p>In ra <code>Woof</code> nhờ đa hình runtime.</p>'},
{q:'<b>13.</b> Làm thế nào để gọi <code>fetch()</code> an toàn mà không bị <code>ClassCastException</code>?',sol:'<p>Kiểm tra trước bằng <code>instanceof</code>: <code>if (a instanceof Dog d) { d.fetch(); }</code>.</p>'},
{q:'<b>14.</b> Nếu <code>a = new Animal();</code> rồi ép kiểu <code>(Dog) a</code> thì lỗi xảy ra lúc biên dịch hay lúc chạy?',sol:'<p><b>Lúc chạy</b> (ném <code>ClassCastException</code>), vì <code>Animal</code> và <code>Dog</code> cùng cây kế thừa nên trình biên dịch vẫn cho qua.</p>'},
{q:'<b>15.</b> Ép kiểu <code>String s = (String) a;</code> lỗi lúc nào?',sol:'<p><b>Lúc biên dịch</b>, vì <code>String</code> và <code>Animal</code> không nằm trên cùng cây kế thừa.</p>'}
],`class Animal {
  String sound() { return "..."; }
}
class Dog extends Animal {
  @Override String sound() { return "Woof"; }
  void fetch() { System.out.println("Fetch"); }
}
public class Main {
  public static void main(String[] args) {
    Animal a = new Dog();
    System.out.println(a.sound());
    a.fetch();
  }
}`),
ES_('<b>Bài 2 (2.5đ).</b> Hệ thống đặt đồ ăn trực tuyến: khách hàng, nhà hàng, shipper. Món ăn gồm đồ ăn và đồ uống; một số món có thể tùy chỉnh thêm topping. Thanh toán bằng tiền mặt, thẻ, ví điện tử.',[
{q:'<b>1)</b> Xác định các lớp chính và quan hệ.',sol:'<p><code>User</code> (abstract) ← <code>Customer</code>, <code>Shipper</code>; <code>Restaurant</code>; <code>MenuItem</code> (abstract) ← <code>Food</code>, <code>Drink</code>; <code>Order</code> ◆— <code>OrderItem</code> *—1 <code>MenuItem</code>; <code>PaymentMethod</code>.</p>'},
{q:'<b>2)</b> Dùng abstract class và interface hợp lý.',sol:'<p><code>MenuItem</code> là abstract class; topping dùng Decorator <code>ToppingDecorator extends MenuItem</code>; thanh toán dùng <code>interface PaymentMethod { boolean pay(double amount); }</code>.</p>'},
{q:'<b>3)</b> Vẽ biểu đồ lớp mức khái quát.',sol:SVG(`<rect x="20" y="20" width="110" height="36" rx="6" fill="#2e3034" stroke="#e2b714"/><text x="75" y="42" text-anchor="middle">Customer</text><rect x="180" y="20" width="110" height="36" rx="6" fill="#2e3034" stroke="#45484e"/><text x="235" y="42" text-anchor="middle">Order</text><rect x="340" y="20" width="120" height="36" rx="6" fill="#2e3034" stroke="#e2b714"/><text x="400" y="42" text-anchor="middle">MenuItem</text><rect x="510" y="20" width="140" height="36" rx="6" fill="#2e3034" stroke="#7fc29b"/><text x="580" y="42" text-anchor="middle">PaymentMethod</text><rect x="340" y="110" width="120" height="36" rx="6" fill="#2e3034" stroke="#45484e"/><text x="400" y="132" text-anchor="middle">Food / Drink</text><path d="M130,38 L180,38 M290,38 L340,38" stroke="#8fa8d9"/><path d="M400,110 L400,56" stroke="#e2b714" marker-end="url(#i2)"/><path d="M235,56 L235,100 L580,100 L580,56" fill="none" stroke="#7fc29b" stroke-dasharray="4 3"/>`)},
{q:'<b>4)</b> Mở rộng thêm hình thức thanh toán và mã giảm giá thế nào để ít sửa mã cũ?',sol:'<p>Thêm lớp mới implements <code>PaymentMethod</code> (OCP); tách giảm giá thành <code>interface DiscountPolicy { double apply(double total); }</code> (DIP) để không sửa <code>Order</code>.</p>'}
]),
ES_('<b>Bài 3 (1đ).</b> <code>int shippingFee(double distanceKm, boolean isMember)</code>: distanceKm hợp lệ trong [0, 20]. Nếu distanceKm ≤ 3 thì phí 0 với thành viên, 10 với không; nếu &gt; 3 thì phí 15.',[
{q:'Sinh bộ test theo phân tích giá trị biên.',sol:'<table><tr><th>#</th><th>distanceKm</th><th>isMember</th><th>Kỳ vọng</th></tr><tr><td>1</td><td>-0.1</td><td>true</td><td>Không hợp lệ</td></tr><tr><td>2</td><td>0</td><td>true</td><td>0</td></tr><tr><td>3</td><td>0</td><td>false</td><td>10</td></tr><tr><td>4</td><td>3</td><td>true</td><td>0</td></tr><tr><td>5</td><td>3.1</td><td>true</td><td>15</td></tr><tr><td>6</td><td>20</td><td>false</td><td>15</td></tr><tr><td>7</td><td>20.1</td><td>true</td><td>Không hợp lệ</td></tr></table>'}
]),
ES_('<b>Bài 4 (1.5đ).</b> Cho lớp <code>ShapeCalc</code> có <code>double area(String type, double a, double b)</code> dùng if/else theo <code>type</code> ("RECT", "TRI", "CIRCLE").',[
{q:'<b>1)</b> Chỉ ra các vấn đề thiết kế / code smell.',sol:'<p>Vi phạm OCP (thêm hình phải sửa hàm), magic number <code>3.14</code>, tham số <code>b</code> vô nghĩa với hình tròn, primitive obsession (<code>type</code> là String).</p>'},
{q:'<b>2)</b> Đề xuất cải thiện bằng đa hình.',sol:'<p>Tách thành <code>abstract class Shape { abstract double area(); }</code> với <code>Rect</code>, <code>Triangle</code>, <code>Circle</code>. Mỗi lớp tự giữ đúng tham số cần thiết.</p>'}
])]},

/* ==================== ĐỀ 2 ==================== */
{id:'n2',name:'Đề luyện số 2 (Trung bình – Constructor & Thread)',qs:[
ES_('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Output của chương trình là gì?',sol:'<p><code>C.show(0)</code></p>'},
{q:'<b>2.</b> Tại sao <code>x</code> in ra <code>0</code> dù đã khai báo <code>int x = 10;</code> ở lớp <code>C</code>?',sol:'<p>Thứ tự khởi tạo: constructor lớp cha <code>P()</code> chạy <b>trước</b> khi các field của lớp con <code>C</code> được gán giá trị, nên lúc <code>show()</code> chạy thì <code>x</code> vẫn mang giá trị mặc định <code>0</code>.</p>'},
{q:'<b>3.</b> Nếu đổi <code>void show()</code> trong <code>P</code> thành <code>private void show()</code> thì output là gì?',sol:'<p><code>P</code> — phương thức <code>private</code> không bị override nên trong <code>P()</code> luôn gọi bản của <code>P</code>.</p>'},
{q:'<b>4.</b> Nếu thêm <code>final</code> vào <code>void show()</code> ở lớp <code>P</code> thì có biên dịch được không?',sol:'<p><b>Lỗi biên dịch</b> ở lớp <code>C</code> vì không được override phương thức <code>final</code>.</p>'},
{q:'<b>5.</b> Nguyên tắc thiết kế nào khuyên tránh gọi phương thức có thể bị override trong constructor?',sol:'<p>Tránh gọi overridable method trong constructor để không lộ trạng thái chưa khởi tạo của lớp con.</p>'}
],`class P {
  P() { show(); }
  void show() { System.out.println("P"); }
}
class C extends P {
  int x = 10;
  @Override void show() { System.out.println("C.show(" + x + ")"); }
  public static void main(String[] args) {
    new C();
  }
}`),
ES_('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>6.</b> Output của chương trình là gì?',sol:'<p><code>AF</code></p>'},
{q:'<b>7.</b> Truy cập <code>a[2]</code> ném ngoại lệ gì? Đó là checked hay unchecked?',sol:'<p>Ném <code>ArrayIndexOutOfBoundsException</code>; đây là <b>unchecked exception</b> (con của <code>RuntimeException</code>).</p>'},
{q:'<b>8.</b> Nếu không có khối <code>catch</code> phù hợp, khối <code>finally</code> có chạy không?',sol:'<p><b>Có</b>, <code>finally</code> luôn chạy trước khi ngoại lệ văng ra ngoài.</p>'},
{q:'<b>9.</b> Nếu trong <code>try</code> có <code>System.exit(0);</code> trước dòng <code>a[2] = 1;</code> thì <code>finally</code> có chạy không?',sol:'<p><b>Không</b>, <code>System.exit(0)</code> tắt ngay JVM.</p>'}
],`public class ArrTest {
  public static void main(String[] args) {
    try {
      int[] a = new int[2];
      a[2] = 1;
    } catch (ArrayIndexOutOfBoundsException e) {
      System.out.print("A");
    } finally {
      System.out.print("F");
    }
  }
}`),
ES_('<b>Bài 1 – Đoạn code 3 (Tự luận).</b>',[
{q:'<b>10.</b> Sự khác biệt giữa <code>t.run()</code> và <code>t.start()</code> là gì?',sol:'<p><code>t.run()</code> chạy như hàm thường trên thread hiện tại (<code>main</code>); <code>t.start()</code> cấp phát thread mới (<code>Thread-0</code>) rồi mới gọi <code>run()</code>.</p>'},
{q:'<b>11.</b> Gọi <code>t.start()</code> hai lần liên tiếp trên cùng một đối tượng <code>Thread</code> sẽ gây ra gì?',sol:'<p>Ném <code>IllegalThreadStateException</code> lúc chạy.</p>'},
{q:'<b>12.</b> Làm sao để thread <code>main</code> chờ <code>t</code> chạy xong mới in câu kết thúc?',sol:'<p>Gọi <code>t.join();</code>.</p>'},
{q:'<b>13.</b> <code>Thread.sleep(100)</code> có giải phóng lock (monitor) mà thread đang giữ không?',sol:'<p><b>Không</b>, <code>sleep()</code> giữ nguyên lock đang nắm giữ.</p>'}
],`public class ThreadDemo {
  public static void main(String[] args) throws Exception {
    Thread t = new Thread(() -> System.out.println(Thread.currentThread().getName()));
    t.run();
    t.start();
    t.join();
    System.out.println("End");
  }
}`),
ES_('<b>Bài 2 (2.5đ).</b> Hệ thống quản lý bãi đỗ xe thông minh: xe máy, ô tô, xe điện; có vé lượt và vé tháng; một số vị trí có trạm sạc.',[
{q:'<b>1)</b> Xác định các lớp chính và quan hệ.',sol:'<p><code>Vehicle</code> (abstract) ← <code>Motorbike</code>, <code>Car</code>, <code>ElectricCar</code>; <code>Ticket</code> (abstract) ← <code>HourlyTicket</code>, <code>MonthlyTicket</code>; <code>ParkingSpot</code>; <code>ParkingLot</code>.</p>'},
{q:'<b>2)</b> Dùng abstract class và interface hợp lý.',sol:'<p><code>Vehicle</code> là abstract class; <code>interface Chargeable { void charge(); }</code> chỉ cho xe điện; <code>interface FeePolicy</code> (Strategy) cho cách tính phí.</p>'},
{q:'<b>3)</b> Vẽ biểu đồ lớp mức khái quát.',sol:SVG(`<rect x="20" y="20" width="120" height="36" rx="6" fill="#2e3034" stroke="#e2b714"/><text x="80" y="42" text-anchor="middle">Vehicle</text><rect x="20" y="110" width="120" height="36" rx="6" fill="#2e3034" stroke="#45484e"/><text x="80" y="132" text-anchor="middle">ElectricCar</text><rect x="200" y="20" width="130" height="36" rx="6" fill="#2e3034" stroke="#7fc29b"/><text x="265" y="42" text-anchor="middle">Chargeable</text><rect x="380" y="20" width="130" height="36" rx="6" fill="#2e3034" stroke="#45484e"/><text x="445" y="42" text-anchor="middle">ParkingLot</text><path d="M80,110 L80,56" stroke="#e2b714" marker-end="url(#i2)"/><path d="M140,128 L265,128 L265,56" fill="none" stroke="#7fc29b" stroke-dasharray="4 3" marker-end="url(#i2)"/>`)},
{q:'<b>4)</b> Mở rộng thêm xe tải và chính sách miễn phí giờ đầu thế nào?',sol:'<p>Thêm <code>Truck extends Vehicle</code> và <code>FreeFirstHourPolicy implements FeePolicy</code> mà không sửa code cũ (OCP).</p>'}
]),
ES_('<b>Bài 3 (1đ).</b> <code>double discount(int points)</code>: points hợp lệ trong [0, 1000]. Dưới 100 giảm 0%; từ 100 đến 499 giảm 5%; từ 500 trở lên giảm 10%.',[
{q:'Sinh bộ test theo phân tích giá trị biên.',sol:'<table><tr><th>#</th><th>points</th><th>Kỳ vọng</th></tr><tr><td>1</td><td>-1</td><td>Không hợp lệ</td></tr><tr><td>2</td><td>0</td><td>0%</td></tr><tr><td>3</td><td>99</td><td>0%</td></tr><tr><td>4</td><td>100</td><td>5%</td></tr><tr><td>5</td><td>499</td><td>5%</td></tr><tr><td>6</td><td>500</td><td>10%</td></tr><tr><td>7</td><td>1000</td><td>10%</td></tr><tr><td>8</td><td>1001</td><td>Không hợp lệ</td></tr></table>'}
]),
ES_('<b>Bài 4 (1.5đ).</b> Lớp <code>NotificationService</code> dùng chuỗi <code>if/else</code> gửi qua "EMAIL", "SMS", "PUSH".',[
{q:'<b>1)</b> Chỉ ra code smell.',sol:'<p>Vi phạm OCP, SRP, phụ thuộc cứng vào từng kênh gửi, dùng magic string.</p>'},
{q:'<b>2)</b> Đề xuất refactor theo SOLID.',sol:'<p>Dùng <code>interface Notifier { void send(String msg); }</code> với <code>EmailNotifier</code>, <code>SmsNotifier</code>, <code>PushNotifier</code> và inject vào <code>NotificationService</code> (DIP).</p>'}
])]},

/* ==================== ĐỀ 3 ==================== */
{id:'n3',name:'Đề luyện số 3 (Trung bình – Try-with-resources & Race Condition)',qs:[
ES_('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Output của chương trình là gì?',sol:'<p><code>open -> close</code></p>'},
{q:'<b>2.</b> Cơ chế nào giúp <code>close()</code> tự động được gọi?',sol:'<p><code>try-with-resources</code> yêu cầu đối tượng cài đặt <code>AutoCloseable</code> và tự động gọi <code>close()</code> khi thoát khối <code>try</code>.</p>'},
{q:'<b>3.</b> Nếu có 2 tài nguyên <code>r1</code> rồi <code>r2</code> trong <code>try(R r1 = ...; R r2 = ...)</code>, thứ tự đóng là gì?',sol:'<p>Đóng theo thứ tự ngược lại: <code>r2.close()</code> trước, rồi mới tới <code>r1.close()</code>.</p>'},
{q:'<b>4.</b> Nếu cả khối <code>try</code> và <code>close()</code> đều ném ngoại lệ thì ngoại lệ nào bị giữ lại?',sol:'<p>Ngoại lệ trong khối <code>try</code> được ném ra chính, còn ngoại lệ từ <code>close()</code> được gắn vào danh sách suppressed exceptions.</p>'}
],`class R implements AutoCloseable {
  R() { System.out.print("open"); }
  @Override
  public void close() { System.out.print(" -> close"); }
}
public class Main {
  public static void main(String[] args) {
    try (R r = new R()) {}
  }
}`),
ES_('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>5.</b> Giá trị in ra có chắc chắn bằng 2000 không? Vì sao?',sol:'<p><b>Không</b>, vì <code>data[0]++</code> không phải thao tác nguyên tử (gồm đọc–cộng–ghi), dễ xảy ra <b>race condition</b>.</p>'},
{q:'<b>6.</b> Nếu thêm từ khóa <code>volatile</code> cho mảng <code>data</code> có hết lỗi không?',sol:'<p><b>Không</b>, <code>volatile</code> chỉ đảm bảo visibility chứ không đảm bảo tính nguyên tử cho phép tăng <code>++</code>.</p>'},
{q:'<b>7.</b> Nêu 2 cách sửa đúng để luôn in ra 2000.',sol:'<p>(1) Dùng khối <code>synchronized</code> bọc quanh <code>data[0]++</code>; (2) Dùng <code>AtomicInteger</code> với <code>incrementAndGet()</code>.</p>'},
{q:'<b>8.</b> Nếu bỏ <code>t1.join(); t2.join();</code> thì giá trị in ra có thể là bao nhiêu?',sol:'<p>Có thể nhỏ hơn rất nhiều (thậm chí bằng <code>0</code>) vì thread <code>main</code> in ra trước khi <code>t1, t2</code> chạy xong.</p>'}
],`public class Race {
  public static void main(String[] args) throws Exception {
    int[] data = {0};
    Runnable task = () -> {
      for (int i = 0; i < 1000; i++) data[0]++;
    };
    Thread t1 = new Thread(task), t2 = new Thread(task);
    t1.start(); t2.start();
    t1.join(); t2.join();
    System.out.println(data[0]);
  }
}`),
ES_('<b>Bài 1 – Đoạn code 3 (Tự luận).</b>',[
{q:'<b>9.</b> Output của chương trình là gì?',sol:'<p><code>15</code> (Java luôn truyền tham trị; thay đổi tham số <code>x</code> không ảnh hưởng <code>a</code>).</p>'},
{q:'<b>10.</b> Vì sao <code>arr[0]</code> lại thay đổi thành <code>99</code>?',sol:'<p>Tham số <code>b</code> nhận bản sao của tham chiếu trỏ tới cùng mảng trên Heap, nên sửa phần tử qua <code>b[0]</code> làm thay đổi mảng gốc.</p>'},
{q:'<b>11.</b> Nếu trong hàm viết <code>b = new int[]{1, 2};</code> thì <code>arr[0]</code> ở <code>main</code> có đổi không?',sol:'<p><b>Không</b>, gán lại biến tham số chỉ làm <code>b</code> trỏ sang mảng mới, không ảnh hưởng <code>arr</code>.</p>'}
],`public class PassByValue {
  static void change(int x, int[] b) {
    x = 100;
    b[0] = 99;
  }
  public static void main(String[] args) {
    int a = 15;
    int[] arr = {1, 2};
    change(a, arr);
    System.out.println(a + " " + arr[0]);
  }
}`),
ES_('<b>Bài 2 (2.5đ).</b> Hệ thống đặt vé xem phim: khách hàng, nhân viên; phim 2D, 3D, IMAX; ghế thường và ghế VIP; thanh toán đa kênh.',[
{q:'<b>1)</b> Xác định các lớp chính và quan hệ.',sol:'<p><code>Movie</code> (abstract) ← <code>Movie2D</code>, <code>Movie3D</code>; <code>Seat</code> (abstract) ← <code>StandardSeat</code>, <code>VipSeat</code>; <code>Showtime</code>; <code>Booking</code>.</p>'},
{q:'<b>2)</b> Dùng abstract class và interface hợp lý.',sol:'<p><code>Seat</code> abstract với <code>double getPrice()</code>; <code>interface PaymentGateway</code> cho thanh toán.</p>'},
{q:'<b>3)</b> Vẽ biểu đồ lớp mức khái quát.',sol:SVG(`<rect x="20" y="20" width="110" height="36" rx="6" fill="#2e3034" stroke="#45484e"/><text x="75" y="42" text-anchor="middle">Customer</text><rect x="180" y="20" width="110" height="36" rx="6" fill="#2e3034" stroke="#45484e"/><text x="235" y="42" text-anchor="middle">Booking</text><rect x="340" y="20" width="110" height="36" rx="6" fill="#2e3034" stroke="#e2b714"/><text x="395" y="42" text-anchor="middle">Seat</text><path d="M130,38 L180,38 M290,38 L340,38" stroke="#8fa8d9"/>`)},
{q:'<b>4)</b> Mở rộng thêm ghế đôi (CoupleSeat) thế nào?',sol:'<p>Tạo lớp <code>CoupleSeat extends Seat</code> và override <code>getPrice()</code>, không sửa <code>Booking</code> (OCP).</p>'}
]),
ES_('<b>Bài 3 (1đ).</b> <code>boolean canGraduate(int credits, double gpa)</code>: credits ∈ [0, 200], gpa ∈ [0.0, 4.0]; đạt khi credits ≥ 120 và gpa ≥ 2.0.',[
{q:'Sinh bộ test theo phân tích giá trị biên.',sol:'<p>Biên credits: −1, 0, 119, 120, 200, 201 (giữ gpa=3.0). Biên gpa: −0.1, 0.0, 1.99, 2.0, 4.0, 4.1 (giữ credits=130).</p>'}
]),
ES_('<b>Bài 4 (1.5đ).</b> Lớp <code>PaymentProcessor</code> xử lý trực tiếp logic tính phí cho từng loại thẻ bằng <code>switch</code>.',[
{q:'<b>1)</b> Nêu vấn đề thiết kế.',sol:'<p>Vi phạm OCP/SRP, khó thêm loại thẻ mới.</p>'},
{q:'<b>2)</b> Đề xuất cải thiện.',sol:'<p>Tách thành <code>interface FeeStrategy { double fee(double amount); }</code> cho từng loại thẻ để dễ mở rộng mà không sửa <code>PaymentProcessor</code>.</p>'}
])]},

/* ==================== ĐỀ 4 ==================== */
{id:'n4',name:'Đề luyện số 4 (Khá – String Pool, Generics & Decorator)',qs:[
ES_('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Output của 3 dòng <code>println</code> là gì?',sol:'<p><code>true</code><br><code>false</code><br><code>true</code></p>'},
{q:'<b>2.</b> Giải thích sự khác nhau giữa <code>==</code> và <code>equals()</code> với <code>String</code>.',sol:'<p><code>==</code> so sánh địa chỉ tham chiếu; <code>equals()</code> so sánh nội dung chuỗi. <code>"abc"</code> nằm trong String Pool nên dùng chung tham chiếu, còn <code>new String("abc")</code> tạo đối tượng mới trên Heap.</p>'},
{q:'<b>3.</b> Nếu gọi <code>c.intern() == a</code> thì kết quả là gì?',sol:'<p><code>true</code>, vì <code>intern()</code> trả về tham chiếu của chuỗi tương ứng trong String Pool.</p>'},
{q:'<b>4.</b> Tại sao <code>String</code> trong Java được thiết kế là bất biến (immutable)?',sol:'<p>Để an toàn cho String Pool, thread-safe, bảo mật (URL, password) và làm key trong <code>HashMap</code> (cache hashCode).</p>'}
],`public class StrTest {
  public static void main(String[] args) {
    String a = "abc";
    String b = "abc";
    String c = new String("abc");
    System.out.println(a == b);
    System.out.println(a == c);
    System.out.println(a.equals(c));
  }
}`),
ES_('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>5.</b> Dòng nào gây lỗi biên dịch? Vì sao?',sol:'<p>Dòng <code>List&lt;Object&gt; l2 = l1;</code> lỗi biên dịch vì Generics trong Java là <b>bất biến (invariant)</b>: <code>List&lt;String&gt;</code> không phải lớp con của <code>List&lt;Object&gt;</code>.</p>'},
{q:'<b>6.</b> Tại sao <code>l3.add("hi");</code> lại bị cấm?',sol:'<p>Với wildcard <code>? extends Object</code>, trình biên dịch không biết kiểu cụ thể bên trong nên cấm <code>add()</code> (trừ <code>null</code>) để bảo vệ an toàn kiểu.</p>'},
{q:'<b>7.</b> Nếu muốn vừa truyền được <code>List&lt;Integer&gt;</code> vừa thêm được <code>Integer</code> vào danh sách thì dùng wildcard nào?',sol:'<p>Dùng <code>List&lt;? super Integer&gt;</code> (lower bound).</p>'}
],`import java.util.*;
public class GenTest {
  public static void main(String[] args) {
    List<String> l1 = new ArrayList<>();
    List<Object> l2 = l1;
    List<? extends Object> l3 = l1;
    l3.add("hi");
  }
}`),
ES_('<b>Bài 1 – Đoạn code 3 (Tự luận).</b>',[
{q:'<b>8.</b> Output của chương trình là gì?',sol:'<p><code>1</code> (chỉ có 1 phần tử trong <code>HashSet</code> vì <code>equals</code> và <code>hashCode</code> đã được override đúng).</p>'},
{q:'<b>9.</b> Nếu bỏ <code>hashCode()</code> và chỉ giữ <code>equals()</code> thì <code>set.size()</code> là bao nhiêu?',sol:'<p><code>2</code>, vì hai đối tượng có <code>hashCode</code> mặc định khác nhau nên rơi vào 2 bucket khác nhau.</p>'}
],`import java.util.*;
class Point {
  int x, y;
  Point(int x, int y) { this.x = x; this.y = y; }
  @Override public boolean equals(Object o) {
    if (!(o instanceof Point p)) return false;
    return x == p.x && y == p.y;
  }
  @Override public int hashCode() { return Objects.hash(x, y); }
}
public class SetTest {
  public static void main(String[] args) {
    Set<Point> set = new HashSet<>();
    set.add(new Point(1, 2));
    set.add(new Point(1, 2));
    System.out.println(set.size());
  }
}`),
ES_('<b>Bài 2 (2.5đ).</b> Hệ thống quán cà phê: đồ uống cơ bản (Cà phê, Trà) và các topping (Sữa, Trân châu, Kem) có thể kết hợp nhiều lớp.',[
{q:'<b>1)</b> Xác định các lớp chính và quan hệ.',sol:'<p><code>Drink</code> (abstract) ← <code>Coffee</code>, <code>Tea</code>, <code>ToppingDecorator</code>; <code>ToppingDecorator</code> chứa tham chiếu tới <code>Drink</code> (has-a).</p>'},
{q:'<b>2)</b> Áp dụng mẫu thiết kế nào để tính tiền linh hoạt mà không bùng nổ số lượng lớp?',sol:'<p>Dùng <b>Decorator Pattern</b>: mỗi topping bọc lấy một <code>Drink</code> và cộng thêm giá của mình vào <code>cost()</code>.</p>'},
{q:'<b>3)</b> Vẽ biểu đồ lớp mức khái quát.',sol:SVG(`<rect x="200" y="20" width="130" height="36" rx="6" fill="#2e3034" stroke="#e2b714"/><text x="265" y="42" text-anchor="middle">Drink</text><rect x="80" y="110" width="130" height="36" rx="6" fill="#2e3034" stroke="#45484e"/><text x="145" y="132" text-anchor="middle">Coffee</text><rect x="320" y="110" width="150" height="36" rx="6" fill="#2e3034" stroke="#7fc29b"/><text x="395" y="132" text-anchor="middle">ToppingDecorator</text><path d="M145,110 L145,80 L265,80 L265,56" fill="none" stroke="#e2b714" marker-end="url(#i2)"/><path d="M395,110 L395,80 L265,80" fill="none" stroke="#e2b714"/>`)},
{q:'<b>4)</b> Khi thêm topping mới (ví dụ Phô mai), code cũ có phải sửa không?',sol:'<p><b>Không</b>, chỉ cần tạo lớp <code>Cheese extends ToppingDecorator</code> (tuân thủ OCP).</p>'}
]),
ES_('<b>Bài 3 (1đ).</b> <code>boolean isValidAge(int age)</code>: hợp lệ trong [18, 65].',[
{q:'Sinh bộ test theo phân tích giá trị biên.',sol:'<p>17 (false), 18 (true), 19 (true), 64 (true), 65 (true), 66 (false).</p>'}
]),
ES_('<b>Bài 4 (1.5đ).</b> Lớp <code>ReportGenerator</code> vừa truy vấn DB, vừa tính toán số liệu, vừa xuất file PDF.',[
{q:'<b>1)</b> Chỉ ra vi phạm SOLID.',sol:'<p>Vi phạm <b>SRP</b> (ôm 3 trách nhiệm) và <b>DIP</b> (phụ thuộc cứng vào PDF).</p>'},
{q:'<b>2)</b> Đề xuất cách tách lớp.',sol:'<p>Tách thành <code>ReportRepository</code>, <code>ReportCalculator</code>, và <code>interface ReportExporter</code> (<code>PdfExporter</code>, <code>CsvExporter</code>).</p>'}
])]},

/* ==================== ĐỀ 5 ==================== */
{id:'n5',name:'Đề luyện số 5 (Khá – Serialization & Singleton)',qs:[
ES_('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Khi tuần tự hóa (serialize) đối tượng <code>Account</code> rồi đọc lại, giá trị <code>pin</code> là bao nhiêu?',sol:'<p><code>null</code> (giá trị mặc định), vì trường <code>transient</code> không được ghi vào luồng byte.</p>'},
{q:'<b>2.</b> Vai trò của <code>serialVersionUID</code> là gì?',sol:'<p>Định danh phiên bản của lớp khi serialize/deserialize, tránh lỗi <code>InvalidClassException</code> nếu lớp thay đổi nhẹ.</p>'},
{q:'<b>3.</b> Trường <code>static</code> có được serialize cùng đối tượng không?',sol:'<p><b>Không</b>, vì <code>static</code> thuộc về lớp chứ không thuộc trạng thái của từng đối tượng.</p>'}
],`import java.io.Serializable;
class Account implements Serializable {
  private static final long serialVersionUID = 1L;
  String user;
  transient String pin;
  Account(String u, String p) { this.user = u; this.pin = p; }
}`),
ES_('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>4.</b> Đoạn code Singleton này có an toàn trong môi trường đa luồng không? Vì sao?',sol:'<p><b>Không</b>, hai thread có thể cùng kiểm tra <code>inst == null</code> và tạo ra 2 thể hiện khác nhau.</p>'},
{q:'<b>5.</b> Nêu 2 cách sửa để thread-safe.',sol:'<p>(1) Dùng <code>synchronized</code> hoặc Double-Checked Locking với <code>volatile</code>; (2) Dùng Bill Pugh Singleton (static inner class) hoặc <code>enum</code>.</p>'}
],`class Config {
  private static Config inst;
  private Config() {}
  public static Config get() {
    if (inst == null) {
      inst = new Config();
    }
    return inst;
  }
}`),
ES_('<b>Bài 1 – Đoạn code 3 (Tự luận).</b>',[
{q:'<b>6.</b> Output của chương trình là gì?',sol:'<p><code>A B</code></p>'},
{q:'<b>7.</b> Nếu bỏ <code>super(name)</code> trong <code>Student</code> thì chuyện gì xảy ra?',sol:'<p><b>Lỗi biên dịch</b> vì <code>Person</code> không có constructor không tham số.</p>'}
],`class Person {
  String name;
  Person(String name) { this.name = name; }
}
class Student extends Person {
  String id;
  Student(String name, String id) {
    super(name);
    this.id = id;
  }
  public static void main(String[] args) {
    Student s = new Student("A", "B");
    System.out.println(s.name + " " + s.id);
  }
}`),
ES_('<b>Bài 2 (2.5đ).</b> Hệ thống quản lý nhân sự: nhân viên chính thức, thực tập sinh, quản lý; tính lương theo chính sách khác nhau.',[
{q:'<b>1)</b> Xác định các lớp chính và quan hệ.',sol:'<p><code>Employee</code> (abstract) ← <code>FullTime</code>, <code>Intern</code>, <code>Manager</code>; <code>Department</code>.</p>'},
{q:'<b>2)</b> Dùng abstract class và interface hợp lý.',sol:'<p><code>Employee</code> abstract với <code>abstract double calcSalary()</code>; <code>interface BonusEligible</code> cho nhân viên có thưởng.</p>'},
{q:'<b>3)</b> Vẽ biểu đồ lớp mức khái quát.',sol:SVG(`<rect x="200" y="20" width="140" height="36" rx="6" fill="#2e3034" stroke="#e2b714"/><text x="270" y="42" text-anchor="middle">Employee</text><rect x="60" y="110" width="120" height="36" rx="6" fill="#2e3034" stroke="#45484e"/><text x="120" y="132" text-anchor="middle">FullTime</text><rect x="210" y="110" width="120" height="36" rx="6" fill="#2e3034" stroke="#45484e"/><text x="270" y="132" text-anchor="middle">Intern</text><rect x="360" y="110" width="120" height="36" rx="6" fill="#2e3034" stroke="#45484e"/><text x="420" y="132" text-anchor="middle">Manager</text><path d="M120,110 L120,80 L270,80 L270,56" fill="none" stroke="#e2b714" marker-end="url(#i2)"/><path d="M270,110 L270,56 M420,110 L420,80 L270,80" fill="none" stroke="#e2b714"/>`)},
{q:'<b>4)</b> Mở rộng thêm nhân viên thời vụ (PartTime) thế nào?',sol:'<p>Tạo <code>PartTime extends Employee</code> và cài đặt <code>calcSalary()</code>, không sửa code cũ (OCP).</p>'}
]),
ES_('<b>Bài 3 (1đ).</b> <code>int ticketPrice(int age)</code>: dưới 6 tuổi miễn phí (0); 6–17 tuổi giá 50; 18–59 tuổi giá 100; từ 60 trở lên giá 60; âm là không hợp lệ.',[
{q:'Sinh bộ test giá trị biên.',sol:'<p>-1 (lỗi), 0, 5, 6, 17, 18, 59, 60.</p>'}
]),
ES_('<b>Bài 4 (1.5đ).</b> Lớp <code>OrderService</code> khởi tạo trực tiếp <code>new MySqlDatabase()</code> bên trong constructor.',[
{q:'<b>1)</b> Chỉ ra vấn đề thiết kế.',sol:'<p>Vi phạm DIP (tight coupling), khó viết unit test.</p>'},
{q:'<b>2)</b> Đề xuất cách cải thiện.',sol:'<p>Truyền <code>Database</code> qua constructor (Dependency Injection) dưới dạng <code>interface</code>.</p>'}
])]},

/* ==================== ĐỀ 6 ==================== */
{id:'n6',name:'Đề luyện số 6 (Nâng cao – LSP, Adapter & Deadlock)',qs:[
ES_('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Output của <code>test(new Square())</code> là gì?',sol:'<p><code>16</code> (thay vì <code>20</code> như kỳ vọng của <code>Rectangle</code>).</p>'},
{q:'<b>2.</b> Vì sao <code>Square extends Rectangle</code> lại vi phạm nguyên tắc Liskov Substitution (LSP)?',sol:'<p>Lớp con <code>Square</code> làm thay đổi bất biến của lớp cha (khi gọi <code>setH</code> lại làm thay đổi cả <code>w</code>), khiến hàm <code>test(Rectangle)</code> hoạt động sai.</p>'}
],`class Rectangle {
  int w, h;
  void setW(int w) { this.w = w; }
  void setH(int h) { this.h = h; }
  int area() { return w * h; }
}
class Square extends Rectangle {
  @Override void setW(int w) { this.w = this.h = w; }
  @Override void setH(int h) { this.w = this.h = h; }
}
static void test(Rectangle r) {
  r.setW(5);
  r.setH(4);
  System.out.println(r.area());
}`),
ES_('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>3.</b> Tình huống gì có thể xảy ra khi hai thread chạy song song?',sol:'<p><b>Deadlock</b>: Thread 1 giữ <code>lockA</code> chờ <code>lockB</code>, Thread 2 giữ <code>lockB</code> chờ <code>lockA</code>.</p>'},
{q:'<b>4.</b> Cách khắc phục đơn giản nhất?',sol:'<p>Luôn khóa tài nguyên theo cùng một thứ tự cố định (cả hai thread đều khóa <code>lockA</code> trước rồi mới tới <code>lockB</code>).</p>'}
],`final Object lockA = new Object(), lockB = new Object();
Thread t1 = new Thread(() -> {
  synchronized (lockA) {
    synchronized (lockB) { System.out.println("T1"); }
  }
});
Thread t2 = new Thread(() -> {
  synchronized (lockB) {
    synchronized (lockA) { System.out.println("T2"); }
  }
});`),
ES_('<b>Bài 1 – Đoạn code 3 (Tự luận).</b>',[
{q:'<b>5.</b> Output của chương trình là gì?',sol:'<p><code>2</code></p>'},
{q:'<b>6.</b> Tại sao <code>Collections.sort(list)</code> lại hoạt động được trên <code>List&lt;Item&gt;</code>?',sol:'<p>Vì <code>Item</code> cài đặt <code>Comparable&lt;Item&gt;</code> và override <code>compareTo()</code>.</p>'}
],`import java.util.*;
class Item implements Comparable<Item> {
  int val;
  Item(int v) { this.val = v; }
  @Override public int compareTo(Item o) { return Integer.compare(this.val, o.val); }
}
public class SortTest {
  public static void main(String[] args) {
    List<Item> list = Arrays.asList(new Item(5), new Item(2));
    Collections.sort(list);
    System.out.println(list.get(0).val);
  }
}`),
ES_('<b>Bài 2 (2.5đ).</b> Tích hợp cổng thanh toán cũ (chỉ có hàm <code>payInVnd(int)</code>) vào hệ thống mới dùng <code>interface Payment { void pay(double usd); }</code>.',[
{q:'<b>1)</b> Áp dụng mẫu thiết kế nào?',sol:'<p>Dùng <b>Adapter Pattern</b>.</p>'},
{q:'<b>2)</b> Viết mã giả/Java ngắn cho lớp Adapter.',sol:'<p><code>class OldPaymentAdapter implements Payment { private OldGateway old; public void pay(double usd) { old.payInVnd((int)(usd * 25000)); } }</code></p>'}
]),
ES_('<b>Bài 3 (1đ).</b> <code>boolean checkPassword(String pw)</code>: độ dài hợp lệ từ 8 đến 20 ký tự.',[
{q:'Sinh bộ test giá trị biên cho độ dài chuỗi.',sol:'<p>Độ dài: 7 (false), 8 (true), 9 (true), 19 (true), 20 (true), 21 (false), null/rỗng (false).</p>'}
]),
ES_('<b>Bài 4 (1.5đ).</b> Interface <code>Worker</code> có 3 hàm: <code>work()</code>, <code>eat()</code>, <code>sleep()</code>; lớp <code>Robot</code> cài đặt <code>Worker</code> nhưng không ăn/ngủ.',[
{q:'<b>1)</b> Vi phạm nguyên tắc nào?',sol:'<p>Vi phạm <b>ISP</b> (Interface Segregation Principle).</p>'},
{q:'<b>2)</b> Cách sửa?',sol:'<p>Tách thành các interface nhỏ: <code>Workable</code>, <code>Eatable</code>, <code>Sleepable</code>.</p>'}
])]},

/* ==================== ĐỀ 7 ==================== */
{id:'n7',name:'Đề luyện số 7 (Nâng cao – ExecutorService & Composite)',qs:[
ES_('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Điều gì xảy ra khi gọi <code>f.get()</code>?',sol:'<p>Ném <code>ExecutionException</code> bọc lấy <code>IOException</code> bên trong.</p>'},
{q:'<b>2.</b> Khác biệt giữa <code>shutdown()</code> và <code>shutdownNow()</code>?',sol:'<p><code>shutdown()</code> ngừng nhận task mới nhưng chờ các task đã nộp chạy xong; <code>shutdownNow()</code> gửi tín hiệu ngắt tới các task đang chạy.</p>'}
],`import java.util.concurrent.*;
import java.io.IOException;
public class ExecErr {
  public static void main(String[] args) throws Exception {
    ExecutorService pool = Executors.newFixedThreadPool(2);
    Future<Integer> f = pool.submit(() -> { throw new IOException("err"); });
    System.out.println(f.get());
    pool.shutdown();
  }
}`),
ES_('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>3.</b> Output của chương trình là gì?',sol:'<p><code>10 20</code></p>'},
{q:'<b>4.</b> Nếu đổi <code>Box&lt;Integer&gt;</code> thành <code>Box&lt;int&gt;</code> có biên dịch được không?',sol:'<p><b>Không</b>, Generics không chấp nhận kiểu nguyên thủy (primitive type).</p>'}
],`class Box<T> {
  T val;
  Box(T val) { this.val = val; }
  T get() { return val; }
}
public class BoxTest {
  public static void main(String[] args) {
    Box<Integer> b1 = new Box<>(10);
    Box<String> b2 = new Box<>("20");
    System.out.println(b1.get() + " " + b2.get());
  }
}`),
ES_('<b>Bài 2 (2.5đ).</b> Hệ thống quản lý thư mục và tập tin (tính tổng dung lượng thư mục lồng nhau).',[
{q:'<b>1)</b> Áp dụng mẫu thiết kế nào?',sol:'<p>Dùng <b>Composite Pattern</b>: <code>interface FileNode { int getSize(); }</code>, <code>FileLeaf</code> và <code>FolderComposite</code> chứa <code>List&lt;FileNode&gt;</code>.</p>'},
{q:'<b>2)</b> Vì sao thiết kế này giúp client xử lý file và folder đồng nhất?',sol:'<p>Cả <code>FileLeaf</code> và <code>FolderComposite</code> đều cài đặt cùng interface <code>FileNode</code>.</p>'}
]),
ES_('<b>Bài 3 (1đ).</b> <code>double calcTax(double income)</code>: income &lt; 0 không hợp lệ; [0, 10] thuế 0%; (10, 50] thuế 10%; &gt; 50 thuế 20%.',[
{q:'Sinh bộ test giá trị biên.',sol:'<p>-0.1 (lỗi), 0, 10, 10.1, 50, 50.1.</p>'}
]),
ES_('<b>Bài 4 (1.5đ).</b> Đoạn mã lặp lại logic mở kết nối, ghi log, đóng kết nối ở 5 lớp khác nhau.',[
{q:'<b>1)</b> Nêu code smell.',sol:'<p>Code duplication (lặp mã).</p>'},
{q:'<b>2)</b> Cách xử lý?',sol:'<p>Tách phần dùng chung thành lớp cha (Template Method) hoặc helper class dùng <code>try-with-resources</code>.</p>'}
])]},

/* ==================== ĐỀ 8 ==================== */
{id:'n8',name:'Đề luyện số 8 (Tổng hợp khó – Deep Copy, PECS & Abstract Factory)',qs:[
ES_('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Output của <code>System.out.println(p1.addr.city);</code> là gì?',sol:'<p><code>HCM</code> (vì <code>super.clone()</code> chỉ thực hiện Shallow Copy nên <code>p1.addr</code> và <code>p2.addr</code> trỏ cùng một đối tượng <code>Address</code>).</p>'},
{q:'<b>2.</b> Làm thế nào để sửa thành Deep Copy?',sol:'<p>Trong <code>clone()</code> của <code>Person</code>, tạo mới <code>Address</code>: <code>p.addr = new Address(this.addr.city);</code>.</p>'}
],`class Address {
  String city;
  Address(String c) { this.city = c; }
}
class Person implements Cloneable {
  Address addr;
  Person(Address a) { this.addr = a; }
  @Override protected Object clone() throws CloneNotSupportedException {
    return super.clone();
  }
  public static void main(String[] args) throws Exception {
    Person p1 = new Person(new Address("HN"));
    Person p2 = (Person) p1.clone();
    p2.addr.city = "HCM";
    System.out.println(p1.addr.city);
  }
}`),
ES_('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>3.</b> Giải thích nguyên tắc PECS (Producer Extends, Consumer Super) trong phương thức <code>copy</code>.',sol:'<p><code>src</code> chỉ dùng để đọc ra (Producer) nên dùng <code>? extends T</code>; <code>dest</code> chỉ dùng để ghi vào (Consumer) nên dùng <code>? super T</code>.</p>'}
],`import java.util.*;
public class PecsDemo {
  public static <T> void copy(List<? super T> dest, List<? extends T> src) {
    for (T item : src) dest.add(item);
  }
}`),
ES_('<b>Bài 2 (2.5đ).</b> Hệ thống UI đa nền tảng (Windows, macOS) cần tạo đồng bộ bộ nút bấm (Button) và hộp kiểm (Checkbox) theo đúng theme hệ điều hành.',[
{q:'<b>1)</b> Áp dụng mẫu thiết kế nào để tạo họ đối tượng liên quan?',sol:'<p>Dùng <b>Abstract Factory</b>: <code>interface UiFactory { Button createButton(); Checkbox createCheckbox(); }</code> với <code>WinFactory</code> và <code>MacFactory</code>.</p>'},
{q:'<b>2)</b> Khi thêm hệ điều hành Linux, code cũ có phải sửa không?',sol:'<p><b>Không</b>, chỉ cần thêm <code>LinuxFactory</code>, <code>LinuxButton</code>, <code>LinuxCheckbox</code> (OCP).</p>'}
]),
ES_('<b>Bài 3 (1đ).</b> <code>boolean bookRoom(int nights, int guests)</code>: nights ∈ [1, 30], guests ∈ [1, 4].',[
{q:'Sinh bộ test giá trị biên.',sol:'<p>nights: 0, 1, 2, 29, 30, 31 (giữ guests=2). guests: 0, 1, 2, 3, 4, 5 (giữ nights=2).</p>'}
]),
ES_('<b>Bài 4 (1.5đ).</b> Lớp <code>GodManager</code> dài 800 dòng xử lý toàn bộ nghiệp vụ từ đăng nhập, giỏ hàng, thanh toán đến gửi email.',[
{q:'<b>1)</b> Chỉ ra code smell.',sol:'<p>God Class / Blob (vi phạm SRP, khó bảo trì, khó test).</p>'},
{q:'<b>2)</b> Lộ trình refactor?',sol:'<p>Tách nhỏ thành các service chuyên biệt (<code>AuthService</code>, <code>CartService</code>, <code>PaymentService</code>, <code>MailService</code>) giao tiếp qua interface (DIP).</p>'}
])]}
];
