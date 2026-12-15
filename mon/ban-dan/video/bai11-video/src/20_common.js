/* ================= THÀNH PHẦN DÙNG CHUNG: TIẾP XÚC KIM LOẠI–BÁN DẪN ================= */
/* Quy ước: độ cao = năng lượng electron. Mức Fermi kim loại ở y=0.
   Trước tiếp xúc nền bán dẫn phẳng ở độ cao φB0 (lift = Vbi); sau cân bằng nền hạ về φn (lift = 0),
   mép sát kim loại luôn giữ ở φB0. Phân cực ngược: lift = +V_R ; thuận: lift = −V_a. */
const SC=1.7; // đơn vị cao / vôn
function Contact(g,o={}){
  let phiB=(o.phiB==null?1.09:o.phiB)*SC; const phin=(o.phin==null?.206:o.phin)*SC; let Vbi=phiB-phin; let W0=o.W0||1.9; const XL=o.XL||-5.2, XR=o.XR||6.2, zw=o.zw||2.4;
  const C={g,phiB,phin,Vbi,W0,XL,XR,zw,lift:0,W:W0,bulk:phin,ions:[],bulkM:[],hs:[],hm:[]};
  // kim loại: khối bạc + biển electron
  const metal=box(-XL,1.3,zw,o.metalCol||0xaab4c4,{metalness:.8,roughness:.28}); metal.position.set(XL/2,-.65,0); g.add(metal); C.metal=metal;
  const sea=new THREE.Mesh(new THREE.BoxGeometry(-XL-.02,.5,zw-.04),new THREE.MeshBasicMaterial({color:0x2a8fd6,transparent:true,opacity:.28,depthWrite:false})); sea.position.set(XL/2,-.25,0); g.add(sea);
  C.land=Land({x0:0,x1:XR,n:130,zw,yb:-1.3,color:0x0b5a80,opacity:.66,edge:0x7dd3fc}); g.add(C.land.group);
  C.fm=fermiPlane(-XL,zw,0,COL.fermi,.32); C.fm.position.x=XL/2; g.add(C.fm);
  C.fs=fermiPlane(XR,zw,0,COL.fermi,.3); C.fs.position.x=XR/2; g.add(C.fs);
  // vùng nghèo: hộp mờ + ion donor
  C.dep=new THREE.Mesh(new THREE.BoxGeometry(1,1,zw),new THREE.MeshBasicMaterial({color:0xf59e0b,transparent:true,opacity:.0,depthWrite:false})); C.dep.visible=false; g.add(C.dep);
  const ionM=new THREE.MeshStandardMaterial({color:COL.don,emissive:0xb45309,emissiveIntensity:.8,metalness:.4,roughness:.3,transparent:true});
  for(let ix=0;ix<9;ix++)for(let iz=0;iz<3;iz++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(.1),ionM.clone());m.userData={fx:(ix+.5)/9,z:(iz-1)*.7+(ix%2)*.18};g.add(m);C.ions.push(m);}
  // electron nền bán dẫn
  for(let i=0;i<30;i++){const m=marble(COL.e,.085,2.2);m.userData.x=.15+rnd(i,1)*(XR-.6);m.userData.z=(rnd(i,2)-.5)*(zw-.4);m.userData.ph=rnd(i,3)*6.28;g.add(m);C.bulkM.push(m);}
  // hopper: s→m (từ bán dẫn) và m→s (từ kim loại)
  for(let i=0;i<34;i++){const m=marble(COL.e,.1);g.add(m);C.hs.push(m);} for(let i=0;i<14;i++){const m=marble(0x7dd3fc,.1);g.add(m);C.hm.push(m);}
  C.ec=x=>x<0?0:(x>=C.W?C.bulk:C.bulk+(phiB-C.bulk)*Math.pow(1-x/C.W,2));
  C.set=function(lift){this.lift=lift;this.bulk=phin+lift;
    const d=Math.max(0,phiB-this.bulk);this.W=d<1e-3?.001:W0*Math.sqrt(d/Vbi);
    this.land.yb=Math.min(-1.3,this.bulk-.9);this.land.update(x=>this.ec(x));
    this.dep.scale.set(this.W,2.1,1);this.dep.position.set(this.W/2,this.ec(this.W)-.9+.5,0); this.dep.position.y=-.1+Math.max(phiB,this.bulk)/2;
    this.dep.scale.y=Math.max(phiB,this.bulk)+1.3; this.dep.position.y=(Math.max(phiB,this.bulk)-1.3)/2;
    this.fs.position.y=lift;};
  C.ionsFrame=function(vis=1,t=0){this.ions.forEach(m=>{const x=m.userData.fx*this.W;const a=vis*ease((this.W-x)/.2+.0)*cl(this.W*3);m.visible=a>.03&&x<this.W-.01;
    if(m.visible){m.position.set(x,this.ec(x)-.38,m.userData.z);m.material.opacity=a;m.scale.setScalar(.85+.1*Math.sin(t*2+m.userData.fx*9));}});};
  C.marblesFrame=function(t,heat=1,vis=1,gap=0.12){this.bulkM.forEach(m=>{const u=m.userData,x=u.x+Math.sin(t*1.7*heat+u.ph)*.07*heat,a=vis*ease((u.x-this.W)/.3-gap);
    m.position.set(x,this.ec(u.x)+.1+Math.abs(Math.sin(t*3.1*heat+u.ph))*.1*heat,u.z);setMarble(m,a);});};
  /* hopper: kT hiển thị kTd (cao hơn thật để thấy được). P(vượt)=exp(−H/kTd) với H = φB − nền */
  C.hoppersFrame=function(t,vis=1,kTd=.24,eqH=null){const H=phiB-this.bulk, Heq=eqH==null?Vbi:eqH;
    this.hs.forEach((m,i)=>{const P=2.2+rnd(i,5)*1.4,ph=rnd(i,6)*P,k=Math.floor((t+ph)/P),s=((t+ph)/P)-k,K=kTd*-Math.log(1-rnd(i,7+k*13)*.9999);
      const x0=this.W+.25+rnd(i,8+k)*2.2,z=(rnd(i,9+k)-.5)*(zw-.5),y0=this.ec(x0),cross=K>=H&&this.W>.05;let x,y,a=vis;
      let xt=x0;if(!cross){const ht=y0+K;for(let q=x0;q>=0;q-=.03){if(this.ec(q)>=ht){xt=q;break;} xt=q;}}
      if(s<.45){const u=ease(s/.45);const tx=cross?0:xt;x=lerp(x0,tx,u);y=this.ec(x)+.1;}
      else if(cross){const u=ease((s-.45)/.4);x=-u*1.3;y=lerp(phiB,0,u*u)+.1;a*=1-ease((s-.8)/.2);}
      else{const u=ease((s-.45)/.55);x=lerp(xt,x0,u);y=this.ec(x)+.1;}
      a*=ease(s/.08);const ok=x0<XR-.2; m.position.set(x,y,z);setMarble(m,ok?a:0);});
    this.hm.forEach((m,i)=>{const P=2.6+rnd(i,15)*1.6,ph=rnd(i,16)*P,k=Math.floor((t+ph)/P),s=((t+ph)/P)-k,cross=rnd(i,17+k*7)<Math.exp(-Heq/kTd)*7;
      const xs=-.5-rnd(i,18+k)*2.6,z=(rnd(i,19+k)-.5)*(zw-.5);let x,y;const top=cross?phiB+.15:phiB*(.25+.55*rnd(i,20+k));
      if(!cross){const u=Math.sin(Math.PI*cl(s*1.4));x=lerp(xs,-.15,ease(s));y=.1+top*u;}
      else if(s<.5){const u=s/.5;x=lerp(xs,0,u);y=.1+(phiB+.05)*Math.sin(Math.PI/2*u);}
      else{const u=ease((s-.5)/.5);x=u*1.2;y=lerp(phiB+.1,this.ec(x)+.1,u*u);}
      m.position.set(x,y,z);setMarble(m,vis*ease(s/.1)*(1-ease((s-.85)/.15)));});};
  C.hideHop=function(){this.hs.concat(this.hm).forEach(m=>setMarble(m,0));};
  C.setW0=function(v){W0=v;};
  C.setB=function(v){phiB=v*SC;Vbi=phiB-phin;C.phiB=phiB;C.Vbi=Vbi;};
  C.surf=x=>V3(x,C.ec(x),0);
  C.set(0);return C;}

/* ---- Thang bi nhỏ (ví dụ "cột") ---- */
function tower(h,color,w=.55){const m=box(w,h,w,color,{metalness:.7,roughness:.25});m.geometry.translate(0,h/2,0);return m;}

/* ---- Tiện ích chung ---- */
function setAlpha(obj,a){obj.visible=a>.02;obj.traverse(o=>{const m=o.material;if(!m)return;(Array.isArray(m)?m:[m]).forEach(mm=>{if(mm.userData.o0==null)mm.userData.o0=mm.opacity;mm.transparent=true;mm.opacity=mm.userData.o0*a;});});}
function camT(keys){ // keys: [[cueId,frac,[pos],[tgt],fov],...] theo thời gian tuyệt đối của cue
  const ks=keys.map(k=>({t:cue(k[0]).start+k[1]*cue(k[0]).dur,p:k[2],q:k[3],f:k[4]||40}));
  let a=ks[0],b=ks[ks.length-1]; if(T<=a.t){b=a;} else if(T>=b.t){a=b;} else for(let i=0;i<ks.length-1;i++) if(T>=ks[i].t&&T<=ks[i+1].t){a=ks[i];b=ks[i+1];break;}
  const k=a===b?0:easeInOut(invLerp(.7,1,invLerp(a.t,b.t,T))); CAMP.set(lerp(a.p[0],b.p[0],k),lerp(a.p[1],b.p[1],k),lerp(a.p[2],b.p[2],k)); CAMT.set(lerp(a.q[0],b.q[0],k),lerp(a.q[1],b.q[1],k),lerp(a.q[2],b.q[2],k)); return lerp(a.f,b.f,k);}
function bar(h,color,w=.09){const m=new THREE.Mesh(new THREE.BoxGeometry(w,1,w),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.9}));m.geometry.translate(0,.5,0);m.scale.y=h;return m;}
function glow(color,s=1){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:.8}));sp.scale.setScalar(s);return sp;}
