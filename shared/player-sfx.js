/* Build 297 — Player, combat and interaction sound effects */
(function(){
  "use strict";
  const BASE="../../shared/sfx/";
  const SETTINGS_KEY="chanPhanKanBuild003Settings";
  function getMasterVolume(){try{const x=JSON.parse(localStorage.getItem(SETTINGS_KEY)||"{}");if(x.sound===false)return 0;const v=Number(x.masterVolume);return Number.isFinite(v)?Math.max(0,Math.min(1,v)):1}catch(_){return 1}}
  const oneShots={
    jump:{src:BASE+"student-jump.mp3",volume:.58},
    bow:{src:BASE+"bow-shot.mp3",volume:.62},
    melee:{src:BASE+"melee-swing.mp3",volume:.58},
    defeat:{src:BASE+"defeat.mp3",volume:.68},
    interaction:{src:BASE+"interaction-click.mp3",volume:.48},
    celebration:{src:BASE+"stage-celebration.mp3",volume:.72}
  };
  const walk=new Audio(BASE+"student-walk.mp3");
  walk.loop=true; walk.preload="auto"; walk.volume=.34*getMasterVolume();
  let unlocked=false, walking=false, lastStepState=false;
  function unlock(){
    if(unlocked)return; unlocked=true;
    walk.load();
    Object.values(oneShots).forEach(o=>{const a=new Audio(o.src);a.preload="auto";a.load();});
  }
  ["pointerdown","touchstart","keydown"].forEach(ev=>document.addEventListener(ev,unlock,{once:true,passive:true,capture:true}));
  function play(name){
    unlock(); const o=oneShots[name]; if(!o)return;
    const a=new Audio(o.src); a.volume=o.volume*getMasterVolume(); a.preload="auto";
    a.play().catch(()=>{});
  }
  function setWalking(active,running){
    active=!!active;
    if(active===lastStepState && (!active || walking)){
      if(active) walk.playbackRate=running?1.35:1.0;
      return;
    }
    lastStepState=active;
    if(active){
      unlock(); walking=true; walk.volume=.34*getMasterVolume(); walk.playbackRate=running?1.35:1.0;
      walk.play().catch(()=>{});
    }else{
      walking=false; walk.pause(); walk.currentTime=0;
    }
  }
  document.addEventListener("visibilitychange",()=>{if(document.hidden)setWalking(false,false);});
  window.addEventListener("blur",()=>setWalking(false,false));
  // Shared click sound for E/interact, mission, reading and photo controls.
  let lastInteractionAt=0;
  function playInteraction(){
    const now=performance.now();
    if(now-lastInteractionAt<90)return;
    lastInteractionAt=now;
    play("interaction");
  }
  document.addEventListener("keydown",e=>{
    if((e.key==="e"||e.key==="E"||e.code==="KeyE")&&!e.repeat)playInteraction();
  },true);
  const interactionSelectors=[
    "#mobileAction","#eBtn","#dialogPrimary","#dialogClose",
    "#closeInfo","#closePhoto","#closeBook","#bookPrev","#bookNext",
    "#teacherMissionAccept267","#teacherMissionClose267",
    "#singhaPhotoClose281","#singhaPhotoPrev281","#singhaPhotoNext281",
    "#knowledgePin1Close269","#knowledgePin1Prev269","#knowledgePin1Next269",
    "#knowledgePin2Close278","#knowledgePin2Prev278","#knowledgePin2Next278",
    "#knowledgePin3Close279","#knowledgePin3Prev279","#knowledgePin3Next279",
    "#knowledgePin4Close283","#knowledgePin4Prev283","#knowledgePin4Next283",
    "#knowledgePin5Close282","#knowledgePin5Prev282","#knowledgePin5Next282",
    ".singhaPhotoClose281",".knowledgePin1Close269",
    ".knowledgePin1Primary269",".knowledgePin1Secondary269"
  ].join(",");
  document.addEventListener("click",e=>{
    const el=e.target&&e.target.closest?e.target.closest(interactionSelectors):null;
    if(el)playInteraction();
  },true);
  let lastCelebrationAt=0;
  function playCelebration(){
    const now=performance.now();
    if(now-lastCelebrationAt<1800)return;
    lastCelebrationAt=now;
    const music=window.chanPhanKanStageMusic295?.audio;
    const restore=music?music.volume:null;
    if(music) music.volume=Math.min(music.volume,.06*getMasterVolume());
    const o=oneShots.celebration;
    const a=new Audio(o.src);
    a.volume=o.volume*getMasterVolume();
    a.preload="auto";
    const restoreMusic=()=>{if(music&&restore!==null)music.volume=restore};
    a.addEventListener("ended",restoreMusic,{once:true});
    a.addEventListener("error",restoreMusic,{once:true});
    a.play().catch(restoreMusic);
  }
  window.GameSFX296={play,setWalking,playInteraction,playCelebration,stopAll(){setWalking(false,false);}};
})();
