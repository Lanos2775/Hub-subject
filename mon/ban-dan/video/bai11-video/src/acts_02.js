/* ===== ACT 3: Phân cực thuận / ngược ===== */
function battery(){const b=new THREE.Group();const body=cyl(.32,.32,1.2,0x1e293b);body.rotation.z=Math.PI/2;const cap=cyl(.33,.33,.3,0xef4444);cap.rotation.z=Math.PI/2;cap.position.x=.45;const nub=cyl(.12,.12,.14,0xf5b82e);nub.rotation.z=Math.PI/2;nub.position.x=.65;
  b.add(body,cap,nub);b.userData={p:label('+','#fecaca',.55),m:label('−','#bfdbfe',.55)};b.add(b.userData.p,b.userData.m);return b;}
ACTS.push({id:'a3',from:'a3_1',to:'a3_4',
cam(){return camT([['a3_1',0,[.8,3,11],[.4,1.1,0],40],['a3_2',0,[1.4,2.4,10],[.6,.4,0],40],['a3_2',1,[2,1.6,10.5],[.8,-.2,0],40],['a3_3',0,[1.6,2.6,9.5],[.6,.8,0],40],['a3_4',1,[.4,3.2,11],[.6,1,0],40]]);},
build(g){const S={C:Contact(g)};S.bat=battery();S.bat.position.set(2.4,-3.1,2.2);g.add(S.bat);
  S.bB=bar(1,COL.good,.1);S.bV=bar(1,COL.fermi,.1);g.add(S.bB,S.bV);return S;},
update(S,u,t){const C=S.C;
  const rev=ease(K('a3_2',.08,.6)),fwd=ease(K('a3_3',.08,.6));
  let lift=0;if(t>=cue('a3_3').start)lift=lerp(-3.2,1.2,fwd);else lift=-3.2*rev; if(t>=cue('a3_4').start)lift=1.2;
  C.set(lift);C.marblesFrame(t,1,1,0.12);C.hoppersFrame(t,1,.3);C.ionsFrame(1,t);C.dep.material.opacity=.14;C.dep.visible=false&&true;
  const isF=t>=cue('a3_3').start-.2;S.bat.userData.p.position.set(isF?-.9:.95,.55,0);S.bat.userData.m.position.set(isF?.95:-.9,.55,0);S.bat.rotation.y=0;
  const bv=Math.min(1,K('a3_2',0,.15)+(t>=cue('a3_3').start?1:0));S.bat.visible=bv>.05;
  S.bB.position.set(-.3,0,1.3);S.bB.scale.y=Math.max(.01,C.phiB);S.bV.position.set(.3,C.bulk,1.3);S.bV.scale.y=Math.max(.01,C.phiB-C.bulk);
  const pulseW=.6+.4*Math.sin(t*5);S.bB.material.opacity=t>=cue('a3_4').start?.5+.5*pulseW:.9;
  pin(0,V3(-.3,C.phiB*.6,1.3),'Bậc phía kim loại','đứng yên','green',K('a3_1',.5,.8)*(t<cue('a3_2').start?1:0)+(t>=cue('a3_4').start?K('a3_4',0,.3):0),-130,-30);
  pin(1,V3(.3,(C.phiB+C.bulk)/2,1.3),'Bậc phía bán dẫn','nghe lời điện áp','amber',K('a3_1',.65,.9)*(t<cue('a3_2').start?1:0)+(t>=cue('a3_4').start?K('a3_4',.2,.5):0),90,-30);
  const sr=t>=cue('a3_2').start&&t<cue('a3_3').start,sf=t>=cue('a3_3').start&&t<cue('a3_4').start;
  if(sr)stat('V_bi + V_R','ngược: hàng rào cao thêm, vùng nghèo rộng',K('a3_2',.35,.5));
  if(sf)stat('V_bi − V_a','thuận: hàng rào thấp đi, dòng tăng theo hàm mũ',K('a3_3',.35,.5));
  if(sr)pin(2,V3(C.W*.5,C.ec(C.W*.5)-.2,1),'Vùng nghèo rộng ra','','rose',K('a3_2',.5,.7),90,-40);
  if(sf)pin(2,V3(1.0,C.ec(1)+.3,.5),'Electron tràn qua','','green',K('a3_3',.5,.7),90,-60);
}});

/* ===== ACT 4: Vùng nghèo, điện trường, điện dung ===== */
ACTS.push({id:'a4',from:'a4_1',to:'a4_6',
cam(){return camT([['a4_1',0,[1.8,2.6,8.5],[.8,.7,0],38],['a4_2',0,[1.6,2.8,9.5],[1.2,.5,0],40],['a4_3',0,[2.2,2.2,11.5],[2.2,-.2,0],42],['a4_4',0,[1.4,2.4,9],[1.2,-.3,0],38],['a4_5',0,[1.4,3,10],[.6,.8,0],40],['a4_6',1,[.8,3,10.5],[.8,.6,0],40]]);},
build(g){const S={C:Contact(g,{W0:1.9})};S.ar=[];
  for(let i=0;i<9;i++)for(let j=0;j<2;j++){const a=new THREE.Group();const sh=cyl(.03,.03,1,COL.fermi);sh.rotation.z=Math.PI/2;sh.position.x=-.5;const hd=new THREE.Mesh(new THREE.ConeGeometry(.09,.22,12),new THREE.MeshBasicMaterial({color:COL.fermi}));hd.rotation.z=Math.PI/2;hd.position.x=-1.0;a.add(sh,hd);a.userData={fx:(i+.5)/9,z:j?.55:-.55};g.add(a);S.ar.push(a);}
  S.pl=box(.08,1,2.3,0xf59e0b,{emissive:0xf59e0b,emissiveIntensity:.6,transparent:true,opacity:.8});g.add(S.pl);
  S.cap=box(.08,1,2.3,0xcbd5e1,{emissive:0x7dd3fc,emissiveIntensity:.4,transparent:true,opacity:.6});g.add(S.cap);
  S.ln=lineObj([V3(0,0,0),V3(1,0,0)],0xffffff,.9);g.add(S.ln);return S;},
update(S,u,t){const C=S.C;
  C.setW0(1.9);let lift=0,w0=1.9;
  if(t>=cue('a4_2').start&&t<cue('a4_3').start)w0=lerp(1.9,1.2,ease(K('a4_2',.5,.9)));
  C.setW0(w0);
  if(t>=cue('a4_3').start&&t<cue('a4_4').start)lift=-3.4*ease(K('a4_3',.2,.7));
  else if(t>=cue('a4_4').start&&t<cue('a4_5').start)lift=-3.4*(.5+.5*Math.cos(K('a4_4',.1,.9)*Math.PI*2));
  else if(t>=cue('a4_5').start)lift=lerp(0,C.Vbi*.97,ease(K('a4_5',.3,.9)));
  if(t>=cue('a4_6').start){C.setW0(lerp(1.9,.85,Math.sin(K('a4_6',0,1)*Math.PI)*1));lift=0;}
  C.set(lift);C.marblesFrame(t,1,1,.12);C.ionsFrame(1,t);C.hideHop();C.dep.visible=false&&true;C.dep.material.opacity=.13;
  const av=ease(K('a4_1',.15,.55))*(t<cue('a4_4').start?1:0);
  S.ar.forEach(a=>{const x=a.userData.fx*C.W,len=Math.max(.05,(C.W-x)/C.W0*1.1);a.visible=av>.03&&x<C.W-.05;a.position.set(x+len*.0,C.ec(x)-.55,a.userData.z);a.scale.set(len,1,1);a.children[0].material.opacity=av;});
  const cv=ease(K('a4_4',.05,.3))*(t<cue('a4_5').start?1:0);S.pl.visible=S.cap.visible=S.ln.visible=cv>.02;
  const H=Math.max(.9,C.phiB-C.bulk+.6);S.pl.scale.y=S.cap.scale.y=H;S.pl.position.set(C.W,C.bulk-.5+H/2,0);S.cap.position.set(-.05,C.bulk-.5+H/2,0);
  S.pl.material.emissiveIntensity=S.cap.material.emissiveIntensity=.9/Math.max(.5,C.W);
  pin(0,V3(.15,C.phiB,1.2),'Điện trường lớn nhất','ngay mặt tiếp xúc','amber',K('a4_2',.05,.3)*(t<cue('a4_3').start?1:0),-130,-40);
  pin(1,V3(C.W*.55,C.bulk+.7,1.2),'Pha tạp dày → W mỏng','','rose',K('a4_2',.65,.9)*(t<cue('a4_3').start?1:0),100,-50);
  if(t>=cue('a4_3').start&&t<cue('a4_4').start){const f=K('a4_3',0,1);stat(f<.55?'W = 0,338 μm':'W = 0,873 μm',f<.55?'chưa đặt điện áp':'ngược 5 V: gấp 2,6 lần',1);
    pin(0,V3(C.W*.5,C.ec(C.W*.5)-.3,1.2),'E_max: 5·10⁴ → 1,35·10⁵ V/cm','','amber',K('a4_3',.5,.7),100,-60);}
  if(t>=cue('a4_4').start&&t<cue('a4_5').start){pin(0,V3(C.W/2,C.bulk+.2,1.2),'Khe càng rộng, C càng nhỏ','C = ε / W','',cv,90,-60);stat('C còn 39 %','khi ngược 5 V',K('a4_4',.55,.7));}
  if(t>=cue('a4_5').start&&t<cue('a4_6').start)pin(0,V3(.8,C.ec(.8)+.2,1.2),'V_bi = điện áp làm phẳng nền','','green',K('a4_5',.45,.7),90,-60);
  if(t>=cue('a4_6').start){pin(0,V3(C.W*.5,C.bulk+.4,1.2),'Pha tạp dày: C lớn','','rose',K('a4_6',.4,.55)*(1-K('a4_6',.6,.7)),90,-60);pin(1,V3(C.W*.5,C.bulk+.4,1.2),'Pha tạp thưa: C nhỏ','','',K('a4_6',.8,1),90,-60);}
}});

/* ===== ACT 5: Lực ảnh ===== */
ACTS.push({id:'a5',from:'a5_1',to:'a5_5',
cam(){return camT([['a5_1',0,[-.5,2.2,10],[.5,1,0],40],['a5_2',0,[-.8,1.8,8.5],[0,.9,0],38],['a5_3',0,[1.8,2.6,11.5],[1.6,1.1,0],40],['a5_4',0,[1.3,2.2,9.2],[1.0,1.6,0],36],['a5_5',1,[2,2.8,11.5],[1.6,1.1,0],40]]);},
build(g){const S={};
  S.metal=box(5,2.8,1.6,0xaab4c4,{metalness:.8,roughness:.28});S.metal.position.set(-2.5,.2,0);g.add(S.metal);
  S.mir=new THREE.Mesh(new THREE.PlaneGeometry(2.4,3),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.1,side:THREE.DoubleSide}));S.mir.rotation.y=Math.PI/2;S.mir.position.set(.01,.2,0);g.add(S.mir);
  S.e=marble(COL.e,.17,3);S.im=marble(0xc4b5fd,.17,3);g.add(S.e,S.im);S.pl=label('+','#ddd6fe',.5);g.add(S.pl);S.link=lineObj([V3(),V3(1,0,0)],0xc4b5fd,.8);g.add(S.link);
  S.ramp=Land({x0:.05,x1:4,n:80,zw:.5,yb:0,thick:.06,color:0xf59e0b,opacity:.8,edge:0xfcd34d});S.dip=Land({x0:.05,x1:4,n:80,zw:.5,yb:0,thick:.06,color:0xa78bfa,opacity:.8,edge:0xddd6fe});
  S.sum=Land({x0:.05,x1:4,n:100,zw:1.0,yb:0,thick:.14,color:0x38bdf8,opacity:.95,edge:0xbae6fd});S.old=Land({x0:.0,x1:4,n:60,zw:.5,yb:0,thick:.04,color:0xffffff,opacity:.35,edge:0xffffff});
  g.add(S.ramp.group,S.dip.group,S.sum.group,S.old.group);S.dB=bar(1,COL.bad,.07);g.add(S.dB);S.rb=marble(COL.e,.14,3);g.add(S.rb);return S;},
update(S,u,t){const PH=2.2,aI=.06;
  const sc1=ease(K('a5_2',.1,.5)),eIn=ease(K('a5_5',.1,.8));let E=.5;if(t>=cue('a5_5').start)E=lerp(.5,.5*10,eIn); else E=.5;
  const Ed=Math.min(E,1.9); // hiển thị gọn
  const xm=Math.sqrt(aI/Ed),dphi=2*Math.sqrt(aI*Ed);
  const U=x=>PH-Ed*x-aI/Math.max(x,.03)*(x<.03?.0+1:1);
  const phase1=t<cue('a5_3').start;
  // a5_1..a5_2: bi và ảnh
  const x0=lerp(2.8,.55,easeInOut(K('a5_1',.2,1)))*(t<cue('a5_2').start?1:0)+(t>=cue('a5_2').start?lerp(.9,.5,Math.sin(K('a5_2',0,1)*Math.PI)):0);
  const sv=phase1?1:0;S.metal.visible=true;S.e.visible=S.im.visible=S.pl.visible=S.link.visible=S.mir.visible=sv>0;
  S.e.position.set(x0,.9,0);setMarble(S.e,sv);S.im.position.set(-x0,.9,0);setMarble(S.im,sv*sc1);S.pl.position.set(-x0,1.35,0);S.pl.material.opacity=sc1;
  S.link.geometry.setFromPoints([V3(-x0,.9,0),V3(x0,.9,0)]);S.link.material.opacity=.8*sc1;
  pin(0,V3(-x0,.9,0),'Điện tích ảnh +','đối xứng qua mặt kim loại','',K('a5_2',.35,.6)*(t<cue('a5_3').start?1:0),-130,-40);
  pin(1,V3(0,.9,0),'Cách nhau 2x','hút nhau','rose',K('a5_2',.65,.9)*(t<cue('a5_3').start?1:0),90,-60);
  // a5_3..: ba đường thế năng
  const gv=t>=cue('a5_3').start-.1;S.ramp.group.visible=S.dip.group.visible=S.sum.group.visible=S.old.group.visible=gv;
  if(gv){const kr=easeOut(K('a5_3',.05,.3)),kd=easeOut(K('a5_3',.25,.5)),ks=easeOut(K('a5_3',.5,.8));
    S.ramp.update(x=>(PH-Ed*x)*kr);S.dip.update(x=>PH*kr+(-aI/Math.max(x,.03))*kd-.0);
    S.old.update(x=>PH-Ed*x);S.sum.update(x=>PH-Ed*x-aI/Math.max(x,.03)*ks);S.sum.mat.opacity=.85*ks;S.sum.edge.visible=ks>.05;S.sum.group.visible=ks>.02;S.ramp.mat.opacity=.8*(1-.6*ks);S.dip.mat.opacity=.8*(1-.6*ks);
    S.dB.visible=ks>.5;S.dB.position.set(xm,U(xm),0.0);S.dB.scale.y=Math.max(.01,dphi*ks);S.dB.position.y=U(xm);
    const ax=lerp(3.6,xm,easeInOut((K('a5_3',.6,1)+K('a5_4',0,1)+.0)%1));S.rb.visible=ks>.5;S.rb.position.set(ax,Math.max(U(ax),.1)+.2,.0);setMarble(S.rb,ks);
    pin(0,V3(2.4,PH-Ed*2.4,0),'Dốc do điện trường','','amber',K('a5_3',.15,.3)*(1-K('a5_3',.55,.7)),90,-50);
    pin(1,V3(.2,PH-1.1,0),'Thế năng ảnh','hút về kim loại','',K('a5_3',.35,.5)*(1-K('a5_3',.7,.85)),90,60);
    pin(2,V3(xm,U(xm),0),'Đỉnh bị cắt thấp','dịch gần mặt kim loại','green',K('a5_3',.8,1)+(t>=cue('a5_4').start?1:0)*(1-K('a5_5',0,.2)),90,-60);}
  if(t>=cue('a5_4').start&&t<cue('a5_5').start){const f=K('a5_4',0,1);stat(f<.5?'x_m = 1,75 nm':'Δφ = 35 mV',f<.5?'đỉnh cách mặt kim loại':'hàng rào bị hạ',1);}
  if(t>=cue('a5_5').start)stat('E × 10 → Δφ × √10','≈ 111 mV: dòng ngược cứ tăng nhẹ',K('a5_5',.3,.5));
}});

/* ===== ACT 6: Trạng thái bề mặt, ghim mức Fermi ===== */
function MiniBarrier(g,x0,pinned){const M={g};M.grp=new THREE.Group();M.grp.position.x=x0;g.add(M.grp);
  M.metal=tower(1,COL.gold,1.6);M.metal.position.set(-2.2,0,0);M.grp.add(M.metal);M.ml=label('Au','#fff',.4);M.ml.visible=false;
  M.land=Land({x0:0,x1:3.2,n:60,zw:1.6,yb:-.8,color:0x0b5a80,opacity:.75,edge:0x7dd3fc});M.grp.add(M.land.group);M.cups=[];
  for(let i=0;i<8;i++){const c=new THREE.Mesh(new THREE.TorusGeometry(.1,.035,8,16),new THREE.MeshStandardMaterial({color:0xfbbf24,emissive:0xb45309,emissiveIntensity:.6}));c.rotation.x=Math.PI/2;c.userData.z=(i-3.5)*.19;M.grp.add(c);const m=marble(0xc4b5fd,.065,2.4);M.grp.add(m);M.cups.push([c,m]);}
  M.set=function(phiMetal,nCups,t){const hMetal=phiMetal*.65;this.metal.scale.y=hMetal;const free=phiMetal-4.01,H=pinned?lerp(free,.55,nCups)*1.8+.3:free*1.8+.3;
    this.land.update(x=>x<.0?H:(.5+(H-.5)*Math.pow(Math.max(0,1-x/1.6),2)));this.H=H;
    this.cups.forEach(([c,m],i)=>{const a=nCups>0?1:0;c.visible=a>0;c.position.set(.12,H+.05,c.userData.z*1.0);m.position.set(.12,H+.1+Math.abs(Math.sin(t*3+i))*.03,c.userData.z);setMarble(m,nCups>.5?.9:0);});};
  return M;}
ACTS.push({id:'a6',from:'a6_1',to:'a6_4',
cam(){return camT([['a6_1',0,[-3.2,2.4,8],[-3.2,.9,0],38],['a6_2',0,[-4.4,2.8,10.5],[-4,1.2,0],40],['a6_3',0,[1.6,2.8,10.5],[2,1.2,0],40],['a6_4',0,[1.6,2.8,10.5],[2,1.2,0],40],['a6_4',1,[-.6,3.4,17.5],[-.6,1.4,0],42]]);},
build(g){const S={A:MiniBarrier(g,-4.4,false),B:MiniBarrier(g,2.2,true)};S.g2=label('GaAs: số cốc bề mặt khổng lồ','#fcd34d',.46);S.g2.position.set(0,4.6,0);g.add(S.g2);S.ly=label('Ít cốc','#86efac',.5);S.ly.position.set(-2.8,4.3,0);S.lz=label('Nhiều cốc','#fca5a5',.5);S.lz.position.set(3.8,4.3,0);g.add(S.ly,S.lz);return S;},
update(S,u,t){const names=[['Au',5.1,COL.gold],['Al',4.28,0xb6c2d1],['Pt',5.65,0xe5e7eb]];
  const cyc=(f)=>{const k=Math.floor(f*3)%3,r=(f*3)%1;return [names[k],names[(k+1)%3],ease(cl((r-.45)*3))];};
  const show1=t<cue('a6_2').start?ease(K('a6_1',.2,.6)):1; // số cốc xuất hiện
  let fA=K('a6_2',.05,.95),fB=K('a6_3',.05,.95);
  const mix=(f,nC,M)=>{const [a,b,k]=cyc(f);const phi=lerp(a[1],b[1],k);M.metal.material.color.setHex(k<.5?a[2]:b[2]);M.ml.material.map=M.ml.material.map;M.set(phi,nC,t);return {phi,name:k<.5?a[0]:b[0]};};
  const stateA=t<cue('a6_2').start?{phi:5.1}:mix(fA,0,S.A);if(t<cue('a6_2').start)S.A.set(5.1,0,t);
  const nCB=t<cue('a6_2').start?0:1;
  const b1=t<cue('a6_3').start?(t<cue('a6_2').start?(()=>{S.B.set(5.1,0,t);return 0})():(()=>{S.B.set(5.1,1,t);return 0})()):mix(fB,1,S.B);
  // giai đoạn a6_1: hiện cốc ở A để minh họa
  if(t<cue('a6_2').start){S.A.set(5.1,1,t);S.B.set(5.1,1,t);S.A.cups.forEach(([c,m])=>{c.scale.setScalar(show1);setMarble(m,show1*.9);});}
  S.A.grp.visible=t<cue('a6_3').start||t>=cue('a6_4').start;S.B.grp.visible=t>=cue('a6_3').start;
  S.ly.visible=t>=cue('a6_2').start&&S.A.grp.visible;S.lz.visible=t>=cue('a6_3').start;S.ly.material.opacity=S.ly.visible?1:0;S.lz.material.opacity=S.lz.visible?1:0;
  S.g2.visible=t>=cue('a6_4').start;S.g2.material.opacity=ease(K('a6_4',.1,.4));
  if(t>=cue('a6_2').start&&t<cue('a6_3').start){const [aa,bb,kk]=cyc(fA);stat(kk<.5?aa[0]:bb[0],'đổi kim loại',1);}
  if(t>=cue('a6_3').start&&t<cue('a6_4').start){const [aa,bb,kk]=cyc(fB);stat(kk<.5?aa[0]:bb[0],'đổi kim loại',1);}
  pin(0,V3(-4.4+.12,S.A.H+.1,0),'Cốc bắt electron','trạng thái bề mặt','amber',K('a6_1',.5,.8)*(t<cue('a6_2').start?1:0),-120,-50);
  if(t>=cue('a6_2').start&&t<cue('a6_3').start)pin(1,V3(-4.4,S.A.H,0),'Đổi kim loại → hàng rào đổi','','green',.9,90,-70);
  if(t>=cue('a6_3').start&&t<cue('a6_4').start)pin(1,V3(2.2,S.B.H,0),'Đỉnh gần như không nhúc nhích','Fermi bị ghim','rose',.9,100,-70);
}});
