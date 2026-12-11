const curOf=(ids)=>ids.filter(k=>T>=cue(k).start-.05).pop()||ids[0];
const NN=(a,k)=>{const q=Math.max(0,Math.min(a.length,k));a.forEach((m,i)=>{m.visible=i<q;});};
function Lat(g,nx,nz,sp,col=0x94a3b8,r=.17){const a=[];for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),new THREE.MeshStandardMaterial({color:col,metalness:.5,roughness:.4}));s.userData.b=[(i-(nx-1)/2)*sp,0,(j-(nz-1)/2)*sp];s.position.set(...s.userData.b);g.add(s);a.push(s);}return a;}
function Dopant(g,col=0xfbbf24,r=.2){const d=new THREE.Mesh(new THREE.OctahedronGeometry(r),new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.5}));g.add(d);return d;}
function BandStage(g,o={}){const S={yc:2,yv:-2},x0=-5,x1=5;S.P=Plates(g,{x0,x1,yc:S.yc,yv:S.yv,d:2.4});S.fp=fermiPlane(10.6,2.4,0);g.add(S.fp);S.fl=LB(g,'mức Fermi','#fde68a',.55,4,0,1.3);S.efi=fermiPlane(10.6,2.4,0,0x94a3b8,.1);S.efi.position.y=0;g.add(S.efi);S.el=LB(g,'vạch chuẩn E_Fi','#cbd5e1',.45,-3.6,0,1.3);S.ce=M(g,26,COL.e,.1,2.6);S.ph=M(g,26,HOLE,.1,2.6);
 S.set=(frac,t,n,p)=>{const y=S.yv+frac*(S.yc-S.yv);S.fp.position.y=y;S.fl.position.y=y+.3;S.efi.visible=S.el.visible=!!S.showEfi;
  if(n==null)n=Math.round(26*Math.pow(frac,2.2));if(p==null)p=Math.round(26*Math.pow(1-frac,2.2));
  S.ce.forEach((m,i)=>{m.visible=i<n;m.position.set(-4.4+rnd(i,1)*8.8+Math.sin(t*2+i)*.15,S.yc+.3+rnd(i,2)*.9+Math.sin(t*3+i)*.06,(rnd(i,3)-.5)*1.8);plainGlow(m);setMarble(m,1);});
  S.ph.forEach((m,i)=>{m.visible=i<p;m.position.set(-4.4+rnd(i+30,1)*8.8+Math.sin(t*2+i)*.15,S.yv-.3-rnd(i+30,2)*.9+Math.sin(t*3+i)*.06,(rnd(i+30,3)-.5)*1.8);plainGlow(m);setMarble(m,1);});};
 return S;}
function Orbs(g,labels,col=0x38bdf8){const S=[];labels.forEach((s,i)=>{const x=(i-(labels.length-1)/2)*(12/Math.max(labels.length-1,1)*.92);const o=new THREE.Mesh(new THREE.SphereGeometry(.6,20,14),new THREE.MeshStandardMaterial({color:0x334155,emissive:col,emissiveIntensity:0}));o.position.set(x,1.4,0);g.add(o);LB(g,s,'#e2e8f0',.55,x,2.6);S.push(o);});return S;}
function Seesaw(g){const H=new THREE.Group();g.add(H);const G=new THREE.Group();H.add(G);const pv=cyl(.3,.5,1.2,0x64748b,{metalness:.4});pv.position.set(0,.6,0);H.add(pv);G.position.y=1.3;const pl=box(9,.2,2,0x94a3b8,{metalness:.4});G.add(pl);G.ce=M(G,22,COL.e,.14,2.8);G.ph=M(G,22,HOLE,.14,2.8);G.l1=LB(G,'electron (n₀)','#7dd3fc',.55,-3.5,-.1,1.3);G.l2=LB(G,'lỗ trống (p₀)','#fda4af',.55,3.5,-.1,1.3);
 G.set=(k,t)=>{const n=Math.round(3*Math.pow(10,k)),p=Math.round(3*Math.pow(10,-k));G.rotation.z=k*.28;G.ce.forEach((m,i)=>{m.visible=i<n;m.position.set(-4+(i%5)*.55+rnd(i,1)*.15,.35+Math.floor(i/5)*.32,(rnd(i,3)-.5)*1.2);plainGlow(m);setMarble(m,1);});G.ph.forEach((m,i)=>{m.visible=i<p;m.position.set(4-(i%5)*.55-rnd(i,1)*.15,.35+Math.floor(i/5)*.32,(rnd(i+9,3)-.5)*1.2);plainGlow(m);setMarble(m,1);});return {n,p};};H.set=G.set;return H;}

/* ===== b0: mở đầu ===== */
ACTS.push({id:'b0',from:'b0_1',to:'b0_3',
cam:CK([['b0_1',[0,4.5,11],[0,.8,0],[0,4.3,10.3],[0,.8,0]],['b0_2',[0,4.5,10.5],[0,1,0],[0,5,10.5],[0,1.2,0]],['b0_3',[0,3.5,12.5],[0,1.4,0],[0,3.8,13],[0,1.4,0]]]),
build(g){const S={};S.A=SUB(g);S.lat=Lat(S.A,10,5,1,0x94a3b8,.17);S.fr=M(S.A,44,COL.e,.1,2.6);S.fh=M(S.A,10,HOLE,.1,2.6);S.dp=[];for(let i=0;i<16;i++){const d=Dopant(S.A);S.dp.push(d);}
 S.O=SUB(g);S.os=Orbs(S.O,['Mức Fermi','n₀p₀ = nᵢ²','Fermi–Dirac','Donor · acceptor','Nhiệt độ','Tiếp xúc']);return S;},
update(S,u,t){const cur=curOf(['b0_1','b0_2','b0_3']);S.A.visible=cur!=='b0_3';S.O.visible=cur==='b0_3';
 if(S.A.visible){const k=cur==='b0_1'?0:easeOut(K('b0_2',.2,.85));const nd=Math.round(16*k);
  S.dp.forEach((d,i)=>{const bx=(rnd(i+50,1)-.5)*8.4,bz=(rnd(i+50,2)-.5)*3.6;const fall=cl((k*16-i)/1.5,0,1);d.visible=i<nd+1&&k>0;d.position.set(bx,.3+(1-easeOut(fall))*4,bz);d.rotation.y=t*2;});
  S.lat.forEach((s,i)=>{s.position.set(s.userData.b[0]+Math.sin(t*5+i)*.03,.05,s.userData.b[2]);});
  const nf=cur==='b0_1'?3:Math.round(3+41*k);S.fr.forEach((m,i)=>{m.visible=i<nf;m.position.set((rnd(i,1)-.5)*9.4+Math.sin(t*2.4+i)*.25,.4+rnd(i,2)*1.6+Math.sin(t*3+i)*.1,(rnd(i,3)-.5)*3.6);plainGlow(m);setMarble(m,1);});S.fh.forEach((m,i)=>{m.visible=cur==='b0_1'&&i<3;m.position.set((rnd(i+9,1)-.5)*9.4,.4+rnd(i+9,2)*1.6,(rnd(i+9,3)-.5)*3.6);plainGlow(m);setMarble(m,1);});
  if(cur==='b0_1')stat('nᵢ ≈ 10¹⁰ cm⁻³ — quá thưa','silic thuần: vắng vẻ và rất nhạy nhiệt độ',NA('b0_1',.55,.7,.95,1));
  if(cur==='b0_2')stat('1 nguyên tử tạp / hàng triệu → đổi hàng chục bậc','thả tạp chất vào tinh thể',NA('b0_2',.5,.65,.95,1));}
 if(S.O.visible){S.os.forEach((o,i)=>{const k=easeOut(K('b0_3',.25+i*.1,.38+i*.1));o.material.emissiveIntensity=k*1.3;o.scale.setScalar(1+k*.25);});}
}});

/* ===== b1: mực nước Fermi ===== */
ACTS.push({id:'b1',from:'b1_1',to:'b1_6',
cam:CK([['b1_1',[0,1.2,9],[0,.3,0],[0,1.2,8.2],[0,.3,0]],['b1_2',[0,1.2,9],[0,.3,0],[0,1.2,9],[0,.3,0]],['b1_3',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]],['b1_4',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]],['b1_5',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]],['b1_6',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]]]),
build(g){const S={};S.T=SUB(g);S.tk=mkTank(S.T,0,-1.8,0,3.6,3.8,2.2,160,COL.e);S.fp=fermiPlane(3.9,2.4,0);S.T.add(S.fp);S.dl=Dial(S.T,4.6,1.2,0);LB(S.T,'đầy (có electron)','#7dd3fc',.5,-3.4,-1.2,0);LB(S.T,'trống','#e2e8f0',.5,-3.4,1.4,0);S.tl=LB(S.T,'mức Fermi = mực nước','#fde68a',.6,0,2.6,0);
 S.B=BandStage(g);S.B.showEfi=false;S.nl=LB(g,'loại N','#7dd3fc',.8,0,3.6,0);S.pl=LB(g,'loại P','#fda4af',.8,0,-3.6,0);S.ar=VArrow(g,0xfbbf24,-4.9,0,1.4);return S;},
update(S,u,t){const cur=curOf(['b1_1','b1_2','b1_3','b1_4','b1_5','b1_6']);const inT=cur==='b1_1'||cur==='b1_2';S.T.visible=inT;
 const B=S.B;[B.P.cb,B.P.vb,B.P.l1,B.P.l2,B.fp,B.fl,B.ce.group||B.ce[0]].forEach(()=>0);
 const showB=!inT;B.P.cb.visible=B.P.vb.visible=B.P.l1.visible=B.P.l2.visible=showB;B.ce.forEach(m=>m.visible=false);B.ph.forEach(m=>m.visible=false);B.fp.visible=B.fl.visible=showB;B.efi.visible=B.el.visible=false;S.nl.visible=S.pl.visible=false;S.ar.visible=false;
 if(inT){const lv=.55+.04*Math.sin(t*1.2);const hot=cur==='b1_2'?K('b1_2',.15,.7):0;tankSet(S.tk,lv,t,1,.04+hot*.4);S.fp.position.y=-1.8+.1+lv*3.6;S.dl.hand.rotation.z=1.2-hot*2.4;
  if(cur==='b1_1')pin(0,V3(0,-.1,1.1),'xác suất ½ ngay tại mực nước','','amber',NA('b1_1',.7,.8,.97,1),60,-80);
  if(cur==='b1_2')stat('vùng mờ ≈ kT = 0,0259 eV','nóng lên → ranh giới đầy/trống càng nhòe',NA('b1_2',.5,.65,.95,1));}
 if(showB){B.showEfi=cur==='b1_6';let f=.5;
  if(cur==='b1_3')f=lerp(.3,.82,easeInOut(K('b1_3',.1,.75)));if(cur==='b1_4')f=lerp(.7,.18,easeInOut(K('b1_4',.1,.75)));if(cur==='b1_5')f=1-.25/1.12;if(cur==='b1_6')f=.5+.34*Math.sin(K('b1_6',.1,.9)*Math.PI*2);
  B.set(f,t);B.efi.visible=B.el.visible=cur==='b1_6';
  if(cur==='b1_3')stat('n₀ = N_c e^(−(E_c−E_F)/kT)','mực nước càng gần dải dẫn, electron càng nhiều',NA('b1_3',.6,.75,.95,1));
  if(cur==='b1_4')stat('p₀ = N_v e^(−(E_F−E_v)/kT)','mực nước càng gần dải hóa trị, lỗ trống càng nhiều',NA('b1_4',.6,.75,.95,1));
  if(cur==='b1_5'){const ar=S.ar;ar.visible=true;ar.position.set(-4.9,B.yc-.2,1.4);ar.setLen(.4);pin(0,V3(0,B.yc-.0,1.2),'E_c − E_F = 0,25 eV','n₀ = 1,8×10¹⁵','',NA('b1_5',.2,.35,.95,1),-60,-70);pin(1,V3(2,B.yv,1.2),'E_F − E_v = 0,87 eV','p₀ = 2,7×10⁴','rose',NA('b1_5',.4,.55,.95,1),60,60);stat('chênh 11 bậc độ lớn: 10¹⁵ so với 10⁴','dịch mực nước vài phần mười eV · đòn bẩy của hàm mũ',NA('b1_5',.62,.75,.95,1));}
  if(cur==='b1_6'){S.nl.visible=f>.55;S.pl.visible=f<.45;S.nl.position.y=3.5;S.pl.position.y=-3.5;}}
}});

/* ===== b2: n0 p0 = ni^2 ===== */
ACTS.push({id:'b2',from:'b2_1',to:'b2_5',
cam:CK([['b2_1',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]],['b2_2',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]],['b2_3',[0,2.5,11],[0,1,0],[0,2.5,11],[0,1,0]],['b2_4',[0,3.4,10.8],[0,-.2,0],[0,3.4,10.8],[0,-.2,0]],['b2_5',[0,2.5,11],[0,1,0],[0,2.5,11],[0,1,0]]]),
build(g){const S={};S.B=BandStage(g);S.W=Seesaw(g);S.dr=M(g,7,COL.e,.13,3);S.dh=M(g,7,HOLE,.13,3);return S;},
update(S,u,t){const cur=curOf(['b2_1','b2_2','b2_3','b2_4','b2_5']);const B=S.B;const band=cur==='b2_1'||cur==='b2_2'||cur==='b2_4';
 B.P.cb.visible=B.P.vb.visible=B.P.l1.visible=B.P.l2.visible=band;B.fp.visible=B.fl.visible=band;B.efi.visible=B.el.visible=false;S.W.visible=!band;
 if(band){B.showEfi=true;let f=.5;if(cur==='b2_1')f=.5+.3*easeInOut(K('b2_1',.2,.8));if(cur==='b2_2')f=.55+.12*Math.floor(K('b2_2',.1,.8)*3.99)+0;if(cur==='b2_4')f=.78;
  B.set(f,t);B.efi.visible=B.el.visible=true;
  S.dr.forEach((m,i)=>{const ph=cur==='b2_4'?((t*.35+i/7)%1):1;m.visible=cur==='b2_4'&&ph<1;const y=lerp(B.yc+.4,B.yv-.1,ph);m.position.set(-3.5+i*1.1,y,0);plainGlow(m);setMarble(m,1);m.scale.setScalar(Math.max(.05,1-Math.pow(ph,5)));});
  S.dh.forEach((m,i)=>{m.visible=cur==='b2_4';const ph=((t*.35+i/7)%1);m.position.set(-3.5+i*1.1,B.yv-.35,.6);plainGlow(m);setMarble(m,1);m.scale.setScalar(Math.max(.05,1-Math.pow(ph,5)));});
  if(cur!=='b2_4'){S.dr.forEach(m=>m.visible=false);S.dh.forEach(m=>m.visible=false);}
  if(cur==='b2_1')stat('n₀ = nᵢ e^((E_F−E_Fi)/kT)   p₀ = nᵢ e^(−(E_F−E_Fi)/kT)','không cần nhớ N_c, N_v nữa',NA('b2_1',.5,.65,.95,1));
  if(cur==='b2_2')stat('mỗi kT·ln10 ≈ 0,0596 eV: n ×10 · p ÷10','bập bênh: một đầu lên bao nhiêu lần, đầu kia xuống bấy nhiêu lần',NA('b2_2',.35,.5,.95,1));
  if(cur==='b2_4')stat('p₀ < nᵢ','electron donor lấp luôn lỗ trống có sẵn',NA('b2_4',.5,.65,.95,1));}
 else{S.dr.forEach(m=>m.visible=false);S.dh.forEach(m=>m.visible=false);let k=0;if(cur==='b2_3')k=-.8+1.6*easeInOut(K('b2_3',.15,.85));if(cur==='b2_5')k=.3;const r=S.W.set(k,t);
  if(cur==='b2_3')stat('n₀ · p₀ = nᵢ²','một đầu ×10 thì đầu kia ÷10 — tích không đổi',NA('b2_3',.45,.6,.95,1));
  if(cur==='b2_5')stat('chỉ đúng khi Boltzmann còn đúng','đề cho nᵢ thì cứ dùng nᵢ',NA('b2_5',.4,.55,.95,1));}
}});
