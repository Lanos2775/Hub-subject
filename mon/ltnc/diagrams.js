/* Sơ đồ lớp đáp án. Mỗi hàng là một mảng thẻ; {sp:n} chèn khoảng trống n px. Vị trí x,y được tính tự động. */
const C=(id,kind,name,fields=[],methods=[],info)=>N(id,kind,name,0,0,fields,methods,info);
const M=(ex,fex=[],mex=[])=>({ex,fex,mex});
function GRID(rows,edges,gx=46,gy=64){
  const nodes=[];let y=0;
  rows.forEach(row=>{
    let x=0,mh=0;
    row.forEach(it=>{
      if(it.sp){x+=it.sp;return}
      const b=umlBox(it);it.x=x;it.y=y;x+=b.w+gx;mh=Math.max(mh,b.h);nodes.push(it)});
    y+=mh+gy;
  });
  return {nodes,edges};
}

/* ---- Đề mẫu · Thư viện số ---- */
const UML_S1=GRID([
 [C(1,'abs','User',['- id: String','- name: String'],['+ getRole(): String {abstract}']),{sp:20},C(5,'abs','Resource',['- id: String','- title: String'],['+ open(): void {abstract}']),{sp:40},C(9,'int','Downloadable',[],['+ download(): void'])],
 [C(2,'cls','Reader',[],['+ borrow(r: Resource): void']),C(3,'cls','Librarian',[],['+ manage(r: Resource): void']),{sp:20},C(6,'cls','EBook'),C(7,'cls','Video'),C(8,'cls','PdfDocument')],
 [C(4,'cls','BorrowRecord',['- borrowedAt: Date','- returnedAt: Date']),{sp:260},C(10,'int','AccessPolicy',[],['+ acquire(): boolean','+ release(): void'])]
],[
 E(2,1,'inh'),E(3,1,'inh'),E(6,5,'inh'),E(7,5,'inh'),E(8,5,'inh'),E(6,9,'imp'),E(8,9,'imp'),
 E(4,1,'assoc','*','1'),E(4,5,'assoc','*','1'),E(5,10,'assoc','*','1')
]);

/* ---- DCK 25-26 · Quản lý lớp học thực hành ---- */
const UML_DCK=GRID([
 [C(1,'abs','User',['- id: String','- name: String','- email: String'],['+ getRole(): String']),{sp:150},C(4,'cls','Course',['- courseId: String','- courseName: String'],['+ addStudent(s: Student)','+ addActivity(a: Activity)'])],
 [C(2,'cls','Teacher',[],['+ createActivity()','+ manualGrade()']),C(3,'cls','Student',[],['+ submitWork()','+ viewScores()']),{sp:80},C(5,'abs','LearningActivity',['- id: String','- title: String','- description: String'],['+ getDetails(): String'])],
 [C(6,'cls','Lecture',['- content: String','- attachments: List']),C(7,'abs','GradableActivity',['- deadline: Date'],['+ addSubmission(s: Submission)']),C(13,'cls','Submission',['- id: String','- submittedAt: DateTime','- content: String','- score: Double'],['+ setScore(s: double)'])],
 [C(10,'int','AutoGradable',[],['+ autoGrade(s: Submission): double']),C(8,'cls','CodingExercise',['- testCases: List'],['+ autoGrade(s): double']),C(9,'abs','Exam',['- durationMinutes: int'],['+ getExamType(): String'])],
 [{sp:260},C(11,'cls','MultipleChoiceExam',['- answerKey: Map'],['+ autoGrade(s): double']),C(12,'cls','EssayExam',['- rubric: String'],['+ manualGrade(s, score)'])]
],[
 E(2,1,'inh'),E(3,1,'inh'),E(4,2,'assoc','*','1','phụ trách'),E(4,3,'assoc','*','*'),E(4,5,'comp','1','*'),
 E(6,5,'inh'),E(7,5,'inh'),E(8,7,'inh'),E(9,7,'inh'),E(11,9,'inh'),E(12,9,'inh'),
 E(8,10,'imp'),E(11,10,'imp'),E(7,13,'comp','1','*'),E(13,3,'assoc','*','1')
],40,56);

/* ---- Đề tự tạo 1 · Quản lý hội thảo ---- */
const UML_TT1=GRID([
 [C(1,'cls','Organizer',['- id: String','- name: String']),{sp:30},C(2,'cls','Workshop',['- id: String','- name: String']),{sp:30},C(11,'cls','RegistrationService',[],['+ register(a, s): Registration','+ cancel(r: Registration)'])],
 [C(3,'abs','Session',['- id: String','- startsAt: DateTime','- capacity: int'],['+ location(): String {abstract}']),{sp:30},C(7,'int','Recording',[],['+ start(): void','+ stop(): void'])],
 [C(4,'cls','InPersonSession',['- room: String'],['+ location(): String']),C(5,'cls','OnlineSession',['- joinUrl: String'],['+ location(): String']),{sp:20},C(8,'cls','Registration',['- registeredAt: DateTime','- status: Status'])],
 [{sp:360},C(6,'cls','Attendee',['- id: String','- name: String'])]
],[
 E(1,2,'assoc','1','0..*','tổ chức'),E(2,3,'comp','1','1..*'),E(4,3,'inh'),E(5,3,'inh'),E(3,7,'assoc','*','0..1'),
 E(8,3,'assoc','*','1'),E(8,6,'assoc','*','1'),E(11,8,'dep')
]);

/* ---- Đề tự tạo 2 · Quản lý phiếu sửa chữa ---- */
const UML_TT2=GRID([
 [C(1,'abs','User',['- id: String','- name: String']),{sp:150},C(5,'cls','Ticket',['- code: String','- status: Status'],['+ totalCost(): double'])],
 [C(2,'cls','Requester'),C(3,'cls','Technician'),{sp:40},C(6,'cls','StateChange',['- changedAt: DateTime','- newStatus: Status']),{sp:30},C(7,'abs','WorkItem',['- code: String','- status: Status','- approvedAt: DateTime'],['+ cost(): double {abstract}'])],
 [{sp:380},C(8,'cls','CheckItem',[],['+ cost(): double']),C(9,'cls','RepairItem',[],['+ cost(): double']),C(10,'cls','PartItem',['- partCode: String','- quantity: int'],['+ cost(): double']),{sp:20},C(11,'int','ApprovalPolicy',[],['+ canExecute(i: WorkItem): boolean'])]
],[
 E(2,1,'inh'),E(3,1,'inh'),E(5,2,'assoc','*','1','yêu cầu'),E(5,3,'assoc','*','0..1','phân công'),
 E(5,7,'comp','1','1..*'),E(5,6,'comp','1','*'),E(6,1,'assoc','*','1','người cập nhật'),
 E(8,7,'inh'),E(9,7,'inh'),E(10,7,'inh'),E(7,11,'assoc','*','1')
]);

/* ---- Loại đề chỉ vẽ sơ đồ UML: 5 bài trung bình-khá + 6 bài nâng cao ---- */
const UML_E1=GRID([
 [C(5,'cls','Department',['- code: String','- name: String'],[],M('Đơn vị quản lý nhân viên theo phòng ban.',['Mã phòng ban (private).','Tên phòng ban.'])),{sp:40},C(1,'abs','Employee',['- id: String','- name: String'],['+ role(): String {abstract}','+ calcPay(): double {abstract}'],M('Lớp trừu tượng gom thông tin chung của mọi nhân viên.',['Mã định danh nhân viên.','Họ tên nhân viên.'],['Trả về vai trò nhân sự để phân loại khi xuất phiếu.','Phương thức trừu tượng tính thu nhập theo từng loại nhân viên.'])),{sp:40},C(4,'int','Payable',[],['+ calcPay(): double'],M('Hợp đồng chung cho các đối tượng phát sinh khoản chi trả.',[],['Trả về số tiền phải chi trả (áp dụng cho cả nhân viên lẫn phụ cấp).']))],
 [{sp:110},C(2,'cls','FullTimeEmployee',['- baseSalary: double','- bonus: double'],['+ role(): String','+ calcPay(): double'],M('Nhân viên toàn thời gian hưởng lương cứng và thưởng.',['Lương cơ bản hàng tháng.','Khoản thưởng thêm.'],['Ghi đè trả về "FullTime".','Tính tổng baseSalary + bonus.'])),C(3,'cls','PartTimeEmployee',['- hours: int','- hourlyRate: double'],['+ role(): String','+ calcPay(): double'],M('Cộng tác viên tính lương theo số giờ làm.',['Tổng số giờ làm trong kỳ.','Đơn giá mỗi giờ.'],['Ghi đè trả về "PartTime".','Tính hours * hourlyRate.'])),C(6,'cls','ProjectAllowance',['- projectCode: String','- amount: double'],['+ calcPay(): double'],M('Khoản phụ cấp dự án độc lập với cây kế thừa Employee nhưng vẫn chi trả được.',['Mã dự án phát sinh phụ cấp.','Số tiền phụ cấp cố định.'],['Cài đặt Payable để PayrollService cộng gộp đồng nhất.']))],
 [C(8,'int','TaxPolicy',[],['+ calcTax(gross: double): double'],M('Chiến lược tính thuế thu nhập có thể thay đổi quy tắc mà không sửa PayrollService.',[],['Nhận tổng thu nhập trước thuế để trả về tiền thuế phải khấu trừ.'])),{sp:40},C(7,'cls','PayrollService',[],['+ generate(items: List, emp: Employee): Payslip'],M('Dịch vụ tổng hợp thu nhập từ các khoản Payable và xuất phiếu lương.',[],['Nhận danh sách Payable + nhân viên, áp dụng TaxPolicy để tạo Payslip.'])),{sp:40},C(9,'cls','Payslip',['- month: String','- netPay: double'],[],M('Phiếu lương hàng tháng gắn với một nhân viên.',['Kỳ lương (vd: "2026-05").','Thực lĩnh sau khi trừ thuế.']))]
],[
 E(5,1,'aggr','0..1','*','', 'Phòng ban quản lý nhiều nhân viên; khi phòng ban giải thể thì nhân viên vẫn còn để điều chuyển.', '“phòng ban giải thể thì nhân viên vẫn được giữ hồ sơ”'),
 E(2,1,'inh','','','', 'FullTimeEmployee là một loại nhân viên có thêm lương cứng và thưởng.', '“nhân sự (Employee) gồm nhân viên toàn thời gian”'),
 E(3,1,'inh','','','', 'PartTimeEmployee là một loại nhân viên tính lương theo giờ.', '“nhân sự (Employee) gồm … cộng tác viên theo giờ”'),
 E(1,4,'imp','','','', 'Mọi nhân viên đều có khả năng tính thu nhập theo hợp đồng Payable.', '“tuân theo hợp đồng Payable, áp dụng cho cả nhân viên”'),
 E(6,4,'imp','','','', 'ProjectAllowance nằm ngoài cây kế thừa Employee nhưng vẫn cài đặt hợp đồng chi trả.', '“áp dụng … cho cả gói phụ cấp dự án”'),
 E(7,8,'assoc','*','1','', 'PayrollService giữ tham chiếu tới một TaxPolicy (Strategy) để tính thuế.', '“áp dụng chính sách thuế (TaxPolicy)”'),
 E(7,4,'dep','','','', 'PayrollService nhận danh sách Payable làm tham số phương thức generate(...), không lưu làm field.', '“nhận danh sách Payable”'),
 E(7,9,'dep','','','', 'PayrollService tạo và trả về đối tượng Payslip khi xuất lương.', '“để xuất phiếu lương (Payslip)”'),
 E(9,1,'assoc','*','1','', 'Mỗi Payslip gắn với đúng 1 Employee; 1 Employee có * phiếu lương qua các tháng.', '“xuất phiếu lương cho từng nhân viên”')
]);

const UML_E2=GRID([
 [C(1,'cls','Author',['- id: String','- name: String'],[],M('Tác giả sáng tác các đầu sách.',['Mã tác giả.','Tên tác giả.'])),{sp:40},C(2,'cls','BookTitle',['- isbn: String','- title: String'],[],M('Thông tin chung của một đầu sách trong danh mục.',['Mã ISBN định danh đầu sách.','Tên đầu sách.'])),{sp:40},C(3,'cls','BookCopy',['- barcode: String','- status: Status'],[],M('Bản sao vật lý cụ thể trên kệ để cho mượn.',['Mã vạch riêng từng cuốn sách vật lý.','Trạng thái hiện tại (AVAILABLE, BORROWED...).']))],
 [C(4,'cls','Reader',['- id: String','- name: String'],[],M('Độc giả đăng ký mượn sách tại thư viện.',['Mã thẻ độc giả.','Họ tên độc giả.'])),{sp:30},C(5,'cls','LoanTicket',['- code: String','- borrowedAt: Date'],[],M('Phiếu mượn ghi nhận một lần độc giả đến mượn sách.',['Mã phiếu mượn.','Ngày lập phiếu mượn.'])),{sp:30},C(6,'cls','LoanLine',['- dueDate: Date','- returnedAt: Date'],['+ calcFine(): double'],M('Chi tiết từng cuốn sách trong phiếu mượn (lớp trung gian lưu hạn trả riêng cho từng cuốn).',['Ngày phải trả theo quy định.','Ngày trả thực tế (null nếu chưa trả).'],['Tính tiền phạt quá hạn dựa trên FineRule đang gắn.']))],
 [{sp:260},C(7,'int','FineRule',[],['+ fine(daysLate: int): double'],M('Interface chiến lược tính tiền phạt quá hạn theo từng loại sách.',[],['Nhận số ngày trễ hạn để tính tiền phạt.'])),C(8,'cls','StandardFine',[],['+ fine(daysLate: int): double'],M('Quy tắc phạt cho đầu sách thông thường.',[],['Tính tiền phạt theo đơn giá ngày thường.'])),C(9,'cls','RareBookFine',[],['+ fine(daysLate: int): double'],M('Quy tắc phạt cao hơn dành cho sách hiếm.',[],['Tính tiền phạt theo đơn giá/lũy tiến cho sách hiếm.']))]
],[
 E(1,2,'assoc','1..*','1..*','viết', 'Quan hệ nhiều–nhiều giữa tác giả và đầu sách.', '“tác giả viết một hoặc nhiều đầu sách; một đầu sách có thể nhiều tác giả”'),
 E(2,3,'comp','1','0..*','', 'Đầu sách sở hữu các bản sao vật lý; xóa đầu sách thì các bản sao bị hủy theo.', '“xóa đầu sách thì toàn bộ bản sao … cũng bị hủy theo”'),
 E(4,5,'assoc','1','0..*','lập', 'Độc giả lập nhiều phiếu mượn theo thời gian; mỗi phiếu thuộc 1 độc giả.', '“Độc giả (Reader) lập các phiếu mượn”'),
 E(5,6,'comp','1','1..*','', 'Phiếu mượn chứa tối thiểu một dòng mượn và dòng mượn gắn chặt vòng đời với phiếu.', '“gồm tối thiểu một dòng mượn … gắn chặt vòng đời với phiếu”'),
 E(6,3,'assoc','*','1','', 'Mỗi dòng mượn gắn với đúng 1 bản sao vật lý được mượn.', '“dòng mượn gắn với một bản sao vật lý”'),
 E(6,7,'assoc','*','1','', 'Mỗi dòng mượn gắn 1 quy tắc tính phạt quá hạn.', '“mỗi dòng mượn áp dụng một quy tắc tính phạt”'),
 E(8,7,'imp','','','', 'StandardFine cài đặt quy tắc phạt sách thường theo hợp đồng FineRule.', '“quy tắc tính phạt (FineRule) gồm phạt sách thường”'),
 E(9,7,'imp','','','', 'RareBookFine cài đặt quy tắc phạt sách hiếm theo hợp đồng FineRule.', '“quy tắc tính phạt (FineRule) gồm … phạt sách hiếm”')
]);

const UML_E3=GRID([
 [C(1,'abs','MenuItem',['- id: String','- name: String','- price: double'],['+ prepMinutes(): int {abstract}'],M('Lớp trừu tượng đại diện món trong thực đơn.',['Mã món.','Tên món hiển thị cho khách.','Đơn giá món.'],['Thời gian chuẩn bị ước tính (tùy từng loại món).'])),{sp:40},C(4,'cls','OrderItem',['- quantity: int','- note: String'],['+ subtotal(): double'],M('Từng dòng món trong một đơn đặt món.',['Số lượng đặt.','Ghi chú riêng cho bếp (ít cay, không đá...).'],['Tính tiền mục này = quantity × price của MenuItem.'])),{sp:40},C(5,'cls','Order',['- id: String','- status: Status'],['+ total(): double'],M('Đơn đặt món tại bàn của khách.',['Mã đơn.','Trạng thái đơn (WAITING, COOKING, DONE).'],['Cộng tổng tiền các OrderItem.']))],
 [C(2,'cls','Dish',['- cookTime: int'],['+ prepMinutes(): int'],M('Món ăn chế biến tại bếp nóng.',['Thời gian nấu dự kiến (phút).'],['Trả về cookTime.'])),C(3,'cls','Beverage',['- volumeMl: int'],['+ prepMinutes(): int'],M('Đồ uống pha chế tại quầy bar.',['Dung tích ly (ml).'],['Trả về thời gian pha chế chuẩn.'])),{sp:20},C(6,'cls','Table',['- number: int','- seats: int'],[],M('Bàn ăn tại nhà hàng.',['Số hiệu bàn.','Số ghế ngồi của bàn.'])),C(7,'cls','Waiter',['- id: String','- name: String'],[],M('Nhân viên phục vụ phụ trách đơn.',['Mã nhân viên.','Tên nhân viên.']))],
 [{sp:140},C(8,'cls','KitchenDispatcher',[],['+ subscribe(o: KitchenObserver)','+ notifyAll(ord: Order)'],M('Bộ điều phối phát thông báo khi có đơn mới tới các màn hình (Subject trong Observer).',[],['Đăng ký thêm màn hình bếp nhận thông báo.','Đẩy thông tin Order tới toàn bộ KitchenObserver đã đăng ký.'])),{sp:40},C(9,'int','KitchenObserver',[],['+ update(ord: Order): void'],M('Giao diện Observer để tách KitchenDispatcher khỏi từng màn hình cụ thể.',[],['Nhận thông báo khi có đơn mới cần chế biến.'])),C(10,'cls','HotKitchenScreen',[],['+ update(ord: Order): void'],M('Màn hình hiển thị món ăn cho khu bếp nóng.',[],['Lọc và hiển thị các món Dish trong Order.'])),C(11,'cls','BarScreen',[],['+ update(ord: Order): void'],M('Màn hình hiển thị đồ uống cho quầy pha chế.',[],['Lọc và hiển thị các món Beverage trong Order.']))]
],[
 E(2,1,'inh','','','', 'Dish là một loại MenuItem có thời gian nấu riêng.', '“món (MenuItem) chia thành món ăn (Dish)”'),
 E(3,1,'inh','','','', 'Beverage là một loại MenuItem có dung tích riêng.', '“món (MenuItem) chia thành … đồ uống (Beverage)”'),
 E(4,1,'assoc','*','1','', 'Mỗi mục đặt gắn với đúng 1 món trong thực đơn.', '“mục đặt … gắn với một món”'),
 E(5,4,'comp','1','1..*','', 'Đơn gồm ít nhất 1 mục đặt; hủy đơn thì các mục đặt bị xóa theo.', '“gồm một hoặc nhiều mục đặt … sẽ bị xóa theo nếu đơn bị hủy”'),
 E(5,6,'assoc','*','1','', 'Mỗi đơn đặt món thuộc về 1 bàn tại nhà hàng.', '“Khách tại bàn (Table) tạo đơn”'),
 E(5,7,'assoc','*','0..1','', 'Mỗi đơn có tối đa 1 nhân viên phục vụ phụ trách.', '“có thể có tối đa một nhân viên phục vụ”'),
 E(8,9,'assoc','1','*','', 'KitchenDispatcher giữ danh sách các KitchenObserver đã đăng ký (Observer).', '“thông báo đồng loạt tới các màn hình theo dõi”'),
 E(8,5,'dep','','','', 'KitchenDispatcher nhận Order làm tham số trong notifyAll(ord) để đẩy sang màn hình.', '“khi đơn sẵn sàng … thông báo tới các màn hình”'),
 E(10,9,'imp','','','', 'HotKitchenScreen cài đặt giao diện KitchenObserver.', '“màn hình theo dõi (KitchenObserver) gồm màn hình bếp nóng”'),
 E(11,9,'imp','','','', 'BarScreen cài đặt giao diện KitchenObserver.', '“màn hình theo dõi (KitchenObserver) gồm … quầy pha chế”')
]);

const UML_E4=GRID([
 [C(1,'abs','Account',['- id: String','- fullName: String'],[],M('Tài khoản chung của người dùng hệ thống thi.',['Mã tài khoản.','Họ và tên người dùng.'])),{sp:80},C(4,'cls','Quiz',['- id: String','- title: String'],['+ totalMaxScore(): double'],M('Đề thi được giảng viên biên soạn từ ngân hàng câu hỏi.',['Mã đề thi.','Tiêu đề đề thi.'],['Cộng maxScore() của tất cả câu hỏi trong đề.'])),{sp:60},C(5,'abs','Question',['- id: String','- prompt: String','- points: double'],['+ maxScore(): double {abstract}'],M('Lớp trừu tượng cho mọi câu hỏi trong ngân hàng.',['Mã câu hỏi.','Nội dung câu hỏi.','Điểm tối đa của câu hỏi.'],['Trả về điểm tối đa (hoặc tính theo tiêu chí riêng).']))],
 [C(2,'cls','Instructor',[],['+ createQuiz(): Quiz'],M('Giảng viên biên soạn đề thi.',[],['Tạo đề thi mới từ các Question có sẵn.'])),C(3,'cls','Student',[],['+ startQuiz(q: Quiz): Attempt'],M('Sinh viên tham gia làm bài thi.',[],['Bắt đầu một lượt làm bài Attempt cho Quiz.'])),{sp:20},C(8,'cls','Attempt',['- startedAt: DateTime','- submittedAt: DateTime'],[],M('Một lượt làm bài của sinh viên đối với một đề thi.',['Thời điểm bắt đầu làm bài.','Thời điểm nộp bài.'])),C(6,'cls','McqQuestion',['- correctKey: String'],['+ maxScore(): double','+ autoScore(ans: String): double'],M('Câu hỏi trắc nghiệm có thể chấm tự động.',['Đáp án đúng để đối chiếu.'],['Trả điểm tối đa.','So sánh câu trả lời với correctKey để chấm tự động.'])),C(7,'cls','EssayQuestion',['- rubric: String'],['+ maxScore(): double'],M('Câu hỏi tự luận cần giảng viên chấm tay.',['Thang điểm/tiêu chí chấm tự luận.'],['Trả điểm tối đa.']))],
 [{sp:260},C(9,'cls','AnswerRecord',['- answerText: String','- score: double'],[],M('Câu trả lời của sinh viên cho từng câu hỏi trong một Attempt.',['Nội dung/lựa chọn trả lời của sinh viên.','Điểm ghi nhận cho câu trả lời này.'])),{sp:40},C(10,'int','AutoScorable',[],['+ autoScore(ans: String): double'],M('Hợp đồng dành riêng cho các loại câu hỏi hỗ trợ chấm tự động.',[],['Nhận chuỗi câu trả lời và trả về điểm đạt được.'])),C(11,'cls','GradingService',[],['+ gradeAuto(a: Attempt): double'],M('Dịch vụ chấm điểm tự động trên một lượt làm bài.',[],['Duyệt các AnswerRecord trong Attempt và gọi AutoScorable để tính tổng điểm tự động.']))]
],[
 E(2,1,'inh','','','', 'Instructor là một loại Account.', '“Tài khoản hệ thống (Account) gồm giảng viên”'),
 E(3,1,'inh','','','', 'Student là một loại Account.', '“Tài khoản hệ thống (Account) gồm … sinh viên”'),
 E(2,4,'assoc','1','0..*','tạo', 'Giảng viên tạo và sở hữu nhiều đề thi.', '“Giảng viên tạo nhiều đề thi (Quiz)”'),
 E(4,5,'aggr','0..*','1..*','', 'Đề thi tập hợp các câu hỏi từ ngân hàng chung; câu hỏi dùng lại được giữa nhiều đề.', '“câu hỏi vẫn dùng lại được ở nhiều đề khác nhau”'),
 E(6,5,'inh','','','', 'McqQuestion là một loại câu hỏi.', '“Câu hỏi gồm trắc nghiệm (McqQuestion)”'),
 E(7,5,'inh','','','', 'EssayQuestion là một loại câu hỏi.', '“Câu hỏi gồm … tự luận (EssayQuestion)”'),
 E(6,10,'imp','','','', 'Chỉ câu hỏi trắc nghiệm cài đặt giao diện chấm tự động.', '“chỉ câu trắc nghiệm hỗ trợ chấm tự động qua giao diện AutoScorable”'),
 E(8,3,'assoc','*','1','', 'Mỗi lượt làm bài thuộc về đúng 1 sinh viên.', '“Khi sinh viên làm một đề thi, hệ thống tạo lượt làm bài”'),
 E(8,4,'assoc','*','1','', 'Mỗi lượt làm bài thực hiện trên 1 đề thi cụ thể.', '“sinh viên làm một đề thi”'),
 E(8,9,'comp','1','0..*','', 'Lượt làm bài sở hữu chặt các câu trả lời bên trong.', '“chứa các câu trả lời gắn chặt vòng đời với lượt làm bài”'),
 E(9,5,'assoc','*','1','', 'Mỗi câu trả lời ứng với đúng 1 câu hỏi trong đề.', '“mỗi câu trả lời ứng với một câu hỏi”'),
 E(11,8,'dep','','','', 'GradingService nhận Attempt làm tham số trong gradeAuto(a).', '“GradingService nhận Attempt để tổng hợp điểm”'),
 E(11,10,'dep','','','', 'GradingService chấm điểm thông qua hợp đồng interface AutoScorable (DIP).', '“tổng hợp điểm qua AutoScorable”')
]);

const UML_E5=GRID([
 [C(1,'cls','SmartHome',['- name: String'],[],M('Ngôi nhà thông minh chứa toàn bộ hệ thống phòng.',['Tên ngôi nhà / căn hộ.'])),{sp:40},C(2,'cls','Room',['- name: String'],[],M('Phòng vật lý bên trong ngôi nhà.',['Tên phòng (Phòng khách, Phòng ngủ...).'])),{sp:40},C(3,'abs','SmartDevice',['- id: String','- powerOn: boolean'],['+ toggle(): void'],M('Lớp trừu tượng cho mọi thiết bị IoT trong nhà.',['Mã thiết bị.','Trạng thái bật/tắt nguồn.'],['Đảo trạng thái bật/tắt của thiết bị.'])),{sp:40},C(7,'int','Adjustable',[],['+ setLevel(v: int): void'],M('Interface cho các thiết bị cho phép điều chỉnh mức độ (độ sáng, nhiệt độ...).',[],['Đặt mức giá trị hoạt động cho thiết bị.']))],
 [{sp:160},C(4,'cls','SmartLight',['- brightness: int'],['+ setLevel(v: int): void'],M('Đèn thông minh điều chỉnh được độ sáng.',['Độ sáng hiện tại (0–100%).'],['Cài đặt độ sáng qua interface Adjustable.'])),C(5,'cls','AirConditioner',['- targetTemp: int'],['+ setLevel(v: int): void'],M('Điều hòa điều chỉnh được nhiệt độ mục tiêu.',['Nhiệt độ cài đặt (°C).'],['Đổi nhiệt độ mục tiêu qua interface Adjustable.'])),C(6,'cls','MotionSensor',['- sensitivity: int'],['+ triggered(): boolean'],M('Cảm biến chuyển động chỉ đọc tín hiệu, không điều chỉnh mức qua Adjustable.',['Độ nhạy cảm biến.'],['Kiểm tra có phát hiện chuyển động hay không.']))],
 [C(8,'cls','AutomationScene',['- name: String'],[],M('Kịch bản tự động hóa (vd: “Về nhà”, “Đi ngủ”).',['Tên kịch bản tự động.'])),{sp:40},C(9,'cls','SceneAction',['- command: String','- value: int'],['+ run(): void'],M('Từng bước hành động bên trong một kịch bản.',['Tên lệnh thực thi (ON, OFF, SET_LEVEL).','Giá trị tham số kèm theo lệnh.'],['Thực thi lệnh lên SmartDevice gắn kèm.'])),{sp:40},C(10,'cls','SceneRunner',[],['+ execute(s: AutomationScene): void'],M('Bộ thực thi chạy toàn bộ kịch bản tự động.',[],['Nhận AutomationScene và lần lượt chạy từng SceneAction.']))]
],[
 E(1,2,'comp','1','1..*','', 'Ngôi nhà sở hữu vật lý các phòng; xóa nhà thì phòng mất theo.', '“nếu xóa nhà thì các phòng bên trong không còn tồn tại”'),
 E(2,3,'aggr','0..1','*','', 'Phòng chứa các thiết bị nhưng thiết bị có vòng đời độc lập.', '“nếu chuyển phòng thì thiết bị vẫn tồn tại độc lập”'),
 E(4,3,'inh','','','', 'SmartLight là một loại thiết bị thông minh.', '“thiết bị (SmartDevice) gồm đèn thông minh”'),
 E(5,3,'inh','','','', 'AirConditioner là một loại thiết bị thông minh.', '“thiết bị (SmartDevice) gồm … điều hòa”'),
 E(6,3,'inh','','','', 'MotionSensor là một loại thiết bị thông minh.', '“thiết bị (SmartDevice) gồm … cảm biến chuyển động”'),
 E(4,7,'imp','','','', 'Đèn thông minh hỗ trợ chỉnh độ sáng qua Adjustable.', '“Chỉ đèn và điều hòa cho phép điều chỉnh mức độ qua giao diện Adjustable”'),
 E(5,7,'imp','','','', 'Điều hòa hỗ trợ chỉnh nhiệt độ qua Adjustable (MotionSensor không cài).', '“Chỉ đèn và điều hòa cho phép điều chỉnh mức độ qua giao diện Adjustable”'),
 E(8,9,'comp','1','1..*','', 'Kịch bản sở hữu chặt danh sách hành động bên trong.', '“gồm một hoặc nhiều hành động gắn chặt vòng đời với kịch bản”'),
 E(9,3,'assoc','*','1','', 'Mỗi hành động trong kịch bản nhắm tới 1 thiết bị cụ thể.', '“mỗi hành động điều khiển một thiết bị”'),
 E(10,8,'dep','','','', 'SceneRunner nhận AutomationScene làm tham số để chạy kịch bản.', '“bộ thực thi (SceneRunner) nhận kịch bản để chạy”')
]);

const UML_U1=GRID([
 [C(1,'abs','User',['- id: String','- name: String'],['+ role(): String {abstract}'],M('Lớp trừu tượng gom định danh và tên chung cho mọi tài khoản khách sạn.',['Mã người dùng.','Họ tên người dùng.'],['Trả về vai trò của người dùng (lớp con bắt buộc cài đặt).'])),{sp:80},C(4,'cls','Booking',['- code: String','- checkIn: Date','- checkOut: Date','- status: Status'],['+ totalAmount(): double'],M('Đơn đặt phòng trung tâm kết nối khách, phòng, thanh toán và chính sách giá.',['Mã đơn đặt phòng.','Ngày nhận phòng.','Ngày trả phòng.','Trạng thái đơn (CONFIRMED, CHECKED_IN...).'],['Tính tổng tiền dựa trên PricingPolicy theo hợp đồng Billable.'])),{sp:40},C(9,'int','Billable',[],['+ totalAmount(): double'],M('Hợp đồng tính tiền để bộ phận kế toán xử lý chung các đối tượng có phát sinh hóa đơn.',[],['Trả về tổng số tiền cần thanh toán.']))],
 [C(2,'cls','Guest',['- phone: String'],['+ role(): String'],M('Khách hàng đặt phòng.',['Số điện thoại liên hệ của khách.'],['Trả về "Guest".'])),C(3,'cls','Receptionist',[],['+ role(): String','+ checkIn(b: Booking)'],M('Nhân viên lễ tân làm thủ tục nhận/trả phòng.',[],['Trả về "Receptionist".','Thực hiện check-in cho đơn Booking.'])),{sp:20},C(5,'cls','Payment',['- paidAt: DateTime','- amount: double'],[],M('Khoản thanh toán thuộc về một đơn đặt phòng.',['Thời điểm thanh toán.','Số tiền đã trả.'])),{sp:20},C(10,'int','PricingPolicy',[],['+ compute(b: Booking): double'],M('Chiến lược tính giá phòng (ngày thường, cuối tuần, mùa cao điểm...).',[],['Nhận đơn Booking để tính tổng tiền theo quy tắc giá.']))],
 [{sp:180},C(6,'abs','Room',['- roomNumber: String','- basePrice: double'],['+ nightlyRate(): double {abstract}'],M('Lớp trừu tượng đại diện phòng khách sạn.',['Số phòng vật lý.','Giá gốc mỗi đêm.'],['Trả về giá thực tế mỗi đêm tùy hạng phòng.']))],
 [{sp:120},C(7,'cls','StandardRoom',[],['+ nightlyRate(): double'],M('Phòng tiêu chuẩn tính giá theo giá gốc.',[],['Trả về basePrice.'])),C(8,'cls','SuiteRoom',['- hasLounge: boolean'],['+ nightlyRate(): double'],M('Phòng hạng sang có thêm phòng tiếp khách và đơn giá riêng.',['Cho biết có phòng chờ riêng hay không.'],['Tính đơn giá đêm cho hạng Suite.']))]
],[
 E(2,1,'inh','','','', 'Guest là một loại người dùng hệ thống khách sạn.', '“người dùng gồm khách hàng (Guest)”'),
 E(3,1,'inh','','','', 'Receptionist là một loại người dùng hệ thống khách sạn.', '“người dùng gồm … lễ tân (Receptionist)”'),
 E(4,9,'imp','','','', 'Booking cài đặt hợp đồng tính tiền Billable.', '“cài đặt hợp đồng tính tiền (Billable)”'),
 E(4,2,'assoc','*','1','đặt bởi', 'Mỗi đơn gắn với đúng 1 khách hàng.', '“gắn với một khách hàng”'),
 E(4,5,'comp','1','0..*','', 'Các lần thanh toán gắn chặt vòng đời với đơn đặt phòng.', '“nhiều lần thanh toán (Payment) gắn chặt vòng đời với đơn”'),
 E(4,6,'assoc','*','1..*','', 'Mỗi đơn gắn với một hoặc nhiều phòng.', '“từ một phòng (Room) trở lên”'),
 E(4,10,'assoc','*','1','', 'Mỗi đơn áp dụng 1 chính sách tính giá.', '“áp dụng một chính sách tính giá (PricingPolicy)”'),
 E(7,6,'inh','','','', 'StandardRoom là một loại phòng với cách tính giá riêng.', '“Phòng gồm phòng thường (StandardRoom)”'),
 E(8,6,'inh','','','', 'SuiteRoom là một loại phòng hạng sang với cách tính giá riêng.', '“Phòng gồm … phòng hạng sang (SuiteRoom)”')
]);

const UML_U2=GRID([
 [C(1,'abs','Vehicle',['- plateNo: String','- capacityKg: double'],['+ maxRangeKm(): double {abstract}'],M('Lớp trừu tượng chung cho các phương tiện giao hàng.',['Biển số xe.','Tải trọng tối đa (kg).'],['Tầm hoạt động tối đa mỗi lần nạp nhiên liệu/pin.'])),{sp:100},C(4,'cls','Driver',['- id: String','- name: String','- licenseNo: String'],[],M('Tài xế giao hàng.',['Mã tài xế.','Họ tên tài xế.','Số bằng lái.'])),{sp:60},C(8,'int','Trackable',[],['+ currentLocation(): String'],M('Giao diện cho phép truy vấn vị trí GPS hiện tại.',[],['Trả về tọa độ/vị trí hiện tại.']))],
 [C(2,'cls','Motorbike',[],['+ maxRangeKm(): double'],M('Xe máy giao hàng nội thành.',[],['Trả về tầm hoạt động của xe máy.'])),C(3,'cls','Truck',['- axleCount: int'],['+ maxRangeKm(): double','+ currentLocation(): String'],M('Xe tải chở hàng nặng có hỗ trợ định vị.',['Số trục bánh của xe tải.'],['Trả về tầm hoạt động của xe tải.','Cài đặt Trackable trả vị trí xe tải.'])),{sp:20},C(5,'cls','Shipment',['- trackingCode: String','- status: Status'],['+ totalWeight(): double','+ currentLocation(): String'],M('Đơn vận chuyển chứa các kiện hàng và theo dõi được vị trí.',['Mã vận đơn tra cứu.','Trạng thái giao hàng.'],['Cộng khối lượng các Parcel bên trong.','Cài đặt Trackable trả vị trí hiện tại của đơn.']))],
 [{sp:200},C(6,'cls','Parcel',['- code: String','- weightKg: double'],[],M('Kiện hàng vật lý thuộc về một đơn vận chuyển.',['Mã kiện hàng.','Khối lượng kiện (kg).'])),C(9,'int','RoutingStrategy',[],['+ estimateMinutes(s: Shipment): int'],M('Chiến lược định tuyến ước lượng thời gian giao.',[],['Nhận Shipment và trả về số phút dự kiến.'])),C(7,'cls','DispatchService',[],['+ assign(s: Shipment, d: Driver)'],M('Bộ phận điều phối phân công tài xế giao đơn.',[],['Phân công Driver phụ trách Shipment.']))]
],[
 E(2,1,'inh','','','', 'Motorbike là một loại phương tiện giao hàng.', '“phương tiện (Vehicle) gồm xe máy (Motorbike)”'),
 E(3,1,'inh','','','', 'Truck là một loại phương tiện giao hàng.', '“phương tiện (Vehicle) gồm … xe tải (Truck)”'),
 E(3,8,'imp','','','', 'Xe tải hỗ trợ theo dõi vị trí hiện tại qua Trackable.', '“Xe tải … hỗ trợ theo dõi vị trí hiện tại (Trackable)”'),
 E(5,8,'imp','','','', 'Đơn vận chuyển hỗ trợ theo dõi vị trí hiện tại qua Trackable.', '“đơn vận chuyển đều hỗ trợ theo dõi vị trí hiện tại (Trackable)”'),
 E(4,1,'assoc','0..1','0..1','lái', 'Tài xế được phân công điều khiển tối đa một phương tiện.', '“phân công điều khiển tối đa một phương tiện”'),
 E(5,4,'assoc','*','0..1','giao bởi', 'Mỗi đơn được giao cho tối đa một tài xế.', '“được giao cho tối đa một tài xế”'),
 E(5,6,'comp','1','1..*','', 'Đơn gồm nhiều kiện hàng phụ thuộc hoàn toàn vòng đời vào đơn.', '“gồm một hoặc nhiều kiện hàng (Parcel) phụ thuộc hoàn toàn vào đơn”'),
 E(7,5,'dep','','','', 'DispatchService nhận Shipment làm tham số để phân công.', '“DispatchService … ước lượng thời gian và phân công đơn”'),
 E(7,9,'assoc','*','1','', 'DispatchService sử dụng chiến lược định tuyến RoutingStrategy.', '“sử dụng chiến lược định tuyến (RoutingStrategy)”')
]);

const UML_U3=GRID([
 [C(1,'abs','Person',['- id: String','- fullName: String','- phone: String'],[],M('Lớp trừu tượng chung cho bệnh nhân và bác sĩ.',['Mã định danh.','Họ và tên.','Số điện thoại liên hệ.'])),{sp:120},C(4,'cls','Appointment',['- id: String','- scheduledAt: DateTime','- status: Status'],['+ start(): void'],M('Lịch hẹn khám kết nối bệnh nhân, bác sĩ, kênh tư vấn và quy tắc phí.',['Mã lịch hẹn.','Thời gian hẹn khám.','Trạng thái lịch hẹn.'],['Bắt đầu phiên tư vấn qua ConsultChannel.'])),{sp:40},C(8,'int','ConsultChannel',[],['+ connect(a: Appointment): void'],M('Interface trừu tượng hóa kênh thực hiện buổi khám.',[],['Kết nối buổi khám cho Appointment.']))],
 [C(2,'cls','Patient',['- birthYear: int'],[],M('Bệnh nhân đặt lịch khám.',['Năm sinh phục vụ hồ sơ y tế.'])),C(3,'cls','Doctor',['- specialty: String'],[],M('Bác sĩ thực hiện tư vấn khám bệnh.',['Chuyên khoa của bác sĩ.'])),{sp:40},C(5,'cls','MedicalRecord',['- diagnosis: String','- createdAt: DateTime'],[],M('Hồ sơ bệnh án gắn chặt với một lịch hẹn.',['Kết luận chẩn đoán bệnh.','Thời điểm tạo hồ sơ.'])),C(9,'cls','VideoCall',[],['+ connect(a: Appointment): void'],M('Kênh khám qua cuộc gọi video trực tuyến.',[],['Thiết lập phòng video call cho buổi hẹn.'])),C(10,'cls','ClinicVisit',['- room: String'],['+ connect(a: Appointment): void'],M('Kênh khám trực tiếp tại phòng khám.',['Số phòng khám trực tiếp.'],['Xếp phòng cho buổi hẹn trực tiếp.']))],
 [{sp:280},C(6,'cls','PrescriptionItem',['- medicine: String','- dosage: String'],[],M('Mục thuốc trong đơn thuộc hồ sơ bệnh án.',['Tên thuốc.','Liều lượng và hướng dẫn sử dụng.'])),{sp:40},C(7,'int','FeePolicy',[],['+ fee(a: Appointment): double'],M('Quy tắc tính phí khám bệnh (theo chuyên khoa, kênh khám...).',[],['Nhận Appointment và trả về mức phí.']))]
],[
 E(2,1,'inh','','','', 'Patient là một người dùng trong hệ thống phòng khám.', '“người dùng (Person) gồm bệnh nhân (Patient)”'),
 E(3,1,'inh','','','', 'Doctor là một người dùng trong hệ thống phòng khám.', '“người dùng (Person) gồm … bác sĩ (Doctor)”'),
 E(4,2,'assoc','*','1','', 'Mỗi lịch hẹn nối với 1 bệnh nhân.', '“Mỗi lịch hẹn (Appointment) nối một bệnh nhân”'),
 E(4,3,'assoc','*','1','', 'Mỗi lịch hẹn nối với 1 bác sĩ.', '“nối một bệnh nhân với một bác sĩ”'),
 E(4,5,'comp','1','0..1','', 'Mỗi lịch hẹn sở hữu tối đa 1 hồ sơ bệnh án gắn chặt vòng đời.', '“có tối đa một hồ sơ bệnh án gắn chặt với lịch hẹn”'),
 E(5,6,'comp','1','0..*','', 'Mỗi hồ sơ bệnh án gồm các mục đơn thuốc gắn với hồ sơ đó.', '“mỗi hồ sơ có thể gồm nhiều mục đơn thuốc”'),
 E(4,8,'assoc','*','1','', 'Mỗi lịch hẹn đi qua 1 kênh tư vấn.', '“đi qua một kênh tư vấn (ConsultChannel)”'),
 E(4,7,'assoc','*','1','', 'Mỗi lịch hẹn áp dụng 1 quy tắc tính phí.', '“áp dụng một quy tắc tính phí (FeePolicy)”'),
 E(9,8,'imp','','','', 'VideoCall là một cài đặt cụ thể của kênh ConsultChannel.', '“kênh tư vấn như gọi video (VideoCall)”'),
 E(10,8,'imp','','','', 'ClinicVisit là một cài đặt cụ thể của kênh ConsultChannel.', '“kênh tư vấn như … khám trực tiếp (ClinicVisit)”')
]);

const UML_U4=GRID([
 [C(1,'cls','Customer',['- id: String','- email: String'],[],M('Khách hàng mua sắm trên hệ thống.',['Mã khách hàng.','Email liên hệ và gửi thông báo đơn.'])),{sp:60},C(2,'cls','Order',['- orderNo: String','- createdAt: DateTime'],['+ total(): double'],M('Đơn hàng tổng hợp các dòng hàng và giảm giá.',['Mã đơn hàng.','Thời điểm đặt hàng.'],['Tính tổng tiền cuối cùng sau giảm giá.'])),{sp:60},C(8,'int','DiscountPolicy',[],['+ discount(o: Order): double'],M('Chiến lược tính số tiền giảm giá cho đơn hàng.',[],['Nhận Order để tính mức giảm giá.']))],
 [{sp:160},C(3,'cls','OrderLine',['- quantity: int','- unitPrice: double'],[],M('Dòng chi tiết gắn số lượng và đơn giá tại thời điểm mua.',['Số lượng mặt hàng đặt mua.','Đơn giá chốt tại thời điểm đặt.'])),{sp:40},C(4,'abs','CatalogItem',['- id: String','- name: String'],['+ price(): double {abstract}'],M('Thành phần chung trong mẫu Composite cho cả sản phẩm lẻ lẫn gói combo.',['Mã mặt hàng.','Tên mặt hàng.'],['Trả về giá bán của mặt hàng hoặc tổng giá gói.'])),{sp:40},C(9,'int','Shippable',[],['+ shippingWeight(): double'],M('Hợp đồng dành cho các mặt hàng vật lý có thể giao vận.',[],['Tính tổng khối lượng vận chuyển.']))],
 [{sp:180},C(5,'cls','SingleProduct',['- unitPrice: double','- weight: double'],['+ price(): double','+ shippingWeight(): double'],M('Sản phẩm đơn lẻ vật lý (Leaf trong Composite).',['Đơn giá sản phẩm.','Khối lượng sản phẩm để tính phí ship.'],['Trả về unitPrice.','Trả về weight.'])),C(6,'cls','Bundle',['- discountRate: double'],['+ add(i: CatalogItem): void','+ price(): double','+ shippingWeight(): double'],M('Gói combo chứa nhiều CatalogItem (Composite).',['Tỷ lệ giảm giá của gói combo.'],['Thêm một mặt hàng con vào combo.','Cộng giá các mục con và áp dụng discountRate.','Cộng khối lượng giao vận các mục con.'])),C(7,'cls','DigitalItem',['- downloadUrl: String','- unitPrice: double'],['+ price(): double'],M('Sản phẩm số giao qua link tải, không giao vận vật lý.',['Đường dẫn tải xuống.','Đơn giá sản phẩm số.'],['Trả về unitPrice.']))]
],[
 E(1,2,'assoc','1','0..*','đặt', 'Khách hàng đặt nhiều đơn hàng.', '“Khách hàng (Customer) đặt nhiều đơn hàng (Order)”'),
 E(2,3,'comp','1','1..*','', 'Đơn hàng sở hữu 1 hoặc nhiều dòng đơn hàng.', '“mỗi đơn gồm một hoặc nhiều dòng đơn hàng (OrderLine)”'),
 E(2,8,'assoc','*','0..1','', 'Đơn hàng áp dụng tối đa 1 chính sách giảm giá.', '“có thể áp dụng tối đa một chính sách giảm giá”'),
 E(3,4,'assoc','*','1','', 'Mỗi dòng đơn hàng tham chiếu tới đúng 1 mặt hàng.', '“dòng đơn hàng tham chiếu tới mặt hàng tương ứng”'),
 E(5,4,'inh','','','', 'SingleProduct là một loại mặt hàng trong danh mục.', '“mặt hàng gồm sản phẩm đơn lẻ (SingleProduct)”'),
 E(6,4,'inh','','','', 'Bundle là một loại mặt hàng (Composite kế thừa Component).', '“mặt hàng gồm … gói combo (Bundle)”'),
 E(7,4,'inh','','','', 'DigitalItem là một loại mặt hàng số.', '“mặt hàng gồm … sản phẩm số (DigitalItem)”'),
 E(6,4,'aggr','0..*','1..*','', 'Gói combo chứa nhiều mặt hàng tồn tại độc lập trong danh mục (Composite).', '“Bundle có thể chứa nhiều CatalogItem khác nhau theo mẫu Composite”'),
 E(5,9,'imp','','','', 'Sản phẩm đơn lẻ hỗ trợ giao vận qua Shippable.', '“Chỉ sản phẩm đơn lẻ và gói combo có thể giao vận (Shippable)”'),
 E(6,9,'imp','','','', 'Gói combo hỗ trợ giao vận qua Shippable (DigitalItem không cài).', '“Chỉ sản phẩm đơn lẻ và gói combo có thể giao vận (Shippable)”')
]);

const UML_U5=GRID([
 [C(1,'abs','Vehicle',['- plate: String'],['+ sizeFactor(): int {abstract}'],M('Lớp trừu tượng đại diện phương tiện gửi xe.',['Biển số xe.'],['Hệ số kích thước phục vụ tính chỗ và tính phí.'])),{sp:100},C(5,'cls','ParkingTicket',['- ticketId: String','- entryTime: DateTime','- exitTime: DateTime'],['+ fee(): double'],M('Vé gửi xe liên kết phương tiện, chỗ đỗ và bảng giá.',['Mã vé đỗ xe.','Giờ xe vào bãi.','Giờ xe ra bãi.'],['Tính phí gửi xe dựa trên TariffRule.'])),{sp:40},C(8,'cls','ParkingLot',['- name: String'],[],M('Bãi đỗ xe sở hữu tập các chỗ đỗ vật lý.',['Tên bãi đỗ xe.']))],
 [C(2,'cls','Motorbike',[],['+ sizeFactor(): int'],M('Xe máy chiếm hệ số kích thước nhỏ.',[],['Trả hệ số kích thước xe máy.'])),C(3,'cls','Car',[],['+ sizeFactor(): int'],M('Ô tô thường.',[],['Trả hệ số kích thước ô tô.'])),C(4,'cls','ElectricCar',['- batteryKwh: double'],['+ sizeFactor(): int','+ charge(kwh: double): double'],M('Ô tô điện có thêm khả năng sạc pin.',['Dung lượng pin (kWh).'],['Trả hệ số kích thước ô tô điện.','Cài đặt Rechargeable tính tiền/năng lượng sạc.'])),{sp:20},C(9,'cls','ParkingSpot',['- code: String','- occupied: boolean'],[],M('Chỗ đỗ vật lý bên trong bãi xe.',['Mã ô đỗ (vd: A-01).','Cho biết ô đỗ đang có xe hay trống.']))],
 [{sp:120},C(6,'int','Rechargeable',[],['+ charge(kwh: double): double'],M('Interface cho phương tiện hỗ trợ sạc điện.',[],['Thực hiện sạc theo số kWh và trả về chi phí/kết quả.'])),{sp:80},C(7,'int','TariffRule',[],['+ calculate(t: ParkingTicket): double'],M('Hợp đồng bảng giá tính phí gửi xe.',[],['Nhận ParkingTicket để tính tiền đỗ xe.'])),C(10,'cls','GateController',[],['+ checkIn(v: Vehicle): ParkingTicket','+ checkOut(t: ParkingTicket): double'],M('Bộ điều khiển cổng xử lý lượt xe vào/ra.',[],['Tạo ParkingTicket mới khi xe vào.','Tính và trả về phí khi xe rời bãi.']))]
],[
 E(2,1,'inh','','','', 'Motorbike là một loại phương tiện gửi xe.', '“phương tiện (Vehicle) gồm xe máy”'),
 E(3,1,'inh','','','', 'Car là một loại phương tiện gửi xe.', '“phương tiện (Vehicle) gồm … ô tô thường”'),
 E(4,1,'inh','','','', 'ElectricCar là một loại phương tiện gửi xe.', '“phương tiện (Vehicle) gồm … ô tô điện”'),
 E(4,6,'imp','','','', 'Riêng ô tô điện hỗ trợ tính năng sạc pin.', '“riêng ô tô điện hỗ trợ sạc pin (Rechargeable)”'),
 E(5,1,'assoc','0..*','1','', 'Mỗi vé đỗ xe ghi nhận 1 phương tiện cụ thể.', '“vé đỗ xe … của một phương tiện”'),
 E(5,9,'assoc','0..*','1','', 'Mỗi vé đỗ xe gắn với 1 chỗ đỗ cụ thể.', '“một phương tiện tại một chỗ đỗ”'),
 E(8,9,'comp','1','1..*','', 'Bãi đỗ xe sở hữu vật lý các chỗ đỗ bên trong.', '“Bãi đỗ xe (ParkingLot) sở hữu một hoặc nhiều chỗ đỗ”'),
 E(5,7,'assoc','*','1','', 'Vé đỗ xe dùng một bảng giá để tính phí.', '“dùng một bảng giá (TariffRule) để tính phí”'),
 E(10,5,'dep','','','', 'GateController tạo và xử lý ParkingTicket qua tham số/giá trị trả về.', '“Bộ điều khiển cổng xử lý nhận xe và trả xe thông qua vé”')
]);

const UML_U6=GRID([
 [C(1,'cls','Cinema',['- id: String','- name: String'],['+ addRoom(r: Room)','+ addMovie(m: Movie)'],M('Cụm rạp quản lý phòng chiếu và danh sách phim đang chiếu.',['Mã cụm rạp.','Tên cụm rạp.'],['Thêm phòng chiếu mới thuộc cụm rạp.','Thêm phim vào lịch chiếu của cụm rạp.'])),{sp:60},C(4,'cls','ReportGenerator',[],['+ exportRevenue(c: Cinema): File'],M('Bộ xuất báo cáo doanh thu cuối ngày.',[],['Lấy dữ liệu từ Cinema để xuất ra tệp báo cáo doanh thu.']))],
 [C(2,'cls','Room',['- code: String','- capacity: int'],[],M('Phòng chiếu vật lý bên trong cụm rạp.',['Mã phòng chiếu.','Số ghế ngồi của phòng.'])),C(3,'cls','Movie',['- id: String','- title: String','- durationMin: int'],[],M('Bộ phim có vòng đời độc lập với từng cụm rạp.',['Mã phim.','Tên phim.','Thời lượng phim (phút).']))],
 [C(5,'cls','Booking',['- id: String','- promoCode: String','- createdAt: DateTime'],['+ totalAmount(): double'],M('Đơn đặt vé gồm nhiều vé ghế.',['Mã đơn đặt vé.','Mã khuyến mãi áp dụng (nếu có).','Thời điểm đặt vé.'],['Tính tổng tiền của các vé trong đơn.'])),{sp:60},C(7,'cls','PromoValidator',[],['+ validateDiscount(b: Booking): double'],M('Bộ kiểm tra mã khuyến mãi cho đơn đặt vé.',[],['Nhận vào Booking để kiểm tra mã giảm giá hợp lệ và trả về số tiền được giảm.']))],
 [C(6,'cls','Ticket',['- seatCode: String','- price: double'],[],M('Vé ghế cụ thể thuộc một đơn đặt vé.',['Mã ghế ngồi (vd: A12).','Giá vé ghế.']))]
],[
 E(1,2,'comp','1','1..*','', 'Cụm rạp sở hữu chặt các phòng chiếu; đóng cửa rạp thì phòng chiếu không còn.', '“cụm rạp đóng cửa, các phòng chiếu vật lý … không còn tồn tại nữa”'),
 E(1,3,'aggr','0..*','0..*','', 'Cụm rạp quản lý phim nhưng phim có vòng đời độc lập để chiếu ở rạp khác.', '“nhưng các bộ phim thì vẫn còn đó để chiếu ở cụm rạp khác”'),
 E(4,1,'dep','','','', 'ReportGenerator lấy thông tin từ Cinema qua tham số phương thức để xuất file.', '“lấy thông tin từ cụm rạp (Cinema) để xuất file doanh thu”'),
 E(5,6,'comp','1','1..*','', 'Đơn đặt vé sở hữu các vé ghế; hủy đơn thì vé bị xóa theo.', '“nếu đơn đặt vé bị hủy thì toàn bộ vé thuộc đơn đó cũng bị xóa theo”'),
 E(7,5,'dep','','','', 'PromoValidator nhận Booking làm tham số để kiểm tra và trả tiền giảm.', '“nhận vào đơn đặt vé (Booking) để kiểm tra … rồi trả về số tiền được giảm”')
]);

/* ---- 5 bài đọc code Java chuyển sang UML (Trung bình -> Khó) ---- */
const UML_C1=GRID([
 [C(1,'cls','Cart',['- items: List'],['+ add(p: Product, qty: int): void','+ total(): double'],M('Giỏ hàng sở hữu chặt các dòng CartItem được tạo bên trong nó.',['Danh sách các CartItem thuộc riêng giỏ hàng.'],['Tạo mới CartItem và thêm vào items (nên là Composition).','Cộng dồn subtotal() của toàn bộ CartItem.'])),{sp:40},C(7,'cls','CheckoutService',['- method: PaymentMethod'],['+ checkout(cart: Cart): Receipt'],M('Dịch vụ thanh toán cộng tác với PaymentMethod, nhận Cart và xuất Receipt.',['Phương thức thanh toán đang cấu hình (Strategy).'],['Tính tổng giỏ, gọi method.pay(...) và trả về Receipt mới.'])),{sp:40},C(4,'int','PaymentMethod',[],['+ pay(amount: double): boolean'],M('Interface chiến lược thanh toán (Strategy).',[],['Thực hiện thanh toán với số tiền cần trả.']))],
 [C(2,'cls','CartItem',['- product: Product','- qty: int'],['+ subtotal(): double'],M('Dòng hàng gắn số lượng với một Product.',['Tham chiếu tới sản phẩm được chọn.','Số lượng sản phẩm.'],['Tính product.getPrice() * qty.'])),C(8,'cls','Receipt',['- id: String','- paidAmount: double'],[],M('Biên lai được tạo và trả về sau khi thanh toán thành công.',['Mã biên lai.','Số tiền đã thanh toán.'])),C(5,'cls','CardPay',['- cardNo: String'],['+ pay(amount: double): boolean'],M('Thanh toán qua thẻ.',['Số thẻ thanh toán.'],['Cài đặt PaymentMethod.'])),C(6,'cls','EWalletPay',['- phone: String'],['+ pay(amount: double): boolean'],M('Thanh toán qua ví điện tử.',['Số điện thoại ví điện tử.'],['Cài đặt PaymentMethod.']))],
 [C(3,'cls','Product',['- sku: String','- price: double'],['+ getPrice(): double'],M('Sản phẩm độc lập trong danh mục cửa hàng.',['Mã SKU định danh sản phẩm (final).','Đơn giá sản phẩm.'],['Trả về price.']))]
],[
 E(1,2,'comp','1','0..*','', 'Cart tự khởi tạo new CartItem(p, qty) và quản lý trọn vòng đời bên trong.', '<code>items.add(new CartItem(p, qty))</code>'),
 E(2,3,'assoc','*','1','', 'CartItem giữ field private final Product product; Product tồn tại độc lập bên ngoài.', '<code>private final Product product;</code>'),
 E(7,4,'assoc','*','1','', 'CheckoutService giữ field private PaymentMethod method (Strategy).', '<code>private PaymentMethod method;</code>'),
 E(7,1,'dep','','','', 'CheckoutService chỉ nhận Cart làm tham số trong checkout(Cart cart), không giữ field Cart.', '<code>public Receipt checkout(Cart cart)</code>'),
 E(7,8,'dep','','','', 'CheckoutService tạo và trả về đối tượng Receipt khi thanh toán thành công.', '<code>return new Receipt("R1", t);</code>'),
 E(5,4,'imp','','','', 'CardPay cài đặt giao diện PaymentMethod.', '<code>class CardPay implements PaymentMethod</code>'),
 E(6,4,'imp','','','', 'EWalletPay cài đặt giao diện PaymentMethod.', '<code>class EWalletPay implements PaymentMethod</code>')
]);

const UML_C2=GRID([
 [{sp:140},C(1,'int','Notifier',[],['+ send(msg: String): void'],M('Giao diện Component chung cho cả lớp gốc và các lớp Decorator.',[],['Gửi thông điệp thông báo.'])),{sp:60},C(6,'cls','AlertManager',['- channel: Notifier'],['+ alertAll(msgs: List): void'],M('Lớp khách dùng Notifier qua interface (DIP) để phát cảnh báo.',['Kênh gửi (có thể đã bọc nhiều lớp Decorator).'],['Duyệt danh sách thông điệp và gọi channel.send(m).']))],
 [C(2,'cls','EmailNotifier',['- address: String'],['+ send(msg: String): void'],M('ConcreteComponent gửi email trực tiếp.',['Địa chỉ email đích (final).'],['Gửi thông báo qua email.'])),{sp:40},C(3,'abs','NotifierDecorator',['# wrappee: Notifier'],['+ send(msg: String): void'],M('Lớp Decorator trừu tượng vừa cài Notifier vừa bọc một Notifier khác.',['Tham chiếu protected final tới đối tượng Notifier được bọc.'],['Ủy quyền mặc định gọi wrappee.send(msg).']))],
 [{sp:140},C(4,'cls','EncryptDecorator',[],['+ send(msg: String): void','+ encrypt(s: String): String {static}'],M('Decorator mã hóa nội dung trước khi chuyển tiếp.',[],['Mã hóa msg rồi gọi super.send(...).','Hàm tiện ích static mã hóa chuỗi.'])),C(5,'cls','RetryDecorator',['- maxRetries: int'],['+ send(msg: String): void'],M('Decorator thử lại nhiều lần khi gửi lỗi.',['Số lần thử lại tối đa.'],['Thử gọi super.send(msg) tối đa maxRetries lần.']))]
],[
 E(2,1,'imp','','','', 'EmailNotifier cài đặt giao diện gốc Notifier.', '<code>class EmailNotifier implements Notifier</code>'),
 E(3,1,'imp','','','', 'NotifierDecorator cài đặt cùng giao diện Notifier để thay thế trong suốt (Decorator).', '<code>abstract class NotifierDecorator implements Notifier</code>'),
 E(3,1,'aggr','0..*','1','', 'NotifierDecorator nhận và bọc một Notifier từ bên ngoài qua constructor.', '<code>protected final Notifier wrappee;</code>'),
 E(4,3,'inh','','','', 'EncryptDecorator mở rộng lớp trừu tượng NotifierDecorator.', '<code>class EncryptDecorator extends NotifierDecorator</code>'),
 E(5,3,'inh','','','', 'RetryDecorator mở rộng lớp trừu tượng NotifierDecorator.', '<code>class RetryDecorator extends NotifierDecorator</code>'),
 E(6,1,'assoc','*','1','', 'AlertManager giữ tham chiếu tới một Notifier bất kỳ (bọc hay không bọc).', '<code>private final Notifier channel;</code>')
]);

const UML_C3=GRID([
 [C(1,'abs','PriceFeed',['- observers: List'],['+ attach(o: PriceObserver): void','# notifyAll(ev: MarketEvent): void'],M('Subject trừu tượng quản lý danh sách PriceObserver trong mẫu Observer.',['Danh sách PriceObserver đã đăng ký.'],['Đăng ký thêm observer theo dõi biến động giá.','Duyệt observers và gọi onPrice(ev).'])),{sp:40},C(3,'int','PriceObserver',[],['+ onPrice(ev: MarketEvent): void'],M('Giao diện Observer nhận sự kiện biến động giá.',[],['Xử lý khi nhận MarketEvent mới.'])),{sp:40},C(6,'cls','MarketEvent',['- symbol: String','- price: double','- timestamp: long'],[],M('Đối tượng sự kiện bất biến mang dữ liệu giá tại một thời điểm.',['Mã cổ phiếu (final).','Giá khớp mới (final).','Mốc thời gian phát sinh (final).']))],
 [C(2,'cls','StockTicker',['- symbol: String','- currentPrice: double'],['+ updatePrice(p: double): void'],M('ConcreteSubject phát MarketEvent mỗi khi giá thay đổi.',['Mã cổ phiếu đang theo dõi.','Giá hiện tại.'],['Cập nhật currentPrice và tạo MarketEvent gọi notifyAll(...).'])),{sp:30},C(4,'cls','ThresholdAlert',['- limit: double'],['+ onPrice(ev: MarketEvent): void'],M('Observer cảnh báo ngay khi giá vượt ngưỡng; không lưu lại MarketEvent.',['Ngưỡng giá cảnh báo (final).'],['Kiểm tra ev.getPrice() >= limit để in cảnh báo.'])),C(5,'cls','LogArchive',['- history: List'],['+ onPrice(ev: MarketEvent): void'],M('Observer lưu lại toàn bộ lịch sử MarketEvent để tra cứu.',['Danh sách lưu trữ các MarketEvent đã nhận.'],['Lưu ev vào history.']))]
],[
 E(2,1,'inh','','','', 'StockTicker kế thừa PriceFeed.', '<code>class StockTicker extends PriceFeed</code>'),
 E(1,3,'aggr','0..*','0..*','', 'PriceFeed tập hợp nhiều PriceObserver đăng ký từ bên ngoài.', '<code>private final List&lt;PriceObserver&gt; observers</code>'),
 E(1,6,'dep','','','', 'PriceFeed chỉ nhận MarketEvent làm tham số trong notifyAll(ev).', '<code>protected void notifyAll(MarketEvent ev)</code>'),
 E(2,6,'dep','','','', 'StockTicker khởi tạo tạm MarketEvent trong updatePrice(p) để phát đi.', '<code>notifyAll(new MarketEvent(symbol, p, System.currentTimeMillis()));</code>'),
 E(3,6,'dep','','','', 'Hợp đồng PriceObserver chỉ nhận MarketEvent qua tham số onPrice(ev).', '<code>void onPrice(MarketEvent ev);</code>'),
 E(4,3,'imp','','','', 'ThresholdAlert cài đặt PriceObserver.', '<code>class ThresholdAlert implements PriceObserver</code>'),
 E(5,3,'imp','','','', 'LogArchive cài đặt PriceObserver.', '<code>class LogArchive implements PriceObserver</code>'),
 E(5,6,'assoc','0..*','0..*','', 'Khác ThresholdAlert, LogArchive lưu hẳn List<MarketEvent> làm field history.', '<code>private final List&lt;MarketEvent&gt; history</code>')
]);

const UML_C4=GRID([
 [C(7,'abs','TaskPlanner',[],['# buildRoot(): TaskNode {abstract}','+ estimate(): double'],M('Creator trừu tượng trong mẫu Factory Method; estimate() gọi buildRoot().',[],['Factory method để lớp con tạo cây TaskNode cụ thể.','Tạo root bằng buildRoot() rồi gọi root.finalCost().'])),{sp:40},C(1,'abs','TaskNode',['# title: String','# policy: CostPolicy'],['+ cost(): double {abstract}','+ finalCost(): double'],M('Component trừu tượng trong Composite kết hợp Template Method finalCost().',['Tên đầu việc (protected final).','Chiến lược điều chỉnh chi phí gắn cho nút.'],['Trả chi phí gốc (abstract).','Template Method (final): gọi policy.apply(cost()).'])),{sp:40},C(4,'int','CostPolicy',[],['+ apply(base: double): double'],M('Interface Strategy điều chỉnh chi phí.',[],['Tính chi phí sau khi áp dụng quy tắc lên base.']))],
 [C(8,'cls','FixedPlanner',[],['# buildRoot(): TaskNode'],M('ConcreteCreator cài đặt buildRoot() để dựng cấu trúc công việc mẫu.',[],['Khởi tạo TaskGroup / SingleTask trả về kiểu TaskNode.'])),{sp:30},C(2,'cls','SingleTask',['- baseCost: double'],['+ cost(): double'],M('Nút lá (Leaf) trong Composite.',['Chi phí cơ bản của đầu việc đơn.'],['Trả về baseCost.'])),C(3,'cls','TaskGroup',['- children: List'],['+ add(t: TaskNode): void','+ cost(): double'],M('Nút nhóm (Composite) chứa nhiều TaskNode con.',['Danh sách các TaskNode con.'],['Thêm một TaskNode vào nhóm.','Cộng dồn cost() của các nút con.'])),C(5,'cls','FlatPolicy',[],['+ apply(base: double): double'],M('Chính sách giữ nguyên chi phí gốc.',[],['Trả về base.'])),C(6,'cls','RushPolicy',['- multiplier: double'],['+ apply(base: double): double'],M('Chính sách nhân hệ số làm gấp.',['Hệ số nhân phụ phí.'],['Trả về base * multiplier.']))]
],[
 E(8,7,'inh','','','', 'FixedPlanner kế thừa TaskPlanner (Factory Method).', '<code>class FixedPlanner extends TaskPlanner</code>'),
 E(7,1,'dep','','','', 'TaskPlanner dùng TaskNode qua kết quả trả về của buildRoot() và estimate().', '<code>protected abstract TaskNode buildRoot();</code>'),
 E(8,3,'dep','','','', 'FixedPlanner trực tiếp tạo new TaskGroup(...) bên trong buildRoot().', '<code>TaskGroup g = new TaskGroup("All", new FlatPolicy());</code>'),
 E(2,1,'inh','','','', 'SingleTask kế thừa TaskNode (Leaf).', '<code>class SingleTask extends TaskNode</code>'),
 E(3,1,'inh','','','', 'TaskGroup kế thừa TaskNode (Composite).', '<code>class TaskGroup extends TaskNode</code>'),
 E(3,1,'aggr','0..*','0..*','', 'TaskGroup chứa nhiều TaskNode con truyền vào qua add(TaskNode t).', '<code>private final List&lt;TaskNode&gt; children</code>'),
 E(1,4,'assoc','*','1','', 'Mỗi TaskNode giữ tham chiếu tới một CostPolicy.', '<code>protected CostPolicy policy;</code>'),
 E(5,4,'imp','','','', 'FlatPolicy cài đặt CostPolicy.', '<code>class FlatPolicy implements CostPolicy</code>'),
 E(6,4,'imp','','','', 'RushPolicy cài đặt CostPolicy.', '<code>class RushPolicy implements CostPolicy</code>')
]);

const UML_C5=GRID([
 [C(7,'cls','UserContext',['- username: String','- admin: boolean'],['+ isAdmin(): boolean'],M('Ngữ cảnh người dùng hiện tại để kiểm tra quyền truy cập.',['Tên đăng nhập (final).','Cờ quyền quản trị (final).'],['Trả về admin.'])),{sp:40},C(6,'cls','SecureDocProxy',['- target: DocStorage','- user: UserContext'],['+ load(id: String): Document','+ save(d: Document): void'],M('Proxy kiểm soát quyền trước khi chuyển tiếp sang DocStorage thật.',['Đối tượng DocStorage thật được ủy quyền.','Thông tin người dùng để kiểm tra quyền admin.'],['Chuyển tiếp đọc tài liệu từ target.','Kiểm tra user.isAdmin(), ném SecurityException nếu không có quyền rồi mới gọi target.save(d).'])),{sp:40},C(8,'cls','DocController',['- storage: DocStorage'],['+ backup(id: String): void'],M('Controller tầng trên chỉ phụ thuộc giao diện DocStorage (DIP).',['Kho lưu trữ trừu tượng (có thể là Proxy hoặc Adapter).'],['Đọc tài liệu theo id rồi ghi bản sao lưu.']))],
 [{sp:140},C(2,'int','DocStorage',[],['+ load(id: String): Document','+ save(d: Document): void'],M('Giao diện kho lưu trữ tài liệu thống nhất.',[],['Tải tài liệu theo mã id.','Lưu tài liệu.'])),{sp:100},C(1,'cls','Document',['- id: String','- content: String'],[],M('Thực thể tài liệu được đọc/ghi qua các kho lưu trữ.',['Mã tài liệu (final).','Nội dung tài liệu.']))],
 [C(3,'cls','FileDocStorage',['- rootDir: String','- cache: Map'],['+ load(id: String): Document','+ save(d: Document): void'],M('Cài đặt DocStorage lưu đĩa và giữ bộ nhớ đệm Document.',['Thư mục gốc lưu tệp.','Map bộ nhớ đệm lưu các Document đã đọc/ghi.'],['Đọc từ cache hoặc tệp.','Ghi vào cache và tệp.'])),{sp:20},C(5,'cls','CloudStorageAdapter',['- api: LegacyCloudApi'],['+ load(id: String): Document','+ save(d: Document): void'],M('Adapter chuyển đổi giao diện DocStorage sang LegacyCloudApi.',['Đối tượng API đám mây cũ cần chuyển đổi.'],['Chuyển đổi byte[] từ fetchBytes() sang Document.','Chuyển Document sang byte[] và gọi pushBytes().'])),{sp:20},C(4,'cls','LegacyCloudApi',[],['+ fetchBytes(key: String): byte[]','+ pushBytes(key: String, data: byte[]): void'],M('Thư viện API đám mây có sẵn với chữ ký khác DocStorage (Adaptee).',[],['Lấy dữ liệu nhị phân theo khóa.','Đẩy mảng byte lên đám mây.']))]
],[
 E(6,2,'imp','','','', 'SecureDocProxy cài đặt cùng giao diện DocStorage với đối tượng thật.', '<code>class SecureDocProxy implements DocStorage</code>'),
 E(6,2,'aggr','0..*','1','', 'SecureDocProxy giữ tham chiếu tới một DocStorage thật được truyền qua constructor.', '<code>private final DocStorage target;</code>'),
 E(6,7,'assoc','*','1','', 'SecureDocProxy giữ tham chiếu tới UserContext để kiểm tra quyền.', '<code>private final UserContext user;</code>'),
 E(8,2,'assoc','*','1','', 'DocController phụ thuộc vào interface DocStorage qua field (DIP).', '<code>private final DocStorage storage;</code>'),
 E(8,1,'dep','','','', 'DocController thao tác tạm thời trên Document trả về từ storage.load(id).', '<code>Document d = storage.load(id);</code>'),
 E(2,1,'dep','','','', 'DocStorage khai báo Document ở kiểu trả về và tham số.', '<code>Document load(String id);</code>'),
 E(3,1,'assoc','0..1','0..*','', 'FileDocStorage lưu trữ lâu dài tập Document trong field Map cache.', '<code>private final Map&lt;String, Document&gt; cache</code>'),
 E(3,2,'imp','','','', 'FileDocStorage cài đặt DocStorage.', '<code>class FileDocStorage implements DocStorage</code>'),
 E(5,2,'imp','','','', 'CloudStorageAdapter cài đặt DocStorage.', '<code>class CloudStorageAdapter implements DocStorage</code>'),
 E(5,4,'assoc','*','1','', 'CloudStorageAdapter bọc LegacyCloudApi làm field để chuyển đổi lời gọi (Adapter).', '<code>private final LegacyCloudApi api;</code>')
]);

/* ---- Đề dự đoán Cuối kỳ · Thương mại điện tử đa sản phẩm ---- */
const UML_PRED=GRID([
 [
  C(1,'abs','User',['- id: String','- name: String','- email: String'],['+ getRole(): String {abstract}'],
    M('Lớp trừu tượng đại diện cho mọi tài khoản người dùng trong hệ thống.',['Mã định danh duy nhất (final).','Họ tên người dùng.','Địa chỉ email đăng nhập.'],['Trả về vai trò cụ thể ở từng lớp con.'])),
  {sp:100},
  C(4,'cls','Order',['- orderId: String','- createdAt: DateTime','- totalAmount: double'],['+ addItem(p: Product, qty: int)','+ pay(): void','+ updateStatus(s: String)'],
    M('Đơn hàng do khách tạo, chứa các mục hàng và theo dõi lịch sử trạng thái.',['Mã đơn hàng.','Thời điểm tạo đơn.','Tổng tiền của đơn hàng.'],['Thêm một mặt hàng và số lượng vào đơn.','Thực hiện thanh toán đơn hàng.','Cập nhật trạng thái mới và ghi vào lịch sử.'])),
  {sp:40},
  C(7,'abs','Product',['- id: String','- name: String','- basePrice: double'],['+ calculatePrice(): double {abstract}'],
    M('Lớp trừu tượng đại diện cho mặt hàng kinh doanh trên nền tảng.',['Mã sản phẩm.','Tên sản phẩm.','Giá gốc ban đầu.'],['Tính giá bán thực tế tùy loại sản phẩm.']))
 ],
 [
  C(2,'cls','Customer',[],['+ placeOrder(): Order'],
    M('Khách hàng mua sắm, tạo đơn hàng, thanh toán và theo dõi trạng thái.',[],['Khởi tạo và đặt một đơn hàng mới.'])),
  C(3,'cls','Operator',[],['+ processOrder(o: Order)'],
    M('Nhân viên vận hành xử lý và cập nhật trạng thái đơn hàng.',[],['Xử lý và cập nhật tiến độ đơn hàng.'])),
  C(5,'cls','OrderItem',['- quantity: int','- unitPrice: double'],[],
    M('Lớp trung gian tách quan hệ nhiều–nhiều giữa Đơn hàng và Mặt hàng.',['Số lượng đặt mua.','Đơn giá tại thời điểm đặt hàng.'])),
  C(6,'cls','OrderStatusHistory',['- status: String','- changedAt: DateTime'],[],
    M('Bản ghi lịch sử thay đổi trạng thái của một đơn hàng.',['Tên trạng thái (Mới, Đã thanh toán, Đang giao...).','Thời điểm chuyển trạng thái.'])),
  C(8,'cls','PhysicalProduct',['- weight: double','- shippingAddress: String'],[],
    M('Sản phẩm vật lý cần vận chuyển đến địa chỉ giao hàng.',['Trọng lượng hàng hóa.','Địa chỉ nhận hàng.']))
 ],
 [
  C(11,'int','Discountable',[],['+ applyDiscount(code: String): double'],
    M('Giao diện cho các mặt hàng hỗ trợ áp dụng mã giảm giá.',[],['Tính giá sau khi áp dụng mã giảm giá.'])),
  C(12,'int','Refundable',[],['+ requestRefund(o: Order): boolean'],
    M('Giao diện cho các mặt hàng hỗ trợ yêu cầu hoàn tiền / trả hàng.',[],['Kiểm tra điều kiện thời hạn và xử lý hoàn tiền.'])),
  {sp:220},
  C(9,'cls','DigitalProduct',['- downloadUrl: String','- maxDownloads: int'],[],
    M('Sản phẩm kỹ thuật số (ebook, phần mềm) tải qua đường dẫn.',['Đường dẫn tải xuống.','Giới hạn số lượt tải tối đa.'])),
  C(10,'cls','SubscriptionPlan',['- billingCycleMonths: int'],[],
    M('Gói dịch vụ định kỳ gia hạn theo chu kỳ tháng hoặc năm.',['Chu kỳ gia hạn tính theo tháng.']))
 ]
],[
 E(2,1,'inh','','','','Khách hàng (Customer) là một Người dùng (User).','<code>class Customer extends User</code>'),
 E(3,1,'inh','','','','Nhân viên vận hành (Operator) là một Người dùng (User).','<code>class Operator extends User</code>'),
 E(2,4,'assoc','1','*','đặt','Một Khách hàng có thể đặt nhiều Đơn hàng.','<code>private List&lt;Order&gt; orders;</code>'),
 E(3,4,'assoc','1','*','xử lý','Một Nhân viên vận hành xử lý nhiều Đơn hàng.','<code>void processOrder(Order o)</code>'),
 E(4,5,'comp','1','1..*','','Đơn hàng hợp thành từ các Mục hàng (xóa đơn thì mục hàng mất theo).','<code>private List&lt;OrderItem&gt; items;</code>'),
 E(4,6,'comp','1','1..*','','Đơn hàng sở hữu toàn bộ Lịch sử trạng thái của chính nó.','<code>private List&lt;OrderStatusHistory&gt; history;</code>'),
 E(5,7,'assoc','*','1','','Mỗi Mục hàng tham chiếu tới đúng một Mặt hàng (Product).','<code>private Product product;</code>'),
 E(8,7,'inh','','','','Sản phẩm vật lý (PhysicalProduct) kế thừa từ Product.','<code>class PhysicalProduct extends Product</code>'),
 E(9,7,'inh','','','','Sản phẩm kỹ thuật số (DigitalProduct) kế thừa từ Product.','<code>class DigitalProduct extends Product</code>'),
 E(10,7,'inh','','','','Gói dịch vụ định kỳ (SubscriptionPlan) kế thừa từ Product.','<code>class SubscriptionPlan extends Product</code>'),
 E(8,11,'imp','','','','Sản phẩm vật lý hỗ trợ áp dụng mã giảm giá.','<code>implements Discountable</code>'),
 E(9,11,'imp','','','','Sản phẩm kỹ thuật số hỗ trợ áp dụng mã giảm giá.','<code>implements Discountable</code>'),
 E(8,12,'imp','','','','Sản phẩm vật lý hỗ trợ yêu cầu hoàn tiền / trả hàng.','<code>implements Refundable</code>'),
 E(10,12,'imp','','','','Gói dịch vụ định kỳ hỗ trợ yêu cầu hoàn tiền theo quy định.','<code>implements Refundable</code>')
],36,56);
