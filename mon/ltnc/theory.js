/* =====================================================================
   LÝ THUYẾT · soạn lại toàn bộ từ "Ôn thi Lập trình nâng cao bằng ví dụ HKII 25-26"
   và "Exam review" / "Sample exam". Mỗi mục: [id, tiêu đề, html, nhóm]
   ===================================================================== */
const J=c=>`<div class="jcode" data-src="${encodeURIComponent(c)}"></div>`;
const TK=(q,a)=>`<details class="tk"><summary>Tự kiểm tra: ${q}</summary><div>${a}</div></details>`;
const UM=d=>`<div class="uml-board ro jd" data-uml="${encodeURIComponent(JSON.stringify(d))}"></div>`;
const SIT=t=>`<div class="sit"><b>Tình huống.</b> ${t}</div>`;

const T=[
/* ================= TỔNG QUAN ================= */
['plan','Đề cương và cấu trúc đề',`
<p>Đề thi cuối kỳ HKII 2025–2026 dự kiến <b>90 phút, 4–5 bài, không dùng tài liệu</b>. Đề chính thức DCK25-26 có đúng 4 bài.</p>
<table><tr><th>Phần</th><th>Điểm</th><th>Nội dung</th></tr>
<tr><td>Trắc nghiệm</td><td>4–5</td><td>Lý thuyết; <b>đọc hiểu mã nguồn</b>, xác định output, xác định lỗi, sửa lỗi (ưu tiên). Đề chính thức: 20 câu, 3 đoạn code, mỗi câu 0,25đ.</td></tr>
<tr><td>Tự luận / viết</td><td>5–6</td><td>Áp dụng lý thuyết; phân tích yêu cầu, vẽ biểu đồ lớp và giải thích; lập trình ngắn trên giấy.</td></tr></table>
<h3>Khung đề chính thức</h3>
<table><tr><th>Bài</th><th>Điểm</th><th>Chủ đề</th></tr>
<tr><td>1</td><td>5</td><td>Trắc nghiệm: Code 1 (kế thừa, đa hình, static, final, ép kiểu) · Code 2 (generics, ngoại lệ, I/O, factory) · Code 3 (ExecutorService, Callable, synchronized)</td></tr>
<tr><td>2</td><td>2,5</td><td>Thiết kế hướng đối tượng: lớp, abstract/interface, biểu đồ lớp, mở rộng theo OCP</td></tr>
<tr><td>3</td><td>1</td><td>Kiểm thử hộp đen: phân lớp tương đương hoặc giá trị biên (có thể thêm pairwise)</td></tr>
<tr><td>4</td><td>1,5</td><td>Code smell + refactor bằng interface / design pattern</td></tr></table>
<h3>Nội dung ôn tập (không giới hạn)</h3>
<ul><li><b>OOP cơ bản:</b> lớp, đối tượng, đa hình, kế thừa, trừu tượng, đóng gói; abstract class, interface.</li>
<li><b>OOP với Java:</b> biên dịch/thông dịch, vòng đời đối tượng và bộ nhớ, static/final, quyền truy cập, ngoại lệ, upcasting/downcasting, luồng vào ra, generics, đọc và sửa lỗi mã.</li>
<li><b>Phân tích thiết kế:</b> Singleton, Factory Method, Abstract Factory, Prototype, Adapter, Decorator, Composite; SOLID; sơ đồ lớp.</li>
<li><b>Multi-threading:</b> cú pháp cơ bản, ExecutorService, Runnable/Callable, race condition và cách xử lý.</li>
<li><b>Testing &amp; Refactoring:</b> phân lớp tương đương, giá trị biên, kiểm thử tổ hợp; code smell phổ biến.</li>
<li><b>Tự học:</b> JavaFX/MVC, serialization/JSON/SQLite, lập trình mạng; Maven, logging, CI/CD.</li></ul>
<div class="tip"><b>Cách làm câu đọc mã:</b> kiểm tra kiểu và quyền truy cập trước. Nếu biên dịch được thì chạy từng dòng trên giấy. Khi có ngoại lệ, ghi dòng phát sinh và những gì đã in. Chạy đến cuối thì ghi đúng thứ tự các dòng output.</div>
<div class="tip"><b>Cách dùng web này:</b> mục <i>Đề thi</i> có đề mẫu, đề chính thức DCK25-26, 2 đề tự tạo và đề chỉ vẽ sơ đồ UML, đều có lời giải tham khảo. Câu vẽ biểu đồ lớp có bảng vẽ riêng: bấm đúp vào thẻ lớp để chỉnh sửa trực tiếp tên, thuộc tính và phương thức.</div>`,'Tổng quan'],

/* ================= 1. CƠ BẢN OOP ================= */
['enc','Đóng gói: vì sao số dư để private?',`
${SIT('Lan có 100 nghìn đồng. Rút 30 nghìn, còn 70. Rút tiếp 90 nghìn thì bị từ chối và số dư vẫn là 70. Quy tắc cần giữ: tài khoản không được âm.')}
<p><b>Lớp</b> là khuôn mẫu; tài khoản của Lan là một <b>đối tượng</b> tạo từ lớp. <code>soDu</code> là <b>thuộc tính</b> (field), <code>rut</code> là <b>phương thức</b> (method).</p>
${J(`class TaiKhoan {
  private int soDu = 100; // Unit: 1,000 VND
  public boolean rut(int tien) {
    if (tien <= 0 || tien > soDu) {
      return false;
    }
    soDu = soDu - tien;
    return true;
  }
  public int xemSoDu() { return soDu; }
}`)}
<table><tr><th>Lệnh gọi</th><th>Kết quả</th><th>Điều xảy ra</th></tr>
<tr><td><code>new TaiKhoan()</code></td><td>Số dư 100</td><td>Tạo tài khoản mới.</td></tr>
<tr><td><code>lan.rut(30)</code></td><td>true, còn 70</td><td>Kiểm tra hợp lệ rồi mới trừ.</td></tr>
<tr><td><code>lan.rut(90)</code></td><td>false, còn 70</td><td>90 &gt; 70, <code>return false</code> kết thúc trước dòng trừ tiền.</td></tr>
<tr><td><code>lan.soDu = -20;</code></td><td>Lỗi biên dịch</td><td>Mã bên ngoài lớp không ghi thẳng vào field <code>private</code>.</td></tr></table>
<p><b>Đóng gói</b> nghĩa là: trạng thái (số dư) cùng các thao tác nằm chung trong lớp; mã ngoài phải đi qua <code>rut</code>, nên mọi lần rút đều qua cùng một bước kiểm tra.</p>
${TK('sau hai lần rút trên, gọi <code>lan.rut(-10)</code> rồi <code>lan.xemSoDu()</code>?','Rút trả <code>false</code>. Số dư vẫn 70 vì điều kiện <code>tien &lt;= 0</code> chặn yêu cầu.')}`,'1 · Cơ bản về OOP'],

['poly','Đa hình: cùng lệnh, hình khác nhau',`
${SIT('Ứng dụng có hình tròn và hình vuông. Nút Vẽ chỉ gọi <code>ve()</code>; chọn hình tròn thì in <code>Tron</code>, hình vuông thì in <code>Vuong</code>.')}
${J(`abstract class Hinh { abstract void ve(); }
class HinhTron extends Hinh {
  @Override void ve() { System.out.println("Tron"); }
}
class HinhVuong extends Hinh {
  @Override void ve() { System.out.println("Vuong"); }
}
// In a method:
Hinh h = new HinhTron();
h.ve();            // Tron
h = new HinhVuong();
h.ve();            // Vuong`)}
<h3>Bốn tính chất OOP ở đâu?</h3>
<ul><li><b>Trừu tượng:</b> nút Vẽ chỉ cần biết <code>ve()</code>, giống người gọi <code>rut(30)</code> chỉ cần biết số tiền và kết quả.</li>
<li><b>Kế thừa:</b> <code>HinhTron extends Hinh</code> vì hình tròn <i>là một</i> hình, nên dùng được ở chỗ nhận kiểu <code>Hinh</code>.</li>
<li><b>Đa hình:</b> hai lần đều viết <code>h.ve()</code>; Java chọn phiên bản theo <b>đối tượng thực tế</b> tại mỗi lần gọi.</li>
<li><b>Đóng gói:</b> bán kính <code>private</code> để lớp kiểm soát thay đổi (chỉ nhận số dương).</li></ul>
<div class="tip"><b>“Có một” và “là một”:</b> Xe <i>có một</i> động cơ, đặt <code>DongCo</code> làm thuộc tính của <code>Xe</code>. Dùng <code>extends</code> cho quan hệ <i>là một</i> (HinhTron là một Hinh).</div>
${TK('thêm <code>TamGiac extends Hinh</code> in “Tam giac”. <code>h = new TamGiac(); h.ve();</code> in gì?','In <code>Tam giac</code>. Kiểu khai báo của h vẫn là <code>Hinh</code>, đối tượng hiện tại là <code>TamGiac</code>.')}`,'1 · Cơ bản về OOP'],

['abs','Abstract class và interface dùng khi nào?',`
${SIT('PDF và video đều là tài liệu có tiêu đề. PDF có thể tải. Ảnh đại diện cũng có thể tải dù thuộc nhóm đối tượng khác.')}
<table><tr><th>Nhu cầu</th><th>Chọn</th></tr>
<tr><td>Các tài liệu có dữ liệu chung</td><td><code>abstract class TaiLieu</code> giữ tiêu đề và constructor; PDF, Video kế thừa để dùng chung.</td></tr>
<tr><td>Nhiều loại đối tượng khác nhau cùng có khả năng tải</td><td><code>interface TaiDuoc</code> công bố thao tác tải; PDF và ảnh đại diện đều implements.</td></tr></table>
${J(`interface TaiDuoc { void tai(); }
abstract class TaiLieu {
  private final String tieuDe;
  TaiLieu(String tieuDe) { this.tieuDe = tieuDe; }
  String ten() { return tieuDe; }
  abstract void mo();
}
class Pdf extends TaiLieu implements TaiDuoc {
  Pdf(String tieuDe) { super(tieuDe); }
  @Override void mo() { System.out.println("Mo PDF"); }
  @Override public void tai() { System.out.println("Tai PDF"); }
}`)}
<ul><li><code>abstract void mo();</code> nêu tên và kiểu nhưng chưa có thân. <code>Pdf</code> là lớp cụ thể nên phải cài <code>mo()</code> và <code>tai()</code>.</li>
<li><code>tai()</code> trong interface mặc định <code>public abstract</code>, nên bản cài đặt phải để <code>public</code>.</li>
<li>Một lớp <code>extends</code> đúng <b>một</b> lớp cha và <code>implements</code> nhiều interface. Interface <code>extends</code> nhiều interface. Method <code>default</code> có thân. Field trong interface là hằng <code>public static final</code>.</li></ul>
<div class="tip"><b>Template Method:</b> <code>TaiLieu</code> có thể định nghĩa <code>xem()</code> theo thứ tự “in tiêu đề, gọi <code>mo()</code>”. PDF và video chia sẻ thứ tự chung, mỗi loại tự định nghĩa bước mở.</div>
${TK('<code>TaiLieu x = new Pdf("Java");</code> có hợp lệ không? <code>x.tai()</code> thì sao?','Khai báo hợp lệ. <code>x.tai()</code> lỗi biên dịch vì kiểu khai báo <code>TaiLieu</code> chưa công bố <code>tai()</code>. Có thể giữ bằng kiểu <code>TaiDuoc</code> khi chỉ cần tải.')}`,'1 · Cơ bản về OOP'],

/* ================= 2. OOP VỚI JAVA ================= */
['compile','Biên dịch: lỗi lúc biên dịch hay lúc chạy?',`
<p>Lưu <code>Main.java</code> → <code>javac Main.java</code> sinh bytecode <code>Main.class</code> → <code>java Main</code> để JVM thực thi.</p>
<ul><li><b>JDK</b> gồm trình biên dịch và môi trường chạy. <b>JVM</b> là máy ảo chạy bytecode; có thể thông dịch và dùng <b>JIT</b> chuyển phần mã chạy nhiều sang mã máy.</li>
<li>Bytecode chạy trên các JVM tương thích ở nhiều hệ điều hành. <code>javac</code> tạo <b>các tệp .class</b>, không phải tệp thực thi riêng cho hệ điều hành.</li></ul>
<h3>Đoán chúng dừng ở đâu</h3>
<table><tr><th>Mã</th><th>Kết quả</th><th>Vì sao</th></tr>
<tr><td><code>int n = "7";</code></td><td>Lỗi biên dịch</td><td>Java biết ngay bên phải là chuỗi. Dùng <code>Integer.parseInt("7")</code>.</td></tr>
<tr><td><code>int[] a={10}; a[1]</code></td><td>Ngoại lệ lúc chạy</td><td>Chỉ có chỉ số 0 → <code>ArrayIndexOutOfBoundsException</code>.</td></tr>
<tr><td><code>7 / 2</code></td><td>In 3</td><td>Hai toán hạng <code>int</code> → chia nguyên.</td></tr></table>
${TK('<code>System.out.println("A"); Integer.parseInt("x"); System.out.println("B");</code> không có try/catch','In <code>A</code>, sau đó gặp <code>NumberFormatException</code>. Lệnh in B không chạy.')}`,'2 · OOP với Java'],

['ref','Tham chiếu, truyền tham số, bộ nhớ',`
${SIT('Bạn ghi cùng một địa chỉ vào hai tờ giấy. Sửa đồ trong căn nhà thì thấy ở cả hai tờ. Sửa địa chỉ trên một tờ chỉ đổi nơi tờ đó dẫn tới.')}
${J(`int[] a = {10};
int[] b = a;
b[0] = 20;
b = new int[] {99};
System.out.println(a[0]); // 20
System.out.println(b[0]); // 99`)}
<table><tr><th>Sau lệnh</th><th>a trỏ tới</th><th>b trỏ tới</th></tr>
<tr><td><code>int[] a = {10};</code></td><td>Mảng A chứa 10</td><td>—</td></tr>
<tr><td><code>int[] b = a;</code></td><td>Mảng A</td><td>Cùng mảng A</td></tr>
<tr><td><code>b[0] = 20;</code></td><td>Mảng A chứa 20</td><td>Cùng mảng A</td></tr>
<tr><td><code>b = new int[]{99};</code></td><td>Mảng A chứa 20</td><td>Mảng B chứa 99</td></tr></table>
<p><b>Java truyền theo giá trị.</b> Với <code>sua(a)</code>, giá trị tham chiếu của <code>a</code> được sao chép vào tham số <code>x</code>: sửa <code>x[0]</code> thấy được từ ngoài, còn gán <code>x = new int[]{77}</code> chỉ đổi biến cục bộ.</p>
${J(`static void sua(int[] x) {
  x[0] = 30;            // a[0] thành 30
  x = new int[] {77};   // chỉ đổi x cục bộ
}`)}
<h3>Stack, heap, vòng đời</h3>
<p>Mảng và đối tượng nằm ở <b>heap</b>. Mỗi lời gọi có frame riêng trên <b>stack</b> của luồng. Khi không còn đường tham chiếu mạnh từ các điểm gốc của JVM, bộ thu gom rác (GC) có thể giải phóng đối tượng. Cần bản sao mảng độc lập: <code>a.clone()</code>.</p>
${TK('hai chuỗi tạo bằng hai lần <code>new String("Java")</code>: <code>==</code> và <code>equals</code> cho gì?','<code>==</code> là false (hai đối tượng), <code>equals</code> là true. Đối tượng bằng nhau theo <code>equals</code> phải có cùng <code>hashCode</code>.')}`,'2 · OOP với Java'],

['static','Constructor, static, final, quyền truy cập',`
${SIT('Hệ thống tạo hai vé, mỗi vé có mã riêng, chương trình đếm tổng số vé đã tạo.')}
${J(`class Ve {
  private final int ma;
  private static int daTao = 0;
  Ve(int ma) {
    this.ma = ma;
    daTao++;
  }
  public int xemMa() { return ma; }
  public static int demVe() { return daTao; }
}
// Ve a = new Ve(12); Ve b = new Ve(37);`)}
<table><tr><th>Lời gọi</th><th>Kết quả</th><th>Cách đọc</th></tr>
<tr><td><code>a.xemMa()</code></td><td>12</td><td>Giá trị <code>ma</code> trong vé a.</td></tr>
<tr><td><code>b.xemMa()</code></td><td>37</td><td>Vé b có <code>ma</code> riêng.</td></tr>
<tr><td><code>Ve.demVe()</code></td><td>2</td><td><code>static</code> thuộc lớp; cả hai constructor cùng tăng <code>daTao</code>.</td></tr></table>
<p><code>this.ma</code> là thuộc tính của vé đang tạo; <code>ma</code> bên phải là tham số. <code>final</code> giới hạn việc gán lại; với biến <code>final</code> chứa tham chiếu, <b>nội dung đối tượng vẫn đổi được</b>: <code>final int[] a={1}; a[0]=2;</code> hợp lệ.</p>
<h3>Quyền truy cập</h3>
<table><tr><th>Từ khóa</th><th>Ai truy cập được</th></tr>
<tr><td><code>private</code></td><td>Mã bên trong lớp sở hữu thành viên.</td></tr>
<tr><td>(mặc định)</td><td>Thêm các lớp cùng package.</td></tr>
<tr><td><code>protected</code></td><td>Cùng package và lớp con ở package khác theo quy tắc Java (qua <code>this</code>, <code>super</code> hoặc tham chiếu kiểu mình/lớp con).</td></tr>
<tr><td><code>public</code></td><td>Mọi mã nhìn thấy lớp.</td></tr></table>
<div class="trap"><b>Bẫy:</b> <code>final</code> quy định việc <i>gán</i>, còn quyền đọc do <code>private</code>/<code>public</code> quy định. Trong đề DCK: <code>private final String id</code> chỉ gán được một lần trong constructor của lớp cha, lớp con và <code>Main</code> không đọc trực tiếp.</div>
${TK('vì sao <code>new Ve()</code> lỗi?','Lớp đã khai báo <code>Ve(int ma)</code> nên compiler không tự sinh constructor không đối số. Nếu ghi tường minh, <code>this(...)</code> hoặc <code>super(...)</code> phải đứng đầu constructor.')}`,'2 · OOP với Java'],

['cast','Kiểu khai báo hay kiểu thật? Override, overload, ép kiểu',`
${J(`class BinhThuong {
  String vaiTro() { return "Thuong"; }
  static String quyTac() { return "Quy tac A"; }
}
class Vip extends BinhThuong {
  @Override String vaiTro() { return "VIP"; }
  static String quyTac() { return "Quy tac B"; }
  void moPhongCho() {}
}
BinhThuong khach = new Vip();   // upcasting`)}
<table><tr><th>Lệnh</th><th>Kết quả</th><th>Quy tắc</th></tr>
<tr><td><code>khach.vaiTro()</code></td><td>VIP</td><td>Instance method được override: chạy bản của <b>đối tượng thực</b>.</td></tr>
<tr><td><code>khach.quyTac()</code></td><td>Quy tac A</td><td><code>static</code> dựa trên <b>kiểu khai báo</b> (method hiding).</td></tr>
<tr><td><code>khach.moPhongCho()</code></td><td>Lỗi biên dịch</td><td>Kiểu khai báo chưa có thao tác này.</td></tr>
<tr><td><code>((Vip) khach).moPhongCho()</code></td><td>Gọi được</td><td>Downcast; kiểm tra kiểu thật lúc chạy.</td></tr></table>
<h3>Overload khác override ở bước nào?</h3>
<ul><li><b>Overload:</b> nhiều chữ ký cùng tên, compiler chọn <b>lúc biên dịch</b> theo kiểu khai báo của đối số. Với <code>Object x="Java"; in(x);</code> chọn <code>in(Object)</code>.</li>
<li><b>Override:</b> lớp con viết lại instance method cùng chữ ký; chạy bản theo đối tượng thực.</li>
<li>Override phải giữ mức truy cập <b>ít nhất bằng</b> bản cha (public → private là <b>lỗi biên dịch</b>). Kiểu trả về tham chiếu được phép hẹp hơn. Method <code>final</code> không override được; lớp <code>final</code> không có lớp con. <code>@Override</code> lên method <code>static</code> là lỗi biên dịch.</li>
<li>Field cùng tên được chọn theo <b>kiểu tĩnh</b> của biểu thức.</li></ul>
<div class="trap"><b>Bẫy DCK:</b> <code>summary()</code> ở lớp cha gọi <code>type()</code>; vì <code>type()</code> là instance method nên chạy <code>SavingAccount.type()</code>. Còn <code>account.rules()</code> in <code>base</code> và <code>((SavingAccount) account).rules()</code> in <code>saving</code> vì <code>rules()</code> là static.</div>
${TK('<code>BinhThuong x = new BinhThuong(); Vip y = (Vip) x;</code>','Biên dịch được, nhưng chạy ném <code>ClassCastException</code>. Dùng <code>if (x instanceof Vip v)</code> để chỉ vào nhánh khi ép được.')}`,'2 · OOP với Java'],

['generic','Generics và wildcard',`
${SIT('Cùng một lớp hộp để cất số hoặc cất chữ; mỗi hộp chỉ nhận kiểu đã chọn lúc khai báo.')}
${J(`class Hop<T> {
  private T giaTri;
  void dat(T x) { giaTri = x; }
  T lay() { return giaTri; }
}
Hop<Integer> hopSo = new Hop<>();
hopSo.dat(7);
int n = hopSo.lay(); // n = 7
// hopSo.dat("Java"); // compile error`)}
<p>Khi chọn <code>Hop&lt;Integer&gt;</code>, compiler kiểm tra <code>dat</code> nhận <code>Integer</code>. Java tự boxing/unboxing. Đối số generics là <b>kiểu tham chiếu</b>: <code>Box&lt;int&gt;</code> là lỗi biên dịch.</p>
<h3>Giới hạn kiểu (bounded type)</h3>
<p><code>class Kho&lt;T extends InDuoc&gt;</code> bảo đảm <code>T</code> có <code>in()</code>. <code>extends</code> dùng chung cho cả lớp và interface. <code>Kho&lt;BaoCao&gt;</code> hợp lệ nếu <code>BaoCao</code> implements <code>InDuoc</code>; <code>Kho&lt;String&gt;</code> lỗi biên dịch. Method tổng quát: <code>static &lt;T&gt; T layDau(List&lt;T&gt; list)</code>.</p>
<h3>Dấu hỏi trong List</h3>
<table><tr><th>Kiểu tham số</th><th>Thao tác hợp lệ</th></tr>
<tr><td><code>List&lt;?&gt;</code></td><td>Lấy phần tử dưới dạng <code>Object</code>.</td></tr>
<tr><td><code>List&lt;? extends Number&gt;</code></td><td>Đọc dưới dạng <code>Number</code>. Compiler chặn <code>add(1)</code> vì danh sách thực có thể là <code>List&lt;Double&gt;</code>. (<b>Producer</b>: chỉ đọc.)</td></tr>
<tr><td><code>List&lt;? super Integer&gt;</code></td><td>Thêm <code>1</code> được; lấy ra dưới dạng <code>Object</code>. (<b>Consumer</b>: ghi.)</td></tr></table>
<div class="trap"><b>Generics bất biến:</b> <code>List&lt;Number&gt; x = new ArrayList&lt;Integer&gt;();</code> là lỗi biên dịch, nếu cho phép thì <code>x.add(2.5)</code> sẽ đưa Double vào danh sách Integer. Generics còn cấm <code>new T()</code>, <code>new T[3]</code>, <code>instanceof List&lt;String&gt;</code>.</div>`,'2 · OOP với Java'],

['coll','Collections, mảng, chuỗi',`
<table><tr><th>Việc cần làm</th><th>Chọn</th><th>Ví dụ</th></tr>
<tr><td>Lưu thứ tự</td><td><code>List</code>, <code>ArrayList</code></td><td>Thêm Lan rồi Bình, <code>get(0)</code> là Lan; có thể trùng.</td></tr>
<tr><td>Tránh trùng</td><td><code>Set</code></td><td>Thêm mã A12 hai lần, giữ một.</td></tr>
<tr><td>Phục vụ theo lượt</td><td><code>Queue</code>, <code>ArrayDeque</code></td><td>Lan vào trước, <code>poll()</code> lấy Lan trước.</td></tr>
<tr><td>Hoàn tác từ mới nhất</td><td><code>Deque</code> dùng như stack</td><td><code>pop()</code> lấy thao tác B trước.</td></tr>
<tr><td>Tra theo mã</td><td><code>Map</code>, <code>HashMap</code></td><td><code>put("A12","Java")</code>; ghi lại cùng khóa thay giá trị cũ.</td></tr></table>
<h3>Hai dòng remove cho kết quả khác nhau</h3>
${J(`List<Integer> a = new ArrayList<>(List.of(10, 20, 1));
a.remove(1);                    // xóa theo CHỈ SỐ
System.out.println(a);          // [10, 1]
List<Integer> b = new ArrayList<>(List.of(10, 20, 1));
b.remove(Integer.valueOf(1));   // xóa theo GIÁ TRỊ
System.out.println(b);          // [10, 20]`)}
<p>Trong vòng duyệt, dùng <code>iterator.remove()</code> để xóa phần tử vừa lấy.</p>
<h3>Bẫy mảng và chuỗi</h3>
<ul><li>Mảng có độ dài cố định, chỉ số từ 0. Sắp xếp trước khi <code>Arrays.binarySearch</code>.</li>
<li><code>String</code> bất biến: <code>s.concat("!")</code> trả chuỗi mới. <code>StringBuilder</code> thêm trực tiếp bằng <code>append</code>; <code>StringBuffer</code> đồng bộ từng thao tác.</li>
<li><code>Integer n = null; int k = n;</code> gây <code>NullPointerException</code> khi unboxing.</li>
<li><code>HashMap</code> không bảo đảm thứ tự duyệt. Kiểu tự viết làm khóa phải giữ hợp đồng <code>equals</code>/<code>hashCode</code>. <code>LinkedHashMap</code> giữ thứ tự thêm.</li></ul>
${TK('trong <code>LinkedHashMap</code>, <code>put("A",4); put("B",7); put("A",9)</code> cho bao nhiêu phần tử, tổng giá trị?','2 phần tử (A→9, B→7), tổng 16. Đây là ý của câu 8 đề tự tạo 1.')}`,'2 · OOP với Java'],

['exc','Ngoại lệ: try, catch, finally',`
${SIT('Đọc số lượng từ ô nhập; người dùng gõ "abc".')}
${J(`static int docSo(String s) {
  try {
    System.out.print("doc ");
    return Integer.parseInt(s);
  } catch (NumberFormatException ex) {
    System.out.print("sai ");
    return -1;
  } finally {
    System.out.print("xong ");
  }
}
// System.out.println(docSo("abc"));  ->  doc sai xong -1`)}
<table><tr><th>Bước</th><th>Đang ở</th><th>Điều xảy ra</th></tr>
<tr><td>1</td><td>try</td><td>In <code>doc</code>; <code>parseInt</code> ném ngoại lệ.</td></tr>
<tr><td>2</td><td>catch phù hợp</td><td>In <code>sai</code> và chuẩn bị trả -1.</td></tr>
<tr><td>3</td><td>finally</td><td>In <code>xong</code> trước khi thoát phương thức.</td></tr>
<tr><td>4</td><td>nơi gọi</td><td>Nhận -1 và in. Toàn dòng: <code>doc sai xong -1</code>.</td></tr></table>
<h3>throw, throws, catch</h3>
<ul><li><code>throw new IllegalArgumentException("am");</code> ném ngay. <code>throws IOException</code> ở chữ ký báo người gọi. <code>catch</code> xử lý sau khi ném.</li>
<li><b>Checked</b> (vd <code>IOException</code>): phải bắt hoặc khai báo <code>throws</code>. Đặt catch của loại <b>con trước, cha sau</b>.</li>
<li><b>Unchecked</b>: <code>RuntimeException</code> (vd <code>NumberFormatException</code>) và <code>Error</code> không buộc bắt/khai báo.</li>
<li><b>Override:</b> method cha có <code>throws IOException</code> thì bản con có thể bỏ hoặc thu hẹp (<code>FileNotFoundException</code>), không được thêm ngoại lệ rộng hơn.</li>
<li><b>try-with-resources</b> tự gọi <code>close()</code> theo thứ tự ngược với khai báo, kể cả khi có ngoại lệ.</li></ul>
<div class="trap"><b>Bẫy:</b> xóa <code>throws IOException</code> khỏi <code>load()</code> mà trong thân có <code>readLine()</code> hoặc đóng <code>BufferedReader</code> → lỗi biên dịch (checked chưa xử lý), kể cả khi <code>main</code> có <code>throws</code>.</div>
${TK('<code>docSo("42")</code> in gì?','<code>doc xong 42</code>. Nhánh catch bị bỏ qua, finally vẫn chạy.')}`,'2 · OOP với Java'],

['io','Luồng vào ra (I/O)',`
${SIT('Tệp UTF-8 có ba dòng: Lan, một dòng trống, Bình. Cần đếm cả dòng trống.')}
<p>Chuỗi: <b>Tệp (byte)</b> → <code>InputStreamReader</code> (giải mã UTF-8) → <code>BufferedReader</code> (đọc từng dòng) → vòng lặp của bạn. Cấu trúc bọc này là mẫu <b>Decorator</b>.</p>
${J(`static int demDong(File tep) throws IOException {
  try (BufferedReader r = new BufferedReader(
        new InputStreamReader(new FileInputStream(tep),
                              StandardCharsets.UTF_8))) {
    int dem = 0;
    while (r.readLine() != null) {
      dem++;
    }
    return dem;
  }
}`)}
<p>Lần đọc 1 trả "Lan", lần 2 trả chuỗi rỗng, lần 3 "Bình", lần 4 <code>null</code>. Đếm được 3. Điều kiện lặp dùng <code>!= null</code> vì chuỗi rỗng vẫn là một dòng; <code>null</code> báo hết luồng. Đóng reader ngoài cũng đóng cả chuỗi luồng đã bọc.</p>
<table><tr><th>Việc cần làm</th><th>Chọn</th></tr>
<tr><td>Sao chép ảnh</td><td><code>InputStream</code>/<code>OutputStream</code>; nếu lần đọc chỉ được n byte thì <code>out.write(buf, 0, n)</code>.</td></tr>
<tr><td>Ghi rồi đọc số nguyên</td><td><code>DataOutputStream.writeInt(n)</code> ghép <code>DataInputStream.readInt()</code>, đọc đúng thứ tự và kiểu đã ghi.</td></tr>
<tr><td>Đọc ở vị trí cụ thể</td><td><code>RandomAccessFile.seek(8)</code> tới số int thứ ba (mỗi int 4 byte).</td></tr>
<tr><td>Đọc từ bàn phím</td><td><code>System.in</code> cấp byte; dùng <code>Scanner</code> hoặc bọc <code>InputStreamReader</code>. Sau <code>nextInt()</code>, <code>nextLine()</code> chỉ đọc phần còn lại của dòng.</td></tr></table>
<div class="tip"><b>Dòng cuối đoạn code 2 đề tự tạo 1:</b> nếu <code>parseInt</code> ném <code>NumberFormatException</code> trong <code>load()</code> thì khối try-with-resources vẫn đóng <code>input</code> khi rời khối, và ngoại lệ thoát ra ngoài.</div>`,'2 · OOP với Java'],

/* ================= 3. THIẾT KẾ ================= */
['create','Singleton và Prototype',`
${SIT('Trang tìm kiếm và trang báo cáo cùng đọc cấu hình ứng dụng. Làm sao dùng chung một phiên bản?')}
<p><b>Singleton:</b> lớp tự tạo và giữ một instance, trả lại instance đó khi được hỏi.</p>
${J(`final class CauHinh {
  private static final CauHinh INSTANCE = new CauHinh();
  private CauHinh() {}
  static CauHinh lay() { return INSTANCE; }
}
// CauHinh a = CauHinh.lay();
// CauHinh b = CauHinh.lay();   // a == b là true`)}
<p>Constructor <code>private</code> chặn tạo tùy ý. Nếu cấu hình có dữ liệu thay đổi và nhiều luồng cùng sửa, cần quản lý truy cập dữ liệu đó.</p>
${SIT('Mẫu lịch có sẵn “Báo cáo” và “Họp nhóm”. Tạo lịch thứ Hai từ mẫu rồi thêm “Ôn Java”, nhưng vẫn giữ lịch mẫu để tạo lịch thứ Ba.')}
<p><b>Prototype:</b> dùng một đối tượng đã cấu hình làm mẫu để <b>sao chép</b>.</p>
${J(`class Lich {
  final List<String> muc;
  Lich(List<String> muc) { this.muc = new ArrayList<>(muc); }
  Lich saoChep() { return new Lich(muc); }
}`)}
<p><code>saoChep()</code> tạo danh sách mới nên thêm mục vào lịch thứ Hai không ảnh hưởng mẫu. Nếu phần tử là đối tượng mutable, chép danh sách vẫn để hai bản dùng chung các phần tử; cần độc lập hoàn toàn thì sao chép cả phần tử (deep copy).</p>
<div class="tip">Singleton và Prototype thuộc nhóm <b>khởi tạo</b>. Khi viết bài thi, hãy nêu vấn đề cụ thể, ai tạo đối tượng, điều gì thay đổi và chi phí đi kèm.</div>
${TK('nếu <code>saoChep()</code> chỉ <code>return this;</code>, thêm mục vào bản sao thì sao?','Mẫu cũng thấy mục mới vì “bản sao” là chính đối tượng ban đầu.')}`,'3 · Phân tích thiết kế OOP'],

['factory','Factory Method và Abstract Factory',`
${SIT('Nút “Tạo mới” luôn làm hai việc: tạo tài liệu rồi mở. Chỉ bước tạo thay đổi theo loại trình soạn thảo.')}
<p><b>Factory Method:</b> lớp cha giữ quy trình và gọi một phương thức tạo do lớp con cài đặt.</p>
${J(`interface TaiLieuMoi { void mo(); }
abstract class TrinhSoanThao {
  abstract TaiLieuMoi taoTaiLieu();      // factory method
  void taoVaMo() {
    TaiLieuMoi taiLieu = taoTaiLieu();
    taiLieu.mo();
  }
}
class TrinhSoanPdf extends TrinhSoanThao {
  @Override TaiLieuMoi taoTaiLieu() {
    return () -> System.out.println("Mo PDF");
  }
}`)}
<p><code>new TrinhSoanPdf().taoVaMo()</code> chạy <code>taoTaiLieu()</code> của <code>TrinhSoanPdf</code> rồi gọi <code>mo()</code>. Hỗ trợ văn bản: thêm <code>TrinhSoanText</code> cài cùng phương thức tạo.</p>
<h3>Abstract Factory: nhiều thao tác tạo cho một họ sản phẩm</h3>
<table><tr><th>Factory</th><th><code>taoNut()</code></th><th><code>taoMenu()</code></th></tr><tr><td>DarkFactory</td><td>Nút tối</td><td>Menu tối</td></tr><tr><td>LightFactory</td><td>Nút sáng</td><td>Menu sáng</td></tr></table>
<p>Màn hình nhận một factory lúc khởi tạo rồi lấy cả hai sản phẩm; đổi giao diện bằng cách đổi factory ở chỗ lắp ghép.</p>
<div class="tip"><b>Phân biệt:</b> Factory Method khi <i>lớp con quyết định</i> sản phẩm cho một bước tạo. Abstract Factory khi client cần <i>một nhóm sản phẩm tương thích</i> (nút, menu, hộp thoại). <b>Simple Factory</b> (như <code>ProductFactory.fromCsv</code>): một lớp/phương thức static tách logic tạo đối tượng khỏi nơi dùng. Ví dụ DCK25-26 Bài 2 mở rộng lưu trữ tệp/SQLite dùng Abstract Factory tạo cặp kho cùng phương thức lưu.</div>
${TK('thêm <code>HopThoai</code> vào mỗi giao diện sáng/tối, sửa ở đâu?','Thêm phương thức tạo hộp thoại vào interface factory và cài đặt ở các factory cụ thể.')}`,'3 · Phân tích thiết kế OOP'],

['struct','Adapter, Decorator, Composite, Proxy',`
<p><b>Adapter.</b> Thư viện cũ có <code>quicksort()</code>, chương trình mới cần <code>sort()</code>. <code>MathAdapter implements Sorter</code>, giữ một <code>ThuVienCu</code> và chuyển <code>sort(a)</code> sang <code>quicksort(a)</code>. Chương trình giữ chữ ký nó đã biết.</p>
<p><b>Decorator.</b> Đã gửi email, giờ muốn cùng tin được gửi thêm SMS. <code>Email</code> và <code>ThemSms</code> cùng có <code>send(text)</code>. <code>new ThemSms(new Email()).send("OK")</code>: lớp bọc gọi email trước rồi gửi thêm SMS; muốn thêm kênh khác thì bọc tiếp. <code>BufferedReader</code> bọc <code>Reader</code> là Decorator.</p>
${J(`interface Receipt { String render(); }
record BasicReceipt(String id) implements Receipt {
  public String render() { return "Booking " + id; }
}
record WithBorder(Receipt inner) implements Receipt {
  public String render() { return "[" + inner.render() + "]"; }
}
record WithCopyLabel(Receipt inner) implements Receipt {
  public String render() { return "COPY " + inner.render(); }
}
new WithCopyLabel(new WithBorder(new BasicReceipt("A7"))).render();
// COPY [Booking A7]`)}
<p><b>Composite.</b> Lá và nhóm dùng chung thao tác. Tệp trả kích thước của chính nó; thư mục gọi <code>size()</code> trên từng con rồi cộng. Gốc chứa <code>a.pdf</code> 2 MB và thư mục con có <code>b.pdf</code> 3 MB thì gốc trả 5 MB.</p>
<p><b>Proxy.</b> Giữ giao diện của dịch vụ thật và có thể kiểm tra quyền hoặc trì hoãn việc tạo dịch vụ (vd kiểm tra quyền trước khi đọc báo cáo).</p>
<table><tr><th>Khi đề nói về</th><th>Dấu hiệu chọn mẫu</th></tr>
<tr><td>Tích hợp lớp/API có sẵn</td><td><b>Adapter</b>: đổi giao diện lời gọi.</td></tr>
<tr><td>Ghép thêm khả năng, thứ tự kết hợp</td><td><b>Decorator</b>: giữ giao diện và thêm hành vi.</td></tr>
<tr><td>Cha, con, thư mục, cây, nhóm lồng nhau</td><td><b>Composite</b>: xử lý thống nhất lá và nhóm.</td></tr>
<tr><td>Kiểm soát đường truy cập</td><td><b>Proxy</b>.</td></tr>
<tr><td>Quy trình cố định, bước do lớp con quyết định</td><td><b>Template Method</b> (vd <code>final render()</code> gọi <code>channel()</code>, <code>decorate()</code>).</td></tr>
<tr><td>Thay chuỗi if/else theo loại</td><td><b>Strategy</b> (interface + nhiều cài đặt) hoặc Factory.</td></tr></table>
${TK('gọi <code>send(text)</code> như cũ và thêm ghi lịch sử sau khi gửi, dùng mẫu nào?','Decorator, vì đối tượng bọc giữ cách gọi và thêm một bước sau khi đối tượng gốc xử lý.')}`,'3 · Phân tích thiết kế OOP'],

['solid','SOLID và các nguyên tắc khác',`
${SIT('Hệ thống mượn học liệu cần thêm audiobook, đổi quy tắc tính hạn và thay cách lưu dữ liệu. SOLID giúp hỏi mỗi thay đổi sẽ đi qua những lớp nào.')}
<table><tr><th>Nguyên tắc</th><th>Câu hỏi</th><th>Áp dụng</th></tr>
<tr><td><b>S</b> · SRP</td><td>Ai chịu trách nhiệm?</td><td><code>LoanService</code> kiểm tra điều kiện mượn; <code>LoanRepository</code> lưu lịch sử. Đổi cách ghi dữ liệu, quy tắc mượn vẫn ở đúng chỗ.</td></tr>
<tr><td><b>O</b> · OCP</td><td>Thêm biến thể bằng cách nào?</td><td>Tách <code>LoanPolicy</code>: quy tắc cũ 7 ngày, mới 14 ngày. Thêm cài đặt mới, chọn lúc lắp ghép thay vì thêm nhánh vào luồng chung.</td></tr>
<tr><td><b>L</b> · LSP</td><td>Lớp con có giữ cam kết?</td><td>Nếu <code>Borrowable</code> cam kết <code>borrow()</code> hoạt động khi đủ điều kiện, lớp luôn ném lỗi “cấm mượn” phá hợp đồng.</td></tr>
<tr><td><b>I</b> · ISP</td><td>Client có bị ép dùng quá nhiều?</td><td>Trang danh sách chỉ cần <code>title()</code>; màn hình tải cần <code>download()</code>. Tách khả năng tải riêng.</td></tr>
<tr><td><b>D</b> · DIP</td><td>Logic gọi vào đâu?</td><td><code>LoanService</code> gọi qua interface <code>LoanRepository</code>: bản trong bộ nhớ khi test, bản SQLite khi chạy.</td></tr></table>
<ul><li><b>DRY:</b> quy tắc “tối đa 5 cuốn” xuất hiện ở ba nơi thì đưa về một nơi.</li>
<li><b>KISS:</b> với một trường hợp đơn giản, ưu tiên ít lớp, ít bước.</li>
<li><b>YAGNI:</b> chưa có yêu cầu tính phí thì chưa cài tính phí.</li></ul>
${TK('thêm kho SQLite và kho lưu tạm để kiểm thử, vì sao truyền qua interface có ích?','Dịch vụ mượn vẫn gọi cùng thao tác lưu; cài đặt được chọn ở nơi lắp ghép hoặc trong test. Đây là DIP.')}`,'3 · Phân tích thiết kế OOP'],

['uml','Biểu đồ lớp UML: từ đề bài đến sơ đồ',`
${SIT('Thành viên mượn tài liệu; cần lưu ngày mượn và ngày trả cho từng lượt. PDF có thể tải xuống. Video chỉ xem trực tuyến.')}
<p><b>Danh từ nào thành lớp?</b> <code>ThanhVien</code>, <code>TaiLieu</code> có định danh riêng. Một người có thể mượn cùng tài liệu hai lần vào hai ngày khác nhau, và mỗi lần có ngày mượn/trả riêng, nên tạo lớp <code>LuotMuon</code>.</p>
${UM({nodes:[N(1,'cls','ThanhVien',0,0,['- ma: String'],[]),N(2,'cls','LuotMuon',260,0,['- ngayMuon: Date','- ngayTra: Date'],[]),N(3,'abs','TaiLieu',520,0,['- ma: String','- tieuDe: String'],['+ mo(): void {abstract}']),N(4,'cls','Video',420,190,[],[]),N(5,'cls','Pdf',600,190,[],[]),N(6,'int','TaiDuoc',690,0,[],['+ tai(): void'])],edges:[E(2,1,'assoc','*','1'),E(2,3,'assoc','*','1'),E(4,3,'inh'),E(5,3,'inh'),E(5,6,'imp')]})}
<h3>Ký hiệu</h3>
<table><tr><th>Ký hiệu</th><th>Ý nghĩa</th></tr>
<tr><td>Thẻ 3 ngăn</td><td>Tên lớp / thuộc tính / phương thức. Tên lớp trừu tượng viết nghiêng hoặc ghi «abstract»; interface ghi «interface».</td></tr>
<tr><td><code>+</code> <code>-</code> <code>#</code> <code>~</code></td><td>public / private / protected / package. Static gạch chân, abstract in nghiêng.</td></tr>
<tr><td>Tam giác rỗng, nét liền</td><td><b>Kế thừa</b> (extends), từ lớp con tới lớp cha.</td></tr>
<tr><td>Tam giác rỗng, nét đứt</td><td><b>Hiện thực interface</b> (implements).</td></tr>
<tr><td>Nét liền + bội số</td><td><b>Association</b>. Đọc bội số ở đầu <i>đối diện</i>: bên <code>ThanhVien</code> là <code>1</code> thì một lượt mượn thuộc đúng một người; bên <code>LuotMuon</code> là <code>0..*</code> thì một người có thể chưa mượn hoặc mượn nhiều lần.</td></tr>
<tr><td>Hình thoi ở phía tổng thể</td><td>Rỗng = <b>aggregation</b> (bộ phận sống độc lập). Đặc = <b>composition</b> (vòng đời gắn với tổng thể).</td></tr>
<tr><td>Mũi tên nét đứt</td><td><b>Dependency</b>: một lớp chỉ dùng kiểu kia (vd làm tham số).</td></tr></table>
<div class="tip"><b>Mẹo làm bài:</b> (1) liệt kê danh từ → lớp; (2) tìm “là một” → kế thừa, “có khả năng” → interface; (3) quan hệ nhiều-nhiều thì tạo lớp trung gian (<code>LuotMuon</code>, <code>Registration</code>, <code>Submission</code>); (4) ghi bội số; (5) cuối bài nêu cách mở rộng không sửa mã cũ.</div>
${TK('thêm audiobook tải được, sơ đồ thay đổi thế nào?','Thêm <code>AudioBook</code> kế thừa <code>TaiLieu</code> và implements <code>TaiDuoc</code>. Lượt mượn vẫn liên kết với kiểu chung <code>TaiLieu</code>.')}`,'3 · Phân tích thiết kế OOP'],

/* ================= 4. MULTI-THREADING ================= */
['thread','Thread: dòng nào lên trước?',`
${J(`Thread t = new Thread(() -> System.out.println("worker"));
t.start();
System.out.println("main");`)}
<p><code>Runnable</code> mô tả việc phải làm (lambda ở trên). <code>Thread</code> là luồng chạy việc đó. <code>start()</code> lên lịch cho luồng mới.</p>
<table><tr><th>Thay đổi</th><th>Thứ tự in</th><th>Vì sao</th></tr>
<tr><td>Giữ nguyên</td><td>main trước <i>hoặc</i> worker trước</td><td>Lịch thực thi hai luồng không xác định.</td></tr>
<tr><td>Thêm <code>t.join()</code> trước dòng in main</td><td>worker rồi main</td><td>main chờ worker kết thúc.</td></tr>
<tr><td>Đổi <code>t.start()</code> thành <code>t.run()</code></td><td>worker rồi main</td><td><code>run()</code> chạy thân method ngay trên luồng gọi, không tạo luồng mới.</td></tr></table>
<h3>Trạng thái luồng</h3>
<p><code>NEW</code> → sau <code>start()</code> là <code>RUNNABLE</code> (đang chạy hoặc sẵn sàng) → <code>BLOCKED</code> (đợi monitor), <code>WAITING</code> (chờ không giới hạn), <code>TIMED_WAITING</code> (<code>sleep(ms)</code>) → <code>TERMINATED</code>. Một Thread chỉ <code>start()</code> được <b>một lần</b>.</p>
<p><b>Concurrency</b> (một đầu bếp luân phiên trông hai nồi) khác <b>parallelism</b> (hai đầu bếp cùng lúc). Các luồng cùng tiến trình có stack riêng và dùng chung đối tượng trên heap.</p>
${TK('<code>Thread.sleep(100)</code> trong main có bảo đảm worker xong không?','Không. Nó chỉ tạm dừng main và không nhả monitor đang giữ. Dùng <code>t.join()</code> để chờ đúng worker đó. <code>sleep</code> và <code>join</code> có thể ném <code>InterruptedException</code>.')}`,'4 · Multi-threading'],

['pool','ExecutorService, Runnable, Callable, Future',`
${SIT('Hai việc tải A và B gửi vào pool. B xong ở mốc 20 ms, A xong ở 200 ms. Main in kết quả bằng <code>get()</code> theo thứ tự A rồi B.')}
${J(`ExecutorService pool = Executors.newFixedThreadPool(2);
try {
  Callable<String> a = () -> { Thread.sleep(200); return "A"; };
  Callable<String> b = () -> "B";
  Future<String> fa = pool.submit(a);
  Future<String> fb = pool.submit(b);
  System.out.println(fa.get());   // A
  System.out.println(fb.get());   // B
} finally {
  pool.shutdown();
}`)}
<p>Dù việc nào xong trước, khi cả hai thành công thì main in <b>A rồi B</b>, vì <code>fa.get()</code> chặn đến khi A xong, sau đó <code>fb.get()</code> lấy kết quả B đã có.</p>
<ul><li><b>Pool</b> quản lý worker và hàng chờ. <code>newFixedThreadPool(2)</code> tái sử dụng tối đa <b>hai</b> worker chạy đồng thời; việc dư chờ trong hàng đợi không giới hạn dung lượng.</li>
<li><b>Runnable</b>: <code>run()</code> trả <code>void</code>, không khai báo checked exception. <code>execute</code> không trả kết quả theo dõi. <code>submit(Runnable)</code> trả <code>Future&lt;?&gt;</code>, <code>get()</code> trả <code>null</code> khi xong bình thường.</li>
<li><b>Callable&lt;V&gt;</b>: <code>call()</code> trả kiểu V và có thể ném checked exception. <code>Future&lt;V&gt;</code> cho biết hoàn tất chưa, lấy kết quả, hoặc hủy.</li>
<li><code>get()</code> có thể chặn luồng gọi; ném <code>ExecutionException</code> khi tác vụ thất bại (nguyên nhân thật ở <code>getCause()</code>), <code>CancellationException</code> khi đã hủy; <code>get(timeout, unit)</code> giới hạn chờ. Gọi <code>get()</code> hai lần <b>không chạy lại</b> tác vụ.</li>
<li><code>shutdown()</code> ngừng nhận việc mới, việc đã nhận chạy tiếp, <b>không chờ</b> (non-blocking). <code>awaitTermination</code> chờ pool dừng. <code>shutdownNow()</code> cố interrupt việc đang chạy. Bỏ <code>shutdown()</code> thì luồng của fixed pool có thể vẫn sống, JVM chưa thoát.</li>
<li><code>invokeAll(tasks)</code> <b>chờ</b> cả nhóm và trả <code>List&lt;Future&gt;</code> theo thứ tự danh sách đầu vào; <code>invokeAny</code> lấy một kết quả thành công.</li>
<li>Pool giúp tái sử dụng luồng, xếp hàng tác vụ, giới hạn số chạy đồng thời thay vì tự tạo nhiều Thread.</li>
<li>Server Echo TCP: vòng <code>accept()</code> giao mỗi <code>Socket</code> cho worker của pool để tiếp tục nhận kết nối.</li></ul>
<div class="trap"><b>Bẫy:</b> <code>submit</code> từng task rồi <code>shutdown()</code> và đọc <code>counter.get()</code> ngay → có thể nhỏ hơn tổng vì main không chờ task (đề DCK câu 20). Muốn chờ phải dùng <code>invokeAll</code> hoặc <code>get()</code>.</div>
${TK('gọi <code>fa.get()</code> hai lần có chạy lại tác vụ A không?','Không. Cả hai lần lấy kết quả của cùng một tác vụ đã gửi. Gọi <code>submit</code> lần nữa mới gửi thêm việc.')}`,'4 · Multi-threading'],

['race','Race condition, synchronized, volatile',`
${SIT('Bộ đếm <code>count = 0</code>. Hai luồng đều chạy <code>count++</code> một lần.')}
<table><tr><th>Bước</th><th>Luồng A</th><th>Luồng B và số chung</th></tr>
<tr><td>1</td><td>Đọc count, thấy 0</td><td>Vẫn 0.</td></tr>
<tr><td>2</td><td>Tính ra 1</td><td>B đọc count, cũng thấy 0.</td></tr>
<tr><td>3</td><td>Ghi 1</td><td>B đã có giá trị đọc là 0.</td></tr>
<tr><td>4</td><td>Xong</td><td>B tính 0+1 và ghi 1 → số chung cuối là <b>1</b>.</td></tr></table>
<p><code>count++</code> gồm đọc, cộng, ghi. Hai luồng xen giữa làm mất một lần tăng: <b>race condition</b> (lost update).</p>
${J(`class BoDem {
  private int count;
  synchronized void tang() { count++; }
  synchronized int xem() { return count; }
}`)}
<p><code>synchronized</code> (instance method) lấy <b>monitor của <code>this</code></b>: một luồng giữ khóa trong lúc chạy <code>tang()</code>. Hai tác vụ dùng cùng đối tượng thì loại trừ lẫn nhau. Sau khi chờ cả hai qua <code>join()</code>, main đọc được 2.</p>
<table><tr><th>Vấn đề</th><th>Cách xử lý</th></tr>
<tr><td>Luồng không thấy cờ dừng</td><td><code>volatile boolean stop</code> giúp quan sát lần ghi của luồng khác. <b>volatile một mình không làm <code>count++</code> nguyên tử</b>.</td></tr>
<tr><td>Tăng đúng một số chung</td><td><code>AtomicInteger.incrementAndGet()</code> hoặc cùng khóa <code>synchronized</code>. <code>static synchronized</code> khóa trên đối tượng lớp.</td></tr>
<tr><td>Cần điều khiển cách lấy khóa</td><td><code>ReentrantLock</code> (nhả trong <code>finally</code>); <code>ReadWriteLock</code> cho nhiều lượt đọc song song.</td></tr>
<tr><td>A giữ X chờ Y, B giữ Y chờ X</td><td><b>Deadlock</b>. Chọn thứ tự lấy khóa thống nhất (luôn X rồi Y).</td></tr></table>
<div class="trap"><b>Bẫy tinh vi (đề tự tạo):</b> mỗi phương thức <code>synchronized</code> riêng lẻ chưa làm cả chuỗi “cập nhật rồi đọc” nguyên tử. Nếu tách <code>add()</code> và <code>value()</code> thành hai lời gọi, lần cập nhật khác có thể xen giữa nên cả hai tác vụ có thể cùng thấy 10. Trong <code>Quota.take()</code>, kiểm tra và trừ nằm trong <b>một</b> phương thức synchronized nên chỉ có hai output: <code>true/false/1</code> hoặc <code>false/true/0</code>.</div>
${TK('đổi <code>count</code> sang <code>volatile int</code>, giữ <code>count++</code>. Kết quả có luôn là 2?','Không. Hai luồng vẫn có thể cùng đọc 0 trước lần ghi đầu tiên. Cần bảo vệ cả chuỗi đọc–tăng–ghi.')}`,'4 · Multi-threading'],

/* ================= 5. TESTING ================= */
['ep','Phân lớp tương đương và giá trị biên',`
${SIT('<code>canBorrow(n, overdue, level)</code> cho mượn khi đang mượn dưới 5 cuốn, không có sách quá hạn và hạng thành viên từ 1 trở lên. Số đang mượn hoặc hạng âm là dữ liệu không hợp lệ.')}
<h3>Phân lớp tương đương</h3>
<p>Giữ <code>overdue=false, level=3</code>, chỉ <code>n</code> thay đổi. Chọn <b>một đại diện</b> mỗi nhóm.</p>
<table><tr><th>Nhóm của n</th><th>Đại diện</th><th>Kỳ vọng</th></tr>
<tr><td>n &lt; 0</td><td>−1</td><td>Dữ liệu không hợp lệ</td></tr>
<tr><td>0 ≤ n &lt; 5</td><td>2</td><td>true</td></tr>
<tr><td>n ≥ 5</td><td>7</td><td>false</td></tr></table>
<h3>Phân tích giá trị biên</h3>
<p>Giữ bộ danh định (2, false, 3) cho true. Đổi <b>từng</b> tham số, xét sát dưới, đúng ngưỡng, sát trên; các tham số còn lại giữ danh định để thấy riêng tác động của biên.</p>
<table><tr><th>Biên / biến</th><th>Giá trị thử</th><th>Kỳ vọng theo thứ tự</th></tr>
<tr><td>n biên hợp lệ tại 0</td><td>−1, 0, 1</td><td>Không hợp lệ, true, true</td></tr>
<tr><td>n đổi kết quả tại 5</td><td>4, 5, 6</td><td>true, false, false</td></tr>
<tr><td>level biên tại 0 và 1</td><td>−1, 0, 1, 2</td><td>Không hợp lệ, false, true, true</td></tr>
<tr><td>overdue</td><td>true (n=2, level=3)</td><td>false</td></tr></table>
<p>Nếu lập trình viên viết nhầm <code>n &lt;= 5</code>, test với 5 phát hiện được vì chương trình trả true. Một test case cần <b>đầu vào, điều kiện thực thi, kết quả kỳ vọng</b>.</p>
<div class="tip"><b>Quy trình ghi bài:</b> (1) liệt kê tham số và miền; (2) lập bảng lớp hợp lệ / không hợp lệ; (3) chọn đại diện/biên; (4) lập bảng ca kiểm thử có cột kết quả mong đợi và mục đích; (5) đánh dấu ca chuẩn.</div>
${TK('chỉ thử n = 2 và n = 7 có phát hiện nhầm <code>&lt;= 5</code> không?','Không. Hai biểu thức cùng đúng tại 2 và cùng sai tại 7. Đúng biên 5 mới phân biệt.')}`,'5 · Testing và Refactoring'],

['pair','Kiểm thử tổ hợp (pairwise) và JUnit',`
${SIT('Màn hình có ba thiết lập, mỗi thiết lập hai giá trị: A giao diện (0 sáng, 1 tối), B ngôn ngữ (0 Việt, 1 Anh), C cỡ chữ (0 thường, 1 lớn).')}
<p>Kiểm thử hết tổ hợp cần 2×2×2 = <b>8</b> ca. Với <b>pairwise</b>, mỗi cặp tham số bất kỳ chỉ cần thấy đủ <code>00, 01, 10, 11</code> ở ít nhất một ca.</p>
<table><tr><th>Ca</th><th>A B C</th><th>Cấu hình</th></tr>
<tr><td>1</td><td>0 0 0</td><td>Sáng, Việt, thường</td></tr><tr><td>2</td><td>0 1 1</td><td>Sáng, Anh, lớn</td></tr>
<tr><td>3</td><td>1 0 1</td><td>Tối, Việt, lớn</td></tr><tr><td>4</td><td>1 1 0</td><td>Tối, Anh, thường</td></tr></table>
<p>Đọc riêng cột A,C: 00, 01, 11, 10. Kiểm tra tương tự A,B và B,C. <b>t-way</b> mở rộng sang bộ gồm t tham số. Nếu chỉ một số cấu hình hợp lệ, xác định ràng buộc trước.</p>
<div class="trap"><b>Giới hạn:</b> bộ pairwise trên không chứa 111. Lỗi chỉ xảy ra khi đủ cả ba điều kiện có thể bị bỏ sót dù mọi cặp đã được phủ.</div>
<h3>Ví dụ đề tự tạo 2 · Bài 3</h3>
<p>Mỗi tham số có 2 lớp (đạt/không đạt) nên cần ít nhất <b>4 ca</b> để phủ 4 tổ hợp của một cặp; có ít nhất một ca trả true.</p>
${J(`@Test
void namCuonThiTuChoi() {
  assertFalse(canBorrow(5, false, 3));
}`)}
<p><code>@Test</code> đánh dấu test. <code>assertEquals(expected, actual)</code> so giá trị, <code>assertSame</code> kiểm tra cùng đối tượng, <code>assertThrows</code> kiểm tra ngoại lệ, <code>@BeforeEach</code> tạo dữ liệu riêng cho từng test.</p>
${TK('bộ pairwise trên có chạy cấu hình 111 không?','Không. Dù mọi cặp đã được phủ, lỗi cần đúng cả ba điều kiện vẫn có thể bị bỏ sót.')}`,'5 · Testing và Refactoring'],

['smell','Code smell và Refactoring',`
${SIT('Ứng dụng tính phí nếu khách từ 18 tuổi và tài khoản đang hoạt động; ai khác tính 0. Code chạy đúng nhưng điều kiện lẫn trong phép tính.')}
${J(`// Before
static int phiCu(int tuoi, boolean hoatDong, int phi) {
  return tuoi >= 18 && hoatDong ? phi : 0;
}
// After
static int phiMoi(int tuoi, boolean hoatDong, int phi) {
  return duDieuKien(tuoi, hoatDong) ? phi : 0;
}
static boolean duDieuKien(int tuoi, boolean hoatDong) {
  return tuoi >= 18 && hoatDong;
}`)}
<p>Ba bộ (17,true,10), (18,true,10), (18,false,10) trước và sau đều trả 0, 10, 0. Đây là <b>Extract Method</b> (dùng để Decompose Conditional). <b>Refactoring giữ hành vi quan sát được</b>: kết quả, ngoại lệ, tác động thấy được.</p>
<table><tr><th>Code smell</th><th>Phép sửa</th></tr>
<tr><td>Tên khó hiểu, hàm dài, hàm bọc thừa</td><td>Rename Method; Extract Method; Inline Method.</td></tr>
<tr><td>Nhiều tham số đi cùng nhau</td><td>Introduce Parameter Object (gom phố, quận, mã bưu chính vào <code>Address</code>).</td></tr>
<tr><td>Số ẩn nghĩa / thuộc tính sai lớp</td><td>Đặt tên hằng <code>MIN_AGE</code>; Move Field; Encapsulate Field.</td></tr>
<tr><td>Một lớp nhiều việc, mã lặp ở lớp con</td><td>Extract Class; Pull Up Method; Extract Interface.</td></tr>
<tr><td>Nhiều nhánh theo loại / cờ boolean</td><td>Replace Conditional with Polymorphism (Strategy), hoặc Decorator khi tùy chọn kết hợp độc lập.</td></tr></table>
<h3>Mẫu trả lời Bài 4 (if/else theo loại)</h3>
<ol><li><b>Smell:</b> chuỗi if/else if (vi phạm OCP: thêm loại mới phải sửa hàm), trộn trách nhiệm (SRP), magic string dễ gõ sai, <code>level.equals</code> có thể NPE, loại lạ bị bỏ âm thầm.</li>
<li><b>Refactor:</b> interface chung (<code>PaymentStrategy</code>/<code>LogHandler</code>), mỗi loại một lớp (hoặc ánh xạ <code>Map&lt;String, Handler&gt;</code>); lớp điều phối chỉ tra cứu và gọi.</li>
<li><b>Mở rộng:</b> thêm MOMO/VNPAY = thêm lớp mới và đăng ký ở nơi cấu hình; không sửa lớp cũ → không hồi quy, dễ test từng lớp.</li></ol>
${TK('đổi nhầm <code>tuoi &gt;= 18</code> thành <code>tuoi &gt; 18</code> lúc tách hàm thì sao?','Khách 18 tuổi bị tính 0 thay vì 10. Đây là thay đổi hành vi; test đúng biên sẽ phát hiện.')}`,'5 · Testing và Refactoring'],

/* ================= 6. TỰ HỌC ================= */
['mvc','JavaFX và MVC: bấm nút thì ai xử lý?',`
${SIT('Lan bấm Mượn ở dòng sách Java. Tài khoản đã mượn 5 cuốn nên màn hình cần báo “Đã đạt giới hạn”.')}
<table><tr><th>Thành phần</th><th>Việc</th></tr>
<tr><td><b>View</b></td><td>Hiển thị nút Mượn và dòng trạng thái; biết sách đang chọn.</td></tr>
<tr><td><b>Controller</b></td><td>Nhận sự kiện bấm nút, gọi dịch vụ mượn với người dùng và mã sách, đưa kết quả lên View.</td></tr>
<tr><td><b>Model</b></td><td>Áp dụng quy tắc mượn (kiểm tra số sách, sức chứa), trả kết quả “bị từ chối”. Quy tắc 5 cuốn kiểm thử riêng không cần mở cửa sổ.</td></tr></table>
<p>JavaFX: <code>Stage</code> là cửa sổ, <code>Scene</code> là nội dung, <code>Node</code> là phần tử (nút, nhãn), <code>VBox</code> sắp node dọc. FXML khai báo bố cục, CSS định kiểu, Scene Builder hỗ trợ vẽ. Vòng đời: <code>init()</code> → <code>start(Stage)</code> → <code>stop()</code>.</p>
${J(`// Inside start(Stage stage)
Label trangThai = new Label("San sang");
Button nut = new Button("Muon");
nut.setOnAction(event -> trangThai.setText("Da dat gioi han"));
VBox goc = new VBox(8, nut, trangThai);
stage.setScene(new Scene(goc, 330, 160));
stage.show();`)}
<p>Tác vụ mạng/đọc tệp lâu chạy ở luồng nền; cập nhật node qua JavaFX Application Thread, ví dụ <code>Platform.runLater</code>.</p>
${TK('đổi giới hạn từ 5 lên 6 thì sửa ở đâu?','Sửa quy tắc nghiệp vụ trong Model. View vẫn hiển thị theo kết quả nhận được; Controller vẫn điều phối lời gọi.')}`,'6 · Chủ đề tự học'],

['persist','Lưu dữ liệu: Serialization, JSON, SQLite',`
${SIT('Hồ sơ có tên Lan và cache tạm bằng 17. Mở lại cần giữ tên; cache có thể tạo lại.')}
${J(`class HoSo implements java.io.Serializable {
  private static final long serialVersionUID = 1L;
  final String ten;
  transient int cache;
  HoSo(String ten) { this.ten = ten; }
}`)}
<p>Ghi bằng <code>ObjectOutputStream.writeObject(hoSo)</code>, đọc bằng <code>ObjectInputStream.readObject()</code>. Đọc lại hồ sơ ten="Lan", cache=17 được tên Lan và <b>cache = 0</b> (<code>transient</code> bị bỏ qua, nhận mặc định của kiểu). Field <code>static</code> thuộc lớp nên không ghi theo đối tượng. <code>serialVersionUID</code> hỗ trợ kiểm tra tương thích. Đối tượng liên quan cũng phải tuần tự hóa được: thêm <code>private Object cache = new Object()</code> sẽ ném <code>NotSerializableException</code>.</p>
<p><code>ByteArrayOutputStream</code> + <code>ObjectOutputStream</code> giữ dữ liệu tuần tự hóa ở dạng byte trong bộ nhớ (round trip).</p>
<h3>JSON và cơ sở dữ liệu</h3>
<p>JSON biểu diễn dữ liệu dạng văn bản: <code>{"ten":"Lan"}</code>. SQLite lưu các hàng trong một tệp; <b>JDBC</b> là API Java để kết nối và truy vấn qua driver.</p>
${J(`String sql = "SELECT ten FROM ho_so WHERE ma = ?";
try (Connection c = DriverManager.getConnection("jdbc:sqlite:app.db");
     PreparedStatement q = c.prepareStatement(sql)) {
  q.setInt(1, 42);
  try (ResultSet rows = q.executeQuery()) {
    if (rows.next()) System.out.println(rows.getString("ten"));
  }
}`)}
<p><code>setInt(1, 42)</code> gắn 42 vào dấu hỏi đầu tiên. <code>executeQuery()</code> trả các dòng; <code>executeUpdate()</code> trả số dòng bị tác động.</p>
<div class="tip"><b>Thiết kế:</b> tầng nghiệp vụ dùng <code>TicketRepository</code>/<code>HistoryRepository</code> (interface); <code>StorageFactory</code> (Abstract Factory) tạo cặp kho tệp hoặc cặp kho SQLite để hai kho luôn cùng phương thức lưu.</div>
${TK('lần đọc sau có thấy cache=17 không?','Với serialization mặc định, không: cache là transient nên nhận 0.')}`,'6 · Chủ đề tự học'],

['net','Lập trình mạng: client, server, TCP',`
${SIT('Client gửi dòng PING tới server trong máy, cổng 5000. Server đọc rồi gửi lại chính nó (echo).')}
<ol><li>IP xác định địa chỉ đầu nhận; cổng 5000 xác định nơi ứng dụng nghe. Server gọi <code>accept()</code> và nhận một <code>Socket</code> riêng cho kết nối.</li>
<li>Client ghi PING, gửi xuống dòng và <code>flush()</code>. Server dùng <code>readLine()</code> lấy một dòng hoàn chỉnh.</li>
<li>Server ghi phản hồi, xuống dòng, <code>flush()</code>. Client <code>readLine()</code> nhận. Hai bên đóng luồng và socket khi xong.</li></ol>
<p>Nếu hai bên cùng <code>readLine()</code> trước thì cả hai có thể <b>chờ mãi</b>. Nếu quên xuống dòng hoặc dữ liệu còn trong bộ đệm, phía đọc vẫn chờ: <code>flush()</code> đẩy byte ra, còn <code>readLine()</code> cần dấu hết dòng hoặc hết luồng. Nhiều client: giao cho các worker của pool.</p>
<table><tr><th>Khái niệm</th><th>Ý chính</th></tr>
<tr><td>TCP</td><td>Bắt tay SYN, SYN-ACK, ACK. Dữ liệu tới ứng dụng dạng luồng byte có thứ tự; giao thức echo tự quy ước xuống dòng kết thúc thông điệp.</td></tr>
<tr><td>UDP</td><td>Gửi từng datagram; có thể thiếu gói hoặc nhận B trước A.</td></tr>
<tr><td>REST qua HTTP</td><td>Ví dụ <code>GET /tai-lieu/42</code>; yêu cầu/phản hồi HTTP, thường dữ liệu JSON.</td></tr></table>
<p>Mô hình TCP/IP: tầng ứng dụng, vận chuyển, Internet, truy cập mạng. HTTP ở tầng ứng dụng; TCP và UDP ở tầng vận chuyển.</p>`,'6 · Chủ đề tự học'],

/* ================= 7. TÍCH HỢP ================= */
['maven','Maven, logging, Checkstyle, CI/CD',`
${SIT('Bạn thêm quy tắc “đủ 5 cuốn thì từ chối”. Máy bạn chạy được, nhưng nhóm cần cùng một cách tải thư viện, chạy test và tạo tệp phát hành.')}
<table><tr><th>Việc cần làm</th><th>Công cụ</th></tr>
<tr><td>Cùng cấu hình build</td><td><b>Maven</b> đọc <code>pom.xml</code> (phiên bản, dependency). <code>mvn package</code> chạy tới pha đóng gói, qua compile và test. <code>mvn install</code> còn đưa kết quả vào kho Maven cục bộ. <code>mvn verify</code> đi qua test, package rồi verify (nơi gắn Checkstyle).</td></tr>
<tr><td>Thấy chương trình đã làm gì</td><td><b>SLF4J</b> là API logging, <b>Logback</b> xử lý ghi log. Khi ngưỡng là WARN, mức INFO bị lọc.</td></tr>
<tr><td>Kiểm tra quy tắc viết mã</td><td><b>Checkstyle</b> phân tích mã mà không chạy chương trình (vd bắt thiếu khoảng trắng). Độ phức tạp vòng đo số đường đi độc lập qua luồng điều khiển.</td></tr>
<tr><td>Tự chạy khi gửi mã</td><td><b>CI</b> tự build và test trên mỗi pull request. GitHub Actions: sự kiện kích hoạt workflow, job chạy trên runner và chứa các step; lưu JAR làm artifact.</td></tr></table>
<p><b>Continuous Delivery</b> giữ bản dựng sẵn sàng phát hành. <b>Continuous Deployment</b> tự triển khai các thay đổi đạt điều kiện.</p>
<h3>Lệnh nào cho câu hỏi CI?</h3>
<p>Unit test ở phase <code>test</code>, Checkstyle ở phase <code>verify</code>: lệnh chạy cả hai và đóng gói là <code>mvn verify</code> (không phải <code>compile</code>, <code>test</code> hay <code>package</code>).</p>
${TK('ca “5 cuốn thì từ chối” fail khi chạy <code>mvn package</code>, Maven thường làm gì?','Báo build fail ở pha test và dừng trước pha đóng gói (với cấu hình chạy test và không bỏ qua lỗi).')}
<h3>Tra bài giảng gốc</h3>
<ul><li>Java và OOP: Bài 1, 2, 4, 5.1, 5.2. Thiết kế, đa luồng, kiểm thử: Bài 6.1, 6.2, 7, 8.1, 8.2.</li>
<li>Tự học: JavaFX/MVC/Serialization, Lập trình mạng. Tích hợp: Bài 9; đọc thêm Effective Java của Joshua Bloch.</li></ul>`,'7 · Tích hợp và triển khai']
];
