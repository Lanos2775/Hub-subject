/* ===== b0: nguyên tử xích lại → mức tách thành dải ===== */
ACTS.push({id:'b0',from:'b0_1',to:'b0_4',
cam:ORB(['b0_1','b0_2','b0_3','b0_4'],{c:[0,.6,0],r0:11,r1:14,h0:3.2,h1:5.2,a0:-.45,a1:.4,fov:40}),
build(g){const S={};S.at=[];S.rd=[];const c0=new THREE.Color(0xe21bd0),c1=new THREE.Color(0x00e5ff);
 for(let i=0;i<40;i++){const a=new THREE.Mesh(new THREE.SphereGeometry(1,18,12),new THREE.MeshStandardMaterial({color:PQ.atom,emissive:PQ.atom,emissiveIntensity:.35,roughness:.4}));g.add(a);S.at.push(a);
  const r=Sol(1,.05,.2,0xffffff,1,.9);const cc=c0.clone().lerp(c1,i/39);r.material.color.copy(cc);r.material.emissive.copy(cc);g.add(r);S.rd.push(r);}
 S.e=M(g,40,PQ.el,.09,2.2);S.slab=Sol(1,1,.9,0xd600c4,.3,.8);g.add(S.slab);S.l1=LB(g,'mức năng lượng','#f0abfc',.55,-5.6,2.5,0);S.l2=LB(g,'nguyên tử','#ffb27a',.5,5.6,-1.2,1.2);return S;},
update(S,u,t){const cur=curOf(['b0_1','b0_2','b0_3','b0_4']);let n,s,c,W;
 if(cur==='b0_1'){n=1;s=3;c=0;W=0;}
 else if(cur==='b0_2'){n=2;const k=easeInOut(K('b0_2',.2,.85));s=lerp(6,1.4,k);c=k;W=1.3*c;}
 else if(cur==='b0_3'){n=8;const k=easeInOut(K('b0_3',.15,.85));s=lerp(2.6,.9,k);c=k;W=2.4*c;}
 else{n=40;const k=easeInOut(K('b0_4',.15,.8));s=lerp(1,.4,k);c=k;W=3.4*c;}
 const len=(n-1)*s+1.8;
 S.at.forEach((a,i)=>{a.visible=i<n;const r=Math.min(.32,s*.46);a.scale.setScalar(r);a.position.set((i-(n-1)/2)*s,-1.1,0);});
 S.rd.forEach((r,i)=>{r.visible=i<n;r.scale.x=len;r.position.set(0,.6+(n>1?W*(i/(n-1)-.5):0),0);});
 S.e.forEach((m,i)=>{if(i<n){const y=.6+(n>1?W*(i/(n-1)-.5):0);m.position.set((rnd(i,1)-.5)*(len-.5)+Math.sin(t*1.6+i)*.2,y+.1,0);plainGlow(m);setMarble(m,1);}else setMarble(m,0);});
 const sa=cur==='b0_4'?K('b0_4',.55,.85):0;S.slab.visible=sa>.02;S.slab.material.opacity=.32*sa;S.slab.scale.set(len,Math.max(.05,W),1);S.slab.position.set(0,.6,0);
 S.l1.position.set(-len/2-1.6,.6+W/2+.7,0);S.l2.visible=cur==='b0_1';
 if(cur==='b0_1')stat('1 nguyên tử = 1 vạch','electron bị nhốt: mức năng lượng rời rạc',NA('b0_1',.3,.45,.97,1));
 if(cur==='b0_2')stat('2 nguyên tử → 2 mức','Pauli: không được trùng nhau, phải tách ra',NA('b0_2',.35,.5,.97,1));
 if(cur==='b0_3')stat('N nguyên tử → N mức','vạch xòe ra thành chùm',NA('b0_3',.3,.45,.97,1));
 if(cur==='b0_4')stat('~ 5·10²² mức / cm³','khít đến mức liền thành một DẢI',NA('b0_4',.4,.55,.97,1));}});
/* ===== b1: khách sạn silic ===== */
ACTS.push({id:'b1',from:'b1_1',to:'b1_4',
cam:ORB(['b1_1','b1_2','b1_3','b1_4'],{c:[0,.5,0],r0:9,r1:13,h0:2.6,h1:4.6,a0:.35,a1:-.35,fov:42}),
build(g){const S={};
 S.at=SUB(g);const nu=new THREE.Mesh(new THREE.SphereGeometry(.5,24,16),new THREE.MeshStandardMaterial({color:PQ.atom,emissive:PQ.atom,emissiveIntensity:.4}));S.at.add(nu);
 S.core=M(S.at,10,0x9aa6b8,.1,1.4);S.val=M(S.at,4,PQ.el,.13,2.6);
 S.r1=new THREE.Mesh(new THREE.TorusGeometry(1,.012,6,60),new THREE.MeshBasicMaterial({color:0x9aa6b8,transparent:true,opacity:.5}));S.r1.scale.setScalar(.85);S.at.add(S.r1);
 S.r2=new THREE.Mesh(new THREE.TorusGeometry(1,.012,6,60),new THREE.MeshBasicMaterial({color:PQ.el,transparent:true,opacity:.5}));S.r2.scale.setScalar(2);S.at.add(S.r2);
 S.l1=LB(S.at,'10 electron lớp trong','#c3cbd8',.5,2.8,1.9,0);S.l2=LB(S.at,'4 electron hóa trị','#fff176',.5,2.8,-2.1,0);S.l0=LB(S.at,'Si','#ffb27a',.6,0,1.1,0);
 S.tw=SUB(g);S.cs=[];for(let i=0;i<2;i++){const c=Sol(.7,.5,.7,0xa855f7,.85,.8);c.position.set((i-.5)*1.1,-.6,0);Edg(c);S.tw.add(c);S.cs.push(c);}
 for(let i=0;i<6;i++){const c=Sol(.7,.5,.7,0x00c2b3,.85,.8);c.position.set((i-2.5)*.92,.9,0);Edg(c);S.tw.add(c);S.cs.push(c);}
 S.tm=M(S.tw,4,PQ.el,.13,2.6);S.t1=LB(S.tw,'3s: 2 chỗ','#d8b4fe',.55,-3.6,-.6,0);S.t2=LB(S.tw,'3p: 6 chỗ','#5eead4',.55,-3.6,.9,0);
 S.A=Slab(g,8,3,0xa855f7);S.B=Slab(g,8,3,0x00c2b3);S.m=M(g,72,PQ.el,.1,2.2);
 S.ru=Sol(.14,1,.14,0xffffff,1,.9);S.ru.geometry.translate(0,.5,0);g.add(S.ru);S.rl=LB(g,'E_g','#ffffff',.7,-4.9,.35,0);
 S.lv=LB(g,'dải hóa trị','#9db8ff',.55,-3.6,-2.05,1.7);S.lc=LB(g,'dải dẫn','#7dffb0',.55,-3.7,3.3,1.7);S.lg=LB(g,'vùng cấm','#e9b8ff',.55,0,.35,1.7);return S;},
update(S,u,t){const cur=curOf(['b1_1','b1_2','b1_3','b1_4']);
 S.at.visible=cur==='b1_1'||(cur==='b1_2'&&K('b1_2',0,1)<.01);S.tw.visible=cur==='b1_2';S.A.visible=S.B.visible=cur==='b1_3'||cur==='b1_4';S.m.forEach(m=>setMarble(m,0));S.ru.visible=S.rl.visible=S.lv.visible=S.lc.visible=S.lg.visible=false;
 if(cur==='b1_1'){S.core.forEach((m,i)=>{const a=i*.628+t*.25,r=i<5?.85:1.15;m.position.set(Math.cos(a)*r,Math.sin(a)*r*.4,Math.sin(a)*r*.9);plainGlow(m);setMarble(m,1);});
  S.val.forEach((m,i)=>{const a=i*1.571+t*.9,tl=i%2?.9:-.7;m.position.set(Math.cos(a)*2,Math.sin(a)*Math.sin(tl)*2,Math.sin(a)*Math.cos(tl)*2);plainGlow(m);setMarble(m,1);});
  S.at.rotation.y=Math.sin(t*.15)*.3;stat('Si: 14 electron','chỉ 4 electron ngoài cùng tham gia liên kết',NA('b1_1',.45,.6,.97,1));}
 if(cur==='b1_2'){S.tm.forEach((m,i)=>{const c=S.cs[i<2?i:2+(i-2)*1];m.position.set(c.position.x,c.position.y,0);plainGlow(m);setMarble(m,1);});
  S.cs.forEach((c,i)=>{c.position.z=Math.sin(t*1.5+i)*.03;});
  const k=K('b1_2',.5,.95);stat(k<.05?'8 chỗ · 4 electron':'N nguyên tử: 8N chỗ · 4N electron','3s + 3p = 8 trạng thái, nhưng chỉ có 4 electron',NA('b1_2',.4,.55,.97,1));}
 if(cur==='b1_3'){const k=K('b1_3',.1,.9);let sLo,sHi,pLo,pHi,col1,col2;
  const k1=easeInOut(cl(k/.5)),k2=easeInOut(cl((k-.5)/.5));
  sLo=lerp(-1.6,-1.2,k1);sHi=lerp(-1.1,1.3,k1);pLo=lerp(.4,-.9,k1);pHi=lerp(.9,2.6,k1);
  sLo=lerp(sLo,-2,k2);sHi=lerp(sHi,-.2,k2);pLo=lerp(pLo,.9,k2);pHi=lerp(pHi,2.8,k2);
  const cA=new THREE.Color(0xa855f7).lerp(new THREE.Color(PQ.val),k2),cB=new THREE.Color(0x00c2b3).lerp(new THREE.Color(PQ.con),k2);
  S.A.put(sLo,sHi,cA.getHex());S.B.put(pLo,pHi,cB.getHex());
  stat(k<.45?'dải 3s và 3p xòe rộng, chồng nhau':k<.55?'hòa thành một':'rồi tách lại: 4N + 4N','ở khoảng cách cân bằng của tinh thể',NA('b1_3',.3,.45,.97,1));}
 if(cur==='b1_4'){S.A.put(-2,-.2,PQ.val);S.B.put(.9,2.8,PQ.con);S.m.forEach((m,i)=>{const p=S.A.room(i);m.position.set(p[0]+Math.sin(t*2+i)*.05,p[1],p[2]);plainGlow(m);setMarble(m,1);});
  S.ru.visible=S.rl.visible=S.lv.visible=S.lc.visible=S.lg.visible=true;S.ru.position.set(-4.5,-.2,0);S.ru.scale.y=1.1;
  pin(0,V3(4,.35,.3),'Si: 1,12 eV','GaAs: 1,42 eV','amber',NA('b1_4',.55,.7,.97,1),-30,-70);
  stat('đầy · trống · cấm','không độ tuyệt đối: dải hóa trị đầy, dải dẫn trống',NA('b1_4',.15,.3,.97,1));}}});
/* ===== b2: Kronig–Penney ===== */
const KP_P=1.0;
function kpAllowed(P,x){return Math.abs(P*Math.sin(x)/x+Math.cos(x))<=1;}
function kpEnv(x){const p=2.8,a=2,xl=((x+7)%p+p)%p;if(xl<a)return 1;const d=Math.min(xl-a,p-xl);return Math.exp(-3*d);}
ACTS.push({id:'b2',from:'b2_1',to:'b2_10',
cam:CK([['b2_1',[-5,1.8,13],[0,0,0],[4,2.2,12.5],[0,0,0],42],['b2_2',[-3,2.6,11],[-3.5,0,0],[-2,2.4,10],[-2.5,0,0],38],['b2_3',[0,3.4,13],[0,1.4,0],[2,3.2,12],[1,1.6,0],40],['b2_4',[0,3.2,13.5],[0,1.6,0],[-2,3.2,13],[0,1.6,0],40],['b2_5',[-1,3,13],[0,1.6,0],[1,3,13],[0,1.6,0],40],
 ['b2_6',[-8,2.4,16],[0,1,0],[-4,2.4,15],[0,1,0],40],['b2_7',[-4,2.4,15],[0,1,0],[4,2.4,14],[0,1,0],40],['b2_8',[5,2,15],[0,1,0],[0,2.4,16],[0,1,0],42],['b2_9',[0,1.8,14],[0,.8,0],[0,1.4,12.5],[0,.8,0],38],['b2_10',[0,1.8,14],[0,.8,0],[-3,2,13],[0,.8,0],40]]),
build(g){const S={};S.T0=SUB(g);S.T1=SUB(g);const x0=-7,p=2.8;S.cell=[];
 for(let i=0;i<5;i++){const w=Sol(2,.4,2,PQ.wellc,1,.7);w.position.set(x0+i*p+1,-1.2,0);S.T0.add(w);const b=Sol(.8,1.8,2,PQ.bar,.9,.8);b.position.set(x0+i*p+2.4,-.5,0);S.T0.add(b);
  const tl=Sol(p-.04,2.6,1.6,i%2?0x7c3aed:0x0891b2,.16,.5);tl.position.set(x0+i*p+p/2,2.3,0);S.T0.add(tl);S.cell.push(tl);}
 S.mb=marble(PQ.el,.18,2.8);S.T0.add(S.mb);S.wv=Beads(S.T0,240,.055,PQ.wave);
 S.da=Sol(2,.07,.07,0x00e5ff,1,.9);S.da.position.set(x0+1,.9,1.3);S.T0.add(S.da);S.db=Sol(.8,.07,.07,0xff9800,1,.9);S.db.position.set(x0+2.4,.9,1.3);S.T0.add(S.db);
 S.dv=Sol(.07,1.4,.07,0xffeb3b,1,.9);S.dv.position.set(x0+2.9,-.3,1.3);S.T0.add(S.dv);S.dp=Sol(p,.07,.07,0xe21bd0,1,.9);S.dp.position.set(x0+p/2,-1.75,1.3);S.T0.add(S.dp);
 S.la=LB(S.T0,'a','#7df9ff',.6,x0+1,1.3,1.3);S.lb=LB(S.T0,'b','#ffc266',.6,x0+2.4,1.3,1.3);S.lv=LB(S.T0,'V₀','#fff176',.6,x0+3.5,.2,1.3);S.lp=LB(S.T0,'a + b','#f0abfc',.6,x0+p/2,-2.1,1.3);
 S.sh=Sol(2.8,2.6,1.6,0xffffff,.0,.3);S.sh.position.set(x0+p*1.5,2.3,0);S.T0.add(S.sh);
 S.col=[];const Nn=240,xm=3*Math.PI+.4,dx=xm/Nn;for(let i=0;i<Nn;i++){const y0=-1.8+.0735*(i*dx)**2,y1=-1.8+.0735*((i+1)*dx)**2;const m=Sol(1.8,1,1.8,PQ.ok,.9,.8);m.geometry.translate(0,.5,0);m.position.y=y0;m.scale.y=Math.max(.004,y1-y0);S.T1.add(m);S.col.push(m);}
 S.ring=new THREE.Mesh(new THREE.TorusGeometry(1.25,.05,10,48),new THREE.MeshBasicMaterial({color:0xffffff}));S.ring.rotation.x=Math.PI/2;S.T1.add(S.ring);S.lastP=-1;S.xm=xm;S.dx=dx;S.ly=x=>-1.8+.0735*x*x;return S;},
update(S,u,t){const cur=curOf(['b2_1','b2_2','b2_3','b2_4','b2_5','b2_6','b2_7','b2_8','b2_9','b2_10']);const n=+cur.split('_')[1];
 S.T0.visible=n<=5;S.T1.visible=n>=6;
 if(n<=5){const x0=-7;S.da.visible=S.db.visible=S.dv.visible=S.dp.visible=S.la.visible=S.lb.visible=S.lv.visible=S.lp.visible=n===2;
  const wv=n>=3,bl=n>=4;S.wv.forEach((m,i)=>{m.visible=wv;if(!wv)return;const x=-7+i*14/239,env=kpEnv(x);let y;if(n===3)y=2.3+.6*env*Math.cos(2.2*x);else y=2.3+.6*env*Math.cos(2.2*x-t*2.2);m.position.set(x,y,0);const well=env>.999;bcol(m,well?PQ.wave:PQ.wave2);});
  S.cell.forEach((c,i)=>{c.visible=bl;});S.sh.visible=n===5;
  if(n===5){const k=K('b2_5',.15,.85),pp=2.8;S.sh.position.x=-7+pp*1.5+pp*easeInOut(k);S.sh.material.opacity=.4;S.sh.material.color.setHex(0xffffff);}
  const tt=(t*.35)%1;const mx=-6+tt*12;const inB=((mx+7)%2.8)>2;S.mb.position.set(mx,-.85,0);plainGlow(S.mb);setMarble(S.mb,n===1?(inB?.35:1):(n===2?1:0));
  if(n===1)stat('giếng · rào · giếng · rào …','mô hình Kronig–Penney: thế tuần hoàn',NA('b2_1',.3,.45,.97,1));
  if(n===2)stat('chu kỳ a + b','rào cao V₀, electron bị liên kết (E < V₀)',NA('b2_2',.5,.62,.97,1));
  if(n===3){pin(0,V3(-4.5,2.9,.3),'trong giếng','sóng dao động','',NA('b2_3',.2,.3,.97,1),-20,-80);pin(1,V3(-2.5,2.0,.3),'trong rào','tắt dần theo hàm mũ','amber',NA('b2_3',.5,.6,.97,1),40,-80);}
  if(n===4)stat('ψ = u(x) · e^(jkx)','sóng phẳng × hàm tuần hoàn của mạng (định lý Bloch)',NA('b2_4',.5,.62,.97,1));
  if(n===5)stat('dời đi 1 ô → chỉ đổi pha','độ lớn |ψ|² giữ nguyên ở mọi ô',NA('b2_5',.3,.42,.97,1));return;}
 let P=12;if(n===8){const k=K('b2_8',.05,.95);P=k<.35?lerp(0,1,k/.35):k<.7?lerp(1,12,(k-.35)/.35):lerp(12,60,(k-.7)/.3);}if(n===10)P=8;
 const Pq=Math.round(P*20)/20;if(Pq!==S.lastP){S.lastP=Pq;S.col.forEach((m,i)=>{const x=(i+.5)*S.dx;const ok=kpAllowed(Pq,x);const c=ok?PQ.ok:0x3b0a6d;m.material.color.setHex(c);m.material.emissive.setHex(ok?0x00c853:0x7a1fd0);m.material.emissiveIntensity=ok?.55:.12;m.material.opacity=ok?.92:.3;m.material.depthWrite=ok;});}
 S.ring.visible=n===6||n===7;
 if(n===6||n===7){const k=n===6?K('b2_6',.15,1):K('b2_7',0,.3)*0+1;const xr=n===6?.4+k*(3*Math.PI):3*Math.PI;S.ring.position.y=S.ly(xr);const ok=kpAllowed(12,xr);S.ring.material.color.setHex(ok?PQ.ok:PQ.no);}
 if(n===6)stat('P·sin(αa)/(αa) + cos(αa) = cos(ka)','vế phải chỉ từ −1 đến +1',NA('b2_6',.5,.62,.97,1));
 if(n===7){S.ring.visible=false;pin(0,V3(0,S.ly(2.92)+.1,.9),'dải cho phép','vế trái ∈ [−1, 1]','',NA('b2_7',.15,.28,.97,1),70,-90);pin(1,V3(0,S.ly(4.3),.9),'vùng cấm','không có trạng thái','violet',NA('b2_7',.4,.55,.97,1),-120,-60);}
 if(n===8)stat('P = '+P.toFixed(P<10?1:0),P<2?'rào yếu → gần như electron tự do':P<20?'rào mạnh dần → dải co lại, vùng cấm mở':'rào rất mạnh → mỗi dải thành một vạch',NA('b2_8',.1,.2,.97,1));
 if(n===9){pin(0,V3(0,S.ly(2.92)+.05,.9),'dải 1: ΔE = 0,558 eV','','',NA('b2_9',.25,.4,.97,1),80,-90);pin(1,V3(0,S.ly(5.85),.9),'dải 2: ΔE = 2,152 eV','rộng gấp ~4 lần','amber',NA('b2_9',.5,.65,.97,1),-130,-60);stat('P = 12 · a = 4,2 Å','năng lượng càng cao → dải càng rộng',NA('b2_9',.1,.2,.97,1));}
 if(n===10){pin(0,V3(0,S.ly(4.0),.9),'E_g ≈ 3,12 eV','P = 8, a = 4,5 Å, ka = π','violet',NA('b2_10',.45,.6,.97,1),90,-70);stat('P = 8','đỉnh dải 1 → đáy dải 2 = vùng cấm',NA('b2_10',.1,.2,.97,1));}}});
/* ===== b3: phản xạ Bragg, sóng đứng ===== */
ACTS.push({id:'b3',from:'b3_1',to:'b3_3',
cam:CK([['b3_1',[-7,2.2,13],[0,1.6,0],[0,3,14],[0,1.8,0],42],['b3_2',[0,3,14],[0,1.8,0],[5,2.6,12],[0,1.6,0],42],['b3_3',[3,2.6,15],[0,1.6,0],[0,2.8,15],[0,1.6,0],42]]),
build(g){const S={};S.ion=[];for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.4,20,14),new THREE.MeshStandardMaterial({color:PQ.ion,emissive:PQ.ion,emissiveIntensity:.35}));m.position.set(-7+i*2,-1,0);g.add(m);S.ion.push(m);LB(g,'+','#fff',.5,-7+i*2,-1,.45);}
 S.w1=Beads(g,160,.06,PQ.wave);S.w2=Beads(g,160,.06,0x00e5ff);S.w3=Beads(g,160,.06,0xffffff);
 S.b1=[];S.b2=[];for(let i=0;i<140;i++){const x=-7+i*.1;const m1=Sol(.09,1,.5,PQ.lime,.95,.7);m1.geometry.translate(0,.5,0);m1.position.set(x,0,0);g.add(m1);S.b1.push(m1);const m2=Sol(.09,1,.5,PQ.viol,.95,.7);m2.geometry.translate(0,.5,0);m2.position.set(x,2.2,0);g.add(m2);S.b2.push(m2);}
 S.gp=Sol(.1,2.2,.1,0xffffff,1,.9);S.gp.position.set(-7.6,0,0);g.add(S.gp);S.gl=LB(g,'E_g','#fff',.8,-8.4,1.1,0);
 S.l1=LB(g,'dồn tại ion → thấp','#c8ff7a',.5,0,-.15,1.6);S.l2=LB(g,'giữa hai ion → cao','#e0a8ff',.5,0,4.1,1.6);
 S.ar=Arrow(0xffffff);S.ar.position.set(-3,1.2,1);g.add(S.ar);S.vl=LB(g,'v = 0','#ffffff',.8,0,3.5,0);return S;},
update(S,u,t){const cur=curOf(['b3_1','b3_2','b3_3']);const n=+cur.split('_')[1];const A=n===1;
 const k1=K('b3_1',.05,.5),k2=K('b3_1',.5,.8);
 S.w1.forEach((m,i)=>{const x=-7+i*14/159;m.visible=A&&k2<.5;m.position.set(x,2.9+.45*Math.cos(Math.PI*x/2*1-t*3),0);});
 S.w2.forEach((m,i)=>{const x=-7+i*14/159;m.visible=A&&k2<.5&&k1>.2;m.position.set(x,1.3+.45*Math.cos(Math.PI*x/2*1+t*3),0);});
 S.w3.forEach((m,i)=>{const x=-7+i*14/159;m.visible=A&&k2>=.5;m.position.set(x,2.1+.9*Math.cos(Math.PI*x/2)*Math.cos(t*3),0);});
 S.b1.forEach((m,i)=>{const x=-7+i*.1;m.visible=!A;m.scale.y=.05+1.2*Math.pow(Math.cos(Math.PI*x/2),2);});
 S.b2.forEach((m,i)=>{const x=-7+i*.1;m.visible=!A;m.scale.y=.05+1.2*Math.pow(Math.sin(Math.PI*x/2),2);});
 S.gp.visible=S.gl.visible=S.l1.visible=S.l2.visible=n===2;S.gp.position.set(-7.6,.6,0);S.gp.scale.y=2.2;S.ar.visible=S.vl.visible=n===3;
 if(n===3){const k=K('b3_3',.15,.7);S.ar.setLen(Math.max(.05,2.4*(1-easeInOut(k))));S.vl.visible=k>.8;}
 if(n===1)stat('Bragg: λ = 2a/n','sóng phải + sóng trái = sóng đứng',NA('b3_1',.3,.42,.97,1));
 if(n===2)stat('khe năng lượng = E_g','hai sóng đứng, hai mức năng lượng khác nhau',NA('b3_2',.5,.62,.97,1));
 if(n===3)stat('sóng đứng → v = 0 ở mép vùng','sóng chạy lệch khỏi mép: phản xạ không hoàn toàn',NA('b3_3',.5,.62,.97,1));}});
