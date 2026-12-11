const curOf=(ids)=>ids.filter(k=>T>=cue(k).start-.05).pop()||ids[0];
function Lat(g,nx,nz,sp,col=0x94a3b8){const a=[];for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),new THREE.MeshStandardMaterial({color:col,metalness:.5,roughness:.4}));s.userData.b=[(i-(nx-1)/2)*sp,0,(j-(nz-1)/2)*sp];g.add(s);a.push(s);}return a;}
/* ===== b2: độ linh động ===== */
ACTS.push({id:'b2',from:'b2_1',to:'b2_7',
cam:CK([['b2_1',[0,3,11],[0,1,0],[0,3,10.5],[0,1,0]],['b2_2',[0,3,10.5],[0,1.2,0],[0,3,10.5],[0,1.2,0]],['b2_3',[0,6.5,9],[0,0,0],[0,5.5,8],[0,0,0]],['b2_4',[0,6,9],[0,0,0],[0,6,9],[0,0,0]],['b2_5',[0,3.2,10],[0,1,0],[0,3.2,10],[0,1,0]],['b2_6',[0,7,8],[0,0,0],[0,7,8],[0,0,0]],['b2_7',[0,4.4,13],[0,1,0],[0,4.4,13],[0,1,0]]]),
build(g){const S={};
 S.A=SUB(g);S.am=marble(COL.e,.2,3.4);S.A.add(S.am);const fl=box(12,.05,1.4,0x1e293b);S.A.add(fl);S.aE=HArrow(S.A,0xfde047,-3,2.4);S.aE.setLen(6);S.av=HArrow(S.A,0x38bdf8,0,1.2);S.al=LB(S.A,'chạy đà → va chạm → reset','#e2e8f0',.55,0,3.3);S.ab=[];for(let i=0;i<5;i++){const b=box(.12,.9,1.2,0x64748b,{metalness:.3});b.position.set(-4+i*2,.45,0);S.A.add(b);S.ab.push(b);}
 S.L=SUB(g);S.lat=Lat(S.L,9,7,1,0x94a3b8);S.lm=marble(COL.e,.2,3.4);S.L.add(S.lm);S.ions=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.28,14,10),new THREE.MeshStandardMaterial({color:0xfbbf24,emissive:0xf59e0b,emissiveIntensity:.8}));m.position.set((rnd(i,1)-.5)*7,.1,(rnd(i,2)-.5)*5);S.L.add(m);S.ions.push(m);}S.ll=LB(S.L,'','#e2e8f0',.6,0,2.4,0);
 S.P=SUB(g);S.pl1=LB(S.P,"acoustic: cùng pha","#7dd3fc",.55,-3.2,2.2,-1.6);S.pl2=LB(S.P,"optical: ngược pha","#fda4af",.55,3.2,2.2,1.6);S.ch1=[];S.ch2=[];for(let i=0;i<10;i++){const a=new THREE.Mesh(new THREE.SphereGeometry(.28,14,10),new THREE.MeshStandardMaterial({color:i%2?0x7dd3fc:0xbae6fd,metalness:.4}));a.position.z=-1.6;S.P.add(a);S.ch1.push(a);const b=new THREE.Mesh(new THREE.SphereGeometry(.28,14,10),new THREE.MeshStandardMaterial({color:i%2?0xfb7185:0xfecdd3,metalness:.4}));b.position.z=1.6;S.P.add(b);S.ch2.push(b);}
 S.R=SUB(g);for(let i=0;i<3;i++){const l=box(12.5,.04,.9,0x1e293b);l.position.set(0,0,(i-1)*1.5);S.R.add(l);}S.rm=[0,1,2].map(i=>{const m=marble(COL.e,.2,3.4);S.R.add(m);return m;});LB(S.R,'μ_L = 1500','#7dd3fc',.5,-4.8,1,-1.5);LB(S.R,'μ_I = 5000','#fda4af',.5,-4.8,1,0);LB(S.R,'μ gộp = 1154','#86efac',.55,-4.8,1,1.5);S.ro=[];for(let i=0;i<8;i++){const o=box(.3,.3,.3,0x64748b);o.position.set(-3+i*1.2,.25,(i%3-1)*1.5);S.R.add(o);}
 return S;},
update(S,u,t){const cur=curOf(['b2_1','b2_2','b2_3','b2_4','b2_5','b2_6','b2_7']);
 S.A.visible=cur==='b2_1'||cur==='b2_2';S.L.visible=cur==='b2_3'||cur==='b2_4'||cur==='b2_6';S.P.visible=cur==='b2_5';S.R.visible=cur==='b2_7';
 if(S.A.visible){const tt=t%2.4;const x=-5.5+(t*1.2)%2;const ph=(t*.6)%1;S.am.position.set(-5.5+ph*11,.5,0);const seg=((ph*11)%2)/2;S.am.position.x=-6+Math.floor(ph*5.5)*2.2+seg*2;S.am.position.y=.45+Math.abs(Math.sin(t*10))*.05;plainGlow(S.am);setMarble(S.am,1);S.av.position.set(S.am.position.x,1.2,0);S.av.setLen(.2+seg*2.2);S.ab.forEach(b=>b.visible=cur==='b2_1'&&false);S.al.visible=cur==='b2_1';
  stat('v_d = e τ_c E / m*  →  μ = e τ_c / m*','τ_c lớn · m* nhẹ → μ cao',NA('b2_2',.35,.5,.95,1));}
 if(S.L.visible){const hot=cur==='b2_4'?1+2.2*K('b2_4',.1,.8):(cur==='b2_3'?(T>=cue('b2_3').start+cue('b2_3').dur*.4?1.2:0):0);const ionOn=cur==='b2_6';
  S.lat.forEach((s,i)=>{const b=s.userData.b;const a=.35*hot;s.position.set(b[0]+Math.sin(t*6+i)*a,0,b[2]+Math.cos(t*5+i*1.7)*a);if(hot>2){s.material.emissive.setHex(0xef4444);s.material.emissiveIntensity=(hot-2)*.4}else s.material.emissiveIntensity=0;});
  S.ions.forEach(m=>m.visible=ionOn);const sp=ionOn?(1.3-.9*K('b2_6',.4,.9)):1;const ph=(t*.35)%1;S.lm.position.set(-4.5+ph*9,.3+Math.sin(t*8)*.05,ionOn?Math.sin(ph*6.28)*.8*sp:Math.sin(ph*14)*.4*Math.min(1,hot));plainGlow(S.lm);setMarble(S.lm,1);
  S.ll.visible=false;
  if(cur==='b2_3')stat('Tinh thể hoàn hảo: sóng đi thẳng','cản đường chỉ khi mạng rung hoặc có ion',NA('b2_3',.5,.65,.95,1));
  if(cur==='b2_4')stat('μ_L ∝ T^(−3/2)','nóng hơn → mạng rung mạnh → hạt ì hơn',NA('b2_4',.45,.6,.95,1));
  if(cur==='b2_6')stat('μ_I ∝ T^(3/2) / N_I','nóng hơn → hạt vút qua ion nhanh → ít bị lệch',NA('b2_6',.5,.65,.95,1));}
 if(S.P.visible){S.ch1.forEach((a,i)=>{a.position.x=(i-4.5)*1+Math.sin(t*3)*.25*(1);});S.ch2.forEach((a,i)=>{a.position.x=(i-4.5)*1+Math.sin(t*3)*.25*(i%2?1:-1);});
  pin(0,V3(0,.3,-1.6),'phonon âm · vài meV','chỉ bẻ hướng','',NA('b2_5',.25,.4,.95,1),-80,-60);pin(1,V3(0,.3,1.6),'phonon quang · 30–63 meV','vét sạch năng lượng hạt','rose',NA('b2_5',.55,.7,.95,1),80,-60);}
 if(S.R.visible){const p=K('b2_7',.1,.85);const v=[1500,5000,1154];S.rm.forEach((m,i)=>{m.position.set(-6+12*cl(p*v[i]/3000),.4+Math.abs(Math.sin(t*(7+i*2)))*.08,(i-1)*1.5);plainGlow(m);setMarble(m,1);});
  stat('1/μ = 1/μ_L + 1/μ_I','1500 ∥ 5000 → 1154 · chậm hơn cả hai thành phần',NA('b2_7',.45,.6,.8,.87));stat('Si pha tạp: μₙ 1350 → 92','N_I càng cao, hạt càng bị lách khỏi đường',NA('b2_7',.9,.94,.99,1));}
}});

/* ===== b3: độ dẫn, điện trở ===== */
ACTS.push({id:'b3',from:'b3_1',to:'b3_6',
cam:CK([['b3_1',[0,3.4,11],[0,1.5,0],[0,3.4,11],[0,1.5,0]],['b3_2',[0,3.5,12.5],[0,1.7,0],[0,3.5,12.5],[0,1.7,0]],['b3_3',[0,3.4,11.5],[0,1.2,0],[0,3.2,11],[0,1.2,0]],['b3_4',[0,5,10],[0,1,0],[0,5,10],[0,1,0]],['b3_5',[0,5,10],[0,1,0],[0,4.5,9.5],[0,1,0]],['b3_6',[0,4,13],[0,1.3,0],[0,4,13],[0,1.3,0]]]),
build(g){const S={};
 S.L=SUB(g);S.lamps=[];for(let i=0;i<3;i++){const b=GL(i==0?0x7dd3fc:i==1?0xfb7185:0xfde047,3,(i-1)*3.2,1.6,0,S.L);const bulb=new THREE.Mesh(new THREE.SphereGeometry(.5,20,14),new THREE.MeshStandardMaterial({color:0xffffff,emissive:i==0?0x38bdf8:i==1?0xfb7185:0xfde047,emissiveIntensity:1}));bulb.position.set((i-1)*3.2,1.6,0);S.L.add(bulb);S.lamps.push([b,bulb]);}LB(S.L,'n·μₙ','#7dd3fc',.6,-3.2,.5);LB(S.L,'p·μₚ','#fda4af',.6,0,.5);LB(S.L,'σ = tổng','#fde68a',.6,3.2,.5);
 S.D=SUB(g);S.dt=[];for(let i=0;i<4;i++){const w=tower(1,0x4ade80,.9);w.position.set(-4.5+i*3,-1,0);S.D.add(w);S.dt.push(w);}const lbl=['10¹²','10¹⁵','10¹⁸','10²¹'];lbl.forEach((s,i)=>LB(S.D,s,'#e2e8f0',.6,-4.5+i*3,-1.6));
 S.B=SUB(g);S.bar=glass(6,1.2,1.2,0x7dd3fc,.2);S.bar.position.y=.6;S.B.add(S.bar);S.bm=M(S.B,14,COL.e,.1,2.6);S.bE=HArrow(S.B,0xfde047,-3,2.4);S.bE.setLen(6);S.bl=LB(S.B,'L','#fde68a',.6,0,2.9);S.ba=LB(S.B,'A','#fde68a',.6,3.8,1.4);
 S.I=SUB(g);S.im=M(S.I,4,COL.e,.12,2.8);S.ih=M(S.I,4,HOLE,.12,2.8);S.in=M(S.I,40,0x94a3b8,.07,0);S.il=LB(S.I,'n = p = n_i ≈ 1,5×10¹⁰','#e2e8f0',.55,0,3.2);
 S.X=SUB(g);S.dn=[];for(let i=0;i<8;i++){const d=new THREE.Mesh(new THREE.OctahedronGeometry(.25),new THREE.MeshStandardMaterial({color:0xfbbf24,emissive:0xf59e0b,emissiveIntensity:.7}));d.position.set((i-3.5)*1.1,.2,(i%2-.5)*2);S.X.add(d);S.dn.push(d);}S.xe=M(S.X,8,COL.e,.13,2.8);
 S.T=SUB(g);S.tm=M(S.T,18,COL.e,.11,2.6);S.tp=M(S.T,10,HOLE,.1,2.6);S.td=[];for(let i=0;i<8;i++){const d=new THREE.Mesh(new THREE.OctahedronGeometry(.22),new THREE.MeshStandardMaterial({color:0xfbbf24,emissive:0xf59e0b,emissiveIntensity:.7}));d.position.set((i-3.5)*1.2,.2,(i%2-.5)*2);S.T.add(d);S.td.push(d);}S.tth=Dial(S.T,-5.5,3,0);S.tl=LB(S.T,'','#e2e8f0',.55,0,4);
 return S;},
update(S,u,t){const cur=curOf(['b3_1','b3_2','b3_3','b3_4','b3_5','b3_6']);
 S.L.visible=cur==='b3_1';S.D.visible=cur==='b3_2';S.B.visible=cur==='b3_3';S.I.visible=cur==='b3_4';S.X.visible=cur==='b3_5';S.T.visible=cur==='b3_6';
 if(S.L.visible){const k=easeOut(K('b3_1',.1,.5));[.8,.2,1].forEach((v,i)=>{const val=i==2?1:v*k;S.lamps[i][1].material.emissiveIntensity=.1+val*1.3*(i==2?k:1);S.lamps[i][0].scale.setScalar(.5+val*1.2*(i==2?k:1));});
  stat('σ = q (n μₙ + p μₚ)   [S/cm]','mỗi loại hạt góp một phần ánh sáng',NA('b3_1',.55,.7,.95,1));}
 if(S.D.visible){const k=K('b3_2',.1,.8);const dop=[1e12,1e15,1e18,1e21];S.dt.forEach((w,i)=>{const rho=i==0?2.28e5:i==1?4.6e1:i==2?.09:.0008;const val=Math.log10(rho*1e3+1)/9;w.scale.y=Math.max(.05,val*5*easeOut(K('b3_2',.05+i*.12,.35+i*.12)));});
  pin(0,V3(-4.5,.5,0),'ρ ≈ 2,3×10⁵ Ω·cm','gần như cách điện','',NA('b3_2',.3,.45,.93,1),-20,-60);stat('ρ = 1 / σ','pha tạp ↑ → ρ ↓ cả chục bậc độ lớn',NA('b3_2',.75,.88,.97,1));}
 if(S.B.visible){const kL=easeInOut(K('b3_3',.1,.4)),kA=easeInOut(K('b3_3',.4,.7));const L=6+3*kL,Ar=1.2+1.2*kA;S.bar.scale.set(L/6,Ar/1.2,Ar/1.2);S.bar.position.y=Ar/2;S.bE.setLen(L);S.bE.position.x=-L/2;S.bl.position.x=0;S.ba.position.set(L/2+.8,Ar,0);S.bm.forEach((m,i)=>{m.position.set(-L/2+((t*.5+i/14)%1)*L,.2+rnd(i,2)*(Ar-.4),(rnd(i,3)-.5)*(Ar-.3));plainGlow(m);setMarble(m,1);});
  stat('R = ρ L / A','dài → khó đi · tiết diện lớn → dễ đi',NA('b3_3',.6,.75,.93,1));}
 if(S.I.visible){S.im.forEach((m,i)=>{m.position.set((rnd(i,1)-.5)*8,.4+rnd(i,2)*1.4,(rnd(i,3)-.5)*3);plainGlow(m);setMarble(m,1);});S.ih.forEach((m,i)=>{m.position.set((rnd(i+9,1)-.5)*8,.4+rnd(i+9,2)*1.4,(rnd(i+9,3)-.5)*3);plainGlow(m);setMarble(m,1);});S.in.forEach((m,i)=>{m.position.set((rnd(i+20,1)-.5)*9,.1,(rnd(i+20,2)-.5)*4);});
  stat('Si thuần: ρ ≈ 2,28×10⁵ Ω·cm','vắng vẻ → điện trở khổng lồ',NA('b3_4',.55,.7,.95,1));}
 if(S.X.visible){const k=easeOut(K('b3_5',.1,.6));S.xe.forEach((m,i)=>{const d=S.dn[i];m.position.set(d.position.x+k*(rnd(i,1)-.5)*3.5,.5+k*rnd(i,2)*1.5,d.position.z+k*(rnd(i,3)-.5)*2);plainGlow(m);setMarble(m,1);});
  stat('σ ≈ q n μₙ ≈ q N_d μₙ','1 donor = 1 electron tự do · số liệu mẫu 3,52 S/cm',NA('b3_5',.55,.7,.95,1));}
 if(S.T.visible){const p=K('b3_6',.05,.95);const th=p;S.tth.hand.rotation.z=-th*3.4+1.7;const reg=p<.33?0:p<.66?1:2;S.td.forEach((d,i)=>d.visible=true);const nfree=reg===0?3:reg===1?18:18;const npair=reg===2?10:0;
  S.tm.forEach((m,i)=>{const frozen=reg===0&&i>=3;const d=S.td[i%8];if(reg===0&&i<8){m.position.set(d.position.x+Math.sin(t*3+i)*.08,.5,d.position.z);}else m.position.set((rnd(i,1)-.5)*9,.4+rnd(i,2)*1.5,(rnd(i,3)-.5)*3.2);m.visible=reg===0?i<8:true;plainGlow(m);setMarble(m,1);});
  S.tp.forEach((m,i)=>{m.visible=reg===2;m.position.set((rnd(i+9,1)-.5)*9,.4+rnd(i+9,2)*1.5,(rnd(i+9,3)-.5)*3.2);plainGlow(m);setMarble(m,1);});
  pin(0,V3(-3.5,1.4,0),'đóng băng: ít hạt dẫn','','',NA('b3_6',.1,.2,.3,.36),-40,-80);pin(1,V3(0,2.2,0),'vùng ngoại lai: n ≈ N_d, phẳng','','green',NA('b3_6',.4,.5,.62,.68),0,-90);pin(2,V3(3.5,1.6,0),'nóng quá: cặp e-h bùng nổ','','rose',NA('b3_6',.72,.8,.95,1),40,-80);}
}});
