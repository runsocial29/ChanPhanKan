// Build 305 — Mobile stage continuation: keep/re-enter fullscreen landscape on every stage handoff.
(function(){
  "use strict";
  function isPhone(){
    try{
      const ua=navigator.userAgent||"";
      const uaPhone=/iPhone|iPod|Android.*Mobile|Windows Phone|IEMobile|Opera Mini/i.test(ua);
      const sw=Math.min(screen.width||innerWidth||9999,screen.height||innerHeight||9999);
      const coarse=(window.matchMedia&&window.matchMedia("(pointer:coarse)").matches)||navigator.maxTouchPoints>0;
      return uaPhone||(coarse&&sw<=600);
    }catch(_){ return false; }
  }
  async function ensureTopFullscreenLandscape(){
    if(!isPhone()) return;
    try{
      const d=(window.top&&window.top.document)?window.top.document:document;
      const el=d.documentElement;
      const fs=d.fullscreenElement||d.webkitFullscreenElement;
      if(!fs){
        if(el.requestFullscreen) await el.requestFullscreen({navigationUI:"hide"});
        else if(el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
      }
    }catch(_){ }
    try{
      if(screen.orientation&&screen.orientation.lock) await screen.orientation.lock("landscape");
    }catch(_){ }
  }
  function installShellFrame(url){
    let frame=document.getElementById("cpkStageContinuation305");
    if(!frame){
      frame=document.createElement("iframe");
      frame.id="cpkStageContinuation305";
      frame.title="ด่านถัดไป";
      frame.setAttribute("allow","fullscreen; autoplay");
      Object.assign(frame.style,{
        position:"fixed", inset:"0", width:"100%", height:"100%",
        border:"0", margin:"0", padding:"0", background:"#071a2c",
        zIndex:"2147483647"
      });
      document.body.appendChild(frame);
      frame.addEventListener("load",()=>{
        try{
          const w=frame.contentWindow;
          const path=w.location.pathname||"";
          if(path && !path.includes("/episodes/")){
            window.top.location.href=w.location.href;
          }
        }catch(_){ }
      });
    }
    frame.src=url;
  }
  window.cpkContinueToNextStage305=async function(url){
    try{sessionStorage.setItem("cpk_mobile_continue302","1");}catch(_){ }
    if(!isPhone()){
      location.href=url;
      return;
    }
    await ensureTopFullscreenLandscape();
    try{
      if(window.top!==window.self){
        location.href=url;
        return;
      }
    }catch(_){ }
    installShellFrame(url);
  };
})();
