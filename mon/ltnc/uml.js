/* =====================================================================
   UML ENGINE · biểu đồ lớp có ngăn thuộc tính / phương thức
   Node : {id,kind:'cls'|'abs'|'int'|'enm',name,x,y,fields:[],methods:[],alt?:[]}
   Edge : {from,to,type:'inh'|'imp'|'comp'|'aggr'|'assoc'|'dep',m1?,m2?,lb?}
   inh/imp : from = lớp con / lớp cài đặt,  to = lớp cha / interface
   comp/aggr: from = tổng thể (whole),       to = bộ phận (part)
   assoc/dep: from → to
   ===================================================================== */
const N=(id,kind,name,x,y,fields=[],methods=[],alt)=>({id,kind,name,x,y,fields,methods,alt});
const E=(from,to,type,m1,m2,lb)=>({from,to,type,m1,m2,lb});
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
  n.kind=n.kind||'cls';n.fields=n.fields||[];n.methods=n.methods||[];return n;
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
function umlRoutes(d){
  const B={};d.nodes.forEach(n=>{const b=umlBox(n);B[n.id]={n,b,x:n.x,y:n.y,w:b.w,h:b.h,cx:n.x+b.w/2,cy:n.y+b.h/2}});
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
  Object.values(slots).forEach(list=>{
    const horiz=/[tb]$/.test(Object.keys(slots).find(k=>slots[k]===list));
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
        p1:[x1+6,sA==='b'?sy+14:sy-6],p2:[x2+6,sC==='t'?ey-6:ey+14],mid:[(x1+x2)/2+4,my-4]};
    }
    const y1=A.y+A.h*frac[i+'A'],y2=C.y+C.h*frac[i+'C'];
    const sx=sA==='r'?A.x+A.w:A.x,ex=sC==='l'?C.x:C.x+C.w;
    let mx=(sx+ex)/2;
    for(const f of [.5,.3,.7,.15,.85]){const t=sx+(ex-sx)*f;
      if(!hit(sx,y1,t,y1,skip)&&!hit(t,y1,t,y2,skip)&&!hit(t,y2,ex,y2,skip)){mx=t;break}}
    return {d:`M${sx},${y1} L${mx},${y1} L${mx},${y2} L${ex},${y2}`,
      p1:[sA==='r'?sx+5:sx-30,y1-6],p2:[sC==='l'?ex-30:ex+5,y2-6],mid:[mx+4,(y1+y2)/2-4]};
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
/* ---------- chấm điểm ---------- */
function umlId(s,isM){
  s=s.replace(/\{[^}]*\}/g,' ').trim().replace(/^[+\-#~]\s*/,'').replace(/\b(static|abstract|final)\b/g,' ').trim();
  if(isM){const m=s.match(/([A-Za-z_]\w*)\s*\(/);return(m?m[1]:s.split(/\W+/)[0]||'').toLowerCase()}
  if(s.includes(':'))return s.split(':')[0].trim().toLowerCase();
  const t=s.split(/\s+/);return(t[t.length-1]||'').replace(/\W/g,'').toLowerCase();
}
function gradeUml(diag,sol){
  const nm=s=>s.toLowerCase().replace(/\s+/g,'');
  const uN=diag.nodes.map(umlNorm),sN=sol.nodes.map(umlNorm);
  const find=sn=>uN.find(u=>[sn.name,...(sn.alt||[])].map(nm).includes(nm(u.name)));
  const rep=[];let cPts=0,mHit=0,mTot=0;
  const map={};
  sN.forEach(sn=>{
    const u=find(sn);
    if(!u){rep.push(`✗ Thiếu lớp <b>${esc(sn.name)}</b>`);
      mTot+=sn.fields.length+sn.methods.length;return}
    map[sn.id]=u;
    if(u.kind===sn.kind)cPts+=1;else{cPts+=.6;rep.push(`△ <b>${esc(sn.name)}</b> nên là <i>${UK[sn.kind]}</i>`)}
    const miss=[];
    [['fields',false],['methods',true]].forEach(([k,isM])=>{
      const have=new Set(u[k].map(x=>umlId(x,isM)));
      sn[k].forEach(x=>{mTot++;const id=umlId(x,isM);if(have.has(id))mHit++;else miss.push(id)})});
    if(miss.length)rep.push(`△ <b>${esc(sn.name)}</b> còn thiếu: ${miss.map(esc).join(', ')}`);
  });
  let ePts=0;const fam=t=>(t==='comp'||t==='aggr'||t==='assoc')?'rel':t;
  const dirT=t=>t==='inh'||t==='imp';
  sol.edges.forEach(se=>{
    const a=map[se.from],b=map[se.to];
    const sa=sN.find(x=>x.id===se.from).name,sb=sN.find(x=>x.id===se.to).name;
    const lab=`${esc(sa)} ${UREL[se.type].sym} ${esc(sb)} (${UREL[se.type].n})`;
    if(!a||!b){rep.push(`✗ Thiếu quan hệ ${lab}`);return}
    let best=0;
    diag.edges.forEach(ue=>{
      const same=ue.from===a.id&&ue.to===b.id,rev=ue.from===b.id&&ue.to===a.id;
      if(!same&&!(rev&&!dirT(se.type)&&!dirT(ue.type)))return;
      if(ue.type===se.type)best=Math.max(best,same||!dirT(se.type)?1:.5);
      else if(fam(ue.type)===fam(se.type)&&fam(se.type)==='rel')best=Math.max(best,.6);
      else best=Math.max(best,.3);
    });
    ePts+=best;
    if(best===0)rep.push(`✗ Thiếu quan hệ ${lab}`);else if(best<1)rep.push(`△ Quan hệ ${lab} chưa đúng loại/chiều`);
  });
  const parts=[[sN.length,cPts/Math.max(1,sN.length),.3],[sol.edges.length,ePts/Math.max(1,sol.edges.length),.3],[mTot,mHit/Math.max(1,mTot),.4]];
  let w=0,s=0;parts.forEach(([n,r,wt])=>{if(n){w+=wt;s+=wt*r}});
  const pct=w?Math.round(s/w*100):100;
  if(!rep.length)rep.push('✓ Đủ lớp, đủ thành viên, đủ quan hệ so với đáp án.');
  return {pct,rep};
}
/* ---------- bảng vẽ ---------- */
const ucls=s=>/\bstatic\b/.test(s)?' st':'';
function umlLine(s,isM){
  const t=s.replace(/\{[^}]*\}/g,'').replace(/\s+$/,'');
  const ab=isM&&/\babstract\b|\{abstract\}/.test(s),st=/\bstatic\b|\{static\}/.test(s);
  const v=t.match(/^\s*([+\-#~])\s?/);
  return `<div class="ul${ab?' ab':''}${st?' st':''}">${v?`<i class="v${v[1]==='+'?' pu':v[1]==='-'?' pr':''}">${v[1]}</i>`+esc(t.slice(v[0].length)):esc(t)}</div>`;
}
function umlNodeHtml(n,edit){
  const b=umlBox(n);
  return `${edit?'<button class="nx" title="Xóa lớp">×</button>':''}<div class="un-h${n.kind==='abs'?' ab':''}" style="height:${b.hh}px">${n.kind!=='cls'?`<span class="un-st">${UTAG[n.kind]}</span>`:''}<span class="un-nm">${esc(n.name)}</span></div><div class="un-f" style="height:${b.fh}px">${n.fields.map(s=>umlLine(s,false)).join('')}</div><div class="un-m" style="height:${b.mh}px">${n.methods.map(s=>umlLine(s,true)).join('')}</div>`;
}
function umlBoard(el,o){
  umlDefs();
  const d=o.d,edit=o.edit,svgNS='http://www.w3.org/2000/svg';
  d.nodes.forEach(umlNorm);
  let selA=null,selB=null,selEdge=null,foc=null,lastTa=null,nid=d.nodes.reduce((m,n)=>Math.max(m,n.id),0)+1;
  const view={x:20,y:20,s:1};
  const relBtns=Object.keys(UREL).map(k=>`<button data-rel="${k}" title="${UREL[k].tip}"><span class="rs" style="color:${UREL[k].c}">${UREL[k].sym}</span> ${UREL[k].n}</button>`).join('');
  el.classList.toggle('ro',!edit);
  el.innerHTML=(edit?`<div class="uml-tb"><button data-act="add">+ class</button><button data-act="add-abs">+ abstract</button><button data-act="add-int">+ interface</button><span class="sep"></span>${relBtns}<span class="sep"></span><button data-act="del-e" title="Xóa quan hệ đang chọn">Xóa quan hệ</button><button data-act="clr">Xóa hết</button>${o.sol?`<button data-act="grade" class="go">Chấm điểm</button><span class="uml-score">${o.st.score!==undefined?'Điểm: '+o.st.score+'%':''}</span>`:''}</div>
<div class="uml-hint"></div><div class="uml-ins"></div>${o.st&&o.st.rep?`<div class="uml-rep">${o.st.rep.map(r=>`<div>${r}</div>`).join('')}</div>`:''}`:'')+
  `<div class="uml-canvas"><div class="uml-world"><svg class="uml-lines" xmlns="${svgNS}"></svg></div><div class="uml-zoom"><button data-z="-" title="Thu nhỏ">−</button><button data-z="0" title="Vừa khung">⤢</button><button data-z="+" title="Phóng to">+</button></div></div>`;
  const cv=el.querySelector('.uml-canvas'),world=el.querySelector('.uml-world'),svg=el.querySelector('.uml-lines');
  const hint=el.querySelector('.uml-hint'),ins=el.querySelector('.uml-ins');
  const nameOf=id=>{const n=d.nodes.find(x=>x.id===id);return n?n.name:'?'};
  const persist=()=>{if(edit)save()};
  const apply=()=>{world.style.transform=`translate(${view.x}px,${view.y}px) scale(${view.s})`};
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
  /* ----- hint + inspector ----- */
  const setHint=()=>{if(!hint)return;
    hint.innerHTML=selEdge!==null?'Đang chọn một quan hệ: chỉnh loại, bội số, nhãn ở khung bên dưới.':
      selA&&selB?`Nguồn <b>${esc(nameOf(selA))}</b> → đích <b>${esc(nameOf(selB))}</b>. Bấm một loại quan hệ ở thanh trên.`:
      selA?`Đã chọn nguồn <b>${esc(nameOf(selA))}</b>. Bấm lớp thứ hai làm đích.`:
      'Bấm một lớp để điền tên, thuộc tính, phương thức. Bấm hai lớp (nguồn rồi đích) rồi chọn loại quan hệ. Kéo nền để di chuyển, Ctrl + cuộn để thu phóng.'};
  const renderIns=()=>{
    if(!ins)return;
    if(selEdge!==null&&d.edges[selEdge]){
      const e=d.edges[selEdge];
      ins.innerHTML=`<div class="ins-row"><b>${esc(nameOf(e.from))} ${UREL[e.type].sym} ${esc(nameOf(e.to))}</b>
<label>Loại<select data-e="type">${Object.keys(UREL).map(k=>`<option value="${k}" ${k===e.type?'selected':''}>${UREL[k].n}</option>`).join('')}</select></label>
<label>Bội số đầu (${esc(nameOf(e.from))})<input data-e="m1" list="uml-mult" size="5" value="${esc(e.m1||'')}"></label>
<label>Bội số cuối (${esc(nameOf(e.to))})<input data-e="m2" list="uml-mult" size="5" value="${esc(e.m2||'')}"></label>
<label>Nhãn<input data-e="lb" size="14" value="${esc(e.lb||'')}" placeholder="vd: phụ trách"></label>
<button data-swap>⇄ Đảo chiều</button><button data-deledge class="danger">Xóa quan hệ</button></div>`;
      ins.querySelectorAll('[data-e]').forEach(i=>i.oninput=i.onchange=()=>{e[i.dataset.e]=i.value;persist();draw(true)});
      ins.querySelector('[data-swap]').onclick=()=>{[e.from,e.to]=[e.to,e.from];[e.m1,e.m2]=[e.m2,e.m1];persist();draw();renderIns()};
      ins.querySelector('[data-deledge]').onclick=()=>{d.edges.splice(selEdge,1);selEdge=null;persist();draw();renderIns();setHint()};
      return;
    }
    const n=d.nodes.find(x=>x.id===foc);
    if(!n){ins.innerHTML='<div class="ins-empty">Chưa chọn lớp nào. Bấm vào một lớp hoặc thêm lớp mới ở thanh trên.</div>';return}
    ins.innerHTML=`<div class="ins-row"><label>Tên lớp<input data-f="name" value="${esc(n.name)}" size="20"></label>
<label>Loại<select data-f="kind">${Object.keys(UK).map(k=>`<option value="${k}" ${k===n.kind?'selected':''}>${UK[k]}</option>`).join('')}</select></label>
<button data-delnode class="danger">Xóa lớp</button></div>
<div class="ins-cols"><label>Thuộc tính (mỗi dòng một trường)<textarea data-f="fields" rows="${Math.max(3,n.fields.length+1)}" spellcheck="false" placeholder="- id: String&#10;# balance: double&#10;- limit: int">${esc(n.fields.join('\n'))}</textarea></label>
<label>Phương thức (mỗi dòng một hàm)<textarea data-f="methods" rows="${Math.max(3,n.methods.length+1)}" spellcheck="false" placeholder="+ withdraw(amount: double): void&#10;+ type(): String {abstract}&#10;+ rules(): String {static}">${esc(n.methods.join('\n'))}</textarea></label></div>
<div class="ins-chips"><span>Chèn nhanh:</span>${['+ ','- ','# ','~ ','{abstract}','{static}'].map(t=>`<button data-ins="${t}">${t.trim()||t}</button>`).join('')}<span class="mut">+ public · - private · # protected · ~ package · {abstract} in nghiêng · {static} gạch chân</span></div>`;
    const set=(f,v)=>{if(f==='name')n.name=v.trim()||'Class';else if(f==='kind')n.kind=v;else n[f]=v.split('\n').map(s=>s.replace(/\s+$/,'')).filter(s=>s.trim()!=='');persist();draw(true);setHint()};
    ins.querySelectorAll('[data-f]').forEach(i=>{i.oninput=()=>set(i.dataset.f,i.value);if(i.tagName==='TEXTAREA')i.onfocus=()=>{lastTa=i}});
    ins.querySelector('[data-f="kind"]').onchange=ev=>{set('kind',ev.target.value)};
    ins.querySelector('[data-delnode]').onclick=()=>delNode(n.id);
    ins.querySelectorAll('[data-ins]').forEach(b=>{b.onmousedown=ev=>ev.preventDefault();b.onclick=()=>{
      const ta=lastTa&&ins.contains(lastTa)?lastTa:ins.querySelector('[data-f="fields"]');ta.focus();
      ta.setRangeText(b.dataset.ins,ta.selectionStart,ta.selectionEnd,'end');ta.dispatchEvent(new Event('input'))}});
  };
  const delNode=id=>{d.nodes=d.nodes.filter(x=>x.id!==id);d.edges=d.edges.filter(x=>x.from!==id&&x.to!==id);
    if(selA===id)selA=null;if(selB===id)selB=null;if(foc===id)foc=null;persist();draw();renderIns();setHint()};
  /* ----- vẽ ----- */
  const sync=()=>{world.querySelectorAll('.uml-node').forEach(nd=>{const id=+nd.dataset.id;
      nd.classList.toggle('sel',foc===id);nd.classList.toggle('src',selA===id);nd.classList.toggle('dst',selB===id)})};
  function draw(keep){
    world.querySelectorAll('.uml-node').forEach(n=>n.remove());
    svg.innerHTML='';
    const routes=umlRoutes(d);
    d.edges.forEach((eg,idx)=>{
      const r=routes[idx];if(!r)return;const rel=UREL[eg.type];
      const ln=document.createElementNS(svgNS,'path');
      ln.setAttribute('class','vis'+(selEdge===idx?' sel':''));ln.setAttribute('d',r.d);ln.setAttribute('fill','none');
      ln.setAttribute('stroke',rel.c);ln.setAttribute('stroke-width','1.8');
      if(eg.type==='imp'||eg.type==='dep')ln.setAttribute('stroke-dasharray','6 4');
      if(eg.type==='inh'||eg.type==='imp')ln.setAttribute('marker-end','url(#m-'+(eg.type==='inh'?'inh':'imp')+')');
      if(eg.type==='assoc'||eg.type==='dep')ln.setAttribute('marker-end','url(#m-assoc)');
      if(eg.type==='comp')ln.setAttribute('marker-start','url(#m-comp)');
      if(eg.type==='aggr')ln.setAttribute('marker-start','url(#m-aggr)');
      svg.appendChild(ln);
      if(edit){const h=document.createElementNS(svgNS,'path');h.setAttribute('class','hit');h.setAttribute('d',r.d);h.setAttribute('fill','none');
        h.setAttribute('stroke','transparent');h.setAttribute('stroke-width','16');
        h.onclick=ev=>{ev.stopPropagation();selEdge=selEdge===idx?null:idx;selA=selB=null;foc=null;draw(true);renderIns();setHint()};svg.appendChild(h)}
      [['m1',r.p1],['m2',r.p2],['lb',r.mid]].forEach(([k,p])=>{if(!eg[k])return;
        const t=document.createElementNS(svgNS,'text');t.setAttribute('class','uml-mult'+(k==='lb'?' lb':''));t.setAttribute('x',p[0]);t.setAttribute('y',p[1]);t.textContent=eg[k];svg.appendChild(t)});
    });
    d.nodes.forEach(n=>{
      const b=umlBox(n),nd=document.createElement('div');
      nd.className='uml-node '+n.kind;nd.dataset.id=n.id;
      nd.style.cssText=`left:${n.x}px;top:${n.y}px;width:${b.w}px;height:${b.h}px`;
      nd.innerHTML=umlNodeHtml(n,edit);
      nd.onpointerdown=ev=>{
        if(ev.target.classList.contains('nx'))return;ev.stopPropagation();
        let moved=false;const px=ev.clientX,py=ev.clientY,ox=n.x,oy=n.y;
        const mv=m=>{const dx=(m.clientX-px)/view.s,dy=(m.clientY-py)/view.s;
          if(!moved&&Math.abs(dx)+Math.abs(dy)<3/view.s)return;moved=true;
          n.x=Math.round(ox+dx);n.y=Math.round(oy+dy);nd.style.left=n.x+'px';nd.style.top=n.y+'px';redrawEdges()};
        const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);
          if(moved){persist();return}
          if(!edit)return;
          selEdge=null;foc=n.id;
          if(!selA)selA=n.id;else if(selA===n.id)selA=null;else if(!selB)selB=n.id;else{selA=n.id;selB=null}
          sync();draw(true);renderIns();setHint()};
        addEventListener('pointermove',mv);addEventListener('pointerup',up)};
      if(edit){
        nd.ondblclick=ev=>{ev.stopPropagation();const i=ins.querySelector('[data-f="name"]');if(i){i.focus();i.select()}};
        nd.querySelector('.nx').onclick=ev=>{ev.stopPropagation();delNode(n.id)};
        if(foc===n.id)nd.classList.add('sel');if(selA===n.id)nd.classList.add('src');if(selB===n.id)nd.classList.add('dst');
      }
      world.appendChild(nd);
    });
  }
  /* kéo thẻ: chỉ vẽ lại đường nối, không dựng lại thẻ */
  function redrawEdges(){
    const routes=umlRoutes(d);let k=0;
    svg.querySelectorAll('path.vis,path.hit,text').forEach(x=>x.remove());
    d.edges.forEach((eg,idx)=>{const r=routes[idx];if(!r)return;const rel=UREL[eg.type];
      const ln=document.createElementNS(svgNS,'path');ln.setAttribute('class','vis'+(selEdge===idx?' sel':''));ln.setAttribute('d',r.d);ln.setAttribute('fill','none');
      ln.setAttribute('stroke',rel.c);ln.setAttribute('stroke-width','1.8');
      if(eg.type==='imp'||eg.type==='dep')ln.setAttribute('stroke-dasharray','6 4');
      if(eg.type==='inh'||eg.type==='imp')ln.setAttribute('marker-end','url(#m-'+(eg.type==='inh'?'inh':'imp')+')');
      if(eg.type==='assoc'||eg.type==='dep')ln.setAttribute('marker-end','url(#m-assoc)');
      if(eg.type==='comp')ln.setAttribute('marker-start','url(#m-comp)');
      if(eg.type==='aggr')ln.setAttribute('marker-start','url(#m-aggr)');
      svg.appendChild(ln);
      [['m1',r.p1],['m2',r.p2],['lb',r.mid]].forEach(([kk,p])=>{if(!eg[kk])return;
        const t=document.createElementNS(svgNS,'text');t.setAttribute('class','uml-mult'+(kk==='lb'?' lb':''));t.setAttribute('x',p[0]);t.setAttribute('y',p[1]);t.textContent=eg[kk];svg.appendChild(t)})});
  }
  /* kéo nền = di chuyển khung nhìn */
  cv.onpointerdown=ev=>{
    if(ev.target.closest('.uml-zoom')||ev.target.closest('.uml-node'))return;
    let moved=false,lx=ev.clientX,ly=ev.clientY;
    const mv=m=>{const dx=m.clientX-lx,dy=m.clientY-ly;if(Math.abs(dx)+Math.abs(dy)>2)moved=true;lx=m.clientX;ly=m.clientY;view.x+=dx;view.y+=dy;apply()};
    const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);
      if(!moved&&edit){selA=selB=selEdge=null;foc=null;draw(true);renderIns();setHint()}};
    addEventListener('pointermove',mv);addEventListener('pointerup',up)};
  cv.addEventListener('wheel',ev=>{if(!ev.ctrlKey&&!ev.metaKey)return;ev.preventDefault();
    const r=cv.getBoundingClientRect();zoomAt(ev.deltaY<0?1.1:1/1.1,ev.clientX-r.left,ev.clientY-r.top)},{passive:false});
  el.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const z=b.dataset.z;z==='0'?fit():zoomAt(z==='+'?1.2:1/1.2)});
  if(edit){
    const add=kind=>{
      const cw=cv.clientWidth,ch=cv.clientHeight,k=d.nodes.length%6;
      const n=N(nid++,kind,kind==='cls'?'NewClass':kind==='abs'?'AbstractName':'InterfaceName',
        Math.round((cw/2-view.x)/view.s-70+k*26),Math.round((ch/2-view.y)/view.s-60+k*22),[],[]);
      d.nodes.push(n);foc=n.id;selEdge=null;persist();draw();renderIns();setHint();
      const i=ins.querySelector('[data-f="name"]');if(i){i.focus();i.select()}};
    el.querySelector('[data-act="add"]').onclick=()=>add('cls');
    el.querySelector('[data-act="add-abs"]').onclick=()=>add('abs');
    el.querySelector('[data-act="add-int"]').onclick=()=>add('int');
    el.querySelector('[data-act="clr"]').onclick=()=>{if(!d.nodes.length||confirm('Xóa toàn bộ sơ đồ?')){d.nodes=[];d.edges=[];selA=selB=selEdge=null;foc=null;persist();draw();renderIns();setHint()}};
    el.querySelector('[data-act="del-e"]').onclick=()=>{if(selEdge!==null){d.edges.splice(selEdge,1);selEdge=null;persist();draw();renderIns();setHint()}};
    el.querySelectorAll('[data-rel]').forEach(b=>b.onclick=()=>{
      const tp=b.dataset.rel;
      if(selEdge!==null&&d.edges[selEdge]){d.edges[selEdge].type=tp;persist();draw();renderIns();return}
      if(selA&&selB){
        const ex=d.edges.find(x=>x.from===selA&&x.to===selB);
        if(ex)ex.type=tp;else d.edges.push({from:selA,to:selB,type:tp});
        selEdge=d.edges.findIndex(x=>x.from===selA&&x.to===selB);selA=selB=null;foc=null;persist();draw();renderIns();setHint();return}
      hint.classList.add('flash');setTimeout(()=>hint.classList.remove('flash'),600)});
    const gb=el.querySelector('[data-act="grade"]');
    if(gb)gb.onclick=()=>{const r=gradeUml(d,o.sol);o.st.score=r.pct;o.st.rep=r.rep;o.onSave()};
    renderIns();setHint();
  }
  draw();
  requestAnimationFrame(()=>{(edit&&!d.nodes.length)?apply():fit()});
}
function renderUmlBoard(el,diag){umlBoard(el,{d:umlClone(diag),edit:false})}
function initUmlBoard(el,Bi,k,sol,onSave){
  const st=Bi[k]=Bi[k]||{};
  if(!st.diag)st.diag={nodes:[],edges:[]};
  umlBoard(el,{d:st.diag,edit:true,sol,st,onSave});
}
