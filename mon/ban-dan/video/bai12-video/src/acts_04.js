/* ===== b11: thời gian bay, xô cổng, điện trở nguồn ===== */
ACTS.push({id:'b11',from:'b11_1',to:'b11_3',
cam:CK([CF('b11_1',[0,3.6,11]),['b11_2',[0,3.8,11.5],[0,1.8,0],[0,3.8,11.5],[0,1.8,0]],['b11_3',[0,3.4,11.5],[0,1.4,0],[0,3.4,11.5],[0,1.4,0]]]),
build(g){const S={};S.F=FET(g);S.B=SUB(g);S.B.bk=Bucket(S.B,3,3.2,3.4,2.6,'cổng = cái xô (C_G)');const pp=cyl(.14,.14,5.4,0x94a3b8,{metalness:.5});pp.rotation.z=Math.PI/2;pp.position.set(-2.4,2.6,0);S.B.add(pp);S.B.dr=M(S.B,6,PC.el,.12,1.8);LB(S.B,'ống vào nhỏ (trở kháng vào)','#e2e8f0',.5,-3.6,3.3,0);
 S.P=SUB(g);const pi=cyl(.85,.85,10,0x93c5fd,{});pi.material.transparent=true;pi.material.opacity=.28;pi.rotation.z=Math.PI/2;pi.position.y=1.4;S.P.add(pi);S.P.col=cyl(1.15,1.15,.7,0xef4444,{emissive:0xef4444,emissiveIntensity:.25});S.P.col.rotation.z=Math.PI/2;S.P.col.position.set(0,1.4,0);S.P.add(S.P.col);S.P.m=M(S.P,26,PC.el,.12,1.8);LB(S.P,'r_s (điện trở nguồn)','#fca5a5',.6,0,3.1,0);return S;},
update(S,u,t){const cur=curOf(['b11_1','b11_2','b11_3']);S.F.visible=cur==='b11_1';S.B.visible=cur==='b11_2';S.P.visible=cur==='b11_3';
 if(S.F.visible){S.F.set({ov:1.5,vds:.9,sp:5},t);stat('τ_t = L / v_sat = 10 ps  →  cỡ 100 GHz','thời gian bay: thường KHÔNG phải nhân tố chính',NA('b11_1',.5,.62,.97,1));}
 if(S.B.visible){const l=.1+.85*((t*.1)%1);S.B.bk.set(l);S.B.dr.forEach((m,i)=>{const s=(i/6+t*.5)%1;m.position.set(-4.9+s*2.4,2.6,(rnd(i,3)-.5)*.1);plainGlow(m);setMarble(m,s<.98?1:0);});stat('nạp / xả điện dung cổng qua trở kháng vào','nhân tố giới hạn thật sự: chậm hơn thời gian bay rất nhiều',NA('b11_2',.4,.55,.97,1));}
 if(S.P.visible){const k=easeInOut(K('b11_3',.25,.7));S.P.col.scale.set(1,1+.05*k,1+.05*k);const n=Math.round(lerp(26,13,k));S.P.m.forEach((m,i)=>{const s=(i/26+t*lerp(.3,.17,k))%1;m.position.set(-4.6+s*9.2,1.4+Math.sin(t*3+i)*.1,(rnd(i,3)-.5)*1.1);plainGlow(m);setMarble(m,i<n?1:0);});stat('g_m hiệu dụng = g_m / (1 + g_m r_s)','điện trở nối tiếp ở nguồn làm cổng điều khiển kém hiệu quả',NA('b11_3',.45,.6,.97,1));}
}});
/* ===== b12: Miller và f_T ===== */
ACTS.push({id:'b12',from:'b12_1',to:'b12_4',
cam:CK([['b12_1',[0,3.8,12.5],[0,1.8,0],[0,3.8,12.5],[0,1.8,0]],['b12_2',[-.5,3.8,13],[-.5,1.8,0],[-.5,3.8,13],[-.5,1.8,0]],['b12_3',[0,3.8,11.5],[0,1.8,0],[0,3.8,11.5],[0,1.8,0]],['b12_4',[0,4.5,11],[0,.8,0],[0,4.5,11],[0,.8,0]]]),
build(g){const S={};S.A=SUB(g);S.A.t1=Bucket(S.A,-4.4,2.8,2.8,2.4,'C_gs');S.A.t2=Bucket(S.A,-.6,1.2,1.3,1.2,'C_gd (nhỏ)');S.A.col=Sol(.8,1,.8,PC.gate,1,.3);S.A.col.geometry.translate(0,.5,0);S.A.col.position.set(4.6,0,0);S.A.add(S.A.col);LB(S.A,'đầu ra dao động ngược ×(g_m R_L)','#fde047',.5,3.4,5.2,0);
 S.L=SUB(g);S.L.G=new THREE.Group();S.L.add(S.L.G);const pv=cyl(.3,.6,1.4,0x64748b,{metalness:.4});pv.position.set(0,.7,0);S.L.add(pv);S.L.G.position.y=1.5;const pl=Sol(7,.22,1.8,0x94a3b8,1,.2,{metalness:.5});pl.position.x=1.5;S.L.G.add(pl);S.L.sm=Bucket(S.L.G,-1.8,1.2,1.2,1.2,'C_gd (nhỏ)');S.L.sm.position.y=.12;S.L.end=marble(PC.gate,.3,2.4);S.L.end.position.set(4.8,.4,0);S.L.G.add(S.L.end);S.L.big=Bucket(S.L,-6,2.8,2.6,2.4,'C_M = C_gd (1 + g_m R_L)');LB(S.L,'đầu ra','#fde047',.55,4.8,3,0);
 S.G=SUB(g);S.G.ta=Bucket(S.G,-3.5,2,2,2,'C_G nhỏ → nạp nhanh');S.G.tb=Bucket(S.G,3.5,3.6,3.4,2.6,'C_G lớn → nạp chậm');
 S.R=SUB(g);S.R.a=Lane(S.R,8,1.5,'L');S.R.b=Lane(S.R,4,-1.5,'L / 2');S.R.a.position.x=-1;S.R.b.position.x=1;return S;},
update(S,u,t){const cur=curOf(['b12_1','b12_2','b12_3','b12_4']);S.A.visible=cur==='b12_1';S.L.visible=cur==='b12_2';S.G.visible=cur==='b12_3';S.R.visible=cur==='b12_4';
 if(S.A.visible){S.A.t1.set(.6);S.A.t2.set(.6+.2*Math.sin(t*2));S.A.col.scale.y=2.6+1.4*Math.sin(t*2+Math.PI);stat('tụ C_gd nối giữa đầu vào và đầu ra','đầu ra dao động ngược chiều và to gấp g_m R_L lần',NA('b12_1',.45,.6,.97,1));}
 if(S.L.visible){const A=.3*Math.sin(t*1.4);S.L.G.rotation.z=-A;const k=easeOut(K('b12_2',.45,.85));S.L.big.scale.setScalar(.001+k);S.L.big.visible=k>.02;S.L.sm.set(.6);S.L.big.set(.6);stat('C_M = C_gd (1 + g_m R_L)  — lớn hơn cả C_gs','xô nhỏ trên đòn bẩy → phải “đổ nước” cho cả độ cao bị khuếch đại',NA('b12_2',.3,.45,.97,1));}
 if(S.G.visible){S.G.ta.set((t*.5)%1*.9+.05);S.G.tb.set((t*.18)%1*.9+.05);stat('f_T = g_m / 2π (C_gs + C_M)','lý tưởng: f_T = μ_n (V_GS − V_T) / 2π L²  ∝  1/L²',NA('b12_3',.4,.55,.97,1));}
 if(S.R.visible){S.R.a.set(.3,t);S.R.b.set(1.2,t);stat('L giảm một nửa ⇒ f_T tăng gấp BỐN','mỗi lần chạy xong thêm một đồng xu: kênh ngắn gom nhanh gấp 4',NA('b12_4',.35,.5,.97,1));}
}});
/* ===== b13: dưới ngưỡng, điều biến độ dài kênh ===== */
ACTS.push({id:'b13',from:'b13_1',to:'b13_4',
cam:CK([CF('b13_1',[0,3.6,11]),['b13_2',[0,3.4,11.5],[0,1.7,0],[0,3.4,11.5],[0,1.7,0]],CF('b13_3',[0,3.6,11]),CF('b13_4',[0,4,11],[0,2.2,0])]),
build(g){const S={};S.F=FET(g);S.Sl=Slider(S.F,-3,3,-.15,'V_GS');S.Sl.position.z=1.6;S.Lb=bar(1,0xfbbf24,.09);S.Lb.rotation.z=-Math.PI/2;S.Lb.position.set(-3,3.6,1.5);S.Lb.scale.y=6;S.F.add(S.Lb);S.L2=bar(1,0x4ade80,.09);S.L2.rotation.z=-Math.PI/2;S.L2.position.set(-3,3.85,1.5);S.F.add(S.L2);S.l1=LB(S.F,'L','#fde047',.6,-3.5,3.6,1.5);S.l2=LB(S.F,'L − ΔL','#86efac',.6,-3.6,3.95,1.5);return S;},
update(S,u,t){const cur=curOf(['b13_1','b13_2','b13_3','b13_4']);const F=S.F;S.Sl.visible=cur==='b13_2';S.Lb.visible=S.L2.visible=S.l1.visible=S.l2.visible=cur==='b13_4';
 if(cur==='b13_1'){F.set({ov:-.2,vds:1,dep:true,leak:.45},t);stat('lý thuyết: V_GS ≤ V_T ⇒ I_D = 0  ·  thực tế: vẫn có dòng','dòng dưới ngưỡng · đảo ngược yếu: φ_fp < φ_s < 2φ_fp',NA('b13_1',.4,.55,.97,1));pin(0,V3(0,2.3,1.4),'electron vẫn lọt qua','dòng dưới ngưỡng','amber',NA('b13_1',.3,.45,.97,1),0,-80);}
 if(cur==='b13_2'){const k=K('b13_2',.05,.8);const i=Math.min(3,Math.floor(k*4));F.set({ov:-.2,vds:1,dep:true,leak:[.12,.3,.65,1][i]},t);S.Sl.set(i/3);stat('mỗi +60 mV ở cổng ⇒ dòng ×10','I_D(sub) ∝ exp(eV_GS/kT) · tắt vẫn rò, hao pin lúc đứng yên',NA('b13_2',.25,.4,.97,1));}
 if(cur==='b13_3'){const k=easeInOut(K('b13_3',.15,.85));F.set({ov:1.5,vds:3,dl:.05+k*.6},t);stat('vùng nghèo máng lấn vào kênh','x_p ∝ √(φ_fp + V_DS): V_DS càng cao, kênh càng ngắn',NA('b13_3',.4,.55,.97,1));pin(0,V3(2.3,1.7,1.4),'vùng nghèo máng','lấn ngang vào kênh','violet',NA('b13_3',.3,.4,.97,1),-20,80);}
 if(cur==='b13_4'){const k=easeInOut(K('b13_4',.1,.6));const dl=.15+k*.55,w=dl*3.2;F.set({ov:1.5,vds:3.4,dl},t);S.L2.scale.y=Math.max(.2,6-w);stat('I_D = I_D(sat) · L / (L − ΔL)','đường bão hòa dốc lên · kênh càng ngắn càng dốc',NA('b13_4',.5,.62,.97,1));}
}});
/* ===== b14: độ linh động, bão hòa vận tốc, đạn đạo ===== */
ACTS.push({id:'b14',from:'b14_1',to:'b14_5',
cam:CK([['b14_1',[0,4.2,9.6],[0,0,0],[0,4.2,9.6],[0,0,0]],['b14_2',[0,4,10.6],[0,1,0],[0,4,10.6],[0,1,0]],['b14_3',[-1.5,7.5,7.5],[-1,0,-.5],[-1.5,7.5,7.5],[-1,0,-.5]],['b14_4',[0,4.5,11],[0,.8,0],[0,4.5,11],[0,.8,0]],['b14_5',[0,5.2,9.5],[0,0,0],[0,5.2,9.5],[0,0,0]]]),
build(g){const S={};S.G=Gravel(g,0);S.G2=Gravel(g,-1.6);S.G3=Gravel(g,1.6);S.G2.scale.z=.7;S.G3.scale.z=.7;S.sp=Sol(.8,1,.8,PC.gate,1,.3);S.sp.geometry.translate(0,.5,0);S.sp.position.set(4.7,0,0);g.add(S.sp);S.ce=Sol(1.4,.08,1.4,0xef4444,.8,.5);S.ce.position.set(4.7,2.4,0);g.add(S.ce);S.lc=LB(g,'trần v_sat','#fca5a5',.55,4.7,2.9,0);S.ar=Arrow(0xfbbf24);S.ar.rotation.y=Math.PI;S.ar.position.set(-.8,1,0);g.add(S.ar);S.lE=LB(g,'điện trường E','#fde047',.55,-2.6,1.65,0);
 S.T=Tiles(g);S.T.ta=LB(S.T,'tuyến tính: chỉ còn CẠNH','#fde047',.55,2.3,.6,-.6);S.R=SUB(g);S.R.a=Lane(S.R,6,1.5,'16 GHz (v_sat, bỏ ký sinh)');S.R.b=Lane(S.R,6,-1.5,'7,6 GHz (Ví dụ 5.1)');return S;},
update(S,u,t){const cur=curOf(['b14_1','b14_2','b14_3','b14_4','b14_5']);S.G.visible=cur==='b14_1'||cur==='b14_2';S.G2.visible=S.G3.visible=cur==='b14_5';S.sp.visible=S.ce.visible=S.lc.visible=S.ar.visible=S.lE.visible=cur==='b14_2';S.T.visible=cur==='b14_3';S.R.visible=cur==='b14_4';
 if(cur==='b14_1'){const k=K('b14_1',0,1);let o;if(k<.4)o={rough:.15,wob:.1,v:.12};else if(k<.7)o={rough:.9,wob:.9,v:.05};else o={rough:.9,wob:.35,v:.09,jit:.2};S.G.set(o,t);stat(k<.4?'mặt phân cách trơn: electron chạy thoáng':k<.7?'E dọc lớn → ép sát mặt gồ ghề → tán xạ':'hạ nhiệt độ → mạng bớt rung → μ tăng','μ_eff = μ₀ (E_eff / E₀)^(−1/3)',NA('b14_1',.1,.18,.97,1));}
 if(cur==='b14_2'){const E=lerp(.2,6,easeInOut(K('b14_2',.12,.85))),v=E/Math.sqrt(1+(E/2.2)*(E/2.2));S.G.set({rough:.15,wob:.05,v:.03+v*.045},t);S.ar.scale.x=.3+E*.5;S.sp.scale.y=.01+v;stat('E tăng nhưng vận tốc chạm TRẦN v_sat','rõ nhất ở kênh ngắn · μ = μ_eff / √(1 + (μ_eff E / v_sat)²)',NA('b14_2',.4,.55,.97,1));}
 if(cur==='b14_3'){const k=easeOut(K('b14_3',.05,.3)),l=easeInOut(K('b14_3',.4,.8));S.T.set(1.3*k,2.6*k,l);S.T.ta.visible=l>.6;S.T.ta.position.set(2.3,.6,-.6);stat(l>.5?'I_D(sat) = W C_ox (V_GS − V_T) v_sat':'luật bình phương: diện tích',l>.5?'g_ms = W C_ox v_sat · f_T = v_sat / 2πL ∝ 1/L':'kênh dài',NA('b14_3',.05,.12,.97,1));}
 if(cur==='b14_4'){S.R.a.set(.42,t);S.R.b.set(.2,t);stat('f_T = v_sat / 2π L ≈ 16 GHz  (L = 1 µm)','cận trên lý tưởng — đừng so như cùng một linh kiện',NA('b14_4',.3,.45,.97,1));}
 if(cur==='b14_5'){S.G2.set({rough:.8,wob:.8,v:.05},t);S.G3.set({rough:0,wob:0,v:.3,col:0xfde047},t);stat('vận chuyển ĐẠN ĐẠO: L < 1 µm, gần như không tán xạ','hạt chạy nhanh hơn cả v_sat · càng thu nhỏ càng quan trọng',NA('b14_5',.35,.5,.97,1));pin(0,V3(0,.3,-1.6),'có tán xạ','','',NA('b14_5',.15,.25,.97,1),-120,-60);pin(1,V3(0,.3,1.6),'đạn đạo','bay thẳng, không va chạm','amber',NA('b14_5',.35,.45,.97,1),110,-60);}
}});
/* ===== b15: tổng kết ===== */
ACTS.push({id:'b15',from:'b15_1',to:'b15_3',
cam:CK([['b15_1',[0,4.2,13],[0,2,0],[0,4.2,13],[0,2,0]],['b15_2',[0,3.2,12.6],[0,2.1,0],[0,3.2,12.6],[0,2.1,0]],['b15_3',[0,4.4,12.5],[0,1.6,0],[2,3.6,11],[0,1.4,0]]]),
build(g){const S={};S.P=Pillars(g,['Vùng nghèo','V_FB · V_T','C – V','I_D','Miller · f_T','Phi lý tưởng']);S.M=StackX(g);S.C=Sluice(g);return S;},
update(S,u,t){const cur=curOf(['b15_1','b15_2','b15_3']);S.P.visible=cur==='b15_1';S.M.visible=cur==='b15_2';S.C.visible=cur==='b15_3';
 if(S.P.visible){S.P.set(clamp2(K('b15_1',.15,.95)*6-.5,0,5));}
 if(S.M.visible){const k=K('b15_2',0,1);const ph=k<.3?0:k<.5?1:k<.7?2:3;const q=[{gate:-.9,acc:1},{gate:.0},{gate:.5,xd:.55},{gate:1,xd:.62,inv:1}][ph];S.M.set(q,t);stat(['tích lũy','dải phẳng','nghèo','đảo ngược · φ_s = 2φ_fp'][ph],'V_T = |Q_SD|/C_ox + V_FB + 2φ_fp · I_D(sat) = K_n (V_GS − V_T)²',NA('b15_2',.1,.2,.97,1));}
 if(S.C.visible){S.C.set(.5+.5*Math.sin(t*.9-1),t);stat('điều khiển kênh dẫn bằng điện trường','mở – đóng con đường của dòng điện',NA('b15_3',.2,.35,.97,1));}
}});
