/* ===== ACT 7: Dòng Schottky — phát xạ nhiệt ===== */
ACTS.push({id:'a7',from:'a7_1',to:'a7_6',
cam(){return camT([['a7_1',0,[0,3,12],[.4,1,0],40],['a7_2',0,[1.4,2.6,10],[.8,.7,0],40],['a7_3',0,[.6,3,11.5],[.6,.7,0],40],['a7_4',0,[0,3.4,17],[0,1,0],42],['a7_5',1,[0,3.4,17],[0,1,0],42],['a7_6',0,[.6,3,11.5],[.6,.8,0],40]]);},
build(g){const S={};S.s=new THREE.Group();g.add(S.s);S.C=Contact(S.s,{});
  S.d=new THREE.Group();g.add(S.d);S.dA=new THREE.Group();S.dA.position.x=-6.2;S.dB=new THREE.Group();S.dB.position.x=2.0;S.d.add(S.dA,S.dB);
  S.A=Contact(S.dA,{phiB:.5,XL:-2.2,XR:3.8,W0:1.5,zw:2.0});S.B=Contact(S.dB,{phiB:.97,XL:-2.2,XR:3.8,W0:1.5,zw:2.0});
  S.la=label('Hàng rào thấp','#86efac',.5);S.la.position.set(-5,4.1,0);S.lb=label('Hàng rào cao hơn 0,1 V','#fca5a5',.5);S.lb.position.set(4.5,4.1,0);S.d.add(S.la,S.lb);
  return S;},
update(S,u,t){const dual=t>=cue('a7_4').start&&t<cue('a7_6').start;S.s.visible=!dual;S.d.visible=dual;
  const C=S.C;
  if(!dual){let lift=0,kT=.3,heat=1.4;
    if(t>=cue('a7_2').start&&t<cue('a7_3').start)lift=1.15*ease(K('a7_2',.3,.8));
    else if(t>=cue('a7_3').start&&t<cue('a7_4').start){const f=K('a7_3',0,1);lift=f<.5?lerp(1.15,0,ease(f*2)):lerp(0,-2.4,ease((f-.5)*2));}
    if(t>=cue('a7_6').start){const f=K('a7_6',0,1);kT=lerp(.18,.42,ease(f));heat=lerp(.5,2.4,ease(f));lift=.2;}
    C.set(lift);C.marblesFrame(t,heat,1,.12);C.ionsFrame(.8,t);C.hoppersFrame(t,1,kT);
    pin(0,V3(2.4,C.ec(2.4)+.2,.8),'Nền rung = nhiệt','','amber',K('a7_1',.3,.5)*(t<cue('a7_2').start?1:0),90,-60);
    pin(1,V3(.2,C.phiB,.9),'Đủ cao mới qua đồi','phát xạ nhiệt','green',K('a7_1',.6,.85)*(t<cue('a7_2').start?1:0),-120,-50);
    if(t>=cue('a7_2').start&&t<cue('a7_3').start){pin(0,V3(1.4,C.ec(1.4)+.2,.8),'Bán dẫn → kim loại: tăng vọt','','green',K('a7_2',.5,.7),90,-70);pin(1,V3(-1.4,.4,.8),'Kim loại → bán dẫn: không đổi','','',K('a7_2',.65,.85),-140,-50);}
    if(t>=cue('a7_3').start&&t<cue('a7_4').start){const f=K('a7_3',0,1);stat(f<.5?'J = J_sT·(e^{eVa/kT} − 1)':'ngược: J → −J_sT',f<.5?'thuận: tăng theo hàm mũ':'chỉ còn dòng nhỏ từ kim loại sang',1);}
    if(t>=cue('a7_6').start){const f=K('a7_6',0,1);stat(f<.5?'Lạnh: ít bi qua đồi':'Nóng: nhiều bi qua đồi',f<.5?'':'J_sT tăng theo T',1);}
  } else {
    const kd=.2;S.A.set(0);S.B.set(0);S.A.marblesFrame(t,1.4,1,.12);S.B.marblesFrame(t,1.4,1,.12);S.A.ionsFrame(.8,t);S.B.ionsFrame(.8,t);S.A.hoppersFrame(t,1,kd);S.B.hoppersFrame(t,1,kd);
    pin(0,V3(-6.2+.2,S.A.phiB+.1,1),'0,7 V','hàng rào','green',K('a7_4',.3,.45)*(t<cue('a7_5').start?1:0),-60,-60);pin(1,V3(2.2,S.B.phiB+.1,1),'0,8 V','hàng rào','rose',K('a7_4',.4,.55)*(t<cue('a7_5').start?1:0),90,-60);
    if(t<cue('a7_5').start)stat('× 48','chỉ cao hơn 0,1 V → dòng bão hòa nhỏ đi 48 lần',K('a7_4',.5,.65));
    else{const f=K('a7_5',0,1);stat(f<.5?'0,44 V':'0,34 V',f<.5?'hàng rào 0,8 V → đạt 10 A/cm²':'hàng rào 0,7 V → điện áp mở thấp hơn',1);}
  }
}});

/* ===== ACT 8: Schottky vs p–n ===== */
function lamp(col){const m=new THREE.Mesh(new THREE.SphereGeometry(.28,20,14),new THREE.MeshStandardMaterial({color:0x334155,emissive:col,emissiveIntensity:0,roughness:.3}));m.userData.col=col;return m;}
function lampSet(m,on){m.material.emissiveIntensity=.2+1.6*on;m.material.color.setHex(on>.5?m.userData.col:0x334155);}
ACTS.push({id:'a8',from:'a8_1',to:'a8_6',
cam(){return camT([['a8_1',0,[0,3.2,15.5],[0,1.3,0],42],['a8_2',0,[0,3.4,15.5],[0,1.8,0],42],['a8_3',0,[-3,3,12],[-3.5,1.8,0],40],['a8_4',0,[0,3.4,15.5],[0,1.5,0],42],['a8_5',1,[0,3.4,15.5],[0,1.5,0],42],['a8_6',0,[0,3,13],[0,1.2,0],40]]);},
build(g){const S={};
  S.L=new THREE.Group();S.L.position.x=-4;S.R=new THREE.Group();S.R.position.x=4;g.add(S.L,S.R);
  S.sh=Land({x0:-2,x1:2,n:60,zw:1.8,yb:-.6,color:0x0b5a80,opacity:.8,edge:0x7dd3fc});S.sh.update(x=>x<0?1.0:.3+.7*Math.pow(1-x/2,2));S.L.add(S.sh.group);
  S.pp=Land({x0:-2,x1:0,n:20,zw:1.8,yb:-.6,color:0x9d174d,opacity:.8,edge:0xfda4af});S.pp.update(x=>.3);S.pn=Land({x0:0,x1:2.4,n:20,zw:1.8,yb:-.6,color:0x0b5a80,opacity:.8,edge:0x7dd3fc});S.pn.update(x=>.3);S.R.add(S.pp.group,S.pn.group);
  S.mS=[];for(let i=0;i<14;i++){const m=marble(COL.e,.09);S.L.add(m);S.mS.push(m);}S.mH=[];for(let i=0;i<14;i++){const m=marble(COL.h,.09);S.R.add(m);S.mH.push(m);}
  S.lL=label('Schottky','#7dd3fc',.5);S.lL.position.set(0,3.6,0);S.L.add(S.lL);S.lR=label('p–n','#fda4af',.5);S.lR.position.set(0,3.6,0);S.R.add(S.lR);
  // cột áp và đèn
  const mk=(grp)=>{const t=new THREE.Group();const gl=glass(.5,2.4,.5,0xe2e8f0,.2);gl.position.y=1.2;const fill=new THREE.Mesh(new THREE.BoxGeometry(.42,1,.42),new THREE.MeshBasicMaterial({color:0xf5d547,transparent:true,opacity:.85}));fill.geometry.translate(0,.5,0);t.add(gl,fill);t.userData.fill=fill;t.position.set(-1.9,-.3,1.4);grp.add(t);return t;};
  S.cL=mk(S.L);S.cR=mk(S.R);S.lampL=lamp(0x4ade80);S.lampR=lamp(0x4ade80);S.lampL.position.set(1.6,2.9,1.2);S.lampR.position.set(1.6,2.9,1.2);S.L.add(S.lampL);S.R.add(S.lampR);
  S.mk1=box(.7,.04,.04,0xffffff);S.mk1.position.set(-1.9,.4+.312*2.4/.8,1.4);S.L.add(S.mk1);S.mk2=box(.7,.04,.04,0xffffff);S.mk2.position.set(-1.9,.4+.682*2.4/.8,1.4);S.R.add(S.mk2);
  // chồng thùng (a8_3)
  S.crates=new THREE.Group();for(let i=0;i<6;i++){const c=box(1.1-i*.0,.5,1.1,0xf59e0b,{emissive:0xb45309,emissiveIntensity:.35});c.position.set(0,.25+i*.55,0);S.crates.add(c);}S.crates.position.set(-3.5,0,1);g.add(S.crates);
  S.vb=bar(1,COL.good,.18);S.vb.position.set(1.5,0,1);g.add(S.vb);
  // bể chứa điện tích (a8_4)
  S.tank=new THREE.Group();const tg=glass(1.6,2.2,1.6,0xe2e8f0,.2);tg.position.y=1.1;S.water=new THREE.Mesh(new THREE.BoxGeometry(1.5,1,1.5),new THREE.MeshBasicMaterial({color:0xfb7185,transparent:true,opacity:.7}));S.water.geometry.translate(0,.5,0);S.tank.add(tg,S.water);S.tank.position.set(0,.2,.9);S.R.add(S.tank);
  S.sw=new THREE.Group();const sbar=box(1.4,.08,.08,0xe2e8f0);sbar.position.x=.7;S.sw.add(sbar);S.sw.position.set(0,-1.0,2.2);g.add(S.sw);
  S.apps=new THREE.Group();g.add(S.apps);
  const ch=box(1.1,1.4,.7,0x1e293b,{metalness:.5});ch.position.set(-4,.7,0);const p1=box(.12,.4,.04,0xd4d4d8);p1.position.set(-4.2,1.6,0);const p2=p1.clone();p2.position.x=-3.8;S.apps.add(ch,p1,p2);
  const clamp=new THREE.Mesh(new THREE.TorusGeometry(.6,.1,10,24,Math.PI),new THREE.MeshStandardMaterial({color:0xf5b82e,metalness:.8,roughness:.25}));clamp.position.set(0,.9,0);S.apps.add(clamp);
  const mast=cyl(.07,.12,2,0x94a3b8);mast.position.set(4,1,0);S.apps.add(mast);S.rings=[];for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.025,8,40),new THREE.MeshBasicMaterial({color:COL.e,transparent:true}));r.position.set(4,2.1,0);S.apps.add(r);S.rings.push(r);}
  const l1=label('Chỉnh lưu nhanh','#fff',.38);l1.position.set(-4,2.5,0);const l2=label('Kẹp điện áp','#fff',.38);l2.position.set(0,2.5,0);const l3=label('Chuyển mạch RF','#fff',.38);l3.position.set(4,3.2,0);S.apps.add(l1,l2,l3);
  return S;},
update(S,u,t){const on=(id)=>t>=cue(id).start;
  const stages=t<cue('a8_3').start||t>=cue('a8_4').start&&t<cue('a8_6').start;S.L.visible=S.R.visible=t<cue('a8_3').start||(t>=cue('a8_4').start&&t<cue('a8_6').start);
  S.crates.visible=S.vb.visible=t>=cue('a8_3').start&&t<cue('a8_4').start;S.apps.visible=t>=cue('a8_6').start;S.sw.visible=t>=cue('a8_4').start&&t<cue('a8_6').start;
  // marble chuyển động
  S.mS.forEach((m,i)=>{const s=(t*.5+i/14)%1;const H=rnd(i,Math.floor(t*.5+i/14))<.25;let x=H?lerp(1.8,-.2,Math.min(1,s*1.4)):lerp(1.8,.9,Math.abs(Math.sin(s*Math.PI)));const y=S.sh.y(Math.max(x,0))+.12;m.position.set(H&&x<0?x:x,H&&x<0?.12:y,(rnd(i,3)-.5)*1.4);setMarble(m,.95*(a8show(S,t,'L')));});
  S.mH.forEach((m,i)=>{const s=(t*.4+i/14)%1,x=lerp(0,2.2,s);m.position.set(x,.42+Math.abs(Math.sin(t*4+i))*.05,(rnd(i,4)-.5)*1.4);setMarble(m,(1-s)*a8show(S,t,'R')*.95);});
  // a8_2: cột áp
  const f2=K('a8_2',.05,.9),fS=cl(f2*(.682/.312)),fP=f2;let vL=.312*Math.min(1,f2*1.0),vR=.682*Math.min(1,f2*1.0);
  const fillL=Math.min(1,f2*2.0)*.312,fillR=f2*.682*(t>=cue('a8_2').start?1:0);
  S.cL.userData.fill.scale.y=Math.max(.01,(on('a8_2')?fillL*2.4/.8*(t<cue('a8_3').start?1:1):.01));S.cR.userData.fill.scale.y=Math.max(.01,(on('a8_2')?fillR*2.4/.8:.01));
  const ofL=on('a8_2')&&fillL>=.312-1e-3,ofR=on('a8_2')&&fillR>=.682-1e-3;lampSet(S.lampL,ofL?1:0);lampSet(S.lampR,ofR?1:0);
  S.mk1.visible=S.mk2.visible=on('a8_2');
  pin(0,V3(-4+1.6,2.9,1.2),'Schottky mở sớm','0,312 V','green',K('a8_2',.35,.55)*(t<cue('a8_3').start?1:0),-110,-30);pin(1,V3(4+1.6,2.9,1.2),'p–n mở muộn','0,682 V','rose',K('a8_2',.6,.8)*(t<cue('a8_3').start?1:0),90,-30);
  // a8_3: chồng thùng
  if(on('a8_3')&&t<cue('a8_4').start){const k=K('a8_3',.1,.7);S.crates.children.forEach((c,i)=>{const kk=easeOut(invLerp(i*.12,i*.12+.3,k));c.scale.y=Math.max(.01,kk);c.position.y=(.25+i*.55)*kk+.0;c.visible=kk>.02;});
    S.vb.scale.y=Math.max(.01,.37*2.4/.8*ease(K('a8_3',.5,.9)));
    pin(0,V3(-3.5,3.3,1),'Dòng × 1 000 000','sáu bậc độ lớn','amber',K('a8_3',.4,.6),-110,-30);pin(1,V3(1.5,1.2,1),'chỉ lệch 0,37 V','logarit','green',K('a8_3',.6,.8),90,-30);}
  // a8_4–5: bể và công tắc
  if(on('a8_4')&&t<cue('a8_6').start){const f=KR('a8_4','a8_5',0,1);const cyc=(f*2)%1; const fwd=cyc<.35;const water=fwd?ease(cyc/.3):Math.max(0,1-(cyc-.35)/.5);
    S.water.scale.y=Math.max(.01,water*2.0);S.sw.rotation.z=fwd?.35:-.35;
    const rec=on('a8_5');const sOn=fwd?1:(on('a8_5')?0:Math.max(0,1-(cyc-.35)/.02));const pOn=fwd?1:(water>.02?1:0);
    lampSet(S.lampL,sOn);lampSet(S.lampR,pOn);S.lampR.material.color.setHex(pOn>.5&&!fwd?0xf59e0b:(pOn>.5?0x4ade80:0x334155));S.lampR.material.emissive.setHex(pOn>.5&&!fwd?0xf59e0b:0x4ade80);
    S.cL.visible=S.cR.visible=false;S.mk1.visible=S.mk2.visible=false;S.tank.visible=true;
    pin(0,V3(4,1.8,.9),'Xô điện tích thiểu số','phải múc cạn mới tắt','rose',K('a8_4',.3,.6),100,-60);
    pin(1,V3(-4,1.0,1),'Không có xô','tắt tức thì','green',K('a8_4',.6,.85),-110,-50);
    if(on('a8_5'))stat(K('a8_5',0,1)<.5?'picô giây':'nanô giây',K('a8_5',0,1)<.5?'Schottky':'p–n: chậm hơn cả nghìn lần',1);}
  else S.tank.visible=false;
  if(on('a8_6')){S.rings.forEach((r,i)=>{const s=((t*.7+i/3)%1);r.scale.setScalar(.3+s*1.8);r.material.opacity=.8*(1-s);});}
}});
function a8show(S,t,side){return (t<cue('a8_3').start||(t>=cue('a8_4').start&&t<cue('a8_6').start))?1:0;}
