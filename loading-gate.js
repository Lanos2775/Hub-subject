/* ==========================================================================
   loading-gate.js — cổng nhúng Loading_screen.html vào hub (KHÔNG gộp mã)
   --------------------------------------------------------------------------
   Loading_screen.html là file riêng, chạy trong iframe che toàn màn hình.
   Hai bên nói chuyện bằng postMessage (chạy cả khi mở bằng file://):
     iframe -> hub : {type:"loading-screen", state:"<trạng thái cảnh>"}
                     state === "INNER_PAGE" nghĩa là cổng mở xong -> hub hiện ra
     hub -> iframe : {type:"hub-gate", action:"escape"}  (giả lập phím Esc để khóa lại)
   Hub chỉ phụ thuộc: LoadingGate.active, LoadingGate.lock(). Chỉnh sửa Loading_screen.html
   thoải mái, miễn còn giữ khối "HUB BRIDGE" trong file đó.

   Khi nào chạy lúc mở trang: chưa xem trong phiên này, hoặc có ?intro, hoặc vừa cập nhật;
   không chạy khi mở thẳng một môn bằng #hash hoặc khi bật "giảm chuyển động".
   Trong các trường hợp không chạy, iframe vẫn được dựng ẩn để Esc khóa được ngay.
   ========================================================================== */
(function(){
  "use strict";
  var SRC="Loading_screen.html";      // đường dẫn tới file loading (cùng thư mục với index.html)
  var FIRST_MSG_TIMEOUT=6000;         // quá thời gian này mà iframe chưa báo gì -> bỏ cổng, không kẹt màn hình
  var FADE_MS=220, LOCK_DELAY=200;    // mờ dần khi đóng/mở cổng; chờ mờ xong mới gửi Esc
  var root=document.documentElement;
  var api=window.LoadingGate={active:false,state:"",ok:false,lock:lock,show:show,hide:hide};
  var box=null,frame=null,safety=0;

  /* ---- có chạy cổng ngay từ khung hình đầu không ---- */
  var autoRun=false;
  try{
    var force=location.search.indexOf("intro")>-1;
    var seen=sessionStorage.getItem("hub-intro")==="1";
    var upd=sessionStorage.getItem("hub-updated")==="1";
    var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
    autoRun=!location.hash&&!rm&&force;
    if(autoRun){sessionStorage.setItem("hub-intro","1");sessionStorage.removeItem("hub-updated")}
  }catch(e){}

  /* ---- CSS tự chứa (không phụ thuộc style.css) ---- */
  var css=document.createElement("style");
  css.textContent=
    "html.gate-on::before{content:'';position:fixed;inset:0;z-index:9998;background:#161514}"+   // che hub từ khung hình đầu
    "#hubGate{position:fixed;inset:0;z-index:9999;opacity:0;visibility:hidden;pointer-events:none;"+
      "transition:opacity "+FADE_MS+"ms ease,visibility 0s linear "+FADE_MS+"ms}"+
    "#hubGate.on{opacity:1;visibility:visible;pointer-events:auto;transition:opacity "+FADE_MS+"ms ease}"+
    "#hubGate.now{transition:none}"+
    "#hubGate iframe{display:block;width:100%;height:100%;border:0;background:#161514}";
  document.head.appendChild(css);
  if(autoRun)root.classList.add("gate-on");

  function build(){
    if(box)return;
    var bg="";
    try{bg=getComputedStyle(root).getPropertyValue("--mt-bg").trim()}catch(e){}
    box=document.createElement("div");box.id="hubGate";box.setAttribute("aria-hidden","true");
    frame=document.createElement("iframe");
    frame.title="Màn hình loading";
    frame.setAttribute("tabindex","-1");
    frame.src=SRC+"?embed=1&bg="+encodeURIComponent(bg||"#323437");
    box.appendChild(frame);
    if(autoRun){box.classList.add("now","on");api.active=true;focusFrame();
      requestAnimationFrame(function(){requestAnimationFrame(function(){box.classList.remove("now")})})}
    document.body.appendChild(box);
    frame.addEventListener("load",focusFrame);
    if(autoRun)safety=setTimeout(function(){if(!api.ok){hide(true)}},FIRST_MSG_TIMEOUT);
  }
  function focusFrame(){if(api.active&&frame&&frame.contentWindow){try{frame.contentWindow.focus()}catch(e){}}}

  /* ---- lắng nghe iframe ---- */
  window.addEventListener("message",function(e){
    var d=e.data;
    if(!frame||e.source!==frame.contentWindow||!d||d.type!=="loading-screen")return;
    api.ok=true;api.state=String(d.state||"");clearTimeout(safety);
    if(api.state==="INNER_PAGE")hide();
  });

  function show(){
    if(!box||api.active)return;
    api.active=true;root.classList.remove("gate-on");
    box.classList.add("on");focusFrame();
  }
  function hide(instant){
    if(!box)return;
    api.active=false;
    if(instant){box.classList.add("now");}
    box.classList.remove("on");
    root.classList.remove("gate-on");
    try{frame.blur();window.focus()}catch(e){}
    if(instant)requestAnimationFrame(function(){box.classList.remove("now")});
  }
  /* Esc ở hub: hiện lại cổng rồi bảo màn hình loading khóa lại (chỉ khi nó đã ở trạng thái đã mở) */
  function lock(){
    if(!box||!api.ok||api.active||api.state!=="INNER_PAGE")return;
    show();
    setTimeout(function(){
      try{frame.contentWindow.postMessage({type:"hub-gate",action:"escape"},"*")}catch(e){}
    },LOCK_DELAY);
  }

  if(autoRun){if(document.body)build();else document.addEventListener("DOMContentLoaded",build);}
})();
