/* ==========================================================================
   NaN hub — app.js
   Mục lục:
   1. Dữ liệu & IndexedDB
   2. Hình minh họa nét bút bi cho từng thẻ môn   (artChip, artGraph, artCode, artWave, artStats)
   3. Render hub
   4. Chuyển cảnh vào/ra môn học                   (enterSubject, leaveSubject)
   4b. Cổng Loading (file riêng Loading_screen.html)  (loading-gate.js)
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
window.toast=toast;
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

/* Triết học: chân dung khắc gỗ (woodcut) triết gia râu quai nón đeo kính tròn trong vòng tròn */
function artPhilosophy(){
  // Vòng tròn huy hiệu bên ngoài
  const ring="M136 28A72 72 0 1 0 136 172A72 72 0 1 0 136 28Z";
  // Bóng khối vai & áo choàng (góc nhìn 3/4 hướng sang trái)
  const cloak="M108 166C116 150 130 138 144 128C152 122 158 114 160 106L178 120C188 128 195 136 196 144C185 157 166 168 144 171C130 172 118 170 108 166Z";
  const fold1="M126 164C140 148 156 136 172 128";
  const fold2="M140 166C153 152 167 142 182 135";
  // Tóc lượn sóng đánh ngược ra sau (khối tương phản cao)
  const hairOuter="M110 86C106 80 107 70 112 64C108 58 114 48 124 47C128 40 138 38 144 43C154 41 164 47 166 56C174 58 178 68 172 76C178 82 178 90 170 96C166 100 164 106 162 112L152 104C152 94 148 84 140 78C132 72 122 72 114 78Z";
  const hairStreak1="M118 62C126 54 138 52 146 56";
  const hairStreak2="M122 52C132 45 144 45 154 50";
  const hairStreak3="M148 64C158 60 166 64 170 72";
  const hairStreak4="M152 78C162 76 168 82 168 90";
  // Mảng bóng trán, hốc mắt & gò má
  const brow="M107 76C113 70 124 68 134 72C140 75 144 82 142 92C138 100 132 106 124 108L116 104C122 98 126 90 124 84C120 78 112 78 107 82Z";
  // Kính tròn cổ điển + gọng kính
  const glassL="M104 88A6 7 0 1 0 116 88A6 7 0 1 0 104 88Z";
  const glassR="M119 88A7.5 8 0 1 0 134 88A7.5 8 0 1 0 119 88Z";
  const temple="M134 85L148 79";
  const bridge="M116 86Q117.5 83 119 86";
  // Sống mũi & bóng cánh mũi
  const nose="M117 89L114 104L124 105";
  // Râu rậm lượn sóng & ria mép
  const stache="M112 109C118 104 126 105 134 111C138 114 140 118 138 121C132 117 124 113 116 115Z";
  const beard="M112 114C108 122 110 134 118 142C123 147 130 146 135 142C142 140 148 134 150 126C152 118 152 110 148 102L142 104C144 112 140 122 134 126C128 130 122 126 120 118Z";
  const beardCurl1="M120 126C122 134 126 138 130 138";
  const beardCurl2="M136 118C138 126 142 130 146 128";
  const beardCurl3="M114 122C116 130 120 136 124 140";
  // Nét tối khắc cổ
  const neck="M140 108C144 118 142 128 136 136L156 120C156 114 154 108 150 102Z";

  return ol(ring)
    +ink(ring,0,.6,2.2,";opacity:.82")
    +fl(cloak,.12,.38,"pop",.88)
    +fl(neck,.18,.3,"pop",.82)
    +fl(hairOuter,.2,.42,"pop",.86)
    +fl(brow,.32,.36,"pop",.88)
    +fl(beard,.42,.42,"pop",.84)
    +fl(stache,.48,.3,"pop",.92)
    +ol(hairOuter)+ol(cloak)+ol(beard)+ol(stache)+ol(brow)
    +ink(hairStreak1,.35,.35,2.2,";stroke:var(--mt-bg);opacity:.85")
    +ink(hairStreak2,.4,.35,2.1,";stroke:var(--mt-bg);opacity:.8")
    +ink(hairStreak3,.45,.35,2.2,";stroke:var(--mt-bg);opacity:.82")
    +ink(hairStreak4,.5,.32,2,";stroke:var(--mt-bg);opacity:.78")
    +ink(fold1,.38,.4,2.4,";stroke:var(--mt-bg);opacity:.88")
    +ink(fold2,.44,.4,2.2,";stroke:var(--mt-bg);opacity:.85")
    +ink(beardCurl1,.58,.32,1.9,";stroke:var(--mt-bg);opacity:.82")
    +ink(beardCurl2,.62,.32,1.9,";stroke:var(--mt-bg);opacity:.8")
    +ink(beardCurl3,.56,.3,1.8,";stroke:var(--mt-bg);opacity:.78")
    +ol(glassL)+ol(glassR)+ol(temple)+ol(bridge)+ol(nose)
    +ink(glassL,.52,.35,2,";stroke:var(--mt-bg)")
    +ink(glassR,.56,.35,2,";stroke:var(--mt-bg)")
    +ink(temple,.6,.28,2,";stroke:var(--mt-bg)")
    +ink(bridge,.62,.2,1.8,";stroke:var(--mt-bg)")
    +ink(nose,.54,.32,2,";stroke:var(--mt-bg)");
}

/* Nhà nước & Pháp luật đại cương: cán cân công lý nét bút bi */
function artLaw(){
  // Chân đế bậc thang + trụ đứng trung tâm + đỉnh chóp
  const baseBot=rr(92,152,88,12,4);
  const baseMid=rr(106,141,60,11,3);
  const pillar="M136 141V34";
  const pillarL="M132 141L134 52";
  const pillarR="M140 141L138 52";
  const collar=rr(129,94,14,6,3);
  const finial=circ(136,27,7);
  const pivot=circ(136,52,6);
  // Đòn cân uốn nhẹ cân đối + hai đầu móc
  const beam="M68 58Q102 48 136 52Q170 48 204 58";
  const hookL=circ(72,58,3.2);
  const hookR=circ(200,58,3.2);
  // Dây treo đĩa cân trái & phải (mỗi bên 3 dây tạo chiều sâu)
  const chainL1="M72 61L48 106";
  const chainL2="M72 61L72 106";
  const chainL3="M72 61L96 106";
  const chainR1="M200 61L176 106";
  const chainR2="M200 61L200 106";
  const chainR3="M200 61L224 106";
  // Hai đĩa cân bán nguyệt
  const panL="M44 106H100Q96 127 72 127Q48 127 44 106Z";
  const panR="M172 106H228Q224 127 200 127Q176 127 172 106Z";
  const rimL="M44 106H100";
  const rimR="M172 106H228";
  // Hào quang nét đứt phía sau trục cân
  const halo="M98 42A48 48 0 0 1 174 42";

  return ol(halo," dash")
    +ol(baseBot)+ol(baseMid)+ol(pillar)+ol(pillarL)+ol(pillarR)+ol(collar)+ol(finial)+ol(pivot)
    +ol(beam)+ol(hookL)+ol(hookR)
    +ol(chainL1)+ol(chainL2)+ol(chainL3)+ol(chainR1)+ol(chainR2)+ol(chainR3)
    +ol(panL)+ol(panR)
    +fl(baseBot,.05,.32,"rise",.45)
    +fl(baseMid,.12,.3,"rise",.65)
    +fl(collar,.26,.25,"pop",.75)
    +fl(finial,.36,.28,"pop",.85)
    +fl(pivot,.4,.25,"pop",.9)
    +fl(panL,.68,.42,"rise",.5)
    +fl(panR,.68,.42,"rise",.5)
    +ink(baseBot,0,.35,2)
    +ink(baseMid,.08,.3,2)
    +ink(pillar,.16,.42,2.8)
    +ink(pillarL,.22,.36,1.5,";opacity:.7")
    +ink(pillarR,.22,.36,1.5,";opacity:.7")
    +ink(finial,.32,.28,2)
    +ink(beam,.36,.5,2.6)
    +ink(halo,.4,.45,1.5,";opacity:.55")
    +ink(chainL1,.5,.32,1.6)+ink(chainL2,.52,.32,1.4,";opacity:.65")+ink(chainL3,.54,.32,1.6)
    +ink(chainR1,.5,.32,1.6)+ink(chainR2,.52,.32,1.4,";opacity:.65")+ink(chainR3,.54,.32,1.6)
    +ink(panL,.64,.45,2.2)+ink(rimL,.64,.25,2.2)
    +ink(panR,.64,.45,2.2)+ink(rimR,.64,.25,2.2);
}

const ART={"ban-dan":artChip,"toan-roi-rac":artGraph,"lap-trinh-nang-cao":artCode,"tin-hieu":artWave,"xac-suat-thong-ke":artStats,"triet-hoc":artPhilosophy,"phap-luat":artLaw};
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
function lockOverlayFor(){
  return `<div class="tile-lock" aria-hidden="true">
    <svg class="tile-glitch" viewBox="0 0 320 200" preserveAspectRatio="none">
      <filter id="tvStatic"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/></filter>
      <rect width="100%" height="100%" filter="url(#tvStatic)" opacity="0.35"/>
    </svg>
    <div class="tile-lock-badge">
      <svg viewBox="0 0 36 36" fill="none">
        <path d="M11 16V11.5a7 7 0 0 1 14 0V16" stroke="var(--c)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="6" y="16" width="24" height="15" rx="3.5" fill="var(--c)" fill-opacity=".14" stroke="var(--c)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="18" cy="22.5" r="1.8" fill="var(--c)"/>
        <path d="M18 24.3v3.2" stroke="var(--c)" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </div>
  </div>`;
}
function render(){
  const el=$("#list");
  if(frameRO)frameRO.disconnect();
  if(!subjects.length){el.innerHTML='<div class="empty"><h2>Chưa có môn nào</h2></div>';return}
  el.innerHTML='<div class="grid">'+subjects.map(s=>`
  <article class="tile${s.locked?' locked':''}" style="--c:${esc(s.color)}" data-id="${s.id}" data-a="open"${s.locked?' aria-disabled="true"':''}>
    <svg class="frame" aria-hidden="true"><path class="ol"/><path class="ink" pathLength="1" style="--d:0s;--t:.95s;--e:cubic-bezier(.6,0,.3,1)"/></svg>
    ${artFor(s.id)}
    <div class="tile-body">
      <button type="button" class="tile-title-btn" data-a="open" aria-label="${s.locked?'Đã khóa ':'Mở '}${esc(s.title)}">
        <h2 class="cd">${esc(s.title)}</h2>
      </button>
    </div>
    ${s.locked?lockOverlayFor():''}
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

/* Vào môn */
async function enterSubject(id,rect,was){
  const s=get(id);
  fxBusy=true;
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

/* Ra hub */
async function leaveSubject(){
  const id=viewing,s=get(id),color=s?s.color:"#e2b714";
  fxBusy=true;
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

/* ===== 4b. Cổng Loading (Loading_screen.html) =====
   Màn hình loading + khóa nay là file RIÊNG (Loading_screen.html), nhúng bằng iframe qua loading-gate.js.
   app.js chỉ dùng 2 thứ: LoadingGate.active (đang che hub?) và LoadingGate.lock() (Esc ở hub -> khóa màn hình).
   Cập nhật/chỉnh sửa Loading_screen.html thoải mái, không cần đụng tới phần này. */
const gateActive=()=>!!(window.LoadingGate&&LoadingGate.active);

/* Cập nhật: tải lại mọi file (bỏ qua cache) rồi reload; lần mở sau cổng loading sẽ chạy lại (cờ hub-updated). */
async function updateAndReload(){
  updEl.hidden=true;
  try{
    const urls=[...updUrls(),...subjectUrls()];
    await Promise.all(urls.map(u=>fetch(u,{cache:"reload"}).catch(()=>{})));
    try{sessionStorage.setItem("hub-updated","1")}catch(e){}
  }finally{location.reload()}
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
  f.allowFullscreen=true;
  f.setAttribute("allow","fullscreen; autoplay");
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
  const isFixedVbar=()=>d.documentElement.hasAttribute("data-hub-fixed-vbar")||(d.body&&d.body.hasAttribute("data-hub-fixed-vbar"));
  const update=()=>{
    timer=0;
    if(document.hidden)return;
    vbDom=covered();
    const noDodge=isFixedVbar();
    if(!vbDom&&VBAR_DODGE&&!noDodge){const r=place();if(r===null)vbDom=true;else setVbarRight(r)}
    else if(noDodge)setVbarRight(null);
    applyCover();
  };
  const kick=()=>{if(!timer&&!document.hidden)timer=setTimeout(update,140)};
  vbKick=kick;
  // lần tương tác đầu tiên trong trang con: chốt danh sách "khung ứng dụng", từ đó khối mới xuất hiện là popup
  const endLearning=()=>{if(!learning)return;covered();learning=false};
  const evs=["pointerdown","keydown","touchstart"];
  evs.forEach(t=>d.addEventListener(t,endLearning,true));
  const mo=new MutationObserver(kick);
  mo.observe(d.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["open","hidden","class","style","aria-modal","data-hub-hide-vbar"]});
  d.addEventListener("transitionend",kick,true);d.addEventListener("animationend",kick,true);
  if(!isFixedVbar())d.addEventListener("scroll",kick,true);               // chỉ theo dõi cuộn khi cần né nút
  const iv=setInterval(()=>{if(!f.isConnected)stopWatch();else if(!document.hidden&&!isFixedVbar())kick()},1200);
  vbWatch={stop(){mo.disconnect();clearInterval(iv);clearTimeout(timer);vbKick=null;try{evs.forEach(t=>d.removeEventListener(t,endLearning,true))}catch(e){}}};
  kick();
}
function renderSwitch(){
  const others=subjects.filter(s=>s.id!==viewing&&!s.locked);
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
  if(window.HubAuth&&typeof window.HubAuth.notifyDirty==="function")window.HubAuth.notifyDirty();
}

/* Bản có chuyển cảnh — các nơi khác trong code chỉ gọi 2 hàm này */
function openSubject(id,rect){
  const s=get(id);if(!s||s.locked)return;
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
  if(a==="open"){
    if(s.locked){
      t.classList.remove("glitch-burst");
      void t.offsetWidth;
      t.classList.add("glitch-burst");
      clearTimeout(t._gb);
      t._gb=setTimeout(()=>t.classList.remove("glitch-burst"),520);
      return;
    }
    openSubject(id,t.getBoundingClientRect());
  }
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
  if(document.querySelector("dialog[open]")||gateActive())return;
  if(e.key!=="Escape")return;
  if($("#hmenu").classList.contains("on"))setMenu(false);
  else if(document.body.classList.contains("viewing"))goHub();
  else if(!fxBusy&&window.LoadingGate)LoadingGate.lock();      // Esc ở hub: khóa màn hình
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
async function checkUpdate(force){
  if(location.protocol==="file:"||navigator.onLine===false)return;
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
  const seedIds=new Set(seed.map(x=>x.id));
  for(const ex of subjects.slice()){
    if(ex.src&&!ex.html&&!ex.edited&&!seedIds.has(ex.id)){
      await dbDel(ex.id);
      subjects=subjects.filter(x=>x.id!==ex.id);
    }
  }
  const rem=getRem();
  for(const sd of seed){
    const ex=get(sd.id);
    if(ex){
      let ch=false;
      if(sd.locked){if(!ex.locked||ex.src!==""){ex.locked=true;ex.src="";ch=true}}
      else{if(ex.locked){delete ex.locked;ch=true}if(sd.src&&ex.src!==sd.src){ex.src=sd.src;ch=true}}
      if(!ex.edited)for(const k of ["title","icon","code","desc","status","color"]){if(sd[k]!==undefined&&ex[k]!==sd[k]){ex[k]=sd[k];ch=true}}
      if(ch)await dbPut(ex);
      continue;
    }
    if(rem.includes(sd.id))continue;
    const o=Object.assign({html:"",prevHtml:"",order:subjects.length,updated:Date.now()},sd);
    await dbPut(o);subjects.push(o);
  }
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  subjects.sort((a,b)=>(a.locked?1:0)-(b.locked?1:0)||a.order-b.order);
  render();
  syncHash();
  setTimeout(updBaseline,1500);          // chụp dấu vân tay phiên bản đang chạy
})();
