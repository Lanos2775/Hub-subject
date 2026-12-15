/* ===== b4: nội tại ===== */
function BondLat(g){const S=SUB(g);const nx=6,nz=4,sp=1.5;S.si=[];S.bd=[];for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(.28,16,12),new THREE.MeshStandardMaterial({color:0x94a3b8,metalness:.5,roughness:.4}));s.position.set((i-(nx-1)/2)*sp,.3,(j-(nz-1)/2)*sp);S.add(s);S.si.push(s);}
 S.xb=[];const bond=(a,b)=>{const m=cyl(.05,.05,sp-.5,0x64748b,{metalness:.3});m.position.set((a[0]+b[0])/2,.3,(a[2]+b[2])/2);if(a[2]===b[2])m.rotation.z=Math.PI/2;else m.rotation.x=Math.PI/2;S.add(m);return {a,b,m};};
 for(let j=0;j<nz;j++)for(let i=0;i<nx-1;i++){const a=[(i-(nx-1)/2)*sp,.3,(j-(nz-1)/2)*sp],b=[(i+1-(nx-1)/2)*sp,.3,a[2]];const o=bond(a,b);S.xb.push(o);}
 for(let i=0;i<nx;i++)for(let j=0;j<nz-1;j++){const a=[(i-(nx-1)/2)*sp,.3,(j-(nz-1)/2)*sp],b=[a[0],.3,(j+1-(nz-1)/2)*sp];S.xb.push(bond(a,b));}
 S.el=S.xb.map(()=>[marble(COL.e,.07,2),marble(COL.e,.07,2)]);S.el.forEach(p=>p.forEach(m=>S.add(m)));S.fe=marble(COL.e,.16,3.2);S.fh=marble(HOLE,.16,3.2);S.add(S.fe,S.fh);S.path=[7,8,9,10];
 S.set=(stage,t)=>{const hb=Math.floor(t*1.4)%S.path.length;S.xb.forEach((o,i)=>{const mx=(o.a[0]+o.b[0])/2,mz=(o.a[2]+o.b[2])/2,dx=o.a[2]===o.b[2]?.25:0,dz=o.a[2]===o.b[2]?0:.25;const p=S.el[i];const broke=stage>0&&S.path.indexOf(i)===hb;p[0].position.set(mx-dx,.55,mz-dz);p[1].position.set(mx+dx,.55,mz+dz);plainGlow(p[0]);plainGlow(p[1]);setMarble(p[0],1);setMarble(p[1],broke?0:1);});
  const bi=S.xb[S.path[hb]];S.fh.position.set((bi.a[0]+bi.b[0])/2,.7+Math.sin(t*4)*.04,(bi.a[2]+bi.b[2])/2+.05);plainGlow(S.fh);setMarble(S.fh,stage>0?1:0);const k=stage>0?stage:0;S.fe.position.set(-2+Math.sin(t*.9)*3.5*k,.8+k*1.5+Math.sin(t*2)*.2,Math.cos(t*1.1)*2*k);plainGlow(S.fe);setMarble(S.fe,stage>0?1:0);};return S;}
ACTS.push({id:'b4',from:'b4_1',to:'b4_5',
cam:CK([['b4_1',[0,6.5,10],[0,0,0],[0,6,9.5],[0,0,0]],['b4_2',CX,CL,CX,CL],['b4_3',[0,2.8,11],[0,1.2,0],[0,2.8,11],[0,1.2,0]],['b4_4',[0,3,13],[0,1.4,0],[0,3,13],[0,1.4,0]],['b4_5',[0,9,9],[0,0,0],[0,9,9],[0,0,0]]]),
build(g){const S={};S.A=BondLat(g);S.G=SUB(g);S.B=BandStage(S.G);S.W=Seesaw(g);S.T=Tw(g,['Ge','Si','GaAs'],[0x38bdf8,0x38bdf8],[-4.5,0,4.5]);S.T.t.forEach(w=>w[1].visible=false);S.D=SUB(g);S.dots=Lat(S.D,40,16,.3,0x64748b,.05);S.one=marble(COL.e,.2,3.6);S.D.add(S.one);return S;},
update(S,u,t){const cur=curOf(['b4_1','b4_2','b4_3','b4_4','b4_5']);S.A.visible=cur==='b4_1';S.G.visible=cur==='b4_2';S.W.visible=cur==='b4_3';S.T.visible=cur==='b4_4';S.D.visible=cur==='b4_5';
 if(S.A.visible){const st=easeOut(K('b4_1',.3,.5));S.A.set(st,t);pin(0,V3(-1.5,.9,0),'0 K: mọi liên kết đầy','không có hạt tự do → cách điện','',NA('b4_1',.1,.2,.3,.36),-80,-70);if(K('b4_1',.5,1)>0){pin(0,V3(0,1.8,0),'lỗ trống nhảy sang liên kết bên','electron loang ra nhiều ô mạng','rose',NA('b4_1',.6,.7,.97,1),60,-90);}}
 if(S.G.visible){const B=S.B;B.showEfi=true;B.set(.5,t,8,8);B.efi.visible=B.el.visible=true;stat('n₀ = p₀ = nᵢ  ·  n₀p₀ = nᵢ² = N_c N_v e^(−E_g/kT)','E_F triệt tiêu khi nhân hai công thức',NA('b4_2',.55,.7,.95,1));}
 if(S.W.visible){S.W.set(.5*Math.sin(t*.9),t);stat('nᵢ = √(N_c N_v) · e^(−E_g / 2kT)','số 2 ở mẫu · nᵢ không phụ thuộc E_F',NA('b4_3',.45,.6,.95,1));}
 if(S.T.visible){const k=easeOut(K('b4_4',.2,.65));const lg=[13.38,10.18,6.26];S.T.t.forEach((w,i)=>{w[0].scale.y=Math.max(.05,(lg[i]-5)*.55*k);});stat('Ge 2,4×10¹³ · Si 1,5×10¹⁰ · GaAs 1,8×10⁶','vùng cấm càng rộng, hạt dẫn càng hiếm (chiều cao theo bậc độ lớn)',NA('b4_4',.6,.75,.95,1));}
 if(S.D.visible){S.dots.forEach((d,i)=>{d.position.y=0;});S.one.position.set(Math.sin(t*.6)*5,.4,Math.cos(t*.7)*2);plainGlow(S.one);setMarble(S.one,1);stat('1 hạt dẫn trên vài nghìn tỉ nguyên tử Si','nᵢ ≈ 1,5×10¹⁰ so với 5×10²² nguyên tử/cm³',NA('b4_5',.5,.65,.95,1));}
}});
/* ===== b5: nội tại theo nhiệt độ ===== */
ACTS.push({id:'b5',from:'b5_1',to:'b5_3',
cam:CK([['b5_1',[0,4.5,12.5],[0,1.2,0],[0,4.5,12.5],[0,1.2,0]],['b5_2',[0,4.5,12.5],[0,1.2,0],[0,4.5,12.5],[0,1.2,0]],['b5_3',[0,4.5,12.5],[0,1.2,0],[0,4.5,12.5],[0,1.2,0]]]),
build(g){const S={};S.sl=glass(10,2.6,3.6,0x7dd3fc,.15);S.sl.position.y=1.3;g.add(S.sl);S.e=M(g,36,COL.e,.1,2.6);S.h=M(g,36,HOLE,.1,2.6);S.dl=Dial(g,6.1,3.2,0);S.gl=GL(0xef4444,8,0,1.4,0,g);S.tl=LB(g,'','#e2e8f0',.6,0,6.6,0);return S;},
update(S,u,t){const cur=curOf(['b5_1','b5_2','b5_3']);let T0=250;if(cur==='b5_1')T0=lerp(250,400,easeInOut(K('b5_1',.25,.95)));if(cur!=='b5_1')T0=400;const ni=n=>Math.exp((T0>0?0:0));const kT=.0259*T0/300;const lnr=(T0)=>0.5*Math.log(Math.pow(T0/300,3))-1.12/(2*.0259*T0/300);const r=Math.exp(lnr(T0)-lnr(250));const c=Math.round(1+35*Math.log(r)/Math.log(34000));S.e.forEach((m,i)=>{m.position.set((rnd(i,1)-.5)*9+Math.sin(t*2+i)*.2,.3+rnd(i,2)*2.1,(rnd(i,3)-.5)*3.2);plainGlow(m);setMarble(m,i<c?1:0);});S.h.forEach((m,i)=>{m.position.set((rnd(i+9,1)-.5)*9+Math.sin(t*2+i)*.2,.3+rnd(i+9,2)*2.1,(rnd(i+9,3)-.5)*3.2);plainGlow(m);setMarble(m,i<c?1:0);});S.dl.hand.rotation.z=1.2-(T0-250)/150*2.4;S.gl.visible=cur==='b5_3';S.gl.scale.setScalar(6+Math.sin(t*5)*.6);
 if(cur==='b5_1')stat('nᵢ(250 K) = 7×10⁷  →  nᵢ(400 K) = 2,38×10¹²','Si · E_g = 1,12 eV giữ nguyên',NA('b5_1',.5,.65,.95,1));
 if(cur==='b5_2')stat('+150 K ⟹ nᵢ gấp ≈ 34 000 lần · gấp đôi mỗi ~9 K','thủ phạm là e^(−E_g/kT), không phải T³',NA('b5_2',.35,.5,.95,1));
 if(cur==='b5_3')stat('quá nóng: hạt dẫn do nhiệt lấn át hạt dẫn do tạp chất','linh kiện Si mất điều khiển',NA('b5_3',.25,.4,.95,1));
}});
/* ===== b6: E_Fi ===== */
ACTS.push({id:'b6',from:'b6_1',to:'b6_3',
cam:CK([['b6_1',CX,CL,CX,CL],['b6_2',CX,CL,CX,CL],['b6_3',CX,CL,CX,CL]]),
build(g){const S={};S.B=BandStage(g);S.m=LB(g,'giữa vùng cấm','#cbd5e1',.5,-3.6,0,1.4);return S;},
update(S,u,t){const cur=curOf(['b6_1','b6_2','b6_3']);const B=S.B;B.showEfi=true;let f=.5;if(cur==='b6_2')f=.5-.0128/1.12*8;if(cur==='b6_3')f=.5+.0382/1.42*8;B.set(f,t,8,8);B.efi.visible=true;B.el.visible=false;S.m.position.y=.3;B.fl.text;
 if(cur==='b6_1')stat('E_Fi − E_mid = ¾ kT ln(m_p* / m_n*)','m_p* = m_n* ⟹ E_Fi nằm đúng giữa vùng cấm',NA('b6_1',.55,.7,.95,1));
 if(cur==='b6_2')stat('Si: E_Fi thấp hơn giữa vùng cấm 12,8 meV (~2%)','dải dẫn đông ghế hơn → E_F lùi xa nó (độ lệch phóng đại)',NA('b6_2',.55,.7,.95,1));
 if(cur==='b6_3')stat('GaAs: E_Fi cao hơn giữa vùng cấm 38,2 meV','dải dẫn ít ghế → E_F dịch lên gần nó (độ lệch phóng đại)',NA('b6_3',.45,.6,.95,1));
}});
