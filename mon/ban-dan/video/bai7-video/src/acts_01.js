/* ===== b0: mở đầu ===== */
ACTS.push({id:'b0',from:'b0_1',to:'b0_4',
cam:CK([['b0_1',[0,3.4,12],[0,1.2,0],[0,3.4,11.2],[0,1.2,0]],['b0_2',[0,3.4,11.5],[0,1.5,0],[0,3.4,11.5],[0,1.5,0]],['b0_3',[0,3.4,11.5],[0,1.5,0],[0,3.4,11.5],[0,1.5,0]],['b0_4',[0,3.6,12.5],[0,1.8,0],[0,3.8,13],[0,1.8,0]]]),
build(g){const S={};Slab(g,9.8,2.4,2.6,1.2);S.e=M(g,16,COL.e,.1,2.6);S.h=M(g,16,HOLE,.1,2.6);S.E=HArrow(g,0xfde047,-2.5,3.7);S.E.setLen(5);S.El=LB(g,'điện trường E','#fde68a',.5,0,4.3);return S;},
update(S,u,t){const c=id=>cue(id);const dr=Math.max(0,t-c('b0_2').start-.4);const rampC=easeInOut(K('b0_2',.1,.4));const dif=T>=c('b0_3').start;const kd=easeInOut(K('b0_3',.05,.9));const keepDrift=T>=c('b0_2').start&&!dif;
  S.E.visible=S.El.visible=T>=c('b0_2').start&&!dif;
  const place=(m,i,seed,dir)=>{let bx=(rnd(seed,1)-.5)*9.2,by=.45+rnd(seed,2)*1.5,bz=(rnd(seed,3)-.5)*1.7;let x=bx;if(keepDrift)x=modw(bx+dir*dr*1.1*rampC,-4.6,4.6);
    if(dif){const cx=-3.8+rnd(seed,4)*.7;x=lerp(cx,bx,kd);}
    m.position.set(x+Math.sin(t*3+i)*.12,by+Math.sin(t*3.7+i*1.3)*.12,bz);plainGlow(m);setMarble(m,1);};
  S.e.forEach((m,i)=>place(m,i,i,-1));S.h.forEach((m,i)=>place(m,i,i+40,1));
  pin(0,V3(-1,2.4,0),'Trôi: điện trường kéo hạt','','amber',NA('b0_2',.35,.5,.93,1),-20,-90);
  pin(0,V3(-3.6,1.2,1),'Khuếch tán: đông → vắng','không cần ai đẩy','',NA('b0_3',.25,.4,.93,1),40,-90);
  pin(0,V3(-3.5,1.4,1),'Einstein: nối D với μ','','amber',NA('b0_4',.2,.35,.93,1),-20,-90);pin(1,V3(0,2.4,1),'Pha tạp không đều → E nội tại','','green',NA('b0_4',.4,.55,.93,1),0,-100);pin(2,V3(3.5,1.4,1),'Hall: loại N hay P?','','rose',NA('b0_4',.6,.75,.93,1),20,-90);
}});

/* ===== b1: trôi ===== */
ACTS.push({id:'b1',from:'b1_1',to:'b1_8',
cam:CK([['b1_1',[0,3.4,11.5],[0,1.3,0],[0,3.2,10.8],[0,1.3,0]],['b1_2',[0,3.6,12],[0,1.4,0],[0,3.4,11.5],[0,1.4,0]],['b1_3',[0,3.6,11.5],[0,1.7,0],[0,3.6,11.5],[0,1.7,0]],['b1_4',[0,3.6,13.5],[0,1.5,0],[0,3.6,13.5],[0,1.5,0]],['b1_5',[0,4.4,13],[0,1.1,0],[0,4.4,13],[0,1.1,0]],['b1_6',[-1.5,3.4,11],[-1.5,1.4,0],[-1,3.4,11],[-1,1.4,0]],['b1_7',[0,3.6,11],[0,1.8,0],[0,3.6,11],[0,1.8,0]],['b1_8',[0,4,13.5],[0,2,0],[0,4,13.5],[0,2,0]]]),
build(g){const S={};
  S.A=SUB(g);Slab(S.A,9.8,2.4,2.6,1.2);S.ae=M(S.A,12,COL.e,.1,2.6);S.ah=M(S.A,12,HOLE,.1,2.6);S.cm=new THREE.Mesh(new THREE.SphereGeometry(.17,16,12),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:.5}));S.cm.position.set(0,1.2,1.1);S.A.add(S.cm);S.cml=LB(S.A,'trung bình','#ffffff',.45,0,.3,1.1);
  S.w1=box(11,.05,.3,0x64748b,{metalness:.3});S.w1.position.set(0,.02,1.5);S.w2=box(11,.05,.3,0x64748b,{metalness:.3});S.w2.position.set(0,.02,-1.5);S.A.add(S.w1,S.w2);S.goal=GL(0xfde047,3,5.4,1.2,0,S.A);S.gl=LB(S.A,'tiền miễn phí!','#fde68a',.55,5,2.6);
  S.fe=HArrow(S.A,0x38bdf8,0,3.3);S.fp=HArrow(S.A,0xfb7185,0,3.3);S.fl1=LB(S.A,'−qE · electron','#7dd3fc',.5,-2.2,3.9);S.fl2=LB(S.A,'+qE · lỗ trống','#fda4af',.5,2.2,3.9);S.fE=HArrow(S.A,0xfde047,-2.4,4.7);S.fE.setLen(4.8);
  S.W=SUB(g);S.tl=Trail(S.W,0xfde047,160);S.tr=Trail(S.W,0x4ade80,160);S.l1=LB(S.W,'E = 0: đi lung tung','#e2e8f0',.55,-4,3.8);S.l2=LB(S.W,'E > 0: nghiêng nhẹ','#86efac',.55,4,3.8);S.pl=box(7,.05,5,0x1e293b,{metalness:.2});S.pl.position.set(-4,-.05,0);S.pr=box(7,.05,5,0x1e293b,{metalness:.2});S.pr.position.set(4,-.05,0);S.W.add(S.pl,S.pr);S.m1=marble(COL.e,.15,3);S.m2=marble(COL.e,.15,3);S.W.add(S.m1,S.m2);
  S.R=SUB(g);S.rc=marble(COL.e,.17,3.4);S.rp=marble(HOLE,.17,3.4);S.R.add(S.rc,S.rp);S.ob=[];for(let i=0;i<14;i++){const o=box(.35,.35,.35,0x64748b,{metalness:.3});o.position.set(-4.5+(i%7)*1.55+(rnd(i,2)-.5)*.5,.25,i<7?.9:-.9);S.R.add(o);}const l1=box(12.5,.04,.8,0x1e293b);l1.position.set(0,0,.9);const l2=box(12.5,.04,.8,0x1e293b);l2.position.set(0,0,-.9);S.R.add(l1,l2);LB(S.R,'electron · μ = 1350','#7dd3fc',.5,-4.6,1.4,.9);LB(S.R,'lỗ trống · μ = 480','#fda4af',.5,-4.6,1.4,-.9);S.rE=HArrow(S.R,0xfde047,-3,2.9);S.rE.setLen(6);LB(S.R,'cùng một điện trường E','#fde68a',.5,0,3.5);
  S.H=SUB(g);S.hp=glass(.06,2.4,2.4,0xfde047,.25);S.hp.position.set(0,1.2,0);S.H.add(S.hp);S.hb=glass(3,1.8,1.8,0xfbbf24,.18);S.H.add(S.hb);S.hm=M(S.H,10,HOLE,.1,2.6);S.hl1=LB(S.H,'mặt cắt','#fde68a',.5,0,3,0);S.hl2=LB(S.H,'hộp dài v_d · 1 giây','#fbbf24',.5,-2,3.1,0);
  S.S=SUB(g);Slab(S.S,9.8,1.8,2.2,.9);S.sc=marble(COL.e,.18,3.4);S.sp=marble(HOLE,.18,3.4);S.S.add(S.sc,S.sp);S.ca=HArrow(S.S,0xfbbf24,0,3.1);S.pa=HArrow(S.S,0xfbbf24,0,2.4);S.ta=HArrow(S.S,0x4ade80,0,3.9);LB(S.S,'e⁻ chạy ngược E','#7dd3fc',.5,-3,.1,1.2);LB(S.S,'lỗ trống chạy cùng E','#fda4af',.5,3,.1,1.2);
  S.T=SUB(g);S.tw=[];const mats=[['Si',-5.2,1350,480],['GaAs',-.3,8500,400],['Ge',4.6,3900,1900]];mats.forEach(m=>{const a=tower(1,COL.e,.9),b=tower(1,HOLE,.9);a.position.set(m[1],-1.5,0);b.position.set(m[1]+1.3,-1.5,0);S.T.add(a,b);S.tw.push([a,b,m[2],m[3]]);LB(S.T,m[0],'#e2e8f0',.7,m[1]+.65,-2.1);S.tw[S.tw.length-1].push(LB(S.T,String(m[2]),'#7dd3fc',.5,m[1],0),LB(S.T,String(m[3]),'#fda4af',.5,m[1]+1.3,0));});
  return S;},
update(S,u,t){const c=id=>cue(id);const id=['b1_1','b1_2','b1_3','b1_4','b1_5','b1_6','b1_7','b1_8'];const cur=id.filter(k=>T>=c(k).start-.05).pop()||'b1_1';
  S.A.visible=cur==='b1_1'||cur==='b1_2'||cur==='b1_3';S.W.visible=cur==='b1_4';S.R.visible=cur==='b1_5';S.H.visible=cur==='b1_6';S.S.visible=cur==='b1_7';S.T.visible=cur==='b1_8';
  if(S.A.visible){const k2=T>=c('b1_2').start;const dr=Math.max(0,t-c('b1_2').start-.3)*easeInOut(K('b1_2',.1,.4));const k3=T>=c('b1_3').start;const split=k3?easeInOut(K('b1_3',.05,.4)):0;
    const place=(m,i,seed,dir)=>{const bx=(rnd(seed,1)-.5)*9.2,by=.45+rnd(seed,2)*1.5,bz=(rnd(seed,3)-.5)*1.6;let sp=0;if(cur==='b1_2')sp=1;else if(cur==='b1_3')sp=dir;let x=bx;if(cur==='b1_2')x=modw(bx+1.2*(t-c('b1_2').start)*easeInOut(K('b1_2',.1,.4)),-4.6,4.6);else if(cur==='b1_3')x=modw(bx+dir*1.2*(t-c('b1_3').start+1.5)*.8*split+1.2*(c('b1_3').start-c('b1_2').start)*.4,-4.6,4.6);
      m.position.set(x+Math.sin(t*3+i)*.14,by+Math.sin(t*3.7+i*1.3)*.14,bz);plainGlow(m);setMarble(m,1);};
    S.ae.forEach((m,i)=>place(m,i,i,-1));S.ah.forEach((m,i)=>place(m,i,i+40,1));
    let cx=0;if(cur==='b1_2')cx=clamp2((t-c('b1_2').start)*easeInOut(K('b1_2',.1,.4))*.9,0,4.6);S.cm.position.x=cx+Math.sin(t*5)*.03;S.cm.visible=S.cml.visible=cur!=='b1_3';S.cml.position.x=S.cm.position.x;
    S.w1.visible=S.w2.visible=S.goal.visible=S.gl.visible=cur==='b1_2';S.fe.visible=S.fp.visible=S.fl1.visible=S.fl2.visible=S.fE.visible=cur==='b1_3';
    S.fe.rotation.y=Math.PI;S.fe.position.set(-.2,3.2,0);S.fe.setLen(2.2*Math.max(.05,split));S.fp.position.set(.2,3.2,0);S.fp.setLen(2.2*Math.max(.05,split));
    pin(0,V3(-1,2,1),'dịch chuyển ròng = 0','đi hướng nào cũng như nhau','',NA('b1_1',.45,.6,.93,1),-100,-80);stat('v_nhiệt ≈ 10⁷ cm/s','trung bình theo hướng = 0 → chưa có dòng',NA('b1_1',.2,.35,.9,1));
    if(cur==='b1_2')stat('E > 0 → có hướng ưu tiên','vẫn va chạm nhưng cả đám dồn về một phía',NA('b1_2',.55,.7,.95,1));}
  if(cur==='b1_4'){const k=Math.floor(150*K('b1_4',.08,.92));const a=walk(11,k,0,.18,-4,1.6,0),b=walk(11,k,.012,.18,4,1.6,0);S.tl.set(a);S.tr.set(b);const ea=a[a.length-1],eb=b[b.length-1];S.m1.position.set(ea[0],ea[1],0);S.m2.position.set(eb[0],eb[1],0);plainGlow(S.m1);plainGlow(S.m2);setMarble(S.m1,1);setMarble(S.m2,1);
    stat('v_trôi ≈ 1,35×10⁴ cm/s  ≈  v_nhiệt / 1000','Si · E = 10 V/cm · bước đi chỉ nghiêng nhẹ',NA('b1_4',.5,.65,.95,1));}
  if(cur==='b1_5'){const p=K('b1_5',.1,.85);const xc=-6+12*cl(p*1.8),xp=-6+12*cl(p*1.8*.356);S.rc.position.set(xc,.5+Math.abs(Math.sin(t*12))*.1,.9);S.rp.position.set(xp,.5+Math.abs(Math.sin(t*9))*.1,-.9);plainGlow(S.rc);plainGlow(S.rp);setMarble(S.rc,1);setMarble(S.rp,1);
    stat('v_d = μ · E','μ = khả năng lách đám đông · e⁻ nhanh hơn lỗ trống',NA('b1_5',.45,.6,.95,1));}
  if(cur==='b1_6'){const L=lerp(.4,3.2,easeInOut(K('b1_6',.1,.5)));S.hb.scale.x=L/3;S.hb.position.set(-L/2,1.0,0);S.hm.forEach((m,i)=>{const x=-L+((t*.45+i/10)%1)*(L+1.6);m.position.set(x,.4+rnd(i,2)*1.1,(rnd(i,3)-.5)*1.4);plainGlow(m);setMarble(m,1);});S.hl2.position.x=-L/2;
    if(T>=c('b1_6').start+c('b1_6').dur*.5)stat('J = ρ · v_d','A/cm² = C/cm³ × cm/s',K('b1_6',.5,.65));}
  if(cur==='b1_7'){const a=easeInOut(K('b1_7',.05,.3)),b=easeInOut(K('b1_7',.3,.55)),s=easeInOut(K('b1_7',.55,.8));S.sc.position.set(modw(3-t*1.4,-4.5,4.5),.9,0);S.sp.position.set(modw(-3+t*1.4,-4.5,4.5),.9,.3);plainGlow(S.sc);plainGlow(S.sp);setMarble(S.sc,1);setMarble(S.sp,1);
    S.ca.visible=a>.02;S.ca.position.set(S.sc.position.x-.6,1.6,0);S.ca.setLen(1.2*Math.max(.05,a));S.pa.visible=b>.02;S.pa.position.set(S.sp.position.x-.6,1.6,.3);S.pa.setLen(1.2*Math.max(.05,b));S.ta.visible=s>.02;S.ta.position.set(-2,3.1,0);S.ta.setLen(4*Math.max(.05,s));
    pin(0,V3(-1,1.7,0),'dòng của e⁻: cùng chiều E','(−) × (−) = (+)','',NA('b1_7',.1,.25,.55,.65),-60,-60);pin(1,V3(2,1.7,0),'dòng của lỗ trống: cùng chiều E','','rose',NA('b1_7',.35,.5,.7,.8),60,-60);
    stat('J = q (n μₙ + p μₚ) E','hai dòng cộng nhau, không triệt tiêu',NA('b1_7',.6,.72,.95,1));}
  if(cur==='b1_8'){const k=easeOut(K('b1_8',.05,.4));S.tw.forEach(w=>{w[0].scale.y=Math.max(.05,w[2]/2000*k);w[1].scale.y=Math.max(.05,w[3]/2000*k);const hn=-1.5+w[2]/2000*k+.5,hp=-1.5+w[3]/2000*k+.5;w[4].position.y=hn;w[5].position.y=hp;w[4].visible=w[5].visible=k>.5;});
    pin(0,V3(-.3,2.75,0),'e⁻ trong GaAs: 8500','gấp 20 lần lỗ trống (400)','',NA('b1_8',.3,.45,.93,1),-120,-30);
    stat('J ≈ q · μₙ · N_d · E ≈ 136 A/cm²','GaAs · N_d = 10¹⁶ · E = 10 V/cm',NA('b1_8',.55,.7,.95,1));}
}});
