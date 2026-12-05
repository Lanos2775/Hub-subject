/* =====================================================================
   ĐỀ TRẮC NGHIỆM TỔNG HỢP 2 (loại đề: chỉ trắc nghiệm) · 32 câu
   Chủ đề mới so với Đề 1, độ khó nhỉnh hơn: khởi tạo static/instance, default method,
   nạp chồng + boxing/varargs, equals/hashCode, finally/return, serialization, suppressed,
   khóa theo đối tượng vs theo lớp, invokeAll/Future, enum Singleton, Decorator, ISP/OCP,
   phân lớp tương đương, pairwise, code smell, UML phụ thuộc, protected liên package.
   Output và lỗi biên dịch của các đoạn code đều đã chạy kiểm chứng bằng Java 21.
   Dùng lại hàm QP (đã khai báo trong exams-mc.js; nạp file này SAU exams-mc.js).
   ===================================================================== */
const M2G1='Đoạn code 1 · Khởi tạo, default method, so sánh chuỗi, nạp chồng (Câu 1–7)';
const M2C1=`interface Flyer { default String move() { return "fly"; } }
interface Swimmer { default String move() { return "swim"; } }
class Duck implements Flyer, Swimmer {
  public String move() { return Flyer.super.move() + "+" + Swimmer.super.move(); }
}
class Base {
  static { System.out.print("Bs "); }
  { System.out.print("Bi "); }
  Base() { System.out.print("Bc "); }
}
class Derived extends Base {
  static { System.out.print("Ds "); }
  { System.out.print("Di "); }
  Derived() { System.out.print("Dc "); }
}
class Outer {
  int v = 1;
  class In { int get() { return v; } }
  static class SN { int get() { return 0; } }
}
public class Main {
  static String f(int... x) { return "var"; }
  static String f(long x) { return "long"; }
  static String f(Integer x) { return "Integer"; }
  static String f(Object x) { return "Object"; }
  public static void main(String[] args) {
    new Derived();
    new Derived();
    System.out.println();
    System.out.println(new Duck().move());
    String a = "hi", b = "hi", c = new String("hi");
    System.out.println((a == b) + " " + (a == c) + " " + (a == c.intern()) + " " + a.equals(c));
    System.out.println(f(5) + " " + f((short) 5) + " " + f(5, 6) + " " + f("s"));
  }
}`;
const M2G2='Đoạn code 2 · finally, raw type, serialization, try-with-resources (Câu 8–14)';
const M2C2=`class User implements Serializable { String name; transient String pwd; int n; }
class Bad implements AutoCloseable {
  public void close() { throw new IllegalStateException("close"); }
}
public class Main {
  static int g1() { int x = 1; try { x = 2; return x; } finally { x = 3; } }
  static void g2() {
    try { throw new RuntimeException("a"); }
    catch (RuntimeException e) { throw new IllegalStateException("b"); }
    finally { System.out.print("F "); }
  }
  static <T extends Comparable<T>> T max(T a, T b) { return a.compareTo(b) >= 0 ? a : b; }
  public static void main(String[] args) throws Exception {
    System.out.println(g1());
    try { g2(); } catch (Exception e) { System.out.println(e.getMessage()); }
    List<String> ls = new ArrayList<>();
    List raw = ls;
    raw.add(1);
    try { String s = ls.get(0); } catch (ClassCastException e) { System.out.println("CCE"); }
    ByteArrayOutputStream bo = new ByteArrayOutputStream();
    try (ObjectOutputStream oo = new ObjectOutputStream(bo)) {
      User u = new User(); u.name = "n"; u.pwd = "p"; u.n = 5;
      oo.writeObject(u);
    }
    User r = (User) new ObjectInputStream(new ByteArrayInputStream(bo.toByteArray())).readObject();
    System.out.println(r.name + " " + r.pwd + " " + r.n);
    try (Bad x = new Bad()) { throw new RuntimeException("body"); }
    catch (Exception e) { System.out.println(e.getMessage() + " " + e.getSuppressed().length); }
  }
}`;
const M2G3='Đoạn code 3 · Khóa, invokeAll, Future, Runnable/Callable (Câu 15–20)';
const M2C3=`class Counter {
  static int n;
  synchronized void inc() { n++; }
}
// trong main (throws Exception)
Counter c1 = new Counter(), c2 = new Counter();
Thread x1 = new Thread(() -> { for (int i = 0; i < 200000; i++) c1.inc(); });
Thread x2 = new Thread(() -> { for (int i = 0; i < 200000; i++) c2.inc(); });
x1.start(); x2.start();
x1.join();  x2.join();
System.out.println(Counter.n);

ExecutorService pool = Executors.newFixedThreadPool(3);
List<Callable<String>> ts = List.of(
  () -> { Thread.sleep(200); return "slow"; },
  () -> "fast",
  () -> { Thread.sleep(100); return "mid"; });
for (Future<String> f : pool.invokeAll(ts)) System.out.print(f.get() + " ");

Future<String> sl = pool.submit(() -> { Thread.sleep(500); return "x"; });
try { sl.get(50, TimeUnit.MILLISECONDS); }
catch (TimeoutException e) { System.out.println("timeout"); }
pool.shutdown();`;

EX.push({id:'mc2',kind:'mc',name:'Đề trắc nghiệm tổng hợp 2 (32 câu)',
desc:'Chỉ trắc nghiệm, chủ đề mới và khó hơn Đề 1: khởi tạo static/instance, nạp chồng boxing/varargs, finally, serialization, khóa theo đối tượng, Future/invokeAll, Singleton enum, Decorator, ISP/OCP, phân lớp tương đương, pairwise, code smell, UML.',
qs:[
/* ===================== ĐOẠN CODE 1 (Câu 1–7) ===================== */
...GR(M2G1,M2C1,[
QP('Output của chương trình (đoạn code 1) là gì?',
 'Bs Ds Bi Bc Di Dc Bi Bc Di Dc<br>fly+swim<br>true false true true<br>long long var Object',
 ['Bs Ds Bi Bc Di Dc Bs Ds Bi Bc Di Dc<br>fly+swim<br>true false true true<br>long long var Object','Bs Ds Bi Bc Di Dc Bi Bc Di Dc<br>fly+swim<br>true true true true<br>long long var Object','Bs Ds Bi Bc Di Dc Bi Bc Di Dc<br>fly+swim<br>true false true true<br>Integer Integer var Object'],2,
 '<b>Dòng 1:</b> khối <code>static</code> chạy <i>một lần</i> khi lớp được nạp (cha trước, con sau); mỗi lần <code>new</code> chạy: initializer instance cha → constructor cha → initializer instance con → constructor con.<br><b>Dòng 3:</b> <code>a == b</code> true (cùng chuỗi trong string pool); <code>new String("hi")</code> tạo đối tượng mới nên <code>a == c</code> false; <code>intern()</code> trả về đối tượng trong pool → true; <code>equals</code> so nội dung → true.<br><b>Dòng 4:</b> chọn phương thức theo 3 pha: (1) không boxing/varargs: <code>f(5)</code> và <code>f((short) 5)</code> khớp <code>f(long)</code> nhờ <i>mở rộng</i> kiểu; (2) có boxing; (3) varargs: <code>f(5, 6)</code>; <code>f("s")</code> → Object.'),
QP('Xóa phương thức <code>move()</code> khỏi lớp <code>Duck</code> (lớp để trống <code>class Duck implements Flyer, Swimmer {}</code>). Điều gì xảy ra?',
 'Lỗi biên dịch: <code>Duck</code> thừa hưởng hai default method trùng chữ ký nên bắt buộc phải tự ghi đè',
 ['Biên dịch được; <code>move()</code> dùng bản của interface khai báo đầu tiên trong mệnh đề <code>implements</code>','Biên dịch được; <code>move()</code> dùng bản của interface khai báo sau cùng, vì bản sau ghi đè bản trước','Biên dịch được nhưng lời gọi <code>new Duck().move()</code> ném <code>AbstractMethodError</code> lúc chạy vì không rõ thân phương thức'],0,
 'Hai default method trùng chữ ký từ hai interface độc lập gây xung đột (“diamond”); Java không tự chọn mà yêu cầu lớp con ghi đè và (nếu muốn) gọi <code>Flyer.super.move()</code> / <code>Swimmer.super.move()</code> như trong đoạn code.'),
QP('Sửa <code>SN.get()</code> thành <code>return v;</code>. Điều gì xảy ra? (<code>In.get()</code> giữ nguyên <code>return v;</code>)',
 'Lỗi biên dịch ở <code>SN.get()</code>: lớp static không có đối tượng <code>Outer</code> để truy cập <code>v</code>; <code>In.get()</code> vẫn hợp lệ',
 ['Biên dịch được; <code>SN</code> truy cập được <code>v</code> vì nó là thành viên của <code>Outer</code> và được <code>Outer</code> cấp quyền','Lỗi biên dịch ở cả <code>SN.get()</code> lẫn <code>In.get()</code>, vì lớp lồng không được dùng field của lớp ngoài','Biên dịch được nhưng <code>SN.get()</code> luôn trả 0 vì <code>v</code> của lớp lồng static chưa được khởi tạo'],3,
 'Lớp <b>inner</b> (không static) gắn với một đối tượng <code>Outer</code> nên đọc được <code>v</code>. Lớp <b>static nested</b> không gắn với đối tượng nào → “non-static variable v cannot be referenced from a static context”.'),
QP('Lớp <code>P</code> chỉ ghi đè <code>equals(Object)</code> (so sánh field <code>x</code>) mà không ghi đè <code>hashCode()</code>. Thêm hai đối tượng <code>new P(1)</code> vào một <code>HashSet&lt;P&gt;</code>. Nhận định nào đúng?',
 'Vi phạm hợp đồng equals–hashCode: hai đối tượng bằng nhau có mã băm khác nhau nên có thể thành 2 phần tử',
 ['HashSet chứa đúng 1 phần tử, vì HashSet dùng <code>equals()</code> để loại bỏ các phần tử trùng nhau','Lỗi biên dịch, vì ghi đè <code>equals()</code> thì bắt buộc phải ghi đè cả <code>hashCode()</code>','HashSet chứa đúng 2 phần tử, vì HashSet chỉ so sánh địa chỉ đối tượng chứ không gọi <code>equals()</code>'],1,
 'HashSet trước hết dùng <code>hashCode()</code> để chọn bucket, chỉ khi cùng bucket mới gọi <code>equals()</code>. <code>hashCode()</code> mặc định dựa trên danh tính nên hai đối tượng “bằng nhau” thường rơi vào bucket khác nhau và cùng được lưu. Quy ước: <code>a.equals(b)</code> ⇒ cùng <code>hashCode()</code>. Trình biên dịch không ép.'),
QP('Xóa <code>f(long x)</code> khỏi lớp <code>Main</code> (còn <code>f(int...)</code>, <code>f(Integer)</code>, <code>f(Object)</code>). Lời gọi <code>f(5)</code> trả về gì?',
 '"Integer"',
 ['"var"','"Object"','Lỗi biên dịch: mơ hồ giữa <code>f(Integer)</code> và <code>f(Object)</code>'],2,
 'Pha 1 (không boxing) không có ứng viên. Pha 2 (cho phép boxing): <code>f(Integer)</code> và <code>f(Object)</code> đều áp dụng được, nhưng <code>Integer</code> cụ thể hơn <code>Object</code> nên được chọn. Varargs chỉ là pha 3, dùng sau cùng.'),
QP('Cho <code>final int[] arr = {1, 2};</code>. Dòng nào gây lỗi biên dịch?',
 '<code>arr = new int[1];</code>',
 ['<code>arr[0] = 9;</code>','<code>arr[1]++;</code>','<code>int n = arr.length;</code>'],0,
 '<code>final</code> với biến tham chiếu chỉ cố định <i>tham chiếu</i>, không cố định nội dung đối tượng/mảng. Gán lại <code>arr</code> bị cấm (“cannot assign a value to final variable”); sửa phần tử thì được.'),
QP('Trong <code>main</code> (static) viết <code>Outer.In i = new Outer.In();</code>. Điều gì xảy ra?',
 'Lỗi biên dịch: lớp inner cần đối tượng <code>Outer</code> bao ngoài, phải viết <code>new Outer().new In()</code>',
 ['Biên dịch được vì <code>In</code> là thành viên của <code>Outer</code> nên có thể tạo trực tiếp qua tên lớp ngoài','Biên dịch được nhưng <code>i.get()</code> trả 0 vì <code>v</code> thuộc đối tượng <code>Outer</code> chưa tồn tại','Lỗi biên dịch vì lớp lồng chỉ được phép khai báo là static, không được non-static'],1,
 'Mỗi đối tượng inner giữ tham chiếu ngầm tới một đối tượng ngoài: “an enclosing instance that contains Outer.In is required”. Lớp lồng non-static hoàn toàn hợp lệ.')
]),

/* ===================== ĐOẠN CODE 2 (Câu 8–14) ===================== */
...GR(M2G2,M2C2,[
QP('Output của <code>main</code> (đoạn code 2) là gì?',
 '2<br>F b<br>CCE<br>n null 5<br>body 1',
 ['3<br>F b<br>CCE<br>n null 5<br>body 1','2<br>F b<br>CCE<br>n p 5<br>body 1','2<br>F b<br>CCE<br>n null 5<br>close 0'],1,
 '<code>g1()</code>: giá trị trả về (2) được chốt trước khi <code>finally</code> chạy; <code>x = 3</code> không ảnh hưởng. <code>g2()</code>: in “F ” trong finally rồi ngoại lệ mới “b” được ném. <code>transient</code> bị bỏ qua khi ghi → đọc lại <code>pwd</code> = null. try-with-resources: ngoại lệ của thân (“body”) là chính, ngoại lệ ở <code>close()</code> được gắn vào <b>suppressed</b> (1 phần tử).'),
QP('Vì sao <code>raw.add(1)</code> không bị lỗi biên dịch, còn lỗi lại xuất hiện ở <code>ls.get(0)</code>?',
 'Raw type tắt kiểm tra generics; sau type erasure <code>add</code> nhận <code>Object</code>, còn <code>get(0)</code> bị chèn <code>(String)</code> nên lỗi ở đó',
 ['Trình biên dịch bỏ sót lỗi do một lỗi của <code>javac</code>; JVM sẽ ném <code>ClassCastException</code> ngay tại dòng <code>raw.add(1)</code>','<code>ArrayList</code> lưu mọi phần tử dưới dạng <code>Object</code> nên <code>get(0)</code> trả về <code>Object</code> và phép gán sang <code>String</code> được ngầm ép kiểu','Biến <code>raw</code> và <code>ls</code> là hai danh sách khác nhau nên số 1 chỉ nằm trong <code>raw</code> và việc đọc <code>ls</code> gây ra lỗi'],3,
 'Dùng raw type làm mất bảo đảm kiểu: chỉ có cảnh báo “unchecked”. Bytecode của <code>List&lt;String&gt;.get(0)</code> kèm lệnh <code>checkcast String</code>, nên lỗi lộ ra ở nơi lấy phần tử (“heap pollution”). <code>raw</code> và <code>ls</code> cùng trỏ một danh sách.'),
QP('Đổi <code>g1()</code> để trả về <code>StringBuilder</code>: <code>StringBuilder sb = new StringBuilder("1"); try { sb.append("2"); return sb; } finally { sb.append("3"); }</code>. Giá trị in ra là gì?',
 '123',
 ['12','23','Lỗi biên dịch: <code>finally</code> không được sửa đối tượng đang chuẩn bị trả về'],0,
 'Phương thức trả về <i>tham chiếu</i> tới <code>sb</code>; <code>finally</code> vẫn chạy trước khi thoát và sửa cùng đối tượng đó nên người gọi thấy “123”. Khác với kiểu nguyên thủy (câu 8), nơi giá trị đã được sao chép.'),
QP('Cho <code>class A extends Exception</code>, <code>class B extends A</code>, và <code>risky()</code> khai báo <code>throws A</code>. Cặp <code>catch</code> nào biên dịch được?',
 '<code>try { risky(); } catch (B e) { } catch (A e) { }</code>',
 ['<code>try { risky(); } catch (A e) { } catch (B e) { }</code>','<code>try { risky(); } catch (A | B e) { }</code>','<code>try { risky(); } catch (Exception e) { } catch (A e) { }</code>'],2,
 'Các <code>catch</code> được thử từ trên xuống nên lớp <b>con đặt trước, cha sau</b>. Đảo lại → “exception B has already been caught”. Multi-catch cấm hai kiểu có quan hệ kế thừa. <code>catch (Exception)</code> đặt trước làm <code>catch (A)</code> không bao giờ tới được.'),
QP('Lời gọi <code>max(1, 2.5)</code> với <code>static &lt;T extends Comparable&lt;T&gt;&gt; T max(T a, T b)</code> cho kết quả nào?',
 'Lỗi biên dịch: không có kiểu <code>T</code> chung nào của <code>Integer</code> và <code>Double</code> thỏa <code>Comparable&lt;T&gt;</code>',
 ['Trả về <code>2.5</code>, vì <code>Integer</code> tự mở rộng thành <code>Double</code> để cùng kiểu <code>T</code>','Trả về <code>2.5</code>, với <code>T</code> được suy ra là <code>Number</code>','Biên dịch được nhưng ném <code>ClassCastException</code> khi gọi <code>compareTo</code> giữa hai kiểu khác nhau'],0,
 'Generics không có chuyển đổi ngầm Integer→Double giữa các đối số kiểu. <code>T</code> phải vừa chứa Integer vừa chứa Double và là <code>Comparable&lt;T&gt;</code>; <code>Number</code> không là Comparable. Compiler báo “method max cannot be applied to given types”.'),
QP('<code>P.m()</code> khai báo <code>throws IOException</code>. Lớp con <code>C extends P</code> ghi đè <code>void m() throws Exception</code>. Điều gì xảy ra?',
 'Lỗi biên dịch: phương thức ghi đè không được ném checked exception rộng hơn của lớp cha',
 ['Hợp lệ vì <code>Exception</code> là lớp cha của <code>IOException</code> nên phạm vi bao phủ rộng hơn','Hợp lệ nhưng chỉ khi <code>C.m()</code> được đánh dấu <code>@Override</code> một cách tường minh','Lỗi biên dịch vì phương thức ghi đè không được khai báo mệnh đề <code>throws</code> nào'],2,
 'Quy tắc: override chỉ được ném checked exception <b>hẹp hơn hoặc bằng</b> (hoặc không ném). Nếu cho rộng hơn, code gọi qua tham chiếu kiểu <code>P</code> sẽ không lường trước. <code>@Override</code> không thay đổi luật này.'),
QP('Thêm field <code>Thread worker = new Thread();</code> (không <code>transient</code>) vào <code>User</code> rồi gọi <code>oo.writeObject(u)</code>. Điều gì xảy ra?',
 'Biên dịch được; ném <code>NotSerializableException</code> lúc ghi vì <code>Thread</code> không cài <code>Serializable</code>',
 ['Lỗi biên dịch vì <code>User</code> implements <code>Serializable</code> mà lại chứa field có kiểu không <code>Serializable</code>','Ghi bình thường; field <code>worker</code> bị bỏ qua nên khi đọc lại nó có giá trị <code>null</code>','Ghi bình thường vì <code>Thread</code> là lớp của JDK nên mặc định đã serializable'],0,
 'Compiler không kiểm tra điều này; JVM kiểm tra khi duyệt đồ thị đối tượng và ném <code>java.io.NotSerializableException: java.lang.Thread</code>. Cách xử lý: đánh dấu <code>transient</code> hoặc đổi kiểu field.')
]),

/* ===================== ĐOẠN CODE 3 (Câu 15–20) ===================== */
...GR(M2G3,M2C3,[
QP('Giá trị <code>Counter.n</code> được in ra ở cuối phần đầu của đoạn code là gì?',
 'Có thể nhỏ hơn 400000: hai khóa (c1, c2) khác nhau nhưng <code>n</code> là biến static dùng chung',
 ['Đúng 400000, vì mỗi lần gọi <code>inc()</code> đều được bảo vệ bởi từ khóa <code>synchronized</code> của phương thức','Đúng 400000, vì <code>join()</code> đảm bảo hai luồng chạy lần lượt chứ không đồng thời với nhau','Có thể nhỏ hơn 400000, vì <code>n</code> thiếu <code>volatile</code> nên các luồng không nhìn thấy giá trị mới của nhau'],0,
 '<code>synchronized</code> trên phương thức instance khóa <code>this</code>. <code>c1</code> và <code>c2</code> là hai khóa khác nhau nên hai luồng vẫn chạy <code>n++</code> đồng thời trên biến static dùng chung → lost update. <code>join()</code> chỉ chờ kết thúc, không tuần tự hóa các luồng. Thêm <code>volatile</code> cũng không làm <code>n++</code> nguyên tử.'),
QP('Cách sửa nào làm <code>Counter.n</code> luôn đúng mà vẫn cho hai luồng chạy song song ở phần còn lại?',
 'Đổi thành <code>static synchronized void inc()</code> (khóa trên <code>Counter.class</code>) hoặc dùng <code>AtomicInteger</code> cho <code>n</code>',
 ['Khai báo <code>synchronized static int n;</code> để khóa chính biến <code>n</code>','Thêm <code>volatile</code> vào <code>n</code> để các luồng luôn thấy giá trị mới nhất','Dùng một đối tượng <code>Counter</code> cho <code>c1</code> và một <code>Counter</code> khác cho <code>c2</code> nhưng bọc mỗi cái bằng <code>try/finally</code>'],1,
 'Biến dùng chung là static nên khóa cũng phải dùng chung: khóa của lớp (<code>static synchronized</code> hoặc <code>synchronized (Counter.class)</code>) hoặc dùng biến nguyên tử. <code>synchronized</code> không dùng được cho field (lỗi biên dịch); <code>volatile</code> không nguyên tử; <code>try/finally</code> không liên quan tới khóa.'),
QP('<code>pool.invokeAll(ts)</code> rồi lặp in <code>f.get()</code>. Dòng in ra là gì?',
 'slow fast mid',
 ['fast mid slow','slow mid fast','fast slow mid'],3,
 '<code>invokeAll</code> chờ mọi tác vụ xong và trả danh sách <code>Future</code> theo <b>thứ tự của tập tác vụ truyền vào</b>, không theo thứ tự hoàn thành. Muốn lấy theo thứ tự hoàn thành phải dùng <code>ExecutorCompletionService</code>.'),
QP('Sau khi <code>sl.get(50, TimeUnit.MILLISECONDS)</code> ném <code>TimeoutException</code>, nhận định nào đúng?',
 'Tác vụ vẫn đang chạy và <code>isDone()</code> trả false; muốn dừng phải gọi <code>cancel(true)</code>',
 ['Tác vụ bị hủy tự động nên <code>isCancelled()</code> trả true','Tác vụ vẫn chạy và <code>isDone()</code> trả true vì <code>get()</code> đã trả lại quyền điều khiển','Future chuyển sang trạng thái lỗi, các lần <code>get()</code> sau đều ném <code>ExecutionException</code>'],1,
 'Hết thời gian chờ chỉ làm lời gọi <code>get</code> bỏ cuộc, không ảnh hưởng tác vụ. Tác vụ tiếp tục (<code>isDone() == false</code>) và vẫn có thể <code>get()</code> lại sau. <code>cancel(true)</code> mới ngắt luồng đang chạy.'),
QP('Thay tác vụ cuối bằng <code>pool.submit(() -> { Thread.sleep(10); });</code> (lambda <b>không</b> có <code>return</code>). Điều gì xảy ra?',
 'Lỗi biên dịch: lambda không trả giá trị nên khớp <code>Runnable</code>, mà <code>run()</code> không ném được ngoại lệ checked',
 ['Biên dịch được; <code>submit</code> tự chọn <code>Callable</code> và ngoại lệ được báo về cho người gọi qua <code>Future.get()</code>','Biên dịch được; <code>InterruptedException</code> bị pool nuốt vì tác vụ chạy trên một luồng khác','Lỗi biên dịch vì <code>submit()</code> chỉ nhận <code>Callable</code>, không chấp nhận biểu thức lambda'],0,
 'Lambda không có <code>return value</code> chỉ tương thích với <code>Runnable</code> (void). <code>Runnable.run()</code> không khai báo throws → “unreported exception InterruptedException”. Thêm <code>return 1;</code> (hoặc try/catch) thì chọn được <code>Callable</code>/hợp lệ.'),
QP('Một <code>Thread t</code> đã chạy xong (<code>t.start(); t.join();</code>). Gọi <code>t.start()</code> lần nữa thì sao?',
 'Ném <code>IllegalThreadStateException</code>; một đối tượng <code>Thread</code> chỉ được <code>start()</code> một lần',
 ['Thread chạy lại <code>run()</code> từ đầu vì nó đã kết thúc và trở về trạng thái sẵn sàng','Không có gì xảy ra vì thread đã chết nên lời gọi <code>start()</code> bị bỏ qua một cách im lặng','Lỗi biên dịch vì <code>start()</code> không được gọi lần thứ hai trên cùng biến'],2,
 'Vòng đời <code>Thread</code> không quay lại trạng thái NEW. Muốn chạy lại phải tạo <code>Thread</code> mới (hoặc nộp lại tác vụ vào executor). Lỗi xảy ra lúc chạy, trình biên dịch không phát hiện.')
]),

/* ===================== LÝ THUYẾT / TÌNH HUỐNG (Câu 21–32) ===================== */
QP('Cách cài đặt Singleton nào vừa thread-safe vừa chống được việc tạo thêm đối tượng bằng serialization và reflection?',
 '<code>enum Config { INSTANCE; }</code> và dùng <code>Config.INSTANCE</code>',
 ['Lớp có constructor private và <code>private static final Config INSTANCE = new Config();</code> (khởi tạo sớm)','Lớp có constructor private, <code>getInstance()</code> dùng double-checked locking với biến <code>volatile</code>','Lớp có constructor private và <code>static synchronized Config getInstance()</code> khởi tạo lười'],0,
 'Ba cách còn lại thread-safe nhưng có thể bị phá: deserialize tạo đối tượng mới (trừ khi cài <code>readResolve</code>) và reflection gọi được constructor private (<code>setAccessible(true)</code>). <b>enum</b> được JVM đảm bảo mỗi hằng chỉ có một thể hiện, cấm tạo bằng reflection và serialization giữ nguyên danh tính.'),
QP('Cho <code>Text</code> (interface <code>render()</code>), <code>Plain</code> trả "x", <code>Bold</code> bọc một <code>Text</code> và trả "&lt;b&gt;" + inner + "&lt;/b&gt;", <code>Italic</code> tương tự với <code>&lt;i&gt;</code>. Kết quả của <code>new Bold(new Italic(new Plain())).render()</code> là gì?',
 '&lt;b&gt;&lt;i&gt;x&lt;/i&gt;&lt;/b&gt;',
 ['&lt;i&gt;&lt;b&gt;x&lt;/b&gt;&lt;/i&gt;','&lt;b&gt;x&lt;/b&gt;&lt;i&gt;x&lt;/i&gt;','&lt;b&gt;&lt;i&gt;&lt;/i&gt;&lt;/b&gt;x'],3,
 'Decorator ngoài cùng gọi <code>render()</code> của đối tượng bên trong rồi bọc kết quả: Bold bọc kết quả của Italic, Italic bọc kết quả của Plain ("x"). Thứ tự bọc quyết định thứ tự thẻ.'),
QP('Mẫu Composite: đặt <code>add(Component)</code> ngay trong interface <code>Component</code> (kiểu “transparency”) có đánh đổi nào?',
 'Lá phải cài <code>add()</code> vô nghĩa (thường ném <code>UnsupportedOperationException</code>), đổi lại client xử lý đồng nhất',
 ['Client phải dùng <code>instanceof</code> để biết đối tượng là lá hay nhóm trước khi gọi <code>add()</code> trên nó','Lớp nhóm không thể chứa lớp nhóm khác, vì <code>add()</code> chỉ chấp nhận kiểu lá làm tham số','Không còn gọi được các thao tác chung như <code>getSize()</code> trên lá, chỉ gọi được trên nhóm'],2,
 'Có hai cách thiết kế. <b>Transparency</b>: quản lý con nằm ở <code>Component</code> → đồng nhất nhưng lá có phương thức vô nghĩa (kém an toàn). <b>Safety</b>: chỉ <code>Composite</code> có <code>add()</code> → an toàn kiểu nhưng client phải phân biệt (đòi <code>instanceof</code>/ép kiểu).'),
QP('Điểm yếu điển hình của Abstract Factory là gì?',
 'Thêm loại sản phẩm mới vào họ (ví dụ <code>Menu</code>) phải sửa interface factory và mọi factory cụ thể',
 ['Thêm một họ sản phẩm mới (ví dụ <code>HighContrast</code>) buộc phải sửa client đang dùng factory','Client phải biết lớp cụ thể của từng sản phẩm nên bị ràng buộc chặt với việc cài đặt','Không đảm bảo các sản phẩm tạo ra từ cùng một factory tương thích với nhau'],0,
 'Thêm <i>họ</i> mới dễ (thêm một factory cụ thể, client không đổi). Thêm <i>loại sản phẩm</i> mới khó vì thay đổi hợp đồng <code>AbstractFactory</code> kéo theo mọi lớp cài đặt. Client chỉ biết interface, và tính nhất quán trong họ chính là lợi ích của mẫu.'),
QP('<code>interface Machine { print(); scan(); fax(); }</code>; <code>SimplePrinter implements Machine</code> chỉ in được nhưng bị ép cài <code>scan()</code>, <code>fax()</code> rỗng. Nguyên tắc nào bị vi phạm trực tiếp nhất và cách sửa là gì?',
 'ISP – tách thành các interface nhỏ <code>Printer</code>, <code>Scanner</code>, <code>FaxMachine</code> để lớp nào chỉ cài cái cần',
 ['LSP – cho <code>SimplePrinter</code> kế thừa lớp <code>MultiFunction</code> thay vì implements interface, rồi ghi đè phương thức thừa','OCP – thêm lớp con mới của <code>Machine</code> mỗi khi cần một chức năng khác, thay vì sửa interface','SRP – gộp <code>print()</code>, <code>scan()</code>, <code>fax()</code> thành một phương thức <code>process()</code> duy nhất'],3,
 'Client bị ép phụ thuộc phương thức mình không dùng → <b>Interface Segregation Principle</b>. Giải pháp là nhiều interface nhỏ, chuyên biệt; lớp nào cần nhiều khả năng thì implements nhiều interface.'),
QP('Hàm <code>fee(Order o)</code> có chuỗi <code>if (type == "STD") … else if (type == "EXP") … else if (type == "NIGHT") …</code>; thêm loại giao hàng mới phải sửa hàm. Thiết kế nào thỏa OCP nhất?',
 'Interface <code>FeePolicy</code>, mỗi loại là một lớp cài đặt; thêm loại mới chỉ thêm lớp (Strategy)',
 ['Đổi chuỗi <code>if/else</code> thành <code>switch</code> trên <code>enum</code> cho gọn gàng, dễ đọc và dễ bảo trì hơn','Chuyển <code>fee()</code> sang một lớp tiện ích static để có thể gọi từ mọi nơi trong hệ thống','Dùng <code>enum</code> chứa thêm một phương thức <code>fee()</code> có <code>switch</code> trên <code>this</code> cho mọi loại'],0,
 'OCP: mở rộng bằng cách <i>thêm</i> mã mới, không <i>sửa</i> mã cũ. <code>switch</code> (kể cả trong enum) vẫn phải sửa khi thêm loại. Đa hình/Strategy chuyển việc chọn hành vi sang đối tượng.'),
QP('Một biểu mẫu có hai tham số: tuổi (hợp lệ 18–60) và quốc gia (hợp lệ hoặc không). Mỗi tham số có các lớp tương đương: tuổi gồm 3 lớp (&lt;18, 18–60, &gt;60), quốc gia gồm 2 lớp (hợp lệ, không hợp lệ). Số ca kiểm thử <b>tối thiểu</b> để phủ mọi lớp tương đương là bao nhiêu?',
 '4',
 ['3','5','6'],1,
 'Các lớp hợp lệ gộp được vào một ca (tuổi 18–60 + quốc gia hợp lệ = 1 ca). Mỗi lớp <b>không hợp lệ</b> phải kiểm tra riêng để lỗi không bị che: tuổi &lt;18 (1 ca), tuổi &gt;60 (1 ca), quốc gia sai (1 ca). Tổng 1 + 3 = 4. Không cần 6 (tích đầy đủ 3×2).'),
QP('Một hệ thống có 4 tham số, mỗi tham số 2 giá trị. Số ca tổ hợp đầy đủ và số ca tối thiểu để phủ mọi cặp giá trị (pairwise) lần lượt là bao nhiêu?',
 '16 và 5',
 ['16 và 4','8 và 5','16 và 8'],3,
 'Đầy đủ: 2⁴ = 16. Với 3 tham số nhị phân đủ 4 ca; với 4 tham số nhị phân <b>không</b> thể phủ hết cặp chỉ bằng 4 ca, cần ít nhất 5. (Mẹo “bằng số cặp tham số” hay “bằng 4” đều sai.)'),
QP('Ghép dấu hiệu với code smell:<br>(1) Đổi cách định dạng ngày buộc phải sửa nhỏ ở khoảng 12 lớp khác nhau.<br>(2) Một lớp <code>ReportService</code> bị sửa mỗi khi đổi cơ sở dữ liệu, đổi giao diện hoặc đổi cách tính thuế.<br>(3) Ba tham số <code>street, city, zip</code> luôn đi cùng nhau trong nhiều phương thức.',
 '(1) Shotgun Surgery – (2) Divergent Change – (3) Data Clumps',
 ['(1) Divergent Change – (2) Shotgun Surgery – (3) Data Clumps','(1) Shotgun Surgery – (2) Data Clumps – (3) Divergent Change','(1) Data Clumps – (2) Divergent Change – (3) Shotgun Surgery'],0,
 '<b>Shotgun Surgery</b>: một thay đổi rải khắp nhiều lớp. <b>Divergent Change</b>: một lớp đổi vì nhiều lý do (vi phạm SRP). <b>Data Clumps</b>: nhóm dữ liệu luôn đi cùng nhau → tách thành lớp/Parameter Object (ví dụ <code>Address</code>).'),
QP('Trong sơ đồ lớp, mũi tên nét đứt hở <code>OrderService ⇢ PromoValidator</code> có nghĩa gì?',
 '<code>OrderService</code> chỉ dùng <code>PromoValidator</code> tạm thời (tham số, biến cục bộ), không giữ nó làm thuộc tính',
 ['<code>OrderService</code> giữ <code>PromoValidator</code> như một thuộc tính và <code>PromoValidator</code> có thể sống lâu hơn nó','<code>OrderService</code> là lớp con kế thừa từ <code>PromoValidator</code> và thừa hưởng mọi phương thức của nó','<code>OrderService</code> cài đặt các phương thức của interface <code>PromoValidator</code> và phải ghi đè chúng'],1,
 'Nét đứt mũi tên hở = <b>dependency</b> (quan hệ “sử dụng”, yếu nhất). Thuộc tính tham chiếu là association/aggregation (nét liền); kế thừa là mũi tên nét liền đầu tam giác rỗng; cài đặt interface là nét đứt đầu tam giác rỗng.'),
QP('Lớp <code>B</code> (khác package) <code>extends A</code>; <code>A</code> có <code>protected void m()</code>. Trong <code>B</code> có <code>void t1(A a) { a.m(); }</code> và <code>void t2(B b) { b.m(); }</code>. Nhận định nào đúng?',
 '<code>a.m()</code> lỗi biên dịch, còn <code>b.m()</code> hợp lệ',
 ['Cả hai đều hợp lệ vì <code>B</code> là lớp con của <code>A</code>','Cả hai đều lỗi biên dịch vì khác package','<code>a.m()</code> hợp lệ, còn <code>b.m()</code> lỗi biên dịch vì <code>B</code> chưa ghi đè <code>m()</code>'],2,
 'Với thành viên <code>protected</code> ở khác package, lớp con chỉ truy cập qua tham chiếu có kiểu là <b>chính lớp con (hoặc con của nó)</b>. Qua tham chiếu kiểu <code>A</code> thì bị chặn, dù <code>B extends A</code>.'),
QP('Trong <code>main</code>: <code>int[] arr = new int[3];</code>, và lớp có <code>static int total;</code>. Nhận định nào về nơi lưu trữ là đúng?',
 'Biến tham chiếu <code>arr</code> nằm trên stack, mảng nằm trên heap; <code>total</code> là một bản duy nhất gắn với lớp',
 ['Cả <code>arr</code> lẫn mảng <code>int[3]</code> nằm trên stack vì chúng được khai báo bên trong một phương thức','Mảng nằm trên heap, còn <code>total</code> nằm trên stack của <code>main</code> vì nó là kiểu nguyên thủy','<code>arr</code> nằm trên heap cùng với mảng; mỗi đối tượng của lớp có một bản <code>total</code> riêng của mình'],3,
 'Biến cục bộ (kể cả biến tham chiếu) nằm trên stack khung của phương thức; mọi đối tượng, kể cả mảng, nằm trên heap. Thành viên <code>static</code> thuộc về lớp: chỉ có một bản dùng chung, độc lập với số đối tượng được tạo (kiểu nguyên thủy không quyết định nơi lưu).')
]});
/* cân bằng vị trí đáp án đúng (A/B/C/D đều nhau): hoán đổi đáp án đúng sang vị trí mới */
(()=>{const q=EX[EX.length-1].qs,mv={14:3,23:2,28:1};
Object.keys(mv).forEach(i=>{const x=q[i],to=mv[i];[x.o[x.a],x.o[to]]=[x.o[to],x.o[x.a]];x.a=to})})();
