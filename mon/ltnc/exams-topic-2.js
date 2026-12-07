/* ===== ĐỀ CHỦ ĐỀ 4–7: Ngoại lệ · Upcasting/Downcasting · Luồng vào ra · Generics ===== */

/* ---------- 4. NGOẠI LỆ ---------- */
const TPC4A=`static void p(Exception e) { System.out.println(e.getClass().getSimpleName()); }
// main:
try { Integer.parseInt("12a"); }          catch (Exception e) { p(e); }
try { int[] a = new int[3]; a[3] = 1; }   catch (Exception e) { p(e); }
try { Object o = "s"; Integer i = (Integer) o; } catch (Exception e) { p(e); }
try { System.out.println(10 / 0); }       catch (Exception e) { p(e); }
System.out.println(10.0 / 0);
try { String s = null; s.length(); }      catch (Exception e) { p(e); }`;
TOPIC('tp-exception','[Chủ đề] Xử lý ngoại lệ','10 câu về phân cấp ngoại lệ, checked/unchecked, try-catch-finally, chuỗi nguyên nhân, try-with-resources và quy tắc override với throws.',[
QT('Ngoại lệ nào sau đây là <b>checked exception</b>?',
 '<code>IOException</code>',
 ['<code>NullPointerException</code>','<code>ArithmeticException</code>','<code>StackOverflowError</code>'],
 ['Sai: <code>NullPointerException</code> kế thừa <code>RuntimeException</code> nên là unchecked.','Sai: <code>ArithmeticException</code> cũng là con của <code>RuntimeException</code> → unchecked.','Sai: <code>StackOverflowError</code> thuộc nhánh <code>Error</code>, cũng không bị compiler ép xử lý.'],
 'Checked: kế thừa <code>Exception</code> nhưng không phải <code>RuntimeException</code> (như <code>IOException</code>); compiler bắt buộc catch hoặc khai báo throws. <code>RuntimeException</code> và <code>Error</code> là unchecked.'),
...WITHCODE('Đoạn code A · Các loại ngoại lệ thường gặp (Câu 2–4)',TPC4A,[
QT('Output của đoạn code A là gì (mỗi dòng một kết quả)?',
 'NumberFormatException<br>ArrayIndexOutOfBoundsException<br>ClassCastException<br>ArithmeticException<br>Infinity<br>NullPointerException',
 ['IllegalArgumentException<br>ArrayIndexOutOfBoundsException<br>ClassCastException<br>ArithmeticException<br>Infinity<br>NullPointerException','NumberFormatException<br>ArrayIndexOutOfBoundsException<br>ClassCastException<br>ArithmeticException<br>ArithmeticException<br>NullPointerException','NumberFormatException<br>IndexOutOfBoundsException<br>ClassCastException<br>ArithmeticException<br>Infinity<br>NullPointerException'],
 ['Sai dòng 1: <code>getSimpleName()</code> trả tên lớp thật là <code>NumberFormatException</code>; <code>IllegalArgumentException</code> chỉ là lớp cha của nó.','Sai dòng 5: <code>10.0 / 0</code> là phép chia số thực, cho <code>Infinity</code>, không ném ngoại lệ.','Sai dòng 2: lớp thật được ném là <code>ArrayIndexOutOfBoundsException</code>, không phải lớp cha <code>IndexOutOfBoundsException</code>.'],
 'Dòng 1: chuỗi “12a” không phải số → <code>NumberFormatException</code>. Dòng 2: chỉ số 3 vượt mảng 3 phần tử → <code>ArrayIndexOutOfBoundsException</code>. Dòng 3: ép String sang Integer → <code>ClassCastException</code>. Dòng 4: chia nguyên cho 0 → <code>ArithmeticException</code>. Dòng 5: chia số thực → <code>Infinity</code>. Dòng 6: gọi phương thức trên null → <code>NullPointerException</code>. Đã chạy kiểm chứng.'),
QT('Vì sao <code>10.0 / 0</code> không ném ngoại lệ mà in <code>Infinity</code>, trong khi <code>10 / 0</code> ném <code>ArithmeticException</code>?',
 'Số thực theo chuẩn IEEE 754 có giá trị đặc biệt',
 ['Vì <code>10.0 / 0</code> được compiler tính sẵn lúc biên dịch nên không còn chia lúc chạy','Vì Java tự đổi 0 thành một số rất nhỏ khi phép chia có toán hạng thực','Vì <code>ArithmeticException</code> chỉ được ném khi chia cho số âm'],
 ['Sai: không phải do tính trước; kể cả với biến thì kết quả vẫn là Infinity.','Sai: Java không đổi 0 thành số nhỏ; kết quả theo quy tắc IEEE 754 là vô cực.','Sai: <code>10 / 0</code> ném ngoại lệ vì chia cho 0, không liên quan dấu.'],
 'Số thực (float/double) có Infinity và NaN nên chia cho 0 vẫn có kết quả. Số nguyên không có biểu diễn cho vô cực → <code>ArithmeticException</code>.'),
QT('<code>NumberFormatException</code> là lớp con của <code>IllegalArgumentException</code>. Hệ quả nào đúng cho dòng 1 của đoạn code A?',
 'Có thể viết <code>catch (IllegalArgumentException e)</code> và vẫn bắt được <code>NumberFormatException</code>',
 ['<code>catch (IllegalArgumentException e)</code> không bắt được vì phải khớp đúng tên lớp bị ném','Chỉ bắt được nếu viết thêm <code>throws IllegalArgumentException</code> ở chữ ký phương thức','Bắt được nhưng <code>e.getClass().getSimpleName()</code> luôn trả “IllegalArgumentException”'],
 ['Sai: catch khớp theo quan hệ kế thừa; lớp con luôn bị bắt bởi catch lớp cha.','Sai: <code>throws</code> không ảnh hưởng việc catch bắt được hay không.','Sai: <code>getClass()</code> trả lớp thật của đối tượng (NumberFormatException).']
 ,'Catch hoạt động theo kế thừa (is-a). Vì vậy khi có nhiều catch, đặt lớp con trước, lớp cha sau.')]),
QT('<code>static int f() { try { print("t "); throw new RuntimeException(); } catch (RuntimeException e) { print("c "); return 1; } finally { print("f "); } }</code> và <code>System.out.println(f());</code>. Output là gì?',
 't c f 1',
 ['t c 1 f','t f c 1','c f 1'],
 ['Sai: <code>finally</code> chạy trước khi phương thức thoát, tức là trước khi giá trị 1 được in ra.','Sai: <code>catch</code> chạy trước <code>finally</code>.','Sai: dòng “t ” trong try vẫn được in trước khi ném ngoại lệ.'],
 'Thứ tự: try in “t ” và ném; catch in “c ” và chuẩn bị return 1; finally in “f ”; sau đó giá trị 1 được trả về và <code>println</code> in 1. Đã chạy: “t c f 1”.'),
QT('<code>try { try { throw new IllegalStateException("in"); } finally { print("f1 "); } } catch (Exception e) { print("c:" + e.getMessage() + " "); } finally { print("f2"); }</code> in ra gì?',
 'f1 c:in f2',
 ['c:in f1 f2','f1 f2 c:in','c:in f2'],
 ['Sai: finally của try bên trong chạy trước khi ngoại lệ lan ra catch bên ngoài.','Sai: finally ngoài cùng chạy sau cùng, sau khi catch ngoài xử lý xong.','Sai: finally của try trong vẫn chạy dù ngoại lệ đang lan ra.'],
 'Ngoại lệ lan từ trong ra ngoài, mỗi khối try thoát qua finally của nó: f1 → catch ngoài (“c:in”) → f2. Đã chạy kiểm chứng.'),
QT('<code>catch (NumberFormatException e) { throw new IllegalArgumentException("bad input", e); }</code>. Ở nơi bắt ngoại lệ mới, <code>e.getMessage()</code> và <code>e.getCause().getClass().getSimpleName()</code> cho kết quả nào?',
 'bad input và NumberFormatException',
 ['bad input và IllegalArgumentException','Thông điệp của parseInt (For input string…) và NumberFormatException','bad input và null'],
 ['Sai: <code>getCause()</code> trả ngoại lệ gốc (NumberFormatException), không phải chính nó.','Sai: <code>getMessage()</code> của ngoại lệ mới là chuỗi truyền vào constructor (“bad input”).','Sai: vì đã truyền <code>e</code> làm nguyên nhân nên <code>getCause()</code> khác null.'],
 'Chuỗi ngoại lệ (exception chaining) giữ ngoại lệ gốc làm “cause” để không mất thông tin khi bọc lại thành ngoại lệ phù hợp tầng trên. Đã chạy: “bad input | NumberFormatException”.'),
QT('Khác biệt giữa <code>throw</code> và <code>throws</code> là gì?',
 '<code>throw</code> là câu lệnh ném một đối tượng ngoại lệ cụ thể',
 ['<code>throw</code> khai báo ở chữ ký phương thức; <code>throws</code> là câu lệnh ném ngoại lệ','Hai từ khóa đồng nghĩa, chỉ khác nhau về vị trí đặt','<code>throw</code> chỉ dùng cho checked exception; <code>throws</code> chỉ dùng cho unchecked exception'],
 ['Sai: đảo ngược ý nghĩa.','Sai: chúng khác nhau về vai trò (hành động ném và khai báo).','Sai: cả hai đều dùng được với mọi loại ngoại lệ; checked thì bắt buộc xử lý còn unchecked thì không.'],
 '<code>throw new X();</code> là một câu lệnh thực thi; <code>void f() throws X</code> là khai báo để người gọi biết phải xử lý (với checked).'),
QT('Với <code>try (A a = new A(); B b = new B()) { … }</code> (cả hai AutoCloseable), thứ tự đóng tài nguyên và xử lý ngoại lệ từ <code>close()</code> là gì?',
 'Đóng b rồi a (ngược thứ tự khai báo)',
 ['Đóng a rồi b (theo thứ tự khai báo); ngoại lệ từ <code>close()</code> thay thế ngoại lệ của thân try','Đóng b rồi a; ngoại lệ từ <code>close()</code> luôn thay thế ngoại lệ của thân try','Đóng theo thứ tự ngẫu nhiên vì các tài nguyên độc lập nhau'],
 ['Sai: đóng theo thứ tự ngược; và ngoại lệ chính của thân try được giữ, không bị thay thế.','Sai: thứ tự đúng nhưng ngoại lệ chính không bị thay thế mà ngoại lệ phụ được thêm vào danh sách suppressed.','Sai: thứ tự xác định, ngược với khai báo (giống ngăn xếp).'],
 'Tài nguyên khai báo sau được đóng trước. Ngoại lệ ném trong thân try là chính; ngoại lệ từ <code>close()</code> được thêm bằng <code>addSuppressed</code> (xem <code>getSuppressed()</code>).'),
QT('<code>class P { void m() throws IOException { } }</code>. Ghi đè nào trong lớp con <b>hợp lệ</b>?',
 '<code>void m() throws FileNotFoundException { }</code>',
 ['<code>void m() throws Exception { }</code>','<code>void m() throws IOException, SQLException { }</code>','<code>void m() throws Throwable { }</code>'],
 ['Sai: <code>Exception</code> rộng hơn <code>IOException</code>, không được phép.','Sai: thêm <code>SQLException</code> là checked exception không có trong phương thức gốc.','Sai: <code>Throwable</code> rộng hơn, không được phép.'],
 'Phương thức ghi đè chỉ được ném checked exception <b>hẹp hơn hoặc bằng</b> (hoặc không ném). Lý do: code gọi qua kiểu cha chỉ chuẩn bị cho các ngoại lệ đã khai báo.')
]);

/* ---------- 5. UPCASTING / DOWNCASTING ---------- */
const TPC5A=`class A { String n = "A"; String g() { return "gA"; } }
class B extends A { String n = "B"; String g() { return "gB"; } }
// main:
A a = new B();
System.out.println(a.n + " " + a.g() + " " + ((B) a).n);`;
const TPC5B=`class A { String f() { return "A"; } }
class B extends A { String f() { return super.f() + "B"; } }
class C extends B { String f() { return super.f() + "C"; } }
// main:
A a = new C();
System.out.println(a.f());`;
const TPC5C=`class A { }
class D extends A { }
static String f(A a) { return "A"; }
static String f(D d) { return "D"; }
// main:
A a = new D(); D d = new D();
System.out.println(f(a) + f(d) + f((A) d));`;
TOPIC('tp-cast','[Chủ đề] Upcasting, downcasting và đa hình','10 câu về ép kiểu lên/xuống, ClassCastException, instanceof, field và method đa hình, nạp chồng với ép kiểu, ArrayStoreException.',[
QT('<code>class A { }</code>, <code>class B extends A { void only() { } }</code>. Với <code>A a = new B(); a.only();</code> điều gì xảy ra?',
 'Lỗi biên dịch: kiểu khai báo <code>A</code> không có <code>only()</code>',
 ['Biên dịch và chạy bình thường vì đối tượng thật là B','Biên dịch được nhưng ném <code>ClassCastException</code> lúc chạy','Biên dịch được vì Java tự ép kiểu xuống B khi cần'],
 ['Sai: compiler chỉ kiểm tra theo kiểu khai báo (A), không quan tâm đối tượng thật.','Sai: không có ép kiểu nào nên không có ClassCastException; lỗi dừng ở biên dịch.','Sai: Java không tự downcast; phải ép kiểu tường minh.'],
 'Sau upcast, chỉ gọi được các thành viên của kiểu khai báo. Muốn dùng <code>only()</code> phải downcast: <code>((B) a).only()</code>. Đã chạy: “cannot find symbol”.'),
...WITHCODE('Đoạn code A · Field và method với đa hình (Câu 2)',TPC5A,[
QT('Output của đoạn code A là gì?',
 'A gB B',
 ['B gB B','A gA B','B gB A'],
 ['Sai: field không có đa hình; <code>a.n</code> theo kiểu khai báo A cho “A”.','Sai: method <code>g()</code> là instance method nên chạy bản của B (“gB”).','Sai: <code>((B) a).n</code> ép sang B nên đọc field của B (“B”).'],
 'Field được truy cập theo <b>kiểu khai báo</b> (A → “A”; sau khi ép sang B → “B”); instance method theo <b>kiểu thật</b> (“gB”). Đã chạy: “A gB B”.')]),
...WITHCODE('Đoạn code B · Chuỗi super (Câu 3)',TPC5B,[
QT('Output của đoạn code B là gì?',
 'ABC',
 ['C','CBA','AC'],
 ['Sai: <code>C.f()</code> gọi <code>super.f()</code> nên kết quả có cả phần của B và A.','Sai: <code>super.f()</code> được gọi và cộng chuỗi TRƯỚC, nên thứ tự ghép là A, B, C.','Sai: B cũng nằm trong chuỗi vì <code>C.f()</code> gọi <code>B.f()</code>.'],
 'Gọi <code>a.f()</code> chạy <code>C.f()</code> (đa hình). Nó gọi <code>super.f()</code> = <code>B.f()</code>, rồi B gọi <code>super.f()</code> = <code>A.f()</code> trả “A”. Ghép lại: “A” + “B” + “C” = “ABC”.')]),
...WITHCODE('Đoạn code C · Nạp chồng và ép kiểu (Câu 4)',TPC5C,[
QT('Output của đoạn code C là gì?',
 'ADA',
 ['DDD','AAA','ADD'],
 ['Sai: <code>f(a)</code> có kiểu khai báo A nên chọn <code>f(A)</code> dù đối tượng thật là D.','Sai: <code>f(d)</code> có kiểu khai báo D nên chọn <code>f(D)</code>, cụ thể hơn.','Sai: <code>f((A) d)</code> ép kiểu biểu thức thành A nên chọn <code>f(A)</code>.'],
 'Nạp chồng chọn lúc biên dịch theo kiểu khai báo của đối số: <code>f(a)</code> → A, <code>f(d)</code> → D, <code>f((A) d)</code> → A. Kết quả “ADA”. Đã chạy kiểm chứng.')]),
QT('<code>Object o = null; System.out.println(o instanceof Object);</code> in ra gì?',
 'false',
 ['true','Ném <code>NullPointerException</code>','Lỗi biên dịch vì null không có kiểu'],
 ['Sai: <code>instanceof</code> với null luôn cho false, kể cả với Object.','Sai: <code>instanceof</code> không ném NPE khi gặp null.','Sai: <code>o</code> khai báo kiểu Object nên hợp lệ.'],
 '<code>null instanceof X</code> luôn là false. Nhờ vậy có thể dùng <code>instanceof</code> trước khi ép kiểu mà không cần kiểm tra null riêng.'),
QT('<code>Object[] a = new String[1]; a[0] = 1;</code> cho kết quả nào?',
 'Biên dịch được nhưng ném <code>ArrayStoreException</code> lúc chạy',
 ['Lỗi biên dịch vì không thể gán Integer cho phần tử kiểu Object','Chạy bình thường vì Object chứa được mọi kiểu','Ném <code>ClassCastException</code> lúc chạy'],
 ['Sai: kiểu khai báo là <code>Object[]</code> nên compiler cho phép gán.','Sai: kiểu thật của mảng là <code>String[]</code>, JVM kiểm tra lúc chạy và từ chối.','Sai: lỗi này có tên riêng là <code>ArrayStoreException</code>.'],
 'Mảng Java là <i>covariant</i> (String[] là Object[]) nhưng JVM nhớ kiểu phần tử thật và kiểm tra khi ghi. Đã chạy: <code>ArrayStoreException</code>.'),
QT('Với <code>class A { }</code> và <code>class D extends A { }</code>, dòng nào biên dịch <b>lỗi</b>?',
 '<code>List&lt;A&gt; l = new ArrayList&lt;D&gt;();</code>',
 ['<code>A[] arr = new D[1];</code>','<code>List&lt;? extends A&gt; l = new ArrayList&lt;D&gt;();</code>','<code>A a = new D();</code>'],
 ['Hợp lệ: mảng là covariant.','Hợp lệ: wildcard <code>? extends A</code> chấp nhận <code>List&lt;D&gt;</code>.','Hợp lệ: upcast thông thường.'],
 'Generics là <i>invariant</i>: <code>List&lt;D&gt;</code> không phải <code>List&lt;A&gt;</code> dù D là con của A. Dùng wildcard nếu cần. Đã chạy: “incompatible types”.'),
QT('Hai dòng: <code>Runnable r1 = (Runnable) "s";</code> và <code>Runnable r2 = (Runnable) new Object();</code>. Điều gì xảy ra?',
 'Dòng 1 lỗi biên dịch (String là lớp final không cài Runnable)',
 ['Cả hai biên dịch được và cùng ném <code>ClassCastException</code> lúc chạy','Dòng 1 chạy bình thường; dòng 2 lỗi biên dịch','Cả hai đều lỗi biên dịch vì ép kiểu sang interface không hợp lệ'],
 ['Sai: với String (final, không implements Runnable) compiler biết chắc không thể thành Runnable nên chặn lúc biên dịch.','Sai: dòng 1 mới là dòng bị chặn từ biên dịch.','Sai: ép sang interface hợp lệ nếu kiểu nguồn không-final (như Object) có thể có lớp con cài interface.'],
 'Compiler từ chối ép kiểu khi chắc chắn không thể thành công (lớp final không có quan hệ). Với <code>Object</code>, có thể đối tượng thật là lớp cài Runnable nên chỉ kiểm tra lúc chạy. Đã chạy kiểm chứng cả hai.'),
QT('Cách viết nào đúng để gọi phương thức <code>bark()</code> của lớp con <code>Dog</code> trên biến <code>Animal a</code> đang chứa một Dog?',
 '<code>((Dog) a).bark();</code>',
 ['<code>(Dog) a.bark();</code>','<code>a.bark();</code> vì đối tượng thật là Dog','<code>Dog.bark(a);</code> vì ép kiểu ngầm khi truyền đối số'],
 ['Sai: toán tử <code>.</code> có độ ưu tiên cao hơn ép kiểu nên <code>a.bark()</code> chạy trước (và <code>Animal</code> không có <code>bark()</code>).','Sai: compiler dựa vào kiểu khai báo (Animal), không có <code>bark()</code>.','Sai: <code>bark()</code> là instance method, không gọi như static; ép kiểu ngầm cũng không xảy ra.'],
 'Cần bọc ép kiểu trong ngoặc: <code>((Dog) a).bark()</code>. Nên bảo vệ bằng <code>if (a instanceof Dog d) d.bark();</code> để tránh <code>ClassCastException</code>.'),
QT('Với <code>Object o = "text";</code>, dòng nào biên dịch được và chạy đúng?',
 '<code>String s = (String) o;</code>',
 ['<code>String s = o;</code>','<code>Integer i = (Integer) o;</code>','<code>int n = o.length();</code>'],
 ['Sai: gán từ Object sang String cần ép kiểu tường minh nên không biên dịch được.','Sai: biên dịch được nhưng ném <code>ClassCastException</code> lúc chạy vì đối tượng thật là String.','Sai: kiểu khai báo Object không có phương thức <code>length()</code> nên lỗi biên dịch.'],
 'Chỉ downcast đúng với kiểu thật của đối tượng mới chạy được. Kiểu khai báo quyết định những gì compiler cho phép gọi, còn kiểu thật quyết định ép kiểu có thành công hay không.')
]);

/* ---------- 6. LUỒNG VÀO RA ---------- */
const TPC6A=`class U implements Serializable {
  static int cnt = 1;
  transient int t = 2;
  int n = 3;
}
// ghi một đối tượng u (cnt=7, t=8, n=9) vào byte array,
// sau đó gán U.cnt = 100 rồi đọc lại thành r:
System.out.println(r.cnt + " " + r.t + " " + r.n);`;
const TPC6B=`import java.nio.charset.StandardCharsets;
System.out.println(
  "a".getBytes(StandardCharsets.UTF_8).length + " " +
  "é".getBytes(StandardCharsets.UTF_8).length + " " +
  "ệ".getBytes(StandardCharsets.UTF_8).length + " " +
  "ệ".getBytes(StandardCharsets.UTF_16LE).length);`;
TOPIC('tp-io','[Chủ đề] Luồng vào/ra (I/O)','10 câu về luồng byte và ký tự, Buffered/Decorator, đóng luồng, ghi nối tiếp, File, serialization (static, transient) và mã hóa ký tự.',[
QT('Cần đọc một file văn bản tiếng Việt. Nên chọn luồng nào?',
 '<code>Reader</code> (như <code>InputStreamReader</code> UTF-8) vì xử lý theo ký tự',
 ['<code>FileInputStream</code> và <code>read()</code> từng byte rồi ép kiểu <code>char</code>','<code>DataInputStream</code> vì nó đọc được mọi loại dữ liệu','<code>ObjectInputStream</code> vì nó đọc được mọi loại file'],
 ['Sai: ép byte thành char làm hỏng ký tự nhiều byte (như chữ có dấu trong UTF-8).','Sai: <code>DataInputStream</code> đọc dữ liệu nhị phân theo định dạng của <code>DataOutputStream</code>, không phải văn bản thường.','Sai: <code>ObjectInputStream</code> chỉ đọc đối tượng đã được serialize.'],
 'Luồng byte (<code>InputStream</code>/<code>OutputStream</code>) cho dữ liệu nhị phân; luồng ký tự (<code>Reader</code>/<code>Writer</code>) cho văn bản và cho phép chỉ rõ charset.'),
QT('Vòng đọc file theo dòng chuẩn là gì?',
 '<code>while ((line = br.readLine()) != null) { … }</code>',
 ['<code>while (br.readLine() != "") { … }</code>','<code>while (br.ready() == false) { … }</code>','<code>while (br.read() != 0) { … }</code>'],
 ['Sai: <code>readLine()</code> trả null ở cuối file, không phải chuỗi rỗng (và so sánh chuỗi bằng <code>!=</code> là sai).','Sai: <code>ready()</code> không dùng để phát hiện hết file theo cách này và điều kiện bị đảo.','Sai: <code>read()</code> trả -1 ở cuối luồng, không phải 0.'],
 '<code>readLine()</code> trả <code>null</code> khi hết dữ liệu; <code>read()</code> trả <code>-1</code>. Vòng chuẩn gán rồi so sánh với null trong điều kiện.'),
QT('<code>try (BufferedReader br = new BufferedReader(new FileReader("a.txt"))) { … }</code>. Khi thoát khối try, điều gì xảy ra với <code>FileReader</code> bên trong?',
 'Được đóng theo, vì đóng <code>BufferedReader</code>',
 ['Không được đóng; phải khai báo riêng <code>FileReader</code> trong try để đóng','Được đóng trước <code>BufferedReader</code> vì khai báo sau','Chỉ được đóng nếu có gọi <code>fr.close()</code> trong khối finally'],
 ['Sai: wrapper khi <code>close()</code> sẽ đóng luồng nền bên dưới.','Sai: chỉ có một tài nguyên được khai báo (br); wrapper đóng luồng bên trong sau khi xử lý xong.','Sai: không cần gọi riêng; đóng wrapper là đủ.'],
 'Các luồng bọc (decorator) ủy thác <code>close()</code> xuống luồng bên dưới. Vì vậy chỉ cần quản lý luồng ngoài cùng trong try-with-resources.'),
QT('Làm thế nào để ghi <b>nối thêm</b> vào cuối file có sẵn thay vì ghi đè?',
 '<code>new FileWriter("log.txt", true)</code>',
 ['<code>new FileWriter("log.txt", false)</code>','<code>new FileWriter("log.txt")</code>','<code>new FileReader("log.txt", true)</code>'],
 ['Sai: tham số <code>false</code> nghĩa là không append, tức ghi đè.','Sai: mặc định là ghi đè, xóa nội dung cũ.','Sai: <code>FileReader</code> là để đọc, không có chế độ ghi.'],
 'Tham số thứ hai của <code>FileWriter</code>/<code>FileOutputStream</code> là cờ <code>append</code>.'),
QT('Với <code>DataOutputStream</code> ghi lần lượt <code>writeInt(5); writeUTF("hi"); writeDouble(1.5);</code>. Cách đọc đúng là gì?',
 'Đọc bằng <code>DataInputStream</code> theo đúng thứ tự và kiểu',
 ['Đọc theo thứ tự bất kỳ vì mỗi giá trị đều có nhãn tên','Đọc bằng <code>readDouble(); readInt(); readUTF();</code> vì kiểu lớn đọc trước','Đọc bằng <code>BufferedReader.readLine()</code> ba lần'],
 ['Sai: luồng chỉ là dãy byte, không có nhãn; sai thứ tự sẽ ra giá trị sai hoặc lỗi.','Sai: không có quy tắc “kiểu lớn trước”; phải đúng thứ tự ghi.','Sai: dữ liệu nhị phân, không có dòng văn bản.'],
 'Định dạng nhị phân không tự mô tả: người đọc phải biết đúng thứ tự và kiểu đã ghi.'),
...WITHCODE('Đoạn code A · Serialization: static và transient (Câu 6–7)',TPC6A,[
QT('Output của đoạn code A là gì?',
 '100 0 9',
 ['7 8 9','7 2 9','100 2 9'],
 ['Sai: static không được ghi vào luồng, nên <code>r.cnt</code> là giá trị hiện tại của biến static (100), không phải 7.','Sai: field <code>transient</code> không được ghi nên lúc đọc lại không phải 2 (giá trị khởi tạo không chạy lại) mà là mặc định 0.','Sai: <code>t</code> không phải 2: constructor/initializer không chạy khi deserialize.'],
 'Serialization chỉ ghi field instance không transient. <code>cnt</code> (static) thuộc lớp nên đọc giá trị hiện hành 100. <code>t</code> (transient) không được ghi và <b>không</b> chạy lại initializer, nên là giá trị mặc định 0. <code>n</code> = 9. Đã chạy kiểm chứng.'),
QT('Vì sao <code>r.t</code> là 0 mà không phải giá trị khởi tạo 2 trong khai báo?',
 'Khi deserialize, JVM không chạy initializer; field transient nhận giá trị mặc định',
 ['Vì <code>transient</code> tự đặt giá trị field về 0 ngay trước mỗi lần ghi đối tượng','Vì initializer <code>= 2</code> chỉ áp dụng cho field static, không áp dụng cho field instance','Vì <code>ObjectInputStream</code> lấy giá trị từ giá trị mặc định của <code>serialVersionUID</code>'],
 ['Sai: transient chỉ có nghĩa “không ghi”, không tự đặt giá trị.','Sai: initializer áp dụng cho field instance khi tạo đối tượng bằng constructor.','Sai: <code>serialVersionUID</code> chỉ để kiểm tra tương thích phiên bản lớp.'],
 'Deserialization dựng đối tượng không qua constructor của lớp serializable, nên initializer không chạy; field không được khôi phục (transient) nhận mặc định: 0, false hoặc null.')]),
...WITHCODE('Đoạn code B · Kích thước byte theo charset (Câu 8)',TPC6B,[
QT('Output của đoạn code B là gì?',
 '1 2 3 2',
 ['1 1 1 2','1 2 2 2','1 2 3 3'],
 ['Sai: UTF-8 dùng 1–4 byte/ký tự, nên “é” và “ệ” không phải 1 byte.','Sai: “ệ” (U+1EC7) cần 3 byte trong UTF-8.','Sai: UTF-16 (LE) dùng 2 byte cho ký tự trong BMP nên “ệ” là 2 byte, không phải 3.'],
 'UTF-8 độ dài thay đổi: ASCII 1 byte; “é” (U+00E9) 2 byte; “ệ” (U+1EC7) 3 byte. UTF-16LE dùng 2 byte cho ký tự trong BMP. Đã chạy: “1 2 3 2”.')]),
QT('Phát biểu nào đúng về lớp <code>File</code>?',
 '<code>new File("x.txt")</code> chỉ tạo đối tượng đường dẫn, không tạo file trên đĩa',
 ['<code>new File("x.txt")</code> tạo ngay một file rỗng trên đĩa','<code>File</code> dùng để đọc và ghi nội dung file trực tiếp','<code>delete()</code> ném <code>FileNotFoundException</code> khi file không tồn tại'],
 ['Sai: chỉ tạo đối tượng đường dẫn.','Sai: đọc/ghi nội dung cần luồng (<code>FileInputStream</code>, <code>FileWriter</code>…).','Sai: <code>delete()</code> trả false khi không xóa được, không ném ngoại lệ.'],
 '<code>File</code> là “bao” cho đường dẫn và các thao tác về siêu dữ liệu (exists, length, delete…), không phải luồng dữ liệu.'),
QT('Vì sao cần chỉ rõ charset (ví dụ UTF-8) khi dùng <code>InputStreamReader</code>?',
 'Charset mặc định phụ thuộc hệ điều hành/môi trường',
 ['Charset chỉ ảnh hưởng tốc độ đọc, không ảnh hưởng nội dung','Java luôn tự đoán đúng charset từ nội dung file nên không cần chỉ định','Chỉ cần chỉ định charset khi ghi, không cần khi đọc'],
 ['Sai: charset quyết định cách giải mã byte thành ký tự.','Sai: Java không đoán charset; dùng mặc định của môi trường nếu không chỉ định.','Sai: ghi và đọc phải dùng cùng charset.'],
 'Luôn chỉ định charset tường minh khi xử lý văn bản có ký tự ngoài ASCII (như tiếng Việt) để kết quả không phụ thuộc cấu hình máy.')
]);

/* ---------- 7. GENERICS ---------- */
TOPIC('tp-generics','[Chủ đề] Lập trình tổng quát (Generics)','10 câu về bất biến, wildcard (PECS), type erasure, những thứ không làm được với kiểu tham số, unboxing và ràng buộc kiểu.',[
QT('Dòng nào biên dịch <b>lỗi</b>?',
 '<code>List&lt;Object&gt; lo = new ArrayList&lt;String&gt;();</code>',
 ['<code>List&lt;? extends Object&gt; lo = new ArrayList&lt;String&gt;();</code>','<code>List&lt;String&gt; ls = new ArrayList&lt;&gt;();</code>','<code>Object o = new ArrayList&lt;String&gt;();</code>'],
 ['Hợp lệ: wildcard chấp nhận mọi <code>List&lt;X&gt;</code>.','Hợp lệ: diamond suy ra <code>ArrayList&lt;String&gt;</code>.','Hợp lệ: mọi đối tượng đều là Object.'],
 'Generics bất biến: <code>List&lt;String&gt;</code> không phải <code>List&lt;Object&gt;</code>. Nếu được phép, có thể chèn Integer vào danh sách chuỗi qua tham chiếu <code>List&lt;Object&gt;</code>.'),
QT('<code>List&lt;? extends Number&gt; l = new ArrayList&lt;Integer&gt;(); l.add(1);</code> cho kết quả nào?',
 'Lỗi biên dịch: không biết kiểu phần tử cụ thể nên không được thêm (trừ null)',
 ['Biên dịch được vì 1 là Integer, thuộc kiểu con của Number nên hợp lệ với danh sách','Biên dịch được nhưng ném lỗi lúc chạy khi danh sách thật là <code>List&lt;Double&gt;</code>','Biên dịch được nếu bỏ từ khóa <code>extends</code> khỏi khai báo kiểu của biến'],
 ['Sai: danh sách thật có thể là <code>List&lt;Double&gt;</code> nên compiler không cho thêm gì.','Sai: lỗi được chặn từ biên dịch.','Sai: bỏ <code>extends</code> làm thành <code>List&lt;?&gt;</code> càng không thêm được.'],
 '<code>? extends T</code> (producer) để đọc; <code>? super T</code> (consumer) để ghi. Đã chạy: <code>l.add(1)</code> lỗi, còn <code>Number n = l.get(0)</code> hợp lệ.'),
QT('<code>new ArrayList&lt;String&gt;().getClass() == new ArrayList&lt;Integer&gt;().getClass()</code> cho giá trị nào và vì sao?',
 'true, vì kiểu tham số bị xóa lúc biên dịch',
 ['false, vì hai danh sách chứa kiểu phần tử khác nhau','false, vì mỗi lần tạo đối tượng mới có lớp riêng','Lỗi biên dịch vì không được so sánh hai lớp generics'],
 ['Sai: kiểu phần tử không tồn tại lúc chạy.','Sai: <code>getClass()</code> trả về đối tượng <code>Class</code> dùng chung cho cùng lớp.','Sai: so sánh hợp lệ.'],
 'Type erasure: thông tin <code>&lt;String&gt;</code>/<code>&lt;Integer&gt;</code> chỉ dùng để kiểm tra lúc biên dịch rồi bị xóa. Đã chạy: true.'),
QT('Trong <code>class Box&lt;T&gt;</code>, dòng nào biên dịch <b>lỗi</b> do type erasure?',
 '<code>T[] a = new T[3];</code>',
 ['<code>T value;</code>','<code>List&lt;T&gt; list = new ArrayList&lt;&gt;();</code>','<code>T get() { return value; }</code>'],
 ['Hợp lệ: khai báo field kiểu T.','Hợp lệ: danh sách chứa T.','Hợp lệ: trả về T.'],
 'Không thể tạo mảng generic (<code>new T[3]</code>), tạo thể hiện <code>new T()</code>, hay dùng <code>T</code> ở ngữ cảnh static, vì T không tồn tại lúc chạy. Đã chạy kiểm chứng: “generic array creation”.'),
QT('Vì sao <code>class B&lt;T&gt; { static T x; }</code> bị lỗi biên dịch?',
 'Thành viên static thuộc về lớp',
 ['Vì <code>T</code> chỉ được dùng cho kiểu nguyên thủy','Vì static luôn phải khởi tạo ngay khi khai báo','Vì generics không hỗ trợ field'],
 ['Sai: generics chỉ hoạt động với kiểu tham chiếu, và vấn đề ở đây là static.','Sai: static không bắt buộc khởi tạo ngay.','Sai: field kiểu T hoàn toàn hợp lệ ở mức instance.'],
 'Chỉ có một <code>B.class</code>, dùng chung cho <code>B&lt;String&gt;</code> và <code>B&lt;Integer&gt;</code>, nên không thể có <code>static T</code> cố định. Đã chạy: “non-static type variable T cannot be referenced from a static context”.'),
QT('<code>if (o instanceof List&lt;String&gt; l) { … }</code> với <code>o</code> kiểu Object. Điều gì xảy ra?',
 'Lỗi biên dịch: lúc chạy không còn thông tin <code>String</code> của danh sách',
 ['Biên dịch được và kiểm tra cả kiểu phần tử là String','Biên dịch được nhưng luôn trả false','Biên dịch được và ném <code>ClassCastException</code> nếu phần tử khác String'],
 ['Sai: JVM không biết kiểu phần tử nên không thể kiểm tra.','Sai: đây là lỗi biên dịch, không phải luôn false.','Sai: lỗi xảy ra ngay lúc biên dịch.'],
 'Vì type erasure, <code>instanceof</code> với kiểu tham số cụ thể bị cấm (“Object cannot be safely cast to List&lt;String&gt;”). Đã chạy kiểm chứng.'),
QT('<code>Integer a = null; int b = a;</code> sẽ làm gì?',
 'Ném <code>NullPointerException</code> lúc chạy do unboxing null',
 ['Gán <code>b = 0</code> vì 0 là giá trị mặc định của int','Lỗi biên dịch vì không thể gán Integer cho int','Gán <code>b = -1</code> để báo giá trị không hợp lệ'],
 ['Sai: không có giá trị mặc định nào được dùng khi unboxing.','Sai: gán hợp lệ nhờ auto-unboxing.','Sai: Java không dùng -1 làm giá trị đặc biệt.'],
 'Auto-unboxing gọi <code>a.intValue()</code>; với null sẽ NPE. Đây là bẫy phổ biến khi dùng wrapper trong generics (ví dụ <code>Map&lt;String,Integer&gt;</code>). Đã chạy kiểm chứng.'),
QT('<code>static &lt;T extends Comparable&lt;T&gt;&gt; T max(T a, T b)</code> đòi hỏi điều gì ở T?',
 'T phải so sánh được với chính nó',
 ['T phải là kiểu nguyên thủy như int hoặc double','T chỉ có thể là lớp <code>Number</code> hoặc con của nó','T phải là lớp abstract'],
 ['Sai: generics không dùng được với kiểu nguyên thủy.','Sai: ràng buộc là Comparable, không phải Number.','Sai: không có yêu cầu abstract.'],
 'Cận trên <code>extends</code> trong tham số kiểu cho phép gọi các phương thức của cận đó (ở đây <code>compareTo</code>). Với interface cũng dùng <code>extends</code>.'),
QT('Nguyên tắc PECS (Producer Extends, Consumer Super) nghĩa là gì?',
 'Dùng <code>? extends T</code> khi chỉ đọc phần tử ra',
 ['Dùng <code>? super T</code> để đọc và <code>? extends T</code> để ghi','Dùng <code>? extends T</code> cho cả đọc lẫn ghi','Dùng wildcard chỉ khi kiểu T là kiểu nguyên thủy'],
 ['Sai: đảo ngược nguyên tắc.','Sai: <code>? extends T</code> không cho ghi (trừ null).','Sai: wildcard dùng cho kiểu tham chiếu; kiểu nguyên thủy không dùng được với generics.'],
 'Ví dụ: <code>copy(List&lt;? super T&gt; dest, List&lt;? extends T&gt; src)</code>: đọc từ src (producer), ghi vào dest (consumer).'),
QT('Vì sao raw type (ví dụ <code>List</code> không có tham số) bị khuyến cáo tránh?',
 'Nó tắt kiểm tra kiểu, nên lỗi <code>ClassCastException</code> lộ muộn ở nơi đọc',
 ['Vì raw type chậm hơn rõ rệt so với dạng có tham số kiểu khi chạy','Vì raw type không cho phép gọi các phương thức như <code>add</code> hay <code>get</code>','Vì raw type chiếm nhiều bộ nhớ hơn so với dạng có tham số kiểu'],
 ['Sai: sau erasure không khác biệt hiệu năng đáng kể.','Sai: <code>add</code> gọi được (chỉ có cảnh báo unchecked).','Sai: không liên quan bộ nhớ.'],
 'Raw type tồn tại để tương thích mã cũ; dùng nó làm mất bảo đảm kiểu lúc biên dịch (“heap pollution”) và lỗi bị dời tới lúc chạy.')
]);
