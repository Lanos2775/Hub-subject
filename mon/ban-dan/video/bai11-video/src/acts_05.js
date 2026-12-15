/* ===== Giản đồ vùng dưới dạng địa hình ===== */
function BandStage(g,x0,x1){const B={};B.xs=[x0,x1];
  B.val=Land({x0,x1,n:150,zw:1.8,yb:-2.2,color:0x5b21b6,opacity:.55,edge:0xf0abfc});B.con=Land({x0,x1,n:150,zw:1.8,yb:0,thick:.16,color:0x0ea5e9,opacity:.9,edge:0x7dd3fc});
  B.fm=fermiPlane(x1-x0,1.8,0,COL.fermi,.35);B.fm.position.x=(x0+x1)/2;g.add(B.val.group,B.con.group,B.fm);
  B.es=[];B.hs=[];for(let i=0;i<22;i++){const m=marble(COL.e,.085,2.2);g.add(m);B.es.push(m);const h=marble(COL.h,.085,2.2);g.add(h);B.hs.push(h);}
  B.set=function(ec,ev){this.ec=ec;this.ev=ev;this.val.update(ev);this.con.update(ec);};
  B.marbles=function(t,xe,xh,aE,aH,xeR,xhR){this.es.forEach((m,i)=>{const x=lerp(xeR[0],xeR[1],rnd(i,1))+Math.sin(t*1.5+i)*.08;m.position.set(x,this.ec(x)+.2+Math.abs(Math.sin(t*2.4+i))*.06,(rnd(i,2)-.5)*1.4);setMarble(m,aE(x));});
    this.hs.forEach((m,i)=>{const x=lerp(xhR[0],xhR[1],rnd(i,3))+Math.sin(t*1.5+i)*.08;m.position.set(x,this.ev(x)-.15-Math.abs(Math.sin(t*2.4+i))*.06,(rnd(i,4)-.5)*1.4);setMarble(m,aH(x));});};
  return B;}
const SM=(a,b,x)=>cl((x-a)/(b-a));
ACTS.push({id:'a11',from:'a11_1',to:'a11_7',
cam(){return camT([['a11_1',0,[0,3.2,12.5],[0,.8,0],40],['a11_2',0,[.8,2.4,7.5],[.2,1.2,0],38],['a11_3',0,[0,2.4,10],[0,1,0],40],['a11_4',0,[0,3,11.5],[0,.8,0],40],['a11_5',0,[1.5,2.4,9],[1.5,.2,0],40],['a11_6',0,[1.2,1.8,6.2],[1.2,.1,0],36],['a11_7',0,[0,3,12],[0,.8,0],40]]);},
build(g){const S={};S.np=new THREE.Group();S.nn=new THREE.Group();g.add(S.np,S.nn);S.A=BandStage(S.np,-5.5,5.5);S.Bn=BandStage(S.nn,-4.5,6);
  S.ar=[];for(let i=0;i<8;i++){const a=new THREE.Group();const sh=cyl(.03,.03,1,COL.fermi);sh.rotation.z=Math.PI/2;sh.position.x=.5;const hd=new THREE.Mesh(new THREE.ConeGeometry(.08,.2,10),new THREE.MeshBasicMaterial({color:COL.fermi}));hd.rotation.z=-Math.PI/2;hd.position.x=1.05;a.add(sh,hd);a.userData.i=i;S.np.add(a);S.ar.push(a);}
  S.bn=bar(1,COL.good,.1);S.bp=bar(1,COL.bad,.1);S.np.add(S.bn,S.bp);S.fall=[];for(let i=0;i<10;i++){const m=marble(COL.e,.09,2.4);S.nn.add(m);S.fall.push(m);}
  S.hop=[];for(let i=0;i<10;i++){const m=marble(COL.e,.09,2.4);S.np.add(m);S.hop.push(m);}return S;},
update(S,u,t){const nn=t>=cue('a11_5').start&&t<cue('a11_7').start;S.np.visible=!nn;S.nn.visible=nn;
  if(!nn){const A=S.A,p=ease(K('a11_1',.1,.9))*(t>=cue('a11_1').start?1:0)+(t>=cue('a11_2').start?0:0),pp=t>=cue('a11_2').start?1:p;
    const xn=1.9,xp=1.6,Vbin=.62,Vbi=1.38,dEc=.22,Ec0=.35,gL=1.0,gR=2.15;
    const psi=x=>x<=-xn?0:(x<0?Vbin*Math.pow((x+xn)/xn,2):(x<xp?Vbi-(Vbi-Vbin)*Math.pow((xp-x)/xp,2):Vbi));
    const ec=x=>Ec0+pp*psi(x)+(x>=0?dEc:0)+(x>=0?1*(gR-gL)*0+0:0)+ (x>0?(1-pp)*0:0)+(x>0?(1-pp)*0:0);
    const ecf=x=>Ec0+pp*psi(x)+(x>=0?dEc+(1-pp)*0:0)+(x>0?0:0)+(x>=0?(gR-gL)*0:0)+(x>=0?0:0)+ (x>=0?0:0) ;
    const EC=x=>Ec0+pp*psi(x)+(x>=0?dEc:0)+(x>=0?pp*0:0)+(x>=0?0:0)+(x>=0?(1-pp)*(gR-gL)*0.0:0)+(x>=0?0:0)+(x>=0?(1-pp)*0:0);
    const ECx=x=>Ec0+pp*psi(x)+(x>=0?dEc+(1-pp)*(0):0);
    // Ec phía P bắt đầu cao hơn (vùng cấm rộng): cộng (gR-gL) trừ ΔEv thể hiện qua dEc; Ev = Ec - gap
    const ECf=x=>Ec0+pp*psi(x)+(x>=0?(1-0)*dEc+( (gR-gL-.75)*0)+((1-pp)*(gR-gL-.75+0.0)*0):0)+(x>=0?0:0);
    const baseEc=x=>Ec0+pp*psi(x)+(x>=0?dEc:0)+(x>=0?(1-pp)*0:0);
    const raiseP=x=>x>=0?(Vbi*0):0;
    const EcF=x=>baseEc(x)+(x>=0?(1-pp)*0:0)+(x>=0?0:0);
    const EvF=x=>EcF(x)-(x<0?gL:gR)+0;
    // vùng P phải nằm cao hơn: dịch Ec phía P thêm Vbi_off để Fermi gần Ev (đã có trong psi). Điều chỉnh phẳng ban đầu:
    const EcP=x=>EcF(x)+(x>=0?(1-pp)*Vbi:0)*0;
    A.set(EcP,x=>EvF(x));
    const aE=x=>(x<-xn?1:ease(SM(-xn,-xn+.5,x)))*(x<0?1:0),aH=x=>(x>xp?1:ease(SM(xp,xp-.5,x)))*(x>0?1:0);
    A.marbles(t,0,0,x=>aE(x)*(pp>0?1:1),x=>aH(x),[-5.2,-xn*Math.min(1,pp>0?1:0)-.3+(pp>0?0:0.0)],[xp+.2,5.2]);
    const spike=t>=cue('a11_2').start;
    pin(0,V3(-5,-.0,1),'Mức Fermi phẳng','','amber',K('a11_1',.5,.75)*(t<cue('a11_2').start?1:0),90,-40);
    pin(1,V3(-.04,EvF(-.04)+.05,0),'Mỏm nhô lên','spike','rose',K('a11_2',.3,.5)*(t<cue('a11_3').start?1:0),-110,-60);
    pin(2,V3(.05,EvF(.05)-.05,0),'Khe lõm xuống','notch','green',K('a11_2',.55,.8)*(t<cue('a11_3').start?1:0),90,50);
    // điện trường gãy khúc
    const showAr=t>=cue('a11_3').start&&t<cue('a11_4').start;S.ar.forEach((a,i)=>{a.visible=showAr;const side=i<4?-1:1,ix=i%4;const L=side<0?.55:.95;a.scale.set(L,1,1);a.position.set(side*(.15+ix*.38),EcP(side*(.15+ix*.38))+.0-.55,(ix%2?.3:-.3));});
    if(showAr){pin(0,V3(-.9,.4,.3),'ε lớn → E nhỏ','phía gecmani','',K('a11_3',.35,.6),-110,-50);pin(1,V3(1.0,.6,.3),'ε nhỏ → E lớn','phía gali asenua','rose',K('a11_3',.55,.8),90,-50);stat('ε·E liên tục','điện dịch D không gãy',K('a11_3',.2,.4));}
    const bk=t>=cue('a11_4').start&&t<cue('a11_5').start;S.bn.visible=S.bp.visible=bk;if(bk){S.bn.position.set(-xn,-.9,1.2);S.bn.rotation.z=-Math.PI/2;S.bn.scale.y=xn*ease(K('a11_4',.1,.4));S.bp.position.set(0,-1.15,1.2);S.bp.rotation.z=-Math.PI/2;S.bp.scale.y=xp*ease(K('a11_4',.3,.6));
      const f=K('a11_4',0,1);stat(f<.5?'N_d·x_n = N_a·x_P':(f<.8?'x_n = x_P = 0,284 μm':'V_bin 0,455 V · V_biP 0,556 V'),f<.5?'trung hòa điện, đừng nhân thêm ε':f<.8?'khi N_d = N_a = 10¹⁶':'phía ε nhỏ nhận thế lớn hơn',1);}
    S.hop.forEach((m,i)=>{const on=t>=cue('a11_7').start;const s=((t*.5+i/10)%1),x=lerp(-3.6,3.8,Math.sin(s*Math.PI/2));m.position.set(x,EcP(x)+.2,(rnd(i,3)-.5)*1.3);setMarble(m,on?.9:0);});
    if(t>=cue('a11_7').start)pin(0,V3(0,EcP(.02)+.2,0),'Vượt bậc bằng nhiệt','thiết kế hàng rào = chọn vật liệu','green',K('a11_7',.4,.7),90,-70);
  } else {const Bn=S.Bn;const dEcN=.8,Efl=.0,p=ease(K('a11_5',.05,.5));
    const ecN=x=>x<-1.4?.4:(x<0?.4+p*.15*Math.pow(1-(-x)/1.4,2)*1:(.45+(-.25-.45)*p*(1-Math.exp(-0/1))+ (x>0?(p*(-.7*Math.exp(-x/.45))):0)));
    const ec=x=>x<0?(x<-1.4?.4:.4+p*.15*Math.pow((x+1.4)/1.4,2)):(.45-p*.7*Math.exp(-x/.5)+ (1-p)*0+(x>0?0:0)+(x>3?0:0)+ (p*0));
    const ec2=x=>x<0?(x<-1.4?.4:.4+p*.15*Math.pow((x+1.4)/1.4,2)):(.45+p*(-.7*Math.exp(-x/.5)));
    const stepUp=x=>x<0?ec2(x)+(x>-.0?0:0):ec2(x);
    const ecF=x=>x<0?ec2(x)+(1-p)*0:ec2(x)-(1-p)*0;
    const ecFull=x=>(x<0?ec2(x)+.8*(0):ec2(x));
    const ecAll=x=>x<0?ec2(x)+ (x>-.05?0:0):ec2(x);
    const stepAdd=x=>x<0?.8*0:0;
    const ev=x=>ecAll(x)-(x<0?1.9:1.0);
    Bn.set(x=>ecAll(x)+(x<0?0:0)+(x>=0?0:0),ev);
    const nIn=ease(K('a11_6',0,.4));
    S.fall.forEach((m,i)=>{const s=((t*.45+i/10)%1);const x=lerp(-3.8,.9,ease(s));const y=x<0?ecAll(x)+.2:ecAll(x)+.18;const trap=t>=cue('a11_6').start;const xx=trap?.2+rnd(i,2)*1.1+Math.sin(t*2+i)*.05:x;const yy=trap?ecAll(xx)+.16+Math.abs(Math.sin(t*3+i))*.04:y;m.position.set(xx,yy,(rnd(i,3)-.5)*1.3);setMarble(m,t>=cue('a11_5').start+.2*cue('a11_5').dur?.95:0);});
    Bn.es.forEach((m,i)=>{const x=-4.2+rnd(i,1)*3.2;m.position.set(x,ecAll(x)+.18,(rnd(i,2)-.5)*1.3);setMarble(m,.85);});Bn.hs.forEach(m=>setMarble(m,0));
    pin(0,V3(-3.5,-.0,1),'Mức Fermi phẳng','','amber',K('a11_5',.2,.4),-30,-40);
    pin(1,V3(-.1,ecAll(-.05)+.1,0),'N-AlGaAs: electron tràn đi','','',K('a11_5',.5,.75)*(t<cue('a11_6').start?1:0),-130,-60);
    pin(2,V3(.4,ecAll(.4)-.1,0),'Khe hình tam giác','dưới cả mức Fermi','green',K('a11_6',.35,.7),90,60);}
}});

/* ===== ACT 12: Khí điện tử hai chiều ===== */
ACTS.push({id:'a12',from:'a12_1',to:'a12_4',
cam(){return camT([['a12_1',0,[3.4,3.4,17.5],[2.4,2.4,0],42],['a12_2',0,[-2,3,9.5],[0,0,0],40],['a12_3',0,[3.4,3.4,17.5],[2.4,2.6,0],42],['a12_4',0,[3.2,3.2,16],[2.2,2.2,0],40]]);},
build(g){const S={};S.w=new THREE.Group();g.add(S.w);S.land=Land({x0:-1.5,x1:5.8,n:120,zw:2.4,yb:-1,color:0x0b5a80,opacity:.42,edge:0x7dd3fc});S.w.add(S.land.group);
  S.l0=fermiPlane(4,2.4,2.2,0x4ade80,.35);S.l1=fermiPlane(6,2.4,3.9,0xfb7185,.3);S.w.add(S.l0,S.l1);
  S.wf0=Land({x0:0,x1:2.4,n:40,zw:1.6,yb:0,thick:.08,color:0x4ade80,opacity:.7,edge:0xbbf7d0});S.wf1=Land({x0:0,x1:4,n:60,zw:1.6,yb:0,thick:.08,color:0xfb7185,opacity:.6,edge:0xfecdd3});S.w.add(S.wf0.group,S.wf1.group);
  S.m=[];for(let i=0;i<14;i++){const m=marble(COL.e,.1,2.4);S.w.add(m);S.m.push(m);}
  S.kT=bar(1,COL.fermi,.12);S.dE=bar(1,COL.viol,.12);S.w.add(S.kT,S.dE);
  S.p=new THREE.Group();g.add(S.p);const s1=box(7,.9,3.2,0x4c1d6b,{transparent:true,opacity:.75});s1.position.y=.65;const s2=box(7,.9,3.2,0x1e3a5f,{transparent:true,opacity:.75});s2.position.y=-.65;
  const pl=new THREE.Mesh(new THREE.BoxGeometry(6.8,.05,3),new THREE.MeshBasicMaterial({color:COL.e,transparent:true,opacity:.5}));S.p.add(s1,s2,pl);
  S.pm=[];for(let i=0;i<30;i++){const m=marble(COL.e,.09,2.4);S.p.add(m);S.pm.push(m);}return S;},
update(S,u,t){const plane=t>=cue('a12_2').start&&t<cue('a12_3').start;S.w.visible=!plane;S.p.visible=plane;
  if(!plane){let F=1;if(t>=cue('a12_3').start)F=lerp(1,1.45,ease(K('a12_3',.5,1)));
    const c=2.667,E0=c*Math.pow(.75,2/3)*Math.pow(F,2/3),E1=c*Math.pow(1.75,2/3)*Math.pow(F,2/3);
    S.land.update(x=>x<0?5.6:F*x);
    const x0=E0/F,x1=E1/F;const lv=ease(K('a12_1',.3,.8))+(t>=cue('a12_3').start?1:0);const L=Math.min(1,lv);
    S.l0.position.y=E0;S.l1.position.y=E1;S.l0.scale.x=x0/4;S.l1.scale.x=x1/6;S.l0.position.x=x0/2;S.l1.position.x=x1/2;setFade(S.l0,L);setFade(S.l1,L);
    S.wf0.update(x=>E0+.5*Math.sin(Math.PI*cl(x/x0))*(x>0&&x<x0?1:0));S.wf1.update(x=>E1+.5*Math.sin(2*Math.PI*cl(x/x1))*(x>0&&x<x1?1:0));S.wf0.group.visible=S.wf1.group.visible=L>.3;
    S.l0.userData.mat.opacity*=1;
    S.m.forEach((m,i)=>{const lvl=t>=cue('a12_4').start?(i<12?0:1):(i<7?0:1);const E=lvl?E1:E0,xx=lvl?x1:x0;const x=xx*(.15+.7*(.5+.5*Math.sin(t*(1.3+rnd(i)*.7)+i)));m.position.set(x,E+.55*Math.sin(Math.PI*cl(x/xx))*0+.12,(rnd(i,2)-.5)*1.6);setMarble(m,L);});
    pin(0,V3(x0*.5,E0,1.2),'E₀','tầng thấp nhất','green',K('a12_1',.55,.75),-100,-30);pin(1,V3(x1*.5,E1,1.2),'E₁','tầng kế tiếp','rose',K('a12_1',.75,.92),100,-30);
    S.kT.visible=S.dE.visible=t>=cue('a12_4').start;if(t>=cue('a12_4').start){const a=ease(K('a12_4',.1,.5));S.dE.position.set(5.2,E0,1);S.dE.scale.y=Math.max(.01,(E1-E0)*a);S.kT.position.set(5.6,E0,1);S.kT.scale.y=Math.max(.01,.65*a);
      pin(0,V3(5.2,(E0+E1)/2,1),'68 meV','khoảng cách hai tầng','',K('a12_4',.3,.55),-60,-50);pin(1,V3(5.6,E0+.3,1),'kT = 26 meV','năng lượng nhiệt','amber',K('a12_4',.5,.75),60,40);}
    if(t>=cue('a12_3').start)stat(K('a12_3',0,.5)<1?'E₀ ≈ 89 meV · E₁ ≈ 157 meV':'',F>1.05?'điện trường mạnh → khe hẹp → tầng dâng cao':'GaAs, F = 10⁵ V/cm',K('a12_3',.1,.2));
  } else {S.pm.forEach((m,i)=>{const sp=.2+rnd(i)*.5,x=((t*sp+rnd(i,1)*8)%7)-3.5;m.position.set(x,0.03,Math.sin(t*(.6+rnd(i,2))+i)*1.3);setMarble(m,.95);});
    pin(0,V3(0,0,1.6),'Tự do trong mặt phẳng','','green',K('a12_2',.4,.7),90,-50);pin(1,V3(-2.5,.65,1.6),'Bị nhốt theo phương thẳng đứng','','amber',K('a12_2',.2,.45),-30,-70);}
}});
