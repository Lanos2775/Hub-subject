function BandStrip(g,col){const a=[];for(let i=0;i<44;i++){const b=glass(.27,.16,2.4,col,.6);b.position.x=-5.5+(i+.5)*.25;g.add(b);a.push(b);}return {update:fn=>{a.forEach(b=>{const x=b.position.x;b.position.y=fn(x);b.rotation.z=Math.atan2(fn(x+.12)-fn(x-.12),.24);});}};}
function FDTowers(g){const S=SUB(g);S.t1=tower(1,0x38bdf8,.9);S.t1.position.set(-3.2,0,0);S.t2=tower(1,0xfbbf24,.9);S.t2.position.set(-.2,0,0);S.add(S.t1,S.t2);LB(S,'Fermi–Dirac (đúng)','#7dd3fc',.6,-3.2,-.7,0);LB(S,'Boltzmann','#fcd34d',.6,-.2,-.7,0);const rl=box(.12,4.1,.12,0x64748b);rl.position.set(4,2.1,0);S.add(rl);const cbp=glass(2.4,.12,2,0x38bdf8,.35);cbp.position.set(4,0,0);S.add(cbp);LB(S,'đáy dải dẫn','#7dd3fc',.5,4,-.55,0);S.fp=fermiPlane(2.6,2,0);S.fp.position.x=4;S.add(S.fp);S.fl=LB(S,'mức Fermi','#fde68a',.5,5.9,0,0);
 S.set=eta=>{const fd=1.128*F12(eta),bo=Math.exp(eta);S.t1.scale.y=Math.max(.05,Math.min(3.9,fd*.28));S.t2.scale.y=Math.max(.05,Math.min(3.9,bo*.28));S.fp.position.y=eta*.5;S.fl.position.y=eta*.5+.3;};return S;}
function Slabs(g){const S=SUB(g);S.sl=[];[-3.2,3.2].forEach((x,k)=>{const s=glass(5.4,2.4,3,0x7dd3fc,.15);s.position.set(x,1.2,0);S.add(s);S.sl.push(s);LB(S,k?'pha đậm: 12 donor':'pha nhạt: 3 donor','#e2e8f0',.55,x,3.1,0);});S.dn=[[],[]];S.el=[M(S,24,COL.e,.1,2.6),M(S,24,COL.e,.1,2.6)];S.hl=[M(S,24,HOLE,.1,2.6),M(S,24,HOLE,.1,2.6)];[3,12].forEach((n,k)=>{for(let i=0;i<n;i++){const d=Dopant(S,0xfbbf24,.16);d.position.set((k?3.2:-3.2)-2.3+rnd(i+k*20,1)*4.6,.25,(rnd(i+k*20,2)-.5)*2.4);S.dn[k].push(d);}});S.dl=Dial(S,0,4.6,0);
 S.set=(p,t)=>{const pairs=Math.round(20*Math.pow(cl(p,0,1),2.2));[3,12].forEach((nd,k)=>{const cx=k?3.2:-3.2;S.el[k].forEach((m,i)=>{const on=i<nd+pairs;m.visible=on&&i<24;m.position.set(cx-2.3+rnd(i,1)*4.6+Math.sin(t*2+i)*.15,.3+rnd(i,2)*1.8,(rnd(i,3)-.5)*2.4);plainGlow(m);setMarble(m,1);});S.hl[k].forEach((m,i)=>{m.visible=i<pairs;m.position.set(cx-2.3+rnd(i+9,1)*4.6+Math.sin(t*2+i)*.15,.3+rnd(i+9,2)*1.8,(rnd(i+9,3)-.5)*2.4);plainGlow(m);setMarble(m,1);});S.dn[k].forEach(d=>d.rotation.y=t);});S.dl.hand.rotation.z=1.2-p*2.4;};return S;}

/* ===== b8: mức Fermi theo pha tạp và nhiệt độ ===== */
const C8=[[0,3.4,10.8],[0,-.2,0]];
ACTS.push({id:'b8',from:'b8_1',to:'b8_7',
cam:CK([['b8_1',C8[0],C8[1],C8[0],C8[1]],['b8_2',C8[0],C8[1],C8[0],C8[1]],['b8_3',C8[0],C8[1],C8[0],C8[1]],['b8_4',C8[0],C8[1],C8[0],C8[1]],['b8_5',C8[0],C8[1],C8[0],C8[1]],['b8_6',C8[0],C8[1],C8[0],C8[1]],['b8_7',[0,4.5,12],[0,1.4,0],[0,4.5,12],[0,1.4,0]]]),
build(g){const S={};S.G=SUB(g);S.B=BandStage(S.G);S.tk=[];for(let i=0;i<8;i++){const c=box(.5,.14,.5,0xfbbf24,{metalness:.2});c.position.set(-4+i*8/7,S.B.yc-.45,i%2?.35:-.35);S.G.add(c);S.tk.push(c);}S.dm=M(S.G,8,COL.e,.14,3);S.dl=Dial(S.G,6.3,.2,0);S.dll=LB(S.G,'nhiệt độ','#e2e8f0',.5,6.3,1.5,0);S.rt=[];for(let i=0;i<8;i++){const r=box(.3,.06,.3,0xfde68a,{emissive:0xfde68a});S.G.add(r);S.rt.push(r);}S.rv=VArrow(S.G,0xfbbf24,-5.4,0,1.3);S.U=Slabs(g);return S;},
update(S,u,t){const cur=curOf(['b8_1','b8_2','b8_3','b8_4','b8_5','b8_6','b8_7']);const B=S.B;S.G.visible=cur!=='b8_7';S.U.visible=cur==='b8_7';
 if(S.G.visible){const temp=cur==='b8_4'||cur==='b8_5'||cur==='b8_6';let f=.5,n=null,p=0,pp=0;B.showEfi=false;
  if(cur==='b8_1')f=.55+.3*easeInOut(K('b8_1',.2,.85));if(cur==='b8_2')f=1-.206/1.12;if(cur==='b8_3')f=.5+.347/1.12;
  S.rt.forEach(r=>r.visible=false);S.rv.visible=false;
  if(cur==='b8_2'||cur==='b8_3'){const y0=B.yv+f*(B.yc-B.yv),y1=cur==='b8_2'?B.yc:(B.yv+.5*(B.yc-B.yv));const lo=Math.min(y0,y1),hi=Math.max(y0,y1);const k=easeOut(K(cur,.15,.55));const ticks=cur==='b8_2'?8:12;S.rt.forEach((r,i)=>{r.visible=i<Math.round(8*k);r.position.set(-5.4,lo+(i+.5)*(hi-lo)/8,1.3);});S.rv.visible=false;B.showEfi=cur==='b8_3';}
  if(temp){pp=cur==='b8_4'?.3*K('b8_4',.1,.95):cur==='b8_5'?.3+.4*K('b8_5',.1,.95):.7+.3*K('b8_6',.1,.95);
   if(pp<.3){f=.93;n=Math.round(8*pp/.3);p=0;}else if(pp<.7){f=lerp(.9,.82,(pp-.3)/.4);n=8;p=0;}else{const q=(pp-.7)/.3;f=lerp(.82,.5,easeInOut(q));n=Math.round(8+18*q);p=Math.round(18*q);}
   B.showEfi=pp>.7;S.dl.hand.rotation.z=1.2-pp*2.4;}
  B.set(f,t,temp?n:null,temp?p:null);B.efi.visible=B.el.visible=B.showEfi;
  S.tk.forEach(c=>c.visible=temp);S.dm.forEach((m,i)=>{m.visible=temp&&i>=(n==null?0:n);const c=S.tk[i];m.position.set(c.position.x,c.position.y+.25,c.position.z);plainGlow(m);setMarble(m,1);});
  if(!temp)S.dl.hand.rotation.z=.4;
  if(cur==='b8_1')stat('E_c − E_F = kT ln[N_c/(N_d−N_a)]','tăng donor → mực nước dâng sát dải dẫn',NA('b8_1',.5,.65,.95,1));
  if(cur==='b8_2')stat('E_c − E_F = 0,206 eV ≈ 8kT','> 3kT nên không suy biến, Boltzmann dùng tốt',NA('b8_2',.6,.75,.95,1));
  if(cur==='b8_3')stat('E_F − E_Fi = 0,347 eV','so với vạch chuẩn giữa vùng cấm',NA('b8_3',.4,.55,.95,1));
  if(cur==='b8_4')pin(0,V3(-4,B.yc-.45,.4),'đóng băng: electron kẹt trên ghế','n₀ nhỏ, tăng nhanh theo T','',NA('b8_4',.5,.62,.95,1),30,-90);
  if(cur==='b8_5')stat('ngoại lai: n₀ ≈ N_d − N_a  (phẳng)','donor chỉ có bấy nhiêu electron để cho',NA('b8_5',.45,.6,.95,1));
  if(cur==='b8_6')stat('nội tại: n₀ ≈ nᵢ(T) · E_F → E_Fi','hàm mũ thắng thừa số T^(3/2)',NA('b8_6',.55,.7,.95,1));}
 if(S.U.visible){const p=easeInOut(K('b8_7',.15,.92));S.U.set(p,t);stat('nᵢ ≪ N_d−N_a: ngoại lai · nᵢ ≫ N_d−N_a: nội tại','pha càng nặng, chặng phẳng kéo dài lên nhiệt độ cao',NA('b8_7',.55,.7,.95,1));}
}});

/* ===== b9: tiếp xúc, thế nội tại ===== */
ACTS.push({id:'b9',from:'b9_1',to:'b9_4',
cam:CK([['b9_1',[0,2.5,11],[0,1.2,0],[0,2.5,11],[0,1.2,0]],['b9_2',[0,4.2,10.5],[0,.8,0],[0,4.2,10.5],[0,.8,0]],['b9_3',[0,1.5,13],[0,.8,0],[0,1.5,13],[0,.8,0]],['b9_4',[0,3.5,13.5],[0,1.4,0],[0,3.8,14],[0,1.4,0]]]),
build(g){const S={};S.A=SUB(g);S.tl=mkTank(S.A,-3.4,-.5,0,3,3.4,2.2,100,COL.e);S.tr=mkTank(S.A,3.4,-.5,0,3,3.4,2.2,100,COL.e);const pp=cyl(.18,.18,3.8,0x94a3b8,{metalness:.5});pp.rotation.z=Math.PI/2;pp.position.set(0,-.15,0);S.A.add(pp);S.fl=fermiPlane(3.3,2.4,0);S.fr=fermiPlane(3.3,2.4,0);S.fl.position.x=-3.4;S.fr.position.x=3.4;S.A.add(S.fl,S.fr);LB(S.A,'loại N (mực nước cao)','#7dd3fc',.55,-3.4,3.4,0);LB(S.A,'loại P (mực nước thấp)','#fda4af',.55,3.4,3.4,0);
 S.P=SUB(g);const sp=glass(5,2.2,3,0xfb7185,.14);sp.position.set(-2.6,1.1,0);const sn=glass(5,2.2,3,0x38bdf8,.14);sn.position.set(2.6,1.1,0);S.P.add(sp,sn);LB(S.P,'loại P','#fda4af',.6,-2.6,3,0);LB(S.P,'loại N','#7dd3fc',.6,2.6,3,0);S.dp=glass(.1,2.2,3,0xfde047,.3);S.dp.position.y=1.1;S.P.add(S.dp);S.ne=M(S.P,22,COL.e,.1,2.6);S.ph=M(S.P,22,HOLE,.1,2.6);S.nd=[];S.na=[];for(let i=0;i<12;i++){const d=Dopant(S.P,0xfbbf24,.16);d.position.set(.35+i*.4,.2,((i%3)-1)*.9);S.nd.push(d);const a=Dopant(S.P,0xc084fc,.16);a.position.set(-.35-i*.4,.2,((i%3)-1)*.9);S.na.push(a);}S.E=HArrow(S.P,0xfde047,1,3.1);S.E.rotation.y=Math.PI;S.el=LB(S.P,'điện trường nội tại','#fde68a',.55,0,3.6,0);
 S.D=SUB(g);S.rc=BandStrip(S.D,0x38bdf8);S.rv=BandStrip(S.D,0xfb7185);S.f1=fermiPlane(5.5,2.4,0);S.f2=fermiPlane(5.5,2.4,0);S.f1.position.x=2.75;S.f2.position.x=-2.75;S.D.add(S.f1,S.f2);S.vb=VArrow(S.D,0xfbbf24,-6.2,1,1.3);S.l1=LB(S.D,'E_F phẳng xuyên suốt','#fde68a',.6,0,4.3,0);S.l2=LB(S.D,'loại N','#7dd3fc',.5,3.5,2.2,1.3);S.l3=LB(S.D,'loại P','#fda4af',.5,-3.5,-.6,1.3);S.O=SUB(g);S.os=Orbs(S.O,['Diode','Transistor','LED','Pin mặt trời','Dị tiếp xúc']);return S;},
update(S,u,t){const cur=curOf(['b9_1','b9_2','b9_3','b9_4']);S.A.visible=cur==='b9_1';S.P.visible=cur==='b9_2';S.D.visible=cur==='b9_3'||cur==='b9_4';S.O.visible=false;
 if(S.A.visible){const k=easeInOut(K('b9_1',.3,.92));const ln=lerp(.8,.5,k),lr=lerp(.25,.5,k);tankSet(S.tl,ln,t,1,.04);tankSet(S.tr,lr,t,1,.04);S.fl.position.y=-.5+.1+ln*3.2;S.fr.position.y=-.5+.1+lr*3.2;
  stat('hai bình thông nhau: nước chảy cho tới khi mực ngang nhau','mực nước = mức Fermi',NA('b9_1',.55,.7,.95,1));}
 if(S.P.visible){const p=easeInOut(K('b9_2',.2,.85));const w=p*1.7;S.ne.forEach((m,i)=>{const x=.1+rnd(i,1)*4.8;m.visible=x>w;m.position.set(x+Math.sin(t*2+i)*.1,.3+rnd(i,2)*1.8,(rnd(i,3)-.5)*2.4);plainGlow(m);setMarble(m,1);});S.ph.forEach((m,i)=>{const x=-.1-rnd(i+9,1)*4.8;m.visible=x<-w;m.position.set(x+Math.sin(t*2+i)*.1,.3+rnd(i,2)*1.8,(rnd(i+9,3)-.5)*2.4);plainGlow(m);setMarble(m,1);});S.dp.scale.x=Math.max(.1,w*20);S.E.visible=p>.15;S.E.setLen(Math.max(.05,2.4*p));S.el.visible=p>.15;S.nd.forEach(d=>d.rotation.y=t);S.na.forEach(d=>d.rotation.y=t);
  stat('electron N→P, lỗ trống P→N: chỉ còn ion cố định ở giữa','tạo điện trường nội tại',NA('b9_2',.5,.65,.95,1));}
 if(S.D.visible){const k=cur==='b9_3'?easeInOut(K('b9_3',.15,.8)):1;const s=2*k,w=.6+1.4*k;const sm=x=>{const q=cl((x+w)/(2*w),0,1);return q*q*(3-2*q);};const ec=x=>1.4+s*(1-sm(x));const ev=x=>-1.8+s*(1-sm(x));S.rc.update(ec);S.rv.update(ev);S.f1.position.y=.8;S.f2.position.y=-1.2+s;S.vb.visible=k>.1;S.vb.position.set(-6.2,1.4,1.3);S.vb.rotation.z=Math.PI/2;S.vb.setLen(Math.max(.05,s));S.vb.position.y=1.4+0;
  if(cur==='b9_3')stat('qV_bi = kT ln(N_d N_a / nᵢ²)','độ uốn dải = chênh lệch E_F ban đầu',NA('b9_3',.6,.75,.95,1));
  if(cur==='b9_4')stat('qV_bi = 0,0259 × ln(10¹⁷·10¹⁶ / nᵢ²) ≈ 0,75 eV','Si · N_a = 10¹⁶ · N_d = 10¹⁷',NA('b9_4',.1,.25,.55,.65));
  S.O.visible=cur==='b9_4'&&K('b9_4',.62,1)>0;S.D.visible=!(cur==='b9_4'&&K('b9_4',.62,1)>.3);S.os.forEach((o,i)=>{const q=easeOut(K('b9_4',.68+i*.05,.8+i*.05));o.material.emissiveIntensity=q*1.3;o.scale.setScalar(1+q*.25);});}
}});

/* ===== b10: bài tập + tổng kết ===== */
ACTS.push({id:'b10',from:'b10_1',to:'b10_5',
cam:CK([['b10_1',C8[0],C8[1],C8[0],C8[1]],['b10_2',[0,3.2,11],[0,1.4,0],[0,3.2,11],[0,1.4,0]],['b10_3',[0,3.2,11.5],[0,1.4,0],[0,3.2,11.5],[0,1.4,0]],['b10_4',[0,3.4,11],[0,1.2,0],[0,3.4,11],[0,1.2,0]],['b10_5',[0,3.5,13],[0,1.4,0],[0,3.8,13.5],[0,1.4,0]]]),
build(g){const S={};S.G=SUB(g);S.B=BandStage(S.G);S.T=FDTowers(g);S.C=SUB(g);S.CB=ChairBox(S.C);S.W=Beam(g);S.O=SUB(g);S.os=Orbs(S.O,['E_F','n₀p₀','Suy biến','Ion hóa','Bù trừ','Nhiệt độ','V_bi']);return S;},
update(S,u,t){const cur=curOf(['b10_1','b10_2','b10_3','b10_4','b10_5']);const late4=cur==='b10_4'&&K('b10_4',0,1)>.72;
 S.G.visible=cur==='b10_1'||late4;S.T.visible=cur==='b10_2';S.C.visible=cur==='b10_3';S.W.visible=cur==='b10_4'&&!late4;S.O.visible=cur==='b10_5';
 if(S.G.visible){const B=S.B;B.showEfi=true;let f;if(cur==='b10_1'){const h=K('b10_1',0,1)>.62;f=h?.5-.3/1.12:.5+.3/1.12;B.set(f,t);stat(h?'n₀ ≈ 1,4×10⁵ · p₀ ≈ 1,6×10¹⁵ → loại P':'n₀ ≈ 1,6×10¹⁵ · p₀ ≈ 1,4×10⁵ → loại N',h?'đổi dấu mũ: hai hạt đổi chỗ':'E_F cao hơn E_Fi 0,30 eV · n₀p₀ = nᵢ² ✓',NA('b10_1',.2,.3,.97,1));}
  else{f=1-.2/1.12;B.set(f,t);stat('Bài 5: N_d ≈ 2,24×10¹⁶ cm⁻³','n₀ = 1,24×10¹⁶ cộng với N_a = 10¹⁶ bị bù',NA('b10_4',.8,.86,.97,1));}B.efi.visible=B.el.visible=true;}
 if(S.T.visible){const h=K('b10_2',0,1)>.55;S.T.set(h?-3.5:0);stat(h?'η_F = −3,5: lệch ~1% → Boltzmann tin được':'η_F = 0: Fermi–Dirac 2,14×10¹⁹ · Boltzmann 2,8×10¹⁹ (sai 31%)',h?'cách mép dải ≥ 3kT':'Bài 2',NA('b10_2',.18,.28,.97,1));}
 if(S.C.visible){const h=K('b10_3',0,1)>.5;const CB=S.CB;const k=CB.set(h?.1:.039,t,true);CB.dl.hand.rotation.z=.6;stat(h?'10% kẹt ⟹ N_d ≈ 2,7×10¹⁷ (chỉ là ước lượng)':'N_d = 10¹⁷: 3,9% electron còn kẹt ở donor',h?'gần mốc Boltzmann lệch':'Bài 3',NA('b10_3',.2,.3,.97,1));}
 if(S.W.visible){const h=K('b10_4',0,1)>.34;let nd=6,na=2,n=4,p=0;if(h){nd=4;na=3;p=1;n=2;}S.W.set(nd,na,n,p,t);stat(h?'N_d − N_a = 10¹⁰ ≈ nᵢ → n₀ ≈ 2×10¹⁰, p₀ ≈ 1×10¹⁰':'N_d − N_a = 5×10¹⁵ → n₀ ≈ 5×10¹⁵ · p₀ = 4,5×10⁴',h?'giữ căn bậc hai: gần như bán dẫn thuần':'Bài 4 · loại N',NA('b10_4',.2,.28,.7,.72));}
 if(S.O.visible){S.os.forEach((o,i)=>{const k=easeOut(K('b10_5',.12+i*.1,.24+i*.1));o.material.emissiveIntensity=k*1.3;o.scale.setScalar(1+k*.25);});}
}});
