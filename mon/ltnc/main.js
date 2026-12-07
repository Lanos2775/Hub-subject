/* ---------- State & render ---------- */
const VIDEOS=[
  ['mau-thiet-ke','Mẫu thiết kế','video/mau-thiet-ke.html'],
  ['uml','Sơ đồ UML','video/uml.html'],
  ['ngoai-le','Xử lý ngoại lệ','video/ngo%E1%BA%A1i%20l%E1%BB%87.html'],
  ['kiem-thu','Kiểm thử phần mềm','video/ki%E1%BB%83m%20th%E1%BB%AD.html'],
  ['socket','Lập trình Socket','video/socket.html'],
  ['da-luong','Lập trình đa luồng','video/%C4%91a%20lu%E1%BB%93ng.html'],
  ['ci-cd','Tích hợp và triển khai','video/t%C3%ADch%20h%E1%BB%A3p%20v%C3%A0%20tri%E1%BB%83n%20khai.html']
];
let view='exam',cur=null,vid=VIDEOS.some(v=>v[0]===S._vid)?S._vid:VIDEOS[0][0];
const vBtn=document.querySelector('[data-v="video"]');
if(vBtn)vBtn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
const SOL_OPEN={};
const L=i=>String.fromCharCode(65+i),menu=h=>$('#menu-content').innerHTML=h,tbr=h=>$('#tb-right').innerHTML=h;
const autoResize=t=>{if(!t)return;t.style.height='auto';t.style.height=t.scrollHeight+'px'};
$('#menu-btn').onclick=e=>{e.stopPropagation();$('#menu-pop').hidden=!$('#menu-pop').hidden};
document.addEventListener('click',e=>{if(!e.target.closest('#menu-pop')&&!e.target.closest('#menu-btn'))$('#menu-pop').hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#menu-pop').hidden=true});
/* Video bài giảng: nhúng trực tiếp vào trang */
function videos(){
const v=VIDEOS.find(x=>x[0]===vid)||VIDEOS[0];
tbr(`<span class="tb-title">${v[1]}</span>`);
menu(`<div class="sm">Chọn video</div>`+VIDEOS.map(x=>`<button data-vid="${x[0]}" class="${x[0]===vid?'on':''}">${x[1]}</button>`).join(''));
menuBind();
$('#app').innerHTML=`<div class="vid-wrap" style="display:flex;justify-content:center;align-items:center;height:calc(100vh - 76px);overflow:hidden">
  <div style="position:relative;width:100%;max-width:min(1200px, calc((100vh - 76px) * 16 / 9));aspect-ratio:16/9;background:#0d0d0f;border-radius:10px;overflow:hidden;border:1px solid rgba(255,255,255,.1)">
    <iframe src="${v[2]}" title="${v[1]}" allow="fullscreen" allowfullscreen style="width:100%;height:100%;border:0;display:block"></iframe>
  </div>
</div>`;
}
function menuBind(){$('#menu-content').querySelectorAll('[data-vid]').forEach(b=>b.onclick=()=>{vid=b.dataset.vid;S._vid=vid;save();$('#menu-pop').hidden=true;videos();scrollTo(0,0)})}
/* Danh sách đề */
function list(){
cur=null;
tbr(`<span class="tb-title">Danh sách đề</span>`);
menu(`<div class="sm">Chọn đề để làm</div>`+EX.map(e=>`<button data-id="${e.id}">${e.name}</button>`).join(''));
$('#app').innerHTML=`<div class="exams">${EX.map(e=>`<div class="ec" data-id="${e.id}">${e.kind==='uml'?'<span class="ec-tag">Loại đề · Chỉ vẽ sơ đồ UML</span>':e.kind==='mc'?'<span class="ec-tag mc">Loại đề · Chỉ trắc nghiệm</span>':''}<h3>${e.name}</h3>${e.desc?`<p class="mut ec-desc">${e.desc}</p>`:''}</div>`).join('')}</div>`;
document.querySelectorAll('.ec,#menu-content [data-id]').forEach(c=>c.onclick=()=>{cur=c.dataset.id;$('#menu-pop').hidden=true;exam();scrollTo(0,0)})}
/* Mỗi câu: trái = code (ghim), phải = đề các ý + ô trả lời riêng từng ý */
function row(e,i,lab){const q=e.qs[i];
if(q.t==='mc')return `<section class="q mc" id="q${i}"><div class="Lf"><b class="lb">${lab}</b><p>${q.q}</p></div><div class="R" id="r${i}"></div></section>`;
return `<section class="q es ${q.c?'has-code':'no-code'}" id="q${i}">${q.c?`<div class="Lf"><b class="lb">${lab}</b><p>${q.q}</p>${code(q.c)}</div><div class="R" id="r${i}"></div>`:`<div class="Lf"><b class="lb">${lab}</b><p>${q.q}</p><div id="r${i}"></div></div>`}</section>`}
function right(e,i){const q=e.qs[i],B=S[e.id]=S[e.id]||{},el=$('#r'+i);
if(q.t==='mc'){const st=B[i],ok=st&&st.a===q.a,re=`<button class="ic" data-re="${i}" title="Làm lại câu này">${I.redo}</button>`;
el.innerHTML=`<div class="rh"><span class="mut">Chọn đáp án</span>${re}</div><div class="ch">${q.o.map((o,j)=>`<button class="opt ${st?(j===q.a?'ok':j===st.a?'bad':''):''}" data-j="${j}" ${st?'disabled':''}><b>${L(j)}.</b> ${o}</button>`).join('')}</div>`+(st?`<div class="sol"><h4 class="${ok?'':'no'}">${ok?'Đúng':'Sai'} · Đáp án đúng: ${L(q.a)}</h4><p>${q.ex}</p></div>`:'');
el.querySelector('[data-re]').onclick=()=>{delete B[i];save();right(e,i);stat(e)};
el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{B[i]={a:+b.dataset.j};save();right(e,i);stat(e)});return}
const subs=q.subs||[{q:'',sol:q.sol}];B[i]=B[i]&&typeof B[i]==='object'&&!('a' in B[i])?B[i]:{};
el.innerHTML=subs.map((sb,k)=>{const st=B[i][k]||{},solKey=`${e.id}:${i}:${k}`,open=!!SOL_OPEN[solKey],isUml=!!(sb.umlSol||/biểu đồ lớp/i.test(sb.q));
return `<div class="sub-q" data-k="${k}"><div class="sub-h">${sb.q?`<p>${sb.q}</p>`:'<span class="mut">Bài làm của bạn</span>'}<button class="ic" data-rek="${k}" title="Làm lại ý này">${I.redo}</button></div>${isUml?`<div class="uml-board" data-uml="${k}"></div>`:`<textarea placeholder="Viết câu trả lời cho ý này...">${esc(st.a||'')}</textarea>`}<div class="act"><button class="btn" data-eyek="${k}">${I.eye} ${open?'Ẩn lời giải':'Xem lời giải'}</button><div class="rate" title="Tự đánh giá mức độ làm đúng"><button data-r="bad" class="${st.r==='bad'?'on':''}">Chưa đạt</button><button data-r="mid" class="${st.r==='mid'?'on':''}">Gần đúng</button><button data-r="ok" class="${st.r==='ok'?'on':''}">Đúng</button></div></div>${open?`<div class="sol">${sb.umlSol?'<div class="uml-board ro" data-uml-sol="'+k+'"></div>':''}${sb.sol||''}</div>`:''}</div>`}).join('');
el.querySelectorAll('.sub-q').forEach(box=>{const k=+box.dataset.k,t=box.querySelector('textarea'),ub=box.querySelector('[data-uml]'),us=box.querySelector('[data-uml-sol]'),solKey=`${e.id}:${i}:${k}`;
if(t){autoResize(t);t.oninput=()=>{autoResize(t);B[i][k]=Object.assign(B[i][k]||{},{a:t.value});save();stat(e)}}
if(ub)initUmlBoard(ub,B[i],k,()=>{save();stat(e)});
if(us)renderUmlBoard(us,subs[k].umlSol);
box.querySelector('[data-rek]').onclick=()=>{delete B[i][k];delete SOL_OPEN[solKey];save();right(e,i);stat(e)};
box.querySelector('[data-eyek]').onclick=()=>{SOL_OPEN[solKey]=!SOL_OPEN[solKey];right(e,i)};
box.querySelectorAll('.rate button').forEach(rb=>rb.onclick=()=>{const o=B[i][k]=B[i][k]||{a:''};o.r=o.r===rb.dataset.r?'':rb.dataset.r;save();right(e,i);stat(e)})})}
/* Điểm + điều hướng câu hỏi trong menu */
function stat(e){const B=S[e.id]||{},isUmlOnly=e.kind==='uml';let m=0,ok=0,t=0,esDone=0,esTotal=0;
const nv=e.qs.map((q,i)=>{const s=B[i];let c='',n;if(q.t==='mc'){n=++m;if(s){c=s.a===q.a?'ok':'bad';if(c==='ok')ok++}}else{n=(isUmlOnly?'U':'TL')+(++t);const subs=q.subs||[1];esTotal+=subs.length;if(s){const done=subs.filter((_,k)=>s[k]&&(s[k].a||(s[k].diag&&s[k].diag.nodes&&s[k].diag.nodes.length>0))).length;esDone+=done;if(done>0)c='dn'}}return `<a class="${c}" href="#q${i}">${n}</a>`}).join('');
const sc=$('#sc');if(sc)sc.textContent=m?`${ok}/${m}`:`${esDone}/${esTotal} ${isUmlOnly?'câu':'ý'}`;
menu(`<div class="sm">Điều hướng câu hỏi</div><div class="nv">${nv}</div><div class="sm" style="margin-top:8px">Chuyển đề khác</div>`+EX.map(x=>`<button data-id="${x.id}" class="${x.id===e.id?'on':''}">${x.name}</button>`).join(''));
$('#menu-content').querySelectorAll('.nv a').forEach(a=>a.onclick=()=>{$('#menu-pop').hidden=true});
$('#menu-content').querySelectorAll('[data-id]').forEach(c=>c.onclick=()=>{cur=c.dataset.id;$('#menu-pop').hidden=true;exam();scrollTo(0,0)})}
function mcHtml(e,mc){
  let out='',k=0,i0=0;
  while(i0<mc.length){
    const q0=e.qs[mc[i0]];
    if(!q0.g){out+=row(e,mc[i0],'Câu '+(++k));i0++;continue}
    let j=i0,inner='';
    while(j<mc.length&&e.qs[mc[j]].g===q0.g){inner+=row(e,mc[j],'Câu '+(++k));j++}
    out+=`<div class="mcg"><div class="mcg-code"><h3>${q0.g}</h3>${code(q0.gc,'g-'+e.id+'-'+i0)}</div><div class="mcg-qs">${inner}</div></div>`;
    i0=j;
  }
  return out}
function exam(){const e=EX.find(x=>x.id===cur),mc=[],es=[],isUmlOnly=e.kind==='uml';e.qs.forEach((q,i)=>(q.t==='mc'?mc:es).push(i));
const hasUml=isUmlOnly||e.qs.some(q=>q.subs&&q.subs.some(s=>s.umlSol||/biểu đồ lớp/i.test(s.q)));
tbr(`${isUmlOnly?'':`<span class="tb-title">${e.name}</span><span class="score-pill" id="sc"></span>`}${hasUml?`<button class="ic" id="uml-guide-btn" title="Hướng dẫn đường nối &amp; cách làm đề UML">${I.help}</button>`:''}<button class="ic" id="bk" title="Danh sách đề">${I.back}</button><button class="ic" id="rall" title="Làm lại cả bài">${I.redo}</button><button class="ic d" id="del" title="Xóa toàn bộ dữ liệu đã lưu">${I.trash}</button>`);
$('#app').innerHTML=`${mc.length?`<h2 class="ph">${es.length?'Phần I · ':''}Trắc nghiệm (${mc.length} câu)</h2>${mcHtml(e,mc)}`:''}
${es.length?`<h2 class="ph">${isUmlOnly?`Vẽ sơ đồ UML (${es.length} câu)`:`${mc.length?'Phần II · ':''}Tự luận (${es.length} bài)`}</h2>${es.map((i,k)=>row(e,i,(isUmlOnly?'Câu ':'Bài ')+(k+1))).join('')}`:''}
${e.id==='s1'?`<h2 class="ph">Video giải chi tiết Bài 2, 3, 4</h2><div style="width:100%;max-width:1000px;margin:0 auto 24px;aspect-ratio:16/9;background:#0d0d0f;border-radius:10px;overflow:hidden;border:1px solid rgba(255,255,255,.1)"><iframe src="video/l%E1%BB%9Di%20gi%E1%BA%A3i%20%C4%91%E1%BB%81%20m%E1%BA%ABu.html" title="Giải chi tiết Đề mẫu" allow="fullscreen" allowfullscreen style="width:100%;height:100%;border:0;display:block"></iframe></div>`:''}`;
e.qs.forEach((q,i)=>right(e,i));stat(e);
const ug=$('#uml-guide-btn');if(ug)ug.onclick=openUmlGuide;
$('#bk').onclick=list;
$('#rall').onclick=()=>{if(confirm('Làm lại cả bài?')){S[e.id]={};Object.keys(SOL_OPEN).forEach(k=>{if(k.startsWith(e.id+':'))delete SOL_OPEN[k]});save();exam()}};
$('#del').onclick=()=>{if(confirm('Xóa toàn bộ dữ liệu bài làm đã lưu của tất cả đề?')){const keep=S._notes;const clearNotes=confirm('Bạn có muốn xóa cả các ghi chú viết tay trên code không?\n(OK = Xóa cả ghi chú | Cancel = Giữ lại ghi chú)');S=clearNotes?{}:{_notes:keep};Object.keys(SOL_OPEN).forEach(k=>delete SOL_OPEN[k]);save();exam()}}}
function go(v){view=v;$('#menu-pop').hidden=true;document.querySelectorAll('.modes button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));v==='video'?videos():list();scrollTo(0,0)}
document.querySelectorAll('.modes button').forEach(b=>b.onclick=()=>go(b.dataset.v));go('exam');

