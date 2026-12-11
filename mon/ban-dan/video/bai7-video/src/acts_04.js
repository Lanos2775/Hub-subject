/* ===== b6: Einstein ===== */
ACTS.push({id:'b6',from:'b6_1',to:'b6_5',
cam:CK([['b6_1',[0,4,12],[0,1.5,0],[0,4,12],[0,1.5,0]],['b6_2',[0,3.8,11],[0,1.3,0],[0,3.8,11],[0,1.3,0]],['b6_3',[0,3.8,11],[0,1.3,0],[0,3.8,11],[0,1.3,0]],['b6_4',[0,3.8,11],[0,1.3,0],[0,3.8,11],[0,1.3,0]],['b6_5',[0,4,13],[0,1.5,0],[0,4,13],[0,1.5,0]]]),
build(g){const S={};
 S.A=SUB(g);Slab(S.A,10,2.4,2.8,1.2);S.am=M(S.A,24,COL.e,.1,2.6);S.ar=HArrow(S.A,0x38bdf8,-3.5,3.1);S.al=HArrow(S.A,0xfde047,3.5,2.4);S.al.rotation.y=Math.PI;S.at=LB(S.A,'khuếch tán →','#7dd3fc',.5,-2,3.7);S.at2=LB(S.A,'← trôi','#fde68a',.5,2,3,0);
 S.E=SUB(g);S.ew=[];S.ex=HArrow(S.E,0xfde047,3,2.2);S.et=LB(S.E,'E nội tại','#fde68a',.5,2,2.8);
 S.T=SUB(g);S.tt=tower(1,0x4ade80,.9);S.tt.position.set(0,-1,0);S.T.add(S.tt);S.tl=LB(S.T,'kT/q = 25,9 mV','#86efac',.9,0,4.8);S.td=Dial(S.T,0,2.4,.6);
 S.D=SUB(g);S.dt=[];[['Si',-5,1350,35],['GaAs',-1,8500,220],['Ge',3,3900,101]].forEach((m,i)=>{const a=tower(1,0x7dd3fc,.8),b=tower(1,0xfbbf24,.8);a.position.set(m[1],-1.3,0);b.position.set(m[1]+1.2,-1.3,0);S.D.add(a,b);S.dt.push([a,b,m[2],m[3]]);LB(S.D,m[0],'#e2e8f0',.7,m[1]+.6,-1.9);});LB(S.D,'μ','#7dd3fc',.6,-6,2.2);LB(S.D,'D = μ × 0,0259','#fbbf24',.6,0,4.8);
 return S;},
update(S,u,t){const cur=curOf(['b6_1','b6_2','b6_3','b6_4','b6_5']);
 S.A.visible=cur==='b6_1'||cur==='b6_2'||cur==='b6_3';S.E.visible=false;S.T.visible=cur==='b6_4';S.D.visible=cur==='b6_5';
 if(S.A.visible){const d=cur==='b6_1'?0:1;S.am.forEach((m,i)=>{const cx=-4+rnd(i,1)*8*(.4+.6*(1-i/24));const x=-4.3+Math.pow(rnd(i,1),1.8)*8.6+Math.sin(t*3+i)*.1;m.position.set(x,.3+rnd(i,2)*1.8,(rnd(i,3)-.5)*2.2);plainGlow(m);setMarble(m,1);});
  const k=cur==='b6_1'?0:easeOut(K(cur,.2,.5));S.ar.setLen(Math.max(.05,3*k));S.al.visible=k>.05;S.al.position.set(.5,2.4,0);S.al.setLen(Math.max(.05,3*k));S.ar.visible=k>.05;S.at.visible=S.at2.visible=k>.05;
  if(cur==='b6_1')stat('Trôi cần μ · khuếch tán cần D','hai thứ tưởng khác nhau nhưng có chung một gốc: nhiệt',NA('b6_1',.6,.75,.95,1));
  if(cur==='b6_2')stat('cân bằng: J_trôi + J_khuếch tán = 0','hai dòng bằng nhau về độ lớn, ngược chiều',NA('b6_2',.55,.7,.95,1));
  if(cur==='b6_3')stat('E = −(kT/q)(1/n) dn/dx','thay vào → D/μ gọn lại',NA('b6_3',.5,.65,.95,1));}
 if(S.T.visible){const k=easeOut(K('b6_4',.3,.7));S.tt.scale.y=Math.max(.05,2.6*k);S.td.hand.rotation.z=-1.4+k*1.4;stat('D / μ = kT/q = V_T = 0,0259 V','nhiệt độ phòng · cùng áp dụng cho lỗ trống',NA('b6_4',.35,.5,.95,1));}
 if(S.D.visible){const k=easeOut(K('b6_5',.1,.5));S.dt.forEach(w=>{w[0].scale.y=Math.max(.05,w[2]/2200*k);w[1].scale.y=Math.max(.05,w[3]/60*k);});stat('Si: Dₙ = 1350 × 0,0259 ≈ 35 cm²/s','GaAs 220 · Ge 101',NA('b6_5',.5,.65,.95,1));}
}});

/* ===== b7: pha tạp không đều ===== */
ACTS.push({id:'b7',from:'b7_1',to:'b7_7',
cam:CK([['b7_1',[0,3.8,11],[0,1.3,0],[0,3.8,10.5],[0,1.3,0]],['b7_2',[0,3.8,10.5],[0,1.3,0],[0,3.8,10.5],[0,1.3,0]],['b7_3',[0,5.2,11],[0,.8,0],[0,5.2,11],[0,.8,0]],['b7_4',[0,5.2,11],[0,.8,0],[0,5.2,11],[0,.8,0]],['b7_5',[0,4.2,12],[0,1.2,0],[0,4.2,12],[0,1.2,0]],['b7_6',[0,4.2,12],[0,1.2,0],[0,4.2,12],[0,1.2,0]],['b7_7',[0,4.5,12],[0,1.6,0],[0,4.5,12],[0,1.6,0]]]),
build(g){const S={};
 S.A=SUB(g);Slab(S.A,10,2.4,2.8,1.2);S.ae=M(S.A,24,COL.e,.1,2.6);S.ad=[];for(let i=0;i<24;i++){const d=new THREE.Mesh(new THREE.OctahedronGeometry(.17),new THREE.MeshStandardMaterial({color:0xfbbf24,emissive:0xf59e0b,emissiveIntensity:.6}));const x=-4.5+Math.pow(rnd(i+70,1),1.6)*9;d.position.set(x,.3+rnd(i+70,2)*1.8,(rnd(i+70,3)-.5)*2.2);S.A.add(d);S.ad.push(d);}S.aE=HArrow(S.A,0xfde047,2.5,3.3);S.aE.rotation.y=Math.PI;S.aE.setLen(4);S.alb=LB(S.A,'đậm donor','#fbbf24',.5,-4,3.2);S.alc=LB(S.A,'nhạt donor','#fbbf24',.5,4,3.2);S.aD=HArrow(S.A,0x38bdf8,-1.5,2.6);S.aD.setLen(3);
 S.B=SUB(g);const ec=x=>1.4-(x+5)*.08;S.bC=Land({x0:-5,x1:5,n:40,zw:2.4,yb:ec(0)+1.2,color:0x38bdf8,opacity:.35,edge:true});S.bV=Land({x0:-5,x1:5,n:40,zw:2.4,yb:ec(0)-1.4,color:0xfb7185,opacity:.35,edge:true});S.B.add(S.bC.group,S.bV.group);S.bF=box(11,.04,2.6,0xfde047,{emissive:0xfde047});S.bF.position.set(0,1,0);S.B.add(S.bF);S.bl=LB(S.B,'mức Fermi: phẳng như mực nước','#fde68a',.55,0,3.4);LB(S.B,'E_c','#7dd3fc',.5,-5.6,2.4);LB(S.B,'E_v','#fda4af',.5,-5.6,-.3);S.bm=M(S.B,10,COL.e,.12,2.8);
 S.C=SUB(g);S.cr=Land({x0:-5,x1:5,n:60,zw:2,yb:0,color:0x4ade80,opacity:.5,edge:true});S.C.add(S.cr.group);S.ce=[];for(let i=0;i<7;i++){const a=HArrow(S.C,0xfde047,-4.2+i*1.4,3.4);S.C.add(a);S.ce.push(a);}LB(S.C,'N_d giảm theo hàm mũ → E đều','#e2e8f0',.55,0,4.4);
 S.D=SUB(g);S.dl=[];for(let i=0;i<2;i++){const l=box(12,.04,1.2,0x1e293b);l.position.set(0,0,(i?1:-1)*1.2);S.D.add(l);}S.dm=[0,1].map(i=>{const m=marble(COL.e,.2,3.4);S.D.add(m);return m;});LB(S.D,'vùng gốc pha tạp đều','#e2e8f0',.5,-4.3,1,-1.2);LB(S.D,'vùng gốc pha tạp giảm dần','#86efac',.5,-4.3,1,1.2);S.dE=HArrow(S.D,0xfde047,-3,2.4);S.dE.setLen(6);
 S.E=SUB(g);Slab(S.E,10,2.4,2.8,1.2);S.em=M(S.E,12,COL.e,.1,2.6);S.eh=M(S.E,12,HOLE,.1,2.6);S.es=Sun(S.E,0,4.4,0,.6);S.eE=HArrow(S.E,0xfde047,0,3.3);S.eE.setLen(2);
 return S;},
update(S,u,t){const cur=curOf(['b7_1','b7_2','b7_3','b7_4','b7_5','b7_6','b7_7']);
 S.A.visible=cur==='b7_1'||cur==='b7_2';S.B.visible=cur==='b7_3'||cur==='b7_4';S.C.visible=cur==='b7_5';S.D.visible=cur==='b7_6';S.E.visible=cur==='b7_7';
 if(S.A.visible){const k=cur==='b7_1'?easeInOut(K('b7_1',.3,.9)):1;S.ae.forEach((m,i)=>{const bx=-4.5+Math.pow(rnd(i,1),1.6)*9;const x=bx+k*Math.pow(rnd(i,1),1.2)*(5+rnd(i,4)*0)-0;m.position.set(Math.min(4.6,x)+Math.sin(t*3+i)*.1,.3+rnd(i,2)*1.8,(rnd(i,3)-.5)*2.2);plainGlow(m);setMarble(m,1);});S.aD.visible=cur==='b7_1';S.aD.position.set(-2,2.6,0);S.aD.setLen(Math.max(.05,3*k));S.aE.visible=cur==='b7_2';S.aE.setLen(Math.max(.05,4*easeOut(K('b7_2',.1,.4))));
  if(cur==='b7_2')stat('E nội tại: từ đậm → nhạt','kéo e⁻ ngược lại · cân bằng với khuếch tán',NA('b7_2',.55,.7,.95,1));}
 if(S.B.visible){const ec=x=>1.4-(x+5)*.08;const tilt=cur==='b7_3'?easeInOut(K('b7_3',.2,.6)):1;S.bC.update(x=>1.4-(x+5)*.08*tilt+1.2);S.bV.update(x=>1.4-(x+5)*.08*tilt-1.4);S.bm.forEach((m,i)=>{const x=-4.5+((t*.3+i/10)%1)*9;m.position.set(x,1.4-(x+5)*.08*tilt+.5+.2,0);plainGlow(m);setMarble(m,1);});
  if(cur==='b7_4')stat('E = −V_T · (1/N_d) · dN_d/dx','E_F phẳng + N_d đổi → vùng dẫn nghiêng',NA('b7_4',.5,.65,.95,1));}
 if(S.C.visible){S.cr.update(x=>1.4*Math.exp(-(x+5)/3.5)*.8);S.ce.forEach((a,i)=>{a.position.set(-4.2+i*1.4,3.4,0);a.setLen(Math.max(.05,1.2*easeOut(K('b7_5',.1+i*.04,.4+i*.04))));});
  stat('E = V_T / L = 518 V/cm  ·  Δφ = −103,6 mV','L = 0,5 μm · cùng một điện trường ở mọi chỗ',NA('b7_5',.55,.7,.95,1));}
 if(S.D.visible){const p=K('b7_6',.1,.9);S.dm[0].position.set(-6+12*cl(p*.7),.5+Math.abs(Math.sin(t*9))*.08,-1.2);S.dm[1].position.set(-6+12*cl(p*1.4),.5+Math.abs(Math.sin(t*12))*.08,1.2);S.dm.forEach(m=>{plainGlow(m);setMarble(m,1)});S.dE.position.set(-3,2.4,0);
  stat('Gốc phân bậc → E kéo hạt → BJT nhanh hơn','cố ý pha tạp không đều để tạo điện trường sẵn',NA('b7_6',.55,.7,.95,1));}
 if(S.E.visible){const k=easeOut(K('b7_7',.2,.5));S.es.s.scale.setScalar(1);S.eE.visible=k>.05;S.eE.setLen(Math.max(.05,2*k));S.eE.position.set(-1,3.3,0);S.em.forEach((m,i)=>{m.position.set(-4.3+((t*.4+rnd(i,1))%1)*8.6*(1),.3+rnd(i,2)*1.8,(rnd(i,3)-.5)*2.2);plainGlow(m);setMarble(m,1);});S.eh.forEach((m,i)=>{m.position.set(4.3-((t*.4+rnd(i+9,1))%1)*8.6,.3+rnd(i+9,2)*1.8,(rnd(i+9,3)-.5)*2.2);plainGlow(m);setMarble(m,1);});
  stat('Pin mặt trời · photodiode','E nội tại quét hạt do ánh sáng sinh ra về hai cực',NA('b7_7',.5,.65,.95,1));}
}});
