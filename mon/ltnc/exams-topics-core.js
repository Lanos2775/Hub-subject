/* =====================================================================
   BỘ ĐỀ LUYỆN THEO CHỦ ĐỀ (mỗi đề 10 câu, chỉ trắc nghiệm).
   File này chỉ chứa hàm dựng đề; nạp TRƯỚC các file exams-topic-*.js, SAU exams-mc.js.
   QT(câu hỏi, đáp án đúng, [3 đáp án sai], [3 lý do sai], giải thích)
   - Vị trí đáp án đúng được tự rải đều (xoay vòng theo số thứ tự đề).
   - Phần giải thích tự có mục "Vì sao từng đáp án đúng/sai" gắn đúng chữ cái.
   ===================================================================== */
const QT=(q,right,wrongs,whys,expl)=>({q,right,wrongs,whys,expl});
const TOPIC_BASE=[1,3,0,2,3,1,0,2,1,3,2,0];
let TOPIC_N=0;
const TOPIC=(id,name,desc,items)=>{
  const k=TOPIC_N++;
  const L=j=>String.fromCharCode(65+j);
  const qs=items.map((it,i)=>{
    const pos=(TOPIC_BASE[i%12]+k)%4;
    const o=it.wrongs.slice();o.splice(pos,0,it.right);
    const lines=o.map((x,j)=>j===pos
      ?`<b>${L(j)}.</b> ✔ <b>Đúng</b> (xem giải thích ở trên).`
      :`<b>${L(j)}.</b> ✘ ${it.whys[it.wrongs.indexOf(x)]}`);
    const m=MC(it.q,o,pos,it.expl+'<br><br><b>Vì sao từng đáp án đúng/sai:</b><br>'+lines.join('<br>'));
    if(it.g){m.g=it.g;m.gc=it.gc}
    return m;
  });
  EX.push({id,kind:'mc',name,desc,qs});
};
/* gắn một đoạn code dùng chung cho nhiều câu liên tiếp */
const WITHCODE=(title,codeText,items)=>items.map(it=>Object.assign(it,{g:title,gc:codeText}));
