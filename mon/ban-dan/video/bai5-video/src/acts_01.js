function Theater(g){const S=SUB(g);S.yc=2.3;S.yv=-1.7;const cb=glass(10.4,.14,3,0x38bdf8,.3);cb.position.set(0,S.yc,0);S.add(cb);const vb=glass(10.4,.14,3,0xfb7185,.3);vb.position.set(0,S.yv,0);S.add(vb);LB(S,'tầng thượng: dải dẫn','#7dd3fc',.55,-3.6,S.yc-.5,1.6);LB(S,'tầng trệt: dải hóa trị','#fda4af',.55,-3.6,S.yv+.6,1.6);
 S.seat=[];const R=8;let id=0;for(let k=0;k<R;k++){const n=4+Math.round(3.2*Math.sqrt(k));for(let j=0;j<n;j++){S.seat.push({k,x:(j-(n-1)/2)*.68,z:(rnd(id,4)-.5)*1.6,u:rnd(id,7),id});id++;}}
 S.sc=S.seat.map(s=>{const b=box(.42,.08,.42,0x475569);S.add(b);return b;});S.sv=S.seat.map(s=>{const b=box(.42,.08,.42,0x475569);S.add(b);return b;});
 S.e=M(S,S.seat.length,COL.e,.13,2.6);S.o=M(S,S.seat.length,COL.e,.13,2.2);S.h=M(S,S.seat.length,HOLE,.13,2.6);
 S.set=(lam,t,col)=>{col=col||0;S.seat.forEach((s,i)=>{const yk=S.yc+.28+s.k*.34,ykc=S.yc+.28;const y=lerp(yk,ykc,col),z=s.z+(s.k-3.5)*.3*col;const x=s.x;const sc=S.sc[i];sc.position.set(x,y-.06,z);sc.visible=col<.5;const p=Math.exp(-(s.k+.6)/lam);const on=s.u<p;const m=S.e[i];m.position.set(x,y+.06+Math.sin(t*3+i)*.025,z);plainGlow(m);setMarble(m,on?1:0);
  const yv=S.yv-.28-s.k*.34;const sv=S.sv[i];sv.position.set(x,yv-.06,s.z);const hole=s.u<p;const o=S.o[i],h=S.h[i];o.position.set(x,yv+.06,s.z);h.position.set(x,yv+.06+Math.sin(t*3+i)*.025,s.z);plainGlow(o);plainGlow(h);setMarble(o,hole?0:1);setMarble(h,hole?1:0);});};return S;}
const CX=[0,3.4,10.8],CL=[0,-.2,0];
/* ===== b0 ===== */
ACTS.push({id:'b0',from:'b0_1',to:'b0_3',
cam:CK([['b0_1',[0,4.5,13],[0,.6,0],[0,4.3,12],[0,.6,0]],['b0_2',[0,3,12],[0,.8,0],[0,3,12],[0,.8,0]],['b0_3',[0,3.5,12.5],[0,1.4,0],[0,3.8,13],[0,1.4,0]]]),
build(g){const S={};S.A=SUB(g);S.lat=Lat(S.A,16,8,.9,0x94a3b8,.14);S.fr=M(S.A,40,COL.e,.1,2.6);S.ph=M(S.A,40,HOLE,.1,2.6);S.O=SUB(g);S.os=Orbs(S.O,['Rạp hai tầng','Công thức n₀, p₀','Bán dẫn nội tại','Mức Fermi E_Fi','Donor · acceptor','Bohr mở rộng','Bài tập']);return S;},
update(S,u,t){const cur=curOf(['b0_1','b0_2','b0_3']);S.A.visible=cur!=='b0_3';S.O.visible=cur==='b0_3';
 if(S.A.visible){const n=cur==='b0_1'?Math.round(40*easeOut(K('b0_1',.5,.9))):40;const q=cur==='b0_2'?1:0;S.lat.forEach((s,i)=>{s.position.set(s.userData.b[0],.0,s.userData.b[2]);});
  S.fr.forEach((m,i)=>{m.visible=i<n;m.position.set((rnd(i,1)-.5)*13+Math.sin(t*2+i)*.2,.4+rnd(i,2)*2,(rnd(i,3)-.5)*6);plainGlow(m);setMarble(m,1);});S.ph.forEach((m,i)=>{m.visible=i<n;m.position.set((rnd(i+9,1)-.5)*13,.4+rnd(i+9,2)*2,(rnd(i+9,3)-.5)*6);plainGlow(m);setMarble(m,1);});
  if(cur==='b0_1')stat('bao nhiêu electron · bao nhiêu lỗ trống / cm³?','câu hỏi trung tâm của buổi 5',NA('b0_1',.45,.6,.95,1));
  if(cur==='b0_2')stat('số hạt = số ghế g(E) × xác suất f(E)','hai mảnh ghép từ buổi 4',NA('b0_2',.5,.65,.95,1));}
 if(S.O.visible){S.os.forEach((o,i)=>{const k=easeOut(K('b0_3',.15+i*.1,.27+i*.1));o.material.emissiveIntensity=k*1.3;o.scale.setScalar(1+k*.25);});}
}});
/* ===== b1: rạp hát ===== */
ACTS.push({id:'b1',from:'b1_1',to:'b1_5',
cam:CK([['b1_1',[0,2.5,16],[0,.2,0],[0,2.5,15],[0,.2,0]],['b1_2',[0,3.2,15],[0,.4,0],[0,3.2,15],[0,.4,0]],['b1_3',[0,2,15],[0,.2,0],[0,2,15],[0,.2,0]],['b1_4',[0,2.6,15.5],[0,.3,0],[0,2.6,15.5],[0,.3,0]],['b1_5',[0,5.2,9],[0,3.2,0],[0,5,8.5],[0,3.2,0]]]),
build(g){const S={};S.T=Theater(g);return S;},
update(S,u,t){const cur=curOf(['b1_1','b1_2','b1_3','b1_4','b1_5']);let lam=.03;if(cur==='b1_2')lam=lerp(.03,1.4,easeInOut(K('b1_2',.25,.85)));if(cur==='b1_3')lam=1.4;if(cur==='b1_4')lam=cur==='b1_4'?lerp(.03,1.4,easeInOut(K('b1_4',.45,.95))):.9;if(cur==='b1_5')lam=1.6;S.T.set(lam,t,0);
 if(cur==='b1_2')stat('n(E) = g_c(E) · f_F(E)','số ghế mỗi hàng × tỉ lệ có người ngồi',NA('b1_2',.6,.75,.95,1));
 if(cur==='b1_3')stat('p(E) = g_v(E) · [1 − f_F(E)]','ghế trống ở tầng trệt = lỗ trống',NA('b1_3',.5,.65,.95,1));
 if(cur==='b1_4')stat('0 K: cách điện · T > 0: hạt dẫn sinh theo cặp','n₀ = p₀ trong bán dẫn tinh khiết',NA('b1_4',.55,.7,.95,1));
 if(cur==='b1_5')pin(0,V3(0,S.T.yc+.5,1.2),'cái gò nhỏ sát đáy dải dẫn','diện tích gò = n₀','amber',NA('b1_5',.5,.62,.95,1),60,-80);
}});
/* ===== b2: Boltzmann, N_c ===== */
ACTS.push({id:'b2',from:'b2_1',to:'b2_6',
cam:CK([['b2_1',CX,CL,CX,CL],['b2_2',CX,CL,CX,CL],['b2_3',CX,CL,CX,CL],['b2_4',CX,CL,CX,CL],['b2_5',[0,5.2,9],[0,3.2,0],[0,5,8.5],[0,3.2,0]],['b2_6',CX,CL,CX,CL]]),
build(g){const S={};S.G=SUB(g);S.B=BandStage(S.G);S.T=Theater(g);return S;},
update(S,u,t){const cur=curOf(['b2_1','b2_2','b2_3','b2_4','b2_5','b2_6']);const th=cur==='b2_5';S.G.visible=!th;S.T.visible=th;
 if(th){const k=easeInOut(K('b2_5',.3,.8));S.T.set(1.6,t,k);if(K('b2_5',.55,1)>0)pin(0,V3(0,S.T.yc+.5,1.2),'N_c: hàng ghế đại diện đặt tại E_c','','amber',NA('b2_5',.6,.72,.95,1),60,-80);stat('N_c = 2 (2π m* kT / h²)^(3/2)','toàn bộ ghế của dải dẫn gom về một hàng',NA('b2_5',.78,.86,.97,1));}
 else{const B=S.B;let f=.55;if(cur==='b2_4')f=lerp(.28,.8,easeInOut(K('b2_4',.15,.8)));if(cur==='b2_6')f=1-.25/1.12;B.showEfi=false;B.set(f,t);B.efi.visible=B.el.visible=false;
  if(cur==='b2_1')stat('E_F cách mép dải ≥ 3kT → bỏ số 1: f ≈ e^(−(E−E_F)/kT)','xấp xỉ Boltzmann',NA('b2_1',.55,.7,.95,1));
  if(cur==='b2_2')stat('tại 3kT: đúng 0,0474 · xấp xỉ 0,0498 → lệch ~5%','E_F chạm dải thì xấp xỉ sai (suy biến)',NA('b2_2',.35,.5,.95,1));
  if(cur==='b2_3')stat('n₀ = N_c e^(−(E_c−E_F)/kT)','∫η^½ e^(−η) dη = √π/2',NA('b2_3',.5,.65,.95,1));
  if(cur==='b2_4')stat('p₀ = N_v e^(−(E_F−E_v)/kT)','n₀ và p₀ biến thiên ngược chiều',NA('b2_4',.25,.4,.95,1));
  if(cur==='b2_6'){pin(0,V3(0,B.yc,1.2),'E_c − E_F = 0,25 eV = 9,65 kT','e^(−9,65) ≈ 6,4×10⁻⁵','',NA('b2_6',.25,.4,.95,1),-60,-70);stat('n₀ ≈ 1,8×10¹⁵ cm⁻³  (≪ N_c = 2,8×10¹⁹)','Si · 300 K',NA('b2_6',.6,.75,.95,1));}}
}});
/* ===== b3: N_c, N_v, nhiệt độ ===== */
function Tw(g,names,cols,xs){const S=SUB(g);S.t=[];names.forEach((n,i)=>{const a=tower(1,cols[0],.9),b=tower(1,cols[1],.9);a.position.set(xs[i]-.55,-.9,0);b.position.set(xs[i]+.55,-.9,0);S.add(a,b);S.t.push([a,b]);LB(S,n,'#e2e8f0',.65,xs[i],-1.45,0);});return S;}
ACTS.push({id:'b3',from:'b3_1',to:'b3_3',
cam:CK([['b3_1',[0,3,13],[0,1,0],[0,3,13],[0,1,0]],['b3_2',[0,3,13],[0,1,0],[0,3,13],[0,1,0]],['b3_3',[0,3,13],[0,1,0],[0,3,13],[0,1,0]]]),
build(g){const S={};S.W=Tw(g,['Si','GaAs','Ge'],[0x38bdf8,0xfb7185],[-4.5,0,4.5]);LB(S.W,'N_c (xanh) · N_v (hồng)','#e2e8f0',.55,0,4.6,0);S.dl=Dial(S.W,5.8,3.4,0);return S;},
update(S,u,t){const cur=curOf(['b3_1','b3_2','b3_3']);const nc=[2.8,.047,1.04],nv=[1.04,.7,.6];let k=easeOut(K('b3_1',.2,.7));let sc=1,hand=1;if(cur==='b3_2'){k=1;sc=Math.pow(1+K('b3_2',.3,.8)*.5,1.5);hand=1-K('b3_2',.3,.8)*1.2;}if(cur==='b3_3'){k=1;sc=Math.pow(400/300,1.5);hand=-.2;}
 S.W.t.forEach((w,i)=>{w[0].scale.y=Math.max(.05,nc[i]/2.8*2.4*k*sc);w[1].scale.y=Math.max(.05,nv[i]/2.8*2.4*k*sc);});S.dl.visible=cur!=='b3_1';S.dl.hand.rotation.z=hand;
 if(cur==='b3_1')stat('N_c(Si) = 2,8×10¹⁹ · N_c(GaAs) = 4,7×10¹⁷','electron nhẹ → dải dẫn ít ghế',NA('b3_1',.6,.75,.95,1));
 if(cur==='b3_2')stat('N ∝ T^(3/2) · kT ∝ T · SI → cm⁻³: chia 10⁶','quên đổi một trong hai là sai ngay',NA('b3_2',.5,.65,.95,1));
 if(cur==='b3_3')stat('400 K: N_v = 1,6×10¹⁹ · kT = 0,03453 eV → p₀ ≈ 6,4×10¹⁵','0,27 eV = 7,8 kT > 3kT: Boltzmann dùng được',NA('b3_3',.55,.7,.95,1));
}});
