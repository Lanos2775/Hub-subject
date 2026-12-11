/* ===== b6: Điện dung ===== */
ACTS.push({id:'b6',from:'b6_1',to:'b6_4',
cam(){return camT([['b6_1',0,[0,3.2,11.5],[0,1.2,0],40],['b6_1',1,[0,3.2,11.5],[0,1.2,0],40],['b6_2',0,[0,3,9],[0,1.3,0],40],['b6_2',1,[0,3,9],[0,1.3,0],40],['b6_3',0,[0,3,9],[0,1.3,0],40],['b6_3',1,[0,3,9],[0,1.3,0],40],['b6_4',0,[0,3.2,11],[0,1.8,0],40],['b6_4',1,[0,3.2,11],[0,1.8,0],40]]);},
build(g){const S={};S.pn=PN(g,{});S.cp=new THREE.Group();S.cp.scale.setScalar(1.45);g.add(S.cp);S.C=Cap(S.cp);S.C.p1.scale.set(1.2,1.2,1.2);S.kn=Knob();mk(S.cp,S.kn,-5,3.2,0);S.kn.scale.setScalar(.9);mk(S.cp,box(9,.2,3,0x1f2a3a,{metalness:.5}),0,-.1,0);return S;},
update(S,u,t){const c=id=>cue(id),pn=S.pn;const cp=T>=c('b6_2').start-.3;pn.blocks=cp?0:1;pn.vis=cp?0:1;pn.grow=1;pn.xn=pn.xp=1.4;pn.E=.7;pn.dif=0;pn.nI=12;pn.frame(t);S.cp.visible=cp;
  const VR=T<c('b6_3').start?lerp(0,5,easeInOut(K('b6_2',.25,.9))):(T<c('b6_4').start?5:.5+4.5*(.5+.5*Math.sin(t*1.1)));const f=Math.sqrt((.635+VR)/.635);
  if(cp){S.C.set(.55*f,t,1);S.kn.setAng(lerp(-2,2,VR/5));}
  pin(0,V3(-.7,1.2,1.2),'Bản tụ: lớp ion +','','amber',NA('b6_1',.3,.45,.93,1),-100,-80);pin(1,V3(.7,1.2,1.2),'Bản tụ: lớp ion −','','',NA('b6_1',.5,.65,.93,1),100,-80);pin(2,V3(0,2.4,0),'Khe cách điện dày W','','green',NA('b6_1',.7,.85,.97,1),0,-60);
  pin(0,V3(0,2.6,0),'V_R = '+VR.toFixed(1).replace('.',',')+' V','khe dày thêm → C giảm','rose',cp?(T<c('b6_3').start?K('b6_2',.2,.3):0):0,0,-60);
  if(T>=c('b6_2').start+c('b6_2').dur*.5&&T<c('b6_3').start)stat('C′ = ε / W','∝ (V_bi + V_R)^(−1/2)',K('b6_2',.5,.65));
  if(T>=c('b6_3').start&&T<c('b6_4').start)stat(T<c('b6_3').start+c('b6_3').dur*.5?'3,66 nF/cm²':'C = 0,366 pF','V_R = 5 V · A = 10⁻⁴ cm²',K('b6_3',.15,.3)*(1-K('b6_3',.93,1)));
  pin(0,V3(0,2.5,0),'Tụ chỉnh bằng điện áp','','amber',NA('b6_4',.3,.5,.95,1),0,-70);
}});

/* ===== b7: Đo C-V bằng "thước" ===== */
ACTS.push({id:'b7',from:'b7_1',to:'b7_5',
cam(){return camT([['b7_1',0,[0,3.2,11.5],[0,1.2,0],40],['b7_1',1,[0,3.2,11.5],[0,1.2,0],40],['b7_2',0,[0,3.2,11.5],[0,1.2,0],40],['b7_2',1,[0,3.2,11.5],[0,1.2,0],40],['b7_3',0,[1,4.2,12],[1,.6,0],40],['b7_3',1,[1,4.2,12],[1,.6,0],40],['b7_4',0,[1,4.2,12],[1,.6,0],40],['b7_4',1,[1,4.2,12],[1,.6,0],40],['b7_5',0,[1,4.2,12],[1,.6,0],40],['b7_5',1,[1,4.2,12],[1,.6,0],40]]);},
build(g){const S={};S.pn=PN(g,{});S.rl=new THREE.Group();g.add(S.rl);mk(S.rl,box(14,.2,5.2,0x1f2a3a,{metalness:.5}),1,-.1,0);
  S.lanes=[[.9,1.4,0x38bdf8,'N_d lớn · thước trượt ít'],[1.8,-1.2,0xfbbf24,'N_d nhỏ · thước trượt nhiều']].map(([s,z,col,name])=>{const L=new THREE.Group();S.rl.add(L);const rail=box(11,.08,.14,0x94a3b8,{metalness:.6});rail.position.set(2.5,.05,z);L.add(rail);for(let i=0;i<=5;i++){const tk=box(.05,.28,.05,0xe2e8f0);tk.position.set(i*s,.2,z);L.add(tk);if(z>0)LB(L,i+' V',  '#e2e8f0',.32,i*s,.7,z);}
    const ic=box(.12,.55,.12,0xf43f5e,{emissive:0x9f1239});ic.position.set(-.725*s,.3,z);L.add(ic);const cart=box(.45,.4,.45,col,{metalness:.5});cart.position.set(0,.25,z);L.add(cart);LB(L,name,'#e2e8f0',.4,3.2,1.2,z);L.cart=cart;L.s=s;L.ic=ic;L.z=z;return L;});
  LB(S.rl,'−V_bi','#fda4af',.4,-.725*.9,1.1,1.4);return S;},
update(S,u,t){const c=id=>cue(id),pn=S.pn;const rl=T>=c('b7_3').start-.3;S.rl.visible=rl;pn.blocks=rl?0:1;pn.vis=rl?0:1;pn.grow=1;pn.xn=3.4;pn.xp=.25;pn.E=1;pn.nI=12;pn.dif=0;pn.frame(t);
  const VR=rl?(((T-c('b7_3').start)*.55)%5):0;S.lanes.forEach(L=>{L.cart.position.x=(VR)*L.s;});
  pin(0,V3(-1,1.6,1.3),'Vùng nghèo nằm gần hết ở phía n','p⁺ pha tạp rất nặng','amber',NA('b7_1',.45,.7,.97,1),-100,-80);
  if(T>=c('b7_2').start&&T<c('b7_3').start-.2)stat('(1/C′)² = 2(V_bi + V_R) / (e·ε·N_d)','hàm bậc nhất của V_R',K('b7_2',.4,.55));
  pin(0,V3(4,.6,1.4),'Mỗi vôn: thước trượt thêm một đoạn đều','','green',NA('b7_3',.3,.5,.95,1),30,-90);
  pin(0,V3(-.65,.8,1.4),'Điểm khởi đầu = −V_bi','','rose',NA('b7_4',.2,.4,.95,1),-60,-90);pin(1,V3(5,.7,-1.2),'Độ dốc → N_d','','amber',NA('b7_4',.55,.75,.95,1),20,-100);
  if(T>=c('b7_5').start+c('b7_5').dur*.1)stat(T<c('b7_5').start+c('b7_5').dur*.5?'V_bi = 0,725 V · N_d ≈ 1,96×10¹⁵':'N_a ≈ 1,64×10¹⁷ cm⁻³',T<c('b7_5').start+c('b7_5').dur*.5?'đọc từ điểm cắt và độ dốc':'tính ngược từ V_bi',K('b7_5',.1,.22)*(1-K('b7_5',.93,1)));
}});

/* ===== b8: Đánh thủng ===== */
ACTS.push({id:'b8',from:'b8_1',to:'b8_6',
cam(){return camT([['b8_1',0,[0,3.4,12],[0,1.3,0],40],['b8_1',1,[0,3.4,12],[0,1.3,0],40],['b8_2',0,[0,3.2,10.5],[0,1.2,0],40],['b8_2',1,[0,3.2,10.5],[0,1.2,0],40],['b8_3',0,[0,3.6,13],[0,1.3,0],40],['b8_3',1,[0,3.6,13],[0,1.3,0],40],['b8_4',0,[0,3.6,13],[0,1.3,0],40],['b8_4',1,[0,3.6,13],[0,1.3,0],40],['b8_5',0,[0,3.4,11.5],[0,1.7,0],40],['b8_5',1,[0,3.4,11.5],[0,1.7,0],40],['b8_6',0,[0,3.4,11.5],[0,1.7,0],40],['b8_6',1,[0,3.4,11.5],[0,1.7,0],40]]);},
build(g){const S={};S.pn=PN(g,{});S.tn=new THREE.Group();g.add(S.tn);S.wall=Land({x0:-6,x1:6,n:150,zw:2.2,yb:-1,color:0x0b5a80,opacity:.8,edge:0x7dd3fc});S.tn.add(S.wall.group);S.tm=[];for(let i=0;i<10;i++){const m=marble(COL.e,.1,2.4);S.tn.add(m);S.tm.push(m);}LB(S.tn,'Pha tạp nặng → bức tường mỏng','#fde68a',.55,0,3.7);
  S.av=new THREE.Group();g.add(S.av);S.at=[];for(let ix=0;ix<18;ix++)for(let iy=0;iy<4;iy++)for(let iz=0;iz<3;iz++){const a=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),new THREE.MeshStandardMaterial({color:0x64748b,roughness:.6,transparent:true,opacity:.7}));a.position.set(-5.2+ix*.62,.4+iy*.55,-.8+iz*.8);S.av.add(a);}
  S.ae=[];S.ah=[];for(let i=0;i<31;i++){const a=marble(COL.e,.1,2.4),b=marble(HOLE,.1,2.4);S.av.add(a,b);S.ae.push(a);S.ah.push(b);}S.fa=[];for(let i=0;i<31;i++){const f=glow(AMB,.1);f.material.opacity=0;S.av.add(f);S.fa.push(f);}
  S.arr=[0,1,2,3,4,5].map(i=>{const a=Arrow(0xfde68a);a.position.set(-5+i*1.8,-.3,1.5);S.av.add(a);a.setLen(.8);return a;});
  S.tw=new THREE.Group();g.add(S.tw);S.t1=tower(3,0xf43f5e,.9);mk(S.tw,S.t1,-2,0,0);S.t2=tower(.7,0x38bdf8,.9);mk(S.tw,S.t2,2,0,0);S.k1=Tank(1.4,1.4,1.4,20,COL.viol);mk(S.tw,S.k1,-4.4,0,0);S.k2=Tank(1.4,1.4,1.4,20,COL.viol);mk(S.tw,S.k2,4.4,0,0);mk(S.tw,box(12,.2,3,0x1f2a3a,{metalness:.5}),0,-.1,0);
  LB(S.tw,'N_B thấp','#ddd6fe',.45,-4.4,2);LB(S.tw,'V_B cao','#fecaca',.5,-2,3.4);LB(S.tw,'N_B cao','#ddd6fe',.45,4.4,2);LB(S.tw,'V_B thấp','#bae6fd',.5,2,1.1);return S;},
update(S,u,t){const c=id=>cue(id),pn=S.pn;
  const m1=T<c('b8_2').start-.2,m2=T>=c('b8_2').start-.2&&T<c('b8_3').start-.2,m3=T>=c('b8_3').start-.2&&T<c('b8_5').start-.2,m4=T>=c('b8_5').start-.2;
  pn.blocks=pn.vis=m1?1:0;S.tn.visible=m2;S.av.visible=m3;S.tw.visible=m4;
  pn.grow=1;pn.xn=1.8;pn.xp=1.8;pn.E=1;pn.Emul=.5+1.5*easeInOut(K('b8_1',.1,.9));pn.dif=0;pn.nI=12;pn.dif=T<c('b8_1').start?0:easeInOut(K('b8_1',.45,1))*.9;pn.frame(t);
  pin(0,V3(0,1.2,1.4),'Điện trường tăng mãi','','rose',NA('b8_1',.3,.5,.95,1),100,-80);if(m1&&K('b8_1',.75,.95)>0)stat('Dòng ngược bùng lên','= đánh thủng',K('b8_1',.75,.9));
  if(m2){const w=T<c('b8_2').start+c('b8_2').dur*.45?1.8:.4;const wd=lerp(1.8,.4,easeInOut(K('b8_2',.4,.55)));S.wall.update(x=>2.6*Math.exp(-Math.pow(x/(wd*.55),4)));
    S.tm.forEach((m,i)=>{const P=3.4+rnd(i,2)*1.2,s=((t+rnd(i,3)*P)/P)%1,tun=rnd(i,4+Math.floor((t+rnd(i,3)*P)/P))<cl(1.5-wd*.9);let x,y,gh=1;
      if(s<.4){x=lerp(-5.5,-wd*.6-.3,easeOut(s/.4));y=.15+Math.abs(Math.sin(s*20))*.08;}else if(tun){const q=(s-.4)/.2;x=lerp(-wd*.6-.3,wd*.6+.3,easeInOut(cl(q)));y=.15+.8*Math.sin(Math.PI*cl(q))*0;gh=q>0&&q<1?.35:1;if(s>.6){x=lerp(wd*.6+.3,5.5,easeOut((s-.6)/.4));}}
      else{const q=(s-.4)/.6;x=lerp(-wd*.6-.3,-5.5,easeOut(q))*1;y=.15;if(q<.3)y=.15+1.2*Math.sin(Math.PI*q/.3)*.6;}
      m.position.set(x,y,(rnd(i,5)-.5)*1.6);plainGlow(m);setMarble(m,gh*(s<.04?s/.04:1));});}
  if(m3){const tau=(t*1.1)%6.2;S.ae.forEach(m=>m.visible=false);let idx=0;for(let g=0;g<5;g++){const xg=-4.6+g*2.1;for(let j=0;j<Math.pow(2,g);j++){const e=S.ae[idx],h=S.ah[idx],f=S.fa[idx];const y=.5+rnd(idx,7)*1.7,z=(rnd(idx,8)-.5)*1.5,age=tau-g*.95,on=age>0;
      const xe=Math.min(5.4,xg+.5*1.0*age*age*.9),xh=Math.max(-5.4,xg-.5*age*age*.9);e.position.set(on?xe:xg,y,z);h.position.set(on?xh:xg,y,z);tint(e,COL.e);tint(h,HOLE);plainGlow(e);plainGlow(h);setMarble(e,on?1:0);setMarble(h,on&&g>0?1:0);
      f.position.set(xg,y,z);const q=cl(age/.5);f.scale.setScalar(.2+q*1.4);f.material.opacity=on&&g>0?(1-q)*.9:0;idx++;}}
    S.arr.forEach(a=>a.setLen(.8+.4*Math.sin(t*3)));}
  pin(0,V3(0,3.2,0),'Zener: electron xuyên hầm','','amber',NA('b8_2',.3,.5,.95,1),0,-40);
  pin(0,V3(-3,2.2,1.4),'Tăng tốc → đập nguyên tử → thêm cặp','','amber',NA('b8_3',.3,.5,.95,1),-60,-80);
  if(T>=c('b8_4').start&&T<c('b8_5').start)stat('∫ α dx = 1','mỗi hạt tạo đúng một cặp mới',K('b8_4',.35,.5));
  if(m4){S.k1.setLevel(.05,t,1);S.k2.setLevel(1,t,1);S.t1.scale.y=T<c('b8_6').start?cl(K('b8_5',.1,.5)*1.2,.01,1):1;S.t2.scale.y=T<c('b8_6').start?cl(K('b8_5',.1,.5)*1.2,.01,1):1;
    if(T>=c('b8_5').start+c('b8_5').dur*.55&&T<c('b8_6').start)stat('V_B = ε·E_crit² / (2e·N_B)','phía nhẹ càng thấp, V_B càng cao',K('b8_5',.55,.7));
    if(T>=c('b8_6').start)stat('≈ 100 V  ↔  110 V','N_B ≈ 4×10¹⁵ · E_crit ≈ 3,7×10⁵ V/cm',K('b8_6',.25,.4));}
}});

/* ===== b9: Pha tạp không đều + varactor ===== */
ACTS.push({id:'b9',from:'b9_1',to:'b9_7',
cam(){return camT([['b9_1',0,[0,3.2,11.5],[0,1.2,0],40],['b9_1',1,[0,3.2,11.5],[0,1.2,0],40],['b9_2',0,[0,3.2,11],[0,1.2,0],40],['b9_2',1,[0,3.2,11],[0,1.2,0],40],['b9_3',0,[0,4,13.5],[0,2.3,0],40],['b9_3',1,[0,4,13.5],[0,2.3,0],40],['b9_4',0,[1,3.4,12],[1,1.4,0],40],['b9_4',1,[1,3.4,12],[1,1.4,0],40],
 ['b9_5',0,[0,3.2,11],[0,1.7,0],40],['b9_5',1,[0,3.2,11],[0,1.7,0],40],['b9_6',0,[0,3.4,12],[0,2,0],40],['b9_6',1,[0,3.4,12],[0,2,0],40],['b9_7',0,[0,4,13.5],[0,2.3,0],40],['b9_7',1,[0,4,13.5],[0,2.3,0],40]]);},
build(g){const S={};S.pn=PN(g,{});S.pf=new THREE.Group();g.add(S.pf);S.rows=[[2.4,1,'m = 0 · đột biến (đều)'],[1.3,.5,'m = 1 · tuyến tính'],[.2,2,'m < 0 · siêu đột biến']].map(([y,p,name],r)=>{const ions=[];for(let i=0;i<22;i++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(.13),new THREE.MeshStandardMaterial({color:COL.don,emissive:0xb45309,emissiveIntensity:.6,metalness:.4,roughness:.3}));const f=(i+.5)/22;m.position.set(-3+6*Math.pow(f,p),y,0);S.pf.add(m);ions.push(m);}
    mk(S.pf,box(.06,.8,.06,0xe2e8f0),-3.2,y,0);LB(S.pf,name,'#fde68a',.42,2,y+.55);return ions;});LB(S.pf,'tiếp giáp','#e2e8f0',.35,-3.2,2.9);
  S.vc=new THREE.Group();S.vc.scale.setScalar(1.45);g.add(S.vc);S.C=Cap(S.vc);mk(S.vc,box(11,.2,3,0x1f2a3a,{metalness:.5}),0,-.1,0);S.kn=Knob();mk(S.vc,S.kn,-5,3,0);S.kn.scale.setScalar(.9);
  S.lc=new THREE.Group();g.add(S.lc);const pts=[];for(let i=0;i<=80;i++){const a=i/80*Math.PI*2*5;pts.push(V3(i/80*3.2-4.6,1.4+Math.cos(a)*.55,Math.sin(a)*.55));}const coil=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),160,.05,6),new THREE.MeshStandardMaterial({color:0xd97706,metalness:.9,roughness:.25}));S.lc.add(coil);LB(S.lc,'cuộn L','#fde68a',.45,-3,2.5);
  S.C2=Cap(S.lc);S.C2.set(1.2,0,1);S.C2.p1.visible=S.C2.p2.visible=false;
  S.ga=Gauge();mk(S.lc,S.ga,4.2,3,0);S.ga.scale.setScalar(1.2);LB(S.lc,'kim dò đài','#fde68a',.45,4.2,4.5);S.lm=[];for(let i=0;i<6;i++){const m=marble(COL.e,.1,2.4);S.lc.add(m);S.lm.push(m);}
  S.k2=Knob();mk(S.lc,S.k2,4.2,.4,0);S.k2.scale.setScalar(.7);return S;},
update(S,u,t){const c=id=>cue(id),pn=S.pn;
  const mp=T<c('b9_4').start-.2||T>=c('b9_7').start-.2,mr=T>=c('b9_4').start-.2&&T<c('b9_5').start-.2,mv=T>=c('b9_5').start-.2&&T<c('b9_6').start-.2,ml=T>=c('b9_6').start-.2&&T<c('b9_7').start-.2;
  pn.blocks=pn.vis=mp?1:0;S.pf.visible=mr;S.vc.visible=mv;S.lc.visible=ml;
  const fin=T>=c('b9_7').start-.2;pn.grow=1;pn.pN=pn.pP=fin?1:.5;pn.xn=pn.xp=fin?1.4:1.8;pn.nI=fin?12:20;pn.shape=fin?1:(T<c('b9_2').start?1:2);pn.dif=fin?lerp(0,.9,easeInOut(K('b9_7',.6,1))):0;
  pn.E=fin?1:(T<c('b9_2').start?0:easeInOut(K('b9_2',.1,.7)));pn.Emul=1;
  pn.rib=T>=c('b9_3').start-.2&&T<c('b9_4').start||fin?1:0;pn.Vb=fin?lerp(1.2,.25,easeInOut(K('b9_7',.55,1))):1.2*easeInOut(K('b9_3',.05,.5));pn.fermi=0;pn.heat=1;pn.frame(t);
  pin(0,V3(-1.5,1.2,1.2),'Điện tích đậm dần ra ngoài','ρ = e·a·x','amber',NA('b9_1',.4,.6,.97,1),-100,-80);
  pin(0,V3(0,1.4,1.4),'Điện trường: parabol','nở bụng ở giữa','green',NA('b9_2',.5,.7,.97,1),90,-90);
  if(T>=c('b9_3').start&&T<c('b9_4').start-.2)stat(T<c('b9_3').start+c('b9_3').dur*.5?'W ∝ (V_bi+V_R)^(1/3)':'C ∝ (V_bi+V_R)^(−1/3)',T<c('b9_3').start+c('b9_3').dur*.5?'chậm hơn đột biến (1/2)':'giảm chậm hơn −1/2',K('b9_3',.1,.2)*(1-K('b9_3',.93,1)));
  if(T>=c('b9_4').start+c('b9_4').dur*.55&&T<c('b9_5').start)stat('C ∝ (V_bi + V_R)^(−1/(m+2))','m âm → C nhạy với điện áp',K('b9_4',.55,.7));
  if(mv){const VR=.5+4.5*(.5+.5*Math.sin(t*1.3));S.C.set(.35+.35*Math.pow(VR+.3,1.6)*.35,t,1);S.kn.setAng(lerp(-2,2,VR/5));pin(0,V3(0,2.4,0),'Varactor','tụ vặn bằng điện áp','amber',K('b9_5',.3,.5),0,-60);}
  if(ml){const tau=T-c('b9_6').start,D=c('b9_6').dur,fq=.5+2.5*(tau/D),ph=2*Math.PI*(.5*tau+2.5*tau*tau/(2*D)),sc=cl(tau/D);S.ga.setVal(-.9+1.8*sc);S.k2.setAng(lerp(-2,2,sc));
    S.lm.forEach((m,i)=>{const q=Math.sin(ph+i*1.05);m.position.set(lerp(-1.5,1.5,.5+.5*q),1.3+.0*q,0.6*Math.cos(ph+i*1.05));plainGlow(m);setMarble(m,1);});S.C2.set(1.5-.9*sc,t,0);S.C2.p1.visible=S.C2.p2.visible=true;S.C2.p1.position.x+=1.6;S.C2.p2.position.x+=1.6;S.C2.d.position.x=1.6;S.C2.ch.forEach(([a,b])=>{a.position.x+=1.6;b.position.x+=1.6;});
    stat('f ∝ 1/√C  →  f ∝ (V_bi + V_R)','m = −3/2: kim dò đài chạy đều',K('b9_6',.3,.45));}
  if(fin&&K('b9_7',.55,.7)>0)pin(0,V3(0,3.0+.5,0),'Buổi sau: hạ hàng rào xuống','dòng điện của điốt chảy','green',K('b9_7',.6,.8),0,-70);
}});
