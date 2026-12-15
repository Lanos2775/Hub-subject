function F12(eta){let s=0;const N=400,X=40;for(let i=0;i<N;i++){const x=(i+.5)*X/N;s+=Math.sqrt(x)/(1+Math.exp(x-eta));}return s*X/N;}
function Chairs(g,n,y,col,x0=-4,x1=4,z=0){const a=[];for(let i=0;i<n;i++){const c=box(.5,.14,.5,col,{metalness:.2});c.position.set(n>1?lerp(x0,x1,i/(n-1)):0,y,z+(i%2?.35:-.35));g.add(c);a.push(c);}return a;}
function Seat(g,x,n,col,label){const G=new THREE.Group();G.position.set(x,0,0);g.add(G);const b=box(n*.9+.4,.2,1.2,col,{metalness:.2});b.position.y=0;G.add(b);G.sl=[];for(let i=0;i<n;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.3,.04,8,28),new THREE.MeshBasicMaterial({color:0xe2e8f0}));r.rotation.x=Math.PI/2;r.position.set((i-(n-1)/2)*.9,.15,0);G.add(r);G.sl.push(r);}G.m=marble(COL.e,.2,3.2);G.add(G.m);LB(G,label,'#e2e8f0',.55,0,1.8,0);return G;}

/* ===== b3: Fermi–Dirac ===== */
ACTS.push({id:'b3',from:'b3_1',to:'b3_5',
cam:CK([['b3_1',[0,4.5,9],[0,.8,0],[0,4.2,8.5],[0,.8,0]],['b3_2',[0,3.2,11],[0,1.4,0],[0,3.2,11],[0,1.4,0]],['b3_3',[0,3.2,11],[0,1.4,0],[0,3.2,11],[0,1.4,0]],['b3_4',[0,3.2,11],[0,1.4,0],[0,3.2,11],[0,1.4,0]],['b3_5',[0,3.2,11],[0,1.4,0],[0,3.2,11],[0,1.4,0]]]),
build(g){const S={};S.A=SUB(g);S.seats=[];for(let i=0;i<12;i++){const c=box(.7,.1,.7,0x475569,{metalness:.2});c.position.set((i%6-2.5)*1.2,0,(Math.floor(i/6)-.5)*1.4);S.A.add(c);S.seats.push(c);}S.am=M(S.A,12,COL.e,.2,3);S.gh=M(S.A,12,0xf43f5e,.2,2.2);S.gh.forEach(m=>{m.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.45;}});});LB(S.A,'mỗi ghế chỉ 1 electron (Pauli)','#e2e8f0',.6,0,3.2,0);S.gl=LB(S.A,'Boltzmann vẫn nhồi thêm (bóng đỏ)','#fda4af',.55,0,2.5,0);
 S.B=SUB(g);S.t1=tower(1,0x38bdf8,.9);S.t1.position.set(-3.2,0,0);S.t2=tower(1,0xfbbf24,.9);S.t2.position.set(-.2,0,0);S.B.add(S.t1,S.t2);LB(S.B,'Fermi–Dirac (đúng)','#7dd3fc',.6,-3.2,-.7,0);LB(S.B,'Boltzmann','#fcd34d',.6,-.2,-.7,0);S.rl=box(.12,4.1,.12,0x64748b);S.rl.position.set(4,2.1,0);S.B.add(S.rl);S.cbp=glass(2.4,.12,2,0x38bdf8,.35);S.cbp.position.set(4,0,0);S.B.add(S.cbp);LB(S.B,'đáy dải dẫn','#7dd3fc',.5,4,-.55,0);S.fp=fermiPlane(2.6,2,0);S.fp.position.x=4;S.B.add(S.fp);S.fl=LB(S.B,'mức Fermi','#fde68a',.5,5.9,0,0);return S;},
update(S,u,t){const cur=curOf(['b3_1','b3_2','b3_3','b3_4','b3_5']);S.A.visible=cur==='b3_1';S.B.visible=!S.A.visible;
 if(S.A.visible){const f=easeOut(K('b3_1',.2,.55)),gh=easeOut(K('b3_1',.62,.95));const n=Math.round(12*f);S.am.forEach((m,i)=>{m.visible=i<n;const c=S.seats[i];m.position.set(c.position.x,.3+Math.abs(Math.sin(t*3+i))*.03,c.position.z);plainGlow(m);setMarble(m,1);});S.gh.forEach((m,i)=>{const k=Math.round(12*gh);m.visible=i<k;const c=S.seats[i];m.position.set(c.position.x+.1,.75+Math.sin(t*2+i)*.04,c.position.z);plainGlow(m);setMarble(m,1);});S.gl.visible=gh>.1;}
 else{let eta=0;if(cur==='b3_2')eta=lerp(-3,3,easeInOut(K('b3_2',.15,.9)));if(cur==='b3_3')eta=0;if(cur==='b3_4')eta=2;if(cur==='b3_5')eta=-3.5;
  const fd=1.128*F12(eta),bo=Math.exp(eta);S.t1.scale.y=Math.max(.05,Math.min(3.9,fd*.28));S.t2.scale.y=Math.max(.05,Math.min(3.9,bo*.28));S.fp.position.y=eta*.5;S.fl.position.y=eta*.5+.3;
  if(cur==='b3_2')stat('Boltzmann đoán lố khi mực nước chui vào dải','Fermi–Dirac bị Pauli kìm lại',NA('b3_2',.6,.75,.95,1));
  if(cur==='b3_3')stat('n₀ = (2/√π) N_c F½(η_F)','η_F = vị trí mực nước theo đơn vị kT, tính từ đáy dải dẫn',NA('b3_3',.5,.65,.95,1));
  if(cur==='b3_4'){stat('η_F = 2: đúng 8,5×10¹⁹ · Boltzmann 2,1×10²⁰','Boltzmann lố khoảng 2,5 lần',NA('b3_4',.5,.65,.95,1));}
  if(cur==='b3_5'){stat('η_F = −3,5: lệch chỉ ~1%','cách mép dải ≥ 3kT thì cứ dùng Boltzmann',NA('b3_5',.35,.5,.95,1));}}
}});

/* ===== b4: suy biến / không suy biến ===== */
ACTS.push({id:'b4',from:'b4_1',to:'b4_4',
cam:CK([['b4_1',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]],['b4_2',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]],['b4_3',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]],['b4_4',[0,3.5,13],[0,1.4,0],[0,3.8,13.5],[0,1.4,0]]]),
build(g){const S={};S.G=SUB(g);S.B=BandStage(S.G);S.ch=Chairs(S.G,16,S.B.yc-.35,0xfbbf24,-4.5,4.5,0);S.band=glass(10,.4,2.4,0xfbbf24,.35);S.band.position.set(0,S.B.yc-.1,0);S.G.add(S.band);S.bl=LB(S.G,'dải tạp chất (chồng lên dải dẫn)','#fcd34d',.5,0,S.B.yc+1.9,1.3);S.dl=Dial(S.G,6.2,1.5,0);S.ar=VArrow(S.G,0xfbbf24,-5.3,0,1.3);S.al=LB(S.G,'≥ 3kT','#fde68a',.5,-5.3,0,1.3);
 S.O=SUB(g);S.os=Orbs(S.O,['Tiếp xúc ohmic','Cực nguồn','Cực máng','Thân linh kiện: không suy biến'],0x4ade80);return S;},
update(S,u,t){const cur=curOf(['b4_1','b4_2','b4_3','b4_4']);S.G.visible=cur!=='b4_4';S.O.visible=cur==='b4_4';
 if(S.G.visible){const deg=cur!=='b4_1';const k=cur==='b4_2'?easeInOut(K('b4_2',.1,.6)):(cur==='b4_1'?0:1);const f=lerp(.58,1.08,k);S.B.set(f,t,cur==='b4_1'?4:Math.round(4+22*k),cur==='b4_1'?3:0);
  S.ch.forEach((c,i)=>{const sp=cur==='b4_1'?(i%2?0:1):1;c.visible=!!sp;c.position.x=lerp(-4.5+ (i%2?0:0)+ i*.6 - i*.6, -4.5+i*9/15,1);if(cur==='b4_1')c.position.x=-4.5+i*9/15;else c.position.x=lerp(-4.5+i*9/15,-4.5+i*9/15*.999,1);});
  if(cur==='b4_1'){S.ch.forEach((c,i)=>{c.visible=i%3===0;});}
  S.band.visible=S.bl.visible=deg;S.band.material.opacity=.35*k;S.ar.visible=S.al.visible=cur==='b4_1';S.ar.position.set(-5.3,S.B.yv+f*(S.B.yc-S.B.yv)+.1+.5,1.3);S.ar.setLen(.1);S.al.position.set(-5.3,S.B.yv+f*(S.B.yc-S.B.yv)+1.0,1.3);S.dl.hand.rotation.z=cur==='b4_3'?Math.sin(t*1.2)*.08:1;
  if(cur==='b4_1')stat('không suy biến: E_F cách mép dải ≥ 3kT','Boltzmann dùng tốt · nᵢ² còn đúng',NA('b4_1',.55,.7,.95,1));
  if(cur==='b4_2')stat('suy biến: pha ≳ N_c, E_F nằm trong dải','phải dùng Fermi–Dirac · n₀p₀ ≠ nᵢ²',NA('b4_2',.6,.75,.95,1));
  if(cur==='b4_3')stat('Si: > 3×10¹⁷ Boltzmann lệch · ≳ 3×10¹⁹ suy biến','dẫn như kim loại, độ dẫn gần như không đổi theo nhiệt độ',NA('b4_3',.45,.6,.95,1));}
 if(S.O.visible){S.os.forEach((o,i)=>{const k=easeOut(K('b4_4',.2+i*.14,.35+i*.14));o.material.emissiveIntensity=k*1.3;o.scale.setScalar(1+k*.25);});}
}});

/* ===== b5: donor, acceptor ===== */
ACTS.push({id:'b5',from:'b5_1',to:'b5_5',
cam:CK([['b5_1',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]],['b5_2',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]],['b5_3',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]],['b5_4',[0,2.8,8],[0,.6,0],[0,2.8,8],[0,.6,0]],['b5_5',[0,3,10.5],[0,.7,0],[0,3,10.5],[0,.7,0]]]),
build(g){const S={};S.G=SUB(g);S.B=BandStage(S.G);const yd=S.B.yc-.45,ya=S.B.yv+.45;S.cd=Chairs(S.G,8,yd,0xfbbf24,-4,4,0);S.ca=Chairs(S.G,8,ya,0xc084fc,-4,4,0);S.dm=M(S.G,8,COL.e,.14,3);S.ap=M(S.G,8,COL.e,.14,3);S.hp=M(S.G,8,HOLE,.12,3);S.pl=[];for(let i=0;i<8;i++){const p=LB(S.G,'+','#fde68a',.7,S.cd[i].position.x,yd+.55,S.cd[i].position.z);S.pl.push(p);}S.mn=[];for(let i=0;i<8;i++){const p=LB(S.G,'−','#d8b4fe',.7,S.ca[i].position.x,ya-.6,S.ca[i].position.z);S.mn.push(p);}S.l1=LB(S.G,'mức donor E_d (chiếc ghế)','#fcd34d',.5,-3,yd-.7,1.4);S.l2=LB(S.G,'mức acceptor E_a','#d8b4fe',.5,-3,ya+.7,1.4);
 S.Q=SUB(g);S.s1=Seat(S.Q,-3,2,0xfbbf24,'donor: 2 chỗ, chứa tối đa 1 → hệ số ½');S.s2=Seat(S.Q,3,4,0xc084fc,'acceptor: 4 chỗ → g = 4');return S;},
update(S,u,t){const cur=curOf(['b5_1','b5_2','b5_3','b5_4','b5_5']);const q=cur==='b5_4'||cur==='b5_5';S.G.visible=!q;S.Q.visible=q;
 if(S.G.visible){const B=S.B;const jump=cur==='b5_2'?easeInOut(K('b5_2',.25,.85)):(cur==='b5_1'?0:(cur==='b5_3'?1:0));const acc=cur==='b5_3'?easeInOut(K('b5_3',.25,.85)):0;const showD=true,showA=cur==='b5_3';
  const nj=Math.round(8*jump);B.set(.6,t,cur==='b5_2'?nj:(cur==='b5_3'?8:0),0);B.fp.visible=B.fl.visible=false;
  S.dm.forEach((m,i)=>{const c=S.cd[i];const j=i<nj||cur==='b5_3';const p=cur==='b5_2'?cl(jump*8-i,0,1):(cur==='b5_3'?1:0);m.visible=cur!=='b5_3';m.position.set(c.position.x,c.position.y+.25+(B.yc+.5-c.position.y-.25)*easeOut(p)+Math.sin(t*3+i)*.03,c.position.z);plainGlow(m);setMarble(m,1);});
  S.pl.forEach((l,i)=>{l.visible=(cur==='b5_2'&&i<nj)||cur==='b5_3';});
  S.cd.forEach(c=>c.visible=true);S.ca.forEach((c,i)=>c.visible=showA);S.mn.forEach((l,i)=>{l.visible=showA&&i<Math.round(8*acc);});S.l2.visible=showA;S.l1.visible=true;
  S.ap.forEach((m,i)=>{const c=S.ca[i];const p=cl(acc*8-i,0,1);m.visible=showA&&p>0;m.position.set(c.position.x,lerp(B.yv-.3,c.position.y+.25,easeOut(p)),c.position.z);plainGlow(m);setMarble(m,1);});S.hp.forEach((m,i)=>{const p=cl(acc*8-i,0,1);m.visible=showA&&p>.6;m.position.set(S.ca[i].position.x,B.yv-.4-(i%2)*.3,S.ca[i].position.z+.5);plainGlow(m);setMarble(m,1);});
  if(cur==='b5_2')stat('donor nhả electron → thành ion dương','E_c − E_d = 0,045 eV (P trong Si)',NA('b5_2',.55,.7,.95,1));
  if(cur==='b5_3')stat('acceptor nhận electron → thành ion âm, để lại lỗ trống','E_a chỉ cao hơn E_v ~0,045 eV',NA('b5_3',.55,.7,.95,1));}
 if(S.Q.visible){const k=cur==='b5_4'?1:1;S.s1.m.position.set(-.45-3,.55+Math.sin(t*3)*.04,0);plainGlow(S.s1.m);setMarble(S.s1.m,1);S.s2.visible=cur==='b5_5';S.s1.position.x=cur==='b5_5'?-3:0;S.s1.m.position.x=S.s1.sl[0].position.x;S.s1.m.position.y=.55+Math.sin(t*3)*.04;S.s2.m.position.set(S.s2.sl[0].position.x,.55+Math.sin(t*3+1)*.04,0);plainGlow(S.s2.m);setMarble(S.s2.m,1);
  if(cur==='b5_4')stat('n_d = N_d / [1 + ½ e^((E_d−E_F)/kT)]','nhận 1 electron rồi thì không nhận thêm — cách đếm trạng thái đổi',NA('b5_4',.5,.65,.95,1));
  if(cur==='b5_5')stat('p_a = N_a / [1 + (1/g) e^((E_F−E_a)/kT)] · g = 4','hai dải lỗ trống nặng + nhẹ chồng nhau tại đỉnh dải hóa trị',NA('b5_5',.4,.55,.95,1));}
}});
