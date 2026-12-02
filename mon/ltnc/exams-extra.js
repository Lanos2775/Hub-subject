// 8 Đề luyện tự luận đầy đủ (cấu trúc 6 câu giống hệt Đề mẫu, độ khó tăng dần từ Đề 1 -> Đề 8)
const ES_=(q,subs,c)=>({t:'es',q,subs,c});
const SVG=(body)=>`<svg class="uml-svg" viewBox="0 0 700 230" xmlns="http://www.w3.org/2000/svg" font-family="JetBrains Mono, monospace" font-size="11.5" fill="#e2e1d8"><defs><marker id="i2" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M1,1 L11,6 L1,11 Z" fill="#1e2023" stroke="#e2b714" stroke-width="1.5"/></marker></defs>${body}</svg>`;

const EXTRA_EX = [
/* ==================== ĐỀ CUỐI KỲ 25-26 ==================== */
{id:'dck',name:'Đề cuối kỳ 25-26 (DCK25-26)',qs:[
ES_('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Trong <code>System.out.println(account.summary());</code>, phương thức <code>type()</code> nào được gọi bên trong <code>summary()</code>?',sol:'<p><code>SavingAccount.type()</code> được gọi vì đối tượng thực tế của <code>account</code> là <code>SavingAccount</code> (đa hình runtime).</p>'},
{q:'<b>2.</b> Kết quả của <code>account.rules()</code> và <code>((SavingAccount) account).rules()</code> lần lượt là gì?',sol:'<p><code>base</code> rồi <code>saving</code> — vì <code>rules()</code> là phương thức <code>static</code> nên gọi theo kiểu khai báo (method hiding).</p>'},
{q:'<b>3.</b> Nhận định đúng về thuộc tính <code>id</code> trong lớp <code>Account</code> là gì?',sol:'<p>Chỉ có thể gán giá trị cho <code>id</code> một lần trong constructor của <code>Account</code> vì <code>id</code> là <code>private final</code>.</p>'},
{q:'<b>4.</b> Điều gì xảy ra nếu trong <code>SavingAccount</code> thêm phương thức <code>String summary()</code>?',sol:'<p><b>Lỗi biên dịch</b> vì <code>summary()</code> ở lớp cha được khai báo <code>final</code> nên không thể override.</p>'}
],`abstract class Account {
  private final String id;
  Account(String id) { this.id = id; }
  final String summary() { return id + ":" + type(); }
  abstract String type();
  static String rules() { return "base"; }
}
class SavingAccount extends Account {
  SavingAccount(String id) { super(id); }
  @Override String type() { return "saving"; }
  static String rules() { return "saving"; }
}`),
ES_('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>5.</b> Output của chương trình khi dùng <code>Box&lt;Integer&gt;</code> là gì?',sol:'<p><code>10</code> — Generics đảm bảo an toàn kiểu lúc biên dịch và tự động unboxing.</p>'},
{q:'<b>6.</b> Nếu viết <code>Box&lt;int&gt; b = new Box&lt;&gt;(10);</code> thì chuyện gì xảy ra?',sol:'<p><b>Lỗi biên dịch</b> vì Generics trong Java không hỗ trợ kiểu nguyên thủy (primitive type).</p>'}
],`class Box<T> {
  private T value;
  Box(T value) { this.value = value; }
  T get() { return value; }
}`),
ES_('<b>Bài 1 – Đoạn code 3 (Tự luận).</b>',[
{q:'<b>7.</b> Vì sao cần đồng bộ hóa (<code>synchronized</code>) khi nhiều thread cùng cập nhật biến dùng chung?',sol:'<p>Để tránh <b>race condition</b>, đảm bảo tại một thời điểm chỉ có một thread thực hiện thao tác đọc–sửa–ghi trên tài nguyên dùng chung.</p>'}
],`class Counter {
  private int count = 0;
  public synchronized void inc() { count++; }
  public int get() { return count; }
}`),
ES_('<b>Bài 2 (2.5đ).</b> Thiết kế hệ thống quản lý ngân hàng / tài khoản theo hướng đối tượng.',[
{q:'<b>1)</b> Xác định các lớp chính, abstract class/interface và quan hệ.',sol:'<p><code>Account</code> (abstract) ← <code>SavingAccount</code>, <code>CheckingAccount</code>; <code>Customer</code>; <code>Transaction</code>; <code>interface InterestBearing</code>.</p>'},
{q:'<b>2)</b> Mở rộng thêm loại tài khoản mới thế nào để hạn chế sửa mã cũ?',sol:'<p>Kế thừa từ <code>Account</code> và cài đặt interface phù hợp (tuân thủ OCP/DIP).</p>'}
]),
ES_('<b>Bài 3 (1.0đ).</b> Kiểm thử hộp đen (phân lớp tương đương / giá trị biên) cho hàm nghiệp vụ.',[
{q:'Xác định các lớp tương đương và ca kiểm thử đại diện.',sol:'<p>Chia miền đầu vào thành các lớp hợp lệ và không hợp lệ, chọn giá trị đại diện và giá trị tại biên cho từng lớp.</p>'}
]),
ES_('<b>Bài 4 (1.5đ).</b> Tối ưu thiết kế &amp; Mẫu thiết kế (Design Pattern).',[
{q:'Chỉ ra vấn đề thiết kế (vi phạm OCP/SRP) và đề xuất cải thiện bằng mẫu thiết kế phù hợp.',sol:'<p>Thay thế chuỗi <code>if/else</code> bằng đa hình (Strategy Pattern) hoặc Factory Method để dễ mở rộng.</p>'}
])]},

/* ==================== ĐỀ TỰ TẠO 1 ==================== */
{id:'tt1',name:'Đề tự tạo 1 (Lập trình nâng cao)',qs:[
ES_('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Chương trình in ra gì?',sol:'<p><code>L1/lab/1 → standard → priority</code></p>'},
{q:'<b>2.</b> Khi <code>alias.label()</code> gọi <code>area()</code>, phương thức nào chạy?',sol:'<p><code>LabPass.area()</code>, theo lớp thực tế của đối tượng (đa hình runtime).</p>'},
{q:'<b>3.</b> Sau <code>checkIn(card)</code>, biểu thức <code>card == alias</code> có giá trị nào? Vì sao?',sol:'<p><code>true</code>, vì Java truyền tham trị (tham số trong <code>checkIn</code> chỉ là bản sao tham chiếu, không làm đổi biến <code>card</code> ở <code>main</code>).</p>'},
{q:'<b>4.</b> Nếu thêm <code>GuestPass g = (GuestPass) card;</code> sau <code>checkIn(card)</code> thì điều gì xảy ra?',sol:'<p>Biên dịch được, nhưng ném <code>ClassCastException</code> lúc chạy vì đối tượng thật là <code>LabPass</code>.</p>'},
{q:'<b>5.</b> Vì sao <code>route(card)</code> và <code>route((LabPass) alias)</code> chọn hai phương thức khác nhau?',sol:'<p>Nạp chồng (overloading) được giải quyết lúc <b>biên dịch</b> dựa theo kiểu biểu thức đối số.</p>'}
],`abstract class Pass {
  private final String id;
  Pass(String id) { this.id = id; }
  final String label() { return id + "/" + area(); }
  abstract String area();
}
class LabPass extends Pass {
  LabPass(String id) { super(id); }
  @Override String area() { return "lab/1"; }
}
class GuestPass extends Pass {
  GuestPass(String id) { super(id); }
  @Override String area() { return "guest/1"; }
}`),
ES_('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>6.</b> Giải thích ý nghĩa của <code>try-with-resources</code> và thứ tự đóng tài nguyên.',sol:'<p>Tự động gọi <code>close()</code> khi thoát khối <code>try</code> theo thứ tự ngược lại với thứ tự khai báo.</p>'}
],`try (BufferedReader br = new BufferedReader(new FileReader("a.txt"))) {
  System.out.println(br.readLine());
}`),
ES_('<b>Bài 1 – Đoạn code 3 (Tự luận).</b>',[
{q:'<b>7.</b> Phân biệt <code>Callable</code> và <code>Runnable</code> khi nộp vào <code>ExecutorService</code>.',sol:'<p><code>Callable</code> trả về giá trị qua <code>Future</code> và được ném checked exception; <code>Runnable</code> thì không.</p>'}
],`ExecutorService pool = Executors.newFixedThreadPool(2);
Future<String> f = pool.submit(() -> "OK");
System.out.println(f.get());
pool.shutdown();`),
ES_('<b>Bài 2 (2.5đ).</b> Thiết kế hệ thống theo yêu cầu Đề tự tạo 1.',[
{q:'Xác định lớp, abstract class/interface, sơ đồ lớp và hướng mở rộng.',sol:'<p>Áp dụng kế thừa cho thực thể cốt lõi, interface cho khả năng mở rộng và Strategy/Decorator để tuân thủ OCP.</p>'}
]),
ES_('<b>Bài 3 (1.0đ).</b> Kiểm thử giá trị biên.',[
{q:'Sinh bộ test theo kỹ thuật phân tích giá trị biên.',sol:'<p>Xác định các điểm biên hợp lệ và ngay sát ngoài biên cho từng tham số đầu vào.</p>'}
]),
ES_('<b>Bài 4 (1.5đ).</b> Phát hiện code smell và refactor.',[
{q:'Chỉ ra vi phạm SOLID và đề xuất thiết kế mới.',sol:'<p>Tách trách nhiệm (SRP), dùng đa hình thay cho rẽ nhánh (OCP) và phụ thuộc vào abstraction (DIP).</p>'}
])]},

/* ==================== ĐỀ TỰ TẠO 2 ==================== */
{id:'tt2',name:'Đề tự tạo 2 (Lập trình nâng cao)',qs:[
ES_('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Giải thích cơ chế đa hình runtime và method hiding trong Java.',sol:'<p>Instance method gọi theo kiểu thực tế của đối tượng; <code>static</code> method và field truy cập theo kiểu khai báo.</p>'}
],`class Base {
  static String s() { return "Base"; }
  String f() { return "Base.f"; }
}
class Sub extends Base {
  static String s() { return "Sub"; }
  @Override String f() { return "Sub.f"; }
}`),
ES_('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>2.</b> Giải thích tính bất biến của Generics và wildcard <code>? extends</code> / <code>? super</code>.',sol:'<p><code>? extends T</code> dùng để đọc (Producer); <code>? super T</code> dùng để ghi (Consumer).</p>'}
],`List<? extends Number> nums = new ArrayList<Integer>();`),
ES_('<b>Bài 1 – Đoạn code 3 (Tự luận).</b>',[
{q:'<b>3.</b> Nêu nguyên nhân gây deadlock và cách phòng tránh.',sol:'<p>Hai thread khóa tài nguyên theo thứ tự ngược nhau. Phòng tránh bằng cách luôn khóa theo cùng một thứ tự cố định.</p>'}
],`synchronized (lockA) {
  synchronized (lockB) { /* ... */ }
}`),
ES_('<b>Bài 2 (2.5đ).</b> Thiết kế hệ thống theo yêu cầu Đề tự tạo 2.',[
{q:'Xác định lớp, abstract class/interface, sơ đồ lớp và hướng mở rộng.',sol:'<p>Tách biệt phần chung vào abstract class, hành vi tùy chọn vào interface và dùng Strategy cho chính sách thay đổi.</p>'}
]),
ES_('<b>Bài 3 (1.0đ).</b> Kiểm thử giá trị biên.',[
{q:'Sinh bộ test theo kỹ thuật phân tích giá trị biên.',sol:'<p>Kiểm thử tại các giá trị biên dưới, biên trên và ngoài biên.</p>'}
]),
ES_('<b>Bài 4 (1.5đ).</b> Phát hiện code smell và refactor.',[
{q:'Chỉ ra vi phạm SOLID và đề xuất thiết kế mới.',sol:'<p>Áp dụng Strategy/Factory để loại bỏ chuỗi <code>if/else</code> và giảm phụ thuộc cứng.</p>'}
])]}
];
