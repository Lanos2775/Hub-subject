/* =====================================================================
   ĐỀ THI DỰ ĐOÁN CUỐI KỲ · LẬP TRÌNH NÂNG CAO (20 Trắc nghiệm + 3 Tự luận)
   Đáp án gây nhiễu nặng, giải thích kỹ từng phương án.
   ===================================================================== */
(function(){
const PG1='Đoạn code 1 · Đa hình, final/abstract, method hiding, phạm vi truy cập (Câu 1–7)';
const PC1=`abstract class Ticket {
  private final String code;
  protected double basePrice;

  Ticket(String code, double basePrice) {
    if (basePrice <= 0) throw new IllegalArgumentException("price");
    this.code = code;
    this.basePrice = basePrice;
  }

  public final String getCode() { return code; }
  public abstract double finalPrice();

  public String label() {
    return getCode() + ":" + category() + ":" + finalPrice();
  }

  public String category() { return "Standard"; }
  public static String policy() { return "no-refund"; }
}

class VipTicket extends Ticket {
  private final double serviceFee;

  VipTicket(String code, double basePrice, double serviceFee) {
    super(code, basePrice);
    this.serviceFee = serviceFee;
  }

  @Override
  public double finalPrice() { return basePrice + serviceFee; }

  @Override
  public String category() { return "VIP"; }

  public static String policy() { return "flexible"; }
}

public class Main {
  public static void main(String[] args) {
    Ticket t = new VipTicket("T01", 100, 50);
    System.out.println(t.label() + " " + t.policy() + " " + ((VipTicket) t).policy());
  }
}`;

const PG2='Đoạn code 2 · Generics, wildcard, Comparable, tính bất biến (Câu 8–13)';
const PC2=`import java.util.*;

interface Weightable {
  double weight();
}

class Parcel implements Weightable, Comparable<Parcel> {
  private final String id;
  private final double weight;

  Parcel(String id, double weight) {
    this.id = id;
    this.weight = weight;
  }

  public double weight() { return weight; }

  @Override
  public int compareTo(Parcel other) {
    return Double.compare(this.weight, other.weight);
  }

  @Override
  public String toString() {
    return id + "(" + weight + ")";
  }
}

class Cargo<T extends Weightable> {
  private final List<T> items = new ArrayList<>();
  void load(T item) { items.add(item); }
  double totalWeight() {
    double sum = 0;
    for (T item : items) sum += item.weight();
    return sum;
  }
  List<T> getItems() { return items; }
}

public class Main {
  static double sumAll(List<? extends Weightable> list) {
    double total = 0;
    for (Weightable w : list) total += w.weight();
    return total;
  }

  public static void main(String[] args) {
    Cargo<Parcel> cargo = new Cargo<>();
    cargo.load(new Parcel("P2", 5.5));
    cargo.load(new Parcel("P1", 2.0));
    Collections.sort(cargo.getItems());
    System.out.println(cargo.getItems() + " " + sumAll(cargo.getItems()));
  }
}`;

const PG3='Đoạn code 3 · Đa luồng, AtomicInteger, ExecutorService, Future (Câu 14–20)';
const PC3=`import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

class JobTracker {
  private final AtomicInteger completed = new AtomicInteger(0);
  int addAndGet(int delta) { return completed.addAndGet(delta); }
  int get() { return completed.get(); }
}

public class Main {
  public static void main(String[] args) throws Exception {
    ExecutorService pool = Executors.newFixedThreadPool(2);
    JobTracker tracker = new JobTracker();
    List<Callable<Integer>> jobs = List.of(
      () -> tracker.addAndGet(4),
      () -> {
        int x = -1;
        if (x < 0) throw new IllegalStateException("fail");
        return tracker.addAndGet(x);
      },
      () -> tracker.addAndGet(6)
    );

    List<Future<Integer>> futures = new ArrayList<>();
    for (Callable<Integer> job : jobs) {
      futures.add(pool.submit(job));
    }

    pool.shutdown();
    pool.awaitTermination(5, TimeUnit.SECONDS);

    int successCount = 0;
    for (Future<Integer> f : futures) {
      try {
        f.get();
        successCount++;
      } catch (ExecutionException ex) {
        System.out.println(ex.getCause().getMessage());
      }
    }
    System.out.println(successCount + "|" + tracker.get());
  }
}`;

const q=(q,o,a,ex,g,gc)=>({t:'mc',q,o,a,ex,g,gc});

EX.push({
  id:'pred1',
  name:'Đề dự đoán Cuối kỳ (Chuẩn cấu trúc 4 bài)',
  desc:'Đề dự đoán mới nhất: 20 câu trắc nghiệm (đa hình, generics, đồng thời) với đáp án nhiễu nặng + 3 bài tự luận (UML thương mại điện tử, bảng quyết định, Observer).',
  qs:[
    // --- ĐOẠN CODE 1 (1-7) ---
    q('Trong câu lệnh <code>System.out.println(t.label());</code>, phương thức <code>category()</code> nào được thực thi bên trong <code>label()</code>?',
      [
        '<code>Ticket.category()</code> vì <code>label()</code> được định nghĩa trong <code>Ticket</code> nên mọi lời gọi nội bộ trong nó đều liên kết tĩnh tới <code>Ticket</code>',
        '<code>VipTicket.category()</code> vì lời gọi phương thức instance trong Java luôn áp dụng liên kết động (dynamic dispatch) theo đối tượng thực tế trên Heap',
        '<code>Ticket.category()</code> vì biến <code>t</code> có kiểu khai báo là <code>Ticket</code> và lớp <code>VipTicket</code> chưa ghi đè lại phương thức <code>label()</code>',
        'Lỗi biên dịch vì phương thức <code>label()</code> của lớp cha không thể gọi gián tiếp phương thức đã bị ghi đè ở lớp con khi chưa ép kiểu'
      ],1,
      '<b>Đáp án đúng:</b> Bên trong <code>label()</code>, lời gọi <code>category()</code> tương đương với <code>this.category()</code>. Vì đối tượng thực tế được <code>this</code> trỏ tới lúc chạy là <code>VipTicket</code>, JVM dùng bảng phương thức ảo (vtable) để gọi <code>VipTicket.category()</code> (liên kết động).<br><b>Phân tích các phương án gây nhiễu:</b><br>• nhầm giữa phương thức instance với phương thức <code>static</code>/<code>private</code>/<code>final</code> (chỉ các loại đó mới liên kết tĩnh); • kiểu khai báo của biến chỉ quyết định phương thức nào được phép gọi lúc biên dịch, không quyết định phiên bản chạy thực tế; • hoàn toàn hợp lệ — đây chính là nền tảng của mẫu Template Method.',PG1,PC1),

    q('Output của đoạn code 1 là gì?',
      [
        '<code>T01:Standard:150.0 no-refund flexible</code>',
        '<code>T01:VIP:150.0 flexible flexible</code>',
        '<code>T01:VIP:150.0 no-refund flexible</code>',
        '<code>T01:VIP:100.0 no-refund no-refund</code>'
      ],2,
      '<b>Đáp án đúng:</b> <code>t.label()</code> gọi <code>getCode()</code> → <code>"T01"</code>, <code>category()</code> (đa hình động) → <code>"VIP"</code>, <code>finalPrice()</code> (đa hình động) → <code>100 + 50 = 150.0</code>. Còn <code>policy()</code> là phương thức <code>static</code> nên liên kết tĩnh theo kiểu tham chiếu: <code>t.policy()</code> (kiểu <code>Ticket</code>) trả <code>"no-refund"</code>, còn <code>((VipTicket) t).policy()</code> (kiểu <code>VipTicket</code>) trả <code>"flexible"</code>.<br><b>Phân tích các phương án gây nhiễu:</b><br>• sai vì <code>category()</code> bị override nên không thể ra <code>Standard</code>; • sai vì ngộ nhận <code>static</code> cũng đa hình như instance; • sai cả <code>finalPrice()</code> (bỏ quên <code>serviceFee</code>) lẫn kết quả ép kiểu <code>((VipTicket) t).policy()</code>.',PG1,PC1),

    q('Nếu trong lớp <code>VipTicket</code>, ta bổ sung phương thức:<pre><code>@Override\npublic String getCode() {\n  return "VIP-" + super.getCode();\n}</code></pre>điều gì sẽ xảy ra?',
      [
        'Chương trình lỗi biên dịch vì phương thức <code>getCode()</code> trong lớp <code>Ticket</code> được khai báo với từ khóa <code>final</code> nên cấm ghi đè ở lớp con',
        'Chương trình chạy bình thường và in ra tiền tố <code>VIP-T01:VIP:150.0</code> do <code>@Override</code> có quyền mở rộng kết quả từ <code>super.getCode()</code>',
        'Chương trình biên dịch thành công nhưng ném lỗi runtime <code>UnsupportedOperationException</code> khi <code>label()</code> gọi vào <code>getCode()</code>',
        'Chương trình chỉ báo lỗi nếu bỏ chú thích <code>@Override</code>, còn giữ nguyên thì trình biên dịch tự động ẩn (hide) phương thức của lớp cha'
      ],0,
      '<b>Đáp án đúng:</b> Phương thức khai báo <code>final</code> trong Java không thể bị ghi đè (override) bởi bất kỳ lớp con nào, kể cả có gọi <code>super.getCode()</code> hay bỏ <code>@Override</code>.<br><b>Phân tích các phương án gây nhiễu:</b><br>• sai vì <code>@Override</code> không thể vượt qua ràng buộc <code>final</code>; • sai vì vi phạm <code>final</code> là lỗi ngay tại bước biên dịch (compile-time), không phải runtime; • sai vì khái niệm method hiding chỉ áp dụng cho phương thức <code>static</code>, không áp dụng cho instance method (dù có <code>@Override</code> hay không vẫn lỗi biên dịch).',PG1,PC1),

    q('Nếu thêm câu lệnh <code>Ticket t2 = new Ticket("T02", 100);</code> vào phương thức <code>main</code>, điều gì xảy ra?',
      [
        'Khởi tạo bình thường vì lớp <code>Ticket</code> đã có sẵn constructor <code>Ticket(String, double)</code>, còn <code>finalPrice()</code> mặc định trả về <code>0.0</code>',
        'Chương trình biên dịch được nhưng ném lỗi runtime <code>InstantiationException</code> ngay tại dòng khởi tạo đối tượng lớp trừu tượng',
        'Lỗi biên dịch ngay tại dòng <code>new Ticket(...)</code> vì không thể khởi tạo trực tiếp thể hiện của một <code>abstract class</code> (trừ khi dùng lớp vô danh cài đặt <code>finalPrice()</code>)',
        'Lỗi biên dịch vì biến <code>t2</code> không được phép khai báo kiểu <code>Ticket</code> khi chưa ép kiểu sang một lớp con cụ thể như <code>VipTicket</code>'
      ],2,
      '<b>Đáp án đúng:</b> <code>Ticket</code> là <code>abstract class</code> nên không thể dùng <code>new Ticket(...)</code> trực tiếp (chỉ có thể dùng <code>new Ticket(...) { public double finalPrice() { ... } }</code> dưới dạng anonymous class). Constructor của <code>Ticket</code> chỉ dùng để lớp con gọi qua <code>super(...)</code>.<br><b>Phân tích các phương án gây nhiễu:</b><br>• sai vì phương thức <code>abstract</code> không bao giờ có thân hay giá trị mặc định; • sai vì <code>InstantiationException</code> chỉ xảy ra khi dùng Reflection (<code>Class.newInstance()</code>), còn viết trực tiếp <code>new Ticket(...)</code> bị trình biên dịch chặn ngay; • sai vì hoàn toàn được phép khai báo kiểu tham chiếu là <code>Ticket</code>.',PG1,PC1),

    q('Nếu thêm câu lệnh <code>Ticket t3 = new VipTicket("T03", -20, 10);</code> vào phương thức <code>main</code>, điều gì xảy ra?',
      [
        'Khởi tạo bình thường vì <code>VipTicket</code> chỉ nhận <code>serviceFee</code> dương còn hàm kiểm tra trong <code>Ticket</code> bị vô hiệu khi gọi qua <code>super</code>',
        'Lỗi biên dịch vì trình biên dịch phát hiện hằng số <code>-20</code> không thỏa điều kiện <code>basePrice &lt;= 0</code>',
        'Biên dịch thành công nhưng ném ra <code>IllegalArgumentException("price")</code> tại runtime khi <code>super(code, basePrice)</code> thực thi',
        'Biên dịch thành công nhưng đối tượng <code>t3</code> tự động nhận giá trị <code>null</code> do constructor ném ngoại lệ bị nuốt'
      ],2,
      '<b>Đáp án đúng:</b> Câu lệnh đầu tiên trong constructor của <code>VipTicket</code> là <code>super(code, basePrice)</code>. Khi chạy (runtime), constructor của <code>Ticket</code> kiểm tra <code>basePrice &lt;= 0</code> (với <code>-20 &lt;= 0</code> là đúng) và ném ra <code>IllegalArgumentException</code> (unchecked exception).<br><b>Phân tích các phương án gây nhiễu:</b><br>• sai vì <code>super(...)</code> luôn chạy trước thân constructor con; • sai vì trình biên dịch Java không đánh giá biểu thức <code>if</code> trong constructor để bắt lỗi giá trị âm; • sai vì khi constructor ném ngoại lệ chưa được bắt, quá trình tạo đối tượng bị hủy và ngoại lệ lan truyền ra ngoài chứ không trả về <code>null</code>.',PG1,PC1),

    q('Nếu trong lớp <code>VipTicket</code>, sửa khai báo <code>public String category()</code> thành <code>protected String category()</code> (có hoặc không có <code>@Override</code>), nhận định nào đúng?',
      [
        'Chương trình chạy bình thường vì <code>protected</code> vẫn cho phép lớp con và các lớp trong cùng package truy cập',
        'Chương trình lỗi biên dịch vì khi ghi đè (override) không được thu hẹp phạm vi truy cập so với lớp cha (<code>public</code> → <code>protected</code>)',
        'Chương trình chỉ báo lỗi biên dịch nếu giữ lại <code>@Override</code>, còn nếu xóa <code>@Override</code> thì được phép thu hẹp phạm vi truy cập',
        'Chương trình chỉ báo lỗi nếu lớp <code>Main</code> nằm ở package khác với <code>Ticket</code>, còn cùng package thì hợp lệ'
      ],1,
      '<b>Đáp án đúng:</b> Theo nguyên lý thay thế Liskov (LSP) trong đặc tả Java, khi ghi đè phương thức, phạm vi truy cập ở lớp con phải <b>bằng hoặc rộng hơn</b> lớp cha (<code>public</code> là rộng nhất, nên không thể thu hẹp xuống <code>protected</code>, mặc định hay <code>private</code>).<br><b>Phân tích các phương án gây nhiễu:</b><br>• sai vì dù cùng package, quy tắc kế thừa vẫn cấm thu hẹp; • sai vì bỏ <code>@Override</code> vẫn là ghi đè nếu cùng chữ ký phương thức; • sai vì đây là lỗi biên dịch trực tiếp tại lớp <code>VipTicket</code>, không phụ thuộc vị trí của <code>Main</code>.',PG1,PC1),

    q('Vì sao <code>t.policy()</code> và <code>((VipTicket) t).policy()</code> cho kết quả khác nhau?',
      [
        'Vì phương thức <code>static</code> được liên kết tĩnh theo kiểu tham chiếu tại thời điểm biên dịch (method hiding), không áp dụng đa hình động',
        'Vì từ khóa <code>super</code> bị thiếu trong <code>VipTicket.policy()</code> khiến máy ảo không thể ghi đè bảng phương thức của lớp cha',
        'Vì phép ép kiểu <code>((VipTicket) t)</code> nhân bản một đối tượng mới thuộc lớp <code>VipTicket</code> trên vùng nhớ Heap',
        'Vì <code>Ticket</code> là lớp <code>abstract</code> nên mọi phương thức trả về <code>String</code> không nằm trong danh sách <code>abstract</code> đều liên kết tĩnh'
      ],0,
      '<b>Đáp án đúng:</b> Phương thức <code>static</code> gắn với lớp chứ không gắn với thể hiện đối tượng. Khi lớp con định nghĩa một phương thức <code>static</code> trùng chữ ký với lớp cha, đó là <b>method hiding</b> (che khuất), trình biên dịch quyết định gọi hàm nào dựa hoàn toàn vào kiểu khai báo của biến/biểu thức tại lúc biên dịch.<br><b>Phân tích các phương án gây nhiễu:</b><br>• sai vì phương thức <code>static</code> không thể dùng <code>super</code> và cũng không thể override; • sai vì ép kiểu tham chiếu không tạo đối tượng mới trong Heap; • sai vì phương thức instance bình thường (không <code>static</code>, không <code>final</code>, không <code>private</code>) trong lớp <code>abstract</code> vẫn đa hình động bình thường (như <code>category()</code>).',PG1,PC1),

    // --- ĐOẠN CODE 2 (8-13) ---
    q('Output của đoạn code 2 là gì?',
      [
        '<code>[P2(5.5), P1(2.0)] 7.5</code>',
        '<code>[P1(2.0), P2(5.5)] 7.5</code>',
        '<code>[P1, P2] 7.5</code>',
        '<code>[P1(2.0), P2(5.5)] 2.0</code>'
      ],1,
      '<b>Đáp án đúng:</b> <code>Collections.sort(cargo.getItems())</code> sắp xếp tăng dần theo <code>Double.compare(this.weight, other.weight)</code> nên <code>P1(2.0)</code> đứng trước <code>P2(5.5)</code>. Phương thức <code>toString()</code> trả về <code>id + "(" + weight + ")"</code> nên danh sách in ra <code>[P1(2.0), P2(5.5)]</code>. Hàm <code>sumAll</code> cộng tổng trọng lượng <code>2.0 + 5.5 = 7.5</code>.<br><b>Phân tích các phương án gây nhiễu:</b><br>• giữ nguyên thứ tự nạp vào mà quên tác dụng của <code>Collections.sort</code>; • bỏ sót định dạng của <code>toString()</code>; • sai tổng trọng lượng.',PG2,PC2),

    q('Dòng mã nào sau đây gây lỗi biên dịch?',
      [
        '<code>Cargo&lt;Parcel&gt; c = new Cargo&lt;&gt;();</code>',
        '<code>Cargo&lt;Weightable&gt; c = new Cargo&lt;&gt;();</code>',
        '<code>Cargo&lt;Weightable&gt; c = new Cargo&lt;Parcel&gt;();</code>',
        '<code>List&lt;? extends Weightable&gt; list = new ArrayList&lt;Parcel&gt;();</code>'
      ],2,
      '<b>Đáp án đúng:</b> Generics trong Java có tính <b>bất biến (invariant)</b>: dù <code>Parcel</code> thực thi <code>Weightable</code>, kiểu <code>Cargo&lt;Parcel&gt;</code> <b>không phải</b> là kiểu con của <code>Cargo&lt;Weightable&gt;</code>, nên không thể gán cho nhau.<br><b>Phân tích các phương án gây nhiễu:</b><br>• hợp lệ vì <code>Parcel</code> thỏa mãn ràng buộc <code>T extends Weightable</code>; • hợp lệ vì <code>T extends Weightable</code> bao gồm cả chính <code>Weightable</code>; • hợp lệ vì wildcard <code>? extends Weightable</code> tạo tính hiệp biến (covariant) cho phép gán <code>ArrayList&lt;Parcel&gt;</code>.',PG2,PC2),

    q('Nếu đổi chữ ký của <code>sumAll</code> thành <code>static double sumAll(List&lt;Weightable&gt; list)</code>, điều gì xảy ra tại dòng <code>sumAll(cargo.getItems())</code> trong <code>main</code>?',
      [
        'Chạy bình thường và vẫn in ra <code>7.5</code> vì mọi phần tử trong <code>List&lt;Parcel&gt;</code> đều là <code>Weightable</code>',
        'Biên dịch thành công nhưng ném ngoại lệ <code>ClassCastException</code> lúc chạy khi ép kiểu từng phần tử trong vòng lặp',
        'Lỗi biên dịch vì <code>List&lt;Parcel&gt;</code> không phải là kiểu con của <code>List&lt;Weightable&gt;</code> (tính bất biến của Generics)',
        'Biên dịch thành công nhưng chỉ đọc được phần tử đầu tiên do cơ chế xóa kiểu (type erasure) làm mất thông tin <code>Parcel</code>'
      ],2,
      '<b>Đáp án đúng:</b> <code>cargo.getItems()</code> trả về <code>List&lt;Parcel&gt;</code>. Vì Generics bất biến, <code>List&lt;Parcel&gt;</code> không thể truyền vào tham số <code>List&lt;Weightable&gt;</code> (nếu cho phép, bên trong hàm có thể thêm một lớp <code>Weightable</code> khác vào danh sách chứa toàn <code>Parcel</code>, phá vỡ an toàn kiểu). Đó là lý do đề gốc phải dùng <code>List&lt;? extends Weightable&gt;</code>.<br><b>Phân tích các phương án gây nhiễu:</b><br>• nhầm với tính hiệp biến của mảng (<code>Weightable[]</code>); • và • sai vì trình biên dịch chặn ngay ở bước compile-time.',PG2,PC2),

    q('Trong phương thức <code>sumAll(List&lt;? extends Weightable&gt; list)</code>, nếu thêm câu lệnh <code>list.add(new Parcel("P3", 1.0));</code>, điều gì xảy ra?',
      [
        'Thêm thành công vào danh sách và tổng trọng lượng tăng thêm <code>1.0</code>',
        'Lỗi biên dịch vì không thể ghi bất kỳ phần tử nào khác <code>null</code> vào danh sách có wildcard giới hạn trên <code>? extends Weightable</code>',
        'Biên dịch được nhưng ném <code>UnsupportedOperationException</code> lúc chạy nếu danh sách gốc là danh sách bất biến',
        'Chỉ biên dịch được nếu ép kiểu phần tử sang <code>(Weightable) new Parcel("P3", 1.0)</code> trước khi gọi <code>add</code>'
      ],1,
      '<b>Đáp án đúng:</b> Theo nguyên tắc <b>PECS (Producer Extends, Consumer Super)</b>, <code>List&lt;? extends Weightable&gt;</code> chỉ là nguồn đọc (producer). Trình biên dịch không biết danh sách thực sự đang giữ kiểu con cụ thể nào (có thể là <code>List&lt;Container&gt;</code> chứ không phải <code>List&lt;Parcel&gt;</code>), nên nó cấm tuyệt đối thao tác <code>add(...)</code> với mọi giá trị khác <code>null</code>.<br><b>Phân tích các phương án gây nhiễu:</b><br>• , • và • đều sai vì đây là lỗi ngay lúc biên dịch, ép kiểu sang <code>Weightable</code> vẫn bị chặn.',PG2,PC2),

    q('Nếu xóa phần <code>, Comparable&lt;Parcel&gt;</code> và phương thức <code>compareTo</code> khỏi lớp <code>Parcel</code>, dòng mã nào trong <code>main</code> sẽ gây lỗi biên dịch?',
      [
        '<code>Cargo&lt;Parcel&gt; cargo = new Cargo&lt;&gt;();</code>',
        '<code>cargo.load(new Parcel("P2", 5.5));</code>',
        '<code>Collections.sort(cargo.getItems());</code>',
        '<code>sumAll(cargo.getItems());</code>'
      ],2,
      '<b>Đáp án đúng:</b> Phương thức <code>Collections.sort(List&lt;T&gt; list)</code> có ràng buộc kiểu <code>&lt;T extends Comparable&lt;? super T&gt;&gt;</code>. Khi <code>Parcel</code> không còn thực thi <code>Comparable&lt;Parcel&gt;</code>, <code>Collections.sort</code> sẽ lỗi biên dịch vì không thỏa ràng buộc kiểu.<br><b>Phân tích các phương án gây nhiễu:</b><br>• , • và • chỉ yêu cầu <code>Parcel</code> thực thi <code>Weightable</code> (do <code>Cargo&lt;T extends Weightable&gt;</code> và <code>sumAll</code> chỉ cần <code>Weightable</code>), không hề đụng đến <code>Comparable</code>.',PG2,PC2),

    q('Vai trò thiết kế chính của interface <code>Weightable</code> trong đoạn code 2 là gì?',
      [
        'Bắt buộc mọi lớp trong chương trình đều phải cài đặt thuật toán sắp xếp theo trọng lượng khi dùng chung với <code>Collections.sort</code>',
        'Định nghĩa hợp đồng hành vi chung để lớp <code>Cargo</code> và phương thức <code>sumAll</code> thao tác tổng quát mà không phụ thuộc vào lớp cụ thể <code>Parcel</code>',
        'Thay thế hoàn toàn cơ chế kế thừa lớp trong Java để tránh tình trạng đa kế thừa gây xung đột thuộc tính',
        'Cho phép khởi tạo nhanh các đối tượng có trọng lượng mặc định trực tiếp bằng cú pháp <code>new Weightable()</code>'
      ],1,
      '<b>Đáp án đúng:</b> <code>Weightable</code> đóng vai trò là lớp trừu tượng hóa hành vi (hợp đồng <code>weight()</code>), giúp <code>Cargo&lt;T extends Weightable&gt;</code> và <code>sumAll(List&lt;? extends Weightable&gt;)</code> tái sử dụng cho mọi loại hàng hóa khác (ví dụ <code>Container</code>, <code>Luggage</code>) mà không bị ràng buộc chặt vào <code>Parcel</code> (thỏa mãn DIP &amp; OCP).<br><b>Phân tích các phương án gây nhiễu:</b><br>• là vai trò của <code>Comparable</code>, không phải <code>Weightable</code>; • interface bổ sung khả năng đa thực thi chứ không thay thế hoàn toàn kế thừa lớp; • không thể khởi tạo trực tiếp interface bằng <code>new Weightable()</code>.',PG2,PC2),

    // --- ĐOẠN CODE 3 (14-20) ---
    q('Vì sao <code>AtomicInteger</code> giúp <code>tracker.addAndGet(...)</code> an toàn luồng (thread-safe) mà không cần dùng từ khóa <code>synchronized</code>?',
      [
        'Vì <code>AtomicInteger</code> tự động ép các tác vụ trong <code>ExecutorService</code> chạy tuần tự trên một luồng duy nhất tại vùng găng',
        'Vì <code>AtomicInteger</code> thực hiện cập nhật theo thao tác nguyên tử mức phần cứng (CAS – Compare-And-Swap) kết hợp ngữ nghĩa <code>volatile</code>, tránh ghi đè lẫn nhau',
        'Vì <code>AtomicInteger</code> là lớp bất biến (immutable) giống <code>Integer</code> và <code>String</code> nên không có trạng thái bị thay đổi',
        'Vì <code>ExecutorService</code> tự động khóa (intrinsic lock) mọi đối tượng được tham chiếu bên trong biểu thức lambda <code>Callable</code>'
      ],1,
      '<b>Đáp án đúng:</b> <code>AtomicInteger</code> dùng cơ chế <b>Lock-free CAS (Compare-And-Swap)</b> ở mức chỉ thị CPU cùng biến <code>volatile</code> bên trong, đảm bảo thao tác đọc–cộng–ghi diễn ra nguyên tử mà không cần khóa blocking như <code>synchronized</code>.<br><b>Phân tích các phương án gây nhiễu:</b><br>• sai vì nhiều luồng vẫn chạy song song bình thường; • sai vì <code>AtomicInteger</code> có giá trị thay đổi được (mutable), khác với <code>Integer</code>; • sai vì <code>ExecutorService</code> không tự động khóa dữ liệu dùng chung.',PG3,PC3),

    q('Khi task thứ hai ném ra <code>IllegalStateException("fail")</code> trong quá trình thực thi, lời gọi <code>f.get()</code> ứng với task đó tại luồng <code>main</code> sẽ làm gì?',
      [
        'Trả về <code>null</code> và ghi thông điệp lỗi ra luồng lỗi chuẩn <code>System.err</code>',
        'Ném trực tiếp ngoại lệ gốc <code>IllegalStateException</code> tại vị trí gọi <code>f.get()</code>',
        'Ném ra <code>ExecutionException</code> bọc lấy <code>IllegalStateException</code> bên trong (truy xuất qua <code>ex.getCause()</code>)',
        'Bỏ qua ngoại lệ của luồng con và tự động đưa task đó vào hàng đợi để chạy lại thêm một lần nữa'
      ],2,
      '<b>Đáp án đúng:</b> Trong Java Concurrency, mọi ngoại lệ chưa được bắt bên trong <code>Callable.call()</code> đều bị <code>FutureTask</code> bắt lại và gói vào một <code>ExecutionException</code>. Khi luồng gọi <code>f.get()</code>, nó nhận được <code>ExecutionException</code> và lấy nguyên nhân gốc bằng <code>ex.getCause()</code>.<br><b>Phân tích các phương án gây nhiễu:</b><br>• và • không đúng hành vi của <code>Future</code>; • rất dễ gây nhầm lẫn vì ngoại lệ gốc không bay thẳng ra ngoài mà luôn được bọc trong <code>ExecutionException</code>.',PG3,PC3),

    q('Output của đoạn code 3 là gì?',
      [
        '<code>fail</code> ở dòng 1 và <code>2|10</code> ở dòng 2',
        '<code>fail</code> ở dòng 1 và <code>3|10</code> ở dòng 2',
        'Chỉ in <code>2|10</code> vì ngoại lệ trong task 2 bị luồng phụ nuốt mất',
        '<code>fail</code> ở dòng 1 và <code>2|9</code> ở dòng 2 (do <code>x = -1</code> được cộng trước khi ném lỗi)'
      ],0,
      '<b>Đáp án đúng:</b> Task 1 cộng <code>4</code> (<code>successCount = 1</code>). Task 2 thấy <code>x = -1 &lt; 0</code> nên ném <code>IllegalStateException("fail")</code> <b>trước khi</b> gọi <code>tracker.addAndGet(x)</code>; ở <code>main</code>, <code>f.get()</code> ném <code>ExecutionException</code>, khối <code>catch</code> in ra <code>"fail"</code> và không tăng <code>successCount</code>. Task 3 cộng <code>6</code> (<code>successCount = 2</code>), tổng tracker là <code>4 + 6 = 10</code>. Kết quả in ra dòng <code>fail</code> rồi tới <code>2|10</code>.<br><b>Phân tích các phương án gây nhiễu:</b><br>• sai vì task 2 thất bại nên <code>successCount</code> chỉ là 2; • sai vì <code>ExecutionException</code> được bắt và in <code>getMessage()</code>; • sai vì lệnh <code>throw</code> chạy trước <code>addAndGet(x)</code>.',PG3,PC3),

    q('Vai trò của hai câu lệnh liên tiếp <code>pool.shutdown();</code> và <code>pool.awaitTermination(5, TimeUnit.SECONDS);</code> là gì?',
      [
        'Hủy lập tức toàn bộ các task đang chạy trong pool và ép giải phóng bộ nhớ trong vòng tối đa 5 giây',
        'Ngừng nhận thêm task mới vào pool, đồng thời chặn luồng hiện tại chờ các task đã nộp hoàn tất (tối đa 5 giây)',
        'Bắt buộc luồng <code>main</code> ngủ cố định đúng 5 giây bất kể các task trong pool đã chạy xong từ trước hay chưa',
        'Khởi động và phân phối các task đã được nộp qua <code>pool.submit(job)</code> vào 2 luồng xử lý'
      ],1,
      '<b>Đáp án đúng:</b> <code>shutdown()</code> chuyển pool sang trạng thái ngừng nhận task mới nhưng vẫn cho các task đã nộp (đang chạy và trong hàng đợi) chạy hết. <code>awaitTermination(5, SECONDS)</code> chặn luồng gọi cho đến khi mọi task xong <b>hoặc</b> hết 5 giây (nếu xong sớm hơn thì trả về ngay lập tức).<br><b>Phân tích các phương án gây nhiễu:</b><br>• là mô tả sai lệch của <code>shutdownNow()</code>; • nhầm với <code>Thread.sleep(5000)</code>; • sai vì <code>pool.submit(job)</code> đã kích hoạt thực thi ngay từ lúc nộp rồi.',PG3,PC3),

    q('Nếu thay <code>AtomicInteger completed</code> bằng <code>private int completed = 0;</code> và phương thức <code>addAndGet</code> viết thành <code>completed += delta; return completed;</code> (không có <code>synchronized</code>), nhận định nào đúng?',
      [
        'Chương trình lỗi biên dịch vì biến dùng chung giữa nhiều <code>Callable</code> bắt buộc phải là kiểu nguyên tử hoặc <code>volatile</code>',
        'Giá trị <code>tracker.get()</code> luôn chắc chắn bằng <code>10</code> vì thread pool chỉ tạo tối đa 2 luồng nên không xung đột',
        'Có thể xảy ra <i>race condition</i> khiến giá trị cuối cùng nhỏ hơn <code>10</code> do phép <code>+=</code> không nguyên tử (đọc–cộng–ghi bị xen ngang)',
        'Chương trình chắc chắn rơi vào trạng thái <i>deadlock</i> khi cả 2 luồng cùng đọc biến <code>completed</code> tại một thời điểm'
      ],2,
      '<b>Đáp án đúng:</b> Phép <code>completed += delta</code> gồm 3 bước tách rời: đọc <code>completed</code>, cộng <code>delta</code>, rồi ghi lại. Khi 2 luồng trong <code>FixedThreadPool(2)</code> chạy song song task 1 (+4) và task 3 (+6), cả hai có thể đọc cùng giá trị <code>0</code> rồi ghi đè kết quả của nhau, dẫn đến tổng cuối chỉ còn <code>4</code> hoặc <code>6</code> (nhỏ hơn 10).<br><b>Phân tích các phương án gây nhiễu:</b><br>• sai vì Java không kiểm tra lỗi biên dịch cho race condition; • sai vì chỉ cần 2 luồng là đủ gây race condition; • sai vì không dùng khóa nên không thể gây deadlock.',PG3,PC3),

    q('Nếu thay <code>pool.shutdown();</code> bằng <code>pool.shutdownNow();</code> ngay sau vòng lặp nộp task, điều gì có thể xảy ra?',
      [
        'Tất cả các task vẫn luôn chạy đủ đến kết quả <code>2|10</code> vì chúng đã được đưa vào danh sách <code>futures</code> trước đó',
        'Thread pool gửi tín hiệu ngắt (interrupt) tới các task đang chạy và hủy bỏ các task còn nằm trong hàng đợi, khiến kết quả có thể không đạt <code>2|10</code>',
        'Chương trình lỗi biên dịch vì phương thức <code>shutdownNow()</code> không tương thích với <code>FixedThreadPool</code> mà chỉ dùng cho <code>CachedThreadPool</code>',
        'Lệnh <code>awaitTermination</code> sau đó sẽ bị treo vô hạn vì các task trong hàng đợi chưa bao giờ hoàn tất'
      ],1,
      '<b>Đáp án đúng:</b> <code>shutdownNow()</code> cố gắng dừng ngay lập tức: nó trả về danh sách các task đang chờ trong hàng đợi (không chạy chúng nữa) và gọi <code>Thread.interrupt()</code> lên các luồng đang chạy. Vì pool chỉ có 2 luồng mà có 3 task, task thứ 3 đang nằm trong hàng đợi có thể bị hủy bỏ, làm <code>f.get()</code> ném <code>CancellationException</code> hoặc kết quả không đạt <code>2|10</code>.<br><b>Phân tích các phương án gây nhiễu:</b><br>• , • , • đều sai hoàn toàn về cơ chế của <code>ExecutorService</code>.',PG3,PC3),

    q('Nếu bỏ khối <code>try-catch (ExecutionException ex)</code> quanh <code>f.get()</code> trong vòng lặp duyệt <code>futures</code>, điều gì xảy ra khi chạy chương trình?',
      [
        'Chương trình vẫn chạy hết vòng lặp và in ra <code>2|10</code> nhưng không in dòng <code>fail</code>',
        'Chương trình dừng đột ngột khi gọi <code>f.get()</code> ở task thứ hai do <code>ExecutionException</code> không được bắt, không thực thi phần in <code>successCount + "|" + tracker.get()</code>',
        'Chương trình lỗi biên dịch ngay vì phương thức <code>main</code> chưa khai báo <code>throws ExecutionException</code>',
        'Giá trị <code>successCount</code> vẫn tăng lên thành <code>3</code> vì lệnh <code>f.get()</code> thứ hai trả về giá trị mặc định sau khi ném lỗi'
      ],1,
      '<b>Đáp án đúng:</b> Chú ý rằng hàm <code>main</code> đã khai báo sẵn <code>throws Exception</code> ở dòng đầu, nên khi bỏ <code>try-catch</code>, code vẫn biên dịch bình thường! Tuy nhiên lúc chạy, khi duyệt đến phần tử thứ 2 của <code>futures</code>, <code>f.get()</code> ném <code>ExecutionException</code> khiến hàm <code>main</code> thoát đột ngột và không bao giờ chạy tới dòng in <code>successCount + "|" + tracker.get()</code>.<br><b>Phân tích các phương án gây nhiễu:</b><br>• là cái bẫy cực gắt nếu không nhìn kỹ chữ ký <code>main(String[] args) throws Exception</code>; • và • sai vì ngoại lệ làm ngắt luồng điều khiển ngay tại <code>f.get()</code>.',PG3,PC3),

    // --- BÀI 2 (2.5đ) ---
    ES('<b>Bài 2 (2.5đ).</b> Một nền tảng thương mại điện tử đa sản phẩm cần quản lý đơn hàng cho khách hàng và nhân viên vận hành. Hệ thống kinh doanh ba nhóm mặt hàng: sản phẩm vật lý (lưu trọng lượng, kích thước, địa chỉ giao hàng), sản phẩm kỹ thuật số (lưu đường dẫn tải xuống, giới hạn số lượt tải), và gói dịch vụ định kỳ (lưu chu kỳ gia hạn theo tháng/năm). Một số mặt hàng hỗ trợ áp dụng mã giảm giá, một số hỗ trợ yêu cầu hoàn tiền/trả hàng trong thời hạn quy định. Khách hàng tạo đơn hàng chứa nhiều mục hàng (mặt hàng và số lượng), thanh toán và theo dõi lịch sử trạng thái đơn hàng.',[
      {q:'<b>1)</b> Xác định các lớp chính, quan hệ giữa các lớp và vẽ biểu đồ lớp (Class Diagram) mức khái quát. Sử dụng <code>abstract class</code> và <code>interface</code> một cách hợp lý.',
       umlSol:typeof UML_PRED!=='undefined'?UML_PRED:undefined,
       sol:`<p><b>Các nhóm lớp &amp; giao diện chính:</b></p>
       <ul>
         <li><b>Người dùng:</b> <code>abstract class User</code> (<code>id, name, email</code>) gồm 2 lớp con kế thừa (<code>extends</code>): <code>Customer</code> (tạo đơn, thanh toán, theo dõi đơn) và <code>Operator</code> (nhân viên vận hành xử lý/cập nhật trạng thái đơn).</li>
         <li><b>Mặt hàng:</b> <code>abstract class Product</code> (<code>id, name, basePrice</code>, phương thức trừu tượng <code>calculatePrice()</code>) gồm 3 lớp con kế thừa:
           <ul>
             <li><code>PhysicalProduct</code> (<code>weight, dimensions, shippingAddress</code>)</li>
             <li><code>DigitalProduct</code> (<code>downloadUrl, maxDownloads</code>)</li>
             <li><code>SubscriptionPlan</code> (<code>billingCycleMonths</code>)</li>
           </ul>
         </li>
         <li><b>Interface hành vi riêng (vì đề ghi <i>"một số mặt hàng..."</i>):</b>
           <ul>
             <li><code>interface Discountable { double applyDiscount(String promoCode); }</code> — chỉ lớp nào hỗ trợ mã giảm giá mới <code>implements</code> (ví dụ <code>PhysicalProduct</code>, <code>DigitalProduct</code>).</li>
             <li><code>interface Refundable { boolean requestRefund(Order order, String reason); }</code> — chỉ lớp nào cho phép hoàn tiền/trả hàng trong hạn mới <code>implements</code> (ví dụ <code>PhysicalProduct</code>, <code>SubscriptionPlan</code>).</li>
           </ul>
         </li>
         <li><b>Đơn hàng &amp; lịch sử:</b>
           <ul>
             <li><code>Order</code> (<code>orderId, createdAt, totalAmount</code>) liên kết 1–* với <code>Customer</code> (<code>Customer</code> tạo nhiều <code>Order</code>).</li>
             <li><code>OrderItem</code> (<code>quantity, unitPrice</code>) tách quan hệ N–N giữa <code>Order</code> và <code>Product</code>: <code>Order</code> hợp thành (Composition ◆) nhiều <code>OrderItem</code> (1..*); mỗi <code>OrderItem</code> tham chiếu tới 1 <code>Product</code>.</li>
             <li><code>OrderStatusHistory</code> (<code>status, changedAt, note</code>) được <code>Order</code> hợp thành (Composition ◆, 1..*) — xóa đơn hàng thì lịch sử trạng thái mất theo.</li>
           </ul>
         </li>
       </ul>`},
      {q:'<b>2)</b> Bổ sung yêu cầu mới: <i>"hệ thống hỗ trợ bán gói sản phẩm kết hợp (Combo/Bundle gồm nhiều mặt hàng với mức giá ưu đãi riêng) và cơ chế tích điểm thành viên tự động sau mỗi đơn hàng hoàn tất"</i>. Trình bày hướng mở rộng thiết kế để hạn chế tối đa sửa đổi mã nguồn cũ.',
       sol:`<p>Áp dụng triệt để nguyên lý <b>Open/Closed (OCP)</b> và <b>Dependency Inversion (DIP)</b>:</p>
       <ol>
         <li><b>Hỗ trợ Combo/Bundle bằng mẫu Composite (Composite Pattern):</b>
           <ul>
             <li>Tạo lớp mới <code>class ProductBundle extends Product</code> (hoặc <code>Product</code> cài interface chung <code>Sellable</code>).</li>
             <li>Bên trong <code>ProductBundle</code> giữ danh sách <code>List&lt;Product&gt; items</code> và tỷ lệ/mức giá ưu đãi (<code>bundlePrice</code> hoặc <code>discountRate</code>), ghi đè <code>calculatePrice()</code> để tính tổng giá ưu đãi.</li>
             <li>Vì <code>ProductBundle</code> cũng là một <code>Product</code>, lớp <code>OrderItem</code> và <code>Order</code> làm việc đồng nhất với cả sản phẩm đơn lẻ lẫn Combo mà <b>không cần sửa một dòng code nào</b> trong <code>Order</code> hay các lớp sản phẩm cũ.</li>
           </ul>
         </li>
         <li><b>Tích điểm thành viên tự động bằng mẫu Observer / Event Listener:</b>
           <ul>
             <li>Tạo interface <code>interface OrderCompletedListener { void onOrderCompleted(Order order); }</code>.</li>
             <li>Lớp <code>OrderService</code> (hoặc <code>Order</code>) chỉ giữ danh sách <code>List&lt;OrderCompletedListener&gt; listeners</code> và phát sự kiện khi đơn chuyển sang trạng thái hoàn tất.</li>
             <li>Thêm lớp mới <code>class LoyaltyPointService implements OrderCompletedListener</code> tự tính điểm (ví dụ theo <code>order.getTotalAmount()</code>) và cộng vào tài khoản <code>Customer</code>.</li>
             <li>Khi cần thêm các hậu xử lý khác (gửi hóa đơn, cập nhật tồn kho), chỉ cần tạo listener mới và đăng ký mà không sửa logic cốt lõi của <code>Order</code>.</li>
           </ul>
         </li>
       </ol>`}
    ]),

    // --- BÀI 3 (1.0đ) ---
    ES('<b>Bài 3 (1.0đ).</b> Kiểm thử hộp đen (Bảng quyết định) cho phương thức:<pre><code>int calculateScholarship(double gpa, int conductScore, boolean isPriority)</code></pre>Đạt chuẩn học tập khi <code>gpa &gt;= 3.2</code> (thang [0.0, 4.0]), đạt chuẩn rèn luyện khi <code>conductScore &gt;= 80</code> (thang [0, 100]), <code>isPriority == true</code> nếu thuộc diện ưu tiên. Quy tắc:<br>• Nếu <code>gpa &gt;= 3.2</code> và <code>conductScore &gt;= 80</code>: trả <code>100</code> nếu ưu tiên, ngược lại <code>70</code>.<br>• Nếu <code>gpa &gt;= 3.2</code> và <code>conductScore &lt; 80</code>: trả <code>50</code> nếu ưu tiên, ngược lại <code>0</code>.<br>• Nếu <code>gpa &lt; 3.2</code>: luôn trả <code>0</code> (không phụ thuộc điểm rèn luyện và diện ưu tiên).',[
      {q:'<b>1)</b> Lập Bảng quyết định (Decision Table) đầy đủ và rút gọn (dùng ký hiệu <code>-</code> cho điều kiện không ảnh hưởng đến kết quả).',
       sol:`<p>Có 3 điều kiện nhị phân (T/F): C1 (<code>gpa &gt;= 3.2</code>), C2 (<code>conductScore &gt;= 80</code>), C3 (<code>isPriority == true</code>) → bảng đầy đủ có 2³ = <b>8 luật (R1–R8)</b>:</p>
       <table>
         <tr><th>Điều kiện / Hành động</th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>R5</th><th>R6</th><th>R7</th><th>R8</th></tr>
         <tr><td>C1: <code>gpa &gt;= 3.2</code></td><td>T</td><td>T</td><td>T</td><td>T</td><td>F</td><td>F</td><td>F</td><td>F</td></tr>
         <tr><td>C2: <code>conductScore &gt;= 80</code></td><td>T</td><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td><td>F</td><td>F</td></tr>
         <tr><td>C3: <code>isPriority</code></td><td>T</td><td>F</td><td>T</td><td>F</td><td>T</td><td>F</td><td>T</td><td>F</td></tr>
         <tr><td><b>Kết quả trả về</b></td><td><b>100</b></td><td><b>70</b></td><td><b>50</b></td><td><b>0</b></td><td><b>0</b></td><td><b>0</b></td><td><b>0</b></td><td><b>0</b></td></tr>
       </table>
       <p><b>Bảng quyết định rút gọn (5 luật):</b> Vì khi C1 = F (R5–R8), kết quả luôn là <code>0</code> bất kể C2 và C3, ta gộp 4 luật cuối thành 1 luật dùng ký hiệu <code>-</code>:</p>
       <table>
         <tr><th>Điều kiện / Hành động</th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>R5–8</th></tr>
         <tr><td>C1: <code>gpa &gt;= 3.2</code></td><td>T</td><td>T</td><td>T</td><td>T</td><td>F</td></tr>
         <tr><td>C2: <code>conductScore &gt;= 80</code></td><td>T</td><td>T</td><td>F</td><td>F</td><td>-</td></tr>
         <tr><td>C3: <code>isPriority</code></td><td>T</td><td>F</td><td>T</td><td>F</td><td>-</td></tr>
         <tr><td><b>Kết quả trả về</b></td><td><b>100</b></td><td><b>70</b></td><td><b>50</b></td><td><b>0</b></td><td><b>0</b></td></tr>
       </table>`},
      {q:'<b>2)</b> Sinh bộ ca kiểm thử (Test Cases) đầy đủ dựa trên bảng quyết định vừa lập.',
       sol:`<p>Từ 5 luật rút gọn, ta sinh <b>5 Test Cases</b> phủ toàn bộ nhánh nghiệp vụ:</p>
       <table>
         <tr><th>TC</th><th>Luật</th><th><code>gpa</code></th><th><code>conductScore</code></th><th><code>isPriority</code></th><th>Kỳ vọng</th></tr>
         <tr><td>TC1</td><td>R1</td><td>3.5</td><td>85</td><td>true</td><td>100</td></tr>
         <tr><td>TC2</td><td>R2</td><td>3.5</td><td>85</td><td>false</td><td>70</td></tr>
         <tr><td>TC3</td><td>R3</td><td>3.5</td><td>75</td><td>true</td><td>50</td></tr>
         <tr><td>TC4</td><td>R4</td><td>3.5</td><td>75</td><td>false</td><td>0</td></tr>
         <tr><td>TC5</td><td>R5–8</td><td>2.9</td><td>90</td><td>true</td><td>0</td></tr>
       </table>
       <p><i>Lưu ý:</i> Nếu đề yêu cầu kiểm tra thêm giá trị biên quanh <code>3.2</code> và <code>80</code>, có thể chọn <code>gpa = 3.2 / 3.19</code> và <code>conductScore = 80 / 79</code> cho các TC tương ứng.</p>`}
    ]),

    // --- BÀI 4 (1.5đ) ---
    ES('<b>Bài 4 (1.5đ).</b> Cho đoạn mã:<pre><code>class EmailNotifier { void sendEmail(String orderId) { ... } }\nclass SmsNotifier { void sendSms(String orderId) { ... } }\nclass AuditLogger { void writeLog(String orderId) { ... } }\nclass OrderService {\n  private final EmailNotifier emailNotifier = new EmailNotifier();\n  private final SmsNotifier smsNotifier = new SmsNotifier();\n  private final AuditLogger auditLogger = new AuditLogger();\n  void completeOrder(String orderId) {\n    System.out.println("Order completed: " + orderId);\n    emailNotifier.sendEmail(orderId);\n    smsNotifier.sendSms(orderId);\n    auditLogger.writeLog(orderId);\n  }\n}</code></pre>',[
      {q:'<b>1)</b> Chỉ ra các vấn đề thiết kế (code smell / vi phạm nguyên lý SOLID) trong lớp <code>OrderService</code>.',
       sol:`<ul>
         <li><b>Tight Coupling &amp; Vi phạm DIP (Dependency Inversion Principle):</b> <code>OrderService</code> (module cấp cao) phụ thuộc trực tiếp vào các lớp cụ thể cấp thấp (<code>EmailNotifier</code>, <code>SmsNotifier</code>, <code>AuditLogger</code>) và tự khởi tạo cứng bằng từ khóa <code>new</code> bên trong lớp. Không thể thay thế bằng mock khi viết unit test.</li>
         <li><b>Vi phạm OCP (Open/Closed Principle):</b> Mỗi khi thêm kênh mới (ví dụ Zalo OA, cập nhật kho) hoặc bỏ bớt kênh, bắt buộc phải mở lớp <code>OrderService</code> ra sửa thuộc tính và sửa thân hàm <code>completeOrder</code>.</li>
         <li><b>Vi phạm SRP (Single Responsibility Principle):</b> <code>OrderService</code> vừa lo nghiệp vụ hoàn tất đơn hàng, vừa tự quản lý chi tiết gọi từng dịch vụ gửi thông báo và ghi log (mỗi dịch vụ lại có tên hàm khác nhau: <code>sendEmail</code>, <code>sendSms</code>, <code>writeLog</code>).</li>
       </ul>`},
      {q:'<b>2)</b> Đề xuất hướng refactor bằng cách sử dụng Interface và Design Pattern phù hợp (viết khung mã Java minh họa).',
       sol:`<p>Áp dụng mẫu <b>Observer (Publisher–Subscriber)</b> kết hợp <b>Dependency Injection</b>:</p>
       <pre><code>import java.util.*;

interface OrderObserver {
  void onOrderCompleted(String orderId);
}

class EmailNotifier implements OrderObserver {
  public void onOrderCompleted(String orderId) {
    System.out.println("Send email for order: " + orderId);
  }
}

class SmsNotifier implements OrderObserver {
  public void onOrderCompleted(String orderId) {
    System.out.println("Send SMS for order: " + orderId);
  }
}

class AuditLogger implements OrderObserver {
  public void onOrderCompleted(String orderId) {
    System.out.println("Log completed order: " + orderId);
  }
}

class OrderService {
  private final List&lt;OrderObserver&gt; observers = new ArrayList&lt;&gt;();

  public void addObserver(OrderObserver obs) { observers.add(obs); }
  public void removeObserver(OrderObserver obs) { observers.remove(obs); }

  public void completeOrder(String orderId) {
    System.out.println("Order completed: " + orderId);
    for (OrderObserver obs : observers) {
      obs.onOrderCompleted(orderId);
    }
  }
}</code></pre>`},
      {q:'<b>3)</b> Giải thích vì sao thiết kế mới dễ mở rộng và bảo trì hơn khi hệ thống cần bổ sung thêm kênh xử lý mới (Zalo OA, cập nhật kho tự động) hoặc bật/tắt linh hoạt từng kênh lúc chạy.',
       sol:`<ul>
         <li><b>Mở rộng 0 sửa code cũ (đạt OCP):</b> Khi cần thêm <i>Zalo OA</i> hoặc <i>cập nhật kho</i>, chỉ cần tạo lớp mới <code>ZaloNotifier implements OrderObserver</code> hoặc <code>InventoryUpdater implements OrderObserver</code> rồi đăng ký qua <code>addObserver(...)</code>; lớp <code>OrderService</code> giữ nguyên 100%.</li>
         <li><b>Bật/tắt linh hoạt tại runtime:</b> Nhờ có <code>addObserver</code> và <code>removeObserver</code>, hệ thống có thể đăng ký hoặc gỡ bỏ từng kênh ngay trong lúc chương trình đang chạy (ví dụ tắt SMS khi bảo trì nhà mạng hoặc đọc từ file cấu hình) mà không cần biên dịch lại.</li>
         <li><b>Dễ kiểm thử (Testability) &amp; tách biệt trách nhiệm (SRP/DIP):</b> <code>OrderService</code> chỉ phụ thuộc vào interface <code>OrderObserver</code>, dễ dàng truyền mock observer vào để viết Unit Test cô lập.</li>
       </ul>`}
    ])
  ]
});
/* Cân bằng vị trí đáp án đúng (A/B/C/D đều 5 câu) */
(()=>{const q=EX[EX.length-1].qs,mv={0:3,1:0,4:3,5:2,7:3,10:0,13:3,14:3,15:1,17:0};
Object.keys(mv).forEach(i=>{const x=q[i],to=mv[i];[x.o[x.a],x.o[to]]=[x.o[to],x.o[x.a]];x.a=to})})();
})();
