/* ==========================================================================
   NaN hub — app.js
   Mục lục:
   1. Dữ liệu & IndexedDB
   2. Hình minh họa nét bút bi cho từng thẻ môn   (artChip, artGraph, artCode, artWave, artStats)
   3. Render hub
   4. Chuyển cảnh vào/ra môn học                   (enterSubject, leaveSubject)
   4b. Màn hình mở đầu                              (runIntro)
   5. Viewer & chuyển môn                           (doOpen, doClose, openSubject, closeViewer)
   6. Sửa thông tin / Sửa mã nguồn
   7. Sự kiện hub & điều hướng
   7b. Báo có phiên bản mới                         (checkUpdate)
   8. Khởi động
   ========================================================================== */

/* ===== 1. Dữ liệu & IndexedDB ===== */
const DB_NAME="hub-mon-hoc",STORE="subjects",REM="hub-mon-hoc-removed";
const COLORS=["#e06c75","#70b6e7","#78c192","#dcdbd2","#e0be4c","#b5a0e5","#53c2c1"];   // đỏ, lam, xanh lá, trắng, vàng, tím, ngọc (cùng độ sáng)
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
/* align: "xMaxYMid" (dính mép phải, dùng trong thẻ) hoặc "xMidYMid" (giữa, dùng cho hình lớn ở lớp chuyển cảnh).
   framed=true: thêm khung bút bi nhỏ quanh hình và thu hình lại 80% để lọt trong khung (dùng ở màn hình mở đầu). */
const FRAME_PATH=rr(2,2,236,176,12);
function artHTML(id,align="xMaxYMid",framed=false){
  const fn=ART[id];if(!fn)return"";
  const k=id+"|"+align+(framed?"|f":"");
  if(artCache[k])return artCache[k];
  const inner=framed
    ?`${ol(FRAME_PATH)}${ink(FRAME_PATH,0,.95,2.2,";--e:cubic-bezier(.6,0,.3,1)")}<g transform="translate(24 18) scale(.8)">${fn()}</g>`
    :fn();
  return artCache[k]=`<div class="art" aria-hidden="true"><svg viewBox="0 0 240 180" preserveAspectRatio="${align} meet">${inner}</svg></div>`;
}
const artFor=id=>artHTML(id);

/* ===== 3. Render hub ===== */
/* Khung thẻ: 2 path (viền mờ + nét mực) vẽ theo kích thước thật của thẻ, cập nhật khi thẻ đổi cỡ */
const frameRO=typeof ResizeObserver!=="undefined"?new ResizeObserver(es=>es.forEach(e=>layoutFrame(e.target))):null;
function layoutFrame(t){
  const w=t.clientWidth,h=t.clientHeight;if(!w||!h)return;
  const d=rr(3,3,w-6,h-6,5);                         // lùi 3px, bo 5 = bo thẻ (8) trừ phần lùi
  t.querySelectorAll(":scope>.frame path").forEach(p=>p.setAttribute("d",d));
}
function render(){
  const el=$("#list");
  if(frameRO)frameRO.disconnect();
  if(!subjects.length){el.innerHTML='<div class="empty"><h2>Chưa có môn nào</h2></div>';return}
  el.innerHTML='<div class="grid">'+subjects.map(s=>`
  <article class="tile" style="--c:${esc(s.color)}" data-id="${s.id}" data-a="open">
    <svg class="frame" aria-hidden="true"><path class="ol"/><path class="ink" pathLength="1" style="--d:0s;--t:.95s;--e:cubic-bezier(.6,0,.3,1)"/></svg>
    ${artFor(s.id)}
    <div class="tile-body">
      <button type="button" class="tile-title-btn" data-a="open" aria-label="Mở ${esc(s.title)}">
        <h2 class="cd">${esc(s.title)}</h2>
      </button>
    </div>
  </article>`).join("")+"</div>";
  el.querySelectorAll(".tile").forEach(t=>{layoutFrame(t);if(frameRO)frameRO.observe(t)});
}

/* ===== 4. Chuyển cảnh =====
   Vào môn : thẻ khác lùi ra → thẻ vừa bấm nở thành toàn màn hình → hình minh họa lớn nở ra và đổ màu,
             dòng lệnh "$ cd <môn>" được gõ → mở môn bên dưới, chờ trang tải → đường quét kéo từ trên xuống để lộ nội dung.
   Ra hub  : đường quét phủ màn hình từ trên xuống → đóng môn bên dưới → thu nhỏ về đúng thẻ → thẻ tự đổ màu lại.
   Bấm vào lớp phủ (hoặc Enter/Space/Esc) để bỏ qua phần chờ.
   Trạng thái: fxBusy khóa các thao tác mở/đóng trong lúc chạy; nếu trình duyệt phát hashchange (nút Back)
   giữa chừng thì ghi nhớ bằng pendingSync và đồng bộ lại ngay khi xong. */
const FX={expand:480,cover:340,reveal:560,shrink:560,type:26,holdInk:1350};   // ms — chỉnh nhịp chuyển cảnh ở đây
const EASE="cubic-bezier(.7,0,.2,1)",EASE_OUT="cubic-bezier(.2,.8,.2,1)",EASE_SCAN="cubic-bezier(.65,0,.35,1)";
const fx=$("#fx"),fxStage=$("#fx .fx-stage"),fxArt=$("#fxArt"),fxCmd=$("#fxCmd"),fxTitle=$("#fxTitle"),
      fxTrack=$("#fx .fx-track"),fxBar=$("#fx .fx-bar"),fxScan=$("#fxScan");
const fxParts=[fx,fxStage,fxArt,fxTitle,fxTrack,fxBar,fxScan];
let fxBusy=false,pendingSync=false,fxToken=0,fxSkip=null;
const reduced=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* Chạy 1 animation, luôn có lối thoát nếu tab bị ẩn làm animation đứng */
function play(el,kf,opt){
  const a=el.animate(kf,opt);
  return Promise.race([a.finished.catch(()=>{}),wait((opt.duration||0)+(opt.delay||0)+300)]);
}
const fullBox=()=>({top:"0px",left:"0px",width:document.documentElement.clientWidth+"px",height:innerHeight+"px",borderRadius:"0px"});
const boxOf=r=>({top:r.top+"px",left:r.left+"px",width:r.width+"px",height:r.height+"px",borderRadius:"8px"});

function armSkip(){return new Promise(r=>{fxSkip=r})}
fx.addEventListener("click",()=>{if(fxSkip)fxSkip()});
addEventListener("keydown",e=>{if(fxBusy&&fxSkip&&(e.key==="Enter"||e.key===" "||e.key==="Escape"))fxSkip()});

/* Gõ chữ từng ký tự (dừng nếu lượt chuyển cảnh đã đổi) */
function typeText(el,text,ms,tok){
  return new Promise(res=>{
    let i=0;el.textContent="";
    const tick=()=>{
      if(tok!==fxToken){res();return}
      el.textContent=text.slice(0,++i);
      if(i>=text.length)res();else setTimeout(tick,ms);
    };
    tick();
  });
}

/* still=true: hiện sẵn đủ nội dung, hình đã đầy màu (dùng cho lượt ra hub) */
function fxShow({color,cmd,title,art,still}){
  fxToken++;
  fxParts.forEach(e=>e.getAnimations().forEach(a=>a.cancel()));
  fx.style.setProperty("--c",color);fxScan.style.setProperty("--c",color);
  fx.classList.toggle("still",!!still);fx.classList.toggle("inked",!!still);
  fxArt.innerHTML=art||"";
  fxCmd.textContent=still?cmd:"";
  fxTitle.textContent=title;
  fx.hidden=false;
}
function fxDone(keepPick){
  fxToken++;
  fxParts.forEach(e=>e.getAnimations().forEach(a=>a.cancel()));
  fx.hidden=true;fxScan.hidden=true;fx.classList.remove("inked","still");
  const g=$(".grid");if(g)g.classList.remove("focus");
  if(!keepPick)document.querySelectorAll(".tile.pick").forEach(t=>t.classList.remove("pick"));
  fxSkip=null;fxBusy=false;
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

/* Đường quét phủ vào: mép dưới của lớp phủ đi từ trên xuống, kéo theo đường kẻ màu môn */
async function coverIn(){
  const H=innerHeight,o={duration:FX.cover,easing:EASE_SCAN,fill:"forwards"};
  fxScan.hidden=false;
  const a=fx.animate([{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0 0)"}],o);
  fxScan.animate([{transform:"translateY(0)"},{transform:`translateY(${H-3}px)`}],o);
  await Promise.race([a.finished.catch(()=>{}),wait(FX.cover+300)]);
  fxScan.hidden=true;
}
/* Đường quét rút đi: mép trên của lớp phủ (el) đi từ trên xuống, để lộ nội dung phía sau */
async function scanOut(el=fx,dur=FX.reveal){
  const H=innerHeight,o={duration:dur,easing:EASE_SCAN,fill:"forwards"};
  fxScan.hidden=false;
  const a=el.animate([{clipPath:"inset(0 0 0 0)"},{clipPath:"inset(100% 0 0 0)"}],o);
  fxScan.animate([{transform:"translateY(0)"},{transform:`translateY(${H}px)`}],o);
  await Promise.race([a.finished.catch(()=>{}),wait(dur+300)]);
}

/* Vào môn (tận dụng chuyển cảnh hố đen #intro cho từng môn khi ở Chế độ Chân trời Sự kiện) */
async function enterSubject(id,rect,was){
  const s=get(id);
  fxBusy=true;
  if(singularityUnlocked&&!reduced()){
    try{await runSingularityPortalFx("in",id,s.color,was)}
    finally{fxDone()}
    return;
  }
  const skipP=armSkip();
  try{
    const grid=$(".grid"),tile=rect&&document.querySelector(`.tile[data-id="${id}"]`);
    if(rect&&grid)grid.classList.add("focus");
    if(tile)tile.classList.add("pick");
    fxShow({color:s.color,cmd:"cd "+id,title:s.title,art:artHTML(id,"xMidYMid")});
    const tok=fxToken,t0=performance.now();

    const expandP=was?coverIn():rect?play(fx,[boxOf(rect),fullBox()],{duration:FX.expand,easing:EASE}):Promise.resolve();
    // phần "mở màn": hình lớn nở ra + đổ màu, gõ lệnh, hiện tên, chạy thanh tiến trình
    const intro=(async()=>{
      await wait(was?FX.cover*.5:rect?FX.expand*.4:0);
      if(tok!==fxToken)return;
      fxArt.animate([{opacity:0,transform:"scale(.82)"},{opacity:1,transform:"none"}],{duration:480,easing:EASE_OUT,fill:"forwards"});
      fx.classList.add("inked");
      await wait(160);
      await typeText(fxCmd,"cd "+id,FX.type,tok);
      if(tok!==fxToken)return;
      fxTitle.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:280,easing:EASE_OUT,fill:"forwards"});
      fxTrack.animate([{opacity:0},{opacity:1}],{duration:200,fill:"forwards"});
      fxBar.animate([{transform:"scaleX(0)"},{transform:"scaleX(.9)"}],{duration:1100,easing:"cubic-bezier(.2,.7,.2,1)",fill:"forwards"});
    })();

    await expandP;
    doOpen(id);                                         // mở môn bên dưới lớp phủ
    const loaded=frameReady(1800);
    const minShow=Math.max(0,FX.holdInk-(performance.now()-t0));
    await Promise.race([skipP,Promise.all([intro,loaded,wait(minShow)])]);

    fxBar.animate([{transform:getComputedStyle(fxBar).transform},{transform:"scaleX(1)"}],{duration:150,fill:"forwards"});
    await Promise.race([wait(170),skipP]);
    await scanOut();
  }finally{fxDone()}
}

/* Ra hub (tận dụng chuyển cảnh hố đen #intro khi ở Chế độ Chân trời Sự kiện) */
async function leaveSubject(){
  const id=viewing,s=get(id),color=s?s.color:"#e2b714";
  fxBusy=true;
  if(singularityUnlocked&&!reduced()){
    try{await runSingularityPortalFx("out",id,color,false)}
    finally{fxDone(true)}
    return;
  }
  const skipP=armSkip();
  try{
    fxShow({color,cmd:"cd ..",title:"Danh sách môn",art:s?artHTML(id,"xMidYMid"):"",still:true});
    await coverIn();
    doClose();
    await wait(60);                                      // chờ hub dựng xong để đo vị trí thẻ
    const grid=$(".grid"),tile=document.querySelector(`.tile[data-id="${id}"]`),r=tile&&tile.getBoundingClientRect();
    if(tile&&grid){grid.classList.add("focus");tile.classList.add("pick")}
    await Promise.race([wait(260),skipP]);
    fxStage.animate([{opacity:1,transform:"none"},{opacity:0,transform:"scale(.92)"}],{duration:200,easing:"ease-in",fill:"forwards"});
    if(r&&r.width){
      setTimeout(()=>{if(grid)grid.classList.remove("focus")},FX.shrink*.55);
      setTimeout(()=>tile.classList.add("play"),FX.shrink*.6);
      setTimeout(()=>tile.classList.remove("play","pick"),FX.shrink*.6+2800);
      await play(fx,[{...fullBox(),opacity:1},{...boxOf(r),opacity:1,offset:.8},{...boxOf(r),opacity:0}],{duration:FX.shrink,easing:EASE,fill:"forwards"});
    }else await play(fx,[{opacity:1},{opacity:0}],{duration:260,fill:"forwards"});
  }finally{fxDone(true)}
}

/* ===== 4b. Màn hình mở đầu & Khóa màn hình =====
   Kỳ dị NaN: hoàn toàn độc lập với danh sách môn học.
   - Khi mới vào trang (hoặc có ?intro, hoặc vừa cập nhật): chạy boot -> dừng ở trạng thái sẵn sàng,
     CHỜ nhấn phím bất kỳ hoặc click bất kỳ vào màn hình mới mở cửa sập bát giác vào hub.
   - Khi ở hub chính và ấn Esc: chạy chuyển cảnh đóng cửa sập bát giác về màn hình khóa (#intro).
   - Khi bấm "Tải lại" lúc có bản mới: khóa vào màn hình loading ở chế độ cập nhật, hiển thị tiến độ tải rồi reload. */
const INTRO={enabled:true,openMs:560,closeMs:500};
const introEl=$("#intro"),inMaskPoly=$("#inMaskPoly"),inEdge=$("#inEdge");
let introGate;const introReady=new Promise(r=>{introGate=r});
let introBusy=false;

const INTRO_EXPR=["0 / 0","[] + {}","0.1 + 0.2","![] == []","undefined","NaN === NaN"];
const INTRO_ROLL=["0.30000000004","NaN","false","true","???","NaN"];
const INTRO_QUIPS=[
  "Á tao bắt được một thằng vào học trộm",
  "Tao biết mày giỏi rồi không phải học đâu",
  "Học làm gì, một đêm cân cả kỳ",
  "Anh em mình cứ thế thôi hẹ hẹ hẹ",
  "Giảm sức mạnh con tướng này giúp em",
  "Học nhiều thế này thì chống thế boy nào được",
  "\"Hồi chiều...hồi chiều trời mưa...\"",
  "Cổ điển, tôn trọng",
  "Sao mày bảo mày không học gì",
  "Học là dấu hiệu của mất sự tin tưởng vào năng lực của bản thân",
  "Sau này giàu rồi thì đừng quên bạn"
];

/**
 * Rotate lock-screen jokes randomly every 5s without repeating consecutively.
 */
function startQuipCycle(quipEl){
  let alive=true,last=INTRO_QUIPS.indexOf(quipEl.textContent);
  const timer=setInterval(()=>{
    if(!alive)return;
    let idx=Math.floor(Math.random()*INTRO_QUIPS.length);
    if(INTRO_QUIPS.length>1&&idx===last)idx=(idx+1+Math.floor(Math.random()*(INTRO_QUIPS.length-1)))%INTRO_QUIPS.length;
    last=idx;
    const next=INTRO_QUIPS[idx];
    const anim=quipEl.animate([{opacity:1,transform:"translateY(0) scale(1)"},{opacity:0,transform:"translateY(-6px) scale(0.96)"}],{duration:170,easing:"ease-in"});
    anim.onfinish=()=>{
      if(!alive)return;
      quipEl.textContent=next;
      quipEl.animate([{opacity:0,transform:"translateY(8px) scale(0.95)"},{opacity:1,transform:"translateY(-1px) scale(1.03)",offset:0.65},{opacity:1,transform:"translateY(0) scale(1)"}],{duration:280,easing:EASE_OUT});
    };
  },5000);
  return ()=>{alive=false;clearInterval(timer)};
}

/** Runtime-only flag: reset automatically whenever page reloads. */
let singularityUnlocked=false,bhSkyStarted=false;

/** Activate 3D warped Black-Hole Hub (subject names stretched in 3D, no card art/tethers/outer rings/particles). */
function activateSingularityHub(){
  singularityUnlocked=true;
  document.documentElement.classList.add("singularity-mode");
  if(bhSkyStarted)return;
  const sky=$("#bhSky");if(!sky)return;
  bhSkyStarted=true;
  const ctx=sky.getContext("2d");
  let W=innerWidth,H=innerHeight,dpr=1;
  const fit=()=>{W=innerWidth;H=innerHeight;dpr=Math.min(2,devicePixelRatio||1);sky.width=Math.round(W*dpr);sky.height=Math.round(H*dpr)};
  fit();addEventListener("resize",fit);

  const loop=now=>{
    const t=now/1000;
    const root=document.documentElement;
    if(root.classList.contains("singularity-mode")&&
       !root.classList.contains("intro-on")&&
       !document.body.classList.contains("viewing")){
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,W,H);
      const grid=$(".grid");
      const gr=grid?grid.getBoundingClientRect():{left:0,top:0,width:W,height:H};
      const cx=gr.left+gr.width/2,cy=gr.top+gr.height/2;
      const bhR=Math.min(54,Math.max(32,Math.min(gr.width,gr.height)*0.1));

      // Hố đen 3D với hào quang bẻ cong ánh sáng bất đối xứng (không elip ngoài, không hạt bay, không đường nối)
      const glow=ctx.createRadialGradient(cx-bhR*0.22,cy-bhR*0.18,bhR*0.65,cx,cy,bhR*3.4);
      glow.addColorStop(0,"rgba(255,248,225,0.48)");
      glow.addColorStop(0.28,"rgba(226,183,20,0.2)");
      glow.addColorStop(0.58,"rgba(110,165,255,0.07)");
      glow.addColorStop(1,"rgba(0,0,0,0)");
      ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx,cy,bhR*3.4,0,Math.PI*2);ctx.fill();

      // Vùng khối cầu 3D đen đặc + đổ bóng lõm không-thời gian bên trong chân trời sự kiện
      ctx.fillStyle="#000000";ctx.beginPath();ctx.arc(cx,cy,bhR,0,Math.PI*2);ctx.fill();
      const sphere=ctx.createRadialGradient(cx+bhR*0.24,cy+bhR*0.22,bhR*0.1,cx,cy,bhR);
      sphere.addColorStop(0,"rgba(0,0,0,1)");
      sphere.addColorStop(0.76,"rgba(0,0,0,0.96)");
      sphere.addColorStop(1,"rgba(255,235,180,0.16)");
      ctx.fillStyle=sphere;ctx.beginPath();ctx.arc(cx,cy,bhR,0,Math.PI*2);ctx.fill();

      // Viền photon 3D lệch sáng Doppler ôm gọn quanh mặt cầu
      ctx.save();
      const rim=ctx.createLinearGradient(cx-bhR,cy-bhR,cx+bhR,cy+bhR);
      rim.addColorStop(0,"rgba(255,250,235,0.95)");
      rim.addColorStop(0.55,"rgba(255,220,140,0.55)");
      rim.addColorStop(1,"rgba(165,215,255,0.28)");
      ctx.shadowColor="rgba(255,236,185,0.85)";ctx.shadowBlur=22;
      ctx.strokeStyle=rim;ctx.lineWidth=2.4;
      ctx.beginPath();ctx.arc(cx,cy,bhR,0,Math.PI*2);ctx.stroke();
      ctx.restore();

      // Tên các môn học bị kéo dãn, bẻ nghiêng méo mó 3 chiều hút về tâm hố đen
      const tiles=[...document.querySelectorAll(".tile")];
      const rx=Math.max(105,Math.min(gr.width*0.33,365));
      const ry=Math.max(88,Math.min(gr.height*0.3,190));
      tiles.forEach((tile,i)=>{
        const hov=tile.matches(":hover,:focus-within,.pick")?1:0;
        const ang=(i/Math.max(1,tiles.length))*Math.PI*2-Math.PI/2+t*0.048;
        const tug=(1-hov)*(0.09+0.13*(0.5+0.5*Math.sin(t*1.25+i*1.6)));
        const wobX=Math.cos(t*0.85+i*2.1)*(1-hov)*4;
        const wobY=Math.sin(t*1.15+i*1.4)*(1-hov)*3.5;
        const ox=Math.cos(ang)*rx*(1-tug)+wobX;
        const oy=Math.sin(ang)*ry*(1-tug)+wobY;

        if(!fxBusy&&!introBusy){
          const d=1-hov*0.88;
          const rxDeg=(-Math.sin(ang)*30+Math.sin(t+i)*5)*d;
          const ryDeg=(Math.cos(ang)*36+Math.cos(t*0.9+i)*5)*d;
          const rzDeg=(Math.cos(ang)*10+Math.sin(t*0.7+i)*3)*d;
          const skx=(Math.sin(ang*2)*16)*d;
          const sky=(-Math.cos(ang*2)*10)*d;
          const sx=hov?1.12:(1.2+tug*0.34);
          const sy=hov?1.12:(0.82-tug*0.14);
          tile.style.setProperty("--ox",ox.toFixed(1)+"px");
          tile.style.setProperty("--oy",oy.toFixed(1)+"px");
          tile.style.setProperty("--rx",rxDeg.toFixed(1)+"deg");
          tile.style.setProperty("--ry",ryDeg.toFixed(1)+"deg");
          tile.style.setProperty("--rz",rzDeg.toFixed(1)+"deg");
          tile.style.setProperty("--skx",skx.toFixed(1)+"deg");
          tile.style.setProperty("--sky",sky.toFixed(1)+"deg");
          tile.style.setProperty("--sx",sx.toFixed(3));
          tile.style.setProperty("--sy",sy.toFixed(3));
        }
      });
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/**
 * 60fps Canvas stage + hidden Particle Fusion Easter Egg:
 * - Passive constellation & mouse embers
 * - Gathering particles loosely draws them into a gently swirling, breathing cluster until critical mass (80)
 * - Moving too fast strains & snaps outer particle bonds; critical mass triggers Collapse -> Supernova -> Slow Black Hole Devour -> Void White Portal -> Plunge.
 */
const hexRgb=h=>{const m=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(h||"");return m?`${parseInt(m[1],16)},${parseInt(m[2],16)},${parseInt(m[3],16)}`:"226,183,20"};

function createSingularityCanvas(canvas,orbEl,opts={}){
  const ctx=canvas.getContext("2d");
  const CRITICAL=80;
  const COLLAPSE_MS=1050,EXPLODE_MS=900,DEVOUR_MS=4600,PLUNGE_MS=1450,SUCK_MS=2350;
  let suckMs=SUCK_MS;
  let W=innerWidth,H=innerHeight,dpr=1,cx=W/2,cy=H/2,R=200;
  let raf=0,prog=0,fusionEnabled=false,phase="idle",phaseT0=0;
  let singX=W/2,singY=H/2,bhX=W/2,bhY=H/2,flashA=0,blackA=0,blastAt=0;
  const ptr={x:W/2,y:H/2,sx:W/2,sy:H/2,lx:W/2,ly:H/2,psx:W/2,psy:H/2,spd:0,active:false};
  const rings=[{r:10,a:0.9,spd:18,w:2.5}];
  const embers=[],shards=[],warpRays=[];

  const mkNode=(edge=false)=>{
    let x=Math.random()*W,y=Math.random()*H;
    let vx=(Math.random()-.5)*0.65,vy=(Math.random()-.5)*0.65;
    if(edge){
      const s=Math.floor(Math.random()*4);
      if(s===0){x=-12;y=Math.random()*H;vx=0.55+Math.random()*0.85}
      else if(s===1){x=W+12;y=Math.random()*H;vx=-(0.55+Math.random()*0.85)}
      else if(s===2){x=Math.random()*W;y=-12;vy=0.55+Math.random()*0.85}
      else{x=Math.random()*W;y=H+12;vy=-(0.55+Math.random()*0.85)}
    }
    return {
      x,y,vx,vy,
      r:1.3+Math.random()*1.7,gold:Math.random()<0.42,ph:Math.random()*Math.PI*2,
      bound:false,orbAng:Math.random()*Math.PI*2,orbSeed:Math.random(),cooldownUntil:0
    };
  };
  const nodes=Array.from({length:84},()=>mkNode(false));

  function resize(){
    W=innerWidth;H=innerHeight;dpr=Math.min(2,devicePixelRatio||1);
    canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
    cx=W/2;cy=H/2;
    R=Math.max(156,Math.min(275,Math.min(W*0.4,H*0.33)));
  }
  resize();

  const onMove=e=>{
    ptr.x=e.clientX;ptr.y=e.clientY;
    if(!ptr.active){ptr.sx=ptr.x;ptr.sy=ptr.y;ptr.lx=ptr.x;ptr.ly=ptr.y}
    ptr.active=true;
    if(phase!=="idle")return;
    const dist=Math.hypot(ptr.x-ptr.lx,ptr.y-ptr.ly);
    if(dist>10&&embers.length<40){
      embers.push({
        x:ptr.x+(Math.random()-.5)*8,y:ptr.y+(Math.random()-.5)*8,
        vx:(ptr.x-ptr.lx)*0.06+(Math.random()-.5)*0.8,
        vy:(ptr.y-ptr.ly)*0.06-0.3-Math.random()*0.6,
        a:0.75,sz:1.4+Math.random()*1.8
      });
      ptr.lx=ptr.x;ptr.ly=ptr.y;
    }
  };
  const onLeave=()=>{ptr.active=false};
  addEventListener("pointermove",onMove,{passive:true});
  addEventListener("pointerleave",onLeave);
  addEventListener("resize",resize);

  let prev=performance.now();
  const t0=prev;
  function draw(now){
    const dt=Math.min(0.05,(now-prev)/1000);prev=now;
    const t=(now-t0)/1000;
    const tx=ptr.active?ptr.x:cx,ty=ptr.active?ptr.y:cy;
    ptr.psx=ptr.sx;ptr.psy=ptr.sy;
    ptr.sx+=(tx-ptr.sx)*0.22;ptr.sy+=(ty-ptr.sy)*0.22;
    const stepD=Math.hypot(ptr.sx-ptr.psx,ptr.sy-ptr.psy);
    ptr.spd=ptr.active?(ptr.spd*0.45+(stepD/Math.max(0.008,dt))*0.55):0;
    const nx=(ptr.sx-cx)/Math.max(1,W),ny=(ptr.sy-cy)/Math.max(1,H);

    if(orbEl&&phase==="idle"){
      orbEl.style.transform=`translate3d(${(nx*12).toFixed(1)}px,${(ny*9).toFixed(1)}px,0)`;
    }

    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,W,H);

    const boundNodes=nodes.filter(n=>n.bound);
    const ratio=Math.min(1,boundNodes.length/CRITICAL);

    // ---- PHA IDLE & GOM HẠT (RẤT DỄ ĐỨT LIÊN KẾT NẾU KHÔNG DI CHUYỂN CHẬM) ----
    if(phase==="idle"){
      let freeCnt=0;
      for(const n of nodes)if(!n.bound)freeCnt++;
      if(fusionEnabled&&ptr.active){
        for(let k=0;k<2&&freeCnt<80;k++){nodes.push(mkNode(true));freeCnt++}
      }
      const grabR=135+ratio*45;
      const snapR=40+ratio*10;
      const maxLag=34+ratio*8;
      const strain=Math.max(0,(ptr.spd-275)/220);
      const follow=0.145+ratio*0.025;
      for(const n of nodes){
        if(!n.bound){
          n.x+=n.vx;n.y+=n.vy;
          if(Math.hypot(n.vx,n.vy)>0.72){n.vx*=0.975;n.vy*=0.975}
          if(n.x<-25)n.x=W+25;else if(n.x>W+25)n.x=-25;
          if(n.y<-25)n.y=H+25;else if(n.y>H+25)n.y=-25;
          if(ptr.active&&now>=n.cooldownUntil){
            const dx=ptr.sx-n.x,dy=ptr.sy-n.y,d=Math.hypot(dx,dy);
            if(fusionEnabled&&d<snapR&&ptr.spd<330){
              n.bound=true;
              n.orbAng=Math.atan2(n.y-ptr.sy,n.x-ptr.sx);
              embers.push({x:n.x,y:n.y,vx:0,vy:-0.4,a:0.9,sz:2.1});
            }else if(d<grabR&&d>4){
              const f=(1-d/grabR)*(fusionEnabled?(1.25+ratio*1.4):0.4);
              n.x+=dx/d*f;n.y+=dy/d*f;
            }
          }
        }else{
          // Quay nhẹ nhàng & dập dìu chuyển động quanh con trỏ
          n.orbAng+=(0.45+ratio*0.55)*dt;
          const baseR=(42-ratio*28)*(0.3+0.7*n.orbSeed);
          const breathe=Math.sin(t*(2.1+n.orbSeed*1.4)+n.ph)*(2.2+(1-ratio)*2.0);
          const sway=Math.sin(t*1.4+n.ph)*0.15;
          const rr=Math.max(3,baseR+breathe);
          const gx=ptr.sx+Math.cos(n.orbAng+sway)*rr;
          const gy=ptr.sy+Math.sin(n.orbAng+sway)*rr;
          n.x+=(gx-n.x)*follow;n.y+=(gy-n.y)*follow;

          // Chỉ cần di chuyển không chậm -> kéo giãn vượt ngưỡng, đứt liên kết & văng hạt ra liền
          const dLag=Math.hypot(gx-n.x,gy-n.y);
          const shearSnap=strain>0.12&&Math.random()<strain*0.42*(0.35+n.orbSeed);
          if(dLag>maxLag||shearSnap){
            n.bound=false;
            n.cooldownUntil=now+1150;
            const outAng=Math.atan2(n.y-ptr.sy,n.x-ptr.sx)+(Math.random()-.5)*0.7;
            const fling=1.6+Math.random()*1.4;
            n.vx=Math.cos(outAng)*fling;
            n.vy=Math.sin(outAng)*fling;
            embers.push({x:n.x,y:n.y,vx:n.vx*0.8,vy:n.vy*0.8,a:0.9,sz:2.2,c:"#e06c75"});
          }
        }
      }

      let boundNow=0;
      for(const n of nodes)if(n.bound)boundNow++;
      if(fusionEnabled&&boundNow>=CRITICAL){
        phase="collapse";phaseT0=now;
        singX=ptr.sx;singY=ptr.sy;bhX=singX;bhY=singY;
        if(orbEl)orbEl.style.transform="";
        if(opts.onCritical)opts.onCritical();
      }
    }

    // ---- PHA 1: SỤP ĐỔ THÀNH ĐIỂM KỲ DỊ ----
    if(phase==="collapse"){
      const u=Math.min(1,(now-phaseT0)/COLLAPSE_MS);
      const shk=u*5;
      introEl.style.transform=`translate(${((Math.random()-.5)*shk).toFixed(1)}px,${((Math.random()-.5)*shk).toFixed(1)}px)`;
      for(const n of nodes){
        const dx=singX-n.x,dy=singY-n.y;
        const ang=Math.atan2(dy,dx)+0.95;
        const spd=(9+u*22)*(n.bound?1.3:0.75);
        n.x+=Math.cos(ang)*spd*0.26+dx*(0.08+u*0.2);
        n.y+=Math.sin(ang)*spd*0.26+dy*(0.08+u*0.2);
      }
      const coreR=Math.max(2,28*(1-u));
      const halo=ctx.createRadialGradient(singX,singY,0,singX,singY,coreR*2.9);
      halo.addColorStop(0,"rgba(255,250,230,0.98)");
      halo.addColorStop(0.45,"rgba(226,183,20,0.75)");
      halo.addColorStop(1,"rgba(226,183,20,0)");
      ctx.fillStyle=halo;ctx.beginPath();ctx.arc(singX,singY,coreR*2.9,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#ffffff";ctx.beginPath();ctx.arc(singX,singY,coreR*0.45,0,Math.PI*2);ctx.fill();

      if(u>=1){
        phase="explode";phaseT0=now;flashA=0.82;
        rings.push(
          {cx:singX,cy:singY,r:6,a:1,spd:26,w:5,c:"255,247,214"},
          {cx:singX,cy:singY,r:4,a:0.95,spd:18,w:3.5,c:"226,183,20"},
          {cx:singX,cy:singY,r:2,a:0.85,spd:12,w:2.5,c:"224,108,117"}
        );
        for(let i=0;i<96;i++){
          const a=Math.random()*Math.PI*2,spd=4+Math.random()*17;
          shards.push({
            x:singX,y:singY,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,
            sz:1.5+Math.random()*3,c:i%4===0?"#ffffff":i%3===0?"#e06c75":"#e2b714",a:1
          });
        }
      }
    }

    // ---- PHA 2: PHÁT NỔ SIÊU TÂN TINH ----
    if(phase==="explode"){
      const u=Math.min(1,(now-phaseT0)/EXPLODE_MS);
      const shk=(1-u)*8;
      introEl.style.transform=`translate(${((Math.random()-.5)*shk).toFixed(1)}px,${((Math.random()-.5)*shk).toFixed(1)}px)`;
      flashA=Math.max(0,0.82*(1-u*2));
      for(const s of shards){
        s.x+=s.vx;s.y+=s.vy;s.vx*=0.955;s.vy*=0.955;
      }
      if(u>=1){
        introEl.style.transform="";
        phase="devour";phaseT0=now;
      }
    }

    // ---- PHA 3: HỐ ĐEN HÚT CHẬM ĐỂ CHIÊM NGƯỠNG -> MÀN ĐEN & VÒNG TRÒN TRẮNG ----
    if(phase==="devour"){
      const u=Math.min(1,(now-phaseT0)/DEVOUR_MS);
      const moveU=Math.min(1,u/0.28);
      bhX=singX+(cx-singX)*(1-Math.pow(1-moveU,3));
      bhY=singY+(cy-singY)*(1-Math.pow(1-moveU,3));
      blackA=Math.max(0,Math.min(1,(u-0.18)/0.68));

      // Hút chậm theo đường xoắn trôn ốc vào chân trời sự kiện
      const pull=0.016+u*0.068;
      const swirl=2.2+u*8.5;
      for(const s of shards){
        const dx=bhX-s.x,dy=bhY-s.y,d=Math.hypot(dx,dy)+0.1;
        const ang=Math.atan2(dy,dx)+0.88;
        s.x+=Math.cos(ang)*swirl+dx*pull;
        s.y+=Math.sin(ang)*swirl+dy*pull;
        s.a=d<28?0:Math.max(0,1-u*0.82);
      }
      for(const n of nodes){
        const dx=bhX-n.x,dy=bhY-n.y,d=Math.hypot(dx,dy)+0.1;
        const ang=Math.atan2(dy,dx)+0.95;
        n.x+=Math.cos(ang)*(swirl*0.75)+dx*pull;
        n.y+=Math.sin(ang)*(swirl*0.75)+dy*pull;
      }
      if(u>=1){
        phase="void";blackA=1;flashA=0;
        if(opts.onVoid)opts.onVoid();
      }
    }

    // ---- PHA 4, 5 & 6: HƯ VÔ ĐEN + VÒNG TRÒN TRẮNG, RƠI VÀO HỐ ĐEN & HÚT NGƯỢC KHI ESC ----
    const fadeWorld=(phase==="void"||phase==="plunge"||phase==="suckIn")?0:phase==="devour"?Math.max(0,1-blackA):phase==="blast"?Math.max(0,1-(now-blastAt)/360):1;

    if(fadeWorld>0.01){
      ctx.lineWidth=0.8;
      const strained=ptr.spd>280;
      for(let i=0;i<nodes.length;i++){
        const a=nodes[i];
        if(phase==="idle"&&ptr.active&&!a.bound){
          const dp=Math.hypot(a.x-ptr.sx,a.y-ptr.sy);
          if(dp<135){
            ctx.strokeStyle=`rgba(226,183,20,${((1-dp/135)*0.21*fadeWorld).toFixed(3)})`;
            ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(ptr.sx,ptr.sy);ctx.stroke();
          }
        }
        for(let j=i+1;j<nodes.length;j++){
          const b=nodes[j];
          if(a.bound&&b.bound&&phase==="idle"){
            const d=Math.hypot(a.x-b.x,a.y-b.y);
            if(d<58){
              ctx.lineWidth=0.7+ratio*1.35;
              const colStr=strained?"224,108,117":ratio>0.75?"255,205,130":ratio>0.4?"226,183,20":"235,233,220";
              ctx.strokeStyle=`rgba(${colStr},${((0.24+ratio*0.58)*(1-d/58)*fadeWorld).toFixed(3)})`;
              ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
            }
          }else if(!a.bound&&!b.bound){
            const d=Math.hypot(a.x-b.x,a.y-b.y);
            if(d<125){
              ctx.lineWidth=0.75;
              ctx.strokeStyle=`rgba(209,208,197,${((1-d/125)*0.11*fadeWorld).toFixed(3)})`;
              ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
            }
          }
        }
        const pulse=0.55+0.45*Math.sin(t*2.2+a.ph);
        ctx.globalAlpha=(a.bound?(0.78+0.22*ratio):(0.35+0.45*pulse))*fadeWorld;
        ctx.fillStyle=a.bound?(ratio>0.78?"#fff2c6":ratio>0.45?"#e2b714":"#e6939d"):(a.gold?"#e2b714":"#e2e1d8");
        ctx.beginPath();ctx.arc(a.x,a.y,a.bound?a.r*(1+ratio*0.55):a.r,0,Math.PI*2);ctx.fill();
      }
      ctx.globalAlpha=1;

      if(phase==="idle"&&fusionEnabled&&boundNodes.length>=3){
        const cr=14+ratio*28;
        const cg=ctx.createRadialGradient(ptr.sx,ptr.sy,0,ptr.sx,ptr.sy,cr);
        const coreCol=ratio>0.75?"255,235,175":ratio>0.4?"226,183,20":"209,208,197";
        cg.addColorStop(0,`rgba(${coreCol},${(0.14+ratio*0.55).toFixed(3)})`);
        cg.addColorStop(1,`rgba(${coreCol},0)`);
        ctx.fillStyle=cg;ctx.beginPath();ctx.arc(ptr.sx,ptr.sy,cr,0,Math.PI*2);ctx.fill();
      }

      for(let i=embers.length-1;i>=0;i--){
        const em=embers[i];
        em.x+=em.vx;em.y+=em.vy;em.a*=0.93;
        if(em.a<0.03){embers.splice(i,1);continue}
        ctx.globalAlpha=em.a*fadeWorld;ctx.fillStyle=em.c||"#e2b714";
        ctx.beginPath();ctx.arc(em.x,em.y,em.sz,0,Math.PI*2);ctx.fill();
      }
      ctx.globalAlpha=1;

      for(const s of shards){
        if(s.a<=0.02)continue;
        ctx.globalAlpha=s.a;ctx.fillStyle=s.c;
        ctx.beginPath();ctx.arc(s.x,s.y,s.sz,0,Math.PI*2);ctx.fill();
      }
      ctx.globalAlpha=1;

      const ringAlpha=phase==="devour"?Math.max(0,1-blackA*1.35):fadeWorld;
      if(ringAlpha>0.01){
        ctx.save();
        ctx.globalAlpha=ringAlpha;
        ctx.beginPath();ctx.arc(cx,cy,R*1.04,0,Math.PI*2);
        ctx.strokeStyle="rgba(255,255,255,0.05)";ctx.lineWidth=1;ctx.stroke();

        ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);
        ctx.strokeStyle="rgba(255,255,255,0.08)";ctx.lineWidth=2.2;ctx.stroke();

        if(prog>0.002){
          const a0=-Math.PI/2,a1=a0+prog*Math.PI*2;
          ctx.save();
          ctx.shadowColor="rgba(226,183,20,0.55)";ctx.shadowBlur=18;
          ctx.beginPath();ctx.arc(cx,cy,R,a0,a1);
          ctx.strokeStyle="#e2b714";ctx.lineWidth=3.2;ctx.lineCap="round";ctx.stroke();
          ctx.restore();
          const hx=cx+Math.cos(a1)*R,hy=cy+Math.sin(a1)*R;
          const glow=ctx.createRadialGradient(hx,hy,0,hx,hy,16);
          glow.addColorStop(0,"rgba(255,243,196,0.95)");glow.addColorStop(1,"rgba(226,183,20,0)");
          ctx.fillStyle=glow;ctx.beginPath();ctx.arc(hx,hy,16,0,Math.PI*2);ctx.fill();
        }

        for(let w=0;w<2;w++){
          ctx.beginPath();
          for(let i=0;i<=96;i++){
            const a=i/96*Math.PI*2;
            const amp=w===0?(Math.sin(a*5+t*2.8)*4+Math.cos(a*9-t*1.9)*2):(Math.cos(a*4-t*2.3)*3.5+Math.sin(a*7+t*1.6)*2);
            const rr=R*(w===0?0.74:0.71)+amp;
            const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;
            if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
          }
          ctx.strokeStyle=w===0?"rgba(226,183,20,0.24)":"rgba(209,208,197,0.12)";
          ctx.lineWidth=1.25;ctx.stroke();
        }
        ctx.restore();
      }
    }

    // Màn đen nuốt chửng màu & toàn khung hình (trong devour / void / plunge / blast)
    if(blackA>0.005){
      const voidR=Math.hypot(W,H)*(0.12+blackA*0.95);
      const bg=ctx.createRadialGradient(bhX,bhY,Math.min(voidR*0.55,140),bhX,bhY,voidR);
      bg.addColorStop(0,`rgba(0,0,0,${Math.min(1,blackA*1.35).toFixed(3)})`);
      bg.addColorStop(1,`rgba(0,0,0,${(blackA*blackA).toFixed(3)})`);
      ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    }

    // Hố đen + đĩa bồi tụ đang hút chậm trong pha devour (chuyển dần sang trắng ở cuối pha)
    if(phase==="devour"){
      const u=Math.min(1,(now-phaseT0)/DEVOUR_MS);
      const grow=Math.sin(Math.min(1,u*1.3)*Math.PI*0.5);
      const hr=u>0.82?(82-(u-0.82)/0.18*34):(14+grow*68);
      const wh=Math.max(0,(u-0.75)/0.25);
      const rc=Math.round(255).toString();
      const gc=Math.round(232+wh*23);
      const bc=Math.round(155+wh*100);
      ctx.save();
      ctx.shadowColor=`rgba(${rc},${gc},${bc},0.9)`;ctx.shadowBlur=26;
      ctx.strokeStyle=`rgba(${rc},${gc},${bc},0.95)`;
      ctx.lineWidth=2.6;
      ctx.beginPath();ctx.arc(bhX,bhY,hr+2,0,Math.PI*2);ctx.stroke();
      ctx.restore();
      ctx.fillStyle="#000000";
      ctx.beginPath();ctx.arc(bhX,bhY,hr,0,Math.PI*2);ctx.fill();
    }

    // Vòng tròn trắng ở chính giữa màn hình đen sau khi hút xong
    if(phase==="void"){
      ctx.fillStyle="#000000";ctx.fillRect(0,0,W,H);
      const hov=(ptr.active&&Math.hypot(ptr.sx-cx,ptr.sy-cy)<74)?1:0;
      const pr=48+Math.sin(t*2.4)*1.4-hov*2.5;
      const aura=ctx.createRadialGradient(cx,cy,pr*0.75,cx,cy,pr*(2.3+hov*0.4));
      aura.addColorStop(0,`rgba(255,255,255,${(0.2+hov*0.14).toFixed(3)})`);
      aura.addColorStop(0.5,"rgba(255,255,255,0.06)");
      aura.addColorStop(1,"rgba(255,255,255,0)");
      ctx.fillStyle=aura;ctx.beginPath();ctx.arc(cx,cy,pr*(2.4+hov*0.4),0,Math.PI*2);ctx.fill();

      ctx.fillStyle="#000000";ctx.beginPath();ctx.arc(cx,cy,pr,0,Math.PI*2);ctx.fill();
      ctx.save();
      ctx.shadowColor="rgba(255,255,255,0.92)";ctx.shadowBlur=18+hov*10;
      ctx.strokeStyle="#ffffff";ctx.lineWidth=2.6+hov*0.9;
      ctx.beginPath();ctx.arc(cx,cy,pr,0,Math.PI*2);ctx.stroke();
      ctx.restore();
    }

    // Pha bị hút vào vòng tròn trắng với góc máy méo mó như rơi vào hố đen thật
    if(phase==="plunge"){
      const u=Math.min(1,(now-phaseT0)/PLUNGE_MS);
      const ease=u*u*(1.15+u*0.85);
      ctx.fillStyle="#000000";ctx.fillRect(0,0,W,H);

      // Méo góc máy 3D mạnh dần trên khung #intro (giữ scale đủ lớn để không hở mép)
      const rx=(Math.sin(u*9.5)*7+u*10).toFixed(2);
      const ry=(Math.cos(u*8.2)*7-u*9).toFixed(2);
      const rz=(Math.sin(u*6.5)*8+u*u*28).toFixed(2);
      const skx=(Math.sin(u*14)*(4+u*15)).toFixed(2);
      const sky=(Math.cos(u*11.5)*(3+u*11)).toFixed(2);
      const scl=(1.32+u*u*2.6).toFixed(3);
      introEl.style.transform=`perspective(460px) scale(${scl}) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) skew(${skx}deg,${sky}deg)`;
      introEl.style.filter=`contrast(${(1+u*0.85).toFixed(2)}) brightness(${(1+u*0.65).toFixed(2)})`;

      // Điểm hút lệch trục tạo cảm giác rơi xoáy chân thực
      const vx=cx+Math.sin(u*10)*48*(1-u*0.5);
      const vy=cy+Math.cos(u*8.5)*36*(1-u*0.5);

      // Lưới không-thời gian méo (các vòng elip lệch trục lao về phía người xem)
      for(let k=0;k<8;k++){
        const p=(k/8+u*2.2)%1;
        const rxE=36+Math.pow(p,2.1)*Math.hypot(W,H)*0.78;
        const ryE=rxE*(0.62+0.34*Math.sin(u*7+k));
        ctx.save();
        ctx.translate(vx,vy);
        ctx.rotate(u*2.4+k*0.42);
        ctx.strokeStyle=`rgba(255,255,255,${((1-p)*0.28).toFixed(3)})`;
        ctx.lineWidth=1+p*2.4;
        ctx.beginPath();ctx.ellipse(0,0,rxE,ryE,0,0,Math.PI*2);ctx.stroke();
        ctx.restore();
      }

      // Vệt sáng tương đối tính bẻ cong lao qua mép ống kính
      for(const ryRay of warpRays){
        ryRay.r+=ryRay.spd*(0.6+ease*4.2);
        ryRay.a+=ryRay.curve*dt*(1+u*3.5);
        if(ryRay.r>Math.hypot(W,H)*0.9){ryRay.r=14+Math.random()*30}
        const r0=ryRay.r,r1=r0+18+ease*135;
        ctx.strokeStyle=ryRay.c;
        ctx.lineWidth=ryRay.w*(1+u*1.8);
        ctx.beginPath();
        ctx.moveTo(vx+Math.cos(ryRay.a)*r0,vy+Math.sin(ryRay.a)*r0);
        ctx.lineTo(vx+Math.cos(ryRay.a+ryRay.curve*0.04)*r1,vy+Math.sin(ryRay.a+ryRay.curve*0.04)*r1);
        ctx.stroke();
      }

      // Vòng tròn trắng méo dần + quang sai xanh/vàng phóng đại nuốt trọn góc máy
      const hr=48+Math.pow(u,2.3)*Math.hypot(W,H)*0.85;
      const sxR=hr*(1+Math.sin(u*15)*0.18);
      const syR=hr*(1-Math.sin(u*15)*0.14);
      ctx.save();
      ctx.translate(vx,vy);ctx.rotate(u*1.6);
      ctx.strokeStyle="rgba(125,215,255,0.65)";ctx.lineWidth=2.5+u*4;
      ctx.beginPath();ctx.ellipse(-6*u,-4*u,sxR*1.04,syR*0.97,0,0,Math.PI*2);ctx.stroke();
      ctx.strokeStyle="rgba(255,220,135,0.65)";ctx.lineWidth=2.5+u*4;
      ctx.beginPath();ctx.ellipse(6*u,4*u,sxR*0.97,syR*1.04,0,0,Math.PI*2);ctx.stroke();
      ctx.shadowColor="rgba(255,255,255,0.95)";ctx.shadowBlur=24+u*30;
      ctx.strokeStyle="#ffffff";ctx.lineWidth=3+u*6;
      ctx.beginPath();ctx.ellipse(0,0,sxR,syR,0,0,Math.PI*2);ctx.stroke();
      ctx.restore();

      flashA=u>0.8?(u-0.8)/0.2*0.92:0;
    }

    // Pha hút ngược Hub về hố đen khi ấn Esc: dài, mượt, không bị cắt cụt (hội tụ êm về vòng trắng 48px)
    if(phase==="suckIn"){
      const u=Math.min(1,(now-phaseT0)/suckMs);
      const maxD=Math.hypot(W,H)*0.78;
      // Nền tối tăng dần từ trong suốt đến đen đặc hoàn toàn ở 62%
      blackA=Math.min(1,Math.pow(Math.min(1,u/0.62),1.35));
      ctx.fillStyle=`rgba(0,0,0,${blackA.toFixed(3)})`;
      ctx.fillRect(0,0,W,H);

      // Lắng dần ở 35% cuối để chuyển tiếp sang màn hình vòng trắng 0% giật
      const settle=Math.max(0,(u-0.65)/0.35);
      const calm=1-Math.pow(settle,1.6);

      // Các vòng không-thời gian méo thu nhỏ xoáy vào tâm rồi tan êm
      if(calm>0.01){
        for(let k=0;k<7;k++){
          const p=Math.max(0.04,((k/7-u*2.4)%1+1)%1);
          const rxE=48+Math.pow(p,1.9)*maxD;
          const ryE=rxE*(0.66+0.26*Math.sin(u*9+k));
          ctx.save();
          ctx.translate(cx,cy);
          ctx.rotate(-u*3.6+k*0.45);
          ctx.strokeStyle=`rgba(255,255,255,${((1-Math.abs(p-0.5)*1.5)*0.3*calm).toFixed(3)})`;
          ctx.lineWidth=(1+p*2.1)*calm;
          ctx.beginPath();ctx.ellipse(0,0,rxE,ryE,0,0,Math.PI*2);ctx.stroke();
          ctx.restore();
        }
      }

      // Vệt sáng xoáy ngược giảm tốc & mờ dần khi mọi thứ đã bị hút sạch
      for(const ryRay of warpRays){
        ryRay.r-=ryRay.spd*(1.1+u*2.8)*(0.25+0.75*calm);
        ryRay.a+=ryRay.curve*dt*(1.5+u*3.2)*calm;
        if(ryRay.r<42){
          if(settle>0.25)continue;
          ryRay.r=maxD*(0.6+Math.random()*0.4);
        }
        const r0=ryRay.r,r1=r0+(20+u*80)*calm;
        ctx.save();
        ctx.globalAlpha=calm;
        ctx.strokeStyle=ryRay.c;
        ctx.lineWidth=ryRay.w*(0.85+0.6*calm);
        ctx.beginPath();
        ctx.moveTo(cx+Math.cos(ryRay.a)*r0,cy+Math.sin(ryRay.a)*r0);
        ctx.lineTo(cx+Math.cos(ryRay.a-ryRay.curve*0.04)*r1,cy+Math.sin(ryRay.a-ryRay.curve*0.04)*r1);
        ctx.stroke();
        ctx.restore();
      }

      // Lỗ đen phồng nhẹ giữa cao trào rồi co êm đúng về bán kính 48px khớp pha void
      const swell=Math.sin(Math.min(1,u/0.75)*Math.PI)*56*(1-settle);
      const pr=48+swell+(Math.sin(t*2.4)*1.4)*settle;
      const auraA=0.2+0.22*Math.sin(u*Math.PI)*(1-settle);
      const aura=ctx.createRadialGradient(cx,cy,pr*0.75,cx,cy,pr*(2.3+0.5*(1-settle)));
      aura.addColorStop(0,`rgba(255,255,255,${auraA.toFixed(3)})`);
      aura.addColorStop(0.5,"rgba(255,255,255,0.06)");
      aura.addColorStop(1,"rgba(255,255,255,0)");
      ctx.fillStyle=aura;ctx.beginPath();ctx.arc(cx,cy,pr*2.8,0,Math.PI*2);ctx.fill();

      ctx.fillStyle="#000000";ctx.beginPath();ctx.arc(cx,cy,pr,0,Math.PI*2);ctx.fill();
      ctx.save();
      ctx.shadowColor="rgba(255,255,255,0.92)";ctx.shadowBlur=18+16*calm;
      ctx.strokeStyle=`rgba(255,255,255,${(0.55+u*0.45).toFixed(3)})`;
      ctx.lineWidth=2.6+1.2*calm;
      ctx.beginPath();ctx.arc(cx,cy,pr,0,Math.PI*2);ctx.stroke();
      ctx.restore();

      if(u>=1){
        phase="void";blackA=1;flashA=0;
        if(opts.onVoid)opts.onVoid();
      }
    }

    // Chớp sáng siêu tân tinh / Big Bang
    if(phase==="blast"&&flashA>0){flashA*=0.86;if(flashA<0.01)flashA=0}
    if(flashA>0.01){
      ctx.fillStyle=`rgba(255,248,225,${flashA.toFixed(3)})`;
      ctx.fillRect(0,0,W,H);
    }

    for(let i=rings.length-1;i>=0;i--){
      const rg=rings[i];rg.r+=rg.spd;rg.a*=0.915;
      if(rg.a<0.02){rings.splice(i,1);continue}
      ctx.beginPath();ctx.arc(rg.cx??cx,rg.cy??cy,rg.r,0,Math.PI*2);
      ctx.strokeStyle=`rgba(${rg.c||"226,183,20"},${rg.a.toFixed(3)})`;
      ctx.lineWidth=rg.w;ctx.stroke();
    }
    raf=requestAnimationFrame(draw);
  }
  raf=requestAnimationFrame(draw);

  return {
    setProg:p=>{prog=Math.max(0,Math.min(1,p))},
    enableFusion:on=>{fusionEnabled=!!on},
    setBlackout:()=>{phase="void";blackA=1;rings.length=0},
    triggerEaster:()=>{
      if(phase!=="idle")return;
      phase="collapse";phaseT0=performance.now();
      singX=ptr.active?ptr.sx:cx;singY=ptr.active?ptr.sy:cy;
      bhX=singX;bhY=singY;
      if(orbEl)orbEl.style.transform="";
    },
    suckIn:(dur=SUCK_MS,accent=null)=>{
      suckMs=Math.max(200,dur||SUCK_MS);
      phase="suckIn";phaseT0=performance.now();blackA=0;flashA=0;
      rings.length=0;warpRays.length=0;
      const maxD=Math.hypot(W,H)*0.82,rgb=accent?hexRgb(accent):"255,228,150";
      for(let i=0;i<95;i++){
        warpRays.push({
          a:Math.random()*Math.PI*2,r:60+Math.random()*maxD,
          spd:5+Math.random()*12,w:0.9+Math.random()*1.9,
          curve:(Math.random()<0.5?1:-1)*(0.4+Math.random()*0.95),
          c:i%4===0?"rgba(165,225,255,0.82)":i%3===0?`rgba(${rgb},0.85)`:"rgba(255,255,255,0.88)"
        });
      }
    },
    plunge:()=>{
      phase="plunge";phaseT0=performance.now();blackA=1;flashA=0;
      warpRays.length=0;
      for(let i=0;i<115;i++){
        warpRays.push({
          a:Math.random()*Math.PI*2,r:16+Math.random()*90,
          spd:3+Math.random()*11,w:0.9+Math.random()*2.1,
          curve:(Math.random()<0.5?1:-1)*(0.35+Math.random()*0.95),
          c:i%4===0?"rgba(165,225,255,0.88)":i%3===0?"rgba(255,228,150,0.85)":"rgba(255,255,255,0.9)"
        });
      }
    },
    pulse:()=>rings.push({r:R*0.7,a:0.75,spd:14,w:2.2}),
    blast:(epic=false,accent=null)=>{
      const rgb=accent?hexRgb(accent):"226,183,20";
      phase="blast";blastAt=performance.now();blackA=epic?1:0;flashA=epic?0.75:0;
      if(epic){
        rings.push(
          {r:6,a:1,spd:34,w:5,c:"255,247,214"},
          {r:R*0.45,a:0.95,spd:26,w:4,c:rgb},
          {r:R*0.25,a:0.8,spd:18,w:2.8,c:"255,255,255"}
        );
      }else{
        rings.push({r:R*0.65,a:0.95,spd:28,w:4,c:rgb},{r:R*0.45,a:0.75,spd:19,w:2.5});
      }
    },
    stop:()=>{
      cancelAnimationFrame(raf);
      removeEventListener("pointermove",onMove);
      removeEventListener("pointerleave",onLeave);
      removeEventListener("resize",resize);
      introEl.style.transform="";introEl.style.filter="";
      if(orbEl)orbEl.style.transform="";
    }
  };
}

/**
 * Synchronized SVG octagon aperture mask + glowing laser edge canvas (color customizable per subject).
 * mode = "open" (0 -> maxR, reveals behind) or "close" (maxR -> 0, covers screen).
 */
function animateAperture(mode,dur,color="#e2b714"){
  return new Promise(resolve=>{
    const W=innerWidth,H=innerHeight,dpr=Math.min(2,devicePixelRatio||1);
    const cx=W/2,cy=H/2,maxR=Math.hypot(W,H)*0.68;
    const sides=8,opening=mode==="open",rgb=hexRgb(color);
    inEdge.width=Math.round(W*dpr);inEdge.height=Math.round(H*dpr);
    inEdge.hidden=false;
    const ctx=inEdge.getContext("2d");
    introEl.classList.add("masked");

    const ease=t=>opening
      ?(t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2)
      :(1-Math.pow(1-t,3));

    const vSparks=Array.from({length:16},(_,i)=>({
      side:i%sides,off:(Math.random()-.5)*0.3,spd:0.6+Math.random()*0.7,sz:1.5+Math.random()*2
    }));

    const t0=performance.now();
    function step(now){
      const raw=Math.min(1,(now-t0)/Math.max(1,dur));
      const e=ease(raw);
      const r=opening?e*maxR:(1-e)*maxR;
      const rot=opening?(e*Math.PI/4):((1-e)*Math.PI/4);

      const maskPts=[],pxPts=[];
      for(let i=0;i<sides;i++){
        const a=rot+i/sides*Math.PI*2;
        const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
        pxPts.push([x,y]);
        maskPts.push(`${(x/W).toFixed(4)},${(y/H).toFixed(4)}`);
      }
      if(inMaskPoly)inMaskPoly.setAttribute("points",maskPts.join(" "));

      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,W,H);
      if(r>2){
        ctx.save();
        ctx.shadowColor=`rgba(${rgb},0.85)`;ctx.shadowBlur=18;
        ctx.strokeStyle=color;ctx.lineWidth=2.6;
        ctx.beginPath();
        pxPts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
        ctx.closePath();ctx.stroke();
        ctx.restore();

        ctx.strokeStyle="rgba(255,255,255,0.28)";ctx.lineWidth=1;
        ctx.beginPath();
        for(let i=0;i<sides;i++){
          const a=rot-0.08+i/sides*Math.PI*2,r2=r*1.06;
          const x=cx+Math.cos(a)*r2,y=cy+Math.sin(a)*r2;
          if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.closePath();ctx.stroke();

        ctx.fillStyle="#ffffff";
        for(const sp of vSparks){
          const a=rot+sp.side/sides*Math.PI*2+sp.off*(1-raw);
          const rr=r*(1+raw*0.04*sp.spd);
          ctx.globalAlpha=Math.max(0,(1-Math.abs(raw-0.5)*1.6)*0.9);
          ctx.beginPath();ctx.arc(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,sp.sz,0,Math.PI*2);ctx.fill();
        }
        ctx.globalAlpha=1;
      }

      if(raw<1){requestAnimationFrame(step)}
      else{
        inEdge.hidden=true;
        ctx.clearRect(0,0,W,H);
        if(inMaskPoly)inMaskPoly.setAttribute("points","0.5,0.5 0.5,0.5 0.5,0.5 0.5,0.5");
        introEl.classList.remove("masked");
        resolve();
      }
    }
    requestAnimationFrame(step);
  });
}

/** Reuse smooth lock<->hub black-hole portal transition (#intro + #inCanvas + #inEdge) tinted per subject. */
async function runSingularityPortalFx(mode,id,color,was){
  const root=document.documentElement;
  const canvas=$("#inCanvas"),orb=$("#inOrb"),els=[orb,$("#intro .in-bl"),$("#intro .in-br")].filter(Boolean);
  let voidRes=null;const voidReady=new Promise(r=>{voidRes=r});
  const cv=createSingularityCanvas(canvas,orb,{onVoid:()=>{if(voidRes)voidRes()}});
  els.forEach(e=>{e.style.opacity="0"});
  root.classList.add("intro-on");
  try{
    if(mode==="in"){
      if(was){
        introEl.classList.add("void-wait");cv.setBlackout();
        await animateAperture("close",400,color);
      }else{
        introEl.classList.add("void-suck");cv.suckIn(540,color);
        const wrap=$(".wrap");
        if(wrap)wrap.animate([{transform:"none",opacity:1},{transform:"scale(0.9)",opacity:0}],{duration:500,easing:"ease-in"});
        await voidReady;
        introEl.classList.remove("void-suck");
        introEl.classList.add("void-wait");
      }
      doOpen(id);
      await frameReady(520);
      cv.blast(true,color);
      await animateAperture("open",480,color);
    }else{
      introEl.classList.add("void-wait");cv.setBlackout();
      await animateAperture("close",400,color);
      doClose();
      await wait(35);
      const wrap=$(".wrap");
      if(wrap)wrap.animate([{transform:"scale(0.9)",opacity:0.35},{transform:"none",opacity:1}],{duration:500,easing:EASE_OUT});
      cv.blast(true,color);
      await animateAperture("open",460,color);
    }
  }finally{
    cv.stop();
    if(inEdge)inEdge.hidden=true;
    if(inMaskPoly)inMaskPoly.setAttribute("points","0.5,0.5 0.5,0.5 0.5,0.5 0.5,0.5");
    introEl.classList.remove("masked","void-wait","void-suck");
    root.classList.remove("intro-on");
    els.forEach(e=>{e.style.opacity=""});
  }
}

/**
 * Wait until user clicks (without dragging) on #intro or presses a key (except Space x7 cheat),
 * OR resolve "easter" on critical mass or pressing Spacebar 7 times.
 */
function waitForUnlock(setCriticalHandler){
  return new Promise(resolve=>{
    let downX=0,downY=0,locked=false,spCount=0,spAt=0,critCb=null;
    const cleanup=()=>{
      introEl.removeEventListener("pointerdown",onDown);
      introEl.removeEventListener("click",onClick);
      window.removeEventListener("keydown",onKey,true);
    };
    const triggerEaster=()=>{
      if(locked)return;
      locked=true;cleanup();resolve("easter");
    };
    const onDown=e=>{downX=e.clientX;downY=e.clientY};
    const onClick=e=>{
      if(locked)return;
      if(Math.hypot(e.clientX-downX,e.clientY-downY)>14)return;
      e.stopPropagation();cleanup();resolve("unlock");
    };
    const onKey=e=>{
      if(locked||e.repeat||e.key==="Shift"||e.key==="Control"||e.key==="Alt"||e.key==="Meta")return;
      if(e.code==="Space"||e.key===" "){
        e.preventDefault();e.stopPropagation();
        const now=performance.now();
        if(now-spAt>1800)spCount=0;
        spAt=now;spCount++;
        if(spCount>=7)triggerEaster();
        return;
      }
      spCount=0;
      e.preventDefault();e.stopPropagation();cleanup();resolve("unlock");
    };
    critCb=triggerEaster;
    if(setCriticalHandler)setCriticalHandler(critCb);
    introEl.addEventListener("pointerdown",onDown);
    introEl.addEventListener("click",onClick);
    window.addEventListener("keydown",onKey,true);
  });
}

/** Wait for user click on the center white portal, then plunge with camera warp into Singularity Hub. */
async function awaitPortalPlunge(cv,orb){
  const portal=$("#inPortal");
  introEl.classList.add("void-wait");
  if(portal){
    portal.hidden=false;
    await new Promise(res=>{
      const onPortal=e=>{
        e.stopPropagation();
        portal.removeEventListener("click",onPortal);
        res();
      };
      portal.addEventListener("click",onPortal);
    });
    portal.hidden=true;
  }

  introEl.classList.remove("void-wait");
  introEl.classList.add("plunging");
  document.body.style.backgroundColor="#000";
  cv.plunge();
  await wait(1420);

  activateSingularityHub();
  introEl.style.transform="";introEl.style.filter="";
  await revealHubFromIntro(cv,orb,true);
  document.body.style.backgroundColor="";
  introEl.classList.remove("plunging");
}

/**
 * Act 1-5 DOM choreography after critical mass:
 * Collapse + Supernova -> Slow gravitational devour -> Wait on pitch black with white center circle ->
 * Click center circle -> Distorted camera plunge into black hole -> Warped emergence into Singularity Hub.
 */
async function runEasterSequence(cv,orb,voidReady){
  cv.triggerEaster();
  const els=[$("#inEyebrow"),$("#inGlyph"),$("#inQuip"),$("#inPct"),$("#intro .in-bl"),$("#intro .in-br")].filter(Boolean);
  // 1.05s collapse + 0.90s explosion = 1.95s before black hole begins slowly devouring DOM
  await wait(1950);
  const cx=innerWidth/2,cy=innerHeight/2;
  introEl.animate([{filter:"saturate(1)"},{filter:"saturate(0)"}],{duration:3400,easing:"ease-in",fill:"forwards"});
  els.forEach((el,i)=>{
    const r=el.getBoundingClientRect();
    const dx=cx-(r.left+r.width/2),dy=cy-(r.top+r.height/2);
    const rot=(i%2?1:-1)*(24+i*9);
    el.animate([
      {transform:"none",filter:"saturate(1) brightness(1)",opacity:1},
      {transform:`translate(${(dx*0.32).toFixed(1)}px,${(dy*0.32).toFixed(1)}px) scale(0.78) rotate(${(rot*0.35).toFixed(1)}deg)`,filter:"saturate(0.25) brightness(0.65)",opacity:0.88,offset:0.45},
      {transform:`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(0.02) rotate(${rot}deg)`,filter:"saturate(0) brightness(0)",opacity:0}
    ],{duration:3200,delay:i*85,easing:"cubic-bezier(.42,0,.88,.35)",fill:"forwards"});
  });
  await voidReady;

  introEl.getAnimations().forEach(a=>a.cancel());
  els.forEach(el=>{el.getAnimations().forEach(a=>a.cancel());el.style.opacity="0"});
  await awaitPortalPlunge(cv,orb);
  els.forEach(el=>{el.style.opacity=""});
}

function triggerTileWave(){
  document.querySelectorAll(".tile").forEach((t,i)=>{
    const d=80+i*80;
    setTimeout(()=>t.classList.add("play"),d);
    setTimeout(()=>t.classList.remove("play"),d+2500);
  });
}

/**
 * Open the hub from #intro using the rotating octagon aperture transition
 * (or distorted gravitational emergence when epic=true).
 */
async function revealHubFromIntro(cv,orb,epic=false){
  const wrap=$(".wrap");
  if(!reduced()){
    cv.blast(epic);
    const dur=epic?780:INTRO.openMs;
    if(wrap){
      if(epic){
        wrap.animate([
          {transform:"perspective(380px) scale(0.16) rotateX(24deg) rotateZ(-22deg) skew(14deg,-9deg)",filter:"blur(12px) contrast(2) brightness(1.65) saturate(0)",opacity:0.05},
          {transform:"perspective(620px) scale(1.04) rotateX(-3deg) rotateZ(2deg) skew(-2deg,1deg)",filter:"blur(1px) contrast(1.08) brightness(1.05) saturate(0.9)",opacity:1,offset:0.72},
          {transform:"none",filter:"none",opacity:1}
        ],{duration:940,easing:"cubic-bezier(.16,1,.3,1)"});
      }else{
        wrap.animate([{transform:"scale(0.93)",opacity:0.35},{transform:"none",opacity:1}],{duration:dur+90,easing:EASE_OUT});
      }
    }
    if(!epic)orb.animate([{transform:"scale(1)",opacity:1},{transform:"scale(0.86)",opacity:0,offset:0.35},{transform:"scale(1.18)",opacity:0}],{duration:dur*0.75,easing:EASE_OUT,fill:"forwards"});
    triggerTileWave();
    await animateAperture("open",dur);
  }
}

async function runIntro(mode="boot"){
  const root=document.documentElement;
  if(window.__introSafety){clearTimeout(window.__introSafety);window.__introSafety=0}
  if(!introEl)return;
  if(mode==="boot"){
    if(!root.classList.contains("intro-on"))return;
    if(!INTRO.enabled){root.classList.remove("intro-on");return}
  }
  if(introBusy)return;
  introBusy=true;

  const wasUpdated=mode==="boot"&&(()=>{try{const v=sessionStorage.getItem("hub-updated")==="1";if(v)sessionStorage.removeItem("hub-updated");return v}catch(e){return false}})();
  try{sessionStorage.setItem("hub-intro","1")}catch(e){}

  const canvas=$("#inCanvas"),orb=$("#inOrb"),eyebrow=$("#inEyebrow"),word=$("#inWord"),
        glyph=$("#inGlyph"),quip=$("#inQuip"),pct=$("#inPct"),
        ticker=$("#inTicker"),hint=$("#inHint");

  const randQuip=()=>INTRO_QUIPS[Math.floor(Math.random()*INTRO_QUIPS.length)];
  let criticalCb=null,voidRes=null;
  const voidReady=new Promise(r=>{voidRes=r});
  const cv=createSingularityCanvas(canvas,orb,{
    onCritical:()=>{if(criticalCb)criticalCb()},
    onVoid:()=>{if(voidRes)voidRes()}
  });
  const setP=p=>{cv.setProg(p);pct.textContent=String(Math.round(p*100)).padStart(3,"0")+"%"};

  let fastForward=false,stopQuips=null;
  const onEarlySkip=e=>{
    if(e.type==="keydown"&&(e.repeat||e.key==="Shift"||e.key==="Control"||e.key==="Alt"||e.key==="Meta"))return;
    fastForward=true;
  };

  try{
    if(mode==="easter-quick"){
      // Kích hoạt nhanh sự kiện hố đen bằng phím tắt ẩn (nhấn Space 7 lần trên Hub)
      root.classList.add("intro-on");
      eyebrow.textContent="NaN === NaN";eyebrow.classList.add("hit");
      word.textContent="NaN";quip.textContent=randQuip();
      ticker.textContent="cảnh báo: điểm kỳ dị bùng phát!";
      hint.textContent="";
      setP(1);
      await runEasterSequence(cv,orb,voidReady);
      return;
    }

    if(mode==="void-lock"){
      // Đang ở Chế độ Chân trời Sự kiện: ấn Esc sẽ hút ngược toàn bộ hub về lại hố đen
      root.classList.add("intro-on");
      const lockEls=[orb,$("#intro .in-bl"),$("#intro .in-br")].filter(Boolean);
      lockEls.forEach(e=>{e.style.opacity="0"});
      introEl.classList.add("void-suck");

      const wrap=$(".wrap"),brand=$(".brand-float"),tiles=[...document.querySelectorAll(".tile")];
      const cx=innerWidth/2,cy=innerHeight/2;
      const hubAnims=[];
      if(!reduced()){
        cv.suckIn();
        if(wrap){
          hubAnims.push(wrap.animate([
            {transform:"none",filter:"none",opacity:1},
            {transform:"perspective(460px) scale(0.72) rotateX(-8deg) rotateZ(8deg) skew(-5deg,3deg)",filter:"blur(2px) saturate(0.45)",opacity:0.85,offset:0.42},
            {transform:"perspective(360px) scale(0.08) rotateX(-22deg) rotateZ(34deg) skew(-15deg,10deg)",filter:"blur(10px) saturate(0) contrast(1.85) brightness(0.1)",opacity:0}
          ],{duration:1580,easing:"cubic-bezier(.48,0,.86,.32)",fill:"forwards"}));
        }
        if(brand){
          const r=brand.getBoundingClientRect();
          const dx=cx-(r.left+r.width/2),dy=cy-(r.top+r.height/2);
          hubAnims.push(brand.animate([
            {transform:"none",opacity:1},
            {transform:`translate(${(dx*0.35).toFixed(1)}px,${(dy*0.2).toFixed(1)}px) scale(0.7) rotate(12deg)`,opacity:0.8,offset:0.38},
            {transform:`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(0.03) rotate(42deg)`,filter:"saturate(0)",opacity:0}
          ],{duration:1380,easing:"cubic-bezier(.48,0,.86,.32)",fill:"forwards"}));
        }
        tiles.forEach((tile,i)=>{
          const ox=parseFloat(tile.style.getPropertyValue("--ox"))||0;
          const oy=parseFloat(tile.style.getPropertyValue("--oy"))||0;
          const ang=Math.atan2(oy,ox),rad=Math.hypot(ox,oy);
          const midAng=ang+0.68,midR=rad*0.58;
          const rot=(i%2?1:-1)*(26+i*8);
          const startT=getComputedStyle(tile).transform;
          hubAnims.push(tile.animate([
            {transform:startT==="none"?"translate(-50%,-50%)":startT,filter:"none",opacity:1},
            {transform:`translate(-50%,-50%) translate3d(${(Math.cos(midAng)*midR).toFixed(1)}px,${(Math.sin(midAng)*midR).toFixed(1)}px,0) rotate(${(rot*0.45).toFixed(1)}deg) skew(${(i%2?1:-1)*12}deg) scale(0.75,0.55)`,filter:"blur(2px) saturate(0.4)",opacity:0.85,offset:0.42},
            {transform:`translate(-50%,-50%) translate3d(0px,0px,0) rotate(${rot}deg) skew(${(i%2?1:-1)*18}deg) scale(0.03)`,filter:"blur(6px) saturate(0)",opacity:0}
          ],{duration:1450,delay:i*45,easing:"cubic-bezier(.48,0,.86,.32)",fill:"forwards"}));
        });
        await voidReady;
      }else{
        cv.setBlackout();
      }

      hubAnims.forEach(a=>a.cancel());
      introEl.classList.remove("void-suck");
      await awaitPortalPlunge(cv,orb);
      lockEls.forEach(e=>{e.style.opacity=""});
      return;
    }

    if(mode==="lock"){
      // Đóng từ hub chính về màn hình khóa bằng cửa sập bát giác
      root.classList.add("intro-on");
      eyebrow.textContent="ĐÃ KHÓA MÀN HÌNH";eyebrow.classList.add("hit");
      word.textContent="NaN";quip.textContent=randQuip();
      ticker.textContent="đã khóa màn hình — nhấn phím bất kỳ hoặc click để mở";
      hint.textContent="nhấn phím bất kỳ hoặc click để mở khóa";
      setP(1);
      if(!reduced()){
        const wrap=$(".wrap");
        if(wrap)wrap.animate([{transform:"scale(1)",opacity:1},{transform:"scale(0.94)",opacity:0.4}],{duration:INTRO.closeMs,easing:EASE});
        await animateAperture("close",INTRO.closeMs);
        cv.pulse();
        orb.animate([{transform:"scale(0.84)",opacity:0.4},{transform:"scale(1.03)",opacity:1,offset:0.65},{transform:"scale(1)",opacity:1}],{duration:340,easing:EASE_OUT});
      }
      introEl.classList.add("ready");
      cv.enableFusion(true);
      stopQuips=startQuipCycle(quip);
      const outcome=await waitForUnlock(cb=>{criticalCb=cb});
      stopQuips();stopQuips=null;
      introEl.classList.remove("ready");
      if(outcome==="easter"){await runEasterSequence(cv,orb,voidReady);return}
      ticker.textContent="đang mở khóa...";
      await revealHubFromIntro(cv,orb);
      return;
    }

    if(wasUpdated){
      // Vừa reload xong sau khi cập nhật bản mới
      introEl.classList.add("updating");
      eyebrow.textContent="CẬP NHẬT HOÀN TẤT";eyebrow.classList.add("hit");
      word.textContent="NaN";quip.textContent="Đã cập nhật lên phiên bản mới nhất";
      ticker.textContent="tải xong bản mới — nhấn phím bất kỳ hoặc click để vào";
      hint.textContent="nhấn phím bất kỳ hoặc click để vào hub";
      setP(1);cv.pulse();
      await Promise.race([introReady,wait(800)]);
      introEl.classList.add("ready");
      cv.enableFusion(true);
      stopQuips=startQuipCycle(quip);
      const outcome=await waitForUnlock(cb=>{criticalCb=cb});
      stopQuips();stopQuips=null;
      introEl.classList.remove("ready","updating");
      if(outcome==="easter"){await runEasterSequence(cv,orb,voidReady);return}
      await revealHubFromIntro(cv,orb);
      return;
    }

    // Chế độ boot bình thường khi mới mở trang
    introEl.addEventListener("pointerdown",onEarlySkip);
    window.addEventListener("keydown",onEarlySkip,true);
    hint.textContent="click hoặc bấm phím để tua nhanh";
    quip.textContent=randQuip();

    for(let i=0;i<INTRO_ROLL.length&&!fastForward;i++){
      eyebrow.textContent=INTRO_EXPR[i%INTRO_EXPR.length];
      word.textContent=INTRO_ROLL[i];
      setP((i+1)/INTRO_ROLL.length*0.22);
      await wait(95);
    }
    eyebrow.textContent="NaN === NaN";eyebrow.classList.add("hit");
    word.textContent="NaN";
    if(!fastForward){
      cv.pulse();
      glyph.animate([{transform:"scale(1.18)"},{transform:"scale(1)"}],{duration:320,easing:"cubic-bezier(.2,1.5,.4,1)"});
    }

    const sweepDur=1450,t0=performance.now();
    let stage=0;
    while(!fastForward){
      const u=Math.min(1,(performance.now()-t0)/sweepDur);
      setP(0.22+(1-Math.pow(1-u,2.1))*0.77);
      if(u>0.28&&stage<1){stage=1;ticker.textContent="đang khởi tạo không gian học..."}
      if(u>0.64&&stage<2){stage=2;ticker.textContent="đang đồng bộ dữ liệu..."}
      if(u>=1)break;
      await wait(28);
    }
    if(!fastForward){
      setP(0.99);
      ticker.textContent="sắp xong rồi...";
      await wait(200);
    }

    introEl.removeEventListener("pointerdown",onEarlySkip);
    window.removeEventListener("keydown",onEarlySkip,true);
    await Promise.race([introReady,wait(800)]);

    setP(1);cv.pulse();
    ticker.textContent="đã sẵn sàng — nhấn phím bất kỳ hoặc click để vào";
    hint.textContent="nhấn phím bất kỳ hoặc click để vào";
    introEl.classList.add("ready");
    cv.enableFusion(true);

    stopQuips=startQuipCycle(quip);
    const outcome=await waitForUnlock(cb=>{criticalCb=cb});
    stopQuips();stopQuips=null;
    introEl.classList.remove("ready");
    if(outcome==="easter"){await runEasterSequence(cv,orb,voidReady);return}
    await revealHubFromIntro(cv,orb);
  }finally{
    if(stopQuips)stopQuips();
    introEl.removeEventListener("pointerdown",onEarlySkip);
    window.removeEventListener("keydown",onEarlySkip,true);
    cv.stop();
    const p=$("#inPortal");if(p)p.hidden=true;
    document.body.style.backgroundColor="";
    [introEl,orb,quip,eyebrow,glyph,pct,$("#intro .in-bl"),$("#intro .in-br")].forEach(e=>{
      if(e){e.getAnimations().forEach(a=>a.cancel());e.style.opacity=""}
    });
    introEl.classList.remove("masked","ready","updating","void-wait","void-suck","plunging");
    if(inEdge)inEdge.hidden=true;
    root.classList.remove("intro-on");
    eyebrow.classList.remove("hit");
    word.textContent="NaN";pct.textContent="000%";
    introBusy=false;
  }
}

/**
 * Lock hub back to #intro screen on Esc (uses gravitational void suction when Singularity Mode is active).
 */
function lockToIntro(){
  if(introBusy||fxBusy||viewing||document.documentElement.classList.contains("intro-on"))return;
  runIntro(singularityUnlocked?"void-lock":"lock");
}

/**
 * Update hub assets through the #intro loading screen, then reload.
 */
async function updateAndReload(){
  if(introBusy)return;
  introBusy=true;
  updEl.hidden=true;
  const root=document.documentElement;
  const canvas=$("#inCanvas"),orb=$("#inOrb"),eyebrow=$("#inEyebrow"),word=$("#inWord"),
        quip=$("#inQuip"),pct=$("#inPct"),ticker=$("#inTicker"),hint=$("#inHint");
  root.classList.add("intro-on");
  introEl.classList.add("updating");
  eyebrow.textContent="CẬP NHẬT HỆ THỐNG";eyebrow.classList.add("hit");
  word.textContent="NaN";quip.textContent="Đang cập nhật trang lên phiên bản mới...";
  ticker.textContent="đang kết nối tới bản mới nhất...";
  hint.textContent="vui lòng chờ quá trình cập nhật...";
  const cv=createSingularityCanvas(canvas,orb);
  const setP=p=>{cv.setProg(p);pct.textContent=String(Math.round(p*100)).padStart(3,"0")+"%"};
  setP(0);

  try{
    if(!reduced())await animateAperture("close",460);
    cv.pulse();
    const urls=[...updUrls(),...subjectUrls()];
    const total=Math.max(1,urls.length);
    let done=0;
    const t0=performance.now();
    await Promise.all(urls.map(u=>fetch(u,{cache:"reload"}).catch(()=>{}).finally(()=>{
      done++;
      setP(0.92*(done/total));
      ticker.textContent=`đang tải bản cập nhật mới (${done}/${total})...`;
    })));
    const rem=Math.max(0,900-(performance.now()-t0));
    if(rem)await wait(rem);
    setP(1);cv.pulse();
    ticker.textContent="cập nhật xong — đang khởi động lại trang...";
    await wait(280);
    try{sessionStorage.setItem("hub-updated","1")}catch(e){}
    location.reload();
  }catch(e){
    cv.stop();
    introEl.classList.remove("masked","updating");
    root.classList.remove("intro-on");
    introBusy=false;
    location.reload();
  }
}

/* ===== 5. Viewer & chuyển môn ===== */
const urlFor=s=>s.html?URL.createObjectURL(new Blob([s.html],{type:"text/html"})):(s.src||"about:blank");
const freeUrl=u=>{if(u&&u.startsWith("blob:"))URL.revokeObjectURL(u)};
function setMenu(on){$("#hmenu").classList.toggle("on",on);$("#hm").setAttribute("aria-expanded",on?"true":"false")}

function mountFrame(url){
  const old=$("#frame");if(old)old.remove();
  stopWatch(true);
  const f=document.createElement("iframe");
  f.id="frame";f.title="Nội dung môn học";
  f.setAttribute("sandbox",SANDBOX);
  f.addEventListener("load",()=>watchFrame(f));   // mỗi lần trang con tải/chuyển trang thì gắn lại bộ theo dõi popup
  f.src=url;
  $("#viewer").appendChild(f);
}

/* ===== Nút chuyển môn tránh popup của trang con =====
   Nút nằm ở trang ngoài nên luôn đè lên mọi thứ trong iframe, kể cả popup của trang con.
   Giải pháp: theo dõi trang con (cùng origin nên đọc được) và làm mờ nút (.is-covered) khi popup phủ lên nút.
   Phát hiện, lấy mẫu 9 điểm trải khắp hình chữ nhật của nút (popup chỉ chạm mép nút cũng bị bắt):
   1) <dialog open>, [popover] đang mở, hoặc aria-modal="true" đang hiện;
   2) phần tử trên cùng tại các điểm đó nằm trong một khối fixed/absolute đang hiện, chiếm >= 25% màn hình.
      Khối như vậy có sẵn từ lúc trang tải đến khi người dùng tương tác lần đầu trong trang con
      được coi là khung ứng dụng và bỏ qua; riêng khối có id/class kiểu modal|popup|overlay|dialog|lightbox|backdrop|lab
      thì vẫn tính là popup (popup chào mừng hiện sẵn lúc tải);
   3) cờ thủ công: trang con đặt data-hub-hide-vbar lên <html>/<body>;
   4) tin nhắn: trang con gửi parent.postMessage({hubVbar:"hide"},"*") khi mở popup và {hubVbar:"show"} khi đóng
      (dùng được cả khi khác origin / mở bằng file://, nơi không đọc được trang con).
   Gỡ lỗi: gõ hubVbarDebug=true trong Console của trang hub, mở popup, xem dòng "[vbar]" cho biết phần tử nào bị bắt.

   NÉ NÚT BẤM CỦA TRANG CON: nếu vị trí mặc định (--vbar-right) đè lên nút bấm, link, ô nhập hoặc chữ của trang con
   (vd. thanh công cụ ở góc), nút tự trượt sang TRÁI tới khoảng trống gần nhất trên cùng hàng với nút
   (bước VBAR_STEP px); không có chỗ trống bên trái thì thử bên phải; không có chỗ nào thì làm mờ như khi có popup.
   Tắt tính năng này: VBAR_DODGE=false. */
const VBAR_DODGE=true,VBAR_STEP=24;
const VBAR_BASE=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--vbar-right"))||88;
const INTERACTIVE='a[href],button,input,select,textarea,summary,label,[role="button"],[role="tab"],[role="link"],[role="menuitem"],[role="checkbox"],[role="switch"],[role="slider"],[contenteditable="true"],[tabindex]:not([tabindex="-1"]),[onclick]';
function setVbarRight(px){
  const root=document.documentElement;
  if(px==null||Math.abs(px-VBAR_BASE)<.5)root.style.removeProperty("--vbar-right");
  else root.style.setProperty("--vbar-right",px+"px");
}
let vbWatch=null,vbDom=false,vbMsg=false,vbKick=null;
window.addEventListener("resize",()=>{if(vbKick)vbKick()});
function applyCover(){const c=vbDom||vbMsg;$("#vBar").classList.toggle("is-covered",c);if(c)setMenu(false)}
function stopWatch(resetMsg=true){
  if(vbWatch){vbWatch.stop();vbWatch=null}
  vbDom=false;if(resetMsg)vbMsg=false;
  setVbarRight(null);
  applyCover();
}
window.addEventListener("message",e=>{
  const f=$("#frame");if(!f||e.source!==f.contentWindow)return;
  const m=e.data;if(!m||typeof m!=="object"||!("hubVbar" in m))return;
  vbMsg=m.hubVbar==="hide"||m.hubVbar===true;applyCover();
});
const POPUP_NAME=/modal|popup|pop-up|overlay|dialog|lightbox|backdrop|\blab/i;
function watchFrame(f){
  stopWatch(false);
  let d;try{d=f.contentDocument}catch(e){return}
  if(!d||!d.documentElement)return;
  const win=d.defaultView,shell=new WeakSet();
  let learning=true;
  const dbg=(...a)=>{if(window.hubVbarDebug)console.log("[vbar]",...a)};
  const showing=el=>{
    const r=el.getBoundingClientRect();if(r.width<8||r.height<8)return false;
    const cs=win.getComputedStyle(el);return cs.visibility!=="hidden"&&cs.display!=="none"&&+cs.opacity>.05;
  };
  const nameOf=el=>(el.id||"")+" "+(typeof el.className==="string"?el.className:"");
  const covered=()=>{
    const root=d.documentElement,body=d.body;
    if(root.hasAttribute("data-hub-hide-vbar")||(body&&body.hasAttribute("data-hub-hide-vbar"))){dbg("cờ thủ công");return true}
    const W=root.clientWidth||1,H=root.clientHeight||1;
    for(const el of d.querySelectorAll('dialog[open],[aria-modal="true"],[popover]')){
      if(!showing(el))continue;
      let top=false;try{top=el.matches(":modal,:popover-open")}catch(e){}
      const r=el.getBoundingClientRect();
      if(top||(!el.hasAttribute("popover")&&r.width*r.height>=.2*W*H)){dbg("hộp thoại",el);return true}
    }
    const fr=f.getBoundingClientRect(),b=$("#hm").getBoundingClientRect();
    if(!fr.width)return false;
    const seen=new Set();
    for(const ax of [.1,.5,.9])for(const ay of [.1,.5,.9]){
      let el=d.elementFromPoint(b.left+b.width*ax-fr.left,b.top+b.height*ay-fr.top);
      for(;el&&el!==body&&el!==root;el=el.parentElement){
        if(seen.has(el))continue;seen.add(el);
        const cs=win.getComputedStyle(el);
        if(cs.position!=="fixed"&&cs.position!=="absolute")continue;
        if(!showing(el))continue;
        const r=el.getBoundingClientRect();
        if(r.width*r.height<.25*W*H)continue;
        if(shell.has(el))continue;
        if(learning&&!POPUP_NAME.test(nameOf(el))){shell.add(el);continue}   // khung ứng dụng: ghi nhớ, bỏ qua
        dbg("popup",el);return true;
      }
    }
    return false;
  };
  /* Né nút bấm / chữ của trang con */
  const blockedAt=(x,y)=>{
    const el=d.elementFromPoint(x,y);
    if(!el||el===d.documentElement||el===d.body)return false;
    if(el.closest(INTERACTIVE))return true;
    for(const n of el.childNodes){                         // chữ trực tiếp của phần tử: so với hình chữ nhật của từng dòng chữ
      if(n.nodeType!==3||!n.nodeValue.trim())continue;
      const rg=d.createRange();rg.selectNodeContents(n);
      for(const r of rg.getClientRects())if(x>=r.left-2&&x<=r.right+2&&y>=r.top-2&&y<=r.bottom+2)return true;
    }
    return false;
  };
  const place=()=>{
    const fr=f.getBoundingClientRect(),b=$("#hm").getBoundingClientRect();
    if(!fr.width||!b.width)return VBAR_BASE;
    const docW=document.documentElement.clientWidth,pad=5;
    const free=right=>{
      const L=docW-right-b.width;
      for(let i=0;i<5;i++)for(let j=0;j<5;j++)
        if(blockedAt(L-pad+(b.width+2*pad)*i/4-fr.left,b.top-pad+(b.height+2*pad)*j/4-fr.top))return false;
      return true;
    };
    const cands=[];
    for(let r=VBAR_BASE;r<=docW-b.width-8;r+=VBAR_STEP)cands.push(r);       // mặc định rồi lần lượt sang trái
    for(let r=VBAR_BASE-VBAR_STEP;r>=8;r-=VBAR_STEP)cands.push(r);          // hết chỗ bên trái thì thử bên phải
    for(const r of cands)if(free(r)){dbg("vị trí nút",r);return r}
    return null;
  };
  let timer=0;
  const update=()=>{
    timer=0;
    vbDom=covered();
    if(!vbDom&&VBAR_DODGE){const r=place();if(r===null)vbDom=true;else setVbarRight(r)}
    applyCover();
  };
  const kick=()=>{if(!timer)timer=setTimeout(update,100)};
  vbKick=kick;
  // lần tương tác đầu tiên trong trang con: chốt danh sách "khung ứng dụng", từ đó khối mới xuất hiện là popup
  const endLearning=()=>{if(!learning)return;covered();learning=false};
  const evs=["pointerdown","keydown","touchstart"];
  evs.forEach(t=>d.addEventListener(t,endLearning,true));
  const mo=new MutationObserver(kick);
  mo.observe(d.documentElement,{subtree:true,childList:true,attributes:true});
  d.addEventListener("transitionend",kick,true);d.addEventListener("animationend",kick,true);
  d.addEventListener("scroll",kick,true);                                  // cuộn trang làm nội dung trượt qua dưới nút
  const iv=setInterval(()=>{if(!f.isConnected)stopWatch();else kick()},400);   // dự phòng cho popup đổi bằng CSS thuần
  vbWatch={stop(){mo.disconnect();clearInterval(iv);clearTimeout(timer);vbKick=null;try{evs.forEach(t=>d.removeEventListener(t,endLearning,true))}catch(e){}}};
  kick();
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
  stopWatch();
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
let hubSpaceCount=0,hubSpaceAt=0;
window.addEventListener("keydown",e=>{
  if(document.querySelector("dialog[open]")||introBusy||document.documentElement.classList.contains("intro-on"))return;
  if(!singularityUnlocked&&!viewing&&!fxBusy&&(e.code==="Space"||e.key===" ")&&!e.repeat){
    const ae=document.activeElement;
    if(!ae||!ae.matches('input,textarea,select,[contenteditable="true"]')){
      e.preventDefault();
      const now=performance.now();
      if(now-hubSpaceAt>1800)hubSpaceCount=0;
      hubSpaceAt=now;hubSpaceCount++;
      if(hubSpaceCount>=7){hubSpaceCount=0;runIntro("easter-quick")}
      return;
    }
  }
  if(e.key!==" "&&e.code!=="Space")hubSpaceCount=0;
  if(e.key!=="Escape")return;
  if($("#hmenu").classList.contains("on"))setMenu(false);
  else if(document.body.classList.contains("viewing"))goHub();
  else if(!fxBusy)lockToIntro();
});

/* ===== 7b. Báo có phiên bản mới =====
   Cách làm: lúc mở trang, chụp "dấu vân tay" (hash nội dung) của các file đang chạy: trang hub, mọi <script src> và
   <link rel=stylesheet> cùng origin, theo đúng bản trình duyệt đang giữ. Sau đó cứ mỗi UPDATE.interval, và khi quay lại tab,
   tải lại các file đó bỏ qua cache (cache:"no-store") rồi so với bản lúc mở. Khác nhau => hiện thông báo.
   Các trang môn (src) chỉ so ETag / Last-Modified bằng HEAD (nhẹ), nếu máy chủ có gửi.
   Nút "Tải lại" tải bản mới nhất của tất cả các file vào cache (cache:"reload") rồi mới reload, nhờ vậy không bị dính file cũ.
   Không đọc được (mở bằng file://, mất mạng) thì im lặng bỏ qua. Gỡ lỗi: hubUpdateDebug=true, hubCheckUpdate(). */
const UPDATE={interval:300000,minGap:60000};
const updEl=$("#upd");
let updBase=null,updShown="",updDismissed="",updLast=0;
const fnv=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)+":"+t.length};
function sameOrigin(u){try{const x=new URL(u,location.href);return x.origin===location.origin?x.pathname+x.search:null}catch(e){return null}}
const updUrls=()=>{
  const set=new Set([location.pathname]);
  document.querySelectorAll('script[src],link[rel="stylesheet"][href]').forEach(el=>{const u=sameOrigin(el.src||el.href);if(u)set.add(u)});
  return [...set];
};
const subjectUrls=()=>subjects.map(x=>x.src&&sameOrigin(x.src)).filter(Boolean);
async function updSnapshot(cache){
  const out={};
  await Promise.all([
    ...updUrls().map(async u=>{try{const r=await fetch(u,{cache});if(r.ok)out[u]=fnv(await r.text())}catch(e){}}),
    ...subjectUrls().map(async u=>{try{
      const r=await fetch(u,{method:"HEAD",cache});
      const g=r.ok&&(r.headers.get("etag")||r.headers.get("last-modified"));
      if(g)out[u]=g;
    }catch(e){}})
  ]);
  return out;
}
async function updBaseline(){updBase=await updSnapshot("no-store")}
async function checkUpdate(force){return;
  if(!updBase||!Object.keys(updBase).length)return;
  const now=Date.now();
  if(!force&&now-updLast<UPDATE.minGap)return;
  updLast=now;
  const cur=await updSnapshot("no-store");
  const changed=Object.keys(cur).filter(u=>updBase[u]!==undefined&&cur[u]!==updBase[u]).sort();
  if(window.hubUpdateDebug)console.log("[update]",changed.length?changed:"không đổi");
  if(!changed.length)return;
  const sig=changed.map(u=>u+"="+cur[u]).join("|");
  if(sig===updShown||sig===updDismissed)return;      // đã báo / đã bấm "Để sau" cho đúng bản này; có bản mới hơn nữa thì báo lại
  updShown=sig;updEl.dataset.sig=sig;updEl.hidden=false;
}
window.hubCheckUpdate=()=>checkUpdate(true);
$("#updLater").onclick=()=>{updDismissed=updEl.dataset.sig||"";updEl.hidden=true};
$("#updReload").onclick=e=>{
  const b=e.currentTarget;b.disabled=true;
  updateAndReload();
};
setInterval(()=>checkUpdate(),UPDATE.interval);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)checkUpdate()});
window.addEventListener("focus",()=>checkUpdate());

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
  introGate();                           // cho màn hình mở đầu biết dữ liệu môn đã sẵn sàng
  syncHash();
  setTimeout(updBaseline,1500);          // chụp dấu vân tay phiên bản đang chạy
})();
runIntro();
