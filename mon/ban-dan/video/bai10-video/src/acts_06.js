/* ===== ACT 13: HEMT ===== */
function dishProp(){const d=new THREE.Group();const s=new THREE.Mesh(new THREE.SphereGeometry(.7,24,12,0,Math.PI*2,0,Math.PI/2.2),new THREE.MeshStandardMaterial({color:0xe2e8f0,metalness:.8,roughness:.25,side:THREE.DoubleSide}));s.rotation.x=-1;const m=cyl(.05,.09,1,0x94a3b8);m.position.y=-.6;d.add(s,m);return d;}
ACTS.push({id:'a13',from:'a13_1',to:'a13_5',
cam(){return camT([['a13_1',0,[0,3.4,11.5],[0,.6,0],40],['a13_2',0,[-1,2.2,8],[-.5,-.2,0],38],['a13_3',0,[0,3.4,13],[0,.4,0],42],['a13_4',0,[2,2.6,10],[1.2,.2,0],40],['a13_5',0,[0,3.4,13],[0,1,0],42]]);},
build(g){const S={};S.h=new THREE.Group();g.add(S.h);
  S.buf=box(8,1.2,3,0x1e3a5f,{metalness:.4,transparent:true,opacity:.5});S.buf.position.y=-.6;S.sup=box(8,.9,3,0x6d28d9,{metalness:.4,transparent:true,opacity:.75});S.sup.position.y=.45;
  S.ch=new THREE.Mesh(new THREE.BoxGeometry(7.8,.1,2.8),new THREE.MeshBasicMaterial({color:0x67e8f9,transparent:true,opacity:.9,depthTest:false}));S.ch.renderOrder=5;S.ch.position.y=-.02;S.h.add(S.buf,S.sup,S.ch);
  S.el=[];[-3,0,3].forEach((x,i)=>{const e=box(i===1?.8:1.2,.35,2.4,COL.gold,{metalness:.9,roughness:.2});e.position.set(x,1.05,0);S.h.add(e);S.el.push(e);const l=label(['Source','Gate','Drain'][i],'#fff',.62);l.position.set(x,1.8,0);S.h.add(l);});
  S.don=[];for(let i=0;i<10;i++){const d=new THREE.Mesh(new THREE.OctahedronGeometry(.09),new THREE.MeshStandardMaterial({color:COL.don,emissive:0xb45309,emissiveIntensity:.8}));d.position.set(-3.4+i*.75,.6,(i%2?.6:-.6));S.h.add(d);S.don.push(d);}
  S.em=[];for(let i=0;i<10;i++){const m=marble(COL.e,.09,2.4);S.h.add(m);S.em.push(m);}
  S.fl=[];for(let i=0;i<18;i++){const m=marble(COL.e,.085,2.4);S.h.add(m);S.fl.push(m);}
  S.cmp=new THREE.Group();g.add(S.cmp);const bl=box(7,1.2,2.6,0x1e3a5f,{transparent:true,opacity:.7});bl.position.set(0,1.8,0);const cl2=box(7,1.2,2.6,0x1e3a5f,{transparent:true,opacity:.7});cl2.position.set(0,-.4,0);S.cmp.add(bl,cl2);
  S.pegs=[];for(let i=0;i<14;i++){const p=new THREE.Mesh(new THREE.OctahedronGeometry(.11),new THREE.MeshStandardMaterial({color:COL.don,emissive:0xb45309,emissiveIntensity:.8}));p.position.set(-3+rnd(i)*6,1.8+(rnd(i,2)-.5)*.8,(rnd(i,3)-.5)*1.8);S.cmp.add(p);S.pegs.push(p);}
  S.zig=marble(COL.e,.2,3);S.str=marble(COL.e,.2,3);S.cmp.add(S.zig,S.str);S.cl=lineObj([V3(-3.4,-.4,.0),V3(3.4,-.4,.0)],0x7dd3fc,.9);S.cmp.add(S.cl);
  S.lg=label('Khối pha tạp: va chạm liên tục','#fca5a5',.75);S.lg.position.set(0,3.1,0);S.lc=label('Kênh 2-DEG: đường sạch','#86efac',.75);S.lc.position.set(0,1.0,0);S.cmp.add(S.lg,S.lc);
  S.gv=bar(1,COL.viol,.1);S.h.add(S.gv);
  S.ap=new THREE.Group();g.add(S.ap);const d1=dishProp();d1.position.set(-4,1.2,0);const sat=new THREE.Group();const sb=box(.7,.5,.5,0x94a3b8,{metalness:.8});const sp1=box(1.2,.05,.5,0x1d4ed8,{metalness:.5});sp1.position.x=-.95;const sp2=sp1.clone();sp2.position.x=.95;sat.add(sb,sp1,sp2);sat.position.set(0,2.6,0);
  const tw=cyl(.08,.14,3,0xcbd5e1);tw.position.set(4,1.5,0);S.ap.add(d1,sat,tw);S.sat=sat;S.d1=d1;S.rg=[];for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.025,8,40),new THREE.MeshBasicMaterial({color:COL.e,transparent:true}));r.position.set(4,3.1,0);S.ap.add(r);S.rg.push(r);}
  const a1=label('Radar','#fff',.7);a1.position.set(-4,2.5,0);const a2=label('Vệ tinh','#fff',.7);a2.position.set(0,3.6,0);const a3=label('5G / 6G','#fff',.7);a3.position.set(4,3.9,0);S.ap.add(a1,a2,a3);
  return S;},
update(S,u,t){const st=t<cue('a13_3').start||(t>=cue('a13_4').start&&t<cue('a13_5').start);S.h.visible=st;S.cmp.visible=t>=cue('a13_3').start&&t<cue('a13_4').start;S.ap.visible=t>=cue('a13_5').start;
  if(S.h.visible){const lay=ease(K('a13_1',.05,.5));S.buf.position.y=lerp(-3,-.6,lay);S.sup.position.y=lerp(3.5,.45,lay)*(t<cue('a13_2').start?1:1);setAlpha(S.sup,1);S.sup.material.opacity=.5*lay;S.buf.material.opacity=.5*lay;
    let ns=1;if(t>=cue('a13_4').start){const f=K('a13_4',0,1);ns=f<.15?1:(f<.8?lerp(1,0,ease((f-.15)/.65)):0);}
    S.ch.scale.y=Math.max(.05,ns*1);S.ch.material.opacity=.9*(ns>.02?.3+.7*ns:0)*(t<cue('a13_2').start?0:1);S.ch.visible=ns>.02&&t>=cue('a13_2').start-.5*cue('a13_1').dur*0+0&&true;
    S.don.forEach((d,i)=>{d.visible=lay>.5;d.position.y=.6+(S.sup.position.y-.45);});
    const fallK=t<cue('a13_2').start?0:1;S.em.forEach((m,i)=>{const s=fallK?Math.min(1,K('a13_2',.1,.8)*1.4):0;const sx=-3.4+i*.75;const per=((t*.3+i*.17)%1);const y=lerp(.6,0.1,Math.min(1,per*1.4));m.position.set(sx,y+(per>.7?0:0),(i%2?.6:-.6));setMarble(m,s*ns*(t>=cue('a13_4').start?.0+ns:1)*(t>=cue('a13_3').start?1:1)*(per<.75?1:0));});
    S.fl.forEach((m,i)=>{const sp=.25+rnd(i)*.15;const x=((t*sp*3.2+rnd(i,1)*8)%7.2)-3.6;m.position.set(x,.1,(rnd(i,2)-.5)*2.2);setMarble(m,fallK*ns*(t>=cue('a13_2').start+cue('a13_2').dur*.4?.95:0)*(i<Math.max(2,Math.round(18*ns))?1:0));});
    S.gv.visible=t>=cue('a13_4').start;if(S.gv.visible){S.gv.position.set(-.0,1.3,1.4);S.gv.scale.y=Math.max(.02,1.5*ns);}
    pin(0,V3(0,.9,1.4),'Lớp cung cấp N-AlGaAs','chứa donor','amber',K('a13_1',.4,.6)*(t<cue('a13_2').start?1:0),-120,-60);pin(1,V3(0,-.6,1.4),'Lớp dẫn GaAs sạch','không pha tạp','',K('a13_1',.65,.85)*(t<cue('a13_2').start?1:0),-120,50);
    if(t>=cue('a13_2').start&&t<cue('a13_3').start){pin(0,V3(0,0,1.4),'Kênh 2-DEG','electron rơi xuống khe','green',K('a13_2',.45,.7),110,50);pin(1,V3(-3.4,.6,.6),'Ion donor ở lại trên','','amber',K('a13_2',.65,.9),-100,-70);}
    if(t>=cue('a13_4').start){pin(0,V3(0,1.5,1.4),'Cổng càng âm → kênh càng cạn','n_s ∝ (V_G − V_off)','',K('a13_4',.2,.4),0,-70);if(K('a13_4',.8,1)>0)stat('Kênh tắt','I_SD = 0',K('a13_4',.8,.95));}
  }
  if(S.cmp.visible){const s=(t*.2)%1;S.zig.position.set(lerp(-3.2,3.2,s),1.8+Math.sin(s*60)*.4*(1),Math.cos(s*50)*.5);S.zig.visible=true;S.str.position.set(lerp(-3.2,3.2,(t*.6)%1),-.4,.0);setMarble(S.zig,1);setMarble(S.str,1);
    pin(0,V3(0,1.8,1.4),'Va chạm → mất tốc độ','','rose',K('a13_3',.3,.5),100,-50);pin(1,V3(0,-.4,1.4),'Độ linh động rất cao','','green',K('a13_3',.6,.85),100,50);}
  if(S.ap.visible){S.rg.forEach((r,i)=>{const s=((t*.7+i/3)%1);r.scale.setScalar(.3+s*1.8);r.material.opacity=.8*(1-s);});S.d1.rotation.y=t*.8;S.sat.rotation.z=Math.sin(t)*.1;}
}});

/* ===== ACT 14: Tổng kết ===== */
ACTS.push({id:'a14',from:'a14_1',to:'a14_5',
cam(){return camT([['a14_1',0,[-9,2.6,11],[-8,1,0],38],['a14_2',0,[-3.6,2.6,11],[-3.2,1,0],38],['a14_3',0,[2.2,2.6,11],[2.6,1,0],38],['a14_4',0,[8.2,2.6,11],[8.2,1,0],38],['a14_5',0,[0,3.2,9.5],[0,1.2,0],40],['a14_5',1,[0,5,24],[0,1,0],42]]);},
build(g){const S={};
  const mkHill=(x)=>{const L=Land({x0:-2,x1:2,n:50,zw:1.6,yb:-.5,color:0x0b5a80,opacity:.8,edge:0x7dd3fc});L.update(x2=>x2<0?1.1:.3+.8*Math.pow(1-x2/2,2));L.group.position.x=x;g.add(L.group);return L;};
  S.h1=mkHill(-8);S.m1=[];for(let i=0;i<8;i++){const m=marble(COL.e,.09);g.add(m);S.m1.push(m);}
  S.h2=mkHill(-3.2);S.pl1=box(.08,1.5,1.6,0xcbd5e1,{emissive:0x7dd3fc,emissiveIntensity:.4});S.pl1.position.set(-4.2,1.2,0);S.pl2=box(.08,1.5,1.6,0xf59e0b,{emissive:0xf59e0b,emissiveIntensity:.5});S.pl2.position.set(-2.8,1.2,0);g.add(S.pl1,S.pl2);
  S.h3=mkHill(2.6);S.m3=[];for(let i=0;i<8;i++){const m=marble(COL.e,.09);g.add(m);S.m3.push(m);}S.gt=glass(.12,1.4,1.6,0xc4b5fd,.55);S.gt.position.set(5.6,.7,0);g.add(S.gt);S.gm=marble(0xc4b5fd,.12,3);g.add(S.gm);
  S.b1=Bldg(0,'Ge');S.b2=Bldg(0,'GaAs');S.b1.setE(3.5,2.1,0);S.b2.setE(3.7,.8,0);S.b1.position.set(7,-1.8,0);S.b2.position.set(10,-1.8,0);S.b1.scale.setScalar(.6);S.b2.scale.setScalar(.6);g.add(S.b1,S.b2);
  S.wl=Land({x0:-.3,x1:2.8,n:50,zw:1.4,yb:-.4,color:0x0b5a80,opacity:.8,edge:0x7dd3fc});S.wl.update(x=>x<0?3:.2+Math.max(0,2.6-x*1.1)*.0+ (1.2-.5*x)*(x<1?1:0));S.wl.group.position.set(8.4,0,0);g.add(S.wl.group);S.sh=new THREE.Mesh(new THREE.BoxGeometry(2.4,.04,1.2),new THREE.MeshBasicMaterial({color:COL.e,transparent:true,opacity:.7}));S.sh.position.set(10.4,.45,0);g.add(S.sh);
  S.fin=new THREE.Group();g.add(S.fin);const fa=box(.4,2,2,0x0f4c75,{transparent:true,opacity:.9});fa.position.set(-6,1,0);const fb=box(1.6,.9,2,0x0f4c75,{transparent:true,opacity:.9});fb.position.set(-4.4,.45,0);const fc=box(.2,.9,2,0x0f4c75);fc.position.set(0,.45,0);S.fin.add(fa);
  S.fm=marble(COL.e,.2,3.2);g.add(S.fm);S.lb=label('x','#f5d547',.1);S.lb.visible=false;return S;},
update(S,u,t){
  S.m1.forEach((m,i)=>{const x=-8+lerp(1.8,-.2,Math.min(1,((t*.4+i/8)%1)*1.4));const hit=i%5===0;const px=hit?x:-8+lerp(1.8,.4,Math.abs(Math.sin(((t*.4+i/8)%1)*Math.PI)));m.position.set(px,S.h1.y(px+8)+.12,(rnd(i)-.5)*1.2);setMarble(m,.9);});
  S.m3.forEach((m,i)=>{const s=((t*.4+i/8)%1),x=lerp(1.8,-.6,Math.min(1,s*1.2));const px=2.6+x;m.position.set(px,S.h3.y(x)+.12+Math.abs(Math.sin(t*5+i))*.1,(rnd(i)-.5)*1.2);setMarble(m,.9);});
  const s=(t*.3)%1;S.gm.position.set(lerp(2,6.8,s),.2+.0,0);setMarble(S.gm,.75*(1-ease((s-.8)*5)));
  const ph=K('a14_5',0,1),mode=Math.min(2,Math.floor(ph*3)),mp=(ph*3)%1;
  S.fm.position.set(lerp(-7.2,-1,0),0,0);S.fm.visible=false;const fin=ease(K('a14_5',.45,.65));if(fin>.02)stat('Cao: chặn · Thấp: thông · Mỏng: xuyên hầm','',fin);
  S.b1.setE(3.5,2.1,t);S.b2.setE(3.7,.8,t);
  const nmS=['a14_1','a14_2','a14_3','a14_4'];
  pin(0,V3(-8,1.5,0),'Hàng rào Schottky','','amber',K('a14_1',.3,.6),70,-60);
  pin(0,V3(-3.2,2,0),'Chỉnh lưu · vùng nghèo · điện dung','','',K('a14_2',.3,.6),70,-60);
  pin(0,V3(2.6,1.5,0),'Phát xạ nhiệt','','green',K('a14_3',.2,.4),70,-60);pin(1,V3(5.6,1.2,0),'Xuyên hầm','','',K('a14_3',.6,.8),70,-60);
  pin(0,V3(8.4,2.2,0),'Anderson · khe tam giác','','amber',K('a14_4',.2,.4),-70,-60);pin(1,V3(10.4,.6,0),'2-DEG → HEMT','','green',K('a14_4',.6,.8),70,-60);
}});
