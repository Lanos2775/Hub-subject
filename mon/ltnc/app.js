const $=s=>document.querySelector(s),esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const KEY='ltnc-ontap-v1';let S=JSON.parse(localStorage.getItem(KEY)||'{}');const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const I={menu:'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',book:'<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',exam:'<svg viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/></svg>',pen:'<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',palette:'<svg viewBox="0 0 24 24"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>',redo:'<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',trash:'<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',eye:'<svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>'};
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
const code=(c,cid)=>{
  const id=cid||('c'+Math.abs(c.split('').reduce((a,b)=>((a<<5)-a)+b.charCodeAt(0)|0,0)));
  const notes=(S._notes&&S._notes[id])||{};
  const lines=hl(c).split('\n').map((ln,idx)=>`<span class="code-line" data-ln="${idx}">${ln}${notes[idx]?`<span class="code-note" data-ln="${idx}">${esc(notes[idx])}</span>`:''}</span>`).join('');
  return `<div class="code-wrap" data-cid="${id}"><div class="code-tools"><button class="code-btn" data-note title="Bật/tắt chế độ ghi chú viết tay">${I.pen}</button><button class="code-btn" data-drac title="Bật/tắt tô màu cú pháp (Dracula)">${I.palette}</button></div><pre>${lines}</pre></div>`;
};
document.addEventListener('click',e=>{
  const dr=e.target.closest('[data-drac]');if(dr){dr.closest('.code-wrap').classList.toggle('drac');return}
  const nt=e.target.closest('[data-note]');if(nt){nt.closest('.code-wrap').classList.toggle('note-on');return}
  const cn=e.target.closest('.code-note');
  if(cn&&cn.closest('.code-wrap.note-on')){
    e.stopPropagation();
    const w=cn.closest('.code-wrap'),cid=w.dataset.cid,ln=cn.dataset.ln,curTxt=cn.textContent;
    const inp=document.createElement('input');inp.className='note-inp';inp.value=curTxt;inp.placeholder='Ghi chú...';
    cn.replaceWith(inp);
    setTimeout(()=>{inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length)},0);
    const done=()=>{const v=inp.value.trim();S._notes=S._notes||{};S._notes[cid]=S._notes[cid]||{};if(v){S._notes[cid][ln]=v;const sp=document.createElement('span');sp.className='code-note';sp.dataset.ln=ln;sp.textContent=v;inp.replaceWith(sp)}else{delete S._notes[cid][ln];inp.remove()}save()};
    inp.onblur=done;inp.onkeydown=ev=>{if(ev.key==='Enter')inp.blur();if(ev.key==='Escape'){inp.value=curTxt;inp.blur()}};
    return;
  }
  const cl=e.target.closest('.code-line');
  if(cl&&cl.closest('.code-wrap.note-on')&&!cl.querySelector('.note-inp')){
    const ex=cl.querySelector('.code-note');if(ex){ex.click();return}
    const w=cl.closest('.code-wrap'),cid=w.dataset.cid,ln=cl.dataset.ln;
    const inp=document.createElement('input');inp.className='note-inp';inp.placeholder='Viết ghi chú...';
    cl.appendChild(inp);
    setTimeout(()=>inp.focus(),0);
    const done=()=>{const v=inp.value.trim();S._notes=S._notes||{};S._notes[cid]=S._notes[cid]||{};if(v){S._notes[cid][ln]=v;const sp=document.createElement('span');sp.className='code-note';sp.dataset.ln=ln;sp.textContent=v;inp.replaceWith(sp)}else{inp.remove()}save()};
    inp.onblur=done;inp.onkeydown=ev=>{if(ev.key==='Enter')inp.blur();if(ev.key==='Escape'){inp.value='';inp.blur()}};
    return;
  }
  const k=e.target.closest('.kw');if(k){const s=SYN[k.dataset.k];$('#pc').innerHTML=`<h3>${s[0]}</h3><p>${s[1]}</p>${s[2]?'<pre>'+hl(s[2])+'</pre>':''}`;$('#pop').hidden=false}else if(e.target.id==='pop'||e.target.closest('#x'))$('#pop').hidden=true
});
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
{q:'<b>3)</b> Vẽ biểu đồ lớp mức khái quát.',umlSol:{nodes:[{id:1,label:'«abstract» User',x:40,y:20},{id:2,label:'Reader',x:10,y:160},{id:3,label:'Librarian',x:165,y:160},{id:4,label:'BorrowRecord',x:140,y:320},{id:5,label:'Library',x:380,y:320},{id:6,label:'«abstract» Resource',x:380,y:20},{id:7,label:'EBook',x:300,y:160},{id:8,label:'Video',x:450,y:160},{id:9,label:'PdfDocument',x:600,y:160},{id:10,label:'«interface» Downloadable',x:610,y:20},{id:11,label:'«interface» Limited',x:610,y:300}],edges:[{from:2,to:1,type:'inh'},{from:3,to:1,type:'inh'},{from:7,to:6,type:'inh'},{from:8,to:6,type:'inh'},{from:9,to:6,type:'inh'},{from:2,to:4,type:'assoc',m1:'1',m2:'*'},{from:4,to:6,type:'assoc',m1:'*',m2:'1'},{from:5,to:4,type:'comp'},{from:5,to:6,type:'comp'},{from:7,to:10,type:'imp'},{from:9,to:10,type:'imp'},{from:8,to:11,type:'imp'}]},sol:''},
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
...(typeof EXTRA_EX!=="undefined"?EXTRA_EX:[])];
/* ---------- State & render ---------- */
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
el.innerHTML=subs.map((sb,k)=>{const st=B[i][k]||{},isUml=!!(sb.umlSol||/biểu đồ lớp/i.test(sb.q));
return `<div class="sub-q" data-k="${k}"><div class="sub-h">${sb.q?`<p>${sb.q}</p>`:'<span class="mut">Bài làm của bạn</span>'}<button class="ic" data-rek="${k}" title="Làm lại ý này">${I.redo}</button></div>${isUml?`<div class="uml-board" data-uml="${k}"></div>`:`<textarea placeholder="Viết câu trả lời cho ý này...">${esc(st.a||'')}</textarea>`}<div class="act"><button class="btn" data-eyek="${k}">${I.eye} ${st.s?'Ẩn lời giải':'Xem lời giải'}</button><div class="rate" title="Tự đánh giá mức độ làm đúng"><button data-r="bad" class="${st.r==='bad'?'on':''}">Chưa đạt</button><button data-r="mid" class="${st.r==='mid'?'on':''}">Gần đúng</button><button data-r="ok" class="${st.r==='ok'?'on':''}">Đúng</button></div></div>${st.s?`<div class="sol">${sb.umlSol?'<div class="uml-board ro" data-uml-sol="'+k+'"></div>':sb.sol}</div>`:''}</div>`}).join('');
el.querySelectorAll('.sub-q').forEach(box=>{const k=+box.dataset.k,t=box.querySelector('textarea'),ub=box.querySelector('[data-uml]'),us=box.querySelector('[data-uml-sol]');
if(t){autoResize(t);t.oninput=()=>{autoResize(t);B[i][k]=Object.assign(B[i][k]||{},{a:t.value});save();stat(e)}}
if(ub)initUmlBoard(ub,B[i],k,subs[k].umlSol,()=>{save();stat(e);if(subs[k].umlSol)right(e,i)});
if(us)renderUmlBoard(us,subs[k].umlSol,true);
box.querySelector('[data-rek]').onclick=()=>{delete B[i][k];save();right(e,i);stat(e)};
box.querySelector('[data-eyek]').onclick=()=>{const o=B[i][k]=B[i][k]||{a:''};o.s=!o.s;save();right(e,i);stat(e)};
box.querySelectorAll('.rate button').forEach(rb=>rb.onclick=()=>{const o=B[i][k]=B[i][k]||{a:''};o.r=o.r===rb.dataset.r?'':rb.dataset.r;save();right(e,i);stat(e)})})}
function gradeUml(diag,sol){
  const norm=s=>s.trim().toLowerCase();
  const sNodes=new Set(sol.nodes.map(n=>norm(n.label)));
  const uNodes=new Set(diag.nodes.map(n=>norm(n.label)));
  let mn=0;sNodes.forEach(x=>{if(uNodes.has(x))mn++});
  const lbl=(arr,id)=>{const n=arr.find(x=>x.id===id);return n?norm(n.label):''};
  const sEdges=new Set(sol.edges.map(e=>`${lbl(sol.nodes,e.from)}>${lbl(sol.nodes,e.to)}:${e.type}`));
  const uEdges=new Set(diag.edges.map(e=>`${lbl(diag.nodes,e.from)}>${lbl(diag.nodes,e.to)}:${e.type}`));
  let me=0;sEdges.forEach(x=>{if(uEdges.has(x))me++});
  const tot=sNodes.size+sEdges.size;
  return tot?Math.round(((mn+me)/tot)*100):100;
}
function nodeHtml(label){
  const m=label.match(/^(«abstract»|«interface»)\s+(.+)$/);
  if(m)return `<span class="uml-tag">${esc(m[1])}</span><span class="uml-name">${esc(m[2])}</span>`;
  return `<span class="uml-name">${esc(label)}</span>`;
}
function nodeCls(label){
  if(label.startsWith('«abstract»'))return ' abs';
  if(label.startsWith('«interface»'))return ' int';
  return '';
}
function nodeBox(n){
  const isSpec=n.label.startsWith('«');
  const txt=isSpec?n.label.replace(/^«[^»]+»\s*/,''):n.label;
  return {w:Math.max(112,txt.length*8+34),h:isSpec?50:36};
}
function orthoPath(a,b,nodes,idx,edges){
  const ba=nodeBox(a),bb=nodeBox(b),ax=a.x+ba.w/2,ay=a.y+ba.h/2,bx=b.x+bb.w/2,by=b.y+bb.h/2,dx=bx-ax,dy=by-ay;
  const side=(from,to)=>Math.abs(to.y-from.y)>=Math.abs(to.x-from.x)?(to.y>=from.y?'b':'t'):(to.x>=from.x?'r':'l');
  const slot=(nid,s)=>{
    const list=edges.map((e,i)=>({e,i})).filter(x=>(x.e.from===nid&&side(nodes.find(n=>n.id===x.e.from),nodes.find(n=>n.id===x.e.to))===s)||(x.e.to===nid&&side(nodes.find(n=>n.id===x.e.to),nodes.find(n=>n.id===x.e.from))===s));
    const pos=Math.max(0,list.findIndex(x=>x.i===idx));
    return (pos+1)/(list.length+1);
  };
  if(Math.abs(dy)>=Math.abs(dx)){
    const sA=dy>=0?'b':'t',sB=dy>=0?'t':'b';
    const x1=a.x+ba.w*slot(a.id,sA),x2=b.x+bb.w*slot(b.id,sB);
    const sy=dy>=0?a.y+ba.h:a.y,ey=dy>=0?b.y:b.y+bb.h;
    let my=(sy+ey)/2;
    if(nodes.some(n=>{const bn=nodeBox(n);return n.id!==a.id&&n.id!==b.id&&my>n.y-6&&my<n.y+bn.h+6&&((x1>=n.x&&x1<=n.x+bn.w)||(x2>=n.x&&x2<=n.x+bn.w))}))my+=28;
    return {d:`M${x1},${sy} L${x1},${my} L${x2},${my} L${x2},${ey}`,p1:[x1+10,sy+(dy>=0?22:-12)],p2:[x2+10,ey+(dy>=0?-14:22)]};
  }
  const sA=dx>=0?'r':'l',sB=dx>=0?'l':'r';
  const y1=a.y+ba.h*slot(a.id,sA),y2=b.y+bb.h*slot(b.id,sB);
  const sx=dx>=0?a.x+ba.w:a.x,ex=dx>=0?b.x:b.x+bb.w;
  let mx=(sx+ex)/2;
  if(nodes.some(n=>{const bn=nodeBox(n);return n.id!==a.id&&n.id!==b.id&&mx>n.x-6&&mx<n.x+bn.w+6&&((y1>=n.y&&y1<=n.y+bn.h)||(y2>=n.y&&y2<=n.y+bn.h))}))mx+=32;
  return {d:`M${sx},${y1} L${mx},${y1} L${mx},${y2} L${ex},${y2}`,p1:[sx+(dx>=0?14:-24),y1-10],p2:[ex+(dx>=0?-24:14),y2-10]};
}
function renderUmlBoard(el,diag,ro){
  el.innerHTML=`<div class="uml-canvas"><svg class="uml-lines"><defs><marker id="m-inh" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="7" markerHeight="7" orient="auto"><path d="M1,1 L11,6 L1,11 Z" fill="#1e2023" stroke="#e2b714" stroke-width="1.5"/></marker><marker id="m-imp" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="7" markerHeight="7" orient="auto"><path d="M1,1 L11,6 L1,11 Z" fill="#1e2023" stroke="#7fc29b" stroke-width="1.5"/></marker><marker id="m-comp" viewBox="0 0 14 10" refX="1" refY="5" markerWidth="8" markerHeight="7" orient="auto"><path d="M1,5 L7,1 L13,5 L7,9 Z" fill="#e2b714"/></marker><marker id="m-assoc" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="7" markerHeight="7" orient="auto"><path d="M2,2 L10,6 L2,10" fill="none" stroke="#8fa8d9" stroke-width="1.8"/></marker></defs></svg></div>`;
  const cv=el.querySelector('.uml-canvas'),svg=el.querySelector('.uml-lines');
  const drawRo=()=>{
    cv.querySelectorAll('.uml-node').forEach(n=>n.remove());
    svg.querySelectorAll('path,text').forEach(x=>x.remove());
    diag.edges.forEach((eg,idx)=>{
      const a=diag.nodes.find(n=>n.id===eg.from),b=diag.nodes.find(n=>n.id===eg.to);if(!a||!b)return;
      const {d:dStr,p1,p2}=orthoPath(a,b,diag.nodes,idx,diag.edges);
      const p=document.createElementNS('http://www.w3.org/2000/svg','path');
      p.dataset.idx=idx;p.setAttribute('d',dStr);p.setAttribute('fill','none');
      p.setAttribute('stroke',eg.type==='imp'?'#7fc29b':eg.type==='assoc'?'#8fa8d9':'#e2b714');p.setAttribute('stroke-width','2');
      if(eg.type==='imp'){p.setAttribute('stroke-dasharray','6 4');p.setAttribute('marker-end','url(#m-imp)')}
      if(eg.type==='inh')p.setAttribute('marker-end','url(#m-inh)');
      if(eg.type==='comp')p.setAttribute('marker-start','url(#m-comp)');
      if(eg.type==='assoc')p.setAttribute('marker-end','url(#m-assoc)');
      svg.appendChild(p);
      if(eg.m1){const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('class','uml-mult');t.dataset.idx=idx;t.dataset.end='p1';t.setAttribute('x',p1[0]);t.setAttribute('y',p1[1]);t.textContent=eg.m1;svg.appendChild(t)}
      if(eg.m2){const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('class','uml-mult');t.dataset.idx=idx;t.dataset.end='p2';t.setAttribute('x',p2[0]);t.setAttribute('y',p2[1]);t.textContent=eg.m2;svg.appendChild(t)}
    });
    diag.nodes.forEach(n=>{
      const nd=document.createElement('div');nd.className='uml-node'+nodeCls(n.label);nd.style.left=n.x+'px';nd.style.top=n.y+'px';nd.innerHTML=nodeHtml(n.label);
      nd.onpointerdown=ev=>{
        ev.stopPropagation();const sx=ev.clientX-n.x,sy=ev.clientY-n.y;
        const onMove=mv=>{n.x=mv.clientX-sx;n.y=mv.clientY-sy;nd.style.left=n.x+'px';nd.style.top=n.y+'px';drawRo()};
        const onUp=()=>{window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerup',onUp)};
        window.addEventListener('pointermove',onMove);window.addEventListener('pointerup',onUp);
      };
      cv.appendChild(nd);
    });
  };
  cv.onpointerdown=ev=>{
    if(ev.target!==cv&&ev.target!==svg)return;
    let lx=ev.clientX,ly=ev.clientY;
    const onMove=mv=>{const dx=mv.clientX-lx,dy=mv.clientY-ly;lx=mv.clientX;ly=mv.clientY;diag.nodes.forEach(n=>{n.x+=dx;n.y+=dy});drawRo()};
    const onUp=()=>{window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerup',onUp)};
    window.addEventListener('pointermove',onMove);window.addEventListener('pointerup',onUp);
  };
  drawRo();
}
function initUmlBoard(el,Bi,k,sol,onSave){
  const st=Bi[k]=Bi[k]||{};
  if(!st.diag)st.diag={nodes:[{id:1,label:'ClassA',x:40,y:40},{id:2,label:'ClassB',x:240,y:40}],edges:[]};
  const d=st.diag;let selA=null,selB=null,selEdge=null,nid=d.nodes.reduce((m,n)=>Math.max(m,n.id),0)+1;
  el.innerHTML=`<div class="uml-tb"><button data-act="add">+ Class</button><button data-act="add-abs">+ &lt;&lt;abstract&gt;&gt;</button><button data-act="add-int">+ &lt;&lt;interface&gt;&gt;</button><button data-rel="inh">extends ▲</button><button data-rel="imp">implements ◁</button><button data-rel="comp">composition ◆</button><button data-rel="assoc">association →</button><button data-act="del-e">Delete edge</button><button data-act="clr">Clear</button>${sol?`<button data-act="grade">Grade</button><span class="uml-score">${st.score!==undefined?`Score: ${st.score}%`:''}</span>`:''}</div><div class="uml-canvas"><svg class="uml-lines"><defs><marker id="m-inh" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="7" markerHeight="7" orient="auto"><path d="M1,1 L11,6 L1,11 Z" fill="#1e2023" stroke="#e2b714" stroke-width="1.5"/></marker><marker id="m-imp" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="7" markerHeight="7" orient="auto"><path d="M1,1 L11,6 L1,11 Z" fill="#1e2023" stroke="#7fc29b" stroke-width="1.5"/></marker><marker id="m-comp" viewBox="0 0 14 10" refX="1" refY="5" markerWidth="8" markerHeight="7" orient="auto"><path d="M1,5 L7,1 L13,5 L7,9 Z" fill="#e2b714"/></marker><marker id="m-assoc" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="7" markerHeight="7" orient="auto"><path d="M2,2 L10,6 L2,10" fill="none" stroke="#8fa8d9" stroke-width="1.8"/></marker></defs></svg></div>`;
  const cv=el.querySelector('.uml-canvas'),svg=el.querySelector('.uml-lines');
  const syncSel=()=>{
    cv.querySelectorAll('.uml-node').forEach(nd=>{const id=+nd.dataset.id;nd.classList.toggle('sel',selA===id||selB===id)});
    svg.querySelectorAll('path.vis').forEach(ln=>ln.classList.toggle('sel',selEdge===+ln.dataset.idx));
    cv.querySelectorAll('.uml-mpop').forEach(p=>p.remove());
    if(selEdge!==null&&d.edges[selEdge]){
      const eg=d.edges[selEdge],a=d.nodes.find(n=>n.id===eg.from),b=d.nodes.find(n=>n.id===eg.to);
      if(a&&b){
        const ba=nodeBox(a),bb=nodeBox(b),mx=(a.x+ba.w/2+b.x+bb.w/2)/2,my=(a.y+ba.h/2+b.y+bb.h/2)/2;
        const pop=document.createElement('div');pop.className='uml-mpop';pop.style.left=Math.max(8,mx-70)+'px';pop.style.top=Math.max(8,my-16)+'px';
        const opts=['','1','*','0..1','0..*','1..*'].map(v=>`<option value="${v}">${v||'—'}</option>`).join('');
        pop.innerHTML=`<span>Đầu:</span><select data-side="m1">${opts}</select><span>Cuối:</span><select data-side="m2">${opts}</select>`;
        pop.querySelector('[data-side="m1"]').value=eg.m1||'';pop.querySelector('[data-side="m2"]').value=eg.m2||'';
        pop.onpointerdown=ev=>ev.stopPropagation();
        pop.querySelectorAll('select').forEach(s=>s.onchange=()=>{eg[s.dataset.side]=s.value;save();draw()});
        cv.appendChild(pop);
      }
    }
  };
  const draw=()=>{
    cv.querySelectorAll('.uml-node').forEach(n=>n.remove());
    svg.querySelectorAll('path.vis,path.hit,text.uml-mult').forEach(l=>l.remove());
    d.edges.forEach((eg,idx)=>{
      const a=d.nodes.find(n=>n.id===eg.from),b=d.nodes.find(n=>n.id===eg.to);if(!a||!b)return;
      const {d:dStr,p1,p2}=orthoPath(a,b,d.nodes,idx,d.edges);
      const ln=document.createElementNS('http://www.w3.org/2000/svg','path');
      ln.setAttribute('class','vis');ln.dataset.idx=idx;ln.setAttribute('d',dStr);ln.setAttribute('fill','none');
      ln.setAttribute('stroke',eg.type==='imp'?'#7fc29b':eg.type==='assoc'?'#8fa8d9':'#e2b714');
      ln.setAttribute('stroke-width','2.2');
      if(selEdge===idx)ln.classList.add('sel');
      if(eg.type==='imp'){ln.setAttribute('stroke-dasharray','6 4');ln.setAttribute('marker-end','url(#m-imp)')}
      if(eg.type==='inh')ln.setAttribute('marker-end','url(#m-inh)');
      if(eg.type==='comp')ln.setAttribute('marker-start','url(#m-comp)');
      if(eg.type==='assoc')ln.setAttribute('marker-end','url(#m-assoc)');
      const hit=document.createElementNS('http://www.w3.org/2000/svg','path');
      hit.setAttribute('class','hit');hit.dataset.idx=idx;hit.setAttribute('d',dStr);hit.setAttribute('fill','none');
      hit.setAttribute('stroke','transparent');hit.setAttribute('stroke-width','14');
      hit.onclick=ev=>{ev.stopPropagation();selEdge=selEdge===idx?null:idx;selA=selB=null;syncSel()};
      svg.appendChild(ln);svg.appendChild(hit);
      if(eg.m1){const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('class','uml-mult');t.dataset.idx=idx;t.dataset.end='p1';t.setAttribute('x',p1[0]);t.setAttribute('y',p1[1]);t.textContent=eg.m1;svg.appendChild(t)}
      if(eg.m2){const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('class','uml-mult');t.dataset.idx=idx;t.dataset.end='p2';t.setAttribute('x',p2[0]);t.setAttribute('y',p2[1]);t.textContent=eg.m2;svg.appendChild(t)}
    });
    d.nodes.forEach(n=>{
      const nd=document.createElement('div');nd.className='uml-node'+nodeCls(n.label)+((selA===n.id||selB===n.id)?' sel':'');
      nd.dataset.id=n.id;nd.style.left=n.x+'px';nd.style.top=n.y+'px';
      nd.innerHTML=`${nodeHtml(n.label)}<button class="nx" title="Xóa thẻ">×</button>`;
      nd.querySelector('.nx').onclick=ev=>{ev.stopPropagation();d.nodes=d.nodes.filter(x=>x.id!==n.id);d.edges=d.edges.filter(x=>x.from!==n.id&&x.to!==n.id);if(selA===n.id)selA=null;if(selB===n.id)selB=null;save();draw()};
      nd.ondblclick=ev=>{
        ev.stopPropagation();const inp=document.createElement('input');
        inp.className='uml-edit';inp.value=n.label;nd.innerHTML='';nd.appendChild(inp);
        setTimeout(()=>{inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length)},0);
        const ok=()=>{const v=inp.value.trim();if(v)n.label=v;save();draw()};
        inp.onblur=ok;inp.onkeydown=e2=>{if(e2.key==='Enter')inp.blur();if(e2.key==='Escape'){inp.value=n.label;inp.blur()}};
      };
      nd.onpointerdown=ev=>{
        if(ev.target.classList.contains('nx')||ev.target.classList.contains('uml-edit'))return;
        if(document.activeElement&&document.activeElement.classList.contains('uml-edit'))document.activeElement.blur();
        ev.stopPropagation();
        let moved=false;const sx=ev.clientX-n.x,sy=ev.clientY-n.y;
        const onMove=mv=>{
          if(Math.abs(mv.clientX-sx-n.x)>3||Math.abs(mv.clientY-sy-n.y)>3)moved=true;
          if(!moved)return;
          n.x=mv.clientX-sx;n.y=mv.clientY-sy;nd.style.left=n.x+'px';nd.style.top=n.y+'px';
          svg.querySelectorAll('path.vis,path.hit').forEach(ln=>{const eg=d.edges[+ln.dataset.idx];if(!eg)return;const a=d.nodes.find(x=>x.id===eg.from),b=d.nodes.find(x=>x.id===eg.to);if(a&&b)ln.setAttribute('d',orthoPath(a,b,d.nodes,+ln.dataset.idx,d.edges).d)});
          svg.querySelectorAll('text.uml-mult').forEach(t=>{const eg=d.edges[+t.dataset.idx];if(!eg)return;const a=d.nodes.find(x=>x.id===eg.from),b=d.nodes.find(x=>x.id===eg.to);if(a&&b){const pt=orthoPath(a,b,d.nodes,+t.dataset.idx,d.edges)[t.dataset.end];t.setAttribute('x',pt[0]);t.setAttribute('y',pt[1])}})
        };
        const onUp=()=>{
          window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerup',onUp);
          if(moved){save();return}
          selEdge=null;
          if(!selA)selA=n.id;
          else if(selA===n.id)selA=null;
          else if(!selB)selB=n.id;
          else{selA=n.id;selB=null}
          syncSel();
        };
        window.addEventListener('pointermove',onMove);window.addEventListener('pointerup',onUp);
      };
      cv.appendChild(nd);
    });
  };
  cv.onpointerdown=ev=>{
    if(document.activeElement&&document.activeElement.classList.contains('uml-edit'))document.activeElement.blur();
    if(ev.target!==cv&&ev.target!==svg)return;
    let moved=false,lx=ev.clientX,ly=ev.clientY;
    const onMove=mv=>{
      const dx=mv.clientX-lx,dy=mv.clientY-ly;
      if(Math.abs(dx)>2||Math.abs(dy)>2)moved=true;
      lx=mv.clientX;ly=mv.clientY;d.nodes.forEach(n=>{n.x+=dx;n.y+=dy});draw();
    };
    const onUp=()=>{
      window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerup',onUp);
      if(moved)save();
      else{selA=selB=selEdge=null;syncSel()}
    };
    window.addEventListener('pointermove',onMove);window.addEventListener('pointerup',onUp);
  };
  el.querySelectorAll('[data-rel]').forEach(b=>b.onclick=()=>{
    const tp=b.dataset.rel;
    if(selEdge!==null&&d.edges[selEdge]){d.edges[selEdge].type=tp;save();draw();return}
    if(selA&&selB){
      const ex=d.edges.find(x=>x.from===selA&&x.to===selB);
      if(ex)ex.type=tp;else d.edges.push({from:selA,to:selB,type:tp});
      selA=selB=null;save();draw();
    }
  });
  el.querySelector('[data-act="del-e"]').onclick=()=>{if(selEdge!==null){d.edges.splice(selEdge,1);selEdge=null;save();draw()}};
  el.querySelector('[data-act="add"]').onclick=()=>{d.nodes.push({id:nid++,label:'NewClass',x:30+((d.nodes.length*28)%320),y:30+((d.nodes.length*24)%220)});save();draw()};
  el.querySelector('[data-act="add-abs"]').onclick=()=>{d.nodes.push({id:nid++,label:'«abstract» Name',x:30+((d.nodes.length*28)%320),y:30+((d.nodes.length*24)%220)});save();draw()};
  el.querySelector('[data-act="add-int"]').onclick=()=>{d.nodes.push({id:nid++,label:'«interface» Name',x:30+((d.nodes.length*28)%320),y:30+((d.nodes.length*24)%220)});save();draw()};
  el.querySelector('[data-act="clr"]').onclick=()=>{d.nodes=[];d.edges=[];selA=selB=selEdge=null;save();draw()};
  const gb=el.querySelector('[data-act="grade"]');
  if(gb)gb.onclick=()=>{st.score=gradeUml(d,sol);onSave()};
  draw();
}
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
$('#del').onclick=()=>{if(confirm('Xóa toàn bộ dữ liệu bài làm đã lưu của tất cả đề?')){const keep=S._notes;const clearNotes=confirm('Bạn có muốn xóa cả các ghi chú viết tay trên code không?\n(OK = Xóa cả ghi chú | Cancel = Giữ lại ghi chú)');S=clearNotes?{}:{_notes:keep};save();exam()}}}
function go(v){view=v;$('#menu-pop').hidden=true;document.querySelectorAll('.modes button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));v==='theory'?theory():list();scrollTo(0,0)}
document.querySelectorAll('.modes button').forEach(b=>b.onclick=()=>go(b.dataset.v));go('exam');
