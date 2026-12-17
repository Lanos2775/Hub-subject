/* ================= LÕI DỰNG PHIM ================= */
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>{t=cl(t);return t*t*(3-2*t)}, easeOut=t=>{t=cl(t);return 1-Math.pow(1-t,3)};
const easeInOut=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const invLerp=(a,b,v)=>cl((v-a)/(b-a)), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const rnd=(i,k=0)=>{const s=Math.sin(i*127.1+k*311.7+13.37)*43758.5453;return s-Math.floor(s)};
const pulse=(t,a,b,c,d)=>ease(invLerp(a,b,t))*(1-ease(invLerp(c,d,t))); // vào a→b, ra c→d

/* ---- Cue: tách lời đọc / phụ đề, ước lượng thời lượng ---- */
const CUES=[]; const CID={};
CUES_SRC.forEach(([id,raw])=>{
  const say=raw.replace(/\{[^|}]*\|([^}]*)\}/g,'$1').replace(/\[\[|\]\]/g,'');
  const sub=raw.replace(/\{([^|}]*)\|[^}]*\}/g,'$1');
  CID[id]=CUES.length; CUES.push({id,say,sub,words:say.split(/\s+/).length});
});
const TIM=(window.B11_TIMINGS&&window.B11_TIMINGS.cues)||[]; const TMAP={}; TIM.forEach(c=>TMAP[c.id]=c);
let TOT=0;
CUES.forEach((c,i)=>{
  const m=TMAP[c.id];
  if(m){c.start=m.start;c.dur=m.dur;} else {c.start=i?CUES[i-1].end+0.28:0.6;c.dur=c.words/4.6+0.45;}
  c.end=c.start+c.dur; c.src='./audio/b11/'+c.id+'.mp3'; TOT=c.end+1.2;
  // chia phụ đề thành các cụm ngắn, thời gian theo độ dài chữ
  const sents=c.sub.match(/[^.?!]+[.?!]?/g).map(s=>s.trim()).filter(Boolean); const chunks=[];
  sents.forEach(s=>{ if(s.length<=96){chunks.push(s);return;} const mid=s.length/2; let best=-1,bd=1e9;
    for(let k=0;k<s.length;k++) if(',:;'.includes(s[k])&&Math.abs(k-mid)<bd){bd=Math.abs(k-mid);best=k;}
    if(best<0){const sp=s.indexOf(' ',mid);best=sp<0?s.length-1:sp;} chunks.push(s.slice(0,best+1).trim(),s.slice(best+1).trim()); });
  let open=false; const html=chunks.map(ch=>{ let pre=open?'[[':''; const n=(ch.match(/\[\[/g)||[]).length,m2=(ch.match(/\]\]/g)||[]).length;
    open=open?(m2<n+1?false:true):n>m2; // trạng thái mở còn dang dở
    let txt=pre+ch; const o=(txt.match(/\[\[/g)||[]).length,cc=(txt.match(/\]\]/g)||[]).length; if(o>cc)txt+=']]'; open=o>cc;
    return txt.replace(/\[\[/g,'<span class="hl">').replace(/\]\]/g,'</span>').replace(/_([A-Za-z0-9]+)/g,'<sub>$1</sub>'); });
  const tot=chunks.reduce((a,s)=>a+s.length,0); let acc=0; c.parts=chunks.map((s,k)=>{const p={f:acc/tot,h:html[k]};acc+=s.length;return p;});
});
const cue=id=>CUES[CID[id]];
let T=0; // thời gian toàn cục hiện tại
const K=(id,a=0,b=1)=>{const c=cue(id);return invLerp(c.start+a*c.dur,c.start+b*c.dur,T)};      // tiến độ trong 1 cue
const KR=(i0,i1,a=0,b=1)=>{const s=cue(i0).start,e=cue(i1).end;return invLerp(s+a*(e-s),s+b*(e-s),T)}; // tiến độ qua nhiều cue
const KS=(id,sec)=>cue(id).start+sec; // mốc tuyệt đối tính từ đầu cue

/* ---- Three.js ---- */
const st=document.getElementById('st'),canvas=document.getElementById('gl');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(2,devicePixelRatio||1)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputEncoding=THREE.sRGBEncoding; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.0;
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x0d1420); scene.fog=new THREE.FogExp2(0x0d1420,0.02);
const camera=new THREE.PerspectiveCamera(40,16/9,.1,120);
function onResize(){const r=st.getBoundingClientRect();renderer.setSize(Math.max(1,r.width),Math.max(1,r.height),false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();}
addEventListener('resize',onResize); onResize();
scene.add(new THREE.HemisphereLight(0xdbeafe,0x0a101a,.75));
const keyL=new THREE.DirectionalLight(0xffffff,1.25); keyL.position.set(5,10,8); keyL.castShadow=true; keyL.shadow.mapSize.set(1024,1024);
Object.assign(keyL.shadow.camera,{left:-12,right:12,top:8,bottom:-8,near:1,far:40}); scene.add(keyL);
const rimL=new THREE.DirectionalLight(0x38bdf8,.9); rimL.position.set(-8,4,-6); scene.add(rimL);
const fillL=new THREE.DirectionalLight(0xfb7185,.4); fillL.position.set(-4,-2,6); scene.add(fillL);
const actL=new THREE.PointLight(0xf59e0b,1.2,18,1.5); actL.position.set(0,2,3); scene.add(actL);
const floorG=new THREE.Group(); floorG.position.y=-2.2; scene.add(floorG);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:0x0b121c,roughness:.75,metalness:.25})); fl.rotation.x=-Math.PI/2; fl.receiveShadow=true; floorG.add(fl);
const g1=new THREE.GridHelper(50,100,0x24384e,0x182838); g1.material.transparent=true; g1.material.opacity=.5; floorG.add(g1);
const g2=new THREE.GridHelper(50,25,0x39587a,0x2a435e); g2.position.y=.004; g2.material.transparent=true; g2.material.opacity=.45; floorG.add(g2);
const world=new THREE.Group(); scene.add(world);

/* ---- Bộ dựng hình ---- */
const COL={e:0x38bdf8,h:0xfb7185,don:0xfbbf24,metal:0xcbd5e1,gold:0xf5b82e,semi:0x0e7490,semiD:0x0b3a5c,fermi:0xf5d547,lid:0xe2e8f0,good:0x4ade80,bad:0xf43f5e,viol:0xa78bfa};
const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);})();
const sphG=new THREE.SphereGeometry(1,20,14);
function marble(color=COL.e,r=.11,glow=2.6){const g=new THREE.Group();
  const m=new THREE.Mesh(sphG,new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.22,roughness:.3,metalness:.05,transparent:true}));m.scale.setScalar(r);g.add(m);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:.3}));s.scale.setScalar(r*glow);g.add(s);
  g.userData={core:m,glow:s,r}; return g;}
function setMarble(g,a){g.userData.core.material.opacity=a;g.userData.glow.material.opacity=.3*a;g.visible=a>.02;}
function box(w,h,d,color,o={}){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial(Object.assign({color,roughness:.35,metalness:.45},o)));m.castShadow=true;m.receiveShadow=true;return m;}
function cyl(rt,rb,h,color,o={},seg=24){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),new THREE.MeshStandardMaterial(Object.assign({color,roughness:.3,metalness:.55},o)));m.castShadow=true;return m;}
function glass(w,h,d,color,op=.25){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshPhysicalMaterial({color,transparent:true,opacity:op,roughness:.1,metalness:.1,clearcoat:.8,depthWrite:false}));return m;}
function lineObj(pts,color,op=1){const g=new THREE.BufferGeometry().setFromPoints(pts);return new THREE.Line(g,new THREE.LineBasicMaterial({color,transparent:true,opacity:op}));}
function label(text,color='#ffffff',size=.5,bg=null){const c=document.createElement('canvas');c.width=512;c.height=160;const x=c.getContext('2d');
  if(bg){x.fillStyle=bg;x.beginPath();x.roundRect(8,24,496,112,28);x.fill();}
  let fs=84;x.font='800 '+fs+'px "Be Vietnam Pro",system-ui,sans-serif';while(x.measureText(text).width>470&&fs>30){fs-=4;x.font='800 '+fs+'px "Be Vietnam Pro",system-ui,sans-serif';}x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=14;x.fillStyle=color;x.fillText(text,256,82);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));s.scale.set(size*3.2,size,1);return s;}

/* ---- Địa hình (năng lượng = độ cao). fn(x)->y ; solid=true có thành đặc phía dưới ---- */
function Land(o){const n=o.n||90,x0=o.x0,x1=o.x1,zw=o.zw||2.2,yb=o.yb==null?-1.2:o.yb;
  const pos=new Float32Array(n*4*3),idx=[];
  for(let i=0;i<n-1;i++){const a=i*4,b=(i+1)*4; // tf,tb,bf,bb
    idx.push(a,b,a+1, a+1,b,b+1,  a+2,b+2,a, a,b+2,b,  a+1,b+1,a+3, a+3,b+1,b+3);}
  idx.push(0,1,2,2,1,3);{const e=(n-1)*4;idx.push(e,e+1,e+2,e+2,e+1,e+3);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setIndex(idx);
  const mat=new THREE.MeshStandardMaterial({color:o.color||COL.semi,roughness:.45,metalness:.3,transparent:true,opacity:o.opacity==null?1:o.opacity,side:THREE.DoubleSide});
  const mesh=new THREE.Mesh(g,mat);mesh.castShadow=true;mesh.receiveShadow=true;
  const lp=new Float32Array(n*3),lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(lp,3));
  const edge=new THREE.Line(lg,new THREE.LineBasicMaterial({color:o.edge||0xffffff,transparent:true,opacity:.95}));
  const grp=new THREE.Group();grp.add(mesh,edge);
  const L={group:grp,mesh,edge,mat,n,x0,x1,zw,yb,fn:null,xs:[],
    update(fn){this.fn=fn;for(let i=0;i<n;i++){const x=lerp(x0,x1,i/(n-1)),y=fn(x);this.xs[i]=x;
      const yy=o.thick!=null?y-o.thick:this.yb;const p=i*12;pos.set([x,y,zw/2, x,y,-zw/2, x,yy,zw/2, x,yy,-zw/2],p);lp.set([x,y,zw/2+.001],i*3);}
      g.attributes.position.needsUpdate=true;g.computeVertexNormals();lg.attributes.position.needsUpdate=true;},
    y(x){return this.fn?this.fn(x):0;}};
  return L;}
function fermiPlane(w,d,y,color=COL.fermi,op=.28){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color,transparent:true,opacity:op,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;g.add(m);
  const e=lineObj([V3(-w/2,0,d/2),V3(w/2,0,d/2)],color,.95);g.add(e);g.position.y=y;g.userData={mat:m.material,line:e.material};return g;}
function setFade(g,a){g.userData.mat.opacity=.28*a;g.userData.line.opacity=.95*a;g.visible=a>.02;}

/* ---- Camera theo act ---- */
const CAMP=V3(),CAMT=V3();
function camKeys(keys,u){ // keys: [[u,[px,py,pz],[tx,ty,tz],fov],...]
  let a=keys[0],b=keys[keys.length-1];
  for(let i=0;i<keys.length-1;i++) if(u>=keys[i][0]&&u<=keys[i+1][0]){a=keys[i];b=keys[i+1];break;}
  const k=a===b?0:easeInOut(invLerp(a[0],b[0],u));
  CAMP.set(lerp(a[1][0],b[1][0],k),lerp(a[1][1],b[1][1],k),lerp(a[1][2],b[1][2],k));
  CAMT.set(lerp(a[2][0],b[2][0],k),lerp(a[2][1],b[2][1],k),lerp(a[2][2],b[2][2],k));
  return lerp(a[3]||40,b[3]||40,k);}

/* ---- Ghim nhãn, số liệu nổi, phụ đề ---- */
const pins=['A','B','C'].map(k=>({g:document.getElementById('pin'+k+'-g'),dot:document.getElementById('pin'+k+'-dot'),line:document.getElementById('pin'+k+'-line'),card:document.getElementById('pin'+k+'-card'),k:document.getElementById('pin'+k+'-k'),v:document.getElementById('pin'+k+'-v')}));
const tmpV=V3();
const fmtMath=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/_([A-Za-z0-9]+)/g,'<sub>$1</sub>');
let pinReqs=[null,null,null];
function pin(slot,wpos,title,sub,theme,alpha,dx=70,dy=-50){if(alpha<=.02||slot<0||slot>2)return;pinReqs[slot]={wpos:wpos.clone(),title,sub,theme,alpha,dx,dy};}
function flushPins(){const sc=1280/Math.max(1,st.clientWidth);const sr=st.getBoundingClientRect();const placed=[];
  let maxY=586;if(subEl&&!subEl.classList.contains('e')&&subEl.textContent.trim()){const ub=subEl.getBoundingClientRect();maxY=Math.min(586,(ub.top-sr.top)*sc-10);}
  if(statReq&&statReq.alpha>.02){const br=statEl.getBoundingClientRect();
    placed.push({l:(br.left-sr.left)*sc-6,t:(br.top-sr.top)*sc-4,r:(br.right-sr.left)*sc+10,b:(br.bottom-sr.top)*sc+8});}
  for(let slot=0;slot<3;slot++){const q=pinReqs[slot],p=pins[slot];if(!q)continue;
    tmpV.copy(q.wpos).project(camera);
    if(tmpV.z>1||tmpV.z<-1||!isFinite(tmpV.x)||!isFinite(tmpV.y))continue;
    const sx=(tmpV.x*.5+.5)*1280,sy=(-tmpV.y*.5+.5)*720;
    if(sx<-10||sx>1290||sy<-10||sy>730)continue;
    p.k.innerHTML=fmtMath(q.title);p.v.innerHTML=fmtMath(q.sub||'');p.v.style.display=q.sub?'block':'none';
    p.card.className='pin-card'+(q.theme?' '+q.theme:'');
    const cw=(p.card.offsetWidth||180)*sc,ch=(p.card.offsetHeight||36)*sc;
    let dx=q.dx,dy=q.dy,left=dx<0;
    if(!left&&sx+dx+cw>1266){left=true;dx=-Math.max(36,Math.abs(dx));}
    if(left&&sx+dx-cw<14){left=false;dx=Math.max(36,Math.abs(dx));}
    let ex=left?cl(sx+dx,14+cw,1266):cl(sx+dx,14,1266-cw);
    let ey=cl(sy+dy,Math.max(14,ch/2+8),maxY-ch/2);
    const boxOf=(x,y)=>({l:left?x-cw:x,t:y-ch/2,r:left?x:x+cw,b:y+ch/2});
    for(let it=0;it<4;it++){const bx=boxOf(ex,ey);
      const hit=placed.find(o=>!(bx.r<=o.l||o.r<=bx.l||bx.b<=o.t||o.b<=bx.t));
      if(!hit)break;
      const dn=hit.b+ch/2+8,up=hit.t-ch/2-8;
      if(dn<=maxY-ch/2)ey=dn; else if(up>=ch/2+8)ey=up; else break;}
    placed.push(boxOf(ex,ey));
    const mx=sx+(ex-sx)*.45;
    p.card.className='pin-card'+(q.theme?' '+q.theme:'')+(left?' l':'');
    p.g.setAttribute('opacity',q.alpha.toFixed(3));p.dot.setAttribute('cx',sx.toFixed(1));p.dot.setAttribute('cy',sy.toFixed(1));
    p.line.setAttribute('points',`${sx.toFixed(1)},${sy.toFixed(1)} ${mx.toFixed(1)},${ey.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`);
    p.card.style.left=(ex/1280*100).toFixed(2)+'%';p.card.style.top=(ey/720*100).toFixed(2)+'%';p.card.style.opacity=q.alpha.toFixed(3);}}
const statEl=document.getElementById('stat-pop'),sNum=document.getElementById('s-num'),sLbl=document.getElementById('s-lbl');
let statReq=null; function stat(num,lbl,alpha){ statReq={num,lbl,alpha}; }
const subEl=document.getElementById('sub'); let lastSub='',subW=[],subN=-1;
function wrapSubWords(el){
  const groups=[];
  function walk(node){
    if(node.nodeType===3){
      const txt=node.nodeValue; if(!txt)return;
      const frag=document.createDocumentFragment();
      txt.split(/(\s+)/).forEach(tok=>{
        if(!tok)return;
        if(/^\s+$/.test(tok)){frag.appendChild(document.createTextNode(tok));}
        else{const sp=document.createElement('span');sp.className='sw';sp.textContent=tok;frag.appendChild(sp);groups.push([sp,tok.length]);}
      });
      node.parentNode.replaceChild(frag,node);
    }else if(node.nodeType===1){
      if(node.tagName==='SUB'){node.classList.add('sw');if(groups.length)groups[groups.length-1].push(node);else groups.push([node,1]);}
      else Array.from(node.childNodes).forEach(walk);
    }
  }
  walk(el);
  const tot=groups.reduce((a,g)=>a+(typeof g[1]==='number'?g[1]:1),0)||1; let acc=0;
  return groups.map(g=>{const len=typeof g[1]==='number'?g[1]:1;const r=acc/tot;acc+=len;return [g.filter(x=>x&&x.nodeType===1),r];});
}
function showSub(t){let html='',idx=-1,f=0,f0=0,f1=1;
  for(let i=0;i<CUES.length;i++)if(t>=CUES[i].start&&t<CUES[i].end){idx=i;break;}
  if(idx>=0){const c=CUES[idx];f=(t-c.start)/c.dur;let pi=0;for(let k=0;k<c.parts.length;k++)if(f>=c.parts[k].f-1e-6)pi=k;
    const p=c.parts[pi];f0=p.f;f1=pi+1<c.parts.length?c.parts[pi+1].f:1;html=p.h;}
  if(html!==lastSub){lastSub=html;subEl.innerHTML=html;subEl.classList.toggle('e',!html);subW=html?wrapSubWords(subEl):[];subN=-1;}
  if(html){const pf=cl((f-f0)/Math.max(0.05,(f1-f0)*0.88));let n=0;subW.forEach(([,r])=>{if(r<=pf+1e-6)n++;});
    if(n!==subN){subN=n;subW.forEach(([els],j)=>els.forEach(e=>e.classList.toggle('v',j<n)));}} }

/* ---- Âm thanh (tùy chọn): audio/b11/<id>.mp3 + nhạc nền ---- */
let pl=0,g=0,lt=0,dr=0,voKey=-1,voSeek=-1;
const vo=new Audio();vo.preload='auto';vo.volume=1; const bgm=new Audio(encodeURI('./audio/nhạc nền.mp3'));bgm.loop=true;bgm.volume=.08;
vo.addEventListener('loadedmetadata',()=>{if(voSeek>=0){try{vo.currentTime=voSeek;}catch(_){}voSeek=-1;}});
function syncVoice(t,seek){ if(!pl){if(!vo.paused)vo.pause();if(!bgm.paused)bgm.pause();return;}
  if(bgm.paused)bgm.play().catch(()=>{}); let idx=-1;for(let i=0;i<CUES.length;i++)if(t>=CUES[i].start&&t<CUES[i].end-.02){idx=i;break;}
  if(idx<0){if(!vo.paused)vo.pause();voKey=-1;return;}
  const off=t-CUES[idx].start; if(voKey!==idx){voKey=idx;voSeek=off>.15?off:-1;vo.src=CUES[idx].src;try{if(voSeek>=0)vo.currentTime=voSeek;}catch(_){}vo.play().catch(()=>{});}
  else{if(seek&&Math.abs(vo.currentTime-off)>.3){try{vo.currentTime=off}catch(_){}}if(vo.paused&&!vo.ended&&off<CUES[idx].dur-.1)vo.play().catch(()=>{});} }

/* ---- Act ---- */
const actsDone=[];
function prepareActs(){ACTS.forEach(a=>{a.group=new THREE.Group();a.group.visible=false;world.add(a.group);a.S=a.build(a.group)||{};a.t0=cue(a.from).start-.35;a.t1=cue(a.to).end+.35;});
  ACTS.forEach((a,i)=>{ if(i<ACTS.length-1) a.t1=ACTS[i+1].t0; });ACTS[0].t0=0; ACTS[ACTS.length-1].t1=TOT; }
const fadeEl=document.getElementById('fade');
function renderAt(t,seek){ t=cl(t,0,TOT); T=t; statReq=null;
  let act=ACTS[0];for(const a of ACTS)if(t>=a.t0)act=a; const u=invLerp(act.t0,act.t1,t);
  ACTS.forEach(a=>a.group.visible=a===act);
  const fov=typeof act.cam==='function'?act.cam(u,t):camKeys(act.cam,u); CAMP.y+=Math.sin(t*.9)*.03; camera.position.copy(CAMP);camera.lookAt(CAMT);
  if(Math.abs(camera.fov-fov)>.01){camera.fov=fov;camera.updateProjectionMatrix();}
  pinReqs=[null,null,null];pins.forEach(p=>{p.g.setAttribute('opacity','0');p.card.style.opacity='0';});
  act.update(act.S,u,t);
  const fin=act===ACTS[0]?0:1-easeOut(invLerp(act.t0,act.t0+.7,t)), fout=act===ACTS[ACTS.length-1]?0:ease(invLerp(act.t1-.3,act.t1,t)); fadeEl.style.opacity=String(Math.max(fin,fout*.9));
  if(statReq&&statReq.alpha>.02){sNum.innerHTML=fmtMath(statReq.num);sLbl.innerHTML=fmtMath(statReq.lbl||'');statEl.style.opacity=statReq.alpha.toFixed(3);} else statEl.style.opacity='0';
  showSub(t); flushPins();
  renderer.render(scene,camera); syncVoice(t,seek); updateProg(t); }
