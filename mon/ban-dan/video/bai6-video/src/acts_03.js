/* ===== b6: ion hóa, đóng băng ===== */
function ChairBox(g){const S={yc:2,yd:1.4,x0:-5,x1:5};S.cb=glass(10,.18,2.6,0x38bdf8,.3);S.cb.position.set(0,S.yc+.09,0);g.add(S.cb);S.st=glass(10,.16,2.6,0xfbbf24,.35);S.st.position.set(0,S.yd,0);g.add(S.st);LB(g,'dải dẫn','#7dd3fc',.5,-4,S.yc+.7,1.4);LB(g,'mức donor (ghế)','#fcd34d',.5,-3.6,S.yd-.5,1.4);S.m=M(g,120,COL.e,.11,2.6);S.dl=Dial(g,6.6,.4,0);S.dll=LB(g,'nhiệt độ','#e2e8f0',.5,6.6,1.8,0);
 S.set=(r,t,minOne)=>{let k=Math.round(r*120);if(minOne&&r>0)k=Math.max(1,k);S.m.forEach((m,i)=>{if(i<k){m.position.set(-4.5+(i%20)*.47,S.yd+.25+Math.sin(t*3+i)*.02,(Math.floor(i/20)-2.5)*.36);}else{m.position.set(-4.7+rnd(i,1)*9.4+Math.sin(t*2+i)*.2,S.yc+.4+rnd(i,2)*1.2+Math.sin(t*3+i)*.08,(rnd(i,3)-.5)*2.2);}plainGlow(m);setMarble(m,1);});return k;};return S;}
ACTS.push({id:'b6',from:'b6_1',to:'b6_6',
cam:CK([['b6_1',[0,3.2,11.5],[0,1.4,0],[0,3.2,11.5],[0,1.4,0]],['b6_2',[0,3.2,11.5],[0,1.4,0],[0,3.2,11.5],[0,1.4,0]],['b6_3',[0,3.2,11.5],[0,1.4,0],[0,3.2,11.5],[0,1.4,0]],['b6_4',[0,3.2,11.5],[0,1.4,0],[0,3.2,11.5],[0,1.4,0]],['b6_5',[0,3.2,11.5],[0,1.4,0],[0,3.2,11.5],[0,1.4,0]],['b6_6',[0,3.2,11.5],[0,1.4,0],[0,3.2,11.5],[0,1.4,0]]]),
build(g){const S={};S.C=ChairBox(g);return S;},
update(S,u,t){const C=S.C;const cur=curOf(['b6_1','b6_2','b6_3','b6_4','b6_5','b6_6']);let r=0,hand=1.1,mo=false;
 if(cur==='b6_1')r=.12;if(cur==='b6_2')r=.0041,mo=true;if(cur==='b6_3')r=0;if(cur==='b6_4'){const p=easeInOut(K('b6_4',.15,.8));r=p;hand=1.1-p*2.2;}if(cur==='b6_5'){r=.039;mo=true;}if(cur==='b6_6'){const p=easeInOut(K('b6_6',.2,.8));r=.1*p;hand=1.1-p*1.1;}
 const k=C.set(r,t,mo);C.dl.hand.rotation.z=hand;
 if(cur==='b6_1')stat('kẹt lại = 1 / [1 + N_c/(2N_d) · e^(−(E_c−E_d)/kT)]','năng lượng ion hóa càng nhỏ, donor càng dễ nhả',NA('b6_1',.45,.6,.95,1));
 if(cur==='b6_2'){pin(0,V3(-4.5,C.yd+.3,0),'chỉ 1/247 còn kẹt','≈ 0,41%','amber',NA('b6_2',.55,.7,.95,1),40,-90);stat('0,41% kẹt · hơn 99,5% đã lên dải dẫn','P trong Si · N_d = 10¹⁶ · 300 K',NA('b6_2',.72,.82,.97,1));}
 if(cur==='b6_3')stat('ion hóa hoàn toàn → n₀ ≈ N_d, p₀ ≈ N_a','quanh nhiệt độ phòng, số hạt tải gần như không đổi',NA('b6_3',.5,.65,.95,1));
 if(cur==='b6_4')stat('đóng băng: n₀ ≈ 0 · E_F nằm trên E_d','electron nằm yên trên ghế donor, dải dẫn trống rỗng',NA('b6_4',.5,.65,.95,1));
 if(cur==='b6_5')stat('N_d = 10¹⁷: kẹt 3,9%  (10¹⁶: 0,41%)','pha càng nặng, donor càng khó nhả hết',NA('b6_5',.45,.6,.95,1));
 if(cur==='b6_6')stat('90% acceptor ion hóa → T ≈ 193 K  (−80 °C)','dò nghiệm thử và sai · thấp hơn phòng cả trăm độ',NA('b6_6',.65,.78,.97,1));
}});

/* ===== b7: bù trừ ===== */
function Beam(g){const H=new THREE.Group();g.add(H);const G=new THREE.Group();H.add(G);const pv=cyl(.3,.6,1.4,0x64748b,{metalness:.4});pv.position.set(0,.7,0);H.add(pv);G.position.y=1.5;G.pl=box(10,.2,2.6,0x94a3b8,{metalness:.4});G.add(G.pl);G.ce=M(G,14,COL.e,.15,2.8);G.ph=M(G,14,HOLE,.15,2.8);G.na=[];G.nd=[];for(let i=0;i<14;i++){const a=Dopant(G,0xc084fc,.22),d=Dopant(G,0xfbbf24,.22);G.na.push(a);G.nd.push(d);}G.l1=LB(G,'điện tích ÂM: n₀ + N_a⁻','#d8b4fe',.55,-2.6,-.15,1.5);G.l2=LB(G,'điện tích DƯƠNG: p₀ + N_d⁺','#fde68a',.55,2.6,-.15,1.5);
 G.set=(nd,na,n,p,t)=>{const place=(arr,list,side)=>{};let li=0;const L=[],R=[];for(let i=0;i<n;i++)L.push(['e',i]);for(let i=0;i<na;i++)L.push(['a',i]);for(let i=0;i<p;i++)R.push(['p',i]);for(let i=0;i<nd;i++)R.push(['d',i]);
  G.ce.forEach(m=>m.visible=false);G.ph.forEach(m=>m.visible=false);G.na.forEach(m=>m.visible=false);G.nd.forEach(m=>m.visible=false);
  const put=(list,sx)=>list.forEach((it,j)=>{const x=sx*(.8+(j%5)*.7),z=(Math.floor(j/5)-1)*.0+(Math.floor(j/5)%2?.5:-.5),y=.35+Math.floor(j/10)*.4;const o=it[0]==='e'?G.ce[it[1]]:it[0]==='p'?G.ph[it[1]]:it[0]==='a'?G.na[it[1]]:G.nd[it[1]];o.visible=true;o.position.set(x,y+Math.sin(t*3+j)*.03,z);if(it[0]==='e'||it[0]==='p'){plainGlow(o);setMarble(o,1);}else o.rotation.y=t*1.5;});put(L,-1);put(R,1);};H.set=G.set;return H;}
ACTS.push({id:'b7',from:'b7_1',to:'b7_6',
cam:CK([['b7_1',[0,5.5,10],[0,.6,0],[0,5.2,9.5],[0,.6,0]],['b7_2',[0,3.4,11],[0,1.2,0],[0,3.4,11],[0,1.2,0]],['b7_3',[0,3.4,11],[0,1.2,0],[0,3.4,11],[0,1.2,0]],['b7_4',[0,3.4,11],[0,1.2,0],[0,3.4,11],[0,1.2,0]],['b7_5',[0,3.4,11],[0,1.2,0],[0,3.4,11],[0,1.2,0]],['b7_6',[0,3.4,11],[0,1.2,0],[0,3.4,11],[0,1.2,0]]]),
build(g){const S={};S.A=SUB(g);const sl=box(11,.15,6,0x1e293b);sl.position.y=-.05;S.A.add(sl);S.dn=[];S.ac=[];for(let j=0;j<5;j++)for(let i=0;i<6;i++){const d=Dopant(S.A,0xfbbf24,.2);d.position.set(-4+i*1.6,.15,(j-2)*.75);S.dn.push(d);}for(let i=0;i<10;i++){const a=Dopant(S.A,0xc084fc,.24);a.position.set(-3.6+(i%5)*1.8,.15,i<5?-2.8:2.8);S.ac.push(a);}S.em=M(S.A,30,COL.e,.13,2.8);LB(S.A,'300 donor (vàng)','#fcd34d',.55,-3.2,2.2,0);LB(S.A,'100 acceptor (tím)','#d8b4fe',.55,3.2,2.2,3);S.B=Beam(g);return S;},
update(S,u,t){const cur=curOf(['b7_1','b7_2','b7_3','b7_4','b7_5','b7_6']);S.A.visible=cur==='b7_1';S.B.visible=!S.A.visible;
 if(S.A.visible){const rel=easeOut(K('b7_1',.2,.45)),cap=easeInOut(K('b7_1',.55,.85));S.em.forEach((m,i)=>{const d=S.dn[i];let x=d.position.x,y=.4,z=d.position.z;if(rel>0){x+=(rnd(i,1)-.5)*3*rel;y=.4+rnd(i,2)*1.8*rel;z+=(rnd(i,3)-.5)*1.8*rel;}if(i<10){const a=S.ac[i];x=lerp(x,a.position.x,cap);y=lerp(y,.4,cap);z=lerp(z,a.position.z,cap);}m.position.set(x+Math.sin(t*2+i)*.08*(1-cap*(i<10)),y,z);plainGlow(m);setMarble(m,1);});S.dn.forEach(d=>d.rotation.y=t);
  stat('300 − 100 = 200 electron tự do','acceptor nuốt bớt electron của donor',NA('b7_1',.78,.88,.97,1));}
 else{let nd=6,na=2,n=4,p=0;if(cur==='b7_6'){const k=easeInOut(K('b7_6',.15,.7));nd=Math.round(lerp(6,3,k));na=3;p=Math.round(lerp(0,3,k));n=p+nd-na;}
  S.B.set(nd,na,n,p,t);S.B.rotation.z=Math.sin(t*1.3)*.012;
  if(cur==='b7_2')stat('n₀ + N_a⁻ = p₀ + N_d⁺','tinh thể tổng thể luôn trung hòa — cán cân luôn cân',NA('b7_2',.55,.7,.95,1));
  if(cur==='b7_3')stat('n₀ = (N_d−N_a)/2 + √[((N_d−N_a)/2)² + nᵢ²]','phương trình bậc hai, lấy nghiệm dương',NA('b7_3',.4,.55,.95,1));
  if(cur==='b7_4')stat('(a) n₀ ≈ 10¹⁶, p₀ = 2,25×10⁴   (b) n₀ ≈ 3×10¹⁵, p₀ = 7,5×10⁴','p₀ = nᵢ² / n₀',NA('b7_4',.45,.6,.95,1));
  if(cur==='b7_5')stat('|N_d − N_a| ≫ nᵢ  ⟹  n₀ ≈ N_d − N_a','nᵢ ~ 10¹⁰ còn pha tạp thường ≥ 10¹⁴',NA('b7_5',.45,.6,.95,1));
  if(cur==='b7_6')stat('N_d = N_a  ⟹  n₀ = p₀ = nᵢ','bù trừ hoàn toàn → về lại bán dẫn thuần',NA('b7_6',.6,.75,.95,1));}
}});
