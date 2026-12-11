/* ===== b0: mở đầu ===== */
ACTS.push({id:'b0',from:'b0_1',to:'b0_4',
cam:CK([['b0_1',[0,3.2,11],[0,1.2,0],[0,3.4,11.5],[0,1.4,0]],['b0_2',[0,3.6,13],[0,2,0],[0,3.8,13],[0,2.2,0]],['b0_3',[0,3.4,11.5],[0,1.8,0],[0,3.2,10.5],[0,1.4,0]],['b0_4',[0,3.8,13.5],[0,2,0],[0,4,14],[0,2,0]]]),
build(g){const S={};S.slab=glass(8.6,2.2,2.6,0x7dd3fc,.16);S.slab.position.y=1.1;g.add(S.slab);
  const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(8.6,2.2,2.6)),new THREE.LineBasicMaterial({color:0xbfdbfe,transparent:true,opacity:.6}));ed.position.y=1.1;g.add(ed);
  S.e=M(g,14,COL.e,.09);S.h=M(g,14,HOLE,.09);S.x=M(g,10,AMB,.09);
  S.props=new THREE.Group();g.add(S.props);const sun=Sun(S.props,-5,4.3,-.5,.55);LB(S.props,'Ánh sáng','#fde68a',.5,-5,5.2,-.5);
  S.led=new THREE.Mesh(new THREE.SphereGeometry(.5,20,14),new THREE.MeshStandardMaterial({color:0xfde047,emissive:0xf59e0b,emissiveIntensity:1}));S.led.position.set(0,4.3,0);S.props.add(S.led);GL(0xfbbf24,3.4,0,4.3,0,S.props);LB(S.props,'LED','#fde68a',.5,0,5.2);
  const sol=box(2.2,.1,1.6,0x1d4ed8,{metalness:.7,roughness:.25});sol.rotation.set(-.6,0,.15);sol.position.set(5,4.2,0);S.props.add(sol);for(let i=1;i<4;i++){const l=box(.03,.12,1.6,0x93c5fd);l.rotation.copy(sol.rotation);l.position.set(3.9+i*.55,4.2,0);S.props.add(l);}LB(S.props,'Pin mặt trời','#93c5fd',.5,5,5.3);return S;},
update(S,u,t){const c=id=>cue(id);const ag=easeInOut(K('b0_3',0,.5));
  S.e.forEach((m,i)=>{W3(m,i,t,(rnd(i,1)-.5)*7.4,.45+rnd(i,2)*1.3,(rnd(i,3)-.5)*1.7,.25+ag*.8,.15+ag*.3,.3,.5+ag*2.2);setMarble(m,1);});
  S.h.forEach((m,i)=>{W3(m,i+20,t,(rnd(i,11)-.5)*7.4,.45+rnd(i,12)*1.3,(rnd(i,13)-.5)*1.7,.25+ag*.8,.15+ag*.3,.3,.5+ag*2.2);setMarble(m,1);});
  S.x.forEach((m,i)=>{W3(m,i+40,t,(rnd(i,21)-.5)*7.4,.45+rnd(i,22)*1.3,(rnd(i,23)-.5)*1.7,1,.4,.4,3);setMarble(m,K('b0_3',.15+i*.02,.4+i*.02));});
  setAlpha(S.props,K('b0_2',0,.3));S.led.material.emissiveIntensity=.7+.5*Math.sin(t*5)*ag;
  pin(0,V3(0,4.3,0),'LED: bơm hạt tải vào','','amber',NA('b0_2',.3,.45,.9,1),-60,60);pin(1,V3(5,4.2,0),'Pin mặt trời: hứng photon','','',NA('b0_2',.5,.65,.9,1),-20,70);pin(2,V3(-5,4.3,-.5),'Cảm biến ảnh: bắt photon','','rose',NA('b0_2',.65,.8,.9,1),60,70);
  stat('Hạt tải dư','thêm vào ngoài mức cân bằng',NA('b0_3',.35,.5,.93,1));
  pin(0,V3(-3.4,1.6,1),'Mục 1–3 · sinh · tái hợp · τ','','amber',NA('b0_4',.1,.25,.93,1),-20,-60);pin(1,V3(0,2.2,1),'Mục 4–7 · liên tục · lưỡng cực','','green',NA('b0_4',.3,.45,.93,1),0,-100);pin(2,V3(3.4,1.6,1),'Mục 8–11 · bài toán · Haynes–Shockley · Fermi giả','','rose',NA('b0_4',.5,.65,.93,1),-10,-60);
}});

/* ===== b1: cân bằng động ===== */
ACTS.push({id:'b1',from:'b1_1',to:'b1_5',
cam:CK([['b1_1',[-3.6,3,10],[-3.6,1.6,0],[-3.4,3,9],[-3.6,1.6,0]],['b1_2',[-1.8,3.4,13.5],[-1.5,1.8,0],[0,3.4,13.5],[1,1.8,0]],['b1_3',[2.6,2.6,10],[2.6,1.8,0],[2.6,2.4,9],[2.6,1.8,0]],['b1_4',[2.6,2.6,9],[2.6,1.8,0],[2.6,2.4,9],[2.6,1.8,0]],['b1_5',[1.5,3.4,13.5],[1.5,1.8,0],[1,3.4,14],[1,1.8,0]]]),
build(g){const S={};S.tk=mkTank(g,-4.6,-.2,0,2.4,3.2,1.6,90,0x60a5fa);
  const f=cyl(.13,.13,1.7,0xcbd5e1,{metalness:.8});f.position.set(-4.6,4.5,0);g.add(f);const dr=cyl(.12,.12,.9,0xcbd5e1,{metalness:.8});dr.rotation.z=Math.PI/2;dr.position.set(-3.45,.5,0);g.add(dr);
  LB(g,'vòi: sinh','#fde68a',.5,-6.1,4.5);LB(g,'lỗ thoát: tái hợp','#fda4af',.5,-2.2,-.4);
  S.di=M(g,7,0x60a5fa,.08,2);S.do=M(g,7,0x60a5fa,.08,2);
  S.L=SUB(g);S.pl=Plates(S.L,{x0:-1.2,x1:6.4,yc:3.4,yv:0});S.E=M(S.L,6,COL.e,.11);S.H=M(S.L,6,HOLE,.11);S.ph=[];for(let i=0;i<6;i++){const s=glow(0xfde047,1.2);s.visible=false;S.L.add(s);S.ph.push(s);}
  S.eg=VArrow(S.L,0xfde047,-.9,0,0);S.eg.setLen(3.4);S.egl=LB(S.L,'E_g','#fde68a',.55,-.5,1.7);return S;},
update(S,u,t){const c=id=>cue(id);tankSet(S.tk,.62,t);
  S.di.forEach((m,i)=>{const ph=(t*.7+i/7)%1;m.position.set(-4.6,lerp(3.6,2.3,ph),0);plainGlow(m);setMarble(m,1);});
  S.do.forEach((m,i)=>{const ph=(t*.7+i/7)%1;m.position.set(-2.95+ph*.5,.5-ph*ph*1.8,0);plainGlow(m);setMarble(m,1-ph*.6);});
  S.L.visible=T>=c('b1_2').start+c('b1_2').dur*.45;const sh=K('b1_2',.45,.7);
  for(let i=0;i<6;i++){const ph=(t*.16+i/6)%1,x=-.4+i*1.2,e=S.E[i],h=S.H[i];let ey;
    if(ph<.12)ey=lerp(.25,3.15,easeInOut(ph/.12));else if(ph<.7)ey=3.15+Math.sin(t*3+i)*.08;else if(ph<.82)ey=lerp(3.15,.25,easeInOut((ph-.7)/.12));else ey=.25;
    e.position.set(x+Math.sin(t*2+i)*.2,ey,Math.sin(t+i*2)*.5);h.position.set(x,.25,Math.sin(t*.7+i*3)*.5);plainGlow(e);plainGlow(h);
    const q=(ph-.82)/.13;setMarble(e,sh);setMarble(h,sh*Math.min(1,ph/.04));
    if(ph>.82&&ph<.95){dieFx(e,q,sh);dieFx(h,q,sh);}else if(ph>=.95){setMarble(e,0);setMarble(h,0);}
    const p=S.ph[i];if(ph>.82&&ph<.98){p.visible=true;const k=(ph-.82)/.16;p.position.set(x,.5+k*3,0);p.scale.setScalar(.6+k);p.material.opacity=.8*(1-k);}else p.visible=false;}
  S.eg.visible=S.egl.visible=T>=c('b1_3').start;
  pin(0,V3(1.3,3.3,.2),'Electron nhảy lên dải dẫn','','',NA('b1_3',.2,.35,.9,1),-100,-60);pin(1,V3(2.5,.3,.3),'Để lại một lỗ trống','','rose',NA('b1_3',.45,.6,.9,1),90,80);
  if(T>=c('b1_3').start)stat('Sinh theo cặp','1 electron + 1 lỗ trống',NA('b1_3',.65,.78,.93,1));
  pin(0,V3(2.5,1.8,.5),'Rơi xuống lấp chỗ trống','','rose',NA('b1_4',.2,.35,.9,1),-110,-40);pin(1,V3(3.7,1.3,0),'Giải phóng ≈ E_g: ánh sáng / nhiệt','','amber',NA('b1_4',.45,.6,.9,1),80,-60);
  if(T>=c('b1_5').start){const k=K('b1_5',.2,1);stat(k<.55?'G_n0 = G_p0 = R_n0 = R_p0':'n₀·p₀ = nᵢ²',k<.55?'sinh bằng tái hợp':'hệ quả của sự bù trừ',k<.55?K('b1_5',.2,.3):NA('b1_5',.6,.72,.95,1));}
}});

/* ===== b2: ánh sáng sinh hạt dư ===== */
ACTS.push({id:'b2',from:'b2_1',to:'b2_5',
cam:CK([['b2_1',[0,4,11],[0,1.8,0],[0,3.6,10],[0,1.8,0]],['b2_2',[0,3.4,10],[0,1.6,0],[0,3.2,9.4],[0,1.6,0]],['b2_3',[0,3.4,10],[0,1.6,0],[0,3.4,10.4],[0,1.6,0]],['b2_4',[0,3.6,13],[0,2.1,0],[0,3.6,12.5],[0,2.1,0]],['b2_5',[0,3.6,12.5],[0,2.1,0],[0,3.6,12],[0,2.1,0]]]),
build(g){const S={};S.A=SUB(g);const sl=glass(9,2.4,2.6,0x7dd3fc,.16);sl.position.y=1.2;S.A.add(sl);const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(9,2.4,2.6)),new THREE.LineBasicMaterial({color:0xbfdbfe,transparent:true,opacity:.6}));ed.position.y=1.2;S.A.add(ed);
  S.P=[];S.ce=M(S.A,16,COL.e,.1);S.ch=M(S.A,16,HOLE,.1);for(let i=0;i<16;i++){const s=glow(0xfde047,.9);S.A.add(s);S.P.push(s);}
  LB(S.A,'Ánh sáng chiếu đều','#fde68a',.55,-4.8,4.3);S.B=SUB(g);
  S.t1=mkTank(S.B,-3.6,-.2,0,3.4,4.2,2,170,HOLE);S.t2=mkTank(S.B,3.6,-.2,0,3.4,4.2,2,170,COL.e);LB(S.B,'Biển lỗ trống p₀ (đa số)','#fda4af',.5,-3.6,4.5);LB(S.B,'Electron n₀ (thiểu số)','#7dd3fc',.5,3.6,4.5);
  S.lk=new THREE.Group();S.B.add(S.lk);const lb=box(.8,.6,.5,0xcbd5e1,{metalness:.8,roughness:.3});lb.position.y=.3;S.lk.add(lb);S.sh=new THREE.Mesh(new THREE.TorusGeometry(.26,.06,10,20,Math.PI),new THREE.MeshStandardMaterial({color:0xe2e8f0,metalness:.9,roughness:.2}));S.sh.position.y=.6;S.lk.add(S.sh);S.lk.position.set(0,1.6,0);S.lkl=LB(S.B,'n·p = nᵢ²','#fde68a',.55,0,2.9);
  S.mk=bar(.05,0xfde047,.7);S.mk.scale.set(1,.03,1);S.B.add(S.mk);return S;},
update(S,u,t){const c=id=>cue(id);const aOn=T<c('b2_4').start-.1;S.A.visible=aOn;S.B.visible=!aOn;
  const s=T-c('b2_1').start,span=(c('b2_3').end-c('b2_1').start)*.8;
  for(let i=0;i<16;i++){const hit=1+i*span/16,a=s-hit;const x=-4+rnd(i,1)*8,y=.5+rnd(i,2)*1.4,z=(rnd(i,3)-.5)*1.6;const ph=S.P[i];
    if(a<0&&a>-1.1){ph.visible=true;const k=1+a/1.1;ph.position.set(x,lerp(4.3,y,k*k*0+ (1-(-a/1.1))),z);ph.position.y=lerp(y,4.3,-a/1.1);ph.scale.setScalar(.9);ph.material.opacity=.9;}else ph.visible=false;
    const born=a>=0,k=easeOut(cl(a/.8));const dx=.35*k;
    W3(S.ce[i],i,t,x-dx,y,z,.08,.08,.08,2);W3(S.ch[i],i+9,t,x+dx,y,z,.08,.08,.08,2);setMarble(S.ce[i],born?1:0);setMarble(S.ch[i],born?1:0);}
  pin(0,V3(-1,2.4,1.3),'1 photon → 1 cặp','electron + lỗ trống','amber',NA('b2_2',.25,.4,.9,1),-100,-60);
  if(T>=c('b2_2').start)stat('δn = δp','cặp sinh ra → dư bằng nhau',NA('b2_2',.55,.7,.93,1));
  if(T>=c('b2_3').start)stat('n = n₀ + δn   ·   p = p₀ + δp','dấu ′ = phần dư do kích thích ngoài',NA('b2_3',.35,.5,.93,1));
  const e4=K('b2_4',0,1),l5=T>=c('b2_5').start?easeInOut(K('b2_5',.05,.55)):0;
  tankSet(S.t1,.78+.0017*l5,t);tankSet(S.t2,.02+.82*l5,t);S.mk.position.set(-3.6,-.2+.78*4.2,1.04);S.mk.visible=true;
  S.sh.position.y=.6+.35*easeInOut(K('b2_5',.45,.75));S.sh.rotation.z=.5*easeInOut(K('b2_5',.45,.75));
  pin(0,V3(-3.6,3.1,1),'Lỗ trống p₀ ≈ 5×10¹⁶','','rose',NA('b2_4',.3,.45,.93,1),-20,-70);pin(1,V3(3.6,.3,1),'Electron n₀ ≈ 4,5×10³','chỉ vài hạt','',NA('b2_4',.5,.65,.93,1),20,-70);
  pin(0,V3(-3.6,3.3,1),'Chỉ tăng 0,2%','biển gần như không nhúc nhích','rose',NA('b2_5',.2,.35,.93,1),-10,-70);pin(1,V3(3.6,3.3,1),'Từ ~10³ lên 10¹⁴','gấp hàng chục tỉ lần · minh họa','',NA('b2_5',.3,.45,.93,1),-10,-60);
  if(T>=c('b2_5').start)stat('n·p ≈ 5×10³⁰  ≫  nᵢ² = 2,25×10²⁰','vượt hơn 10 bậc độ lớn',NA('b2_5',.55,.7,.95,1));
}});

/* ===== b3: tái hợp, LLI, thời gian sống ===== */
ACTS.push({id:'b3',from:'b3_1',to:'b3_9',
cam:CK([['b3_1',[0,3.6,11],[0,1.6,0],[0,3.4,10],[0,1.6,0]],['b3_2',[0,3.4,10],[0,1.6,0],[0,3.4,10.5],[0,1.8,0]],['b3_3',[0,4,12.5],[0,2.6,0],[0,4,12],[0,2.6,0]],['b3_4',[0,3.6,12],[0,1.5,0],[0,3.4,10.5],[0,1.4,0]],['b3_5',[0,3.4,11],[0,1.6,0],[0,3.2,10],[0,1.6,0]],['b3_6',[0,3.6,13],[0,1.6,0],[0,3.4,12.5],[0,1.6,0]],['b3_7',[0,3.6,12],[0,1.8,0],[0,3.4,11.5],[0,1.8,0]],['b3_8',[0,2.8,12.5],[0,1.8,0],[0,2.6,11.5],[0,1.8,0]],['b3_9',[0,2.8,12.5],[0,2.1,0],[0,2.6,11.5],[0,2.1,0]]]),
build(g){const S={};
  S.M=SUB(g);const sl=glass(9,2.4,2.6,0x7dd3fc,.16);sl.position.y=1.2;S.M.add(sl);const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(9,2.4,2.6)),new THREE.LineBasicMaterial({color:0xbfdbfe,transparent:true,opacity:.6}));ed.position.y=1.2;S.M.add(ed);
  S.me=M(S.M,6,COL.e,.11);S.mh=M(S.M,6,HOLE,.11);S.sp=[GL(0xfbbf24,1.2,-3,1.3,0,S.M),GL(0xfbbf24,1.2,3,1.0,.3,S.M)];
  S.sw=new THREE.Group();S.M.add(S.sw);S.sw.position.set(0,4.2,0);const bm=box(7,.15,.7,0xcbd5e1,{metalness:.8,roughness:.3});S.sw.add(bm);S.bm=bm;const pv=new THREE.Mesh(new THREE.ConeGeometry(.35,.6,4),new THREE.MeshStandardMaterial({color:0x94a3b8,metalness:.7}));pv.position.y=-.4;S.M.add(pv);pv.position.set(0,3.75,0);S.pv=pv;
  const wl=new THREE.Mesh(new THREE.SphereGeometry(.45,16,12),new THREE.MeshStandardMaterial({color:0xf59e0b,emissive:0xb45309,emissiveIntensity:.5}));wl.position.set(-3,.45,0);S.sw.add(wl);const wr=new THREE.Mesh(new THREE.SphereGeometry(.45,16,12),new THREE.MeshStandardMaterial({color:0x38bdf8,emissive:0x0369a1,emissiveIntensity:.5}));wr.position.set(3,.45,0);S.sw.add(wr);
  S.dn2=box(.9,.7,.7,0xfb7185,{metalness:.3,roughness:.4});S.sw.add(S.dn2);LB(S.sw,'sinh nhiệt','#fde68a',.5,-3,1.3);LB(S.sw,'tái hợp','#7dd3fc',.5,3,1.3);S.dl=LB(S.M,'δn²','#fda4af',.6,0,6);
  S.S=SUB(g);S.sea=mkTank(S.S,0,-.2,0,7.4,3,2.2,230,HOLE);S.sc=M(S.S,6,COL.e,.13,3);LB(S.S,'Biển lỗ trống p₀ (hạt đa số)','#fda4af',.55,0,3.4);
  S.D=SUB(g);S.dt=mkTank(S.D,0,-.2,0,3,3.6,1.8,140,COL.e);S.mkB=[];[.368,.05,.01].forEach((f,i)=>{const b=box(3.3,.05,.15,0xfde047,{metalness:.2});b.position.set(0,-.1+f*3.4,.9);S.D.add(b);S.mkB.push(b);const l=LB(S.D,['τ · 36,8%','3τ · 5%','4,6τ · 1%'][i],'#fde68a',.5,2.7,-.1+f*3.4+(i?-.1:0));S.mkB.push(l);});
  S.R=SUB(g);S.r1=mkTank(S.R,-3.8,-.2,0,3.2,3,1.8,170,HOLE);S.r2=mkTank(S.R,3.8,-.2,0,3.2,3,1.8,36,HOLE);S.rc=[marble(COL.e,.13,3),marble(COL.e,.13,3)];S.rc.forEach(m=>S.R.add(m));LB(S.R,'p₀ lớn · biển đông','#fda4af',.5,-3.8,3.4);LB(S.R,'p₀ nhỏ · biển loãng','#fda4af',.5,3.8,3.4);
  S.F=SUB(g);S.ft=mkTank(S.F,0,-.2,0,3,3.6,1.8,130,COL.e);const fc=cyl(.14,.14,1.5,0xcbd5e1,{metalness:.8});fc.position.set(0,5,0);S.F.add(fc);const fd=cyl(.12,.12,1,0xcbd5e1,{metalness:.8});fd.rotation.z=Math.PI/2;fd.position.set(1.95,.6,0);S.F.add(fd);
  S.fi=M(S.F,7,0xfbbf24,.09,2.4);S.fo=M(S.F,8,COL.e,.08,2);const ce=box(3.3,.05,.15,0xfde047);ce.position.set(0,-.1+.8*3.4,.9);S.F.add(ce);LB(S.F,'mức trần g′τ','#fde68a',.5,-2.6,-.1+.8*3.4);LB(S.F,'vòi g′ (ánh sáng)','#fde68a',.5,-2.4,5);LB(S.F,'rỉ R′ = δn/τ','#7dd3fc',.5,3.6,.1);
  S.B=SUB(g);S.pl=Plates(S.B,{x0:-5,x1:5,yc:3.4,yv:0});
  S.Sr=SUB(S.B);const tr=glass(2,.12,2,0xfbbf24,.55);tr.position.set(0,1.7,0);S.Sr.add(tr);LB(S.Sr,'bẫy (khuyết tật)','#fde68a',.5,0,2.3);S.se=marble(COL.e,.13,3);S.sh=marble(HOLE,.13,3);S.Sr.add(S.se,S.sh);
  S.Au=SUB(S.B);S.aa=marble(COL.e,.13,3);S.ab=marble(COL.e,.13,3);S.ah=marble(HOLE,.13,3);S.Au.add(S.aa,S.ab,S.ah);S.tg=glow(0xfde047,2.6);S.Au.add(S.tg);S.Au.add(LB(S.Au,'hạt thứ ba','#fde68a',.5,1.4,5.2));return S;},
update(S,u,t){const c=id=>cue(id);const inM=T<c('b3_4').start-.05,inS=T>=c('b3_4').start-.05&&T<c('b3_5').start-.05,inD=T>=c('b3_5').start-.05&&T<c('b3_6').start-.05,inR=T>=c('b3_6').start-.05&&T<c('b3_7').start-.05,inF=T>=c('b3_7').start-.05&&T<c('b3_8').start-.05,inB=T>=c('b3_8').start-.05;
  S.M.visible=inM;S.S.visible=inS;S.D.visible=inD;S.R.visible=inR;S.F.visible=inF;S.B.visible=inB;S.Sr.visible=T<c('b3_9').start-.05;S.Au.visible=T>=c('b3_9').start-.05;
  if(inM){const nA=T<c('b3_1').end?2+Math.floor(4*K('b3_1',.3,.9)):6;
    for(let i=0;i<6;i++){const P=4.2+i*.45,ph=((t+i*1.3)/P)%1,xa=-3.6+rnd(i,1)*7.2,xb=xa+(rnd(i,2)-.5)*5;const mx=(xa+xb)/2,my=.5+rnd(i,3)*1.4,mz=(rnd(i,4)-.5)*1.4;const a=easeInOut(cl(ph/.7));const act=i<nA;const e=S.me[i],h=S.mh[i];
      e.position.set(lerp(xa,mx,a),lerp(.5+rnd(i,5)*1.4,my,a)+Math.sin(t*3+i)*.06,lerp(-.6,mz,a));h.position.set(lerp(xb,mx+.12,a),lerp(.5+rnd(i,6)*1.4,my,a)+Math.sin(t*3+i+2)*.06,lerp(.6,mz,a));plainGlow(e);plainGlow(h);
      if(!act||ph>.9){setMarble(e,0);setMarble(h,0);}else if(ph>.7){const q=(ph-.7)/.2;dieFx(e,q,1);dieFx(h,q,1);}else{setMarble(e,1);setMarble(h,1);}}
    S.sp.forEach((s,i)=>{const k=((t+i*1.1)%2.2)/2.2;s.material.opacity=Math.sin(Math.PI*k)*.9;s.scale.setScalar(.8+k*1.2);});
    pin(0,V3(-3,1.3,0),'Sinh nhiệt: không đổi','','amber',NA('b3_2',.1,.25,.9,1),-60,-70);pin(1,V3(0,1.6,0),'Tái hợp ∝ n · p','càng đông càng hay gặp','rose',NA('b3_1',.55,.7,.93,1)+NA('b3_2',.2,.35,.9,1),80,-80);
    if(T>=c('b3_2').start)stat('α_r (GaAs) ≈ 10⁻¹⁰ cm³/s','vùng cấm thẳng → phát sáng giỏi',NA('b3_2',.55,.7,.95,1));
    S.sw.visible=S.dl.visible=S.pv.visible=T>=c('b3_3').start-.05;const tilt=T>=c('b3_3').start?easeOut(K('b3_3',.55,.75))*-.1:0;S.sw.rotation.z=tilt;
    const kd=K('b3_3',.35,.55);S.dn2.position.set(3,lerp(4,.8,kd*kd)+0,0);S.dn2.visible=kd>0;S.dl.position.set(3,lerp(6.4,4.4,kd)+0,0);S.dl.visible=S.sw.visible&&kd>0;
    if(T>=c('b3_3').start)stat(K('b3_3',.3,1)<.35?'n₀p₀ = nᵢ²  →  triệt tiêu':'còn lại số hạng δn²','→ phi tuyến, khó giải',NA('b3_3',.15,.3,.93,1));}
  if(inS){tankSet(S.sea,1,t);S.sc.forEach((m,i)=>{W3(m,i,t,(rnd(i,1)-.5)*6,.6+rnd(i,2)*1.8,(rnd(i,3)-.5)*1.4,.5,.3,.3,1.4);setMarble(m,1);});
    pin(0,V3(-2.6,2.4,1),'Hạt đa số p₀: một biển','','rose',NA('b3_4',.2,.35,.9,1),-60,-80);pin(1,V3(1,1.2,.6),'δn: vài hạt electron dư','','',NA('b3_4',.35,.5,.9,1),80,70);
    stat('δn ≪ p₀  ⇒  tuyến tính','so với hạt đa số, không phải n₀',NA('b3_4',.5,.65,.95,1));}
  if(inD){const uu=4.6*K('b3_5',.2,.95);const L=Math.exp(-uu);tankSet(S.dt,L,t);S.mkB.forEach((o,i)=>{const k=Math.floor(i/2);o.visible=uu>=[1,3,4.6][k]-.05||uu>=[1,3,4.6][k]-.4&&false;});
    pin(0,V3(0,3.9,.9),'δn(t) = δn(0) · e^(−t/τ)','','amber',NA('b3_5',.05,.2,.93,1),0,-40);
    const lab=uu>=4.6?['4,6 τ','còn 1%']:uu>=3?['3 τ','còn 5%']:uu>=1?['1 τ','còn 36,8%']:null;if(lab&&T>=c('b3_5').start+c('b3_5').dur*.3)stat('sau '+lab[0]+' '+lab[1],'τ_n0 = 1 / (α_r · p₀)',.95*(1-K('b3_5',.97,1)));}
  if(inR){const k6=K('b3_6',0,1);S.rc.forEach((m,j)=>{const P=j?8:2.6,die=j?.9:.5,ph=((t-c('b3_6').start+.2)/P)%1;const cx=j?3.8:-3.8;W3(m,j*7,t,cx,1.3,0,1.1,.7,.4,1.8);m.userData.core.material.opacity=1;if(ph<die){plainGlow(m);setMarble(m,1);}else if(ph<die+.12){dieFx(m,(ph-die)/.12,1);}else setMarble(m,0);});
    tankSet(S.r1,1,t);tankSet(S.r2,1,t);
    pin(0,V3(-3.8,1.3,1),'Electron dư chết rất nhanh','p₀ lớn → τ nhỏ','rose',NA('b3_6',.2,.35,.93,1),-20,-110);pin(1,V3(3.8,1.3,1),'Sống được lâu','p₀ nhỏ → τ lớn','green',NA('b3_6',.35,.5,.93,1),20,-110);
    if(T>=c('b3_6').start+c('b3_6').dur*.7)stat('τ_p0 = 1 / (α_r · n₀)','loại N: đảo vai',K('b3_6',.7,.8)*(1-K('b3_6',.95,1)));}
  if(inF){const uu=K('b3_7',.12,.8)*4,L=.8*(1-Math.exp(-uu));tankSet(S.ft,L,t);S.fi.forEach((m,i)=>{const ph=(t*.8+i/7)%1;m.position.set(0,lerp(4.7,3.2,ph),0);plainGlow(m);setMarble(m,ph<.95?1:0);});
    const nl=Math.round(8*L/.8);S.fo.forEach((m,i)=>{const ph=(t*.9+i/8)%1;m.position.set(2.45+ph*.5,.6-ph*ph*1.9,0);plainGlow(m);setMarble(m,i<nl?1-ph*.5:0);});
    pin(0,V3(0,2.4,1),'Càng đầy, rỉ càng mạnh','','',NA('b3_7',.15,.3,.93,1),-120,-60);
    if(T>=c('b3_7').start+c('b3_7').dur*.6)stat('δn = g′ · τ','sinh = tái hợp → bể ngừng dâng',K('b3_7',.6,.72));}
  if(inB){const pa=(T>=c('b3_9').start-.05)?'Au':'Sr';
    if(pa==='Sr'){const P=7,ph=((t-c('b3_8').start+.3)/P)%1,e=S.se,h=S.sh;let ex=-2,ey=3.15;if(ph<.15){}else if(ph<.35){const k=easeInOut((ph-.15)/.2);ex=lerp(-2,0,k);ey=lerp(3.15,1.85,k);}else if(ph<.6){ex=0;ey=1.85;}else{const k=easeInOut(cl((ph-.6)/.15));ex=0;ey=lerp(1.85,.25,k);}
      e.position.set(ex+Math.sin(t*3)*.12,ey+Math.sin(t*4)*.06,0);h.position.set(.4,.25,0);plainGlow(e);plainGlow(h);
      if(ph<.75){setMarble(e,1);setMarble(h,1);}else if(ph<.9){dieFx(e,(ph-.75)/.15,1);dieFx(h,(ph-.75)/.15,1);}else{setMarble(e,0);setMarble(h,0);}
      pin(0,V3(0,1.9,.5),'Rơi vào bẫy trước','','amber',NA('b3_8',.3,.45,.93,1),90,-70);if(T>=c('b3_8').start+c('b3_8').dur*.6)stat('SRH · chi phối ở silic','vùng cấm xiên → tái hợp trực tiếp yếu',K('b3_8',.6,.72));}
    else{const P=7,ph=((t-c('b3_9').start+.3)/P)%1;const a=S.aa,b=S.ab,h=S.ah;let ay=3.15,by=3.15;if(ph>.3&&ph<.45)ay=lerp(3.15,.25,easeInOut((ph-.3)/.15));else if(ph>=.45)ay=.25;
      if(ph>.45&&ph<.6)by=lerp(3.15,5.2,easeOut((ph-.45)/.15));else if(ph>=.6&&ph<.9)by=lerp(5.2,3.15,easeInOut((ph-.6)/.3));
      a.position.set(-1.2+Math.sin(t*3)*.1,ay,0);b.position.set(1.2+Math.sin(t*3+2)*.1,by,0);h.position.set(-1.2,.25,0);[a,b,h].forEach(plainGlow);
      if(ph<.9){setMarble(a,ph<.6?1:0);setMarble(h,ph<.6?1:0);setMarble(b,1);}else{setMarble(a,0);setMarble(h,0);setMarble(b,1);}
      if(ph>=.45&&ph<.6){dieFx(a,(ph-.45)/.15,1);dieFx(h,(ph-.45)/.15,1);}
      S.tg.position.set(-1.2,.3,0);S.tg.material.opacity=ph>.45&&ph<.6?.9*Math.sin(Math.PI*(ph-.45)/.15):0;S.tg.scale.setScalar(2+4*(ph-.45)*3);
      pin(0,V3(1.2,5,0),'Bị hất lên cao','','rose',NA('b3_9',.3,.45,.93,1),-100,0);if(T>=c('b3_9').start+c('b3_9').dur*.5)stat('Auger · hạt tải rất đông','vẫn gói vào một τ',K('b3_9',.5,.65));}}
}});
