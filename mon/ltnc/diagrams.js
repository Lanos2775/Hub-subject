/* Sơ đồ lớp đáp án. Mỗi hàng là một mảng thẻ; {sp:n} chèn khoảng trống n px. Vị trí x,y được tính tự động. */
const C=(id,kind,name,fields=[],methods=[],alt)=>N(id,kind,name,0,0,fields,methods,alt);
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
