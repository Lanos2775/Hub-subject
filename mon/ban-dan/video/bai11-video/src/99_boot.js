/* ================= KHỞI ĐỘNG + ĐIỀU KHIỂN ================= */
const bp=document.getElementById('bp'),bfs=document.getElementById('bfs'),tm=document.getElementById('tm'),pg=document.getElementById('pg'),ui=document.getElementById('ui'),hero=document.getElementById('hero-play');
const ICP='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',ICA='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
const ICFS_IN='<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/></svg>';
const ICFS_OUT='<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2.5V6H2.5M10 6h3.5M10 6V2.5M10 13.5V10h3.5M6 10H2.5M6 10v3.5"/></svg>';
const SKEY='hub_vid_t:'+location.pathname;
let segs=[],hideT=0,lastSaveMs=0,parentFs=false;
function saveTime(force){const now=Date.now();if(!force&&now-lastSaveMs<900)return;lastSaveMs=now;try{if(g>0.5&&g<TOT-1.5)localStorage.setItem(SKEY,g.toFixed(2));else localStorage.removeItem(SKEY);}catch(_){}}
function loadTime(){try{const v=localStorage.getItem(SKEY);if(v!==null&&!isNaN(+v))return cl(+v,0,Math.max(0,TOT-1.5));}catch(_){}return 0;}
function isFs(){return parentFs||!!(document.fullscreenElement||document.webkitFullscreenElement);}
function updateFsBtn(){if(!bfs)return;const on=isFs();bfs.innerHTML=on?ICFS_OUT:ICFS_IN;const lbl=on?'Thoát toàn màn hình (F)':'Phóng to toàn màn hình (F)';bfs.setAttribute('aria-label',lbl);bfs.title=lbl;}
function toggleFs(){
  if(window.parent&&window.parent!==window){try{window.parent.postMessage({type:'vp-toggle-fs'},'*');return;}catch(_){}}
  const el=document.documentElement;
  if(document.fullscreenElement||document.webkitFullscreenElement){const ex=document.exitFullscreen||document.webkitExitFullscreen;if(ex)ex.call(document);}
  else{const req=el.requestFullscreen||el.webkitRequestFullscreen;if(req)req.call(el);}
}
function buildProg(){ACTS.forEach(a=>{const s=document.createElement('div');s.className='seg';s.style.flex=String(Math.max(1,a.t1-a.t0));s.innerHTML='<i></i>';pg.appendChild(s);segs.push(s);});}
function fmt(x){x=Math.max(0,Math.floor(x));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0');}
function updateProg(t){ACTS.forEach((a,i)=>{segs[i].firstChild.style.width=(cl(invLerp(a.t0,a.t1,t))*100).toFixed(1)+'%';});tm.textContent=fmt(t)+' / '+fmt(TOT);}
function updateButtons(){bp.innerHTML=pl?ICA:ICP;hero.classList.toggle('h',!!pl);}
function showUI(){ui.classList.remove('h');clearTimeout(hideT);if(pl)hideT=setTimeout(()=>ui.classList.add('h'),2600);}
function togglePlay(){if(g>=TOT-.02){g=0;voKey=-1;}pl^=1;updateButtons();showUI();if(pl)renderAt(g,true);saveTime(true);}
function loop(now){if(lt&&pl){g+=Math.min(.08,(now-lt)/1000);if(g>=TOT){g=TOT;pl=0;updateButtons();showUI();saveTime(true);}else saveTime(false);}lt=now;renderAt(g,false);requestAnimationFrame(loop);}
bp.onclick=togglePlay;hero.onclick=togglePlay;canvas.onclick=togglePlay;if(bfs)bfs.onclick=e=>{e.stopPropagation();toggleFs();};
const seekTo=e=>{const r=pg.getBoundingClientRect();g=cl((e.clientX-r.left)/r.width)*TOT;renderAt(g,true);saveTime(true);};
pg.onpointerdown=e=>{dr=1;pg.setPointerCapture(e.pointerId);seekTo(e);};pg.onpointermove=e=>{if(dr)seekTo(e);};pg.onpointerup=()=>{dr=0;};
st.addEventListener('pointermove',showUI);
document.addEventListener('fullscreenchange',updateFsBtn);
document.addEventListener('webkitfullscreenchange',updateFsBtn);
window.addEventListener('message',e=>{if(e.data&&e.data.type==='vp-fs-state'){parentFs=!!e.data.fs;updateFsBtn();}});
addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();togglePlay();}
  else if(e.key==='f'||e.key==='F'){e.preventDefault();toggleFs();showUI();}
  else if(e.key==='ArrowLeft'){g=cl(g-3,0,TOT);renderAt(g,true);showUI();saveTime(true);}else if(e.key==='ArrowRight'){g=cl(g+3,0,TOT);renderAt(g,true);showUI();saveTime(true);}});
addEventListener('pagehide',()=>{saveTime(true);vo.pause();bgm.pause();});
addEventListener('beforeunload',()=>{saveTime(true);});
prepareActs();buildProg();
window.__demo={seek(t){g=cl(t,0,TOT);pl=0;updateButtons();renderAt(g,true);saveTime(true);},play(){if(!pl)togglePlay();},pause(){if(pl)togglePlay();saveTime(true);},save(){saveTime(true);},total:TOT,
  audioState:()=>({voSrc:vo.currentSrc,voPaused:vo.paused,voVol:vo.volume,voErr:vo.error?vo.error.message:null,bgmSrc:bgm.currentSrc,bgmPaused:bgm.paused,bgmVol:bgm.volume,bgmErr:bgm.error?bgm.error.message:null}),
  acts:ACTS.map(a=>({id:a.id,t0:a.t0,t1:a.t1})),cues:CUES.map(c=>({id:c.id,start:c.start,end:c.end}))};
updateButtons();updateFsBtn();const q=new URLSearchParams(location.search).get('t');g=q!==null&&!isNaN(+q)?cl(+q,0,TOT):loadTime();renderAt(g,false);requestAnimationFrame(loop);
})();
</script></body></html>
