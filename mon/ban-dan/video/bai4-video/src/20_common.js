/* ================= THÀNH PHẦN DÙNG CHUNG BUỔI 9.5 ================= */
const SC=1.7, AMB=0xffb020, HOLE=0xfb7185;
function tint(m,c){m.userData.core.material.color.setHex(c);m.userData.core.material.emissive.setHex(c);m.userData.glow.material.color.setHex(c);}
function dieFx(m,q,a){ // q:0→1 nổ sáng rồi tắt
  const r=m.userData.r; m.userData.core.material.opacity=a*(1-q); m.userData.glow.material.opacity=Math.min(1,.13+.8*Math.sin(Math.PI*q))*a*(1-q*.6); m.userData.glow.scale.setScalar(r*2.4*(1+4*q)); m.visible=a*(1-q*.4)>.02; }
function plainGlow(m){m.userData.glow.scale.setScalar(m.userData.r*2.4);}
function tower(h,color,w=.55){const m=box(w,h,w,color,{metalness:.7,roughness:.25});m.geometry.translate(0,h/2,0);return m;}
function setAlpha(obj,a){obj.visible=a>.02;obj.traverse(o=>{const m=o.material;if(!m)return;(Array.isArray(m)?m:[m]).forEach(mm=>{if(mm.userData.o0==null)mm.userData.o0=mm.opacity;mm.transparent=true;mm.opacity=mm.userData.o0*a;});});}
function camT(keys){
  const ks=keys.map(k=>({t:cue(k[0]).start+k[1]*cue(k[0]).dur,p:k[2],q:k[3],f:k[4]||40}));
  let a=ks[0],b=ks[ks.length-1]; if(T<=a.t){b=a;} else if(T>=b.t){a=b;} else for(let i=0;i<ks.length-1;i++) if(T>=ks[i].t&&T<=ks[i+1].t){a=ks[i];b=ks[i+1];break;}
  const k=a===b?0:easeInOut(invLerp(.7,1,invLerp(a.t,b.t,T))); CAMP.set(lerp(a.p[0],b.p[0],k),lerp(a.p[1],b.p[1],k),lerp(a.p[2],b.p[2],k)); CAMT.set(lerp(a.q[0],b.q[0],k),lerp(a.q[1],b.q[1],k),lerp(a.q[2],b.q[2],k)); return lerp(a.f,b.f,k);}
function bar(h,color,w=.09){const m=new THREE.Mesh(new THREE.BoxGeometry(w,1,w),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.9}));m.geometry.translate(0,.5,0);m.scale.y=h;return m;}
function glow(color,s=1){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:.8}));sp.scale.setScalar(s);return sp;}
function mk(group,obj,x=0,y=0,z=0){obj.position.set(x,y,z);group.add(obj);return obj;}

/* ---- BẬC THỀM / ĐẬP: cùng một tiếp giáp. Trái = vùng n (electron), phải = vùng p (lỗ trống).
   Độ cao = năng lượng electron. Bậc thềm cao H. Hạt vượt bậc thành "kẻ lạ" (vàng) rồi tái hợp. ---- */
function Step(g,o={}){
  const zw=o.zw||2.6,XL=o.XL||-6.5,XR=o.XR||8,nB=o.nB||30,nSea=o.nSea||110,nH=o.nH||38,nS=o.nS||90;
  const S={H:1.2,kT:.5,flow:0,Lp:2.2,wall:99,seaN:1,heat:1,vis:1,mode:0,hop:1,zw,XL,XR,hole:1};
  S.land=Land({x0:XL,x1:XR,n:170,zw,yb:-1.5,color:0x0b5a80,opacity:.72,edge:0x7dd3fc});g.add(S.land.group);
  S.fn=x=>S.H*ease(invLerp(-.55,.55,x));
  S.bulk=[];for(let i=0;i<nB;i++){const m=marble(COL.e,.075,2.2);m.userData.x=XL+.3+rnd(i,1)*(-1.3-XL-.3);m.userData.z=(rnd(i,2)-.5)*(zw-.3);m.userData.ph=rnd(i,3)*6.28;g.add(m);S.bulk.push(m);}
  S.sea=[];for(let i=0;i<nSea;i++){const m=marble(HOLE,.07,2);m.userData.x=1.2+rnd(i,11)*(XR-1.6);m.userData.z=(rnd(i,12)-.5)*(zw-.3);m.userData.ph=rnd(i,13)*6.28;g.add(m);S.sea.push(m);}
  S.hs=[];for(let i=0;i<nH;i++){const m=marble(COL.e,.085,2.4);g.add(m);S.hs.push(m);}
  S.st=[];for(let i=0;i<nS;i++){const m=marble(AMB,.085,2.4);g.add(m);S.st.push(m);}
  S.wallM=box(.5,2.6,zw,0xaab4c4,{metalness:.8,roughness:.3});g.add(S.wallM);
  S.frame=function(t){const H=S.H,kT=S.kT,fn=S.fn,v=S.vis;S.land.update(fn);
    S.bulk.forEach(m=>{const u=m.userData,hh=S.heat;m.position.set(u.x+Math.sin(t*1.7*hh+u.ph)*.09*hh,.09+Math.abs(Math.sin(t*3+u.ph))*.12*hh,u.z);plainGlow(m);setMarble(m,v);tint(m,COL.e);});
    const cnt=nSea*S.seaN;S.sea.forEach((m,i)=>{const u=m.userData,hh=S.heat;m.position.set(u.x+Math.sin(t*1.5*hh+u.ph)*.09*hh,H+.09+Math.abs(Math.sin(t*2.7*hh+u.ph))*.1*hh,u.z);plainGlow(m);setMarble(m,v*cl(cnt-i)*S.hole*(u.x<S.wall-.3?1:0));});
    S.hs.forEach((m,i)=>{const P=2.6+rnd(i,5)*1.6,ph=rnd(i,6)*P,k=Math.floor((t+ph)/P),s=(t+ph)/P-k,K=kT*-Math.log(1-rnd(i,7+k*13)*.9999),cross=K>=H;
      const x0=-3.4+rnd(i,8+k)*2.2,z=(rnd(i,9+k)-.5)*(S.zw-.5);let x,y,a=v*S.hop*ease(s/.06),col=COL.e,fx=0;
      if(s<.3){const u=ease(s/.3);let tx=.6;if(!cross){tx=x0;for(let q=x0;q<=.7;q+=.04){tx=q;if(fn(q)>=K)break;}}x=lerp(x0,tx,u);y=fn(x)+.09+.1*Math.sin(Math.PI*u);}
      else if(cross){const u=(s-.3)/.7;let xd=.6+S.Lp*(-Math.log(1-rnd(i,10+k)*.95));xd=Math.min(xd,S.wall-.25);x=lerp(.6,xd,easeOut(u));y=H+.09;col=AMB;fx=cl((u-.88)/.12);}
      else{let tx=x0;for(let q=x0;q<=.7;q+=.04){tx=q;if(fn(q)>=K)break;}const u=ease((s-.3)/.4);x=lerp(tx,x0,u);y=fn(x)+.09;a*=1-ease((s-.8)/.2);}
      m.position.set(x,y,z);tint(m,col);plainGlow(m);setMarble(m,a);if(fx>0)dieFx(m,fx,a);});
    S.st.forEach((m,i)=>{const Q=2.2+rnd(i,21)*1.6,ph=rnd(i,22)*Q,k=Math.floor((t+ph)/Q),s=(t+ph)/Q-k,gate=cl((S.flow-rnd(i,24+k*5))*7);
      const z=(rnd(i,25+k)-.5)*(S.zw-.5);let x,y,a=v*gate*ease(s/.08),fx=0;
      if(S.mode===1){x=lerp(.9+rnd(i,26+k)*1.2,-2.2,ease(s));y=fn(x)+.09;a*=1-ease((s-.88)/.12);}
      else{let xd=.45+S.Lp*(-Math.log(1-rnd(i,27+k)*.96));xd=Math.min(xd,S.wall-.25);x=lerp(.45,xd,easeOut(s));y=H+.09;fx=cl((s-.86)/.14);}
      m.position.set(x,y,z);tint(m,AMB);plainGlow(m);setMarble(m,a);if(fx>0)dieFx(m,fx,a);});
    S.wallM.visible=S.wall<20;S.wallM.position.set(S.wall+.25,H+1.3-1.5+1.5-1.3+.0,0);S.wallM.position.y=H+.5;
  };
  S.hide=function(){S.vis=0;};
  return S;}

/* ---- Pin: hình trụ + hai cực ---- */
function Battery(){const G=new THREE.Group();const b=cyl(.42,.42,1.3,0x1f2937,{metalness:.5});G.add(b);
  const top=cyl(.2,.2,.18,0xd1d5db);top.position.y=.74;G.add(top);const band=cyl(.435,.435,.5,0x16a34a,{metalness:.2});band.position.y=.18;G.add(band);
  const plus=label('+','#fecaca',.5);plus.position.set(0,1.1,.5);G.add(plus);const minus=label('−','#bfdbfe',.5);minus.position.set(0,-.95,.5);G.add(minus);G.userData={plus,minus};return G;}
function Knob(){const G=new THREE.Group();const b=cyl(.8,.8,.35,0x374151,{metalness:.6});b.rotation.x=Math.PI/2;G.add(b);
  const ind=box(.12,.62,.1,0xfbbf24,{emissive:0xb45309});ind.position.set(0,.4,.22);G.add(ind);const R=new THREE.Group();R.add(G);R.userData={knob:G};
  for(let i=0;i<=10;i++){const a=-2.3+i*.46;const tk=box(.05,.16,.05,0x94a3b8);tk.position.set(Math.sin(a)*1.05,Math.cos(a)*1.05,0);tk.rotation.z=-a;R.add(tk);}
  R.setAng=a=>{G.rotation.z=-a;};return R;}
function Gauge(){const G=new THREE.Group();const f=cyl(1,1,.18,0x0f172a,{metalness:.3});f.rotation.x=Math.PI/2;G.add(f);const rim=new THREE.Mesh(new THREE.TorusGeometry(1,.07,10,40),new THREE.MeshStandardMaterial({color:0xcbd5e1,metalness:.9,roughness:.25}));rim.position.z=.05;G.add(rim);
  for(let i=0;i<=10;i++){const a=-1.1+i*.22;const tk=box(.04,.14,.02,0xe2e8f0);tk.position.set(Math.sin(a)*.82,Math.cos(a)*.82,.1);tk.rotation.z=-a;G.add(tk);}
  const nd=box(.06,.8,.03,0xf43f5e,{emissive:0x9f1239});nd.geometry.translate(0,.4,0);nd.position.z=.13;G.add(nd);G.userData={needle:nd};G.setVal=v=>{nd.rotation.z=-cl(v,-1,1)*1.1;};return G;}
function Thermo(){const G=new THREE.Group();const tube=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,3.4,16),new THREE.MeshPhysicalMaterial({color:0xe2e8f0,transparent:true,opacity:.25,roughness:.1,clearcoat:1,depthWrite:false}));tube.position.y=1.9;G.add(tube);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.38,20,14),new THREE.MeshStandardMaterial({color:0xef4444,emissive:0xb91c1c,emissiveIntensity:.6}));G.add(bulb);
  const col=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,1,12),new THREE.MeshStandardMaterial({color:0xef4444,emissive:0xb91c1c,emissiveIntensity:.7}));G.add(col);
  for(let i=0;i<9;i++){const tk=box(i%2?.2:.34,.03,.03,0xcbd5e1);tk.position.set(.33,.5+i*.38,0);G.add(tk);}
  G.setLvl=l=>{const h=.3+cl(l)*2.9;col.scale.y=h;col.position.y=h/2;};return G;}
function Tank(w,h,d,n,col=AMB){const G=new THREE.Group();const gl=glass(w,h,d,0x93c5fd,.14);gl.position.y=h/2;G.add(gl);
  const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w,h,d)),new THREE.LineBasicMaterial({color:0xbfdbfe,transparent:true,opacity:.6}));ed.position.y=h/2;G.add(ed);
  G.marbles=[];for(let i=0;i<n;i++){const m=marble(col,.07,2.2);m.userData.f=[rnd(i,31),i/n,rnd(i,33)];G.add(m);G.marbles.push(m);}
  G.setLevel=(l,t,vis=1)=>{G.marbles.forEach((m,i)=>{const f=m.userData.f,on=f[1]<l;m.position.set((f[0]-.5)*(w-.2)+Math.sin(t*2+i)*.04,.1+f[1]*(h-.2)+Math.abs(Math.sin(t*3+i))*.04,(f[2]-.5)*(d-.2));plainGlow(m);setMarble(m,on?vis:0);});};
  return G;}
function Resistor(len=2.2,col=0xd6b88a){const G=new THREE.Group();const b=cyl(.3,.3,len,col,{metalness:.1,roughness:.6});b.rotation.z=Math.PI/2;G.add(b);
  [0xb45309,0x1d4ed8,0xdc2626].forEach((c,i)=>{const r=cyl(.312,.312,.12,c,{metalness:.1});r.rotation.z=Math.PI/2;r.position.x=-.5+i*.4;G.add(r);});
  const l1=cyl(.04,.04,.8,0xcbd5e1,{metalness:.9});l1.rotation.z=Math.PI/2;l1.position.x=-len/2-.35;G.add(l1);const l2=l1.clone();l2.position.x=len/2+.35;G.add(l2);
  const hot=glow(0xff5a1f,3.2);hot.material.opacity=0;G.add(hot);G.userData={hot};return G;}
function Wire(pts,color=0xd97706,r=.04){const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V3(p[0],p[1],p[2]||0)),false,'centripetal'),Math.max(2,pts.length*2),r,6),new THREE.MeshStandardMaterial({color,metalness:.9,roughness:.25,emissive:0x7c2d12,emissiveIntensity:.3}));return m;}

/* ---- Hành lang (vùng nghèo) giữa khối n và khối p: sinh cặp / tái hợp ---- */
function Hall(g,o={}){const S={W:1.4,rate:1,mode:0,F:0,vis:1,pass:.35};const BW=3.4,BH=2.3,BD=2.4,WS=2.1;
  S.nB=box(BW,BH,BD,0x0e4a6e,{metalness:.2,roughness:.5,transparent:true,opacity:.85});S.pB=box(BW,BH,BD,0x6b2144,{metalness:.2,roughness:.5,transparent:true,opacity:.85});g.add(S.nB,S.pB);
  S.floor=new THREE.Mesh(new THREE.PlaneGeometry(1,BD),new THREE.MeshBasicMaterial({color:0xf59e0b,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}));S.floor.rotation.x=-Math.PI/2;S.floor.position.y=.02;g.add(S.floor);
  S.ar=[];for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.12,.38,10),new THREE.MeshBasicMaterial({color:0xfde68a,transparent:true,opacity:.8}));c.rotation.z=-Math.PI/2;c.position.set(0,.4+i*.45,BD/2+.05);g.add(c);S.ar.push(c);}
  S.e=[];S.h=[];const N=o.N||24;for(let i=0;i<N;i++){const a=marble(COL.e,.085,2.4),b=marble(HOLE,.085,2.4);g.add(a,b);S.e.push(a);S.h.push(b);}
  S.fl=[];for(let i=0;i<N;i++){const f=glow(AMB,.1);f.material.opacity=0;g.add(f);S.fl.push(f);}
  S.frame=function(t){const W=S.W*WS;S.nB.position.set(-W/2-BW/2,BH/2,0);S.pB.position.set(W/2+BW/2,BH/2,0);S.floor.scale.x=W;
    S.ar.forEach((c,i)=>{c.visible=S.F>.02;c.position.x=Math.sin(t*1.3+i)*.0;c.scale.set(.6+S.F,.6+S.F*1.2,.6+S.F);c.material.opacity=.15+.65*S.F;c.position.x=((t*.9+i*.31)%1-.5)*W*.85;});
    for(let i=0;i<S.e.length;i++){const e=S.e[i],h=S.h[i],f=S.fl[i],P=2.3+rnd(i,41)*1.3,ph=rnd(i,42)*P,k=Math.floor((t+ph)/P),s=(t+ph)/P-k,gate=cl((S.rate-rnd(i,43+k*3))*7),
      y=.35+rnd(i,44+k)*1.9,z=(rnd(i,45+k)-.5)*(BD-.5),a=S.vis*gate;f.material.opacity=0;
      if(S.mode===0){const xb=(rnd(i,46+k)-.5)*(W-.3);
        if(s<.18){const q=s/.18;e.position.set(xb,y,z);h.position.set(xb,y,z);f.position.set(xb,y,z);f.scale.setScalar(.3+q*.9);f.material.opacity=a*(1-q)*.9;setMarble(e,a*q);setMarble(h,a*q);}
        else{const q=ease((s-.18)/.7);e.position.set(lerp(xb,-W/2-.4,q*q*(3-2*q)),y,z);h.position.set(lerp(xb,W/2+.4,q*q*(3-2*q)),y,z);const out=1-ease((s-.8)/.2);setMarble(e,a*out);setMarble(h,a*out);}
        tint(e,COL.e);tint(h,HOLE);plainGlow(e);plainGlow(h);}
      else{const xm=(rnd(i,47+k)-.5)*.5*W,rec=rnd(i,48+k)>S.pass;
        if(s<.5){const q=ease(s/.5);e.position.set(lerp(-W/2-.4,xm,q),y,z);h.position.set(lerp(W/2+.4,xm,q),y,z);setMarble(e,a*ease(s/.08));setMarble(h,a*ease(s/.08));}
        else if(rec){const q=cl((s-.5)/.2);e.position.set(xm,y,z);h.position.set(xm,y,z);f.position.set(xm,y,z);f.scale.setScalar(.2+q*1.6);f.material.opacity=a*(1-q);dieFx(e,q,a);dieFx(h,q,a);}
        else{const q=ease((s-.5)/.4);e.position.set(lerp(xm,W/2+.5,q),y,z);h.position.set(lerp(xm,-W/2-.5,q),y,z);const out=1-ease((s-.85)/.15);setMarble(e,a*out);setMarble(h,a*out);}
        tint(e,COL.e);tint(h,HOLE);if(s<.5||!rec){plainGlow(e);plainGlow(h);}}
    }};
  return S;}

function Arrow(color=0x4ade80){const G=new THREE.Group();const sh=cyl(.045,.045,1,color,{metalness:.1});sh.rotation.z=Math.PI/2;sh.position.x=.5;G.add(sh);const hd=new THREE.Mesh(new THREE.ConeGeometry(.12,.3,12),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.4}));hd.rotation.z=-Math.PI/2;G.add(hd);G.setLen=l=>{l=Math.max(.05,l);sh.scale.y=l;sh.position.x=l/2;hd.position.x=l+.14;};G.setLen(1);return G;}

/* ---- Tiếp giáp p-n dạng khối: n trái (electron), p phải (lỗ trống). Vùng nghèo [-xn, xp]. ---- */
function PN(g,o={}){
  const S={gap:0,xn:1.3,xp:1.3,grow:1,dif:0,E:0,shape:1,nI:12,vis:1,rib:0,Vb:1.2,pN:1,pP:1,heat:1,blocks:1,fermi:0,fyL:-.3,fyR:-.3,ionVis:1,Emul:1,ribOff:3.3};
  const BW=7,BH=2.3,BD=2.4,nC=o.nC||46,nD=o.nD||30,nA=9;
  S.nB=box(BW,BH,BD,0x0e4a6e,{metalness:.2,roughness:.55,transparent:true,opacity:.62});S.pB=box(BW,BH,BD,0x6b2144,{metalness:.2,roughness:.55,transparent:true,opacity:.62});S.nB.position.y=S.pB.position.y=BH/2;g.add(S.nB,S.pB);
  S.dn=glass(1,BH,BD,0xfbbf24,.3);S.dp=glass(1,BH,BD,0xa78bfa,.34);S.dn.position.y=S.dp.position.y=BH/2;g.add(S.dn,S.dp);
  S.e=[];S.h=[];for(let i=0;i<nC;i++){const a=marble(COL.e,.075,2.2),b=marble(HOLE,.075,2.2);a.userData.f=[rnd(i,1),rnd(i,2),rnd(i,3),rnd(i,4)*6.28];b.userData.f=[rnd(i,5),rnd(i,6),rnd(i,7),rnd(i,8)*6.28];g.add(a,b);S.e.push(a);S.h.push(b);}
  S.de=[];S.dh=[];for(let i=0;i<nD;i++){const a=marble(COL.e,.085,2.4),b=marble(HOLE,.085,2.4);g.add(a,b);S.de.push(a);S.dh.push(b);}
  const ionG=new THREE.OctahedronGeometry(.14);S.dI=[];S.aI=[];
  for(let i=0;i<24;i++){const m=new THREE.Mesh(ionG,new THREE.MeshStandardMaterial({color:COL.don,emissive:0xb45309,emissiveIntensity:.6,metalness:.4,roughness:.3,transparent:true}));g.add(m);S.dI.push(m);
    const n=new THREE.Mesh(ionG,new THREE.MeshStandardMaterial({color:COL.viol,emissive:0x5b21b6,emissiveIntensity:.6,metalness:.4,roughness:.3,transparent:true}));g.add(n);S.aI.push(n);}
  S.ar=[];for(let i=0;i<nA;i++){const a=Arrow(0xfde68a);g.add(a);S.ar.push(a);}
  S.rg=new THREE.Group();g.add(S.rg);S.rg.position.y=S.ribOff;S.land=Land({x0:-7.5,x1:7.5,n:170,zw:1.2,yb:-1,thick:.2,color:0x0b5a80,opacity:.9,edge:0x7dd3fc});S.rg.add(S.land.group);
  S.fL=fermiPlane(7.5,1.4,0,COL.fermi,.35);S.fL.position.x=-3.75;S.fR=fermiPlane(7.5,1.4,0,COL.fermi,.35);S.fR.position.x=3.75;S.rg.add(S.fL,S.fR);
  S.phi=function(x){const xn=S.xn*S.grow,xp=S.xp*S.grow,W=Math.max(.001,xn+xp);let f;
    if(S.shape===2){const x0=W/2,xc=x-(xp-xn)/2;f=Math.abs(xc)>=x0?(xc<0?0:1):.5+.75*(xc/x0)-.25*Math.pow(xc/x0,3);}
    else{const Em=2/W;if(x<=-xn)f=0;else if(x<=0)f=Em*(x+xn)*(x+xn)/(2*xn);else if(x<=xp)f=Em*xn/2+Em*(x-x*x/(2*xp));else f=1;}
    return f*S.Vb;};
  S.frame=function(t){const gr=S.grow,xn=S.xn*gr,xp=S.xp*gr,v=S.vis*S.blocks;
    S.nB.position.x=-BW/2-S.gap/2;S.pB.position.x=BW/2+S.gap/2;S.nB.visible=S.pB.visible=v>.02;
    S.dn.visible=S.dp.visible=gr>.03&&v>.02;S.dn.scale.x=Math.max(.01,xn);S.dn.position.x=-xn/2;S.dp.scale.x=Math.max(.01,xp);S.dp.position.x=xp/2;
    S.e.forEach((m,i)=>{const f=m.userData.f;const x=lerp(-BW+.35,-xn-.3,f[0])-S.gap/2+Math.sin(t*1.6*S.heat+f[3])*.08*S.heat;m.position.set(x,.2+f[1]*(BH-.4)+Math.abs(Math.sin(t*3+f[3]))*.08*S.heat,(f[2]-.5)*(BD-.4));plainGlow(m);setMarble(m,v);});
    S.h.forEach((m,i)=>{const f=m.userData.f;const x=lerp(xp+.3,BW-.35,f[0])+S.gap/2+Math.sin(t*1.5*S.heat+f[3])*.08*S.heat;m.position.set(x,.2+f[1]*(BH-.4)+Math.abs(Math.sin(t*3+f[3]))*.08*S.heat,(f[2]-.5)*(BD-.4));plainGlow(m);setMarble(m,v);});
    const dif=S.dif*v;
    S.de.forEach((m,i)=>{const P=2.6+rnd(i,11)*1.5,ph=rnd(i,12)*P,k=Math.floor((t+ph)/P),s=(t+ph)/P-k,gate=cl((dif-rnd(i,13+k*5))*6),xd=xp+.3+rnd(i,14+k)*2.4,y=.3+rnd(i,15+k)*1.7,z=(rnd(i,16+k)-.5)*(BD-.5);
      const x=lerp(-xn-S.gap/2,xd+S.gap/2,easeOut(s)),a=gate*ease(s/.08),fx=cl((s-.84)/.16);m.position.set(x,y,z);tint(m,COL.e);plainGlow(m);setMarble(m,a);if(fx>0)dieFx(m,fx,a);});
    S.dh.forEach((m,i)=>{const P=2.6+rnd(i,21)*1.5,ph=rnd(i,22)*P,k=Math.floor((t+ph)/P),s=(t+ph)/P-k,gate=cl((dif-rnd(i,23+k*5))*6),xd=-xn-.3-rnd(i,24+k)*2.4,y=.3+rnd(i,25+k)*1.7,z=(rnd(i,26+k)-.5)*(BD-.5);
      const x=lerp(xp+S.gap/2,xd-S.gap/2,easeOut(s)),a=gate*ease(s/.08),fx=cl((s-.84)/.16);m.position.set(x,y,z);tint(m,HOLE);plainGlow(m);setMarble(m,a);if(fx>0)dieFx(m,fx,a);});
    const cols=S.nI/2;
    for(let i=0;i<24;i++){const d=S.dI[i],a=S.aI[i],on=i<S.nI;let col=i%cols,row=Math.floor(i/cols),f=(col+.5)/cols;
      const dx=-xn*Math.pow(f,S.pN),ax=xp*Math.pow(f,S.pP),y=.55+(row%2)*1.15+rnd(i,31)*.25,z=(rnd(i,32)-.5)*(BD-.7);
      d.visible=a.visible=on&&gr>.03&&S.ionVis>.02&&v>.02;d.position.set(dx,y,z);a.position.set(ax,y,-z);d.material.opacity=a.material.opacity=ease(gr*2)*S.ionVis;d.scale.setScalar(.9+.1*Math.sin(t*2+i));a.scale.copy(d.scale);}
    const W=Math.max(.01,xn+xp);S.ar.forEach((a,i)=>{const x=lerp(-xn,xp,(i+.5)/nA);let e;if(S.shape===2){const x0=W/2,xc=x-(xp-xn)/2;e=Math.max(0,1-Math.pow(xc/x0,2));}else e=x<0?(x+xn)/Math.max(.01,xn):(xp-x)/Math.max(.01,xp);
      a.visible=S.E>.02&&gr>.03&&v>.02;a.position.set(x-.4,.45+(i%3)*.65,BD/2+.12);a.setLen(.1+S.E*S.Emul*.95*Math.max(0,e));});
    S.rg.visible=S.rib>.02;if(S.rib>.02){S.land.update(x=>S.phi(x)*S.rib);S.fL.position.y=S.fyL;S.fR.position.y=S.fyR;S.fL.visible=S.fR.visible=S.fermi>.02;setFade(S.fL,S.fermi);setFade(S.fR,S.fermi);}
  };
  return S;}

/* ---- Tụ điện: hai bản + khe điện môi ---- */
function Cap(g){const S={};S.p1=box(.14,2.2,2.4,0xcbd5e1,{metalness:.9,roughness:.2});S.p2=box(.14,2.2,2.4,0xcbd5e1,{metalness:.9,roughness:.2});S.d=glass(1,2.1,2.3,0x93c5fd,.2);g.add(S.p1,S.p2,S.d);
  S.ch=[];for(let i=0;i<10;i++){const a=marble(COL.don,.07,2),b=marble(COL.viol,.07,2);g.add(a,b);S.ch.push([a,b]);}
  S.set=function(gap,t,q=1){S.p1.position.set(-gap/2,1.1,0);S.p2.position.set(gap/2,1.1,0);S.d.scale.x=Math.max(.01,gap);S.d.position.set(0,1.1,0);
    S.ch.forEach(([a,b],i)=>{const y=.3+(i%5)*.4,z=(Math.floor(i/5)-.5)*1.2;a.position.set(-gap/2-.16,y,z);b.position.set(gap/2+.16,y,z);tint(a,COL.viol);tint(b,COL.don);plainGlow(a);plainGlow(b);setMarble(a,q);setMarble(b,q);});};
  return S;}
