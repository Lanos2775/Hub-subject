/* ===== b8: thời gian phục hồi điện môi ===== */
ACTS.push({id:'b8',from:'b8_1',to:'b8_4',
cam:CK([['b8_1',[0,3.4,12],[0,1.4,0],[0,3.2,10.5],[0,1.4,0]],['b8_2',[0,3.2,10.5],[0,1.4,0],[0,3.2,10],[0,1.4,0]],['b8_3',[0,3.2,10],[0,1.4,0],[0,3.4,11],[0,1.4,0]],['b8_4',[0,3.2,12],[0,1,0],[3,10,14],[3,8,0]]]),
build(g){const S={};S.A=SUB(g);const bx=glass(12,2.4,2.6,0x7dd3fc,.14);bx.position.y=1.2;S.A.add(bx);const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(12,2.4,2.6)),new THREE.LineBasicMaterial({color:0xbfdbfe,transparent:true,opacity:.5}));ed.position.y=1.2;S.A.add(ed);
  S.sea=M(S.A,60,COL.e,.08,2);S.bl=M(S.A,8,HOLE,.14,3);S.au=GL(0xfb7185,5,0,1.2,0,S.A);S.ar=[];for(let i=0;i<8;i++){const a=Arrow(0xfde047);S.A.add(a);S.ar.push(a);}LB(S.A,'bán dẫn loại N · electron đa số','#7dd3fc',.5,0,3.3);
  S.K=SUB(g);S.ta=box(1.2,.3,1.2,0xfde047,{emissive:0xf59e0b,emissiveIntensity:.8});S.ta.position.set(-3,-2.05,0);S.K.add(S.ta);S.tb=box(1.2,16,1.2,0x38bdf8,{metalness:.4,roughness:.4,transparent:true,opacity:.8});S.tb.position.set(3,5.8,0);S.K.add(S.tb);LB(S.K,'τ_d ≈ 0,5 ps','#fde68a',.6,-3,-1.1);LB(S.K,'thời gian sống τ ≈ 0,1 µs','#7dd3fc',.6,3,11);LB(S.K,'chậm hơn hàng trăm nghìn lần','#fda4af',.55,3,10);return S;},
update(S,u,t){const c=id=>cue(id);const inK=T>=c('b8_4').start-.05;S.A.visible=!inK;S.K.visible=inK;
  if(!inK){const loop=T>=c('b8_2').start-.05;const q=loop?((t-c('b8_2').start)%3.4)/3.4:0;const nn=loop?easeInOut(cl((q-.28)/.42)):0;const inj=T<c('b8_2').start?K('b8_1',.25,.45):1;
    S.sea.forEach((m,i)=>{let x=(rnd(i,1)-.5)*11,y=.3+rnd(i,2)*1.8,z=(rnd(i,3)-.5)*2;const rush=i<18?nn:0;x=lerp(x,(rnd(i,5)-.5)*1.6,rush);y=lerp(y,.7+rnd(i,6)*1.2,rush);m.position.set(x+Math.sin(t*1.2+i)*.1,y+Math.sin(t*1.5+i*1.7)*.08,z*(1-rush*.5));plainGlow(m);setMarble(m,.6);});
    const vb=q<.66?1:q<.78?-1:q<.92?0:(q-.92)/.08;S.bl.forEach((m,i)=>{m.position.set(Math.sin(i*1.7)*.35+Math.sin(t*2+i)*.04,1.2+Math.cos(i*2.3)*.5,Math.sin(i*3.1)*.4);plainGlow(m);if(!loop||q<.66)setMarble(m,inj);else if(q<.78)dieFx(m,(q-.66)/.12,1);else if(q<.92)setMarble(m,0);else setMarble(m,vb*inj);});
    const ae=(loop&&q>.66&&q<.92)?0:(q<.66?(1-nn):vb)*inj;S.au.material.opacity=.7*ae;S.au.scale.setScalar(4+Math.sin(t*4)*.3);
    S.ar.forEach((a,i)=>{const ang=i/8*Math.PI*2;a.visible=ae>.05;a.position.set(Math.cos(ang)*.6,1.2+Math.sin(ang)*.6,0);a.rotation.z=ang;a.setLen(.2+1.1*ae);});
    pin(0,V3(0,1.9,0),'bơm đột ngột chỉ lỗ trống','điện tích dương thừa','rose',NA('b8_1',.4,.55,.93,1),90,-70);
    pin(0,V3(0,2.5,0),'Poisson: điện tích thừa → điện trường','','amber',NA('b8_2',.1,.22,.4,.5),-120,-30);pin(1,V3(-1.5,1.2,0),'Ohm: E đẩy dòng hạt đa số','','',NA('b8_2',.3,.42,.7,.8),-100,50);pin(2,V3(1,1.2,0),'liên tục: điện tích thừa chảy đi','','green',NA('b8_2',.6,.72,.93,1),100,40);
    if(T>=c('b8_2').start+c('b8_2').dur*.6)stat('τ_d = ε_s / σ','điện tích thừa ∝ e^(−t/τ_d)',K('b8_2',.6,.72));
    if(T>=c('b8_3').start){const k=K('b8_3',0,1);stat(k<.33?'σ ≈ eμₙN_d ≈ 1,92 (Ω·cm)⁻¹':k<.66?'ε_s = 11,7·ε₀ ≈ 1,036×10⁻¹² F/cm':'τ_d ≈ 5,39×10⁻¹³ s = 0,539 ps',k<.33?'Si loại N · N_d = 10¹⁶ · μₙ = 1200':'',NA('b8_3',.08,.15,.93,1));}}
  else{pin(0,V3(-3,-1.6,0),'τ_d','','amber',NA('b8_4',.05,.15,.42,.52),0,-60);stat('gần trung hòa điện: hoàn toàn chính đáng','',NA('b8_4',.6,.75,.95,1));}
}});

/* ===== b9: Haynes–Shockley ===== */
function HS(g,z){const R={z};R.slab=glass(13,1.2,1.8,0x7dd3fc,.2);R.slab.position.set(0,.6,z);g.add(R.slab);R.L=Land({x0:-6.5,x1:6.5,n:130,zw:1.6,yb:0,color:0xbe123c,opacity:.7,edge:0xfb7185});R.L.group.position.set(0,1.2,z);g.add(R.L.group);R.ms=M(g,14,HOLE,.1,2.6);
  R.pa=cyl(.18,.18,.5,0xfde047,{metalness:.7});R.pa.position.set(-5.5,1.45,z);g.add(R.pa);R.pb=cyl(.1,.1,1.2,0xcbd5e1,{metalness:.8});R.pb.position.set(4,1.8,z);g.add(R.pb);GL(0xfbbf24,1.6,-5.5,1.5,z,g);
  R.lamp=new THREE.Mesh(new THREE.SphereGeometry(.35,16,12),new THREE.MeshStandardMaterial({color:0xfde047,emissive:0xf59e0b,emissiveIntensity:.1}));R.lamp.position.set(4,3.7,z);g.add(R.lamp);R.lg=GL(0xfbbf24,3,4,3.7,z,g);return R;}
function hsSet(R,ts,t,vis=1,v=3.17){const x0=-5.5,c=x0+v*ts,sg=.3+.28*Math.sqrt(ts),A=2.6/Math.sqrt(1+.8*ts)*Math.exp(-ts/4);const fn=x=>A*Math.exp(-(x-c)*(x-c)/(2*sg*sg))+.01;R.L.update(fn);R.L.group.visible=vis>.02;
  R.ms.forEach((m,i)=>{const x=clamp2(c+sg*gz(i)*.9,-6.3,6.3);m.position.set(x,1.2+fn(x)*(.2+.7*rnd(i,9)),R.z+(rnd(i,4)-.5)*1.1);plainGlow(m);setMarble(m,vis);});
  const pk=fn(4);R.lamp.material.emissiveIntensity=.1+pk*.5;R.lg.material.opacity=Math.min(.85,.1+pk*.3);return {c,A,sg};}
ACTS.push({id:'b9',from:'b9_1',to:'b9_5',
cam:CK([['b9_1',[0,3.8,14],[-.5,1.4,0],[0,3.6,13],[-.5,1.4,0]],['b9_2',[-1.5,3.4,12.5],[-1,1.6,0],[1.5,3.4,12.5],[1,1.6,0]],['b9_3',[2,3.4,11.5],[2,1.6,0],[2.5,3.2,10.5],[2.5,1.6,0]],['b9_4',[0,3.6,13.5],[0,1.6,0],[0,3.6,13.5],[0,1.6,0]],['b9_5',[0,5.2,15],[0,1.2,0],[0,5.2,15],[0,1.2,0]]]),
build(g){const S={};S.r1=HS(g,0);S.r2=HS(g,-3.4);S.ea=HArrow(g,0xfde047,-5.5,3,0);S.ea.setLen(9.5);S.el=LB(g,'điện trường E quét xung','#fde68a',.5,-1,3.7);
  S.rl=HArrow(g,0x4ade80,-5.5,-.25,1.3);S.rl.setLen(9.5);S.rl2=HArrow(g,0x4ade80,4,-.25,1.3);S.rl2.rotation.y=Math.PI;S.rl2.setLen(9.5);S.rll=LB(g,'d','#86efac',.7,-.8,-.7,1.3);
  S.sw=new THREE.Group();g.add(S.sw);const dk=cyl(.8,.8,.2,0x0f172a,{metalness:.3});dk.rotation.x=Math.PI/2;S.sw.add(dk);const rm=new THREE.Mesh(new THREE.TorusGeometry(.8,.07,10,32),new THREE.MeshStandardMaterial({color:0xcbd5e1,metalness:.9,roughness:.25}));rm.position.z=.1;S.sw.add(rm);S.hand=box(.07,.65,.05,0xfde047);S.hand.geometry.translate(0,.3,0);S.hand.position.z=.15;S.sw.add(S.hand);S.sw.position.set(-3.2,5,0);LB(S.sw,'t₀','#fde68a',.5,0,-1.2);
  S.gh=[];for(let i=0;i<3;i++){const L=Land({x0:-6.5,x1:6.5,n:130,zw:1.6,yb:0,color:0xbe123c,opacity:.28,edge:0xfb7185});L.group.position.set(0,1.2,0);g.add(L.group);S.gh.push(L);}
  S.q1=LB(g,'chạy nhanh · E lớn','#fda4af',.5,-4,4.2,0);S.q2=LB(g,'chạy chậm · E nhỏ','#fda4af',.5,-4,4.2,-3.4);return S;},
update(S,u,t){const c=id=>cue(id);const B=T>=c('b9_5').start-.05;S.r2.slab.visible=S.r2.L.group.visible=S.r2.ms.forEach?B:B;S.r2.pa.visible=S.r2.pb.visible=S.r2.lamp.visible=S.r2.lg.visible=B;S.r2.ms.forEach(m=>m.visible=B);S.q1.visible=S.q2.visible=B;
  S.rl.visible=S.rl2.visible=S.rll.visible=T<c('b9_4').start&&!(T>=c('b9_2').start&&T<c('b9_3').start);S.sw.visible=T>=c('b9_3').start&&T<c('b9_5').start;S.gh.forEach(L=>L.group.visible=false);S.r1.slab.position.z=B?1.7:0;
  let ts=0,v=3.17;const z1=B?1.7:0;S.r1.L.group.position.z=z1;S.r1.pa.position.z=S.r1.pb.position.z=S.r1.lamp.position.z=z1;S.r1.lg.position.z=z1;S.r1.z=z1;
  if(T<c('b9_2').start)ts=0;else if(T<c('b9_3').start)ts=2*K('b9_2',.12,.97);else if(T<c('b9_4').start)ts=2+1*K('b9_3',.0,.55);else if(T<c('b9_5').start)ts=3*K('b9_4',.08,.9);else ts=6*K('b9_5',.05,.95);
  const tsF=B?Math.min(ts,3.5):ts;const vis1=(B&&ts>3.5)?0:1;const info=hsSet(S.r1,tsF,t,vis1);
  if(B){hsSet(S.r2,ts,t,1,1.58);S.r2.lamp.position.z=-1.7;}
  [.6,1.8,3].forEach((g0,i)=>{if(T>=c('b9_4').start&&T<c('b9_5').start&&ts>=g0){const o=hsSet({...S.r1,L:S.gh[i],ms:[]},g0,t,1);S.gh[i].group.visible=true;S.gh[i].group.position.z=0;}});
  S.ea.visible=S.el.visible=T>=c('b9_1').start+c('b9_1').dur*.45;
  if(T>=c('b9_3').start&&T<c('b9_5').start)S.hand.rotation.z=-Math.min(1,(ts-2)/1)*Math.PI*1.7-.2*0;
  pin(0,V3(-5.5,1.7,0),'A: bơm xung lỗ trống','','rose',NA('b9_1',.3,.45,.93,1),-20,-80);pin(1,V3(4,2.3,0),'B: đầu dò đọc tín hiệu','','green',NA('b9_1',.55,.7,.93,1),30,-80);
  stat('δp(x,t) ∝ exp[ −(x − μ_pEt)² / 4D_pt ] · e^(−t/τ)','chuông Gauss trượt đi vận tốc μ_pE',NA('b9_2',.5,.62,.95,1));
  if(T>=c('b9_3').start)stat('μ_p = d / (E · t₀)','vận tốc = quãng đường / thời gian, chia thêm E',NA('b9_3',.55,.7,.95,1));
  pin(0,V3(info.c,2.8,0),'bè ra theo √t','khuếch tán','amber',NA('b9_4',.1,.25,.93,1),0,-60);
  if(T>=c('b9_4').start)stat('D_p = (μ_pE)²(Δt)² / 16t₀','xung càng rộng, khuếch tán càng mạnh',NA('b9_4',.55,.7,.95,1));
  pin(0,V3(2,3.4,1.7),'nhanh: mất ít hạt → xung lớn','','green',NA('b9_5',.2,.35,.93,1),-120,-30);pin(1,V3(-1,3,-1.7),'chậm: ở lâu → mất nhiều → xung nhỏ','','rose',NA('b9_5',.45,.6,.93,1),-100,-60);
  if(T>=c('b9_5').start)stat('τ = (t₀₂ − t₀₁) / ln(A₁/A₂)','so diện tích xung hai lần đo',NA('b9_5',.7,.82,.95,1));
}});

/* ===== b10: mức Fermi giả ===== */
ACTS.push({id:'b10',from:'b10_1',to:'b10_6',
cam:CK([['b10_1',[0,5.6,13],[0,1.7,0],[0,5.4,12.5],[0,1.7,0]],['b10_2',[0,5.4,12.5],[0,1.7,0],[0,5.4,12.5],[0,1.7,0]],['b10_3',[0,5.4,12.5],[0,1.7,0],[.8,5.2,13.2],[.6,1.7,0]],['b10_4',[.8,5.2,13.2],[.6,1.8,0],[.8,5.2,13.2],[.6,1.8,0]],['b10_5',[.8,5.2,13.2],[.6,1.6,0],[.8,5.2,13.2],[.6,1.6,0]],['b10_6',[.8,5.4,13.5],[.6,1.7,0],[.5,5.4,13.8],[.5,1.7,0]]]),
build(g){const S={};S.pl=Plates(g,{x0:-5,x1:5,yc:3.36,yv:0});S.fg=fermiPlane(10,2.2,2.574,COL.fermi,.3);S.fn=fermiPlane(10,2.2,2.574,0x38bdf8,.3);S.fp=fermiPlane(10,2.2,2.574,0xfb7185,.3);g.add(S.fg,S.fn,S.fp);
  S.ei=box(10,.03,.05,0xffffff,{transparent:true,opacity:.55});S.ei.position.set(0,1.68,1.1);g.add(S.ei);LB(g,'E_Fi (mức thuần)','#e2e8f0',.45,-4.2,1.9,1.1);
  S.ce=M(g,16,COL.e,.12,3);S.ch=M(g,16,HOLE,.12,3);S.sp=VArrow(g,0xfde047,5.4,1.143);S.spl=LB(g,'E_Fn − E_Fp = 0,477 eV','#fde68a',.5,5.9,2.2);S.br=VArrow(g,0x4ade80,-5.4,1.68);S.brl=LB(g,'+0,298 eV','#86efac',.5,-6.1,2.1);return S;},
update(S,u,t){const c=id=>cue(id);let fn=2.574,fp=2.574,np=3;
  if(T>=c('b10_2').start&&T<c('b10_3').start){const k=easeInOut(K('b10_2',.3,.85));fn=2.574+.45*k;fp=2.574-1.3*k;}
  else if(T>=c('b10_3').start&&T<c('b10_4').start){const k=easeInOut(K('b10_3',0,.25));fn=lerp(3.024,2.574,k);fp=lerp(1.274,2.574,k);}
  else if(T>=c('b10_4').start&&T<c('b10_5').start){fn=2.5755;fp=2.574;}
  else if(T>=c('b10_5').start){const k=easeInOut(K('b10_5',.1,.7));fn=2.5755;fp=lerp(2.574,1.143,k);np=3+11*k;}
  const split=Math.abs(fn-fp)>.03;setFade(S.fg,split?0:1);setFade(S.fn,split?1:0);setFade(S.fp,split?1:0);S.fg.position.y=2.574;S.fn.position.y=fn;S.fp.position.y=fp;
  S.ce.forEach((m,i)=>{W3(m,i,t,(rnd(i,1)-.5)*9,3.1,(rnd(i,3)-.5)*1.6,.2,.08,.2,1.2);setMarble(m,1);});S.ch.forEach((m,i)=>{W3(m,i,t,(rnd(i,11)-.5)*9,.28,(rnd(i,13)-.5)*1.6,.2,.05,.2,1.2);setMarble(m,i<np-1?1:i<np?np-Math.floor(np):0);});
  S.br.visible=S.brl.visible=T>=c('b10_3').start+c('b10_3').dur*.4&&T<c('b10_4').start;S.br.setLen(.894);
  S.sp.visible=S.spl.visible=T>=c('b10_6').start;S.sp.position.y=fp;S.sp.setLen(fn-fp);S.spl.position.y=(fn+fp)/2+.2;
  pin(0,V3(-4,2.574,1),'một mức E_F lo cả n lẫn p','','amber',NA('b10_1',.3,.45,.93,1),20,-60);
  pin(0,V3(4,fn,1),'E_Fn · của electron','','',NA('b10_2',.5,.62,.93,1),-20,-60);pin(1,V3(4,fp,1),'E_Fp · của lỗ trống','','rose',NA('b10_2',.6,.72,.93,1),-20,60);
  if(T>=c('b10_3').start)stat('E_F − E_Fi = kT·ln(n₀/nᵢ) = 0,2982 eV','Si loại N · n₀ = 10¹⁵ · nᵢ = 10¹⁰',NA('b10_3',.45,.6,.95,1));
  pin(0,V3(4,2.5755,1),'E_Fn: +0,2984 eV','chỉ nhích 0,0002 eV','',NA('b10_4',.25,.4,.93,1),-20,-70);stat('n tăng 1% → E_Fn gần như đứng yên','',NA('b10_4',.55,.7,.95,1));
  pin(0,V3(4,fp,1),'E_Fp: −0,179 eV','bị hất xuống gần dải hóa trị','rose',NA('b10_5',.5,.65,.93,1),-20,70);stat('p tăng 8 bậc → E_Fp rời hẳn','10⁵ → 10¹³',NA('b10_5',.2,.35,.9,1));
  if(T>=c('b10_6').start)stat('n·p = nᵢ² · e^((E_Fn − E_Fp)/kT) ≈ 10²⁸','giản đồ của quy tắc hạt thiểu số',NA('b10_6',.4,.55,.95,1));
}});

/* ===== b11: bài tập + tổng kết ===== */
ACTS.push({id:'b11',from:'b11_1',to:'b11_4',
cam:CK([['b11_1',[0,3.6,13.5],[0,1.8,0],[0,3.4,12.5],[0,1.8,0]],['b11_2',[1,3.4,12],[1,1.6,0],[1,3.4,11],[1,1.6,0]],['b11_3',[0,3,13.5],[0,2.2,0],[0,3,13.5],[0,2.2,0]],['b11_4',[0,3,13.5],[0,2.2,0],[0,3.6,15.5],[0,2.2,0]]]),
build(g){const S={};S.A=SUB(g);S.sea=mkTank(S.A,-3.4,-.2,0,4.4,4.4,2.6,230,HOLE);S.ct=mkTank(S.A,3.6,-.2,0,1.8,2.4,1.3,60,COL.e);LB(S.A,'p₀ = 10¹⁶ (biển)','#fda4af',.55,-3.4,4.7);LB(S.A,'δn = 10¹⁴ (chỉ 1%)','#7dd3fc',.55,3.6,2.9);
  S.B=SUB(g);S.or=[];const nm=['G = R','e^(−t/τ)','liên tục + lưỡng cực','τ_d · Haynes–Shockley','E_Fn ≠ E_Fp'],cs=[0xfbbf24,0x38bdf8,0x4ade80,0xfb7185,0xc084fc];for(let i=0;i<5;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(.55,24,16),new THREE.MeshStandardMaterial({color:cs[i],emissive:cs[i],emissiveIntensity:.1,roughness:.3}));o.position.set(-6+i*3,2.2+Math.sin(i*1.3)*.5,0);S.B.add(o);const gl=GL(cs[i],3,o.position.x,o.position.y,0,S.B);gl.material.opacity=0;S.or.push({o,gl});LB(S.B,nm[i],'#e2e8f0',.75,o.position.x,o.position.y-1.1);}return S;},
update(S,u,t){const c=id=>cue(id);const A=T<c('b11_3').start-.05;S.A.visible=A;S.B.visible=!A;
  if(A){const uu=T>=c('b11_2').start?4.6*K('b11_2',.05,.9):0;tankSet(S.sea,1,t);tankSet(S.ct,Math.exp(-uu),t);
    pin(0,V3(3.6,1.6,.7),'δn/p₀ = 1% ≪ 1','kích thích mức thấp ✓','green',NA('b11_1',.5,.65,.93,1),-20,-80);pin(1,V3(-3.4,2,1.3),'n₀ = nᵢ²/N_a = 2,25×10⁴','','',NA('b11_1',.3,.45,.93,1),-100,-70);
    if(T>=c('b11_2').start){const k=K('b11_2',0,1);stat(k<.36?'δn(τ = 10 µs) ≈ 3,68×10¹³ cm⁻³':k<.68?'R′(0) = δn/τ ≈ 10¹⁹ cm⁻³s⁻¹':'t = τ·ln100 ≈ 46 µs → còn 1%',k<.36?'một τ → còn 1/e':'',NA('b11_2',.1,.18,.93,1));}}
  else{const st=[[ 'b11_3',.1],['b11_3',.45],['b11_3',.75],['b11_4',.1],['b11_4',.45]];S.or.forEach((r,i)=>{const k=K(st[i][0],st[i][1],st[i][1]+.1);const fl=T>=c('b11_4').end-1.2?.5+.5*Math.sin(t*4):0;r.o.material.emissiveIntensity=.1+1.2*k;r.gl.material.opacity=.8*k;r.o.position.y=2.2+Math.sin(i*1.3)*.5+Math.sin(t*1.3+i)*.1*k;r.gl.position.y=r.o.position.y;r.gl.scale.setScalar(1.8+k*.7+fl*.3);});}
}});
