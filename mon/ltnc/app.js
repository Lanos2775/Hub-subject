const $=s=>document.querySelector(s),esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const I={menu:'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',book:'<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',exam:'<svg viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/></svg>',palette:'<svg viewBox="0 0 24 24"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>',redo:'<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',trash:'<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',eye:'<svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>'};
$('#x').innerHTML=I.x;
$('#menu-btn').innerHTML=I.menu;
document.querySelector('[data-v="theory"]').innerHTML=I.book;
document.querySelector('[data-v="exam"]').innerHTML=I.exam;
/* ---------- Từ điển cú pháp (bấm vào từ khóa màu cam để xem) ---------- */
const SYN={
static:['static','Thuộc về <b>lớp</b>, không thuộc đối tượng. Gọi qua tên lớp, không cần new. Method static <b>không có this/super</b>, không truy cập trực tiếp thành viên non-static. <b>Không có đa hình</b>: gọi qua biến tham chiếu thì dựa vào <i>kiểu khai báo</i> (hiding, không phải overriding).','class A{ static int n; static void f(){} }\nA.f();'],
final:['final','Biến: gán đúng 1 lần (hằng; với đối tượng thì <i>tham chiếu</i> cố định, nội dung vẫn đổi được). Method: không được override. Class: không được kế thừa (String, Integer).','final int x=1;\nfinal List<String> l=new ArrayList<>();\nl.add("ok"); // hợp lệ\n// l=new ArrayList<>(); // LỖI'],
abstract:['abstract','Lớp abstract: không new được, có thể có field, constructor, method có thân. Method abstract: không thân, lớp con <b>bắt buộc</b> cài (trừ khi lớp con cũng abstract). Không kết hợp với final/private/static.','abstract class Shape{ abstract double area(); }'],
interface:['interface','Hợp đồng hành vi. Method mặc định là public abstract; field là public static final. Java 8+: có default và static method. Một lớp implements nhiều interface; interface extends nhiều interface. Không có constructor.','interface P{ String print(); }\nclass R implements P{ public String print(){return "r";} }'],
extends:['extends','Kế thừa: lớp con extends <b>đúng 1</b> lớp cha (đơn kế thừa). Interface extends nhiều interface. Trong generics, <code>T extends X</code> là cận trên (X có thể là lớp hoặc interface).','class B extends A{}\nclass S<T extends Printable>{}'],
implements:['implements','Lớp cài đặt interface. Phải override <b>mọi</b> method abstract và phải khai báo <b>public</b> (vì method interface là public, không được thu hẹp quyền truy cập).','class R implements P{ public String print(){return "";} }'],
super:['super','(1) <code>super(...)</code>: gọi constructor cha, phải là <b>dòng đầu tiên</b>; nếu không ghi, trình biên dịch tự chèn <code>super()</code> – lỗi nếu cha không có constructor không tham số. (2) <code>super.f()</code>: gọi method của cha.','Manager(String n,double s){ super(n,s); }\npublic double income(){ return super.income()+bonus; }'],
this:['this','Tham chiếu đối tượng hiện tại. <code>this.x=x</code> phân biệt field và tham số; <code>this(...)</code> gọi constructor khác cùng lớp (dòng đầu tiên). Không dùng được trong ngữ cảnh static.','Employee(String name){ this.name=name; }'],
'@Override':['@Override','Annotation yêu cầu trình biên dịch kiểm tra method có thực sự ghi đè không (sai chữ ký → <b>lỗi biên dịch</b>). Bỏ đi thì chương trình vẫn <b>chạy y nguyên</b> nếu ghi đè đúng; chỉ mất lớp bảo vệ. Chỉ dùng cho method instance, không dùng cho static.','@Override public String toString(){return "x";}'],
instanceof:['instanceof','Kiểm tra kiểu <b>thực tế</b> của đối tượng lúc chạy. <code>null instanceof X</code> luôn false. Nên kiểm tra trước khi downcast để tránh ClassCastException.','if(e instanceof Manager m){ m.bonus(); }'],
throws:['throws','Khai báo method <i>có thể</i> ném ngoại lệ (đặt ở chữ ký). Checked exception phải được catch hoặc khai báo throws. Method override chỉ được throws ngoại lệ <b>hẹp hơn hoặc bằng</b> method cha.','void read() throws IOException {}'],
throw:['throw','Ném một đối tượng ngoại lệ cụ thể tại chỗ. Khác throws (khai báo ở chữ ký).','throw new IllegalArgumentException("bad");'],
try:['try','Khối chứa mã có thể phát sinh ngoại lệ. Phải đi kèm catch hoặc finally. try-with-resources tự close() tài nguyên AutoCloseable theo thứ tự ngược.','try(var in=new FileInputStream("a")){...}'],
catch:['catch','Bắt ngoại lệ. Nhiều catch: lớp <b>con đặt trước, cha đặt sau</b>, ngược lại lỗi biên dịch (unreachable). Multi-catch: <code>catch(A|B e)</code> với A,B không quan hệ cha-con.','catch(FileNotFoundException e){} catch(IOException e){}'],
finally:['finally','Luôn chạy (trừ System.exit, JVM chết). Nếu finally có return thì <b>ghi đè</b> return/ngoại lệ của try.','try{return 1;}finally{System.out.println("f");}'],
synchronized:['synchronized','Khóa monitor của đối tượng (method instance → this; static → Class object). Mỗi lúc chỉ 1 thread vào. Có tính tái nhập (reentrant). Giải quyết race condition nhưng có thể gây deadlock.','synchronized void inc(){count++;}\nsynchronized(lock){...}'],
volatile:['volatile','Đảm bảo <b>nhìn thấy (visibility)</b> và chống reorder, nhưng <b>KHÔNG đảm bảo nguyên tử</b>: <code>count++</code> trên volatile vẫn sai. Dùng AtomicInteger hoặc synchronized.','volatile boolean running=true;'],
Runnable:['Runnable','Interface 1 method <code>void run()</code>: không trả giá trị, không ném checked exception. Dùng với Thread hoặc executor.execute/submit.','new Thread(()->System.out.println("hi")).start();'],
Callable:['Callable&lt;V&gt;','Interface 1 method <code>V call() throws Exception</code>: <b>có trả giá trị</b>, được ném checked exception. Gửi bằng submit() → Future&lt;V&gt;.','Callable<String> c=()->"ok";\nFuture<String> f=pool.submit(c);'],
Future:['Future&lt;V&gt;','Đại diện kết quả tương lai. <code>get()</code> <b>chặn</b> đến khi xong; có thể ném ExecutionException (bọc lỗi của task) và InterruptedException. get() gọi nhiều lần trả cùng kết quả (không chạy lại). cancel(), isDone().','int r=f.get();'],
ExecutorService:['ExecutorService','Thread pool: tái sử dụng thread, giới hạn số thread, hàng đợi task. newFixedThreadPool(n), newCachedThreadPool(), newSingleThreadExecutor(). <b>Phải shutdown()</b>, nếu không thread không-daemon giữ JVM sống.','ExecutorService p=Executors.newFixedThreadPool(2);\np.submit(task); p.shutdown();'],
shutdown:['shutdown()','Ngừng nhận task mới, chạy nốt task đã nộp. shutdownNow() cố ngắt task đang chạy và trả danh sách task chưa chạy. awaitTermination() để chờ.','p.shutdown(); p.awaitTermination(1,TimeUnit.SECONDS);'],
private:['private','Chỉ trong cùng lớp (kể cả lớp con KHÔNG truy cập trực tiếp). Muốn dùng phải qua getter/protected.',''],
protected:['protected','Cùng package + lớp con (kể cả khác package, nhưng qua đối tượng kiểu lớp con).',''],
public:['public','Truy cập từ mọi nơi.',''],
new:['new','Cấp phát đối tượng trên heap, gọi constructor, trả tham chiếu. Biến local lưu trên stack, đối tượng trên heap.','Employee e=new Manager("Lan",1000,300);']};
const hl=c=>esc(c).replace(/(\/\/[^\n]*|"(?:\\.|[^"])*"|@Override|\b(?:class|interface|extends|implements|public|private|protected|static|final|abstract|return|new|void|throws|throw|try|catch|finally|import|if|else|for|while|super|this|instanceof|synchronized|volatile)\b|\b(?:String|Employee|Manager|Report|Storage|Printable|List|ArrayList|Callable|Runnable|Future|ExecutorService|Executors|Exception|Thread|System|Object|Integer|Double|double|int|boolean|LogLevel|Map|HashMap|IllegalArgumentException|shutdown)\b|\b\d+(?:\.\d+)?\b)/g,m=>{
  if(m.startsWith('//'))return `<span class="drac-cmt">${m}</span>`;
  if(m.startsWith('"'))return `<span class="drac-str">${m}</span>`;
  if(m==='@Override')return `<span class="drac-ann kw" data-k="@Override">${m}</span>`;
  if(/^\d/.test(m))return `<span class="drac-num">${m}</span>`;
  const cls=/^(String|Employee|Manager|Report|Storage|Printable|List|ArrayList|Callable|Runnable|Future|ExecutorService|Executors|Exception|Thread|System|Object|Integer|Double|double|int|boolean|LogLevel|Map|HashMap|IllegalArgumentException)$/.test(m)?'drac-ty':'drac-kw';
  return SYN[m]?`<span class="${cls} kw" data-k="${m}">${m}</span>`:`<span class="${cls}">${m}</span>`;
});
const code=c=>`<div class="code-wrap"><button class="code-btn" title="Bật/tắt tô màu cú pháp (Dracula)">${I.palette}</button><pre>${hl(c)}</pre></div>`;
document.addEventListener('click',e=>{const cb=e.target.closest('.code-btn');if(cb){cb.closest('.code-wrap').classList.toggle('drac');return}const k=e.target.closest('.kw');if(k){const s=SYN[k.dataset.k];$('#pc').innerHTML=`<h3>${s[0]}</h3><p>${s[1]}</p>${s[2]?'<pre>'+hl(s[2])+'</pre>':''}`;$('#pop').hidden=false}else if(e.target.id==='pop'||e.target.closest('#x'))$('#pop').hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#pop').hidden=true});
/* ---------- LÝ THUYẾT ---------- */
const T=[
['oop','Cơ bản OOP',`<p>Bốn trụ cột: <b>đóng gói</b> (giấu dữ liệu, truy cập qua method), <b>kế thừa</b> (tái sử dụng, quan hệ is-a), <b>đa hình</b> (cùng lời gọi, hành vi tùy kiểu thực tế), <b>trừu tượng</b> (chỉ lộ "làm gì", giấu "làm thế nào").</p>
<h3>Đa hình: compile-time và runtime</h3><table><tr><th></th><th>Overloading</th><th>Overriding</th></tr><tr><td>Chọn khi nào</td><td>Biên dịch, theo <b>kiểu khai báo</b> của tham số</td><td>Chạy, theo <b>kiểu thực tế</b> của đối tượng</td></tr><tr><td>Chữ ký</td><td>Khác danh sách tham số (kiểu trả về không đủ phân biệt)</td><td>Giống hệt; trả về cùng hoặc con (covariant); quyền truy cập không hẹp hơn</td></tr><tr><td>Áp dụng cho</td><td>Mọi method</td><td>Chỉ instance method; static/private/final thì không</td></tr></table>
<h3>Lớp trừu tượng vs Interface</h3><table><tr><th></th><th>abstract class</th><th>interface</th></tr><tr><td>Kế thừa</td><td>extends 1 lớp</td><td>implements nhiều</td></tr><tr><td>State</td><td>Có field, constructor</td><td>Chỉ hằng static final</td></tr><tr><td>Dùng khi</td><td>Quan hệ is-a, chia sẻ code/trạng thái</td><td>Khả năng (can-do) áp cho nhiều lớp không liên quan</td></tr></table>
<div class="trap"><b>Bẫy:</b> Field và static method <b>không đa hình</b>. <code>Employee e = new Manager(); e.policy()</code> gọi policy của <i>Employee</i> (kiểu khai báo). Method instance thì gọi bản của <i>Manager</i>.</div>
${code(`class A{ String n="A"; static String s(){return "sA";} String f(){return "fA";} }
class B extends A{ String n="B"; static String s(){return "sB";} String f(){return "fB";} }
A x=new B();
x.n;   // "A"  (field theo kiểu khai báo)
x.s(); // "sA" (static: hiding)
x.f(); // "fB" (override: đa hình)`)}
<div class="trap"><b>Bẫy constructor:</b> khi <code>new B()</code>, constructor cha chạy trước. Nếu constructor cha gọi method bị override, method của con chạy <i>trước khi field con được khởi tạo</i> (giá trị mặc định 0/null).</div>`],
['java','Java cốt lõi',`<h3>Biên dịch và thông dịch</h3><p><code>.java</code> → <b>javac</b> → bytecode <code>.class</code> → <b>JVM</b> thông dịch bytecode, JIT biên dịch đoạn nóng sang mã máy. Nhờ đó "viết một lần, chạy mọi nơi".</p>
<h3>Bộ nhớ và vòng đời đối tượng</h3><ul><li><b>Stack</b>: biến local, tham số, tham chiếu; theo từng lời gọi method, tự giải phóng khi thoát.</li><li><b>Heap</b>: đối tượng và mảng; Garbage Collector thu hồi khi <i>không còn tham chiếu đạt tới</i>.</li><li><b>Method area</b>: thông tin lớp, biến <b>static</b>, hằng.</li><li>Vòng đời: tạo (new) → dùng → không còn tham chiếu → đủ điều kiện GC → <code>finalize</code> (lỗi thời) → thu hồi. <code>System.gc()</code> chỉ là gợi ý.</li></ul>
<h3>Java truyền tham số</h3><p>Luôn <b>truyền giá trị</b>. Với đối tượng, giá trị là bản sao của <i>tham chiếu</i>: sửa nội dung đối tượng thì bên gọi thấy; gán lại tham số = new thì không ảnh hưởng.</p>
${code(`static void f(StringBuilder sb, String s){ sb.append("x"); s=s+"y"; sb=new StringBuilder("z"); }
StringBuilder b=new StringBuilder("a"); String t="t";
f(b,t); // b="ax", t="t"`)}
<h3>Thứ tự khởi tạo</h3><p>static block lớp cha → static block lớp con (một lần khi nạp lớp) → field/initializer cha → constructor cha → field/initializer con → constructor con.</p>
`],
['access','Truy cập và bẫy',`<h3>Mức kiểm soát truy cập</h3><table><tr><th></th><th>Lớp</th><th>Package</th><th>Con (khác pkg)</th><th>Mọi nơi</th></tr><tr><td>private</td><td>✓</td><td></td><td></td><td></td></tr><tr><td>(mặc định)</td><td>✓</td><td>✓</td><td></td><td></td></tr><tr><td>protected</td><td>✓</td><td>✓</td><td>✓</td><td></td></tr><tr><td>public</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr></table>
<div class="trap"><b>Bẫy:</b> <code>==</code> so sánh tham chiếu; <code>equals</code> so sánh nội dung. <code>"a"=="a"</code> true (string pool) nhưng <code>new String("a")=="a"</code> false. Override equals thì phải override hashCode.</div>
<div class="trap"><b>Bẫy:</b> <code>static</code> method không thể truy cập <code>this</code> hay field non-static. Biến <code>final</code> chưa khởi tạo phải được gán trong constructor.</div>`],
['exc','Ngoại lệ',`<p>Cây: <code>Throwable</code> → <code>Error</code> (không bắt) và <code>Exception</code> → <b>checked</b> (IOException, SQLException: bắt buộc catch/throws) và <b>RuntimeException</b> = unchecked (NullPointerException, ArithmeticException, ClassCastException, ArrayIndexOutOfBounds, IllegalArgumentException).</p>
${code(`static int f(){
  try { return 1; }
  finally { System.out.println("F"); }   // in F rồi mới trả 1
}
static int g(){
  try { throw new RuntimeException(); }
  catch(Exception e){ return 2; }
  finally { return 3; }                  // trả 3 (ghi đè)
}`)}
<div class="trap"><b>Bẫy:</b> catch cha đặt trước catch con → lỗi biên dịch. Chia số nguyên cho 0 ném ArithmeticException, còn <code>1.0/0</code> cho Infinity (không ném). Override method không được throws checked exception rộng hơn cha.</div>`],
['cast','Upcasting và Downcasting',`<p><b>Upcast</b> (con → cha): ngầm định, luôn an toàn. Sau upcast chỉ gọi được thành viên khai báo ở cha, nhưng method override vẫn chạy bản của con. <b>Downcast</b> (cha → con): bắt buộc ép kiểu tường minh; sai kiểu thực tế → <b>ClassCastException</b> lúc chạy (biên dịch vẫn qua nếu hai kiểu cùng cây).</p>
${code(`Employee e=new Manager("Lan",1000,300);
Manager m=(Manager)e;            // OK, đối tượng thật là Manager
Employee a=new Employee("A",10);
Manager x=(Manager)a;            // ClassCastException
String s=(String)e;              // LỖI BIÊN DỊCH (không cùng cây)`)}
<div class="tip"><b>Mẹo:</b> Biên dịch xét <i>kiểu khai báo</i>, chạy xét <i>kiểu thực tế</i>. Hai câu hỏi cần tự hỏi: "dòng này có biên dịch không?" rồi "chạy có ném gì không?".</div>`],
['io','Luồng vào ra',`<p>Byte stream: <code>InputStream/OutputStream</code> (FileInputStream, BufferedInputStream). Character stream: <code>Reader/Writer</code> (FileReader, BufferedReader). Cầu nối: InputStreamReader. Đối tượng: ObjectOutputStream/ObjectInputStream (yêu cầu <code>Serializable</code>; field <code>transient</code> và <code>static</code> không được ghi; khai báo serialVersionUID).</p>
${code(`try (BufferedReader br = new BufferedReader(new FileReader("a.txt"))) {
  String line;
  while ((line = br.readLine()) != null) System.out.println(line);
} catch (IOException e) { e.printStackTrace(); }`)}
<div class="trap"><b>Bẫy:</b> quên đóng luồng (dùng try-with-resources); FileNotFoundException là con của IOException nên catch nó trước; ghi object có field không Serializable → NotSerializableException.</div>`],
['gen','Lập trình tổng quát',`<p>Generics cho kiểm tra kiểu lúc biên dịch, bỏ ép kiểu. Có <b>type erasure</b>: lúc chạy mất thông tin kiểu tham số.</p>
${code(`class Storage<T extends Printable>{ }       // cận trên
<T extends Comparable<T>> T max(T a,T b){...}  // generic method
List<? extends Number> r;   // đọc được, KHÔNG add được (trừ null)
List<? super Integer> w;    // add Integer được, đọc ra Object`)}
<div class="trap"><b>Bẫy:</b> <code>List&lt;Object&gt;</code> <b>không phải</b> cha của <code>List&lt;String&gt;</code> (generics bất biến). Không <code>new T()</code>, không <code>new T[]</code>, không dùng kiểu nguyên thủy (<code>List&lt;int&gt;</code> sai, dùng Integer). <code>Storage&lt;Printable&gt; s = new Storage&lt;Report&gt;()</code> lỗi.</div>
<p><b>Lợi ích so với List&lt;Object&gt;:</b> an toàn kiểu lúc biên dịch, không cần ép kiểu, bắt lỗi sớm.</p>`],
['dp','Mẫu thiết kế',`<table><tr><th>Mẫu</th><th>Ý tưởng</th><th>Nhận dạng</th></tr>
<tr><td>Singleton</td><td>1 thể hiện duy nhất, truy cập toàn cục</td><td>constructor private, <code>static getInstance()</code>; thread-safe: synchronized / enum / holder</td></tr>
<tr><td>Factory Method</td><td>Lớp cha khai báo method tạo, lớp con quyết định tạo gì</td><td>một method <code>create()</code> trả interface/abstract</td></tr>
<tr><td>Abstract Factory</td><td>Tạo <b>họ</b> đối tượng liên quan</td><td>factory có nhiều method create (Button, Checkbox) theo theme</td></tr>
<tr><td>Prototype</td><td>Tạo mới bằng sao chép mẫu</td><td><code>clone()</code>, copy constructor</td></tr>
<tr><td>Adapter</td><td>Chuyển interface này thành interface client mong đợi</td><td>lớp bọc đối tượng cũ, implements interface mới</td></tr>
<tr><td>Decorator</td><td>Thêm hành vi động bằng bọc, cùng interface</td><td>vừa implements vừa chứa (has-a) cùng interface; Java IO: BufferedReader(FileReader)</td></tr>
<tr><td>Composite</td><td>Cây part-whole, xử lý lá và nhóm đồng nhất</td><td>Composite chứa List&lt;Component&gt;</td></tr></table>
${code(`class Logger{
  private static Logger inst;
  private Logger(){}
  public static synchronized Logger get(){ if(inst==null) inst=new Logger(); return inst; }
}`)}
<h3>Ví dụ ngắn</h3>${code(`// Factory Method: lớp con quyết định tạo gì
abstract class Dialog{ abstract Button create(); void render(){ create().draw(); } }
class WebDialog extends Dialog{ Button create(){ return new HtmlButton(); } }
// Adapter: đổi interface cũ sang interface mới
class OldToNew implements NewApi{ private OldApi o; public void run(){ o.legacyRun(); } }
// Decorator: cùng interface + bọc đối tượng
class Milk extends Drink{ Drink d; double cost(){ return d.cost()+5; } }`)}
<div class="trap"><b>Bẫy:</b> Adapter đổi interface, Decorator giữ nguyên interface và thêm hành vi. Singleton khó test và dễ sai khi đa luồng.</div>
`],
['solid','SOLID và UML',`<h3>SOLID</h3><ul><li><b>S</b> – mỗi lớp một lý do thay đổi.</li><li><b>O</b> – mở để mở rộng, đóng để sửa đổi (thêm lớp con thay vì sửa if-else).</li><li><b>L</b> – lớp con thay được lớp cha mà không phá hành vi (Square extends Rectangle là ví dụ vi phạm).</li><li><b>I</b> – nhiều interface nhỏ thay vì một interface béo.</li><li><b>D</b> – phụ thuộc vào abstraction, không vào lớp cụ thể (inject interface).</li></ul>
<h3>Sơ đồ lớp (UML)</h3><table><tr><th>Quan hệ</th><th>Ký hiệu</th><th>Ý nghĩa</th></tr><tr><td>Kế thừa</td><td>mũi tên rỗng, nét liền</td><td>is-a</td></tr><tr><td>Cài đặt</td><td>mũi tên rỗng, nét đứt</td><td>implements</td></tr><tr><td>Kết hợp (aggregation)</td><td>thoi rỗng</td><td>has-a, bộ phận sống độc lập</td></tr><tr><td>Hợp thành (composition)</td><td>thoi đặc</td><td>cha chết thì con chết</td></tr><tr><td>Phụ thuộc</td><td>mũi tên nét đứt</td><td>dùng tạm (tham số, biến local)</td></tr></table>
<p>Tên lớp/method abstract viết <i>nghiêng</i> hoặc ghi «interface»; dấu + public, − private, # protected; gạch chân = static.</p>`],
['mt','Đa luồng',`<p>Tạo thread: extends Thread, hoặc implements <b>Runnable</b>/<b>Callable</b>. <code>start()</code> tạo thread mới chạy run(); gọi trực tiếp <code>run()</code> chỉ chạy như method thường trên thread hiện tại. <code>join()</code> chờ thread kết thúc.</p>
${code(`ExecutorService pool=Executors.newFixedThreadPool(2);
Future<String> f=pool.submit(new Callable<String>(){ public String call(){ return "ok"; } });
System.out.println(f.get());   // chặn đến khi xong
pool.shutdown();`)}
<table><tr><th></th><th>Runnable</th><th>Callable</th></tr><tr><td>Method</td><td>void run()</td><td>V call() throws Exception</td></tr><tr><td>Trả kết quả</td><td>Không</td><td>Có, qua Future</td></tr><tr><td>Checked exception</td><td>Không được ném</td><td>Được ném</td></tr></table>
`],
['sync','Đồng bộ hóa',`<h3>Vấn đề bất đồng bộ</h3><ul><li><b>Race condition</b>: nhiều thread đọc-sửa-ghi chung dữ liệu; <code>count++</code> gồm 3 bước nên không nguyên tử. Sửa: synchronized, Lock, AtomicInteger.</li><li><b>Deadlock</b>: 4 điều kiện (loại trừ tương hỗ, giữ và chờ, không chiếm đoạt, chờ vòng). Tránh: khóa theo thứ tự cố định, tryLock có timeout.</li><li><b>Visibility</b>: thread khác không thấy giá trị mới; dùng volatile/synchronized.</li><li><b>Starvation/Livelock</b>.</li></ul>
${code(`class Counter{
  private int n; private final AtomicInteger a=new AtomicInteger();
  synchronized void inc(){ n++; }      // cách 1: khóa
  void inc2(){ a.incrementAndGet(); }  // cách 2: nguyên tử
}
// Deadlock: T1 khóa A rồi B, T2 khóa B rồi A. Sửa: luôn khóa A trước B.`)}
<div class="trap"><b>Bẫy:</b> quên shutdown() → chương trình không thoát. <code>f.get()</code> gọi hai lần trả cùng kết quả. Task ném lỗi → get() ném ExecutionException. Thứ tự in của các thread không xác định trừ khi có đồng bộ. <code>wait/notify</code> phải gọi trong synchronized, nếu không IllegalMonitorStateException.</div>`],
['test','Kiểm thử',`<h3>Kỹ thuật sinh test</h3><ul><li><b>Phân lớp tương đương</b>: chia miền vào thành lớp hợp lệ/không hợp lệ, mỗi lớp 1 đại diện.</li><li><b>Giá trị biên</b>: tại biên và sát hai bên: min−1, min, min+1, max−1, max, max+1.</li><li><b>Kiểm thử tổ hợp</b>: kết hợp các điều kiện (bảng quyết định, pairwise).</li></ul>
<p>Ví dụ <code>borrowedBooks &lt; 5</code>: biên 4 (đúng) và 5 (sai); miền không hợp lệ &lt; 0 nên thêm −1 và 0.</p>
`],
['smell','Code smell và Refactoring',`<h3>Code smell thường gặp</h3><table><tr><th>Smell</th><th>Cách xử lý</th></tr><tr><td>Long Method</td><td>Extract Method</td></tr><tr><td>Large Class / God Class</td><td>Extract Class</td></tr><tr><td>Switch/if-else theo loại</td><td>Replace Conditional with Polymorphism (Strategy/Factory)</td></tr><tr><td>Duplicate Code</td><td>Extract Method / Pull Up Method</td></tr><tr><td>Magic Number/String</td><td>Hằng có tên / enum</td></tr><tr><td>Long Parameter List</td><td>Parameter Object</td></tr><tr><td>Feature Envy</td><td>Move Method</td></tr><tr><td>Primitive Obsession</td><td>Tạo lớp giá trị</td></tr></table>`]];
/* ---------- ĐỀ THI ---------- */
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
{q:'<b>3)</b> Vẽ biểu đồ lớp mức khái quát.',sol:`<svg class="uml-svg" viewBox="0 0 720 310" xmlns="http://www.w3.org/2000/svg" font-family="JetBrains Mono, monospace" font-size="12" fill="#e2e1d8">
  <defs>
    <marker id="inh" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto"><path d="M1,1 L11,6 L1,11 Z" fill="#1e2023" stroke="#e2b714" stroke-width="1.5"/></marker>
    <marker id="comp" viewBox="0 0 14 10" refX="1" refY="5" markerWidth="12" markerHeight="10" orient="auto"><path d="M1,5 L7,1 L13,5 L7,9 Z" fill="#e2b714"/></marker>
  </defs>
  <!-- User hierarchy -->
  <rect x="30" y="20" width="140" height="44" rx="6" fill="#2e3034" stroke="#e2b714"/><text x="100" y="38" text-anchor="middle" fill="#a3a29a" font-size="10">«abstract»</text><text x="100" y="54" text-anchor="middle" font-weight="600">User</text>
  <rect x="10" y="110" width="82" height="34" rx="6" fill="#2e3034" stroke="#45484e"/><text x="51" y="131" text-anchor="middle">Reader</text>
  <rect x="106" y="110" width="88" height="34" rx="6" fill="#2e3034" stroke="#45484e"/><text x="150" y="131" text-anchor="middle">Librarian</text>
  <path d="M51,110 L51,88 L100,88 L100,64" fill="none" stroke="#e2b714" marker-end="url(#inh)"/>
  <path d="M150,110 L150,88 L100,88" fill="none" stroke="#e2b714"/>
  <!-- BorrowRecord & Library -->
  <rect x="140" y="210" width="130" height="40" rx="6" fill="#2e3034" stroke="#45484e"/><text x="205" y="234" text-anchor="middle">BorrowRecord</text>
  <rect x="310" y="210" width="120" height="40" rx="6" fill="#2e3034" stroke="#45484e"/><text x="370" y="234" text-anchor="middle">Library</text>
  <path d="M51,144 L51,230 L140,230" fill="none" stroke="#8fa8d9"/><text x="60" y="224" fill="#a3a29a" font-size="10">1</text><text x="126" y="224" fill="#a3a29a" font-size="10">*</text>
  <path d="M310,230 L270,230" fill="none" stroke="#e2b714" marker-start="url(#comp)"/>
  <!-- Resource hierarchy -->
  <rect x="330" y="20" width="150" height="44" rx="6" fill="#2e3034" stroke="#e2b714"/><text x="405" y="38" text-anchor="middle" fill="#a3a29a" font-size="10">«abstract»</text><text x="405" y="54" text-anchor="middle" font-weight="600">Resource</text>
  <rect x="240" y="110" width="84" height="34" rx="6" fill="#2e3034" stroke="#45484e"/><text x="282" y="131" text-anchor="middle">EBook</text>
  <rect x="340" y="110" width="84" height="34" rx="6" fill="#2e3034" stroke="#45484e"/><text x="382" y="131" text-anchor="middle">Video</text>
  <rect x="440" y="110" width="110" height="34" rx="6" fill="#2e3034" stroke="#45484e"/><text x="495" y="131" text-anchor="middle">PdfDocument</text>
  <path d="M282,110 L282,88 L405,88 L405,64" fill="none" stroke="#e2b714" marker-end="url(#inh)"/>
  <path d="M382,110 L382,88" fill="none" stroke="#e2b714"/>
  <path d="M495,110 L495,88 L405,88" fill="none" stroke="#e2b714"/>
  <path d="M205,210 L205,175 L405,175 L405,144" fill="none" stroke="#8fa8d9"/>
  <path d="M370,210 L370,175" fill="none" stroke="#e2b714" marker-start="url(#comp)"/>
  <!-- Interfaces -->
  <rect x="570" y="20" width="130" height="44" rx="6" fill="#2e3034" stroke="#7fc29b"/><text x="635" y="38" text-anchor="middle" fill="#7fc29b" font-size="10">«interface»</text><text x="635" y="54" text-anchor="middle">Downloadable</text>
  <rect x="570" y="110" width="130" height="44" rx="6" fill="#2e3034" stroke="#7fc29b"/><text x="635" y="128" text-anchor="middle" fill="#7fc29b" font-size="10">«interface»</text><text x="635" y="144" text-anchor="middle">Limited</text>
  <path d="M495,110 L495,78 L635,78 L635,64" fill="none" stroke="#7fc29b" stroke-dasharray="4 3" marker-end="url(#inh)"/>
  <path d="M382,144 L382,165 L635,165 L635,154" fill="none" stroke="#7fc29b" stroke-dasharray="4 3" marker-end="url(#inh)"/>
  <text x="20" y="292" fill="#a3a29a" font-size="11">Kế thừa: nét liền ▲  |  Cài đặt (implements): nét đứt ▲  |  Hợp thành (composition): thoi đặc ◆  |  Kết hợp: —</text>
</svg>`},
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
{id:'n1',name:'Đề luyện số 1',qs:[
ES('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Output của chương trình là gì?',sol:'<p><code>1 1 2</code></p>'},
{q:'<b>2.</b> Giải thích vì sao <code>n</code> và <code>total</code> cho kết quả khác nhau.',sol:'<p><code>n</code> là biến instance nên mỗi đối tượng có bản sao riêng; <code>total</code> là biến <code>static</code> dùng chung cho toàn lớp nên được cộng dồn qua cả hai lần gọi constructor.</p>'}
],C4),
ES('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>3.</b> Output của chương trình là gì?',sol:'<p><code>CF1</code></p>'},
{q:'<b>4.</b> Giải thích thứ tự thực thi của <code>catch</code> và <code>finally</code> khi có <code>return</code>.',sol:'<p><code>catch</code> in <code>C</code> và chuẩn bị trả về <code>1</code>, nhưng khối <code>finally</code> luôn chạy trước khi phương thức kết thúc nên in <code>F</code> rồi mới trả về <code>1</code>.</p>'}
],C5),
ES('<b>Bài 1 – Đoạn code 3 (Tự luận).</b>',[
{q:'<b>5.</b> Chương trình có biên dịch được không? Nếu không, lỗi ở dòng nào và sửa thế nào?',sol:'<p><b>Không biên dịch được</b> ở dòng <code>a.fetch()</code>, vì trình biên dịch kiểm tra theo kiểu khai báo <code>Animal</code> (không có phương thức <code>fetch()</code>). Sửa bằng cách ép kiểu an toàn: <code>if (a instanceof Dog d) d.fetch();</code>.</p>'},
{q:'<b>6.</b> Nếu gọi <code>a.sound()</code> thì kết quả là gì?',sol:'<p>In ra <code>Woof</code> nhờ đa hình runtime (gọi phương thức của đối tượng thật <code>Dog</code>).</p>'}
],C6),
ES('<b>Bài 2 (2.5đ).</b> Hệ thống đặt đồ ăn trực tuyến: khách hàng, nhà hàng, shipper. Món ăn gồm đồ ăn và đồ uống; một số món có thể tùy chỉnh topping. Thanh toán bằng tiền mặt, thẻ, ví điện tử. Đơn hàng có trạng thái thay đổi theo thời gian.',[
{q:'<b>1)</b> Xác định các lớp chính và quan hệ.',sol:'<p><code>User</code> (abstract) ← <code>Customer</code>, <code>Shipper</code>; <code>Restaurant</code>; <code>MenuItem</code> (abstract) ← <code>Food</code>, <code>Drink</code>; <code>Order</code> ◆— <code>OrderItem</code> *—1 <code>MenuItem</code>.</p>'},
{q:'<b>2)</b> Dùng abstract class và interface hợp lý.',sol:'<p><code>MenuItem</code> là abstract class; topping dùng Decorator <code>ToppingDecorator extends MenuItem</code>; thanh toán dùng <code>interface PaymentMethod { boolean pay(double amount); }</code>.</p>'},
{q:'<b>3)</b> Vẽ biểu đồ lớp mức khái quát.',sol:`<svg class="uml-svg" viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg" font-family="JetBrains Mono, monospace" font-size="12" fill="#e2e1d8"><rect x="20" y="20" width="120" height="36" rx="6" fill="#2e3034" stroke="#e2b714"/><text x="80" y="42" text-anchor="middle">Customer</text><rect x="190" y="20" width="120" height="36" rx="6" fill="#2e3034" stroke="#45484e"/><text x="250" y="42" text-anchor="middle">Order</text><rect x="360" y="20" width="130" height="36" rx="6" fill="#2e3034" stroke="#e2b714"/><text x="425" y="42" text-anchor="middle">MenuItem</text><rect x="190" y="120" width="140" height="40" rx="6" fill="#2e3034" stroke="#7fc29b"/><text x="260" y="144" text-anchor="middle">PaymentMethod</text><path d="M140,38 L190,38 M310,38 L360,38" stroke="#8fa8d9"/><path d="M250,56 L250,120" stroke="#7fc29b" stroke-dasharray="4 3"/></svg>`},
{q:'<b>4)</b> Mở rộng thêm hình thức thanh toán và mã giảm giá thế nào?',sol:'<p>Thêm lớp mới cài đặt <code>PaymentMethod</code> (OCP); tách giảm giá thành <code>interface DiscountPolicy { double apply(double total); }</code> để không sửa lớp <code>Order</code>.</p>'}
]),
ES('<b>Bài 3 (1đ).</b> <code>int shippingFee(double distanceKm, boolean isMember)</code>: distanceKm hợp lệ trong [0, 20]. Nếu distanceKm ≤ 3 thì phí 0 với thành viên, 10 với không; nếu &gt; 3 thì phí 15.',[
{q:'Sinh bộ test theo phân tích giá trị biên.',sol:'<p>Các biên: −0.1 | 0, 0.1 | 2.9, 3, 3.1 | 19.9, 20 | 20.1. Thay đổi từng biến quanh biên kết hợp <code>isMember</code> = true/false.</p>'}
]),
ES('<b>Bài 4 (1.5đ).</b> Cho lớp <code>ShapeCalc</code> có <code>double area(String type, double a, double b)</code> dùng if/else theo <code>type</code> ("RECT", "TRI", "CIRCLE").',[
{q:'<b>1)</b> Nêu vấn đề thiết kế / code smell.',sol:'<p>Vi phạm OCP (thêm hình phải sửa hàm), magic number <code>3.14</code>, tham số <code>b</code> dư thừa với hình tròn, primitive obsession (<code>type</code> là String).</p>'},
{q:'<b>2)</b> Đề xuất cải thiện.',sol:'<p>Tách thành <code>abstract class Shape { abstract double area(); }</code> với các lớp con <code>Rect</code>, <code>Triangle</code>, <code>Circle</code> (Replace Conditional with Polymorphism).</p>'}
])]},
{id:'n2',name:'Đề luyện số 2',qs:[
ES('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Output của chương trình là gì?',sol:'<p><code>P.show(0)</code> — constructor lớp cha chạy trước và gọi phương thức bị override ở lớp con khi field của con chưa khởi tạo (giá trị mặc định <code>0</code>).</p>'}
],C8),
ES('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>2.</b> Output của chương trình là gì?',sol:'<p><code>AF</code> — truy cập ngoài biên mảng ném <code>ArrayIndexOutOfBoundsException</code>, khối <code>catch</code> bắt và in <code>A</code>, sau đó <code>finally</code> luôn chạy in <code>F</code>.</p>'}
],C9),
ES('<b>Bài 1 – Đoạn code 3 (Tự luận).</b>',[
{q:'<b>3.</b> Vì sao <code>t.run()</code> và <code>t.start()</code> in ra tên thread khác nhau?',sol:'<p><code>t.run()</code> chạy đồng bộ trên thread hiện tại (<code>main</code>); <code>t.start()</code> tạo thread mới (<code>Thread-0</code>) rồi mới gọi <code>run()</code>.</p>'}
],C10),
ES('<b>Bài 2 (2.5đ).</b> Hệ thống quản lý bãi đỗ xe thông minh: xe máy, ô tô, xe điện; có vé lượt và vé tháng; một số vị trí có trạm sạc.',[
{q:'<b>1)</b> Xác định các lớp chính, abstract class/interface và cách mở rộng thêm loại xe mới.',sol:'<p><code>Vehicle</code> (abstract) ← <code>Motorbike</code>, <code>Car</code>, <code>ElectricCar</code>; <code>interface Chargeable</code> cho xe điện; <code>interface FeePolicy</code> (Strategy) cho vé lượt/vé tháng.</p>'}
]),
ES('<b>Bài 3 (1đ).</b> <code>double discount(int points)</code>: points hợp lệ trong [0, 1000]. Dưới 100 giảm 0%; từ 100 đến 499 giảm 5%; từ 500 trở lên giảm 10%.',[
{q:'Sinh bộ test theo phân tích giá trị biên.',sol:'<p>Các biên: −1 (không hợp lệ), 0, 99, 100, 499, 500, 1000, 1001 (không hợp lệ).</p>'}
]),
ES('<b>Bài 4 (1.5đ).</b> Lớp <code>NotificationService</code> dùng chuỗi <code>if/else</code> gửi qua "EMAIL", "SMS", "PUSH".',[
{q:'Chỉ ra code smell và cách refactor theo SOLID.',sol:'<p>Vi phạm OCP và SRP. Refactor bằng <code>interface Notifier { void send(String msg); }</code> với <code>EmailNotifier</code>, <code>SmsNotifier</code>, <code>PushNotifier</code> và inject vào <code>NotificationService</code> (DIP).</p>'}
])]},
{id:'n3',name:'Đề luyện số 3',qs:[
ES('<b>Bài 1 – Đoạn code 1 (Tự luận).</b>',[
{q:'<b>1.</b> Output của chương trình là gì?',sol:'<p><code>open -> close</code> — khối <code>try-with-resources</code> tự động gọi <code>close()</code> của <code>AutoCloseable</code> khi thoát khối.</p>'}
],C11),
ES('<b>Bài 1 – Đoạn code 2 (Tự luận).</b>',[
{q:'<b>2.</b> Hai thread cùng thực hiện <code>data[0]++</code> 1000 lần. Giá trị cuối có chắc chắn bằng 2000 không? Vì sao?',sol:'<p><b>Không</b>, vì <code>data[0]++</code> không phải thao tác nguyên tử (gồm đọc–cộng–ghi), dễ xảy ra <b>race condition</b>. Cần dùng <code>synchronized</code> hoặc <code>AtomicInteger</code>.</p>'}
],C7),
ES('<b>Bài 2 (2.5đ).</b> Hệ thống đặt vé xem phim: khách hàng, nhân viên; phim 2D, 3D, IMAX; ghế thường và ghế VIP; thanh toán đa kênh.',[
{q:'Thiết kế các lớp chính, abstract class/interface và cách mở rộng thêm loại ghế mới.',sol:'<p><code>Movie</code> (abstract) ← <code>Movie2D</code>, <code>Movie3D</code>; <code>Seat</code> (abstract) ← <code>StandardSeat</code>, <code>VipSeat</code>; <code>Booking</code> kết nối <code>Customer</code> và <code>Showtime</code>; thêm loại ghế mới chỉ cần kế thừa <code>Seat</code> (OCP).</p>'}
]),
ES('<b>Bài 3 (1đ).</b> <code>boolean canGraduate(int credits, double gpa)</code>: credits ∈ [0, 200], gpa ∈ [0.0, 4.0]; đạt khi credits ≥ 120 và gpa ≥ 2.0.',[
{q:'Sinh bộ test theo phân tích giá trị biên.',sol:'<p>Biên credits: −1, 0, 119, 120, 200, 201. Biên gpa: −0.1, 0.0, 1.99, 2.0, 4.0, 4.1.</p>'}
]),
ES('<b>Bài 4 (1.5đ).</b> Lớp <code>PaymentProcessor</code> xử lý trực tiếp logic tính phí cho từng loại thẻ bằng <code>switch</code>.',[
{q:'Nêu vấn đề thiết kế và đề xuất cải thiện.',sol:'<p>Vi phạm OCP/SRP. Tách thành <code>interface FeeStrategy</code> cho từng loại thẻ để dễ thêm phương thức thanh toán mới mà không sửa <code>PaymentProcessor</code>.</p>'}
])]}
];
/* ---------- State & render ---------- */
const KEY='ltnc-ontap-v1';let S=JSON.parse(localStorage.getItem(KEY)||'{}');const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
let view='theory',cur=null,tab=T.some(t=>t[0]===S._tab)?S._tab:T[0][0];
const L=i=>String.fromCharCode(65+i),menu=h=>$('#menu-content').innerHTML=h,tbr=h=>$('#tb-right').innerHTML=h;
const autoResize=t=>{if(!t)return;t.style.height='auto';t.style.height=t.scrollHeight+'px'};
$('#menu-btn').onclick=e=>{e.stopPropagation();$('#menu-pop').hidden=!$('#menu-pop').hidden};
document.addEventListener('click',e=>{if(!e.target.closest('#menu-pop')&&!e.target.closest('#menu-btn'))$('#menu-pop').hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#menu-pop').hidden=true});
/* Lý thuyết: mỗi mục là một tab */
function theory(){
tbr(`<span class="tb-title">${T.find(t=>t[0]===tab)[1]}</span>`);
menu(T.map(t=>`<button data-t="${t[0]}" class="${t[0]===tab?'on':''}">${t[1]}</button>`).join(''));
menuBind();
const i=T.findIndex(t=>t[0]===tab),t=T[i];
$('#app').innerHTML=`<article class="doc"><h2>${t[1]}</h2>${t[2]}<div class="pn">${i>0?`<button class="btn" data-t="${T[i-1][0]}">‹ ${T[i-1][1]}</button>`:'<span></span>'}${i<T.length-1?`<button class="btn" data-t="${T[i+1][0]}">${T[i+1][1]} ›</button>`:''}</div></article>`;
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;S._tab=tab;save();$('#menu-pop').hidden=true;theory();scrollTo(0,0)})}
function menuBind(){$('#menu-content').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;S._tab=tab;save();$('#menu-pop').hidden=true;theory();scrollTo(0,0)})}
/* Danh sách đề */
function list(){
cur=null;
tbr(`<span class="tb-title">Danh sách đề</span>`);
menu(`<div class="sm">Chọn đề để làm</div>`+EX.map(e=>`<button data-id="${e.id}">${e.name}</button>`).join(''));
$('#app').innerHTML=`<div class="exams">${EX.map(e=>`<div class="ec" data-id="${e.id}"><h3>${e.name}</h3></div>`).join('')}</div>`;
document.querySelectorAll('.ec,#menu-content [data-id]').forEach(c=>c.onclick=()=>{cur=c.dataset.id;$('#menu-pop').hidden=true;exam();scrollTo(0,0)})}
/* Mỗi câu: trái = code (ghim), phải = đề các ý + ô trả lời riêng từng ý */
function row(e,i,lab){const q=e.qs[i];
if(q.t==='mc')return `<section class="q mc" id="q${i}"><div class="Lf"><b class="lb">${lab}</b><p>${q.q}</p></div><div class="R" id="r${i}"></div></section>`;
return `<section class="q es ${q.c?'has-code':'no-code'}" id="q${i}">${q.c?`<div class="Lf"><b class="lb">${lab}</b><p>${q.q}</p>${code(q.c)}</div><div class="R" id="r${i}"></div>`:`<div class="Lf"><b class="lb">${lab}</b><p>${q.q}</p><div id="r${i}"></div></div>`}</section>`}
function right(e,i){const q=e.qs[i],B=S[e.id]=S[e.id]||{},el=$('#r'+i);
if(q.t==='mc'){const st=B[i],ok=st&&st.a===q.a,re=`<button class="ic" data-re="${i}" title="Làm lại câu này">${I.redo}</button>`;
el.innerHTML=`<div class="rh"><span class="mut">Chọn đáp án</span>${re}</div><div class="ch">${q.o.map((o,j)=>`<button class="opt ${st?(j===q.a?'ok':j===st.a?'bad':''):''}" data-j="${j}" ${st?'disabled':''}><b>${L(j)}.</b> ${o}</button>`).join('')}</div>`+(st?`<div class="sol"><h4 class="${ok?'':'no'}">${ok?'Đúng':'Sai'} · Đáp án đúng: ${L(q.a)}</h4><p>${q.ex}</p></div>`:'');
el.querySelector('[data-re]').onclick=()=>{delete B[i];save();right(e,i);stat(e)};
el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{B[i]={a:+b.dataset.j};save();right(e,i);stat(e)});return}
const subs=q.subs||[{q:'',sol:q.sol}];B[i]=B[i]&&typeof B[i]==='object'&&!('a' in B[i])?B[i]:{};
el.innerHTML=subs.map((sb,k)=>{const st=B[i][k]||{};
return `<div class="sub-q" data-k="${k}"><div class="sub-h">${sb.q?`<p>${sb.q}</p>`:'<span class="mut">Bài làm của bạn</span>'}<button class="ic" data-rek="${k}" title="Làm lại ý này">${I.redo}</button></div><textarea placeholder="Viết câu trả lời cho ý này...">${esc(st.a||'')}</textarea><div class="act"><button class="btn" data-eyek="${k}">${I.eye} ${st.s?'Ẩn lời giải':'Xem lời giải'}</button><div class="rate" title="Tự đánh giá mức độ làm đúng"><button data-r="bad" class="${st.r==='bad'?'on':''}">Chưa đạt</button><button data-r="mid" class="${st.r==='mid'?'on':''}">Gần đúng</button><button data-r="ok" class="${st.r==='ok'?'on':''}">Đúng</button></div></div>${st.s?`<div class="sol">${sb.sol}</div>`:''}</div>`}).join('');
el.querySelectorAll('.sub-q').forEach(box=>{const k=+box.dataset.k,t=box.querySelector('textarea');
autoResize(t);
t.oninput=()=>{autoResize(t);B[i][k]=Object.assign(B[i][k]||{},{a:t.value});save();stat(e)};
box.querySelector('[data-rek]').onclick=()=>{delete B[i][k];save();right(e,i);stat(e)};
box.querySelector('[data-eyek]').onclick=()=>{const o=B[i][k]=B[i][k]||{a:''};o.s=!o.s;save();right(e,i);stat(e)};
box.querySelectorAll('.rate button').forEach(rb=>rb.onclick=()=>{const o=B[i][k]=B[i][k]||{a:''};o.r=o.r===rb.dataset.r?'':rb.dataset.r;save();right(e,i);stat(e)})})}
/* Điểm + điều hướng câu hỏi trong menu */
function stat(e){const B=S[e.id]||{};let m=0,ok=0,t=0,esDone=0,esTotal=0;
const nv=e.qs.map((q,i)=>{const s=B[i];let c='',n;if(q.t==='mc'){n=++m;if(s){c=s.a===q.a?'ok':'bad';if(c==='ok')ok++}}else{n='TL'+(++t);const subs=q.subs||[1];esTotal+=subs.length;if(s){const done=subs.filter((_,k)=>s[k]&&(s[k].a||s[k].s)).length;esDone+=done;if(done>0)c='dn'}}return `<a class="${c}" href="#q${i}">${n}</a>`}).join('');
const sc=$('#sc');if(sc)sc.textContent=m?`${ok}/${m}`:`${esDone}/${esTotal} ý`;
menu(`<div class="sm">Điều hướng câu hỏi</div><div class="nv">${nv}</div><div class="sm" style="margin-top:8px">Chuyển đề khác</div>`+EX.map(x=>`<button data-id="${x.id}" class="${x.id===e.id?'on':''}">${x.name}</button>`).join(''));
$('#menu-content').querySelectorAll('.nv a').forEach(a=>a.onclick=()=>{$('#menu-pop').hidden=true});
$('#menu-content').querySelectorAll('[data-id]').forEach(c=>c.onclick=()=>{cur=c.dataset.id;$('#menu-pop').hidden=true;exam();scrollTo(0,0)})}
function exam(){const e=EX.find(x=>x.id===cur),mc=[],es=[];e.qs.forEach((q,i)=>(q.t==='mc'?mc:es).push(i));
tbr(`<span class="tb-title">${e.name}</span><span class="score-pill" id="sc"></span><button class="ic" id="bk" title="Danh sách đề">${I.back}</button><button class="ic" id="rall" title="Làm lại cả bài">${I.redo}</button><button class="ic d" id="del" title="Xóa toàn bộ dữ liệu đã lưu">${I.trash}</button>`);
$('#app').innerHTML=`${mc.length?`<h2 class="ph">Phần I · Trắc nghiệm (${mc.length} câu)</h2>${mc.map((i,k)=>row(e,i,'Câu '+(k+1))).join('')}`:''}
<h2 class="ph">${mc.length?'Phần II · ':''}Tự luận (${es.length} bài)</h2>${es.map((i,k)=>row(e,i,'Bài '+(k+1))).join('')}`;
e.qs.forEach((q,i)=>right(e,i));stat(e);
$('#bk').onclick=list;
$('#rall').onclick=()=>{if(confirm('Làm lại cả bài?')){S[e.id]={};save();exam()}};
$('#del').onclick=()=>{if(confirm('Xóa toàn bộ dữ liệu đã lưu của tất cả đề?')){S={};save();exam()}}}
function go(v){view=v;$('#menu-pop').hidden=true;document.querySelectorAll('.modes button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));v==='theory'?theory():list();scrollTo(0,0)}
document.querySelectorAll('.modes button').forEach(b=>b.onclick=()=>go(b.dataset.v));go('exam');
