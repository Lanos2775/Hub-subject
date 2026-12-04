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

/* ---- Loại đề chỉ vẽ sơ đồ UML (5 câu) ---- */
const UML_U1=GRID([
 [C(1,'abs','User',['- id: String','- name: String'],['+ role(): String {abstract}']),{sp:80},C(4,'cls','Booking',['- code: String','- checkIn: Date','- checkOut: Date','- status: Status'],['+ totalAmount(): double']),{sp:40},C(9,'int','Billable',[],['+ totalAmount(): double'])],
 [C(2,'cls','Guest',['- phone: String'],['+ role(): String']),C(3,'cls','Receptionist',[],['+ role(): String','+ checkIn(b: Booking)']),{sp:20},C(5,'cls','Payment',['- paidAt: DateTime','- amount: double']),{sp:20},C(10,'int','PricingPolicy',[],['+ compute(b: Booking): double'])],
 [{sp:180},C(6,'abs','Room',['- roomNumber: String','- basePrice: double'],['+ nightlyRate(): double {abstract}'])],
 [{sp:120},C(7,'cls','StandardRoom',[],['+ nightlyRate(): double']),C(8,'cls','SuiteRoom',['- hasLounge: boolean'],['+ nightlyRate(): double'])]
],[
 E(2,1,'inh'),E(3,1,'inh'),E(4,9,'imp'),E(4,2,'assoc','*','1','đặt bởi'),
 E(4,5,'comp','1','0..*'),E(4,6,'assoc','*','1..*'),E(4,10,'assoc','*','1'),
 E(7,6,'inh'),E(8,6,'inh')
]);

const UML_U2=GRID([
 [C(1,'abs','Vehicle',['- plateNo: String','- capacityKg: double'],['+ maxRangeKm(): double {abstract}']),{sp:100},C(4,'cls','Driver',['- id: String','- name: String','- licenseNo: String']),{sp:60},C(8,'int','Trackable',[],['+ currentLocation(): String'])],
 [C(2,'cls','Motorbike',[],['+ maxRangeKm(): double']),C(3,'cls','Truck',['- axleCount: int'],['+ maxRangeKm(): double','+ currentLocation(): String']),{sp:20},C(5,'cls','Shipment',['- trackingCode: String','- status: Status'],['+ totalWeight(): double','+ currentLocation(): String'])],
 [{sp:200},C(6,'cls','Parcel',['- code: String','- weightKg: double']),C(9,'int','RoutingStrategy',[],['+ estimateMinutes(s: Shipment): int']),C(7,'cls','DispatchService',[],['+ assign(s: Shipment, d: Driver)'])]
],[
 E(2,1,'inh'),E(3,1,'inh'),E(3,8,'imp'),E(5,8,'imp'),
 E(4,1,'assoc','0..1','0..1','lái'),E(5,4,'assoc','*','0..1','giao bởi'),
 E(5,6,'comp','1','1..*'),E(7,5,'dep'),E(7,9,'assoc','*','1')
]);

const UML_U3=GRID([
 [C(1,'abs','Person',['- id: String','- fullName: String','- phone: String']),{sp:120},C(4,'cls','Appointment',['- id: String','- scheduledAt: DateTime','- status: Status'],['+ start(): void']),{sp:40},C(8,'int','ConsultChannel',[],['+ connect(a: Appointment): void'])],
 [C(2,'cls','Patient',['- birthYear: int']),C(3,'cls','Doctor',['- specialty: String']),{sp:40},C(5,'cls','MedicalRecord',['- diagnosis: String','- createdAt: DateTime']),C(9,'cls','VideoCall',[],['+ connect(a: Appointment): void']),C(10,'cls','ClinicVisit',['- room: String'],['+ connect(a: Appointment): void'])],
 [{sp:280},C(6,'cls','PrescriptionItem',['- medicine: String','- dosage: String']),{sp:40},C(7,'int','FeePolicy',[],['+ fee(a: Appointment): double'])]
],[
 E(2,1,'inh'),E(3,1,'inh'),E(4,2,'assoc','*','1'),E(4,3,'assoc','*','1'),
 E(4,5,'comp','1','0..1'),E(5,6,'comp','1','0..*'),
 E(4,8,'assoc','*','1'),E(4,7,'assoc','*','1'),
 E(9,8,'imp'),E(10,8,'imp')
]);

const UML_U4=GRID([
 [C(1,'cls','Customer',['- id: String','- email: String']),{sp:60},C(2,'cls','Order',['- orderNo: String','- createdAt: DateTime'],['+ total(): double']),{sp:60},C(8,'int','DiscountPolicy',[],['+ discount(o: Order): double'])],
 [{sp:160},C(3,'cls','OrderLine',['- quantity: int','- unitPrice: double']),{sp:40},C(4,'abs','CatalogItem',['- id: String','- name: String'],['+ price(): double {abstract}']),{sp:40},C(9,'int','Shippable',[],['+ shippingWeight(): double'])],
 [{sp:180},C(5,'cls','SingleProduct',['- unitPrice: double','- weight: double'],['+ price(): double','+ shippingWeight(): double']),C(6,'cls','Bundle',['- discountRate: double'],['+ add(i: CatalogItem): void','+ price(): double','+ shippingWeight(): double']),C(7,'cls','DigitalItem',['- downloadUrl: String','- unitPrice: double'],['+ price(): double'])]
],[
 E(1,2,'assoc','1','0..*','đặt'),E(2,3,'comp','1','1..*'),E(2,8,'assoc','*','0..1'),
 E(3,4,'assoc','*','1'),E(5,4,'inh'),E(6,4,'inh'),E(7,4,'inh'),
 E(6,4,'aggr','0..*','1..*'),E(5,9,'imp'),E(6,9,'imp')
]);

const UML_U5=GRID([
 [C(1,'abs','Vehicle',['- plate: String'],['+ sizeFactor(): int {abstract}']),{sp:100},C(5,'cls','ParkingTicket',['- ticketId: String','- entryTime: DateTime','- exitTime: DateTime'],['+ fee(): double']),{sp:40},C(8,'cls','ParkingLot',['- name: String'])],
 [C(2,'cls','Motorbike',[],['+ sizeFactor(): int']),C(3,'cls','Car',[],['+ sizeFactor(): int']),C(4,'cls','ElectricCar',['- batteryKwh: double'],['+ sizeFactor(): int','+ charge(kwh: double): double']),{sp:20},C(9,'cls','ParkingSpot',['- code: String','- occupied: boolean'])],
 [{sp:120},C(6,'int','Rechargeable',[],['+ charge(kwh: double): double']),{sp:80},C(7,'int','TariffRule',[],['+ calculate(t: ParkingTicket): double']),C(10,'cls','GateController',[],['+ checkIn(v: Vehicle): ParkingTicket','+ checkOut(t: ParkingTicket): double'])]
],[
 E(2,1,'inh'),E(3,1,'inh'),E(4,1,'inh'),E(4,6,'imp'),
 E(5,1,'assoc','0..*','1'),E(5,9,'assoc','0..*','1'),E(8,9,'comp','1','1..*'),
 E(5,7,'assoc','*','1'),E(10,5,'dep')
]);

const UML_U6=GRID([
 [C(1,'cls','Cinema',['- id: String','- name: String'],['+ addRoom(r: Room)','+ addMovie(m: Movie)']),{sp:60},C(4,'cls','ReportGenerator',[],['+ exportRevenue(c: Cinema): File'])],
 [C(2,'cls','Room',['- code: String','- capacity: int']),C(3,'cls','Movie',['- id: String','- title: String','- durationMin: int'])],
 [C(5,'cls','Booking',['- id: String','- promoCode: String','- createdAt: DateTime'],['+ totalAmount(): double']),{sp:60},C(7,'cls','PromoValidator',[],['+ validateDiscount(b: Booking): double'])],
 [C(6,'cls','Ticket',['- seatCode: String','- price: double'])]
],[
 E(1,2,'comp','1','1..*'),E(1,3,'aggr','0..*','0..*'),E(4,1,'dep'),
 E(5,6,'comp','1','1..*'),E(7,5,'dep')
]);
