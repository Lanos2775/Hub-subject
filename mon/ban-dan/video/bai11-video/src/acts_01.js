/* ===== ACT 0: Mở đầu ===== */
ACTS.push({id:'a0',from:'a0_1',to:'a0_5',
cam(){return camT([['a0_1',0,[-4.2,1.2,6.5],[0,.3,0],42],['a0_1',1,[-1.5,2.2,5],[-.6,.45,0],36],['a0_2',0,[0,2.4,11.5],[0,.8,0],40],['a0_2',1,[0,2.4,11.5],[0,.8,0],40],
 ['a0_3',0,[-3,2.4,8],[0,1.1,0],40],['a0_3',1,[3.4,2.8,8.5],[0,1.2,0],40],['a0_4',0,[0,4.5,12],[0,.6,0],42],['a0_4',1,[-3,2.6,9],[0,.3,0],38],
 ['a0_5',0,[0,2.8,10.5],[0,1.2,0],40],['a0_5',1,[1,2.4,9],[0,1.2,0],38]]);},
build(g){const S={};
  // chip + bo mạch + chân + đường mạch
  S.chip=new THREE.Group();const pcb=box(9,.2,5,0x0c3b2e,{metalness:.2,roughness:.6});pcb.position.y=-.2;S.chip.add(pcb);
  const body=box(2.8,.45,2.2,0x10151d,{metalness:.5,roughness:.35});body.position.set(1.4,.1,0);S.chip.add(body);
  for(let i=0;i<5;i++){const p=box(.9,.06,.16,COL.gold,{metalness:.9,roughness:.2});p.position.set(-.45,.0,-.8+i*.4);S.chip.add(p);}
  const trace=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-4.2,0,0),V3(-1.2,.0,0),V3(.1,.0,0)]),24,.045,8),new THREE.MeshStandardMaterial({color:0xd97706,metalness:.9,roughness:.25,emissive:0x7c2d12,emissiveIntensity:.35}));trace.position.z=0; S.chip.add(trace);
  S.gate=glass(.12,1.1,.9,COL.bad,.35);S.gate.position.set(-2.3,.55,0);S.chip.add(S.gate);
  S.flow=[];for(let i=0;i<10;i++){const m=marble(COL.e,.08);S.chip.add(m);S.flow.push(m);}
  g.add(S.chip);
  // hai kiểu tiếp xúc: Schottky (đồi) và dây dẫn (phẳng)
  S.two=new THREE.Group();g.add(S.two);
  S.hill=Land({x0:-2.4,x1:2.4,n:70,zw:1.6,yb:-.4,color:COL.semi,opacity:.8,edge:0x7dd3fc});S.hill.update(x=>x<0?.9:.3+.6*Math.pow(1-x/2.4,3));S.hill.group.position.x=-3.1;S.two.add(S.hill.group);
  S.flat=Land({x0:-2.4,x1:2.4,n:20,zw:1.6,yb:-.4,color:0x15803d,opacity:.8,edge:0x86efac});S.flat.update(x=>.12);S.flat.group.position.x=3.1;S.two.add(S.flat.group);
  S.tm=[];for(let i=0;i<16;i++){const m=marble(COL.e,.1);S.two.add(m);S.tm.push(m);}
  S.lh=label('Điốt Schottky','#7dd3fc',.5);S.lh.position.set(-3.1,2.1,0);S.two.add(S.lh);S.lf=label('Dây dẫn tốt','#86efac',.5);S.lf.position.set(3.1,2.1,0);S.two.add(S.lf);
  // tấm khí điện tử 2 chiều giữa hai khối
  S.sheet=new THREE.Group();g.add(S.sheet);
  const s1=box(7,.9,3,0x1e3a5f,{metalness:.5,roughness:.4,transparent:true,opacity:.75});s1.position.y=.55;const s2=box(7,.9,3,0x4c1d6b,{metalness:.5,roughness:.4,transparent:true,opacity:.75});s2.position.y=-.55;
  const pl=new THREE.Mesh(new THREE.BoxGeometry(6.8,.05,2.8),new THREE.MeshBasicMaterial({color:COL.e,transparent:true,opacity:.55}));S.sheet.add(s1,s2,pl);
  S.sm=[];for(let i=0;i<26;i++){const m=marble(COL.e,.09);S.sheet.add(m);S.sm.push(m);}
  S.dish=new THREE.Group();const dsh=new THREE.Mesh(new THREE.SphereGeometry(.9,24,12,0,Math.PI*2,0,Math.PI/2.2),new THREE.MeshStandardMaterial({color:0xe2e8f0,metalness:.8,roughness:.25,side:THREE.DoubleSide}));dsh.rotation.x=-1.0;S.dish.add(dsh);
  const feed=cyl(.03,.03,.9,0xf5b82e);feed.position.set(0,.4,.5);feed.rotation.x=.55;S.dish.add(feed);const mast=cyl(.06,.1,1.2,0x94a3b8);mast.position.y=-.8;S.dish.add(mast);S.dish.position.set(0,2.5,0);S.sheet.add(S.dish);
  // sân địa hình + bậc thềm
  S.hills=Land({x0:-7,x1:7,n:140,zw:3.4,yb:-1.5,color:0x0f4c75,opacity:.9,edge:0x7dd3fc});g.add(S.hills.group);
  S.ball=marble(COL.e,.2,3.2);g.add(S.ball);
  S.rooms=new THREE.Group();g.add(S.rooms);S.step=Land({x0:-4.5,x1:4.5,n:120,zw:2.4,yb:-1,color:0x0f4c75,opacity:.92,edge:0x7dd3fc});S.rooms.add(S.step.group);
  S.rb=marble(COL.e,.16,3);S.rooms.add(S.rb);S.ghost=marble(0xc4b5fd,.16,3.4);S.rooms.add(S.ghost);
  return S;},
update(S,u,t){
  // — a0_1: chân chip, câu hỏi "sao không chặn?"
  const A1=pulse(t,cue('a0_1').start-1,cue('a0_1').start,cue('a0_2').start-.4,cue('a0_2').start+.2);
  setAlpha(S.chip,A1);
  S.flow.forEach((m,i)=>{const s=((t*.55+i/10)%1);const x=lerp(-4.2,.9,s);m.position.set(x,.1,(rnd(i)-.5)*.05);setMarble(m,A1*ease(s*8)*(1-ease((s-.9)*10)));});
  S.gate.material.opacity=.15+.28*Math.abs(Math.sin(t*3))*A1;S.gate.scale.y=.6+.4*Math.abs(Math.sin(t*3));
  pin(0,V3(-2.3,1.0,0),'Sao không chặn dòng?','chỗ nối chân chip','rose',A1*K('a0_1',.35,.5));
  // — a0_2: hai kiểu chạm
  const A2=pulse(t,cue('a0_2').start-.3,cue('a0_2').start+.5,cue('a0_3').start-.4,cue('a0_3').start+.2);setAlpha(S.two,A2);
  S.tm.forEach((m,i)=>{const L=i<8,s=((t*.7+i/8)%1);let x,y;
    if(L){x=-3.1+lerp(-2,2.2,s);const hy=S.hill.y(x+3.1);y=hy+.12+Math.abs(Math.sin(t*5+i))*.1;if(x+3.1<0.2&&x+3.1>-.3)y=Math.max(y,.9+.12);if(rnd(i,Math.floor(t*.7+i/8))>.18&&x>-3.1+.2){x=-3.1+lerp(-2,.9,Math.abs(Math.sin(s*Math.PI)));y=S.hill.y(x+3.1)+.12;}}
    else{x=3.1+lerp(-2.3,2.3,i%2?s:1-s);y=.24+Math.abs(Math.sin(t*5+i))*.06;}
    m.position.set(x,y,(rnd(i,4)-.5)*1.2);setMarble(m,A2*.95);});
  S.hill.mat.opacity=S.flat.mat.opacity=.8;
  // — a0_3: tấm 2-DEG + anten
  const A3=pulse(t,cue('a0_3').start-.3,cue('a0_3').start+.6,cue('a0_4').start-.4,cue('a0_4').start+.2);setAlpha(S.sheet,A3);S.dish.rotation.y=t*.7;
  S.sm.forEach((m,i)=>{const s=((t*.35*(.6+rnd(i))+rnd(i,3))%1);m.position.set(lerp(-3.2,3.2,s),0.03,(rnd(i,5)-.5)*2.4+Math.sin(t*2+i)*.06);setMarble(m,A3);});
  pin(0,V3(0,0,1.4),'Khí điện tử 2 chiều','',null,A3*K('a0_3',.4,.6),90,40);
  // — a0_4: thế giới địa hình
  const A4=pulse(t,cue('a0_4').start-.3,cue('a0_4').start+.7,cue('a0_5').start-.4,cue('a0_5').start+.2);S.hills.group.visible=S.ball.visible=A4>.02;
  const hv=easeOut(K('a0_4',0,.45));S.hills.update(x=>hv*(.9*Math.sin(x*.7+.4)+.5*Math.sin(x*1.5)-.0*x));S.hills.mat.opacity=.9*A4;
  const bx=-6+12*((t*.12)%1);S.ball.position.set(bx,S.hills.y(bx)+.22,0);setMarble(S.ball,A4);
  pin(0,V3(bx,S.hills.y(bx)+.3,0),'Cao = năng lượng cao','','amber',A4*K('a0_4',.5,.7),70,-60);
  // — a0_5: bậc thềm: thấp / cao / mỏng
  const A5=pulse(t,cue('a0_5').start-.3,cue('a0_5').start+.7,cue('a0_5').end+.2,cue('a0_5').end+.4);S.rooms.visible=A5>.02;S.step.mat.opacity=.92*A5;
  const ph=KR('a0_5','a0_5',0,1),mode=Math.min(2,Math.floor(ph*3)),mp=(ph*3)%1;
  const hgt=[.7,2.3,2.3][mode],thick=[1.6,1.6,.16][mode];
  S.step.update(x=>x<-thick/2?0:(x<thick/2?hgt:0));
  const bounce=Math.abs(Math.sin(t*3));let rx,ry,ra=1,gx=-9,ga=0;
  if(mode===0){const u2=ease(mp);rx=lerp(-3.2,3.2,u2);ry=.18+(Math.abs(rx)<1.4?hgt+.1:0)+Math.sin(Math.PI*cl(mp*1.4))*.0+bounce*.05*(1-u2);if(Math.abs(rx)<thick/2+.2)ry=hgt+.2;else ry=(rx>0?0:0)+.18+Math.sin(Math.PI*cl((rx+2.4)/1.4))*.8*(rx>-2.4&&rx<-1)+0;}
  else if(mode===1){rx=-3.2+Math.min(1,mp*1.6)*2.2-Math.abs(Math.sin(mp*14))*.12*(mp>.55?1:0);ry=.18+Math.sin(Math.PI*cl(mp*3))*.4*(mp<.5?1:0)+(mp>.6?Math.abs(Math.sin(mp*18))*.6:0);}
  else{rx=lerp(-3.2,-1.1,ease(cl(mp*2)));ry=.18;ra=1-cl((mp-.5)*6);ga=ease((mp-.4)*5)*(1-ease((mp-.95)*20));gx=lerp(-1.1,3.2,ease(cl((mp-.45)*1.8)));}
  S.rb.position.set(rx,ry,0);setMarble(S.rb,A5*ra);S.ghost.position.set(gx,.18+Math.sin(t*20)*.03,0);setMarble(S.ghost,A5*ga*.8);
  pin(0,V3(0,hgt+.1,0),['Bậc thấp: bi vượt qua','Bậc cao: bi bị chặn','Bậc mỏng: xuyên hầm'][mode],'',['green','rose',null][mode],A5*(.4+.6*Math.min(1,mp*3)),80,-70);
}});

/* ===== ACT 1: Công thoát, ái lực, mức Fermi ===== */
ACTS.push({id:'a1',from:'a1_1',to:'a1_5',
cam(){return camT([['a1_1',0,[0,3.4,13.5],[0,2.4,0],40],['a1_2',0,[-3.0,3.2,11.2],[-2.8,2.5,0],40],['a1_3',0,[0,3.6,17],[0,2.6,0],42],['a1_4',0,[2.5,3.2,12.2],[2.6,2.3,0],40],['a1_5',0,[2.5,3.0,11.5],[2.4,2.0,0],38],['a1_5',1,[0,3.6,13.5],[0,2.2,0],42]]);},
build(g){const S={},HS=.9;S.HS=HS;
  S.lid=glass(14,.12,4,0xe2e8f0,.22);g.add(S.lid);const le=lineObj([V3(-7,0,2),V3(7,0,2),V3(7,0,-2),V3(-7,0,-2),V3(-7,0,2)],0xe2e8f0,.9);S.lid.add(le);
  S.metal=new THREE.Group();const mb=box(4.2,1.3,2.6,0xaab4c4,{metalness:.8,roughness:.28});mb.position.y=-.65;const sea=new THREE.Mesh(new THREE.BoxGeometry(4.14,.6,2.54),new THREE.MeshBasicMaterial({color:0x2a8fd6,transparent:true,opacity:.35,depthWrite:false}));sea.position.y=-.3;S.metal.add(mb,sea);
  S.mm=[];for(let i=0;i<14;i++){const m=marble(COL.e,.1);S.metal.add(m);S.mm.push(m);}
  S.metal.position.x=-3;g.add(S.metal);
  S.fm=fermiPlane(4.3,2.7,0,COL.fermi,.4);S.fm.position.x=-3;g.add(S.fm);
  S.barM=bar(1,COL.good,.12);g.add(S.barM);S.esc=marble(COL.e,.13,3.4);g.add(S.esc);
  S.tw=[];const mets=[['Ag',4.26,0x94a3b8],['Al',4.28,0xb6c2d1],['Ti',4.33,0x8d96a6],['Au',5.1,COL.gold],['Ni',5.15,0xa7b0bd],['Pt',5.65,0xe5e7eb]];
  S.towers=new THREE.Group();g.add(S.towers);mets.forEach((m,i)=>{const t=tower(m[1]*HS,m[2],.7);t.position.set(-4.4+i*1.75,0,0);t.userData.h=m[1]*HS;S.towers.add(t);const l=label(m[0],'#ffffff',.42);l.position.set(-4.4+i*1.75,-.55,1);S.towers.add(l);S.tw.push(t);});
  S.semi=new THREE.Group();const sb=box(4.6,1.3,2.6,0x0b3a5c,{metalness:.35,roughness:.5});sb.position.set(0,-.65+ (4.6*0),0);S.semi.add(sb);S.semi.position.set(3.4,0,0);g.add(S.semi);
  S.sm=[];for(let i=0;i<10;i++){const m=marble(COL.e,.1);g.add(m);S.sm.push(m);}
  S.barX=bar(1,COL.good,.12);S.barN=bar(1,COL.e,.12);S.barS=bar(1,COL.viol,.12);g.add(S.barX,S.barN,S.barS);
  S.fs=fermiPlane(4.6,2.7,0,COL.fermi,.4);S.fs.position.x=3.4;g.add(S.fs);
  S.don=[];for(let i=0;i<6;i++){const d=new THREE.Mesh(new THREE.OctahedronGeometry(.1),new THREE.MeshStandardMaterial({color:COL.don,emissive:0xb45309,emissiveIntensity:.8}));g.add(d);S.don.push(d);}
  return S;},
update(S,u,t){const HS=S.HS,LID=5.65*HS+.4;
  const lidIn=easeOut(K('a1_1',0,.4));S.lid.position.set(0,lerp(LID+3,LID,lidIn),0);setAlpha(S.lid,lidIn);
  const phiM=5.1*HS; // Au
  const showMetal=1-ease(KR('a1_3','a1_3',.05,.25));const metalBack=ease(KR('a1_5','a1_5',.5,.8));const mA=cl(Math.max(showMetal,metalBack));
  const mv=ease(K('a1_1',.3,.6));setAlpha(S.metal,mA*mv);setFade(S.fm,mA*mv);
  S.metal.position.x=lerp(0,-3,easeInOut(K('a1_1',.5,1)))*(1-ease(K('a1_3',.05,.25)))+(-4.6*(1-0)*0);
  S.fm.position.x=S.metal.position.x;
  S.mm.forEach((m,i)=>{m.position.set(S.metal.position.x+(rnd(i)-.5)*3.6,-.12-rnd(i,2)*.3+Math.sin(t*2+i)*.04,(rnd(i,3)-.5)*2);setMarble(m,mA*mv*.9);});
  // thanh công thoát φm (a1_2)
  const bm=easeOut(K('a1_2',.1,.5))*(1-ease(K('a1_3',0,.25)))+ (1-0)*0;S.barM.visible=bm>.02;S.barM.position.set(S.metal.position.x+1.2,0,.9);S.barM.scale.y=Math.max(.01,lerp(.01,LID,bm));S.barM.scale.x=S.barM.scale.z=1;
  const es=((t*.4)%1);S.esc.visible=K('a1_2',.3,1)>0&&K('a1_3',0,.1)<.1;const ex=S.metal.position.x+1.2,ey=es<.6?lerp(0,LID-.05,easeOut(es/.6)):LID-.05;S.esc.position.set(ex+(es>.6?(es-.6)*3:0),ey+(es>.6?(es-.6)*2.2:0),.9);setMarble(S.esc,S.esc.visible?(1-ease((es-.85)*6.6)):0);
  pin(0,V3(S.metal.position.x-.6,0,1.3),'Mức Fermi','mặt biển electron','amber',mA*K('a1_2',.1,.3)*(1-K('a1_3',0,.2)),-110,-30);
  pin(1,V3(S.metal.position.x+1.2,LID/2,.9),'Công thoát φ_m','','green',K('a1_2',.45,.65)*(1-K('a1_3',0,.2)),90,-20);
  pin(2,V3(0,LID,2),'Mức chân không','trần kính','',easeOut(K('a1_1',.5,.8))*(1-K('a1_2',.2,.5)),90,-20);
  // tháp (a1_3)
  const tin=K('a1_3',.05,.7),tout=1-ease(K('a1_4',0,.3));S.towers.visible=tin>0&&tout>.02;
  S.tw.forEach((tw,i)=>{const k=easeOut(invLerp(i*.08,i*.08+.35,tin));tw.scale.y=Math.max(.01,k);tw.material.emissiveIntensity=(i===1||i===3||i===5)?.45:0;tw.material.emissive.setHex(i===1?0x0ea5e9:(i===3?0xb45309:0x888888));});
  S.towers.children.forEach(o=>{if(o.isSprite)o.material.opacity=tin>0?tout:0;else o.material.opacity=1});setAlpha(S.towers,tin>0?tout:0);S.tw.forEach((tw,i)=>tw.scale.y=Math.max(.01,easeOut(invLerp(i*.08,i*.08+.35,tin))));
  const tp=(i,h)=>V3(-4.4+i*1.75,h,0);
  pin(0,tp(1,4.28*HS),'Nhôm 4,28 V','giữ electron lỏng','',K('a1_3',.35,.55)*tout,-110,-40);
  pin(1,tp(3,5.1*HS),'Vàng 5,1 V','','amber',K('a1_3',.55,.75)*tout,-60,-70);
  pin(2,tp(5,5.65*HS),'Bạch kim 5,65 V','giữ chặt nhất','rose',K('a1_3',.72,.9)*tout,-120,-70);
  // bán dẫn (a1_4, a1_5)
  const sin_=ease(K('a1_4',0,.25));const chi=4.01*HS,phin=.45,Ec=LID-chi-.4;const sx=3.4;
  S.semi.visible=sin_>.02;S.semi.position.y=Ec-.0; S.semi.children[0].position.y=-.65; setAlpha(S.semi,sin_);
  S.fs.position.y=Ec-phin;setFade(S.fs,sin_);
  S.sm.forEach((m,i)=>{m.position.set(sx-2+i*.45+Math.sin(t*2+i)*.05,Ec+.12+Math.abs(Math.sin(t*3+i))*.06,(rnd(i,4)-.5)*1.8);setMarble(m,sin_);});
  S.don.forEach((d,i)=>{d.position.set(sx-1.8+i*.7,Ec-.35,.5*(i%2?1:-1));d.visible=sin_>.02;d.material.opacity=sin_;});
  S.barX.visible=K('a1_4',.3,1)>0;S.barX.position.set(sx+1.5,Ec,.9);S.barX.scale.y=Math.max(.01,(LID-Ec)*easeOut(K('a1_4',.3,.7)));
  pin(0,V3(sx+1.5,(LID+Ec)/2,.9),'Ái lực điện tử χ','Si 4,01 V · GaAs 4,07 V','green',K('a1_4',.5,.7)*(1-K('a1_5',.5,.8)*.0),90,-20);
  const nIn=easeOut(K('a1_5',.1,.4)),sIn=easeOut(K('a1_5',.45,.8));
  S.barN.visible=nIn>.02;S.barN.position.set(sx+1.2,Ec-phin,.9);S.barN.scale.y=Math.max(.01,phin*nIn);
  S.barS.visible=sIn>.02;S.barS.position.set(sx-1.5,Ec-phin,.9);S.barS.scale.y=Math.max(.01,(LID-Ec+phin)*sIn);
  pin(1,V3(sx+1.2,Ec-phin/2,.9),'φ_n','Fermi thấp hơn sàn','',nIn*K('a1_5',.2,.4),90,60);
  pin(2,V3(sx-1.5,(LID+Ec-phin)/2,.9),'φ_s = χ + φ_n','công thoát bán dẫn','',sIn*K('a1_5',.6,.8),-120,-20);
}});

/* ===== ACT 2: Hình thành hàng rào Schottky ===== */
ACTS.push({id:'a2',from:'a2_1',to:'a2_7',
cam(){return camT([['a2_1',0,[-1.5,3.2,11],[.6,1.2,0],40],['a2_2',0,[-1,3,10],[.4,1,0],40],['a2_3',0,[1.5,2.4,7.5],[.6,.8,0],38],['a2_4',0,[1.8,2.2,8],[.6,1,0],38],['a2_5',0,[1.2,3,8.5],[.6,1.2,0],40],['a2_6',0,[0,3,9.2],[.6,1.2,0],40],['a2_7',1,[.4,2.6,9],[.8,.8,0],40]]);},
build(g){const S={};S.C=Contact(g);
  S.neg=[];for(let i=0;i<8;i++){const m=marble(0x93c5fd,.09);g.add(m);S.neg.push(m);}
  S.bB=bar(1,COL.good,.1);S.bV=bar(1,COL.fermi,.1);S.bn=bar(1,COL.e,.1);g.add(S.bB,S.bV,S.bn);
  S.big=marble(0xffffff,.2,3.4);g.add(S.big);S.big2=marble(0x7dd3fc,.17,3);g.add(S.big2);
  return S;},
update(S,u,t){const C=S.C;C.setB(t>=cue('a2_7').start-.1?lerp(1.09,.27,ease(K('a2_7',.05,.45))):1.09);const Vb=(1.09-.206)*SC;
  const form=ease(K('a2_2',.05,.8));let lift=Vb*(1-form);C.set(lift);
  const a1=K('a2_1',0,1),a2=K('a2_2',0,1);
  const flowing=t>=cue('a2_2').start&&t<cue('a2_3').start+.4*cue('a2_3').dur;
  C.marblesFrame(t,1,1,0.12);
  if(flowing)C.hoppersFrame(t,1,3.0); else if(t>=cue('a2_3').start)C.hoppersFrame(t,1,.24); else C.hideHop();
  const ionV=ease(K('a2_3',.1,.5))*(t>=cue('a2_3').start?1:0)+(t>=cue('a2_4').start?1:0);C.ionsFrame(Math.min(1,ionV),t);
  C.dep.visible=false&&t>=cue('a2_3').start;C.dep.material.opacity=.14*ease(K('a2_3',.1,.5));
  setFade(C.fs,1);
  S.neg.forEach((m,i)=>{const a=ease(K('a2_3',.3,.8))*(t>=cue('a2_2').start+.6*cue('a2_2').dur?1:0);m.position.set(-.18-(i%4)*.34,.1+Math.abs(Math.sin(t*2+i))*.03,(i<4?-.6:.6)+(rnd(i)-.5)*.5);setMarble(m,a);});
  pin(0,V3(2.6,lift,1.3),'Fermi bán dẫn cao hơn','','amber',K('a2_1',.4,.7)*(1-K('a2_2',.0,.2)),0,-50);
  pin(0,V3(-2,0,1.3),'Mức Fermi phẳng','cân bằng nhiệt','amber',K('a2_2',.8,1)+(t>cue('a2_3').start&&t<cue('a2_3').start+.15*cue('a2_3').dur?1:0),-20,-50);
  pin(1,V3(C.W*.6,C.ec(C.W*.6)-.3,.9),'Vùng nghèo W','ion donor dương','rose',K('a2_3',.4,.6)*(1-K('a2_4',0,.2)),90,-60);
  pin(2,V3(-.3,.1,1.2),'Điện tích âm mỏng','trên kim loại','',K('a2_3',.7,.9)*(1-K('a2_4',0,.2)),-110,40);
  // bi lăn minh họa dốc (a2_4)
  const pa=K('a2_4',.1,.9),ph=(pa*2.2)%1,show=K('a2_4',.05,.1)>0&&pa<1;
  const bx=lerp(C.W*.95,.0,easeInOut(ph)),by=C.ec(bx)+.2;S.big.visible=show;S.big.position.set(bx,by+(bx<.05?0:0),0);setMarble(S.big,show?(1-ease((ph-.85)*6)):0);
  if(bx<.05&&show){S.big.position.set(-Math.sin((ph-.9)*20)*.0-.1*((ph-.88)/.12),by-.0,0);}
  const q=((pa*1.6)%1),qy=Math.sin(Math.PI*Math.min(1,q*1.1)),qh=C.phiB*.75;S.big2.visible=show;S.big2.position.set(-.3,.2+qy*qh,.5);setMarble(S.big2,show?(q<.9?1:0):0);
  pin(0,V3(C.W*.3,C.ec(C.W*.3)+.3,0),'Hàng rào Schottky','','amber',K('a2_4',.3,.5)*(1-K('a2_5',0,.2)),70,-60);
  // hai bậc thềm (a2_5, a2_6)
  const b5=easeOut(K('a2_5',.1,.5));S.bB.visible=S.bV.visible=S.bn.visible=b5>.02&&t<cue('a2_7').start;
  S.bB.position.set(-.25,0,1.2);S.bB.scale.y=Math.max(.01,C.phiB*b5);S.bV.position.set(.35,C.phin,1.2);S.bV.scale.y=Math.max(.01,(C.phiB-C.phin)*easeOut(K('a2_5',.45,.85)));S.bn.position.set(C.W+.4,0,1.2);S.bn.scale.y=Math.max(.01,C.phin*easeOut(K('a2_6',.2,.5)));S.bn.visible=S.bn.visible&&t>=cue('a2_6').start;
  const inA6=t>=cue('a2_6').start&&t<cue('a2_7').start;
  pin(0,V3(-.25,C.phiB/2,1.2),'φ_B0 (từ kim loại)','không đổi theo pha tạp','green',K('a2_5',.3,.5)*(t<cue('a2_7').start?1:0),-150,-30);
  pin(1,V3(.35,(C.phiB+C.phin)/2,1.2),'V_bi (từ bán dẫn)','= φ_B0 − φ_n','amber',K('a2_5',.7,.9)*(t<cue('a2_7').start?1:0),90,-30);
  if(inA6){const f=K('a2_6',0,1);stat(f<.34?'1,09 V':f<.67?'0,206 V':'0,884 V',f<.34?'φ_B0 = 5,1 − 4,01':f<.67?'φ_n = 0,0259·ln(N_c/N_d)':'V_bi = φ_B0 − φ_n',1);}
  // nhôm (a2_7): hàng rào tụt
  if(t>=cue('a2_7').start-.1){S.bB.scale.y=Math.max(.01,C.phiB);S.bB.visible=true;S.bV.visible=false;S.bn.visible=false;
    const a=K('a2_7',.15,.5);stat('0,27 V','Al: hàng rào thấp tè',a>0?1:0);}
}});
