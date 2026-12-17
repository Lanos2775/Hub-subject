/* ===== b9: ba loại thống kê ===== */
function Cells(g,x0,col,label,lc){const S=SUB(g);S.position.x=x0;S.c=[];for(let i=0;i<4;i++){const c=Sol(.95,1,.95,col,.2,.5);c.position.set((i-1.5)*1.05,-1.0,0);Edg(c,0xffffff,.8);S.add(c);S.c.push(c);}LB(S,label,lc,.6,0,.5,0);return S;}
ACTS.push({id:'b9',from:'b9_1',to:'b9_2',
cam:CK([['b9_1',[-7,2.5,11],[-3,-.5,0],[0,2.8,12],[0,-.5,0],42],['b9_2',[4,2.2,10],[5,-.5,0],[6,2.4,9],[5.5,-.5,0],40]]),
build(g){const S={};S.a=Cells(g,-6.5,0x00a7c4,'cổ điển (Maxwell–Boltzmann)','#7df9ff');S.b=Cells(g,0,0xffa000,'photon (Bose–Einstein)','#ffd27a');S.c=Cells(g,6.5,0xe21bd0,'electron (Fermi–Dirac)','#f0abfc');
 const pal=[0xff1744,0x2979ff,0x00e676,0xffffff,0xff9100,0xd500f9];S.ma=pal.map(c=>{const m=marble(c,.2,2.2);S.a.add(m);return m;});S.mb=M(S.b,9,PQ.ph,.17,2.8);S.mc=M(S.c,3,PQ.el,.2,2.8);S.mi=marble(0x00e5ff,.2,3);S.c.add(S.mi);S.x=LB(S.c,'✗','#ff1744',1.2,-1.6,.4,.6);S.cnt=[3,0,2,1].flatMap((n,ci)=>Array(n).fill(ci));S.cb=[6,0,3,0].flatMap((n,ci)=>Array(n).fill(ci));return S;},
update(S,u,t){const cell=ci=>(ci-1.5)*1.05;
 S.ma.forEach((m,i)=>{const ci=S.cnt[i];const idx=S.cnt.slice(0,i).filter(x=>x===ci).length;m.position.set(cell(ci)+(idx-1)*.18+Math.sin(t*2+i)*.04,-1.2+idx*.04+Math.abs(Math.sin(t*3+i))*.05,Math.sin(t+i)*.2);plainGlow(m);setMarble(m,1);});
 S.mb.forEach((m,i)=>{const ci=S.cb[i];const idx=S.cb.slice(0,i).filter(x=>x===ci).length;m.position.set(cell(ci)+((idx%3)-1)*.2,-1.35+Math.floor(idx/3)*.3+Math.abs(Math.sin(t*3+i))*.03,((idx%2)-.5)*.3);plainGlow(m);setMarble(m,1);});
 [0,1,3].forEach((ci,i)=>{const m=S.mc[i];m.position.set(cell(ci),-1.25+Math.abs(Math.sin(t*3+i))*.03,0);plainGlow(m);setMarble(m,1);});
 const k=(t*.4)%1,ph=easeInOut(cl(k*1.6)),back=cl((k-.6)*2.5);const hit=cell(0);const xs=hit-3+3*Math.min(1,ph)-(back>0?3*easeInOut(back):0)*1.0;
 S.mi.position.set(xs+ (0),-.6+.3*(1-Math.min(1,ph)),0);S.mi.position.x=lerp(hit-3.5,hit-.85,ph)-(hit-.85-(hit-3.5))*easeInOut(back)*.0;if(back>0)S.mi.position.x=lerp(hit-.85,hit-3.5,easeInOut(back));plainGlow(S.mi);setMarble(S.mi,1);
 S.x.visible=k>.5&&k<.75;
 if(curOf(['b9_1','b9_2'])==='b9_1')stat('hạt cổ điển: ghế nào cũng chứa tùy ý','photon: chen chúc cùng một trạng thái',NA('b9_1',.55,.65,.97,1));else stat('Pauli: mỗi ghế tối đa 1 electron','ghế có người rồi thì đẩy ra',NA('b9_2',.55,.65,.97,1));}});
/* ===== b10: Fermi–Dirac ===== */
ACTS.push({id:'b10',from:'b10_1',to:'b10_6',
cam:CK([['b10_1',[-7,1.6,12],[0,1.2,0],[0,2.2,12],[0,1.2,0],42],['b10_2',[0,1.4,11],[0,1.2,0],[3,1.6,11],[0,1.2,0],40],['b10_3',[3,1.6,11],[0,1.2,0],[-3,2,11],[0,1.2,0],40],['b10_4',[-1,1.6,11],[0,1.3,0],[1,1.6,11],[0,1.3,0],38],['b10_5',[0,1.6,10],[0,1.1,0],[0,1.8,10],[0,1.1,0],40],['b10_6',[2,2.4,9],[0,2.1,0],[1,2.6,8.5],[0,2.1,0],38]]),
build(g){const S={};S.C=Column(g,0);return S;},
update(S,u,t){const cur=curOf(['b10_1','b10_2','b10_3','b10_4','b10_5','b10_6']);const jF=12;let kT=1.4,o={};
 if(cur==='b10_1'){stat('f_F(E) = 1/(1 + e^((E−E_F)/kT))','xác suất ghế năng lượng E có electron',NA('b10_1',.5,.6,.97,1));}
 if(cur==='b10_2'){kT=0;stat('T = 0 K: bậc thang','dưới E_F: đầy · trên E_F: trống',NA('b10_2',.4,.5,.97,1));}
 if(cur==='b10_3'){const k=K('b10_3',.05,.9);kT=Math.max(.0001,3.0*k);stat(k<.3?'nóng lên một chút':k<.7?'bậc thang mềm dần':'vùng mờ rộng vài kT','electron sát mực nước nhảy lên, để lại ghế trống',NA('b10_3',.5,.6,.97,1));}
 if(cur==='b10_4'){o.hl=jF;stat('E = E_F  →  f = ½','ở mọi nhiệt độ',NA('b10_4',.4,.5,.97,1));}
 if(cur==='b10_5'){kT=1.8;o.holes=true;o.hl=null;pin(0,V3(2.4,S.C.yL(jF+3)+.1,.3),'+ΔE: electron','ghế trên mực nước có người','',NA('b10_5',.3,.45,.97,1),40,-70);pin(1,V3(2.4,S.C.yL(jF-3)+.1,.3),'−ΔE: ghế trống','đúng bằng số electron ở trên','amber',NA('b10_5',.5,.65,.97,1),40,50);stat('đối xứng gương quanh E_F','',NA('b10_5',.4,.5,.97,1)*0);}
 if(cur==='b10_6'){kT=4/3;o.hl=jF+4;pin(0,V3(2.4,S.C.yL(jF+4)+.1,.3),'E = E_F + 3kT','f = 0,0474 = 4,74 %','violet',NA('b10_6',.4,.55,.97,1),40,-60);}
 S.C.set(kT,jF,t,o);}});
/* ===== b11: Boltzmann + N(E) ===== */
ACTS.push({id:'b11',from:'b11_1',to:'b11_3',
cam:CK([['b11_1',[-4,2.6,13],[0,1.2,0],[4,2.8,13],[0,1.2,0],45],['b11_2',[0,2,13],[0,1.6,0],[0,2.8,13],[0,1.8,0],45],['b11_3',[-3,3,12],[0,1.8,-1],[3,4,12],[0,1.8,-1],44]]),
build(g){const S={};S.A=SUB(g);S.L=Column(S.A,-4);S.R=Column(S.A,4);S.L.wl.visible=S.R.wl.visible=true;LB(S.A,'Fermi–Dirac (đúng)','#fff',.55,-4,5.1,0);LB(S.A,'Boltzmann (bỏ số 1)','#fff',.55,4,5.1,0);
 S.gd=glass(4.1,2.6,1.2,0x00e676,.2);S.A.add(S.gd);S.gd.position.set(4,0,0);S.bd=glass(4.1,2.6,1.2,0xff1744,.2);S.A.add(S.bd);S.bd.position.x=4;S.gl=LB(S.A,'x ≥ 3: tốt','#7dffb0',.5,6.8,0,0);S.bl=LB(S.A,'x < 3: sai','#ff8a9a',.5,6.8,0,0);
 S.B=SUB(g);S.ac=Amph(S.B,PQ.con,1,1.0,10,16);S.av=Amph(S.B,PQ.val,-1,.4,10,16);LB(S.B,'N(E) = g_c · f_F','#7dffb0',.6,-5,3.2,0);LB(S.B,'g_v · (1 − f_F)','#ff9ccb',.6,-5,-1.8,0);return S;},
update(S,u,t){const cur=curOf(['b11_1','b11_2','b11_3']);S.A.visible=cur!=='b11_3';S.B.visible=cur==='b11_3';
 if(S.A.visible){const jF=12,kT=1.4;S.L.set(kT,jF,t,{});S.R.set(kT,jF,t,{fn:x=>Math.min(1,Math.exp(-x/kT))});
  const j3=jF+3*kT,yb=S.R.yL(j3),yt=S.R.yL(25)+.2,yo=S.R.yL(0)-.1;const hi=cur==='b11_2'?cl(K('b11_2',.15,.35)):0;
  S.gd.visible=S.bd.visible=S.gl.visible=S.bl.visible=hi>.02;S.bd.position.x=4;S.gd.material.opacity=.2*hi;S.bd.material.opacity=.2*hi;S.gd.scale.y=(yt-yb)/2.6;S.gd.position.y=(yt+yb)/2;S.bd.scale.y=(yb-yo)/2.6;S.bd.position.y=(yb+yo)/2;S.gl.position.y=(yt+yb)/2;S.bl.position.y=(yb+yo)/2;
  if(cur==='b11_1')stat('f_F ≈ e^(−(E−E_F)/kT)','từ 3kT trở lên, bỏ số 1 gần như không đổi',NA('b11_1',.5,.6,.97,1));
  if(cur==='b11_2'){stat('sai số = e^(−x)','x = (E−E_F)/kT · 5 % tại x ≈ 3',NA('b11_2',.45,.55,.97,1));pin(0,V3(4,yb,.8),'x = 3 → sai ≈ 5 %','','amber',NA('b11_2',.55,.7,.97,1),80,-70);}return;}
 S.ac.setMar(j=>Math.exp(-(j-.5)/1.5),PQ.el,t);S.av.setMar(j=>Math.exp(-(j-.5)/1.5),PQ.ho,t);
 stat('N(E) = g_c(E) · f_F(E)','ghế ít ở đáy, xác suất giảm khi lên → chỉ đông sát mép dải',NA('b11_3',.5,.6,.97,1));}});
/* ===== b12: tổng kết ===== */
ACTS.push({id:'b12',from:'b12_1',to:'b12_2',
cam:CK([['b12_1',[-3,3.5,17],[-2,.6,0],[0,3.5,17],[0,.6,0],46],['b12_2',[0,3.5,17],[0,.6,0],[3,3.5,17],[2,.6,0],46]]),
build(g){const S={};S.e1=SUB(g);S.e1.position.set(-6.3,0,0);const a=Slab(S.e1,2.6,1.4,PQ.val,4,2,2),b=Slab(S.e1,2.6,1.4,PQ.con,4,2,2);a.put(-1.2,.0);b.put(.8,2.0);LB(S.e1,'dải · vùng cấm','#fff',.5,0,3.0,0);
 S.e2=SUB(g);S.e2.position.set(-2.1,0,0);S.bl=Bowl(S.e2,0,-1,1.4,0x00e5ff,1,1);S.bm=marble(PQ.el,.15,2.8);S.e2.add(S.bm);LB(S.e2,'E–k: dốc · cong','#fff',.5,0,3.0,0);
 S.e3=SUB(g);S.e3.position.set(2.1,0,0);S.am=Amph(S.e3,PQ.con,1,-1.0,10,10,.2,.18);LB(S.e3,'g(E) ∝ √E','#fff',.5,0,3.0,0);
 S.e4=SUB(g);S.e4.position.set(6.3,0,0);S.co=Column(S.e4,0,26,.1,.1);S.co.wl.visible=false;S.co.scale.set(1,1,1);LB(S.e4,'f_F(E)','#fff',.5,0,3.0,0);return S;},
update(S,u,t){S.e1.rotation.y=Math.sin(t*.4)*.3;S.e2.rotation.y=Math.sin(t*.4+1)*.3;S.e3.rotation.y=Math.sin(t*.4+2)*.3;S.e4.rotation.y=Math.sin(t*.4+3)*.3;
 const uu=.9*Math.sin(t*.9),p=S.bl.at(uu);S.bm.position.set(p[0],p[1]+.15,0);plainGlow(S.bm);setMarble(S.bm,1);S.co.set(1.2,12,t,{});
 S.am.visible=true;if(curOf(['b12_1','b12_2'])==='b12_1')stat('dải · ray E–k · lỗ trống','tách mức → dải · dốc = v · cong = m*',NA('b12_1',.5,.6,.97,1));else stat('g(E) × f_F(E)','buổi sau: cộng lại → n₀, p₀',NA('b12_2',.5,.6,.97,1));}});
