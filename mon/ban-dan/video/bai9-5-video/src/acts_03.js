/* ===== ACT b9: Dòng sinh khi phân cực ngược ===== */
ACTS.push({id:'b9',from:'b9_1',to:'b9_4',
cam(){return camT([['b9_1',0,[0,3.2,13],[0,1.3,0],40],['b9_1',1,[0,3.2,13],[0,1.3,0],40],['b9_2',0,[0,2.8,9.5],[0,1.3,0],40],['b9_2',1,[0,2.8,9],[0,1.3,0],40],['b9_3',0,[0,2.9,10],[0,1.3,0],40],['b9_3',1,[0,3,11.5],[0,1.3,0],40],['b9_4',0,[0,3,11.5],[0,1.3,0],40],['b9_4',1,[0,3.2,12.5],[0,1.3,0],42]]);},
build(g){const S={};S.h=Hall(g,{N:26});S.bat=Battery();mk(g,S.bat,-7.2,1.1,2.2);S.bat.rotation.z=Math.PI;S.bat.scale.setScalar(.9);S.lh=LB(g,'Vùng n','#7dd3fc',.5,-4.6,2.9);LB(g,'Vùng p','#fda4af',.5,4.6,2.9);S.tags=['Sinh trong vùng nghèo','Tái hợp trong vùng nghèo','Phun mức cao'].map((x,i)=>LB(g,x,'#fde68a',.5,-5.4+i*5.4,4.3));return S;},
update(S,u,t){const c=id=>cue(id),h=S.h;h.mode=0;h.vis=1;
  h.W=T<c('b9_3').start?(T<c('b9_2').start?1.4:1.4):lerp(1.4,2.6,easeInOut(K('b9_3',.1,1)))+(T>=c('b9_4').start?lerp(0,.5,K('b9_4',0,1)):0);
  h.rate=T<c('b9_2').start?.1:(T<c('b9_3').start?.6:.35+.65*(h.W-1.4)/1.7);h.F=T<c('b9_2').start?.3:.7;h.frame(t);
  S.tags.forEach((l,i)=>{const a=K('b9_1',.15+i*.22,.3+i*.22)*(1-K('b9_1',.93,1));l.visible=a>.02;l.material.opacity=a;});
  pin(0,V3(0,2.3,0),'Hành lang trống','điện trường quét sạch hạt tải','amber',K('b9_2',.1,.3)*(1-K('b9_2',.93,1)),0,-90);pin(1,V3(0,.9,1.2),'Bẫy đẻ từng cặp e – lỗ','','rose',K('b9_2',.5,.7)*(1-K('b9_2',.93,1)),80,60);
  pin(0,V3(h.W*1.05,2.2,1.2),'Điện trường tách cặp','quét hai bạn về hai phía','green',K('b9_3',.15,.35)*(1-K('b9_3',.93,1)),90,-60);
  if(T>=c('b9_3').start+c('b9_3').dur*.55&&T<c('b9_4').start)stat('J_gen ∝ W ∝ √(V_bi + V_R)','hành lang nở ra → thêm bẫy',K('b9_3',.55,.7));
  if(T>=c('b9_4').start+c('b9_4').dur*.2)stat(T<c('b9_4').start+c('b9_4').dur*.65?'5 V ngược: dòng sinh ≈ 7000 × I_s':'25 V ngược: gấp đôi nữa',T<c('b9_4').start+c('b9_4').dur*.65?'dòng ngược thật không bão hòa phẳng':'W tăng → dòng sinh tăng',K('b9_4',.2,.32));
}});

/* ===== ACT b10: Tái hợp khi phân cực thuận ===== */
ACTS.push({id:'b10',from:'b10_1',to:'b10_4',
cam(){return camT([['b10_1',0,[0,2.9,9],[0,1.3,0],40],['b10_1',1,[0,2.9,9],[0,1.3,0],40],['b10_2',0,[0,2.8,8.5],[0,1.3,0],40],['b10_2',1,[0,2.8,8.5],[0,1.3,0],40],['b10_3',0,[0,3,10.5],[0,1.3,0],40],['b10_3',1,[0,3,10.5],[0,1.3,0],40],['b10_4',0,[0,3,10.5],[0,1.3,0],40],['b10_4',1,[0,3,10.5],[0,1.3,0],40]]);},
build(g){const S={};S.h=Hall(g,{N:26});S.bat=Battery();mk(g,S.bat,-7.2,1.1,2.2);S.bat.scale.setScalar(.9);LB(g,'Vùng n','#7dd3fc',.5,-4.6,2.9);LB(g,'Vùng p','#fda4af',.5,4.6,2.9);return S;},
update(S,u,t){const c=id=>cue(id),h=S.h;h.mode=1;h.vis=1;h.W=.9;h.F=.15;h.rate=1;
  h.pass=T<c('b10_4').start?.3:lerp(.12,.9,easeInOut(K('b10_4',.1,.8)));h.frame(t);
  pin(0,V3(0,2.2,1),'Phun vào hành lang','e từ n · lỗ từ p','',K('b10_1',.2,.4)*(1-K('b10_1',.93,1)),0,-80);pin(1,V3(0,.8,1.2),'Tái hợp mạnh nhất ở giữa','','rose',K('b10_1',.55,.75)*(1-K('b10_1',.93,1)),90,60);
  pin(0,V3(0,1.2,1.2),'Dòng bị mất phải được cấp thêm','','amber',K('b10_2',.15,.35)*(1-K('b10_2',.93,1)),90,-80);
  if(T>=c('b10_2').start+c('b10_2').dur*.45&&T<c('b10_3').start)stat('e^(Va / 2Vt)','chỉ còn một nửa số mũ',K('b10_2',.45,.6));
  if(T>=c('b10_3').start)stat(T<c('b10_4').start?'n · 60 mV → ×10':(K('b10_4',.1,.4)<1?'Dưới 0,39 V · n ≈ 2 · tái hợp':'Trên 0,39 V · n ≈ 1 · khuếch tán'),T<c('b10_4').start?'n từ 1 đến 2':'điểm giao nhau ≈ 0,39 V',T<c('b10_4').start?K('b10_3',.35,.5):K('b10_4',.05,.15));
}});

/* ===== ACT b11: Phun mức cao và ba vùng ===== */
ACTS.push({id:'b11',from:'b11_1',to:'b11_4',
cam(){return camT([['b11_1',0,[2.5,3.2,11],[2.2,.7,0],40],['b11_1',1,[2.5,3.2,11],[2.2,.7,0],40],['b11_2',0,[2.5,3.2,11],[2.2,.7,0],40],['b11_2',1,[2.5,3.2,11],[2.2,.7,0],40],['b11_3',0,[2,3.2,11.5],[1.5,.7,0],40],['b11_3',1,[2,3.2,11.5],[1.5,.7,0],40],
 ['b11_4',0,[-17,2.8,9.5],[-17,1.2,0],40],['b11_4',.28,[-17,2.8,9.5],[-17,1.2,0],40],['b11_4',.4,[-.5,2.8,10.5],[-.5,1.1,0],40],['b11_4',.62,[-.5,2.8,10.5],[-.5,1.1,0],40],['b11_4',.74,[17.5,2.8,10],[17.5,1.4,0],40],['b11_4',1,[17.5,2.8,10],[17.5,1.4,0],40]]);},
build(g){const S={};S.sg=new THREE.Group();g.add(S.sg);S.step=Step(S.sg,{nH:50,nS:130,nSea:120});S.zones=new THREE.Group();g.add(S.zones);
  S.z1=new THREE.Group();S.zones.add(S.z1);S.z1.position.set(-17,0,0);S.h1=Hall(S.z1,{N:16});S.h1.W=.9;S.h1.mode=1;S.h1.F=.1;S.h1.pass=.2;S.z1.scale.setScalar(1);
  S.z2=new THREE.Group();S.zones.add(S.z2);S.z2.position.set(-1,0,0);S.s2=Step(S.z2,{nB:20,nSea:80,nH:30,nS:60});S.z2.scale.setScalar(.8);
  S.z3=new THREE.Group();S.zones.add(S.z3);S.z3.position.set(16,0,0);S.s3=Step(S.z3,{nB:20,nSea:60,nH:30,nS:90});S.z3.scale.setScalar(.8);S.rs=Resistor(1.8);S.rs.position.set(19,3.2,1.5);S.zones.add(S.rs);S.rs.scale.setScalar(1.2);
  S.zl=['Tái hợp · n ≈ 2','Khuếch tán lý tưởng · n ≈ 1','Mức cao + r_s'].map((x,i)=>LB(S.zones,x,'#fde68a',.55,-17+i*17,3.9));return S;},
update(S,u,t){const c=id=>cue(id),st=S.step;const z=T>=c('b11_4').start-.3;S.sg.visible=!z;S.zones.visible=z;
  if(!z){const f3=T>=c('b11_3').start;st.H=f3?lerp(.3,.02,easeInOut(K('b11_3',.1,.6))):.3;st.kT=.5;st.mode=0;st.Lp=T<c('b11_1').start+1?2.2:lerp(2.2,4,K('b11_1',.1,.8));st.flow=lerp(.3,1,K('b11_1',.05,.9));st.hop=1;st.seaN=T<c('b11_2').start?lerp(1,.5,easeInOut(K('b11_1',.3,1))):.5;st.vis=1;st.frame(t);}
  pin(0,V3(2.8,.7,0),'Kẻ lạ ≈ dân bản địa','phun mức thấp sụp đổ','rose',K('b11_1',.4,.6)*(1-K('b11_2',0,.1)),0,-110);
  if(T>=c('b11_2').start&&T<c('b11_3').start)stat('Δn = Δp ≈ n_i · e^(Va / 2Vt)','đường dốc thoải xuống lần nữa',K('b11_2',.35,.5));
  if(T>=c('b11_3').start&&T<c('b11_4').start)stat('V_a ≈ 0,695 V = V_bi','hàng rào gần như bị xóa sạch',K('b11_3',.3,.45));
  if(z){S.h1.vis=1;S.h1.frame(t);const k=z?1:0;S.s2.H=.3;S.s2.flow=.6;S.s2.kT=.5;S.s2.Lp=2.2;S.s2.vis=1;S.s2.hop=1;S.s2.seaN=1;S.s2.frame(t);S.s3.H=.04;S.s3.flow=1;S.s3.Lp=3.5;S.s3.kT=.5;S.s3.seaN=.5;S.s3.vis=1;S.s3.hop=1;S.s3.frame(t);
    S.rs.userData.hot.material.opacity=.3+.4*Math.abs(Math.sin(t*3));}
}});

/* ===== ACT b12: Tín hiệu nhỏ, r_d ===== */
ACTS.push({id:'b12',from:'b12_1',to:'b12_5',
cam(){return camT([['b12_1',0,[1.5,3.2,12],[1.5,.8,0],40],['b12_1',1,[1.5,3.2,12],[1.5,.8,0],40],['b12_2',0,[1.5,3.2,12],[1.5,.8,0],40],['b12_2',1,[1.5,3.2,12],[1.5,.8,0],40],['b12_3',0,[1.5,3.2,12],[1.5,.8,0],40],['b12_3',1,[1.5,3.2,12],[1.5,.8,0],40],
 ['b12_4',0,[1.5,2.6,15],[1.5,1.1,0],40],['b12_4',1,[1.5,2.6,15],[1.5,1.1,0],40],['b12_5',0,[0,2.4,10],[0,1.4,0],40],['b12_5',1,[0,2.4,10],[0,1.4,0],40]]);},
build(g){const S={};S.a=new THREE.Group();g.add(S.a);S.sa=Step(S.a,{nH:40,nS:100});S.b=new THREE.Group();g.add(S.b);S.sb=Step(S.b,{nH:40,nS:100});
  S.cmp=new THREE.Group();g.add(S.cmp);S.rb=Resistor(5.2);S.rb.position.set(-3,1.6,0);S.cmp.add(S.rb);S.rd=Resistor(.5);S.rd.position.set(4.2,1.6,0);S.cmp.add(S.rd);LB(S.cmp,'R_DC = 680 Ω','#fda4af',.55,-3,3.2);LB(S.cmp,'r_d = 25,9 Ω','#86efac',.55,4.2,3.2);mk(S.cmp,box(14,.2,3,0x1f2a3a,{metalness:.5}),0,.1,0);
  S.knob=Knob();mk(g,S.knob,-5.8,3.6,1.5);S.knob.scale.setScalar(.7);return S;},
update(S,u,t){const c=id=>cue(id);const dual=T>=c('b12_4').start&&T<c('b12_5').start-.2,cmp=T>=c('b12_5').start-.2;S.cmp.visible=cmp;S.knob.visible=!cmp;
  const w=Math.sin(t*2.4),amp=T<c('b12_2').start?0:1,H0=.34;
  S.a.visible=!cmp;S.b.visible=dual;S.a.scale.setScalar(dual?.62:1);S.a.position.set(dual?0:0,dual?2.1:0,0);S.b.scale.setScalar(.62);S.b.position.set(0,-1.35,0);
  const wig=T<c('b12_1').start+c('b12_1').dur*.35?0:1;
  S.sa.H=H0+.1*w*wig;S.sa.flow=(dual?.85:.55)*Math.exp(-3*.1*w*wig*1.0*.7)*0+(dual?.8:.55)*(1+.45*-w*wig);S.sa.flow=cl(S.sa.flow,.05,1);S.sa.kT=.5;S.sa.mode=0;S.sa.Lp=2.2;S.sa.hop=1;S.sa.seaN=1;S.sa.vis=1;if(!cmp)S.sa.frame(t);
  S.sb.H=H0+.1*w*wig;S.sb.flow=cl(.08*(1-.45*w),.02,1);S.sb.kT=.5;S.sb.mode=0;S.sb.Lp=2.2;S.sb.hop=1;S.sb.seaN=1;S.sb.vis=1;if(dual)S.sb.frame(t);
  S.knob.setAng(1.0+.12*w*wig);
  pin(0,V3(-5.8,4.8,1.5),'V_0 một chiều','giữ độ cao đập','amber',K('b12_1',.15,.3)*(1-K('b12_1',.93,1)),30,-10);pin(1,V3(.1,H0+.7,0),'v_d xoay chiều bé','đập rung nhẹ','rose',K('b12_1',.55,.75)*(1-K('b12_1',.93,1)),70,-80);
  pin(0,V3(1.5,2.4,0),'Áp rung → dòng rung theo','','green',K('b12_2',.2,.4)*(1-K('b12_2',.93,1)),-30,-70);
  if(T>=c('b12_2').start+c('b12_2').dur*.5&&T<c('b12_3').start)stat('r_d = ΔV / ΔI','nghịch đảo độ dốc tại điểm làm việc',K('b12_2',.5,.65));
  if(T>=c('b12_3').start&&T<c('b12_4').start)stat('r_d = V_t / I_DQ','25,9 mV / 1 mA = 25,9 Ω',K('b12_3',.3,.45));
  if(dual){pin(0,V3(-3,3.3,0),'1 mA · r_d = 25,9 Ω','dòng rung mạnh','green',K('b12_4',.25,.4)*(1-K('b12_4',.93,1)),-10,-30);pin(1,V3(-3,-.6,0),'0,1 mA · r_d = 259 Ω','dòng rung nhẹ','rose',K('b12_4',.6,.75)*(1-K('b12_4',.93,1)),-10,-30);}
  if(cmp){S.rb.userData.hot.material.opacity=0;stat('R_DC ≈ 26 × r_d','không được nhầm hai khái niệm',K('b12_5',.45,.6));}
}});
