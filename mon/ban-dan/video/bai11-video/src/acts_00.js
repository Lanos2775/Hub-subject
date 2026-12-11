/* ===== helper chung cho Buổi 8 ===== */
const LB=(g,txt,col,sz,x,y,z=0)=>{const l=label(txt,col,sz);l.position.set(x,y,z);g.add(l);return l;};
const NA=(k,a,b,c,d)=>K(k,a,b)*(1-K(k,c,d));
const CK=list=>()=>camT(list.flatMap(r=>[[r[0],0,r[1],r[2],r[5]||40],[r[0],1,r[3]||r[1],r[4]||r[2],r[5]||40]]));
const W3=(m,i,t,cx,cy,cz,rx,ry,rz,sp=1)=>{m.position.set(cx+Math.sin(t*sp*.7+i*2.1)*rx,cy+Math.sin(t*sp*.9+i*1.3)*ry,cz+Math.sin(t*sp*.6+i*3.7)*rz);plainGlow(m);return m;};
const M=(g,n,col,r=.09,gl=2.4)=>{const a=[];for(let i=0;i<n;i++){const m=marble(col,r,gl);g.add(m);a.push(m);}return a;};
const SUB=g=>{const s=new THREE.Group();g.add(s);return s;};
const win=(a,b,e=.35)=>pulse(T,cue(a).start-.05,cue(a).start+e,cue(b).end-e,cue(b).end+.05);
const gz=i=>{const u=rnd(i,7)*.97+.015,v=rnd(i,8);return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
const fx=(m,q,a=1)=>{if(q<=0){plainGlow(m);setMarble(m,a);}else if(q>=1)setMarble(m,0);else dieFx(m,q,a);};
const GL=(col,s,x,y,z,g)=>{const sp=glow(col,s);sp.position.set(x,y,z);g.add(sp);return sp;};
function mkTank(g,x,y,z,w,h,d,n,col){const G=Tank(w,h,d,n,col);G.w=w;G.h=h;G.d=d;G.position.set(x,y,z);g.add(G);return G;}
function tankSet(G,l,t,vis=1,fxw=.05){G.marbles.forEach((m,i)=>{const f=m.userData.f;m.position.set((f[0]-.5)*(G.w-.2)+Math.sin(t*2+i)*.04,.1+f[1]*(G.h-.2)+Math.abs(Math.sin(t*3+i))*.04,(f[2]-.5)*(G.d-.2));const dd=f[1]-l;if(dd<0){plainGlow(m);setMarble(m,vis);}else if(dd<fxw){dieFx(m,dd/fxw,vis);}else setMarble(m,0);});}
function Plates(g,o){const x0=o.x0,x1=o.x1,yc=o.yc,yv=o.yv,d=o.d||2.2,w=x1-x0,P={};
  const one=(y,col)=>{const b=glass(w,.18,d,col,.35);b.position.set((x0+x1)/2,y,0);g.add(b);const e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w,.18,d)),new THREE.LineBasicMaterial({color:col,transparent:true,opacity:.85}));e.position.copy(b.position);g.add(e);return b;};
  P.cb=one(yc+.09,0x38bdf8);P.vb=one(yv-.09,0xfb7185);
  P.l1=LB(g,'Dải dẫn','#7dd3fc',.5,x0+1.1,yc+.7);P.l2=LB(g,'Dải hóa trị','#fda4af',.5,x0+1.3,yv-.7);return P;}
function VArrow(g,col,x,y,z){const a=Arrow(col);a.rotation.z=Math.PI/2;a.position.set(x,y,z||0);g.add(a);return a;}
function HArrow(g,col,x,y,z){const a=Arrow(col);a.position.set(x,y,z||0);g.add(a);return a;}
function Sun(g,x,y,z,r=.6){const s=new THREE.Mesh(new THREE.SphereGeometry(r,24,16),new THREE.MeshStandardMaterial({color:0xfde047,emissive:0xf59e0b,emissiveIntensity:1.2}));s.position.set(x,y,z);g.add(s);const gl=GL(0xfbbf24,r*6,x,y,z,g);return {s,gl};}
function Trail(g,col,N=200){const pos=new Float32Array(N*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const l=new THREE.Line(geo,new THREE.LineBasicMaterial({color:col,transparent:true,opacity:.95}));l.frustumCulled=false;g.add(l);l.set=pts=>{const n=Math.min(N,pts.length);for(let i=0;i<n;i++){pos[i*3]=pts[i][0];pos[i*3+1]=pts[i][1];pos[i*3+2]=pts[i][2]||0;}geo.setDrawRange(0,n);geo.attributes.position.needsUpdate=true;};return l;}
function walk(seed,k,bias,step,ox=0,oy=0,oz=0){const p=[[ox,oy,oz]];let x=ox,y=oy;for(let i=0;i<k;i++){const a=rnd(seed+i,5)*Math.PI*2;x+=Math.cos(a)*step+bias;y+=Math.sin(a)*step;p.push([x,y,oz]);}return p;}
function Slab(g,w,h,d,y,col=0x7dd3fc,op=.15){const s=glass(w,h,d,col,op);s.position.y=y;g.add(s);const e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w,h,d)),new THREE.LineBasicMaterial({color:0xbfdbfe,transparent:true,opacity:.55}));e.position.y=y;g.add(e);return s;}
const clamp2=(v,a,b)=>Math.max(a,Math.min(b,v));
const modw=(v,a,b)=>{const r=b-a;return ((v-a)%r+r)%r+a;};
function Dial(g,x,y,z){const G=new THREE.Group();const dk=cyl(.9,.9,.2,0x0f172a,{metalness:.3});dk.rotation.x=Math.PI/2;G.add(dk);const rm=new THREE.Mesh(new THREE.TorusGeometry(.9,.07,10,32),new THREE.MeshStandardMaterial({color:0xcbd5e1,metalness:.9,roughness:.25}));rm.position.z=.1;G.add(rm);const hd=box(.07,.75,.05,0xfde047);hd.geometry.translate(0,.35,0);hd.position.z=.15;G.add(hd);G.hand=hd;G.position.set(x,y,z);g.add(G);return G;}
