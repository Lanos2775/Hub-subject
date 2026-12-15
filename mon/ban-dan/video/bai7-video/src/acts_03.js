/* ===== b4: bão hòa vận tốc ===== */
ACTS.push({id:'b4',from:'b4_1',to:'b4_6',
cam:CK([['b4_1',[0,3.6,12],[0,1.6,0],[0,3.6,12],[0,1.6,0]],['b4_2',[0,3.4,11],[0,1.3,0],[0,3.4,11],[0,1.3,0]],['b4_3',[0,3.6,10],[0,1.4,0],[0,3.6,9],[0,1.4,0]],['b4_4',[0,3.6,12.5],[0,1.6,0],[0,3.6,12.5],[0,1.6,0]],['b4_5',[0,5,12],[0,1.3,0],[0,5,12],[0,1.3,0]],['b4_6',[0,4.5,12.5],[0,1.2,0],[0,4.5,12.5],[0,1.2,0]]]),
build(g){const S={};
 S.A=SUB(g);S.ae=[];S.av=[];for(let i=0;i<6;i++){const e=HArrow(S.A,0xfde047,-5.5,.6+i*.55);const v=HArrow(S.A,0x38bdf8,-5.5,.6+i*.55);S.ae.push(e);S.av.push(v);}LB(S.A,'E (vàng)','#fde68a',.5,-6.3,3.6);LB(S.A,'v (xanh)','#7dd3fc',.5,-6.3,3.1);S.am=marble(COL.e,.2,3.4);S.A.add(S.am);
 S.H=SUB(g);S.hs=Slab(S.H,10,2.4,2.8,1.2);S.hm=M(S.H,16,COL.e,.11,2.6);S.hl=Slab(S.H,10,.3,2.8,-.5,0x94a3b8,.25);S.hg=GL(0xef4444,3,0,2,0,S.H);S.hT=LB(S.H,'','#fca5a5',.5,0,3.2);
 S.F=SUB(g);S.fl=Land({x0:-6,x1:6,n:80,zw:2.4,yb:0,color:0x38bdf8,opacity:.5,edge:true});S.F.add(S.fl.group);S.fm=marble(COL.e,.2,3.4);S.F.add(S.fm);S.fr=[];for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.4,.04,8,32),new THREE.MeshBasicMaterial({color:0xfb7185,transparent:true,opacity:0}));S.F.add(r);S.fr.push(r);}
 S.G=SUB(g);S.gt=[];for(let i=0;i<5;i++){const w=tower(1,0x7dd3fc,.8);w.position.set(-4+i*2,-.5,0);S.G.add(w);S.gt.push(w);}S.gl=LB(S.G,'v ≈ 10⁷ cm/s: trần','#fde68a',.55,0,4.2);S.gp=box(10,.04,1.5,0xfde047,{emissive:0xfde047});S.gp.position.set(0,2.6,0);S.G.add(S.gp);
 S.V=SUB(g);S.va=Land({x0:-5,x1:5,n:60,zw:1.8,yb:0,color:0x38bdf8,opacity:.5,edge:true});S.vb=Land({x0:-5,x1:5,n:60,zw:1.8,yb:0,color:0xf59e0b,opacity:.5,edge:true});S.va.group.position.z=-1.6;S.vb.group.position.z=1.6;S.V.add(S.va.group,S.vb.group);S.vm=marble(COL.e,.2,3.4);S.V.add(S.vm);LB(S.V,'thung lũng dưới · nhẹ','#7dd3fc',.5,-4,2.3,-1.6);LB(S.V,'thung lũng trên · nặng, chậm','#fbbf24',.5,3,2.3,1.6);
 S.C=SUB(g);S.cs=Slab(S.C,3,1,2.4,.5,0x7dd3fc,.2);S.cs.position.x=-4;S.cl=Slab(S.C,8,1,2.4,.5,0x7dd3fc,.2);S.cl.position.x=3;S.cm=M(S.C,10,COL.e,.1,2.6);S.cm2=M(S.C,10,COL.e,.1,2.6);S.cg=GL(0xef4444,3,-4,1.2,0,S.C);LB(S.C,'kênh ngắn','#e2e8f0',.55,-4,2.4);LB(S.C,'kênh dài','#e2e8f0',.55,3,2.4);
 return S;},
update(S,u,t){const cur=curOf(['b4_1','b4_2','b4_3','b4_4','b4_5','b4_6']);
 S.A.visible=cur==='b4_1';S.H.visible=cur==='b4_2'||cur==='b4_3';S.F.visible=cur==='b4_3';S.G.visible=cur==='b4_4';S.V.visible=cur==='b4_5';S.C.visible=cur==='b4_6';
 if(S.A.visible){const k=K('b4_1',.1,.8);S.ae.forEach((e,i)=>{const E=.6+i*.8;e.setLen(Math.max(.05,E*easeOut(K('b4_1',.05+i*.1,.2+i*.1))));const v=E/(1+E/2.2);S.av[i].position.set(-5.5,.35+i*.55-.12,.4);S.av[i].setLen(Math.max(.05,v*easeOut(K('b4_1',.1+i*.1,.3+i*.1))));});S.am.visible=false;
  stat('v = μ E  chỉ đúng khi E nhỏ','E tăng gấp đôi nhưng v không tăng theo',NA('b4_1',.6,.75,.95,1));}
 if(S.H.visible){const hot=cur==='b4_3'?1+2*easeInOut(K('b4_3',.15,.8)):1;S.hm.forEach((m,i)=>{const sp=.3*hot;m.position.set(-4.3+((t*.3*hot+rnd(i,1))%1)*8.6,.4+rnd(i,2)*1.5,(rnd(i,3)-.5)*2+Math.sin(t*5+i)*.1*hot);plainGlow(m);setMarble(m,1);if(cur==='b4_3'){m.scale.setScalar(1+.35*(hot-1)/2);}});
  S.hg.visible=cur==='b4_3';S.hg.scale.setScalar(1+(hot-1)*1.6);if(cur==='b4_2')stat('E < 10³ V/cm: cân bằng nhiệt với mạng','nhận bao nhiêu, xả bấy nhiêu',NA('b4_2',.55,.7,.95,1));
  if(cur==='b4_3')stat('E_phonon quang ≈ 63 meV (Si)','hạt nóng xả liên tục → vận tốc bị kẹp',NA('b4_3',.6,.75,.95,1));}
 if(S.F.visible){const p=K('b4_3',.1,.95);S.fl.update(x=>.1+.9*((x+6)/12*5%1)*Math.min(1,p*1.5)*.0+Math.max(0,((x+6)/1.2)%1)*.7);const xm=-6+((t*.8)%1)*12;const lv=((xm+6)/1.2)%1*.7;S.fm.position.set(xm,lv+.45,0);plainGlow(S.fm);setMarble(S.fm,1);S.fr.forEach((r,i)=>{const ph=((t*.8)%1)*10;const pp=((ph-i*3.3)%3.3+3.3)%3.3/3.3;r.position.set(xm,lv+.45,0);r.scale.setScalar(1+pp*3);r.material.opacity=(1-pp)*.7*(Math.floor((xm+6)/1.2)>=0?1:0);r.rotation.y=Math.PI/2;});S.F.visible=T>=cue('b4_3').start+cue('b4_3').dur*.35;}
 if(S.G.visible){const k=easeOut(K('b4_4',.1,.6));const E=[.5,1.2,2.5,5,10];S.gt.forEach((w,i)=>{const v=E[i]/(1+Math.pow(E[i]/2.2,2));const v1=E[i]/(1+E[i]/2.2);w.scale.y=Math.max(.05,Math.min(2.5,v1)*k*1.0);});
  stat('v_d = μ₀E / [1+(μ₀E/v_sat)ⁿ]^(1/n)','n = 2 cho electron · n = 1 cho lỗ trống',NA('b4_4',.55,.7,.95,1));}
 if(S.V.visible){const p=K('b4_5',.1,.9);S.va.update(x=>.2);S.vb.update(x=>1.2);const up=p>.5;const ph=(t*.5)%1;const x=-4+ph*8;S.vm.position.set(x,(up?1.4:.4)+.2,up?1.6:-1.6);plainGlow(S.vm);setMarble(S.vm,1);
  stat('GaAs: ΔE giữa hai thung lũng = 0,31 eV','nóng lên → nhảy sang thung lũng nặng → v giảm',NA('b4_5',.55,.7,.95,1));}
 if(S.C.visible){const k=easeInOut(K('b4_6',.1,.4));S.cm.forEach((m,i)=>{m.position.set(-5.3+((t*(.9)+rnd(i,1))%1)*2.6,.25+rnd(i,2)*.6,(rnd(i,3)-.5)*1.8);plainGlow(m);setMarble(m,1);});S.cm2.forEach((m,i)=>{m.position.set(-1+((t*.5+rnd(i,1))%1)*8,.25+rnd(i,2)*.6,(rnd(i,3)-.5)*1.8);plainGlow(m);setMarble(m,1);});S.cg.scale.setScalar(1+k*1.5);
  stat('I_D,sat ≈ W · C_ox · v_sat · (V_GS − V_th)','kênh ngắn bão hòa vận tốc → dòng gần tuyến tính theo V_GS',NA('b4_6',.5,.65,.95,1));}
}});

/* ===== b5: khuếch tán ===== */
ACTS.push({id:'b5',from:'b5_1',to:'b5_7',
cam:CK([['b5_1',[0,4,11],[0,1.2,0],[0,4,11],[0,1.2,0]],['b5_2',[0,3.5,10],[0,1.3,0],[0,3.5,9.5],[0,1.3,0]],['b5_3',[0,3.5,10],[0,1.3,0],[0,3.5,10],[0,1.3,0]],['b5_4',[0,4.2,11],[0,1.2,0],[0,4.2,11],[0,1.2,0]],['b5_5',[0,4.2,11.5],[0,1.2,0],[0,4.2,11.5],[0,1.2,0]],['b5_6',[0,4.5,12],[0,1.2,0],[0,4.5,12],[0,1.2,0]],['b5_7',[0,4.5,13],[0,1.8,0],[0,4.5,13],[0,1.8,0]]]),
build(g){const S={};
 S.A=SUB(g);Slab(S.A,10,2.4,2.8,1.2);S.ai=M(S.A,28,COL.e,.1,2.6);S.al=LB(S.A,'khuếch tán: đông → vắng','#e2e8f0',.55,0,3.4);
 S.B=SUB(g);Slab(S.B,10,2.4,2.8,1.2);S.bp1=glass(.05,2.4,2.8,0xfde047,.3);S.bp1.position.set(-1.5,1.2,0);S.bp2=glass(.05,2.4,2.8,0xfde047,.3);S.bp2.position.set(1.5,1.2,0);S.B.add(S.bp1,S.bp2);S.bl=M(S.B,22,COL.e,.1,2.6);S.bf1=HArrow(S.B,0x38bdf8,-1.5,3.1);S.bf2=HArrow(S.B,0xfb7185,1.5,2.8);LB(S.B,'−ℓ','#fde68a',.55,-1.5,3.6);LB(S.B,'+ℓ','#fde68a',.55,1.5,3.6);
 S.C=SUB(g);S.cr=Land({x0:-5,x1:5,n:60,zw:2,yb:0,color:0x38bdf8,opacity:.5,edge:true});S.C.add(S.cr.group);S.cf=[];for(let i=0;i<5;i++){const a=HArrow(S.C,0xfde047,-4+i*2,2.6);S.C.add(a);S.cf.push(a);}LB(S.C,'dốc nồng độ càng đứng → dòng càng mạnh','#e2e8f0',.55,0,4);
 S.D=SUB(g);Slab(S.D,10,2,2.4,1);S.dn=marble(COL.e,.2,3.4);S.dp=marble(HOLE,.2,3.4);S.D.add(S.dn,S.dp);S.dc=HArrow(S.D,0x38bdf8,0,2.4);S.dcu=HArrow(S.D,0xfbbf24,2,3.2);S.dcu.rotation.y=Math.PI;S.dh=HArrow(S.D,0xfb7185,0,2.4);S.dhu=HArrow(S.D,0xfbbf24,0,3.9);LB(S.D,'cả hai chạy từ đông → vắng · dòng J ngược dấu','#e2e8f0',.5,0,4.6);
 S.E=SUB(g);Slab(S.E,10,2,2.4,1);S.em=M(S.E,22,COL.e,.1,2.6);S.ea=HArrow(S.E,0x38bdf8,-2,2.5);S.eb=HArrow(S.E,0xfde047,0,3.2);S.ec=HArrow(S.E,0x4ade80,0,3.9);LB(S.E,'trôi','#fde68a',.5,-3.2,3.3);LB(S.E,'khuếch tán','#7dd3fc',.5,-3.2,2.6);LB(S.E,'tổng','#86efac',.5,-3.2,4);
 S.F=SUB(g);S.fr=Land({x0:-5,x1:5,n:60,zw:2,yb:0,color:0x38bdf8,opacity:.5,edge:true});S.F.add(S.fr.group);S.f1=HArrow(S.F,0xfb7185,-1,3.5);S.f1.rotation.y=Math.PI;S.f2=HArrow(S.F,0xfb7185,3,3.5);S.f2.rotation.y=Math.PI;
 S.G=SUB(g);S.gs=[];['Điốt thuận','BJT','MOSFET rò'].forEach((s,i)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(.55,20,14),new THREE.MeshStandardMaterial({color:0x7dd3fc,emissive:0x38bdf8,emissiveIntensity:.4}));o.position.set(-4+i*4,1.5,0);S.G.add(o);S.gs.push(o);LB(S.G,s,'#e2e8f0',.6,-4+i*4,2.8);});
 return S;},
update(S,u,t){const cur=curOf(['b5_1','b5_2','b5_3','b5_4','b5_5','b5_6','b5_7']);
 S.A.visible=cur==='b5_1';S.B.visible=cur==='b5_2';S.C.visible=cur==='b5_3';S.D.visible=cur==='b5_4';S.E.visible=cur==='b5_5';S.F.visible=cur==='b5_6';S.G.visible=cur==='b5_7';
 const prof=x=>Math.exp(-(x+5)/4)*1.4;
 if(S.A.visible){const sp=easeInOut(K('b5_1',.1,.9));S.ai.forEach((m,i)=>{const cx=-4.2+rnd(i,1)*1.2;const fx_=cx+sp*(1+rnd(i,4)*7.5);m.position.set(fx_+Math.sin(t*3+i)*.1,.3+rnd(i,2)*1.8,(rnd(i,3)-.5)*2.2);plainGlow(m);setMarble(m,1);});
  stat('F = −D · dn/dx','ném 1 giọt mực: tự loang, không ai đẩy',NA('b5_1',.6,.75,.95,1));}
 if(S.B.visible){S.bl.forEach((m,i)=>{const L=i<16;const x=(L?-1.5-rnd(i,1)*2.8:1.5+rnd(i,1)*1.6)+Math.sin(t*3+i)*.25;m.position.set(x,.3+rnd(i,2)*1.8,(rnd(i,3)-.5)*2.2);plainGlow(m);setMarble(m,1);});const k=easeOut(K('b5_2',.4,.7));S.bf1.setLen(Math.max(.05,2.4*k));S.bf2.setLen(Math.max(.05,.9*k));
  pin(0,V3(-1.5,2.4,0),'bên trái nhiều hạt → nhiều hạt sang phải','','',NA('b5_2',.45,.6,.93,1),-100,-80);}
 if(S.C.visible){S.cr.update(x=>prof(x));S.cf.forEach((a,i)=>{const x=-4+i*2;const sl=Math.exp(-(x+5)/4)*1.4/4;a.position.set(x,1.4*Math.exp(-(x+5)/4)+.7,0);a.setLen(Math.max(.05,sl*5*easeOut(K('b5_3',.1,.5))));});
  stat('F = −D dn/dx  ,  D = v_th · ℓ','D lớn khi chạy nhanh và đi xa mới va chạm',NA('b5_3',.55,.7,.95,1));}
 if(S.D.visible){S.dn.position.set(modw(-3+t*1.2,-4.5,4.5),.9,0);S.dp.position.set(modw(-3+t*1.2,-4.5,4.5),.9,.6);plainGlow(S.dn);plainGlow(S.dp);setMarble(S.dn,1);setMarble(S.dp,1);
  const a=easeInOut(K('b5_4',.2,.4)),b=easeInOut(K('b5_4',.4,.6)),c2=easeInOut(K('b5_4',.6,.8));S.dc.setLen(Math.max(.05,4*a));S.dc.position.set(-2,2.4,0);S.dcu.setLen(Math.max(.05,4*b));S.dcu.position.set(2,3.2,0);S.dh.setLen(Math.max(.05,4*b));S.dh.position.set(-2,2.4,.4);S.dhu.setLen(Math.max(.05,4*c2));S.dhu.position.set(-2,3.9,0);S.dc.visible=a>.02;S.dcu.visible=b>.02;S.dh.visible=b>.02;S.dhu.visible=c2>.02;
  stat('J_n = +qD_n dn/dx · J_p = −qD_p dp/dx','dấu ngược nhau: bẫy kinh điển',NA('b5_4',.7,.8,.95,1));}
 if(S.E.visible){S.em.forEach((m,i)=>{m.position.set(modw(-4.5+rnd(i,1)*9+t*.5,-4.5,4.5),.3+rnd(i,2)*1.4,(rnd(i,3)-.5)*2);plainGlow(m);setMarble(m,1);});const a=easeOut(K('b5_5',.15,.4)),b=easeOut(K('b5_5',.4,.65)),c2=easeOut(K('b5_5',.65,.85));S.ea.setLen(Math.max(.05,2*a));S.ea.position.set(-2.4,2.5,0);S.eb.setLen(Math.max(.05,3*b));S.eb.position.set(-2.4,3.2,0);S.ec.setLen(Math.max(.05,4.5*c2));S.ec.position.set(-2.4,3.9,0);
  stat('J_n = qμₙ n E + q Dₙ dn/dx','tính từng loại hạt riêng, giữ đúng dấu, rồi cộng',NA('b5_5',.6,.75,.95,1));}
 if(S.F.visible){S.fr.update(x=>prof(x));const k=easeOut(K('b5_6',.1,.4));S.f1.position.set(-1.2,2.6,0);S.f1.setLen(Math.max(.05,3.5*k));S.f2.position.set(2.4,1.2,0);S.f2.setLen(Math.max(.05,1.3*k));
  stat('J(0) = −3520 A/cm²   J(ℓ) = −1295 A/cm²','n = 10¹⁶ e^(−x/ℓ) · ℓ = 1 μm · càng xa càng yếu',NA('b5_6',.55,.7,.95,1));}
 if(S.G.visible){const k=easeOut(K('b5_7',.1,.5));S.gs.forEach((o,i)=>{o.scale.setScalar(.5+k*(.6+.3*Math.sin(t*2+i)));o.position.y=1.5+Math.sin(t*1.5+i)*.2;});}
}});
