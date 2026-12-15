/* ===== b4: phương trình liên tục ===== */
ACTS.push({id:'b4',from:'b4_1',to:'b4_5',
cam:CK([['b4_1',[0,3.4,13],[0,1.8,0],[0,3.4,12.2],[0,1.8,0]],['b4_2',[0,3.6,12.5],[0,2.2,0],[0,3.6,12.5],[0,2.2,0]],['b4_3',[0,3.6,12],[0,2.2,0],[0,3.4,11.2],[0,2.2,0]],['b4_4',[0,3.8,13],[0,2.4,0],[0,3.8,13],[0,2.4,0]],['b4_5',[0,3.8,13],[0,2.4,0],[0,3.6,12],[0,2.2,0]]]),
build(g){const S={};S.cb=mkTank(g,0,0,0,3,3,3,70,HOLE);S.fi=M(g,16,HOLE,.1);S.fo=M(g,16,HOLE,.1);
  const p1=glass(5.2,.5,.5,0xbfdbfe,.15);p1.position.set(-4.1,1.5,0);const p2=glass(5.2,.5,.5,0xbfdbfe,.15);p2.position.set(4.1,1.5,0);g.add(p1,p2);
  S.ai=HArrow(g,0x4ade80,-4.6,3.7);S.ao=HArrow(g,0xf43f5e,1.7,3.7);S.ag=VArrow(g,0xfbbf24,-.8,5.3);S.ag.rotation.z=-Math.PI/2;S.ar=VArrow(g,0xfb7185,.8,3.4);
  S.lc=LB(g,'khối nhỏ dx·dy·dz','#bfdbfe',.5,0,-.12,1.6);return S;},
update(S,u,t){const c=id=>cue(id);let fi=.6,fo=.6,gg=0,rr=0,lv=.5;const k2=T>=c('b4_2').start;
  if(T>=c('b4_2').start&&T<c('b4_3').start){gg=K('b4_2',.45,.6);rr=K('b4_2',.6,.75);}
  if(T>=c('b4_3').start&&T<c('b4_4').start){fi=.95;fo=.45;lv=lerp(.25,.8,K('b4_3',.2,.9));}
  if(T>=c('b4_4').start&&T<c('b4_5').start){fi=.8;fo=.6;gg=1;rr=.7;lv=.55+.2*Math.sin(t*.8);}
  if(T>=c('b4_5').start){fi=.7;fo=.7;gg=.7;rr=.7;lv=.6;}
  tankSet(S.cb,lv,t);
  S.fi.forEach((m,i)=>{const ph=(t*.35+i/16)%1;m.position.set(lerp(-6.7,-1.5,ph),1.5+Math.sin(i*2+t*2)*.12,Math.sin(i*5)*.12);plainGlow(m);setMarble(m,i/16<fi?1:0);});
  S.fo.forEach((m,i)=>{const ph=(t*.35+i/16)%1;m.position.set(lerp(1.5,6.7,ph),1.5+Math.sin(i*2+t*2)*.12,Math.sin(i*5)*.12);plainGlow(m);setMarble(m,i/16<fo?1:0);});
  S.ai.setLen(.3+fi*2.3);S.ao.setLen(.3+fo*2.3);S.ag.visible=gg>.02;S.ag.setLen(.2+gg*1.8);S.ag.position.y=5.4;S.ar.visible=rr>.02;S.ar.setLen(.2+rr*1.8);
  pin(0,V3(-3.6,1.5,0),'Lỗ trống chạy vào','','green',NA('b4_1',.3,.45,.93,1),-20,-80);pin(1,V3(3.6,1.5,0),'Lỗ trống chạy ra','','rose',NA('b4_1',.45,.6,.93,1),20,-80);
  pin(0,V3(-3,3.7,0),'chuyển vào','','green',NA('b4_2',.05,.2,.4,.5),-20,-30);pin(1,V3(3,3.7,0),'chuyển ra','','rose',NA('b4_2',.2,.35,.55,.65),20,-30);pin(2,V3(-.8,4.6,0),'gửi thêm = sinh g','','amber',NA('b4_2',.45,.6,.75,.85),-120,0);pin(0,V3(.8,4.3,0),'rút đi = tái hợp R','','rose',NA('b4_2',.65,.8,.93,1),100,-20);
  pin(0,V3(-3,3.7,0),'F(x) · vào','dài','green',NA('b4_3',.1,.25,.93,1),-20,-40);pin(1,V3(3,3.7,0),'F(x+dx) = F(x) + (∂F/∂x)dx','ngắn hơn → hạt dồn lại','rose',NA('b4_3',.3,.45,.93,1),20,-40);
  if(T>=c('b4_3').start)stat('vào − ra = −(∂F/∂x) · dx','độ dốc của thông lượng',NA('b4_3',.55,.7,.95,1));
  if(T>=c('b4_4').start&&T<c('b4_5').start)stat('∂p/∂t = −∂F/∂x + g − R','phương trình liên tục',NA('b4_4',.35,.5,.95,1));
  if(T>=c('b4_5').start)stat('d(δp)/dt = g′ − R′','mẫu đều: bỏ phần dòng hạt → đúng mục 3',NA('b4_5',.3,.45,.95,1));
}});

/* ===== b5: trôi + khuếch tán ===== */
function Lump(g,col,z,ec){const L=Land({x0:-7,x1:7,n:110,zw:1.8,yb:0,color:col,opacity:.7,edge:ec});L.group.position.z=z;g.add(L.group);const ms=M(g,16,col===0xbe123c?HOLE:(ec===0xfb7185?HOLE:COL.e),.1);return {L,ms,z};}
function lumpSet(Lp,cx,sg,A,t,vis=1){Lp.L.update(x=>A*Math.exp(-((x-cx)*(x-cx))/(2*sg*sg))+.02);Lp.ms.forEach((m,i)=>{const x=clamp2(cx+sg*gz(i)*.9,-6.8,6.8);const y=(A*Math.exp(-((x-cx)*(x-cx))/(2*sg*sg))+.02)*(.3+.65*rnd(i,9));m.position.set(x+Math.sin(t*2+i)*.05,y,Lp.z+(rnd(i,4)-.5)*1.2);plainGlow(m);setMarble(m,vis);});}
const clamp2=(v,a,b)=>Math.max(a,Math.min(b,v));
ACTS.push({id:'b5',from:'b5_1',to:'b5_4',
cam:CK([['b5_1',[0,3.4,11.5],[0,1.4,0],[0,3.2,10.5],[0,1.4,0]],['b5_2',[0,4,13],[0,1.6,0],[0,4,13],[0,1.6,0]],['b5_3',[0,3.2,10.5],[0,1.4,0],[0,3.2,10],[0,1.4,0]],['b5_4',[0,4,12.5],[0,1.8,0],[0,4,12.5],[0,1.8,0]]]),
build(g){const S={};S.p=Lump(g,0xbe123c,-.9,0xfb7185);S.n=Lump(g,0x0369a1,.9,0x38bdf8);S.ea=HArrow(g,0xfde047,-1.5,4.6);S.ea.setLen(3);S.el=LB(g,'điện trường E','#fde68a',.5,0,5.2);
  S.s1=HArrow(g,0xfbbf24,.4,-.3);S.s2=HArrow(g,0xfbbf24,-.4,-.3);S.s2.rotation.y=Math.PI;S.dr=HArrow(g,0x4ade80,0,3.6);S.dr.visible=false;S.qm=LB(g,'?','#fde68a',1.4,0,3);S.ei=VArrow(g,0xfb7185,0,.3);return S;},
update(S,u,t){const c=id=>cue(id);S.n.L.group.visible=S.n.ms[0].visible=true;
  const t1=T<c('b5_2').start,t2=T>=c('b5_2').start&&T<c('b5_3').start,t3=T>=c('b5_3').start&&T<c('b5_4').start,t4=T>=c('b5_4').start;
  S.p.L.group.visible=true;S.n.L.group.visible=!t1&&!t3;S.n.ms.forEach(m=>m.visible=false);S.ea.visible=S.el.visible=t2||t4;S.s1.visible=S.s2.visible=S.dr.visible=false;S.qm.visible=S.ei.visible=false;
  if(t1){lumpSet(S.p,0,1,2.4,t);
    pin(0,V3(0,2.6,0),'p(x): một cụm lỗ trống','','rose',NA('b5_1',.1,.25,.93,1),-100,-50);stat('F_p = μ_p·p·E − D_p·∂p/∂x','thông lượng = J / e',NA('b5_1',.45,.6,.95,1));}
  if(t2){const s=3*K('b5_2',.08,.98);lumpSet(S.p,.7*s,.9+.3*s,2.2/(1+.5*s),t);lumpSet(S.n,-1.1*s,.9+.3*s,2.2/(1+.5*s),t);S.n.ms.forEach(m=>m.visible=true);
    pin(0,V3(.7*s,1.5,-.9),'Lỗ trống: trôi theo E','','rose',NA('b5_2',.15,.3,.93,1),70,-60);pin(1,V3(-1.1*s,1.5,.9),'Electron: trôi ngược E','','',NA('b5_2',.35,.5,.93,1),-70,-60);
    pin(2,V3(0,.05,1.6),'Cả hai đều loang rộng','khuếch tán không quan tâm dấu điện tích','amber',NA('b5_2',.6,.75,.93,1),0,70);}
  if(t3){const s=3.2*K('b5_3',.05,.98);const A=2.4/(1+.55*s)*Math.exp(-s*.12);lumpSet(S.p,-1.2+.55*s,.8+.28*s,A,t);const sg=.8+.28*s;
    S.s1.visible=S.s2.visible=true;S.s1.position.set(-1.2+.55*s+sg*1.6,.2,0);S.s2.position.set(-1.2+.55*s-sg*1.6,.2,0);S.s1.setLen(.9);S.s2.setLen(.9);S.dr.visible=true;S.dr.position.set(-1.2+.55*s-.8,A+1,0);S.dr.setLen(1.6);
    pin(0,V3(-1.2+.55*s+sg*1.6,.2,0),'khuếch tán: loang đỉnh','','amber',NA('b5_3',.1,.25,.45,.55),60,60);pin(1,V3(-1.2+.55*s,A+1,0),'trôi: cả cụm dịch theo E','','green',NA('b5_3',.35,.5,.7,.8),0,-60);pin(2,V3(-1.2+.55*s,A*.5,.5),'sinh − tái hợp: thêm bớt','','rose',NA('b5_3',.65,.8,.93,1),90,-60);}
  if(t4){const s=1.4;lumpSet(S.p,.3,.9,2,t);lumpSet(S.n,-.3,.9,2,t);S.n.ms.forEach(m=>m.visible=true);S.qm.visible=true;S.qm.position.y=3.2+.15*Math.sin(t*3);S.ei.visible=true;S.ei.setLen(.6+.5*Math.sin(t*2)+.5);S.ei.position.set(0,.3,0);
    pin(0,V3(0,3.2,0),'E phụ thuộc cả hai ẩn','hạt dư tự đổi E','amber',NA('b5_4',.2,.4,.93,1),90,-30);stat('2 phương trình · 3 ẩn: δn, δp, E','mục 6 sẽ gỡ nút thắt',NA('b5_4',.5,.65,.95,1));}
}});

/* ===== b6: lưỡng cực ===== */
ACTS.push({id:'b6',from:'b6_1',to:'b6_7',
cam:CK([['b6_1',[0,3.4,12],[0,1.4,0],[0,3.4,11.5],[0,1.4,0]],['b6_2',[0,3.2,10.5],[0,1.4,0],[0,3.2,10],[0,1.4,0]],['b6_3',[0,3,9.5],[0,1.7,0],[0,3,9],[0,1.7,0]],['b6_4',[0,3.4,12],[0,1.8,0],[0,3.4,12],[0,1.8,0]],['b6_5',[0,3,9.5],[0,1.7,0],[0,3,9.5],[0,1.7,0]],['b6_6',[0,3.6,12.5],[0,1.4,0],[0,3.6,12.5],[0,1.4,0]],['b6_7',[0,3.6,12.5],[0,1.4,0],[0,3.6,13],[0,1.4,0]]]),
build(g){const S={};S.B=glass(12,2.4,2.6,0x7dd3fc,.14);S.B.position.y=1.2;g.add(S.B);const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(12,2.4,2.6)),new THREE.LineBasicMaterial({color:0xbfdbfe,transparent:true,opacity:.5}));ed.position.y=1.2;g.add(ed);
  S.E=HArrow(g,0xfde047,-2,4.2);S.E.setLen(4);S.El=LB(g,'điện trường ngoài E','#fde68a',.5,0,4.8);
  S.ce=M(g,14,COL.e,.12,3);S.ch=M(g,14,HOLE,.12,3);S.band=cyl(.05,.05,1,0xfbbf24,{metalness:.2});S.band.rotation.z=Math.PI/2;g.add(S.band);S.pa=HArrow(g,0xfb7185,0,1.1);S.pb=HArrow(g,0xfb7185,0,1.1);S.pb.rotation.y=Math.PI;
  S.C=SUB(g);const sp=box(.12,2.8,2.4,0xfb7185,{emissive:0xfb7185,emissiveIntensity:.6,transparent:true,opacity:.7});S.sp=sp;const sn=box(.12,2.8,2.4,0x38bdf8,{emissive:0x38bdf8,emissiveIntensity:.6,transparent:true,opacity:.7});S.sn=sn;sp.position.y=sn.position.y=1.5;S.C.add(sp,sn);S.cE=HArrow(S.C,0xfde047,-1,1.5);LB(S.C,'+  lỗ trống dư','#fda4af',.5,3.2,3.1);LB(S.C,'−  electron dư','#7dd3fc',.5,-3.2,3.1);
  S.T=SUB(g);S.ta=mkTank(S.T,-2.6,-.2,0,2.4,3,1.8,60,HOLE);S.tb=mkTank(S.T,2.6,-.2,0,2.4,3,1.8,60,COL.e);S.tE=HArrow(S.T,0xfde047,-1,3.9);LB(S.T,'δp','#fda4af',.55,-2.6,3.4);LB(S.T,'δn','#7dd3fc',.55,2.6,3.4);
  S.X=SUB(g);S.xa=HArrow(S.X,0xfbbf24,-3,2);S.xb=HArrow(S.X,0xfbbf24,3,2);S.xb.rotation.y=Math.PI;S.xg=GL(0xfde047,1,0,2,0,S.X);
  S.sea=M(g,70,HOLE,.07,2);S.xe=M(g,8,COL.e,.14,3);S.xh=M(g,8,HOLE,.14,3);return S;},
update(S,u,t){const c=id=>cue(id);const sEnd=c('b6_2').start,inA=T<c('b6_3').start-.05,inP=T>=c('b6_3').start-.05&&T<c('b6_4').start-.05,inT=T>=c('b6_4').start-.05&&T<c('b6_5').start-.05,inX=T>=c('b6_5').start-.05&&T<c('b6_6').start-.05,inQ=T>=c('b6_6').start-.05;
  S.B.visible=inA||inQ;S.C.visible=inP;S.T.visible=inT;S.X.visible=inX;S.sea.forEach(m=>m.visible=inQ);S.xe.forEach(m=>m.visible=inQ);S.xh.forEach(m=>m.visible=inQ);
  S.E.visible=S.El.visible=inA||inQ;S.ce.forEach(m=>m.visible=inA);S.ch.forEach(m=>m.visible=inA);S.band.visible=S.pa.visible=S.pb.visible=false;
  if(inA){const s1=T<c('b6_2').start;let cp,ce,sep;if(s1){const s=K('b6_1',.05,1)*5;cp=.5*s;ce=-.9*s;sep=0;}else{const s=T-c('b6_2').start;cp=-.2*s*.3+.3;ce=-.2*s*.3-.3;}
    S.ce.forEach((m,i)=>{m.position.set(ce+gz(i)*.45,.5+rnd(i,2)*1.4,(rnd(i,3)-.5)*1.5);plainGlow(m);setMarble(m,1);});S.ch.forEach((m,i)=>{m.position.set(cp+gz(i+30)*.45,.5+rnd(i,12)*1.4,(rnd(i,13)-.5)*1.5);plainGlow(m);setMarble(m,1);});
    if(!s1){S.band.visible=S.pa.visible=S.pb.visible=true;const d=Math.abs(cp-ce);S.band.position.set((cp+ce)/2,1.2,0);S.band.scale.y=d;S.pa.position.set(ce,2.6,0);S.pa.setLen(.8);S.pb.position.set(cp,2.6,0);S.pb.setLen(.8);
      pin(0,V3((cp+ce)/2,1.2,0),'điện trường nội kéo lại','như dây thun','amber',NA('b6_2',.25,.4,.93,1),0,-110);}
    else{pin(0,V3(ce,1.5,0),'Electron: chạy nhanh','','',NA('b6_1',.35,.5,.93,1),-80,-90);pin(1,V3(cp,1.5,0),'Lỗ trống: chậm hơn','','rose',NA('b6_1',.55,.7,.93,1),80,-90);}}
  if(inP){const k=T<c('b6_3').start+.5?0:easeInOut(K('b6_3',.15,.7));const d=lerp(1.6,.35,k);S.sp.position.x=d/2;S.sn.position.x=-d/2;S.cE.position.set(-d/2-.4,1.5,0);S.cE.setLen(d+.8);
    pin(0,V3(0,3,0),'chỉ lệch một xíu','E_int đã rất mạnh','amber',NA('b6_3',.35,.5,.93,1),100,-20);stat('∂E/∂x = e(δp − δn) / ε','phương trình Poisson',NA('b6_3',.55,.7,.95,1));}
  if(inT){const dl=.012*Math.sin(t*1.5);tankSet(S.ta,.55+dl,t);tankSet(S.tb,.55-dl,t);S.tE.setLen(2+.5*Math.sin(t*2));
    pin(0,V3(0,3.9,0),'E_int vẫn đáng kể','','amber',NA('b6_4',.45,.6,.93,1),70,-20);stat('δn ≈ δp','nhưng E_int ≠ 0',NA('b6_4',.2,.35,.93,1));}
  if(inX){const k=K('b6_5',.25,.6);const L=lerp(1.8,0,k);S.xa.position.set(-L-.1,2,0);S.xb.position.set(L+.1,2,0);S.xa.setLen(Math.max(.05,L));S.xb.setLen(Math.max(.05,L));S.xa.visible=S.xb.visible=L>.06;const fl=Math.sin(Math.PI*cl((k-.9)*5+.5));S.xg.material.opacity=k>.9?.6:.0;S.xg.scale.setScalar(1+k*1.5);
    pin(0,V3(-2.6,2.1,0),'nhân μₙ·n  /  μₚ·p, rồi cộng','','amber',NA('b6_5',.05,.2,.55,.65),-60,-60);
    pin(1,V3(0,2.1,0),'E_int hai bên ngược dấu → triệt tiêu','','green',NA('b6_5',.5,.65,.8,.9),0,-70);
    stat(k>.6?'D′ , μ′ = trung bình có trọng số':'nhân rồi cộng','một phương trình · một ẩn: δn',NA('b6_5',.7,.85,.95,1));}
  if(inQ){const half=T<c('b6_6').start+c('b6_6').dur*.5,intr=T>=c('b6_7').start+c('b6_7').dur*.45;const tt=T-(half?c('b6_6').start:T<c('b6_7').start?c('b6_6').start+c('b6_6').dur*.5:c('b6_7').start);
    const typeP=half||(T<c('b6_7').start+c('b6_7').dur*.2&&false);const isN=!half&&!intr&&T>=c('b6_6').start+c('b6_6').dur*.5;
    S.sea.forEach((m,i)=>{const col=intr?(i%2?HOLE:COL.e):(isN?COL.e:HOLE);tint(m,col);m.position.set((rnd(i,1)-.5)*11+Math.sin(t*.8+i)*.15,.3+rnd(i,2)*1.8+Math.sin(t*1.1+i*1.7)*.1,(rnd(i,3)-.5)*2);plainGlow(m);setMarble(m,.55);});
    let cc=0,lead=0;if(intr){cc=0;lead=0;}else if(!isN){cc=-.5*tt;lead=-1;}else{cc=.5*tt;lead=1;}
    S.xe.forEach((m,i)=>{const off=intr?0:(lead<0?0:-.5);m.position.set(cc+off+gz(i)*.35,.6+rnd(i,2)*1.3,(rnd(i,3)-.5)*1.2);plainGlow(m);setMarble(m,1);});S.xh.forEach((m,i)=>{const off=intr?0:(lead<0?.5:0);m.position.set(cc+off+gz(i+30)*.35,.6+rnd(i,12)*1.3,(rnd(i,13)-.5)*1.2);plainGlow(m);setMarble(m,1);});
    if(!intr&&!isN){pin(0,V3(cc-.3,2,0),'Loại P: electron dẫn đầu','D′ ≈ Dₙ · μ′ ≈ μₙ','',NA('b6_6',.15,.3,.45,.5),-80,-80);pin(1,V3(cc+.8,2,0),'Lỗ trống chỉ đi theo','','rose',NA('b6_6',.25,.4,.45,.5),90,-70);}
    if(isN){pin(0,V3(cc+.4,2,0),'Loại N: lỗ trống dẫn đầu','D′ ≈ D_p · μ′ ≈ −μ_p','rose',NA('b6_6',.6,.7,.93,1),80,-80);}
    if(T>=c('b6_7').start&&!intr)stat('Hạt thiểu số lái · đa số theo','quy tắc hạt thiểu số',NA('b6_7',.1,.25,.93,1));
    if(intr)stat('bán dẫn thuần: μ′ = 0','không ai là thiểu số',NA('b6_7',.5,.62,.95,1));}
}});

/* ===== b7: bốn bài toán ===== */
ACTS.push({id:'b7',from:'b7_1',to:'b7_8',
cam:CK([['b7_1',[0,3.8,12],[0,1.6,0],[0,3.6,11.5],[0,1.6,0]],['b7_2',[0,3.4,11],[0,1.6,0],[0,3.4,11],[0,1.6,0]],['b7_3',[0,3.6,11.5],[0,1.7,0],[0,3.6,11.5],[0,1.7,0]],['b7_4',[0,3.6,12],[0,1.6,0],[0,3.4,11.5],[0,1.6,0]],['b7_5',[0,3.4,11.5],[0,1.5,0],[0,3.4,11.5],[0,1.5,0]],['b7_6',[0,4.2,12.5],[0,1.4,0],[0,4.2,12.5],[0,1.4,0]],['b7_7',[0,3.8,12.5],[0,1.7,0],[0,3.6,12],[0,1.7,0]],['b7_8',[0,3.8,12.5],[0,1.7,0],[0,3.8,12.5],[0,1.7,0]]]),
build(g){const S={};S.R1=Land({x0:-6.5,x1:6.5,n:130,zw:2,yb:0,color:0x0369a1,opacity:.6,edge:0x7dd3fc});g.add(S.R1.group);S.R2=Land({x0:-6.5,x1:6.5,n:130,zw:2,yb:0,color:0xf59e0b,opacity:.3,edge:0xfbbf24});g.add(S.R2.group);
  S.lamp=Sun(g,0,5,0,.5);LB(g,'đèn','#fde68a',.45,1,5.1);S.ms=M(g,40,COL.e,.1,2.6);S.cl=box(13,.04,.1,0xfde047);g.add(S.cl);S.cll=LB(g,'mức trần g′τ','#fde68a',.5,5.6,3.3);
  S.p1=bar(3.2,0xfde047,.05);S.p3=bar(3.2,0xfde047,.05);g.add(S.p1,S.p3);S.pl1=LB(g,'L · 36,8%','#fde68a',.5,0,3.5);S.pl3=LB(g,'3L · 5%','#fde68a',.5,0,3.5);S.wk=M(g,3,COL.e,.15,3.4);S.t1=LB(g,'τ = 5 µs → L ≈ 132 µm','#7dd3fc',.5,0,3.6);S.t2=LB(g,'τ = 0,5 µs → L ≈ 42 µm','#fda4af',.5,0,3.6);return S;},
update(S,u,t){const c=id=>cue(id);const id=['b7_1','b7_2','b7_3','b7_4','b7_5','b7_6','b7_7','b7_8'];const cur=id.filter(k=>T>=c(k).start-.05).pop()||'b7_1';
  const lampOn=(a)=>{S.lamp.s.material.emissiveIntensity=.2+1.1*a;S.lamp.gl.material.opacity=.8*a;S.lamp.s.visible=true;};
  S.cl.visible=S.cll.visible=false;S.p1.visible=S.p3.visible=S.pl1.visible=S.pl3.visible=false;S.R2.group.visible=false;S.wk.forEach(m=>m.visible=false);S.ms.forEach(m=>m.visible=false);S.t1.visible=S.t2.visible=false;S.R1.group.position.z=0;S.R2.group.position.z=0;S.lamp.s.position.set(0,5,0);S.lamp.gl.position.set(0,5,0);
  const dots=(H,N)=>S.ms.forEach((m,i)=>{const x=-6.2+rnd(i,1)*12.4,y=.12+rnd(i,2)*Math.max(.05,H-.25),r=i/N;m.position.set(x+Math.sin(t*1.5+i)*.08,y,(rnd(i,3)-.5)*1.4);plainGlow(m);const lim=N*H/3;if(i<lim-1)setMarble(m,1);else if(i<lim)dieFx(m,lim-i<1?1-(lim-i):0,1);else setMarble(m,0);});
  const flat=H=>S.R1.update(()=>H);
  if(cur==='b7_1'){const off=K('b7_1',.85,.97);lampOn(1-off);flat(3);dots(3,40);pin(0,V3(0,2.2,1),'δn(0) = g′τ','chiếu đều tới ổn định','amber',NA('b7_1',.2,.35,.93,1),-120,-30);if(off>.1)stat('t = 0: TẮT ĐÈN','',.95*off);}
  else if(cur==='b7_2'){const uu=4.6*K('b7_2',.1,.95),H=3*Math.exp(-uu);lampOn(0);flat(H);dots(H,40);pin(0,V3(0,H+.3,1),'δn(t) = δn(0) · e^(−t/τ)','đều theo x · E = 0 · g′ = 0','amber',NA('b7_2',.1,.25,.93,1),-100,-60);const lab=uu>=4.6?'4,6τ · còn 1%':uu>=3?'3τ · còn 5%':uu>=1?'1τ · còn 36,8%':null;if(lab&&T>=c('b7_2').start+c('b7_2').dur*.45)stat(lab,'',.95);}
  else if(cur==='b7_3'){const uu=4*K('b7_3',.1,.85),H=3*(1-Math.exp(-uu));lampOn(1);flat(H);dots(H,40);S.cl.visible=S.cll.visible=true;S.cl.position.set(0,3,1);pin(0,V3(0,H+.3,1),'bật đèn: δn tăng dần','','green',NA('b7_3',.1,.25,.93,1),-100,-60);if(T>=c('b7_3').start+c('b7_3').dur*.6)stat('δn → g′ · τ','bật đi lên · tắt đi về 0 · cùng τ',K('b7_3',.6,.75));}
  else if(cur==='b7_4'||cur==='b7_5'){const L=2.2;lampOn(1);S.lamp.s.position.set(-6.5,3.6,0);S.lamp.gl.position.set(-6.5,3.6,0);S.R1.update(x=>3*Math.exp(-(x+6.5)/L)+.02);
    S.ms.forEach((m,i)=>{const x=-6.5-L*Math.log(rnd(i,1)*.97+.03);const y=(3*Math.exp(-(x+6.5)/L))*(.15+.8*rnd(i,2));m.position.set(Math.min(x,6.3),y,(rnd(i,3)-.5)*1.4);plainGlow(m);setMarble(m,x<6.3?1:0);});
    S.p1.visible=S.p3.visible=S.pl1.visible=S.pl3.visible=T>=c('b7_4').start+c('b7_4').dur*.55;S.p1.position.set(-6.5+L,0,1.1);S.p3.position.set(-6.5+3*L,0,1.1);S.pl1.position.set(-6.5+L,3.7,1.1);S.pl3.position.set(-6.5+3*L,3.7,1.1);S.p1.scale.y=S.p3.scale.y=3.3;
    if(cur==='b7_4'){pin(0,V3(-5.8,2.4,1),'một đầu x = 0 được chiếu','trạng thái dừng','amber',NA('b7_4',.1,.25,.5,.6),90,-30);stat('L = √(Dₙ · τ_n0)','δn(x) = δn₀ · e^(−x/L)',NA('b7_4',.45,.6,.95,1));}
    else{S.wk.forEach((m,j)=>{m.visible=true;const d=[.6,1,1.9][j]*L,ph=((t*.3+j*.31)%1);const x=-6.5+Math.min(1,ph/.7)*d;m.position.set(x,3*Math.exp(-(x+6.5)/L)*.6+.35+Math.sin(t*4+j)*.06,.2*j-.2);plainGlow(m);if(ph<.7)setMarble(m,1);else if(ph<.85)dieFx(m,(ph-.7)/.15,1);else setMarble(m,0);});
      pin(0,V3(-2.5,1.8,1.1),'L = quãng đường TB trước khi tái hợp','','green',NA('b7_5',.15,.3,.93,1),70,-80);stat('quá vài L ⇒ coi như hết hạt dư','loang nhanh + sống lâu → đi xa',NA('b7_5',.6,.75,.95,1));}}
  else if(cur==='b7_6'){lampOn(1);S.lamp.s.position.set(-6.5,3.6,0);S.lamp.gl.position.set(-6.5,3.6,0);S.R1.group.position.z=-1.6;S.R2.group.position.z=1.6;S.R2.group.visible=true;S.R2.mat.color.setHex(0x0369a1);S.R2.mat.opacity=.6;S.R1.update(x=>3*Math.exp(-(x+6.5)/2.2)+.02);S.R2.update(x=>3*Math.exp(-(x+6.5)/.7)+.02);
    S.t1.visible=S.t2.visible=true;S.t1.position.set(2.4,3.4,-1.6);S.t2.position.set(-1.8,1.9,1.6);stat('L ∝ √τ','τ giảm 10 lần → L chỉ giảm √10 ≈ 3,2 lần',NA('b7_6',.55,.7,.95,1));}
  else{S.R2.mat.color.setHex(0xf59e0b);S.R2.mat.opacity=.3;lampOn(0);const sp=cur==='b7_8';const tp=sp?.8+3.6*K('b7_8',.05,.95):.3+3.4*K('b7_7',.1,.95),D=.35,tau=2;const A=1.9/Math.sqrt(tp);const sg=Math.sqrt(2*D*tp);const dec=Math.exp(-tp/tau);
    S.R1.update(x=>A*(sp?dec:1)*Math.exp(-x*x/(4*D*tp))+.02);
    if(sp){S.R2.group.visible=true;S.R2.update(x=>A*Math.exp(-x*x/(4*D*tp))+.02);}
    S.ms.forEach((m,i)=>{const x=clamp2(sg*gz(i),-6.3,6.3);const hh=A*Math.exp(-x*x/(4*D*tp));m.position.set(x,hh*(.15+.75*rnd(i,2)),(rnd(i,3)-.5)*1.4);plainGlow(m);const lim=sp?40*dec:40,rk=(i*7)%40;if(rk<lim-1)setMarble(m,1);else if(rk<lim)dieFx(m,1-(lim-rk),1);else setMarble(m,0);});
    if(!sp){pin(0,V3(0,A+.2,1),'đỉnh ∝ 1/√t · thấp xuống','','amber',NA('b7_7',.2,.35,.6,.7),-90,-40);pin(1,V3(sg*1.5,.6,1),'bề rộng ∝ √t','','green',NA('b7_7',.45,.6,.93,1),90,-50);stat('xung Gauss: N/√(4πDt) · e^(−x²/4Dt) · e^(−t/τ)','vừa loang vừa tắt',NA('b7_7',.65,.78,.95,1));}
    else{pin(0,V3(0,A+.3,1),'vùng vàng: chỉ loang · hạt còn nguyên','','amber',NA('b7_8',.1,.25,.55,.65),-100,-30);pin(1,V3(0,A*dec*.6,1),'vùng xanh: mất hạt thật','nhờ thừa số e^(−t/τ)','',NA('b7_8',.35,.5,.93,1),100,-20);stat('Tổng hạt = N · e^(−t/τ)','',NA('b7_8',.65,.78,.95,1));}}
}});
