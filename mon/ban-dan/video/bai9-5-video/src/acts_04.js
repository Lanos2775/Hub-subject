function Equiv(g){const S={};S.rs=Resistor(2.2);mk(g,S.rs,-4.4,2,0);
  const bus=(x)=>mk(g,box(.14,3.6,.14,0xd97706,{metalness:.9,roughness:.25}),x,2,0);bus(-1.2);bus(3.4);
  mk(g,Wire([[-8,2,0],[-5.85,2,0]]));mk(g,Wire([[-2.95,2,0],[-1.2,2,0]]));mk(g,Wire([[3.4,2,0],[7,2,0]]));
  [3.5,2,.5].forEach(y=>{mk(g,Wire([[-1.2,y,0],[.1,y,0]]));mk(g,Wire([[2.1,y,0],[3.4,y,0]]));});
  // rd: van
  const vb=cyl(.45,.45,2,0x7c8da5,{metalness:.7});vb.rotation.z=Math.PI/2;mk(g,vb,1.1,3.5,0);const hd=cyl(.07,.07,.7,0xe5e7eb);mk(g,hd,1.1,4.1,0);const wh=cyl(.35,.35,.1,0xf43f5e);mk(g,wh,1.1,4.5,0);S.wheel=wh;
  S.tank=Tank(1.8,1.3,1.2,70);mk(g,S.tank,1.1,1.35,0);
  [-.35,.35].forEach(x=>mk(g,box(.07,1.1,1.6,0x93c5fd,{metalness:.8,roughness:.2}),.55+x*1.3+.55,.5,0));
  LB(g,'r_s','#fda4af',.55,-4.4,3.4);LB(g,'r_d','#86efac',.55,1.1,5.1);LB(g,'C_d','#fde68a',.55,-.1,2.7);LB(g,'C_j','#7dd3fc',.55,1.1,-.35);
  S.set=(t,lv,hot,w)=>{S.tank.setLevel(lv,t,1);S.rs.userData.hot.material.opacity=hot;S.wheel.rotation.y=w;};return S;}

/* ===== ACT b13: Điện dung khuếch tán + mô hình đầy đủ ===== */
ACTS.push({id:'b13',from:'b13_1',to:'b13_5',
cam(){return camT([['b13_1',0,[3.5,3.2,13],[3.5,1,0],40],['b13_1',1,[3.5,3.2,13],[3.5,1,0],40],['b13_2',0,[3,3.2,12.5],[3,1,0],40],['b13_2',1,[3,3.2,12.5],[3,1,0],40],['b13_3',0,[3,3.2,12.5],[3,1,0],40],['b13_3',1,[3,3.2,12.5],[3,1,0],40],
 ['b13_4',0,[0,3,10.5],[0,1.8,0],40],['b13_4',1,[0,3,10.5],[0,1.8,0],40],['b13_5',0,[-.5,3,14],[-.5,2,0],40],['b13_5',1,[-.5,3,14],[-.5,2,0],40]]);},
build(g){const S={};S.sg=new THREE.Group();g.add(S.sg);S.step=Step(S.sg,{nH:34,nS:80,XR:6});S.tk=Tank(2.4,2.6,1.8,90);mk(S.sg,S.tk,8.2,0,0);LB(S.sg,'Bể kẻ lạ','#fde68a',.45,8.2,3.4);
  S.sw=new THREE.Group();g.add(S.sw);S.tr=tower(1,0x4ade80,.9);mk(S.sw,S.tr,-2.4,0,0);S.tc=tower(1,0xfbbf24,.9);mk(S.sw,S.tc,2.4,0,0);mk(S.sw,box(8,.2,3,0x1f2a3a,{metalness:.5}),0,-.1,0);LB(S.sw,'r_d','#86efac',.55,-2.4,4.6);LB(S.sw,'C_d','#fde68a',.55,2.4,4.6);S.pr=LB(S.sw,'r_d × C_d = τ / 2','#ffffff',.6,0,5.6);
  S.eq=new THREE.Group();g.add(S.eq);S.E=Equiv(S.eq);return S;},
update(S,u,t){const c=id=>cue(id),st=S.step;const mode=T<c('b13_4').start-.3?0:(T<c('b13_5').start-.3?1:2);S.sg.visible=mode===0;S.sw.visible=mode===1;S.eq.visible=mode===2;
  if(mode===0){const om=T<c('b13_2').start?1.1:lerp(.7,7,Math.pow(K('b13_2',0,1),1.5));const ph=T<c('b13_2').start?t:t;const slow=T<c('b13_2').start;const A=slow?1:1/Math.sqrt(1+Math.pow(om*.35,2));
    const w=Math.sin(om*(slow?t:(t))),lw=Math.sin(om*t-Math.atan(om*.35))*A;
    st.H=.34+.1*w;st.flow=cl(.55-.35*w,.05,1);st.kT=.5;st.mode=0;st.Lp=2.2;st.hop=1;st.seaN=1;st.vis=1;st.frame(t);S.tk.setLevel(cl(.5+.45*lw,.02,1),t,1);
    pin(0,V3(8.2,3.1,0),'Điện tích tích trữ','đổi theo V_a','amber',K('b13_1',.45,.65)*(1-K('b13_2',0,.1)),-40,-40);
    pin(1,V3(8.2,2.2,0),'Bể không đầy / vơi tức thì','cần thời gian = thời gian sống','rose',K('b13_2',.25,.45)*(1-K('b13_2',.93,1)),-60,-50);
    if(T>=c('b13_2').start+c('b13_2').dur*.6&&T<c('b13_3').start)stat('Tần số cao → bể không theo kịp','',K('b13_2',.6,.75));
    if(T>=c('b13_3').start)stat('C_d ≈ 9,7 nF','I = 1 mA · τ = 0,5 µs',K('b13_3',.5,.65));}
  if(mode===1){const q=.2+.8*K('b13_4',.1,.85),I=q;S.tr.scale.y=.4+2.6*(.35/I)/3.5*3.5*.3*1;S.tr.scale.y=cl(.35/I*1.1,.3,3.6);S.tc.scale.y=cl(I*3.4,.3,3.6);
    stat('f_c ≈ 640 kHz','r_d · C_d = 250 ns · không đổi',K('b13_4',.55,.7));
    pin(0,V3(-2.4,2,.4),'Dòng ↑ → r_d ↓','','green',K('b13_4',.2,.35)*(1-K('b13_4',.93,1)),-50,-40);pin(1,V3(2.4,2,.4),'Dòng ↑ → C_d ↑','','amber',K('b13_4',.35,.5)*(1-K('b13_4',.93,1)),50,-40);}
  if(mode===2){const k=K('b13_5',.55,.95);S.E.set(t,.55+.2*Math.sin(t*2),.15+.6*k,t*2);
    pin(0,V3(7,2.1,0),'C_j chiếm ưu thế khi ngược','','',K('b13_5',.15,.3)*(1-K('b13_5',.4,.5)),-100,-90);
    pin(1,V3(-4.4,3.4,0),'r_s: 100 mA → V_app = 0,998 V','r_d = 0,259 Ω ≪ r_s','rose',K('b13_5',.5,.7)*(1-K('b13_5',.93,1)),-60,-60);}
}});

/* ===== ACT b14: Tổng kết + transistor ===== */
ACTS.push({id:'b14',from:'b14_1',to:'b14_4',
cam(){return camT([['b14_1',0,[-27,3.4,12],[-26.5,.8,0],40],['b14_1',1,[-27,3.4,12],[-26.5,.8,0],40],['b14_2',0,[-9,3,12],[-9,1.6,0],40],['b14_2',1,[-9,3,12],[-9,1.6,0],40],['b14_3',0,[9,3,13],[9,2,0],40],['b14_3',1,[9,3,13],[9,2,0],40],
 ['b14_4',0,[27,3.4,12],[27,1,0],40],['b14_4',1,[27,3.8,13.5],[27,1,0],42]]);},
build(g){const S={};S.a=new THREE.Group();g.add(S.a);S.a.position.set(-27,0,0);S.sa=Step(S.a,{nH:34,nS:80,nSea:90});
  S.b=new THREE.Group();g.add(S.b);S.b.position.set(-9,0,0);S.th=Thermo();mk(S.b,S.th,-2.5,.3,0);S.ga=Gauge();mk(S.b,S.ga,1.8,2.4,0);S.ga.scale.setScalar(1.2);S.sb=Step(S.b,{nB:1,nSea:1,nH:1,nS:1});S.sb.vis=0;LB(S.b,'I = I_s·[e^(V_a/V_t) − 1]','#fde68a',.5,0,4.6);
  S.c=new THREE.Group();g.add(S.c);S.c.position.set(9,0,0);S.E=Equiv(S.c);S.c.scale.setScalar(.9);
  S.d=new THREE.Group();g.add(S.d);S.d.position.set(27,0,0);S.tl=Land({x0:-6,x1:6,n:160,zw:2.6,yb:-1.5,color:0x0b5a80,opacity:.75,edge:0x7dd3fc});S.d.add(S.tl.group);S.tl.update(x=>1.9*Math.exp(-Math.pow((x+2.2)/.7,2))+1.2*Math.exp(-Math.pow((x-2.2)/.7,2)));
  S.dm=[];for(let i=0;i<46;i++){const m=marble(COL.e,.085,2.3);S.d.add(m);S.dm.push(m);}LB(S.d,'phát','#7dd3fc',.45,-4.5,1.2);LB(S.d,'nền','#fde68a',.45,0,2.2);LB(S.d,'thu','#fda4af',.45,4.5,1.2);return S;},
update(S,u,t){const c=id=>cue(id);
  const k1=K('b14_1',.1,.9);S.sa.H=lerp(1.2,.28,easeInOut(k1));S.sa.flow=.8*k1;S.sa.kT=.5;S.sa.Lp=2.2;S.sa.mode=0;S.sa.hop=1;S.sa.seaN=1;S.sa.vis=1;S.sa.frame(t);
  S.th.setLvl(.3+.6*easeInOut(K('b14_2',.1,.8)));S.ga.setVal(lerp(.6,0,easeInOut(K('b14_2',.1,.8))));
  S.E.set(t,.55+.2*Math.sin(t*2),.4,t*2);
  const ez=x=>1.9*Math.exp(-Math.pow((x+2.2)/.7,2))+1.2*Math.exp(-Math.pow((x-2.2)/.7,2));
  S.dm.forEach((m,i)=>{const P=3.2+rnd(i,2)*1.4,s=((t+rnd(i,3)*P)/P)%1,pass=rnd(i,4)<.7;let x,y;
    if(s<.3){x=lerp(-5.5,-2.5,s/.3);y=ez(x)+.09;}else{const q=(s-.3)/.7;x=pass?lerp(-2.5,5.5,easeInOut(q)):lerp(-2.5,-.2,Math.sin(Math.PI*q*.5));y=ez(x)+.09;}
    const bas=x>-1.6&&x<1.6;m.position.set(x,y,(rnd(i,5)-.5)*2);tint(m,bas?AMB:COL.e);plainGlow(m);setMarble(m,ease(s*8)*(1-ease((s-.92)*12)));});
  pin(0,V3(-27,1.7,0),'Hạ đập → hạt đa số phun sang','kẻ lạ nhiều gấp e^(Va/Vt)','green',K('b14_1',.25,.45)*(1-K('b14_1',.93,1)),60,-70);
  pin(0,V3(-9,3.9,0),'Is tăng theo nhiệt · V_a giảm ~2 mV/°C','','amber',K('b14_2',.3,.5)*(1-K('b14_2',.9,1)),-120,-40);
  pin(0,V3(9,3.6,0),'r_d · C_d · C_j · r_s','mô hình trong mạch','',K('b14_3',.3,.5)*(1-K('b14_3',.93,1)),60,-60);
  pin(0,V3(27,2.5,0),'Hai đập + một hồ nhỏ','','amber',K('b14_4',.15,.3)*(1-K('b14_4',.93,1)),50,-60);
  if(T>=c('b14_4').start+c('b14_4').dur*.4)stat('Transistor lưỡng cực','kẻ lạ phun vào hồ được dùng trực tiếp',K('b14_4',.4,.55));
}});
