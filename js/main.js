(() => {
"use strict";

const SAVE_KEY = "chanPhanKanBuild003";
const SETTINGS_KEY = "chanPhanKanBuild003Settings";

const stages = [
  {id:1,name:"ค่ายเนินวง",era:"รัชกาลที่ 3",path:"episodes/01-noen-wong/index.html"},
  {id:2,name:"ป้อมไพรีพินาศ",era:"รัชกาลที่ 3",path:"episodes/02-phairi-phinat/index.html"},
  {id:3,name:"คุกขี้ไก่",era:"รัชกาลที่ 5",path:"episodes/03-khuk-khi-kai/index.html"},
  {id:4,name:"ตึกแดง",era:"รัชกาลที่ 5",path:"episodes/04-tuek-daeng/index.html"},
  {id:5,name:"ค่ายตากสิน",era:"รัชกาลที่ 5",path:"episodes/05-taksin-camp/index.html"},
  {id:6,name:"โรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี",era:"รัชกาลที่ 6",path:"episodes/06-benjamarachutit/index.html"},
  {id:7,name:"วังสวนบ้านแก้ว",era:"รัชกาลที่ 7",path:"episodes/07-suan-ban-kaew/index.html"}
];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const defaultState = {
  student:{firstName:"",lastName:"",number:"",room:"",gender:"boy"},
  progress:{currentStage:1,unlocked:1,completed:[],scores:{},examAttempts:{},totalScore:0},
  updatedAt:null
};

let state = load();

// Build 188: STRICT SEQUENTIAL PROGRESSION
// ด่านถัดไปจะเปิดเมื่อ "ผ่านด่านก่อนหน้า" ครบแล้วเท่านั้น
state.progress = state.progress || {};
state.progress.completed = Array.isArray(state.progress.completed) ? state.progress.completed : [];

// Build 203 — ตรวจซ่อมความคืบหน้าจากหลักฐานการ "สอบผ่านจริง"
// ป้องกัน localStorage เก่าหรือบัคจาก build ก่อนหน้าทำให้ด่าน 5 เปิดเองทั้งที่ยังไม่ผ่านด่าน 4
(function repairSequentialProgress203(){
  const examKeys={
    1:"chanPhanKanStage1ExamV1",
    2:"chanPhanKanStage2ExamV1",
    3:"chanPhanKanStage3ExamV1",
    4:"chanPhanKanStage4ExamV1",
    5:"chanPhanKanStage5ExamV1"
  };

  const previousCompleted=Array.isArray(state.progress.completed)
    ? [...state.progress.completed]
    : [];
  const previousScores=state.progress.scores||{};
  const verified=[];

  // Build 271:
  // ยอมรับหลักฐานผ่านด่านจาก 3 แหล่ง เพื่อไม่ให้ Build ใหม่ลบ progress เก่า:
  // 1) examState.passed จริง
  // 2) completed ที่บันทึกไว้จากด่าน
  // 3) คะแนนข้อสอบ >=70
  // แต่ยังคงบังคับให้ผ่านตามลำดับ 1→7
  for(let id=1; id<=5; id++){
    let examPassed=false;
    try{
      const exam=JSON.parse(localStorage.getItem(examKeys[id])||"null");
      examPassed=!!exam?.passed;
    }catch{}

    const completedPassed=previousCompleted.includes(id);
    const scorePassed=Number(previousScores[id] ?? previousScores[String(id)] ?? 0)>=70;
    const passed=examPassed||completedPassed||scorePassed;

    if(passed) verified.push(id);
    else break;
  }

  // ด่าน 6–7 เก็บสถานะเดิมไว้ได้เมื่อด่าน 1–5 ผ่านต่อเนื่องแล้ว
  const later=previousCompleted.filter(id=>id>=6);
  state.progress.completed=verified.concat(verified.includes(5)?later:[]);

  const unlocked=Math.min(7,verified.length+1);
  state.progress.unlocked=Math.max(1,unlocked);

  if((state.progress.currentStage||1)>state.progress.unlocked){
    state.progress.currentStage=state.progress.unlocked;
  }

  localStorage.setItem(SAVE_KEY,JSON.stringify(state));
})();

function strictUnlockedStage188(){
  let unlocked=1;
  for(let stageId=1; stageId<=6; stageId++){
    if(state.progress.completed.includes(stageId)) unlocked=stageId+1;
    else break;
  }
  return unlocked;
}
state.progress.unlocked = strictUnlockedStage188();
if((state.progress.currentStage||1) > state.progress.unlocked){
  state.progress.currentStage = state.progress.unlocked;
}

// Build 188: ยกเลิก migration ที่เคยข้ามด่านเพื่อการทดสอบ

function cloneDefault(){ return JSON.parse(JSON.stringify(defaultState)); }

function load(){
  try{
    const value = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if(!value) return cloneDefault();
    return {
      student:{...defaultState.student,...value.student},
      progress:{...defaultState.progress,...value.progress},
      updatedAt:value.updatedAt || null
    };
  }catch(error){
    console.warn(error);
    return cloneDefault();
  }
}

function save(){
  state.updatedAt = new Date().toISOString();
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  refresh();
}

function toast(text){
  const el = $("#toast");
  el.textContent = text;
  el.classList.remove("hidden");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.add("hidden"), 2200);
}

function openModal(id){
  document.getElementById(id)?.classList.remove("hidden");
  if(id === "stageModal") renderStageGrid();
  if(id === "resultsModal") renderResults();
}

function closeModal(modal){ modal?.classList.add("hidden"); }

function formData(){
  return {
    firstName:$("#firstName").value.trim(),
    lastName:$("#lastName").value.trim(),
    number:$("#studentNumber").value.trim(),
    room:$("#studentRoom").value,
    gender:document.querySelector(".character-option.selected")?.dataset.gender || "boy"
  };
}

function validate(show=true){
  const data = formData();
  if(!data.firstName || !data.lastName || !data.number || !data.room){
    if(show) toast("กรุณากรอกชื่อ นามสกุล เลขที่ และห้องเรียนให้ครบ");
    return null;
  }
  if(!/^\d{1,3}$/.test(data.number)){
    if(show) toast("เลขที่ต้องเป็นตัวเลข 1–3 หลัก");
    return null;
  }
  return data;
}

function saveStudent(){
  const data = validate();
  if(!data) return false;
  state.student = data;
  save();
  toast("บันทึกข้อมูลนักเรียนแล้ว");
  return true;
}

function launch(stageId, reset=false){
  const student = validate();
  if(!student) return;

  const stage = stages.find(s => s.id === stageId);
  if(!stage) return;
  const previousPassed = stageId===1 || state.progress.completed.includes(stageId-1);
  if(stageId > state.progress.unlocked || !previousPassed){
    toast(`🔒 ต้องผ่านด่าน ${stageId-1} ให้สมบูรณ์ก่อน`);
    return;
  }
  if(!stage.path){
    toast(`ด่าน ${stageId} “${stage.name}” จะเปิดใน Build ถัดไป`);
    return;
  }

  state.student = student;
  if(reset){
    state.progress = {...defaultState.progress};
  }
  state.progress.currentStage = stageId;
  save();
  fadeOutMenuMusicAndNavigate(stage.path);
}

function renderStageList(){
  const list = $("#stageList");
  list.innerHTML = "";
  stages.forEach(stage => {
    const unlocked = stage.id <= state.progress.unlocked;
    const complete = state.progress.completed.includes(stage.id);
    const button = document.createElement("button");
    button.className = `stage-item ${unlocked ? "playable" : ""}`;
    button.disabled = !unlocked;
    button.innerHTML = `
      <span class="stage-num">${stage.id}</span>
      <span><span class="stage-name">${stage.name}</span><span class="stage-era">${stage.era}</span></span>
      <span class="stage-lock">${!unlocked ? "🔒" : complete ? `${state.progress.scores?.[stage.id]||0}% ✓` : "›"}</span>
    `;
    button.onclick = () => launch(stage.id,false);
    list.appendChild(button);
  });
}

function renderStageGrid(){
  const grid = $("#stageGrid");
  grid.innerHTML = "";
  stages.forEach(stage => {
    const unlocked = stage.id <= state.progress.unlocked;
    const complete = state.progress.completed.includes(stage.id);
    const button = document.createElement("button");
    button.className = `stage-card ${unlocked ? "playable" : ""}`;
    button.disabled = !unlocked;
    button.innerHTML = `
      <div>ด่าน ${stage.id}</div>
      <h3>${stage.name}</h3>
      <small>${stage.era}</small>
      <small>${!unlocked ? "🔒 ต้องสอบผ่านด่านก่อนหน้า" : complete ? `✓ ผ่านแล้ว ${state.progress.scores?.[stage.id]||0}%` : "เล่นได้"}</small>
    `;
    button.onclick = () => launch(stage.id,false);
    grid.appendChild(button);
  });
}

function renderResults(){
  const s = state.student;
  const scoreMap = state.progress.scores || {};

  // Post-test has 20 questions in total:
  // stages 1–5 = 3 each, stage 6 = 2, stage 7 = 3.
  const questionTotals = {1:3,2:3,3:3,4:3,5:3,6:2,7:3};
  let postTestCorrect = 0;
  let postTestAnswered = 0;

  Object.entries(questionTotals).forEach(([id,total])=>{
    const raw = Number(scoreMap[id]);
    if(Number.isFinite(raw)){
      postTestAnswered += total;
      postTestCorrect += Math.round((Math.max(0,Math.min(100,raw))/100)*total);
    }
  });
  postTestCorrect = Math.max(0,Math.min(20,postTestCorrect));

  $("#resultContent").innerHTML = `
    <div class="result-box"><b>นักเรียน:</b> ${s.firstName || "-"} ${s.lastName || ""}</div>
    <div class="result-box"><b>เลขที่:</b> ${s.number || "-"} &nbsp; <b>ห้อง:</b> ${s.room || "-"}</div>
    <div class="result-box"><b>คะแนนแบบทดสอบหลังเรียน:</b> ${postTestCorrect} / 20 คะแนน</div>
    <div class="result-box"><b>ผ่านแล้ว:</b> ${state.progress.completed.length}/7 ด่าน</div>
    <div class="result-box"><b>ด่านล่าสุด:</b> ${state.progress.currentStage}</div>
    <div class="result-box"><b>คะแนนข้อสอบรายด่าน:</b> ${Object.entries(scoreMap).map(([id,s])=>`ด่าน ${id}: ${s}%`).join(" · ")||"ยังไม่มีผลสอบ"}</div>
    <div class="result-box result-game-score"><b>คะแนนสะสมในเกม:</b> ${state.progress.totalScore || 0} คะแนน</div>
  `;
}

function refresh(){
  $("#firstName").value = state.student.firstName || "";
  $("#lastName").value = state.student.lastName || "";
  $("#studentNumber").value = state.student.number || "";
  $("#studentRoom").value = state.student.room || "";

  if(state.student.firstName){
    $("#welcomeText").textContent = `ยินดีต้อนรับ ${state.student.firstName} ${state.student.lastName}`;
    $("#studentMessage").textContent = `✓ เลขที่ ${state.student.number} ${state.student.room}`;
    $("#continueInfo").textContent = `ด่านล่าสุด ${state.progress.currentStage}`;
  }else{
    $("#welcomeText").textContent = "ยินดีต้อนรับนักสำรวจรุ่นเยาว์!";
    $("#studentMessage").textContent = "ข้อมูลจะถูกบันทึกในเครื่องนี้";
    $("#continueInfo").textContent = "เล่นต่อจากความคืบหน้าเดิม";
  }

  renderStageList();
  if(typeof refreshCharacterSelection==="function") refreshCharacterSelection();
}

$("#saveStudentBtn").onclick = saveStudent;
$("#startBtn").onclick = () => launch(1,true);
$("#continueBtn").onclick = () => {
  if(!state.updatedAt){
    toast("ยังไม่มีข้อมูลเดิม กรุณากดเริ่มเกม");
    return;
  }
  launch(state.progress.currentStage || 1,false);
};

$$("[data-open]").forEach(btn => btn.onclick = () => openModal(btn.dataset.open));
$$(".close-modal").forEach(btn => btn.onclick = () => closeModal(btn.closest(".modal")));
$$(".modal").forEach(modal => modal.onclick = e => { if(e.target === modal) closeModal(modal); });
document.addEventListener("keydown", e => { if(e.key === "Escape") $$(".modal:not(.hidden)").forEach(closeModal); });

async function fullscreen(){
  try{
    if(document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{
    toast("ไม่สามารถเปิดเต็มหน้าจอได้");
  }
}
$("#fullscreenBtn").onclick = fullscreen;
$("#settingsFullscreen").onclick = fullscreen;

const settings = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
$("#soundToggle").checked = settings.sound !== false;
$("#motionToggle").checked = !!settings.reduceMotion;
document.body.classList.toggle("reduce-motion", !!settings.reduceMotion);

function saveSettings(){
  const current = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
  const value = {
    ...current,
    sound:$("#soundToggle").checked,
    reduceMotion:$("#motionToggle").checked
  };
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(value));
  document.body.classList.toggle("reduce-motion", value.reduceMotion);
}
$("#soundToggle").onchange = saveSettings;
$("#motionToggle").onchange = saveSettings;

// Build 298: ปุ่มเสียงหลักควบคุมเสียงจริง รวมถึงเพลงหน้าเมนู
const menuMusic = $("#menuMusic");
const MENU_MUSIC_VOLUME = 0.30;
let masterVolume = Number.isFinite(Number(settings.masterVolume)) ? Math.max(0,Math.min(1,Number(settings.masterVolume))) : 1;
if(settings.sound === false) masterVolume = 0;
let masterSoundEnabled = masterVolume > 0;
let menuMusicEnabled = settings.music !== false;
let menuMusicStarted = false;

function updateSoundButton(){
  const btn=$("#soundBtn");
  if(!btn) return;
  const icon = masterVolume<=0 ? "🔇" : masterVolume<0.45 ? "🔈" : masterVolume<0.8 ? "🔉" : "🔊";
  btn.textContent = icon;
  btn.setAttribute("aria-label","ปรับระดับเสียง");
  const slider=$("#masterVolume");
  const value=$("#volumeValue");
  const percent=Math.round(masterVolume*100);
  if(slider){
    slider.value=String(percent);
    slider.style.setProperty("--volume-fill",`${percent}%`);
    slider.setAttribute("aria-valuetext",`${percent}%`);
  }
  if(value) value.textContent=`${percent}%`;
}

function storeMasterVolume(){
  const current = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
  current.masterVolume = masterVolume;
  current.sound = masterVolume > 0;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(current));
}

function applyMasterVolume(){
  masterSoundEnabled = masterVolume > 0;
  $("#soundToggle").checked = masterSoundEnabled;
  if(menuMusic) menuMusic.volume = MENU_MUSIC_VOLUME * masterVolume;
  updateSoundButton();
  if(!masterSoundEnabled) stopMenuMusic();
  else if(menuMusicEnabled) startMenuMusic();
}

$("#soundBtn").onclick = (e) => {
  e.preventDefault();
  e.stopPropagation();
  const pop=$("#volumePopover");
  if(!pop) return;
  const open=pop.classList.toggle("hidden")===false;
  $("#soundBtn").setAttribute("aria-expanded",open?"true":"false");
};

$("#masterVolume").oninput = (e) => {
  masterVolume=Math.max(0,Math.min(1,Number(e.target.value)/100));
  storeMasterVolume();
  applyMasterVolume();
};

document.addEventListener("pointerdown",e=>{
  const holder=e.target.closest?.(".volume-control");
  if(!holder){
    $("#volumePopover")?.classList.add("hidden");
    $("#soundBtn")?.setAttribute("aria-expanded","false");
  }
},{passive:true});

// เพลงประจำหน้าเมนู “จันท์ผ่านกาล” — Build 298

if(menuMusic){
  menuMusic.volume = MENU_MUSIC_VOLUME * masterVolume;
  menuMusic.muted = false;
}

function updateMusicButton(){
  const btn=$("#musicBtn");
  if(!btn) return;
  btn.textContent = menuMusicEnabled ? "♫" : "♪";
  btn.classList.toggle("muted", !menuMusicEnabled);
  btn.setAttribute("aria-pressed", menuMusicEnabled ? "true" : "false");
  btn.setAttribute("aria-label", menuMusicEnabled ? "ปิดเพลง" : "เปิดเพลง");
}

function storeMusicSetting(){
  const current = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
  current.music = menuMusicEnabled;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(current));
}

async function startMenuMusic({restart=false}={}){
  if(!menuMusic || !menuMusicEnabled || !masterSoundEnabled) return false;
  try{
    if(restart) menuMusic.currentTime = 0;
    menuMusic.volume = MENU_MUSIC_VOLUME * masterVolume;
    menuMusic.muted = false;
    await menuMusic.play();
    menuMusicStarted = true;
    return true;
  }catch(_err){
    menuMusicStarted = false;
    return false;
  }
}

function stopMenuMusic(){
  if(!menuMusic) return;
  menuMusic.pause();
  menuMusicStarted = false;
}

// พยายามเล่นทันทีเมื่อเปิดเมนู/กลับจากด่าน
// หากเบราว์เซอร์บล็อก autoplay จะเริ่มเองเมื่อผู้ใช้แตะส่วนใดของหน้าเป็นครั้งแรก
if(menuMusicEnabled && masterSoundEnabled){
  startMenuMusic({restart:true});
}

function firstInteractionStartsMusic(e){
  // อย่าให้ pointerdown ของปุ่มเพลงไปชนกับ click toggle ของปุ่มเดียวกัน
  if(e?.target?.closest?.("#musicBtn")) return;
  if(menuMusicEnabled && masterSoundEnabled && (!menuMusic || menuMusic.paused)) startMenuMusic();
}
document.addEventListener("pointerdown", firstInteractionStartsMusic, {passive:true});
document.addEventListener("touchstart", firstInteractionStartsMusic, {passive:true});
document.addEventListener("keydown", firstInteractionStartsMusic);

// เมื่อย้อนกลับด้วย browser cache/pageshow ให้เพลงกลับมาเล่นอีกครั้ง
window.addEventListener("pageshow", ()=>{
  if(menuMusicEnabled && masterSoundEnabled) startMenuMusic();
});
document.addEventListener("visibilitychange", ()=>{
  if(!document.hidden && menuMusicEnabled && masterSoundEnabled && menuMusic?.paused) startMenuMusic();
});

$("#musicBtn").onclick = async (e) => {
  e.preventDefault();
  e.stopPropagation();
  menuMusicEnabled = !menuMusicEnabled;
  storeMusicSetting();
  updateMusicButton();
  if(menuMusicEnabled){
    const ok = masterSoundEnabled ? await startMenuMusic() : true;
    toast(ok ? "เปิดเพลงแล้ว" : "แตะหน้าจออีกครั้งเพื่อเริ่มเพลง");
  }else{
    stopMenuMusic();
    toast("ปิดเพลงแล้ว");
  }
};
updateMusicButton();
updateSoundButton();

// ให้สวิตช์ในหน้าตั้งค่าควบคุมเสียงจริงด้วย
$("#soundToggle").onchange = async () => {
  const enabled=$("#soundToggle").checked;
  masterVolume=enabled ? (masterVolume>0?masterVolume:1) : 0;
  storeMasterVolume();
  saveSettings();
  applyMasterVolume();
};

function fadeOutMenuMusicAndNavigate(path){
  if(!menuMusic || menuMusic.paused){
    location.href = path;
    return;
  }
  const startVolume = menuMusic.volume;
  const duration = 700;
  const started = performance.now();
  function step(now){
    const progress = Math.min(1, (now-started)/duration);
    menuMusic.volume = startVolume * (1-progress);
    if(progress < 1){
      requestAnimationFrame(step);
    }else{
      menuMusic.pause();
      menuMusic.currentTime = 0;
      menuMusic.volume = MENU_MUSIC_VOLUME * masterVolume;
      menuMusicStarted = false;
      location.href = path;
    }
  }
  requestAnimationFrame(step);
}


function updateEntranceAvatar(gender){
  const holder=document.querySelector(".student-avatar");
  const current=document.getElementById("studentAvatarModel");
  const source=document.querySelector(`.character-option[data-gender="${gender}"] .mini-character`);
  if(!holder || !source) return;
  const clone=source.cloneNode(true);
  clone.id="studentAvatarModel";
  clone.classList.add("student-avatar-clone");
  if(current) current.replaceWith(clone);
  else holder.prepend(clone);
}

document.querySelectorAll(".character-option").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll(".character-option").forEach(item=>item.classList.remove("selected"));
    button.classList.add("selected");
    updateEntranceAvatar(button.dataset.gender || "boy");
  });
});

function refreshCharacterSelection(){
  const gender=state.student.gender || "boy";
  document.querySelectorAll(".character-option").forEach(item=>{
    item.classList.toggle("selected",item.dataset.gender===gender);
  });
  updateEntranceAvatar(gender);
}

const BG_KEY = "chanphankan_entrance_background_v191";
function applyEntranceBackground(dataUrl){
  if(dataUrl){
    document.documentElement.style.setProperty("--entrance-bg", `url("${dataUrl}")`);
    document.body.classList.add("custom-entrance-bg");
  }else{
    document.documentElement.style.removeProperty("--entrance-bg");
    document.body.classList.remove("custom-entrance-bg");
  }
}
function restoreEntranceBackground(){
  try{ applyEntranceBackground(localStorage.getItem(BG_KEY)); }catch{}
}
const bgUploadBtn=document.getElementById("backgroundUploadBtn");
const bgResetBtn=document.getElementById("backgroundResetBtn");
const bgFileInput=document.getElementById("backgroundFileInput");
if(bgUploadBtn && bgFileInput){
  bgUploadBtn.onclick=()=>bgFileInput.click();
  bgFileInput.onchange=()=>{
    const file=bgFileInput.files?.[0];
    if(!file) return;
    const img=new Image();
    const reader=new FileReader();
    reader.onload=()=>{
      img.onload=()=>{
        const maxW=1920,maxH=1080;
        const ratio=Math.min(maxW/img.width,maxH/img.height,1);
        const canvas=document.createElement("canvas");
        canvas.width=Math.max(1,Math.round(img.width*ratio));
        canvas.height=Math.max(1,Math.round(img.height*ratio));
        const ctx=canvas.getContext("2d");
        ctx.drawImage(img,0,0,canvas.width,canvas.height);
        const dataUrl=canvas.toDataURL("image/jpeg",.84);
        try{
          localStorage.setItem(BG_KEY,dataUrl);
          applyEntranceBackground(dataUrl);
          toast("เปลี่ยนฉากหลังหน้าเข้าเกมแล้ว");
        }catch{ toast("รูปมีขนาดใหญ่เกินไป กรุณาเลือกรูปที่เล็กลง"); }
      };
      img.src=reader.result;
    };
    reader.readAsDataURL(file);
  };
}
if(bgResetBtn) bgResetBtn.onclick=()=>{
  try{localStorage.removeItem(BG_KEY)}catch{}
  applyEntranceBackground(null);
  toast("คืนค่าฉากหลังเดิมแล้ว");
};
restoreEntranceBackground();

refreshCharacterSelection();
refresh();
})();