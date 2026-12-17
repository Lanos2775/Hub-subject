/* ===== b4: E-k đường ray ===== */
function RailEK(g){const S=SUB(g);S.bd=Beads(S,540,.065,0x00d0ff);S.cB=[0x00d0ff,PQ.bb1,PQ.bb2,PQ.bb3].map(c=>new THREE.Color(c));
 S.gp=[];for(const [y0,y1,x] of [[1.0,1.6,2],[1.0,1.6,-2],[3.2,3.55,4],[3.2,3.55,-4]]){const p=Sol(.4,(y1-y0)*EKS,1.2,PQ.gap,.7,.8);p.position.set(x,EKY0+(y0+y1)/2*EKS,0);S.add(p);S.gp.push(p);}
 S.gf=[[1.0,1.6],[3.2,3.55]].map(([y0,y1])=>{const p=Sol(4.2,(y1-y0)*EKS,1.2,PQ.gap,.6,.8);p.position.set(0,EKY0+(y0+y1)/2*EKS,0);S.add(p);return p;});
 S.mb=marble(PQ.el,.17,2.8);S.add(S.mb);S.lg=LB(S,'vùng cấm','#e9b8ff',.55,0,0,.9);
 S.set=(q,f,gpA,gfA)=>{S.bd.forEach((m,i)=>{const u=-3+6*i/539,p=EKpos(u,q,f);m.position.set(p[0],p[1],0);const c=S.cB[0].clone().lerp(S.cB[p[2]],q);m.material.color.copy(c);m.material.emissive.copy(c);});
  S.gp.forEach(p=>{p.visible=gpA>.02;p.material.opacity=.7*gpA;});S.gf.forEach(p=>{p.visible=gfA>.02;p.material.opacity=.6*gfA;});S.lg.visible=gpA>.3||gfA>.3;S.lg.position.set(gfA>.3?0:2,EKY0+1.3*EKS+.1,.9);};
 S.mp=(u,q,f)=>{const p=EKpos(u,q,f);S.mb.position.set(p[0],p[1]+.14,0);plainGlow(S.mb);setMarble(S.mb,1);return p;};
 return S;}
ACTS.push({id:'b4',from:'b4_1',to:'b4_4',
cam:CK([['b4_1',[-4,2.4,14],[0,1,0],[3,2.8,14],[0,1.2,0],42],['b4_2',[2,3,13],[1,1.2,0],[-2,3.2,13],[-1,1.4,0],42],['b4_3',[0,2.6,15],[0,1.2,0],[0,2.2,12],[0,1.2,0],42],['b4_4',[-1,2.2,11],[0,1.2,0],[2,2.6,11],[0,1.2,0],40]]),
build(g){const S={};S.R=RailEK(g);return S;},
update(S,u,t){const cur=curOf(['b4_1','b4_2','b4_3','b4_4']);let q=0,f=0,ga=0,gf=0,um;
 if(cur==='b4_1'){um=1.8*Math.sin(t*.7);stat('E = ħ²k²/2m','electron tự do: đường ray parabol',NA('b4_1',.45,.55,.97,1));}
 if(cur==='b4_2'){q=easeInOut(K('b4_2',.1,.6));ga=cl((q-.7)*3.3);um=.85*Math.sin(t*.9);stat('đứt tại k = ±π/a','mỗi chỗ đứt: một vùng cấm',NA('b4_2',.55,.65,.97,1));}
 if(cur==='b4_3'){q=1;f=easeInOut(K('b4_3',.15,.85));ga=1-cl(f*4);gf=cl((f-.7)*3.3);um=.85*Math.sin(t*.9);stat('vùng Brillouin thứ nhất','mọi dải xếp chồng như các tầng nhà',NA('b4_3',.5,.62,.97,1));}
 if(cur==='b4_4'){q=1;f=1;gf=1;um=.85*Math.sin(t*.9);stat('mỗi k có nhiều mức','gọi tên trạng thái = số sóng + tên dải',NA('b4_4',.4,.5,.97,1));}
 S.R.set(q,f,ga,gf);S.R.mp(um,q,f);}});
/* ===== b5: độ dốc = vận tốc, độ cong = khối lượng hiệu dụng ===== */
function Bowl(g,x0,y0,c,col,sgn=1,w=1.2,n=70){const S=SUB(g);S.x0=x0;S.y0=y0;S.c=c;S.sg=sgn;S.bd=Beads(S,n,.06,col);S.bd.forEach((m,i)=>{const u=-w+2*w*i/(n-1);m.position.set(x0+u*2.2,y0+sgn*c*u*u,0);});S.at=u=>[x0+u*2.2,y0+sgn*c*u*u];return S;}
ACTS.push({id:'b5',from:'b5_1',to:'b5_4',
cam:CK([['b5_1',[-3,2.2,11],[0,.8,0],[3,2.4,11],[0,.8,0],40],['b5_2',[0,2,10],[0,.8,0],[0,1.6,10.5],[0,.8,0],40],['b5_3',[0,2,12],[0,.4,0],[0,2.6,13],[0,.5,0],42],['b5_4',[0,1.6,12.5],[0,.3,0],[0,2.4,13],[0,.5,0],42]]),
build(g){const S={};S.R=RailEK(g);S.st=Sol(1.8,.07,.07,0xffffff,1,.9);S.R.add(S.st);S.va=Arrow(0x00e676);S.va.position.set(0,-2,.5);S.R.add(S.va);S.vl=LB(S.R,'v ∝ độ dốc','#a7ffd0',.55,0,-1.6,.5);
 S.B=SUB(g);S.bl=Bowl(S.B,-4,-1.4,2.4,0x00e5ff,1,1.1);S.br=Bowl(S.B,4,-1.4,.5,0xff8c00,1,1.1);
 S.ml=marble(PQ.el,.17,2.8);S.B.add(S.ml);S.mr=marble(PQ.el,.17,2.8);S.B.add(S.mr);S.fa=Arrow(0xffffff);S.fa.setLen(1.6);S.B.add(S.fa);S.fb=Arrow(0xffffff);S.fb.setLen(1.6);S.B.add(S.fb);
 S.t1=LB(S.B,'cong gắt → nhẹ','#7df9ff',.55,-4,2.2,0);S.t2=LB(S.B,'thoai thoải → nặng','#ffc266',.55,4,2.2,0);S.t3=LB(S.B,'GaAs: 0,067 m₀','#7df9ff',.5,-4,-2.0,1);S.t4=LB(S.B,'Si: 1,08 m₀','#ffc266',.5,4,-2.0,1);return S;},
update(S,u,t){const cur=curOf(['b5_1','b5_2','b5_3','b5_4']);const n=+cur.split('_')[1];S.R.visible=n<=2;S.B.visible=n>=3;
 if(n<=2){let up;if(n===1)up=.9*Math.sin(t*.45);else{const k=K('b5_2',0,1);up=k<.45?lerp(.6,0,ease(k/.45)):lerp(0,1,ease((k-.5)/.4));}
  S.R.set(1,1,0,0);const p=S.R.mp(up,1,1);const c=Ecry(up),du=1e-3,c2=Ecry(up+du);const sl=((EKpos(up+du,1,1)[1]-EKpos(up-du,1,1)[1])/(EKpos(up+du,1,1)[0]-EKpos(up-du,1,1)[0]));
  S.st.position.set(p[0],p[1]+.14,.1);S.st.rotation.z=Math.atan(isFinite(sl)?sl:0);S.st.visible=true;
  const vv=Math.sin(Math.PI*up);S.va.setLen(Math.abs(vv)*2.2+.05);S.va.scale.x=vv<0?-1:1;S.va.position.x=p[0]-(vv<0?0:0);S.va.position.y=4.3;S.vl.position.y=4.8;S.vl.position.x=p[0];S.va.visible=S.vl.visible=true;
  if(n===1)stat('v = (1/ħ)·dE/dk','độ dốc của ray = vận tốc electron',NA('b5_1',.5,.62,.97,1));
  if(n===2)stat(K('b5_2',0,1)<.5?'ở đáy dải: dốc = 0':'ở mép dải: dốc = 0','vận tốc bằng không',NA('b5_2',.35,.45,.97,1));return;}
 S.fa.position.set(-6.2,.7,.5);S.fb.position.set(1.8,.7,.5);const tau=n===3?0:(K('b5_4',.1,.9));
 const pl=S.bl.at(Math.min(1.05,1.0*easeInOut(tau))),pr=S.br.at(Math.min(1.05,.2*easeInOut(tau)));
 S.ml.position.set(pl[0],pl[1]+.16,0);S.mr.position.set(pr[0],pr[1]+.16,0);plainGlow(S.ml);plainGlow(S.mr);setMarble(S.ml,1);setMarble(S.mr,1);
 S.t3.visible=S.t4.visible=n===4;S.fa.visible=S.fb.visible=n===4;
 if(n===3)stat('m* = ħ² / (d²E/dk²)','gần đáy dải: xấp xỉ parabol → electron "như tự do" với khối lượng m*',NA('b5_3',.5,.62,.97,1));
 if(n===4)stat('cùng một lực đẩy','ray cong gắt: electron nhẹ, chạy xa hơn nhiều',NA('b5_4',.2,.3,.97,1));}});
/* ===== b6: lỗ trống = ghế trống ===== */
function Theatre(g){const S=SUB(g);const R=4,C=9;S.R=R;S.C=C;S.sx=1.05;S.seat=[];S.pp=[];
 for(let r=0;r<R;r++){for(let c=0;c<C;c++){const s=Sol(.8,.16,.8,PQ.seat,1,.5);s.position.set((c-(C-1)/2)*S.sx,-1.5+r*.5,-r*1.0);S.add(s);S.seat.push(s);const m=marble(PQ.el,.22,2.6);S.add(m);S.pp.push(m);}}
 S.hole=[];for(let r=0;r<R;r++){const h=marble(PQ.ho,.26,3.2);S.add(h);S.hole.push(h);}
 S.set=(mode,t)=>{const Cn=S.C;for(let r=0;r<S.R;r++){const H=mode==='full'?-1:(Cn-1)*tri(t*.09+r*.23);for(let c=0;c<Cn;c++){const m=S.pp[r*Cn+c];let x=c,a=1;if(mode==='full')a=1;else if(c===0)a=0;else x=c-cl(H-(c-1),0,1);
    m.position.set((x-(Cn-1)/2)*S.sx,-1.5+r*.5+.3+Math.abs(Math.sin(t*3+r*3+c))*.02,-r);plainGlow(m);setMarble(m,a);}
   const h=S.hole[r];if(mode==='full'||mode==='none'){setMarble(h,0);}else{h.position.set((H-(Cn-1)/2)*S.sx,-1.5+r*.5+.3,-r);plainGlow(h);setMarble(h,1);}}};
 return S;}
ACTS.push({id:'b6',from:'b6_1',to:'b6_4',
cam:CK([['b6_1',[-5,3.5,10],[0,-.2,-1.5],[5,3.8,10],[0,-.2,-1.5],42],['b6_2',[0,2,11],[0,.2,0],[1,2.4,11],[0,.5,0],40],['b6_3',[0,2.6,11],[0,.6,0],[0,2.4,10],[0,.4,0],40],['b6_4',[0,4,10],[0,-.2,-1.5],[-4,4.4,9],[0,-.2,-1.5],42]]),
build(g){const S={};S.T=Theatre(g);S.C=SUB(g);S.cap=Bowl(S.C,-2.8,2.2,2.2,PQ.bb1,-1,1.1);S.me=marble(PQ.el,.17,2.8);S.C.add(S.me);S.mh=marble(PQ.ho,.2,3);S.C.add(S.mh);
 S.fa=Arrow(0xffffff);S.fa.setLen(1.8);S.C.add(S.fa);S.l1=LB(S.C,'đỉnh dải hóa trị','#9db8ff',.55,-2.8,3.7,0);S.l2=LB(S.C,'m* < 0','#ff9ccb',.8,-2.8,.2,.5);
 S.rd=Sol(11,.1,2,0x1a2447,1,.2);S.rd.position.set(2.5,-1,0);S.C.add(S.rd);S.ye=marble(PQ.el,.22,2.8);S.C.add(S.ye);S.ph=marble(PQ.ho,.24,3.2);S.C.add(S.ph);S.ea=[];for(let i=0;i<5;i++){const a=Arrow(0x7dffe6);a.position.set(i*2.1-2.4,1.1,0);a.setLen(1.2);S.C.add(a);S.ea.push(a);}S.l3=LB(S.C,'điện trường 𝓔 →','#7dffe6',.55,2.5,2,0);S.l4=LB(S.C,'electron ←','#fff176',.5,.5,-.6,1);S.l5=LB(S.C,'lỗ trống →','#ff9ccb',.5,5,-.6,1);
 S.al=Arrow(0xffffff);S.ar=Arrow(0xffffff);S.an=Arrow(0x00e676);for(const a of [S.al,S.ar,S.an])g.add(a);S.al.rotation.y=Math.PI;S.al.position.set(3.6,1.6,1);S.ar.position.set(4.0,1.6,1);S.an.position.set(4.0,2.3,1);return S;},
update(S,u,t){const cur=curOf(['b6_1','b6_2','b6_3','b6_4']);const n=+cur.split('_')[1];S.T.visible=n===1||n===4;S.C.visible=n===2||n===3;
 S.al.visible=S.ar.visible=n===4;S.an.visible=false;
 if(S.T.visible){S.T.set(n===1?'move':(K('b6_4',0,.55)<1&&K('b6_4',.6,1)<.01?'full':'move'),t);
  if(n===4){const k=K('b6_4',.55,.7);if(K('b6_4',0,1)<.58)S.T.set('full',t);else S.T.set('move',t);
   S.al.setLen(1.6);S.ar.setLen(K('b6_4',0,1)<.58?1.6:.7);S.an.visible=K('b6_4',0,1)>=.58;S.an.setLen(.9);
   stat(K('b6_4',0,1)<.58?'dải đầy: ← + → = 0':'có ghế trống → dòng chảy','mọi electron đều có "bạn đối xứng" ngược chiều',NA('b6_4',.2,.3,.97,1));}
  else stat('electron dịch trái ← · ghế trống chạy phải →','không ai rời rạp, nhưng chỗ trống đi ngược lại',NA('b6_1',.5,.6,.97,1));}
 if(n===2){const k=K('b6_2',.1,.8);const u2=-.0-1.0*easeInOut(k);const p=S.cap.at(u2);S.me.position.set(p[0],p[1]+.16,0);plainGlow(S.me);setMarble(S.me,1-cl((k-.8)*5));S.fa.position.set(-1.6,.9,.5);
  const ph=S.cap.at(1.0*easeInOut(cl(k-.0)));S.mh.position.set(ph[0],ph[1]+.16,0);plainGlow(S.mh);setMarble(S.mh,K('b6_2',.55,.7));
  S.l2.visible=true;stat('lực →, electron đi ←','khối lượng hiệu dụng âm ≡ hạt dương +e',NA('b6_2',.5,.62,.97,1));}
 if(n===3){S.ye.position.set(5-((t*.8)%8),-.7,0);plainGlow(S.ye);setMarble(S.ye,1);S.ph.position.set(-3+((t*.8)%8),-.7,0);plainGlow(S.ph);setMarble(S.ph,1);S.me.visible=S.mh.visible=false;
  pin(0,V3(5,-.5,.5),'m_p* = 0,56 m₀ (Si)','|m*| của electron thiếu','violet',NA('b6_3',.3,.45,.97,1),-20,-90);}
 else{S.me.visible=S.mh.visible=true;}}});
/* ===== b7: kim loại · bán dẫn · cách điện, thẳng/xiên, photon ===== */
function Stn(g,x,lo1,hi1,lo2,hi2){const S=SUB(g);S.position.x=x;S.v=Slab(S,4.2,2,PQ.val,5,2,2);S.c=Slab(S,4.2,2,PQ.con,5,2,2);S.v.put(lo1,hi1);S.c.put(lo2,hi2);S.lo=[lo1,hi1,lo2,hi2];return S;}
ACTS.push({id:'b7',from:'b7_1',to:'b7_4',
cam:CK([['b7_1',[0,3.2,22],[0,1,0],[0,3.4,20],[0,1,0],44],['b7_2',[0,1.8,10.5],[0,.6,0],[1,2,10],[0,.6,0],40],['b7_3',[0,1.8,10.5],[0,.6,0],[1,2,10],[0,.6,0],40],['b7_4',[0,2,13],[0,1.2,0],[0,2.4,12],[0,1.2,0],42]]),
build(g){const S={};S.A=SUB(g);S.sm=Stn(S.A,-6.2,-1.9,.3,-.4,1.6);S.ss=Stn(S.A,0,-1.9,-.3,.8,2.3);S.si=Stn(S.A,6.2,-1.9,-.3,2.4,3.9);
 S.me=M(S.A,30,PQ.el,.09,2.2);S.mp=M(S.A,4,PQ.ho,.1,2.6);
 LB(S.A,'kim loại','#ffffff',.65,-6.2,4.4,0);LB(S.A,'bán dẫn','#ffffff',.65,0,4.4,0);LB(S.A,'cách điện','#ffffff',.65,6.2,4.4,0);
 S.B=SUB(g);S.vb=Beads(S.B,60,.06,PQ.bb1);S.cb=Beads(S.B,60,.06,PQ.bb2);S.mb=marble(PQ.el,.17,2.8);S.B.add(S.mb);S.pa=Arrow(PQ.ph);S.pa.rotation.z=Math.PI/2;S.B.add(S.pa);S.pb=Arrow(PQ.pn);S.B.add(S.pb);S.x=LB(S.B,'✗','#ff1744',1.2,0,0,.5);
 S.l1=LB(S.B,'photon','#ffe27a',.5,-.9,0,.5);S.l2=LB(S.B,'phonon','#f0abfc',.5,0,0,.5);S.l3=LB(S.B,'dải hóa trị','#9db8ff',.5,-3.4,-1.6,.5);S.l4=LB(S.B,'dải dẫn','#7dffb0',.5,-3.4,2.1,.5);S.l5=LB(S.B,'trục k','#ffffff',.4,4.2,-2.0,0);
 S.C=SUB(g);S.g1=Stn(S.C,-3.6,-.5,.3,.3+1.7,.3+3.2);S.g2=Stn(S.C,3.6,-.5,.3,.3+1.34,.3+2.84);S.ph=Arrow(PQ.ph);S.ph.rotation.z=Math.PI/2;S.C.add(S.ph);S.ph2=Arrow(PQ.ph);S.ph2.rotation.z=Math.PI/2;S.C.add(S.ph2);S.m1=marble(PQ.el,.17,2.8);S.C.add(S.m1);S.m2=marble(PQ.el,.17,2.8);S.C.add(S.m2);
 S.x1=LB(S.C,'✗ không đủ','#ff1744',.6,-3.6,.6+.0,1.6);S.x2=LB(S.C,'✓ nhảy lên','#00e676',.6,3.6,.6,1.6);S.t1=LB(S.C,'GaAs 1,42 eV','#fff',.55,-3.6,-1.2,1.6);S.t2=LB(S.C,'Si 1,12 eV','#fff',.55,3.6,-1.2,1.6);return S;},
update(S,u,t){const cur=curOf(['b7_1','b7_2','b7_3','b7_4']);const n=+cur.split('_')[1];S.A.visible=n===1;S.B.visible=n===2||n===3;S.C.visible=n===4;
 if(n===1){S.me.forEach((m,i)=>{let sx,y;if(i<10){sx=-6.2;y=lerp(-.4,1.6,rnd(i,2));}else if(i<20){sx=-6.2;y=lerp(-1.9,.3,rnd(i,2));}else if(i<26){sx=0;y=lerp(-1.9,-.3,rnd(i,2));}else{sx=0;y=lerp(-1.9,-.3,rnd(i,2));}
   if(i>=26&&i<28)y=lerp(.8,2.3,rnd(i,2));m.position.set(sx+(rnd(i,1)-.5)*3.6+Math.sin(t*1.6+i)*.25,y+Math.sin(t*2+i)*.04,(rnd(i,3)-.5)*1.4);plainGlow(m);setMarble(m,i<28?1:0);if(i>=28)m.position.x=6.2+(rnd(i,1)-.5)*3.6,m.position.y=lerp(-1.9,-.3,rnd(i,2)),setMarble(m,1);});
  S.mp.forEach((m,i)=>{m.position.set((rnd(i,4)-.5)*3+Math.sin(t+i)*.2,lerp(-1.9,-.4,rnd(i,5)),(rnd(i,6)-.5)*1.4);m.position.x+=i<2?0:0;plainGlow(m);setMarble(m,i<2?1:0);});
  stat('kim loại · bán dẫn · cách điện','khác nhau ở chỗ có trống để chạy hay không và vùng cấm rộng bao nhiêu',NA('b7_1',.6,.7,.97,1));return;}
 if(n===4){const k=K('b7_4',.2,.55);
  const gr=Math.min(1,k*2.2);S.ph.setLen(1.49*gr+.05);S.ph2.setLen(1.49*gr+.05);S.ph.position.set(-2.1,.3,1.2);S.ph2.position.set(5.1,.3,1.2);S.ph.rotation.z=S.ph2.rotation.z=Math.PI/2;S.ph.visible=S.ph2.visible=true;S.x1.visible=k>.6;S.x2.visible=k>.6;
  const a=Arrow(0);const y0=.3;const jump=easeInOut(K('b7_4',.55,.8));
  S.m1.position.set(-3.6,y0+.15,0);plainGlow(S.m1);setMarble(S.m1,1);S.m2.position.set(3.6,y0+.15+(1.34+.2)*jump,0);plainGlow(S.m2);setMarble(S.m2,1);
  stat('λ_max ≈ 1,24 / E_g (µm)','photon 1,24 eV: GaAs trong suốt, Si hấp thụ',NA('b7_4',.15,.3,.97,1));
  pin(0,V3(-3.6,1.3,1.6),'bước nhảy 1,24 eV','ngắn hơn vùng cấm GaAs','violet',NA('b7_4',.5,.65,.97,1),-60,-70);pin(1,V3(3.6,1.4,1.6),'dài hơn vùng cấm Si','electron nhảy lên','',NA('b7_4',.6,.75,.97,1),20,-70);return;}
 const ind=n===3,u0=ind?.7:0,Eg=1.9;S.vb.forEach((m,i)=>{const uu=-1+2*i/59;m.position.set(uu*3,-.2-1.4*uu*uu,0);});S.cb.forEach((m,i)=>{const uu=-1+2*i/59;m.position.set(uu*3,-.2+Eg+1.4*(uu-u0)*(uu-u0),0);});
 const k=K(cur,.2,.85),ph=easeInOut(cl(k*2)),pn=easeInOut(cl(k*2-1));const xT=0,yB=-.2,yC=-.2+Eg;
 S.pa.setLen(Eg*Math.min(1,ph*1.0)+.05);S.pa.position.set(xT-.4,yB,.4);S.pa.rotation.z=Math.PI/2;
 S.pb.visible=ind;S.l2.visible=ind;S.x.visible=ind&&k>.55&&k<.99;S.x.position.set(0,yC+.5,.5);
 if(ind){S.pb.rotation.z=0;S.pb.position.set(0,yC+.0,.5);S.pb.setLen(Math.max(.05,3*u0*pn));S.l2.position.set(1,yC+.5,.5);}
 const mx=ind?3*u0*pn:0,my=yB+Eg*ph+(ind?0:0);S.mb.position.set(mx,my+(ind?0:0)+(1.4*(0)*0),0);plainGlow(S.mb);setMarble(S.mb,1);S.l1.position.set(-1.5,yB+Eg/2,.5);
 if(n===2)stat('vùng cấm thẳng (GaAs)','chỉ cần 1 photon: phát sáng rất tốt',NA('b7_2',.45,.55,.97,1));
 if(n===3)stat('vùng cấm xiên (Si)','photon + phonon, hai bước cùng lúc: phát sáng kém',NA('b7_3',.55,.65,.97,1));}});
/* ===== b8: mật độ trạng thái ===== */
ACTS.push({id:'b8',from:'b8_1',to:'b8_5',
cam:CK([['b8_1',[7,5,10],[-2.5,2,1],[10,6,6],[-2.5,2,1],42],['b8_2',[9,5,8],[-2.5,2,1],[2,6,12],[-2.5,2,1],42],['b8_3',[-2,3,7.5],[0,2.0,-1.5],[2,3.4,8],[0,2.2,-1.5],42],['b8_4',[0,2,12],[0,.8,-1.5],[0,2.4,13],[0,.8,-1.5],44],['b8_5',[0,3,15],[0,1.8,-1],[0,3.4,14],[0,1.8,-1],48]]),
build(g){const S={};S.K=SUB(g);const NN8=8,sp=.8;S.pts=[];const pos=new Float32Array(NN8*NN8*NN8*3),col=new Float32Array(NN8*NN8*NN8*3);let q=0;for(let i=0;i<NN8;i++)for(let j=0;j<NN8;j++)for(let k=0;k<NN8;k++){pos[q*3]=-(i+.5)*sp;pos[q*3+1]=(j+.5)*sp;pos[q*3+2]=(k+.5)*sp;q++;}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));S.pg=geo;S.pos=pos;S.col=col;
 S.P=new THREE.Points(geo,new THREE.PointsMaterial({size:.2,vertexColors:true,sizeAttenuation:true}));S.K.add(S.P);
 S.sp=new THREE.Mesh(new THREE.SphereGeometry(1,28,18,0,Math.PI/2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0xff2d95,emissive:0xff2d95,emissiveIntensity:.3,transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}));S.K.add(S.sp);
 S.sw=new THREE.Mesh(new THREE.SphereGeometry(1,28,18,0,Math.PI/2,0,Math.PI/2),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:.35}));S.K.add(S.sw);
 S.l1=LB(S.K,'mỗi điểm = 1 trạng thái (k)','#fff',.5,-3.2,-.3,3);S.l2=LB(S.K,'×2 (hai spin)','#ffb27a',.7,-3.2,6.8,0);
 S.A=SUB(g);S.ac=Amph(S.A,PQ.con,1,.9,10,16);S.ac.visible=true;S.av=Amph(S.A,PQ.val,-1,.5,10,16);
 S.lc=LB(S.A,'E_c','#7dffb0',.6,-4,.9,0);S.lv=LB(S.A,'E_v','#9db8ff',.6,-4,.5,0);S.lg=LB(S.A,'vùng cấm: g = 0','#e9b8ff',.55,0,.7,1);
 S.B=SUB(g);S.bs=Amph(S.B,PQ.con,1,.4,10,36,.2,.15);S.bg=Amph(S.B,PQ.con,1,.4,10,.56*1,.2,.15);S.bg.position.x=4.5;S.bs.position.x=-4.5;LB(S.B,'Si (m* = 1,08 m₀)','#7dffb0',.55,-4.5,-.1,1.2);LB(S.B,'GaAs (m* = 0,067 m₀)','#7dffb0',.55,4.5,-.1,1.2);return S;},
update(S,u,t){const cur=curOf(['b8_1','b8_2','b8_3','b8_4','b8_5']);const n=+cur.split('_')[1];S.K.visible=n<=2;S.A.visible=n===3||n===4;S.B.visible=n===5;
 if(n<=2){const r=n===1?1.2+4.2*easeInOut(K('b8_1',.15,.95)):1.2+4.2*easeInOut(K('b8_2',.0,.8));S.sp.scale.setScalar(r);S.sw.scale.setScalar(r);const sp=.8;let q=0,cnt=0;for(let i=0;i<8;i++)for(let j=0;j<8;j++)for(let k=0;k<8;k++){const d=Math.hypot((i+.5)*sp,(j+.5)*sp,(k+.5)*sp);const ins=d<=r;if(ins)cnt++;S.col[q*3]=ins?1:.28;S.col[q*3+1]=ins?.9:.34;S.col[q*3+2]=ins?0:.5;q++;}
  S.pg.attributes.color.needsUpdate=true;S.l2.visible=n===2&&K('b8_2',.1,1)>.1;
  if(n===1)stat('E tăng → mặt cầu k phình ra','đếm các điểm nằm trong: ~ thể tích ~ k³ ~ E^(3/2)',NA('b8_1',.5,.6,.97,1));
  if(n===2)stat('N ∝ E^(3/2) → g = dN/dE ∝ √E','nhân 2 vì hai spin mỗi trạng thái',NA('b8_2',.5,.6,.97,1));return;}
 if(n===3||n===4){S.ac.visible=true;S.av.visible=n===4;S.lv.visible=n===4;S.lg.visible=n===4;S.ac.position.y=n===4?.4:0;S.av.position.y=n===4?-.0:0;
  if(n===3){stat('g_c ∝ √(E − E_c)','0 ở đáy dải dẫn, hàng ghế rộng dần khi lên cao',NA('b8_3',.5,.6,.97,1));S.lc.position.y=.9;}
  else{stat('g_v ∝ √(E_v − E)','0 ở đỉnh dải hóa trị; trong vùng cấm cả hai đều bằng 0',NA('b8_4',.5,.6,.97,1));S.lc.position.y=1.3;S.lv.position.y=.5;S.lg.position.y=.9;}return;}
 stat('Si: 2,12×10¹⁹ cm⁻³ · GaAs: 3,3×10¹⁷','từ E_c đến E_c + kT ở 300 K',NA('b8_5',.5,.6,.97,1));
 pin(0,V3(4.5,1.0,-1),'ít ghế hơn ~65 lần','m* nhỏ → g nhỏ','violet',NA('b8_5',.6,.75,.97,1),20,-80);}});
