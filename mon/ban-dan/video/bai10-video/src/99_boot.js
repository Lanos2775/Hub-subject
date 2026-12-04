/* ================= KHỞI ĐỘNG + ĐIỀU KHIỂN ================= */
const bp=document.getElementById('bp'),tm=document.getElementById('tm'),pg=document.getElementById('pg'),ui=document.getElementById('ui'),hero=document.getElementById('hero-play');
const ICP='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',ICA='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
let segs=[],hideT=0;
function buildProg(){ACTS.forEach(a=>{const s=document.createElement('div');s.className='seg';s.style.flex=String(Math.max(1,a.t1-a.t0));s.innerHTML='<i></i>';pg.appendChild(s);segs.push(s);});}
function fmt(x){x=Math.max(0,Math.floor(x));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0');}
function updateProg(t){ACTS.forEach((a,i)=>{segs[i].firstChild.style.width=(cl(invLerp(a.t0,a.t1,t))*100).toFixed(1)+'%';});tm.textContent=fmt(t)+' / '+fmt(TOT);}
function updateButtons(){bp.innerHTML=pl?ICA:ICP;hero.classList.toggle('h',!!pl);}
function showUI(){ui.classList.remove('h');clearTimeout(hideT);if(pl)hideT=setTimeout(()=>ui.classList.add('h'),2600);}
function togglePlay(){if(g>=TOT-.02){g=0;voKey=-1;}pl^=1;updateButtons();showUI();if(pl)renderAt(g,true);}
function loop(now){if(lt&&pl){g+=Math.min(.08,(now-lt)/1000);if(g>=TOT){g=TOT;pl=0;updateButtons();showUI();}}lt=now;renderAt(g,false);requestAnimationFrame(loop);}
bp.onclick=togglePlay;hero.onclick=togglePlay;canvas.onclick=togglePlay;
const seekTo=e=>{const r=pg.getBoundingClientRect();g=cl((e.clientX-r.left)/r.width)*TOT;renderAt(g,true);};
pg.onpointerdown=e=>{dr=1;pg.setPointerCapture(e.pointerId);seekTo(e);};pg.onpointermove=e=>{if(dr)seekTo(e);};pg.onpointerup=()=>{dr=0;};
st.addEventListener('pointermove',showUI);
addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();togglePlay();}
  else if(e.key==='ArrowLeft'){g=cl(g-3,0,TOT);renderAt(g,true);showUI();}else if(e.key==='ArrowRight'){g=cl(g+3,0,TOT);renderAt(g,true);showUI();}});
addEventListener('pagehide',()=>{vo.pause();bgm.pause();});
prepareActs();buildProg();
window.__demo={seek(t){g=cl(t,0,TOT);pl=0;updateButtons();renderAt(g,true);},play(){if(!pl)togglePlay();},pause(){if(pl)togglePlay();},total:TOT,
  audioState:()=>({voSrc:vo.currentSrc,voPaused:vo.paused,voVol:vo.volume,voErr:vo.error?vo.error.message:null,bgmSrc:bgm.currentSrc,bgmPaused:bgm.paused,bgmVol:bgm.volume,bgmErr:bgm.error?bgm.error.message:null}),
  acts:ACTS.map(a=>({id:a.id,t0:a.t0,t1:a.t1})),cues:CUES.map(c=>({id:c.id,start:c.start,end:c.end}))};
updateButtons();const q=new URLSearchParams(location.search).get('t');g=q!==null&&!isNaN(+q)?cl(+q,0,TOT):0;renderAt(g,false);requestAnimationFrame(loop);
})();
</script></body></html>
