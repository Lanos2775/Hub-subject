/* ===== địa hình bốn chế độ / cột đường tải / ống rò ===== */
function Terrain(g){const S=SUB(g);const N=50,x0=-6,x1=5.2,w=(x1-x0)/N;S.st=[];
 for(let i=0;i<N;i++){const x=x0+(i+.5)*w;const col=x<-2.7?0xff6a00:x<-1.1?0xff1f8e:0x1d4ed8;const b=Sol(w*1.04,1,3,col,.95,1,{emissiveIntensity:.1});b.geometry.translate(0,.5,0);b.position.x=x;S.add(b);S.st.push(b);}
 S.F=(x,o)=>{const sm=(a,b,x)=>{const k=clamp2((x-a)/(b-a),0,1);return k*k*(3-2*k);};return o.yE+(o.yH-o.yE)*sm(-3.0,-2.5,x)+(o.yC-o.yH)*sm(-1.3,-.8,x);};
 S.b=M(S,22,PB.el,.15,2.2);S.bk=M(S,8,PB.el,.15,2.2);
 LB(S,'E','#ffffff',.9,-4.6,1.4,1.7);LB(S,'B','#ffffff',.9,-1.9,1.4,1.7);LB(S,'C','#ffffff',.9,2.2,1.2,1.7);
 S.set=(o,t)=>{S.st.forEach(b=>{const h=S.F(b.position.x,o);b.scale.y=Math.max(.2,h);});S.o=o;
  const dir=o.dir||1,xs=dir>0?-5.6:4.6,xe=dir>0?4.6:-5.6,wallx=dir>0?-3.2:-.5;const n=Math.round(clamp2(o.n==null?1:o.n,0,1)*22);
  S.b.forEach((m,i)=>{if(i>=n){setMarble(m,0);return;}const q=(i*.6180339)%1+t*.17,nc=Math.floor(q),u=q-nc;const pass=rnd(i+nc*3,5)<(o.pass==null?1:o.pass);let x;
   if(pass)x=xs+(xe-xs)*u;else{const tri=1-Math.abs(2*u-1);x=xs+(wallx-xs)*tri;}
   const y=S.F(x,o)+.17+(pass?Math.abs(Math.sin(u*40+i))*.04:0);m.position.set(x,y,(rnd(i+nc*5,3)-.5)*2.4);plainGlow(m);setMarble(m,pass&&u>.96?(1-u)*25:1);});
  const nb=Math.round(o.back||0);S.bk.forEach((m,i)=>{if(i>=nb){setMarble(m,0);return;}const q=(i*.41)%1+t*.17,nc=Math.floor(q),u=q-nc;const x=4.6-u*5.9;m.position.set(x,S.F(x,o)+.17,(rnd(i+nc*5,13)-.5)*2.4);plainGlow(m);fx(m,(u-.86)/.1,1);});};return S;}
function SplitTower(g){const S=SUB(g);const H=6;
 const base=Sol(5.2,.25,4,0x334155,1,.1);base.position.y=-.12;S.add(base);
 S.lo=Sol(2.4,1,2.4,PB.C,.75,1,{emissiveIntensity:.45});S.lo.geometry.translate(0,.5,0);S.add(S.lo);Edg(S.lo,0xbfd0ff,.9);
 S.up=Sol(2.4,1,2.4,PB.gate,.75,1,{emissiveIntensity:.45});S.up.geometry.translate(0,.5,0);S.add(S.up);Edg(S.up,0xfff3bf,.9);
 S.dv=Sol(3.6,.22,3.6,PB.metal,1,.2,{metalness:.85,roughness:.2});S.add(S.dv);
 S.tR=Tube(S,3.4,0,3.4,H+.4,.32,PB.cur,.28);S.tB=Tube(S,-3.4,0,-3.4,H+.4,.11,PB.ho,.45);
 S.c=M(S,30,PB.el,.1,2);S.bb=M(S,5,PB.ho,.1,2.2);S.in=Sol(.3,.3,.3,PB.ho,1,1);S.in.position.set(-4.4,1,0);S.add(S.in);
 S.lu=LB(S,'V_R = I_C·R_C','#fff3bf',.55,-.0,0,1.5);S.ll=LB(S,'V_CE','#bfd0ff',.55,0,0,1.5);S.l1=LB(S,'↑ ngắt','#fecdd3',.5,5.2,H-.2,0);S.l2=LB(S,'↓ bão hòa','#fecdd3',.5,5.2,.4,0);S.l3=LB(S,'I_C','#baf7d3',.55,3.4,H+1,0);S.l4=LB(S,'I_B (vẽ phóng đại)','#fff176',.5,-3.4,H+1,0);S.l5=LB(S,'V_CC','#fff',.6,0,H+1.2,0);
 S.set=(o,t)=>{const ic=clamp2(o.ic,0,5),hc=(10-2*ic)*.6;S.lo.scale.y=Math.max(.001,hc);S.lo.visible=hc>.02;S.up.scale.y=Math.max(.001,H-hc);S.up.position.y=hc;S.dv.position.y=hc;
  S.lu.position.y=hc+(H-hc)/2;S.ll.position.y=Math.max(.5,hc/2);S.lu.visible=H-hc>.9;S.ll.visible=hc>.9;S.in.visible=!!o.inp;S.in.position.y=1+(o.inw||0);
  const n=Math.round(ic/5*30);S.c.forEach((m,i)=>{if(i>=n){setMarble(m,0);return;}const q=(i*.6180339)%1+t*.25,u=q-Math.floor(q);m.position.set(3.4+(rnd(i,2)-.5)*.3,.1+u*(H+.2),(rnd(i,3)-.5)*.3);plainGlow(m);setMarble(m,1);});
  const nb=Math.ceil(ic/5*4.5);S.bb.forEach((m,i)=>{if(i>=nb){setMarble(m,0);return;}const q=(i*.4142)%1+t*.2,u=q-Math.floor(q);m.position.set(-3.4,.1+u*(H+.2),0);plainGlow(m);setMarble(m,1);});};return S;}
function LeakyPipe(g){const S=SUB(g);const Y=2.2;
 Tube(S,-7.6,Y,-3.4,Y,.5,PB.E,.4);Tube(S,-3.4,Y,-1.9,Y,.5,PB.dep,.5);Tube(S,-1.9,Y,3.2,Y,.5,PB.B,.4);Tube(S,3.2,Y,7.6,Y,.5,PB.C,.4);
 S.zx=[-3.4,-2.5,.6];S.bk=S.zx.map((x,k)=>{const b=Sol(1.1,1.7,1.1,0xffffff,.1,0);b.position.set(x,-.15,0);S.add(b);Edg(b,0xfecdd3,.8);const f=Sol(.95,1,.95,PB.warn,.85,1,{emissiveIntensity:.5});f.geometry.translate(0,.5,0);f.position.set(x,-.95,0);S.add(f);const ch=Tube(S,x,Y-.5,x,.4,.07,0x94a3b8,.6);return f;});
 S.e=M(S,100,PB.el,.085,1.8);S.tr=M(S,14,PB.ho,.13,2.4);
 S.dE=[];S.dB=[];for(let i=0;i<60;i++){S.dE.push(Dopant(S,0xffe3bf,.1));}for(let i=0;i<4;i++)S.dB.push(Dopant(S,0xffd0e8,.1));
 const bE=Sol(2.4,1.8,1.8,PB.E,.35,1,{emissiveIntensity:.4});bE.position.set(-6,4.9,0);S.add(bE);Edg(bE,0xffd2a8,.9);const bB=Sol(1.2,1.8,1.8,PB.B,.35,1,{emissiveIntensity:.4});bB.position.set(-3.2,4.9,0);S.add(bB);Edg(bB,0xffd0e8,.9);S.bE=bE;S.bB=bB;S.lr=LB(S,'N_E / N_B ≈ 300','#fff176',.55,-4.6,6.2,0);
 S.l1=LB(S,'emitter','#ffb27a',.5,-5.5,3.3,0);S.l2=LB(S,'vùng nghèo B–E','#d8b4fe',.45,-2.5,3.3,0);S.l3=LB(S,'cơ sở','#ff9ccb',.5,1.2,3.3,0);S.l4=LB(S,'collector','#93b0ff',.5,4.6,3.3,0);
 S.lg=LB(S,'γ','#fecdd3',.85,-3.4,-.15,.85);S.ld=LB(S,'δ','#fecdd3',.85,-2.4,-.15,.85);S.la=LB(S,'α_T','#fecdd3',.85,.6,-.15,.85);
 S.set=(o,t)=>{const p=[o.p1||0,o.p3||0,o.p2||0];const ne=o.ne==null?100:o.ne;
  S.e.forEach((m,i)=>{if(i>=ne){setMarble(m,0);return;}const q=(i*.6180339)%1+t*.1,nc=Math.floor(q),u=q-nc,xr=-7.5+15*u;let x=xr,y=Y+(rnd(i+nc,2)-.5)*.5;let z=(rnd(i+nc,3)-.5)*.5;
   let fate=-1;for(let k=0;k<3;k++){if(rnd(i*7+nc*13+k*101,9)<p[k]){fate=k;break;}}
   let a=1;if(fate>=0){const zx=S.zx[fate];if(xr>zx){x=zx+(rnd(i,7)-.5)*.1;const dy=(xr-zx)*3.2;y=Y-dy;if(y<.5)a=0;}}
   m.position.set(x,y,z);plainGlow(m);setMarble(m,u>.97?(1-u)*30:a);});
  S.bk.forEach((f,k)=>{const lv=clamp2(p[k]*7,0,1);f.scale.y=Math.max(.001,lv*1.4);f.visible=lv>.01;});
  const nt=Math.round(clamp2((o.p2||0)*60,0,14));S.tr.forEach((m,i)=>{if(i>=nt){setMarble(m,0);return;}m.position.set(-1.6+rnd(i,2)*4.6,Y+(rnd(i,3)-.5)*.5,(rnd(i,4)-.5)*.4);plainGlow(m);setMarble(m,.85);});
  const dv=!!o.dope,nE=Math.round(o.nE||60);S.bE.visible=S.bB.visible=S.lr.visible=dv;S.dE.forEach((d,i)=>{d.visible=dv&&i<nE;d.position.set(-6+(rnd(i,1)-.5)*2,4.9+(rnd(i,2)-.5)*1.5,(rnd(i,3)-.5)*1.5);d.rotation.y=t;});S.dB.forEach((d,i)=>{d.visible=dv;d.position.set(-3.2+(rnd(i+9,1)-.5)*.9,4.9+(rnd(i+9,2)-.5)*1.5,(rnd(i+9,3)-.5)*1.5);d.rotation.y=t;});
  S.lg.visible=o.p1>.0001||o.hlg;S.ld.visible=o.p3>.0001||o.hld;S.la.visible=o.p2>.0001||o.hla;};return S;}
/* ===== b6: bốn chế độ ===== */
const MODEL=[null,{yE:3,yH:4.5,yC:1,pass:0,n:.9},{yE:3,yH:3.0,yC:.9,pass:.95,n:.9},{yE:3,yH:3.0,yC:2.8,pass:.95,n:.9,back:7},{yE:1,yH:3.0,yC:3.4,pass:.9,n:.9,dir:-1}];
ACTS.push({id:'b6',from:'b6_1',to:'b6_5',
cam:CK([['b6_1',[-5,5.5,14.5],[-.4,3,0],[-.4,5,14.5],[-.4,3,0]],['b6_2',[-1.5,4.8,14],[-.8,3,0],[-1.5,4.8,14],[-.8,3,0]],['b6_3',[-1,4.5,14.5],[-.4,3,0],[-1,4.5,14.5],[-.4,3,0]],['b6_4',[-1,4.5,14.5],[-.4,3,0],[-1,4.5,14.5],[-.4,3,0]],['b6_5',[-.5,4.6,14.5],[-.4,3,0],[-.5,4.6,14.5],[-.4,3,0]]]),
build(g){const S={};S.T=Terrain(g);return S;},
update(S,u,t){const cur=curOf(['b6_1','b6_2','b6_3','b6_4','b6_5']);
 if(cur==='b6_1'){const k=easeInOut(K('b6_1',.3,.85));S.T.set({yE:3,yH:lerp(4.5,3,k*0),yC:1,pass:0,n:.5},t);stat('sân E · gò B · sân thấp C','bi cyan = electron · độ cao = thế năng',NA('b6_1',.4,.55,.97,1));return;}
 const mdl=MODEL[{b6_2:1,b6_3:2,b6_4:3,b6_5:4}[cur]];let o=Object.assign({},mdl);
 if(cur==='b6_2'){stat('NGẮT: gò cao hơn sân E','bi bật lại · dòng = 0',NA('b6_2',.3,.45,.97,1));}
 if(cur==='b6_3'){const k=easeInOut(K('b6_3',.05,.35));o.yH=lerp(4.5,3,k);o.pass=.95*k;stat('THUẬN TÍCH CỰC: hạ gò → bi rơi hết sang C','B–E thuận · B–C ngược',NA('b6_3',.4,.55,.97,1));}
 if(cur==='b6_4'){const k=easeInOut(K('b6_4',.05,.4));o.yC=lerp(.9,2.8,k);o.back=Math.round(7*k);o.pass=.95;stat('BÃO HÒA: sân C nâng lên → bi bị đẩy ngược','B–E thuận · B–C cũng thuận',NA('b6_4',.4,.55,.97,1));}
 if(cur==='b6_5'){stat('NGƯỢC TÍCH CỰC: bi chạy từ C sang E','vai trò đổi chỗ · hiệu quả kém',NA('b6_5',.35,.5,.97,1));}
 S.T.set(o,t);}});
/* ===== b7: đường tải ===== */
ACTS.push({id:'b7',from:'b7_1',to:'b7_5',
cam:CK([['b7_1',[-3,4.5,15],[0,3.2,0],[0,4.2,14],[0,3.2,0]],['b7_2',[0,4.2,14],[0,3.2,0],[0,4.2,14],[0,3.2,0]],['b7_3',[1,4.2,13],[0,3.2,0],[1,4.2,13],[0,3.2,0]],['b7_4',[0,3.8,13.5],[0,3,0],[0,3.8,13.5],[0,3,0]],['b7_5',[0,3.8,14],[0,3.2,0],[0,3.8,14],[0,3.2,0]]]),
build(g){const S={};S.T=SplitTower(g);return S;},
update(S,u,t){const cur=curOf(['b7_1','b7_2','b7_3','b7_4','b7_5']);let ic=2,inp=false,inw=0;
 if(cur==='b7_1'){stat('V_CC = I_C·R_C + V_CE','cột cao 10 V · tấm chắn chia hai phần',NA('b7_1',.3,.45,.97,1));}
 if(cur==='b7_2'){const k=K('b7_2',0,1);ic=k<.3?0:k<.65?lerp(0,5,easeInOut((k-.3)/.35)):lerp(5,2,easeInOut((k-.65)/.3));stat(ic<.15?'I_C = 0 → NGẮT: cả cột ở transistor':ic>4.8?'V_CE ≈ 0 → BÃO HÒA':'điểm làm việc = vị trí tấm chắn','V_CE = V_CC − I_C·R_C',NA('b7_2',.1,.2,.97,1));}
 if(cur==='b7_3'){stat('I_C = 2 mA → V_R = 4 V → V_CE = 6 V','V_CC = 10 V · R_C = 2 kΩ · β = 100 · I_B = 20 µA',NA('b7_3',.3,.45,.97,1));pin(0,V3(0,3.7,1.3),'V_CE = 6 V','thuận tích cực','',NA('b7_3',.45,.55,.97,1),150,40);}
 if(cur==='b7_4'){const k=easeInOut(K('b7_4',.15,.6));ic=lerp(2,5,k);stat(k<.9?'β·I_B = 6 mA ?':'β·I_B = 6 mA > 5 mA: không thể','đường tải chặn ở 5 mA → V_CE ≈ 0 : BÃO HÒA',NA('b7_4',.35,.5,.97,1));}
 if(cur==='b7_5'){inp=true;const s=Math.sin(t*3.2)*clamp2(K('b7_5',.05,.2),0,1);ic=2+.95*s;inw=.2*s;stat('vào nhỏ → ra lớn, ngược pha','dòng cơ sở nhích ít · tấm chắn lắc to',NA('b7_5',.35,.5,.97,1));}
 S.T.set({ic,inp,inw},t);}});
/* ===== b8: γ · α_T · δ ===== */
ACTS.push({id:'b8',from:'b8_1',to:'b8_7',
cam:CK([['b8_1',[0,4,15.5],[0,2.2,0],[0,4,15.5],[0,2.2,0]],['b8_2',[-4.2,4.4,13.2],[-3.2,2,0],[-3.8,4.2,12.8],[-3.2,2,0]],['b8_3',[-1.2,4.8,17.5],[-1.2,2.8,0],[-1.2,4.8,17],[-1.2,2.8,0]],['b8_4',[0,4,15.5],[0,2.2,0],[0,4,15.5],[0,2.2,0]],['b8_5',[-1.5,3.6,14.5],[-1.5,2,0],[-1.5,3.6,14.5],[-1.5,2,0]],['b8_6',[-1.2,4.8,17.5],[-1.2,2.8,0],[-1.2,4.8,17],[-1.2,2.8,0]],['b8_7',[0,4,15.5],[0,2.2,0],[0,4,15.5],[0,2.2,0]]]),
build(g){const S={};S.P=LeakyPipe(g);return S;},
update(S,u,t){const cur=curOf(['b8_1','b8_2','b8_3','b8_4','b8_5','b8_6','b8_7']);let o={p1:0,p2:0,p3:0},sn='',sl='';
 if(cur==='b8_1'){o={p1:.05,p2:.05,p3:.05};sn='α = γ · α_T · δ';sl='ba chỗ rò → ba tỉ lệ sống sót';}
 if(cur==='b8_2'){o={p1:.22,p2:0,p3:0,hlg:true};sn='γ = I_electron / I_emitter';sl='lỗ trống chạy ngược → rò ở đầu ống';}
 if(cur==='b8_3'){const k=easeInOut(K('b8_3',.1,.85));o={p1:lerp(.24,.03,k),dope:true,nE:Math.round(lerp(8,60,k))};sn='emitter càng đông → rò càng ít';sl='γ ≈ 1 / (1 + N_B/N_E · D_E/D_B · x_B/x_E)';}
 if(cur==='b8_4'){const k=easeInOut(K('b8_4',.1,.8));o={p2:lerp(.23,.02,k),hla:true};sn='cơ sở càng ngắn → càng ít bẫy';sl='α_T ≈ 1 / cosh(x_B / L_B)';}
 if(cur==='b8_5'){const k=easeInOut(K('b8_5',.15,.85));o={p3:lerp(.25,.01,k),ne:Math.round(lerp(22,100,k)),hld:true};sn=k<.5?'dòng nhỏ: tái hợp ở vùng nghèo ăn nhiều':'dòng lớn: δ ≈ 1';sl='δ thấp ở dòng bé → β thấp';}
 if(cur==='b8_6'){o={p1:.0033,p2:.0032,dope:true,nE:60,hlg:true,hla:true};sn='x_B/L_B = 0,08 → α_T = 0,9968';sl='γ = 0,9967 ⇒ N_E/N_B ≈ 302';}
 if(cur==='b8_7'){const k=K('b8_7',0,1);const p2=k<.45?.0032:lerp(.0032,.0132,easeInOut((k-.45)/.3));o={p1:.0033,p2,hlg:true,hla:true};const a=(1-.0033)*(1-p2);sn='α = '+a.toFixed(4).replace('.',',')+'  →  β ≈ '+Math.round(a/(1-a));sl='rò thêm một chút ở α_T, β rơi mạnh';}
 S.P.set(o,t);stat(sn,sl,NA(cur,.25,.4,.97,1));}});
