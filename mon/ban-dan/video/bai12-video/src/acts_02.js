/* ===== b0 ===== */
ACTS.push({id:'b0',from:'b0_1',to:'b0_3',
cam:CK([['b0_1',[0,7,16],[0,1.8,0],[0,5.2,13],[0,1.8,0]],['b0_2',[0,4.6,12.5],[0,1.6,0],[2,3.6,11],[0,1.4,0]],['b0_3',[0,4.2,13],[0,2,0],[0,4.2,13],[0,2,0]]]),
build(g){const S={};S.C=Sluice(g);S.P=Pillars(g,['Tụ MOS','V_FB · V_T','Điện dung','Dòng I_D','Tần số cắt','Phi lý tưởng']);return S;},
update(S,u,t){const cur=curOf(['b0_1','b0_2','b0_3']);S.C.visible=cur!=='b0_3';S.P.visible=cur==='b0_3';
 if(S.C.visible){let d=0;if(cur==='b0_1')d=.15+.1*Math.sin(t*1.3);else{const k=K('b0_2',0,1);d=k<.25?lerp(.1,.25,k/.25):k<.5?lerp(.25,.55,(k-.25)/.25):lerp(.55,1,easeInOut((k-.5)/.5));}
  S.C.set(d,t);if(cur==='b0_1')stat('hàng chục tỉ MOSFET trong một chiếc điện thoại','điện trường mở – đóng đường đi của dòng điện',NA('b0_1',.3,.45,.97,1));
  if(cur==='b0_2')stat(d<.35?'cổng hút yếu → kênh khô → TẮT':'vượt ngưỡng → lớp nước nối hai bể → BẬT','ván không chạm nước ⇒ gần như không có dòng vào cổng',NA('b0_2',.12,.22,.97,1));}
 if(S.P.visible){S.P.set(clamp2(K('b0_3',.2,.95)*6-.5,0,5));}
}});
/* ===== b1: ba chế độ ===== */
ACTS.push({id:'b1',from:'b1_1',to:'b1_6',
cam:CK([['b1_1',[0,5,13.6],[0,2.2,0],[0,3.2,12.6],[0,2.1,0]],...['b1_2','b1_3','b1_4','b1_5','b1_6'].map(k=>[k,[0,3.2,12.6],[0,2.1,0],[0,3.2,12.6],[0,2.1,0]])]),
build(g){const S={};S.M=StackX(g);return S;},
update(S,u,t){const cur=curOf(['b1_1','b1_2','b1_3','b1_4','b1_5','b1_6']);
 if(cur==='b1_1'){S.M.set({gate:Math.sin(t*1.2)*.7},t);stat('cổng kim loại / oxit cách điện / đế bán dẫn','y hệt tụ phẳng: điện tích hai bên trái dấu',NA('b1_1',.2,.35,.97,1));return;}
 if(cur==='b1_2'){const k=easeOut(K('b1_2',.2,.7));S.M.set({gate:-k,acc:k},t);stat('V_G < 0 → TÍCH LŨY','lỗ trống chen sát mặt, bề mặt “p hơn cả lõi”',NA('b1_2',.5,.62,.97,1));return;}
 if(cur==='b1_3'){const k=K('b1_3',.1,.7);S.M.set({gate:-(1-easeInOut(k))*.8,acc:(1-easeInOut(k))*.8},t);stat('V_G = V_FB → DẢI PHẲNG','không có điện tích thực trong bán dẫn',NA('b1_3',.55,.67,.97,1));return;}
 if(cur==='b1_4'){const k=easeOut(K('b1_4',.15,.75));S.M.set({gate:.25+k*.35,xd:.18+k*.4},t);stat('V_G > 0 nhỏ → VÙNG NGHÈO','lộ ion acceptor âm đứng yên · điện áp ↑ → dày hơn',NA('b1_4',.4,.52,.97,1));return;}
 if(cur==='b1_5'){const k=easeOut(K('b1_5',.15,.8));S.M.set({gate:.6+k*.4,xd:.58,inv:k},t);stat('V_G đủ dương → ĐẢO NGƯỢC','lớp electron mỏng sát oxit · bề mặt đổi p → n',NA('b1_5',.5,.62,.97,1));return;}
 {const c=K('b1_6',0,1);const ph=c<.33?0:c<.66?1:2;const q=ph===0?{gate:-.9,acc:1}:ph===1?{gate:.5,xd:.55}:{gate:1,xd:.58,inv:1};S.M.set(q,t);
  stat(ph===0?'tích lũy: lỗ trống chen sát mặt':ph===1?'nghèo: lỗ trống bị đẩy đi':'đảo ngược: thêm lớp electron = KÊNH DẪN',ph===2?'mở cửa cho dòng điện = đưa tụ MOS sang đảo ngược':'ba chế độ của đế p',NA('b1_6',.05,.12,.97,1));}
}});
/* ===== b2: giản đồ vùng ===== */
ACTS.push({id:'b2',from:'b2_1',to:'b2_4',
cam:CK([['b2_1',[.6,.6,16.5],[.6,.3,0],[.6,.6,14.8],[.6,.3,0]],['b2_2',[.6,.6,14.8],[.4,.3,0],[.6,.6,14.8],[.4,.3,0]],['b2_3',[.6,.6,14.8],[.4,.3,0],[.6,.6,14.8],[.4,.3,0]],['b2_4',[.2,.6,14.2],[.2,.3,0],[.2,.6,14.2],[.2,.3,0]]]),
build(g){const S={};S.B=BandBend(g);return S;},
update(S,u,t){const cur=curOf(['b2_1','b2_2','b2_3','b2_4']);
 if(cur==='b2_1'){S.B.set({B:0,efi:K('b2_1',.5,.8)>0},t);stat('mức Fermi nằm ngang xuyên suốt','cân bằng ⇒ không có dòng qua oxit',NA('b2_1',.4,.55,.97,1));return;}
 if(cur==='b2_2'){const k=K('b2_2',0,1);const B=k<.55?lerp(0,-1.1,easeInOut(k/.55)):lerp(-1.1,0,easeInOut((k-.55)/.3));S.B.set({B,W:1.1,efi:true},t);stat(k<.6?'V_G < 0: hai dải cong LÊN → nhiều lỗ trống':'V_G = V_FB: hai dải thẳng tắp',k<.6?'tích lũy':'dải phẳng',NA('b2_2',.1,.2,.97,1));return;}
 if(cur==='b2_3'){const k=easeInOut(K('b2_3',.15,.8));S.B.set({B:.15+k*.9,W:1.5+k*1.2,efi:true},t);stat('V_G > 0 nhỏ: hai dải cong XUỐNG → vùng nghèo','điện áp càng cao, vùng cong càng sâu',NA('b2_3',.25,.4,.97,1));return;}
 {const k=easeInOut(K('b2_4',.05,.7));S.B.set({B:lerp(1,1.9,k),W:lerp(2.8,3.4,k),efi:true,bar2:true,bar1:true},t);stat(k>.75?'E_Fi ở mặt thấp hơn E_F → electron > lỗ trống':'vạch giữa vùng cấm tụt xuống dần',k>.75?'bề mặt thành loại n':'đảo ngược',NA('b2_4',.2,.32,.97,1));}
}});
/* ===== b3: φ_fp, x_d, ngưỡng ===== */
ACTS.push({id:'b3',from:'b3_1',to:'b3_6',
cam:CK([['b3_1',[.6,.2,13.5],[.4,0,0],[.6,.2,13.5],[.4,0,0]],['b3_2',[-.8,4.2,12.8],[0,2.1,0],[-.8,4.2,12.8],[0,2.1,0]],['b3_3',[.2,.2,12.5],[.2,0,0],[.2,.2,12.5],[.2,0,0]],['b3_4',[-.8,4.2,12.8],[0,2.1,0],[-.8,4.2,12.8],[0,2.1,0]],['b3_5',[-.8,4.2,12.8],[0,2.1,0],[-.8,4.2,12.8],[0,2.1,0]],['b3_6',[-1.2,4,11.6],[-.6,2.4,0],[-1.2,4,11.6],[-.6,2.4,0]]]),
build(g){const S={};S.B=BandBend(g);S.M=StackX(g);return S;},
update(S,u,t){const cur=curOf(['b3_1','b3_2','b3_3','b3_4','b3_5','b3_6']);S.B.visible=cur==='b3_1'||cur==='b3_3';S.M.visible=!S.B.visible;
 if(cur==='b3_1'){const k=K('b3_1',.55,.9);S.B.set({B:easeInOut(k)*.9,W:2.4,efi:true,bar1:true,bar2:k>0},t);stat('φ_fp = kT/e · ln(N_a / n_i)  ·  φ_s = độ tụt ở mặt','pha tạp càng nhiều → φ_fp càng lớn',NA('b3_1',.2,.35,.97,1));}
 if(cur==='b3_2'){const ph=easeInOut(K('b3_2',.1,.9));S.M.set({gate:.3+ph*.5,xd:Math.sqrt(ph)*.62,ruler:true},t);stat('x_d = √(2ε_s φ_s / e N_a)','φ_s tăng → hố đào sâu theo hàm căn',NA('b3_2',.3,.45,.97,1));}
 if(cur==='b3_3'){const k=easeInOut(K('b3_3',.1,.75));S.B.set({B:lerp(.3,1.8,k),W:lerp(2.4,3.3,k),efi:true,bar1:true,bar2:true},t);stat(k>.9?'φ_s = 2φ_fp  ·  n_s(mặt) = p(lõi)':'φ_s tăng dần …',k>.9?'E_Fi ở mặt thấp dưới E_F đúng bằng khoảng nó từng ở trên':'tiến tới ngưỡng đảo',NA('b3_3',.1,.2,.97,1));}
 if(cur==='b3_4'){S.M.set({gate:.9,xd:.62,inv:.1,ruler:true,floor:true},t);stat('x_dT = √(4ε_s φ_fp / e N_a)','|Q_SD| = e N_a x_dT · vùng nghèo dày cực đại',NA('b3_4',.25,.4,.97,1));}
 if(cur==='b3_5'){const k=easeOut(K('b3_5',.2,.8));S.M.set({gate:.9+k*.1,xd:.62,inv:k*.9,ruler:true,floor:true},t);stat('qua ngưỡng: hố KHÔNG sâu thêm','điện tích cổng tăng thêm được cân bằng bởi electron lớp đảo',NA('b3_5',.3,.45,.97,1));}
 if(cur==='b3_6'){const k=K('b3_6',.1,.85);const st=Math.floor(k*4);S.M.set({gate:1,xd:.62,inv:[.06,.2,.55,1][clamp2(st,0,3)],floor:true},t);stat('+60 mV ⇒ electron mặt ×10','n_s = n_st · exp(Δφ_s / V_t) → như một công tắc',NA('b3_6',.2,.35,.97,1));}
}});
/* ===== b4: φ_ms, Q_ss, V_FB, V_T ===== */
ACTS.push({id:'b4',from:'b4_1',to:'b4_6',
cam:CK([['b4_1',[0,3.6,11.5],[0,1.6,0],[0,3.6,11.5],[0,1.6,0]],['b4_2',[0,3.2,12.6],[0,2.2,0],[0,3.2,12.6],[0,2.2,0]],['b4_3',[1,4,12],[1,2,0],[1,4,12],[1,2,0]],['b4_4',[.6,3.8,12.5],[.6,2.2,0],[.6,3.8,12.5],[.6,2.2,0]],['b4_5',[.6,3.8,12.5],[.6,2.2,0],[.6,3.8,12.5],[.6,2.2,0]],['b4_6',[0,4.4,12.5],[0,1.6,0],[0,4.4,12.5],[0,1.6,0]]]),
build(g){const S={};S.P=SUB(g);[[-3,2.1,'công thoát kim loại',PC.gate],[3,1.4,'công thoát bán dẫn',0x0ea5e9]].forEach(([x,h,l,c],i)=>{const p=Sol(2.2,h,2.2,c,1,.3,{metalness:.5});p.position.set(x,h/2,0);S.P.add(p);Edg(p,0xffffff,.6);LB(S.P,l,'#ffffff',.55,x,h+1.4,0);const m=marble(PC.el,.24,2);m.position.set(x,h+.34,0);S.P.add(m);S.P['m'+i]=m;});S.P.br=bar(1,0xff4f81,.2);S.P.br.position.set(0,1.4,0);S.P.add(S.P.br);S.P.bl=LB(S.P,'φ_ms','#ff9bb8',.7,.9,1.8,0);
 S.M=StackX(g);S.T1=Stairs(g,[{col:0xe8f6ff,lab:'V_ox',lc:'#e8f6ff'},{col:PC.dep,lab:'φ_s',lc:'#d8b4fe'},{col:PC.gate,lab:'φ_ms',lc:'#fde047'}],-4.8);S.T2=Stairs(g,[{col:0x4ade80,lab:'V_FB',lc:'#86efac'},{col:0xef4444,lab:'Q_ss/C_ox',lc:'#fca5a5'}],2.6);
 S.T3=Stairs(g,[{col:0x22d3ee,lab:'đào vùng nghèo',lc:'#67e8f9'},{col:0x4ade80,lab:'V_FB',lc:'#86efac'},{col:0xe879f9,lab:'2φ_fp (uốn vùng)',lc:'#f0abfc'}],-4);
 S.C1=Sluice(g);S.C2=Sluice(g);S.C1.add(LB(S.C1,'LOẠI GIÀU · V_T > 0','#86efac',.9,0,5.4,0));S.C2.add(LB(S.C2,'LOẠI NGHÈO · V_T < 0','#fca5a5',.9,0,5.4,0));return S;},
update(S,u,t){const cur=curOf(['b4_1','b4_2','b4_3','b4_4','b4_5','b4_6']);S.P.visible=cur==='b4_1';S.M.visible=cur==='b4_2';S.T1.visible=S.T2.visible=cur==='b4_3';S.T3.visible=cur==='b4_4'||cur==='b4_5';S.C1.visible=cur==='b4_6'&&K('b4_6',0,1)<.5;S.C2.visible=cur==='b4_6'&&K('b4_6',0,1)>=.5;
 if(S.P.visible){const k=easeOut(K('b4_1',.3,.7));S.P.m0.position.y=2.1+.34+Math.abs(Math.sin(t*3))*.04;S.P.m1.position.y=1.4+.34+Math.abs(Math.sin(t*3+1))*.04;S.P.br.scale.y=.7*k+.001;S.P.bl.visible=k>.3;plainGlow(S.P.m0);plainGlow(S.P.m1);stat('công thoát cổng ≠ công thoát bán dẫn → φ_ms','khi V_G = 0 trong oxit đã có điện trường, dải đã uốn sẵn',NA('b4_1',.45,.6,.97,1));}
 if(S.M.visible){S.M.set({gate:0,xd:.18,qss:true},t);stat('Q_ss > 0 bám sát mặt phân cách oxit–bán dẫn','kéo electron lên, đẩy lỗ trống đi → uốn vùng từ đầu',NA('b4_2',.3,.45,.97,1));pin(0,V3(-2,GY+.11,1.3),'điện tích dương cố định Q_ss','trong oxit, sát mặt phân cách','amber',NA('b4_2',.15,.3,.97,1),-20,-70);}
 if(S.T1.visible){const k1=easeOut(K('b4_3',.05,.4)),k2=easeInOut(K('b4_3',.5,.85));S.T1.visible=k2<.02||K('b4_3',.5,1)<.6;S.T1.set([1.0*k1,.9*k1*(1-k2),.8*k1],1.2,k1,t);S.T2.visible=k2>.05;S.T2.set([.45*k2,.35*k2],1.2,k2,t);
  stat(k2>.3?'V_FB = φ_ms − Q_ss / C_ox  (vẽ phóng đại)':'V_G = V_ox + φ_s + φ_ms',k2>.3?'Q_ss dương làm V_FB âm hơn · oxit mỏng → nhẹ hơn':'dải phẳng: φ_s = 0',NA('b4_3',.1,.2,.97,1));}
 if(S.T3.visible){const sc=1.95;if(cur==='b4_4'){const a=easeOut(K('b4_4',.15,.4)),b=easeOut(K('b4_4',.4,.6)),c=easeOut(K('b4_4',.6,.82));S.T3.set([.28*a,.7*b,1.1*c],sc,K('b4_4',.3,.95),t);stat('V_TN = |Q_SD(max)| / C_ox + V_FB + 2φ_fp','cầu thang ba bậc: đào vùng nghèo · dải phẳng · uốn vùng',NA('b4_4',.5,.62,.97,1));}
  else{const p=i=>1+.35*Math.sin(clamp2(K('b4_5',.15+i*.22,.35+i*.22),0,1)*Math.PI);S.T3.set([.28*p(0),.7*p(1),1.1*p(2)],sc,.95,t);
   pin(0,V3(-4,.6,1.4),'núm 1: pha tạp N_a, độ dày oxit t_ox','','',NA('b4_5',.12,.2,.38,.45),-30,-70);pin(1,V3(-1.6,1.6,1.4),'núm 2: vật liệu cổng, điện tích oxit','','amber',NA('b4_5',.4,.5,.6,.67),-30,-60);pin(2,V3(.8,2.8,1.4),'núm 3: N_a (tăng chậm, logarit)','','violet',NA('b4_5',.65,.75,.97,1),-30,-60);}}
 if(S.C1.visible||S.C2.visible){const k=K('b4_6',0,1);const g=k<.5?lerp(-1,1,k/.5):lerp(1,-1,(k-.5)/.5);if(S.C1.visible)S.C1.set(g>.2?.6+.4*g:.12,t);else S.C2.set(g<-.5?.12:.75+.25*Math.max(0,g),t);stat(g>0?'V_G dương: loại giàu BẬT':'V_G âm: loại nghèo TẮT','nghèo: có kênh sẵn khi V_G = 0 · giàu: phải kéo cổng lên',NA('b4_6',.1,.2,.97,1));}
}});
/* ===== b5: ví dụ 2.1 ===== */
ACTS.push({id:'b5',from:'b5_1',to:'b5_3',
cam:CK([['b5_1',[.6,.2,13.5],[.4,0,0],[.6,.2,13.5],[.4,0,0]],['b5_2',[0,2.8,10.5],[0,1.6,0],[0,2.8,10.5],[0,1.6,0]],['b5_3',[1,4,12],[1,2,0],[1,4,12],[1,2,0]]]),
build(g){const S={};S.B=BandBend(g);S.R=SUB(g);const a=Sol(1.6,2.9,1.6,PC.dep,.8,.3);a.position.set(-2,1.45,0);S.R.add(a);Edg(a,0xddd6fe,.9);const b=Sol(1.6,.04,1.6,PC.ox,1,.7);b.position.set(2.6,.02,0);S.R.add(b);LB(S.R,'vùng nghèo 0,863 µm','#d8b4fe',.55,-2,3.4,0);LB(S.R,'oxit 12 nm','#e8f6ff',.55,2.6,.7,0);
 S.T=Stairs(g,[{col:0x22d3ee,lab:'đào vùng nghèo 0,048 V',lc:'#67e8f9'},{col:0x4ade80,lab:'V_FB 0,177 V',lc:'#86efac'},{col:0xe879f9,lab:'2φ_fp 0,575 V',lc:'#f0abfc'}],-4);return S;},
update(S,u,t){const cur=curOf(['b5_1','b5_2','b5_3']);S.B.visible=cur==='b5_1';S.R.visible=cur==='b5_2';S.T.visible=cur==='b5_3';
 if(S.B.visible){S.B.set({B:0,efi:true,bar1:true},t);stat('φ_fp = 0,0259 · ln(10¹⁵ / 1,5×10¹⁰) = 0,288 V','Si loại p · N_a = 10¹⁵ cm⁻³ · T = 300 K',NA('b5_1',.5,.65,.97,1));}
 if(S.R.visible){stat('vùng nghèo 0,863 µm  ≈  72 × bề dày oxit 12 nm','φ_ms = 0,182 V · V_FB = 0,177 V',NA('b5_2',.35,.5,.97,1));}
 if(S.T.visible){const a=easeOut(K('b5_3',.1,.35)),b=easeOut(K('b5_3',.35,.55)),c=easeOut(K('b5_3',.55,.8));S.T.set([.048*a,.177*b,.575*c],4.3,K('b5_3',.2,.9),t);stat('V_TN ≈ 0,048 + 0,177 + 0,575 ≈ 0,80 V','bậc uốn vùng cao nhất · bậc đào vùng nghèo chỉ là một bậc thấp',NA('b5_3',.7,.8,.97,1));}
}});
