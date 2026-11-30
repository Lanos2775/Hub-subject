/* ==========================================================================
   NaN hub — app.js
   Mục lục:
   1. Dữ liệu & IndexedDB
   2. Hình minh họa nét bút bi cho từng thẻ môn   (artChip, artGraph, artCode, artWave, artStats)
   3. Render hub
   4. Chuyển cảnh vào/ra môn học                   (enterSubject, leaveSubject)
   5. Viewer & chuyển môn                           (doOpen, doClose, openSubject, closeViewer)
   6. Sửa thông tin / Sửa mã nguồn
   7. Sự kiện hub & điều hướng
   8. Khởi động
   ========================================================================== */

/* ===== 1. Dữ liệu & IndexedDB ===== */
const DB_NAME="hub-mon-hoc",STORE="subjects",REM="hub-mon-hoc-removed";
const COLORS=["#38bdf8","#818cf8","#34d399","#06b6d4","#a78bfa","#f59e0b","#e2e8f0"];
const SANDBOX="allow-scripts allow-same-origin allow-popups allow-downloads allow-modals";

let db=null,mem=new Map(),subjects=[],viewing=null,curUrl=null,editingId=null,codeId=null,replaceId=null;
let pushed=false,openLen=0;
const $=s=>document.querySelector(s);

function openDB(){
  return new Promise(res=>{
    try{
      const r=indexedDB.open(DB_NAME,1);
      r.onupgradeneeded=()=>r.result.createObjectStore(STORE,{keyPath:"id"});
      r.onsuccess=()=>res(r.result);
      r.onerror=()=>res(null);
      r.onblocked=()=>res(null);
    }catch(e){res(null)}
  });
}
const rp=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const store=m=>db.transaction(STORE,m).objectStore(STORE);
const dbAll=async()=>db?rp(store("readonly").getAll()):[...mem.values()];
const dbPut=async o=>{if(db)await rp(store("readwrite").put(o));else mem.set(o.id,o)};
const dbDel=async id=>{if(db)await rp(store("readwrite").delete(id));else mem.delete(id)};

const getRem=()=>{try{return JSON.parse(localStorage.getItem(REM)||"[]")}catch(e){return[]}};
const addRem=id=>{try{const r=getRem();if(!r.includes(id))r.push(id);localStorage.setItem(REM,JSON.stringify(r))}catch(e){}};

function toast(t,ms){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),ms||2800)}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const kb=s=>{const n=new Blob([s]).size;return n>=1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB"};
const slug=s=>(s||"mon-hoc").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"mon-hoc";
const titleOf=h=>{const m=/<title>([^<]*)<\/title>/i.exec(h);return m?m[1].trim():""};
const get=id=>subjects.find(s=>s.id===id);

async function load(){subjects=(await dbAll()).sort((a,b)=>a.order-b.order)}
async function persist(s){s.updated=Date.now();await dbPut(s)}
async function renumber(){for(let i=0;i<subjects.length;i++){if(subjects[i].order!==i){subjects[i].order=i;await dbPut(subjects[i])}}}

/* ===== 2. Hình minh họa nét bút bi =====
   Mỗi hàm trả về chuỗi các phần tử SVG trong khung 240x180. Mỗi môn một kịch bản đổ màu:
   - Chip      : thân chip đầy lên từ tâm → màu chạy ra chân → dọc đường mạch → đến các nút
   - Đồ thị    : màu lan theo BFS từ đỉnh đầu, đỉnh nào chạm tới thì tô đầy
   - Cửa sổ code: các đoạn code được "gõ" lần lượt, con trỏ nhấp nháy ở cuối
   - Sóng      : sóng Fourier được vẽ từ trái sang phải, các mẫu rời rạc (stem) mọc theo
   - Phân phối : các cột histogram đầy lên từ giữa ra hai bên, đường chuông vẽ tỏa từ đỉnh
   Phần tử: ol = viền mờ cố định · ink = nét mực chạy · fl = mảng tô (CSS ở mục 4 của style.css) */
const N=v=>+v.toFixed(1);
const rr=(x,y,w,h,r)=>`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
const circ=(cx,cy,r)=>`M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const ol=(d,x="")=>`<path class="ol${x}" d="${d}"/>`;
const ink=(d,delay=0,dur=.5,w=0,extra="")=>`<path class="ink" pathLength="1" d="${d}" style="--d:${delay.toFixed(2)}s;--t:${dur.toFixed(2)}s${w?`;stroke-width:${w}`:""}${extra}"/>`;
const fl=(d,delay=0,dur=.4,cls="",fo=0)=>`<path class="fl ${cls}" d="${d}" style="--d:${delay.toFixed(2)}s;--t:${dur.toFixed(2)}s${fo?`;--fo:${fo}`:""}"/>`;

/* Vật lý bán dẫn: con chip */
function artChip(){
  const body=rr(80,50,80,80,7),die=rr(99,69,42,42,3);
  // [đường dẫn từ mép thân chip ra ngoài, thời lượng, tọa độ nút cuối] — đi theo chiều kim đồng hồ
  const T=[
    ["M96 50V28L84 16H52",.8,49,16],["M112 50V10",.55,112,7],["M128 50V10",.55,128,7],["M144 50V28L156 16H188",.8,191,16],
    ["M160 66H206",.6,209,66],["M160 82H222",.75,225,82],["M160 98H222",.75,225,98],["M160 114H206",.6,209,114],
    ["M144 130V152L156 164H188",.8,191,164],["M128 130V170",.55,128,173],["M112 130V170",.55,112,173],["M96 130V152L84 164H52",.8,49,164],
    ["M80 114H34",.6,31,114],["M80 98H18",.75,15,98],["M80 82H18",.75,15,82],["M80 66H34",.6,31,66]
  ];
  let o=ol(body)+ol(die)+fl(body,0,.45,"grow",.2)+fl(die,.15,.4,"grow",.5)+ink(body,0,.5)+ink(die,.1,.45);
  T.forEach(([d,du,nx,ny],i)=>{
    const dl=.3+i*.035;
    o+=ol(d)+ol(circ(nx,ny,3))+ink(d,dl,du)+fl(circ(nx,ny,3),dl+du-.05,.25,"pop",.9);
  });
  return o;
}

/* Toán rời rạc: đồ thị, màu lan theo BFS */
function artGraph(){
  const P=[[38,48],[105,24],[176,50],[62,118],[128,92],[200,128],[122,158]];
  const E=[[0,1],[1,2],[0,3],[1,4],[2,4],[2,5],[3,4],[4,6],[5,6],[3,6]];
  const R=9,STEP=.4;
  const adj=P.map(()=>[]);E.forEach(([a,b])=>{adj[a].push(b);adj[b].push(a)});
  const dep=P.map(()=>-1);dep[0]=0;const q=[0];
  while(q.length){const u=q.shift();adj[u].forEach(v=>{if(dep[v]<0){dep[v]=dep[u]+1;q.push(v)}})}
  const seg=(a,b)=>{
    const [x1,y1]=P[a],[x2,y2]=P[b],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;
    return `M${N(x1+ux*R)} ${N(y1+uy*R)}L${N(x2-ux*R)} ${N(y2-uy*R)}`;
  };
  let o="";
  E.forEach(([a,b])=>{
    let u=a,v=b;if(dep[v]<dep[u]){u=b;v=a}
    const d=seg(u,v);
    o+=ol(d)+ink(d,dep[u]*STEP+(dep[u]===dep[v]?.3:.12),.3);
  });
  P.forEach(([x,y],i)=>{
    const dl=dep[i]*STEP+.02;
    o+=ol(circ(x,y,R))+ink(circ(x,y,R),dl,.3)+fl(circ(x,y,R),dl+.1,.25,"pop",.5);
  });
  return o;
}

/* Lập trình nâng cao: cửa sổ code, gõ từng đoạn */
function artCode(){
  const win=rr(24,22,192,136,10);
  const bar="M24 46V32Q24 22 34 22H206Q216 22 216 32V46Z";
  const rows=[
    [66,[[40,64],[72,112],[120,128]]],
    [84,[[56,80],[88,104],[112,168]]],
    [102,[[56,72],[80,96],[104,128],[136,152]]],
    [120,[[56,96],[104,150]]],
    [138,[[40,48]]]
  ];
  let o=ol(win)+ol("M24 46H216")+ink(win,0,.6)+fl(bar,.1,.4,"",.22);
  [[40,34],[54,34],[68,34]].forEach(([x,y],i)=>{o+=ol(circ(x,y,3.5))+fl(circ(x,y,3.5),.15+i*.1,.2,"pop",.8)});
  let t=.4;
  rows.forEach(([y,segs])=>segs.forEach(([a,b])=>{
    const d=`M${a} ${y}H${b}`;
    o+=ol(d)+ink(d,t,.14+(b-a)/700,3.2);
    t+=.05+(b-a)/1000;
  }));
  const cur=rr(56,130,7,16,1.5);
  o+=ol(cur)+fl(cur,t+.1,.1,"cursor",.9);
  return o;
}

/* Tín hiệu và hệ thống: sóng Fourier + mẫu rời rạc */
function artWave(){
  const X0=34,X1=220,Y=90,A=34*4/Math.PI;
  const f=x=>{const t=(x-X0)/(X1-X0)*4*Math.PI;return Y-A*(Math.sin(t)+Math.sin(3*t)/3+Math.sin(5*t)/5)};
  let c=`M${X0} ${Y}`;for(let x=X0+2;x<=X1;x+=2)c+=`L${x} ${N(f(x))}`;
  let o=ol(`M16 ${Y}H228M222 ${Y-5}L228 ${Y}L222 ${Y+5}`)+ol(`M${X0} 160V22M${X0-5} 28L${X0} 22L${X0+5} 28`);
  o+=ol(`M${X0} ${Y}V56H77.5V124H125V56H172.5V124H220V${Y}`," dash");   // sóng vuông lý tưởng
  o+=ol(c)+ink(c,0,1.4,2.6,";--e:linear");
  for(let x=X0+6;x<X1;x+=6){
    const y=f(x);if(Math.abs(y-Y)<2)continue;
    o+=ink(`M${x} ${Y}V${N(y)}`,(x-X0)/(X1-X0)*1.3,.22,1.6,";opacity:.55");
  }
  return o;
}

/* Xác suất thống kê: histogram + đường chuông */
function artStats(){
  const B=150,n=11,bw=16,x0=32,H=100,sg=2.2;
  const g=u=>Math.exp(-(u*u)/(2*sg*sg));
  let o=ol(`M14 ${B}H226`);
  for(let i=0;i<n;i++){
    const y=N(B-H*g(i-5)),x=x0+i*bw,dl=Math.abs(i-5)*.1;
    o+=ol(`M${x} ${B}V${y}H${x+bw}V${B}`)+fl(`M${x} ${B}V${y}H${x+bw}V${B}Z`,dl,.45,"rise",.4);
  }
  const half=s=>{let d=`M120 ${B-H}`;for(let k=1;k<=25;k++){const x=120+s*k*4;d+=`L${x} ${N(B-H*g((x-120)/bw))}`}return d};
  const R=half(1),L=half(-1),mean=`M120 ${B}V${B-H-10}`;
  o+=ol(R)+ol(L)+ol(mean," dash");
  o+=ink(mean,0,.4,1.6,";opacity:.6")+ink(R,.35,.9,2.6)+ink(L,.35,.9,2.6);
  return o;
}

const ART={"ban-dan":artChip,"toan-roi-rac":artGraph,"lap-trinh-nang-cao":artCode,"tin-hieu":artWave,"xac-suat-thong-ke":artStats};
const artCache={};
function artFor(id){
  const fn=ART[id];if(!fn)return"";
  return artCache[id]||(artCache[id]=`<div class="art" aria-hidden="true"><svg viewBox="0 0 240 180" preserveAspectRatio="xMaxYMid meet">${fn()}</svg></div>`);
}

/* ===== 3. Render hub ===== */
function render(){
  const el=$("#list");
  if(!subjects.length){el.innerHTML='<div class="empty"><h2>Chưa có môn nào</h2></div>';return}
  el.innerHTML='<div class="grid">'+subjects.map(s=>`
  <article class="tile" style="--c:${esc(s.color)}" data-id="${s.id}" data-a="open">
    ${artFor(s.id)}
    <div class="tile-body">
      <button type="button" class="tile-title-btn" data-a="open" aria-label="Mở ${esc(s.title)}">
        <h2 class="cd">${esc(s.title)}</h2>
      </button>
    </div>
  </article>`).join("")+"</div>";
}

/* ===== 4. Chuyển cảnh =====
   Trạng thái: fxBusy khóa các thao tác mở/đóng trong lúc đang chạy; nếu trình duyệt phát hashchange
   (nút Back) giữa chừng thì ghi nhớ bằng pendingSync và đồng bộ lại ngay khi xong. */
const fx=$("#fx"),fxMsg=$("#fx .fx-msg"),fxBar=$("#fx .fx-bar");
let fxBusy=false,pendingSync=false;
const reduced=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const EASE="cubic-bezier(.7,0,.2,1)";

/* Chạy 1 animation, luôn có lối thoát nếu tab bị ẩn làm animation đứng */
function play(el,kf,opt){
  const a=el.animate(kf,opt);
  return Promise.race([a.finished.catch(()=>{}),wait((opt.duration||0)+(opt.delay||0)+300)]);
}
const fullBox=()=>({top:"0px",left:"0px",width:document.documentElement.clientWidth+"px",height:innerHeight+"px",borderRadius:"0px"});
const boxOf=r=>({top:r.top+"px",left:r.left+"px",width:r.width+"px",height:r.height+"px",borderRadius:"8px"});

function fxShow(color,cmd,title){
  [fx,fxMsg,fxBar].forEach(e=>e.getAnimations().forEach(a=>a.cancel()));
  fx.style.setProperty("--c",color);
  $("#fxCmd").textContent=cmd;
  $("#fxTitle").textContent=title;
  fx.hidden=false;
}
function fxDone(){
  [fx,fxMsg,fxBar].forEach(e=>e.getAnimations().forEach(a=>a.cancel()));
  fx.hidden=true;
  fxBusy=false;
  if(pendingSync){pendingSync=false;syncHash()}
}
function frameReady(max){
  const f=$("#frame");
  return new Promise(res=>{
    if(!f)return res();
    let done=false;const fin=()=>{if(!done){done=true;res()}};
    f.addEventListener("load",fin,{once:true});
    setTimeout(fin,max);
  });
}
const msgIn=()=>fxMsg.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:220,fill:"forwards"});

/* Vào môn: thẻ nở ra toàn màn hình → mở môn bên dưới → chờ trang tải → mờ đi */
async function enterSubject(id,rect,was){
  const s=get(id);
  fxBusy=true;
  try{
    fxShow(s.color,"cd "+id,s.title);
    if(was)       await play(fx,[{opacity:0},{opacity:1}],{duration:160,fill:"forwards"});   // chuyển môn: phủ nhanh
    else if(rect) await play(fx,[boxOf(rect),fullBox()],{duration:420,easing:EASE});          // từ thẻ: nở ra
    msgIn();
    doOpen(id);
    fxBar.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:900,easing:"cubic-bezier(.2,.7,.2,1)",fill:"forwards"});
    await Promise.all([frameReady(1600),wait(260)]);
    await play(fx,[{opacity:1},{opacity:0}],{duration:280,easing:"ease-out",fill:"forwards"});
  }finally{fxDone()}
}

/* Ra hub: phủ màn hình → đóng môn bên dưới → thu nhỏ về đúng thẻ → thẻ tự đổ màu hình minh họa */
async function leaveSubject(){
  const id=viewing,s=get(id);
  fxBusy=true;
  try{
    fxShow(s?s.color:"#e2b714","cd ..","Danh sách môn");
    fxMsg.animate([{opacity:0},{opacity:1}],{duration:160,fill:"forwards"});
    await play(fx,[{opacity:0},{opacity:1}],{duration:200,easing:"ease-out",fill:"forwards"});
    await wait(120);
    doClose();
    await wait(40);                                   // chờ hub dựng xong để đo vị trí thẻ
    const tile=document.querySelector(`.tile[data-id="${id}"]`),r=tile&&tile.getBoundingClientRect();
    fxMsg.animate([{opacity:1},{opacity:0}],{duration:140,fill:"forwards"});
    if(r&&r.width){
      setTimeout(()=>tile.classList.add("play"),280);
      setTimeout(()=>tile.classList.remove("play"),2500);
      await play(fx,[{...fullBox(),opacity:1},{...boxOf(r),opacity:1,offset:.8},{...boxOf(r),opacity:0}],{duration:520,easing:EASE,fill:"forwards"});
    }else await play(fx,[{opacity:1},{opacity:0}],{duration:260,fill:"forwards"});
  }finally{fxDone()}
}

/* ===== 5. Viewer & chuyển môn ===== */
const urlFor=s=>s.html?URL.createObjectURL(new Blob([s.html],{type:"text/html"})):(s.src||"about:blank");
const freeUrl=u=>{if(u&&u.startsWith("blob:"))URL.revokeObjectURL(u)};
function setMenu(on){$("#hmenu").classList.toggle("on",on);$("#hm").setAttribute("aria-expanded",on?"true":"false")}

function mountFrame(url){
  const old=$("#frame");if(old)old.remove();
  const f=document.createElement("iframe");
  f.id="frame";f.title="Nội dung môn học";
  f.setAttribute("sandbox",SANDBOX);
  f.src=url;
  $("#viewer").appendChild(f);
}
function renderSwitch(){
  const others=subjects.filter(s=>s.id!==viewing);
  $("#vOthers").hidden=!others.length;
  $("#vList").innerHTML=others.map(s=>`
    <button type="button" class="vitem-btn" data-id="${s.id}" style="--c:${esc(s.color)}">
      <span style="display:flex;align-items:center;min-width:0">
        <i class="dot"></i>
        <span class="vtitle-txt">${esc(s.title)}</span>
      </span>
      <span class="varr">›</span>
    </button>`).join("");
}

/* Thay đổi trạng thái thật (không hiệu ứng) */
function doOpen(id){
  const s=get(id);if(!s)return;
  const was=document.body.classList.contains("viewing");
  viewing=id;
  freeUrl(curUrl);
  curUrl=urlFor(s);
  mountFrame(curUrl);
  if(s.src&&!s.html)fetch(s.src,{method:"HEAD",cache:"no-store"}).then(r=>{if(r.status===404)toast("Không tìm thấy file “"+s.src+"”. Kiểm tra tên file trong thư mục mon và đường dẫn src (phân biệt chữ hoa/thường).",7000)}).catch(()=>{});
  $("#vTitle").innerHTML=`<span class="ttl-tag">Đang xem</span><span class="vtitle-cur">${esc(s.title)}</span>`;
  renderSwitch();
  setMenu(false);
  document.body.classList.add("viewing");
  if(location.hash.slice(1)!==id){
    if(was)history.replaceState(history.state,"","#"+id);
    else{history.pushState({pxo:1},"","#"+id);pushed=true;openLen=history.length}
  }
}
function doClose(){
  setMenu(false);
  document.body.classList.remove("viewing");
  const f=$("#frame");if(f)f.remove();
  freeUrl(curUrl);curUrl=null;
  viewing=null;pushed=false;
  if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);
}

/* Bản có chuyển cảnh — các nơi khác trong code chỉ gọi 2 hàm này */
function openSubject(id,rect){
  const s=get(id);if(!s)return;
  const was=document.body.classList.contains("viewing");
  if(viewing===id&&was)return;
  if(fxBusy)return;
  if(reduced()){doOpen(id);return}
  enterSubject(id,rect,was);
}
function closeViewer(){
  if(fxBusy)return;
  if(!viewing||!document.body.classList.contains("viewing")||reduced()){doClose();return}
  leaveSubject();
}
function goHub(){
  setMenu(false);
  if(pushed&&history.length===openLen){
    history.back();
    setTimeout(()=>{if(document.body.classList.contains("viewing"))closeViewer()},300);
  }else closeViewer();
}
function syncHash(){
  if(fxBusy){pendingSync=true;return}
  const id=location.hash.slice(1);
  if(id&&get(id))openSubject(id);
  else if(document.body.classList.contains("viewing"))closeViewer();
}
function refreshViewer(id){if(viewing===id){viewing=null;doOpen(id)}}

function download(s){
  const u=urlFor(s);
  const a=document.createElement("a");a.href=u;a.download=s.html?slug(s.title)+".html":(s.src||"mon").split("/").pop();document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>freeUrl(u),4000);
}
function openTab(s){
  const u=urlFor(s);
  if(!window.open(u,"_blank"))toast("Trình duyệt chặn tab mới. Hãy cho phép cửa sổ bật lên.");
  setTimeout(()=>freeUrl(u),60000);
}

function confirmDlg(title,msg,yes){
  return new Promise(res=>{
    const d=$("#cfDlg");$("#cfTitle").textContent=title;$("#cfMsg").textContent=msg;$("#cfYes").textContent=yes||"Đồng ý";
    const done=v=>{d.close();$("#cfYes").onclick=$("#cfNo").onclick=null;res(v)};
    $("#cfYes").onclick=()=>done(true);$("#cfNo").onclick=()=>done(false);
    d.oncancel=()=>res(false);
    d.showModal();
  });
}

/* ===== 6. Sửa thông tin / Sửa mã nguồn ===== */
function buildSwatches(sel){
  $("#fSw").innerHTML=COLORS.map((c,i)=>`<label style="--c:${c}"><input type="radio" name="fc" value="${c}" ${c===sel||(!sel&&i===0)?"checked":""}><span></span></label>`).join("");
}
function showForm(id){
  const s=get(id);if(!s)return;
  editingId=id;
  $("#fName").value=s.title;
  $("#fIcon").value=s.icon||"📘";
  $("#fCode").value=s.code||"";
  $("#fDesc").value=s.desc||"";
  $("#fStatus").value=s.status;
  $("#fFile").value="";
  buildSwatches(s.color);
  $("#fmDlg").showModal();
  $("#fName").focus();
}
$("#fm").addEventListener("submit",async e=>{
  if(!(e.submitter&&e.submitter.value==="ok"))return;
  const s=get(editingId);if(!s)return;
  const f=$("#fFile").files[0];
  const html=f?await f.text():null;
  const title=$("#fName").value.trim()||(html&&titleOf(html))||s.title;
  const color=(document.querySelector('input[name="fc"]:checked')||{}).value||s.color;
  s.edited=true;
  Object.assign(s,{title,icon:$("#fIcon").value.trim()||"📘",code:$("#fCode").value.trim(),desc:$("#fDesc").value.trim(),status:$("#fStatus").value,color});
  if(html!==null){s.prevHtml=s.html;s.html=html}
  await persist(s);
  toast("Đã cập nhật");
  render();
});

let codeBase="";
async function showCode(id){
  const s=get(id);if(!s)return;
  let html=s.html;
  if(!html&&s.src){
    try{const r=await fetch(s.src);if(!r.ok)throw 0;html=await r.text()}
    catch(e){toast("Không đọc được file trong repo. Hãy mở hub qua GitHub Pages hoặc server cục bộ để sửa mã.");return}
  }
  codeId=id;codeBase=html;
  $("#cTitle").textContent="Sửa mã nguồn — "+s.title;
  $("#code").value=html;
  $("#cUndo").disabled=!s.prevHtml;
  $("#cRepo").hidden=!(s.src&&s.html);
  updInfo();
  $("#codeDlg").showModal();
}
function updInfo(){$("#cInfo").textContent=kb($("#code").value)+" · Ctrl+S để lưu · Tab chèn thụt lề"}
$("#code").addEventListener("input",updInfo);
$("#code").addEventListener("keydown",e=>{
  if(e.key==="Tab"){e.preventDefault();const t=e.target,a=t.selectionStart;t.setRangeText("  ",a,t.selectionEnd,"end")}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="s"){e.preventDefault();$("#cSave").click()}
});
$("#cSave").onclick=async()=>{
  const s=get(codeId);if(!s)return;
  const v=$("#code").value;
  if(v!==codeBase){s.prevHtml=codeBase;s.html=v;codeBase=v;await persist(s);refreshViewer(s.id);render();$("#cUndo").disabled=false;$("#cRepo").hidden=!s.src}
  toast("Đã lưu (bản sửa lưu trong trình duyệt này)");
};
$("#cUndo").onclick=async()=>{
  const s=get(codeId);if(!s||!s.prevHtml)return;
  if(!await confirmDlg("Khôi phục bản trước","Nội dung hiện tại sẽ được thay bằng bản lưu trước đó.","Khôi phục"))return;
  const cur=s.html;s.html=s.prevHtml;s.prevHtml=cur;codeBase=s.html;await persist(s);
  $("#code").value=s.html;updInfo();refreshViewer(s.id);render();toast("Đã khôi phục");
};
$("#cCancel").onclick=()=>$("#codeDlg").close();
$("#cRepo").onclick=async()=>{
  const s=get(codeId);if(!s||!s.src)return;
  if(!await confirmDlg("Về bản trong repo","Bản sửa trong trình duyệt sẽ bị bỏ, hub dùng lại file trong repo.","Đồng ý"))return;
  s.html="";s.prevHtml="";await persist(s);$("#codeDlg").close();refreshViewer(s.id);render();toast("Đã dùng lại bản trong repo");
};

/* ===== 7. Sự kiện hub & điều hướng ===== */
$("#list").addEventListener("click",async e=>{
  const b=e.target.closest("[data-a]");if(!b)return;
  const a=b.dataset.a,t=b.closest(".tile"),id=t&&t.dataset.id;
  const s=id&&get(id);if(!s)return;
  if(a==="open")openSubject(id,t.getBoundingClientRect());
  else if(a==="edit")showForm(id);
  else if(a==="code")showCode(id);
  else if(a==="dl")download(s);
  else if(a==="tab")openTab(s);
  else if(a==="replace"){replaceId=id;$("#pickReplace").value="";$("#pickReplace").click()}
  else if(a==="left"||a==="right"){
    const i=subjects.indexOf(s),j=a==="left"?i-1:i+1;
    if(j<0||j>=subjects.length)return;
    [subjects[i],subjects[j]]=[subjects[j],subjects[i]];
    await renumber();render();
  }
  else if(a==="del"){
    if(!await confirmDlg("Xóa “"+s.title+"”","Môn và toàn bộ nội dung sẽ bị xóa khỏi hub, không khôi phục được.","Xóa"))return;
    if(s.src)addRem(id);
    await dbDel(id);subjects=subjects.filter(x=>x.id!==id);
    await renumber();render();toast("Đã xóa");
  }
});
document.addEventListener("click",e=>{
  if(!e.target.closest("#hmenu,#hm,#vBar"))setMenu(false);
});
window.addEventListener("blur",()=>{setMenu(false)});

$("#pickReplace").addEventListener("change",async e=>{
  const f=e.target.files[0],s=get(replaceId);if(!f||!s)return;
  s.prevHtml=s.html;s.html=await f.text();await persist(s);render();refreshViewer(s.id);
  toast("Đã thay file. Khôi phục bản cũ trong Sửa mã nguồn nếu cần.");
});

$("#vBackMenu").onclick=goHub;
$("#hm").onclick=e=>{e.stopPropagation();setMenu(!$("#hmenu").classList.contains("on"))};
$("#vList").addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)openSubject(b.dataset.id)});
window.addEventListener("hashchange",syncHash);
window.addEventListener("keydown",e=>{
  if(e.key!=="Escape"||document.querySelector("dialog[open]"))return;
  if($("#hmenu").classList.contains("on"))setMenu(false);
  else if(document.body.classList.contains("viewing"))goHub();
});

/* ===== 8. Khởi động ===== */
(async function init(){
  db=await openDB();
  if(!db)toast("Trình duyệt không cho lưu lâu dài: chỉnh sửa trong hub sẽ mất khi đóng trang.");
  await load();
  let seed=[];
  try{seed=JSON.parse($("#seed").textContent||"[]")}catch(e){toast("Danh sách môn trong index.html bị lỗi cú pháp: "+e.message)}
  const rem=getRem();
  for(const sd of seed){
    const ex=get(sd.id);
    if(ex){
      let ch=false;
      if(sd.src&&ex.src!==sd.src){ex.src=sd.src;ch=true}
      if(!ex.edited)for(const k of ["title","icon","code","desc","status","color"]){if(sd[k]!==undefined&&ex[k]!==sd[k]){ex[k]=sd[k];ch=true}}
      if(ch)await dbPut(ex);
      continue;
    }
    if(rem.includes(sd.id))continue;
    const o=Object.assign({html:"",prevHtml:"",order:subjects.length,updated:Date.now()},sd);
    await dbPut(o);subjects.push(o);
  }
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  render();
  syncHash();
})();
