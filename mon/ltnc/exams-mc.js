/* =====================================================================
   ĐỀ TRẮC NGHIỆM TỔNG HỢP (loại đề: chỉ trắc nghiệm) · 37 câu
   Bám phạm vi _HKII_25-26__Exam_review.pdf và khung đề mẫu:
   5 đoạn code (đọc output, xác định lỗi, sửa lỗi) + 12 câu lý thuyết/tình huống.
   Mọi output và lỗi biên dịch trong các đoạn code đã được chạy kiểm chứng bằng Java 21.
   Quy ước chống mẹo: 4 đáp án cùng độ dài/giọng văn; mỗi đáp án sai là một quan niệm sai
   có thật; vị trí đáp án đúng được rải đều (QP chèn đáp án đúng đúng vị trí cho trước).
   ===================================================================== */
const QP=(q,right,wrongs,pos,ex)=>{const o=wrongs.slice();o.splice(pos,0,right);const m=MC(q,o,pos,ex);m._wr=wrongs.slice();return m};

/* ---------- Đoạn code 1 · OOP, khởi tạo, nạp chồng ---------- */
const MCG1='Đoạn code 1 · Unit / Archer: thứ tự khởi tạo, field, nạp chồng (Câu 1–8)';
const MCC1=`abstract class Unit {
  private static int count = 0;
  protected int hp = 100;
  protected final String name;
  Unit(String name) {
    this.name = name;
    count++;
    init();
  }
  void init() { hp = 100; }
  abstract int attack();
  String tag() { return "U:" + name; }
  static int total() { return count; }
  static String kind() { return "unit"; }
}
class Archer extends Unit {
  private int arrows = 5;
  Archer(String name) { super(name); }
  @Override void init() { hp = 80 + arrows; }
  @Override int attack() { return arrows > 0 ? 12 : 3; }
  @Override String tag() { return "A:" + name; }
  static String kind() { return "archer"; }
}
public class Main {
  static String fight(Unit a, Unit b) { return "UU"; }
  static String fight(Archer a, Unit b) { return "AU"; }
  static String fight(Unit a, Archer b) { return "UA"; }
  public static void main(String[] args) {
    Unit u = new Archer("Lyn");
    Archer a = new Archer("Rex");
    System.out.println(u.hp + " " + u.tag() + " " + u.attack());
    System.out.println(u.kind() + " " + Archer.kind() + " " + Unit.total());
    System.out.println(fight(u, a) + fight(a, u) + fight((Archer) u, u));
  }
}`;

/* ---------- Đoạn code 2 · Ngoại lệ + Generics ---------- */
const MCG2='Đoạn code 2 · Wallet, try-with-resources, generics (Câu 9–16)';
const MCC2=`import java.util.*;
class InsufficientFundsException extends Exception {
  InsufficientFundsException(String m) { super(m); }
}
class Wallet {
  private int coins;
  Wallet(int c) { coins = c; }
  int pay(int price) throws InsufficientFundsException {
    if (price > coins) throw new InsufficientFundsException("need " + (price - coins));
    coins -= price;
    return coins;
  }
}
class Res implements AutoCloseable {
  private final String n;
  Res(String n) { this.n = n; System.out.print("open" + n + " "); }
  public void close() { System.out.print("close" + n + " "); }
}
class Item implements Comparable<Item> {
  int w;
  public int compareTo(Item o) { return Integer.compare(w, o.w); }
}
class Gem extends Item {}
class Box<T extends Comparable<T>> {
  private final List<T> items = new ArrayList<>();
  void add(T t) { items.add(t); }
}
public class Main {
  static int run(Wallet w, int price) {
    try (Res a = new Res("A"); Res b = new Res("B")) {
      return w.pay(price);
    } catch (InsufficientFundsException e) {
      System.out.print(e.getMessage() + " ");
      return -1;
    } finally {
      System.out.print("fin ");
    }
  }
  static double sum(List<? extends Number> xs) {
    double s = 0;
    for (Number n : xs) s += n.doubleValue();
    return s;
  }
  static void fill(List<? super Integer> xs) { xs.add(1); xs.add(2); }
  public static void main(String[] args) {
    Wallet w = new Wallet(10);
    System.out.println(run(w, 4));
    System.out.println(run(w, 20));
  }
}`;

/* ---------- Đoạn code 3 · Luồng vào ra ---------- */
const MCG3='Đoạn code 3 · DataOutputStream và FileInputStream (Câu 17–18)';
const MCC3=`try (DataOutputStream out = new DataOutputStream(new FileOutputStream("n.bin"))) {
  out.writeInt(258);
  out.writeUTF("hi");
}
System.out.println(new File("n.bin").length());
try (FileInputStream in = new FileInputStream("n.bin")) {
  System.out.println(in.read() + " " + in.read() + " " + in.read() + " " + in.read());
}`;

/* ---------- Đoạn code 4 · Executor, Callable, synchronized ---------- */
const MCG4='Đoạn code 4 · ExecutorService, Callable, synchronized (Câu 19–23)';
const MCC4=`class Inventory {
  private int stock = 0;
  public synchronized void add(int n) { stock += n; }
  public int get() { return stock; }
}
class Worker implements Callable<Integer> {
  private final Inventory inv;
  private final int id;
  Worker(Inventory inv, int id) { this.inv = inv; this.id = id; }
  public Integer call() throws Exception {
    if (id == 2) throw new IllegalStateException("bad" + id);
    inv.add(10);
    return id * 10;
  }
}
Inventory inv = new Inventory();
ExecutorService pool = Executors.newFixedThreadPool(2);
List<Future<Integer>> fs = new ArrayList<>();
for (int i = 1; i <= 3; i++) fs.add(pool.submit(new Worker(inv, i)));
int total = 0;
for (Future<Integer> f : fs) {
  try { total += f.get(); }
  catch (ExecutionException e) { System.out.println(e.getCause().getMessage()); }
}
pool.shutdown();
System.out.println(total + " " + inv.get());`;

/* ---------- Đoạn code 5 · join + khóa lồng nhau ---------- */
const MCG5='Đoạn code 5 · Thread.join và khóa lồng nhau (Câu 24–25)';
const MCC5=`// Phần A
Thread t = new Thread(() -> System.out.print("T"));
t.start();
System.out.print("M");
t.join();
System.out.print("E");

// Phần B
Object a = new Object(), b = new Object();
Thread t1 = new Thread(() -> { synchronized (a) { pause(); synchronized (b) { work(); } } });
Thread t2 = new Thread(() -> { synchronized (b) { pause(); synchronized (a) { work(); } } });
t1.start();
t2.start();`;

EX.push({id:'mc1',kind:'mc',name:'Đề trắc nghiệm tổng hợp (37 câu)',
desc:'Chỉ trắc nghiệm: 5 đoạn code (output, lỗi biên dịch, sửa lỗi) + 12 câu lý thuyết/tình huống phủ toàn bộ phạm vi ôn thi. Đáp án nhiễu mạnh, không có mẹo độ dài hay từ tuyệt đối.',
qs:[
/* ===================== ĐOẠN CODE 1 (Câu 1–8) ===================== */
...GR(MCG1,MCC1,[
QP('Output của chương trình (đoạn code 1) là gì?',
 '80 A:Lyn 12<br>unit archer 2<br>UAAUAU',
 ['85 A:Lyn 12<br>unit archer 2<br>UAAUAU','80 A:Lyn 12<br>archer archer 2<br>UAAUAU','80 A:Lyn 12<br>unit archer 2<br>AUAUAU'],1,
 '<b>Dòng 1:</b> khi <code>new Archer("Lyn")</code>, constructor <code>Unit</code> chạy trước và gọi <code>init()</code> (bản của Archer) lúc <code>arrows</code> còn là 0 → hp = 80; initializer <code>arrows = 5</code> chạy sau nên hp không đổi thành 85. <code>tag()</code> là instance method → đa hình → <code>A:Lyn</code>; <code>attack()</code> thấy arrows = 5 → 12.<br><b>Dòng 2:</b> <code>u.kind()</code> là static, chọn theo kiểu khai báo <code>Unit</code> → unit; hai đối tượng đã tạo nên total = 2.<br><b>Dòng 3:</b> nạp chồng chọn lúc biên dịch theo kiểu khai báo: <code>fight(u, a)</code> = (Unit, Archer) → UA; <code>fight(a, u)</code> = (Archer, Unit) → AU; <code>fight((Archer) u, u)</code> → AU.'),
QP('Thứ tự nào mô tả đúng điều xảy ra khi <code>new Archer("Lyn")</code> chạy?',
 'Constructor <code>Unit</code> chạy trước; <code>init()</code> (bản của Archer) thấy <code>arrows = 0</code> nên hp = 80; initializer <code>arrows = 5</code> chạy sau cùng',
 ['Initializer <code>arrows = 5</code> của Archer chạy trước constructor <code>Unit</code>, nên <code>init()</code> thấy <code>arrows = 5</code> và đặt <code>hp = 85</code>',
  'Constructor <code>Unit</code> chạy trước nhưng gọi <code>Unit.init()</code> chứ không phải bản của Archer, vì đối tượng con chưa khởi tạo xong nên <code>hp = 100</code>',
  '<code>Archer.init()</code> chỉ được gọi sau khi constructor Archer kết thúc, nên <code>hp = 80</code> do initializer của Unit đặt trước đó'],3,
 'Thứ tự: (1) cấp phát, mọi field có giá trị mặc định (arrows = 0, hp = 0); (2) constructor Unit: gán field/initializer của Unit, rồi gọi <code>init()</code> — <b>lời gọi vẫn đa hình</b> nên chạy <code>Archer.init()</code> với arrows = 0 → hp = 80; (3) initializer của Archer (arrows = 5); (4) thân constructor Archer. Vì vậy <b>không nên gọi phương thức ghi đè được trong constructor</b>.'),
QP('Thêm khai báo <code>protected int hp = 50;</code> vào lớp <code>Archer</code> (giữ nguyên mọi thứ khác). Dòng <code>System.out.println(u.hp + " " + ((Archer) u).hp);</code> in ra gì?',
 '100 50',
 ['80 50','50 50','100 80'],0,
 'Field <b>không có đa hình</b>: truy cập theo kiểu khai báo (field hiding). Lúc này <code>Archer.init()</code> gán vào <code>Archer.hp</code> (=80), rồi initializer của Archer đặt lại 50. <code>Unit.hp</code> không bị đụng tới nên vẫn 100. <code>u.hp</code> (kiểu Unit) = 100, <code>((Archer) u).hp</code> = 50.'),
QP('Thêm <code>System.out.println(fight(a, a));</code> vào <code>main</code>. Kết quả?',
 'Lỗi biên dịch: lời gọi mơ hồ giữa <code>fight(Archer, Unit)</code> và <code>fight(Unit, Archer)</code>',
 ['In <code>AU</code>, vì Java ưu tiên phương thức có kiểu khớp với tham số bên trái trước khi xét tham số còn lại','In <code>UU</code>, vì khi hai ứng viên ngang nhau Java lùi về phương thức tổng quát nhất là <code>fight(Unit, Unit)</code>','In <code>UA</code>, vì khi hai ứng viên ngang nhau phương thức khai báo sau cùng được chọn'],2,
 'Với <code>(Archer, Archer)</code> cả ba phương thức đều áp dụng được. <code>(Archer, Unit)</code> và <code>(Unit, Archer)</code> đều cụ thể hơn <code>(Unit, Unit)</code> nhưng <b>không cái nào cụ thể hơn cái kia</b> → lỗi “reference to fight is ambiguous”. Java không có quy tắc “trái trước” hay “khai báo sau cùng”.'),
QP('Thêm <code>int seen() { return count; }</code> vào lớp <code>Archer</code> (<code>count</code> là <code>private static</code> của <code>Unit</code>). Điều gì xảy ra?',
 'Lỗi biên dịch: <code>count</code> là private nên lớp con không truy cập trực tiếp được, dù là static',
 ['Biên dịch được; <code>seen()</code> trả về giá trị hiện tại của biến đếm vì thành viên static được chia sẻ cho mọi lớp con','Biên dịch được nhưng <code>seen()</code> luôn trả 0 vì Archer chỉ thấy một bản sao static khởi tạo lại','Biên dịch được nhưng ném <code>IllegalAccessError</code> khi <code>seen()</code> được gọi lần đầu'],3,
 '<code>private</code> chỉ cho phép truy cập trong chính lớp khai báo, kể cả với thành viên static. Lỗi được phát hiện lúc <b>biên dịch</b>: “count has private access in Unit”. Muốn dùng phải qua <code>Unit.total()</code> hoặc nới lên <code>protected</code>.'),
QP('Thêm <code>class Golem extends Unit { Golem() { super("G"); } }</code> vào chương trình. Nhận định nào đúng?',
 'Lỗi biên dịch vì Golem không phải abstract mà chưa cài đặt <code>attack()</code>',
 ['Biên dịch được; Golem dùng lại <code>attack()</code> của Unit như thân mặc định','Biên dịch được, nhưng gọi <code>attack()</code> trên Golem sẽ ném <code>AbstractMethodError</code> lúc chạy','Lỗi biên dịch vì lớp con của một lớp abstract bắt buộc phải tự khai báo abstract'],1,
 'Phương thức <code>abstract</code> không có thân, nên không có “thân mặc định” để dùng lại. Lớp cụ thể (không abstract) phải cài đặt mọi phương thức abstract kế thừa, nếu không bị lỗi “Golem is not abstract and does not override abstract method attack()”. Lớp con chỉ cần khai báo abstract khi <i>chưa</i> muốn cài đặt.'),
QP('Xóa lệnh <code>super(name);</code> khỏi constructor của <code>Archer</code> (còn <code>Archer(String name) { }</code>). Điều gì xảy ra?',
 'Lỗi biên dịch: compiler tự chèn <code>super()</code> mà <code>Unit</code> không có constructor không tham số',
 ['Biên dịch được; <code>name</code> chưa được gán nên nhận <code>null</code> và <code>tag()</code> trả về "A:null"','Biên dịch được nhưng ném <code>NullPointerException</code> ngay khi <code>init()</code> chạy trong constructor','Biên dịch được vì constructor lớp cha tự lấy tham số từ constructor lớp con có cùng kiểu'],0,
 'Nếu constructor lớp con không gọi <code>super(...)</code> hay <code>this(...)</code> ở dòng đầu, compiler chèn <code>super()</code>. <code>Unit</code> chỉ khai báo <code>Unit(String)</code> nên không còn constructor mặc định → lỗi “constructor Unit in class Unit cannot be applied to given types”.'),
QP('Cho <code>Unit x = new Archer("Z"); Object o = x;</code>. Dòng nào <b>biên dịch được</b> nhưng gây lỗi lúc chạy?',
 '<code>String s = (String) o;</code>',
 ['<code>Archer y = x;</code>','<code>Integer n = (Integer) x;</code>','<code>Archer z = (Archer) x;</code>'],2,
 '<code>(String) o</code>: <code>o</code> khai báo Object nên compiler cho phép ép kiểu, nhưng đối tượng thật là Archer → <code>ClassCastException</code>. <code>Archer y = x;</code> thiếu ép kiểu tường minh → lỗi biên dịch. <code>(Integer) x</code>: Unit và Integer (lớp final) không có quan hệ kế thừa → compiler từ chối (“inconvertible types”). <code>(Archer) x</code> hợp lệ cả lúc biên dịch lẫn lúc chạy.')
]),

/* ===================== ĐOẠN CODE 2 (Câu 9–16) ===================== */
...GR(MCG2,MCC2,[
QP('Output của <code>main</code> (đoạn code 2) là gì?',
 'openA openB closeB closeA fin 6<br>openA openB closeB closeA need 14 fin -1',
 ['openA openB closeB closeA fin 6<br>openA openB need 14 closeB closeA fin -1','openA openB closeA closeB fin 6<br>openA openB closeA closeB need 14 fin -1','openA openB closeB closeA fin 6<br>openA openB closeB closeA fin need 14 -1'],1,
 'try-with-resources đóng tài nguyên <b>theo thứ tự ngược</b> khi khai báo (B rồi A) và đóng <b>trước</b> khi vào <code>catch</code>/<code>finally</code>. Sau đó <code>catch</code> chạy rồi mới tới <code>finally</code>. Lần 1: pay(4) trả 6. Lần 2: pay(20) với coins = 6 → ném “need 14”, catch in rồi return -1; <code>finally</code> in “fin ” trước khi giá trị -1 được in.'),
QP('Xóa mệnh đề <code>throws InsufficientFundsException</code> khỏi khai báo <code>pay()</code> (giữ nguyên thân phương thức và phần còn lại). Điều gì xảy ra?',
 'Lỗi biên dịch: <code>pay()</code> ném checked exception chưa khai báo, và <code>catch</code> trong <code>run()</code> không còn gì để bắt',
 ['Biên dịch được; vì lớp ngoại lệ do người dùng tự định nghĩa nên Java mặc định coi nó là unchecked exception','Biên dịch được; chỉ khi chạy với giá lớn hơn số xu thì mới ném ngoại lệ chưa được xử lý ra khỏi <code>run()</code>','Chỉ lỗi ở <code>pay()</code>; khối <code>catch</code> trong <code>run()</code> vẫn hợp lệ vì <code>InsufficientFundsException</code> là con của <code>Exception</code>'],0,
 '<code>InsufficientFundsException extends Exception</code> là <b>checked</b>: phải catch hoặc khai báo throws (lỗi “unreported exception”). Đồng thời compiler cũng báo “exception … is never thrown in body of corresponding try statement” vì thân try không còn khai báo ném checked exception đó. Tự định nghĩa không làm nó thành unchecked; chỉ kế thừa <code>RuntimeException</code> mới làm được.'),
QP('Đổi <code>extends Exception</code> thành <code>extends RuntimeException</code> cho <code>InsufficientFundsException</code>, giữ nguyên mọi thứ khác. Nhận định nào đúng?',
 'Vẫn biên dịch và in đúng như cũ; <code>throws</code> và <code>catch</code> đều vẫn được phép dù không còn bắt buộc',
 ['Lỗi biên dịch vì không được viết <code>catch</code> cho ngoại lệ unchecked','Lỗi biên dịch vì mệnh đề <code>throws</code> chỉ cho phép khai báo checked exception','Biên dịch được nhưng <code>run(w, 20)</code> làm chương trình dừng, vì <code>catch</code> bị bỏ qua với ngoại lệ unchecked'],3,
 'Unchecked exception vẫn có thể được <code>catch</code> và vẫn có thể liệt kê trong <code>throws</code> (chỉ là không bắt buộc). Hành vi lúc chạy không đổi, output y hệt.'),
QP('Thêm <code>return 0;</code> vào cuối khối <code>finally</code> của <code>run()</code>. Giá trị số in ở cuối hai dòng output lần lượt là gì?',
 '0 và 0',
 ['6 và -1','0 và -1','6 và 0'],1,
 '<code>return</code> trong <code>finally</code> <b>ghi đè</b> mọi giá trị trả về của try/catch (và nuốt cả ngoại lệ đang bay). Cả hai lần gọi đều trả 0. Đây là lý do không nên đặt return trong finally.'),
QP('Dòng nào sau đây gây lỗi biên dịch?',
 '<code>Box&lt;Gem&gt; c = new Box&lt;&gt;();</code>',
 ['<code>Box&lt;Item&gt; a = new Box&lt;&gt;();</code>','<code>Box&lt;Integer&gt; b = new Box&lt;&gt;();</code>','<code>Box&lt;String&gt; d = new Box&lt;&gt;();</code>'],2,
 'Ràng buộc <code>T extends Comparable&lt;T&gt;</code> đòi <code>Gem</code> phải là <code>Comparable&lt;Gem&gt;</code>. Nhưng <code>Gem</code> chỉ kế thừa <code>Comparable&lt;Item&gt;</code> → “type argument Gem is not within bounds”. Cách sửa: <code>T extends Comparable&lt;? super T&gt;</code>. <code>Item</code>, <code>Integer</code>, <code>String</code> đều tự so sánh được với chính nó.'),
QP('Thêm <code>xs.add(1.5);</code> vào thân phương thức <code>sum()</code>. Điều gì xảy ra?',
 'Lỗi biên dịch: compiler không biết kiểu phần tử cụ thể của <code>? extends Number</code> nên cấm thêm (trừ <code>null</code>)',
 ['Biên dịch được vì 1.5 là <code>Double</code>, một kiểu con của <code>Number</code> nên hợp với kiểu phần tử cho phép','Biên dịch được nhưng ném <code>ArrayStoreException</code> lúc chạy khi danh sách thật là <code>List&lt;Integer&gt;</code>','Biên dịch được nếu viết <code>xs.add((Number) 1.5)</code>, còn viết trực tiếp thì lỗi'],0,
 '<code>List&lt;? extends Number&gt;</code> có thể thật sự là <code>List&lt;Integer&gt;</code>, <code>List&lt;Double&gt;</code>… nên không an toàn để thêm bất cứ giá trị nào (PECS: <i>producer extends</i> chỉ để đọc). Ép kiểu thành <code>Number</code> cũng không giúp vì tham số phải là kiểu “capture” không xác định.'),
QP('Nhận định nào đúng về <code>static void fill(List&lt;? super Integer&gt; xs)</code>?',
 'Nhận <code>List&lt;Number&gt;</code> hoặc <code>List&lt;Object&gt;</code>; thêm <code>Integer</code> được, đọc ra chỉ chắc chắn là <code>Object</code>',
 ['Chỉ nhận <code>List&lt;Integer&gt;</code>; thêm <code>Integer</code> được và đọc phần tử ra vẫn là <code>Integer</code>','Nhận <code>List&lt;Integer&gt;</code> và <code>List&lt;Double&gt;</code>, vì cả hai đều là con của <code>Number</code> nên đọc ra được <code>Number</code>','Nhận <code>List&lt;Number&gt;</code> hoặc <code>List&lt;Object&gt;</code>, nhưng không thêm được gì vì không biết kiểu phần tử'],3,
 '<code>? super Integer</code> = “kiểu nào đó là Integer hoặc cha của Integer”: Integer, Number, Object. Thêm Integer luôn an toàn (<i>consumer super</i>), nhưng đọc ra chỉ biết là <code>Object</code>. <code>List&lt;Double&gt;</code> bị từ chối vì Double không phải cha của Integer.'),
QP('Hai phương thức <code>static void f(List&lt;String&gt; l)</code> và <code>static void f(List&lt;Integer&gt; l)</code> cùng khai báo trong một lớp. Điều gì xảy ra?',
 'Lỗi biên dịch (name clash): sau type erasure hai phương thức có cùng chữ ký <code>f(List)</code>',
 ['Hợp lệ, vì đây là nạp chồng với hai kiểu tham số khác nhau và Java chọn theo kiểu phần tử','Biên dịch được nhưng lỗi lúc chạy khi gọi <code>f(new ArrayList&lt;&gt;())</code> vì mơ hồ','Hợp lệ nếu hai phương thức có kiểu trả về khác nhau, vì kiểu trả về giúp phân biệt chữ ký'],1,
 'Generics chỉ tồn tại lúc biên dịch; bytecode chỉ còn <code>f(List)</code>. Hai phương thức trùng chữ ký sau erasure → “name clash: have the same erasure”. Kiểu trả về không tham gia vào chữ ký nên không cứu được.')
]),

/* ===================== ĐOẠN CODE 3 (Câu 17–18) ===================== */
...GR(MCG3,MCC3,[
QP('Dòng đầu tiên in ra giá trị nào (độ dài file <code>n.bin</code> tính bằng byte)?',
 '8',
 ['6','7','10'],2,
 '<code>writeInt</code> ghi đúng 4 byte. <code>writeUTF("hi")</code> ghi <b>2 byte độ dài</b> rồi 2 byte nội dung = 4 byte. Tổng 4 + 4 = 8.'),
QP('Dòng thứ hai in ra gì?',
 '0 0 1 2',
 ['2 1 0 0','0 0 2 1','1 2 0 0'],0,
 '<code>DataOutputStream</code> ghi số nguyên theo <b>big-endian</b> (byte cao trước). 258 = 0x00000102 → các byte 00 00 01 02. <code>FileInputStream.read()</code> trả từng byte dưới dạng số 0–255.')
]),

/* ===================== ĐOẠN CODE 4 (Câu 19–23) ===================== */
...GR(MCG4,MCC4,[
QP('Output của đoạn code 4 là gì?',
 'bad2<br>40 20',
 ['bad2<br>40 30','bad2<br>60 20','java.lang.IllegalStateException: bad2<br>40 20'],3,
 'Worker 2 ném ngoại lệ trước khi gọi <code>inv.add()</code> nên chỉ Worker 1 và 3 cộng 10 → stock = 20. <code>f.get()</code> của worker 2 ném <code>ExecutionException</code>; <code>getCause().getMessage()</code> là “bad2”. total = 10 + 30 = 40 (worker 2 không cộng). <code>Future.get()</code> tạo quan hệ happens-before nên đọc <code>inv.get()</code> thấy giá trị đã cộng.'),
QP('Đổi <code>e.getCause().getMessage()</code> thành <code>e.getMessage()</code>. Dòng đầu in ra gì?',
 'java.lang.IllegalStateException: bad2',
 ['bad2','null','java.util.concurrent.ExecutionException: bad2'],1,
 '<code>ExecutionException</code> được tạo từ nguyên nhân gốc nên thông điệp của nó là <code>cause.toString()</code> = “java.lang.IllegalStateException: bad2”. Muốn lấy “bad2” phải dùng <code>getCause().getMessage()</code>.'),
QP('Bỏ từ khóa <code>synchronized</code> khỏi <code>add()</code>. Nhận định nào đúng về giá trị <code>inv.get()</code> in ra ở cuối?',
 'Có thể nhỏ hơn 20 nếu hai lần <code>stock += n</code> xen kẽ nhau (race condition), dù thường vẫn ra 20',
 ['Luôn bằng 20, vì mỗi tác vụ chỉ cộng đúng một lần và <code>Future.get()</code> đã đảm bảo thứ tự các lần cộng','Có thể lớn hơn 20 vì hai luồng cùng ghi vào biến nên một lần cộng có thể bị thực hiện đến hai lần','Lỗi biên dịch vì phương thức được gọi từ nhiều luồng khác nhau bắt buộc phải khai báo <code>synchronized</code>'],0,
 '<code>stock += n</code> là đọc – cộng – ghi, không nguyên tử. Hai worker 1 và 3 chạy song song trên pool 2 luồng nên có thể ghi đè lên nhau (<i>lost update</i>) → kết quả 10 thay vì 20. Lỗi này <b>không thể lớn hơn</b> giá trị đúng. <code>Future.get()</code> chỉ chờ từng tác vụ xong, không ngăn các tác vụ chạy đồng thời.'),
QP('Cách sửa nào đúng và đủ để <code>stock</code> luôn chính xác mà <b>không</b> dùng <code>synchronized</code>?',
 'Đổi <code>stock</code> thành <code>AtomicInteger</code> và dùng <code>addAndGet(n)</code> trong <code>add()</code>',
 ['Khai báo <code>private volatile int stock</code> và giữ nguyên <code>stock += n</code>','Chỉ đánh dấu <code>get()</code> là <code>synchronized</code>, còn <code>add()</code> để nguyên','Đặt <code>Thread.sleep(1)</code> ngay trước <code>stock += n</code> để các luồng không giẫm lên nhau'],2,
 '<code>volatile</code> chỉ đảm bảo <i>nhìn thấy</i>, không đảm bảo <i>nguyên tử</i> cho <code>+=</code>. Đồng bộ mỗi <code>get()</code> không bảo vệ phép cộng ở <code>add()</code>. <code>sleep</code> chỉ làm race khó xảy ra hơn chứ không loại bỏ. <code>AtomicInteger.addAndGet</code> dùng CAS nên cộng nguyên tử, không cần khóa.'),
QP('Xóa dòng <code>pool.shutdown();</code>. Điều gì xảy ra với chương trình?',
 'Vẫn in kết quả, nhưng JVM không thoát vì worker thread không-daemon của pool vẫn đang chờ tác vụ',
 ['Chương trình in kết quả rồi kết thúc bình thường, vì các luồng của pool mặc định là luồng daemon','Lỗi biên dịch vì <code>ExecutorService</code> bắt buộc phải được đóng trước khi <code>main</code> kết thúc chương trình','Các tác vụ còn chờ trong hàng đợi bị hủy ngay khi <code>main</code> kết thúc, nên <code>total</code> có thể sai lệch'],3,
 'Thread của <code>Executors.newFixedThreadPool</code> mặc định là <b>không-daemon</b>, giữ JVM sống. Kết quả vẫn đúng (mọi <code>get()</code> đã chờ xong) nhưng tiến trình treo. Phải gọi <code>shutdown()</code> (rồi <code>awaitTermination</code> nếu cần) hoặc <code>shutdownNow()</code>.')
]),

/* ===================== ĐOẠN CODE 5 (Câu 24–25) ===================== */
...GR(MCG5,MCC5,[
QP('Với <b>Phần A</b>, kết quả in ra nào có thể xảy ra (tùy lịch của CPU)?',
 'MTE',
 ['TEM','MET','EMT'],2,
 'Luồng chính in “M” ngay sau <code>start()</code>, rồi <code>join()</code> chờ T xong mới in “E”. Vậy “E” luôn đứng cuối, còn “M” và “T” có thể theo thứ tự nào tùy lịch: chỉ có <b>MTE</b> hoặc <b>TME</b>.'),
QP('Cách nào xử lý đúng nguyên nhân gây deadlock ở <b>Phần B</b>?',
 'Cho cả hai luồng luôn khóa <code>a</code> trước rồi mới khóa <code>b</code> (phá điều kiện chờ vòng tròn)',
 ['Đổi hai khối <code>synchronized</code> thành khai báo <code>volatile</code> trên các đối tượng <code>a</code> và <code>b</code>','Gọi <code>t2.setPriority(Thread.MAX_PRIORITY)</code> để t2 luôn lấy được cả hai khóa trước t1','Kéo dài <code>pause()</code> để t1 có thời gian thả khóa <code>a</code> trước khi t2 xin khóa này'],1,
 'Deadlock xảy ra vì t1 giữ a xin b còn t2 giữ b xin a (chờ vòng tròn). Đặt <b>thứ tự khóa toàn cục</b> làm chu trình không thể hình thành. <code>volatile</code> không phải cơ chế khóa; độ ưu tiên không đảm bảo ai nhận khóa trước; kéo dài <code>pause()</code> chỉ làm hai luồng càng chắc chắn mỗi bên giữ một khóa rồi chờ nhau.')
]),

/* ===================== CÂU LÝ THUYẾT / TÌNH HUỐNG (26–37) ===================== */
QP('Trong Singleton khởi tạo lười kiểu double-checked locking, vì sao biến <code>instance</code> nên khai báo <code>volatile</code>?',
 'Để ngăn đảo lệnh, tránh luồng khác thấy <code>instance</code> khác null khi đối tượng chưa khởi tạo xong',
 ['Để mỗi luồng giữ bản sao riêng của <code>instance</code> trong cache nên không phải đồng bộ khi đọc','Để có thể bỏ hẳn <code>synchronized</code> ở khối kiểm tra thứ hai, vì <code>volatile</code> đã loại trừ lẫn nhau','Để đảm bảo chỉ một đối tượng được tạo ra, thay cho vai trò của khối <code>synchronized</code>'],0,
 '<code>instance = new S()</code> gồm: cấp phát, gọi constructor, gán tham chiếu — JVM có thể đảo thứ tự gán và constructor. Không có <code>volatile</code>, luồng khác ở lần kiểm tra thứ nhất (ngoài khối <code>synchronized</code>) có thể thấy tham chiếu khác null nhưng đối tượng dở dang. <code>volatile</code> thiết lập happens-before và cấm đảo lệnh đó; tính duy nhất vẫn do <code>synchronized</code> đảm nhiệm.'),
QP('Ghép tình huống với mẫu thiết kế:<br>(1) Bọc thư viện thanh toán cũ có <code>payOldWay(...)</code> để hệ thống mới gọi qua interface chuẩn <code>PaymentGateway</code>.<br>(2) Thêm chức năng nén và mã hóa cho luồng dữ liệu bằng cách bọc từng lớp quanh nhau, không sửa lớp luồng gốc.<br>(3) Thư mục gồm file và thư mục con; client tính tổng dung lượng mà không cần phân biệt phần tử đơn hay nhóm.',
 '(1) Adapter – (2) Decorator – (3) Composite',
 ['(1) Decorator – (2) Adapter – (3) Composite','(1) Adapter – (2) Composite – (3) Decorator','(1) Composite – (2) Decorator – (3) Adapter'],3,
 '(1) <b>Adapter</b>: chuyển interface cũ thành interface mà client mong đợi. (2) <b>Decorator</b>: bọc cùng interface, cộng dồn hành vi (như <code>BufferedInputStream</code> bọc <code>FileInputStream</code>). (3) <b>Composite</b>: cấu trúc cây, đối xử đồng nhất với lá và nhóm.'),
QP('Ghép tình huống với mẫu thiết kế:<br>(1) Lớp cha <code>ReportExporter</code> định nghĩa quy trình xuất, lớp con quyết định tạo <code>Report</code> cụ thể (PDF/Excel) qua phương thức <code>createReport()</code>.<br>(2) Tạo trọn bộ <code>Button</code>, <code>Checkbox</code>, <code>Menu</code> cùng phong cách Dark hoặc Light, bảo đảm không trộn lẫn hai phong cách.<br>(3) Sinh nhiều đối tượng <code>Enemy</code> giống nhau bằng cách sao chép một mẫu đã dựng sẵn vì khởi tạo từ đầu rất tốn kém.',
 '(1) Factory Method – (2) Abstract Factory – (3) Prototype',
 ['(1) Abstract Factory – (2) Factory Method – (3) Prototype','(1) Factory Method – (2) Prototype – (3) Abstract Factory','(1) Prototype – (2) Abstract Factory – (3) Factory Method'],1,
 '(1) <b>Factory Method</b>: lớp con quyết định lớp sản phẩm qua phương thức tạo. (2) <b>Abstract Factory</b>: tạo cả <i>họ</i> sản phẩm liên quan, đảm bảo nhất quán. (3) <b>Prototype</b>: nhân bản từ mẫu qua <code>clone()</code>.'),
QP('Lớp <code>Team implements Cloneable</code> có field <code>List&lt;String&gt; members</code> và <code>clone()</code> chỉ gọi <code>super.clone()</code>. Với <code>t1.members = ["A"]</code>, sau <code>Team t2 = (Team) t1.clone(); t2.members.add("X");</code>, <code>t1.members.size()</code> bằng bao nhiêu và vì sao?',
 '2, vì <code>clone()</code> mặc định chỉ sao chép nông nên t1 và t2 dùng chung một danh sách',
 ['1, vì <code>clone()</code> tạo bản sao sâu nên t2 có danh sách riêng độc lập với t1','1, vì <code>List</code> là interface nên các field kiểu interface không bị sao chép khi clone','Ném <code>CloneNotSupportedException</code> vì danh sách bên trong không hỗ trợ clone'],0,
 '<code>Object.clone()</code> chỉ chép giá trị các field (<b>shallow copy</b>): field tham chiếu trỏ tới cùng một đối tượng. Muốn sao chép sâu phải tự chép danh sách trong <code>clone()</code> (<code>new ArrayList&lt;&gt;(members)</code>). Lớp đã implements <code>Cloneable</code> nên không ném CloneNotSupportedException.'),
QP('<code>ReadOnlyFile extends FileStore</code> ghi đè <code>write(String)</code> để ném <code>UnsupportedOperationException</code>. Hàm <code>backup(FileStore f)</code> gọi <code>f.write(...)</code> nên vỡ khi nhận <code>ReadOnlyFile</code>. Nguyên tắc SOLID nào bị vi phạm trực tiếp nhất?',
 'Liskov Substitution (LSP): lớp con không thay thế được lớp cha mà chương trình vẫn đúng',
 ['Open/Closed (OCP): phải sửa <code>backup()</code> mỗi khi thêm một loại <code>FileStore</code> mới vào hệ thống','Single Responsibility (SRP): <code>FileStore</code> đảm nhận cả đọc lẫn ghi nên có nhiều lý do để thay đổi','Dependency Inversion (DIP): <code>backup()</code> phụ thuộc lớp cụ thể thay vì interface'],2,
 'Code dùng <code>FileStore</code> kỳ vọng mọi lớp con ghi được; lớp con làm yếu hợp đồng (ném lỗi) nên không thể thay thế → <b>LSP</b>. Cách sửa thường là tách <code>ReadableStore</code> và <code>WritableStore</code>. <code>backup()</code> không cần sửa khi thêm lớp con hợp lệ nên không phải OCP.'),
QP('<code>OrderService</code> tự gọi <code>new MySqlOrderRepo()</code> trong constructor, nên không thể kiểm thử bằng repo giả và khó đổi sang cơ sở dữ liệu khác. Nguyên tắc nào bị vi phạm trực tiếp nhất và cách sửa phù hợp là gì?',
 'DIP – cho <code>OrderService</code> phụ thuộc interface <code>OrderRepo</code>, nhận bản cài đặt qua constructor',
 ['OCP – thêm <code>switch</code> theo loại cơ sở dữ liệu để <code>OrderService</code> tự chọn repo phù hợp','SRP – tách <code>OrderService</code> thành hai lớp, mỗi lớp giữ một nửa số phương thức nghiệp vụ','ISP – chia <code>MySqlOrderRepo</code> thành nhiều interface nhỏ, mỗi interface một phương thức'],1,
 'Module cấp cao (<code>OrderService</code>) phụ thuộc trực tiếp vào chi tiết cấp thấp → vi phạm <b>DIP</b>. Sửa bằng cách phụ thuộc abstraction và tiêm phụ thuộc từ ngoài. Thêm <code>switch</code> chỉ làm phụ thuộc cứng nhiều hơn.'),
QP('Hàm nhận tuổi nguyên hợp lệ từ 18 đến 60 (gồm cả hai đầu). Bộ giá trị nào đúng theo phân tích giá trị biên (min−1, min, min+1, max−1, max, max+1)?',
 '17, 18, 19, 59, 60, 61',
 ['17, 18, 60, 61','18, 19, 59, 60','17, 18, 19, 60, 61, 62'],3,
 'Biên dưới: 17 (ngoài), 18 (biên), 19 (ngay trong). Biên trên: 59, 60, 61. Bộ ‘17, 18, 19, 60, 61, 62’ lệch biên trên vì lấy 60+1 và 60+2 mà thiếu 59; bộ ngắn thiếu các giá trị ngay trong biên.'),
QP('Một hệ thống có 3 tham số cấu hình, mỗi tham số có 3 giá trị. Số ca kiểm thử tổ hợp đầy đủ và số ca tối thiểu để phủ mọi cặp giá trị (pairwise) lần lượt là bao nhiêu?',
 '27 và 9',
 ['27 và 6','9 và 3','27 và 3'],0,
 'Tổ hợp đầy đủ: 3 × 3 × 3 = 27. Với hai tham số bất kỳ có 3 × 3 = 9 cặp giá trị cần phủ; mỗi ca chỉ phủ được một cặp cho mỗi đôi tham số nên cần <b>ít nhất 9</b> ca (và 9 là đạt được, ví dụ bảng trực giao L9).'),
QP('Ghép dấu hiệu code smell với kỹ thuật refactor phù hợp:<br>(1) Một phương thức dài 80 dòng vừa kiểm tra dữ liệu, vừa tính tiền, vừa in hóa đơn.<br>(2) Phương thức trong <code>Invoice</code> liên tục gọi getter của <code>Customer</code> để tự tính, gần như không dùng dữ liệu của <code>Invoice</code>.<br>(3) Cùng một chuỗi <code>switch</code> theo mã loại xuất hiện ở nhiều phương thức; thêm loại mới phải sửa ở mọi nơi.',
 '(1) Long Method → Extract Method; (2) Feature Envy → Move Method; (3) Switch Statements → Replace Conditional with Polymorphism',
 ['(1) Long Method → Move Method; (2) Feature Envy → Extract Method; (3) Switch Statements → Replace Conditional with Polymorphism','(1) Long Method → Extract Method; (2) Feature Envy → Replace Conditional with Polymorphism; (3) Switch Statements → Move Method','(1) Long Method → Replace Conditional with Polymorphism; (2) Feature Envy → Move Method; (3) Switch Statements → Extract Method'],2,
 '(1) <b>Long Method</b> → tách thành các phương thức nhỏ (Extract Method). (2) <b>Feature Envy</b>: phương thức “ghen tị” dữ liệu lớp khác → chuyển nó sang lớp đó (Move Method). (3) <b>Switch Statements</b> lặp theo kiểu → thay bằng đa hình (Replace Conditional with Polymorphism / Strategy).'),
QP('Sơ đồ lớp có <code>Library ◆── 1..* Room</code> (composition) và <code>Library ◇── 0..* Book</code> (aggregation). Khi một <code>Library</code> bị giải thể (đối tượng bị hủy), nhận định nào đúng?',
 '<code>Room</code> bị hủy theo, còn <code>Book</code> vẫn tồn tại và có thể thuộc thư viện khác',
 ['Cả <code>Room</code> và <code>Book</code> đều bị hủy theo vì cùng là bộ phận của <code>Library</code>','<code>Room</code> vẫn tồn tại độc lập, còn <code>Book</code> bị hủy theo vì có bội số <code>0..*</code>','Cả <code>Room</code> và <code>Book</code> vẫn tồn tại vì quan hệ chứa chỉ là tham chiếu'],3,
 '<b>Composition (◆)</b>: bộ phận gắn chặt vòng đời với tổng thể → hủy Library thì Room mất theo. <b>Aggregation (◇)</b>: bộ phận có vòng đời độc lập → Book vẫn còn. Bội số không quyết định vòng đời.'),
QP('Cho <code>Node a = new Node("A"); Node b = new Node("B"); a.next = b; b = null; a = null;</code>. Sau dòng cuối, đối tượng nào đủ điều kiện để Garbage Collector thu hồi?',
 'Cả hai, vì không còn đường tham chiếu nào từ GC root tới chúng',
 ['Chỉ <code>Node("A")</code>, vì <code>Node("B")</code> vẫn còn được <code>a.next</code> tham chiếu','Chỉ <code>Node("B")</code>, vì đối tượng tạo sau luôn bị thu hồi trước','Không đối tượng nào, vì GC chỉ thu hồi khi chương trình gọi <code>System.gc()</code>'],1,
 'GC xét <b>khả năng truy cập</b> từ các GC root (biến cục bộ trên stack, static…). Sau khi <code>a = null</code>, A không còn tham chiếu; B chỉ được A giữ nên cũng không thể truy cập. Cả hai đủ điều kiện (thời điểm thu hồi thực tế do JVM quyết định). <code>System.gc()</code> chỉ là gợi ý.'),
QP('Phát biểu nào mô tả đúng cách một chương trình Java được thực thi?',
 '<code>javac</code> biên dịch mã nguồn thành bytecode (<code>.class</code>); JVM thông dịch bytecode và dùng JIT biên dịch các đoạn hay chạy',
 ['<code>javac</code> biên dịch thẳng ra mã máy của hệ điều hành hiện tại; JVM chỉ lo cấp phát bộ nhớ và dọn rác khi chạy','JVM đọc trực tiếp file <code>.java</code> và thông dịch từng dòng lúc chạy; <code>javac</code> chỉ dùng để kiểm tra cú pháp','Bytecode chứa lệnh riêng của từng hệ điều hành, nên mỗi nền tảng phải biên dịch lại mã nguồn Java trước khi chạy'],0,
 'Java vừa biên dịch vừa thông dịch: <code>javac</code> → bytecode độc lập nền tảng (“write once, run anywhere”); mỗi nền tảng có JVM riêng thông dịch bytecode và dùng JIT để biên dịch các đoạn nóng sang mã máy.')
]});
