/* ===== Buổi 12: bảng màu rõ ràng + mô hình riêng ===== */
function plainGlow(m){m.userData.glow.scale.setScalar(m.userData.r*1.7);}
const PC={gate:0xf59e0b,ox:0xe8f6ff,sub:0x1d3fa8,dep:0x6d28d9,acc:0x84cc16,qss:0xff8c1a,nw:0x16a34a,chan:0x22e3ff,hole:0xff1f4b,el:0x00d0ff,fermi:0xffd23f,cb:0x2f6bff,vb:0xff4f81,water:0x2563eb,stone:0x475569};
function Sol(w,h,d,col,op=1,em=.15,o={}){return new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial(Object.assign({color:col,emissive:col,emissiveIntensity:(em>=.8?em*.6:em*.18),roughness:.45,metalness:.2,transparent:op<1,opacity:op,depthWrite:op>=.9},o)));}
function Edg(m,col=0xffffff,op=.6){const e=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:col,transparent:true,opacity:op}));m.add(e);return e;}
const GY=3.3,SH=2.75;
/* --- tụ MOS: cổng vàng / oxit trắng / đế xanh navy --- */
function StackX(g){const S=SUB(g);
 const sub=Sol(9,3,2.6,PC.sub,.5,.1);sub.position.y=1.8;S.add(sub);Edg(sub,0x93c5fd,.85);
 const ox=Sol(9,.22,2.6,PC.ox,.95,.45);ox.position.y=GY+.11;S.add(ox);
 const gt=Sol(9,.55,2.6,PC.gate,1,.35,{metalness:.6,roughness:.3});gt.position.y=GY+.5;S.add(gt);Edg(gt,0xfff3bf,.8);
 S.dep=Sol(9,1,2.6,PC.dep,.72,.3);Edg(S.dep,0xddd6fe,.9);S.add(S.dep);
 S.fl=Sol(9,.07,2.6,PC.gate,.9,.6);S.add(S.fl);S.fll=LB(S,'đáy x_dT','#fde047',.5,5.2,GY-.62*SH,0);S.rl=bar(1,0xffffff,.1);S.rl.rotation.z=Math.PI;S.rl.position.set(-4.9,GY,1.45);S.add(S.rl);S.rll=LB(S,'x_d','#ffffff',.55,-5.5,GY-1,1.45);
 S.ha=M(S,18,PC.hole,.12,1.8);S.hb=M(S,34,PC.hole,.12,1.8);S.ne=M(S,30,PC.el,.11,1.8);
 S.ac=[];for(let i=0;i<22;i++){const d=Dopant(S,PC.acc,.16);d.position.set((rnd(i,11)-.5)*8.4,GY-.25-rnd(i,12)*2.55,(rnd(i,13)-.5)*2.2);S.ac.push(d);}
 S.gp=[];S.gn=[];for(let i=0;i<9;i++){const a=label('+','#fff1d6',.8),b=label('−','#67e8f9',.8);a.position.set(-4+i,GY+.5,1.45);b.position.copy(a.position);S.add(a,b);S.gp.push(a);S.gn.push(b);}
 S.qs=[];for(let i=0;i<10;i++){const d=Dopant(S,PC.qss,.13);d.position.set((i-4.5)*.85,GY+.11,(rnd(i,5)-.5)*2);S.qs.push(d);}
 S.fa=Arrow(0xfde047);S.fa.position.set(5.3,GY+.3,0);S.add(S.fa);S.fal=LB(S,'điện trường','#fde047',.5,6.35,GY+.85,0);
 LB(S,'cổng kim loại','#fde047',.5,-5.6,GY+.5,1.4);LB(S,'oxit','#e8f6ff',.45,-5.1,GY+.05,1.4);LB(S,'đế bán dẫn p','#93c5fd',.5,-5.4,1.4,1.4);
 LB(S,'● lỗ trống','#ff6b81',.45,-2.6,-.08,1.4);LB(S,'● electron','#2ee6ff',.45,0,-.08,1.4);LB(S,'◆ ion acceptor (−)','#bef264',.45,3,-.08,1.4);
 S.set=(o,t)=>{const gate=o.gate||0,xd=o.xd||0,acc=o.acc||0,inv=o.inv||0;const gh=xd*SH;const gc=Math.round(Math.abs(gate)*9);
  S.gp.forEach((s,i)=>s.visible=gate>0&&i<gc);S.gn.forEach((s,i)=>s.visible=gate<0&&i<gc);S.fa.visible=S.fal.visible=Math.abs(gate)>.05;S.fa.rotation.z=gate>0?-Math.PI/2:Math.PI/2;S.fa.scale.x=.4+Math.abs(gate)*1.1;S.fa.position.y=GY+(gate>0?1.5:.2)-(gate>0?0:-.0);
  S.hb.forEach((m,i)=>{const y=GY-.35-rnd(i,2)*2.55;m.position.set((rnd(i,1)-.5)*8.6+Math.sin(t*1.5+i)*.12,y+Math.sin(t*2+i)*.06,(rnd(i,3)-.5)*2.2);plainGlow(m);setMarble(m,(GY-y)>gh+.05?1:0);});
  const na=Math.round(acc*18);S.ha.forEach((m,i)=>{m.position.set((i%9-4)*.95+Math.sin(t*2+i)*.1,GY-.14-Math.floor(i/9)*.24,(rnd(i+3,3)-.5)*2.2);plainGlow(m);setMarble(m,i<na?1:0);});
  const ni=Math.round(inv*30);S.ne.forEach((m,i)=>{m.position.set((i%15-7)*.6+Math.sin(t*2+i)*.1,GY-.12-Math.floor(i/15)*.22,(rnd(i+8,3)-.5)*2.2);plainGlow(m);setMarble(m,i<ni?1:0);});
  S.ac.forEach(d=>{d.visible=(GY-d.position.y)<gh;d.rotation.y=t;});S.dep.visible=gh>.03;S.dep.scale.y=Math.max(.001,gh);S.dep.position.y=GY-gh/2;
  S.qs.forEach(d=>{d.visible=!!o.qss;d.rotation.y=t*1.2;});
  S.fl.visible=S.fll.visible=!!o.floor;S.fl.position.y=GY-.62*SH;S.rl.visible=S.rll.visible=!!o.ruler&&gh>.05;S.rl.scale.y=Math.max(.01,gh);S.rll.position.y=GY-gh/2;};return S;}
/* --- giản đồ vùng: địa hình đặc, màu tách bạch --- */
function Strip3(g,col,x0,x1,n,h=.34,em=.3){const a=[];const w=(x1-x0)/n;for(let i=0;i<n;i++){const b=Sol(w*1.08,h,2.4,col,1,em);b.position.x=x0+(i+.5)*w;g.add(b);a.push(b);}return {a,update:fn=>{a.forEach(b=>{const x=b.position.x;b.position.y=fn(x);b.rotation.z=Math.atan2(fn(x+.12)-fn(x-.12),.24);});}};}
const XS=-4.2,EC0=2.2,EV0=-2.2,EF0=-.9;
const psiF=(x,B,W)=>{const u=x-XS;return u>=W?0:B*Math.pow(1-u/W,2);};
function BandBend(g){const S=SUB(g);S.rc=Strip3(S,PC.cb,XS,5.5,36);S.rv=Strip3(S,PC.vb,XS,5.5,36);S.ri=Strip3(S,0xe2e8f0,XS,5.5,36,.07,.6);
 S.ef=fermiPlane(9.7,2.4,EF0,PC.fermi,.55);S.ef.position.x=(XS+5.5)/2;S.add(S.ef);
 const ox=Sol(.25,6.6,2.4,PC.ox,.95,.45);ox.position.set(XS-.12,0,0);S.add(ox);const gt=Sol(.55,6.6,2.4,PC.gate,1,.35,{metalness:.6});gt.position.set(XS-.55,0,0);S.add(gt);
 S.el=M(S,16,PC.el,.12,2);S.hl=M(S,16,PC.hole,.12,2);S.hbk=M(S,8,PC.hole,.12,2);
 S.b1=bar(1,0xffd23f,.2);S.b1.position.set(5,0,.5);S.add(S.b1);S.b2=bar(1,0xe879f9,.2);S.b2.position.set(XS+.3,0,.6);S.add(S.b2);
 LB(S,'dải dẫn','#6ea1ff',.55,5.3,EC0+.7,0);LB(S,'dải hóa trị','#ff7aa2',.55,5.1,EV0-.7,0);S.lf=LB(S,'mức Fermi (phẳng)','#ffd23f',.55,3.3,EF0-.5,1.3);S.li=LB(S,'vạch giữa vùng cấm','#e2e8f0',.45,3.2,.45,1.3);S.lp=LB(S,'φ_fp','#ffd23f',.6,5.9,EF0/2,.5);S.ls=LB(S,'φ_s','#f0abfc',.6,XS+1,0,.6);LB(S,'cổng','#fde047',.5,XS-.5,3.6,0);
 S.set=(o,t)=>{const B=o.B||0,W=o.W||2.2;S.rc.update(x=>EC0-psiF(x,B,W));S.rv.update(x=>EV0-psiF(x,B,W));S.ri.update(x=>-psiF(x,B,W));
  S.li.visible=!!o.efi;S.ri.a.forEach(b=>b.visible=!!o.efi);S.b1.visible=S.lp.visible=!!o.bar1;S.b1.scale.y=Math.max(.01,-EF0);S.b1.position.y=EF0;
  S.b2.visible=S.ls.visible=!!o.bar2&&B>.05;S.b2.scale.y=Math.max(.01,B);S.b2.position.y=-B;S.ls.position.y=-B/2;
  const ne=Math.round(clamp2((B-1.1)/.7,0,1)*16),nh=Math.round(clamp2(-B/1,0,1)*16);
  S.el.forEach((m,i)=>{const x=XS+.3+(i%8)*.22+Math.sin(t*2+i)*.04;m.position.set(x,EC0-psiF(x,B,W)+.3+Math.floor(i/8)*.2,(rnd(i,3)-.5)*1.8);plainGlow(m);setMarble(m,i<ne?1:0);});
  S.hl.forEach((m,i)=>{const x=XS+.3+(i%8)*.22+Math.sin(t*2+i)*.04;m.position.set(x,EV0-psiF(x,B,W)-.3-Math.floor(i/8)*.2,(rnd(i+4,3)-.5)*1.8);plainGlow(m);setMarble(m,i<nh?1:0);});
  S.hbk.forEach((m,i)=>{const x=1.8+i*.45+Math.sin(t*1.7+i)*.08;m.position.set(x,EV0-.3-(i%2)*.2,(rnd(i+6,3)-.5)*1.8);plainGlow(m);setMarble(m,1);});};return S;}
/* --- cầu thang điện áp --- */
function Stairs(g,segs,x0,w=2.3){const S=SUB(g);S.st=segs.map((s,i)=>{const b=Sol(w,1,2.2,s.col,.95,.35);b.geometry.translate(0,.5,0);Edg(b,0xffffff,.5);S.add(b);const x=x0+i*(w+.1);const l=LB(S,s.lab||'',s.lc||'#fff',.5,x,0,1.4);return {b,l,x};});
 S.cm=marble(PC.gate,.24,2.2);S.add(S.cm);
 S.set=(hs,sc=1,climb=0,t=0)=>{let y=0;const tops=[];S.st.forEach((s,i)=>{const h=Math.max(.001,(hs[i]||0)*sc);y+=h;s.b.scale.y=y;s.b.position.set(s.x,0,0);s.b.visible=h>.01;s.l.position.set(s.x,y+.6,1.4);s.l.visible=h>.02;tops.push(y);});
  const n=S.st.length,f=clamp2(climb,0,.999)*n,i=Math.floor(f),fr=easeInOut(f-i);const x1=S.st[i].x,x2=S.st[Math.min(n-1,i+1)].x;S.cm.position.set(lerp(x1,x2,i<n-1?fr:0),lerp(tops[i],tops[Math.min(n-1,i+1)],i<n-1?fr:0)+.3+Math.abs(Math.sin(t*6))*.06,.2);plainGlow(S.cm);S.cm.visible=climb>0;return y;};return S;}
/* --- cống nước: bể đá, ván cổng vàng, trường hút --- */
function Sluice(g){const S=SUB(g);const base=Sol(17,.3,4.2,0x1f2937,1,.05);base.position.y=-.15;S.add(base);
 S.wl=[];[-5.6,5.6].forEach(x=>{const bs=Sol(3.4,2.4,3.2,0x94a3b8,.18,.05);bs.position.set(x,1.2,0);S.add(bs);Edg(bs,0xe2e8f0,.9);const w=Sol(3.1,1.7,2.9,PC.water,.78,.4);w.position.set(x,.95,0);S.add(w);S.wl.push(w);});
 const tr=Sol(7.8,.5,2.2,PC.stone,1,.05);tr.position.y=.25;S.add(tr);S.film=Sol(7.6,.1,1.7,PC.chan,.95,1);S.film.position.y=.55;S.add(S.film);
 S.pl=Sol(6.4,.4,2.6,PC.gate,1,.4,{metalness:.6});S.add(S.pl);Edg(S.pl,0xfff3bf,.8);S.cn=[];for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.25,1,12),new THREE.MeshStandardMaterial({color:0xfff3bf,emissive:0xfde047,emissiveIntensity:.8,transparent:true,opacity:.8}));c.rotation.x=Math.PI;c.position.x=-2.4+i*1.2;S.add(c);S.cn.push(c);}
 S.w=M(S,30,PC.el,.1,1.8);S.lg=LB(S,'cổng (ván)','#fde047',.55,0,0,0);LB(S,'bể nguồn','#9cc2ff',.55,-5.6,2.9,0);LB(S,'bể máng','#9cc2ff',.55,5.6,2.9,0);
 S.set=(d,t)=>{S.pl.position.y=lerp(3.8,1.35,d);S.lg.position.y=S.pl.position.y+.6;const bot=S.pl.position.y-.2,ln=bot-.62;S.cn.forEach((c,i)=>{c.visible=d>.12;c.scale.y=Math.max(.01,ln);c.position.y=.62+ln/2;c.material.opacity=.25+.6*d;});
  S.wl.forEach((w,i)=>w.scale.y=1+.03*Math.sin(t*2+i*2));const th=clamp2((d-.35)/.65,0,1);S.film.scale.y=.2+th*4;S.film.position.y=.5+(.1*(.2+th*4))/2;S.film.visible=th>.02;
  const n=Math.round(30*th);S.w.forEach((m,i)=>{const s=((i/30)+t*.18*(.3+th))%1;m.position.set(-3.6+s*7.2,.7+th*.18,(rnd(i,3)-.5)*1.3);plainGlow(m);setMarble(m,i<n?1:0);});};return S;}
/* --- trụ lộ trình --- */
function Pillars(g,labels){const S=SUB(g);const cs=[0xef4444,0xf97316,0xeab308,0x22c55e,0x06b6d4,0x8b5cf6];S.p=[];
 labels.forEach((lb,i)=>{const x=(i-2.5)*2.6;const G=new THREE.Group();G.position.set(x,0,0);S.add(G);const p=Sol(1.5,2,1.5,cs[i],.9,.15);p.position.y=1;G.add(p);Edg(p,0xffffff,.6);
  const ic=new THREE.Group();ic.position.y=2.1;G.add(ic);
  if(i===0){[[PC.sub,.2],[PC.ox,.1],[PC.gate,.2]].forEach((q,j)=>{const b=Sol(1.1,q[1],.8,q[0],1,.3);b.position.y=.1+j*.18;ic.add(b);});}
  if(i===1){[0,1,2].forEach(j=>{const b=Sol(.36,.25+j*.25,.7,[0x38bdf8,0x4ade80,0xe879f9][j],1,.4);b.position.set(-.4+j*.4,(.25+j*.25)/2,0);ic.add(b);});}
  if(i===2){const a=Sol(1.2,.07,.9,PC.gate,1,.4),b=Sol(1.2,.07,.9,0x94a3b8,1,.4);a.position.y=.7;b.position.y=.3;ic.add(a,b);const s=new THREE.Mesh(new THREE.SphereGeometry(.18,12,10),new THREE.MeshStandardMaterial({color:0xfde047,emissive:0xfde047,emissiveIntensity:1}));s.position.y=.5;ic.add(s);}
  if(i===3){const t2=Sol(1.3,.2,.8,PC.stone,1,.1);t2.position.y=.1;const f=Sol(1.2,.08,.6,PC.chan,1,1);f.position.y=.24;ic.add(t2,f);}
  if(i===4){const d=cyl(.5,.5,.14,0x0f172a,{});d.rotation.x=Math.PI/2;d.position.y=.5;ic.add(d);const h=Sol(.06,.4,.05,0xfde047,1,1);h.position.set(0,.65,.1);ic.add(h);}
  if(i===5){const a=Sol(.6,.5,.7,0x94a3b8,1,.2),b=Sol(.6,.5,.7,0x94a3b8,1,.2);a.position.set(-.4,.25,0);b.position.set(.4,.2,0);b.rotation.z=-.3;ic.add(a,b);}
  LB(G,lb,'#ffffff',.5,0,3.4,0);LB(G,String(i+1),'#ffffff',.9,0,1,.9);S.p.push({G,p});});
 S.bd=marble(0xffffff,.28,3);S.add(S.bd);
 S.set=(k)=>{S.p.forEach((q,i)=>{q.p.material.emissiveIntensity=i<=k?.75:.12;q.G.position.y=i===Math.floor(k)?.18:0;});const i=clamp2(k,0,5),a=Math.floor(i),b=Math.min(5,a+1),f=easeInOut(i-a);S.bd.position.set(lerp((a-2.5)*2.6,(b-2.5)*2.6,f),4.5+Math.sin(f*Math.PI)*.8,0);plainGlow(S.bd);};return S;}
