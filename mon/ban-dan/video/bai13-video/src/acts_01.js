/* ===== Buổi 13 (BJT): bảng màu + mô hình riêng ===== */
function plainGlow(m){m.userData.glow.scale.setScalar(m.userData.r*1.7);}
const PB={E:0xff7a1a,B:0xff3d9a,C:0x2f55e0,dep:0x7c3aed,el:0x00f0ff,ho:0xffe500,gate:0xffcf33,wall:0xff2d55,ramp:0x5fae00,water:0x1585e6,over:0xff2e12,metal:0xcbd5e1,cur:0x00c853,warn:0xff2d55};
function Sol(w,h,d,col,op=1,em=.15,o={}){return new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial(Object.assign({color:col,emissive:col,emissiveIntensity:(em>=.8?em*.6:em*.18),roughness:.45,metalness:.2,transparent:op<1,opacity:op,depthWrite:op>=.9},o)));}
function Edg(m,col=0xffffff,op=.6){const e=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:col,transparent:true,opacity:op}));m.add(e);return e;}
function Tube(g,x0,y0,x1,y1,r,col,op=.3){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy);const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,20,1,true),new THREE.MeshPhysicalMaterial({color:col,transparent:true,opacity:op,roughness:.15,side:THREE.DoubleSide,depthWrite:false,emissive:col,emissiveIntensity:.12}));m.position.set((x0+x1)/2,(y0+y1)/2,0);m.rotation.z=Math.atan2(dy,dx)-Math.PI/2;g.add(m);return m;}
const BX0=-2.4;
/* --- khối BJT trong suốt: E cam, B hồng, C xanh dương, nghèo tím, hạt cyan/vàng --- */
function Bjt3(g){const S=SUB(g);
 const mk=(col,op)=>{const p=Sol(1,3,3,col,op,1,{emissiveIntensity:.5});p.geometry.translate(.5,0,0);p.position.y=1.5;Edg(p,0xffffff,.65);S.add(p);return p;};
 S.pE=mk(PB.E,.62);S.pB=mk(PB.B,.66);S.pC=mk(PB.C,.62);
 S.d1=Sol(1,3,2.96,PB.dep,.68,.6);S.d1.geometry.translate(.5,0,0);S.d1.position.y=1.5;S.add(S.d1);Edg(S.d1,0xe9d5ff,.8);
 S.d2=Sol(1,3,2.96,PB.dep,.68,.6);S.d2.geometry.translate(.5,0,0);S.d2.position.y=1.5;S.add(S.d2);Edg(S.d2,0xe9d5ff,.8);
 S.wl=Sol(.14,1,2.9,PB.wall,.78,.9);S.wl.geometry.translate(0,.5,0);S.add(S.wl);
 S.tE=Sol(.22,2.6,2.6,PB.metal,1,.1,{metalness:.8,roughness:.25});S.tE.position.set(-6.1,1.5,0);S.add(S.tE);
 S.tC=Sol(.22,2.6,2.6,PB.metal,1,.1,{metalness:.8,roughness:.25});S.add(S.tC);
 S.tB=Sol(.8,.18,1.4,PB.metal,1,.1,{metalness:.8,roughness:.25});S.add(S.tB);S.wB=cyl(.07,.07,.5,0xcbd5e1,{metalness:.6});S.add(S.wB);
 S.dpE=[];S.dpB=[];S.dpC=[];for(let i=0;i<18;i++)S.dpE.push(Dopant(S,0xffe3bf,.1));for(let i=0;i<5;i++)S.dpB.push(Dopant(S,0xffd0e8,.1));for(let i=0;i<7;i++)S.dpC.push(Dopant(S,0xcbd9ff,.1));
 S.fa=[0,1,2].map(i=>{const a=Arrow(0xa3e635);a.rotation.y=Math.PI;S.add(a);return a;});
 S.e=M(S,44,PB.el,.1,2.2);S.h=M(S,24,PB.ho,.1,2.2);S.pe=M(S,28,PB.el,.09,2);S.ph=M(S,28,PB.ho,.09,2);S.hc=M(S,8,PB.ho,.1,2.4);
 S.l1=LB(S,'emitter n⁺⁺','#ffb27a',.55,-4.2,3.7,0);S.l2=LB(S,'cơ sở p','#ff9ccb',.55,-1.8,4.6,0);S.l3=LB(S,'collector n','#93b0ff',.55,.6,3.7,0);
 S.hl=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1,1,1)),new THREE.LineBasicMaterial({color:0xfff176,transparent:true,opacity:0}));S.add(S.hl);
 S.set=(o,t)=>{o=o||{};const bw=o.bw||1.2,vcb=o.vcb||0,vbe=o.vbe==null?0:o.vbe,xB0=BX0,xB1=xB0+bw,xCe=xB1+4.4;
  S.x={xB0,xB1,xCe};S.pE.position.x=-6;S.pE.scale.x=3.6;S.pB.position.x=xB0;S.pB.scale.x=bw;S.pC.position.x=xB1;S.pC.scale.x=4.4;
  const w1=.5-.25*vbe,w2b=Math.min(bw-.3,vcb*(bw-.3)),w2c=.45+vcb*.9;
  S.d1.position.x=xB0-w1/2;S.d1.scale.x=w1;const l2=xB1-(w2b+.08);S.d2.position.x=l2;S.d2.scale.x=w2b+.08+w2c;S.nb=bw-w1/2-(w2b+.08);S.d2l=l2;S.d2r=l2+w2b+.08+w2c;
  S.wl.visible=!o.nowall;S.wl.position.x=xB0;S.wl.scale.y=lerp(3.0,.25,vbe);
  S.tC.position.set(xCe+.11,1.5,0);S.tB.position.set(xB0+bw/2,3.09,0);S.wB.position.set(xB0+bw/2,3.45,0);S.wB.visible=!o.baseOpen;S.tB.visible=true;
  S.l1.position.x=-4.2;S.l2.position.x=xB0+bw/2;S.l3.position.x=xB1+2.2;
  const dp=!!o.dop;const sc=(arr,x0,x1,sd)=>arr.forEach((d,i)=>{d.visible=dp;d.position.set(x0+rnd(i+sd,1)*(x1-x0),.25+rnd(i+sd,2)*2.5,(rnd(i+sd,3)-.5)*2.6);d.rotation.y=t;});
  sc(S.dpE,-5.8,-2.6,0);sc(S.dpB,xB0+.15,xB1-.15,30);sc(S.dpC,xB1+.3,xCe-.2,60);
  S.fa.forEach((a,i)=>{a.visible=!!o.field;a.position.set(S.d2r-.12-i*.12,.8+i*.8,0);a.scale.x=Math.max(.2,(S.d2r-S.d2l)*.5);});
  const v=.22,rc=o.recomb||0,nE=Math.round(clamp2(o.inj||0,0,1)*44);
  S.e.forEach((m,i)=>{if(i>=nE){setMarble(m,0);return;}const ph=(i*.6180339)%1,q=ph+t*v,nc=Math.floor(q),u=q-nc;let x,amp=.05;
   if(u<.3)x=-5.8+(u/.3)*3.4;else if(u<.6){x=xB0+((u-.3)/.3)*bw;amp=.16;}else x=xB1+((u-.6)/.4)*(xCe-.4-xB1);
   const y=.35+rnd(i+nc*7,2)*2.3+Math.sin(t*9+i*2.3)*amp,z=(rnd(i+nc*7,3)-.5)*2.5;m.position.set(x,y,z);plainGlow(m);
   const doom=rnd(i*5+nc*13,9)<rc,da=.3+.3*(.3+rnd(i+nc,6)*.55);if(doom)fx(m,(u-da)/.05,1);else setMarble(m,1);});
  const nH=Math.round(clamp2(o.back||0,0,1)*24);S.h.forEach((m,i)=>{if(i>=nH){setMarble(m,0);return;}const q=(i*.381966)%1+t*v,u=q-Math.floor(q),nc=Math.floor(q);
   m.position.set(xB0-u*(xB0+5.7),.35+rnd(i+nc*3,12)*2.3+Math.sin(t*7+i)*.05,(rnd(i+nc*3,13)-.5)*2.5);plainGlow(m);setMarble(m,u>.92?(1-u)*12:1);});
  const nc2=Math.round(o.pileE||0);S.pe.forEach((m,i)=>{if(i>=nc2){setMarble(m,0);return;}m.position.set(xB0+.12+Math.pow(rnd(i,4),1.9)*(bw-.25)+Math.sin(t*3+i)*.03,.3+rnd(i,5)*2.4+Math.sin(t*6+i)*.1,(rnd(i,6)-.5)*2.5);plainGlow(m);setMarble(m,1);});
  const nh2=Math.round(o.pileH||0);S.ph.forEach((m,i)=>{if(i>=nh2){setMarble(m,0);return;}m.position.set(xB0+.12+rnd(i,14)*(bw-.25)+Math.sin(t*2+i)*.04,.3+rnd(i,15)*2.4+Math.sin(t*5+i)*.08,(rnd(i,16)-.5)*2.5);plainGlow(m);setMarble(m,1);});
  const nl=Math.round(o.leakC||0);S.hc.forEach((m,i)=>{if(i>=nl){setMarble(m,0);return;}const q=(i*.37)%1+t*.16,u=q-Math.floor(q);m.position.set(xB1+2.6-u*(2.6+bw*.5),.4+rnd(i,17)*2.2,(rnd(i,18)-.5)*2.4);plainGlow(m);setMarble(m,u>.9?(1-u)*10:1);});
  const h=o.hl;S.hl.visible=!!h;if(h){S.hl.position.set((h[0]+h[1])/2,(h[2]+h[3])/2,0);S.hl.scale.set(h[1]-h[0],h[3]-h[2],3.3);S.hl.material.opacity=.55+.4*Math.sin(t*6);}
  };return S;}
/* --- đập nước (ẩn dụ mở đầu) --- */
function Dam(g){const S=SUB(g);
 const rs=Sol(4,2.8,3.4,0xffffff,.1,0);rs.position.set(-6,1.4,0);S.add(rs);Edg(rs,0xffd2a8,.9);
 S.w=Sol(3.8,2.4,3.2,PB.E,.7,1,{emissiveIntensity:.5});S.w.position.set(-6,1.25,0);S.add(S.w);
 S.gt=Sol(.28,3.4,3.4,PB.gate,1,.4,{metalness:.6});S.add(S.gt);Edg(S.gt,0xfff3bf,.9);
 const fl=Sol(3.6,.3,3.4,PB.B,.95,1,{emissiveIntensity:.45});fl.position.set(-2.2,.05,0);S.add(fl);Edg(fl,0xffd0e8,.8);
 [-1.7,1.7].forEach(z=>{const w=Sol(3.6,.9,.12,PB.B,.4,.3);w.position.set(-2.2,.65,z);S.add(w);});
 const pit=Sol(5,1.9,3.4,PB.C,.6,1,{emissiveIntensity:.45});pit.position.set(2.9,-1.0,0);S.add(pit);Edg(pit,0xbfd0ff,.85);
 S.pw=Sol(4.8,1,3.2,PB.C,.8,1,{emissiveIntensity:.55});S.add(S.pw);
 S.hole=[-3.2,-2.2,-1.2].map(x=>{const d=cyl(.16,.16,.34,0x05060a,{metalness:0});d.position.set(x,.08,0);S.add(d);return d;});
 S.b=M(S,40,PB.el,.12,2.2);S.dr=M(S,6,PB.ho,.12,2.6);
 LB(S,'EMITTER · hồ chứa','#ffb27a',.55,-6,3.4,0);LB(S,'CƠ SỞ · kênh ngắn','#ff9ccb',.55,-2.2,1.8,0);LB(S,'COLLECTOR · vực sâu','#93b0ff',.55,2.9,.7,0);S.lg=LB(S,'cửa đập = V_BE','#fde68a',.55,-5.6,4.4,0);
 S.set=(d,t)=>{const gap=d*1.6;S.gt.position.set(-4.1,gap+1.7,0);S.lg.position.y=gap+3.2;const rate=Math.pow(d,1.6),n=Math.round(rate*40);
  S.pw.scale.y=.4+rate*.7;S.pw.position.set(2.9,-1.9+(1*(.4+rate*.7))/2,0);
  S.b.forEach((m,i)=>{if(i>=n){setMarble(m,0);return;}const q=(i*.6180339)%1+t*.2*(.5+rate),u=q-Math.floor(q),nc=Math.floor(q);let x,y;
   if(u<.3){x=-7.5+(u/.3)*3.3;y=.5+rnd(i,2)*1.5-(u*.3);}else if(u<.75){x=-4.1+((u-.3)/.45)*3.6;y=.55+(gap<.6?0:0)+.1;}else{const k=(u-.75)/.25;x=-.5+k*1.6;y=.55-k*k*2.1;}
   const z=(rnd(i,3)-.5)*2.6;m.position.set(x,y,z);plainGlow(m);setMarble(m,u>.97?(1-u)*30:1);});
  const nd=Math.round(clamp2(rate*1.2,0,1)*6);S.dr.forEach((m,i)=>{if(i>=nd){setMarble(m,0);return;}const q=(i*.41)%1+t*.25,u=q-Math.floor(q);m.position.set(-3.2+(i%3)*1,.1-u*2.0,(rnd(i,9)-.5)*.6);plainGlow(m);setMarble(m,u>.85?(1-u)*6:1);});};return S;}
/* --- cầu trượt nồng độ electron trong cơ sở --- */
function Slide3(g){const S=SUB(g);const N=40;S.st=[];for(let i=0;i<N;i++){const b=Sol(8/N*1.05,1,2.4,PB.ramp,1,.1);b.geometry.translate(0,.5,0);S.add(b);S.st.push(b);}
 const pl=Sol(8.4,.3,2.6,PB.B,.85,.4);pl.position.set(0,-.2,0);S.add(pl);Edg(pl,0xffd0e8,.8);
 S.ew=Sol(.7,3.6,2.6,PB.E,.5,.4);S.ew.position.set(-4.5,1.6,0);S.add(S.ew);Edg(S.ew,0xffd2a8,.8);
 S.cw=Sol(.7,.5,2.6,PB.C,.55,.4);S.add(S.cw);Edg(S.cw,0xbfd0ff,.8);
 S.bl=M(S,18,PB.el,.15,2.2);LB(S,'phía emitter','#ffb27a',.5,-4.5,4.3,0);S.lc=LB(S,'phía collector','#93b0ff',.5,4.3,1,0);LB(S,'độ cao = nồng độ electron','#d9f99d',.5,1,4.3,0);
 S.set=(o,t)=>{const h0=o.h0==null?2:o.h0,w=o.w||8,r=o.r||.1,x0=-4;
  const prof=u=>u>=1?0:(r<.02?1-u:Math.sinh(r*(1-u))/Math.sinh(r));
  S.st.forEach((b,i)=>{const x=x0+(i+.5)*8/N,u=(x-x0)/w;const h=u>=1?0:h0*prof(u);b.position.set(x,0,0);b.scale.y=Math.max(.001,h);b.visible=h>.01;});
  S.cw.position.set(x0+w+.35,.15,0);S.lc.position.x=x0+w+.3;
  const flux=clamp2(h0/w/.4,0,1.4),n=Math.round(clamp2(flux,0,1)*18),sv=.1+.5*flux,sv2=o.survive==null?1:o.survive;
  S.bl.forEach((m,i)=>{if(i>=n){setMarble(m,0);return;}const q=(i*.6180339)%1+t*sv,nc=Math.floor(q),u=q-nc,x=x0+u*w;const y=h0*prof(u)+.17;
   m.position.set(x,y,(rnd(i+nc*5,3)-.5)*2);plainGlow(m);const doom=rnd(i*3+nc*11,8)>sv2,da=.2+.6*rnd(i+nc,5);if(doom)fx(m,(u-da)/.06,1);else setMarble(m,u>.97?(1-u)*30:1);});};return S;}
