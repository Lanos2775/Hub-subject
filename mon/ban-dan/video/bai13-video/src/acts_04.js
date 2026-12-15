/* ===== vực thế năng vùng cấm / dồn dòng / chạy tiếp sức / quả lắc / bồn tắm / ngọc ===== */
function Chasm(g){const S=SUB(g);
 S.cb=Sol(11,1.4,3,PB.C,.9,1,{emissiveIntensity:.25});S.cb.geometry.translate(0,.7,0);S.add(S.cb);Edg(S.cb,0xbfd0ff,.9);
 S.vb=Sol(11,1.4,3,PB.B,.9,1,{emissiveIntensity:.25});S.vb.geometry.translate(0,-.7,0);S.add(S.vb);Edg(S.vb,0xffd0e8,.9);
 S.rl=Sol(.14,1,.14,0xfff176,1,1);S.rl.geometry.translate(0,.5,0);S.rl.position.set(5.8,0,0);S.add(S.rl);
 S.dn=[];for(let i=0;i<40;i++)S.dn.push(Dopant(S,0xff8a1a,.13));S.e=M(S,5,PB.el,.12,2.2);S.h=M(S,16,PB.ho,.12,2.2);
 S.l1=LB(S,'dải dẫn','#93b0ff',.55,-4.2,3,0);S.l2=LB(S,'dải hóa trị','#ff9ccb',.55,-4,-3,0);S.l3=LB(S,'vùng cấm','#fff176',.5,5.8,0,0);S.l4=LB(S,'◆ mức donor của emitter','#ffb27a',.5,-.5,-.1,1.7);
 S.set=(o,t)=>{const dE=o.dE||0,yc=1.6-dE*1.3,yv=-1.6;S.cb.position.y=yc;S.vb.position.y=yv;S.rl.position.y=yv;S.rl.scale.y=yc-yv;S.l1.position.y=yc+1.9;S.l3.position.y=(yc+yv)/2;
  const nd=Math.round(lerp(7,40,clamp2(o.spread||0,0,1)));S.dn.forEach((d,i)=>{d.visible=i<nd;const sp=clamp2(o.spread||0,0,1);d.position.set(-4.6+(i%20)*.48+rnd(i,1)*.2,yc-.5-(rnd(i,2)-.2)*1.3*sp-(i<7?0:0),(rnd(i,3)-.5)*2.4);d.rotation.y=t;});
  S.l4.position.y=yc-.55;S.e.forEach((m,i)=>{m.position.set(-4+i*2+Math.sin(t*2+i)*.2,yc-.2,(rnd(i,3)-.5)*2);plainGlow(m);setMarble(m,1);});
  const nh=Math.round(2+12*clamp2(Math.log(Math.exp(dE/.7*Math.log(47)))/Math.log(47)*1,0,1));S.h.forEach((m,i)=>{if(i>=nh){setMarble(m,0);return;}m.position.set(-4.8+rnd(i,4)*9.6+Math.sin(t*2+i)*.2,yv+.2+Math.abs(Math.sin(t*3+i))*.1,(rnd(i,5)-.5)*2.4);plainGlow(m);setMarble(m,1);});};return S;}
function Finger(g){const S=SUB(g);
 const bs=Sol(12,.5,6.4,PB.B,.7,1,{emissiveIntensity:.35});bs.position.y=-.25;S.add(bs);Edg(bs,0xffd0e8,.8);
 S.f=[0,1,2].map(i=>{const e=Sol(1,.3,4.6,PB.E,.9,1,{emissiveIntensity:.3});e.position.y=.15;S.add(e);return e;});
 S.c=[];for(let i=0;i<45;i++){const c=Sol(.2,1,4.3,0xffd400,.92,1,{emissiveIntensity:.5});c.geometry.translate(0,.5,0);S.add(c);S.c.push(c);}
 S.a=[0,1].map(i=>{const a=Arrow(0xff9ccb);a.position.set(i?5.3:-5.3,.3,3.4);a.rotation.y=i?Math.PI:0;a.scale.x=1.2;S.add(a);return a;});
 LB(S,'dòng cơ sở chạy ngang','#ff9ccb',.5,-4.6,.8,3.6);LB(S,'emitter (nhìn từ trên)','#ffb27a',.5,0,-.6,3.8);
 S.set=(o,t)=>{const split=!!o.split,k=o.k||0;const fs=split?[[-3.9,1.5],[0,1.5],[3.9,1.5]]:[[0,6]];
  S.f.forEach((e,i)=>{e.visible=i<fs.length;if(i<fs.length){e.position.x=fs[i][0];e.scale.x=fs[i][1];}});
  const cp=split?15:15;let idx=0;fs.forEach(([cx,w])=>{for(let j=0;j<15;j++){const c=S.c[idx++];const x=cx+(j/14-.5)*(w-.2);const r=Math.abs(x-cx)/(w/2);const kk=split?k*.45:k;const jd=Math.exp(kk*2.4*r)/Math.exp(kk*.0);const h=clamp2(.25+jd*.28,.1,3.6);c.visible=true;c.position.set(x,.3,0);c.scale.set(w/15*1.2,h,1);c.material.color.setHSL(.15-.15*clamp2((jd-1)/6,0,1),1,.5);c.material.emissive.copy(c.material.color);}});
  for(;idx<45;idx++)S.c[idx].visible=false;};return S;}
function Relay(g){const S=SUB(g);const cols=[PB.E,PB.B,PB.dep,PB.C],nm=['τ_e · nạp tụ B–E','τ_b · bay qua cơ sở','τ_d · vùng nghèo C','τ_c · nạp tụ C'];S.sg=[];S.lb=[];
 for(let i=0;i<4;i++){const b=Sol(1,.3,2,cols[i],.95,1,{emissiveIntensity:.3});b.geometry.translate(.5,0,0);S.add(b);Edg(b,0xffffff,.7);S.sg.push(b);S.lb.push(LB(S,nm[i],'#ffffff',.42,0,.6,1.2));}
 S.st=[0,1,2,3].map(i=>{const b=Sol(1.6,1,1.6,cols[i],.9,1,{emissiveIntensity:.35});b.geometry.translate(0,.5,0);b.position.x=9;S.add(b);Edg(b,0xffffff,.7);return b;});S.lt=LB(S,'τ_ec','#fff176',.7,9,0,0);S.r=marble(PB.el,.4,2.4);S.add(S.r);S.fl=LB(S,'','#fff',.5,0,0,0);
 S.set=(o,t)=>{const tau=o.tau||[4,8,3,5],sc=.6;let x=-6;const pos=[];tau.forEach((d,i)=>{S.sg[i].position.set(x,0,0);S.sg[i].scale.x=d*sc;S.lb[i].position.set(x+d*sc/2,.9+(i%2)*.55,0);pos.push([x,x+d*sc]);x+=d*sc;});
  const p=clamp2(o.p==null?0:o.p,0,1),tot=x+6;const rx=-6+p*tot;S.r.position.set(rx,.75+Math.abs(Math.sin(t*9))*.12,0);S.r.visible=o.p!=null;plainGlow(S.r);
  let y=0;S.st.forEach((b,i)=>{const full=tau[i]*.32;const f=o.stack==null?1:clamp2((o.stack*4)-i,0,1);b.scale.y=Math.max(.001,full*f);b.position.y=y;b.visible=f>.01;y+=full*f;});S.lt.position.y=y+.6;S.lt.visible=y>.3;
  S.sg.forEach((b,i)=>{b.material.emissiveIntensity=.3+(o.hl===i?.5+.3*Math.sin(t*6):0);});};return S;}
function Bobs(g){const S=SUB(g);[-2.6,2.6].forEach(x=>{const r=cyl(.06,.06,6,0x94a3b8,{metalness:.4});r.position.set(x,2.5,0);S.add(r);const b=Sol(1.4,.2,1.4,0x334155,1,.1);b.position.set(x,-.6,0);S.add(b);});
 S.a=new THREE.Mesh(new THREE.SphereGeometry(.55,24,16),new THREE.MeshStandardMaterial({color:PB.ho,emissive:PB.ho,emissiveIntensity:.5}));S.b=new THREE.Mesh(new THREE.SphereGeometry(.55,24,16),new THREE.MeshStandardMaterial({color:PB.el,emissive:PB.el,emissiveIntensity:.5}));S.add(S.a,S.b);
 LB(S,'dòng vào','#fff176',.6,-2.6,-1.05,0);LB(S,'dòng ra','#67e8f9',.6,2.6,-1.05,0);
 S.set=(o,t)=>{const x=o.x,A=1/Math.sqrt(1+x*x),ph=Math.atan(x);const th=o.th;S.a.position.set(-2.6,2.5+2*Math.sin(th),0);S.b.position.set(2.6,2.5+2*A*Math.sin(th-ph),0);};return S;}
function Tub(g){const S=SUB(g);const R=2,TH=4.2;
 const tb=Sol(4.4,TH,3.4,0xffffff,.1,0);tb.position.set(-1.8,TH/2,0);S.add(tb);Edg(tb,0xe0f2fe,.95);
 S.w=Sol(4.2,1,3.2,PB.water,.85,1,{emissiveIntensity:.18});S.w.geometry.translate(0,.5,0);S.w.position.set(-1.8,.05,0);S.add(S.w);
 S.x=Sol(4.2,1,3.2,PB.over,.88,1,{emissiveIntensity:.18});S.x.geometry.translate(0,.5,0);S.x.position.set(-1.8,R,0);S.add(S.x);
 S.ri=Sol(.3,.1,3.5,0xfde047,1,1);S.ri.position.set(.45,R,0);S.add(S.ri);
 Tube(S,.4,R,4.2,R,.3,PB.cur,.4);const pit=Sol(2.6,1.6,3.4,PB.C,.55,1,{emissiveIntensity:.4});pit.position.set(5.4,.7,0);S.add(pit);Edg(pit,0xbfd0ff,.9);
 Tube(S,-7,5.1,-3.5,5.1,.3,PB.B,.5);Tube(S,-3.9,.35,-7,.35,.25,PB.B,.5);
 S.o=M(S,18,PB.el,.13,2.2);S.i=M(S,12,PB.ho,.13,2.2);
 LB(S,'bồn = điện tích tích trữ ở cơ sở','#e0f2fe',.5,-1.8,4.9,0);LB(S,'vành vòi = mức bão hòa','#fde68a',.5,.4,R+.9,1.8);LB(S,'dòng collector','#baf7d3',.5,3.2,R+.8,0);LB(S,'dòng cơ sở vào','#ff9ccb',.5,-5.8,5.7,0);LB(S,'dòng cơ sở ra','#ff9ccb',.5,-5.8,-.4,0);
 S.ph=[['t_d',PB.E],['t_r',PB.B],['t_s',PB.dep],['t_f',PB.C]].map(([n,c],i)=>{const b=Sol(1.1,.5,.6,c,.9,.3);b.position.set(1.6+i*1.3,5.4,0);S.add(b);LB(S,n,'#fff',.5,1.6+i*1.3,6,0);return b;});
 S.set=(o,t)=>{const L=clamp2(o.L,0,TH),lo=Math.min(L,R),ex=Math.max(0,L-R);S.w.scale.y=Math.max(.001,lo);S.w.visible=lo>.02;S.x.visible=ex>.02;S.x.scale.y=Math.max(.001,ex);S.x.position.y=R;
  const out=lo/R,n=Math.round(out*18);S.o.forEach((m,i)=>{if(i>=n){setMarble(m,0);return;}const q=(i*.6180339)%1+t*.35,u=q-Math.floor(q);let x,y;if(u<.6){x=.4+u/.6*3.6;y=R;}else{const k=(u-.6)/.4;x=4+k*1.4;y=R-k*k*1.7;}m.position.set(x,y,(rnd(i,3)-.5)*.3);plainGlow(m);setMarble(m,1);});
  const fi=o.inflow||0,ni=Math.round(Math.abs(fi)*12);S.i.forEach((m,i)=>{if(i>=ni){setMarble(m,0);return;}const q=(i*.41)%1+t*.3,u=q-Math.floor(q);if(fi>0){m.position.set(-7+u*3.3,5.1,0);}else{m.position.set(-3.9-u*3.1,.35,0);}plainGlow(m);setMarble(m,1);});
  S.ph.forEach((b,i)=>{const on=o.phase===i;b.scale.set(1,on?1.5:1,1);b.material.emissiveIntensity=on?1:.15;});};return S;}
function Gems(g){const S=SUB(g);const cols=[PB.cur,PB.E,PB.B,PB.dep,PB.warn,PB.C],nm=['dòng · hàm mũ · α · β','chế độ · đường tải','γ · α_T · δ','hiệu ứng Early','phun cao · hẹp vùng cấm · xuyên thấu','trễ · f_α · chuyển mạch'];S.gm=[];S.l=[];
 cols.forEach((c,i)=>{const a=(i/6)*Math.PI*2-Math.PI/2,x=Math.cos(a)*5.6,y=3.4+Math.sin(a)*2.4;const m=new THREE.Mesh(new THREE.OctahedronGeometry(.75),new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.15,roughness:.2,metalness:.5}));m.position.set(x,y,0);S.add(m);S.gm.push(m);S.l.push(LB(S,'Thẻ '+(i+1),'#ffffff',.5,x,y+1.05,0));S.l.push(LB(S,nm[i],'#cbd5e1',.38,x,y-.95,0));});
 S.set=(lit,t)=>{S.gm.forEach((m,i)=>{const on=lit>i;m.rotation.y=t*.8+i;m.rotation.x=.4;m.material.emissiveIntensity=on?.9:.12;m.scale.setScalar(on?1.2+.08*Math.sin(t*4+i):1);});};return S;}
/* ===== b9: Early ===== */
ACTS.push({id:'b9',from:'b9_1',to:'b9_3',
cam:CK([['b9_1',[-1.2,2.8,18.2],[-1.2,2.5,0],[-1.2,2.8,18],[-1.2,2.5,0]],['b9_2',[-1.2,2.8,18],[-1.2,2.5,0],[-1.2,2.8,18],[-1.2,2.5,0]],['b9_3',[-1.2,2.8,18],[-1.2,2.5,0],[-1.2,2.8,18],[-1.2,2.5,0]]]),
build(g){const S={};S.B=Bjt3(g);S.B.position.y=2.55;S.B.l2.position.y=4.05;S.S=Slide3(g);S.S.position.set(-1.2,-.4,0);S.S.scale.setScalar(.8);LB(S.S,'cầu trượt của phần cơ sở trung hòa','#d9f99d',.5,0,-.65,1.5);return S;},
update(S,u,t){const cur=curOf(['b9_1','b9_2','b9_3']);let v;
 if(cur==='b9_1')v=lerp(.1,.55,easeInOut(K('b9_1',.3,.9)));else if(cur==='b9_2')v=.325+.225*Math.sin(t*1.1+1.5);else v=.55;
 S.B.set({inj:.5,vbe:.9,vcb:v,recomb:.03},t);const nb=S.B.nb,w=clamp2(8*nb/.87,2.6,8);S.S.set({h0:1.8,w,r:.1,survive:.995},t);
 if(cur==='b9_1')stat('V_CB ngược ↑ → vùng nghèo B–C lấn vào cơ sở','phần cơ sở trung hòa co lại',NA('b9_1',.4,.55,.97,1));
 if(cur==='b9_2')stat('x_B co lại → cầu trượt dốc hơn → I_C tăng','đặc tuyến không ngang mà dốc lên',NA('b9_2',.3,.45,.97,1));
 if(cur==='b9_3')stat('r_o = (V_CE + V_A) / I_C ≈ (5 + 150) / 1 mA ≈ 155 kΩ','V_A ≈ 100–300 V · càng lớn càng giống nguồn dòng lý tưởng',NA('b9_3',.55,.7,.97,1));}});
/* ===== b10: phun mức cao, hẹp vùng cấm ===== */
ACTS.push({id:'b10',from:'b10_1',to:'b10_4',
cam:CK([['b10_1',[-1.2,4.4,12.5],[-1.2,1.6,0],[-1.2,4.4,12.5],[-1.2,1.6,0]],['b10_2',[0,3.6,15.5],[0,1.2,0],[0,3.6,15.5],[0,1.2,0]],['b10_3',[0,1.2,15],[0,0,0],[0,1.2,15],[0,0,0]],['b10_4',[0,1.2,15],[0,0,0],[0,1.2,15],[0,0,0]]]),
build(g){const S={};S.B=Bjt3(g);S.C=Cubes(g);S.H=Chasm(g);return S;},
update(S,u,t){const cur=curOf(['b10_1','b10_2','b10_3','b10_4']);S.B.visible=cur==='b10_1';S.C.visible=cur==='b10_2';S.H.visible=cur==='b10_3'||cur==='b10_4';
 if(cur==='b10_1'){const k=easeInOut(K('b10_1',.1,.8));S.B.set({inj:.5,vbe:1,vcb:.4,pileE:Math.round(lerp(4,28,k)),pileH:Math.round(lerp(10,28,k)),dop:false},t);stat(k>.7?'electron dư ≈ lỗ trống đa số':'electron phun vào ngày càng đông','lỗ trống dư cũng bị kéo vào để giữ trung hòa',NA('b10_1',.4,.55,.97,1));}
 if(cur==='b10_2'){const k=easeInOut(K('b10_2',.1,.85));S.C.set({k:k*3,dual:true},t);stat('trái: e^(V/V_t)  ·  phải: e^(V/2V_t)','mức thấp: ×10 mỗi 60 mV · mức cao: ×10 mỗi 120 mV',NA('b10_2',.35,.5,.97,1));}
 if(cur==='b10_3'){const k=easeInOut(K('b10_3',.2,.85));S.H.set({dE:0,spread:k},t);stat(k<.4?'pha tạp vừa: mức donor rời rạc':'pha tạp nặng: mức donor bung thành dải','dải donor lan lên và nhập vào dải dẫn',NA('b10_3',.35,.5,.97,1));}
 if(cur==='b10_4'){const k=easeInOut(K('b10_4',.15,.6));S.H.set({dE:.7*k,spread:1},t);stat(k<.2?'vùng cấm nguyên vẹn':'ΔE_g = 100 meV → hạt thiểu số × 47','lỗ trống phun ngược vào emitter nhiều hẳn → γ giảm',NA('b10_4',.25,.4,.97,1));}
}});
/* ===== b11: dồn dòng ===== */
ACTS.push({id:'b11',from:'b11_1',to:'b11_3',
cam:CK([['b11_1',[0,8,11],[0,.4,.4],[0,7,10],[0,.4,.4]],['b11_2',[-3,6,10.5],[0,.8,.4],[2,6,10.5],[0,.8,.4]],['b11_3',[0,9,11.5],[0,.6,.4],[0,8,11],[0,.6,.4]]]),
build(g){const S={};S.F=Finger(g);return S;},
update(S,u,t){const cur=curOf(['b11_1','b11_2','b11_3']);
 if(cur==='b11_1'){S.F.set({k:0},t);stat('điện thế ngang trong cơ sở tụt dần vào giữa','cơ sở mỏng → điện trở cơ sở đáng kể',NA('b11_1',.4,.55,.97,1));}
 if(cur==='b11_2'){const k=easeInOut(K('b11_2',.1,.6));S.F.set({k},t);stat('dòng dồn ra mép emitter','cột cao = mật độ dòng · hàm mũ khuếch đại chênh lệch nhỏ',NA('b11_2',.5,.62,.97,1));}
 if(cur==='b11_3'){const sp=K('b11_3',0,1)>.45;S.F.set({k:sp?1:1,split:sp},t);stat(sp?'chia thành nhiều ngón: dòng đều hơn, chu vi mép lớn hơn':'mép nóng · giữa nguội','transistor công suất dùng emitter ngón tay',NA('b11_3',.25,.4,.97,1));}
}});
/* ===== b12: đánh thủng ===== */
ACTS.push({id:'b12',from:'b12_1',to:'b12_4',
cam:CK([['b12_1',[-1.2,4.4,12.5],[-1.2,1.6,0],[-1.2,4,11.5],[-1.2,1.6,0]],['b12_2',[-2,3.6,10.5],[-2.2,1.6,0],[-2,3.6,10.5],[-2.2,1.6,0]],['b12_3',[-.5,4.4,13],[-.5,1.6,0],[-.5,4.4,13],[-.5,1.6,0]],['b12_4',[-1,4.2,13],[-.5,1.6,0],[-1,4.2,13],[-.5,1.6,0]]]),
build(g){const S={};S.B=Bjt3(g);return S;},
update(S,u,t){const cur=curOf(['b12_1','b12_2','b12_3','b12_4']);const B=S.B;
 if(cur==='b12_1'){const k=easeInOut(K('b12_1',.15,.8));B.set({inj:.04,vbe:.1,vcb:lerp(.1,.98,k)},t);stat('V_CB ngược ↑ → vùng nghèo xuyên qua cơ sở','chạm vùng nghèo B–E = xuyên thấu',NA('b12_1',.5,.62,.97,1));}
 if(cur==='b12_2'){const k=easeInOut(K('b12_2',.1,.7));B.set({inj:lerp(.05,1,k),vbe:lerp(.1,.95,k),vcb:.98,field:true},t);stat('hàng rào B–E bị hạ → dòng vọt lên','V_pt nhỏ khi cơ sở mỏng, pha nhẹ',NA('b12_2',.45,.6,.97,1));}
 if(cur==='b12_3'){B.set({inj:0,vbe:.05,vcb:.4,baseOpen:true,leakC:2,pileH:4},t);stat('cơ sở để hở: chỉ rò I_CBO','vài lỗ trống thiểu số trôi từ C vào cơ sở',NA('b12_3',.45,.6,.97,1));pin(0,V3(-1.4,3.3,0),'cơ sở để hở','không nối vào đâu','amber',NA('b12_3',.2,.3,.6,.7),-80,-80);}
 if(cur==='b12_4'){const k=easeInOut(K('b12_4',.1,.65));B.set({inj:k,vbe:.05+.8*k,vcb:.4,baseOpen:true,leakC:3,pileH:Math.round(4+22*k),field:true,recomb:.04},t);stat('I_CEO = I_CBO / (1 − α) ≈ β · I_CBO','một giọt lỗ trống bật cả cửa đập',NA('b12_4',.5,.65,.97,1));}
}});
/* ===== b13: hybrid-pi trên linh kiện ===== */
ACTS.push({id:'b13',from:'b13_1',to:'b13_3',
cam:CK([['b13_1',[-6,4.4,13],[-1.2,1.6,0],[-1.2,4.4,13],[-1.2,1.6,0]],['b13_2',[-1.2,4,12],[-1.2,1.6,0],[-1.2,4,12],[-1.2,1.6,0]],['b13_3',[-1.2,4.4,13],[-1.2,1.6,0],[-1.2,4.4,13],[-1.2,1.6,0]]]),
build(g){const S={};S.B=Bjt3(g);return S;},
update(S,u,t){const cur=curOf(['b13_1','b13_2','b13_3']);const B=S.B;
 if(cur==='b13_1'){B.set({inj:.5,vbe:.9,vcb:.45,recomb:.04,field:true},t);stat('đóng cắt · khuếch đại','khuếch đại tín hiệu nhỏ → mạch hybrid-π',NA('b13_1',.4,.55,.97,1));return;}
 if(cur==='b13_2'){const k=K('b13_2',0,1),ph=Math.min(4,Math.floor(k*5));const hl=[[-2.4,-1.2,0,3],[-2.9,-1.9,0,3],[-1.7,-.2,0,3],[-1.2,3.4,0,3],[1.2,3.4,0,3]][ph];
  B.set({inj:.5,vbe:.9,vcb:.45,recomb:.04,field:true,hl},t);const x=B.x;const nm=[['r_b','điện trở lớp cơ sở mỏng'],['C_π · C_je','tụ hai bên tiếp giáp B–E'],['C_μ','tụ vùng nghèo B–C'],['g_m·V_be','bơm dòng kéo electron sang C'],['r_o','chỗ rò do hiệu ứng Early']][ph];
  const pos=[V3(-1.8,3.2,0),V3(-2.4,.2,1.4),V3(-.9,.2,1.4),V3(1.4,2.2,1.5),V3(2.2,.4,1.5)][ph];pin(0,pos,nm[0],nm[1],'amber',1,40,-80);stat(nm[0],nm[1],1);return;}
 if(cur==='b13_3'){B.set({inj:.5,vbe:.9,vcb:.45,recomb:.04,field:true},t);const k=K('b13_3',0,1);stat(k<.55?'g_m = I_CQ / V_t ≈ 38,6 mS':'r_π = β / g_m ≈ 4 kΩ','I_CQ = 1 mA · β = 153 · các tụ làm độ lợi phụ thuộc tần số',NA('b13_3',.25,.4,.97,1));}
}});
/* ===== b14: tần số ===== */
ACTS.push({id:'b14',from:'b14_1',to:'b14_4',
cam:CK([['b14_1',[1,3.4,16],[1.5,.8,0],[1,3.4,16],[1.5,.8,0]],['b14_2',[1,3.4,16],[1.5,1.4,0],[1,3.4,16],[1.5,1.4,0]],['b14_3',[1,3.4,16],[1.5,1.4,0],[1,3.4,16],[1.5,1.4,0]],['b14_4',[0,3,13.8],[0,1.6,0],[0,3,13.8],[0,1.6,0]]]),
build(g){const S={};S.R=Relay(g);S.W=Bobs(g);return S;},
update(S,u,t){const cur=curOf(['b14_1','b14_2','b14_3','b14_4']);S.R.visible=cur!=='b14_4';S.W.visible=cur==='b14_4';
 if(cur==='b14_1'){const p=K('b14_1',.1,.9);S.R.set({p,stack:0,tau:[4,8,3,5]},t);stat('phun → khuếch tán → thu','mỗi chặng tốn thời gian: BJT là linh kiện thời gian bay',NA('b14_1',.4,.55,.97,1));}
 if(cur==='b14_2'){const p=K('b14_2',.1,.85);S.R.set({p,stack:p,tau:[4,8,3,5]},t);stat('τ_ec = τ_e + τ_b + τ_d + τ_c','bốn chặng chạy tiếp sức cộng lại thành một cột',NA('b14_2',.3,.45,.97,1));}
 if(cur==='b14_3'){const k=K('b14_3',0,1),m=easeInOut(clamp2((k-.55)/.3,0,1)),tb=lerp(8,3,m),tot=4+tb+3+5;S.R.set({p:null,tau:[4,tb,3,5],stack:1,hl:1},t);const f=1/(2*Math.PI*tot*1e-12)/1e9;stat('τ_ec = '+tot.toFixed(0)+' ps  →  f_α ≈ '+f.toFixed(1).replace('.',',')+' GHz',m>.1?'cơ sở mỏng hơn → chặng dài nhất co lại → nhanh hơn':'f_α = 1 / (2π τ_ec)',NA('b14_3',.15,.25,.97,1));}
 if(cur==='b14_4'){const k=K('b14_4',0,1);const x=lerp(.08,2.2,k),T0=t-cue('b14_4').start,th=T0*(2.2+1.2*k);S.W.set({x,th},t);const A=1/Math.sqrt(1+x*x),ph=Math.atan(x)*180/Math.PI;stat('f / f_α = '+x.toFixed(2).replace('.',',')+'   ·   biên độ ra '+Math.round(A*100)+' %   ·   trễ pha '+Math.round(ph)+'°','tần số tăng: dòng ra yếu dần và chậm dần',NA('b14_4',.1,.2,.97,1));}
}});
/* ===== b15: chuyển mạch ===== */
ACTS.push({id:'b15',from:'b15_1',to:'b15_5',
cam:CK([['b15_1',[0,4.4,14.5],[-.5,2.4,0],[0,4.4,14.5],[-.5,2.4,0]],['b15_2',[0,4.2,14],[-.5,2.4,0],[0,4.2,14],[-.5,2.4,0]],['b15_3',[0,4.4,14],[-.5,2.6,0],[0,4.4,14],[-.5,2.6,0]],['b15_4',[0,4.4,14],[-.5,2.6,0],[0,4.4,14],[-.5,2.6,0]],['b15_5',[0,4.4,14],[-.5,2.4,0],[0,4.4,14],[-.5,2.4,0]]]),
build(g){const S={};S.T=Tub(g);return S;},
update(S,u,t){const cur=curOf(['b15_1','b15_2','b15_3','b15_4','b15_5']);let L=.1,inflow=0,phase=-1,sn='',sl='';const R=2;
 if(cur==='b15_1'){L=.12+.03*Math.sin(t);sn='bồn tắm có ống tràn';sl='mực nước = điện tích cơ sở · vành vòi = bão hòa';}
 if(cur==='b15_2'){const k=K('b15_2',0,1);inflow=1;if(k<.4){L=lerp(0,.2,k/.4);phase=0;sn='t_d: bồn còn trống, I_C mới lên 10 %';sl='dòng cơ sở trung hòa điện tích ở tiếp giáp';}else{L=lerp(.2,1.8,easeInOut((k-.4)/.55));phase=1;sn='t_r: nước dâng, I_C từ 10 % lên 90 %';sl='';}}
 if(cur==='b15_3'){const k=easeInOut(K('b15_3',.1,.85));inflow=1;L=lerp(1.8,3.6,k);phase=1;sn='quá kích: nước vượt vành → điện tích dư';sl='I_C đã chạm trần, phần đỏ là điện tích dư Q_BX, Q_C';}
 if(cur==='b15_4'){const k=easeInOut(K('b15_4',.1,.8));inflow=-1;L=lerp(3.6,2,k);phase=2;sn='t_s: rút điện tích dư, I_C vẫn đầy';sl='thường là thành phần chính giới hạn tốc độ chuyển mạch';}
 if(cur==='b15_5'){const k=easeInOut(K('b15_5',.05,.7));inflow=-1;L=lerp(2,0,k);phase=3;sn='t_f: I_C giảm từ 90 % xuống 10 %';sl='ngắt hẳn khi bồn cạn';}
 S.T.set({L,inflow,phase},t);stat(sn,sl,NA(cur,.15,.3,.97,1));}});
/* ===== b16: tổng kết ===== */
ACTS.push({id:'b16',from:'b16_1',to:'b16_3',
cam:CK([['b16_1',[0,3.4,17.2],[0,3.2,0],[0,3.4,17.2],[0,3.2,0]],['b16_2',[0,3.4,16.5],[0,3.2,0],[0,3.4,14.5],[0,3.2,0]],['b16_3',[0,3.4,14.5],[0,3.2,0],[0,5,19],[0,3.2,0]]]),
build(g){const S={};S.G=Gems(g);S.B=Bjt3(g);S.B.scale.setScalar(.5);S.B.position.set(.6,1.6,0);return S;},
update(S,u,t){const cur=curOf(['b16_1','b16_2','b16_3']);let lit=0;if(cur==='b16_1')lit=K('b16_1',.15,.95)*6;else lit=6;S.G.set(lit,t);
 S.B.visible=cur!=='b16_1';S.B.set({dop:true,inj:.7,vbe:.9,vcb:.45,recomb:.04,field:true},t);
 if(cur==='b16_2')stat('phun · khuếch tán · quét','i_C = I_S·e^(V_BE/V_t) · β = α/(1−α)',NA('b16_2',.3,.45,.97,1));
 if(cur==='b16_3')stat('MOSFET: điện trường · BJT: dòng khuếch tán','hẹn gặp ở buổi sau',NA('b16_3',.3,.45,.97,1));}});
