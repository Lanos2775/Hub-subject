/* ===== Buổi 4: bảng màu + mô hình riêng (không dùng lại từ các buổi khác) ===== */
function plainGlow(m){m.userData.glow.scale.setScalar(m.userData.r*1.7);}
const PQ={atom:0xff6a00,val:0x2457ff,con:0x00b84a,gap:0x8a1fd0,el:0xffe500,ho:0xff2d95,wellc:0x00a7c4,bar:0xe0203a,wave:0xffe500,wave2:0xff8c00,bb1:0x2457ff,bb2:0x00c853,bb3:0xe21bd0,ok:0x00e676,no:0xff1744,metal:0xcbd5e1,ph:0xffd000,pn:0xe21bd0,ion:0xff6a00,lime:0x7dff1a,viol:0xb23cff,seat:0x1f4bd8};
const tri=x=>1-Math.abs(2*(x-Math.floor(x))-1);
function Sol(w,h,d,col,op=1,em=.15,o={}){return new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial(Object.assign({color:col,emissive:col,emissiveIntensity:(em>=.8?em*.6:em*.18),roughness:.45,metalness:.2,transparent:op<1,opacity:op,depthWrite:op>=.9},o)));}
function Edg(m,col=0xffffff,op=.6){const e=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:col,transparent:true,opacity:op}));m.add(e);return e;}
const ORB=(ids,o)=>CK(ids.map((id,i)=>{const n=ids.length;const P=a=>{const ang=lerp(o.a0,o.a1,a),r=lerp(o.r0,o.r1,a),h=lerp(o.h0,o.h1,a);return [o.c[0]+Math.sin(ang)*r,h,o.c[2]+Math.cos(ang)*r];};const Tg=a=>[o.c[0]+(o.tx||0)*a,lerp(o.c[1],o.c1==null?o.c[1]:o.c1,a),o.c[2]];return [id,P(i/n),Tg(i/n),P((i+1)/n),Tg((i+1)/n),o.fov||40];}));
function Beads(g,n,r,col){const a=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.4}));g.add(m);a.push(m);}return a;}
function bcol(m,c){m.material.color.setHex(c);m.material.emissive.setHex(c);}
/* lưới phòng (các đường kẻ) */
function Lat3(nx,ny,nz,sx,sy,sz,col,op){const pts=[];
 for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++)pts.push(i*sx,j*sy,0,i*sx,j*sy,nz*sz);
 for(let i=0;i<=nx;i++)for(let k=0;k<=nz;k++)pts.push(i*sx,0,k*sz,i*sx,ny*sy,k*sz);
 for(let j=0;j<=ny;j++)for(let k=0;k<=nz;k++)pts.push(0,j*sy,k*sz,nx*sx,j*sy,k*sz);
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
 const l=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:col,transparent:true,opacity:op}));l.position.set(-nx*sx/2,0,-nz*sz/2);return l;}
/* tấm dải năng lượng: thân màu + lưới phòng, đặt theo [lo,hi] */
function Slab(g,w,d,col,nx=8,ny=3,nz=3){const G=new THREE.Group();g.add(G);
 const b=Sol(w,1,d,col,.58,.8);b.geometry.translate(0,.5,0);G.add(b);Edg(b,0xffffff,.7);
 const l=Lat3(nx,ny,nz,w/nx,1/ny,d/nz,0xffffff,.45);G.add(l);G.b=b;G.l=l;G.w=w;G.d=d;G.nx=nx;G.ny=ny;G.nz=nz;
 G.put=(lo,hi,c)=>{G.position.y=lo;G.b.scale.y=Math.max(.001,hi-lo);G.l.scale.y=Math.max(.001,hi-lo);if(c!=null){G.b.material.color.setHex(c);G.b.material.emissive.setHex(c);}};
 G.room=(i)=>{const x=i%nx,y=Math.floor(i/nx)%ny,z=Math.floor(i/(nx*ny));return [(x+.5)*w/nx-w/2,G.position.y+(y+.5)*G.b.scale.y/ny,(z+.5)*d/nz-d/2];};
 return G;}
/* đường ray E-k bằng hạt */
const EKY0=-1.3,EKS=.85;
function Ecry(u){const a=Math.abs(u),m=Math.min(3,Math.floor(a)+1),s=Math.sign(u)||1,shift=Math.floor(m/2)*2,up=u-s*shift,c=(1-Math.cos(Math.PI*up))/2;let y;if(m===1)y=1.0*c;else if(m===2)y=3.2-1.6*c;else y=3.55+2.45*c;return {y,up,m};}
function EKpos(u,q,f){const c=Ecry(u),y=lerp(2/3*u*u,c.y,q),x=lerp(u,c.up,f);return [x*2,EKY0+y*EKS,c.m,c.y,c.up];}
/* ghế bậc thang: n hàng theo năng lượng (mật độ trạng thái) */
function Amph(g,col,dir,y0,rows,nTop,step=.2,sw=.26){const S=SUB(g);S.rows=[];S.seats=[];S.dir=dir;S.y0=y0;S.sw=sw;
 for(let j=1;j<=rows;j++){const n=Math.round(nTop*Math.sqrt(j/rows));const row=[];for(let s=0;s<n;s++){const c=Sol(sw*.82,.07,.2,col,1,.5);c.position.set((s-(n-1)/2)*sw,y0+dir*step*j,-j*.2);S.add(c);row.push(c);S.seats.push(c);}S.rows.push(row);}
 S.mar=[];S.setMar=(fn,colm,t)=>{let k=0;S.rows.forEach((row,ji)=>{const cnt=Math.round(fn(ji+1)*row.length);row.forEach((c,s)=>{if(k>=S.mar.length){const m=marble(colm,.085,2.2);S.add(m);S.mar.push(m);}const m=S.mar[k++];m.position.set(c.position.x,c.position.y+.1+Math.abs(Math.sin(t*2+k))*.02,c.position.z);tint(m,colm);plainGlow(m);setMarble(m,s<cnt?1:0);});});for(;k<S.mar.length;k++)setMarble(S.mar[k],0);};
 return S;}
/* cột ghế Fermi: L mức, 12 ghế mỗi mức */
function Column(g,x0,L=26,step=.21,sw=.3){const S=SUB(g);S.position.x=x0;S.L=L;S.step=step;S.y0=-1.7;S.sw=sw;S.seat=[];S.m=[];
 for(let j=0;j<L;j++)for(let s=0;s<12;s++){const c=Sol(.24,.05,.24,0x3a4f8a,1,.2);c.position.set((s-5.5)*sw,S.y0+j*step,0);S.add(c);S.seat.push(c);const m=marble(PQ.el,.085,2.2);m.position.copy(c.position);m.position.y+=.1;S.add(m);S.m.push(m);}
 S.wp=glass(12*sw+.4,.03,1.1,0x00e5ff,.5);S.add(S.wp);S.wl=LB(S,'E_F','#7df9ff',.5,-12*sw/2-.9,0,0);
 S.hi=new THREE.Mesh(new THREE.BoxGeometry(12*sw+.2,.17,.7),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,wireframe:true}));S.add(S.hi);
 S.yL=j=>S.y0+j*step;
 S.set=(kTl,jF,t,o={})=>{const fn=o.fn||(x=>kTl<=0?(x<0?1:0):1/(1+Math.exp(x/kTl)));S.wp.position.y=S.yL(jF);S.wl.position.y=S.yL(jF)+.22;
  for(let j=0;j<L;j++){const f=fn(j-jF);for(let s=0;s<12;s++){const i=j*12+s,u=((s*5+j*7)%12+.5)/12,wob=kTl>0?.07*Math.sin(t*.9+s*1.7+j*.9):0;let a=cl((f-(u+wob))*9+.5,0,1);const m=S.m[i];m.position.set((s-5.5)*sw+Math.sin(t*2+i)*.01,S.yL(j)+.1+Math.abs(Math.sin(t*2.5+i))*.012,0);plainGlow(m);
   if(o.holes&&j<jF&&a<.5){tint(m,PQ.ho);setMarble(m,1-a);}else{tint(m,PQ.el);setMarble(m,a);}}}
  if(o.hl!=null){S.hi.position.y=S.yL(o.hl);S.hi.material.opacity=.9;}else S.hi.material.opacity=0;};
 return S;}
