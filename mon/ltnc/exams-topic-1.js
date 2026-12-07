/* ===== ĐỀ CHỦ ĐỀ 1–3: OOP nền tảng · Cú pháp Java · Bộ nhớ & biên dịch ===== */

/* ---------- 1. OOP NỀN TẢNG ---------- */
TOPIC('tp-oop','[Chủ đề] OOP nền tảng: lớp, đối tượng, đa hình, kế thừa, trừu tượng, đóng gói','10 câu về bốn trụ cột OOP, lớp trừu tượng và interface, constructor, composition và quy tắc nạp chồng/ghi đè.',[
QT('Lợi ích cốt lõi của đóng gói (field <code>private</code> kèm getter/setter có kiểm tra) là gì?',
 'Kiểm soát cách dữ liệu được đọc/ghi nên giữ được ràng buộc hợp lệ, và đổi được cài đặt bên trong',
 ['Truy cập qua getter nhanh hơn truy cập trực tiếp field vì JVM có tối ưu riêng cho phương thức','Cho phép lớp con thay đổi giá trị field mà không cần phải kế thừa lớp chứa nó, nên mở rộng dễ hơn','Tự động bảo đảm an toàn khi nhiều luồng cùng truy cập vào cùng một đối tượng, không cần khóa'],
 ['Sai: getter không làm truy cập nhanh hơn; mục đích của đóng gói là kiểm soát, không phải hiệu năng.','Sai: <code>private</code> chặn cả lớp con truy cập trực tiếp; đóng gói không tạo đường tắt cho lớp con.','Sai: đóng gói không liên quan tới thread-safety; getter/setter thông thường không được đồng bộ.'],
 'Đóng gói giấu dữ liệu sau một giao diện công khai nhỏ. Nhờ vậy lớp có thể kiểm tra giá trị hợp lệ trong setter, và đổi cách lưu trữ bên trong mà code bên ngoài không phải sửa.'),
QT('Phát biểu nào đúng khi so sánh abstract class và interface trong Java (từ Java 8)?',
 'Abstract class có thể có field instance và constructor; interface chỉ có hằng',
 ['Interface có thể khai báo constructor để khởi tạo các hằng khi lớp cài đặt được tạo ra','Một lớp có thể extends nhiều abstract class nhưng chỉ được implements một interface','Abstract class bắt buộc mọi phương thức đều không có thân, còn interface thì được phép có thân'],
 ['Sai: interface không có constructor, vì nó không được khởi tạo trực tiếp và không có trạng thái instance.','Sai: ngược lại. Java đơn kế thừa lớp (chỉ một extends) nhưng cho implements nhiều interface.','Sai: abstract class có thể có cả phương thức có thân; từ Java 8 interface cũng có <code>default</code>/<code>static</code> có thân.'],
 'Điểm khác cốt lõi: abstract class mô tả “là một loại” và mang trạng thái (field instance, constructor); interface mô tả hợp đồng hành vi, field của interface luôn là hằng.'),
QT('Cho <code>class A { String who(){return "A";} String hi(){return "hi " + who();} }</code> và <code>class B extends A { String who(){return "B";} }</code>. <code>new B().hi()</code> trả về gì?',
 'hi B',
 ['hi A','hi AB','Lỗi biên dịch vì lớp B không khai báo phương thức hi()'],
 ['Sai: <code>hi()</code> chạy trong A nhưng <code>who()</code> được gọi qua <code>this</code> (đối tượng thật là B) nên chạy bản của B.','Sai: không có phép nối hai kết quả; <code>who()</code> chỉ chạy một bản (bản của B).','Sai: B thừa hưởng <code>hi()</code> từ A nên gọi được bình thường.'],
 'Đa hình lúc chạy: <code>who()</code> là instance method nên JVM chọn bản theo kiểu <b>thật</b> của đối tượng (B), kể cả khi lời gọi nằm trong code của lớp cha. Đã chạy kiểm chứng: in “hi B”.'),
QT('Cho <code>class A { A(int x) { } }</code> và <code>class B extends A { }</code>. Điều gì xảy ra?',
 'Lỗi biên dịch: constructor không được kế thừa',
 ['Biên dịch được; B thừa hưởng <code>A(int)</code> nên có thể viết <code>new B(5)</code>','Biên dịch được nhưng <code>new B()</code> ném lỗi lúc chạy vì thiếu đối số','Lỗi biên dịch vì A phải được khai báo abstract trước khi cho phép kế thừa'],
 ['Sai: constructor không được kế thừa. B chỉ có constructor mặc định do compiler sinh ra.','Sai: lỗi được phát hiện ngay lúc biên dịch, không đợi tới lúc chạy.','Sai: không có yêu cầu “A phải abstract để được kế thừa”; lớp cụ thể kế thừa bình thường.'],
 'Nếu lớp con không viết constructor, compiler sinh constructor mặc định chứa <code>super()</code>. Lớp cha chỉ có <code>A(int)</code> nên lời gọi này không khớp: “constructor A in class A cannot be applied to given types”.'),
QT('Với <code>abstract class A</code>, khai báo phương thức nào sau đây <b>hợp lệ</b>?',
 '<code>protected abstract void f();</code>',
 ['<code>abstract final void f();</code>','<code>private abstract void f();</code>','<code>abstract static void f();</code>'],
 ['Sai: <code>final</code> cấm ghi đè còn <code>abstract</code> bắt buộc ghi đè → “illegal combination of modifiers”.','Sai: <code>private</code> làm lớp con không thấy phương thức nên không thể cài đặt → tổ hợp bị cấm.','Sai: <code>static</code> thuộc về lớp và không có đa hình, mâu thuẫn với <code>abstract</code> → tổ hợp bị cấm.'],
 'Phương thức abstract phải được lớp con nhìn thấy và ghi đè được, nên không đi cùng <code>final</code>, <code>private</code>, <code>static</code>. <code>protected</code>, <code>public</code> hoặc mặc định đều dùng được. Cả ba tổ hợp sai đã được compiler xác nhận lỗi.'),
QT('Với <code>P</code>, <code>S</code> là lớp; <code>Q</code>, <code>R</code> là interface. Khai báo nào hợp lệ?',
 '<code>class X extends P implements Q, R { }</code>',
 ['<code>class X extends P, S { }</code>','<code>class X implements P, Q { }</code>','<code>interface Y extends P { }</code>'],
 ['Sai: Java chỉ cho kế thừa đúng một lớp (đơn kế thừa).','Sai: <code>implements</code> chỉ dùng với interface; <code>P</code> là lớp nên phải dùng <code>extends</code>.','Sai: interface chỉ được <code>extends</code> các interface khác, không kế thừa lớp.'],
 'Quy tắc: lớp extends <b>một</b> lớp và implements <b>nhiều</b> interface; interface extends <b>nhiều</b> interface.'),
QT('Cho <code>interface S { void d(); }</code>. Dòng nào biên dịch được?',
 '<code>S s = new S() { public void d() { } };</code>',
 ['<code>S s = new S();</code>','<code>S s = new S() { void d() { } };</code>','<code>S s = new S() { };</code>'],
 ['Sai: interface không khởi tạo trực tiếp được (“S is abstract; cannot be instantiated”).','Sai: <code>d()</code> của interface là public; bản ghi đè không public làm giảm quyền truy cập → lỗi.','Sai: lớp ẩn danh phải cài đặt <code>d()</code>, nếu không thì vẫn là abstract.'],
 'Tạo đối tượng từ interface chỉ thông qua một lớp cụ thể hoặc lớp ẩn danh cài đặt đầy đủ phương thức, và phương thức ghi đè phải <code>public</code>.'),
QT('<code>class Cart { private List&lt;String&gt; items = new ArrayList&lt;&gt;(); public List&lt;String&gt; getItems() { return items; } }</code>. Vấn đề của getter này là gì?',
 'Bên ngoài có thể sửa trực tiếp danh sách nội bộ qua tham chiếu trả về, phá vỡ đóng gói',
 ['Không có vấn đề, vì <code>items</code> đã private nên không thể bị sửa từ bên ngoài lớp <code>Cart</code>','Chỉ có vấn đề hiệu năng, vì mỗi lần gọi getter lại tạo thêm một tham chiếu mới tới danh sách','Lỗi biên dịch vì getter không được trả về kiểu <code>List</code>'],
 ['Sai: <code>private</code> chỉ chặn truy cập tên field, nhưng getter trao tham chiếu ra ngoài nên caller vẫn gọi <code>add/remove</code> được.','Sai: vấn đề là bảo toàn dữ liệu, không phải hiệu năng; một tham chiếu thêm không đáng kể.','Sai: getter trả về kiểu <code>List</code> hoàn toàn hợp lệ.'],
 'Trả tham chiếu tới đối tượng <b>có thể thay đổi</b> là “rò rỉ” bên trong. Cách sửa: <code>Collections.unmodifiableList(items)</code> hoặc <code>new ArrayList&lt;&gt;(items)</code>.'),
QT('Hệ thống cần chiếc <code>Car</code> có thể thay động cơ lúc chạy. Thiết kế nào hợp lý nhất?',
 'Composition: <code>Car</code> chứa một tham chiếu <code>Engine</code>',
 ['Cho <code>Car extends Engine</code> vì xe cần mọi chức năng của động cơ','Cho <code>Engine extends Car</code> để động cơ dùng lại các thuộc tính của xe','Dùng một interface rỗng làm dấu hiệu và cho <code>Car</code> implements nó'],
 ['Sai: xe không “là một” động cơ (không đúng quan hệ is-a), và kế thừa cố định lúc biên dịch nên không thay được lúc chạy.','Sai: động cơ không “là một” xe; kế thừa ngược quan hệ thực tế.','Sai: interface rỗng không mang hành vi nên không giúp thay thế động cơ.'],
 'Kế thừa là quan hệ <i>is-a</i> cố định lúc biên dịch; composition là <i>has-a</i> linh hoạt, thay đổi lúc chạy. Nguyên tắc: ưu tiên composition hơn inheritance.'),
QT('Phát biểu nào đúng về overriding (ghi đè) và overloading (nạp chồng)?',
 'Overriding được chọn lúc chạy theo kiểu thật của đối tượng',
 ['Cả overriding và overloading đều được chọn lúc chạy theo kiểu thật của đối tượng','Overloading được chọn lúc chạy còn overriding được chọn lúc biên dịch','Cả hai đều chọn lúc biên dịch theo kiểu khai báo của biến'],
 ['Sai: overloading không có đa hình lúc chạy; nó được giải quyết trước khi chạy.','Sai: đảo ngược. Overriding mới là cơ chế đa hình lúc chạy.','Sai: chỉ overloading (và static/field) dựa vào kiểu khai báo; overriding dựa vào kiểu thật.'],
 'Ví dụ: <code>f(Animal)</code> và <code>f(Dog)</code> với đối số khai báo <code>Animal</code> nhưng chứa Dog vẫn chọn <code>f(Animal)</code>; còn gọi phương thức ghi đè qua biến kiểu cha thì chạy bản của lớp thật.')
]);

/* ---------- 2. CÚ PHÁP JAVA ---------- */
const TPC2A=`class P {
  static String sm() { return "P"; }
  String im() { return "P"; }
}
class C extends P {
  static String sm() { return "C"; }
  String im() { return "C"; }
}
P p = new C();
System.out.println(p.sm() + " " + p.im());`;
const TPC2B=`class P {
  static { System.out.print("Ps "); }
  { System.out.print("Pi "); }
  P() { System.out.print("Pc "); }
}
class C extends P {
  static { System.out.print("Cs "); }
  { System.out.print("Ci "); }
  C() { System.out.print("Cc "); }
}
// main:
System.out.print("m ");
new C();
new C();`;
const TPC2C=`class K {
  static int n;
  int id;
  K() { id = ++n; }
}
// main:
K a = new K(), b = new K(), c = new K();
System.out.println(a.id + " " + b.id + " " + K.n + " " + c.n);`;
TOPIC('tp-syntax','[Chủ đề] Cú pháp Java: static, final, khởi tạo, truy cập, nạp chồng','10 câu về static/final, thứ tự khởi tạo, phạm vi truy cập, ngữ cảnh static, nạp chồng với null và quy tắc constructor.',[
...WITHCODE('Đoạn code A · static hiding và instance method (Câu 1)',TPC2A,[
QT('Output của đoạn code A là gì?',
 'P C',
 ['C C','P P','C P'],
 ['Sai: <code>p.sm()</code> là static, chọn theo kiểu khai báo (P) nên ra “P”, không phải “C”.','Sai: <code>p.im()</code> là instance method nên chạy bản của lớp thật (C), không phải “P”.','Sai: đảo ngược cả hai: static theo kiểu khai báo, instance theo kiểu thật.'],
 'Static method không có đa hình (method hiding): <code>p.sm()</code> theo kiểu khai báo → “P”. Instance method có đa hình: <code>p.im()</code> theo kiểu thật → “C”. Đã chạy kiểm chứng.')]),
QT('Dòng nào gây lỗi biên dịch?',
 '<code>final String s = "a"; s = "b";</code>',
 ['<code>final int x; x = 1;</code>','<code>final int[] a = {1}; a[0] = 2;</code>','<code>final List&lt;String&gt; l = new ArrayList&lt;&gt;(); l.add("x");</code>'],
 ['Hợp lệ: biến final chưa khởi tạo có thể được gán đúng một lần sau đó (blank final).','Hợp lệ: <code>final</code> chỉ cố định tham chiếu mảng; sửa phần tử vẫn được.','Hợp lệ: <code>final</code> cố định tham chiếu danh sách; gọi <code>add</code> chỉ sửa nội dung.'],
 '<code>final</code> với biến cục bộ: gán đúng một lần. Gán lần hai (<code>s = "b"</code>) là lỗi. Với tham chiếu, final không làm đối tượng bất biến.'),
...WITHCODE('Đoạn code B · Thứ tự khởi tạo static/instance (Câu 3)',TPC2B,[
QT('Output của đoạn code B là gì?',
 'm Ps Cs Pi Pc Ci Cc Pi Pc Ci Cc',
 ['m Ps Pi Pc Cs Ci Cc Ps Pi Pc Cs Ci Cc','m Ps Cs Pi Ci Pc Cc Pi Ci Pc Cc','Ps Cs m Pi Pc Ci Cc Pi Pc Ci Cc'],
 ['Sai: khối <code>static</code> chỉ chạy một lần khi lớp được nạp, và cả hai khối static (cha, con) chạy trước mọi khối instance.','Sai: với mỗi đối tượng, thứ tự là initializer cha → constructor cha → initializer con → constructor con (initializer không chen trước constructor cha).','Sai: lớp được nạp lười, tức là khi lần đầu cần tới (lúc <code>new C()</code>), nên “m” in trước các khối static.'],
 'Lần <code>new C()</code> đầu: nạp lớp → static cha “Ps”, static con “Cs”. Sau đó mỗi đối tượng: “Pi Pc Ci Cc”. Lần hai không còn static. Đã chạy kiểm chứng.')]),
QT('Phạm vi truy cập mặc định (không ghi modifier) cho phép truy cập từ đâu?',
 'Chỉ từ các lớp trong cùng package',
 ['Từ mọi lớp con, kể cả lớp con ở package khác','Từ mọi lớp trong chương trình, giống <code>public</code>','Chỉ từ chính lớp đã khai báo, giống <code>private</code>'],
 ['Sai: đó là đặc điểm của <code>protected</code> (cho cả lớp con khác package).','Sai: <code>public</code> mới cho truy cập từ mọi nơi.','Sai: <code>private</code> mới giới hạn trong chính lớp.'],
 'Thứ tự từ chặt đến lỏng: <code>private</code> &lt; mặc định (package) &lt; <code>protected</code> (package + lớp con) &lt; <code>public</code>.'),
QT('Trong lớp <code>T { int v; static int s; ... }</code>, phương thức nào lỗi biên dịch?',
 '<code>static void b() { v = 1; }</code>',
 ['<code>static void a() { s = 1; }</code>','<code>void c() { s = 2; v = 2; }</code>','<code>static void d() { new T().v = 3; }</code>'],
 ['Hợp lệ: phương thức static truy cập được biến static.','Hợp lệ: phương thức instance truy cập được cả biến static lẫn instance.','Hợp lệ: phương thức static truy cập field instance qua một đối tượng cụ thể.'],
 'Phương thức static không có <code>this</code>, nên không đọc/ghi field instance trực tiếp; phải thông qua một đối tượng.'),
QT('Với <code>f(Object o)</code> và <code>f(String s)</code> cùng tồn tại, lời gọi <code>f(null)</code> in ra gì?',
 '“S”: Java chọn phương thức cụ thể nhất',
 ['“O”: null luôn khớp với Object trước','Lỗi biên dịch vì mơ hồ giữa hai phương thức','Ném <code>NullPointerException</code> vì null không có kiểu'],
 ['Sai: cả hai áp dụng được, và Java chọn phương thức cụ thể nhất (String là con của Object).','Sai: không mơ hồ vì String cụ thể hơn Object. Chỉ mơ hồ khi hai kiểu ngang hàng.','Sai: lỗi này xảy ra khi sử dụng null, không phải khi chọn overload.'],
 'Khi nhiều overload áp dụng được, chọn cái cụ thể nhất. Với null, <code>String</code> cụ thể hơn <code>Object</code>. Đã chạy: in “S”.'),
QT('Với <code>f(Integer o)</code> và <code>f(String s)</code>, lời gọi <code>f(null)</code> cho kết quả nào?',
 'Lỗi biên dịch: mơ hồ vì Integer và String ngang hàng, đều nhận null',
 ['In “S”, vì String đứng sau trong danh sách khai báo và ghi đè lựa chọn trước','In “I”, vì Integer nằm đầu danh sách khai báo nên được ưu tiên chọn','Biên dịch được và ném <code>NullPointerException</code> khi chạy'],
 ['Sai: thứ tự khai báo không quyết định việc chọn overload.','Sai: không có luật “khai báo trước thắng”.','Sai: lỗi mơ hồ được phát hiện ngay lúc biên dịch.'],
 'Không có kiểu nào cụ thể hơn kiểu kia (không quan hệ cha–con) nên compiler báo “reference to f is ambiguous”. Đã chạy kiểm chứng.'),
QT('Constructor <code>C() { this(1); super(); }</code> (cả hai trong cùng constructor). Điều gì xảy ra?',
 'Lỗi biên dịch: <code>this(...)</code>/<code>super(...)</code> phải ở dòng đầu và không có cả hai',
 ['Biên dịch được; <code>this(1)</code> chạy trước rồi <code>super()</code> chạy sau trong cùng constructor','Biên dịch được; thứ tự hai lời gọi không quan trọng vì chúng độc lập nhau','Biên dịch được nhưng ném <code>StackOverflowError</code> lúc chạy'],
 ['Sai: cả hai đều phải ở dòng đầu, nên không thể xếp liên tiếp.','Sai: compiler cấm hẳn việc này.','Sai: không tới được bước chạy vì lỗi biên dịch (“call to super must be first statement in constructor”).'],
 'Mỗi constructor chỉ được gọi <b>một</b> constructor khác (this hoặc super) và phải ở dòng đầu. Đã chạy kiểm chứng.'),
...WITHCODE('Đoạn code C · Biến static đếm đối tượng (Câu 9)',TPC2C,[
QT('Output của đoạn code C là gì?',
 '1 2 3 3',
 ['3 3 3 3','1 2 3 1','1 1 1 3'],
 ['Sai: <code>id</code> là field instance, mỗi đối tượng có giá trị riêng nên không cùng 3.','Sai: <code>c.n</code> đọc biến static <code>n</code> dùng chung = 3, không phải 1.','Sai: <code>id = ++n</code> cộng dồn trên biến static chung, nên id lần lượt 1, 2, 3.'],
 'Biến static <code>n</code> chỉ có một bản dùng chung (qua <code>K.n</code> hay <code>c.n</code> đều là một biến). Mỗi lần tạo đối tượng tăng n rồi gán vào <code>id</code> riêng. Đã chạy: “1 2 3 3”.')]),
QT('<code>class A { final int x; }</code> không có constructor nào. Điều gì xảy ra?',
 'Lỗi biên dịch: field final phải được gán khi khai báo, trong initializer hoặc mọi constructor',
 ['Biên dịch được; x mặc định bằng 0 và không thể thay đổi về sau','Biên dịch được; giá trị x được gán sau đó bằng một phương thức setter','Biên dịch được nhưng ném lỗi lúc chạy ngay khi tạo đối tượng đầu tiên'],
 ['Sai: field final không được hưởng giá trị mặc định; compiler đòi gán rõ ràng.','Sai: final không cho gán lại sau khi khởi tạo (setter cũng không được).','Sai: lỗi xảy ra lúc biên dịch (“variable x not initialized in the default constructor”).'],
 'Final field phải “gán chắc chắn đúng một lần” trước khi constructor kết thúc. Đã chạy kiểm chứng.')
]);

/* ---------- 3. BỘ NHỚ, VÒNG ĐỜI, BIÊN DỊCH ---------- */
const TPC3A=`class P { int v; }
static void f(P p) { p.v = 5; p = new P(); p.v = 9; }
static void g(int n) { n = 99; }
// main:
P p = new P(); int n = 1;
f(p); g(n);
System.out.println(p.v + " " + n);`;
TOPIC('tp-memory','[Chủ đề] Bộ nhớ, vòng đời đối tượng, biên dịch và thông dịch','10 câu về truyền tham trị, String bất biến, Integer cache, stack/heap, GC, lỗi bộ nhớ, bytecode/JIT và JDK/JRE/JVM.',[
...WITHCODE('Đoạn code A · Truyền tham số (Câu 1)',TPC3A,[
QT('Output của đoạn code A là gì?',
 '5 1',
 ['9 99','9 1','5 99'],
 ['Sai: gán lại tham số <code>p</code> trong <code>f</code> chỉ đổi bản sao tham chiếu, và <code>g</code> không đổi được <code>n</code> của main.','Sai: <code>p = new P()</code> trong <code>f</code> không làm biến <code>p</code> ở main trỏ sang đối tượng mới nên <code>p.v</code> vẫn là 5.','Sai: kiểu nguyên thủy được truyền bản sao giá trị, nên <code>n</code> ở main vẫn là 1.'],
 'Java <b>luôn truyền tham trị</b>. Với đối tượng, giá trị được truyền là bản sao của tham chiếu: <code>p.v = 5</code> sửa đối tượng chung (thấy ở main), còn <code>p = new P()</code> chỉ đổi bản sao nên main không thấy. Đã chạy: “5 1”.')]),
QT('<code>String s = "ab"; s.concat("cd"); s.toUpperCase(); System.out.println(s);</code> in ra gì?',
 'ab',
 ['abcd','AB','ABCD'],
 ['Sai: <code>concat</code> trả về chuỗi mới, không sửa <code>s</code>; kết quả không được gán nên bị bỏ.','Sai: <code>toUpperCase()</code> cũng trả chuỗi mới, không đổi <code>s</code>.','Sai: cả hai lời gọi đều không thay đổi <code>s</code> vì String bất biến.'],
 'String bất biến: mọi phương thức “sửa” đều trả về đối tượng mới. Muốn giữ kết quả phải gán lại: <code>s = s.concat("cd")</code>. Đã chạy kiểm chứng: in “ab”.'),
QT('<code>Integer a=127, b=127, c=128, d=128;</code>. Giá trị của <code>(a==b)</code>, <code>(c==d)</code>, <code>c.equals(d)</code> lần lượt là gì?',
 'true, false, true',
 ['true, true, true','false, false, true','true, false, false'],
 ['Sai: 128 nằm ngoài vùng cache nên <code>c</code> và <code>d</code> là hai đối tượng khác nhau; <code>==</code> là false.','Sai: 127 nằm trong cache (-128..127) nên <code>a == b</code> là true.','Sai: <code>equals</code> so nội dung: 128 bằng 128 → true.'],
 'Boxing dùng <code>Integer.valueOf</code>, cache các giá trị -128..127 nên cùng một đối tượng. Ngoài khoảng đó mỗi lần boxing tạo đối tượng mới. Luôn dùng <code>equals</code> để so sánh wrapper. Đã chạy kiểm chứng.'),
QT('Với biến cục bộ <code>int[] arr = new int[3]</code> trong <code>main</code>, nhận định nào về nơi lưu trữ là đúng?',
 'Biến tham chiếu <code>arr</code> nằm trên stack của <code>main</code>, còn mảng',
 ['Cả <code>arr</code> và mảng nằm trên stack vì khai báo trong phương thức','Cả <code>arr</code> và mảng nằm trên heap vì mảng là đối tượng','<code>arr</code> nằm trên heap còn mảng nằm trên stack để truy cập nhanh'],
 ['Sai: mọi đối tượng (kể cả mảng) nằm trên heap.','Sai: biến cục bộ, kể cả biến tham chiếu, nằm trên stack khung của phương thức.','Sai: đảo ngược hoàn toàn.'],
 'Stack chứa biến cục bộ và khung phương thức; heap chứa mọi đối tượng. Biến tham chiếu chỉ giữ địa chỉ tới đối tượng trên heap.'),
QT('Hai đối tượng A và B tham chiếu lẫn nhau (<code>a.other = b; b.other = a;</code>) rồi các biến cục bộ <code>a</code>, <code>b</code> đều bị gán null. Nhận định nào đúng?',
 'Cả hai đủ điều kiện bị thu hồi, vì GC dựa trên khả năng truy cập từ GC root chứ không đếm số tham chiếu',
 ['Không đối tượng nào bị thu hồi vì chúng vẫn còn tham chiếu lẫn nhau','Chỉ một trong hai bị thu hồi, đối tượng còn lại được giữ bởi tham chiếu của đối tượng kia','Cả hai đủ điều kiện nhưng chỉ bị thu hồi sau khi chương trình gọi <code>System.gc()</code>'],
 ['Sai: đó là hạn chế của GC đếm tham chiếu; JVM không dùng cách đó mà xét khả năng truy cập.','Sai: khi không còn đường từ root, cả hai cùng không truy cập được.','Sai: <code>System.gc()</code> chỉ là gợi ý; đối tượng không truy cập được đã đủ điều kiện, và JVM tự thu hồi khi cần.'],
 'GC xét <b>reachability</b> từ GC root (biến cục bộ, static…). Vòng tham chiếu cô lập vẫn bị thu hồi.'),
QT('Đoạn mã nào dẫn tới <code>StackOverflowError</code> và đoạn nào dẫn tới <code>OutOfMemoryError</code>?',
 'Đệ quy không điều kiện dừng → StackOverflowError (hết stack)',
 ['Đệ quy không điều kiện dừng → OutOfMemoryError; thêm mãi vào danh sách → StackOverflowError','Cả hai đều gây <code>OutOfMemoryError</code> vì cùng là hết bộ nhớ','Cả hai đều gây <code>StackOverflowError</code> vì đều làm tràn vùng nhớ'],
 ['Sai: đảo ngược. Mỗi lời gọi đệ quy thêm một khung vào stack nên tràn stack.','Sai: hai lỗi khác nhau tùy vùng nhớ bị cạn.','Sai: tích lũy đối tượng làm đầy heap, không phải stack.'],
 'Mỗi lời gọi phương thức tạo khung trên stack (kích thước nhỏ, hữu hạn) → đệ quy vô hạn gây <code>StackOverflowError</code>. Heap cạn do giữ quá nhiều đối tượng → <code>OutOfMemoryError</code>.'),
QT('Phát biểu nào mô tả đúng cách chương trình Java được thực thi?',
 '<code>javac</code> biên dịch mã nguồn thành bytecode',
 ['<code>javac</code> biên dịch thẳng ra mã máy của hệ điều hành; JVM chỉ cấp phát bộ nhớ và dọn rác','JVM đọc file <code>.java</code> và thông dịch từng dòng; <code>javac</code> chỉ kiểm tra cú pháp','Bytecode chứa lệnh riêng của từng hệ điều hành nên mỗi nền tảng phải biên dịch lại'],
 ['Sai: <code>javac</code> sinh bytecode, không phải mã máy.','Sai: JVM thực thi bytecode (<code>.class</code>), không đọc <code>.java</code>.','Sai: bytecode độc lập nền tảng; JVM mới là phần phụ thuộc hệ điều hành.'],
 'Quy trình: <code>.java</code> → javac → <code>.class</code> (bytecode) → JVM (thông dịch + JIT) → mã máy. Nhờ vậy cùng một <code>.class</code> chạy trên nhiều nền tảng.'),
QT('Quan hệ giữa JDK, JRE và JVM là gì?',
 'JDK gồm JRE cộng công cụ phát triển (javac…)',
 ['JRE gồm JDK cộng thư viện; JDK gồm JVM cộng trình biên dịch','JVM gồm JRE và JDK; ba thành phần này chạy song song','JDK, JRE, JVM là ba tên gọi khác nhau của cùng một thành phần'],
 ['Sai: đảo quan hệ bao hàm; JRE nằm bên trong JDK.','Sai: JVM là thành phần nhỏ nhất, nằm trong JRE chứ không chứa JRE.','Sai: ba thành phần khác nhau với vai trò khác nhau.'],
 'Lồng nhau: JDK ⊃ JRE ⊃ JVM. Chỉ cần chạy chương trình thì cần JRE; muốn biên dịch thì cần JDK.'),
QT('Phát biểu nào đúng về giá trị mặc định?',
 'Field có giá trị mặc định (0, false, null) còn biến cục bộ phải được gán trước khi dùng',
 ['Cả field lẫn biến cục bộ đều có giá trị mặc định khi không khởi tạo tường minh','Chỉ field kiểu tham chiếu mới có mặc định (null), field nguyên thủy phải khởi tạo','Biến cục bộ có giá trị mặc định còn field bắt buộc phải khởi tạo'],
 ['Sai: biến cục bộ không có mặc định (“variable might not have been initialized”).','Sai: field nguyên thủy cũng có mặc định (0, false…).','Sai: ngược lại hoàn toàn.'],
 'Field của lớp/đối tượng được JVM khởi tạo mặc định (0, false, null). Biến cục bộ thì không, và compiler từ chối đọc khi chưa gán chắc chắn. Đã chạy kiểm chứng cả hai.'),
QT('Gán <code>obj = null</code> có ý nghĩa gì?',
 'Chỉ gỡ tham chiếu; đối tượng đủ điều kiện thu hồi khi không còn tham chiếu nào khác',
 ['Đối tượng bị hủy ngay lập tức và toàn bộ bộ nhớ của nó được trả về hệ điều hành','Phương thức <code>finalize()</code> được gọi ngay lập tức để hủy đối tượng đó','Đối tượng được chuyển từ heap sang stack để dọn dần ở các lần gọi sau'],
 ['Sai: không có hủy tức thì; chỉ khi GC chạy mới thu hồi.','Sai: <code>finalize()</code> đã lỗi thời và không được đảm bảo gọi tức thì.','Sai: không có cơ chế chuyển đối tượng từ heap sang stack.'],
 'Java không có “free” thủ công. Gán null chỉ cắt một tham chiếu. Khi không còn đường truy cập, GC sẽ thu hồi vào thời điểm nó thấy phù hợp.')
]);
