/* ===== ACT 9: Tiếp xúc ohmic ===== */
ACTS.push({id:'a9',from:'a9_1',to:'a9_7',
cam(){return camT([['a9_1',0,[0,2.6,10],[.4,.6,0],40],['a9_2',0,[1.2,2.2,8.5],[.8,.2,0],38],['a9_3',0,[2.4,3.4,14],[2.4,1.2,0],42],['a9_4',0,[1.2,2.8,10],[.6,.9,0],40],['a9_5',0,[1.4,2.6,9.5],[.8,.8,0],38],['a9_6',0,[1.3,2.2,7.8],[.4,.9,0],36],['a9_7',1,[1.4,2.8,10],[.6,.8,0],40]]);},
build(g){const S={};S.o=new THREE.Group();g.add(S.o);
  const mb=box(5.2,1.3,2.4,0xaab4c4,{metalness:.8,roughness:.28});mb.position.set(-2.6,-.65,0);S.o.add(mb);
  const sea=new THREE.Mesh(new THREE.BoxGeometry(5.1,.5,2.3),new THREE.MeshBasicMaterial({color:0x2a8fd6,transparent:true,opacity:.28,depthWrite:false}));sea.position.set(-2.6,-.25,0);S.o.add(sea);
  S.ol=Land({x0:0,x1:6,n:110,zw:2.4,yb:-1.3,color:0x0b5a80,opacity:.66,edge:0x7dd3fc});S.o.add(S.ol.group);
  S.fp=fermiPlane(11.2,2.4,0,COL.fermi,.3);S.fp.position.x=.4;S.o.add(S.fp);
  S.om=[];for(let i=0;i<34;i++){const m=marble(COL.e,.085,2.2);S.o.add(m);S.om.push(m);}
  S.tw=new THREE.Group();g.add(S.tw);S.tM=tower(1,COL.gold,.9);S.tS=tower(1,0x0e7490,.9);S.tM.position.set(7.5,0,0);S.tS.position.set(8.8,0,0);S.tw.add(S.tM,S.tS);S.lamp=lamp(0x4ade80);S.lamp.position.set(8.15,3.9,0);S.tw.add(S.lamp);
  const lm=label('M','#fff',.4);lm.position.set(7.5,-.45,.9);const ls=label('S','#fff',.4);ls.position.set(8.8,-.45,.9);S.tw.add(lm,ls);
  S.C=new THREE.Group();g.add(S.C);S.K=Contact(S.C,{phiB:.8,W0:2.4});S.tn=[];for(let i=0;i<12;i++){const m=marble(0xc4b5fd,.1,3);S.C.add(m);S.tn.push(m);}return S;},
update(S,u,t){const ohm=t<cue('a9_4').start;S.o.visible=ohm;S.C.visible=!ohm;S.tw.visible=t>=cue('a9_3').start&&t<cue('a9_4').start;
  if(ohm){const acc=ease(K('a9_2',.1,.5))+(t>=cue('a9_3').start?1:0);const A=Math.min(1,t>=cue('a9_2').start?acc:0);
    const ep=t>=cue('a9_3').start&&K('a9_3',.5,1)>0?K('a9_3',.5,1):0;
    const pm=ease(cl(ep/.18)),hole=ep>.08;
    S.ol.update(x=>lerp(.35-.7*A*Math.exp(-x/.75),-.35+.7*A*Math.exp(-x/.75),pm));S.ol.mat.color.setHex(hole?0x7f1d4d:0x0b5a80);
    S.om.forEach((m,i)=>{const dens=i<22?1:0;const x=dens?Math.pow(rnd(i,1),1.8)*(A>.05?1.6:5)+.1:.2+rnd(i,2)*5;const jx=x+Math.sin(t*1.6+i)*.1;
      const cross=rnd(i,9)<.35;let px=jx,py=S.ol.y(jx)+.1+Math.abs(Math.sin(t*3+i))*.07;
      if(cross){const s=((t*.35+rnd(i,4))%1);px=lerp(3.2,-2.4,s)*(1)+0;px=lerp(2.6,-2.6,Math.sin(s*Math.PI/2)*(1));py=px<0?.1+Math.abs(Math.sin(t*4+i))*.05:S.ol.y(px)+.1;px=((t*.45*(rnd(i,6)>.5?1:-1)+rnd(i,4)*6)%5.2)-2.6;py=px<0?.1:S.ol.y(px)+.1;}
      m.position.set(px,py,(rnd(i,3)-.5)*2);setMarble(m,.95);m.userData.core.material.color.setHex(hole?COL.h:COL.e);m.userData.core.material.emissive.setHex(hole?COL.h:COL.e);m.userData.glow.material.color.setHex(hole?COL.h:COL.e);});
    pin(0,V3(0,.2,1.2),'Điện trở nhỏ','dòng đi hai chiều','green',K('a9_1',.4,.8)*(t<cue('a9_2').start?1:0),-120,-60);
    pin(1,V3(.8,S.ol.y(.8)+.2,1),'Lớp tích lũy','hồ electron sát mặt tiếp xúc','amber',K('a9_2',.5,.85)*(t<cue('a9_3').start?1:0),90,-70);
    if(t>=cue('a9_3').start){const f=K('a9_3',0,1);const isP=f>.5;const mh=isP?3.9:2.6,sh=isP?2.6:3.9;S.tM.scale.y=lerp(S.tM.scale.y||1,mh*.0+Math.max(.01,mh),1);S.tS.scale.y=Math.max(.01,sh);
      const ok=true;lampSet(S.lamp,1);stat(isP?'Loại p: φ_m > φ_s → ohmic':'Loại n: φ_m < φ_s → ohmic',isP?'đảo ngược so với loại n':'công thoát kim loại nhỏ hơn bán dẫn',1);S.lamp.position.y=Math.max(mh,sh)+.6;S.tM.position.y=0;S.tS.position.y=0;}
  } else {const K1=S.K;const w0=t<cue('a9_5').start?2.4:(t<cue('a9_6').start?lerp(2.4,.4,ease(K('a9_5',.35,.85))):.4);K1.setW0(w0);K1.set(0);
    K1.marblesFrame(t,1.2,1,.12);K1.ionsFrame(1,t);
    if(t>=cue('a9_6').start)K1.hoppersFrame(t,.0,.24);else K1.hoppersFrame(t,t<cue('a9_5').start?1:.6,.24);
    const tun=t>=cue('a9_6').start;S.tn.forEach((m,i)=>{const s=((t*.5+i/12)%1),x=lerp(2.4,-1.4,s),yb=K1.ec(Math.max(x,K1.W+.01))+.1;const inside=x<K1.W&&x>0;const y=x<0?.1:(inside?lerp(yb,.1,ease(1-x/Math.max(.1,K1.W)))+0:yb);
      m.position.set(x,Math.max(.1,x<0?.1:lerp(K1.ec(Math.max(x,.02))+.1,.1,x<K1.W?0:0)),(rnd(i,3)-.5)*2);const a=tun?(inside?.45:.9):0;setMarble(m,a*(K('a9_6',0,.1)));});
    const stRate=K('a9_7',0,1);
    pin(0,V3(.15,K1.phiB,1.2),'Đồi vẫn dựng lên','ghim mức Fermi','rose',K('a9_4',.3,.6)*(t<cue('a9_5').start?1:0),-120,-40);
    if(t>=cue('a9_5').start&&t<cue('a9_6').start){const f=K('a9_5',0,1);stat(f<.5?'N_d = 10¹⁷ → W ≈ 100 nm':'N_d = 10¹⁹ → W ≈ 10 nm',f<.5?'':'mỏng hơn 10 lần',1);}
    if(tun)pin(0,V3(.15,K1.phiB,1.2),'Đỉnh vẫn cao','nhưng quá mỏng','amber',K('a9_6',.3,.5),-120,-40);
    if(tun)pin(1,V3(-.6,.3,1.2),'Electron xuyên hầm','','',K('a9_6',.55,.8),-120,50);
    if(t>=cue('a9_7').start)stat(stRate<.5?'238 → 24':'R_c giảm cỡ hàng triệu lần',stRate<.5?'số mũ trong điện trở tiếp xúc':'',1);}
}});

/* ===== ACT 10: Quy tắc Anderson ===== */
function Bldg(color,label_){const b=new THREE.Group();b.val=box(3.4,3,2.2,0x6d28d9,{transparent:true,opacity:.7,metalness:.3});b.val.geometry.translate(0,-1.5,0);b.gap=glass(3.4,1,2.2,0xfde68a,.22);b.gap.geometry.translate(0,.5,0);
  b.con=box(3.4,.3,2.2,0x0ea5e9,{transparent:true,opacity:.75,metalness:.3,emissive:0x0369a1,emissiveIntensity:.3});b.con.geometry.translate(0,.15,0);b.add(b.val,b.gap,b.con);
  b.lab=label(label_,'#fff',.5);b.add(b.lab);b.e=marble(COL.e,.14,3);b.h=marble(COL.h,.14,3);b.add(b.e,b.h);
  b.setE=function(Ec,Ev,t){this.val.position.y=Ev;this.con.position.y=Ec;this.gap.position.y=Ev;this.gap.scale.y=Math.max(.01,Ec-Ev);this.lab.position.set(0,Ec+1.0,1.3);
    this.e.position.set(Math.sin(t*1.3+(this.bid||0))*.9,Ec+.5,.3);this.h.position.set(Math.cos(t*1.1)*.9,Ev-.15,.3);};return b;}
ACTS.push({id:'a10',from:'a10_1',to:'a10_6',
cam(){return camT([['a10_1',0,[0,3.4,13],[0,2.4,0],42],['a10_2',0,[-3.4,3,8.5],[-2.4,2.2,0],38],['a10_3',0,[0,4,15],[0,3,0],42],['a10_4',0,[1,3.5,13],[0,2.6,0],40],['a10_5',0,[0,4.2,16.5],[0,3,0],44],['a10_6',0,[0,3.8,14],[0,2.8,0],42]]);},
build(g){const S={};const k=2.2,off=3.0,LID=6.4;S.k=k;S.off=off;S.LID=LID;
  S.lid=glass(12,.1,3.2,0xf1f5f9,.5);S.lid.position.y=LID;g.add(S.lid);
  S.A=Bldg(0,'Ge');S.A.bid=1;S.B=Bldg(0,'GaAs');S.B.bid=2;S.C=Bldg(0,'AlAs');S.C.bid=3;g.add(S.A,S.B,S.C);
  S.bC=bar(1,COL.bad,.12);S.bV=bar(1,COL.viol,.12);S.bG=bar(1,COL.fermi,.12);g.add(S.bC,S.bV,S.bG);
  S.bl=label('Bao trùm','#fff',.5);S.bm=label('So le','#fff',.5);S.bn=label('Vùng cấm gãy','#fff',.5);g.add(S.bl,S.bm,S.bn);return S;},
update(S,u,t){const{k,off,LID}=S;const lev=(chi,eg)=>{const Ec=LID-(chi-off)*k;return [Ec,Ec-eg*k];};
  const ge=lev(4.13,.66),ga=lev(4.07,1.42),al=lev(3.5,2.16);
  S.lid.visible=t>=cue('a10_3').start-.5;S.lid.scale.x=1;
  // a10_1..a10_2: Ge và GaAs tách nhau
  const joined=ease(K('a10_3',.1,.55)),sep=lerp(3.1,1.75,joined);
  S.A.visible=S.B.visible=t<cue('a10_6').start;S.C.visible=t>=cue('a10_6').start;
  let ya=0,yb=0;const type=t>=cue('a10_5').start&&t<cue('a10_6').start?Math.min(2,Math.floor(K('a10_5',0,1)*3)):-1;
  if(type===0){yb=0;} else if(type===1){yb=-1.2;} else if(type===2){yb=-3.0;}
  const ph=t<cue('a10_3').start?0:1; // a10_1/2 không có mốc chung: nâng/hạ tự do
  const fl1=t<cue('a10_3').start?(t<cue('a10_2').start?[3.2,1.7]:ge):ge, fl2=t<cue('a10_3').start?(t<cue('a10_2').start?[3.9,.9]:ga):ga;
  const g1=t<cue('a10_3').start?(()=>{const w=ease(K('a10_3',-.2,.0));return fl1})():fl1;
  S.A.setE(g1[0],g1[1],t);
  if(type>=0){const gmy=t<cue('a10_5').start?0:0;S.B.setE(ga[0]+yb*.0+(type===0?0:(type===1?-1.0:-2.3)),ga[1]+(type===0?0:(type===1?-1.0:-2.3)),t);} else S.B.setE(fl2[0],fl2[1],t);
  S.A.position.x=-sep;S.B.position.x=sep;
  S.C.setE(al[0],al[1],t);S.C.position.x=-sep*0+1.75;
  if(t>=cue('a10_6').start){S.B.visible=true;S.A.visible=false;S.B.setE(ga[0],ga[1],t);S.B.position.x=-1.75;}
  // thanh bậc
  const showBars=(t>=cue('a10_3').start+.4*cue('a10_3').dur)&&type<0&&t<cue('a10_6').start+0;
  const dEc=Math.abs(ga[0]-ge[0]),dEv=Math.abs(ga[1]-ge[1]);
  S.bC.visible=S.bV.visible=S.bG.visible=false;
  const bk=ease(K('a10_3',.6,.95))+(t>=cue('a10_4').start?1:0);
  if(t>=cue('a10_3').start+.55*cue('a10_3').dur&&t<cue('a10_5').start){S.bC.visible=S.bV.visible=true;S.bC.position.set(0,Math.min(ge[0],ga[0]),1.4);S.bC.scale.y=Math.max(.01,dEc*Math.min(1,bk));S.bV.position.set(0,Math.min(ge[1],ga[1]),1.4);S.bV.scale.y=Math.max(.01,dEv*Math.min(1,bk));S.bC.position.x=0;S.bV.position.x=.35;}
  if(t>=cue('a10_6').start){S.bC.visible=S.bV.visible=true;S.bC.position.set(0,Math.min(al[0],ga[0]),1.4);S.bC.scale.y=Math.max(.01,Math.abs(al[0]-ga[0])*ease(K('a10_6',.1,.4)));S.bV.position.set(.35,Math.min(al[1],ga[1]),1.4);S.bV.scale.y=Math.max(.01,Math.abs(al[1]-ga[1])*ease(K('a10_6',.3,.6)));}
  [S.bl,S.bm,S.bn].forEach((l,i)=>{l.visible=type===i;l.position.set(0,LID+.9,0);});
  pin(0,V3(-sep,ge[0]+.2,1.2),'Vùng cấm hẹp','chữ thường: n, p','',K('a10_1',.35,.55),-110,-40);pin(1,V3(sep,ga[0]-.2,1.2),'Vùng cấm rộng','chữ HOA: N, P','amber',K('a10_1',.6,.8),90,-40);
  if(t>=cue('a10_2').start&&t<cue('a10_3').start){pin(0,V3(-sep,(ge[0]+ge[1])/2,1.2),'Căn phòng trống','vùng cấm','amber',K('a10_2',.3,.55),-110,0);pin(1,V3(-sep+.9,ge[0]+.45,.3),'Sàn dẫn điện','electron ở đây','',K('a10_2',.5,.75),110,-40);}
  if(t>=cue('a10_3').start&&t<cue('a10_5').start){pin(0,V3(0,LID,1.2),'Mức chân không','mốc chung','',K('a10_3',.1,.3),0,-60);
    if(t<cue('a10_4').start)pin(1,V3(0,(Math.min(ge[0],ga[0])+ge[0])/2,1.4),'ΔE_c','chênh ái lực','rose',K('a10_3',.7,.9),90,-60);}
  if(t>=cue('a10_4').start&&t<cue('a10_5').start){const f=K('a10_4',0,1);stat(f<.4?'ΔE_c = 0,06 eV':f<.8?'ΔE_v = 0,70 eV':'92 % ở vùng hóa trị',f<.4?'chênh ái lực':f<.8?'ΔE_g − ΔE_c = 0,76 − 0,06':'',1);}
  if(t>=cue('a10_6').start){const f=K('a10_6',0,1);stat(f<.5?'ΔE_c = 0,57 eV':'ΔE_v = 0,17 eV',f<.5?'AlAs so với GaAs':'số liệu thực nghiệm có thể lệch',1);}
}});
