/* ===== b8: Hall ===== */
ACTS.push({id:'b8',from:'b8_1',to:'b8_8',
cam:CK([['b8_1',[0,4,12],[0,1,0],[0,4,12],[0,1,0]],['b8_2',[-3,5,10],[0,1,0],[-2,5,10],[0,1,0]],['b8_3',[0,8,6],[0,0,0],[0,8,6],[0,0,0]],['b8_4',[0,7,8],[0,.5,0],[0,7,8],[0,.5,0]],['b8_5',[0,7,8],[0,.5,0],[0,7,8],[0,.5,0]],['b8_6',[0,5,11],[0,1,0],[0,5,11],[0,1,0]],['b8_7',[0,5,11],[0,1,0],[0,5,11],[0,1,0]],['b8_8',[0,4.5,13],[0,1.5,0],[0,4.5,13],[0,1.5,0]]]),
build(g){const S={};
 S.A=SUB(g);const ln=box(12,.04,2,0x1e293b);S.A.add(ln);S.ab=marble(0xfbbf24,.5,3);S.A.add(S.ab);S.aw=HArrow(S.A,0x38bdf8,3,1.6);S.aw.rotation.y=Math.PI*.0;S.aw.setLen(3);S.al=LB(S.A,'gió ngang đẩy bóng lệch','#7dd3fc',.55,3,2.4);
 S.B=SUB(g);S.bs=glass(8,1,3,0x7dd3fc,.2);S.bs.position.y=.5;S.B.add(S.bs);S.bI=HArrow(S.B,0xfde047,-4.5,1.8);S.bI.setLen(3);S.bB=HArrow(S.B,0xc084fc,0,3);S.bB.rotation.z=-Math.PI/2*0;S.bl1=LB(S.B,'dòng I → x','#fde68a',.55,-3,2.5);S.bl2=LB(S.B,'từ trường B (hướng xuống)','#d8b4fe',.55,2,3.3);S.bp1=box(.2,.3,.2,0xcbd5e1);S.bp1.position.set(0,.5,1.6);S.bp2=box(.2,.3,.2,0xcbd5e1);S.bp2.position.set(0,.5,-1.6);S.B.add(S.bp1,S.bp2);LB(S.B,'W','#e2e8f0',.5,0,.5,2.2);
 S.C=SUB(g);S.cs=glass(9,.8,3.4,0x7dd3fc,.15);S.cs.position.y=.4;S.C.add(S.cs);S.ch=marble(HOLE,.18,3.2);S.ce=marble(COL.e,.18,3.2);S.C.add(S.ch,S.ce);S.ct1=Trail(S.C,0xfb7185,80);S.ct2=Trail(S.C,0x38bdf8,80);LB(S.C,'lỗ trống →','#fda4af',.5,-3,.9,-1.8);LB(S.C,'← electron','#7dd3fc',.5,3,.9,1.8);S.cf=LB(S.C,'cả hai bị đẩy về cùng một mặt','#fde68a',.55,0,2.6,0);
 S.D=SUB(g);S.dp=glass(4,.8,2.4,0xfb7185,.2);S.dp.position.set(-3.5,.4,0);S.dn=glass(4,.8,2.4,0x38bdf8,.2);S.dn.position.set(3.5,.4,0);S.D.add(S.dp,S.dn);S.dpm=M(S.D,10,HOLE,.1,2.6);S.dnm=M(S.D,10,COL.e,.1,2.6);S.dv=[Dial(S.D,-3.5,3.4,0),Dial(S.D,3.5,3.4,0)];LB(S.D,'loại P: V_H > 0','#fda4af',.6,-3.5,5,0);LB(S.D,'loại N: V_H < 0','#7dd3fc',.6,3.5,5,0);
 S.E=SUB(g);S.es=glass(6,1,3,0x7dd3fc,.2);S.es.position.y=.5;S.E.add(S.es);S.eFm=HArrow(S.E,0xc084fc,0,2.8);S.eFe=HArrow(S.E,0xfde047,0,1.6);S.eFe.rotation.y=Math.PI;S.em=marble(COL.e,.2,3.4);S.E.add(S.em);LB(S.E,'lực từ ⟷ lực điện Hall','#e2e8f0',.55,0,3.8);
 S.F=SUB(g);S.fs=glass(8,1,3,0x7dd3fc,.2);S.fs.position.y=.5;S.F.add(S.fs);S.fd=glass(.06,1,3,0xfde047,.5);S.fd.position.set(4.2,.5,0);S.F.add(S.fd);S.fw=glass(8,.06,3.2,0xfde047,.5);S.fw.position.set(0,1.1,0);S.F.add(S.fw);LB(S.F,'d: bề dày theo B','#fde68a',.55,4.5,1.6);LB(S.F,'R_H = V_H d / (I B)','#86efac',.6,0,3);
 S.G=SUB(g);S.gs=[];['Công tắc từ','Cảm biến dòng','Động cơ BLDC'].forEach((s,i)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(1.2,.4,1.2),new THREE.MeshStandardMaterial({color:0x334155,metalness:.5}));o.position.set(-4+i*4,.4,0);S.G.add(o);const l=GL(0x38bdf8,2,-4+i*4,.6,0,S.G);S.gs.push([o,l]);LB(S.G,s,'#e2e8f0',.65,-4+i*4,2);});
 return S;},
update(S,u,t){const cur=curOf(['b8_1','b8_2','b8_3','b8_4','b8_5','b8_6','b8_7','b8_8']);
 S.A.visible=cur==='b8_1';S.B.visible=cur==='b8_2';S.C.visible=cur==='b8_3';S.D.visible=cur==='b8_4';S.E.visible=cur==='b8_5';S.F.visible=cur==='b8_6'||cur==='b8_7';S.G.visible=cur==='b8_8';
 if(S.A.visible){const p=(t*.4)%1;const dev=Math.max(0,p-.4)*3;S.ab.position.set(-5+p*10,.5,Math.max(0,p-.35)*2.4);}
 if(S.B.visible){const k=easeOut(K('b8_2',.2,.5));S.bB.visible=k>.05;S.bB.rotation.z=-Math.PI/2;S.bB.setLen(Math.max(.05,1.8*k));S.bB.position.set(1,3.2,0);S.bp1.visible=S.bp2.visible=K('b8_2',.5,.7)>.02;S.bI.setLen(3);
  pin(0,V3(0,.5,1.7),'đầu dò Hall','đo điện áp hai mặt bên','',NA('b8_2',.6,.72,.95,1),-80,-60);}
 if(S.C.visible){const p=(t*.35)%1;const bend=cl(p*1.6,0,1);const xh=-4.5+p*9,xe=4.5-p*9;S.ch.position.set(xh,.5,-Math.pow(bend,2)*1.3*0+Math.max(0,bend)*1.3);S.ce.position.set(xe,.5,Math.max(0,bend)*1.3);plainGlow(S.ch);plainGlow(S.ce);setMarble(S.ch,1);setMarble(S.ce,1);
  const a=[],b=[];for(let i=0;i<40;i++){const q=p*i/39;const bd=cl(q*1.6,0,1);a.push([-4.5+q*9,.5,bd*1.3]);b.push([4.5-q*9,.5,bd*1.3]);}S.ct1.set(a);S.ct2.set(b);S.ch.position.z=a[39][2];S.ce.position.z=b[39][2];S.cf.visible=K('b8_3',.5,.7)>.05;}
 if(S.D.visible){const k=easeInOut(K('b8_4',.2,.6));S.dpm.forEach((m,i)=>{m.position.set(-5+rnd(i,1)*3.6,.3+rnd(i,2)*.4,(rnd(i,3)-.5)*2+k*.5);plainGlow(m);setMarble(m,1);});S.dnm.forEach((m,i)=>{m.position.set(2+rnd(i,1)*3.6,.3+rnd(i,2)*.4,(rnd(i,3)-.5)*2+k*.5);plainGlow(m);setMarble(m,1);});S.dv[0].hand.rotation.z=-k*.9;S.dv[1].hand.rotation.z=k*.9;}
 if(S.E.visible){const k=easeOut(K('b8_5',.2,.6));S.eFm.setLen(Math.max(.05,1.8));S.eFm.rotation.z=-Math.PI/2*0;S.eFm.position.set(-.9,2.6,0);S.eFe.setLen(Math.max(.05,1.8*k));S.eFe.position.set(.9,1.6,0);S.em.position.set(modw(-3+t*2,-3,3),.5,.5);plainGlow(S.em);setMarble(S.em,1);stat('qE_H = q v B','cân bằng → hạt chạy thẳng trở lại',NA('b8_5',.6,.75,.95,1));}
 if(S.F.visible){const k=easeOut(K('b8_6',.1,.4));S.fd.visible=true;S.fd.material.opacity=.15+.4*k;S.fw.visible=cur==='b8_7';
  if(cur==='b8_6')stat('R_H = V_H d / (I B)  →  P: +1/(q p) · N: −1/(q n)','đo R_H rồi suy ra loại hạt và nồng độ',NA('b8_6',.55,.7,.95,1));
  if(cur==='b8_7')stat('V_H > 0 → P · R_H = 125 cm³/C → p = 5×10¹⁶ · μ = 100','μ_H = σ · |R_H|',NA('b8_7',.55,.7,.95,1));}
 if(S.G.visible){S.gs.forEach((o,i)=>{const on=.5+.5*Math.sin(t*3+i*1.2);o[1].scale.setScalar(1+on*1.5);o[0].rotation.y=t*(i==2?2:0);});}
}});

/* ===== b9: bài tập + tổng kết ===== */
ACTS.push({id:'b9',from:'b9_1',to:'b9_5',
cam:CK([['b9_1',[0,3.5,11.5],[0,1.2,0],[0,3.5,11.5],[0,1.2,0]],['b9_2',[0,3.5,11.5],[0,1.2,0],[0,3.5,11.5],[0,1.2,0]],['b9_3',[0,3.8,11.5],[0,1.3,0],[0,3.8,11.5],[0,1.3,0]],['b9_4',[0,4,12],[0,1.3,0],[0,4,12],[0,1.3,0]],['b9_5',[0,4.5,13],[0,1.8,0],[0,4.5,13],[0,1.8,0]]]),
build(g){const S={};
 S.A=SUB(g);S.ab=glass(6,1,1,0x7dd3fc,.25);S.ab.position.y=.5;S.A.add(S.ab);S.am=M(S.A,14,COL.e,.1,2.6);S.aE=HArrow(S.A,0xfde047,-3,2.2);S.aE.setLen(6);S.al=LB(S.A,'L = 2 μm · A = 10⁻⁶ cm²','#e2e8f0',.55,0,3);
 S.B=SUB(g);S.bs=glass(9,1.2,2.6,0x7dd3fc,.2);S.bs.position.y=.6;S.B.add(S.bs);S.bm=M(S.B,16,COL.e,.1,2.6);S.bp=M(S.B,6,HOLE,.1,2.6);S.bE=HArrow(S.B,0xfde047,-3,2.6);S.bE.setLen(6);S.bF=Land({x0:-4,x1:4,n:50,zw:1.6,yb:0,color:0xfb7185,opacity:.4,edge:true});S.bF.group.position.y=-1.8;S.B.add(S.bF.group);
 S.O=SUB(g);S.os=[];['σ','D','E','V_H','Tổng kết'].forEach((s,i)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(.6,20,14),new THREE.MeshStandardMaterial({color:0x334155,emissive:0x38bdf8,emissiveIntensity:0}));o.position.set(-6+i*3,1.5,0);S.O.add(o);S.os.push(o);});['Trôi (E kéo)','Khuếch tán (n dốc)','Einstein D/μ=V_T','Pha tạp → E nội tại','Hall: N hay P'].forEach((s,i)=>LB(S.O,s,'#e2e8f0',.42,-6+i*3,2.7));
 return S;},
update(S,u,t){const cur=curOf(['b9_1','b9_2','b9_3','b9_4','b9_5']);
 S.A.visible=cur==='b9_1'||cur==='b9_2';S.B.visible=cur==='b9_3'||cur==='b9_4';S.O.visible=cur==='b9_5';
 if(S.A.visible){const sp=cur==='b9_2'?1.4:.6;S.am.forEach((m,i)=>{m.position.set(modw(-3+rnd(i,1)*6+t*sp,-3,3),.2+rnd(i,2)*.6,(rnd(i,3)-.5)*.7);plainGlow(m);setMarble(m,1);});
  stat('σ = 3,52 S/cm · ρ = 0,284 Ω·cm · R = 5,68 Ω','Câu 1 · Si loại N · N_d = 2×10¹⁶',NA('b9_1',.6,.75,.95,1));
  if(cur==='b9_2'){stat('0,2 V → I = 35,2 mA','4 V → v_d = 9,1×10⁶ cm/s · I = 0,291 A (chỉ 41% so với tuyến tính)',NA('b9_2',.45,.6,.95,1));}}
 if(S.B.visible){const q=cur==='b9_3';S.B.visible=true;S.bF.update(x=>q?(.2+1.8*Math.exp(-(x+4)/3)):.5);S.bm.forEach((m,i)=>{m.position.set(modw(-4.3+rnd(i,1)*8.6+t*.5,-4.3,4.3),.2+rnd(i,2)*.8,(rnd(i,3)-.5)*2);plainGlow(m);setMarble(m,1);});S.bp.forEach((m,i)=>{m.position.set(modw(-4.3+rnd(i+9,1)*8.6-t*.5,-4.3,4.3),.2+rnd(i+9,2)*.8,(rnd(i+9,3)-.5)*2);plainGlow(m);setMarble(m,1);});S.bF.group.visible=q||cur==='b9_4';S.bp.forEach(m=>m.visible=q);
  if(q)stat('Dₚ = 11,66 cm²/s · J_khuếch tán(0) = 3730 A/cm²','tại 0,5 μm: 1865 · trôi chỉ 36 · tổng ≈ 1,90×10³',NA('b9_3',.55,.7,.95,1));
  if(cur==='b9_4')stat('E = 647,5 V/cm · ΔV = −0,1295 V · ΔE_c = +0,1295 eV','Câu 3 · donor giảm mũ, ℓ = 0,4 μm',NA('b9_4',.45,.6,.8,.88));}
 if(S.O.visible){S.os.forEach((o,i)=>{const k=easeOut(K('b9_5',.1+i*.15,.25+i*.15));o.material.emissiveIntensity=k*1.2;o.scale.setScalar(1+k*.25);});}
}});
