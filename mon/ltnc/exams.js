const MC=(q,o,a,ex,c)=>({t:'mc',q,o,a,ex,c});const ES=(q,solOrSubs,c)=>Array.isArray(solOrSubs)?{t:'es',q,subs:solOrSubs,c}:{t:'es',q,subs:[{q:'',sol:solOrSubs}],c};
const C1=`class Employee {
  protected String name;
  private double salary;
  Employee(String name, double salary){ this.name=name; this.salary=salary; }
  public double income(){ return salary; }
  public String role(){ return "Employee"; }
  public static String policy(){ return "standard"; }
}
class Manager extends Employee {
  private double bonus;
  Manager(String n,double s,double b){ super(n,s); bonus=b; }
  @Override public double income(){ return super.income()+bonus; }
  @Override public String role(){ return "Manager"; }
  public static String policy(){ return "management"; }
}
Employee e = new Manager("Lan",1000,300);
System.out.println(e.role());
System.out.println(e.income());
System.out.println(e.policy());
System.out.println(((Manager) e).policy());`;
const C2=`import java.util.*;
interface Printable { String print(); }
class Report implements Printable {
  private final String title;
  Report(String t){ title=t; }
  public String print(){ return "Report:"+title; }
}
class Storage<T extends Printable> {
  private final List<T> items=new ArrayList<>();
  void save(T i){ items.add(i); }
  void printAll(){ for(T i:items) System.out.println(i.print()); }
}`;
const C3=`class DownloadTask implements Callable<String> {
  private final String file;
  DownloadTask(String f){ file=f; }
  public String call() throws Exception { Thread.sleep(100); return "Done:"+file; }
}
ExecutorService pool=Executors.newFixedThreadPool(2);
Future<String> f1=pool.submit(new DownloadTask("A"));
Future<String> f2=pool.submit(new DownloadTask("B"));
System.out.println(f1.get());
System.out.println(f2.get());
pool.shutdown();`;
const C4=`class Counter {
  static int total = 0;
  int n = 0;
  Counter(){ n++; total++; }
}
Counter a = new Counter();
Counter b = new Counter();
System.out.println(a.n + " " + b.n + " " + Counter.total);`;
const C5=`static int f(){
  try { throw new RuntimeException("x"); }
  catch(RuntimeException e){ System.out.print("C"); return 1; }
  finally { System.out.print("F"); }
}
System.out.println(f());`;
const C6=`class Animal { String sound(){ return "..."; } }
class Dog extends Animal { String sound(){ return "Woof"; } void fetch(){} }
Animal a = new Dog();
a.fetch();`;
const C7=`int[] data={0}; 
Runnable r=()->{ for(int i=0;i<1000;i++) data[0]++; };
Thread t1=new Thread(r), t2=new Thread(r);
t1.start(); t2.start(); t1.join(); t2.join();
System.out.println(data[0]);`;
const C8=`class P{
  P(){ show(); }
  void show(){ System.out.println("P"); }
}
class C extends P{
  int x=10;
  void show(){ System.out.println("P.show("+x+")"); }
}
new C();`;
const C9=`try { int[] a=new int[2]; a[2]=1; }
catch(ArrayIndexOutOfBoundsException e){ System.out.print("A"); }
finally{ System.out.print("F"); }`;
const C10=`Thread t=new Thread(()->System.out.println(Thread.currentThread().getName()));
t.run();
t.start();`;
const C11=`class R implements AutoCloseable{
  R(){ System.out.print("open"); }
  public void close(){ System.out.print(" -> close"); }
}
try(R r=new R()){}`;
const EX=[
{id:'s1',name:'Đề mẫu (đề thi mẫu của khoa)',desc:'Toàn bộ đề mẫu dạng tự luận: 3 đoạn code (20 ý), thiết kế thư viện số, giá trị biên, code smell Logger.',qs:[
ES('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Output của chương trình là gì?',sol:'<p><code>Manager</code><br><code>1300.0</code><br><code>standard</code><br><code>management</code></p>'},
{q:'<b>2.</b> Vì sao lời gọi <code>e.role()</code> cho kết quả khác với <code>e.policy()</code>?',sol:'<p><code>e.role()</code> là instance method nên áp dụng <b>đa hình runtime</b> (gọi theo kiểu thực tế <code>Manager</code>). <code>e.policy()</code> là <code>static</code> method nên không đa hình mà liên kết tĩnh theo <b>kiểu khai báo</b> <code>Employee</code> (method hiding).</p>'},
{q:'<b>3.</b> Nếu bỏ annotation <code>@Override</code> khỏi <code>income()</code> thì điều gì xảy ra?',sol:'<p>Chương trình vẫn biên dịch và chạy bình thường với kết quả y nguyên, vì <code>income()</code> vẫn cùng chữ ký với lớp cha; chỉ mất cơ chế kiểm tra của trình biên dịch.</p>'},
{q:'<b>4.</b> Nếu thêm <code>Employee another = new Employee("A", 10); System.out.println(((Manager) another).income());</code> thì điều gì xảy ra?',sol:'<p>Biên dịch qua (cùng cây kế thừa), nhưng khi chạy ném <code>ClassCastException</code> vì đối tượng thực tế là <code>Employee</code>, không phải <code>Manager</code>.</p>'},
{q:'<b>5.</b> Nếu đổi <code>public double income()</code> trong <code>Manager</code> thành <code>private double income()</code> thì điều gì xảy ra?',sol:'<p><b>Lỗi biên dịch</b>: khi override không được thu hẹp quyền truy cập (<code>public</code> → <code>private</code>).</p>'},
{q:'<b>6.</b> Thuộc tính <code>salary</code> có thể được truy cập trực tiếp trong lớp <code>Manager</code> hay không? Vì sao?',sol:'<p><b>Không</b>, vì <code>salary</code> khai báo <code>private</code> trong <code>Employee</code>; lớp con chỉ truy cập gián tiếp qua <code>super.income()</code> hoặc getter.</p>'}
],C1),
ES('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>7.</b> Output của chương trình là gì?',sol:'<p><code>Report:Weekly</code><br><code>Report:Monthly</code></p>'},
{q:'<b>8.</b> Ý nghĩa của khai báo <code>class Storage&lt;T extends Printable&gt;</code> là gì?',sol:'<p>Khai báo lớp generic với <b>cận trên (upper bound)</b>: kiểu tham số <code>T</code> bắt buộc phải là <code>Printable</code> hoặc lớp cài đặt/kế thừa <code>Printable</code>, nhờ đó trong <code>Storage</code> gọi được <code>item.print()</code>.</p>'},
{q:'<b>9.</b> Dòng mã nào gây lỗi biên dịch trong các dòng: A. <code>Storage&lt;Report&gt; s = new Storage&lt;&gt;();</code> | B. <code>Storage&lt;Printable&gt; s = new Storage&lt;&gt;();</code> | C. <code>Storage&lt;String&gt; s = new Storage&lt;&gt;();</code> | D. <code>Report r = new Report("A");</code>?',sol:'<p>Dòng <b>C</b> gây lỗi biên dịch vì <code>String</code> không cài đặt <code>Printable</code>.</p>'},
{q:'<b>10.</b> Vì sao phương thức <code>print()</code> trong lớp <code>Report</code> phải là <code>public</code>?',sol:'<p>Phương thức trong <code>interface</code> mặc định là <code>public abstract</code>; lớp cài đặt không được thu hẹp quyền truy cập nên bắt buộc phải để <code>public</code>.</p>'},
{q:'<b>11.</b> Nếu lớp <code>Report</code> không override <code>toString()</code> thì điều gì thay đổi trong output hiện tại?',sol:'<p>Output hiện tại <b>không đổi</b>, vì <code>printAll()</code> gọi <code>item.print()</code> chứ không gọi <code>toString()</code>.</p>'},
{q:'<b>12.</b> Thiết kế <code>Storage&lt;T&gt;</code> giúp ích gì so với việc dùng trực tiếp <code>List&lt;Object&gt;</code>?',sol:'<p>An toàn kiểu lúc biên dịch (compile-time type safety), không cần ép kiểu thủ công khi lấy phần tử, bắt lỗi sai kiểu sớm.</p>'},
{q:'<b>13.</b> <code>Printable</code> phù hợp nhất với vai trò nào trong thiết kế hướng đối tượng?',sol:'<p>Đóng vai trò <b>hợp đồng hành vi (capability interface)</b>: mọi đối tượng có khả năng in đều có thể lưu và xử lý đồng nhất qua <code>Printable</code>.</p>'}
],C2),
ES('<b>Bài 1 – Đoạn code 3 (Tự luận).</b>',[
{q:'<b>14.</b> Vai trò của <code>Callable&lt;String&gt;</code> khác gì với <code>Runnable</code>?',sol:'<p><code>Callable&lt;V&gt;</code> có phương thức <code>V call() throws Exception</code> nên <b>trả về giá trị</b> và <b>được ném checked exception</b>; còn <code>Runnable</code> có <code>void run()</code> không trả giá trị và không ném checked exception.</p>'},
{q:'<b>15.</b> Output của chương trình là gì?',sol:'<p><code>Done:A</code><br><code>Done:B</code></p>'},
{q:'<b>16.</b> Vì sao <code>Future.get()</code> có thể làm chương trình tạm dừng?',sol:'<p><code>Future.get()</code> là lời gọi <b>blocking</b>: nếu tác vụ chưa chạy xong, thread gọi sẽ tạm dừng chờ đến khi có kết quả.</p>'},
{q:'<b>17.</b> Điều gì có thể xảy ra nếu bỏ <code>pool.shutdown()</code>?',sol:'<p>Chương trình vẫn in kết quả nhưng <b>JVM không thoát</b> vì các worker thread trong fixed thread pool là non-daemon và vẫn chờ task mới.</p>'},
{q:'<b>18.</b> Nếu thay <code>Callable&lt;String&gt;</code> bằng <code>Runnable</code> thì đoạn nào trong chương trình cần thay đổi?',sol:'<p>Phải đổi <code>call()</code> thành <code>void run()</code> (không <code>return</code>, tự xử lý <code>InterruptedException</code> bên trong), và <code>pool.submit(Runnable)</code> trả về <code>Future&lt;?&gt;</code> với <code>get()</code> trả <code>null</code> (hoặc dùng <code>pool.execute()</code>).</p>'},
{q:'<b>19.</b> Điều gì xảy ra nếu gọi <code>f1.get(); f1.get();</code> hai lần?',sol:'<p>Cả hai lần đều trả về cùng kết quả <code>"Done:A"</code>; tác vụ chỉ chạy <b>một lần</b> và kết quả được lưu lại trong <code>Future</code>.</p>'},
{q:'<b>20.</b> <code>ExecutorService</code> giúp giải quyết vấn đề gì so với việc tự tạo nhiều <code>Thread</code> bằng tay?',sol:'<p>Tái sử dụng thread (thread pool) giảm chi phí tạo/hủy thread, giới hạn số thread chạy đồng thời tránh quá tải, quản lý hàng đợi task và thu kết quả qua <code>Future</code>.</p>'}
],C3),
ES('<b>Bài 2 (2.5đ).</b> Hệ thống thư viện số có độc giả và thủ thư. Tài nguyên gồm sách điện tử, video học tập, tài liệu PDF; một số tải xuống được, một số chỉ xem trực tuyến. Người dùng mượn tài nguyên, hệ thống ghi lịch sử mượn/trả; một số tài nguyên giới hạn số lượt truy cập đồng thời.',[
{q:'<b>1)</b> Xác định các lớp chính và quan hệ giữa các lớp.',sol:'<p><code>User</code> (abstract) ← <code>Reader</code>, <code>Librarian</code>; <code>Resource</code> (abstract) ← <code>EBook</code>, <code>Video</code>, <code>PdfDocument</code>; <code>BorrowRecord</code> (user, resource, ngày mượn, ngày trả); <code>Library</code> (quản lý danh sách, lịch sử).</p>'},
{q:'<b>2)</b> Sử dụng abstract class và interface hợp lý.',sol:'<p><code>Resource</code> là abstract class chứa field chung (id, title) và method abstract <code>getType()</code>. Khả năng không dùng chung cho mọi lớp → interface: <code>Downloadable { void download(); }</code> (EBook, PdfDocument cài; Video không), <code>Limited { int getMaxConcurrent(); }</code> cho tài nguyên giới hạn lượt truy cập.</p>'},
{q:'<b>3)</b> Vẽ biểu đồ lớp mức khái quát.',umlSol:UML_S1,sol:''},
{q:'<b>4)</b> Nếu hệ thống bổ sung audiobook và cơ chế thuê tài nguyên theo thời hạn, hãy giải thích thiết kế cần mở rộng như thế nào để hạn chế sửa mã nguồn cũ.',sol:'<p>Thêm <code>Audiobook extends Resource</code> không sửa lớp cũ (OCP). Cơ chế thuê theo hạn: tách thành chiến lược <code>interface BorrowPolicy { boolean canBorrow(User,Resource); Date dueDate(Date start); }</code> với <code>StandardPolicy</code>, <code>RentalPolicy</code>; <code>Library</code> chỉ phụ thuộc interface (DIP). Có thể dùng Decorator <code>TimedLoan</code> bọc <code>BorrowRecord</code>.</p>'}
]),
ES('<b>Bài 3 (1đ).</b> <code>boolean canBorrow(int borrowedBooks, boolean hasOverdue, int membershipLevel)</code>. Được mượn nếu borrowedBooks &lt; 5, hasOverdue == false, membershipLevel ≥ 1. Nếu borrowedBooks &lt; 0 hoặc membershipLevel &lt; 0 thì dữ liệu không hợp lệ.',[
{q:'Sinh bộ test theo kỹ thuật phân tích giá trị biên.',sol:`<p>Biên của borrowedBooks: −1 | 0, 1 | 4, 5. Biên của membershipLevel: −1 | 0, 1. hasOverdue: true/false.</p><table><tr><th>#</th><th>borrowed</th><th>overdue</th><th>level</th><th>Kỳ vọng</th></tr><tr><td>1</td><td>−1</td><td>false</td><td>1</td><td>không hợp lệ</td></tr><tr><td>2</td><td>0</td><td>false</td><td>1</td><td>true</td></tr><tr><td>3</td><td>1</td><td>false</td><td>1</td><td>true</td></tr><tr><td>4</td><td>4</td><td>false</td><td>1</td><td>true</td></tr><tr><td>5</td><td>5</td><td>false</td><td>1</td><td>false</td></tr><tr><td>6</td><td>2</td><td>false</td><td>−1</td><td>không hợp lệ</td></tr><tr><td>7</td><td>2</td><td>false</td><td>0</td><td>false</td></tr><tr><td>8</td><td>2</td><td>false</td><td>1</td><td>true</td></tr><tr><td>9</td><td>2</td><td>true</td><td>1</td><td>false</td></tr></table><p>Quy tắc: thay đổi từng biến quanh biên, giữ các biến khác ở giá trị hợp lệ nhất (một biên mỗi test).</p>`}
]),
ES('<b>Bài 4 (1.5đ).</b> Cho lớp Logger với <code>log(String level, String message)</code> dùng chuỗi if/else if so sánh level "INFO", "ERROR", "DEBUG" rồi in ra.',[
{q:'<b>1)</b> Chỉ ra các vấn đề thiết kế hoặc code smell trong đoạn mã.',sol:'<p>Chuỗi if-else theo loại (vi phạm <b>OCP</b>: thêm WARN phải sửa log()); trộn nhiều trách nhiệm (chọn định dạng + xuất) (vi phạm SRP); magic string "INFO"...; <code>level.equals</code> NPE nếu level null; level lạ bị bỏ qua im lặng; lặp lại code in.</p>'},
{q:'<b>2)</b> Đề xuất cách cải thiện thiết kế và giải thích vì sao thiết kế mới dễ mở rộng hơn khi bổ sung loại log mới.',sol:`<p>Dùng đa hình (Strategy) hoặc enum.</p>${code(`interface LogLevel { void log(String msg); }
class Info implements LogLevel { public void log(String m){ System.out.println("INFO: "+m); } }
class Error implements LogLevel { public void log(String m){ System.out.println("ERROR: "+m); } }
class Logger {
  private final Map<String,LogLevel> levels=new HashMap<>();
  void register(String k, LogLevel l){ levels.put(k,l); }
  void log(String k,String m){
    LogLevel l=levels.get(k);
    if(l==null) throw new IllegalArgumentException(k);
    l.log(m);
  }
}`)}<p>Thêm loại log mới = thêm một lớp và đăng ký, <b>không sửa Logger</b> (OCP). Logger chỉ phụ thuộc interface (DIP), mỗi lớp một nhiệm vụ (SRP), dễ test từng loại.</p>`}
])]},
];
