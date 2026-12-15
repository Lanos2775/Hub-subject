const VBI=.7,hOf=Va=>Math.max(.05,(VBI-Va)*SC),fOf=Va=>{const x=cl((Va-.3)/.4);return (Math.exp(3.5*x)-1)/(Math.exp(3.5)-1);};
function Arrow(color=0x4ade80){const G=new THREE.Group();const sh=cyl(.09,.09,1,color,{metalness:.1});sh.rotation.z=Math.PI/2;sh.position.x=.5;G.add(sh);const hd=new THREE.Mesh(new THREE.ConeGeometry(.22,.5,12),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.4}));hd.rotation.z=-Math.PI/2;G.add(hd);G.userData={sh,hd};G.setLen=l=>{sh.scale.y=l;sh.position.x=l/2;hd.position.x=l+.2;};return G;}

/* ===== ACT b4: Kẻ lạ đi được bao xa ===== */
ACTS.push({id:'b4',from:'b4_1',to:'b4_5',
cam(){return camT([['b4_1',0,[2,2.6,8],[1.4,.6,0],40],['b4_1',1,[2.5,2.8,9],[2.2,.6,0],40],['b4_2',0,[3,3,10],[2.8,.5,0],40],['b4_2',1,[3.2,3,10],[3,.5,0],40],['b4_3',0,[3.8,3,9],[4,.4,0],40],['b4_3',1,[4,3,9],[4,.4,0],40],
 ['b4_4',0,[3.4,3.4,11.5],[3.4,.5,0],40],['b4_4',1,[3.4,3.4,11.5],[3.4,.5,0],40],['b4_5',0,[2.2,6.5,10],[2.4,.2,0],42],['b4_5',1,[2.2,6.8,9],[2.4,.1,0],46]]);},
build(g){const S={};S.step=Step(g,{nH:44,nS:110,nSea:120});S.poles=[1,2,3].map(k=>{const G=new THREE.Group();const b=bar(2,0xfde68a,.05);G.add(b);G.position.set(.6+2.2*k,.5,1.0);g.add(G);G.lab=LB(G,['1 L · còn 37%','2 L · còn 14%','3 L · còn 5%'][k-1],'#fde68a',.4,0,2.35);return G;});
  S.dep=glass(1,.9,2.6,AMB,.35);S.dep.position.set(0,.5,0);g.add(S.dep);S.zone=glass(6.6,.9,2.6,AMB,.18);S.zone.position.set(3.9,.7,0);g.add(S.zone);
  S.l1=LB(g,'vùng nghèo ~1 µm','#fde68a',.42,0,2.1);S.l2=LB(g,'vùng có kẻ lạ ~ vài chục µm','#fde68a',.42,4,2.1);return S;},
update(S,u,t){const c=id=>cue(id),st=S.step;st.H=.25;st.kT=.5;st.mode=0;st.Lp=2.2;st.flow=.9;st.hop=1;st.seaN=1;st.vis=1;st.frame(t);
  const a4=T>=c('b4_4').start-.3&&T<c('b4_5').start-.2;S.poles.forEach((p,i)=>{p.visible=a4;p.scale.y=.01+easeOut(K('b4_4',.1+i*.12,.25+i*.12));p.lab.material.opacity=K('b4_4',.2+i*.12,.35+i*.12);});
  const a5=T>=c('b4_5').start-.2;S.dep.visible=S.zone.visible=S.l1.visible=S.l2.visible=a5;
  pin(0,V3(.8,.5,0),'Xuất phát từ mép','','amber',K('b4_1',.15,.3)*(1-K('b4_1',.9,1)),-60,-90);pin(1,V3(2.6,.4,0),'Mỗi bạn đi một quãng ngẫu nhiên','','',K('b4_1',.55,.7)*(1-K('b4_1',.93,1)),50,-100);
  pin(0,V3(1.2,.5,0),'Sát mép: đông nghịt','','amber',K('b4_2',.15,.3)*(1-K('b4_2',.75,.85)),-80,-100);pin(1,V3(6,.4,0),'Càng xa càng thưa','giảm theo hàm mũ','rose',K('b4_2',.45,.6)*(1-K('b4_2',.93,1)),-40,-100);
  pin(0,V3(7,.4,0),'Xa tiếp giáp: về mức cân bằng','số hạng tăng vô hạn bị loại','green',K('b4_3',.35,.55)*(1-K('b4_3',.93,1)),-30,-90);
  stat(T<c('b4_4').start+c('b4_4').dur*.6?'L_p = 22,4 µm':'3 L_p = 67 µm',T<c('b4_4').start+c('b4_4').dur*.6?'√(D·τ) = √(10 × 5×10⁻⁷)':'còn lại 5%',a4?K('b4_4',.1,.2)*(1-K('b4_4',.94,1)):0);
}});

/* ===== ACT b5: Dòng và phương trình điốt ===== */
ACTS.push({id:'b5',from:'b5_1',to:'b5_5',
cam(){return camT([['b5_1',0,[2,3,10.5],[1.8,.6,0],40],['b5_1',1,[2,3,10.5],[1.8,.6,0],40],['b5_2',0,[2,3,10.5],[1.8,.6,0],40],['b5_2',1,[2,3.4,11],[1.8,.6,0],40],['b5_3',0,[2,3.4,11],[1.8,.6,0],40],['b5_3',1,[1.5,3,10],[1.2,.6,0],40],
 ['b5_4',0,[1.8,3.2,11],[1.8,.7,0],40],['b5_4',1,[1.8,3.2,11],[1.8,.7,0],40],['b5_5',0,[0,2.8,12.8],[0,1.3,0],40],['b5_5',1,[0,2.8,12.8],[0,1.3,0],40]]);},
build(g){const S={};S.sg=new THREE.Group();g.add(S.sg);S.step=Step(S.sg,{nH:40,nS:100});S.gate=glass(.12,2.4,2.6,0x4ade80,.25);S.gate.position.set(.6,1,0);S.sg.add(S.gate);S.ar=Arrow();mk(S.sg,S.ar,.7,1.7,0);
  S.tb=new THREE.Group();g.add(S.tb);const tube=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,13,24,1,true),new THREE.MeshPhysicalMaterial({color:0x93c5fd,transparent:true,opacity:.13,roughness:.1,side:THREE.DoubleSide,depthWrite:false}));tube.rotation.z=Math.PI/2;mk(S.tb,tube,0,1.3,0);
  mk(S.tb,box(.8,2.2,2.2,0xaab4c4,{metalness:.8,roughness:.3}),6.9,1.3,0);LB(S.tb,'Tiếp xúc kim loại','#e2e8f0',.4,6.9,2.8);LB(S.tb,'mép vùng nghèo','#fde68a',.4,-6,2.8);
  S.tm=[];for(let i=0;i<60;i++){const m=marble(AMB,.1,2.2);S.tb.add(m);S.tm.push(m);}S.arr2=Arrow(0xe2e8f0);S.arr2.rotation.z=0;mk(S.tb,S.arr2,-1.5,3.4,0);S.arr2.setLen(3);
  return S;},
update(S,u,t){const c=id=>cue(id),st=S.step;const tb=T>=c('b5_5').start-.3;S.sg.visible=!tb;S.tb.visible=tb;
  if(!tb){let H=.4,fl=.45;if(T>=c('b5_2').start&&T<c('b5_3').start){const k=easeInOut(K('b5_2',.1,.8));H=lerp(.45,.18,k);fl=lerp(.35,.9,k);}else if(T>=c('b5_3').start&&T<c('b5_4').start){H=.18;fl=.9;}else if(T>=c('b5_4').start){H=.25;fl=lerp(.8,.3,easeInOut(K('b5_4',.55,.9)));}
    st.H=H;st.flow=fl;st.kT=.5;st.mode=0;st.Lp=2.2;st.hop=1;st.seaN=1;st.vis=1;st.frame(t);S.ar.setLen(.4+fl*2.6);}
  pin(0,V3(2.2,.5,0),'Độ dốc ở mép','quyết định dòng','amber',K('b5_1',.2,.4)*(1-K('b5_2',0,.1)),50,-110);
  pin(0,V3(1,2.3,0),'Hạ đập → dốc gắt hơn','dòng lớn hơn','green',K('b5_2',.2,.4)*(1-K('b5_3',0,.1)),-130,-20);
  if(T>=c('b5_2').start+c('b5_2').dur*.55&&T<c('b5_3').start)stat('Đạo hàm của e^x chính là e^x','nên dòng ∝ e^(Va/Vt) − 1',K('b5_2',.55,.7));
  if(T>=c('b5_3').start&&T<c('b5_4').start)stat('I = Is · [ e^(Va/Vt) − 1 ]','phương trình điốt lý tưởng',K('b5_3',.35,.5)*(1-K('b5_3',.95,1)));
  pin(0,V3(4,.4,0),'Is ∝ n_i²','phụ thuộc vật liệu','amber',K('b5_4',.1,.25)*(1-K('b5_4',.5,.6)),-30,-110);pin(1,V3(6,.6,0),'Pha tạp nặng → Is nhỏ','','rose',K('b5_4',.6,.8)*(1-K('b5_4',.93,1)),-60,-110);
  if(tb){S.tm.forEach((m,i)=>{const sp=(t*.55+i/60)%1,x=lerp(-6,6.5,sp),xd=-6+2.8*(-Math.log(1-rnd(i,4)*.97)),am=x<xd;m.position.set(x,1.3+(rnd(i,2)-.5)*.9,(rnd(i,3)-.5)*.9);tint(m,am?AMB:COL.e);plainGlow(m);setMarble(m,1);});
    pin(0,V3(-4.5,2.2,0),'Kẻ lạ (vàng) giảm dần','','amber',K('b5_5',.25,.4)*(1-K('b5_5',.93,1)),-20,-60);pin(1,V3(3,2.2,0),'Đa số (xanh) tăng bù lại','','',K('b5_5',.45,.6)*(1-K('b5_5',.93,1)),20,-60);
    if(T>=c('b5_5').start+c('b5_5').dur*.7)stat('Tổng dòng ở mọi mặt cắt bằng nhau','',K('b5_5',.7,.85));}
}});

/* ===== ACT b6: Đặc tuyến ===== */
ACTS.push({id:'b6',from:'b6_1',to:'b6_5',
cam(){return camT([['b6_1',0,[0,3.4,13],[.4,.9,0],40],['b6_1',1,[0,3.4,13],[.4,.9,0],40],['b6_2',0,[0,3.4,13],[.4,.9,0],40],['b6_2',1,[0,3.4,13],[.4,.9,0],40],['b6_3',0,[0,3.4,13],[.4,.9,0],40],['b6_3',1,[0,3.4,13],[.4,.9,0],40],
 ['b6_4',0,[0,3.4,13],[.4,.9,0],40],['b6_4',1,[0,3.4,13],[.4,.9,0],40],['b6_5',0,[0,3.6,13.5],[.4,1,0],40],['b6_5',1,[0,3.6,13.5],[.4,1,0],40]]);},
build(g){const S={};S.step=Step(g,{nH:44,nS:100});S.kn=Knob();mk(g,S.kn,-5.4,2.3,1.5);S.kn.scale.setScalar(.75);S.ar=Arrow();mk(g,S.ar,.7,1.6,0);S.band=box(.2,.2,.2,0x4ade80);S.band.visible=false;g.add(S.band);return S;},
update(S,u,t){const c=id=>cue(id),st=S.step;let Va=.3,rev=false;
  if(T<c('b6_2').start)Va=lerp(.3,.6,easeInOut(K('b6_1',.1,.9)));else if(T<c('b6_3').start)Va=.6;else if(T<c('b6_4').start)Va=K('b6_3',0,.5)<1?lerp(.6,.679,easeInOut(K('b6_3',.35,.6))):.679;else if(T<c('b6_5').start)Va=lerp(.679,.55,easeInOut(K('b6_4',.1,.4)))+(K('b6_4',.5,1)>0?.12*easeInOut(K('b6_4',.5,.9)):0)*0;else{Va=lerp(.3,-.5,easeInOut(K('b6_5',.05,.4)));rev=Va<0;}
  S.kn.setAng(lerp(-2,2,(Va+.6)/1.4));st.H=hOf(Va);st.flow=rev?.12:fOf(Va);st.mode=rev?1:0;st.hop=rev?0:1;if(!rev)st.flow=Math.max(.02,fOf(Va));st.kT=.5;st.Lp=2.2;st.seaN=1;st.vis=1;st.frame(t);S.ar.setLen(rev?.35:.3+fOf(Va)*2.7);
  pin(0,V3(-5.4,3.4,1.5),'V_a = '+Va.toFixed(2).replace('.',',')+' V','',Va<0?'rose':'green',1,10,10);
  pin(1,V3(.7,1.8,0),'I_s ≈ 4,16×10⁻¹⁵ A','nhỏ đến khó tin','amber',K('b6_2',.25,.45)*(1-K('b6_2',.9,1)),60,-80);
  if(T>=c('b6_3').start&&T<c('b6_4').start){if(K('b6_3',.05,.3)>0&&K('b6_3',.35,1)<=0)stat('0,6 V → 48 µA','',K('b6_3',.05,.15));else if(K('b6_3',.35,.7)<1)stat('0,679 V → 1 mA','',K('b6_3',.35,.45));else stat('+0,119 V → dòng ×100','',K('b6_3',.7,.8));}
  if(T>=c('b6_4').start&&T<c('b6_5').start)stat('0,6 – 0,7 V · điện áp “dính”','dòng đổi 100 lần, áp nhích 0,12 V',K('b6_4',.2,.35));
  pin(2,V3(-2,.3,0),'Ngược: chỉ nhỏ giọt, −I_s','không đổi','rose',K('b6_5',.6,.8)*(1-K('b6_5',.93,1)),-60,-90);
}});

/* ===== ACT b7: Nhiệt độ ===== */
ACTS.push({id:'b7',from:'b7_1',to:'b7_4',
cam(){return camT([['b7_1',0,[-3,3,10.5],[-3.2,1.8,0],40],['b7_1',1,[-2,3.2,11.5],[-2,1.6,0],40],['b7_2',0,[0,3,10.5],[1,.6,0],40],['b7_2',1,[1,3,10],[1.5,.6,0],40],['b7_3',0,[2,3.4,12],[1.5,1.2,0],40],['b7_3',1,[2.4,3.4,12],[2,1.2,0],40],['b7_4',0,[-1,3.2,12],[-.5,1.5,0],42],['b7_4',1,[-1,3.2,12],[-.5,1.5,0],42]]);},
build(g){const S={};S.step=Step(g,{nH:44,nS:90});S.th=Thermo();mk(g,S.th,-5.6,.3,2.2);S.ga=Gauge();mk(g,S.ga,4.5,2.5,1.0);S.ga.scale.setScalar(1.0);
  S.heat=new THREE.Mesh(new THREE.PlaneGeometry(15,3.2),new THREE.MeshBasicMaterial({color:0xff6a1f,transparent:true,opacity:.0,side:THREE.DoubleSide,depthWrite:false}));S.heat.rotation.x=-Math.PI/2;S.heat.position.set(1,-1.6,0);g.add(S.heat);LB(g,'Điện áp thuận','#fde68a',.42,4.5,3.8,1.0);return S;},
update(S,u,t){const c=id=>cue(id),st=S.step;const T0=K('b7_1',.1,1)*.0+(T<c('b7_2').start?easeInOut(K('b7_1',.1,.9)):1);
  const k=T0*(T<c('b7_3').start?1:1);const lvl=.2+.65*k;S.th.setLvl(lvl);S.heat.material.opacity=.05+.25*k*(.7+.3*Math.sin(t*4));
  const flowConst=T>=c('b7_3').start;st.heat=1+1.4*k;st.kT=.5+.35*k;st.H=flowConst?lerp(.3,.45,easeInOut(K('b7_3',.15,.7))):.3;
  st.flow=flowConst?.5:lerp(.2,.7,k);st.mode=0;st.Lp=2.2;st.hop=1;st.seaN=1;st.vis=1;st.frame(t);
  S.ga.setVal(T<c('b7_3').start?.6:lerp(.6,.0,easeInOut(K('b7_3',.15,.7))));
  if(T<c('b7_2').start)stat('Is ×4 – 5 mỗi 10 °C','Is ∝ n_i² ∝ T³·e^(−Eg/kT)',K('b7_1',.45,.6));
  pin(0,V3(2.6,.6,0),'Nóng → nền rung mạnh','nhiều electron đủ sức leo','rose',K('b7_2',.2,.4)*(1-K('b7_2',.9,1)),40,-110);
  pin(1,V3(4.5,2.5,1.0),'Dòng không đổi → V_a giảm','−1,7 … −2 mV/°C','green',K('b7_3',.3,.5)*(1-K('b7_3',.93,1)),-30,60);
  if(T>=c('b7_4').start)stat('0,679 V → 0,663 V','300 K → 310 K · ≈ −16 mV',K('b7_4',.1,.25));
  pin(2,V3(-5.6,1.7,2.2),'Cảm biến nhiệt','','amber',K('b7_4',.55,.75)*(1-K('b7_4',.93,1)),60,-50);
}});

/* ===== ACT b8: Điốt dài / ngắn ===== */
ACTS.push({id:'b8',from:'b8_1',to:'b8_4',
cam(){return camT([['b8_1',0,[2.6,3.4,13],[2.2,.7,0],40],['b8_1',1,[2.6,3.4,13],[2.2,.7,0],40],['b8_2',0,[2.2,3.2,12],[2.2,.7,0],40],['b8_2',1,[1.6,3.0,10],[1.6,.6,0],40],['b8_3',0,[1.6,3,10],[1.6,.6,0],40],['b8_3',1,[1.6,3,10],[1.6,.6,0],40],['b8_4',0,[1.6,3.1,10.5],[1.6,.6,0],40],['b8_4',1,[1.6,3.1,10.5],[1.6,.6,0],40]]);},
build(g){const S={};S.step=Step(g,{nH:44,nS:110,nSea:120});S.ruler=new THREE.Group();g.add(S.ruler);const rl=bar(1,0xfde68a,.05);rl.rotation.z=-Math.PI/2;rl.scale.y=2.2;S.ruler.add(rl);LB(S.ruler,'L_p = 22,4 µm','#fde68a',.4,1.1,.4);S.ruler.position.set(.5,1.6,0);
  S.wr=new THREE.Group();g.add(S.wr);const r2=bar(1,0x4ade80,.05);r2.rotation.z=-Math.PI/2;S.r2=r2;S.wr.add(r2);S.wl=LB(S.wr,'W_n = 2 µm','#86efac',.4,1,.4);S.wr.position.set(.5,2.3,0);return S;},
update(S,u,t){const c=id=>cue(id),st=S.step;let wall=99;if(T>=c('b8_2').start-.2)wall=lerp(7.6,2.9,easeInOut(K('b8_2',.25,.8)));if(T>=c('b8_2').start-.2&&T<c('b8_2').start+.5)wall=7.6;
  st.wall=wall;st.H=.25;st.kT=.5;st.mode=0;st.Lp=2.2;const long=T<c('b8_2').start+c('b8_2').dur*.6;st.flow=long?.55:lerp(.55,1,easeInOut(K('b8_3',0,.6)));st.hop=1;st.seaN=1;st.vis=1;st.frame(t);
  S.wr.visible=T>=c('b8_3').start;S.r2.scale.y=Math.max(.4,wall-.6);S.wr.position.x=.6;S.wl.position.x=Math.max(.4,wall-.6)/2;S.ruler.visible=T<c('b8_2').start+c('b8_2').dur*.6||T>=c('b8_4').start;
  pin(0,V3(5,.4,0),'Điốt dài: đủ chỗ để tắt dần','','',K('b8_1',.35,.55)*(1-K('b8_1',.93,1)),-40,-110);
  pin(0,V3(Math.min(wall,7.5),1.2,0),'Tiếp xúc kim loại hút sạch','kẻ lạ chưa kịp tái hợp','rose',K('b8_2',.4,.6)*(1-K('b8_3',.5,.6)),-60,-100);
  pin(1,V3(2.5,.4,0),'Phân bố: đường dốc thẳng','','amber',K('b8_3',.15,.35)*(1-K('b8_3',.93,1)),-50,-100);
  if(T>=c('b8_3').start+c('b8_3').dur*.5&&T<c('b8_4').start)stat('Thay L_p bằng W_n','trong công thức dòng',K('b8_3',.5,.65));
  if(T>=c('b8_4').start+c('b8_4').dur*.35)stat('≈ 11 lần','L_p / W_n = 22,4 / 2',K('b8_4',.35,.5));
}});
