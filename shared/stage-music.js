/* Build 301: robust stage 1-7 background music start across desktop/tablet/mobile */
(() => {
  'use strict';
  const STAGE_VOLUME = 0.22;
  const SETTINGS_KEY = 'chanPhanKanBuild003Settings';

  function readMasterVolume(){
    try{
      const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
      const v = Number(s.masterVolume);
      if (Number.isFinite(v)) return Math.max(0, Math.min(1, v));
    }catch(_){ }
    return 1;
  }

  let masterVolume = readMasterVolume();
  const audio = document.createElement('audio');
  audio.id = 'stageBackgroundMusic301';
  audio.src = new URL('../../assets/audio/stage-relaxing-guitar-loop.mp3', document.baseURI).href;
  audio.preload = 'auto';
  audio.loop = true;
  audio.autoplay = true;
  audio.playsInline = true;
  audio.muted = false;
  audio.setAttribute('playsinline','');
  audio.setAttribute('webkit-playsinline','');
  audio.style.display = 'none';
  document.body.appendChild(audio);

  function targetVolume(){ return STAGE_VOLUME * readMasterVolume(); }

  async function startStageMusic(){
    masterVolume = readMasterVolume();
    if(masterVolume <= 0){ audio.pause(); return false; }
    audio.muted = false;
    // Set audible volume BEFORE play. This avoids a silent start if animation frames are busy.
    audio.volume = Math.max(0.01, STAGE_VOLUME * masterVolume);
    try{
      const p = audio.play();
      if(p && typeof p.then === 'function') await p;
      return !audio.paused;
    }catch(_){
      return false;
    }
  }

  function userGestureStart(){
    if(readMasterVolume() > 0 && audio.paused) startStageMusic();
  }

  // First attempt immediately (works on browsers/origins that already allow autoplay).
  startStageMusic();

  // Capture phase means game UI handlers cannot swallow the gesture before audio gets it.
  const gestureOpts = {capture:true, passive:true};
  window.addEventListener('pointerdown', userGestureStart, gestureOpts);
  window.addEventListener('touchstart', userGestureStart, gestureOpts);
  window.addEventListener('click', userGestureStart, gestureOpts);
  window.addEventListener('keydown', userGestureStart, {capture:true});

  // Explicitly bind the controls players normally touch first on phones/tablets.
  const bindCommonControls = () => {
    ['mobileLaunchButton','mobileRun','mobileJump','mobileAction','joystickZone','lookZone','gameCanvas']
      .forEach(id => document.getElementById(id)?.addEventListener('pointerdown', userGestureStart, {passive:true}));
  };
  bindCommonControls();

  audio.addEventListener('canplay', () => { if(readMasterVolume() > 0 && audio.paused) startStageMusic(); });
  audio.addEventListener('ended', () => { if(readMasterVolume() > 0) startStageMusic(); });
  window.addEventListener('focus', () => { if(readMasterVolume() > 0 && audio.paused) startStageMusic(); });
  window.addEventListener('pageshow', () => { if(readMasterVolume() > 0) startStageMusic(); });
  document.addEventListener('visibilitychange', () => {
    if(document.hidden) audio.pause();
    else if(readMasterVolume() > 0) startStageMusic();
  });
  window.addEventListener('pagehide', () => audio.pause());

  // Keep stage music synced if the shared master volume is changed programmatically.
  window.chanPhanKanStageMusic295 = window.chanPhanKanStageMusic301 = {
    audio,
    play: startStageMusic,
    pause(){ audio.pause(); },
    setMasterVolume(value){
      masterVolume = Math.max(0, Math.min(1, Number(value) || 0));
      if(masterVolume <= 0) audio.pause();
      else { audio.volume = STAGE_VOLUME * masterVolume; startStageMusic(); }
    },
    setEnabled(value){
      if(value && readMasterVolume() > 0) startStageMusic();
      else audio.pause();
    }
  };
})();
