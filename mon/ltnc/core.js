const $=s=>document.querySelector(s),esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const KEY='ltnc-ontap-v1';let S=JSON.parse(localStorage.getItem(KEY)||'{}');const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const I={menu:'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',book:'<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',exam:'<svg viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/></svg>',pen:'<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',palette:'<svg viewBox="0 0 24 24"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>',redo:'<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',trash:'<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',eye:'<svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',help:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2.1-2.4 3.5"/><path d="M12 17h.01"/></svg>'};
$('#x').innerHTML=I.x;
$('#menu-btn').innerHTML=I.menu;
const _vBtn=document.querySelector('[data-v="video"]');if(_vBtn)_vBtn.innerHTML=I.book;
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
