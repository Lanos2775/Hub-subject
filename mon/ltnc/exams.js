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
{id:'s1',name:'Đề mẫu (đề thi mẫu của khoa)',desc:'Đề mẫu của khoa: 20 câu trắc nghiệm (3 đoạn code) + thiết kế thư viện số, giá trị biên, code smell Logger.',qs:[
...[
MC('Output của chương trình (đoạn code 1) là gì?',['Manager<br>1000.0<br>standard<br>standard (bonus bị bỏ qua)','Manager<br>1300.0<br>standard<br>management','Employee<br>1300.0<br>management<br>management','Manager<br>1300.0<br>management<br>management'],1,'<code>role()</code> đa hình → Manager; <code>income()</code> = 1000 + 300 = 1300.0; <code>e.policy()</code> static theo kiểu khai báo Employee → standard; <code>((Manager) e).policy()</code> → management.'),
MC('Vì sao <code>e.role()</code> cho kết quả khác với <code>e.policy()</code>?',['<code>role()</code> là instance method bị ghi đè nên theo đối tượng thực; <code>policy()</code> static nên theo kiểu khai báo','<code>policy()</code> được khai báo private trong lớp cha nên Java không áp dụng cơ chế đa hình cho nó khi gọi qua biến e','<code>role()</code> là method static còn <code>policy()</code> là method instance, nên hai lời gọi được liên kết theo hai cách ngược nhau','Vì lớp <code>Manager</code> không hề khai báo lại <code>policy()</code> nên lời gọi luôn rơi về phiên bản của lớp cha Employee'],0,'Instance method được override → chạy bản của đối tượng thực. Static không có đa hình: liên kết lúc biên dịch theo kiểu khai báo (<code>Employee</code>), gọi là method hiding.'),
MC('Nếu bỏ annotation <code>@Override</code> khỏi <code>income()</code> thì điều gì xảy ra?',['Chương trình báo lỗi biên dịch vì mọi method ghi đè đều bắt buộc phải có annotation @Override đi kèm','Method <code>income()</code> không còn được xem là ghi đè nên output dòng thứ hai đổi thành 1000.0 thay vì 1300.0','Vẫn biên dịch, chạy y nguyên vì chữ ký trùng; chỉ mất kiểm tra của compiler','Chương trình biên dịch được nhưng ném lỗi lúc chạy vì JVM không tìm thấy annotation tương ứng'],2,'<code>@Override</code> chỉ giúp compiler kiểm tra ý định ghi đè; chữ ký trùng thì vẫn override, output vẫn 1300.0.'),
MC('Thêm <code>Employee another = new Employee("A", 10); System.out.println(((Manager) another).income());</code> thì sao?',['Chương trình in ra 10.0 vì phép ép kiểu giữ nguyên lương cơ bản của đối tượng Employee ban đầu','Chương trình in ra 310.0 vì <code>Manager.income()</code> được gọi và cộng thêm phần bonus mặc định','Lỗi biên dịch vì không được phép ép kiểu từ lớp cha xuống lớp con trong cùng một cây kế thừa','Biên dịch được, ném <code>ClassCastException</code> lúc chạy'],3,'Downcast hợp lệ về cú pháp (cùng cây kế thừa) nhưng đối tượng thực là <code>Employee</code> → <code>ClassCastException</code>; <code>income()</code> chưa được gọi.'),
MC('Đổi <code>public double income()</code> trong <code>Manager</code> thành <code>private double income()</code> thì sao?',['Chương trình vẫn chạy bình thường vì private là mức truy cập an toàn hơn và vẫn ghi đè được method của lớp cha','Lỗi biên dịch: không được thu hẹp quyền truy cập khi override','Biên dịch được nhưng đến lúc gọi <code>e.income()</code> trong main thì JVM ném lỗi truy cập trái phép lúc chạy','Chương trình chỉ báo lỗi trong trường hợp bonus lớn hơn 0, còn bonus bằng 0 thì vẫn biên dịch được'],1,'Phương thức ghi đè phải giữ mức truy cập ít nhất bằng bản cha (public → private là thu hẹp).'),
MC('Thuộc tính <code>salary</code> có truy cập trực tiếp được trong <code>Manager</code> không?',['Có, vì Manager kế thừa toàn bộ thành viên của Employee nên dùng được trực tiếp tên salary như field của chính mình','Có, vì Manager và Employee được khai báo trong cùng một file nên chúng thuộc cùng package và nhìn thấy nhau','Không, vì salary là <code>private</code>; chỉ gián tiếp, vd <code>super.income()</code>','Không, vì salary có kiểu double mà lớp con chỉ được truy cập trực tiếp các field có kiểu tham chiếu của lớp cha'],2,'<code>private</code> chỉ truy cập được bên trong lớp sở hữu; lớp con chỉ dùng gián tiếp qua <code>super.income()</code> hoặc getter.')].map(x=>Object.assign(x,{g:'Đoạn code 1 · Kế thừa và đa hình',gc:C1})),
...[
MC('Output của chương trình (đoạn code 2) là gì?',['Report:Weekly<br>Report:Monthly','Weekly<br>Monthly<br>(không có tiền tố Report)','[Report:Weekly, Report:Monthly]<br>(in cả danh sách một dòng)','Report@1b2c3d<br>Report@4e5f6a<br>(địa chỉ đối tượng)'],0,'<code>printAll()</code> in <code>item.print()</code> trên từng phần tử theo thứ tự thêm.'),
MC('Ý nghĩa của <code>class Storage&lt;T extends Printable&gt;</code> là gì?',['T có thể là bất kỳ kiểu tham chiếu nào, vì từ khóa extends ở đây chỉ mang tính gợi ý chứ không ép buộc','T bắt buộc phải đúng là lớp <code>Report</code>, vì Report là lớp duy nhất đang cài đặt interface Printable','T là Printable hoặc kiểu con, nên gọi được <code>print()</code>','T chỉ được phép là một interface, còn các lớp cụ thể như Report thì bị trình biên dịch từ chối'],2,'Bounded type: <code>extends</code> dùng chung cho lớp và interface; T phải cài Printable hoặc là kiểu con của nó.'),
MC('Dòng mã nào gây lỗi biên dịch?',['<code>Storage&lt;Report&gt; s = new Storage&lt;&gt;();</code> vì Report chưa được khai báo là kiểu con của Printable','<code>Storage&lt;Printable&gt; s = new Storage&lt;&gt;();</code> vì interface không được dùng làm đối số kiểu','<code>Storage&lt;String&gt; s = new Storage&lt;&gt;();</code>','<code>Report r = new Report("A");</code> vì constructor của Report khai báo private nên không gọi được'],2,'<code>String</code> không implements <code>Printable</code> → vi phạm ràng buộc kiểu. Printable (interface) và Report đều thỏa.'),
MC('Vì sao <code>print()</code> trong <code>Report</code> phải là <code>public</code>?',['Vì mọi method trong Java đều bắt buộc phải khai báo public thì mới được chương trình khác gọi tới','Vì <code>print()</code> đang được gọi bên trong vòng lặp for của <code>printAll()</code> ở lớp Storage nên cần quyền public','Vì field title của lớp Report đang để private nên method đọc nó cũng phải đặt mức truy cập public theo','Vì nó cài đặt method interface vốn public; không được thu hẹp'],3,'Method trong interface mặc định public abstract; khi cài đặt không được giảm quyền truy cập.'),
MC('Nếu <code>Report</code> không override <code>toString()</code> thì output hiện tại thay đổi thế nào?',['Không đổi, vì <code>printAll()</code> dùng <code>item.print()</code>','Output đổi sang dạng địa chỉ đối tượng như Report@1b2c3d vì println gọi toString mặc định của Object','Chương trình báo lỗi biên dịch vì lớp Report bắt buộc phải override toString khi cài đặt interface','Dòng Monthly biến mất vì phần tử thứ hai không còn được in ra khi thiếu toString trong lớp'],0,'Trong chương trình không có chỗ nào gọi <code>toString()</code>; chỉ <code>print()</code> được dùng.'),
MC('Thiết kế <code>Storage&lt;T&gt;</code> giúp ích gì so với <code>List&lt;Object&gt;</code>?',['Giúp chương trình chạy nhanh hơn nhiều lần vì generics được JVM biên dịch thẳng sang mã máy tối ưu hơn','Kiểm tra kiểu lúc biên dịch, gọi <code>print()</code> không cần ép kiểu','Cho phép lưu trực tiếp cả kiểu nguyên thủy như int hay double mà không cần boxing sang kiểu bao','Tự động đồng bộ hóa mọi thao tác thêm và xóa phần tử nên an toàn khi nhiều luồng cùng truy cập'],1,'Generics đưa lỗi kiểu về lúc biên dịch (chỉ nhận Report và lớp con) và bỏ ép kiểu thủ công; List&lt;Object&gt; nhận mọi đối tượng.'),
MC('<code>Printable</code> phù hợp nhất với vai trò nào trong thiết kế hướng đối tượng?',['Một lớp trừu tượng gom dữ liệu chung như tiêu đề cho mọi loại tài liệu và cấm lớp con khác kế thừa nữa','Một Singleton bảo đảm toàn chương trình chỉ có đúng một đối tượng được phép in nội dung ra màn hình','Interface (hợp đồng): nhiều lớp khác nhau cùng có khả năng in','Một lớp tiện ích chỉ chứa các hàm static dùng chung, không bao giờ được cài đặt bởi lớp nào khác'],2,'Interface mô tả khả năng biểu diễn nội dung thành chuỗi để in, không ràng buộc cây kế thừa.')].map(x=>Object.assign(x,{g:'Đoạn code 2 · Interface và generic',gc:C2})),
...[
MC('<code>Callable&lt;String&gt;</code> khác <code>Runnable</code> thế nào?',['Callable không thể nộp vào ExecutorService, chỉ Runnable mới được nộp để pool lên lịch chạy','<code>call()</code> trả giá trị và có thể ném checked exception; <code>run()</code> thì không','Runnable trả về một giá trị còn Callable thì trả void, vì vậy chỉ Runnable mới dùng được với Future','Hai kiểu chỉ khác tên gọi, về chức năng và cách dùng hoàn toàn giống hệt nhau trong thư viện'],1,'Callable&lt;V&gt;.call() trả V và có thể khai báo Exception; Runnable.run() trả void và không khai báo checked exception.'),
MC('Output của đoạn code 3 là gì?',['Done:A<br>Done:B','Done:B<br>Done:A (vì B có thể hoàn thành trước nên được in trước)','Done:AB (hai kết quả nối trên cùng một dòng)','Không in gì vì chương trình chưa gọi shutdown nên luồng main chưa kết thúc'],0,'Hai tác vụ có thể xong lệch thứ tự, nhưng main gọi và in <code>f1.get()</code> trước <code>f2.get()</code> → luôn A rồi B.'),
MC('Vì sao <code>Future.get()</code> có thể làm chương trình tạm dừng?',['Vì get() luôn gọi Thread.sleep với thời gian mặc định để chờ pool sắp xếp xong hàng đợi tác vụ','Vì get() khóa toàn bộ thread pool, khiến mọi luồng worker khác phải dừng cho tới khi get() trả về','Vì get() hủy tác vụ đang chạy rồi khởi động lại nó từ đầu, nên luồng gọi phải đợi chạy lại','Vì nó chặn luồng gọi tới khi tác vụ xong'],3,'<code>get()</code> là lời gọi blocking: chờ tác vụ hoàn tất rồi trả giá trị, hoặc ném <code>ExecutionException</code> nếu tác vụ lỗi.'),
MC('Điều gì có thể xảy ra nếu bỏ <code>pool.shutdown()</code>?',['Chương trình báo lỗi biên dịch vì ExecutorService bắt buộc phải được đóng bằng shutdown trước khi kết thúc main','Luồng worker vẫn sống, JVM chưa thoát','Các tác vụ đã gửi bị hủy bỏ tự động ngay khi hàm main kết thúc nên kết quả Done:A, Done:B sẽ không in ra','Kết quả in ra bị sai thứ tự vì pool không còn được đồng bộ hóa với luồng main sau khi bỏ shutdown'],1,'Luồng của fixed thread pool không phải daemon nên có thể vẫn chờ việc mới, giữ JVM sống dù main đã kết thúc.'),
MC('Nếu thay <code>Callable&lt;String&gt;</code> bằng <code>Runnable</code> thì phần nào cần đổi?',['Không cần đổi gì vì Runnable và Callable có chữ ký tương thích nên trình biên dịch tự chuyển đổi giúp','Chỉ cần đổi tên lớp, còn phương thức call() và kiểu trả về String vẫn giữ nguyên như cũ','Đổi sang <code>run()</code> void, tự in kết quả; <code>get()</code> trả null','Phải bỏ hẳn ExecutorService và chuyển sang tạo Thread thủ công, vì pool không nhận được Runnable'],2,'Không còn giá trị trả về nên không in được "Done:A" từ <code>f1.get()</code>: đổi <code>implements Runnable</code>, in ngay trong <code>run()</code> (xử lý InterruptedException), submit trả <code>Future&lt;?&gt;</code>; thứ tự hai dòng có thể đổi.'),
MC('Điều gì xảy ra nếu gọi <code>f1.get(); f1.get();</code>?',['Tác vụ A bị chạy lại lần thứ hai vì mỗi lần gọi get() sẽ yêu cầu pool thực thi lại tác vụ tương ứng','Lần gọi thứ hai ném IllegalStateException vì kết quả của Future chỉ được phép lấy ra đúng một lần','Lấy lại cùng kết quả, không chạy lại','Chương trình bị treo vĩnh viễn ở lần gọi thứ hai vì không còn tác vụ nào đang chạy để get() chờ đợi'],2,'Tác vụ chỉ submit một lần; Future giữ kết quả nên lần hai trả lại <code>Done:A</code> ngay. Hai lệnh đứng riêng không in gì.'),
MC('<code>ExecutorService</code> giúp giải quyết vấn đề gì so với tự tạo nhiều Thread?',['Giúp mọi chương trình chạy song song với số luồng không giới hạn mà không cần quan tâm tài nguyên máy','Tái sử dụng luồng, xếp hàng, giới hạn đồng thời','Loại bỏ hoàn toàn nguy cơ race condition trên dữ liệu dùng chung nên không còn cần synchronized nữa','Thay thế hoàn toàn từ khóa synchronized và các cơ chế khóa bằng việc tự động xếp lịch cho từng luồng'],1,'Pool tái sử dụng luồng, xếp hàng tác vụ, giới hạn số tác vụ chạy đồng thời theo kích thước pool, quản lý dừng nhận việc; Future cho phép lấy kết quả, chờ hoặc hủy. Pool không tự loại bỏ race condition.')].map(x=>Object.assign(x,{g:'Đoạn code 3 · Xử lý đồng thời',gc:C3})),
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
