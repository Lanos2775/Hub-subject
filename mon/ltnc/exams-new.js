/* Đề chính thức DCK25-26 + Đề tự tạo 1, 2: đầy đủ trắc nghiệm có đáp án, tự luận có lời giải.
   Nguồn: DCK25-26.pdf, Key_CK25-26.pdf, Đề tự tạo 1/2, Key_2_đề_tự_tạo.pdf */
const GR=(title,c,list)=>list.map(x=>Object.assign(x,{g:title,gc:c}));
const TBL=(h,rows)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

/* =========================== ĐỀ CHÍNH THỨC DCK 25-26 =========================== */
const DCK1=`class Account {
  private final String id;
  protected double balance;
  Account(String id, double balance) {
    this.id = id;
    this.balance = balance;
  }
  public void withdraw(double amount) {
    if (amount <= 0) throw new IllegalArgumentException("amount");
    balance -= amount;
  }
  public String type() { return "Account"; }
  public static String rules() { return "base"; }
  public String summary() { return id + ":" + type() + ":" + balance; }
}
class SavingAccount extends Account {
  private final double dailyLimit;
  SavingAccount(String id, double balance, double dailyLimit) {
    super(id, balance);
    this.dailyLimit = dailyLimit;
  }
  @Override
  public void withdraw(double amount) {
    if (amount > dailyLimit) throw new IllegalArgumentException("limit");
    super.withdraw(amount);
  }
  @Override
  public String type() { return "Saving"; }
  public static String rules() { return "saving"; }
}
public class Main {
  public static void main(String[] args) {
    Account account = new SavingAccount("A1", 1000, 300);
    try {
      account.withdraw(200);
      System.out.println(account.summary());
      account.withdraw(400);
    } catch (IllegalArgumentException ex) {
      System.out.println(ex.getMessage());
    }
    System.out.println(account.rules());
    System.out.println(((SavingAccount) account).rules());
  }
}`;
const DCK2=`interface Priced {
  int price();
}
class Product implements Priced {
  private final String name;
  private final int price;
  Product(String name, int price) {
    this.name = name;
    this.price = price;
  }
  public int price() { return price; }
  public String toString() { return name + "=" + price; }
}
class Basket<T extends Priced> {
  private final List<T> items = new ArrayList<>();
  void add(T item) { items.add(item); }
  int total() {
    int sum = 0;
    for (T item : items) sum += item.price();
    return sum;
  }
  public String toString() { return items.toString(); }
}
class ProductFactory {
  static Product fromCsv(String line) {
    String[] parts = line.split(",");
    return new Product(parts[0], Integer.parseInt(parts[1]));
  }
}
public class Main {
  static List<Product> load(String text) throws IOException {
    List<Product> products = new ArrayList<>();
    try (BufferedReader reader = new BufferedReader(new StringReader(text))) {
      String line;
      while ((line = reader.readLine()) != null) {
        products.add(ProductFactory.fromCsv(line));
      }
    }
    return products;
  }
  public static void main(String[] args) throws Exception {
    Basket<Product> basket = new Basket<>();
    for (Product product : load("book,50\\nbag,120")) basket.add(product);
    System.out.println(basket);
    System.out.println(basket.total());
  }
}`;
const DCK3=`import java.util.*;
import java.util.concurrent.*;
class SeatCounter {
  private int reserved = 0;
  synchronized void reserve(int seats) {
    reserved += seats;
  }
  int get() { return reserved; }
}
public class Main {
  public static void main(String[] args) throws Exception {
    ExecutorService pool = Executors.newFixedThreadPool(2);
    SeatCounter counter = new SeatCounter();
    List<Callable<Integer>> tasks = List.of(
      () -> { counter.reserve(2); return counter.get(); },
      () -> { counter.reserve(3); return counter.get(); },
      () -> { counter.reserve(5); return counter.get(); }
    );
    List<Future<Integer>> futures = pool.invokeAll(tasks);
    pool.shutdown();
    for (Future<Integer> future : futures)
      System.out.print(future.get() + " ");
    System.out.println("| " + counter.get());
  }
}`;
const DCK_PAY=`class PaymentService {
  void pay(String method, int amount) {
    if (method.equals("CASH")) {
      System.out.println("Pay by cash: " + amount);
    } else if (method.equals("CARD")) {
      System.out.println("Pay by card: " + amount);
    } else if (method.equals("BANK")) {
      System.out.println("Pay by bank transfer: " + amount);
    } else {
      throw new IllegalArgumentException("Unsupported method");
    }
  }
}`;
const g1='Đoạn code 1 · Kế thừa và đa hình (Câu 1–7)',g2='Đoạn code 2 · Generics, I/O, Factory (Câu 8–13)',g3='Đoạn code 3 · ExecutorService, synchronized (Câu 14–20)';
EX.push({id:'dck',name:'Đề chính thức DCK 25-26',desc:'Đề cuối kỳ HKII 2025–2026: 20 câu trắc nghiệm (3 đoạn code) + 3 bài tự luận. Có đáp án.',qs:[
...GR(g1,DCK1,[
MC('Trong <code>System.out.println(account.summary());</code>, phương thức <code>type()</code> nào được gọi bên trong <code>summary()</code>?',['<code>Account.type()</code> vì biến <code>account</code> có kiểu khai báo là Account','<code>SavingAccount.type()</code> vì object thực tế là SavingAccount','Cả hai phương thức đều được gọi','Không phương thức nào được gọi vì <code>summary()</code> không override'],1,'<code>type()</code> là instance method nên JVM dùng đa hình động: chạy bản của đối tượng thực <code>SavingAccount</code>.'),
MC('Kết quả của <code>account.rules()</code> và <code>((SavingAccount) account).rules()</code> lần lượt là gì?',['base<br>base','saving<br>saving','base<br>saving','saving<br>base'],2,'<code>rules()</code> là static: bị che khuất (hiding), chọn theo <b>kiểu khai báo</b>. Biến kiểu <code>Account</code> → base; sau ép kiểu <code>SavingAccount</code> → saving.'),
MC('Nhận định nào đúng về thuộc tính <code>id</code> trong lớp <code>Account</code>?',['Có thể đổi <code>id</code> sau khi tạo vì id là String','Truy cập trực tiếp <code>account.id</code> từ <code>main</code>','Chỉ gán được một lần, trong constructor của <code>Account</code>','Lớp con <code>SavingAccount</code> truy cập trực tiếp <code>id</code> vì kế thừa'],2,'<code>private final</code>: <code>final</code> chỉ cho gán một lần (trong constructor); <code>private</code> chặn mọi lớp khác, kể cả lớp con.'),
MC('Nếu thêm <code>@Override</code> trước <code>public static String rules()</code> trong <code>SavingAccount</code> thì sao?',['Chạy bình thường, output không đổi','Lỗi biên dịch vì phương thức static không override theo cơ chế đa hình instance method','Lỗi runtime khi gọi <code>account.rules()</code>','Output của <code>account.rules()</code> đổi thành saving'],1,'<code>@Override</code> chỉ dùng cho instance method/implement interface. Static chỉ bị che khuất → lỗi biên dịch “method does not override…”.'),
MC('Output của đoạn code 1 là gì?',['A1:Account:800.0<br>limit<br>saving<br>saving','A1:Saving:800.0<br>limit<br>base<br>saving','A1:Saving:600.0<br>limit<br>base<br>saving','A1:Account:800.0<br>amount<br>base<br>saving'],1,'rút 200 ≤ 300 → balance 800.0; <code>summary()</code> = <code>A1:Saving:800.0</code>. Rút 400 &gt; 300 → ném “limit”, in <code>limit</code>. Sau đó <code>base</code>, <code>saving</code>.'),
MC('Thêm <code>Account another = new Account("A2", 100); System.out.println(((SavingAccount) another).type());</code> thì sao?',['In ra Saving','In ra Account','Lỗi biên dịch vì không được ép kiểu từ Account sang SavingAccount','Biên dịch được nhưng lỗi runtime do <code>ClassCastException</code>'],3,'Downcast hợp lệ về cú pháp (cùng cây kế thừa) nhưng đối tượng thực là <code>Account</code> → <code>ClassCastException</code> lúc chạy.'),
MC('Sửa <code>@Override public void withdraw(double amount)</code> trong <code>SavingAccount</code> thành <code>private void withdraw(double amount)</code>, nhận định nào đúng?',['Vẫn chạy vì private an toàn hơn public','Lỗi biên dịch vì không được giảm mức truy cập khi override','Chạy nhưng <code>Account.withdraw()</code> luôn được gọi','Chỉ lỗi khi <code>amount &gt; dailyLimit</code>'],1,'Override không được thu hẹp quyền truy cập (public → private): “attempting to assign weaker access privileges”.')]),
...GR(g2,DCK2,[
MC('Ý nghĩa của <code>class Basket&lt;T extends Priced&gt;</code> là gì?',['T là bất kỳ kiểu nào','T phải là Product','T phải là kiểu implement hoặc kế thừa từ <code>Priced</code>','T chỉ có thể là interface'],2,'Bounded type: <code>extends</code> dùng cho cả lớp và interface; T phải cài <code>Priced</code> hoặc là kiểu con của nó.'),
MC('Dòng mã nào gây lỗi biên dịch?',['<code>Basket&lt;Product&gt; basket = new Basket&lt;&gt;();</code>','<code>Basket&lt;Priced&gt; basket = new Basket&lt;&gt;();</code>','<code>Basket&lt;String&gt; basket = new Basket&lt;&gt;();</code>','<code>Product p = ProductFactory.fromCsv("pen,20");</code>'],2,'<code>String</code> không cài <code>Priced</code> → “type argument String is not within bounds of type-variable T”. <code>Priced</code> (interface) thì thỏa chính ràng buộc.'),
MC('Output của đoạn code 2 là gì?',['[book=50, bag=120]<br>170','[Product, Product]<br>170','book=50,bag=120<br>170','[book, bag]<br>170'],0,'<code>Product.toString()</code> = <code>name=price</code>; <code>ArrayList.toString()</code> in dạng <code>[e1, e2]</code>; tổng 50+120 = 170.'),
MC('Nếu đầu vào là <code>load("book,50\\npen,x")</code> thì sao?',['Bỏ qua dòng <code>pen,x</code>, in tổng 50','In <code>book=50</code> rồi in lỗi IOException','Phát sinh <code>NumberFormatException</code> khi phân tích "x" thành số nguyên','Lỗi biên dịch vì chuỗi không đúng định dạng CSV'],2,'<code>Integer.parseInt("x")</code> ném <code>NumberFormatException</code> (unchecked) lúc chạy.'),
MC('Vì sao <code>price()</code> trong <code>Product</code> phải khai báo <code>public</code>?',['Vì mọi phương thức Java đều phải public','Vì đang cài đặt phương thức của interface <code>Priced</code>, mà phương thức interface mặc định là public','Vì <code>price()</code> được gọi trong vòng lặp for','Vì lớp có thuộc tính price là private'],1,'Phương thức interface mặc định <code>public abstract</code>; khi cài đặt không được giảm quyền truy cập.'),
MC('Vai trò thiết kế của <code>ProductFactory</code>?',['Factory đơn giản tách logic tạo Product từ chuỗi CSV khỏi lớp sử dụng','Singleton vì chỉ có một phương thức static','Decorator vì bổ sung hành vi cho Product','Adapter vì chuyển interface Priced thành Product'],0,'Simple Factory idiom: đóng gói việc phân tích CSV và khởi tạo <code>Product</code>, tách trách nhiệm khỏi <code>Main</code>.')]),
...GR(g3,DCK3,[
MC('<code>Executors.newFixedThreadPool(2)</code> có ý nghĩa gì?',['Tạo tối đa 2 task trong toàn chương trình','Tạo thread pool có tối đa 2 thread làm việc đồng thời','Tạo đúng 2 object Callable','Tạo 2 tiến trình hệ điều hành độc lập'],1,'Pool cố định n worker; task vượt quá xếp hàng đợi cho đến khi có luồng rảnh.'),
MC('Vai trò của <code>Future&lt;Integer&gt;</code> trong đoạn code 3?',['Đại diện cho kết quả có thể nhận được sau khi task hoàn thành','Tạo thread mới thủ công','Thay thế hoàn toàn Callable','Khóa object trong vùng đồng bộ'],0,'<code>Future</code> là chỗ giữ kết quả của tính toán bất đồng bộ; <code>get()</code> chờ và lấy kết quả.'),
MC('Tác dụng chính của <code>synchronized void reserve(int seats)</code>?',['Làm các task chạy tuần tự theo thứ tự khai báo trong <code>List.of</code>','Đảm bảo tại một thời điểm chỉ một thread cập nhật <code>reserved</code> trên cùng object','Làm <code>get()</code> cũng tự động đồng bộ','Làm ExecutorService tự động shutdown'],1,'Khóa monitor của <code>this</code> → loại trừ lẫn nhau, tránh race condition. Không quy định thứ tự task, không ảnh hưởng <code>get()</code> (không synchronized).'),
MC('Nhận định nào đúng về <code>invokeAll(tasks)</code>?',['Trả về ngay mà không chờ task','Chỉ chạy task đầu tiên','Chờ tất cả task hoàn thành và trả danh sách Future ứng với danh sách task đầu vào','Luôn trả kết quả theo thứ tự task hoàn thành trước'],2,'Lời gọi blocking; thứ tự <code>List&lt;Future&gt;</code> trùng thứ tự task truyền vào.'),
MC('Nhận định nào đúng nhất về output đoạn code 3?',['Luôn in chính xác: 2 5 10 | 10','Luôn in chính xác: 2 3 5 | 10','Giá trị từng Future có thể đổi theo lịch chạy thread, nhưng giá trị sau dấu | là 10','Giá trị sau | có thể nhỏ hơn 10 vì <code>reserve()</code> có synchronized'],2,'Thứ tự chạy ba task không tất định (vd 5 3 10 hoặc 2 10 ...), nhưng <code>invokeAll</code> chờ xong và cộng được bảo vệ → tổng luôn 2+3+5 = 10.'),
MC('Nếu bỏ <code>synchronized</code> khỏi <code>reserve()</code>, điều gì có thể xảy ra?',['Chắc chắn lỗi biên dịch','Chắc chắn deadlock','Giá trị cuối của <code>reserved</code> có thể nhỏ hơn 10 do race condition','Giá trị cuối luôn lớn hơn 10'],2,'<code>reserved += seats</code> là đọc–cộng–ghi; hai luồng xen kẽ gây lost update → tổng có thể hụt.'),
MC('Sửa cuối <code>main</code>: <code>for (task : tasks) pool.submit(task); pool.shutdown(); System.out.println(counter.get());</code>. Nhận định nào đúng?',['Chắc chắn in 10 vì <code>shutdown()</code> luôn chờ task xong','Có thể in giá trị nhỏ hơn 10 vì chương trình không chờ task hoàn thành trước khi đọc <code>counter.get()</code>','Chắc chắn in 0','Lỗi biên dịch vì <code>submit()</code> không nhận Callable'],1,'<code>shutdown()</code> non-blocking: chỉ ngừng nhận việc mới. Muốn chờ phải <code>awaitTermination</code>, <code>invokeAll</code> hoặc <code>Future.get()</code>.')]),

ES('<b>Bài 2 (2.5 điểm) – Thiết kế hệ thống hướng đối tượng.</b> Hệ thống quản lý lớp học thực hành lập trình giúp giảng viên tổ chức buổi học, giao bài tập, chấm điểm. Mỗi khóa học có mã, tên, một giảng viên phụ trách và danh sách sinh viên. Trong khóa học có nhiều hoạt động: bài giảng lý thuyết (nội dung, tài liệu đính kèm), bài thực hành lập trình (nộp mã nguồn, có thể chấm tự động bằng bộ test), bài kiểm tra (trắc nghiệm chấm tự động; tự luận giảng viên chấm thủ công). Mỗi bài nộp lưu sinh viên nộp, thời điểm nộp, nội dung nộp và điểm nếu đã chấm.',[
{q:'<b>1.</b> Xác định các lớp chính, quan hệ giữa các lớp và vẽ biểu đồ lớp (Class Diagram). Sử dụng abstract class và interface hợp lý.',umlSol:UML_DCK,sol:`<p>Gợi ý các điểm chấm: <code>User</code> abstract ← <code>Teacher</code>, <code>Student</code>; <code>Course</code> có 1 giảng viên, nhiều sinh viên, nhiều hoạt động (composition); <code>LearningActivity</code> abstract ← <code>Lecture</code> và <code>GradableActivity</code> abstract (có bài nộp) ← <code>CodingExercise</code>, <code>Exam</code> abstract ← <code>MultipleChoiceExam</code>, <code>EssayExam</code>. Khả năng <b>chấm tự động</b> không chung cho mọi lớp nên đặt ở <b>interface</b> <code>AutoGradable</code> (CodingExercise, MultipleChoiceExam cài đặt); <code>EssayExam</code> chấm thủ công qua <code>manualGrade</code>. <code>Submission</code> lưu sinh viên, thời điểm, nội dung, điểm.</p>`},
{q:'<b>2.</b> Bổ sung yêu cầu: “hệ thống hỗ trợ bài tập nhóm và cơ chế chấm chéo giữa các nhóm sinh viên”. Trình bày thiết kế cần mở rộng thế nào để hạn chế sửa mã nguồn cũ.',sol:`<p>Áp dụng <b>OCP</b>: mở rộng bằng lớp mới, không sửa lớp cũ.</p><p><b>A. Trừu tượng hóa người nộp.</b> <code>Submission</code> đang gắn cứng <code>Student</code>. Định nghĩa interface chung rồi để <code>Student</code> cài đặt, thêm <code>StudyGroup</code> cài đặt:</p>${code(`public interface Submitter {
  String getSubmitterId();
  String getDisplayName();
  List<Student> getMembers();
}
class StudyGroup implements Submitter { /* groupId, groupName, members */ }`)}<p><code>Submission</code> lưu <code>Submitter submitter</code> nên một bài nộp có thể của cá nhân hoặc nhóm.</p><p><b>B. Strategy cho chấm điểm.</b> Tách hành vi chấm thành chiến lược:</p>${code(`public interface GradingMechanism {
  void evaluate(Submission submission);
}
class PeerReviewMechanism implements GradingMechanism { /* danh sách PeerEvaluation, tính điểm trung bình */ }`)}<p><code>PeerEvaluation(evaluatorGroup, targetSubmission, score, feedback)</code>. Khi thêm tính năng chỉ thêm <code>StudyGroup</code>, <code>PeerReviewMechanism</code>, <code>PeerEvaluation</code>; các lớp cũ (<code>Course</code>, <code>Lecture</code>, <code>CodingExercise</code>…) giữ nguyên.</p>`}
]),
ES('<b>Bài 3 (1.0 điểm) – Kiểm thử hộp đen (phân lớp tương đương).</b> <code>boolean canRegisterCourse(int completedCredits, double gpa, boolean hasPrereq)</code> trả <code>true</code> khi: <code>completedCredits &gt;= 60</code>, <code>gpa &gt;= 2.0</code>, <code>hasPrereq == true</code>; các trường hợp còn lại trả <code>false</code>.',[
{q:'Hãy sinh bộ test theo kỹ thuật phân lớp tương đương (Equivalence Partitioning).',sol:`<h4>Lớp tương đương</h4>${TBL(['Tham số','Hợp lệ (thỏa quy tắc)','Không thỏa / không hợp lệ'],[['completedCredits','C1: ≥ 60','C2: 0 ≤ x &lt; 60 · C3: x &lt; 0 (âm)'],['gpa','G1: 2.0 ≤ gpa ≤ 4.0','G2: 0.0 ≤ gpa &lt; 2.0 · G3: &lt; 0 hoặc &gt; 4.0'],['hasPrereq','P1: true','P2: false']])}<h4>Bộ test</h4>${TBL(['TC','credits','gpa','prereq','Kỳ vọng','Lớp','Mục đích'],[['TC1','75','3.2','true','true','C1,G1,P1','Đủ cả ba điều kiện'],['TC2','45','3.0','true','false','C2,G1,P1','Thiếu tín chỉ'],['TC3','80','1.8','true','false','C1,G2,P1','GPA chưa đạt'],['TC4','90','2.8','false','false','C1,G1,P2','Chưa có môn tiên quyết'],['TC5','50','1.5','false','false','C2,G2,P2','Cả ba không thỏa'],['TC6 (biên)','60','2.0','true','true','C1,G1 biên','Biên hợp lệ chuẩn'],['TC7 (biên)','59','2.0','true','false','C2 sát biên','Sát dưới biên tín chỉ']])}<p>Nếu muốn xét dữ liệu không hợp lệ (âm, GPA ngoài thang) thì thêm ca cho C3, G3 với kết quả theo đặc tả.</p>`}
]),
ES('<b>Bài 4 (1.5 điểm) – Tối ưu thiết kế và Design Pattern.</b> Cho lớp <code>PaymentService</code> bên dưới.',[
{q:'<b>1.</b> Chỉ ra vấn đề thiết kế / code smell.',sol:'<ul><li>Vi phạm <b>OCP</b>: thêm MOMO, VNPAY, ZaloPay phải mở lớp để thêm nhánh <code>else if</code>, dễ gây lỗi hồi quy.</li><li>Vi phạm <b>SRP</b>: vừa điều phối thanh toán vừa chứa chi tiết từng loại.</li><li>Smell <b>Switch Statements / Magic String</b> (<code>"CASH"</code>, <code>"CARD"</code>, <code>"BANK"</code>): gõ sai chỉ phát hiện lúc chạy.</li></ul>'},
{q:'<b>2.</b> Đề xuất refactor bằng Interface hoặc Design Pattern.',sol:`<p><b>Strategy</b> (có thể kèm Simple Factory để ánh xạ chuỗi → chiến lược):</p>${code(`public interface PaymentStrategy { void pay(int amount); }
public class CashPayment implements PaymentStrategy {
  @Override public void pay(int amount) { System.out.println("Pay by cash: " + amount); }
}
public class CardPayment implements PaymentStrategy {
  @Override public void pay(int amount) { System.out.println("Pay by card: " + amount); }
}
public class BankPayment implements PaymentStrategy {
  @Override public void pay(int amount) { System.out.println("Pay by bank transfer: " + amount); }
}
public class PaymentService {            // Context
  private PaymentStrategy strategy;
  public PaymentService(PaymentStrategy strategy) { this.strategy = strategy; }
  public void setStrategy(PaymentStrategy s) { this.strategy = s; }
  public void processPayment(int amount) {
    if (strategy == null) throw new IllegalStateException("Payment strategy not configured");
    strategy.pay(amount);
  }
}`)}`},
{q:'<b>3.</b> Giải thích vì sao thiết kế mới dễ mở rộng khi thêm MOMO hoặc VNPAY.',sol:`<p>Chỉ cần thêm lớp mới cài <code>PaymentStrategy</code>, không sửa dòng nào của <code>PaymentService</code> và các lớp cũ:</p>${code(`public class MomoPayment implements PaymentStrategy {
  @Override public void pay(int amount) { System.out.println("Pay by MOMO wallet: " + amount); }
}
PaymentService service = new PaymentService(new MomoPayment());
service.processPayment(250000);
service.setStrategy(new VnPayPayment());   // đổi chiến lược lúc chạy`)}<p>Tuân thủ OCP, không nguy cơ hồi quy, test đơn vị từng lớp độc lập, hoán đổi thuật toán linh hoạt lúc chạy; <code>PaymentService</code> chỉ phụ thuộc interface (DIP).</p>`}
],DCK_PAY)
]});

/* =========================== ĐỀ TỰ TẠO 1 =========================== */
const T1A=`abstract class Pass {
  private final String id;
  private int visits;
  Pass(String id) { this.id = id; }
  void enter() { visits++; }
  abstract String area();
  final String label() {
    return id + "/" + area() + "/" + visits;
  }
}
class LabPass extends Pass {
  LabPass(String id) { super(id); }
  @Override String area() { return "lab"; }
}
class GuestPass extends Pass {
  GuestPass(String id) { super(id); }
  @Override String area() { return "guest"; }
}
public class Main {
  static String route(Pass pass) { return "standard"; }
  static String route(LabPass pass) { return "priority"; }
  static void checkIn(Pass pass) {
    pass.enter();
    pass = new GuestPass("G2");
    pass.enter();
  }
  public static void main(String[] args) {
    Pass card = new LabPass("L1");
    Pass alias = card;
    checkIn(card);
    System.out.println(alias.label());
    System.out.println(route(card));
    System.out.println(route((LabPass) alias));
  }
}`;
const T1B=`import java.io.*;
import java.util.*;
interface Scored {
  int score();
}
class Reading implements Scored {
  private final int value;
  Reading(int value) { this.value = value; }
  @Override public int score() { return value; }
}
public class Main {
  static List<Reading> load(Reader source) throws IOException {
    Map<String, Reading> byId = new LinkedHashMap<>();
    try (BufferedReader input = new BufferedReader(source)) {
      String line;
      while ((line = input.readLine()) != null) {
        String[] parts = line.split(":");
        byId.put(parts[0], new Reading(Integer.parseInt(parts[1])));
      }
    }
    return new ArrayList<>(byId.values());
  }
  static int sum(List<? extends Scored> items) {
    int total = 0;
    for (Scored item : items) {
      total += item.score();
    }
    return total;
  }
  public static void main(String[] args) throws IOException {
    List<Reading> items = load(new StringReader("A:4\\nB:7\\nA:9"));
    System.out.println(items.size() + "/" + sum(items));
  }
}`;
const T1C=`import java.util.concurrent.*;
class Quota {
  private int remaining = 3;
  synchronized boolean take(int units) {
    if (remaining < units) return false;
    remaining -= units;
    return true;
  }
  synchronized int left() { return remaining; }
}
public class Main {
  public static void main(String[] args) throws Exception {
    ExecutorService pool = Executors.newFixedThreadPool(2);
    Quota quota = new Quota();
    try {
      Callable<Boolean> a = () -> quota.take(2);
      Callable<Boolean> b = () -> quota.take(3);
      Future<Boolean> first = pool.submit(a);
      Future<Boolean> second = pool.submit(b);
      boolean resultA = first.get();
      boolean resultB = second.get();
      System.out.println(resultA + "/" + resultB + "/" + quota.left());
    } finally {
      pool.shutdown();
    }
  }
}`;
const T1_RECEIPT=`class ReceiptText {
  String render(String bookingId, boolean border, boolean copy) {
    String text = "Booking " + bookingId;
    if (border) {
      text = "[" + text + "]";
    }
    if (copy) {
      text = "COPY " + text;
    }
    return text;
  }
}`;
const h1='Đoạn code 1 · Thẻ ra vào (Câu 1–7)',h2='Đoạn code 2 · Tổng hợp chỉ số (Câu 8–13)',h3='Đoạn code 3 · Hạn mức tài nguyên (Câu 14–20)';
EX.push({id:'tt1',name:'Đề tự tạo 1 (Lập trình nâng cao)',desc:'20 câu trắc nghiệm + Quản lý hội thảo sinh viên, giá trị biên roomFee, refactor Decorator. Có đáp án.',qs:[
...GR(h1,T1A,[
MC('Chương trình in gì?',['L1/lab/0 → standard → priority','G2/guest/1 → standard → priority','L1/lab/1 → standard → priority','L1/lab/1 → priority → priority'],2,'<code>checkIn</code> tăng bộ đếm thẻ L1 một lần; lần tăng sau tác động lên thẻ cục bộ G2. <code>route(card)</code>: kiểu khai báo Pass → standard; sau ép kiểu LabPass → priority.'),
MC('Khi <code>alias.label()</code> gọi <code>area()</code>, phương thức nào chạy?',['Phương thức trừu tượng <code>Pass.area()</code>','<code>LabPass.area()</code>, theo lớp thực của đối tượng','<code>GuestPass.area()</code>, do lệnh gán trong <code>checkIn</code>','Không có lời gọi vì <code>label()</code> là final'],1,'<code>area()</code> là phương thức đối tượng nên đa hình runtime; <code>final</code> chỉ cấm override <code>label()</code>, không cấm gọi.'),
MC('Sau <code>checkIn(card)</code>, <code>card == alias</code> có giá trị nào?',['<code>true</code>, vì cả hai biến vẫn tham chiếu cùng thẻ ban đầu','<code>false</code>, vì phép gán tham số trong <code>checkIn</code> đổi cả biến <code>card</code> trong main','<code>false</code>, vì <code>Pass alias = card</code> sao chép đối tượng','Lỗi biên dịch vì kiểu khai báo là lớp trừu tượng'],0,'Java truyền bản sao của giá trị tham chiếu: gán lại tham số chỉ đổi biến cục bộ.'),
MC('Thêm <code>GuestPass g = (GuestPass) card;</code> sau <code>checkIn(card)</code> thì sao?',['g trỏ tới thẻ mã G2','g trỏ tới thẻ mã L1 qua kiểu mới','Lỗi biên dịch vì Java luôn cấm ép kiểu từ lớp trừu tượng','Biên dịch được, nhưng ném <code>ClassCastException</code> khi chạy'],3,'Ép từ Pass xuống GuestPass hợp lệ lúc biên dịch; đối tượng thực là <code>LabPass</code> → <code>ClassCastException</code>.'),
MC('Vì sao <code>route(card)</code> và <code>route((LabPass) alias)</code> chọn hai phương thức khác nhau?',['Phương thức static được chọn theo đối tượng thực như phương thức ghi đè','Nạp chồng được giải quyết khi biên dịch theo kiểu biểu thức đối số','Ép kiểu tạo đối tượng mới nên chạy phương thức mới','Hai lời gọi phải chọn cùng phương thức vì cùng một đối tượng'],1,'Overload chọn lúc biên dịch theo kiểu biểu thức: <code>Pass</code> → <code>route(Pass)</code>; <code>LabPass</code> → bản cụ thể hơn.'),
MC('Thêm <code>return id;</code> trong một phương thức mới của <code>LabPass</code>, nhận định nào đúng?',['Đọc được vì id là final','Đọc được vì LabPass và Pass cùng gói','Lỗi biên dịch vì id là trường private của Pass','Biên dịch được nhưng ném ngoại lệ khi đọc id'],2,'<code>private</code> chặn lớp con; <code>final</code> chỉ quy định việc gán.'),
MC('Với biên dịch thông thường bằng JDK, <code>javac Main.java</code> tạo ra gì?',['Tệp thực thi máy riêng cho hệ điều hành hiện tại','Chỉ tạo <code>Main.class</code>, vì các lớp còn lại không public','Kết quả in ra màn hình của main','Các tệp <code>.class</code> chứa bytecode để JVM thực thi'],3,'Sinh <code>.class</code> cho từng lớp (Pass, LabPass, GuestPass, Main); JVM chạy bytecode.')]),
...GR(h2,T1B,[
MC('Output của chương trình là gì?',['2/16','3/20','2/11','2/20'],0,'<code>put("A",9)</code> thay giá trị của khóa A (4 → 9). Còn hai khóa A, B: tổng 9 + 7 = 16 → <code>2/16</code>.'),
MC('Những kiểu đối số nào được chấp nhận ở <code>sum(...)</code>?',['Chỉ <code>List&lt;Scored&gt;</code>','Chỉ <code>List&lt;Reading&gt;</code>','Cả <code>List&lt;Reading&gt;</code> và <code>List&lt;String&gt;</code>','Cả <code>List&lt;Reading&gt;</code> và <code>List&lt;Scored&gt;</code>'],3,'<code>? extends Scored</code> nhận danh sách có phần tử là Scored hoặc kiểu con (Reading).'),
MC('Dòng nào gây lỗi biên dịch nếu thêm vào đầu <code>sum()</code>?',['<code>int n = items.size();</code>','<code>items.add(new Reading(0));</code>','<code>Scored first = items.get(0);</code>','<code>boolean empty = items.isEmpty();</code>'],1,'Với <code>? extends</code>, compiler chỉ biết phần tử là “một kiểu nào đó dưới Scored” nên thêm là không an toàn (Producer chỉ đọc).'),
MC('Xóa <code>throws IOException</code> ở <code>load()</code> và không thêm catch, điều gì xảy ra?',['Vẫn biên dịch vì main khai báo throws IOException','Vẫn biên dịch vì truyền vào StringReader','Lỗi biên dịch vì trong <code>load()</code> có thao tác ném checked exception chưa được xử lý hoặc khai báo','Lỗi chỉ xuất hiện khi dữ liệu có dòng trống'],2,'<code>readLine()</code> và đóng <code>BufferedReader</code> có thể ném <code>IOException</code> (checked).'),
MC('Nếu đầu vào chỉ có dòng <code>C:x</code>, điều gì xảy ra?',['<code>load()</code> trả danh sách rỗng rồi in 0/0','<code>load()</code> ném IOException vì số nguyên không hợp lệ','In 1/0 vì giá trị lỗi được thay bằng 0','<code>NumberFormatException</code> thoát khỏi <code>load()</code> và input được đóng'],3,'<code>parseInt("x")</code> ném <code>NumberFormatException</code>; try-with-resources đóng input khi rời khối do lỗi.'),
MC('Bao một Reader để bổ sung bộ đệm, <code>BufferedReader</code> gần nhất với mẫu nào?',['Decorator','Adapter, vì đổi luồng ký tự thành luồng byte','Singleton, vì chỉ tạo một bộ đệm','Abstract Factory, vì tạo họ đối tượng đọc và ghi'],0,'Vẫn là Reader, đồng thời bọc Reader khác để thêm tính năng: Decorator.')]),
...GR(h3,T1C,[
MC('<code>newFixedThreadPool(2)</code> giới hạn điều gì?',['Tổng số lần gọi submit trong vòng đời pool','Tối đa hai worker của pool xử lý tác vụ đồng thời','Mỗi worker phải xử lý đúng hai tác vụ','Hàng đợi luôn giới hạn hai tác vụ'],1,'Tối đa hai worker chạy đồng thời; tác vụ dư chờ trong hàng đợi.'),
MC('Vì sao <code>Callable&lt;Boolean&gt;</code> phù hợp với hai tác vụ này?',['Callable luôn chạy trước mọi Runnable','Callable thay thế đồng bộ hóa Quota','Tác vụ trả về giá trị thành công/thất bại qua <code>Future&lt;Boolean&gt;</code>','<code>Runnable.run()</code> cũng trả Boolean nhưng chỉ chạy trên luồng chính'],2,'<code>call()</code> trả V; <code>run()</code> trả void.'),
MC('Khi cả hai tác vụ hoàn thành bình thường, tập output có thể có là gì?',['Chỉ true/false/1','Chỉ false/true/0','true/true/-2 hoặc false/false/3','true/false/1 hoặc false/true/0'],3,'<code>take()</code> giữ khóa cả kiểm tra lẫn trừ. A lấy 2 trước → còn 1, B (cần 3) thất bại: <code>true/false/1</code>. B lấy 3 trước → còn 0, A thất bại: <code>false/true/0</code>.'),
MC('Nếu thân lambda của a là <code>{ throw new IllegalArgumentException("bad"); }</code>, ngoại lệ nào được ném trực tiếp từ <code>first.get()</code>?',['<code>ExecutionException</code>','<code>IllegalArgumentException</code>','<code>RejectedExecutionException</code>','<code>ClassCastException</code>'],0,'<code>get()</code> bọc lỗi của tác vụ trong <code>ExecutionException</code>; nguyên nhân ở <code>getCause()</code>.'),
MC('Khóa nào được giữ khi worker thực thi <code>quota.take(...)</code>?',['Khóa của <code>Quota.class</code>','Khóa của Future tương ứng','Monitor của đối tượng <code>quota</code>, bao trọn phần kiểm tra và cập nhật','Khóa của thread pool nên mọi tác vụ khác bị chặn'],2,'Instance method synchronized lấy monitor của <code>this</code> (đối tượng quota).'),
MC('Bỏ <code>synchronized</code> ở cả hai phương thức và chỉ thêm <code>volatile</code> cho <code>remaining</code>, nhận định nào đúng?',['Kết quả chắc chắn như bản gốc vì volatile làm phương thức nguyên tử','Hai worker vẫn có thể cùng qua bước kiểm tra vì kiểm tra và trừ là các thao tác riêng','Lỗi biên dịch vì volatile chỉ dùng cho tham chiếu','Luôn deadlock khi hai worker đọc remaining'],1,'volatile bảo đảm thấy lần ghi, không làm chuỗi kiểm tra–trừ nguyên tử.'),
MC('Vì sao đặt <code>pool.shutdown()</code> trong <code>finally</code>?',['Để chặn cho đến khi mọi tác vụ kết thúc','Để ngắt lập tức tất cả worker','Để cho phép nộp thêm tác vụ dù <code>get()</code> phát sinh lỗi','Để yêu cầu ngừng nhận tác vụ mới cả khi khối try kết thúc do ngoại lệ'],3,'<code>finally</code> vẫn chạy khi <code>get()</code> ném lỗi; <code>shutdown()</code> ngừng nhận việc mới và cho việc đã nộp hoàn thành.')]),

ES('<b>Bài 2 (2,5 điểm) – Quản lý hội thảo sinh viên.</b> Mỗi hội thảo có mã, tên và đúng một người tổ chức. Một hội thảo gồm một hoặc nhiều phiên, mỗi phiên có mã, giờ bắt đầu, sức chứa. Phiên trực tiếp có phòng, phiên trực tuyến có đường dẫn tham gia. Cả hai loại phiên đều có thể bật ghi hình theo cấu hình riêng từng phiên. Người tham dự đăng ký nhiều phiên; mỗi lượt đăng ký lưu người tham dự, phiên, thời điểm và trạng thái xác nhận hoặc hủy. Một người chỉ có tối đa một lượt đăng ký đang xác nhận cho cùng một phiên; số lượt đang xác nhận không vượt sức chứa.',[
{q:'<b>1.</b> Xác định lớp chính và vẽ biểu đồ lớp UML. Thể hiện bội số các quan hệ chính; dùng ít nhất một lớp trừu tượng và một interface có vai trò rõ ràng.',umlSol:UML_TT1,sol:'<ul><li><code>Session</code> abstract gom mã, giờ, sức chứa; <code>InPersonSession</code> (room), <code>OnlineSession</code> (joinUrl) cung cấp thông tin riêng.</li><li><code>Registration</code> là lớp liên kết Attendee–Session, giữ thời điểm và trạng thái CONFIRMED/CANCELLED. Dịch vụ đăng ký kiểm tra trùng và số chỗ rồi mới xác nhận; nếu nhiều yêu cầu đồng thời, kiểm tra và ghi phải là một thao tác nguyên tử.</li><li>Interface <code>Recording</code> định nghĩa thao tác ghi hình; mỗi phiên có thể gắn một triển khai tùy cấu hình, độc lập với loại phiên.</li></ul>'},
{q:'<b>2.</b> Trình bày cách mở rộng để thêm phiên kết hợp trực tiếp và trực tuyến, đồng thời hỗ trợ danh sách chờ theo thứ tự đăng ký khi hết chỗ. Giải thích cách hạn chế sửa mã cũ. Nếu giao diện dùng JavaFX theo MVC, chỉ rõ nơi nhận sự kiện bấm nút Đăng ký và nơi kiểm tra sức chứa.',sol:'<p><b>Phiên kết hợp:</b> thêm <code>HybridSession extends Session</code> có cả phòng và đường dẫn; dịch vụ đăng ký vẫn nhận <code>Session</code> và dùng cùng quy tắc sức chứa (OCP). Có thể dùng lại thành phần mô tả phòng/đường dẫn khi cần chia sẻ cài đặt.</p><p><b>Danh sách chờ:</b> thêm trạng thái <code>WAITING</code>. Khi hết chỗ, chính sách đăng ký tạo lượt chờ. Khi hủy một lượt đã xác nhận, chọn lượt chờ cũ nhất theo thời điểm (dùng mã lượt làm tiêu chí phụ nếu trùng giờ). Hủy và chuyển lượt chờ thành xác nhận trong cùng một giao dịch hoặc vùng khóa. Quy tắc nằm ở dịch vụ đăng ký, độc lập với các lớp phiên.</p><p><b>JavaFX MVC:</b> View hiển thị nút và trạng thái. <b>Controller</b> nhận sự kiện bấm nút Đăng ký và gọi dịch vụ. <b>Quy tắc kiểm tra sức chứa thuộc Model / tầng nghiệp vụ</b>; dữ liệu trả về quyết định giao diện hiển thị xác nhận, chờ hay lỗi.</p>'}
]),
ES('<b>Bài 3 (1 điểm) – Phân tích giá trị biên.</b> <code>int roomFee(int hours, boolean member)</code>: <code>hours</code> hợp lệ từ 1 đến 12 (kể cả hai đầu), ngoài miền ném <code>IllegalArgumentException</code>. Thuê 1–4 giờ giá trọn gói 40.000đ, 5–12 giờ 70.000đ. Nếu <code>member</code> là true, trừ 10.000đ sau khi tính giá trọn gói. Lập bảng ca kiểm thử theo phân tích giá trị biên (xét ngoài miền, điểm chuyển giá, hai giá trị member; dùng một ca chuẩn, đổi một tham số mỗi lần; ghi kết quả mong đợi).',[
{q:'Lập bảng ca kiểm thử.',sol:`<p>Ba vùng: miền hợp lệ [1,12], gói [1,4], gói [5,12]. Mốc ngoài miền 0 và 13, mốc quanh 4 và 5. Ca chuẩn <b>(7, false)</b>.</p>${TBL(['Ca','hours','member','Kết quả','Mục đích'],[['T01','7','false','70.000','Ca chuẩn'],['T02','0','false','IllegalArgumentException','Dưới cận dưới'],['T03','1','false','40.000','Cận dưới'],['T04','2','false','40.000','Ngay trên cận dưới'],['T05','3','false','40.000','Ngay trước mức cuối gói thấp'],['T06','4','false','40.000','Mức cuối gói thấp'],['T07','5','false','70.000','Mức đầu gói cao'],['T08','6','false','70.000','Ngay sau mức đầu gói cao'],['T09','11','false','70.000','Ngay dưới cận trên'],['T10','12','false','70.000','Cận trên'],['T11','13','false','IllegalArgumentException','Vượt cận trên'],['T12','7','true','60.000','Ưu đãi thành viên']])}<p>T06 và T07 phát hiện sai lệch ở ngưỡng đổi gói; T01 và T12 cho thấy giảm giá đúng 10.000đ trong cùng một gói.</p>`}
]),
ES('<b>Bài 4 (1,5 điểm) – Định dạng phiếu đặt chỗ.</b> Hệ thống sắp có thêm tùy chọn gắn hậu tố vào phiếu. Các tùy chọn phải kết hợp độc lập và thứ tự định dạng của các lời gọi hiện có phải được giữ nguyên.',[
{q:'<b>1.</b> Chỉ ra code smell trong thiết kế hiện tại và giải thích khó khăn khi thêm nhiều tùy chọn.',sol:'<p>Hai cờ boolean trộn việc chọn tùy chọn với thuật toán định dạng; <code>render("A7", true, true)</code> khó đọc nếu chỉ nhìn lời gọi. Mỗi tùy chọn mới kéo theo sửa chữ ký hoặc thêm nhánh trong cùng phương thức; số tổ hợp và thứ tự cần kiểm thử cũng tăng (boolean flag parameters, long parameter list).</p>'},
{q:'<b>2.</b> Đề xuất refactor bằng một mẫu thiết kế phù hợp; viết đoạn Java minh họa tạo đúng chuỗi của <code>render("A7", true, true)</code>.',sol:`<p><b>Decorator</b>: mọi đối tượng cài <code>Receipt</code>; phiếu cơ bản sinh chuỗi gốc, mỗi decorator bọc một <code>Receipt</code> để thêm một bước định dạng.</p>${code(`interface Receipt { String render(); }
record BasicReceipt(String bookingId) implements Receipt {
  public String render() { return "Booking " + bookingId; }
}
record WithBorder(Receipt inner) implements Receipt {
  public String render() { return "[" + inner.render() + "]"; }
}
record WithCopyLabel(Receipt inner) implements Receipt {
  public String render() { return "COPY " + inner.render(); }
}
Receipt receipt = new WithCopyLabel(new WithBorder(new BasicReceipt("A7")));
System.out.println(receipt.render()); // COPY [Booking A7]`)}<p>Decorator ngoài lấy kết quả từ đối tượng bên trong trước: <code>WithBorder</code> tạo <code>[Booking A7]</code> rồi <code>WithCopyLabel</code> tạo <code>COPY [Booking A7]</code>. Để giữ API cũ, <code>render(bookingId, border, copy)</code> có thể tạo phiếu cơ bản rồi bọc theo hai cờ đúng thứ tự trên.</p>`},
{q:'<b>3.</b> Giải thích cách bổ sung hậu tố và nơi cấu hình thứ tự áp dụng các tùy chọn.',sol:'<p>Thêm <code>WithSuffix</code> nối hậu tố vào kết quả của <code>inner.render()</code>. Nơi cấu hình (factory/builder hoặc lớp lắp ghép) dựng chuỗi decorator theo thứ tự cần áp dụng, nên các lớp định dạng sẵn có giữ nguyên.</p>'}
],T1_RECEIPT)
]});

/* =========================== ĐỀ TỰ TẠO 2 =========================== */
const T2A=`abstract class Notice {
  private final String body;
  Notice(String body) {
    this.body = body;
  }
  final String render() {
    return channel() + ":" + decorate(body);
  }
  protected abstract String channel();
  protected String decorate(String text) {
    return text;
  }
  static String transport() { return "local"; }
}
class SmsNotice extends Notice {
  SmsNotice(String body) { super(body); }
  @Override protected String channel() { return "sms"; }
  @Override protected String decorate(String text) {
    return "[" + text + "]";
  }
  static String transport() { return "gateway"; }
}
public class Main {
  public static void main(String[] args) {
    Notice notice = new SmsNotice("M7");
    System.out.println(notice.render());
    System.out.println(notice.transport() + "/" +
        ((SmsNotice) notice).transport());
    String value = new String("M7");
    System.out.println((value == "M7") + "/" + value.equals("M7"));
  }
}`;
const T2B=`import java.io.*;
import java.util.*;
class PrintJob implements Serializable {
  private static final long serialVersionUID = 1L;
  private final String id;
  private transient int retries;
  PrintJob(String id, int retries) {
    this.id = id;
    this.retries = retries;
  }
  String info() { return id + ":" + retries; }
}
public class Main {
  static <T extends Serializable> T roundTrip(T value, Class<T> type)
      throws IOException, ClassNotFoundException {
    ByteArrayOutputStream bytes = new ByteArrayOutputStream();
    try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {
      out.writeObject(value);
    }
    try (ObjectInputStream in = new ObjectInputStream(
        new ByteArrayInputStream(bytes.toByteArray()))) {
      return type.cast(in.readObject());
    }
  }
  public static void main(String[] args) throws Exception {
    Deque<PrintJob> queue = new ArrayDeque<>();
    queue.addLast(new PrintJob("A", 2));
    queue.addLast(new PrintJob("B", 4));
    PrintJob restored = roundTrip(queue.removeFirst(), PrintJob.class);
    System.out.println(restored.info() + "/" + queue.getFirst().info());
  }
}`;
const T2C=`import java.util.*;
import java.util.concurrent.*;
class Meter {
  private int total;
  synchronized int add(int delta) {
    total += delta;
    return total;
  }
  synchronized int value() { return total; }
}
public class Main {
  public static void main(String[] args) throws Exception {
    ExecutorService pool = Executors.newFixedThreadPool(2);
    Meter meter = new Meter();
    try {
      List<Callable<Integer>> jobs = List.of(
        () -> meter.add(4),
        () -> { throw new IllegalStateException("bad input"); },
        () -> meter.add(6)
      );
      List<Future<Integer>> results = pool.invokeAll(jobs);
      for (Future<Integer> result : results) {
        try {
          System.out.print(result.get() + " ");
        } catch (ExecutionException ex) {
          System.out.print(ex.getCause().getMessage() + " ");
        }
      }
      System.out.println("| " + meter.value());
    } finally {
      pool.shutdown();
    }
  }
}`;
const T2_SENDER=`class TicketSender {
  void send(String channel, String address, String text) {
    if ("MAIL".equals(channel)) {
      new MailGateway().postEmail(address, "Ticket", text);
    } else if ("SMS".equals(channel)) {
      new SmsGateway().sendText(address, text);
    } else {
      throw new IllegalArgumentException("Unknown channel");
    }
  }
}
// MailGateway.postEmail(String to, String subject, String body)
// SmsGateway.sendText(String number, String body)`;
const k1='Đoạn code 1 · Thông báo (Câu 1–7)',k2='Đoạn code 2 · Lưu và khôi phục lệnh in (Câu 8–13)',k3='Đoạn code 3 · Tác vụ có lỗi (Câu 14–20)';
EX.push({id:'tt2',name:'Đề tự tạo 2 (Lập trình nâng cao)',desc:'20 câu trắc nghiệm (Template Method, serialization, invokeAll lỗi) + Quản lý phiếu sửa chữa, pairwise, refactor Adapter. Có đáp án.',qs:[
...GR(k1,T2A,[
MC('Chương trình in gì?',['sms:M7 → local/gateway → false/true','sms:[M7] → local/gateway → false/true','sms:[M7] → gateway/gateway → false/true','sms:[M7] → local/gateway → true/true'],1,'Hai bước định dạng dùng bản của <code>SmsNotice</code> → <code>sms:[M7]</code>. Static theo kiểu biểu thức: <code>notice.transport()</code> → local; sau ép kiểu → gateway. <code>new String("M7")</code> khác tham chiếu literal: false/true.'),
MC('Từ khóa <code>final</code> trên <code>Notice.render()</code> có tác dụng gì?',['Buộc <code>channel()</code> và <code>decorate()</code> bên trong dùng bản lớp cha','Biến <code>render()</code> thành static','Cấm lớp con gọi <code>render()</code>','Cấm lớp con ghi đè <code>render()</code>, các bước bên trong vẫn có thể gọi phương thức ghi đè'],3,'<code>final</code> khóa việc ghi đè chính <code>render()</code>; trong thân, các lời gọi đối tượng vẫn phân giải động.'),
MC('Thêm <code>@Override</code> ngay trước <code>SmsNotice.transport()</code>, điều gì xảy ra?',['Biên dịch được, cả hai lời gọi in gateway','Biên dịch được, cả hai in local','Lỗi biên dịch vì phương thức static ở lớp con che khuất phương thức tĩnh của lớp cha','Lỗi khi chạy do notice có kiểu khai báo là lớp trừu tượng'],2,'<code>transport()</code> là static: che khuất (hiding), không override → <code>@Override</code> gây lỗi biên dịch.'),
MC('Lớp trừu tượng <code>Publisher</code> có <code>publish()</code> gọi <code>createNotice()</code>, từng lớp con ghi đè <code>createNotice()</code> để tạo loại <code>Notice</code> riêng. Đây là mẫu nào?',['Factory Method','Adapter','Proxy','Prototype'],0,'Lớp con quyết định sản phẩm cụ thể qua <code>createNotice()</code>; quy trình <code>publish()</code> dùng sản phẩm qua kiểu chung.'),
MC('Điều gì giải thích kết quả hai phép so sánh trên dòng in cuối?',['<code>==</code> so nội dung, <code>equals()</code> so địa chỉ','<code>new String("M7")</code> trả chính đối tượng literal','<code>==</code> so tham chiếu, còn <code>String.equals()</code> so nội dung','Hai chuỗi cùng nội dung luôn cùng tham chiếu'],2,'<code>new String("M7")</code> tạo đối tượng riêng: <code>==</code> false, <code>equals()</code> true.'),
MC('Mẫu nào mô tả sát nhất cấu trúc của <code>render()</code> và hai bước <code>channel()</code>, <code>decorate()</code>?',['Singleton','Template Method','Abstract Factory','Adapter'],1,'<code>render()</code> cố định trình tự, lớp con cài đặt/tùy biến từng bước: Template Method.'),
MC('Maven chạy unit test ở phase <code>test</code>, Checkstyle ở phase <code>verify</code>. Lệnh CI nào chạy cả hai và đóng gói?',['<code>mvn compile</code>','<code>mvn test</code>','<code>mvn package</code>','<code>mvn verify</code>'],3,'<code>mvn verify</code> đi qua test, package rồi verify (Checkstyle).')]),
...GR(k2,T2B,[
MC('Output của chương trình là gì?',['A:2/B:4','B:0/A:2','A:0/B:0','A:0/B:4'],3,'<code>removeFirst()</code> lấy A; <code>retries</code> là transient nên sau khôi phục = 0 → <code>A:0</code>. B còn trong hàng đợi với 4 → <code>A:0/B:4</code>.'),
MC('Phương thức nào có thể thay <code>queue.removeFirst()</code> để truyền phần tử đầu vào <code>roundTrip()</code> mà hàng đợi vẫn giữ nguyên?',['<code>queue.pollFirst()</code>','<code>queue.removeLast()</code>','<code>queue.getFirst()</code>','<code>queue.pollLast()</code>'],2,'<code>getFirst()</code> lấy phần tử đầu mà không xóa; các phương thức poll/remove đều lấy ra khỏi hàng đợi.'),
MC('Điều gì xảy ra nếu thêm <code>roundTrip(new Object(), Object.class);</code>?',['Lỗi biên dịch vì Object không thỏa cận <code>T extends Serializable</code>','Biên dịch được, luôn ném ClassNotFoundException','Biên dịch được và trả lại nguyên đối tượng đầu vào','Biên dịch được vì mọi lớp Java đều triển khai Serializable'],0,'<code>Object</code> không implements <code>Serializable</code> nên không thỏa cận kiểu.'),
MC('Thêm <code>private Object cache = new Object();</code> vào <code>PrintJob</code>, chương trình gốc có hiện tượng nào?',['Lỗi biên dịch trước khi tới main()','<code>writeObject(value)</code> ném <code>NotSerializableException</code> do đối tượng cache','cache tự động bị bỏ qua vì private','cache được lưu vì lớp có serialVersionUID'],1,'Tuần tự hóa mặc định đi qua trường đối tượng không static/transient; <code>Object</code> không serializable.'),
MC('Vì sao mã dùng <code>ByteArrayOutputStream</code> cùng <code>ObjectOutputStream</code>?',['Ghi mỗi thuộc tính thành một dòng văn bản','Nối dữ liệu vào tệp tạm trên đĩa','Tự động đổi PrintJob thành JSON','Giữ dữ liệu tuần tự hóa ở dạng byte trong bộ nhớ'],3,'Round trip trong bộ nhớ: ghi byte vào mảng, đọc lại từ mảng byte.'),
MC('Bộ lập lịch dùng một job mẫu, gọi <code>copy()</code> trên kiểu chung để tạo job mới mà không cần biết lớp cụ thể. Mẫu nào phù hợp nhất?',['Prototype','Singleton','Proxy','Abstract Factory'],0,'Tạo bản sao từ đối tượng mẫu có sẵn: Prototype.')]),
...GR(k3,T2C,[
MC('Nhận định nào đúng với <code>pool.invokeAll(jobs)</code>?',['Trả về ngay cả khi chưa có tác vụ nào hoàn thành','Trả danh sách Future theo thứ tự hoàn thành','Chờ các tác vụ hoàn thành và trả các Future theo thứ tự danh sách đầu vào','Ném trực tiếp IllegalStateException của tác vụ thứ hai vào main'],2,'Lỗi của tác vụ được lưu trong Future tương ứng, không ném từ <code>invokeAll</code>.'),
MC('Tập output có thể có là gì nếu luồng chính không bị ngắt?',['<code>4 bad input 10 | 10</code> hoặc <code>10 bad input 6 | 10</code>','Chỉ <code>4 bad input 10 | 10</code>','<code>4 bad input 6 | 10</code> hoặc <code>10 bad input 10 | 10</code>','<code>bad input 4 10 | 10</code> hoặc <code>bad input 6 10 | 10</code>'],0,'Cộng 4 trước: task1 trả 4, task3 trả 10. Cộng 6 trước: task3 trả 6, task1 trả 10. Vòng in luôn theo thứ tự task 1,2,3; tổng cuối luôn 10.'),
MC('Khi xử lý Future của tác vụ thứ hai, <code>ex.getCause()</code> trả về gì?',['null vì lỗi đã bị invokeAll bỏ qua','InterruptedException của luồng main','Một ExecutionException khác','<code>IllegalStateException</code> với thông điệp bad input'],3,'<code>get()</code> ném <code>ExecutionException</code>; nguyên nhân là <code>IllegalStateException("bad input")</code>.'),
MC('Đổi <code>add()</code> thành <code>synchronized void add(int delta)</code> và tách mỗi tác vụ thành hai lời gọi: <code>add()</code> rồi <code>value()</code>. Điều gì có thể xảy ra?',['Lỗi biên dịch vì hai phương thức synchronized không cùng tồn tại','Cả hai tác vụ thành công đều có thể trả về 10 vì lần cập nhật khác có thể xen giữa hai lời gọi','<code>value()</code> luôn thấy đúng tổng ngay sau cập nhật của chính tác vụ','Monitor được giữ liên tục từ đầu <code>add()</code> đến cuối <code>value()</code>'],1,'Kết thúc <code>add()</code> thì monitor nhả. Thứ tự: +4, +6, đọc task1, đọc task3 → cả hai đọc 10.'),
MC('Nếu tự tạo <code>Thread t</code> để chạy worker, gọi lệnh nào để JVM chạy công việc trên luồng mới?',['<code>t.run()</code>','<code>t.join()</code>','<code>t.start()</code>','<code>t.interrupt()</code>'],2,'<code>start()</code> khởi chạy luồng mới; <code>run()</code> trực tiếp chạy trên luồng đang gọi.'),
MC('Với <code>Runnable job</code>, <code>Future&lt;?&gt; f = pool.submit(job);</code>, giá trị <code>f.get()</code> khi tác vụ hoàn thành bình thường là gì?',['Giá trị nguyên do <code>job.run()</code> trả về','<code>null</code>','Một Thread đại diện cho worker','Một ExecutionException'],1,'<code>submit(Runnable)</code> cho Future có kết quả null; <code>run()</code> trả void.'),
MC('Trong server Echo TCP, mô hình nào giúp vòng <code>accept()</code> tiếp tục nhận kết nối khi các kết nối đã nhận còn đang xử lý?',['Vòng lặp nhận Socket từ <code>accept()</code> rồi giao việc đọc/ghi cho worker của pool','Sau mỗi <code>accept()</code>, đọc đến khi client đóng ngay trên luồng nhận rồi mới lặp','Đóng ServerSocket ngay sau kết nối đầu tiên','Gọi <code>worker.run()</code> trên luồng nhận và đợi xong mới <code>accept()</code> tiếp'],0,'Luồng nhận chỉ lo <code>accept()</code> và giao socket cho worker; worker xử lý đọc/ghi và đóng socket.')]),

ES('<b>Bài 2 (2,5 điểm) – Quản lý phiếu sửa chữa.</b> Trung tâm dịch vụ quản lý người yêu cầu và kỹ thuật viên. Mỗi phiếu có mã, thuộc một người yêu cầu, được phân công tối đa một kỹ thuật viên. Phiếu gồm một hoặc nhiều hạng mục: kiểm tra, sửa lỗi hoặc thay linh kiện. Mỗi hạng mục có mã, trạng thái và cách tính chi phí theo loại; hạng mục thay linh kiện còn lưu mã linh kiện và số lượng. Từng hạng mục có thể yêu cầu khách chấp thuận trước khi thực hiện, tùy cấu hình. Mỗi lần đổi trạng thái phiếu, hệ thống lưu thời điểm, người cập nhật và trạng thái mới.',[
{q:'<b>1.</b> Xác định các lớp chính và vẽ biểu đồ lớp UML. Dùng lớp trừu tượng và interface ở vị trí phù hợp; thể hiện bội số các quan hệ chính.',umlSol:UML_TT2,sol:'<ul><li><code>Requester</code> và <code>Technician</code> kế thừa <code>User</code>. <code>Ticket</code> có một người yêu cầu, tối đa một kỹ thuật viên, ít nhất một hạng mục. Mỗi <code>StateChange</code> thuộc một phiếu và ghi đúng một người cập nhật.</li><li><code>WorkItem</code> abstract gom mã, trạng thái và hợp đồng <code>cost()</code>; ba lớp con tự tính chi phí; <code>PartItem</code> thêm mã linh kiện và số lượng.</li><li>Mỗi hạng mục dùng một <code>ApprovalPolicy</code>: bản yêu cầu chấp thuận chỉ cho thực hiện khi đã ghi nhận chấp thuận (vd qua <code>approvedAt</code>); bản mặc định cho phép thực hiện ngay. Quy tắc chọn theo cấu hình từng mục.</li></ul>'},
{q:'<b>2.</b> Trình bày cách bổ sung nhóm hạng mục lồng nhau để tính tổng chi phí. Đề xuất cách cấu hình để tầng nghiệp vụ dùng được cả lưu tệp và lưu SQLite; ở mỗi cấu hình, kho phiếu và kho lịch sử phải cùng phương thức lưu. Giải thích cách giảm sửa mã đang có.',sol:'<p><b>Composite.</b> Thêm <code>WorkGroup extends WorkItem</code> chứa các <code>WorkItem</code>; <code>cost()</code> của nhóm cộng chi phí các mục con. Nhóm có thể chứa nhóm khác, cây không có chu trình. <code>Ticket</code> vẫn dùng kiểu chung <code>WorkItem</code>.</p><p><b>Lưu tệp và SQLite.</b> Tầng nghiệp vụ dùng <code>TicketRepository</code> và <code>HistoryRepository</code>. Dùng <code>StorageFactory</code> (<b>Abstract Factory</b>) tạo cả hai kho: <code>FileStorageFactory</code> trả cặp kho tệp, <code>SqliteStorageFactory</code> trả cặp kho SQLite dùng chung cấu hình JDBC. Việc chọn factory nằm ở nơi khởi tạo; mã nghiệp vụ chỉ gọi hai hợp đồng kho, chi tiết định dạng và truy vấn thuộc các lớp lưu trữ (DIP, OCP).</p>'}
]),
ES('<b>Bài 3 (1 điểm) – Phân lớp tương đương và pairwise.</b> <code>boolean canDispatch(int payloadKg, int distanceKm, boolean hasLabel)</code>. Chỉ xét đầu vào hợp lệ: tải trọng 1–50 kg, khoảng cách 1–100 km. Trả <code>true</code> khi tải trọng ≤ 20 kg, khoảng cách ≤ 30 km và đã dán nhãn; các trường hợp khác trong miền trả <code>false</code>.',[
{q:'<b>1.</b> Chỉ ra các lớp tương đương của từng tham số và chọn một giá trị đại diện cho mỗi lớp.',sol:TBL(['Tham số','Lớp thỏa điều kiện','Lớp không thỏa điều kiện'],[['payloadKg','1–20 kg · chọn <b>10</b>','21–50 kg · chọn <b>35</b>'],['distanceKm','1–30 km · chọn <b>15</b>','31–100 km · chọn <b>60</b>'],['hasLabel','Có nhãn · <b>true</b>','Chưa dán nhãn · <b>false</b>']])},
{q:'<b>2.</b> Từ các đại diện, lập 4 ca kiểm thử bao phủ mọi cặp mức (pairwise), có ít nhất một ca trả true; ghi kết quả mong đợi.',sol:`${TBL(['Ca','payloadKg','distanceKm','hasLabel','Mong đợi'],[['T01','10','15','true','true'],['T02','10','60','false','false'],['T03','35','15','false','false'],['T04','35','60','true','false']])}<p>Phủ cặp: (tải, khoảng cách) có (10,15), (10,60), (35,15), (35,60); (tải, nhãn) và (khoảng cách, nhãn) đều có cả hai trạng thái nhãn với mỗi mức. T01 thỏa đồng thời ba điều kiện. Mỗi ca chỉ đóng góp một tổ hợp cho một cặp cố định nên cần <b>ít nhất 4 ca</b> để phủ 4 tổ hợp của cặp đó.</p>`}
]),
ES('<b>Bài 4 (1,5 điểm) – Gửi thông báo phiếu sửa chữa.</b> Hai API có sẵn cùng trả về void. Hệ thống cần thêm kênh PUSH với một API khác.',[
{q:'<b>1.</b> Chỉ ra code smell và mức phụ thuộc của <code>TicketSender</code> vào các API hiện tại.',sol:'<p><code>TicketSender</code> vừa chọn kênh, vừa khởi tạo gateway, vừa biết chữ ký API và tiêu đề email. Mỗi kênh mới làm dài chuỗi điều kiện đồng thời buộc lớp này phụ thuộc thêm một API cụ thể (vi phạm OCP, SRP, DIP; phụ thuộc cứng vào lớp cụ thể bằng <code>new</code>).</p>'},
{q:'<b>2.</b> Đề xuất refactor bằng interface hoặc mẫu thiết kế; viết đoạn Java ngắn (interface chung, cách nối với API email, cách <code>TicketSender</code> gọi). Giữ tiêu đề email “Ticket” và hành vi ném <code>IllegalArgumentException</code> với kênh lạ.',sol:`<p><b>Adapter</b> + interface chung: <code>Channel</code> định nghĩa thao tác theo nhu cầu của <code>TicketSender</code>; <code>MailChannel</code>, <code>SmsChannel</code> chuyển đổi lời gọi sang từng API. Bảng ánh xạ kênh đưa vào constructor.</p>${code(`interface Channel { void send(String address, String text); }
class MailChannel implements Channel {
  public void send(String address, String text) {
    new MailGateway().postEmail(address, "Ticket", text);
  }
}
class SmsChannel implements Channel {
  public void send(String address, String text) {
    new SmsGateway().sendText(address, text);
  }
}
class TicketSender {
  private final Map<String, Channel> channels;
  TicketSender(Map<String, Channel> channels) {
    this.channels = Map.copyOf(channels);
  }
  void send(String channel, String address, String text) {
    Channel target = channel == null ? null : channels.get(channel);
    if (target == null) {
      throw new IllegalArgumentException("Unknown channel");
    }
    target.send(address, text);
  }
}
TicketSender sender = new TicketSender(Map.of(
    "MAIL", new MailChannel(), "SMS", new SmsChannel()));
sender.send("MAIL", "a@example.com", "Ready");`)}`},
{q:'<b>3.</b> Giải thích cách thêm kênh PUSH vào thiết kế mới.',sol:'<p>Viết <code>PushChannel implements Channel</code>, chuyển <code>address</code> và <code>text</code> sang API push tương ứng, rồi thêm ánh xạ <code>"PUSH"</code> ở nơi khởi tạo. <code>TicketSender.send()</code> vẫn dùng cùng một hợp đồng; kênh lạ hoặc null tiếp tục ném <code>IllegalArgumentException</code>.</p>'}
],T2_SENDER)
]});

/* =========================== LOẠI ĐỀ CHỈ VẼ SƠ ĐỒ UML (16 CÂU) =========================== */
EX.push({id:'uml5',kind:'uml',name:'Đề chỉ vẽ sơ đồ UML (16 câu)',desc:'11 bài đọc đề phân tích + 5 bài đọc mã Java chuyển sang biểu đồ lớp UML (trung bình–khó). Có sơ đồ lời giải tương tác.',qs:[
ES('<b>Câu 1 · Hệ thống tính lương &amp; phòng ban.</b> Công ty quản lý nhân sự (<code>Employee</code>) gồm nhân viên toàn thời gian (<code>FullTimeEmployee</code>, có lương cứng và thưởng) và cộng tác viên theo giờ (<code>PartTimeEmployee</code>, tính theo số giờ và đơn giá). Mỗi nhân viên thuộc một phòng ban (<code>Department</code>); nếu phòng ban giải thể thì nhân viên vẫn được giữ hồ sơ để điều chuyển. Mọi khoản chi trả đều tuân theo hợp đồng <code>Payable</code> (phương thức <code>calcPay()</code>), áp dụng cho cả nhân viên lẫn gói phụ cấp dự án (<code>ProjectAllowance</code>). Cuối tháng, dịch vụ tính lương (<code>PayrollService</code>) nhận danh sách <code>Payable</code> cùng nhân viên và áp dụng chính sách thuế (<code>TaxPolicy</code>) để xuất phiếu lương (<code>Payslip</code>).',[
{q:'Vẽ biểu đồ lớp UML cho hệ thống trên (bấm vào thẻ hoặc đường nối trong lời giải để xem giải thích chi tiết).',umlSol:UML_E1,sol:'<ul><li><b>Keyword → Aggregation (◇):</b> <i>“phòng ban giải thể thì nhân viên vẫn được giữ hồ sơ”</i> → <code>Department ◇── Employee</code> (0..1 – *).</li><li><b>Keyword → extends (▷) &amp; implements (⇢▷):</b> <i>“nhân sự gồm nhân viên toàn thời gian, cộng tác viên”</i> → <code>extends Employee</code>; <i>“tuân theo hợp đồng Payable, áp dụng cho cả phụ cấp”</i> → <code>Employee</code> và <code>ProjectAllowance</code> cùng <code>implements Payable</code>.</li><li><b>Keyword → Dependency (⇢):</b> <i>“nhận danh sách Payable… để xuất Payslip”</i> → <code>PayrollService ⇢ Payable, Payslip</code>.</li></ul>'}
]),
ES('<b>Câu 2 · Hệ thống mượn trả &amp; phạt quá hạn Thư viện.</b> Thư viện quản lý đầu sách (<code>BookTitle</code>), mỗi đầu sách có thể có nhiều bản sao vật lý (<code>BookCopy</code>, mã vạch, trạng thái); nếu xóa đầu sách thì toàn bộ bản sao của đầu sách đó cũng bị hủy theo. Tác giả (<code>Author</code>) viết một hoặc nhiều đầu sách (một đầu sách có thể nhiều tác giả đồng sáng tác). Độc giả (<code>Reader</code>) lập các phiếu mượn (<code>LoanTicket</code>); mỗi phiếu mượn gồm tối thiểu một dòng mượn (<code>LoanLine</code>, ghi ngày hạn trả, ngày trả thực tế) gắn với một bản sao vật lý và gắn chặt vòng đời với phiếu mượn. Mỗi dòng mượn áp dụng một quy tắc tính phạt (<code>FineRule</code>) gồm phạt sách thường (<code>StandardFine</code>) và phạt sách hiếm (<code>RareBookFine</code>).',[
{q:'Vẽ biểu đồ lớp UML cho hệ thống trên (chú ý phân biệt lớp đầu sách với bản sao vật lý, bội số và mẫu Strategy).',umlSol:UML_E2,sol:'<ul><li><b>Keyword → Composition (◆):</b> <i>“xóa đầu sách thì bản sao bị hủy theo”</i> → <code>BookTitle ◆── BookCopy</code>; <i>“dòng mượn gắn chặt vòng đời với phiếu”</i> → <code>LoanTicket ◆── LoanLine</code> (1 – 1..*).</li><li><b>Keyword → Association (→):</b> <i>“một hoặc nhiều đầu sách / nhiều tác giả”</i> → <code>Author 1..*──1..* BookTitle</code>; <code>LoanLine</code> gắn <code>BookCopy</code> và <code>FineRule</code>.</li><li><b>Keyword → implements (⇢▷):</b> <i>“quy tắc tính phạt gồm…”</i> → <code>StandardFine</code>, <code>RareBookFine</code> cài <code>FineRule</code>.</li></ul>'}
]),
ES('<b>Câu 3 · Hệ thống đặt món &amp; điều phối bếp nhà hàng.</b> Thực đơn nhà hàng gồm các món (<code>MenuItem</code>) chia thành món ăn (<code>Dish</code>, có thời gian nấu) và đồ uống (<code>Beverage</code>, có dung tích). Khách tại bàn (<code>Table</code>) tạo đơn đặt món (<code>Order</code>), có thể có tối đa một nhân viên phục vụ (<code>Waiter</code>) phụ trách. Mỗi đơn gồm một hoặc nhiều mục đặt (<code>OrderItem</code>, số lượng, ghi chú) gắn với một món và sẽ bị xóa theo nếu đơn bị hủy. Khi đơn sẵn sàng chế biến, bộ điều phối bếp (<code>KitchenDispatcher</code>) thông báo đồng loạt tới các màn hình theo dõi (<code>KitchenObserver</code>) gồm màn hình bếp nóng (<code>HotKitchenScreen</code>) và quầy pha chế (<code>BarScreen</code>).',[
{q:'Vẽ biểu đồ lớp UML cho hệ thống trên (thể hiện kế thừa, Composition, bội số và mẫu Observer cho màn hình bếp).',umlSol:UML_E3,sol:'<ul><li><b>Keyword → Composition (◆):</b> <i>“một hoặc nhiều mục đặt… bị xóa theo nếu đơn bị hủy”</i> → <code>Order ◆── OrderItem</code> (1 – 1..*).</li><li><b>Keyword → Association &amp; bội số:</b> <i>“tối đa một nhân viên phục vụ”</i> → <code>Order *──0..1 Waiter</code>; <code>Order *──1 Table</code>.</li><li><b>Keyword → Observer &amp; Dependency (⇢):</b> <i>“thông báo đồng loạt tới màn hình theo dõi”</i> → <code>KitchenDispatcher</code> giữ <code>KitchenObserver</code>, nhận <code>Order</code> khi thông báo (<code>⇢</code>).</li></ul>'}
]),
ES('<b>Câu 4 · Hệ thống thi trực tuyến &amp; ngân hàng câu hỏi.</b> Tài khoản hệ thống (<code>Account</code>) gồm giảng viên (<code>Instructor</code>) và sinh viên (<code>Student</code>). Giảng viên tạo nhiều đề thi (<code>Quiz</code>); mỗi đề thi gồm một hoặc nhiều câu hỏi (<code>Question</code>) lấy từ ngân hàng chung nên câu hỏi vẫn dùng lại được ở nhiều đề khác nhau. Câu hỏi gồm trắc nghiệm (<code>McqQuestion</code>) và tự luận (<code>EssayQuestion</code>); chỉ câu trắc nghiệm hỗ trợ chấm tự động qua giao diện <code>AutoScorable</code>. Khi sinh viên làm một đề thi, hệ thống tạo lượt làm bài (<code>Attempt</code>) chứa các câu trả lời (<code>AnswerRecord</code>) gắn chặt vòng đời với lượt làm bài, mỗi câu trả lời ứng với một câu hỏi. Dịch vụ chấm điểm (<code>GradingService</code>) nhận <code>Attempt</code> để tổng hợp điểm qua <code>AutoScorable</code>.',[
{q:'Vẽ biểu đồ lớp UML cho hệ thống trên (chú ý phân biệt Aggregation của ngân hàng câu hỏi và Composition của lượt làm bài).',umlSol:UML_E4,sol:'<ul><li><b>Keyword → Aggregation (◇):</b> <i>“câu hỏi vẫn dùng lại được ở nhiều đề khác nhau”</i> → <code>Quiz ◇── Question</code> (0..* – 1..*).</li><li><b>Keyword → Composition (◆):</b> <i>“câu trả lời gắn chặt vòng đời với lượt làm bài”</i> → <code>Attempt ◆── AnswerRecord</code> (1 – 0..*).</li><li><b>Keyword → implements (⇢▷) &amp; Dependency (⇢):</b> <i>“chỉ câu trắc nghiệm hỗ trợ chấm tự động”</i> → <code>McqQuestion implements AutoScorable</code>; <i>“nhận Attempt để tổng hợp điểm”</i> → <code>GradingService ⇢ Attempt, AutoScorable</code>.</li></ul>'}
]),
ES('<b>Câu 5 · Hệ thống nhà thông minh &amp; kịch bản tự động.</b> Ngôi nhà (<code>SmartHome</code>) sở hữu một hoặc nhiều phòng (<code>Room</code>); nếu xóa nhà thì các phòng bên trong không còn tồn tại. Mỗi phòng quản lý các thiết bị (<code>SmartDevice</code>) gồm đèn thông minh (<code>SmartLight</code>), điều hòa (<code>AirConditioner</code>) và cảm biến chuyển động (<code>MotionSensor</code>); nếu chuyển phòng thì thiết bị vẫn tồn tại độc lập. Chỉ đèn và điều hòa cho phép điều chỉnh mức độ qua giao diện <code>Adjustable</code>. Người dùng cấu hình các kịch bản (<code>AutomationScene</code>) gồm một hoặc nhiều hành động (<code>SceneAction</code>) gắn chặt vòng đời với kịch bản, mỗi hành động điều khiển một thiết bị; bộ thực thi (<code>SceneRunner</code>) nhận kịch bản để chạy.',[
{q:'Vẽ biểu đồ lớp UML cho hệ thống trên (phân biệt Composition, Aggregation, Interface và Dependency).',umlSol:UML_E5,sol:'<ul><li><b>Keyword → Composition (◆):</b> <i>“xóa nhà thì phòng không còn tồn tại”</i> → <code>SmartHome ◆── Room</code>; <i>“hành động gắn chặt vòng đời với kịch bản”</i> → <code>AutomationScene ◆── SceneAction</code>.</li><li><b>Keyword → Aggregation (◇):</b> <i>“chuyển phòng thì thiết bị vẫn tồn tại độc lập”</i> → <code>Room ◇── SmartDevice</code> (0..1 – *).</li><li><b>Keyword → implements (⇢▷) &amp; Dependency (⇢):</b> <i>“chỉ đèn và điều hòa điều chỉnh qua Adjustable”</i>; <i>“SceneRunner nhận kịch bản để chạy”</i> → <code>SceneRunner ⇢ AutomationScene</code>.</li></ul>'}
]),
ES('<b>Câu 6 · Hệ thống đặt phòng khách sạn.</b> Hệ thống quản lý người dùng gồm khách hàng (<code>Guest</code>) và lễ tân (<code>Receptionist</code>). Khách hàng đặt các đơn đặt phòng (<code>Booking</code>); mỗi đơn có mã, ngày nhận/trả, trạng thái, gắn với một khách hàng và từ một phòng (<code>Room</code>) trở lên. Phòng gồm phòng thường (<code>StandardRoom</code>) và phòng hạng sang (<code>SuiteRoom</code>) với cách tính giá mỗi đêm riêng. Mỗi đơn có thể có nhiều lần thanh toán (<code>Payment</code>) gắn chặt vòng đời với đơn, áp dụng một chính sách tính giá (<code>PricingPolicy</code>) và cài đặt hợp đồng tính tiền (<code>Billable</code>).',[
{q:'Vẽ biểu đồ lớp UML cho hệ thống trên (thể hiện lớp trừu tượng, interface, thuộc tính/phương thức chính, quan hệ và bội số).',umlSol:UML_U1,sol:'<ul><li><b>Keyword → extends (▷) &amp; implements (⇢▷):</b> <i>“người dùng gồm Guest và Receptionist”</i> → <code>extends User</code>; <i>“phòng gồm StandardRoom và SuiteRoom”</i> → <code>extends Room</code>; <i>“cài đặt hợp đồng tính tiền”</i> → <code>Booking implements Billable</code>.</li><li><b>Keyword → Composition (◆) &amp; Association:</b> <i>“thanh toán gắn chặt vòng đời với đơn”</i> → <code>Booking ◆── Payment</code> (1 – 0..*); <i>“từ một phòng trở lên”</i> → <code>Booking *──1..* Room</code>; dùng <code>PricingPolicy</code> (*..1).</li></ul>'}
]),
ES('<b>Câu 7 · Hệ thống giao hàng và đội xe.</b> Công ty vận chuyển quản lý phương tiện (<code>Vehicle</code>) gồm xe máy (<code>Motorbike</code>) và xe tải (<code>Truck</code>), mỗi loại có tầm hoạt động tối đa riêng. Tài xế (<code>Driver</code>) có thể được phân công điều khiển tối đa một phương tiện. Mỗi đơn vận chuyển (<code>Shipment</code>) có mã vận đơn, trạng thái, được giao cho tối đa một tài xế và gồm một hoặc nhiều kiện hàng (<code>Parcel</code>) phụ thuộc hoàn toàn vào đơn. Xe tải và đơn vận chuyển đều hỗ trợ theo dõi vị trí hiện tại (<code>Trackable</code>). Bộ phận điều phối (<code>DispatchService</code>) sử dụng chiến lược định tuyến (<code>RoutingStrategy</code>) để ước lượng thời gian và phân công đơn.',[
{q:'Vẽ biểu đồ lớp UML cho hệ thống trên (thể hiện lớp trừu tượng, interface, quan hệ và bội số).',umlSol:UML_U2,sol:'<ul><li><b>Keyword → extends (▷) &amp; implements (⇢▷):</b> <i>“phương tiện gồm xe máy và xe tải”</i> → <code>extends Vehicle</code>; <i>“hỗ trợ theo dõi vị trí hiện tại”</i> → <code>Truck</code>, <code>Shipment</code> cùng <code>implements Trackable</code>.</li><li><b>Keyword → Composition (◆) &amp; Association:</b> <i>“kiện hàng phụ thuộc hoàn toàn vào đơn”</i> → <code>Shipment ◆── Parcel</code> (1 – 1..*); <i>“tối đa một phương tiện / tối đa một tài xế”</i> → bội số <code>0..1</code>.</li><li><b>Keyword → Dependency (⇢):</b> <i>“DispatchService … ước lượng và phân công đơn”</i> → <code>DispatchService ⇢ Shipment</code>.</li></ul>'}
]),
ES('<b>Câu 8 · Hệ thống khám bệnh trực tuyến.</b> Phòng khám quản lý người dùng (<code>Person</code>) gồm bệnh nhân (<code>Patient</code>) và bác sĩ (<code>Doctor</code>, có chuyên khoa). Mỗi lịch hẹn (<code>Appointment</code>) nối một bệnh nhân với một bác sĩ, đi qua một kênh tư vấn (<code>ConsultChannel</code>) như gọi video (<code>VideoCall</code>) hoặc khám trực tiếp (<code>ClinicVisit</code>), và áp dụng một quy tắc tính phí (<code>FeePolicy</code>). Mỗi lịch hẹn có tối đa một hồ sơ bệnh án (<code>MedicalRecord</code>) gắn chặt với lịch hẹn; mỗi hồ sơ có thể gồm nhiều mục đơn thuốc (<code>PrescriptionItem</code>).',[
{q:'Vẽ biểu đồ lớp UML cho hệ thống trên (thể hiện lớp trừu tượng, interface, quan hệ và bội số).',umlSol:UML_U3,sol:'<ul><li><b>Keyword → extends (▷) &amp; implements (⇢▷):</b> <i>“người dùng gồm bệnh nhân và bác sĩ”</i> → <code>extends Person</code>; <i>“kênh tư vấn như gọi video hoặc khám trực tiếp”</i> → <code>VideoCall</code>, <code>ClinicVisit</code> cùng <code>implements ConsultChannel</code>.</li><li><b>Keyword → Composition (◆):</b> <i>“tối đa một hồ sơ bệnh án gắn chặt với lịch hẹn”</i> → <code>Appointment ◆── MedicalRecord</code> (1 – 0..1); <code>MedicalRecord ◆── PrescriptionItem</code> (1 – 0..*).</li></ul>'}
]),
ES('<b>Câu 9 · Hệ thống thương mại điện tử &amp; gói sản phẩm.</b> Cửa hàng bán các mặt hàng (<code>CatalogItem</code>) gồm sản phẩm đơn lẻ (<code>SingleProduct</code>), gói combo (<code>Bundle</code>, có thể chứa nhiều <code>CatalogItem</code> khác nhau theo mẫu Composite) và sản phẩm số (<code>DigitalItem</code>). Chỉ sản phẩm đơn lẻ và gói combo có thể giao vận (<code>Shippable</code>). Khách hàng (<code>Customer</code>) đặt nhiều đơn hàng (<code>Order</code>); mỗi đơn gồm một hoặc nhiều dòng đơn hàng (<code>OrderLine</code>) tham chiếu tới mặt hàng tương ứng, và có thể áp dụng tối đa một chính sách giảm giá (<code>DiscountPolicy</code>).',[
{q:'Vẽ biểu đồ lớp UML cho hệ thống trên (thể hiện lớp trừu tượng, interface, quan hệ và bội số).',umlSol:UML_U4,sol:'<ul><li><b>Keyword → Aggregation (◇) &amp; Composite:</b> <i>“Bundle chứa nhiều CatalogItem theo mẫu Composite”</i> → <code>Bundle ◇── CatalogItem</code> (0..* – 1..*).</li><li><b>Keyword → Composition (◆) &amp; implements (⇢▷):</b> <i>“đơn gồm một hoặc nhiều OrderLine”</i> → <code>Order ◆── OrderLine</code>; <i>“chỉ sản phẩm đơn lẻ và combo có thể giao vận”</i> → <code>implements Shippable</code>.</li></ul>'}
]),
ES('<b>Câu 10 · Hệ thống bãi đỗ xe thông minh.</b> Bãi đỗ xe (<code>ParkingLot</code>) sở hữu một hoặc nhiều chỗ đỗ (<code>ParkingSpot</code>). Các phương tiện (<code>Vehicle</code>) gồm xe máy (<code>Motorbike</code>), ô tô thường (<code>Car</code>) và ô tô điện (<code>ElectricCar</code>) có hệ số kích thước riêng; riêng ô tô điện hỗ trợ sạc pin (<code>Rechargeable</code>). Mỗi vé đỗ xe (<code>ParkingTicket</code>) ghi nhận thời gian vào/ra của một phương tiện tại một chỗ đỗ và dùng một bảng giá (<code>TariffRule</code>) để tính phí. Bộ điều khiển cổng (<code>GateController</code>) xử lý nhận xe và trả xe thông qua vé.',[
{q:'Vẽ biểu đồ lớp UML cho hệ thống trên (thể hiện lớp trừu tượng, interface, quan hệ và bội số).',umlSol:UML_U5,sol:'<ul><li><b>Keyword → Composition (◆):</b> <i>“ParkingLot sở hữu một hoặc nhiều chỗ đỗ”</i> → <code>ParkingLot ◆── ParkingSpot</code> (1 – 1..*).</li><li><b>Keyword → implements (⇢▷) &amp; Dependency (⇢):</b> <i>“riêng ô tô điện hỗ trợ sạc pin”</i> → <code>ElectricCar implements Rechargeable</code>; <i>“xử lý nhận/trả xe thông qua vé”</i> → <code>GateController ⇢ ParkingTicket</code>.</li></ul>'}
]),
ES('<b>Câu 11 · Hệ thống quản lý Rạp chiếu phim.</b> Một cụm rạp (<code>Cinema</code>) quản lý các phòng chiếu (<code>Room</code>) và danh sách các bộ phim (<code>Movie</code>) đang chiếu. Nếu cụm rạp đó đóng cửa, các phòng chiếu vật lý bên trong nó cũng không còn tồn tại nữa, nhưng các bộ phim thì vẫn còn đó để chiếu ở cụm rạp khác. Khi khách đặt chỗ, mỗi đơn đặt vé (<code>Booking</code>) gồm nhiều vé ghế (<code>Ticket</code>); nếu đơn đặt vé bị hủy thì toàn bộ vé thuộc đơn đó cũng bị xóa theo. Trước khi thanh toán, bộ kiểm tra khuyến mãi (<code>PromoValidator</code>) sẽ nhận vào đơn đặt vé (<code>Booking</code>) để kiểm tra mã giảm giá hợp lệ rồi trả về số tiền được giảm. Cuối ngày, bộ xuất báo cáo (<code>ReportGenerator</code>) lấy thông tin từ cụm rạp (<code>Cinema</code>) để xuất file doanh thu.',[
{q:'Vẽ biểu đồ lớp UML cho hệ thống trên (xác định đúng các lớp và phân biệt rõ Composition, Aggregation, Dependency cùng bội số).',umlSol:UML_U6,sol:'<ul><li><b>Keyword → Composition (◆):</b> <i>“đóng cửa thì phòng không còn tồn tại”</i> → <code>Cinema ◆── Room</code>; <i>“đơn bị hủy thì vé bị xóa theo”</i> → <code>Booking ◆── Ticket</code>.</li><li><b>Keyword → Aggregation (◇):</b> <i>“nhưng các bộ phim thì vẫn còn đó để chiếu ở cụm rạp khác”</i> → <code>Cinema ◇── Movie</code> (0..* – 0..*).</li><li><b>Keyword → Dependency (⇢):</b> <i>“nhận vào Booking để kiểm tra…”</i> → <code>PromoValidator ⇢ Booking</code>; <i>“lấy thông tin từ Cinema để xuất…”</i> → <code>ReportGenerator ⇢ Cinema</code>.</li></ul>'}
]),
ES('<b>Câu 12 · Từ mã Java vẽ biểu đồ lớp (Giỏ hàng &amp; Thanh toán).</b>',[
{q:'Đọc đoạn mã Java bên trái và vẽ biểu đồ lớp UML tương ứng (đủ loại lớp, thuộc tính/phương thức, quan hệ và bội số).',umlSol:UML_C1,sol:'<ul><li><b>Manh mối mã → Composition (◆):</b> <code>Cart.add(Product, int)</code> tự tạo <code>new CartItem(p, qty)</code> bên trong → <code>Cart ◆── CartItem</code> (1 – 0..*).</li><li><b>Manh mối mã → Association (→):</b> <code>CartItem</code> giữ field <code>product</code>; <code>CheckoutService</code> giữ field <code>method: PaymentMethod</code> (Strategy).</li><li><b>Manh mối mã → Dependency (⇢):</b> <code>checkout(Cart cart)</code> nhận <code>Cart</code> làm tham số và trả về <code>new Receipt(...)</code> nên phụ thuộc cả hai.</li></ul>'}
],`interface PaymentMethod {
  boolean pay(double amount);
}
class CardPay implements PaymentMethod {
  private String cardNo;
  public boolean pay(double amount) { return true; }
}
class EWalletPay implements PaymentMethod {
  private String phone;
  public boolean pay(double amount) { return true; }
}
class Product {
  private final String sku;
  private double price;
  public double getPrice() { return price; }
}
class CartItem {
  private final Product product;
  private int qty;
  CartItem(Product product, int qty) { this.product = product; this.qty = qty; }
  public double subtotal() { return product.getPrice() * qty; }
}
class Cart {
  private final List<CartItem> items = new ArrayList<>();
  public void add(Product p, int qty) { items.add(new CartItem(p, qty)); }
  public double total() { return items.stream().mapToDouble(CartItem::subtotal).sum(); }
}
class Receipt {
  private final String id;
  private final double paidAmount;
  Receipt(String id, double paidAmount) { this.id = id; this.paidAmount = paidAmount; }
}
class CheckoutService {
  private PaymentMethod method;
  CheckoutService(PaymentMethod method) { this.method = method; }
  public Receipt checkout(Cart cart) {
    double t = cart.total();
    method.pay(t);
    return new Receipt("R1", t);
  }
}`),
ES('<b>Câu 13 · Từ mã Java vẽ biểu đồ lớp (Thông báo &amp; Decorator).</b>',[
{q:'Đọc đoạn mã Java bên trái và vẽ biểu đồ lớp UML tương ứng (chú ý mẫu Decorator và phương thức static).',umlSol:UML_C2,sol:'<ul><li><b>Manh mối mã → Decorator:</b> <code>NotifierDecorator implements Notifier</code> đồng thời giữ field <code>protected final Notifier wrappee</code> truyền từ ngoài vào → vừa <code>implements</code> vừa <code>Aggregation ◇──</code> tới <code>Notifier</code>.</li><li><b>Manh mối mã → static:</b> <code>EncryptDecorator.encrypt(String s)</code> là <code>static</code> → đánh dấu <code>{static}</code> (gạch chân trên sơ đồ).</li><li><b>Manh mối mã → Association:</b> <code>AlertManager</code> giữ field <code>channel: Notifier</code>.</li></ul>'}
],`interface Notifier {
  void send(String msg);
}
class EmailNotifier implements Notifier {
  private final String address;
  EmailNotifier(String address) { this.address = address; }
  @Override public void send(String msg) { System.out.println(address + ": " + msg); }
}
abstract class NotifierDecorator implements Notifier {
  protected final Notifier wrappee;
  NotifierDecorator(Notifier wrappee) { this.wrappee = wrappee; }
  @Override public void send(String msg) { wrappee.send(msg); }
}
class EncryptDecorator extends NotifierDecorator {
  EncryptDecorator(Notifier w) { super(w); }
  public static String encrypt(String s) { return "[ENC]" + s; }
  @Override public void send(String msg) { super.send(encrypt(msg)); }
}
class RetryDecorator extends NotifierDecorator {
  private int maxRetries;
  RetryDecorator(Notifier w, int maxRetries) { super(w); this.maxRetries = maxRetries; }
  @Override public void send(String msg) { /* retry loop */ super.send(msg); }
}
class AlertManager {
  private final Notifier channel;
  AlertManager(Notifier channel) { this.channel = channel; }
  public void alertAll(List<String> msgs) {
    for (String m : msgs) channel.send(m);
  }
}`),
ES('<b>Câu 14 · Từ mã Java vẽ biểu đồ lớp (Bảng giá &amp; Observer).</b>',[
{q:'Đọc đoạn mã Java bên trái và vẽ biểu đồ lớp UML tương ứng (phân biệt lớp chỉ dùng MarketEvent làm tham số với lớp lưu MarketEvent làm thuộc tính).',umlSol:UML_C3,sol:'<ul><li><b>Manh mối mã → Observer:</b> <code>PriceFeed</code> giữ <code>List&lt;PriceObserver&gt;</code> (<code>Aggregation ◇──</code>) và gọi <code>onPrice(ev)</code> trên từng observer.</li><li><b>Manh mối mã → Dependency vs Association:</b> <code>ThresholdAlert</code> chỉ nhận <code>MarketEvent ev</code> qua tham số <code>onPrice(ev)</code> → <b>Dependency (⇢)</b>; ngược lại <code>LogArchive</code> lưu hẳn field <code>List&lt;MarketEvent&gt; history</code> → <b>Association (→)</b>.</li></ul>'}
],`class MarketEvent {
  private final String symbol;
  private final double price;
  private final long timestamp;
  MarketEvent(String s, double p, long t) { symbol = s; price = p; timestamp = t; }
}
interface PriceObserver {
  void onPrice(MarketEvent ev);
}
abstract class PriceFeed {
  private final List<PriceObserver> observers = new ArrayList<>();
  public void attach(PriceObserver o) { observers.add(o); }
  protected void notifyAll(MarketEvent ev) {
    for (PriceObserver o : observers) o.onPrice(ev);
  }
}
class StockTicker extends PriceFeed {
  private final String symbol;
  private double currentPrice;
  StockTicker(String symbol) { this.symbol = symbol; }
  public void updatePrice(double p) {
    this.currentPrice = p;
    notifyAll(new MarketEvent(symbol, p, System.currentTimeMillis()));
  }
}
class ThresholdAlert implements PriceObserver {
  private final double limit;
  ThresholdAlert(double limit) { this.limit = limit; }
  @Override public void onPrice(MarketEvent ev) { /* warn if >= limit */ }
}
class LogArchive implements PriceObserver {
  private final List<MarketEvent> history = new ArrayList<>();
  @Override public void onPrice(MarketEvent ev) { history.add(ev); }
}`),
ES('<b>Câu 15 · Từ mã Java vẽ biểu đồ lớp (Cây tác vụ · Composite + Strategy + Factory Method).</b>',[
{q:'Đọc đoạn mã Java bên trái và vẽ biểu đồ lớp UML tương ứng (nhận diện đủ 3 mẫu thiết kế trong mã).',umlSol:UML_C4,sol:'<ul><li><b>Manh mối mã → Composite:</b> <code>SingleTask</code> và <code>TaskGroup</code> cùng <code>extends TaskNode</code>; <code>TaskGroup</code> giữ <code>List&lt;TaskNode&gt; children</code> truyền qua <code>add(TaskNode)</code> (<code>Aggregation ◇──</code>).</li><li><b>Manh mối mã → Strategy + Template Method:</b> <code>TaskNode</code> giữ field <code>policy: CostPolicy</code> và khóa <code>final double finalCost()</code> gọi <code>policy.apply(cost())</code>.</li><li><b>Manh mối mã → Factory Method:</b> <code>TaskPlanner.estimate()</code> gọi <code>abstract TaskNode buildRoot()</code>; <code>FixedPlanner</code> khởi tạo <code>TaskGroup</code> (<code>Dependency ⇢</code>).</li></ul>'}
],`interface CostPolicy {
  double apply(double base);
}
class FlatPolicy implements CostPolicy {
  public double apply(double base) { return base; }
}
class RushPolicy implements CostPolicy {
  private double multiplier;
  RushPolicy(double m) { multiplier = m; }
  public double apply(double base) { return base * multiplier; }
}
abstract class TaskNode {
  protected final String title;
  protected CostPolicy policy;
  TaskNode(String t, CostPolicy p) { title = t; policy = p; }
  public abstract double cost();
  public final double finalCost() { return policy.apply(cost()); }
}
class SingleTask extends TaskNode {
  private double baseCost;
  SingleTask(String t, CostPolicy p, double c) { super(t, p); baseCost = c; }
  @Override public double cost() { return baseCost; }
}
class TaskGroup extends TaskNode {
  private final List<TaskNode> children = new ArrayList<>();
  TaskGroup(String t, CostPolicy p) { super(t, p); }
  public void add(TaskNode t) { children.add(t); }
  @Override public double cost() {
    double s = 0;
    for (TaskNode c : children) s += c.cost();
    return s;
  }
}
abstract class TaskPlanner {
  protected abstract TaskNode buildRoot();
  public double estimate() { return buildRoot().finalCost(); }
}
class FixedPlanner extends TaskPlanner {
  @Override protected TaskNode buildRoot() {
    TaskGroup g = new TaskGroup("All", new FlatPolicy());
    g.add(new SingleTask("Step1", new RushPolicy(1.5), 100));
    return g;
  }
}`),
ES('<b>Câu 16 · Từ mã Java vẽ biểu đồ lớp (Lưu trữ tài liệu · Adapter + Proxy).</b>',[
{q:'Đọc đoạn mã Java bên trái và vẽ biểu đồ lớp UML tương ứng (phân biệt Proxy, Adapter và cách lưu Document ở các lớp).',umlSol:UML_C5,sol:'<ul><li><b>Manh mối mã → Adapter:</b> <code>CloudStorageAdapter implements DocStorage</code> và giữ field <code>private final LegacyCloudApi api</code> để chuyển đổi sang API cũ.</li><li><b>Manh mối mã → Proxy:</b> <code>SecureDocProxy implements DocStorage</code> và bọc <code>target: DocStorage</code> cùng <code>user: UserContext</code> để kiểm tra quyền trước khi ủy quyền.</li><li><b>Manh mối mã → Association vs Dependency:</b> <code>FileDocStorage</code> lưu <code>Map&lt;String, Document&gt; cache</code> (<code>Association →</code>); <code>DocStorage</code> và <code>DocController</code> chỉ dùng <code>Document</code> qua tham số/biến cục bộ (<code>Dependency ⇢</code>).</li></ul>'}
],`class Document {
  private final String id;
  private String content;
  Document(String id, String content) { this.id = id; this.content = content; }
}
class UserContext {
  private final String username;
  private final boolean admin;
  UserContext(String u, boolean a) { username = u; admin = a; }
  public boolean isAdmin() { return admin; }
}
interface DocStorage {
  Document load(String id);
  void save(Document d);
}
class FileDocStorage implements DocStorage {
  private final String rootDir;
  private final Map<String, Document> cache = new HashMap<>();
  FileDocStorage(String rootDir) { this.rootDir = rootDir; }
  public Document load(String id) { return cache.get(id); }
  public void save(Document d) { /* write file */ }
}
class LegacyCloudApi {
  public byte[] fetchBytes(String key) { return new byte[0]; }
  public void pushBytes(String key, byte[] data) { }
}
class CloudStorageAdapter implements DocStorage {
  private final LegacyCloudApi api;
  CloudStorageAdapter(LegacyCloudApi api) { this.api = api; }
  public Document load(String id) { return new Document(id, new String(api.fetchBytes(id))); }
  public void save(Document d) { api.pushBytes("k", new byte[0]); }
}
class SecureDocProxy implements DocStorage {
  private final DocStorage target;
  private final UserContext user;
  SecureDocProxy(DocStorage target, UserContext user) { this.target = target; this.user = user; }
  public Document load(String id) { return target.load(id); }
  public void save(Document d) {
    if (!user.isAdmin()) throw new SecurityException("Denied");
    target.save(d);
  }
}
class DocController {
  private final DocStorage storage;
  DocController(DocStorage storage) { this.storage = storage; }
  public void backup(String id) {
    Document d = storage.load(id);
    storage.save(d);
  }
}`)
]});
