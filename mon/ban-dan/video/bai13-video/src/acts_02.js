/* ===== khối lập phương hàm mũ + ngã ba ống ===== */
function Cubes(g){const S=SUB(g);
 const rl=Sol(14,.2,3.2,0x334155,1,.1);rl.position.y=-.1;S.add(rl);Edg(rl,0x94a3b8,.6);
 S.c=[0,1].map(i=>{const c=Sol(1,1,1,PB.cur,.82,.55);c.geometry.translate(0,.5,0);Edg(c,0xffffff,.95);S.add(c);return c;});
 S.tk=[0,1,2,3].map(i=>{const b=Sol(.08,.5,.5,0xfde047,1,.5);b.position.set(-5.2+i*3.1,.15,1.7);S.add(b);const l=LB(S,i===0?'0':'+'+(60*i)+' mV','#fde047',.5,-5.2+i*3.1,-.55,1.7);return {b,l};});
 S.sb=marble(0xfde047,.28,2.6);S.add(S.sb);
 S.l0=LB(S,'dòng i_C (thể tích)','#bbf7d0',.55,0,-1.15,1.7);S.la=LB(S,'e^(V/V_t)','#bbf7d0',.6,-3.5,-.65,1.7);S.lb=LB(S,'e^(V/2V_t)','#bbf7d0',.6,3.5,-.65,1.7);
 S.set=(o,t)=>{const k=o.k||0,dual=!!o.dual;S.tk.forEach(q=>{q.b.visible=q.l.visible=!dual;});S.sb.visible=!dual;S.l0.visible=!dual;S.la.visible=S.lb.visible=dual;
  const e0=.5;const pc=.85+.12*Math.sin(t*3);
  if(!dual){const e=e0*Math.pow(10,k/3);S.c[0].position.set(0,0,0);S.c[0].scale.setScalar(e);S.c[1].visible=false;S.sb.position.set(-5.2+k*3.1,.5+Math.abs(Math.sin(t*5))*.05,1.7);plainGlow(S.sb);S.c[0].material.emissiveIntensity=.12+.1*pc;}
  else{S.c[1].visible=true;S.c[0].position.set(-3.5,0,0);S.c[1].position.set(3.5,0,0);S.c[0].scale.setScalar(e0*Math.pow(10,k/3));S.c[1].scale.setScalar(e0*Math.pow(10,k/6));}};return S;}
function Fork(g){const S=SUB(g);const J=[-.5,1.6];
 S.tE=Tube(S,-6.6,1.6,J[0],J[1],.58,PB.E,.32);S.tC=Tube(S,J[0],J[1],6.4,1.6,.52,PB.C,.32);S.tB=Tube(S,1.4,-2.3,J[0],J[1],.14,PB.B,.55);
 const jn=new THREE.Mesh(new THREE.SphereGeometry(.62,20,14),new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.14,depthWrite:false}));jn.position.set(J[0],J[1],0);S.add(jn);
 S.e=M(S,100,PB.el,.085,1.8);S.y=M(S,6,PB.ho,.15,2.4);
 LB(S,'emitter','#ffb27a',.6,-5.2,2.9,0);LB(S,'collector','#93b0ff',.6,5,2.9,0);LB(S,'cực cơ sở','#ff9ccb',.6,2.4,-1.2,0);S.lj=LB(S,'cơ sở','#ff9ccb',.5,-.5,2.6,0);
 S.set=(o,t)=>{const r=o.r||0,h=o.h||0,ny=Math.round(o.ny||0),hf=o.hf==null?.5:o.hf,Ne=o.ne==null?100:o.ne;
  S.e.forEach((m,i)=>{if(i>=Ne){setMarble(m,0);return;}const q=(i*.6180339)%1+t*.12,nc=Math.floor(q),u=q-nc;let x;const jj=(rnd(i+nc,2)-.5)*.62;
   if(u<.46)x=-6.4+(u/.46)*(6.4-.5);else x=-.5+((u-.46)/.54)*6.7;m.position.set(x,1.6+jj*(x<-.5?1:.9),(rnd(i+nc,3)-.5)*.7);plainGlow(m);
   const doom=rnd(i*5+nc*13,9)<r;if(doom)fx(m,(u-.46)/.05,1);else setMarble(m,1);});
  S.y.forEach((m,i)=>{if(i>=ny){setMarble(m,0);return;}const q=(i*.4142)%1+t*.12,nc=Math.floor(q),u=q-nc;const left=rnd(i*3+nc*7,4)<hf;let x,y;
   if(u<.5){const k=u/.5;x=1.4-1.9*k;y=-2.3+3.9*k;m.position.set(x,y,0);plainGlow(m);setMarble(m,1);m.scale.setScalar(1);}
   else if(left){const k=(u-.5)/.5;m.position.set(-.5-k*5.9,1.6,0);plainGlow(m);setMarble(m,1);}else fx(m,(u-.5)/.05,1);});};return S;}
/* ===== b0 ===== */
ACTS.push({id:'b0',from:'b0_1',to:'b0_3',
cam:CK([['b0_1',[-8,5.5,13],[-1.2,1.6,0],[-1.6,4.4,14],[-1.2,1.6,0]],['b0_2',[-2,4.6,17],[-1.6,1.6,0],[-1.2,4.2,15.5],[-1.6,1.4,0]],['b0_3',[-2.6,2.8,9.5],[-2.4,.3,0],[-2.2,2.2,7.5],[-2.4,-.2,0]]]),
build(g){const S={};S.B=Bjt3(g);S.D=Dam(g);return S;},
update(S,u,t){const cur=curOf(['b0_1','b0_2','b0_3']);S.B.visible=cur==='b0_1';S.D.visible=!S.B.visible;
 if(S.B.visible){const k=K('b0_1',.1,.7);S.B.set({dop:false,inj:.15+.85*easeInOut(k),vbe:easeInOut(k),vcb:.4,recomb:.04},t);stat('hai tiếp giáp p–n sát nhau','điện áp ở cái thứ nhất điều khiển dòng ở cái thứ hai',NA('b0_1',.45,.6,.97,1));return;}
 let d;if(cur==='b0_2'){const k=K('b0_2',0,1);d=k<.3?.1:lerp(.1,.7,easeInOut((k-.3)/.5));stat(d<.3?'cửa đập thấp → nước hầu như đứng':'nâng cửa một chút → nước tràn mạnh','độ cao cửa đập = điện áp V_BE',NA('b0_2',.55,.65,.97,1));}
 else{d=.7+.05*Math.sin(t*1.3);stat('nước thấm xuống đất ≪ nước chảy xuống vực','phần nhỏ ấy là dòng cơ sở · phần lớn là dòng collector',NA('b0_3',.5,.62,.97,1));pin(0,V3(-2.2,-.4,.3),'dòng cơ sở','vài giọt thấm qua đáy kênh','amber',NA('b0_3',.12,.25,.97,1),-30,-80);}
 S.D.set(d,t);}});
/* ===== b1: cấu trúc ===== */
ACTS.push({id:'b1',from:'b1_1',to:'b1_3',
cam:CK([['b1_1',[-9,5,12],[-1.2,1.6,0],[-1.2,4.8,12.5],[-1.2,1.6,0]],['b1_2',[-1.2,5.2,14.5],[-1.2,2.7,0],[-1.2,4.6,14],[-1.2,2.7,0]],['b1_3',[-1.2,4.6,13],[-1.2,2.2,0],[-1.2,4.6,13],[-1.2,2.2,0]]]),
build(g){const S={};S.B=Bjt3(g);S.r1=Sol(1.2,.12,.12,0xfff176,1,.6);S.r1.position.set(-1.8,5.25,0);S.r2=Sol(4.8,.12,.12,PB.ramp,1,.6);S.r2.position.set(.6,6.25,0);S.B.add(S.r1,S.r2);S.l1=LB(S.B,'x_B (mỏng)','#fff176',.5,-1.8,5.7,0);S.l2=LB(S.B,'L_B (độ dài khuếch tán)','#d9f99d',.5,.6,6.75,0);
 S.sw=LB(S.B,'⇄','#ffffff',1.2,2.4,4.6,0);S.x=LB(S.B,'✗','#ff2d55',1.6,2.4,4.6,0);return S;},
update(S,u,t){const cur=curOf(['b1_1','b1_2','b1_3']);const B=S.B;
 S.r1.visible=S.r2.visible=S.l1.visible=S.l2.visible=cur==='b1_2'&&K('b1_2',0,1)<.5;S.sw.visible=cur==='b1_3'&&K('b1_3',0,1)<.55;S.x.visible=cur==='b1_3'&&K('b1_3',0,1)>=.55;
 if(cur==='b1_1'){B.set({dop:true,inj:.35,vbe:.9,vcb:.4,field:false},t);stat('E · B · C   —   n · p · n','ba vùng pha tạp, hai tiếp giáp p–n',NA('b1_1',.35,.5,.97,1));}
 if(cur==='b1_2'){const k=K('b1_2',0,1);B.set({dop:true,inj:.25,vbe:.9,vcb:.4,hl:k>.5?(k<.7?[-6,-2.4,0,3]:k<.85?[-2.4,-1.2,0,3]:[-1.2,3.2,0,3]):null},t);
  stat(k<.5?'x_B ≪ L_B':'E nặng nhất · B vừa · C nhẹ hơn E',k<.5?'cơ sở mỏng hơn nhiều so với quãng electron đi được':'số hạt pha tạp (hình thoi): E đông chen chúc, B thưa, C ở giữa',NA('b1_2',.25,.4,.97,1));}
 if(cur==='b1_3'){B.set({dop:true,inj:.2,vbe:.9,vcb:.4},t);stat(K('b1_3',0,1)<.55?'hai vùng n giống nhau?':'E ≠ C: không đổi chỗ được','pha tạp và kích thước khác hẳn → BJT là linh kiện không đối xứng',NA('b1_3',.25,.4,.97,1));}
}});
/* ===== b2: nguyên lý thuận tích cực ===== */
ACTS.push({id:'b2',from:'b2_1',to:'b2_5',
cam:CK([['b2_1',[-3.5,4.2,12.5],[-3,1.6,0],[-3,3.6,11],[-3,1.6,0]],['b2_2',[-2.4,3.4,10.5],[-2.4,1.5,0],[-2,3.4,10.5],[-2,1.5,0]],['b2_3',[-.6,4.4,12.5],[-.4,1.6,0],[.4,4.4,12.5],[.4,1.6,0]],['b2_4',[-1.2,4.2,13],[-1.2,1.6,0],[.8,4.6,17],[.8,1.5,0]],['b2_5',[-1.2,4.6,13.5],[-1.2,1.6,0],[-1.2,4.2,12.5],[-1.2,1.6,0]]]),
build(g){const S={};S.B=Bjt3(g);S.z=LB(S.B,'≈ 0','#fff176',.7,.2,2.2,1.6);return S;},
update(S,u,t){const cur=curOf(['b2_1','b2_2','b2_3','b2_4','b2_5']);const B=S.B;S.z.visible=false;
 if(cur==='b2_1'){const k=K('b2_1',.1,.6);const vb=easeInOut(k);B.set({inj:vb<.3?0:.8*(vb-.3)/.7,vbe:vb,vcb:.45,recomb:.04},t);stat(k<.3?'B–E ngược: hàng rào cao':'B–E thuận: hàng rào hạ thấp','electron từ emitter ùa qua → được phun vào cơ sở',NA('b2_1',.35,.5,.97,1));}
 if(cur==='b2_2'){B.set({inj:.35,vbe:1,vcb:.45,pileE:26,recomb:.04},t);S.z.visible=true;S.z.position.set(B.x.xB1-.1,3.3,1.5);stat('đông ở sát emitter · vắng ở sát collector','electron dư ở mép B–E · mép B–C bị hút sạch',NA('b2_2',.35,.5,.97,1));}
 if(cur==='b2_3'){B.set({inj:.9,vbe:1,vcb:.5,field:true,recomb:.04},t);stat('khuếch tán qua cơ sở → bị điện trường quét vào C','mũi tên lục: điện trường mạnh trong vùng nghèo B–C',NA('b2_3',.45,.6,.97,1));}
 if(cur==='b2_4'){const k=K('b2_4',0,1);const long=easeInOut(clamp2((k-.45)/.4,0,1));B.set({inj:.9,vbe:1,vcb:.4,bw:lerp(1.2,4.2,long),recomb:lerp(.04,.8,long)},t);
  stat(long<.3?'cơ sở mỏng: gần như tất cả sang được C':'cơ sở dài: phần lớn “chết” giữa đường','chấm lóe sáng rồi tắt = electron tái hợp với lỗ trống',NA('b2_4',.2,.32,.97,1));}
 if(cur==='b2_5'){const k=K('b2_5',0,1);B.set({inj:.8,vbe:1,vcb:.55,field:true,recomb:.04,hl:[-2.9,-.3,0,3],pileE:10},t);stat('hai tiếp giáp tương tác','V_BE điều khiển dòng electron → ra ở tiếp giáp B–C',NA('b2_5',.3,.45,.97,1));}
}});
/* ===== b3: cầu trượt ===== */
ACTS.push({id:'b3',from:'b3_1',to:'b3_4',
cam:CK([['b3_1',[-6,4.2,11],[0,2.4,0],[-1,3.6,10.5],[0,2.4,0]],['b3_2',[-1.5,3.4,10.5],[0,2.4,0],[-1.5,3.4,10.5],[0,2.4,0]],['b3_3',[-.5,3.2,11.5],[0,2.4,0],[-.5,3.2,11.5],[0,2.4,0]],['b3_4',[-2,3.6,11.5],[0,2.4,0],[-2,3.6,11.5],[0,2.4,0]]]),
build(g){const S={};S.S=Slide3(g);return S;},
update(S,u,t){const cur=curOf(['b3_1','b3_2','b3_3','b3_4']);
 if(cur==='b3_1'){S.S.set({h0:2.4,r:.1,survive:.995},t);stat('đầu cao: nồng độ ở mép B–E','đầu thấp: bằng 0 ở mép B–C · bi = electron lăn xuống',NA('b3_1',.35,.5,.97,1));pin(0,V3(-3.6,2.5,1),'+ electron phun vào','nồng độ cao nhất','amber',NA('b3_1',.1,.2,.5,.6),30,-60);}
 if(cur==='b3_2'){const k=easeInOut(K('b3_2',.25,.75));S.S.set({h0:lerp(.3,3.2,k),r:.1,survive:.995},t);stat(k<.1?'V_BE':'V_BE + 60 mV  →  đầu cao × 10','dốc gấp 10 → dòng gấp 10',NA('b3_2',.3,.4,.97,1));}
 if(cur==='b3_3'){const k=K('b3_3',0,1),m=easeInOut(clamp2((k-.4)/.4,0,1)),r=lerp(.1,2.2,m);S.S.set({h0:2.4,r,survive:1/Math.cosh(r)},t);stat(m<.3?'cơ sở mỏng: cầu trượt thẳng':'cơ sở dài: cầu trượt võng + bi chết giữa đường','dòng thực tới collector = độ dốc ở đoạn cuối',NA('b3_3',.2,.32,.97,1));}
 if(cur==='b3_4'){S.S.set({h0:2.4,r:.1,survive:.995},t);stat('i_C = I_S · exp(v_BE / V_t)','I_S ∝ diện tích tiếp giáp, 1 / x_B',NA('b3_4',.25,.4,.97,1));}
}});
/* ===== b4: hàm mũ + dòng emitter ===== */
ACTS.push({id:'b4',from:'b4_1',to:'b4_3',
cam:CK([['b4_1',[0,3.6,15.2],[0,1.2,0],[0,3.6,15.2],[0,1.2,0]],['b4_2',[0,3.6,15.2],[0,1.2,0],[0,3.6,15.2],[0,1.2,0]],['b4_3',[-1,3.4,12.5],[-.2,.3,0],[-1,3.4,12.5],[-.2,.3,0]]]),
build(g){const S={};S.C=Cubes(g);S.F=Fork(g);return S;},
update(S,u,t){const cur=curOf(['b4_1','b4_2','b4_3']);S.C.visible=cur!=='b4_3';S.F.visible=cur==='b4_3';
 if(cur==='b4_1'){const k=K('b4_1',.15,.85);S.C.set({k:Math.min(3,Math.floor(k*3.999)+clamp2(((k*3.999)%1-.55)/.35,0,1))},t);const st=Math.min(3,Math.floor(k*3.999));stat('+'+(60*st)+' mV  →  × '+Math.pow(10,st),'thể tích khối = dòng collector',NA('b4_1',.2,.3,.97,1));}
 if(cur==='b4_2'){S.C.set({k:3},t);stat('180 mV  →  dòng × 1000','BJT rất nhạy với điện áp cơ sở – emitter',NA('b4_2',.3,.45,.97,1));}
 if(cur==='b4_3'){S.F.set({r:.015,h:.1,ny:5,hf:.9},t);stat('i_E = i_E1 + i_E2','cyan: electron phun vào cơ sở · vàng: lỗ trống chạy ngược',NA('b4_3',.3,.45,.97,1));pin(0,V3(-4,1.6,0),'i_E1','electron phun vào cơ sở','',NA('b4_3',.1,.2,.55,.65),-10,-90);pin(1,V3(-3.8,1.6,.2),'i_E2','lỗ trống chạy ngược: vô ích','amber',NA('b4_3',.6,.7,.97,1),-10,70);}
}});
/* ===== b5: α, β ===== */
ACTS.push({id:'b5',from:'b5_1',to:'b5_3',
cam:CK([['b5_1',[0,3.2,13],[.2,.2,0],[0,3.2,13],[.2,.2,0]],['b5_2',[-.5,2.4,10.5],[.5,.3,0],[.5,2.4,10.5],[.5,.3,0]],['b5_3',[0,3.4,12.5],[.3,.3,0],[0,3.4,12.5],[.3,.3,0]]]),
build(g){const S={};S.F=Fork(g);return S;},
update(S,u,t){const cur=curOf(['b5_1','b5_2','b5_3']);const F=S.F;
 if(cur==='b5_1'){F.set({r:.01,h:.01,ny:2,hf:.5},t);stat('i_C = α · i_E','ống lớn sang collector · ống nhỏ rò đi',NA('b5_1',.3,.45,.97,1));}
 if(cur==='b5_2'){F.set({r:.01,h:.01,ny:2,hf:.5},t);stat('i_C = β · i_B','β ≈ 100 hoặc hơn',NA('b5_2',.55,.7,.97,1));pin(0,V3(.8,-1.2,0),'i_B','chỉ là phần rò nhỏ xíu','amber',NA('b5_2',.1,.22,.55,.65),-120,30);}
 if(cur==='b5_3'){const k=K('b5_3',0,1);const ph=k<.35?0:k<.65?1:0;const a=ph?.98:.99;F.set({r:(1-a)/2,h:(1-a)/2,ny:ph?4:2,hf:.5},t);stat(ph?'α = 0,98  →  β ≈ 49':'α = 0,99  →  β = 99','β = α / (1 − α) : rò thêm 1 % là β rơi một nửa',NA('b5_3',.1,.2,.97,1));}
}});
