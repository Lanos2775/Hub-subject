/* =====================================================================
   UML ENGINE · biểu đồ lớp có ngăn thuộc tính / phương thức
   Node : {id,kind:'cls'|'abs'|'int'|'enm',name,x,y,fields:[],methods:[],alt?:[]}
   Edge : {from,to,type:'inh'|'imp'|'comp'|'aggr'|'assoc'|'dep',m1?,m2?,lb?}
   inh/imp : from = lớp con / lớp cài đặt,  to = lớp cha / interface
   comp/aggr: from = tổng thể (whole),       to = bộ phận (part)
   assoc/dep: from → to
   ===================================================================== */
const N=(id,kind,name,x,y,fields=[],methods=[],alt)=>{
  const meta=alt&&!Array.isArray(alt)?alt:null;
  return {id,kind,name,x,y,fields,methods,alt:meta?undefined:alt,ex:meta?.ex,fex:meta?.fex,mex:meta?.mex};
};
const E=(from,to,type,m1,m2,lb,ex,kw)=>({from,to,type,m1,m2,lb,ex,kw});
const REL_KW={
  inh:'“là một / gồm A và B / kế thừa / mỗi loại tự cài đặt...”',
  imp:'“có khả năng / hỗ trợ / tuân theo hợp đồng / chiến lược tùy chọn...”',
  comp:'“sở hữu / gắn chặt vòng đời / xóa hoặc hủy A thì B mất theo”',
  aggr:'“chứa nhưng tồn tại độc lập / A đóng hoặc giải thể nhưng B vẫn còn”',
  assoc:'“gắn với / thuộc về / có tối đa / lưu liên kết lâu dài”',
  dep:'“nhận vào tham số / lấy thông tin từ / xuất ra / kiểm tra tạm thời”'
};
const UK={cls:'class',abs:'abstract class',int:'interface',enm:'enum'};
const UTAG={cls:'',abs:'«abstract»',int:'«interface»',enm:'«enumeration»'};
const UREL={
  inh:{n:'extends',sym:'▷',tip:'Kế thừa (lớp con → lớp cha)',c:'#e2b714'},
  imp:{n:'implements',sym:'⇢▷',tip:'Cài đặt interface (lớp → interface)',c:'#7fc29b'},
  comp:{n:'composition',sym:'◆',tip:'Composition (tổng thể → bộ phận, sống chết cùng nhau)',c:'#e2b714'},
  aggr:{n:'aggregation',sym:'◇',tip:'Aggregation (tổng thể → bộ phận, bộ phận sống độc lập)',c:'#e2b714'},
  assoc:{n:'association',sym:'→',tip:'Liên kết / association (A → B)',c:'#8fa8d9'},
  dep:{n:'dependency',sym:'⇢',tip:'Phụ thuộc / dependency (A dùng B)',c:'#8fa8d9'}
};
const LH=17,CW=7.25;
function umlNorm(n){
  if(n.name===undefined){ /* tương thích dữ liệu cũ: label «abstract» Name */
    const m=(n.label||'').match(/^«(abstract|interface)»\s+(.+)$/);
    n.kind=m?(m[1]==='abstract'?'abs':'int'):'cls';n.name=m?m[2]:(n.label||'Class');delete n.label;
  }
  n.kind=n.kind||'cls';
  n.fields=(n.fields||[]).filter(s=>typeof s==='string'&&s.trim()!=='');
  n.methods=(n.methods||[]).filter(s=>typeof s==='string'&&s.trim()!=='');
  return n;
}
const umlClone=d=>JSON.parse(JSON.stringify(d));
function umlBox(n){
  const lines=[n.name+(n.kind!=='cls'?' ':''),...n.fields,...n.methods].map(s=>s.replace(/\{[^}]*\}/g,'').length);
  const w=Math.max(138,Math.ceil(Math.max(...lines,UTAG[n.kind].length)*CW)+30);
  const hh=(n.kind!=='cls'?LH:0)+LH+10;
  const fh=n.fields.length?n.fields.length*LH+8:14,mh=n.methods.length?n.methods.length*LH+8:14;
  return {w,h:hh+fh+mh,hh,fh,mh};
}
/* ---------- định tuyến đường nối vuông góc ---------- */
function umlRoutes(d,sizeOf){
  const B={};d.nodes.forEach(n=>{const b=(sizeOf&&sizeOf(n))||umlBox(n);B[n.id]={n,b,x:n.x,y:n.y,w:b.w,h:b.h,cx:n.x+b.w/2,cy:n.y+b.h/2}});
  const info=d.edges.map(e=>{
    const A=B[e.from],C=B[e.to];if(!A||!C||A===C)return null;
    const gx=Math.max(A.x,C.x)-Math.min(A.x+A.w,C.x+C.w),gy=Math.max(A.y,C.y)-Math.min(A.y+A.h,C.y+C.h);
    const hier=e.type==='inh'||e.type==='imp';
    const vert=gy>0&&(hier||gx<=0||gy*2>=gx)||(gy<=0&&gx<=0);
    let sA,sC;
    if(vert){const dn=C.cy>=A.cy;sA=dn?'b':'t';sC=dn?'t':'b'}else{const rt=C.cx>=A.cx;sA=rt?'r':'l';sC=rt?'l':'r'}
    return {e,A,C,vert,sA,sC};
  });
  const slots={};
  info.forEach((o,i)=>{if(!o)return;
    (slots[o.A.n.id+o.sA]=slots[o.A.n.id+o.sA]||[]).push({i,end:'A',o:o.C});
    (slots[o.C.n.id+o.sC]=slots[o.C.n.id+o.sC]||[]).push({i,end:'C',o:o.A});});
  const frac={};
  Object.entries(slots).forEach(([key,list])=>{
    const horiz=/[tb]$/.test(key);
    list.sort((p,q)=>horiz?p.o.cx-q.o.cx:p.o.cy-q.o.cy);
    list.forEach((s,k)=>{frac[s.i+s.end]=(k+1)/(list.length+1)});});
  const hit=(x1,y1,x2,y2,skip)=>Object.values(B).some(r=>{
    if(skip.includes(r))return false;
    const lx=Math.min(x1,x2),hx=Math.max(x1,x2),ly=Math.min(y1,y2),hy=Math.max(y1,y2);
    return hx>r.x-6&&lx<r.x+r.w+6&&hy>r.y-6&&ly<r.y+r.h+6});
  return info.map((o,i)=>{
    if(!o)return null;
    const {A,C,vert,sA,sC}=o,skip=[A,C];
    if(vert){
      const x1=A.x+A.w*frac[i+'A'],x2=C.x+C.w*frac[i+'C'];
      const sy=sA==='b'?A.y+A.h:A.y,ey=sC==='t'?C.y:C.y+C.h;
      let my=(sy+ey)/2;
      for(const f of [.5,.3,.7,.15,.85]){const t=sy+(ey-sy)*f;
        if(!hit(x1,sy,x1,t,skip)&&!hit(x1,t,x2,t,skip)&&!hit(x2,t,x2,ey,skip)){my=t;break}}
      return {d:`M${x1},${sy} L${x1},${my} L${x2},${my} L${x2},${ey}`,
        p1:[x1+6,sA==='b'?sy+14:sy-6,'start'],p2:[x2+6,sC==='t'?ey-6:ey+14,'start'],mid:[(x1+x2)/2+4,my-4,'start']};
    }
    const y1=A.y+A.h*frac[i+'A'],y2=C.y+C.h*frac[i+'C'];
    const sx=sA==='r'?A.x+A.w:A.x,ex=sC==='l'?C.x:C.x+C.w;
    let mx=(sx+ex)/2;
    for(const f of [.5,.3,.7,.15,.85]){const t=sx+(ex-sx)*f;
      if(!hit(sx,y1,t,y1,skip)&&!hit(t,y1,t,y2,skip)&&!hit(t,y2,ex,y2,skip)){mx=t;break}}
    return {d:`M${sx},${y1} L${mx},${y1} L${mx},${y2} L${ex},${y2}`,
      p1:[sA==='r'?sx+6:sx-6,y1-6,sA==='r'?'start':'end'],
      p2:[sC==='l'?ex-6:ex+6,y2-6,sC==='l'?'end':'start'],
      mid:[mx+4,(y1+y2)/2-4,'start']};
  });
}
/* ---------- marker dùng chung ---------- */
function umlDefs(){
  if(document.getElementById('uml-defs'))return;
  const h=document.createElement('div');h.id='uml-defs';h.setAttribute('aria-hidden','true');
  h.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  h.innerHTML=`<svg width="0" height="0"><defs>
<marker id="m-inh" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M1,1 L11,6 L1,11 Z" fill="#1e2023" stroke="#e2b714" stroke-width="1.5"/></marker>
<marker id="m-imp" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" orient="auto"><path d="M1,1 L11,6 L1,11 Z" fill="#1e2023" stroke="#7fc29b" stroke-width="1.5"/></marker>
<marker id="m-comp" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="12" markerHeight="8" orient="auto"><path d="M1,5 L8,1 L15,5 L8,9 Z" fill="#e2b714"/></marker>
<marker id="m-aggr" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="12" markerHeight="8" orient="auto"><path d="M1,5 L8,1 L15,5 L8,9 Z" fill="#1e2023" stroke="#e2b714" stroke-width="1.3"/></marker>
<marker id="m-assoc" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="8" markerHeight="8" orient="auto"><path d="M2,2 L10,6 L2,10" fill="none" stroke="#8fa8d9" stroke-width="1.8"/></marker>
</defs></svg><datalist id="uml-mult"><option value="1"><option value="0..1"><option value="*"><option value="0..*"><option value="1..*"></datalist>`;
  document.body.appendChild(h);
}
/* ---------- bảng vẽ ---------- */
function umlLine(s,isM){
  const t=s.replace(/\{[^}]*\}/g,'').replace(/\s+$/,'');
  if(!t.trim())return '';
  const ab=isM&&/\babstract\b|\{abstract\}/.test(s),st=/\bstatic\b|\{static\}/.test(s);
  const v=t.match(/^\s*([+\-#~])\s?/);
  return `<div class="ul${ab?' ab':''}${st?' st':''}">${v?`<i class="v${v[1]==='+'?' pu':v[1]==='-'?' pr':''}">${v[1]}</i>`+esc(t.slice(v[0].length)):esc(t)}</div>`;
}
function umlNodeHtml(n,edit){
  const b=umlBox(n);
  return `${edit?'<button class="nx" type="button" title="Xóa lớp">×</button>':''}<div class="un-h${n.kind==='abs'?' ab':''}" style="height:${b.hh}px">${n.kind!=='cls'?`<span class="un-st">${UTAG[n.kind]}</span>`:''}<span class="un-nm">${esc(n.name)}</span></div><div class="un-f" style="height:${b.fh}px">${n.fields.map(s=>umlLine(s,false)).join('')}</div><div class="un-m" style="height:${b.mh}px">${n.methods.map(s=>umlLine(s,true)).join('')}</div>`;
}
function umlNodeEditHtml(n){
  const row=(k,s,i)=>`<div class="un-row" data-k="${k}" data-i="${i}"><input class="un-inp" type="text" data-k="${k}" data-i="${i}" value="${esc(s)}" placeholder="${k==='fields'?'- field: Type':'+ method(): void'}" spellcheck="false"><button class="un-del" type="button" data-del="${k}" data-i="${i}" title="${k==='fields'?'Xóa trường':'Xóa hàm'}">×</button></div>`;
  return `<div class="un-h${n.kind==='abs'?' ab':''} un-h-ed">
<div class="un-top"><select class="un-kind" title="Loại lớp">${Object.keys(UK).map(k=>`<option value="${k}" ${k===n.kind?'selected':''}>${UK[k]}</option>`).join('')}</select><div class="un-acts"><button class="un-done" type="button" title="Xong (Esc)">✓</button><button class="nx" type="button" title="Xóa lớp">×</button></div></div>
<input class="un-inp un-inp-nm" type="text" value="${esc(n.name)}" placeholder="Tên lớp" spellcheck="false">
</div>
<div class="un-f un-sec">${n.fields.map((s,i)=>row('fields',s,i)).join('')}<button class="un-add" type="button" data-add="fields">+ trường</button></div>
<div class="un-m un-sec">${n.methods.map((s,i)=>row('methods',s,i)).join('')}<button class="un-add" type="button" data-add="methods">+ hàm</button></div>`;
}
let ACTIVE_UML=null,UML_BOARD_SEQ=1;
const umlBoards=new Set();
if(typeof document!=='undefined'&&!document._umlKeysBound){
  document._umlKeysBound=true;
  document.addEventListener('keydown',ev=>{
    if(!ACTIVE_UML||!document.body.contains(ACTIVE_UML.el))return;
    if(document.querySelector('dialog[open]'))return;
    if(ev.target.closest('input,textarea,select,[contenteditable]'))return;
    const mod=ev.ctrlKey||ev.metaKey;
    if(mod&&!ev.altKey){
      const k=ev.key.toLowerCase();
      if(k==='d'&&ACTIVE_UML.hasSel()){ev.preventDefault();ACTIVE_UML.dup()}
      else if(k==='a'){ev.preventDefault();ACTIVE_UML.selectAll()}
    }else if(ev.key==='Escape'){
      ACTIVE_UML.cancel();
    }else if(ev.key==='Delete'&&(ACTIVE_UML.hasSel()||ACTIVE_UML.hasEdgeSel())){
      ev.preventDefault();ACTIVE_UML.delSelected();
    }
  });
}
function umlBoard(el,o){
  umlDefs();
  const d=o.d,edit=o.edit,svgNS='http://www.w3.org/2000/svg',boardId=UML_BOARD_SEQ++;
  d.nodes.forEach(umlNorm);
  let selA=null,selB=null,selEdge=null,foc=null,editingId=null,boxMode=false,flashT=null;
  let selSet=new Set(),nid=d.nodes.reduce((m,n)=>Math.max(m,n.id),0)+1;
  const view={x:20,y:20,s:1};
  const relBtns=Object.keys(UREL).map(k=>`<button data-rel="${k}" title="${UREL[k].tip}"><span class="rs" style="color:${UREL[k].c}">${UREL[k].sym}</span> ${UREL[k].n}</button>`).join('');
  el.classList.toggle('ro',!edit);
  el.innerHTML=(edit?`<div class="uml-tb"><button data-act="add">+ class</button><button data-act="add-abs">+ abstract</button><button data-act="add-int">+ interface</button><span class="sep"></span>${relBtns}<span class="sep"></span><button data-act="box" title="Khoanh vùng chọn nhiều thẻ (hoặc giữ Shift + kéo nền)">Chọn nhiều</button><button data-act="dup" title="Nhân đôi thẻ đã chọn (Ctrl+D)">Nhân đôi</button><span class="sep"></span><button data-act="del-e" title="Xóa quan hệ đang chọn">Xóa quan hệ</button><button data-act="clr">Xóa hết</button></div>`:'')+
  `<div class="uml-canvas"><div class="uml-world"><svg class="uml-lines" xmlns="${svgNS}"></svg></div>${edit?'<div class="uml-float"><div class="uml-hint" hidden></div><div class="uml-ins" hidden></div></div>':'<div class="uml-float"><div class="uml-sol-info" hidden></div></div><div class="uml-ro-tip">Bấm thẻ hoặc đường nối để xem giải thích</div>'}<div class="uml-zoom"><button data-z="-" title="Thu nhỏ">−</button><button data-z="0" title="Vừa khung">⤢</button><button data-z="+" title="Phóng to">+</button></div></div>`;
  const cv=el.querySelector('.uml-canvas'),world=el.querySelector('.uml-world'),svg=el.querySelector('.uml-lines');
  const hint=el.querySelector('.uml-hint'),ins=el.querySelector('.uml-ins'),floatEl=el.querySelector('.uml-float'),solInfo=el.querySelector('.uml-sol-info');
  const nameOf=id=>{const n=d.nodes.find(x=>x.id===id);return n?n.name:'?'};
  const persist=()=>{if(edit){if(o.onSave)o.onSave();else save()}};
  const apply=()=>{world.style.transform=`translate(${view.x}px,${view.y}px) scale(${view.s})`;if(!edit&&solInfo&&!solInfo.hidden)placeSolInfo()};
  const flash=(msg,isErr=false)=>{if(!hint)return;clearTimeout(flashT);hint.classList.toggle('flash',isErr);hint.hidden=false;hint.innerHTML=msg;flashT=setTimeout(()=>{hint.classList.remove('flash');setHint()},1500)};
  const nodeSize=n=>{
    if(editingId===n.id){
      const nd=world.querySelector(`.uml-node[data-id="${n.id}"]`);
      if(nd&&nd.offsetWidth&&nd.offsetHeight)return{w:nd.offsetWidth,h:nd.offsetHeight};
    }
    return umlBox(n);
  };
  const bbox=()=>{if(!d.nodes.length)return null;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
    d.nodes.forEach(n=>{const b=umlBox(n);x0=Math.min(x0,n.x);y0=Math.min(y0,n.y);x1=Math.max(x1,n.x+b.w);y1=Math.max(y1,n.y+b.h)});return{x0,y0,w:x1-x0,h:y1-y0}};
  const fit=()=>{
    const bb=bbox(),cw=cv.clientWidth||700;
    if(!bb){view.x=20;view.y=20;view.s=1;apply();return}
    if(edit){const ch=cv.clientHeight||520;view.s=Math.max(.45,Math.min(1,(cw-40)/bb.w,(ch-40)/bb.h));
      view.x=(cw-bb.w*view.s)/2-bb.x0*view.s;view.y=Math.max(20,(ch-bb.h*view.s)/2)-bb.y0*view.s}
    else{view.s=Math.max(.4,Math.min(1,(cw-30)/bb.w,640/bb.h));cv.style.height=Math.round(Math.min(680,Math.max(240,bb.h*view.s+40)))+'px';
      view.x=(cw-bb.w*view.s)/2-bb.x0*view.s;view.y=20-bb.y0*view.s}
    apply();
  };
  const zoomAt=(f,px,py)=>{const ns=Math.max(.35,Math.min(1.8,view.s*f));
    px=px??cv.clientWidth/2;py=py??cv.clientHeight/2;
    view.x=px-(px-view.x)*(ns/view.s);view.y=py-(py-view.y)*(ns/view.s);view.s=ns;apply()};
  /* ----- hint + edge inspector ----- */
  const setHint=msg=>{if(!hint)return;hint.hidden=!msg;hint.innerHTML=msg||''};
  const syncTb=()=>{if(!edit)return;
    const curType=selEdge!==null&&d.edges[selEdge]?d.edges[selEdge].type:null;
    el.querySelectorAll('[data-rel]').forEach(b=>b.classList.toggle('on',b.dataset.rel===curType));
    const cnt=selSet.size;
    const boxBtn=el.querySelector('[data-act="box"]'),dpBtn=el.querySelector('[data-act="dup"]');
    if(boxBtn){boxBtn.classList.toggle('on',boxMode);cv.classList.toggle('box-mode',boxMode)}
    if(dpBtn){dpBtn.disabled=cnt===0;dpBtn.textContent=cnt>1?`Nhân đôi (${cnt})`:'Nhân đôi'}
  };
  const renderIns=()=>{
    if(!ins)return;
    if(selEdge!==null&&d.edges[selEdge]){
      const e=d.edges[selEdge];ins.hidden=false;
      ins.innerHTML=`<div class="ins-row"><b>${esc(nameOf(e.from))} ${UREL[e.type].sym} ${esc(nameOf(e.to))}</b>
<label>Loại<select data-e="type">${Object.keys(UREL).map(k=>`<option value="${k}" ${k===e.type?'selected':''}>${UREL[k].n}</option>`).join('')}</select></label>
<label>Bội số đầu (${esc(nameOf(e.from))})<input data-e="m1" list="uml-mult" size="5" value="${esc(e.m1||'')}"></label>
<label>Bội số cuối (${esc(nameOf(e.to))})<input data-e="m2" list="uml-mult" size="5" value="${esc(e.m2||'')}"></label>
<label>Nhãn<input data-e="lb" size="14" value="${esc(e.lb||'')}" placeholder="vd: phụ trách"></label>
<button data-swap type="button">⇄ Đảo chiều</button><button data-deledge type="button" class="danger">Xóa quan hệ</button><button data-closeins type="button" title="Đóng">×</button></div>`;
      ins.querySelectorAll('[data-e]').forEach(i=>i.oninput=i.onchange=()=>{e[i.dataset.e]=i.value;persist();renderEdges();syncTb()});
      ins.querySelector('[data-swap]').onclick=()=>{[e.from,e.to]=[e.to,e.from];[e.m1,e.m2]=[e.m2,e.m1];persist();renderEdges();renderIns()};
      ins.querySelector('[data-deledge]').onclick=()=>{d.edges.splice(selEdge,1);selEdge=null;persist();renderEdges();renderIns();syncTb();setHint()};
      ins.querySelector('[data-closeins]').onclick=()=>{selEdge=null;renderEdges();renderIns();syncTb()};
      return;
    }
    ins.hidden=true;ins.innerHTML='';
  };
  const visWord=s=>{const m=s.trim().match(/^([+\-#~])/);return !m?'mặc định':m[1]==='+'?'public':m[1]==='-'?'private':m[1]==='#'?'protected':'package'};
  const multDesc=m=>m==='1'?'đúng 1':m==='0..1'?'tối đa 1 (0 hoặc 1)':m==='1..*'?'ít nhất 1 (1 hoặc nhiều)':(m==='*'||m==='0..*')?'0 hoặc nhiều':esc(m);
  const autoFieldEx=(s,n)=>{
    const clean=s.replace(/\{[^}]*\}/g,'').trim().replace(/^[+\-#~]\s*/,'');
    const [nm,tp]=clean.split(':').map(x=>x.trim());
    return `Thuộc tính <code>${esc(nm||clean)}</code>${tp?` (kiểu <code>${esc(tp)}</code>)`:''}, mức truy cập <i>${visWord(s)}</i> để lưu trạng thái của <code>${esc(n.name)}</code>.`;
  };
  const autoMethodEx=(s,n)=>{
    const isAbs=/\{abstract\}|\babstract\b/.test(s),isSt=/\{static\}|\bstatic\b/.test(s);
    const clean=s.replace(/\{[^}]*\}/g,'').trim().replace(/^[+\-#~]\s*/,'');
    const nm=clean.split('(')[0].trim();
    const note=isAbs?'Phương thức trừu tượng — bắt buộc các lớp con ghi đè theo nghiệp vụ riêng.':isSt?'Phương thức tĩnh thuộc về lớp, gọi không cần tạo đối tượng.':'Thao tác xử lý hành vi của lớp.';
    return `<code>${esc(nm||clean)}()</code> (<i>${visWord(s)}</i>): ${note}`;
  };
  const autoEdgeEx=(e,a,b)=>{
    if(e.type==='inh')return `<code>${esc(a.name)}</code> là một dạng cụ thể của <code>${esc(b.name)}</code> (quan hệ IS-A), kế thừa thuộc tính/phương thức chung và cài đặt lại hành vi riêng.`;
    if(e.type==='imp')return `<code>${esc(a.name)}</code> cam kết cài đặt toàn bộ hợp đồng hành vi do interface <code>${esc(b.name)}</code> định nghĩa.`;
    if(e.type==='comp')return `<code>${esc(a.name)}</code> sở hữu chặt vòng đời của <code>${esc(b.name)}</code> (Composition): khi <code>${esc(a.name)}</code> bị hủy/xóa thì <code>${esc(b.name)}</code> bên trong không còn tồn tại độc lập.`;
    if(e.type==='aggr')return `<code>${esc(a.name)}</code> quản lý/tập hợp <code>${esc(b.name)}</code> (Aggregation): khi <code>${esc(a.name)}</code> đóng hoặc hủy thì <code>${esc(b.name)}</code> vẫn tồn tại độc lập.`;
    if(e.type==='dep')return `<code>${esc(a.name)}</code> chỉ sử dụng tạm thời <code>${esc(b.name)}</code> (Dependency — qua tham số hoặc kết quả trả về) mà không giữ làm thuộc tính lâu dài.`;
    return `<code>${esc(a.name)}</code> giữ tham chiếu tới <code>${esc(b.name)}</code> (Association) để cộng tác trực tiếp.`;
  };
  const targetRect=()=>{
    let wx0=1e9,wy0=1e9,wx1=-1e9,wy1=-1e9;
    if(selEdge!==null&&d.edges[selEdge]){
      const r=umlRoutes(d,nodeSize)[selEdge];
      if(!r)return null;
      const nums=r.d.match(/-?\d+(?:\.\d+)?/g);
      if(!nums||nums.length<2)return null;
      for(let i=0;i<nums.length-1;i+=2){
        const x=+nums[i],y=+nums[i+1];
        wx0=Math.min(wx0,x);wy0=Math.min(wy0,y);wx1=Math.max(wx1,x);wy1=Math.max(wy1,y);
      }
      return{x0:view.x+wx0*view.s-14,y0:view.y+wy0*view.s-14,x1:view.x+wx1*view.s+14,y1:view.y+wy1*view.s+14};
    }
    if(foc!==null){
      const n=d.nodes.find(x=>x.id===foc);if(!n)return null;
      const b=nodeSize(n);
      return{x0:view.x+n.x*view.s-8,y0:view.y+n.y*view.s-8,x1:view.x+(n.x+b.w)*view.s+8,y1:view.y+(n.y+b.h)*view.s+8};
    }
    return null;
  };
  const placeSolInfo=()=>{
    if(edit||!floatEl||!solInfo||solInfo.hidden)return;
    const tr=targetRect();
    if(!tr){floatEl.className='uml-float pos-tr';return}
    const cw=cv.clientWidth||700,ch=cv.clientHeight||440;
    const pw=Math.min(solInfo.offsetWidth||420,cw-20),ph=Math.min(solInfo.offsetHeight||220,ch-54);
    const tx=(tr.x0+tr.x1)/2,ty=(tr.y0+tr.y1)/2;
    const cands=[
      {k:'tr',x0:Math.max(10,cw-10-pw),y0:10,pen:0},
      {k:'tl',x0:10,y0:10,pen:1},
      {k:'br',x0:Math.max(10,cw-10-pw),y0:Math.max(10,ch-44-ph),pen:40},
      {k:'bl',x0:10,y0:Math.max(10,ch-44-ph),pen:42}
    ];
    let best=cands[0],bestScore=1e18;
    cands.forEach(c=>{
      const x1=c.x0+pw,y1=c.y0+ph;
      const ov=Math.max(0,Math.min(x1,tr.x1)-Math.max(c.x0,tr.x0))*Math.max(0,Math.min(y1,tr.y1)-Math.max(c.y0,tr.y0));
      const dist=Math.hypot((c.x0+x1)/2-tx,(c.y0+y1)/2-ty);
      const score=ov*1000+c.pen-dist*0.05;
      if(score<bestScore){bestScore=score;best=c}
    });
    floatEl.className='uml-float pos-'+best.k;
  };
  const getCodeWrap=()=>{const q=el.closest('.q.has-code');return q?q.querySelector('.Lf .code-wrap'):null};
  const clearCodeHit=()=>{const cw=getCodeWrap();if(cw)cw.querySelectorAll('.code-line.kw-hit').forEach(l=>l.classList.remove('kw-hit'))};
  const linePureText=ln=>{
    let s='';
    ln.childNodes.forEach(ch=>{if(ch.nodeType===3)s+=ch.textContent;else if(!ch.classList?.contains('code-note'))s+=ch.textContent});
    return s;
  };
  const decodePat=raw=>{
    const tmp=document.createElement('span');tmp.innerHTML=raw||'';
    return (tmp.textContent||'').replace(/\s+/g,' ').trim();
  };
  const highlightCodeInQ=(raw,scopeName)=>{
    const cw=getCodeWrap();if(!cw)return false;
    clearCodeHit();
    const pat=decodePat(raw);if(!pat)return false;
    const lines=[...cw.querySelectorAll('.code-line')];
    const normLines=lines.map(l=>linePureText(l).replace(/\s+/g,' ').trim());
    let hits=[];
    const parts=pat.split('...').map(x=>x.trim()).filter(Boolean);
    const matchLine=(txt)=>parts.length>1?parts.every(p=>txt.includes(p)):txt.includes(pat);
    if(scopeName){
      const scIdx=normLines.findIndex(t=>new RegExp('\\b(class|interface)\\s+'+scopeName+'\\b').test(t));
      if(scIdx>=0){
        let depth=0,started=false;
        for(let i=scIdx;i<normLines.length;i++){
          const t=normLines[i];
          if(matchLine(t))hits.push(lines[i]);
          for(const ch of t){if(ch==='{'){depth++;started=true}else if(ch==='}')depth--}
          if(started&&depth<=0)break;
        }
      }
    }
    if(!hits.length)normLines.forEach((t,i)=>{if(matchLine(t))hits.push(lines[i])});
    if(!hits.length&&parts.length){
      normLines.forEach((t,i)=>{if(parts.some(p=>p.length>=4&&t.includes(p)))hits.push(lines[i])});
    }
    if(!hits.length)return false;
    hits.forEach(l=>l.classList.add('kw-hit'));
    hits[0].scrollIntoView({block:'center',behavior:'smooth'});
    return true;
  };
  const memberPat=(sig,isM)=>{
    const clean=sig.replace(/\{[^}]*\}/g,'').trim().replace(/^[+\-#~]\s*/,'');
    if(isM){const m=clean.match(/([A-Za-z_]\w*)\s*\(/);return m?m[1]+'(':clean}
    const nm=clean.split(':')[0].trim();
    return nm?nm:clean;
  };
  const renderSolInfo=()=>{
    if(edit||!solInfo)return;
    clearCodeHit();
    if(selEdge!==null&&d.edges[selEdge]){
      const e=d.edges[selEdge],a=d.nodes.find(x=>x.id===e.from),b=d.nodes.find(x=>x.id===e.to);
      if(!a||!b){solInfo.hidden=true;solInfo.innerHTML='';return}
      const kwText=e.kw||REL_KW[e.type];
      const hasCode=!!getCodeWrap();
      const mult=(e.m1||e.m2)?`<div class="si-meta"><span>Bội số: <code>${esc(e.m1||'—')}</code> (${esc(a.name)}) ↔ <code>${esc(e.m2||'—')}</code> (${esc(b.name)})</span>${e.lb?`<span>Nhãn: <i>${esc(e.lb)}</i></span>`:''}</div><p class="si-mult">• Cách đọc: 1 <code>${esc(a.name)}</code> gắn với <b>${multDesc(e.m2||'1')}</b> <code>${esc(b.name)}</code>; 1 <code>${esc(b.name)}</code> gắn với <b>${multDesc(e.m1||'1')}</b> <code>${esc(a.name)}</code>.</p>`:(e.lb?`<div class="si-meta"><span>Nhãn: <i>${esc(e.lb)}</i></span></div>`:'');
      solInfo.hidden=false;
      solInfo.innerHTML=`<div class="si-hd"><div class="si-title"><b>${esc(a.name)} ${UREL[e.type].sym} ${esc(b.name)}</b><span class="si-badge">${UREL[e.type].n}</span></div><button type="button" class="si-x" title="Đóng">×</button></div>
<div class="si-body"><div class="si-kw${hasCode?' can-jump':''}" ${hasCode?'role="button" tabindex="0" title="Bấm để đánh dấu đoạn mã tương ứng bên trái"':''}><span class="si-kw-lb">Keyword từ đề:</span> <span class="si-kw-txt">${kwText}</span> <span class="si-kw-ar">→ <b>${UREL[e.type].n} (${UREL[e.type].sym})</b></span>${hasCode?'<span class="si-jump">Xem trong code ↗</span>':''}</div><p>${e.ex||autoEdgeEx(e,a,b)}</p>${mult}</div>`;
      if(hasCode){
        const kwEl=solInfo.querySelector('.si-kw');
        const jump=()=>{const ok=highlightCodeInQ(kwText,a.name);kwEl.classList.toggle('active',ok)};
        kwEl.onclick=jump;
        kwEl.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();jump()}};
      }
      solInfo.querySelector('.si-x').onclick=()=>{selEdge=null;clearCodeHit();renderEdges();renderSolInfo()};
      placeSolInfo();
      return;
    }
    if(foc!==null){
      const n=d.nodes.find(x=>x.id===foc);
      if(!n){solInfo.hidden=true;solInfo.innerHTML='';return}
      const hasCode=!!getCodeWrap();
      const fHtml=n.fields.length
        ?`<ul>${n.fields.map((f,i)=>`<li><code class="${hasCode?'si-code-jump':''}" data-jump="${esc(memberPat(f,false))}">${esc(f)}</code><span>${(n.fex&&n.fex[i])||autoFieldEx(f,n)}</span></li>`).join('')}</ul>`
        :`<p class="si-empty">${n.kind==='int'?'Interface không lưu trạng thái đối tượng (chỉ khai báo hợp đồng phương thức).':'Không khai báo thêm thuộc tính riêng (kế thừa từ lớp cha hoặc chỉ thực hiện hành vi).'}</p>`;
      const mHtml=n.methods.length
        ?`<ul>${n.methods.map((m,i)=>`<li><code class="${hasCode?'si-code-jump':''}" data-jump="${esc(memberPat(m,true))}">${esc(m)}</code><span>${(n.mex&&n.mex[i])||autoMethodEx(m,n)}</span></li>`).join('')}</ul>`
        :`<p class="si-empty">Lớp dữ liệu/thực thể lưu trạng thái; các getter/setter cơ bản có thể ngầm hiểu.</p>`;
      solInfo.hidden=false;
      solInfo.innerHTML=`<div class="si-hd"><div class="si-title"><span class="si-badge">${UK[n.kind]}</span><b class="${hasCode?'si-code-jump':''}" data-jump="${esc(n.name)}">${esc(n.name)}</b></div><button type="button" class="si-x" title="Đóng">×</button></div>
<div class="si-body">${n.ex?`<p class="si-role">${n.ex}</p>`:''}
<div class="si-sec"><h4>Thuộc tính</h4>${fHtml}</div>
<div class="si-sec"><h4>Phương thức</h4>${mHtml}</div></div>`;
      if(hasCode){
        solInfo.querySelectorAll('[data-jump]').forEach(elJ=>{
          elJ.title='Bấm để đánh dấu trong đoạn mã bên trái';
          elJ.onclick=()=>{
            const pat=elJ.dataset.jump;
            const isClass=elJ.tagName==='B';
            highlightCodeInQ(isClass?`${n.kind==='int'?'interface':'class'} ${pat}`:pat,isClass?null:n.name);
          };
        });
      }
      solInfo.querySelector('.si-x').onclick=()=>{foc=null;selSet.clear();clearCodeHit();sync();renderSolInfo()};
      placeSolInfo();
      return;
    }
    solInfo.hidden=true;solInfo.innerHTML='';
  };
  const delNode=id=>{if(editingId===id)editingId=null;
    d.nodes=d.nodes.filter(x=>x.id!==id);d.edges=d.edges.filter(x=>x.from!==id&&x.to!==id);
    selSet.delete(id);
    if(selA===id)selA=null;if(selB===id)selB=null;if(foc===id)foc=selSet.size?[...selSet][selSet.size-1]:null;
    persist();draw();renderIns();syncTb();setHint()};
  /* ----- chỉnh sửa trực tiếp trên thẻ ----- */
  const cleanNode=n=>{
    n.name=(n.name||'').trim()||'Class';
    n.fields=n.fields.map(s=>s.replace(/\s+$/,'')).filter(s=>s.trim()!=='');
    n.methods=n.methods.map(s=>s.replace(/\s+$/,'')).filter(s=>s.trim()!=='');
  };
  const focusEditor=(nd,target)=>{
    if(!target)return;
    let inp=null;
    if(target.part==='name')inp=nd.querySelector('.un-inp-nm');
    else if(target.part==='fields'||target.part==='methods'){
      const list=nd.querySelectorAll(`input[data-k="${target.part}"]`);
      inp=list[target.idx]??list[list.length-1];
    }
    if(!inp)return;
    inp.focus();
    if(target.selectAll)inp.select();
    else{const len=inp.value.length;inp.setSelectionRange(len,len)}
  };
  const syncNodeDom=(nd,n)=>{
    const isEd=edit&&editingId===n.id,b=umlBox(n);
    nd.className=`uml-node ${n.kind}${isEd?' editing':''}${selSet.has(n.id)||foc===n.id?' sel':''}${selA===n.id?' src':''}${selB===n.id?' dst':''}`;
    nd.style.cssText=isEd
      ?`left:${n.x}px;top:${n.y}px;min-width:${Math.max(220,b.w)}px;height:auto`
      :`left:${n.x}px;top:${n.y}px;width:${b.w}px;height:${b.h}px`;
    nd.innerHTML=isEd?umlNodeEditHtml(n):umlNodeHtml(n,edit);
    if(edit){
      if(isEd){
        bindEditor(nd,n);
        nd.ondblclick=ev=>ev.stopPropagation();
      }else{
        nd.ondblclick=ev=>{
          ev.stopPropagation();
          if(ev.target.closest('.nx'))return;
          let target={part:'name',selectAll:n.name==='NewClass'||n.name==='AbstractName'||n.name==='InterfaceName'};
          const ul=ev.target.closest('.ul');
          if(ev.target.closest('.un-f')){
            if(ul){const idx=[...nd.querySelectorAll('.un-f .ul')].indexOf(ul);target={part:'fields',idx:Math.max(0,idx)}}
            else target={part:'fields',appendIfNeeded:true};
          }else if(ev.target.closest('.un-m')){
            if(ul){const idx=[...nd.querySelectorAll('.un-m .ul')].indexOf(ul);target={part:'methods',idx:Math.max(0,idx)}}
            else target={part:'methods',appendIfNeeded:true};
          }
          startEdit(n.id,target);
        };
        nd.querySelector('.nx').onclick=ev=>{ev.stopPropagation();delNode(n.id)};
      }
    }
  };
  const stopEdit=()=>{
    if(editingId===null)return;
    const prevId=editingId,n=d.nodes.find(x=>x.id===prevId),nd=world.querySelector(`.uml-node[data-id="${prevId}"]`);
    editingId=null;
    if(n)cleanNode(n);
    if(nd&&n)syncNodeDom(nd,n);
    persist();renderEdges();setHint();
  };
  const bindEditor=(nd,n)=>{
    const rebind=target=>{
      nd.innerHTML=umlNodeEditHtml(n);
      bindEditor(nd,n);
      renderEdges();
      if(target)focusEditor(nd,target);
    };
    nd.querySelector('.un-kind').onchange=ev=>{
      n.kind=ev.target.value;
      nd.className=`uml-node ${n.kind} editing${foc===n.id?' sel':''}`;
      nd.querySelector('.un-h').classList.toggle('ab',n.kind==='abs');
      persist();
    };
    const nm=nd.querySelector('.un-inp-nm');
    nm.oninput=()=>{n.name=nm.value;persist();renderEdges()};
    nm.onkeydown=ev=>{
      if(ev.key==='Enter'){if(ev.isComposing||ev.keyCode===229)return;ev.preventDefault();stopEdit()}
      else if(ev.key==='Escape'){ev.preventDefault();stopEdit()}
    };
    nd.querySelectorAll('.un-inp[data-k]').forEach(inp=>{
      const k=inp.dataset.k,idx=+inp.dataset.i;
      inp.oninput=()=>{n[k][idx]=inp.value;persist();renderEdges()};
      inp.onkeydown=ev=>{
        if(ev.key==='Enter'){
          if(ev.isComposing||ev.keyCode===229)return;
          ev.preventDefault();
          if(inp.value.trim()===''){n[k].splice(idx,1);stopEdit();return}
          n[k].splice(idx+1,0,'');persist();rebind({part:k,idx:idx+1});
        }else if(ev.key==='Escape'){ev.preventDefault();stopEdit()}
        else if(ev.key==='Backspace'&&inp.value===''&&n[k].length>0){
          ev.preventDefault();n[k].splice(idx,1);persist();
          rebind(n[k].length?{part:k,idx:Math.max(0,idx-1)}:{part:'name'});
        }
      };
    });
    nd.querySelectorAll('[data-del]').forEach(b=>b.onclick=ev=>{
      ev.stopPropagation();
      const k=b.dataset.del,idx=+b.dataset.i;
      n[k].splice(idx,1);persist();
      rebind(n[k].length?{part:k,idx:Math.min(idx,n[k].length-1)}:{part:'name'});
    });
    nd.querySelectorAll('[data-add]').forEach(b=>b.onclick=ev=>{
      ev.stopPropagation();
      const k=b.dataset.add;
      n[k].push('');persist();
      rebind({part:k,idx:n[k].length-1});
    });
    nd.querySelector('.un-done').onclick=ev=>{ev.stopPropagation();stopEdit()};
    nd.querySelector('.nx').onclick=ev=>{ev.stopPropagation();delNode(n.id)};
  };
  const startEdit=(id,target)=>{
    if(!edit)return;
    if(editingId!==null&&editingId!==id)stopEdit();
    const n=d.nodes.find(x=>x.id===id);if(!n)return;
    selA=selB=selEdge=null;foc=id;selSet=new Set([id]);editingId=id;
    renderIns();syncTb();setHint();
    if(target&&(target.part==='fields'||target.part==='methods')&&target.appendIfNeeded){
      n[target.part].push('');target.idx=n[target.part].length-1;
    }
    const nd=world.querySelector(`.uml-node[data-id="${id}"]`);
    if(nd){sync();syncNodeDom(nd,n);renderEdges();focusEditor(nd,target||{part:'name'})}
  };
  /* ----- nhân đôi ----- */
  const collectSel=()=>{
    const ids=new Set(selSet);if(!ids.size&&foc)ids.add(foc);
    const nodes=d.nodes.filter(n=>ids.has(n.id)).map(n=>umlClone(n));
    const edges=d.edges.filter(e=>ids.has(e.from)&&ids.has(e.to)).map(e=>umlClone(e));
    return{nodes,edges};
  };
  const spawnGroup=(grp,dx,dy)=>{
    nid=Math.max(nid,...d.nodes.map(x=>x.id+1));
    const map={},newIds=[];
    grp.nodes.forEach(sn=>{
      const id=nid++;map[sn.id]=id;newIds.push(id);
      const nn=umlClone(sn);nn.id=id;nn.x=Math.round(sn.x+dx);nn.y=Math.round(sn.y+dy);
      umlNorm(nn);d.nodes.push(nn);
    });
    grp.edges.forEach(se=>{
      if(!map[se.from]||!map[se.to])return;
      const ne=umlClone(se);ne.from=map[se.from];ne.to=map[se.to];d.edges.push(ne);
    });
    selA=selB=selEdge=null;selSet=new Set(newIds);foc=newIds[0]??null;
    persist();draw();renderIns();syncTb();setHint();
    return newIds.length;
  };
  const dupSel=()=>{
    if(editingId!==null)stopEdit();
    const grp=collectSel();
    if(!grp.nodes.length){flash('Hãy chọn ít nhất 1 thẻ để nhân đôi.',true);return}
    const n=spawnGroup(grp,28,28);
    flash(`Đã nhân đôi ${n} thẻ.`);
  };
  /* ----- vẽ ----- */
  const sync=()=>{world.querySelectorAll('.uml-node').forEach(nd=>{const id=+nd.dataset.id;
      nd.classList.toggle('sel',selSet.has(id)||foc===id);nd.classList.toggle('src',selA===id);nd.classList.toggle('dst',selB===id)})};
  function renderEdges(){
    svg.innerHTML='';
    const routes=umlRoutes(d,nodeSize);
    d.edges.forEach((eg,idx)=>{
      const r=routes[idx];if(!r)return;const rel=UREL[eg.type];
      const g=document.createElementNS(svgNS,'g');g.setAttribute('class','uml-edge');
      const ln=document.createElementNS(svgNS,'path');
      ln.setAttribute('class','vis'+(selEdge===idx?' sel':''));ln.setAttribute('d',r.d);ln.setAttribute('fill','none');
      ln.setAttribute('stroke',rel.c);ln.setAttribute('stroke-width','1.8');
      if(eg.type==='imp'||eg.type==='dep')ln.setAttribute('stroke-dasharray','6 4');
      if(eg.type==='inh'||eg.type==='imp')ln.setAttribute('marker-end','url(#m-'+(eg.type==='inh'?'inh':'imp')+')');
      if(eg.type==='assoc'||eg.type==='dep')ln.setAttribute('marker-end','url(#m-assoc)');
      if(eg.type==='comp')ln.setAttribute('marker-start','url(#m-comp)');
      if(eg.type==='aggr')ln.setAttribute('marker-start','url(#m-aggr)');
      g.appendChild(ln);
      const h=document.createElementNS(svgNS,'path');h.setAttribute('class','hit');h.setAttribute('d',r.d);h.setAttribute('fill','none');
      h.setAttribute('stroke','transparent');h.setAttribute('stroke-width','20');
      g.onpointerdown=ev=>{
        ev.stopPropagation();
        const px=ev.clientX,py=ev.clientY;
        const up=u=>{
          removeEventListener('pointerup',up);
          if(Math.hypot(u.clientX-px,u.clientY-py)>8)return;
          if(edit){if(editingId!==null)stopEdit();selEdge=selEdge===idx?null:idx;selA=selB=null;foc=null;selSet.clear();sync();renderEdges();renderIns();syncTb();setHint()}
          else{selEdge=selEdge===idx?null:idx;foc=null;selSet.clear();sync();renderEdges();renderSolInfo()}
        };
        addEventListener('pointerup',up);
      };
      g.appendChild(h);
      svg.appendChild(g);
      [['m1',r.p1],['m2',r.p2],['lb',r.mid]].forEach(([k,p])=>{if(!eg[k])return;
        const t=document.createElementNS(svgNS,'text');t.setAttribute('class','uml-mult'+(k==='lb'?' lb':''));
        t.setAttribute('x',p[0]);t.setAttribute('y',p[1]);
        if(p[2]&&p[2]!=='start')t.setAttribute('text-anchor',p[2]);
        t.textContent=eg[k];svg.appendChild(t)});
    });
  }
  function draw(){
    world.querySelectorAll('.uml-node').forEach(n=>n.remove());
    d.nodes.forEach(n=>{
      const nd=document.createElement('div');
      nd.dataset.id=n.id;
      syncNodeDom(nd,n);
      nd.onpointerdown=ev=>{
        if(ev.target.closest('input,select,button')||editingId===n.id){ev.stopPropagation();return}
        ev.stopPropagation();
        if(edit&&editingId!==null&&editingId!==n.id)stopEdit();
        const multi=edit&&(ev.ctrlKey||ev.metaKey||ev.shiftKey);
        const moveGroup=(edit&&!multi&&selSet.has(n.id)&&selSet.size>1)
          ?[...selSet].map(id=>({node:d.nodes.find(x=>x.id===id),el:world.querySelector(`.uml-node[data-id="${id}"]`)})).filter(x=>x.node&&x.el)
          :[{node:n,el:nd}];
        const starts=moveGroup.map(it=>({node:it.node,el:it.el,ox:it.node.x,oy:it.node.y}));
        let moved=false;const px=ev.clientX,py=ev.clientY;
        const mv=m=>{
          const dist=Math.hypot(m.clientX-px,m.clientY-py);
          if(!moved&&dist<6)return;
          const dx=(m.clientX-px)/view.s,dy=(m.clientY-py)/view.s;
          if(!moved){moved=true;if(edit&&!multi&&!selSet.has(n.id)){selSet=new Set([n.id]);foc=n.id;sync();syncTb()}}
          starts.forEach(s=>{s.node.x=Math.round(s.ox+dx);s.node.y=Math.round(s.oy+dy);s.el.style.left=s.node.x+'px';s.el.style.top=s.node.y+'px'});
          renderEdges()};
        const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);
          if(moved){persist();if(!edit)placeSolInfo();return}
          if(!edit){
            selEdge=null;foc=foc===n.id?null:n.id;selSet=foc?new Set([foc]):new Set();
            sync();renderEdges();renderSolInfo();return;
          }
          if(multi){
            selEdge=null;selA=selB=null;
            if(selSet.has(n.id))selSet.delete(n.id);else selSet.add(n.id);
            foc=selSet.has(n.id)?n.id:(selSet.size?[...selSet][selSet.size-1]:null);
            sync();renderEdges();renderIns();syncTb();setHint();return;
          }
          selEdge=null;foc=n.id;selSet=new Set([n.id]);
          if(!selA)selA=n.id;else if(selA===n.id)selA=null;else if(!selB)selB=n.id;else{selA=n.id;selB=null}
          sync();renderEdges();renderIns();syncTb();setHint()};
        addEventListener('pointermove',mv);addEventListener('pointerup',up)};
      world.appendChild(nd);
    });
    renderEdges();
  }
  /* kéo nền = di chuyển khung nhìn (hoặc Shift/Chọn nhiều = khoanh vùng chọn nhiều thẻ) */
  cv.onpointerdown=ev=>{
    if(ev.target.closest('.uml-zoom,.uml-node,.uml-float'))return;
    if(editingId!==null)stopEdit();
    if(edit&&(ev.shiftKey||boxMode)){
      const r=cv.getBoundingClientRect();
      const sx=ev.clientX-r.left,sy=ev.clientY-r.top;
      const mq=document.createElement('div');mq.className='uml-marquee';cv.appendChild(mq);
      let x0=sx,y0=sy,x1=sx,y1=sy;
      const paint=()=>{const lx=Math.min(x0,x1),ty=Math.min(y0,y1),w=Math.abs(x1-x0),h=Math.abs(y1-y0);
        mq.style.cssText=`left:${lx}px;top:${ty}px;width:${w}px;height:${h}px`};
      paint();
      const mv=m=>{x1=m.clientX-r.left;y1=m.clientY-r.top;paint()};
      const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);mq.remove();
        const wx0=(Math.min(x0,x1)-view.x)/view.s,wy0=(Math.min(y0,y1)-view.y)/view.s;
        const wx1=(Math.max(x0,x1)-view.x)/view.s,wy1=(Math.max(y0,y1)-view.y)/view.s;
        if(Math.abs(x1-x0)<4&&Math.abs(y1-y0)<4){
          selA=selB=selEdge=null;foc=null;selSet.clear();
        }else{
          const next=ev.ctrlKey||ev.metaKey?new Set(selSet):new Set();
          d.nodes.forEach(n=>{const b=umlBox(n);if(n.x+b.w>=wx0&&n.x<=wx1&&n.y+b.h>=wy0&&n.y<=wy1)next.add(n.id)});
          selSet=next;selA=selB=selEdge=null;foc=selSet.size?[...selSet][selSet.size-1]:null;
        }
        boxMode=false;sync();renderEdges();renderIns();syncTb();setHint()};
      addEventListener('pointermove',mv);addEventListener('pointerup',up);
      return;
    }
    let moved=false,lx=ev.clientX,ly=ev.clientY;
    const mv=m=>{const dx=m.clientX-lx,dy=m.clientY-ly;if(Math.abs(dx)+Math.abs(dy)>2)moved=true;lx=m.clientX;ly=m.clientY;view.x+=dx;view.y+=dy;apply()};
    const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);
      if(!moved&&edit){selA=selB=selEdge=null;foc=null;selSet.clear();sync();renderEdges();renderIns();syncTb();setHint()}
      else if(!moved&&!edit){selEdge=null;foc=null;selSet.clear();sync();renderEdges();renderSolInfo()}};
    addEventListener('pointermove',mv);addEventListener('pointerup',up)};
  cv.addEventListener('wheel',ev=>{if(!ev.ctrlKey&&!ev.metaKey)return;ev.preventDefault();
    const r=cv.getBoundingClientRect();zoomAt(ev.deltaY<0?1.1:1/1.1,ev.clientX-r.left,ev.clientY-r.top)},{passive:false});
  el.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const z=b.dataset.z;z==='0'?fit():zoomAt(z==='+'?1.2:1/1.2)});
  if(edit){
    const api={
      el,syncTb,
      hasSel:()=>selSet.size>0||foc!==null,
      hasEdgeSel:()=>selEdge!==null,
      dup:dupSel,
      selectAll:()=>{if(editingId!==null)stopEdit();selSet=new Set(d.nodes.map(n=>n.id));selA=selB=selEdge=null;foc=d.nodes[0]?.id??null;sync();renderEdges();renderIns();syncTb()},
      cancel:()=>{if(editingId!==null){stopEdit();return}boxMode=false;selA=selB=selEdge=null;foc=null;selSet.clear();sync();renderEdges();renderIns();syncTb();setHint()},
      delSelected:()=>{
        if(selEdge!==null&&d.edges[selEdge]){d.edges.splice(selEdge,1);selEdge=null;persist();renderEdges();renderIns();syncTb();return}
        const ids=new Set(selSet);if(!ids.size&&foc)ids.add(foc);
        if(!ids.size)return;
        d.nodes=d.nodes.filter(x=>!ids.has(x.id));
        d.edges=d.edges.filter(x=>!ids.has(x.from)&&!ids.has(x.to));
        selSet.clear();selA=selB=foc=null;persist();draw();renderIns();syncTb();setHint();
      }
    };
    umlBoards.add(api);
    el.addEventListener('pointerdown',()=>{ACTIVE_UML=api},true);
    const onDocDown=ev=>{
      if(!document.body.contains(el)){document.removeEventListener('pointerdown',onDocDown);umlBoards.delete(api);return}
      if(editingId!==null&&!ev.target.closest('.uml-node.editing'))stopEdit();
    };
    document.addEventListener('pointerdown',onDocDown);
    const add=kind=>{
      ACTIVE_UML=api;
      const cw=cv.clientWidth||700,ch=cv.clientHeight||520,k=d.nodes.length%6;
      const n=N(nid++,kind,kind==='cls'?'NewClass':kind==='abs'?'AbstractName':'InterfaceName',
        Math.round((cw/2-view.x)/view.s-70+k*26),Math.round((ch/2-view.y)/view.s-60+k*22),[],[]);
      d.nodes.push(n);persist();draw();
      startEdit(n.id,{part:'name',selectAll:true});
    };
    el.querySelector('[data-act="add"]').onclick=()=>add('cls');
    el.querySelector('[data-act="add-abs"]').onclick=()=>add('abs');
    el.querySelector('[data-act="add-int"]').onclick=()=>add('int');
    el.querySelector('[data-act="box"]').onclick=()=>{boxMode=!boxMode;syncTb();if(boxMode)flash('Kéo trên nền để khoanh chọn nhiều thẻ.')};
    el.querySelector('[data-act="dup"]').onclick=dupSel;
    el.querySelector('[data-act="clr"]').onclick=()=>{if(!d.nodes.length||confirm('Xóa toàn bộ sơ đồ?')){d.nodes=[];d.edges=[];selA=selB=selEdge=null;foc=null;selSet.clear();editingId=null;persist();draw();renderIns();syncTb();setHint()}};
    el.querySelector('[data-act="del-e"]').onclick=()=>{if(selEdge!==null){d.edges.splice(selEdge,1);selEdge=null;persist();renderEdges();renderIns();syncTb();setHint()}};
    el.querySelectorAll('[data-rel]').forEach(b=>b.onclick=()=>{
      const tp=b.dataset.rel;
      if(selEdge!==null&&d.edges[selEdge]){d.edges[selEdge].type=tp;persist();renderEdges();renderIns();syncTb();return}
      if(selA&&selB){
        const ex=d.edges.find(x=>x.from===selA&&x.to===selB);
        if(ex)ex.type=tp;else d.edges.push({from:selA,to:selB,type:tp});
        selEdge=d.edges.findIndex(x=>x.from===selA&&x.to===selB);selA=selB=null;foc=null;selSet.clear();persist();sync();renderEdges();renderIns();syncTb();setHint();return}
      flash('Hãy bấm chọn 2 lớp (nguồn rồi đích) hoặc chọn một đường quan hệ.',true)});
    /* ----- kéo tên lớp từ đề bài thả vào bảng → tạo thẻ ----- */
    const DROP_SKIP=new Set(['abstract','class','interface','enum','extends','implements','public','private','protected','static','final','new','void','return','this','super']);
    const DROP_BUILTIN=new Set(['String','Integer','Double','Float','Long','Boolean','Character','Object','List','ArrayList','LinkedList','Map','HashMap','TreeMap','Set','HashSet','Queue','Deque','Optional','Override','System','Math','Exception','RuntimeException','Thread','Runnable','Callable','Future']);
    const qScope=()=>el.closest('.q');
    const declKind=name=>{
      const q=qScope();if(!q)return null;
      const cw=q.querySelector('.code-wrap');
      const srcs=[cw?cw.textContent:'',[...q.querySelectorAll('.Lf p, .sub-h p')].map(p=>p.textContent).join('\n')];
      const rx=new RegExp('\\b(abstract\\s+class|interface|enum|class)\\s+'+name+'\\b');
      for(const t of srcs){const m=t.match(rx);if(m)return m[1].startsWith('abstract')?'abs':m[1]==='interface'?'int':m[1]==='enum'?'enm':'cls'}
      return null;
    };
    const parseDrop=raw=>{
      const txt=(raw||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
      const kw=/\binterface\b/.test(txt)?'int':/\babstract\b/.test(txt)?'abs':/\benum\b/.test(txt)?'enm':null;
      const words=txt.match(/[\p{L}_][\p{L}\p{N}_]*/gu)||[];
      let names=words.filter(w=>/^[A-Za-z_]\w*$/.test(w)&&!DROP_SKIP.has(w.toLowerCase()));
      const upper=names.filter(w=>/^[A-Z]/.test(w));
      if(upper.length)names=upper;
      else if(names.length===1&&words.length===1)names=[names[0][0].toUpperCase()+names[0].slice(1)];
      else names=[];
      names=[...new Set(names)];
      return{names,kw,total:names.length};
    };
    const freeSpot=(x,y,w,h)=>{
      for(let t=0;t<12;t++){
        const hit=d.nodes.some(o=>{const b=umlBox(o);return x<o.x+b.w+10&&x+w+10>o.x&&y<o.y+b.h+10&&y+h+10>o.y});
        if(!hit)break;x+=26;y+=22;
      }
      return[x,y];
    };
    const dropNames=(raw,cx,cy)=>{
      if(editingId!==null)stopEdit();
      const {names,kw}=parseDrop(raw);
      if(!names.length){flash('Không thấy tên lớp trong phần vừa kéo. Hãy bôi đen đúng tên lớp (vd: Booking).',true);return}
      if(names.length>8){flash('Phần bôi đen có quá nhiều tên ('+names.length+'). Hãy chọn ngắn hơn.',true);return}
      const real=names.filter(nm=>!DROP_BUILTIN.has(nm));
      const usable=real.length?real:names;
      const made=[],dup=[];
      const cols=Math.min(3,usable.length);
      usable.forEach(nm=>{
        const ex=d.nodes.find(n=>n.name===nm);
        if(ex){dup.push(ex.id);return}
        const kind=declKind(nm)||kw||'cls';
        const n=N(nid++,kind,nm,0,0,[],[]);
        const b=umlBox(n),k=made.length,col=k%cols,row=Math.floor(k/cols);
        const [px,py]=freeSpot(Math.round(cx-b.w/2+col*(b.w+34)),Math.round(cy-b.h/2+row*(b.h+30)),b.w,b.h);
        n.x=px;n.y=py;d.nodes.push(n);made.push(n.id);
      });
      selA=selB=selEdge=null;
      const pick=made.length?made:dup;
      selSet=new Set(pick);foc=pick[0]??null;
      persist();draw();renderIns();syncTb();
      const kindName=made.length===1?UK[d.nodes.find(n=>n.id===made[0]).kind]:'';
      if(made.length&&!dup.length)flash(made.length===1?`Đã tạo thẻ <b>${esc(usable[0])}</b> (${kindName}).`:`Đã tạo ${made.length} thẻ.`);
      else if(made.length)flash(`Đã tạo ${made.length} thẻ; ${dup.length} tên đã có sẵn trong bảng.`);
      else flash('Lớp này đã có trong bảng rồi, mình chọn thẻ đó cho bạn.',true);
    };
    const dragHasText=ev=>ev.dataTransfer&&[...ev.dataTransfer.types].includes('text/plain');
    const inEditor=ev=>ev.target.closest&&ev.target.closest('input,textarea,select');
    cv.addEventListener('dragenter',ev=>{if(inEditor(ev)||!dragHasText(ev))return;ev.preventDefault();cv.classList.add('drop-on')});
    cv.addEventListener('dragover',ev=>{if(inEditor(ev)||!dragHasText(ev))return;ev.preventDefault();ev.dataTransfer.dropEffect='copy';cv.classList.add('drop-on')});
    cv.addEventListener('dragleave',ev=>{if(!cv.contains(ev.relatedTarget))cv.classList.remove('drop-on')});
    cv.addEventListener('drop',ev=>{
      cv.classList.remove('drop-on');
      if(inEditor(ev)||!dragHasText(ev))return;
      ev.preventDefault();
      const r=cv.getBoundingClientRect();
      dropNames(ev.dataTransfer.getData('text/plain'),(ev.clientX-r.left-view.x)/view.s,(ev.clientY-r.top-view.y)/view.s);
    });
    /* tên lớp trong phần chữ của đề (thẻ <code> viết hoa) kéo được ngay, không cần bôi đen */
    const qs=qScope();
    if(qs)qs.querySelectorAll('code').forEach(c=>{
      if(c._umlDrag||c.closest('.uml-board,.code-wrap,.sol,.mcg-code'))return;
      const t=c.textContent.trim();
      if(!/^[A-Z][A-Za-z0-9_]*$/.test(t)||DROP_BUILTIN.has(t))return;
      c._umlDrag=true;c.draggable=true;c.classList.add('drag-name');
      c.title='Kéo vào bảng vẽ để tạo thẻ lớp '+t;
      c.addEventListener('dragstart',ev=>{ev.dataTransfer.setData('text/plain',t);ev.dataTransfer.effectAllowed='copy'});
    });
    renderIns();syncTb();setHint();
  }
  draw();
  requestAnimationFrame(()=>{(edit&&!d.nodes.length)?apply():fit()});
}
function renderUmlBoard(el,diag){umlBoard(el,{d:umlClone(diag),edit:false})}
function initUmlBoard(el,Bi,k,onSave){
  const st=Bi[k]=Bi[k]||{};
  if(!st.diag)st.diag={nodes:[],edges:[]};
  umlBoard(el,{d:st.diag,edit:true,st,onSave});
}
/* ---------- Popup hướng dẫn UML (các đường nối + cách đọc/phân tích đề) ---------- */
function umlGuideCode(src){
  return `<pre class="ug-pre">${hl(src).replace(/ kw" data-k="[^"]*"/g,'"')}</pre>`;
}
function umlGuideSvg(type){
  umlDefs();
  const c=UREL[type].c;
  const dash=type==='imp'||type==='dep'?' stroke-dasharray="5 3"':'';
  const mkEnd=type==='inh'||type==='imp'?` marker-end="url(#m-${type})"`:(type==='assoc'||type==='dep'?' marker-end="url(#m-assoc)"':'');
  const mkStart=type==='comp'||type==='aggr'?` marker-start="url(#m-${type})"`:'';
  const x1=6,x2=96;
  return `<svg class="ug-svg" viewBox="0 0 104 20" width="104" height="20" aria-hidden="true"><line x1="${x1}" y1="10" x2="${x2}" y2="10" stroke="${c}" stroke-width="2"${dash}${mkStart}${mkEnd}/></svg>`;
}
function umlGuideHtml(){
  const rels=[
    {
      k:'inh',title:'1. Kế thừa (Inheritance / extends)',
      dir:'Lớp con → Lớp cha (tam giác rỗng hướng về lớp cha)',
      kw:'“là một”, “gồm A và B”, “chia thành…”, “mỗi loại tự tính/cài đặt riêng”',
      effect:'Thể hiện quan hệ <b>“là một” (IS-A)</b>. Lớp con thừa hưởng toàn bộ thuộc tính/phương thức <code>protected</code>, <code>public</code> và ghi đè (<code>@Override</code>) hành vi trừu tượng của lớp cha.',
      when:'Dùng khi các đối tượng có chung bản chất và thuộc tính/hành vi cốt lõi (vd: <code>Guest</code>, <code>Receptionist</code> đều là <code>User</code>; <code>Motorbike</code>, <code>Truck</code> đều là <code>Vehicle</code>). Lưu ý Java chỉ đơn kế thừa lớp.',
      code:`abstract class Room {
  protected String roomNumber;
  protected double basePrice;
  abstract double nightlyRate();
}
class SuiteRoom extends Room {
  private boolean hasLounge;
  @Override double nightlyRate() { return basePrice * 1.5; }
}`
    },
    {
      k:'imp',title:'2. Hiện thực Interface (Realization / implements)',
      dir:'Lớp cài đặt → Interface (nét đứt, tam giác rỗng hướng về interface)',
      kw:'“có khả năng…”, “hỗ trợ…”, “tuân theo hợp đồng…”, “chính sách/quy tắc thay đổi theo cấu hình”',
      effect:'Thể hiện quan hệ <b>“có khả năng / cam kết hợp đồng” (CAN-DO)</b>. Lớp bắt buộc cài đặt mọi phương thức trừu tượng của interface với mức truy cập <code>public</code>.',
      when:'Dùng cho khả năng dùng chung giữa các lớp không cùng cây kế thừa (<code>Downloadable</code>, <code>Trackable</code>, <code>Rechargeable</code>) hoặc tách chiến lược/chính sách thay thế được (<code>PricingPolicy</code>, <code>FeePolicy</code>). Một lớp có thể implements nhiều interface.',
      code:`interface Trackable {
  String currentLocation();
}
class Truck extends Vehicle implements Trackable {
  @Override public String currentLocation() { return "Kho A"; }
}`
    },
    {
      k:'comp',title:'3. Thành phần chặt (Composition)',
      dir:'Tổng thể (đầu ◆ đặc) → Bộ phận',
      kw:'“sở hữu”, “gắn chặt vòng đời”, “phụ thuộc hoàn toàn”, “đóng/xóa/hủy A thì B mất/bị xóa theo”',
      effect:'Quan hệ <b>“chứa &amp; sở hữu trọn vòng đời” (HAS-A chặt)</b>. Bộ phận thuộc riêng về một tổng thể; nếu tổng thể bị xóa/đóng thì mọi bộ phận bên trong cũng bị hủy theo.',
      when:'Dùng khi đề bài nói: “thuộc hoàn toàn”, “gắn chặt vòng đời”, “hủy A thì B bị xóa theo” (vd: <code>Cinema ◆─ Room</code>, <code>Booking ◆─ Ticket</code>, <code>Order ◆─ OrderLine</code>). Đầu tổng thể thường có bội số <code>1</code>.',
      code:`class Booking {
  private final List<Ticket> tickets = new ArrayList<>();
  public void addTicket(String seat, double price) {
    tickets.add(new Ticket(seat, price)); // Ticket sinh ra & mất cùng Booking
  }
}`
    },
    {
      k:'aggr',title:'4. Tập hợp lỏng (Aggregation)',
      dir:'Tổng thể (đầu ◇ rỗng) → Bộ phận',
      kw:'“quản lý / chứa…”, “A đóng/giải thể nhưng B vẫn tồn tại độc lập”, “dùng lại được ở nhiều nơi”',
      effect:'Quan hệ <b>“chứa nhưng tồn tại độc lập” (HAS-A lỏng)</b>. Tổng thể quản lý tập hợp tham chiếu tới bộ phận, nhưng bộ phận được tạo từ bên ngoài và vẫn sống tiếp nếu tổng thể bị hủy.',
      when:'Dùng khi đề bài nói: “nếu A đóng/hủy thì B vẫn tồn tại để dùng ở nơi khác” hoặc chia sẻ dùng chung (vd: <code>Cinema ◇─ Movie</code>, <code>Bundle ◇─ CatalogItem</code>).',
      code:`class Cinema {
  private final List<Movie> movies;
  Cinema(List<Movie> movies) {
    this.movies = movies; // Movie được tạo độc lập ở ngoài, chia sẻ giữa các rạp
  }
}`
    },
    {
      k:'assoc',title:'5. Liên kết (Association)',
      dir:'Lớp giữ tham chiếu → Lớp được tham chiếu',
      kw:'“gắn với…”, “thuộc về…”, “lập/đặt…”, “tối đa 1 / ít nhất 1”, “lưu tham chiếu lâu dài”',
      effect:'Thể hiện <b>kết nối lâu dài</b> thông qua thuộc tính (field) giữa các lớp để gọi phương thức qua lại, kèm <b>bội số (multiplicity)</b> và nhãn vai trò.',
      when:'Dùng khi lớp A lưu đối tượng B làm field (vd: <code>Booking</code> lưu <code>Guest</code>, <code>ParkingTicket</code> lưu <code>Vehicle</code> và <code>ParkingSpot</code>, <code>Order</code> gắn <code>DiscountPolicy</code>).',
      code:`class Booking {
  private Guest guest;          // bội số phía Guest: 1
  private PricingPolicy policy; // bội số phía Policy: 1
  public double totalAmount() { return policy.compute(this); }
}`
    },
    {
      k:'dep',title:'6. Phụ thuộc (Dependency)',
      dir:'Lớp sử dụng ⇢ Lớp được dùng (nét đứt, mũi tên mở)',
      kw:'“nhận vào… để kiểm tra/tính/chạy”, “lấy thông tin từ… để xuất file”, “tạo và trả về…”',
      effect:'Quan hệ <b>“dùng tạm thời” (USE-A)</b>, yếu nhất trong 6 quan hệ. Lớp A không giữ field kiểu B mà chỉ nhận B qua tham số phương thức, biến cục bộ hoặc kiểu trả về.',
      when:'Dùng cho lớp kiểm tra, bộ xuất báo cáo, bộ điều phối/service xử lý dữ liệu từ lớp khác (vd: <code>PromoValidator ⇢ Booking</code>, <code>ReportGenerator ⇢ Cinema</code>, <code>GateController ⇢ ParkingTicket</code>).',
      code:`class PromoValidator {
  public double validateDiscount(Booking b) { // chỉ nhận làm tham số, không lưu field
    return b.totalAmount() * 0.1;
  }
}`
    }
  ];
  return `
<div class="dlg-hd">
  <h1 id="uml-guide-title">Cẩm nang vẽ sơ đồ lớp UML</h1>
  <button type="button" class="ic dlg-x" aria-label="Đóng hướng dẫn" title="Đóng (Esc)">${I.x}</button>
</div>
<div class="dlg-body">
  <section class="ug-sec">
    <h2>I. Chi tiết 6 loại đường nối &amp; code Java minh họa</h2>
    <div class="ug-list">
      ${rels.map(r=>`<article class="ug-card">
        <div class="ug-card-hd">
          <h3>${r.title}</h3>
          <div class="ug-vis">${umlGuideSvg(r.k)}<span>${r.dir}</span></div>
        </div>
        <p><b>Keyword trong đề:</b> <span class="si-kw-txt">${r.kw}</span></p>
        <p><b>Tác dụng:</b> ${r.effect}</p>
        <p><b>Cách dùng:</b> ${r.when}</p>
        ${umlGuideCode(r.code)}
      </article>`).join('')}
    </div>
  </section>

  <section class="ug-sec">
    <h2>II. Quy ước bội số &amp; ký hiệu trong thẻ lớp</h2>
    <div class="ug-cols">
      <table>
        <tr><th>Bội số</th><th>Ý nghĩa</th><th>Cách đọc nhanh</th></tr>
        <tr><td><code>1</code></td><td>Đúng 1</td><td>Bắt buộc có duy nhất 1</td></tr>
        <tr><td><code>0..1</code></td><td>0 hoặc 1</td><td>Tối đa 1 (có thể null)</td></tr>
        <tr><td><code>*</code> / <code>0..*</code></td><td>0 hoặc nhiều</td><td>Có thể rỗng hoặc nhiều</td></tr>
        <tr><td><code>1..*</code></td><td>1 hoặc nhiều</td><td>Ít nhất 1 phần tử</td></tr>
      </table>
      <table>
        <tr><th>Ký hiệu</th><th>Ý nghĩa trong Java</th></tr>
        <tr><td><code>+</code> / <code>-</code> / <code>#</code> / <code>~</code></td><td><code>public</code> / <code>private</code> / <code>protected</code> / package</td></tr>
        <tr><td>Chữ <i>nghiêng</i> / <code>{abstract}</code></td><td>Lớp hoặc phương thức <code>abstract</code></td></tr>
        <tr><td>Gạch <u>chân</u> / <code>{static}</code></td><td>Thuộc tính hoặc phương thức <code>static</code></td></tr>
        <tr><td><code>«interface»</code></td><td>Thẻ interface (hợp đồng hành vi)</td></tr>
      </table>
    </div>
    <p class="ug-note"><b>Mẹo đọc bội số đúng chiều:</b> Bội số luôn đặt ở <b>đầu đối diện</b>. Ví dụ <code>Booking (*) ─── (1) Guest</code> đọc là: 1 <code>Booking</code> thuộc đúng <code>1</code> <code>Guest</code>; 1 <code>Guest</code> có thể đặt <code>*</code> <code>Booking</code>.</p>
  </section>

  <section class="ug-sec">
    <h2>III. Quy trình 5 bước đọc, phân tích &amp; làm 1 đề vẽ sơ đồ</h2>
    <ol class="ug-steps">
      <li><b>Bước 1 · Gạch chân danh từ để tìm Lớp:</b> Liệt kê các thực thể có định danh/trạng thái riêng (<code>User</code>, <code>Room</code>, <code>Booking</code>) và các bộ xử lý/chính sách (<code>PromoValidator</code>, <code>PricingPolicy</code>). Các danh từ chỉ dữ liệu đơn lẻ (<code>tên</code>, <code>mã</code>, <code>giá</code>, <code>ngày</code>) đưa vào ngăn thuộc tính.</li>
      <li><b>Bước 2 · Phân loại <code>class</code>, <code>abstract class</code>, <code>interface</code>:</b>
        <ul>
          <li>Gặp cụm từ <i>“gồm nhiều loại… mỗi loại có cách tính/hành xử riêng”</i> → gom điểm chung vào lớp cha <code>abstract</code> (<code>extends</code>).</li>
          <li>Gặp cụm từ <i>“một số loại có khả năng…”</i> hoặc <i>“chính sách/quy tắc tùy cấu hình”</i> → tách thành <code>interface</code> (<code>implements</code> / Strategy).</li>
        </ul>
      </li>
      <li><b>Bước 3 · Xác định đúng đường nối từ từ khóa trong đề:</b>
        <ul>
          <li><i>“là một / kế thừa”</i> → <b>extends</b> (<code>▷</code>) &nbsp;|&nbsp; <i>“hỗ trợ / cài đặt”</i> → <b>implements</b> (<code>⇢▷</code>)</li>
          <li><i>“đóng/hủy A thì B mất theo”</i> → <b>composition</b> (<code>◆</code>) &nbsp;|&nbsp; <i>“A chứa B nhưng B sống độc lập”</i> → <b>aggregation</b> (<code>◇</code>)</li>
          <li><i>“mỗi A gắn với / thuộc về B”</i> → <b>association</b> (<code>→</code>) &nbsp;|&nbsp; <i>“nhận A vào để kiểm tra / xuất báo cáo”</i> → <b>dependency</b> (<code>⇢</code>)</li>
          <li><b>Bẫy nhiều–nhiều:</b> Nếu A và B có quan hệ <code>* ↔ *</code> kèm dữ liệu riêng của mỗi lượt (ngày mượn, số lượng, điểm) → tách thành <b>lớp trung gian</b> (vd: <code>OrderLine</code>, <code>Registration</code>, <code>ParkingTicket</code>).</li>
        </ul>
      </li>
      <li><b>Bước 4 · Điền thuộc tính, phương thức &amp; bội số:</b> Chọn field và method cốt lõi mà đề nhắc tới; đặt đủ dấu <code>-</code>/<code>+</code>, kiểu trả về và bội số ở cả hai đầu quan hệ.</li>
      <li><b>Bước 5 · Rà soát kiểm tra chéo với đề bài:</b> Đọc lại từng câu của đề, kiểm tra mọi ràng buộc (“tối đa 1”, “ít nhất 1”, “hủy theo”, “tính mở rộng OCP khi thêm loại mới”) đã thể hiện đủ trên sơ đồ chưa.</li>
    </ol>
    <div class="ug-example">
      <b>Ví dụ áp dụng nhanh (Đề Rạp chiếu phim):</b><br>
      • <i>“Cinema quản lý Room; rạp đóng thì Room không còn”</i> → <code>Cinema ◆── Room</code> (Composition, <code>1</code> – <code>1..*</code>).<br>
      • <i>“Cinema quản lý Movie; rạp đóng nhưng Movie vẫn còn”</i> → <code>Cinema ◇── Movie</code> (Aggregation, <code>0..*</code> – <code>0..*</code>).<br>
      • <i>“PromoValidator nhận vào Booking để kiểm tra rồi trả tiền giảm”</i> → <code>PromoValidator ⇢ Booking</code> (Dependency).
    </div>
  </section>
</div>`;
}
function openUmlGuide(){
  let dlg=document.getElementById('uml-guide');
  if(!dlg){
    dlg=document.createElement('dialog');dlg.id='uml-guide';dlg.className='uml-dlg';
    dlg.setAttribute('closedby','any');dlg.setAttribute('aria-labelledby','uml-guide-title');
    document.body.appendChild(dlg);
  }
  dlg.innerHTML=umlGuideHtml();
  dlg.querySelector('.dlg-x').onclick=()=>dlg.close();
  if(!dlg._bound){
    dlg._bound=true;
    if(!('closedBy' in HTMLDialogElement.prototype)){
      let out=false;
      const outside=e=>{const r=dlg.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
      dlg.addEventListener('pointerdown',e=>{out=outside(e)});
      dlg.addEventListener('pointerup',e=>{if(out&&outside(e))dlg.close()});
    }
  }
  dlg.showModal();
  const body=dlg.querySelector('.dlg-body');if(body)body.scrollTop=0;
}
