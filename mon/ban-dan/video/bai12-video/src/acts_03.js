const modeOf=v=>v<-.05?{gate:v,acc:-v}:v<.5?{gate:v,xd:.04+.58*Math.sqrt(v/.5)}:{gate:Math.min(v,1),xd:.62,inv:clamp2((v-.5)/.5,0,1)};
const cvC=(v,low)=>v<-.05?1:v<.5?1/(1+38.7*(.04+.58*Math.sqrt(v/.5))):(low?lerp(.04,1,clamp2((v-.5)/.3,0,1)):.04);
function Slider(g,x0,x1,y,lab){const S=SUB(g);const r=Sol(x1-x0,.12,.3,0x64748b,1,.1);r.position.set((x0+x1)/2,y,0);S.add(r);S.kn=new THREE.Mesh(new THREE.SphereGeometry(.28,16,12),new THREE.MeshStandardMaterial({color:0xfbbf24,emissive:0xf59e0b,emissiveIntensity:.5}));S.add(S.kn);LB(S,lab,'#fde047',.55,x0-.9,y,0);S.set=k=>{S.kn.position.set(lerp(x0,x1,clamp2(k,0,1)),y+.05,.1);};return S;}
function Metro(g,x,z){const S=SUB(g);S.position.set(x,0,z);const b=new THREE.Mesh(new THREE.CylinderGeometry(.35,.9,2.6,4),new THREE.MeshStandardMaterial({color:0x7c3aed,roughness:.4}));b.position.y=1.3;S.add(b);S.rg=new THREE.Group();S.rg.position.y=.8;S.add(S.rg);const rod=bar(1,0xf8fafc,.09);rod.scale.y=2.4;S.rg.add(rod);const w=Sol(.55,.35,.4,PC.gate,1,.2);w.position.y=1.7;S.rg.add(w);LB(S,'tần số','#c4b5fd',.5,0,3.6,0);S.set=(f,t)=>{S.rg.rotation.z=.55*Math.sin(2*Math.PI*f*t);};return S;}
function Rig(g){const S=SUB(g);S.M=StackX(S);S.M.position.set(-5,.3,0);S.M.scale.setScalar(.5);
 S.tp=Sol(5,.22,3,PC.gate,1,.2,{metalness:.6});S.bt=Sol(5,.22,3,0x94a3b8,1,.15,{metalness:.8});S.dl=Sol(4.9,1,2.9,PC.ox,.3,.1);S.add(S.tp,S.bt,S.dl);S.q1=M(S,14,PC.qss,.11,1.8);S.q2=M(S,14,PC.el,.11,1.8);
 const bg=new THREE.Mesh(new THREE.SphereGeometry(.7,24,18),new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.3,roughness:.1}));bg.position.set(6.2,2.9,0);S.add(bg);S.bulb=new THREE.Mesh(new THREE.SphereGeometry(.42,20,14),new THREE.MeshStandardMaterial({color:0x1f2937,emissive:0xfde047,emissiveIntensity:0}));S.bulb.position.copy(bg.position);S.add(S.bulb);const bs=cyl(.3,.4,.6,0x64748b,{});bs.position.set(6.2,2.0,0);S.add(bs);S.bgl=GL(0xfde047,3,6.2,2.9,0,S);
 S.sl=Slider(S,-1,3.8,.1,'V_G');S.lc=LB(S,'điện dung C','#fde047',.55,6.2,4,0);S.l1=LB(S,'cổng','#fde047',.5,1.4,4.9,0);S.l2=LB(S,'mép vùng nghèo','#e2e8f0',.45,1.4,0,0);
 S.set=(o,t,C,vv)=>{S.M.set(o,t);const gap=.4*Math.sqrt(1/Math.max(C,.04));const X=1.4,yt=4.4;S.tp.position.set(X,yt,0);S.bt.position.set(X,yt-gap,0);S.dl.scale.y=gap;S.dl.position.set(X,yt-gap/2,0);S.l2.position.y=yt-gap-.55;
  const n=Math.round(2+12*C);S.q1.forEach((m,i)=>{m.position.set(X+(i%7-3)*.65,yt-.2,(Math.floor(i/7)-.5)*1.4);plainGlow(m);setMarble(m,i<n?1:0);});S.q2.forEach((m,i)=>{m.position.set(X+(i%7-3)*.65,yt-gap+.2,(Math.floor(i/7)-.5)*1.4);plainGlow(m);setMarble(m,i<n?1:0);});
  S.bulb.material.emissiveIntensity=.02+2.8*C*C;S.bgl.scale.setScalar(.8+3.4*C);S.bgl.material.opacity=.15+.65*C;S.sl.set((vv==null?0:(vv+1)/2.2));};return S;}
function FET(g){const S=SUB(g);
 const lo=Sol(10,1.3,2.8,0x112a6b,1,.03);lo.position.y=.65;S.add(lo);Edg(lo,0x93c5fd,.9);const mid=Sol(5.6,.7,2.8,0x112a6b,1,.03);mid.position.y=1.65;S.add(mid);Edg(mid,0x93c5fd,.9);
 [-1,1].forEach(sg=>{const w=Sol(2.2,1.1,2.8,PC.nw,.32,.1);w.position.set(sg*3.9,1.85,0);S.add(w);Edg(w,0xbbf7d0,.9);const c=Sol(1.2,.3,1.8,0xe2e8f0,1,.1,{metalness:.9});c.position.set(sg*3.9,2.55,0);S.add(c);});
 const ox=Sol(6,.14,2.8,PC.ox,.95,.3);ox.position.y=2.47;S.add(ox);const gt=Sol(6,.45,2.8,PC.gate,1,.2,{metalness:.6});gt.position.y=2.77;S.add(gt);Edg(gt,0xfff3bf,.8);
 S.dep=Sol(5.6,.7,2.84,PC.dep,.9,.12);S.dep.position.y=1.65;S.add(S.dep);S.dlb=Sol(1,1.1,2.8,PC.dep,.85,.2);S.dlb.position.y=1.85;S.add(S.dlb);
 S.ch=[];for(let i=0;i<24;i++){const b=Sol(.26,1,2.6,PC.chan,.5,.9);b.position.x=-3+(i+.5)*.25;S.add(b);S.ch.push(b);}
 S.fl=M(S,30,0xffea00,.12,1.8);S.lk=M(S,8,0xffea00,.1,1.6);S.wm=M(S,10,0xffea00,.11,1.6);LB(S,'● electron','#ffea00',.5,0,-.45,1.5);S.gp=[];for(let i=0;i<7;i++){const a=label('+','#fff1d6',.8);a.position.set(-2.7+i*.9,2.77,1.5);S.add(a);S.gp.push(a);}
 S.lsr=LB(S,'nguồn (n⁺)','#86efac',.55,-3.9,3.5,0);S.ldr=LB(S,'máng (n⁺)','#86efac',.55,3.9,3.5,0);S.lgt=LB(S,'cổng','#fde047',.55,0,3.6,0);S.lbs=LB(S,'đế p','#93c5fd',.5,0,.2,1.5);
 S.set=(o,t)=>{const ov=o.ov==null?0:o.ov,vds=o.vds==null?0:o.vds,ovp=Math.max(ov,0);const sat=vds>ovp&&ovp>0;const sp=sat?ovp/vds:1;
  const Q=s=>ovp<=0?0:Math.max(0,ovp-vds*s);S.ch.forEach((b,i)=>{const s=(i+.5)/24;let q=(sat&&s>=sp)?0:Q(s);const h=q*.12;b.scale.y=Math.max(.001,h);b.position.y=2.4-h/2-.01;b.visible=h>.015;});
  S.dep.visible=!!o.dep||ovp>0;S.dlb.visible=!!o.dl;if(o.dl){const w=o.dl*3.2;S.dlb.scale.x=w;S.dlb.position.x=2.85-w/2;}
  const ve=Math.min(vds,ovp),I=ovp*ve-ve*ve/2,eff=o.dl?1/(1-.28*(o.dl)):1;const N=Math.round(clamp2(I*eff*(o.wk||1)/4.5,0,1)*30);
  S.fl.forEach((m,i)=>{const s=(i/30+t*.14*(o.sp||1))%1,x=-4.2+s*8.4,sc=clamp2((x+3)/6,0,1);let y;if(x<-3||x>3)y=2.0;else{const q=(sat&&sc>=sp)?0:Q(sc);y=2.4-q*.06-.03;if(sat&&sc>=sp)y=2.3-(sc-sp)*1.2;}m.position.set(x,(x<-3||x>3)?Math.max(1.5,y):Math.max(2.08,y),(rnd(i,3)-.5)*2);plainGlow(m);setMarble(m,i<N?1:0);});
  const nl=Math.round((o.leak||0)*8);S.lk.forEach((m,i)=>{const s=(i/8+t*.1)%1;m.position.set(-3.8+s*7.6,2.3-(Math.sin(s*3.14)*.12),(rnd(i+9,3)-.5)*2);plainGlow(m);setMarble(m,i<nl?.9:0);});
  S.wm.forEach((m,i)=>{const sg=i<5?-1:1;m.position.set(sg*3.9+(rnd(i,1)-.5)*1.6+Math.sin(t*2+i)*.08,1.5+rnd(i,2)*.8,(rnd(i,3)-.5)*2.2);plainGlow(m);setMarble(m,1);});
  const ng=Math.round(clamp2(ovp/3,0,1)*7);S.gp.forEach((a,i)=>a.visible=i<ng);return I;};return S;}
function Tiles(g){const S=SUB(g);S.a=Sol(1,.14,1,PC.chan,.95,.5);S.b=Sol(1,.14,1,PC.chan,.95,.5);S.a.geometry.translate(.5,0,.5);S.b.geometry.translate(.5,0,.5);S.add(S.a,S.b);S.ra=bar(1,0xfbbf24,.14);S.rb=bar(1,0xfbbf24,.14);S.add(S.ra,S.rb);
 S.set=(sa,sb,lin)=>{S.a.position.set(-5,.1,-1.2);S.a.scale.set(sa,1,lerp(sa,1,lin||0));S.b.position.set(1,.1,-1.2);S.b.scale.set(sb,1,lerp(sb,1,lin||0));S.ra.position.set(-5.6,0,-1.2);S.ra.scale.y=sa;S.rb.position.set(.4,0,-1.2);S.rb.scale.y=sb;};return S;}
function Bucket(g,x,w,h,d,lab){const S=SUB(g);S.position.set(x,0,0);const bk=Sol(w,h,d,0x94a3b8,.2,.05);bk.position.y=h/2;S.add(bk);Edg(bk,0xe2e8f0,.95);S.wt=Sol(w-.2,h-.2,d-.2,PC.water,.82,.3);S.add(S.wt);S.lb=LB(S,lab||'','#ffffff',.55,0,h+.7,0);S.h=h;S.set=l=>{const hh=Math.max(.01,(S.h-.2)*l);S.wt.scale.y=hh/(S.h-.2);S.wt.position.y=.1+hh/2;};return S;}
function Lane(g,len,z,lab,col=PC.chan){const S=SUB(g);S.position.z=z;const tr=Sol(len,.14,.9,0x1e293b,1,.05);tr.position.y=.07;S.add(tr);const f=Sol(.12,.5,1.2,0xf8fafc,1,.4);f.position.set(len/2,.25,0);S.add(f);S.rn=marble(col,.2,2.4);S.add(S.rn);S.tk=[];for(let i=0;i<13;i++){const c=Sol(.34,.34,.34,PC.gate,1,.3);c.position.set(len/2+.7,.2+i*.36,0);S.add(c);S.tk.push(c);}LB(S,lab,'#ffffff',.55,-len/2+1.4,1.1,0);
 S.set=(rate,t)=>{const ph=(t*rate)%1;S.rn.position.set(-len/2+ph*len,.35,0);plainGlow(S.rn);const n=Math.floor(t*rate)%13;S.tk.forEach((c,i)=>c.visible=i<n);};return S;}
function Gravel(g,z0){const S=SUB(g);S.position.z=z0;const ln=Sol(10,.1,2.6,0x0f172a,1,.05);ln.position.y=.02;S.add(ln);S.rk=[];for(let i=0;i<80;i++){const r=new THREE.Mesh(new THREE.SphereGeometry(.07+rnd(i,9)*.06,10,8),new THREE.MeshStandardMaterial({color:i%2?0xd97706:0xb45309,roughness:.8}));r.userData.b=[(rnd(i,1)-.5)*9.6,(rnd(i,2)-.5)*2.3];r.position.set(r.userData.b[0],.07,r.userData.b[1]);S.add(r);S.rk.push(r);}
 S.run=M(S,10,PC.el,.11,1.8);
 S.set=(o,t)=>{const rough=o.rough==null?0:o.rough,wob=o.wob||0,v=o.v||.1,jit=o.jit==null?1:o.jit,col=o.col;const nr=Math.round(8+rough*72);S.rk.forEach((r,i)=>{r.visible=i<nr;r.position.set(r.userData.b[0]+Math.sin(t*5+i)*.04*jit,.08+Math.abs(Math.sin(t*6+i*2))*.03*jit,r.userData.b[1]);});
  S.run.forEach((m,i)=>{const s=(i/10+t*v)%1,x=-4.6+9.2*s;const z=(rnd(i,4)-.5)*1.8+Math.sin(t*(2+wob*8)+i*4)*wob*.35;const y=.24+Math.abs(Math.sin(t*(3+wob*9)+i*5))*wob*.5;m.position.set(x,y,z);if(col)tint(m,col);plainGlow(m);setMarble(m,1);});};return S;}
const CF=(a,b=[0,3.6,11.5],c=[0,2,0])=>[a,b,c,b,c];

/* ===== b6: C–V ===== */
ACTS.push({id:'b6',from:'b6_1',to:'b6_5',
cam:CK([['b6_1',[-.2,3.2,12.4],[-.2,2.2,0],[-.2,3.2,12.4],[-.2,2.2,0]],['b6_2',[-.2,3.2,12.4],[-.2,2.2,0],[-.2,3.2,12.4],[-.2,2.2,0]],['b6_3',[-.2,3.2,12.4],[-.2,2.2,0],[-.2,3.2,12.4],[-.2,2.2,0]],['b6_4',[-.2,3.2,12.4],[-.2,2.2,0],[-.2,3.2,12.4],[-.2,2.2,0]],['b6_5',[-.2,3.2,12.4],[-.2,2.2,0],[-.2,3.2,12.4],[-.2,2.2,0]]]),
build(g){const S={};S.R=Rig(g);return S;},
update(S,u,t){const cur=curOf(['b6_1','b6_2','b6_3','b6_4','b6_5']);let v=0,C=1,o;
 if(cur==='b6_1'){v=lerp(-1,.45,easeInOut(K('b6_1',.35,.95)));o=modeOf(v);o.gate=v+.12*Math.sin(t*6);C=cvC(v,false);stat('chồng điện áp xoay chiều nhỏ lên điện áp một chiều, rồi quét','phép đo tiêu chuẩn trong nhà máy chip',NA('b6_1',.15,.28,.97,1));}
 else if(cur==='b6_2'){v=-.8;o=modeOf(v);C=1;stat('tích lũy: hai bản cách nhau đúng bề dày oxit → C = C_ox','điện dung lớn nhất · bóng đèn sáng nhất',NA('b6_2',.4,.55,.97,1));}
 else if(cur==='b6_3'){v=lerp(-.05,.5,easeInOut(K('b6_3',.15,.85)));o=modeOf(v);C=cvC(v,false);stat('vùng nghèo: tụ oxit nối tiếp tụ vùng nghèo','bản dưới lùi xuống → điện dung rơi nhanh',NA('b6_3',.4,.55,.97,1));}
 else if(cur==='b6_4'){const k=K('b6_4',0,1);if(k<.55){v=.6;o=modeOf(v);o.inv=0;C=.04;stat('C_min ≈ 0,04 · C_ox  (x_dT = 0,863 µm)','vùng nghèo dày nhất → điện dung nhỏ nhất',NA('b6_4',.15,.3,.5,.57));}else{v=0;o={gate:0,xd:.06};C=.22;stat('C_FB ≈ 0,22 · C_ox  (độ dài Debye 0,129 µm)','dải phẳng',NA('b6_4',.6,.7,.97,1));}}
 else{v=lerp(-1,.6,K('b6_5',.05,.9));o=modeOf(v);o.inv=0;C=cvC(v,false);const R=S.R;pin(0,V3(1.4,4.3,0),'bề dày oxit ← C_ox (tích lũy)','','',NA('b6_5',.08,.18,.4,.46),-30,-70);pin(1,V3(1.4,2.6,0),'pha tạp N_a ← đáy của C','','amber',NA('b6_5',.4,.5,.62,.68),-30,70);pin(2,V3(6.2,2.9,0),'vị trí → V_FB, V_T','','violet',NA('b6_5',.62,.72,.8,.86),-60,80);pin(0,V3(-5.5,1.9,0),'độ dịch → điện tích kẹt Q_ss','','amber',NA('b6_5',.82,.9,.99,1),40,80);}
 S.R.set(o,t,C,v);
}});
/* ===== b7: tần số đo ===== */
ACTS.push({id:'b7',from:'b7_1',to:'b7_5',
cam:CK([['b7_1',[-4,2.8,8.4],[-5.5,1.6,0],[-4,2.8,8.4],[-5.5,1.6,0]],['b7_2',[-2.5,3,11.2],[-3,2,0],[-2.5,3,11.2],[-3,2,0]],['b7_3',[-.2,3.2,12.4],[-.2,2.2,0],[-.2,3.2,12.4],[-.2,2.2,0]],['b7_4',[-.2,3.2,12.4],[-.2,2.2,0],[-.2,3.2,12.4],[-.2,2.2,0]],['b7_5',[-.2,3.2,12.4],[-.2,2.2,0],[-.2,3.2,12.4],[-.2,2.2,0]]]),
build(g){const S={};S.R=Rig(g);S.mt=Metro(S.R,-2.2,1.8);S.mt.scale.setScalar(.45);S.df=M(S.R.M,6,PC.el,.12,1.8);S.gen=M(S.R.M,6,PC.el,.12,1.8);S.genh=M(S.R.M,6,PC.hole,.12,1.8);return S;},
update(S,u,t){const cur=curOf(['b7_1','b7_2','b7_3','b7_4','b7_5']);const R=S.R;let o;S.mt.visible=cur!=='b7_1';
 if(cur==='b7_1'){o={gate:.9,xd:.62,inv:.15};R.set(o,t,.04,.6);const f=(i,P)=>((t*.12+i/P)%1);
  S.df.forEach((m,i)=>{const s=f(i,6);m.position.set(-3.5+(rnd(i,1)*7)+Math.sin(t+i)*.1,.5+s*(GY-.7),(rnd(i,3)-.5)*2);plainGlow(m);setMarble(m,1);});
  S.gen.forEach((m,i)=>{const s=f(i+3,6),x=-3.2+rnd(i+20,1)*6.4,y0=GY-1.4-rnd(i+20,2)*.8;m.position.set(x,y0+(GY-.15-y0)*s,(rnd(i+20,3)-.5)*2);plainGlow(m);setMarble(m,1);});
  S.genh.forEach((m,i)=>{const s=f(i+3,6),x=-3.2+rnd(i+20,1)*6.4+.15,y0=GY-1.4-rnd(i+20,2)*.8;m.position.set(x,y0-(y0-.6)*s,(rnd(i+20,3)-.5)*2);plainGlow(m);setMarble(m,1);});
  stat('electron lớp đảo đến từ đâu?  ① khuếch tán  ② phát sinh nhiệt','cả hai nguồn đều chậm như nước rỉ từ vòi nhỏ',NA('b7_1',.35,.5,.97,1));
  pin(0,V3(-5.5-1.2,1.0,0),'khuếch tán từ đế p','electron thiểu số đi lên','',NA('b7_1',.1,.2,.6,.7),-60,60);pin(1,V3(-5.5,2.0,0),'phát sinh nhiệt','cặp e⁻–lỗ trống tách bởi điện trường','amber',NA('b7_1',.45,.55,.97,1),70,70);return;}
 S.df.forEach(m=>setMarble(m,0));S.gen.forEach(m=>setMarble(m,0));S.genh.forEach(m=>setMarble(m,0));
 if(cur==='b7_2'){const gv=Math.sin(t*5);S.mt.set(2.5,t);R.set({gate:.9+.1*gv,xd:.62,inv:.5},t,.04,.6);stat('điện áp đổi quá nhanh → lớp đảo không theo kịp','như đuổi theo cái bóng đang lắc rất nhanh',NA('b7_2',.4,.55,.97,1));return;}
 if(cur==='b7_3'){const gv=Math.sin(t*1.1);S.mt.set(.55,t);R.set({gate:.9+.1*gv,xd:.62,inv:.5+.45*gv},t,1,.6);stat('tần số THẤP (5–100 Hz): lớp đảo theo kịp','điện tích đổi sát oxit → C quay về C_ox',NA('b7_3',.35,.5,.97,1));return;}
 if(cur==='b7_4'){const gv=Math.sin(t*6);S.mt.set(3,t);R.set({gate:.9+.1*gv,xd:.62,inv:.5},t,.04,.6);stat('tần số CAO (~1 MHz): lớp đảo đứng im','điện dung phẳng ở C_min',NA('b7_4',.35,.5,.97,1));return;}
 {const k=K('b7_5',0,1);const lowM=k<.5;const gv=Math.sin(t*(lowM?1.1:6));S.mt.set(lowM?.55:3,t);R.set({gate:.9+.1*gv,xd:.62,inv:lowM?.5+.45*gv:.5},t,lowM?1:.04,.6);stat(lowM?'thấp: C → C_ox':'cao: C = C_min','“cao / thấp” là so với tốc độ sinh electron thiểu số · nhà máy chọn 1 MHz',NA('b7_5',.1,.2,.97,1));}
}});
/* ===== b8: MOSFET, kênh như điện trở ===== */
ACTS.push({id:'b8',from:'b8_1',to:'b8_5',
cam:CK([CF('b8_1'),['b8_2',[0,3.6,11.5],[0,2,0],[0,3.4,10.5],[0,2,0]],['b8_3',[4.5,5,11.5],[0,2,0],[3,4.4,11],[0,2,0]],CF('b8_4',[0,3.6,10.5]),CF('b8_5',[0,3.6,11.5])]),
build(g){const S={};S.F=FET(g);S.Lb=bar(1,0xfbbf24,.09);S.Lb.rotation.z=-Math.PI/2;S.Lb.position.set(-3,3.55,1.5);S.Lb.scale.y=6;S.F.add(S.Lb);S.Wb=bar(1,0xfbbf24,.09);S.Wb.rotation.x=Math.PI/2;S.Wb.position.set(5.3,2.4,-1.4);S.Wb.scale.y=2.8;S.F.add(S.Wb);S.LL=LB(S.F,'L','#fde047',.7,0,3.95,1.5);S.WL=LB(S.F,'W','#fde047',.7,5.6,2.4,0);return S;},
update(S,u,t){const cur=curOf(['b8_1','b8_2','b8_3','b8_4','b8_5']);const F=S.F;S.Lb.visible=S.LL.visible=S.Wb.visible=S.WL.visible=cur==='b8_3';
 if(cur==='b8_1'){F.set({ov:-.3,vds:.5,dep:true},t);pin(0,V3(-2.8,1.8,1.4),'tiếp giáp n⁺–p (ngược chiều)','','',NA('b8_1',.35,.5,.97,1),-80,70);pin(1,V3(2.8,1.8,1.4),'tiếp giáp p–n⁺ (ngược chiều)','','',NA('b8_1',.45,.58,.97,1),70,70);stat('V_GS < V_T: giữa nguồn và máng là đế p → không có dòng','',NA('b8_1',.15,.28,.97,1));}
 if(cur==='b8_2'){const k=easeInOut(K('b8_2',.2,.7));F.set({ov:k*1.5,vds:.5},t);stat(k>.4?'V_GS > V_T → lớp đảo nối nguồn với máng: KÊNH MỞ':'cổng tăng dần …',k>.4?'electron chảy từ nguồn sang máng → dòng I_D':'',NA('b8_2',.35,.5,.97,1));}
 if(cur==='b8_3'){F.set({ov:1.5,vds:.4},t);stat('g_d = (W/L) · μ_n · |Q_n|  (V_DS nhỏ)','kênh rộng → nhiều làn · kênh ngắn → quãng đường ngắn',NA('b8_3',.3,.45,.97,1));}
 if(cur==='b8_4'){const k=K('b8_4',.1,.9);F.set({ov:Math.max(1.5+1.4*Math.sin(k*Math.PI*2-1.2),0),vds:.5},t);stat('|Q_n| = C_ox · (V_GS − V_T)','vượt ngưỡng càng nhiều → lớp nước dày → điện trở nhỏ',NA('b8_4',.2,.35,.97,1));}
 if(cur==='b8_5'){F.set({ov:2+Math.sin(t*1.3),vds:.5},t);stat('điện trở do điện áp cổng điều khiển','cổng là van không chạm vào nước',NA('b8_5',.3,.45,.97,1));}
}});
/* ===== b9: kênh thắt ===== */
ACTS.push({id:'b9',from:'b9_1',to:'b9_5',
cam:CK([CF('b9_1',[0,3.6,11]),CF('b9_2',[0,3.6,11]),CF('b9_3',[0,3.6,11]),CF('b9_4',[0,3.6,11]),CF('b9_5',[0,3.6,11])]),
build(g){const S={};S.F=FET(g);return S;},
update(S,u,t){const cur=curOf(['b9_1','b9_2','b9_3','b9_4','b9_5']);const F=S.F;
 if(cur==='b9_1'){const v=lerp(.2,1.2,easeInOut(K('b9_1',.2,.85)));F.set({ov:1.5,vds:v},t);stat('V_DS rơi dọc kênh → gần máng điện trường qua oxit yếu đi','lớp nước mỏng dần về phía máng: kênh hình cái nêm',NA('b9_1',.3,.45,.97,1));}
 if(cur==='b9_2'){const v=lerp(1.2,1.7,easeInOut(K('b9_2',.15,.85)));F.set({ov:1.5,vds:v},t);pin(0,V3(-3+6*Math.min(1,1.5/Math.max(v,1.5)),2.38,1.4),'KÊNH THẮT','lớp đảo = 0 ở đầu máng','amber',NA('b9_2',.35,.5,.97,1),-20,-80);stat('V_DS(sat) = V_GS − V_T','lớp đảo ở đầu máng mỏng đến bằng không',NA('b9_2',.5,.62,.97,1));}
 if(cur==='b9_3'){const v=lerp(1.8,3.2,easeInOut(K('b9_3',.15,.9)));F.set({ov:1.5,vds:v},t);pin(0,V3(-3+6*(1.5/v),2.38,1.4),'điểm thắt dời dần về nguồn','','amber',NA('b9_3',.2,.3,.6,.7),-30,-80);stat('dòng gần như KHÔNG đổi: DÒNG BÃO HÒA','electron tới điểm thắt bị điện trường vùng nghèo quét sang máng',NA('b9_3',.5,.62,.97,1));}
 if(cur==='b9_4'){const k=K('b9_4',.1,.9);const i=Math.min(2,Math.floor(k*3));const ov=[1,2,3][i];F.set({ov,vds:3.4},t);stat('V_GS − V_T = '+ov+' V  →  mực nước bão hòa '+['thấp','vừa','cao'][i],'cổng cao hơn → thắt xa hơn, dòng bão hòa lớn hơn',NA('b9_4',.1,.2,.97,1));}
 if(cur==='b9_5'){const v=lerp(.1,3,K('b9_5',.1,.9));F.set({ov:1.5,vds:v},t);stat(v<1.5?'KHÔNG BÃO HÒA: kênh còn liền':'BÃO HÒA: đã thắt, dòng do cổng quyết định',v<1.5?'V_DS < V_GS − V_T':'V_DS ≥ V_GS − V_T',NA('b9_5',.1,.18,.97,1));}
}});
/* ===== b10: công thức dòng ===== */
ACTS.push({id:'b10',from:'b10_1',to:'b10_5',
cam:CK([CF('b10_1',[0,3.6,11]),CF('b10_2',[0,3.6,11]),['b10_3',[-1.5,7.5,7.5],[-1,0,-.5],[-1.5,7.5,7.5],[-1,0,-.5]],CF('b10_4',[0,4,13],[0,2,0]),CF('b10_5',[0,3.6,11])]),
build(g){const S={};S.F=FET(g);S.T=Tiles(g);S.T.ta=LB(S.T,'cạnh 1  →  diện tích 1  (I_D)','#e2e8f0',.55,-4.2,.6,-.6);S.T.tb=LB(S.T,'cạnh 2  →  diện tích 4  (I_D ×4)','#fde047',.55,2.3,.6,-.6);return S;},
update(S,u,t){const cur=curOf(['b10_1','b10_2','b10_3','b10_4','b10_5']);S.F.visible=cur!=='b10_3';S.T.visible=cur==='b10_3';const F=S.F;F.scale.set(1,1,1);
 if(cur==='b10_1'){const v=lerp(.1,1.3,easeInOut(K('b10_1',.2,.9)));F.set({ov:1.5,vds:v},t);stat('I_D = K_n [2(V_GS − V_T) V_DS − V_DS²]','K_n = W μ_n C_ox / 2L · V_DS nhỏ → quay về điện trở',NA('b10_1',.3,.45,.97,1));}
 if(cur==='b10_2'){const k=K('b10_2',0,1);F.set({ov:k>.45?2:1,vds:3.2},t);stat(k>.45?'phần vượt ngưỡng ×2 ⇒ I_D ×4':'I_D = K_n (V_GS − V_T)²','hai công thức bằng nhau đúng tại điểm thắt',NA('b10_2',.2,.3,.97,1));}
 if(cur==='b10_3'){const k=easeOut(K('b10_3',.1,.5));S.T.set(1.3*k,2.6*k,0);S.T.ta.visible=S.T.tb.visible=k>.5;stat('g_m = độ dốc ↔ cạnh · I_D = diện tích','nhân đôi phần vượt ngưỡng: I_D ×4 nhưng g_m chỉ ×2',NA('b10_3',.5,.62,.97,1));}
 if(cur==='b10_4'){const k=K('b10_4',0,1);const ph=Math.min(2,Math.floor(k*3));F.scale.z=ph===0?lerp(.5,1.6,clamp2(k*3,0,1)):1.6;F.set({ov:ph===2?3:2,vds:3.4,wk:F.scale.z,sp:ph===1?2.2:1},t);stat(['tăng W / L  →  nhiều làn đường','tăng độ linh động μ_n  →  chạy nhanh hơn','tăng C_ox (oxit mỏng)  →  lớp nước dày hơn'][ph],'transistor công suất: W/L rất lớn, oxit rất mỏng',NA('b10_4',.05,.12,.97,1));}
 if(cur==='b10_5'){F.set({ov:1.2,vds:2},t);stat('I_D(sat) ≈ 0,83 mA · g_ms ≈ 1,4 mS','μ_n = 400 · W/L = 10 · V_GS = 2 V · V_T = 0,8 V',NA('b10_5',.45,.6,.97,1));pin(0,V3(2.4,2.4,1.4),'V_DS(sat) = 1,2 V','','amber',NA('b10_5',.55,.65,.97,1),30,-80);}
}});
