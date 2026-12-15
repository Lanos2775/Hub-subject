const LB=(g,txt,col,sz,x,y,z=0)=>{const l=label(txt,col,sz);l.position.set(x,y,z);g.add(l);return l;};
const NA=(k,a,b,c,d)=>K(k,a,b)*(1-K(k,c,d));
/* ===== b0: Mở đầu ===== */
ACTS.push({id:'b0',from:'b0_1',to:'b0_5',
cam(){return camT([['b0_1',0,[0,3,10.5],[0,1.2,0],40],['b0_1',1,[0,3,10.5],[0,1.2,0],40],['b0_2',0,[0,3.6,13],[0,1.5,0],40],['b0_2',1,[0,3.6,13],[0,1.5,0],40],['b0_3',0,[0,3.4,13],[0,1.2,0],40],['b0_3',1,[0,3.4,12.5],[0,1.2,0],40],['b0_4',0,[0,3.4,12],[0,1.2,0],40],['b0_4',1,[0,3.2,10.5],[0,1.2,0],40],['b0_5',0,[0,3.2,10.5],[0,1.2,0],40],['b0_5',1,[0,3.4,11.5],[0,1.2,0],40]]);},
build(g){const S={};S.bar=new THREE.Group();g.add(S.bar);const bx=box(10,2.1,2.4,0x4b5d73,{metalness:.3,roughness:.5,transparent:true,opacity:.6});bx.position.y=1.05;S.bar.add(bx);LB(S.bar,'Khối silic = điện trở','#bfdbfe',.55,0,3);
  S.f=[];S.b=[];for(let i=0;i<18;i++){const a=marble(COL.e,.08),b=marble(HOLE,.08);S.bar.add(a,b);S.f.push(a);S.b.push(b);}
  S.pn=PN(g,{});S.pn.xn=S.pn.xp=1.4;S.props=new THREE.Group();g.add(S.props);
  const led=new THREE.Mesh(new THREE.SphereGeometry(.55,20,14),new THREE.MeshStandardMaterial({color:0xfde047,emissive:0xf59e0b,emissiveIntensity:1.1,transparent:true,opacity:.92}));led.position.set(-5.2,4.2,0);S.props.add(led,mk(S.props,glow(0xfbbf24,3),-5.2,4.2,0));LB(S.props,'LED','#fde68a',.5,-5.2,5.1);S.led=led;
  const sol=box(2.2,.1,1.6,0x1d4ed8,{metalness:.7,roughness:.25});sol.rotation.set(-.6,0,.15);sol.position.set(0,4.2,0);S.props.add(sol);for(let i=1;i<4;i++){const l=box(.03,.12,1.6,0x93c5fd);l.position.set(-1.1+i*.55,0,0);l.rotation.copy(sol.rotation);l.position.y=4.2;l.position.x+=0;S.props.add(l);}LB(S.props,'Pin mặt trời','#93c5fd',.5,0,5.3);
  const tr=box(1.3,.9,.9,0x111827,{metalness:.4});tr.position.set(5.2,4.1,0);S.props.add(tr);[-.4,0,.4].forEach(x=>{const lg=cyl(.04,.04,.8,0xcbd5e1,{metalness:.9});lg.position.set(5.2+x,3.3,0);S.props.add(lg);});LB(S.props,'Transistor','#e2e8f0',.5,5.2,5);
  S.dr=box(.1,2.2,2.3,0xfde68a,{metalness:.3,transparent:true,opacity:.5});S.dr.position.set(0,1.15,0);g.add(S.dr);S.ln=LB(g,'Phòng n · bi sắt','#7dd3fc',.5,-3.6,3.1);S.lp=LB(g,'Phòng p · bong bóng','#fda4af',.5,3.6,3.1);
  return S;},
update(S,u,t){const c=id=>cue(id),pn=S.pn;
  const A1=T<c('b0_2').start-.2;S.bar.visible=A1;S.f.forEach((m,i)=>{const s=(t*.4+i/18)%1;m.position.set(lerp(-4.7,4.7,s),.3+rnd(i,2)*1.6,(rnd(i,3)-.5)*1.8);plainGlow(m);setMarble(m,A1?1:0);});S.b.forEach((m,i)=>{const s=(t*.4+i/18)%1;m.position.set(lerp(4.7,-4.7,s),.3+rnd(i,4)*1.6,(rnd(i,5)-.5)*1.8);plainGlow(m);setMarble(m,A1?1:0);});
  pin(0,V3(0,2.2,1.3),'Dòng đi hai chiều như nhau','','',NA('b0_1',.5,.7,.93,1),240,-20);
  const B=T>=c('b0_2').start-.2;pn.vis=B?1:0;pn.blocks=B?1:0;pn.grow=T<c('b0_5').start?(T<c('b0_4').start?0:lerp(.04,.1,K('b0_4',0,1))):lerp(.1,1,easeInOut(K('b0_5',.15,.65)));
  pn.gap=T<c('b0_3').start?0:(T<c('b0_4').start?3.4:lerp(3.4,0,easeInOut(K('b0_4',.05,.4))));S.dr.visible=T>=c('b0_3').start&&T<c('b0_4').start+c('b0_4').dur*.1;S.dr.position.x=0;
  pn.dif=T<c('b0_4').start?0:(T<c('b0_5').start?1:lerp(1,.15,easeInOut(K('b0_5',.5,.9))));pn.E=T<c('b0_5').start?0:easeInOut(K('b0_5',.35,.7));pn.xn=pn.xp=1.4;pn.nI=12;pn.heat=1;
  S.props.visible=T>=c('b0_2').start&&T<c('b0_3').start;S.led.material.emissiveIntensity=.8+.4*Math.sin(t*3);
  S.ln.visible=S.lp.visible=T>=c('b0_3').start&&T<c('b0_5').start-.5;
  pn.frame(t);
  pin(0,V3(0,2.3,1.2),'Tiếp giáp p-n','chỗ ghép hai khối khác loại','amber',NA('b0_2',.55,.7,.93,1),0,-70);
  pin(0,V3(0,1.5,0),'Tự dừng lại!','không cần ai chặn','green',K('b0_5',.1,.25),100,-100);
}});

/* ===== b1: Hình thành vùng nghèo ===== */
ACTS.push({id:'b1',from:'b1_1',to:'b1_5',
cam(){return camT([['b1_1',0,[0,3.6,13],[0,1.3,0],40],['b1_1',1,[0,3.3,12],[0,1.2,0],40],['b1_2',0,[0,3.1,11],[0,1.2,0],40],['b1_2',1,[0,3,10],[0,1.2,0],40],['b1_3',0,[0,3.2,11],[0,1.2,0],40],['b1_3',1,[0,3.2,11.5],[0,1.2,0],40],['b1_4',0,[0,3.2,11.5],[0,1.2,0],40],['b1_4',1,[0,3.3,12],[0,1.2,0],40],['b1_5',0,[0,3.4,12],[0,1.2,0],40],['b1_5',1,[0,3.6,13],[0,1.3,0],42]]);},
build(g){const S={};S.pn=PN(g,{});LB(g,'n','#7dd3fc',.7,-6,2.9);LB(g,'p','#fda4af',.7,6,2.9);return S;},
update(S,u,t){const c=id=>cue(id),pn=S.pn;pn.vis=1;pn.xn=pn.xp=1.4;pn.nI=12;pn.heat=1;
  pn.gap=T<c('b1_2').start?lerp(3,0,easeInOut(K('b1_1',.05,.4))):0;
  pn.grow=T<c('b1_1').start+1?.02:(T<c('b1_2').start?.04:(T<c('b1_3').start?lerp(.04,.55,easeInOut(K('b1_2',.2,.9))):lerp(.55,1,easeInOut(K('b1_3',.1,.7)))));
  pn.dif=T<c('b1_5').start?1:lerp(1,0,easeInOut(K('b1_5',.1,.7)));pn.E=T<c('b1_4').start?0:(T<c('b1_5').start?easeInOut(K('b1_4',.1,.8)):1);pn.shape=1;pn.ionVis=1;pn.frame(t);
  pin(0,V3(-5,2.1,1.2),'Electron: đông bên n','','',NA('b1_1',.2,.35,.9,1),-10,-80);pin(1,V3(5,2.1,1.2),'Lỗ trống: đông bên p','','rose',NA('b1_1',.45,.6,.9,1),-10,-80);
  pin(0,V3(-.6,1.1,1.2),'Ion donor + (cố định)','','amber',NA('b1_2',.45,.6,.9,1),-110,-70);pin(1,V3(.6,1.1,1.2),'Ion acceptor − (cố định)','','',NA('b1_2',.65,.8,.9,1),90,-70);
  pin(0,V3(0,2.4,0),'Vùng nghèo','gần như hết hạt tải tự do','amber',NA('b1_3',.35,.55,.95,1),0,-60);
  pin(0,V3(0,1.3,1.3),'Điện trường nội · n → p','','green',NA('b1_4',.5,.7,.95,1),0,-100);
  pin(0,V3(-1.2,1.9,1.2),'Khuếch tán →','','',NA('b1_5',.1,.25,.55,.65),-80,-80);pin(1,V3(1.2,1.9,1.2),'← điện trường đẩy lại','','rose',NA('b1_5',.2,.35,.55,.65),80,-80);
  if(T>=c('b1_5').start+c('b1_5').dur*.55)stat('Cân bằng · dòng tổng = 0','vùng nghèo mang điện cố định',K('b1_5',.55,.7));
}});

/* ===== b2: Hàng rào V_bi ===== */
ACTS.push({id:'b2',from:'b2_1',to:'b2_6',
cam(){return camT([['b2_1',0,[0,3.4,13],[0,1.3,0],40],['b2_1',1,[0,3.4,13],[0,1.3,0],40],['b2_2',0,[0,3.4,13],[0,1.3,0],40],['b2_2',1,[0,3.4,13],[0,1.3,0],40],['b2_3',0,[0,3.2,13],[0,1.5,0],40],['b2_3',1,[0,3.2,13],[0,1.5,0],40],['b2_4',0,[0,3.2,13],[0,1.5,0],40],['b2_4',1,[0,3.2,13],[0,1.5,0],40],
 ['b2_5',0,[0,3.2,12],[0,1.6,0],40],['b2_5',1,[0,3.2,12],[0,1.6,0],40],['b2_6',0,[0,3.6,13.5],[0,2.4,0],40],['b2_6',1,[0,3.6,13.5],[0,2.4,0],40]]);},
build(g){const S={};S.rb=new THREE.Group();g.add(S.rb);S.pn=PN(S.rb,{});S.pn.blocks=0;S.pn.rg.position.y=1.5;S.pn.xn=S.pn.xp=1.4;S.pn.nI=0;
  S.st=new THREE.Group();S.st.position.set(5.1,0,0);S.st.scale.setScalar(1.35);g.add(S.st);S.s1=box(1.1,.49,1.1,0x38bdf8,{metalness:.2,roughness:.4});S.s1.position.set(0,.245,0);S.s2=box(1.1,.72,1.1,0xfb7185,{metalness:.2,roughness:.4});S.s2.position.set(0,.49+.36,0);S.st.add(S.s1,S.s2);LB(S.st,'φ_Fn','#e0f2fe',.4,0,.25,.7);LB(S.st,'φ_Fp','#ffe4e6',.4,0,.85,.7);LB(S.st,'V_bi','#fde68a',.55,0,1.7);
  S.cmp=new THREE.Group();g.add(S.cmp);S.ta=Tank(1.5,1.5,1.5,20,COL.viol);mk(S.cmp,S.ta,-3.5,0,0);S.tb=Tank(1.5,1.5,1.5,20,COL.viol);mk(S.cmp,S.tb,3.5,0,0);S.t1=tower(1.21,0x38bdf8,.9);mk(S.cmp,S.t1,-1.2,0,0);S.t2=tower(1.08,0x38bdf8,.9);mk(S.cmp,S.t2,1.2,0,0);mk(S.cmp,box(10,.2,3,0x1f2a3a,{metalness:.5}),0,-.1,0);
  LB(S.cmp,'N_a = 2×10¹⁷','#ddd6fe',.45,-3.5,2.3);LB(S.cmp,'N_a ÷ 20','#ddd6fe',.45,3.5,2.3);LB(S.cmp,'0,713 V','#fde68a',.5,-1.2,1.75);LB(S.cmp,'0,635 V','#fde68a',.5,1.2,1.6);
  S.vm=new THREE.Group();g.add(S.vm);S.pb2=PN(S.vm,{});S.pb2.xn=S.pb2.xp=1.4;S.pb2.nI=12;S.ga=Gauge();mk(S.vm,S.ga,0,3.9,0);S.ga.scale.setScalar(1.2);LB(S.vm,'vôn kế = 0 V','#fde68a',.55,0,5.6);
  [-1,1].forEach(s=>{const pr=cyl(.05,.05,2.2,0xe5e7eb,{metalness:.9});pr.position.set(s*6.5,3.2,0);pr.rotation.z=s*.35;S.vm.add(pr);});
  return S;},
update(S,u,t){const c=id=>cue(id),pn=S.pn;
  const m1=T<c('b2_5').start-.2;S.rb.visible=m1;S.st.visible=T>=c('b2_3').start-.3&&m1;S.cmp.visible=T>=c('b2_5').start-.3&&T<c('b2_6').start-.2;S.vm.visible=T>=c('b2_6').start-.3;
  if(m1){const bend=T<c('b2_1').start+c('b2_1').dur*.6?0:(T<c('b2_2').start?lerp(0,.25,K('b2_1',.6,1)):lerp(.25,1,easeInOut(K('b2_2',.1,.7))));
    pn.rib=1;pn.Vb=1.2*bend;pn.grow=1;pn.shape=1;pn.vis=1;pn.fermi=K('b2_1',.15,.35);pn.fyL=-.3;pn.fyR=1.2*bend-1.5;pn.xn=pn.xp=1.4;pn.dif=0;pn.E=0;pn.frame(t);
    S.pn.rg.position.y=1.5+Math.max(0,.0);
    pin(0,V3(-4,-.3+1.5,0),'Mức Fermi bên n','sát đáy vùng dẫn','',NA('b2_1',.35,.5,.95,1),-60,-70);pin(1,V3(4,1.5-1.5,0),'Mức Fermi bên p','nằm thấp hơn nhiều','rose',NA('b2_1',.5,.65,.95,1),60,60);
    pin(0,V3(0,1.5+.6,0),'Mặt nước phẳng · địa hình uốn cong','đúng bằng e·V_bi','amber',NA('b2_2',.45,.65,.95,1),0,-100);}
  if(S.st.visible){const k=K('b2_3',.1,.5);S.s1.scale.y=cl(k*2,.01,1);S.s2.position.y=.49*cl(k*2,.01,1)+.36*cl(k*2-1,.01,1);S.s2.scale.y=cl(k*2-1,.01,1);S.s1.position.y=.245*cl(k*2,.01,1);S.s2.position.y=.49*cl(k*2,0,1)+.36*cl(k*2-1,.01,1);}
  if(T>=c('b2_4').start&&m1)stat('V_bi = V_t · ln( N_a N_d / n_i² )','',K('b2_4',.45,.6)*(1-K('b2_4',.93,1)));
  if(S.cmp.visible){S.ta.setLevel(1,t,1);S.tb.setLevel(.05,t,1);S.t1.scale.y=1;S.t2.scale.y=1;pin(0,V3(0,1.9,0),'Pha tạp đổi 20 lần','V_bi chỉ đổi ~0,08 V','green',K('b2_5',.5,.7),0,-80);}
  if(S.vm.visible){S.pb2.vis=1;S.pb2.grow=1;S.pb2.E=1;S.pb2.dif=0;S.pb2.shape=1;S.pb2.frame(t);S.ga.setVal(0);pin(0,V3(0,1.2,1.3),'V_bi < E_g (Si: ~0,7 so với 1,12 eV)','','amber',K('b2_6',.15,.35),0,-60);pin(1,V3(6.5,3.8,0),'Thế tiếp xúc kim loại bù trừ hết','','rose',K('b2_6',.55,.75),-40,-60);}
}});
