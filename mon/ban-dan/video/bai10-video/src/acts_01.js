/* ===== ACT b0: Mở đầu — van một chiều, hàm mũ, con đập ===== */
const LB=(g,txt,col,sz,x,y,z=0)=>{const l=label(txt,col,sz);l.position.set(x,y,z);g.add(l);return l;};
const stepY=(H,x)=>H*ease(invLerp(-.55,.55,x));
ACTS.push({id:'b0',from:'b0_1',to:'b0_5',
cam(){return camT([['b0_1',0,[-1,3,9],[0,1.1,0],40],['b0_1',1,[1,2.6,7.5],[.6,1,0],38],['b0_2',0,[1.2,2.8,10],[1.2,1.6,0],40],['b0_2',1,[1.2,2.8,10],[1.2,1.6,0],40],
 ['b0_3',0,[0,3.4,12],[0,1.4,0],40],['b0_3',1,[1,3,11],[1,1.2,0],40],['b0_4',0,[3,2.6,9.5],[1.6,.8,0],40],['b0_4',1,[2,3,10.5],[1,1,0],40],['b0_5',0,[1.2,3.8,13.5],[1,.9,0],40],['b0_5',1,[1.2,3.2,12.5],[1,.8,0],40]]);},
build(g){const S={};
  S.pcb=new THREE.Group();g.add(S.pcb);mk(S.pcb,box(11,.2,4.4,0x0c3b2e,{metalness:.2,roughness:.6}),0,-.1,0);
  const body=cyl(.55,.55,1.9,0x111827,{metalness:.4});body.rotation.z=Math.PI/2;mk(S.pcb,body,0,.62,0);const band=cyl(.57,.57,.28,0xe5e7eb,{metalness:.7});band.rotation.z=Math.PI/2;mk(S.pcb,band,.7,.62,0);
  mk(S.pcb,Wire([[-5,.62,0],[-.95,.62,0]]));mk(S.pcb,Wire([[.95,.62,0],[5,.62,0]]));
  S.fw=[];for(let i=0;i<16;i++){const m=marble(COL.e,.1);S.pcb.add(m);S.fw.push(m);} S.bk=[];for(let i=0;i<8;i++){const m=marble(HOLE,.1);S.pcb.add(m);S.bk.push(m);}
  LB(S.pcb,'Điốt p-n','#bfdbfe',.5,0,1.7);
  S.kn=new THREE.Group();g.add(S.kn);S.knob=Knob();mk(S.kn,S.knob,-3.6,2,0);const pipe=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,9,20,1,true),new THREE.MeshPhysicalMaterial({color:0x93c5fd,transparent:true,opacity:.14,roughness:.1,side:THREE.DoubleSide,depthWrite:false}));pipe.rotation.z=Math.PI/2;mk(S.kn,pipe,2.4,1.6,0);
  S.sm=[];for(let i=0;i<150;i++){const m=marble(COL.e,.075,2);S.kn.add(m);S.sm.push(m);}
  LB(S.kn,'Điện áp','#fde68a',.45,-3.6,3.6);
  S.dam=new THREE.Group();g.add(S.dam);mk(S.dam,box(16,.5,3,0x5b4636,{metalness:.05,roughness:.9}),0,-.25,0);
  S.wl=glass(3.6,2.4,2.8,0x38bdf8,.38);S.dam.add(S.wl);S.wl.position.set(-2.4,1.2,0);S.wr=glass(5,.8,2.8,0x38bdf8,.3);S.wr.position.set(3.9,.4,0);S.dam.add(S.wr);
  S.wall=box(.6,1,2.9,0x9ca3af,{metalness:.1,roughness:.8});S.dam.add(S.wall);
  S.dr=[];for(let i=0;i<34;i++){const m=marble(0x38bdf8,.08,2);S.dam.add(m);S.dr.push(m);}
  LB(S.dam,'Nước bên n','#bae6fd',.45,-3.4,3);LB(S.dam,'Nước bên p','#bae6fd',.45,4,1.6);
  S.pv=new THREE.Group();g.add(S.pv);S.step=Step(S.pv,{nB:22,nSea:70,nH:30,nS:60});
  return S;},
update(S,u,t){
  const c=id=>cue(id);
  const A1=pulse(t,c('b0_1').start-.5,c('b0_1').start,c('b0_2').start-.5,c('b0_2').start+.2);S.pcb.visible=A1>.02;
  S.fw.forEach((m,i)=>{const s=(t*.5+i/16)%1;m.position.set(lerp(-5,.9,s),.62+Math.sin(t*6+i)*.03,(rnd(i)-.5)*.1);setMarble(m,A1*ease(s*8)*(1-ease((s-.92)*12)));});
  S.bk.forEach((m,i)=>{const s=(t*.45+i/8)%1;m.position.set(s<.59?lerp(5,1.5,s/.59):lerp(1.5,3.8,(s-.59)/.41),.62+(s>.59?(s-.59)*.4:0),(rnd(i,3)-.5)*.1);setMarble(m,A1*.9*ease(s*8)*(1-ease((s-.9)*10)));});
  pin(0,V3(-3.2,.9,0),'Thuận: dòng chạy','',null,A1*K('b0_1',.35,.5)*(1-K('b0_1',.93,1)),-90,-70);pin(1,V3(3.6,.9,0),'Ngược: bị chặn','','rose',A1*K('b0_1',.7,.85)*(1-K('b0_1',.93,1)),30,-60);
  const A2=pulse(t,c('b0_2').start-.4,c('b0_2').start+.3,c('b0_3').start-.4,c('b0_3').start+.2);S.kn.visible=A2>.02;
  const p2=K('b0_2',.05,.9),ang=lerp(-2,2.1,easeInOut(p2));S.knob.setAng(ang);const frac=Math.exp((ang-2.1)*2.2);
  S.sm.forEach((m,i)=>{const s=(t*.55+rnd(i,2))%1;m.position.set(lerp(-2.1,6.9,s),1.6+(rnd(i,4)-.5)*.6,(rnd(i,5)-.5)*.6);setMarble(m,A2*(rnd(i,6)<frac?1:0));});
  if(A2>.02)stat('×100','chỉ vài phần mười vôn',A2*K('b0_2',.65,.8));
  const A3=pulse(t,c('b0_3').start-.4,c('b0_3').start+.3,c('b0_5').start-.4,c('b0_5').start+.2);S.dam.visible=A3>.02;
  let wH=T>c('b0_4').start?lerp(3.2,2.0,easeInOut(K('b0_4',0,.3))):(K('b0_3',0,1)<.5?lerp(2.9,1.0,easeInOut(K('b0_3',.1,.45))):lerp(1.0,3.2,easeInOut(K('b0_3',.65,.95))));
  S.wall.scale.y=wH;S.wall.position.set(0,wH/2,0);const spill=cl((2.4-wH)/1.4),strangers=T>c('b0_4').start-.2;
  S.dr.forEach((m,i)=>{const P=1.6+rnd(i,2)*.8,s=((t+rnd(i,3)*P)/P)%1,q=Math.min(1,s*1.3);const x=lerp(0,1.6+rnd(i,4)*2.6,easeOut(q)),y=wH+.1-(wH-.2)*q*q,zz=(rnd(i,5)-.5)*2.2;
    m.position.set(x,Math.max(.1,y),zz);tint(m,strangers?AMB:0x38bdf8);plainGlow(m);setMarble(m,A3*(rnd(i,6)<spill?1:0)*ease(s*10)*(strangers&&s>.8?1-ease((s-.8)/.2):1));});
  pin(0,V3(0,3.1,0),'Hàng rào thế','','amber',A3*K('b0_3',.1,.25)*(1-K('b0_4',0,.2)),60,-40);pin(1,V3(2.8,.5,0),'Nước lạ = hạt thiểu số','','amber',A3*K('b0_4',.2,.4)*(1-K('b0_4',.93,1)),40,-90);
  const A5=pulse(t,c('b0_5').start-.3,c('b0_5').start+.4,c('b0_5').start+99,c('b0_5').start+99.5);S.pv.visible=A5>.02;
  S.step.H=lerp(1.2,.3,.5+.5*Math.sin(t*.9));S.step.flow=.1;S.step.vis=A5;S.step.frame(t);
}});

/* ===== ACT b1: Ba trạng thái phân cực ===== */
ACTS.push({id:'b1',from:'b1_1',to:'b1_5',
cam(){return camT([['b1_1',0,[1.5,3.6,13],[1,.9,0],40],['b1_1',1,[.5,2.6,9],[.3,.8,0],38],['b1_2',0,[.5,2.6,9],[.3,.9,0],38],['b1_2',1,[.5,3,9.5],[.3,.9,0],38],
 ['b1_3',0,[0,3.2,12],[.3,1.4,0],40],['b1_3',1,[0,3.4,12.5],[.5,1.4,0],40],['b1_4',0,[0,3.4,12.5],[.5,1.2,0],40],['b1_4',1,[1.5,3,10.5],[1.2,.7,0],40],['b1_5',0,[1.5,3.2,11.5],[1,.7,0],40],['b1_5',1,[1.5,4,13],[1,.6,0],42]]);},
build(g){const S={};S.step=Step(g,{});S.bat=Battery();mk(g,S.bat,-5.2,1,2.4);S.bat.scale.setScalar(.9);
  S.dep=glass(1,2.6,2.6,AMB,.16);g.add(S.dep);LB(g,'Vùng n · electron','#7dd3fc',.5,-3.2,2.4);LB(g,'Vùng p · lỗ trống','#fda4af',.5,4,2.4);
  return S;},
update(S,u,t){const c=id=>cue(id);const st=S.step;
  let H=1.2,flow=0,mode=0;
  if(T<c('b1_3').start){H=1.2;if(T>=c('b1_2').start){flow=.14;mode=1;}}
  else if(T<c('b1_4').start){H=lerp(1.2,3.0,easeInOut(K('b1_3',.05,.55)));flow=.05;mode=1;}
  else{H=lerp(3.0,.28,easeInOut(K('b1_4',0,.35)));}
  st.H=H;st.flow=flow;st.mode=mode;st.kT=.5;st.Lp=2.2;st.seaN=1;st.vis=1;st.frame(t);
  const W=1.1*Math.sqrt(Math.max(.1,H)/1.2);S.dep.scale.set(W,1,1);S.dep.position.set(0,H/2+.9,0);
  S.bat.rotation.z=T>=c('b1_3').start&&T<c('b1_4').start?Math.PI:0;S.bat.visible=T>=c('b1_3').start-.5;
  const ph=T<c('b1_3').start?0:(T<c('b1_4').start?1:2);
  pin(0,V3(0,H+.2,0),['Hàng rào V_bi','V_bi + V_R · cao lên','V_bi − V_a · hạ xuống'][ph],'',['amber','rose','green'][ph],K('b1_1',.3,.5)*(T<c('b1_5').start?1:1-K('b1_5',0,.1)),70,-50);
  pin(1,V3(-1.3,.3,0),'Đi qua','vài bạn leo được',null,K('b1_2',.25,.45)*(1-K('b1_3',0,.15)),-120,-70);pin(2,V3(1.4,H+.2,0),'Trôi ngược','bằng đúng bấy nhiêu','rose',K('b1_2',.6,.8)*(1-K('b1_3',0,.15)),80,-90);
  pin(1,V3(-2.5,.4,0),'Vài giọt rỉ','dòng ngược','rose',K('b1_3',.65,.85)*(1-K('b1_4',0,.1)),-110,-60);
  pin(1,V3(-2.3,.35,0),'Electron có sẵn','không tạo thêm','',K('b1_5',.2,.4)*(1-K('b1_5',.93,1)),-90,-90);pin(2,V3(2,H+.3,0),'Chỉ đi sang bên kia','','amber',K('b1_5',.55,.75)*(1-K('b1_5',.93,1)),70,-80);
  if(T>=c('b1_5').start+c('b1_5').dur*.4)stat('Không tạo thêm hạt tải','',K('b1_5',.4,.55));
}});

/* ===== ACT b2: Kẻ lạ ===== */
ACTS.push({id:'b2',from:'b2_1',to:'b2_4',
cam(){return camT([['b2_1',0,[-2,2.2,6.5],[-2,.6,0],38],['b2_1',.5,[-1.5,2,6],[-.5,.7,0],36],['b2_1',1,[1,2.4,6.8],[1.8,.7,0],38],['b2_2',0,[2.5,2.4,8],[2.2,.7,0],40],['b2_2',1,[3.5,2.6,8.5],[3,.6,0],40],
 ['b2_3',0,[1.5,3.6,12.5],[1,.7,0],40],['b2_3',1,[1.5,3.4,12],[1,.7,0],40],['b2_4',0,[3.5,2.2,7],[3.4,.4,0],38],['b2_4',1,[3.5,2.4,7.5],[3.4,.4,0],38]]);},
build(g){const S={};S.step=Step(g,{nB:24,nSea:150,nH:32,nS:80});
  S.hero=marble(COL.e,.2,2.6);g.add(S.hero);S.trail=[];for(let i=0;i<26;i++){const m=marble(COL.e,.05,2);g.add(m);S.trail.push(m);}
  S.ruler=new THREE.Group();g.add(S.ruler);const rl=bar(1,0xfde68a,.05);rl.rotation.z=-Math.PI/2;rl.scale.y=2.2;S.ruler.add(rl);[0,2.2].forEach(x=>{const tk=bar(.6,0xfde68a,.05);tk.position.set(x,-.3,0);S.ruler.add(tk);});S.ruler.position.set(.5,1.5,0);LB(S.ruler,'độ dài khuếch tán','#fde68a',.4,1.1,.45);
  return S;},
update(S,u,t){const c=id=>cue(id),st=S.step;
  st.H=.25;st.kT=.5;st.mode=0;st.Lp=2.2;st.seaN=1;st.heat=1;st.vis=1;
  st.hop=T<c('b2_2').start?0:(T<c('b2_4').start?1:.3);st.flow=T<c('b2_2').start?0:(T<c('b2_4').start?.8:.12);
  st.frame(t);
  const pH=T<c('b2_2').start?1:0,hx=s=>s<.5?lerp(-4,.7,easeInOut(s/.5)):lerp(.7,3.6,easeOut((s-.5)/.5));const s=K('b2_1',0,1);
  const sx=hx(s);S.hero.position.set(sx,stepY(.25,sx)+.2+Math.abs(Math.sin(t*5))*.08,0);
  tint(S.hero,sx>.3?AMB:COL.e);S.hero.userData.glow.scale.setScalar(.6);setMarble(S.hero,pH*ease(s*12));
  S.trail.forEach((m,i)=>{const ss=cl(s-(i+1)*.016),x=hx(ss);m.position.set(x,stepY(.25,x)+.12,0);tint(m,x>.3?AMB:COL.e);plainGlow(m);setMarble(m,pH*ease(s*12)*(1-i/26)*.7);});
  pin(0,V3(-3,.4,0),'Ở bên n: đa số','','',K('b2_1',.1,.25)*(1-K('b2_1',.5,.6)),-80,-70);pin(1,V3(sx,.9,0),'Sang bên p: kẻ lạ','hạt thiểu số','amber',K('b2_1',.62,.8)*(1-K('b2_1',.93,1)),90,-70);
  S.ruler.visible=T>=c('b2_2').start&&T<c('b2_3').start;
  pin(0,V3(3.8,.7,0),'Gặp lỗ trống → tái hợp','','rose',K('b2_2',.25,.45)*(1-K('b2_2',.9,1)),60,-80);
  pin(0,V3(0,.5,0),'Tiếp giáp đột biến','','',K('b2_3',.1,.25)*(1-K('b2_3',.85,1)),-90,-80);pin(1,V3(4.5,.7,0),'Trung hòa điện','','green',K('b2_3',.35,.5)*(1-K('b2_3',.85,1)),20,-70);pin(2,V3(2.2,.5,0),'Phun mức thấp','kẻ lạ ≪ dân bản địa','amber',K('b2_3',.62,.78)*(1-K('b2_3',.93,1)),60,-90);
  pin(0,V3(3.4,.9,0),'Dân bản địa: hàng nghìn','','rose',K('b2_4',.1,.25)*(1-K('b2_4',.7,.8)),0,-100);pin(1,V3(2.4,.45,0),'Kẻ lạ: lác đác vài chấm','','amber',K('b2_4',.3,.45)*(1-K('b2_4',.7,.8)),-30,-100);
  if(T>=c('b2_4').start+c('b2_4').dur*.55)stat('Nhiều hơn mức cân bằng cả chục bậc','nhưng vẫn ít so với đa số',K('b2_4',.55,.7));
}});

/* ===== ACT b3: Điều kiện biên ở mép ===== */
ACTS.push({id:'b3',from:'b3_1',to:'b3_5',
cam(){return camT([['b3_1',0,[1,3,11],[.4,.7,0],40],['b3_1',1,[.5,2.4,8],[.5,.5,0],38],['b3_2',0,[.5,2.4,8],[.6,.5,0],38],['b3_2',1,[1.2,2.6,8.5],[1,.5,0],40],
 ['b3_3',0,[0,3.2,10.5],[0,1.3,0],40],['b3_3',1,[0,3.2,10.5],[0,1.3,0],40],['b3_4',0,[0,2.6,8.5],[0,1.4,0],40],['b3_4',1,[0,2.6,7.5],[0,1.4,0],40],['b3_5',0,[.5,3.6,12],[.5,1.2,0],40],['b3_5',1,[.5,3.2,11],[.5,1.2,0],40]]);},
build(g){const S={};S.sg=new THREE.Group();g.add(S.sg);S.step=Step(S.sg,{nB:26,nSea:90,nH:30,nS:100});
  S.cu=new THREE.Group();g.add(S.cu);S.tk=[0,1,2].map(i=>{const k=Tank(1.5,1.5,1.5,100);mk(S.cu,k,-3.4+i*3.4,0,0);return k;});
  mk(S.cu,box(11,.2,3,0x1f2a3a,{metalness:.5}),0,-.1,0);[0,60,120].forEach((v,i)=>LB(S.cu,v+' mV','#fde68a',.42,-3.4+i*3.4,2.2));
  S.l60=[0,1].map(i=>LB(S.cu,'+60 mV  →  ×10','#4ade80',.46,-1.7+i*3.4,2.8));
  S.big=new THREE.Group();g.add(S.big);S.bt=Tank(3,3,3,100);mk(S.big,S.bt,0,0,0);mk(S.big,box(5,.2,4,0x1f2a3a,{metalness:.5}),0,-.1,0);S.bg=glow(AMB,1);mk(S.big,S.bg,0,1.5,0);
  return S;},
update(S,u,t){const c=id=>cue(id),st=S.step;
  S.sg.visible=T<c('b3_3').start-.2||T>=c('b3_5').start-.2;S.cu.visible=T>=c('b3_3').start-.3&&T<c('b3_4').start-.2;S.big.visible=T>=c('b3_4').start-.3&&T<c('b3_5').start-.2;
  if(S.sg.visible){const rv=T>=c('b3_5').start-.2;
    if(!rv){st.H=T<c('b3_2').start?1.2:lerp(1.2,.35,easeInOut(K('b3_2',.05,.7)));st.mode=0;st.Lp=T<c('b3_2').start?2:1.3;st.flow=T<c('b3_2').start?.02:lerp(.02,.8,easeInOut(K('b3_2',.1,.8)));}
    else{st.H=3;st.mode=1;st.Lp=2.2;st.flow=.5;}
    st.kT=.5;st.seaN=1;st.vis=1;st.hop=rv?0:1;st.frame(t);}
  pin(0,V3(-3.2,.4,0),'Electron ở n: rất đông','n_n0 = N_d','',K('b3_1',.15,.3)*(1-K('b3_1',.85,1)),-100,-90);pin(1,V3(.9,1.5,0),'Electron ở p: cực ít','n_p0 = n_i²/N_a','amber',K('b3_1',.45,.6)*(1-K('b3_1',.85,1)),70,-90);
  pin(0,V3(0,1.2,0),'Hàng rào V_bi − V_a','','green',K('b3_2',.1,.25)*(1-K('b3_2',.93,1)),-100,-90);
  if(T>=c('b3_2').start+c('b3_2').dur*.35&&T<c('b3_3').start)stat('e^(Va/Vt)','kẻ lạ ở mép nhân lên',K('b3_2',.35,.5));
  if(S.cu.visible){S.tk.forEach((k,i)=>{k.setLevel([.01,.1,1][i],t,K('b3_3',.1+i*.2,.28+i*.2));});
    S.l60.forEach((l,i)=>{const a=K('b3_3',.35+i*.22,.5+i*.22);l.visible=a>.02;l.material.opacity=a;});}
  if(S.big.visible){const lv=T<c('b3_4').start+c('b3_4').dur*.5?.01:ease(K('b3_4',.5,.62));S.bt.setLevel(lv,t,1);S.bg.scale.setScalar(.01+lv*6);S.bg.material.opacity=.6*lv;
    pin(0,V3(0,3.1,0),T<c('b3_4').start+c('b3_4').dur*.5?'V_a = 0':'V_a = 0,6 V','amber'==='x'?'':'','amber',K('b3_4',.05,.2)*(1-K('b3_4',.93,1)),-120,-30);
    stat(lv<.3?'2,25×10⁴ /cm³':'2,6×10¹⁴ /cm³',lv<.3?'lỗ trống thiểu số cân bằng':'tăng hơn 10 bậc độ lớn',K('b3_4',.12,.25)*(1-K('b3_4',.94,1)));}
  pin(0,V3(.6,3.3,0),'Bị hút sạch → gần 0','','rose',K('b3_5',.2,.4)*(1-K('b3_5',.93,1)),60,-90);
}});
