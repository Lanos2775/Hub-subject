/* ===== b3: Poisson — điện trường và thế trong vùng nghèo ===== */
ACTS.push({id:'b3',from:'b3_1',to:'b3_5',
cam(){return camT([['b3_1',0,[0,3.6,12.5],[0,1.4,0],40],['b3_1',1,[0,3.4,11.5],[0,1.2,0],40],['b3_2',0,[0,3.2,11],[0,1.2,0],40],['b3_2',1,[0,3.2,10.5],[0,1.2,0],40],['b3_3',0,[0,3.2,11.5],[.3,1.2,0],40],['b3_3',1,[.3,3.2,11.5],[.3,1.2,0],40],['b3_4',0,[.3,3.2,11.5],[.3,1.2,0],40],['b3_4',1,[.3,3.2,11.5],[.3,1.2,0],40],
 ['b3_5',0,[0,4,13.5],[0,2.4,0],40],['b3_5',1,[0,4,13.5],[0,2.4,0],40]]);},
build(g){const S={};S.pn=PN(g,{});LB(g,'n','#7dd3fc',.7,-6,2.9);LB(g,'p','#fda4af',.7,6,2.9);return S;},
update(S,u,t){const c=id=>cue(id),pn=S.pn;pn.vis=1;pn.grow=1;pn.nI=12;pn.dif=0;pn.shape=1;pn.heat=1;
  const asym=T>=c('b3_3').start-.1;const k=asym?easeInOut(K('b3_3',0,.3)):0;pn.xn=lerp(1.4,2.7,k);pn.xp=lerp(1.4,.5,k);
  pn.E=T<c('b3_2').start?0:(T<c('b3_3').start?easeInOut(K('b3_2',.15,.7)):1);pn.Emul=1;
  pn.rib=T>=c('b3_5').start-.2?1:0;pn.Vb=1.2*easeInOut(K('b3_5',.05,.5));pn.fermi=0;pn.frame(t);
  pin(0,V3(-.7,1.1,1.2),'Điện tích (ion cố định)','','amber',NA('b3_1',.3,.45,.9,1),-110,-70);pin(1,V3(0,1.2,1.4),'→ điện trường → thế','Poisson','green',NA('b3_1',.6,.75,.95,1),70,-90);
  pin(0,V3(-2.2,.9,1.4),'Lớp ion dương: mật độ đều','','amber',NA('b3_2',.1,.25,.45,.55),-70,-90);pin(1,V3(.3,1.3,1.4),'Điện trường: dài nhất ở giữa','cực đại tại tiếp giáp','green',NA('b3_2',.55,.75,.95,1),90,-100);
  pin(0,V3(-1.2,1.9,1.1),'12 ion dương · trải dài','pha tạp nhẹ','amber',NA('b3_3',.3,.5,.9,1),-120,-60);pin(1,V3(.3,1.9,1.1),'12 ion âm · dồn lại','pha tạp nặng','',NA('b3_3',.55,.7,.9,1),110,-60);
  if(T>=c('b3_4').start)stat('x_p / x_n = N_d / N_a','vùng nghèo lấn sâu vào phía nhẹ',K('b3_4',.35,.5)*(1-K('b3_4',.93,1)));
  pin(0,V3(0,3.3+.8,0),'Thế: đường cong bậc hai','tại mép = V_bi','amber',NA('b3_5',.45,.65,.95,1),0,-80);
  if(T>=c('b3_5').start+c('b3_5').dur*.55)stat('V_bi = ½ · E_max · W','= diện tích tam giác điện trường',K('b3_5',.55,.7));
}});

/* ===== b4: Bề rộng vùng nghèo ===== */
ACTS.push({id:'b4',from:'b4_1',to:'b4_5',
cam(){return camT([['b4_1',0,[0,3.4,13],[0,1.3,0],40],['b4_1',1,[0,3.4,13],[0,1.3,0],40],['b4_2',0,[0,3.4,10],[0,1.3,0],40],['b4_2',1,[0,3.2,9],[0,1.2,0],40],['b4_3',0,[0,3.2,9],[0,1.2,0],40],['b4_3',1,[0,3.2,9],[0,1.2,0],40],['b4_4',0,[0,3.2,9.5],[0,1.2,0],40],['b4_4',1,[0,3.2,9.5],[0,1.2,0],40],['b4_5',0,[0,3.2,10.5],[0,1.2,0],40],['b4_5',1,[0,3.4,12],[0,1.2,0],40]]);},
build(g){const S={};S.pn=PN(g,{nI:12});S.ms=new THREE.Group();g.add(S.ms);S.br=bar(1,0xfde68a,.06);S.br.rotation.z=-Math.PI/2;S.ms.add(S.br);S.ms.position.y=2.9;[0,1].forEach(i=>{const p=bar(.5,0xfde68a,.06);p.position.set(0,-.5,0);S.ms.add(p);S['p'+i]=p;});
  S.hair=new THREE.Group();g.add(S.hair);const hr=cyl(.1,.1,6,0x3b2f2a,{metalness:.1,roughness:.9});hr.rotation.z=Math.PI/2;S.hair.add(hr);LB(S.hair,'sợi tóc ≈ 100 µm','#d6c3b0',.45,0,.6);S.hair.position.set(0,-.4,2.4);return S;},
update(S,u,t){const c=id=>cue(id),pn=S.pn;pn.vis=1;pn.grow=1;pn.nI=12;pn.dif=0;pn.shape=1;pn.xn=3.6;pn.xp=.36;pn.E=1;pn.Emul=1;pn.heat=1;pn.frame(t);
  const W=pn.xn+pn.xp;S.br.scale.y=W;S.br.position.x=-pn.xn;S.p0.position.x=-pn.xn;S.p1.position.x=pn.xp;S.ms.visible=T>=c('b4_2').start-.3;S.hair.visible=T>=c('b4_2').start+c('b4_2').dur*.6&&T<c('b4_3').start;
  pin(0,V3(0,2.9,0),'W = √( 2ε·V_bi/e · (N_a+N_d)/(N_a·N_d) )','','amber',NA('b4_1',.35,.55,.95,1),0,-70);
  if(T>=c('b4_2').start&&T<c('b4_3').start)stat('W ≈ 0,951 µm','Si · N_a = 10¹⁶ · N_d = 10¹⁵',K('b4_2',.45,.6));
  pin(0,V3(-2,1.6,1.3),'x_n = 0,864 µm','phía n (nhẹ)','',NA('b4_3',.15,.35,.93,1),-80,-80);pin(1,V3(.2,1.6,1.3),'x_p = 0,0864 µm','phía p (nặng)','rose',NA('b4_3',.4,.6,.93,1),100,-80);
  if(T>=c('b4_3').start+c('b4_3').dur*.6&&T<c('b4_4').start)stat('Tỉ lệ 10 : 1','phía nhẹ chiếm gần hết',K('b4_3',.6,.75));
  pin(0,V3(0,1.3,1.4),'E_max tại tiếp giáp','','rose',NA('b4_4',.1,.3,.93,1),100,-90);
  if(T>=c('b4_4').start+c('b4_4').dur*.35&&T<c('b4_5').start)stat('E_max ≈ 1,34×10⁴ V/cm','= 2V_bi / W',K('b4_4',.35,.5));
  pin(0,V3(0,.9,0),'Không có hạt tải di động','→ không có dòng trôi','green',K('b4_5',.2,.4),0,70);
}});

/* ===== b5: Phân cực ngược ===== */
ACTS.push({id:'b5',from:'b5_1',to:'b5_5',
cam(){return camT([['b5_1',0,[0,4.2,14.5],[0,2.4,0],40],['b5_1',1,[0,4.2,14.5],[0,2.4,0],40],['b5_2',0,[0,3.8,14],[0,2.2,0],40],['b5_2',1,[0,3.6,14.5],[0,2.1,0],40],['b5_3',0,[0,3.6,14.5],[0,2.1,0],40],['b5_3',1,[0,3.6,14.5],[0,2.1,0],40],['b5_4',0,[0,3.6,14.5],[0,2.1,0],40],['b5_4',1,[0,3.6,14.5],[0,2.1,0],40],['b5_5',0,[0,3.6,14.5],[0,2.1,0],40],['b5_5',1,[0,3.6,14.5],[0,2.1,0],40]]);},
build(g){const S={};S.pn=PN(g,{});S.pn.rg.position.y=3.0;S.bat=Battery();S.bat.scale.setScalar(.8);mk(g,S.bat,0,.2,3.2);
  S.w1=Wire([[-.1,.95,3.2],[-3.5,.95,3.2],[-3.5,.95,1.25]]);S.w2=Wire([[.1,-.35,3.2],[3.5,-.35,3.2],[3.5,.6,1.25]]);g.add(S.w1,S.w2);
  LB(g,'n  (+)','#7dd3fc',.5,-6,2.9);LB(g,'p  (−)','#fda4af',.5,6,2.9);return S;},
update(S,u,t){const c=id=>cue(id),pn=S.pn;
  const VR=T<c('b5_2').start?lerp(0,1,easeInOut(K('b5_1',.2,.9))):(T<c('b5_3').start?lerp(1,3,easeInOut(K('b5_2',.1,.8))):(T<c('b5_4').start?lerp(3,4,K('b5_3',.2,.8)):lerp(4,5,easeInOut(K('b5_4',.1,.5)))));
  const f=Math.sqrt((.635+VR)/.635),fe=T<c('b5_2').start?1:f;
  pn.vis=1;pn.grow=1;pn.nI=12;pn.dif=0;pn.shape=1;pn.heat=1;pn.xn=.9*fe;pn.xp=.9*fe;pn.E=1;pn.Emul=.5+.5*fe/2;
  pn.rib=1;pn.Vb=.6+.65*VR;pn.fermi=K('b5_1',.2,.4);pn.fyL=-.3;pn.fyR=pn.Vb-1.5;pn.frame(t);
  S.bat.userData.plus.position.y=1.1;
  pin(0,V3(0,1.2,0),'V_R = '+VR.toFixed(1).replace('.',',')+' V','','rose',NA('b5_1',.05,.15,.97,1)+K('b5_2',0,.1)*NA('b5_5',0,.1,.97,1)*1,0,0);
  pin(1,V3(0,3.0+pn.fyL+.2,0),'Hai mức Fermi tách nhau e·V_R','','amber',NA('b5_1',.5,.7,.95,1),0,-100);
  pin(2,V3(-pn.xn,1.1,1.3),'Lộ thêm ion → vùng nghèo rộng ra','','rose',NA('b5_2',.4,.6,.95,1),-100,-80);
  pin(1,V3(pn.xp,1.5,1.3),'W ∝ √(V_bi + V_R)','E_max cũng tăng','green',NA('b5_3',.4,.6,.95,1),90,-80);
  if(T>=c('b5_4').start+c('b5_4').dur*.2&&T<c('b5_5').start)stat('0,95 → 2,83 µm','gấp ~3 lần ở V_R = 5 V',K('b5_4',.2,.35));
  if(T>=c('b5_5').start+c('b5_5').dur*.55)stat('N_d ≈ 8,4×10¹⁵ cm⁻³','E_max = 2,5×10⁵ V/cm ở 25 V',K('b5_5',.55,.7));
}});
