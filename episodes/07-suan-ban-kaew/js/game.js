// Build 302 — MOBILE ONLY: keep continuous play across cleared stages without reopening the launcher.
window.__cpkContinueMobile302=false;
try{
  if(sessionStorage.getItem("cpk_mobile_continue302")==="1"){
    window.__cpkContinueMobile302=true;
    sessionStorage.removeItem("cpk_mobile_continue302");
  }
}catch(_){}


/* BUILD 189 — STRICT STAGE GATE */
(function strictStageGate188(){
  const STAGE_ID=7;
  try{
    const save=JSON.parse(localStorage.getItem("chanPhanKanBuild003")||"null");
    const completed=Array.isArray(save?.progress?.completed)?save.progress.completed:[];
    if(!completed.includes(STAGE_ID-1)){
      alert(`🔒 ด่าน ${STAGE_ID} ยังไม่ปลดล็อก\nต้องผ่านด่าน ${STAGE_ID-1} ให้สมบูรณ์ก่อน`);
      location.replace("../../index.html?resumeMusic=1");
      throw new Error("STAGE_LOCKED_188");
    }
  }catch(err){
    if(String(err?.message||err)==="STAGE_LOCKED_188") throw err;
  }
})();

(() => {
"use strict";
window.__cpkFruitKills305=0;

if(typeof BABYLON === "undefined"){
  document.body.innerHTML = '<div style="padding:30px;color:white;font-family:sans-serif">ไม่สามารถโหลด Babylon.js ได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วเปิดใหม่</div>';
  return;
}

const SAVE_KEY = "chanPhanKanBuild003";
const EPISODE_KEY = "chanPhanKanEpisode7V1";
const canvas = document.getElementById("gameCanvas");
// Build 284 — schedule UI release before heavy synchronous scene construction.
// This prevents the loading overlay from remaining indefinitely during a Stage 6 -> 7 handoff.
setTimeout(()=>{
  try{
    document.getElementById("loading")?.classList.add("hidden");
    document.getElementById("intro")?.classList.remove("hidden");
  }catch(_){}
},900);
const isTouchDevice=matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints>0;
const memoryGB=navigator.deviceMemory||4;
const coreCount=navigator.hardwareConcurrency||4;
const isLowPowerDevice=isTouchDevice || coreCount<=4 || memoryGB<=3;
const engine = new BABYLON.Engine(canvas,true,{
  preserveDrawingBuffer:false,
  stencil:false,
  antialias:!isLowPowerDevice,
  adaptToDeviceRatio:true
});
if(isLowPowerDevice){
  engine.setHardwareScalingLevel(Math.min(1.8,Math.max(1.25,window.devicePixelRatio||1)));
}
const scene = new BABYLON.Scene(engine);
scene.clearColor = new BABYLON.Color4(.48,.78,.94,1);
scene.collisionsEnabled = false;
scene.fogMode = BABYLON.Scene.FOGMODE_EXP2;
scene.fogDensity = .006;
scene.fogColor = new BABYLON.Color3(.55,.78,.88);

const ui = Object.fromEntries(
  ["loading","intro","hud","enterGame","missionText","missionBar","playerName","playerRoom","score","menuButton",
   "interactionPrompt","dialogModal","dialogText","dialogPrimary","dialogClose","infoModal","closeInfo","openQuiz",
   "quizModal","closeQuiz","completeModal","finalScore","backToMain","exploreMore","finalPraise","reportStudentName","reportStudentRoom","reportStudentNo","reportExamTotal","reportExamPercent","reportStageGrid","reportPassedStages","reportGameScore","reportLevel",
   "photoModal","closePhoto","photoTitle","photoImage","photoDescription",
   "toast","mobileControls","mobileAction","mobileRun","mobileJump",
   "joystickZone","joystickKnob","lookZone",
   "miniMap","photoFoundCount","bookReadCount",
   "bookModal","closeBook","bookProgress","bookHeading","bookBody",
   "bookTip","bookReadStatus","bookPrev","bookNext",
   "examProgress","examQuestion","examAnswers","examFeedback","examNext",
   "examHudStatus"]
   .map(id => [id,document.getElementById(id)])
);

let student = {firstName:"",lastName:"",number:"",room:"",gender:"boy"};
try{
  const save = JSON.parse(localStorage.getItem(SAVE_KEY)||"null");
  if(save?.student) student = {...student,...save.student};
}catch{}
ui.playerName.textContent = [student.firstName,student.lastName].filter(Boolean).join(" ") || "นักสำรวจ";
ui.playerRoom.textContent = student.room || "ม.3";

function mat(name,color,rough=.9){
  const m = new BABYLON.PBRMaterial(name,scene);
  m.albedoColor = BABYLON.Color3.FromHexString(color);
  m.roughness = rough;
  return m;
}
const M = {
  grass:mat("grass","#4c8c43"), road:mat("road","#8d806d"), brick:mat("brick","#554137"),
  dark:mat("dark","#15191b"), black:mat("black","#080a0c"), wood:mat("wood","#704a28"),
  skin:mat("skin","#d59b70"), skinLight:mat("skinLight","#e4ad7e"),
  white:mat("white","#f2f1eb"), shirtShadow:mat("shirtShadow","#d7d7d1"),
  brown:mat("brown","#68421f"), brownDark:mat("brownDark","#3e2817"),
  blue:mat("blue","#1c4c82"), gold:mat("gold","#e4ae29",.45),
  khaki:mat("khaki","#a98a56"), khakiDark:mat("khakiDark","#70583a"),
  red:mat("red","#b94038"), eyeWhite:mat("eyeWhite","#f8f8f8"),
  badge:mat("badge","#d4b43d",.35), leaf:mat("leaf","#326f38"),
  leafLight:mat("leafLight","#4d8d3e"), leafDark:mat("leafDark","#24582b"),
  bark:mat("bark","#5b3a22"), stoneLight:mat("stoneLight","#75695e"),
  stoneDark:mat("stoneDark","#403934"), questBlue:mat("questBlue","#38a9ff",.35), markerYellow:mat("markerYellow","#ffd332",.2), buildingRed:mat("buildingRed","#8f3029"), roofTile:mat("roofTile","#a94b2f"), shutter:mat("shutter","#54261f"), concrete:mat("concrete","#a99f8d"), pot:mat("pot","#7a4227"), lamp:mat("lamp","#252c2c")
};

const light = new BABYLON.HemisphericLight("hemi",new BABYLON.Vector3(.2,1,.2),scene);
light.intensity = 1.05;
const sun = new BABYLON.DirectionalLight("sun",new BABYLON.Vector3(-.4,-1,.35),scene);
sun.position = new BABYLON.Vector3(35,55,-25);
sun.intensity = 1.35;

const shadow = new BABYLON.ShadowGenerator(isLowPowerDevice?512:1024,sun);
shadow.useBlurExponentialShadowMap = !isLowPowerDevice;
shadow.usePoissonSampling = isLowPowerDevice;
shadow.blurKernel = isLowPowerDevice?8:20;

const ground=BABYLON.MeshBuilder.CreateGround("ground",{width:140,height:140},scene);
ground.material=M.grass;ground.receiveShadows=true;

function box(name,size,pos,material){
  const mesh=BABYLON.MeshBuilder.CreateBox(name,{width:size[0],height:size[1],depth:size[2]},scene);
  mesh.position.set(...pos);mesh.material=material;mesh.receiveShadows=true;shadow.addShadowCaster(mesh);return mesh;
}
function cylinder(name,diameter,height,pos,material,rotation=null){
  const mesh=BABYLON.MeshBuilder.CreateCylinder(name,{diameter,height,tessellation:12},scene);
  mesh.position.set(...pos);mesh.material=material;if(rotation)mesh.rotation.set(...rotation);shadow.addShadowCaster(mesh);return mesh;
}
function createTree(x,z,s=1){
  box("treeTrunk"+x+"_"+z,[1.15*s,7*s,1.15*s],[x,3.5*s,z],M.bark);
  [[0,8,0,5.5],[1.6,7.5,.4,4.2],[-1.5,7.4,.2,4.3]].forEach((c,i)=>{
    const m=BABYLON.MeshBuilder.CreateSphere("treeCrown"+x+"_"+z+"_"+i,{diameter:c[3]*s,segments:6},scene);
    m.position.set(x+c[0]*s,c[1]*s,z+c[2]*s);m.scaling.y=.8;m.material=i%2?M.leafDark:M.leaf;shadow.addShadowCaster(m);
  });
}
[[-48,-42,1.5],[47,-41,1.45],[-50,8,1.4],[50,12,1.45],[-42,45,1.3],[39,45,1.35],[-18,-47,1.25],[18,-47,1.25]].forEach(v=>createTree(...v));

const M5={
  yellow:mat("m5yellow","#c9a44a"), yellowTrim:mat("m5yellowTrim","#eee4bd"),
  paleGreen:mat("m5paleGreen","#9ab5a1"), terracotta:mat("m5terracotta","#b25d40"),
  redBrick:mat("m5redBrick","#8c3929"), whiteWall:mat("m5whiteWall","#e7e3d9"),
  asphalt:mat("m5asphalt","#55585b"), plaza:mat("m5plaza","#b8ad97"),
  bronze:mat("m5bronze","#3d3027"), marble:mat("m5marble","#c9c6bd")
};

function createSuanBanKaew(){
  // Build 112 — Wang Suan Ban Kaew, rebuilt from the real site plan and supplied photographs.
  const grey=mat("sbk080Grey","#aeb8b8");
  const greyDark=mat("sbk080GreyDark","#738287");
  const roof=mat("sbk080Roof","#7b8788");
  roof.backFaceCulling=false;
  const brick=mat("sbk080Brick","#a04e37");
  const brickDark=mat("sbk080BrickDark","#743a2d");
  const green=mat("sbk080Green","#315b3d");
  const greenRoof=mat("sbk080GreenRoof","#294d35");
  const red=mat("sbk080Red","#a92732");
  const redRoof=mat("sbk080RedRoof","#861e28");
  const cream=mat("sbk080Cream","#eee5cd");
  const path=mat("sbk080Path","#c8bea9");
  const brickPath=mat("sbk080BrickPath","#a96652");
  const darkWood=mat("sbk080DarkWood","#4c382b");

  // Main visitor axis and garden court — kept wide/open like the real palace grounds.
  box("sbk080MainWalk",[13,.12,114],[0,.06,3],path);
  box("sbk080CrossWalk",[72,.12,5],[0,.08,25],brickPath);
  box("sbk080GardenCourt",[54,.10,31],[0,.05,29],M.grass);

  // Formal clipped hedges.
  for(let x=-22;x<=22;x+=5.5){
    box("sbk080HedgeN"+x,[4.2,.9,1.4],[x,.45,20],M.leaf);
    box("sbk080HedgeS"+x,[4.2,.9,1.4],[x,.45,38],M.leaf);
  }
  for(let z=22;z<=36;z+=4.7){
    box("sbk080HedgeL"+z,[1.4,.9,3.5],[-24,.45,z],M.leaf);
    box("sbk080HedgeR"+z,[1.4,.9,3.5],[24,.45,z],M.leaf);
  }

  for(let z=23;z<=35;z+=3){
    cylinder("sbk080Jet"+z,.24,2.0,[0,1.6,z],M.white);
  }

  // ---------- WANG SUAN BAN KAEW ENTRANCE SIGN ----------
  // Front-facing sign garden. Text is rendered on a double-sided plane to avoid mirrored letters.
  box("sbk081SignBed",[28,.55,5.5],[0,.28,47],M.stoneLight);
  for(let x=-12;x<=12;x+=2.4) box("sbk081SignHedge"+x,[1.9,1.05,1.5],[x,.75,45.5],M.leaf);
  const signPlane=BABYLON.MeshBuilder.CreatePlane("sbk081MainSign",{width:24,height:4.2,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene);
  signPlane.position.set(0,3.45,44.4);
  signPlane.rotation.y=Math.PI;
  const signTex=new BABYLON.DynamicTexture("sbk081SignTex",{width:2048,height:512},scene,true);
  signTex.hasAlpha=true;
  const sctx=signTex.getContext();
  sctx.clearRect(0,0,2048,512);
  sctx.font='bold 190px "Tahoma","Arial",sans-serif';
  sctx.textAlign="center"; sctx.textBaseline="middle";
  sctx.lineWidth=15; sctx.strokeStyle="#ffffff"; sctx.fillStyle="#ffffff";
  sctx.strokeText("วังสวนบ้านแก้ว",1024,265);
  sctx.fillText("วังสวนบ้านแก้ว",1024,265);
  signTex.update();
  const signMat=new BABYLON.StandardMaterial("sbk081SignMat",scene);
  signMat.diffuseTexture=signTex; signMat.opacityTexture=signTex;
  signMat.emissiveColor=new BABYLON.Color3(.35,.35,.35);
  signMat.backFaceCulling=false; signPlane.material=signMat;

  // ---------- GREY PALACE / PHRA TAMNAK THAO ----------
  // Coordinates chosen so the whole facade faces the garden (+Z).
  const palaceZ=-27;

  // central low wing
  box("sbk080PalaceCenter",[31,5.1,10],[3,2.55,palaceZ],grey);
  // raised two-storey left wing
  box("sbk080PalaceLeftLower",[12,3.5,10],[-18,1.75,palaceZ],grey);
  box("sbk080PalaceLeftUpper",[12,4.7,10],[-18,5.75,palaceZ],grey);
  // right entrance/portico wing
  box("sbk080PalaceRight",[14,5.0,10],[26,2.5,palaceZ],grey);

  // balcony floor and rail on raised left wing
  box("sbk080BalconyFloor",[12.5,.35,3.1],[-18,4.0,palaceZ+6.0],greyDark);
  for(let x=-23;x<=-13;x+=1.6){
    box("sbk080Baluster"+x,[.18,1.25,.18],[x,4.85,palaceZ+7.3],greyDark);
  }
  box("sbk080BalconyRail",[11.8,.22,.22],[-18,5.45,palaceZ+7.3],greyDark);

  // distinctive red brick columns from supplied front photo
  [-23,-13,21,31].forEach((x,i)=>{
    box("sbk080BrickColumn"+i,[1.35,5.8,1.35],[x,2.9,palaceZ+6.0],brick);
    box("sbk080ColumnBand"+i,[1.48,.55,1.48],[x,1.35,palaceZ+6.0],cream);
  });

  // windows/doors across facade
  [-7,-1,5,11].forEach((x,i)=>{
    box("sbk080CenterWin"+i,[2.3,2.1,.25],[x,3.0,palaceZ+5.12],greyDark);
  });
  [-21,-15].forEach((x,i)=>{
    box("sbk080UpperWin"+i,[2.6,2.3,.25],[x,6.2,palaceZ+5.12],cream);
  });
  box("sbk080EntranceDoor",[3.4,3.4,.30],[26,1.9,palaceZ+5.15],darkWood);
  box("sbk080Steps",[7,.7,3.4],[26,.35,palaceZ+7.0],cream);

  // explicit solid gable-roof helper: no inverted V / no missing roof.
  function gableRoof080(name,cx,cz,w,d,eaveY,ridgeY,material){
    const xL=cx-w/2, xR=cx+w/2, zF=cz+d/2, zB=cz-d/2;
    const mesh=new BABYLON.Mesh(name,scene);
    const vd=new BABYLON.VertexData();
    vd.positions=[
      xL,eaveY,zF,  xR,eaveY,zF,
      xL,eaveY,zB,  xR,eaveY,zB,
      cx,ridgeY,zF, cx,ridgeY,zB
    ];
    vd.indices=[
      0,4,5, 0,5,2,       // left roof plane
      4,1,3, 4,3,5,       // right roof plane
      0,1,4,               // front gable
      2,5,3                // rear gable
    ];
    vd.normals=[];
    BABYLON.VertexData.ComputeNormals(vd.positions,vd.indices,vd.normals);
    vd.applyToMesh(mesh);
    mesh.material=material;
    mesh.isPickable=false;
    shadow.addShadowCaster(mesh);
    return mesh;
  }

  // Multiple roof levels visible in the real building.
  gableRoof080("sbk080RoofCenter",3,palaceZ,34,12,5.2,7.0,roof);
  gableRoof080("sbk080RoofLeft",-18,palaceZ,14,12,8.3,10.0,roof);
  gableRoof080("sbk080RoofRight",26,palaceZ,16,13,5.4,7.7,roof);

  // chimney seen above the central roof
  box("sbk080Chimney",[1.3,3.0,1.3],[-4,7.3,palaceZ-1],brick);

  // ---------- EARLY HOUSES ----------
  function earlyHouse080(name,x,z,wall,roofMat,label){
    const bodyW=11, bodyH=4.2, bodyD=7.5;
    const eaveY=4.20, ridgeY=6.45;
    const roofW=13.0, roofD=9.2;

    box(name+"Body",[bodyW,bodyH,bodyD],[x,bodyH/2,z],wall);
    box(name+"Veranda",[11.8,.35,2.4],[x,.58,z+4.2],darkWood);

    [-4,-2,0,2,4].forEach((dx,i)=>
      box(name+"Post"+i,[.25,3.7,.25],[x+dx,2.0,z+4.4],darkWood)
    );

    // Build 112: หลังคาจั่วทึบชิ้นเดียว มีสองลาดจริง ไม่ลอย/ไม่กลับหัว
    const xL=x-roofW/2, xR=x+roofW/2;
    const zF=z+roofD/2, zB=z-roofD/2;
    const roofMesh=new BABYLON.Mesh(name+"Roof096",scene);
    const vd=new BABYLON.VertexData();
    vd.positions=[
      xL,eaveY,zF, xR,eaveY,zF,
      xL,eaveY,zB, xR,eaveY,zB,
      x,ridgeY,zF, x,ridgeY,zB
    ];
    vd.indices=[
      0,4,5, 0,5,2,      // left slope
      4,1,3, 4,3,5,      // right slope
      0,1,4,              // front triangle
      2,5,3               // back triangle
    ];
    vd.normals=[];
    BABYLON.VertexData.ComputeNormals(vd.positions,vd.indices,vd.normals);
    vd.applyToMesh(roofMesh);
    roofMesh.material=roofMat;
    if(roofMesh.material) roofMesh.material.backFaceCulling=false;
    roofMesh.isPickable=false;
    shadow.addShadowCaster(roofMesh);

    // Solid triangular gable walls in the same wall color
    function gableWall096(n,gz,flip){
      const mesh=new BABYLON.Mesh(name+n,scene);
      const v=new BABYLON.VertexData();
      v.positions=[
        x-bodyW/2,eaveY,gz,
        x+bodyW/2,eaveY,gz,
        x,ridgeY,gz
      ];
      v.indices=flip?[0,2,1]:[0,1,2];
      v.normals=[];
      BABYLON.VertexData.ComputeNormals(v.positions,v.indices,v.normals);
      v.applyToMesh(mesh);
      mesh.material=wall;
      if(mesh.material) mesh.material.backFaceCulling=false;
      mesh.isPickable=false;
      shadow.addShadowCaster(mesh);
    }
    gableWall096("FrontGable096",z+bodyD/2+.025,false);
    gableWall096("BackGable096",z-bodyD/2-.025,true);

    // fascia board on front roof edge for clearer silhouette
    box(name+"FrontFascia096",[roofW,.16,.18],[x,eaveY+.05,zF],darkWood);

    box(name+"Door",[2.0,2.9,.24],[x,1.65,z+3.83],darkWood);
    box(name+"WinL",[2.0,1.8,.24],[x-3.2,2.2,z+3.83],cream);
    box(name+"WinR",[2.0,1.8,.24],[x+3.2,2.2,z+3.83],cream);
  }
  earlyHouse080("sbk080GreenHouse",-30,9,green,greenRoof,"เรือนเขียว");
  earlyHouse080("sbk080RedHouse",-30,-4,red,redRoof,"เรือนแดง");
  earlyHouse080("sbk080GreyHouse",-30,-17,grey,roof,"เรือนเทา");



  // ---------- BUILD 083 APPROVED VISUAL COMPOSITION ----------
  // Formal central approach (NO fountain): brick walk + symmetric hedges/flower beds.
  const pathMat=new BABYLON.StandardMaterial("sbk083PathMat",scene);
  pathMat.diffuseColor=new BABYLON.Color3(.55,.39,.25);
  box("sbk083CentralWalk",[8,.12,34],[0,.08,7],pathMat);
  box("sbk083CrossWalk",[46,.12,5],[0,.085,-3],pathMat);

  // Low clipped hedges framing the main axis, leaving generous walking room.
  for(const x of [-8.5,8.5]){
    for(let z=-8;z<=21;z+=5.8){
      box("sbk083Hedge_"+x+"_"+z,[3.8,1.05,3.1],[x,.55,z],M.leaf);
    }
  }
  // Flower beds, kept low so the palace and memorial remain readable.
  const flowerMat=new BABYLON.StandardMaterial("sbk083FlowerMat",scene);
  flowerMat.diffuseColor=new BABYLON.Color3(.72,.25,.34);
  for(const x of [-12.5,12.5]){
    for(let z=-6;z<=18;z+=8){
      box("sbk083FlowerBed_"+x+"_"+z,[4.8,.22,2.4],[x,.18,z],M.soil || M.stoneDark);
      for(let dx=-1.6;dx<=1.6;dx+=.8){
        const f=BABYLON.MeshBuilder.CreateSphere("sbk083Flower",{diameter:.28,segments:8},scene);
        f.position.set(x+dx,.48,z); f.material=flowerMat;
      }
    }
  }

  // Landmark sign garden at front-left, like the approved visual reference.
  box("sbk083SignWall",[18.5,4.2,.8],[-20,2.1,30],M.stoneDark);
  for(let x=-27;x<=-13;x+=2){
    box("sbk083SignPlant"+x,[1.5,.7,1.2],[x,.42,28.9],M.leaf);
  }
  const sg=BABYLON.MeshBuilder.CreatePlane("sbk083GardenSign",{width:15.8,height:2.25,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene);
  sg.position.set(-20,1.65,29.55); sg.rotation.y=Math.PI;
  const st=new BABYLON.DynamicTexture("sbk083GardenSignTex",{width:2048,height:384},scene,true);
  st.hasAlpha=true;
  const ctx=st.getContext(); ctx.clearRect(0,0,2048,384);
  ctx.font='bold 190px "Tahoma","Arial",sans-serif'; ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.lineWidth=12; ctx.strokeStyle="#26331f"; ctx.fillStyle="#f4f1e7";
  ctx.strokeText("วังสวนบ้านแก้ว",1024,200); ctx.fillText("วังสวนบ้านแก้ว",1024,200); st.update();
  const sm=new BABYLON.StandardMaterial("sbk083GardenSignMat",scene);
  sm.diffuseTexture=st; sm.opacityTexture=st; sm.emissiveColor=new BABYLON.Color3(.28,.28,.28);
  sm.backFaceCulling=false; sg.material=sm;

  // Additional landscaping behind memorial to reproduce the formal, uncluttered axis.
  for(const x of [-18,-14,14,18]){
    for(const z of [5,13,21]){
      const bush=BABYLON.MeshBuilder.CreateSphere("sbk083Topiary",{diameter:2.0,segments:10},scene);
      bush.position.set(x,1.0,z); bush.scaling.y=1.25; bush.material=M.leaf;
    }
  }
  // ---------- VINTAGE CAR UNDER GREY PALACE — Build 112 ----------
  const carCream=new BABYLON.StandardMaterial("sbk082CarCream",scene);
  carCream.diffuseColor=new BABYLON.Color3(.78,.73,.57);
  const carDark=new BABYLON.StandardMaterial("sbk082CarDark",scene);
  carDark.diffuseColor=new BABYLON.Color3(.055,.06,.06);
  const carGlass=new BABYLON.StandardMaterial("sbk082CarGlass",scene);
  carGlass.diffuseColor=new BABYLON.Color3(.12,.19,.21); carGlass.alpha=.82;

  const carRoot=new BABYLON.TransformNode("sbk082VintageCar",scene);
  carRoot.position.set(18.5,0.15,-9.6);
  carRoot.rotation.y=-Math.PI/2;

  function carBox(n,sz,pos,mat){
    const q=BABYLON.MeshBuilder.CreateBox(n,{width:sz[0],height:sz[1],depth:sz[2]},scene);
    q.position.set(pos[0],pos[1],pos[2]); q.material=mat; q.parent=carRoot; shadow.addShadowCaster(q); return q;
  }
  carBox("sbk082CarLower",[5.4,1.0,2.25],[0,.85,0],carCream);
  const hood=carBox("sbk082CarHood",[1.75,.72,2.12],[1.95,1.45,0],carCream);
  const cabin=carBox("sbk082CarCabin",[2.75,1.55,2.0],[-.35,1.75,0],carCream);
  cabin.scaling.y=.88;
  carBox("sbk082Windshield",[.10,.86,1.65],[1.05,2.02,0],carGlass);
  carBox("sbk082RearGlass",[.10,.72,1.55],[-1.78,1.96,0],carGlass);
  carBox("sbk082FrontBumper",[.18,.18,2.35],[2.78,.72,0],carDark);
  carBox("sbk082RearBumper",[.18,.18,2.35],[-2.78,.72,0],carDark);
  for(const x of [-1.65,1.65]) for(const z of [-1.13,1.13]){
    const wh=BABYLON.MeshBuilder.CreateCylinder("sbk082Wheel"+x+"_"+z,{diameter:.82,height:.32,tessellation:20},scene);
    wh.position.set(x,.62,z); wh.rotation.x=Math.PI/2; wh.material=carDark; wh.parent=carRoot; shadow.addShadowCaster(wh);
  }
  for(const z of [-.72,.72]){
    const lamp=BABYLON.MeshBuilder.CreateSphere("sbk082Lamp"+z,{diameter:.48,segments:14},scene);
    lamp.position.set(2.78,1.35,z); lamp.scaling.x=.42; lamp.material=M.stoneLight; lamp.parent=carRoot;
  }
  // ---------- QUEEN RAMBHAI BARNI MEMORIAL GARDEN — Build 112 ----------
  box("sbk081MemorialBase",[11.5,1.15,8.5],[29,.58,8],M.stoneDark);
  box("sbk081MemorialPlinth",[8.2,.85,5.2],[29,1.55,8],M.stoneLight);
  box("sbk081Seat",[7.2,1.35,3.0],[29,2.30,8.15],M.bronze);

  const qBronze=M.bronze;
  // seated lower garment / legs
  const skirt=BABYLON.MeshBuilder.CreateCylinder("sbk081QueenSkirt",{diameterTop:2.15,diameterBottom:3.25,height:2.9,tessellation:24},scene);
  skirt.position.set(29,3.92,8.12); skirt.material=qBronze; shadow.addShadowCaster(skirt);
  // torso
  const torso=BABYLON.MeshBuilder.CreateCylinder("sbk081QueenTorso",{diameterTop:1.75,diameterBottom:2.15,height:2.65,tessellation:24},scene);
  torso.position.set(29,6.02,8.10); torso.material=qBronze; shadow.addShadowCaster(torso);
  // shoulders
  box("sbk081QueenShoulders",[2.45,.44,1.15],[29,7.35,8.05],qBronze);
  cylinder("sbk081QueenNeck",.58,.46,[29,7.82,8.05],qBronze);
  const head=BABYLON.MeshBuilder.CreateSphere("sbk081QueenHead",{diameter:1.42,segments:20},scene);
  head.position.set(29,8.18,8.08); head.scaling.set(.88,1.05,.90); head.material=qBronze; shadow.addShadowCaster(head);
  // hair mass/bun
  const hair=BABYLON.MeshBuilder.CreateSphere("sbk081QueenHair",{diameter:1.48,segments:18},scene);
  hair.position.set(29,8.35,8.00); hair.scaling.set(.95,.78,.92); hair.material=M.dark; shadow.addShadowCaster(hair);
  const bun=BABYLON.MeshBuilder.CreateSphere("sbk081QueenBun",{diameter:.62,segments:14},scene);
  bun.position.set(29,8.83,7.76); bun.material=M.dark;
  // face overlay so face remains bronze in front of hair
  const face=BABYLON.MeshBuilder.CreateSphere("sbk081QueenFace",{diameter:1.22,segments:18},scene);
  face.position.set(29,8.17,8.29); face.scaling.set(.82,1,.58); face.material=qBronze;
  // graceful forearms resting across lap
  const armL=box("sbk081QueenArmL",[1.75,.34,.42],[28.35,6.65,8.72],qBronze); armL.rotation.z=-.42;
  const armR=box("sbk081QueenArmR",[1.75,.34,.42],[29.65,6.65,8.72],qBronze); armR.rotation.z=.42;
  const handL=BABYLON.MeshBuilder.CreateSphere("sbk081QueenHandL",{diameter:.42,segments:12},scene);
  handL.position.set(28.85,5.95,8.82); handL.material=qBronze;
  const handR=BABYLON.MeshBuilder.CreateSphere("sbk081QueenHandR",{diameter:.42,segments:12},scene);
  handR.position.set(29.15,5.95,8.82); handR.material=qBronze;
  // decorative metal arch behind the seated figure
  for(let x=23;x<=35;x+=1.5) cylinder("sbk081MemorialRail"+x,.10,8.2,[x,6.0,11.2],M.dark);
  const arch=BABYLON.MeshBuilder.CreateTorus("sbk081MemorialArch",{diameter:13,thickness:.12,tessellation:40},scene);
  arch.position.set(29,6.2,11.15); arch.rotation.x=Math.PI/2; arch.scaling.y=1.18; arch.material=M.dark;

  // Trees around boundary and open lawns.
  [[-46,-38,1.3],[46,-38,1.3],[-47,10,1.25],[47,12,1.3],[-42,45,1.2],[42,45,1.2],
   [-12,43,1.1],[15,44,1.15],[39,-7,1.2],[-40,-5,1.15]].forEach(v=>createTree(...v));
}
createSuanBanKaew();

// Build 244 — คงตัวอักษรป้ายบริเวณพุ่มไม้เป็น "ไม่แสดง"
(function enforceHiddenGardenText244(){
  ["sbk081MainSign","sbk083GardenSign","SuanSignTextPlane096"].forEach(n=>{
    const m=scene.getMeshByName(n);
    if(m){ m.setEnabled(false); m.isVisible=false; }
  });
})();


// Build 240 — ลบเฉพาะตัวอักษร "วังสวนบ้านแก้ว" ในฉากที่ผู้ใช้ระบุ
(function removeWangSuanBanKaewSceneText240(){
  const textPlaneNames240 = new Set([
    "sbk081MainSign",
    "sbk083GardenSign",
    "SuanSignTextPlane096"
  ]);

  scene.meshes.forEach(m=>{
    if(textPlaneNames240.has(m.name||"")){
      m.setEnabled(false);
      m.isVisible=false;
    }
  });
})();

// Build 243 — ไม่คืนตัวอักษรป้ายพุ่มไม้ตามคำสั่งผู้ใช้





// Build 255 — ป้ายชื่อวังสวนบ้านแก้ว ตัวใหญ่ สีขาว อ่านง่าย
(function createLargeSuanBanKaewSign255(){
  const tex255=new BABYLON.DynamicTexture(
    "SuanBanKaewLargeTextTex255",
    {width:2048,height:640},
    scene,
    true
  );
  tex255.hasAlpha=true;

  const c255=tex255.getContext();
  c255.clearRect(0,0,2048,640);
  c255.textAlign="center";
  c255.textBaseline="middle";

  // เงาเข้มบาง ๆ ช่วยให้อ่านชัดจากระยะไกล
  c255.font='bold 300px "Tahoma","Arial",sans-serif';
  c255.lineWidth=18;
  c255.strokeStyle="rgba(0,0,0,.78)";
  c255.fillStyle="#ffffff";
  c255.strokeText("วังสวนบ้านแก้ว",1024,320);
  c255.fillText("วังสวนบ้านแก้ว",1024,320);
  tex255.update();

  const mat255=new BABYLON.StandardMaterial("SuanBanKaewLargeTextMat255",scene);
  mat255.diffuseTexture=tex255;
  mat255.opacityTexture=tex255;
  mat255.emissiveColor=new BABYLON.Color3(1,1,1);
  mat255.disableLighting=true;
  mat255.backFaceCulling=false;

  const plane255=BABYLON.MeshBuilder.CreatePlane(
    "SuanBanKaewLargeTextPlane255",
    {width:17.2,height:3.2,sideOrientation:BABYLON.Mesh.DOUBLESIDE},
    scene
  );
  // Build 256: ย้ายข้อความไปอยู่อีกด้านของป้ายตามที่ผู้ใช้ระบุ
  // Build 257 — คงอยู่ฝั่งเดิม แต่แก้ทิศข้อความให้อ่านปกติ
  plane255.position.set(-20,2.3,30.46);
  plane255.rotation.y=Math.PI;
  plane255.material=mat255;
  plane255.isPickable=false;
})();

// Build 237 — ด่าน 7: ใช้ภาพจริงสมเด็จพระนางเจ้ารำไพพรรณี + ฉากหลังสวนใหม่
(function buildRambhaiRealMemorial237(){
  // ปิดเฉพาะโมเดลพระรูป 3D เดิมและโครงเหล็กด้านหลัง
  const hideNames237 = [
    "sbk081QueenSkirt","sbk081QueenTorso","sbk081QueenShoulders",
    "sbk081QueenNeck","sbk081QueenHead","sbk081QueenHair",
    "sbk081QueenBun","sbk081QueenFace","sbk081QueenArmL",
    "sbk081QueenArmR","sbk081QueenHandL","sbk081QueenHandR",
    "sbk081Seat","sbk081MemorialArch"
  ];
  scene.meshes.forEach(m=>{
    const n=m.name||"";
    if(hideNames237.includes(n) || n.startsWith("sbk081MemorialRail")) m.setEnabled(false);
  });

  // ใช้ฐานอนุสาวรีย์เดิม แต่สร้างพระรูปจริงแบบ cutout วางบนฐาน
  const rambhaiMat237=new BABYLON.StandardMaterial("RambhaiRealMat237",scene);
  const rambhaiTex237=new BABYLON.Texture(
    "assets/photos/rambhai-real-statue-cutout.png",
    scene,false,true,BABYLON.Texture.TRILINEAR_SAMPLINGMODE
  );
  rambhaiTex237.hasAlpha=true;
  rambhaiMat237.diffuseTexture=rambhaiTex237;
  rambhaiMat237.opacityTexture=rambhaiTex237;
  rambhaiMat237.useAlphaFromDiffuseTexture=true;
  rambhaiMat237.transparencyMode=BABYLON.Material.MATERIAL_ALPHATESTANDBLEND;
  rambhaiMat237.alphaCutOff=.02;
  rambhaiMat237.backFaceCulling=false;
  rambhaiMat237.disableLighting=true;
  rambhaiMat237.emissiveColor=new BABYLON.Color3(.88,.80,.70);

  const h237=9.1;
  const rambhai237=BABYLON.MeshBuilder.CreatePlane(
    "RambhaiRealStatue237",
    {width:h237*1.172333,height:h237,sideOrientation:BABYLON.Mesh.DOUBLESIDE},
    scene
  );
  rambhai237.material=rambhaiMat237;
  rambhai237.position.set(29,5.25,8.20);
  rambhai237.rotation.y=Math.PI;
  rambhai237.isPickable=false;
  rambhai237.renderingGroupId=1;

  // ป้ายชื่อด้านหน้าฐาน
  const plaqueMat237=new BABYLON.StandardMaterial("RambhaiPlaqueMat237",scene);
  plaqueMat237.diffuseColor=new BABYLON.Color3(.075,.055,.038);
  plaqueMat237.specularColor=BABYLON.Color3.Black();

  const frameMat237=new BABYLON.StandardMaterial("RambhaiPlaqueFrame237",scene);
  frameMat237.diffuseColor=new BABYLON.Color3(.62,.43,.12);
  frameMat237.specularColor=BABYLON.Color3.Black();

  const plaqueFrame237=BABYLON.MeshBuilder.CreateBox(
    "RambhaiPlaqueFrame237",{width:7.15,height:1.05,depth:.20},scene
  );
  plaqueFrame237.position.set(29,.98,3.62);
  plaqueFrame237.material=frameMat237;

  const plaque237=BABYLON.MeshBuilder.CreateBox(
    "RambhaiPlaque237",{width:6.78,height:.78,depth:.23},scene
  );
  plaque237.position.set(29,.98,3.48);
  plaque237.material=plaqueMat237;

  const dt237=new BABYLON.DynamicTexture("RambhaiPlaqueText237",{width:1536,height:320},scene,true);
  dt237.hasAlpha=true;
  const c237=dt237.getContext();
  c237.clearRect(0,0,1536,320);
  c237.fillStyle="#f2cf72";
  c237.textAlign="center";
  c237.textBaseline="middle";
  // Build 239: ขยายตัวอักษรให้ชัดขึ้น โดยคงป้ายและตำแหน่งเดิม
  c237.font="bold 104px Arial, sans-serif";
  c237.fillText("สมเด็จพระนางเจ้ารำไพพรรณี",768,112);
  c237.font="bold 72px Arial, sans-serif";
  c237.fillText("พระบรมราชินีในรัชกาลที่ ๗",768,232);
  dt237.update();

  const textMat237=new BABYLON.StandardMaterial("RambhaiPlaqueTextMat237",scene);
  textMat237.diffuseTexture=dt237;
  textMat237.opacityTexture=dt237;
  textMat237.emissiveColor=new BABYLON.Color3(.30,.20,.06);
  textMat237.backFaceCulling=false;

  const textPlane237=BABYLON.MeshBuilder.CreatePlane(
    "RambhaiPlaqueTextPlane237",{width:6.45,height:.72,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene
  );
  textPlane237.position.set(29,.98,3.34);
  // Build 238: ให้หน้าข้อความหันออกด้านหน้าฐาน อ่านซ้ายไปขวาตามปกติ
  textPlane237.rotation.y=0;
  textPlane237.material=textMat237;

  // ฉากหลังใหม่: สวนเตี้ย ๆ แทนเหล็กโค้งและราวเหล็ก
  const hedgeMat237=new BABYLON.StandardMaterial("RambhaiHedge237",scene);
  hedgeMat237.diffuseColor=new BABYLON.Color3(.12,.30,.10);
  hedgeMat237.specularColor=BABYLON.Color3.Black();

  function hedge237(x,z,w,d,h=.75){
    const m=BABYLON.MeshBuilder.CreateBox("RambhaiHedge237_"+x+"_"+z,{width:w,height:h,depth:d},scene);
    m.position.set(x,h/2,z);
    m.material=hedgeMat237;
    m.receiveShadows=true;
    return m;
  }
  hedge237(24.4,12.0,5.3,1.1,.72);
  hedge237(33.6,12.0,5.3,1.1,.72);
  hedge237(29.0,13.0,3.2,1.0,.62);

  // กระถางดอกไม้สองข้างฐาน
  const potMat237=new BABYLON.StandardMaterial("RambhaiPot237",scene);
  potMat237.diffuseColor=new BABYLON.Color3(.30,.20,.12);

  const flowerMats237=[
    new BABYLON.Color3(.95,.55,.67),
    new BABYLON.Color3(.96,.78,.30),
    new BABYLON.Color3(.92,.92,.88)
  ];

  function flowerPot237(x,z,seed){
    const pot=BABYLON.MeshBuilder.CreateCylinder("RambhaiPot237_"+seed,{diameterTop:1.0,diameterBottom:.72,height:.72,tessellation:12},scene);
    pot.position.set(x,.36,z);
    pot.material=potMat237;
    for(let i=0;i<7;i++){
      const fm=new BABYLON.StandardMaterial("RambhaiFlowerMat237_"+seed+"_"+i,scene);
      fm.diffuseColor=flowerMats237[(i+seed)%flowerMats237.length];
      const f=BABYLON.MeshBuilder.CreateSphere("RambhaiFlower237_"+seed+"_"+i,{diameter:.30,segments:8},scene);
      f.position.set(x+(i%3-1)*.26,.86+((i%2)*.12),z+(Math.floor(i/3)-1)*.20);
      f.material=fm;
    }
  }
  flowerPot237(23.8,5.0,1);
  flowerPot237(34.2,5.0,2);

  // โคมสวนเตี้ย 2 ด้าน เพิ่มความสง่างามโดยไม่บังพระรูป
  function lamp237(x,z){
    const post=BABYLON.MeshBuilder.CreateCylinder("RambhaiLampPost237_"+x,{diameter:.18,height:2.4,tessellation:10},scene);
    post.position.set(x,1.2,z);
    post.material=M.dark;
    const glowMat=new BABYLON.StandardMaterial("RambhaiLampGlow237_"+x,scene);
    glowMat.diffuseColor=new BABYLON.Color3(.95,.72,.32);
    glowMat.emissiveColor=new BABYLON.Color3(.38,.24,.08);
    const lamp=BABYLON.MeshBuilder.CreateBox("RambhaiLamp237_"+x,{width:.70,height:.70,depth:.70},scene);
    lamp.position.set(x,2.45,z);
    lamp.material=glowMat;
  }
  lamp237(22.3,6.7);
  lamp237(35.7,6.7);
})();


// Build 036: ด่านตึกแดงไม่มีปืนใหญ่

function makePart(name,size,pos,material,parent){
  const part=box(name,size,pos,material);
  part.parent=parent;
  return part;
}



// Build 112: สมเด็จพระนางเจ้ารำไพพรรณี — seated professional voxel statue
function createRambhaiBarniStatue096(){
  // Build 112: ปิดการสร้างรูปปั้นในตำแหน่งเดิม
  return;

  // hide older statue meshes by conservative name matching
  scene.meshes.forEach(m=>{
    const n=(m.name||"").toLowerCase();
    if((n.includes("statue")||n.includes("rambhai")) && !n.includes("096")) m.setEnabled(false);
  });

  const R=new BABYLON.TransformNode("RambhaiBarniStatue096",scene);
  R.position.set(8.2,0,5.0);
  R.rotation.y=Math.PI;

  const bronze=new BABYLON.StandardMaterial("RBbronze096",scene);
  bronze.diffuseColor=new BABYLON.Color3(.12,.105,.095);
  bronze.specularColor=new BABYLON.Color3(.20,.18,.15);
  const bronze2=new BABYLON.StandardMaterial("RBbronze2096",scene);
  bronze2.diffuseColor=new BABYLON.Color3(.17,.145,.125);
  const dark=new BABYLON.StandardMaterial("RBdark096",scene);
  dark.diffuseColor=new BABYLON.Color3(.055,.050,.048);
  const gold=new BABYLON.StandardMaterial("RBgold096",scene);
  gold.diffuseColor=new BABYLON.Color3(.62,.45,.12);

  function box(n,sz,p,mat,par=R){
    const m=BABYLON.MeshBuilder.CreateBox(n,{width:sz[0],height:sz[1],depth:sz[2]},scene);
    m.parent=par;m.position.set(p[0],p[1],p[2]);m.material=mat;shadow.addShadowCaster(m);return m;
  }

  // stepped monument base
  box("RBBase1096",[6.8,.55,5.4],[0,.28,0],dark);
  box("RBBase2096",[6.15,.42,4.75],[0,.75,0],bronze);
  box("RBBase3096",[5.45,.30,4.15],[0,1.10,0],bronze2);

  // upholstered seat/sofa visible in the reference
  box("RBSeat096",[4.65,.72,2.65],[0,1.62,.18],bronze);
  box("RBSeatBack096",[4.55,1.55,.58],[0,2.35,1.03],bronze);
  box("RBArmChairL096",[.72,1.10,2.45],[-2.00,2.05,.10],bronze);
  box("RBArmChairR096",[.72,1.10,2.45],[2.00,2.05,.10],bronze);

  // seated body: elegant blouse/jacket
  box("RBTorso096",[1.72,1.92,.92],[0,3.55,.10],bronze2);
  box("RBWaist096",[1.55,.42,.86],[0,2.67,.10],bronze);
  // lap / long skirt, crossed-leg silhouette
  box("RBSkirtUpper096",[2.05,.85,1.15],[0,2.23,-.08],bronze2);
  const thigh=box("RBThigh096",[1.05,1.85,.92],[.26,1.90,-.52],bronze2);
  thigh.rotation.z=-.47;
  const shin=box("RBShin096",[.70,1.65,.72],[-.18,1.38,-.78],bronze);
  shin.rotation.z=.28;
  box("RBShoe096",[.78,.35,1.08],[-.38,.82,-1.03],dark);

  // arms resting and hands clasped
  const uaL=box("RBUpperArmL096",[.42,1.30,.46],[-1.02,3.42,-.03],bronze2); uaL.rotation.z=-.20;
  const uaR=box("RBUpperArmR096",[.42,1.30,.46],[1.02,3.42,-.03],bronze2); uaR.rotation.z=.20;
  const faL=box("RBForeArmL096",[.40,1.18,.43],[-.62,2.88,-.47],bronze2); faL.rotation.z=-.75;
  const faR=box("RBForeArmR096",[.40,1.18,.43],[.62,2.88,-.47],bronze2); faR.rotation.z=.75;
  box("RBHands096",[.68,.34,.44],[0,2.60,-.64],bronze2);

  // neck + voxel head
  box("RBNeck096",[.52,.38,.48],[0,4.66,.08],bronze2);
  box("RBHead096",[1.18,1.28,1.05],[0,5.36,.02],bronze2);
  // hair swept back, recognizable mature formal hairstyle
  box("RBHairTop096",[1.26,.30,1.10],[0,6.02,.04],dark);
  box("RBHairBack096",[1.18,.92,.30],[0,5.58,.58],dark);
  box("RBHairL096",[.25,.76,1.00],[-.59,5.57,.05],dark);
  box("RBHairR096",[.25,.76,1.00],[.59,5.57,.05],dark);
  box("RBHairSweep096",[.78,.22,1.08],[-.14,5.88,-.02],dark);

  // face details
  box("RBEyeL096",[.13,.10,.07],[-.23,5.45,-.54],dark);
  box("RBEyeR096",[.13,.10,.07],[.23,5.45,-.54],dark);
  box("RBNose096",[.12,.20,.10],[0,5.25,-.57],bronze);
  box("RBMouth096",[.30,.08,.07],[0,5.05,-.55],dark);

  // jacket collar and buttons
  const collarL=box("RBCollarL096",[.52,.14,.10],[-.28,4.20,-.48],bronze); collarL.rotation.z=-.45;
  const collarR=box("RBCollarR096",[.52,.14,.10],[.28,4.20,-.48],bronze); collarR.rotation.z=.45;
  for(let i=0;i<3;i++) box("RBButton096_"+i,[.10,.10,.08],[0,3.92-i*.34,-.48],dark);

  // plaque
  box("RBPlaqueFrame096",[4.25,.78,.16],[0,.88,-2.18],gold);
  box("RBPlaque096",[3.95,.56,.18],[0,.88,-2.28],dark);

  const dt=new BABYLON.DynamicTexture("RBPlaqueText096",{width:1024,height:220},scene,true);
  dt.hasAlpha=true; const c=dt.getContext();
  c.clearRect(0,0,1024,220);c.font="bold 62px Arial, sans-serif";c.textAlign="center";c.textBaseline="middle";
  c.fillStyle="#f5dfa1";c.fillText("สมเด็จพระนางเจ้ารำไพพรรณี",512,110);dt.update();
  const pm=new BABYLON.StandardMaterial("RBPlaqueTextMat096",scene);
  pm.diffuseTexture=dt;pm.opacityTexture=dt;pm.emissiveColor=new BABYLON.Color3(.12,.08,.02);pm.backFaceCulling=false;
  const pp=BABYLON.MeshBuilder.CreatePlane("RBPlaqueTextPlane096",{width:3.72,height:.48},scene);
  pp.parent=R;pp.position.set(0,.88,-2.38);pp.rotation.y=Math.PI;pp.material=pm;

  // flower vase as in reference
  box("RBVase096",[.48,.70,.48],[0,1.36,-2.00],gold);
  const flowerMat=new BABYLON.StandardMaterial("RBFlower096",scene);
  flowerMat.diffuseColor=new BABYLON.Color3(.78,.32,.48);
  for(let i=0;i<5;i++){
    const f=BABYLON.MeshBuilder.CreateSphere("RBFlower096_"+i,{diameter:.28,segments:6},scene);
    f.parent=R;f.position.set((i-2)*.17,1.82+Math.abs(i-2)*.04,-2.02);f.material=flowerMat;
  }
}

// Build 112: ป้าย "วังสวนบ้านแก้ว" หันถูกด้านทั้งแผ่น
function createSuanBanKaewSign096(){
  // ซ่อนป้ายชื่อเก่าที่อาจกลับด้าน แต่ไม่แตะป้ายข้อมูลอื่น
  scene.meshes.forEach(m=>{
    const n=(m.name||"").toLowerCase();
    if(n.includes("suan") && n.includes("sign") && !n.includes("096")) m.setEnabled(false);
  });
  const rootSign=new BABYLON.TransformNode("SuanBanKaewMainSign096",scene);
  rootSign.position.set(-20.5,.25,7.0);
  rootSign.rotation.y=Math.PI; // face central/player approach

  const stone=new BABYLON.StandardMaterial("SuanSignStone096",scene);
  stone.diffuseColor=new BABYLON.Color3(.075,.075,.075);
  const gold=new BABYLON.StandardMaterial("SuanSignGold096",scene);
  gold.diffuseColor=new BABYLON.Color3(.78,.61,.22);

  const base=BABYLON.MeshBuilder.CreateBox("SuanSignBase096",{width:8.8,height:2.3,depth:.55},scene);
  base.parent=rootSign;base.position.y=1.25;base.material=stone;
  shadow.addShadowCaster(base);

  const tex=new BABYLON.DynamicTexture("SuanSignText096",{width:1536,height:384},scene,true);
  tex.hasAlpha=true;
  const ctx=tex.getContext();
  ctx.clearRect(0,0,1536,384);
  ctx.font="bold 150px Arial, sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.lineWidth=9;ctx.strokeStyle="#3b2b08";ctx.fillStyle="#f4d77b";
  ctx.strokeText("วังสวนบ้านแก้ว",768,192);
  ctx.fillText("วังสวนบ้านแก้ว",768,192);
  tex.update();

  const tm=new BABYLON.StandardMaterial("SuanSignTextMat096",scene);
  tm.diffuseTexture=tex;tm.opacityTexture=tex;tm.emissiveColor=new BABYLON.Color3(.18,.12,.02);
  tm.backFaceCulling=false;
  const p=BABYLON.MeshBuilder.CreatePlane("SuanSignTextPlane096",{width:8.2,height:1.65},scene);
  p.parent=rootSign;p.position.set(0,1.3,-.286);p.rotation.y=Math.PI;p.material=tm;
}
function createHuman(name,x,z,isTeacher=false,gender="boy"){
  const root=new BABYLON.TransformNode(name,scene);
  root.position.set(x,0,z);

  const shirtMat=isTeacher?M.khaki:M.white;
  const pantsMat=isTeacher?M.khakiDark:M.brown;
  const shoeMat=isTeacher?M.black:(gender==="girl"?M.black:M.brownDark);

  // เสื้อและลำตัวทรง Minecraft
  makePart(name+"Torso",[2.72,3.42,1.52],[0,4.82,0],shirtMat,root);
  makePart(name+"ShirtFront",[2.20,2.80,.09],[0,4.86,.80],isTeacher?M.khaki:M.shirtShadow,root);

  // กระดุมเสื้อ
  for(let i=0;i<3;i++){
    makePart(name+"Button"+i,[.13,.13,.08],[0,5.70-i*.70,.87],M.dark,root);
  }

  // กระเป๋าและป้ายชื่อ
  makePart(name+"Pocket",[.72,.58,.11],[.70,5.24,.87],isTeacher?M.khakiDark:M.white,root);
  makePart(name+"NameTag",[.57,.16,.12],[-.70,5.43,.88],isTeacher?M.gold:M.dark,root);

  if(!isTeacher){
    // ป้ายอักษรย่อโรงเรียน บ.จ. บนหน้าอกซ้าย
    const badgeBase=makePart(
      name+"BJBadgeBase",
      [.82,.44,.08],
      [-.68,5.14,.93],
      M.white,
      root
    );

    const badgePlane=BABYLON.MeshBuilder.CreatePlane(
      name+"BJBadge",
      {width:.76,height:.38,sideOrientation:BABYLON.Mesh.DOUBLESIDE},
      scene
    );
    badgePlane.parent=root;
    badgePlane.position.set(-.68,5.14,.985);
    badgePlane.rotation.y=Math.PI;
    badgePlane.renderingGroupId=2;

    const badgeTexture=new BABYLON.DynamicTexture(
      name+"BJTexture",
      {width:512,height:256},
      scene,
      true
    );
    badgeTexture.hasAlpha=true;

    const badgeCtx=badgeTexture.getContext();
    badgeCtx.clearRect(0,0,512,256);
    badgeCtx.fillStyle="rgba(255,255,255,0)";
    badgeCtx.fillRect(0,0,512,256);
    badgeCtx.font='bold 142px "Tahoma","Arial",sans-serif';
    badgeCtx.textAlign="center";
    badgeCtx.textBaseline="middle";
    badgeCtx.fillStyle="#18396f";
    badgeCtx.strokeStyle="#ffffff";
    badgeCtx.lineWidth=7;
    badgeCtx.strokeText("บ.จ.",256,138);
    badgeCtx.fillText("บ.จ.",256,138);
    badgeTexture.update();

    const badgeMaterial=new BABYLON.StandardMaterial(name+"BJMaterial",scene);
    badgeMaterial.diffuseTexture=badgeTexture;
    badgeMaterial.opacityTexture=badgeTexture;
    badgeMaterial.emissiveColor=new BABYLON.Color3(.12,.22,.48);
    badgeMaterial.disableLighting=true;
    badgeMaterial.backFaceCulling=false;
    badgeMaterial.zOffset=-4;
    badgePlane.material=badgeMaterial;
  }

  // เข็มขัดและหัวเข็มขัด
  makePart(name+"Belt",[2.76,.34,1.57],[0,3.24,0],isTeacher?M.khakiDark:M.brownDark,root);
  makePart(name+"Buckle",[.40,.32,.11],[0,3.24,.85],M.gold,root);

  // ศีรษะ
  makePart(name+"Head",[2.48,2.48,2.28],[0,7.65,0],M.skinLight,root);

  // ทรงผมแบบพิกเซลหลายชั้น
  makePart(name+"HairTop",[2.58,.68,2.38],[0,8.72,-.02],M.dark,root);
  makePart(name+"HairFront",[2.58,.62,.38],[0,8.30,1.10],M.dark,root);
  makePart(name+"HairSideL",[.38,1.38,2.28],[-1.20,8.12,-.02],M.dark,root);
  makePart(name+"HairSideR",[.38,1.38,2.28],[1.20,8.12,-.02],M.dark,root);
  makePart(name+"HairBack",[2.38,1.20,.36],[0,8.13,-1.10],M.dark,root);

  if(!isTeacher && gender==="girl"){
    // ผมยาวนักเรียนหญิง ไม่มีโบว์
    makePart(name+"LongHairBack",[2.42,3.35,.46],[0,6.85,-1.10],M.dark,root);
    makePart(name+"LongHairL",[.48,2.75,2.18],[-1.18,6.95,-.05],M.dark,root);
    makePart(name+"LongHairR",[.48,2.75,2.18],[1.18,6.95,-.05],M.dark,root);
  }

  // ดวงตาและปากแบบพิกเซล
  makePart(name+"EyeWhiteL",[.48,.45,.11],[-.55,7.80,1.17],M.eyeWhite,root);
  makePart(name+"EyeWhiteR",[.48,.45,.11],[.55,7.80,1.17],M.eyeWhite,root);
  makePart(name+"EyeL",[.20,.28,.12],[-.55,7.78,1.23],M.black,root);
  makePart(name+"EyeR",[.20,.28,.12],[.55,7.78,1.23],M.black,root);
  makePart(name+"Mouth",[.52,.13,.11],[0,7.14,1.18],M.brownDark,root);

  // Build 286 — ชุดนักเรียนแขนสั้นทุกด่าน (ครูยังคงแขนยาว)
  let armL,armR;
  if(isTeacher){
    armL=makePart(name+"ArmL",[.74,3.03,.80],[-1.73,4.84,0],shirtMat,root);
    armR=makePart(name+"ArmR",[.74,3.03,.80],[1.73,4.84,0],shirtMat,root);
  }else{
    // แขนเสื้อขาวสั้นถึงเหนือข้อศอก + ท่อนแขนสีผิว เพื่อให้เหมือนเครื่องแบบนักเรียนจริง
    armL=makePart(name+"ArmL",[.78,1.20,.84],[-1.73,5.76,0],shirtMat,root);
    armR=makePart(name+"ArmR",[.78,1.20,.84],[1.73,5.76,0],shirtMat,root);
    makePart(name+"ForearmL286",[.72,1.86,.78],[-1.73,4.28,0],M.skinLight,root);
    makePart(name+"ForearmR286",[.72,1.86,.78],[1.73,4.28,0],M.skinLight,root);
  }
  makePart(name+"HandL",[.76,.74,.82],[-1.73,3.32,0],M.skinLight,root);
  makePart(name+"HandR",[.76,.74,.82],[1.73,3.32,0],M.skinLight,root);

  // ขาและเครื่องแต่งกายส่วนล่าง
  let legL,legR;

  if(!isTeacher){
    if(gender==="girl"){
      // กระโปรงนักเรียนหญิงสีน้ำเงิน
      makePart(name+"SkirtWaist",[2.68,.66,1.56],[0,2.96,0],M.blue,root);
      const skirtFront=makePart(name+"SkirtFront",[2.92,1.68,1.08],[0,2.18,.18],M.blue,root);
      skirtFront.scaling.x=1.08;
      makePart(name+"SkirtBack",[2.82,1.64,.36],[0,2.20,-.70],M.blue,root);

      // ขา ถุงเท้าขาว รองเท้าดำ
      legL=makePart(name+"LegL",[.88,1.62,.92],[-.66,1.05,0],M.skinLight,root);
      legR=makePart(name+"LegR",[.88,1.62,.92],[.66,1.05,0],M.skinLight,root);
      makePart(name+"SockL",[.94,.72,.98],[-.66,.56,0],M.white,root);
      makePart(name+"SockR",[.94,.72,.98],[.66,.56,0],M.white,root);
    }else{
      // กางเกงขาสั้นนักเรียนชายสีน้ำตาล
      makePart(name+"ShortsWaist",[2.72,1.10,1.58],[0,2.83,0],M.brown,root);
      makePart(name+"ShortsL",[1.10,1.45,1.08],[-.68,2.15,0],M.brown,root);
      makePart(name+"ShortsR",[1.10,1.45,1.08],[.68,2.15,0],M.brown,root);

      legL=makePart(name+"LegL",[.90,1.55,.94],[-.68,1.12,0],M.skinLight,root);
      legR=makePart(name+"LegR",[.90,1.55,.94],[.68,1.12,0],M.skinLight,root);
      makePart(name+"SockL",[.96,.66,1.00],[-.68,.60,0],M.white,root);
      makePart(name+"SockR",[.96,.66,1.00],[.68,.60,0],M.white,root);
    }
  }else{
    // กางเกงขายาวครูสีกากีเข้ม
    makePart(name+"TeacherWaist",[2.72,.78,1.58],[0,2.93,0],M.khakiDark,root);
    legL=makePart(name+"LegL",[1.00,2.85,1.04],[-.68,1.55,0],M.khaki,root);
    legR=makePart(name+"LegR",[1.00,2.85,1.04],[.68,1.55,0],M.khaki,root);
    makePart(name+"TrouserCreaseL",[.10,2.30,.06],[-.68,1.60,.55],M.khakiDark,root);
    makePart(name+"TrouserCreaseR",[.10,2.30,.06],[.68,1.60,.55],M.khakiDark,root);
  }

  makePart(name+"ShoeL",[1.12,.60,1.46],[-.68,.28,.22],shoeMat,root);
  makePart(name+"ShoeR",[1.12,.60,1.46],[.68,.28,.22],shoeMat,root);

  if(isTeacher){
    // แว่นตา
    makePart(name+"GlassL",[.74,.58,.11],[-.57,7.81,1.26],M.black,root);
    makePart(name+"GlassR",[.74,.58,.11],[.57,7.81,1.26],M.black,root);
    makePart(name+"GlassBridge",[.38,.11,.11],[0,7.81,1.26],M.black,root);
    makePart(name+"LensL",[.54,.38,.12],[-.57,7.81,1.32],M.eyeWhite,root);
    makePart(name+"LensR",[.54,.38,.12],[.57,7.81,1.32],M.eyeWhite,root);
    makePart(name+"PupilL",[.15,.20,.13],[-.57,7.80,1.38],M.black,root);
    makePart(name+"PupilR",[.15,.20,.13],[.57,7.80,1.38],M.black,root);

    // ปกเสื้อครู
    makePart(name+"CollarL",[.72,.42,.10],[-.38,6.12,.88],M.khakiDark,root);
    makePart(name+"CollarR",[.72,.42,.10],[.38,6.12,.88],M.khakiDark,root);

    // อินทรธนู เครื่องหมาย ป้ายชื่อ และแพรแถบ
    makePart(name+"ShoulderL",[.82,.20,.88],[-1.04,6.43,0],M.gold,root);
    makePart(name+"ShoulderR",[.82,.20,.88],[1.04,6.43,0],M.gold,root);
    makePart(name+"TeacherNamePlate",[.72,.18,.14],[-.70,5.48,.92],M.black,root);
    makePart(name+"Badge",[.38,.46,.14],[.68,5.78,.91],M.badge,root);
    makePart(name+"RibbonRed",[.18,.20,.14],[-.32,5.74,.91],M.red,root);
    makePart(name+"RibbonGold",[.18,.20,.14],[-.10,5.74,.91],M.gold,root);

    // ปากยิ้มของครู
    makePart(name+"TeacherSmile",[.56,.14,.13],[0,7.13,1.27],M.brownDark,root);

    // เครื่องหมายภารกิจแบบเปลี่ยนสถานะได้
    const questStem=makePart(name+"QuestStem",[.42,1.20,.42],[0,10.42,0],M.gold,root);
    const questDot=makePart(name+"QuestDot",[.50,.50,.50],[0,9.57,0],M.gold,root);
    root.metadata=root.metadata||{};
    root.metadata.questStem=questStem;
    root.metadata.questDot=questDot;
  }

  // Build 112: กระเป๋านักเรียนทรงใหญ่ขึ้นแบบตัวอย่าง
  if(!isTeacher){
    const bagMat=new BABYLON.StandardMaterial(name+"BagMat096",scene);
    bagMat.diffuseColor=new BABYLON.Color3(.018,.020,.026);

    const bagEdge=new BABYLON.StandardMaterial(name+"BagEdge096",scene);
    bagEdge.diffuseColor=new BABYLON.Color3(.045,.050,.060);

    // กระเป๋าหลักให้กินพื้นที่หลังมากขึ้น ไม่ดูเล็กกว่าลำตัว
    makePart(name+"Backpack096",[1.62,1.92,.52],[0,5.18,-.86],bagMat,root);
    makePart(name+"BackpackTop096",[1.42,.36,.56],[0,6.05,-.88],bagEdge,root);
    makePart(name+"BackpackPocket096",[1.18,.72,.22],[0,4.90,-1.17],bagEdge,root);
    makePart(name+"BackpackPocketTop096",[1.08,.16,.24],[0,5.20,-1.19],bagMat,root);

    // straps ลงไหล่ชัดขึ้น
    makePart(name+"BagStrapL096",[.16,1.68,.12],[-.56,5.42,-.64],bagEdge,root);
    makePart(name+"BagStrapR096",[.16,1.68,.12],[.56,5.42,-.64],bagEdge,root);

    // seam / handle
    makePart(name+"BagBottom096",[1.34,.18,.50],[0,4.30,-.88],bagEdge,root);
    makePart(name+"BagHandle096",[.58,.12,.14],[0,6.28,-.84],bagEdge,root);
  }


  // =========================================================
  // BUILD 189 — RIG FOLLOW FIX
  // มือ/ถุงเท้า/รองเท้า ต้องเคลื่อนตามแขนและขาที่ถูก animate
  // ใช้ตำแหน่ง local เดิมเพื่อไม่เปลี่ยนรูปร่าง/สัดส่วนตัวละคร
  // =========================================================
  function bindMovingPart189(childSuffix,parentPart){
    if(!parentPart)return;
    const child=scene.getMeshByName(name+childSuffix);
    if(!child)return;

    // ตอนสร้าง ทั้ง child และ parent อยู่ใต้ root เดียวกันและยังไม่มี rotation
    // แปลงตำแหน่งเดิมให้เป็น local coordinate ของชิ้นส่วนที่เคลื่อนไหว
    child.position.subtractInPlace(parentPart.position);
    child.parent=parentPart;
  }

  // มือของครูและนักเรียน
  bindMovingPart189("HandL",armL);
  bindMovingPart189("HandR",armR);
  bindMovingPart189("ForearmL286",armL);
  bindMovingPart189("ForearmR286",armR);

  // ส่วนปลายขาของนักเรียน
  bindMovingPart189("SockL",legL);
  bindMovingPart189("SockR",legR);

  // รองเท้าของทั้งครูและนักเรียน
  bindMovingPart189("ShoeL",legL);
  bindMovingPart189("ShoeR",legR);

  // รอยจีบกางเกงครูให้ติดไปกับขาด้วย
  bindMovingPart189("TrouserCreaseL",legL);
  bindMovingPart189("TrouserCreaseR",legR);

  return {root,arms:[armL,armR],legs:[legL,legR]};
}

const player=createHuman("player",0,58,false,student.gender||"boy");


// Build 262 — ขยับ NPC ครูไปทางขวาให้พ้นแนวต้นไม้
const teacher=createHuman("teacher",-5,42,true);
// Build 112: ครูเดินขยับซ้าย-ขวาเล็กน้อย โดยไม่หนีจากจุดภารกิจ
const teacherHome096={x:teacher.root.position.x,z:teacher.root.position.z};
scene.onBeforeRenderObservable.add(()=>{
  if(teacherTurning||nearTeacher)return;
  const t=performance.now()/1000;
  const offset=Math.sin(t*.34)*1.25;
  const targetX=teacherHome096.x+offset;
  const dx=targetX-teacher.root.position.x;
  teacher.root.position.x+=dx*.035;
  if(Math.abs(dx)>.04){
    teacher.root.rotation.y=dx>0?Math.PI/2:-Math.PI/2;
    const w=Math.sin(t*4.0)*.20;
    teacher.legs[0].rotation.x=w;
    teacher.legs[1].rotation.x=-w;
    teacher.arms[0].rotation.x=-w*.45;
    teacher.arms[1].rotation.x=w*.45;
  }
});

// ครูนิรันต์วังสวนบ้านแก้ว
teacher.root.rotation.y=1.5707963268;

let teacherTurning=false;
let teacherTargetRotation=teacher.root.rotation.y;

function normalizeAngle(angle){
  return Math.atan2(Math.sin(angle),Math.cos(angle));
}

function turnTeacherTowardPlayer(){
  const dx=player.root.position.x-teacher.root.position.x;
  const dz=player.root.position.z-teacher.root.position.z;
  teacherTargetRotation=Math.atan2(dx,dz);
  teacherTurning=true;
}

function turnTeacherBackToFort(){
  // Build 049: ครูหันไปทางเดียวกับหน้าป้ายตึกแดง (-X)
  teacherTargetRotation=1.5707963268;
  teacherTurning=true;
}

function setTeacherQuestMarker(type){
  const stem=teacher.root.metadata?.questStem;
  const dot=teacher.root.metadata?.questDot;
  if(!stem||!dot) return;

  if(type==="question"){
    stem.material=M.questBlue;
    dot.material=M.questBlue;
    stem.scaling.set(1.15,.28,1.15);
    stem.position.y=10.15;
    dot.scaling.set(.72,.72,.72);
    dot.position.y=9.62;
    stem.rotation.z=Math.PI/2;
  }else{
    stem.material=M.gold;
    dot.material=M.gold;
    stem.scaling.set(1,1,1);
    dot.scaling.set(1,1,1);
    stem.position.y=10.42;
    dot.position.y=9.57;
    stem.rotation.z=0;
  }
}

function createTeacherMapPin(){
  const pinRoot=new BABYLON.TransformNode("teacherMapPin",scene);
  pinRoot.parent=teacher.root;
  pinRoot.position.set(0,12.3,0);

  const ring=BABYLON.MeshBuilder.CreateTorus(
    "teacherPinRing",
    {diameter:1.55,thickness:.23,tessellation:24},
    scene
  );
  ring.parent=pinRoot;
  ring.material=M.markerYellow;
  ring.rotation.x=Math.PI/2;

  const center=BABYLON.MeshBuilder.CreateSphere(
    "teacherPinCenter",
    {diameter:.58,segments:10},
    scene
  );
  center.parent=pinRoot;
  center.material=M.markerYellow;

  const tail=BABYLON.MeshBuilder.CreateCylinder(
    "teacherPinTail",
    {diameterTop:.62,diameterBottom:.08,height:1.35,tessellation:12},
    scene
  );
  tail.parent=pinRoot;
  tail.position.y=-.86;
  tail.material=M.markerYellow;

  const glow=BABYLON.MeshBuilder.CreatePlane(
    "teacherPinGlow",
    {width:2.8,height:2.8,sideOrientation:BABYLON.Mesh.DOUBLESIDE},
    scene
  );
  glow.parent=pinRoot;
  glow.billboardMode=BABYLON.Mesh.BILLBOARDMODE_ALL;

  const glowTexture=new BABYLON.DynamicTexture(
    "teacherPinGlowTexture",
    {width:256,height:256},
    scene,
    true
  );
  glowTexture.hasAlpha=true;
  const ctx=glowTexture.getContext();
  const gradient=ctx.createRadialGradient(128,128,8,128,128,124);
  gradient.addColorStop(0,"rgba(255,231,96,.95)");
  gradient.addColorStop(.35,"rgba(255,202,42,.45)");
  gradient.addColorStop(1,"rgba(255,202,42,0)");
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,256,256);
  glowTexture.update();

  const glowMat=new BABYLON.StandardMaterial("teacherPinGlowMat",scene);
  glowMat.diffuseTexture=glowTexture;
  glowMat.opacityTexture=glowTexture;
  glowMat.emissiveColor=new BABYLON.Color3(1,.78,.12);
  glowMat.disableLighting=true;
  glowMat.backFaceCulling=false;
  glow.material=glowMat;

  pinRoot.metadata={ring,center,tail,glow,glowMat,state:"exclamation"};
  teacher.root.metadata=teacher.root.metadata||{};
  teacher.root.metadata.mapPin=pinRoot;
  return pinRoot;
}

const teacherMapPin=createTeacherMapPin();

function setTeacherMapPinState(type){
  const pin=teacher.root.metadata?.mapPin;
  if(!pin) return;
  pin.metadata.state=type;

  const material=type==="question" ? M.questBlue : M.markerYellow;
  pin.metadata.ring.material=material;
  pin.metadata.center.material=material;
  pin.metadata.tail.material=material;

  pin.metadata.glowMat.emissiveColor=
    type==="question"
      ? new BABYLON.Color3(.1,.55,1)
      : new BABYLON.Color3(1,.78,.12);
}

function updateTeacherMapPin(){
  const pin=teacher.root.metadata?.mapPin;
  if(!pin) return;

  const t=performance.now()/1000;
  const nearFactor=nearTeacher ? .35 : 1;

  pin.position.y=12.3+Math.sin(t*2.7)*.35;
  pin.rotation.y+=0.012;

  const pulse=1+Math.sin(t*4.3)*.16*nearFactor;
  pin.scaling.set(pulse,pulse,pulse);

  const blink=.48+(.52*(.5+.5*Math.sin(t*5.6)));
  pin.metadata.glow.visibility=nearTeacher ? .38 : blink;

  const pinColor=pin.metadata.state==="question"
    ? new BABYLON.Color3(.12,.62,1)
    : new BABYLON.Color3(1,.83,.18);

  pin.metadata.glowMat.emissiveColor=pinColor.scale(.75+.25*blink);
}




const photoPoints=[
 {id:"grey-front",title:"พระตำหนักเทา — มุมด้านหน้า",image:"assets/photos/grey-palace-front.jpg",description:"ภาพด้านหน้าพระตำหนักเทา เห็นสัดส่วนอาคารยาวหลายระดับ ระเบียงฝั่งซ้าย เสาอิฐแดง และมุขทางเข้าฝั่งขวาอย่างชัดเจน",position:new BABYLON.Vector3(2,0,-16)},
 {id:"grey-angle",title:"พระตำหนักเทา — มุมเฉียง",image:"assets/photos/grey-palace-angle.png",description:"ภาพมุมเฉียงช่วยสังเกตอาคารยกพื้น ระเบียง เสาอิฐแดง และการซ้อนระดับของหลังคาพระตำหนักเทา",position:new BABYLON.Vector3(-12,0,-18)},
 {id:"grey-portico",title:"มุขทางเข้าพระตำหนักเทา",image:"assets/photos/grey-palace-portico.png",description:"มุขทางเข้าและชายคาพระตำหนักเทา แสดงรายละเอียดเสาอิฐแดง บันได และหลังคาสีเทา",position:new BABYLON.Vector3(25,0,-17)},
 {id:"green-house-restored",title:"เรือนเขียว",image:"assets/photos/green-house.png",description:"เรือนเขียวเป็นหนึ่งในกลุ่มเรือนยุคแรกของสวนบ้านแก้ว ตัวเรือนเป็นไม้สีเขียว ยกพื้นและมีหลังคาจั่วเรียบง่าย",position:new BABYLON.Vector3(-19,0,10)},
 {id:"green-house",title:"รถยนต์พระที่นั่งสมเด็จพระนางเจ้ารำไพพรรณี",image:"assets/photos/royal-car.png",description:"ภาพรถยนต์พระที่นั่งที่จัดแสดงภายในพิพิธภัณฑ์วังสวนบ้านแก้ว เป็นหลักฐานที่สะท้อนพระราชจริยวัตรและการคมนาคมในช่วงที่สมเด็จพระนางเจ้ารำไพพรรณีประทับ ณ สวนบ้านแก้ว",position:new BABYLON.Vector3(15.8,0,-9.0)},
 {id:"red-house",title:"เรือนแดง",image:"assets/photos/red-house.png",description:"เรือนแดงเป็นเรือนไม้สีแดงขนาดกะทัดรัด มีเฉลียงด้านหน้า บันได และหลังคาจั่วสีแดงเด่นชัด",position:new BABYLON.Vector3(-19,0,-3)},
 {id:"grey-house",title:"เรือนเทา",image:"assets/photos/grey-house.png",description:"เรือนเทาเป็นเรือนไม้สีเทายกพื้น มีบันไดอิฐและชายคายื่นคลุมทางเข้า",position:new BABYLON.Vector3(-19,0,-16)},
 {id:"royal-car",title:"พระรูปสมเด็จพระนางเจ้ารำไพพรรณี",image:"assets/photos/ramphai-statue-real.jpg",description:"พระรูปสมเด็จพระนางเจ้ารำไพพรรณี ณ วังสวนบ้านแก้ว จังหวัดจันทบุรี",position:new BABYLON.Vector3(17,0,8)},
 {id:"mat-products",title:"ผลิตภัณฑ์เสื่อสมเด็จฯ",image:"assets/photos/mat-products.png",description:"ผลิตภัณฑ์จากเสื่อที่เกี่ยวข้องกับงานส่งเสริมหัตถกรรมของสมเด็จพระนางเจ้ารำไพพรรณี สะท้อนการพัฒนาภูมิปัญญาท้องถิ่นจันทบุรี",position:new BABYLON.Vector3(14,0,20)}
];

function createPhotoPin(point,index){
  const root=new BABYLON.TransformNode("photoPin-"+point.id,scene);
  root.position=point.position.clone();

  const pole=cylinder("photoPole-"+index,.22,3.4,[0,1.7,0],M.gold);
  pole.parent=root;

  const ring=BABYLON.MeshBuilder.CreateTorus(
    "photoRing-"+index,
    {diameter:1.25,thickness:.20,tessellation:24},
    scene
  );
  ring.parent=root;
  ring.position.y=3.65;
  ring.rotation.x=Math.PI/2;
  ring.material=M.gold;

  const iconPlane=BABYLON.MeshBuilder.CreatePlane(
    "photoIcon-"+index,
    {width:1.45,height:1.45,sideOrientation:BABYLON.Mesh.DOUBLESIDE},
    scene
  );
  iconPlane.parent=root;
  iconPlane.position.y=3.65;
  iconPlane.billboardMode=BABYLON.Mesh.BILLBOARDMODE_ALL;

  const tex=new BABYLON.DynamicTexture("photoIconTex-"+index,{width:256,height:256},scene,true);
  tex.hasAlpha=true;
  const ctx=tex.getContext();
  ctx.clearRect(0,0,256,256);
  ctx.fillStyle="rgba(5,22,40,.88)";
  ctx.beginPath();
  ctx.arc(128,128,112,0,Math.PI*2);
  ctx.fill();
  ctx.strokeStyle="#55b9ff";
  ctx.lineWidth=14;
  ctx.stroke();
  // Build 031: วาดไอคอน "กล้อง" โดยตรง ไม่พึ่ง emoji/font
  ctx.fillStyle="#ffffff";
  // body
  ctx.fillRect(62,92,132,84);
  // top hump
  ctx.fillRect(91,73,50,24);
  // lens outer
  ctx.fillStyle="#0b1620";
  ctx.beginPath();
  ctx.arc(128,134,33,0,Math.PI*2);
  ctx.fill();
  // lens inner
  ctx.fillStyle="#ffffff";
  ctx.beginPath();
  ctx.arc(128,134,19,0,Math.PI*2);
  ctx.fill();
  // small flash
  ctx.fillStyle="#0b1620";
  ctx.fillRect(165,105,16,12);
  tex.update();

  const imat=new BABYLON.StandardMaterial("photoIconMat-"+index,scene);
  imat.diffuseTexture=tex;
  imat.opacityTexture=tex;
  imat.emissiveColor=new BABYLON.Color3(.25,.65,1);
  imat.disableLighting=true;
  imat.backFaceCulling=false;
  iconPlane.material=imat;

  root.metadata={...point,ring,iconPlane,baseY:point.position.y};
  return root;
}

const photoPins=photoPoints.map(createPhotoPin);
let activePhotoPin=null;
let nearPhotoPin=false;

function updatePhotoPins(){
  const t=performance.now()/1000;
  activePhotoPin=null;
  let nearest=Infinity;

  photoPins.forEach((pin,i)=>{
    pin.position.y=pin.metadata.baseY+Math.sin(t*2.2+i)*.18;
    pin.rotation.y+=.008;
    const pulse=1+Math.sin(t*4+i)*.08;
    pin.metadata.ring.scaling.set(pulse,pulse,pulse);
    pin.metadata.iconPlane.visibility=.75+.25*(.5+.5*Math.sin(t*4.6+i));

    const d=BABYLON.Vector3.Distance(player.root.position,pin.position);
    if(d<4.8 && d<nearest){
      nearest=d;
      activePhotoPin=pin;
    }
  });

  nearPhotoPin=!!activePhotoPin;
}

function openPhotoPoint(pin){
  if(!pin) return;
  markPhotoPointFound(pin.metadata.id);
  ui.photoTitle.textContent=pin.metadata.title;
  ui.photoImage.src=pin.metadata.image;
  ui.photoDescription.textContent=pin.metadata.description;
  ui.photoModal.classList.remove("hidden");
}



const PHOTO_SAVE_KEY305="chanPhanKanSuanBanKaewPhotoPointsV305";
const PHOTO_LEGACY_KEY305="chanPhanKanSuanBanKaewPhotoPointsV1";
const validPhotoIds305=new Set(photoPoints.map(p=>p.id));
let savedPhotoIds305=[];
try{
  const raw305=localStorage.getItem(PHOTO_SAVE_KEY305);
  const src305=raw305!==null ? raw305 : (localStorage.getItem(PHOTO_LEGACY_KEY305)||"[]");
  savedPhotoIds305=JSON.parse(src305)||[];
}catch(_){savedPhotoIds305=[];}
const foundPhotoPoints=new Set(savedPhotoIds305.filter(id=>validPhotoIds305.has(id)));
try{localStorage.setItem(PHOTO_SAVE_KEY305,JSON.stringify([...foundPhotoPoints]));}catch(_){}

function markPhotoPointFound(id){
  if(foundPhotoPoints.has(id)) return;
  foundPhotoPoints.add(id);
  localStorage.setItem(
    PHOTO_SAVE_KEY305,
    JSON.stringify([...foundPhotoPoints])
  );
  ui.photoFoundCount.textContent=Math.min(foundPhotoPoints.size,photoPoints.length);
ui.bookReadCount.textContent=bookReadState.completed?1:0;
updateExamHud();
  toast(`บันทึกภาพสถานที่จริงแล้ว ${Math.min(foundPhotoPoints.size,photoPoints.length)}/${photoPoints.length} จุด`);
}

function worldToMap(x,z,size){
  const worldMin=-50;
  const worldMax=50;
  return {
    x:((x-worldMin)/(worldMax-worldMin))*size,
    y:((z-worldMin)/(worldMax-worldMin))*size
  };
}

function drawMiniMap(){
  const canvas=ui.miniMap;
  if(!canvas) return;
  const ctx=canvas.getContext("2d");
  const size=canvas.width;

  ctx.clearRect(0,0,size,size);

  // พื้นและเส้นทาง
  ctx.fillStyle="#173f2f";
  ctx.fillRect(0,0,size,size);

  ctx.fillStyle="#827668";
  const roadX=worldToMap(-6,0,size).x;
  const roadW=worldToMap(6,0,size).x-roadX;
  ctx.fillRect(roadX,0,roadW,size);

  // กำแพงค่าย
  const wallY=worldToMap(0,-30,size).y;
  ctx.strokeStyle="#9b8b7d";
  ctx.lineWidth=7;
  ctx.beginPath();
  ctx.moveTo(0,wallY);
  ctx.lineTo(size*.42,wallY);
  ctx.moveTo(size*.58,wallY);
  ctx.lineTo(size,wallY);
  ctx.stroke();

  // ประตู
  ctx.fillStyle="#e9b839";
  ctx.fillRect(size*.46,wallY-5,size*.08,10);

  // จุดภาพจริง
  photoPins.forEach(pin=>{
    const p=worldToMap(pin.position.x,pin.position.z,size);
    ctx.fillStyle=foundPhotoPoints.has(pin.metadata.id)?"#7fe2ff":"#369de6";
    ctx.beginPath();
    ctx.arc(p.x,p.y,6,0,Math.PI*2);
    ctx.fill();
  });

  // จุดหนังสือความรู้
  const kb=worldToMap(knowledgeBookPin.position.x,knowledgeBookPin.position.z,size);
  ctx.fillStyle=bookReadState.completed?"#67df91":"#f2c14b";
  ctx.fillRect(kb.x-5,kb.y-5,10,10);

  // จุดแบบทดสอบ
  const ex=worldToMap(stageExamPin.position.x,stageExamPin.position.z,size);
  ctx.fillStyle=examState.passed?"#58dc8e":"#f3a93c";
  ctx.beginPath();ctx.moveTo(ex.x,ex.y-7);ctx.lineTo(ex.x+7,ex.y+6);ctx.lineTo(ex.x-7,ex.y+6);ctx.closePath();ctx.fill();

  // ครู
  const t=worldToMap(teacher.root.position.x,teacher.root.position.z,size);
  ctx.fillStyle="#56da8d";
  ctx.beginPath();
  ctx.arc(t.x,t.y,7,0,Math.PI*2);
  ctx.fill();

  // ผู้เล่นและทิศทาง
  const p=worldToMap(player.root.position.x,player.root.position.z,size);
  ctx.save();
  ctx.translate(p.x,p.y);
  ctx.rotate(Math.PI - player.root.rotation.y); // Correct minimap direction: map Z axis + arrow geometry compensation
  ctx.fillStyle="#ffd332";
  ctx.beginPath();
  ctx.moveTo(0,-10);
  ctx.lineTo(7,8);
  ctx.lineTo(0,5);
  ctx.lineTo(-7,8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // วงกลมครอบ minimap
  ctx.globalCompositeOperation="destination-in";
  ctx.beginPath();
  ctx.arc(size/2,size/2,size/2-3,0,Math.PI*2);
  ctx.fill();
  ctx.globalCompositeOperation="source-over";
}

function updateEnvironmentAnimation(){
  if(isLowPowerDevice) return;
  const t=performance.now()/1000;

  animatedTrees.forEach((tree,i)=>{
    if(!tree) return;
    const sway=Math.sin(t*.8+i*.7)*.025;
    if(tree.branch1) tree.branch1.rotation.z=.78+sway;
    if(tree.branch2) tree.branch2.rotation.z=-.82-sway;
    if(tree.branch3) tree.branch3.rotation.x=.75+sway*.7;
  });

  const flag=scene.getMeshByName("flag");
  if(flag){
    flag.scaling.x=1+Math.sin(t*3.2)*.035;
    flag.rotation.z=-.04+Math.sin(t*2.5)*.018;
  }
}

let teacherIdleTimer=0;
function updateNpcIdle(dt){
  teacherIdleTimer+=dt;
  if(teacherTurning||nearTeacher) return;

  const breathe=1+Math.sin(teacherIdleTimer*1.7)*.008;
  teacher.root.scaling.y=breathe;

  const head=scene.getMeshByName("teacherHead");
  if(head){
    head.rotation.y=Math.sin(teacherIdleTimer*.65)*.12;
  }

  teacher.arms[0].rotation.x=Math.sin(teacherIdleTimer*.9)*.035;
  teacher.arms[1].rotation.x=-Math.sin(teacherIdleTimer*.9)*.035;
}



const BOOK_SAVE_KEY="chanPhanKanSuanBanKaewBookV1";
let bookContent={
  title:"สมุดความรู้ : สมเด็จพระนางเจ้ารำไพพรรณีและวังสวนบ้านแก้ว",
  pages:[
    {
      heading:"สมเด็จพระนางเจ้ารำไพพรรณี พระบรมราชินีในรัชกาลที่ 7",
      body:"สมเด็จพระนางเจ้ารำไพพรรณี พระบรมราชินีในพระบาทสมเด็จพระปกเกล้าเจ้าอยู่หัว ทรงมีความผูกพันกับจังหวัดจันทบุรีอย่างสำคัญ หลังเสด็จนิวัติประเทศไทยเป็นการถาวร พ.ศ. 2492 ทรงมีพระราชประสงค์หาสถานที่ประทับที่สงบและใกล้ชิดธรรมชาติ จึงทรงเลือกจังหวัดจันทบุรีเป็นสถานที่สร้างสวนบ้านแก้ว"
    },
    {
      heading:"กำเนิดสวนบ้านแก้ว",
      body:"พระองค์ทรงกู้เงินจากธนาคารเพื่อซื้อที่ดินบริเวณสองฝั่งคลองบ้านแก้ว รวมประมาณ 687 ไร่ และพระราชทานนามว่า “สวนบ้านแก้ว” ตามชื่อคลองในพื้นที่ ทรงเสด็จมาประทับแรมครั้งแรกเมื่อวันที่ 20 มิถุนายน พ.ศ. 2493 ในระยะแรกพื้นที่ยังเป็นป่าและยังไม่มีไฟฟ้าหรือน้ำประปา"
    },
    {
      heading:"จากที่ประทับชั่วคราวสู่พระตำหนัก",
      body:"ระยะแรกมีการสร้างที่ประทับชั่วคราวด้วยไม้ไผ่และมุงจาก ต่อมาจึงสร้างเรือนถาวร ได้แก่ เรือนเทาเป็นที่ประทับ เรือนแดงเป็นที่พักของข้าหลวงผู้ติดตาม และเรือนเขียวเป็นที่พักของราชเลขานุการ อาคารเหล่านี้ช่วยบอกเล่าพัฒนาการของสวนบ้านแก้วในช่วงเริ่มต้น"
    },
    {
      heading:"สวนบ้านแก้ว : พื้นที่ทดลองและพัฒนาคุณภาพชีวิต",
      body:"สวนบ้านแก้วไม่ได้เป็นเพียงที่ประทับ แต่ยังเป็นพื้นที่ทดลองด้านการเกษตร มีการปลูกพืชสวนครัว ผลไม้ และเลี้ยงสัตว์ เพื่อทดลองแนวทางที่เหมาะสมแล้วนำความรู้ไปเผยแพร่แก่ประชาชนในท้องถิ่น สะท้อนพระราชดำริในการใช้พื้นที่ให้เกิดประโยชน์ต่อชุมชน"
    },
    {
      heading:"การทำอิฐที่สวนบ้านแก้ว",
      body:"การก่อสร้างพระตำหนักและสิ่งก่อสร้างต่าง ๆ เน้นความประหยัด เนื่องจากวัสดุก่อสร้างจากกรุงเทพฯ มีราคาและค่าขนส่งสูง จึงโปรดเกล้าฯ ให้จ้างช่างมาสอนคนงานในสวนบ้านแก้วทำอิฐและเผาอิฐใช้เอง เป็นตัวอย่างของการพึ่งพาทรัพยากรและแรงงานในพื้นที่"
    },
    {
      heading:"อิฐ ส บ ก เอกลักษณ์ของสวนบ้านแก้ว",
      body:"อิฐที่ผลิตขึ้นในสวนบ้านแก้วมีการทำสัญลักษณ์ตัวอักษร “ส บ ก” ซึ่งหมายถึงสวนบ้านแก้ว และนำไปใช้ก่อสร้างพระตำหนักและสิ่งก่อสร้างต่าง ๆ ภายในพื้นที่ อิฐเหล่านี้จึงเป็นหลักฐานทางวัตถุที่ช่วยเล่าเรื่องการก่อสร้างและการพัฒนาสวนบ้านแก้ว"
    },
    {
      heading:"การทำกระเบื้องมุงหลังคา",
      body:"นอกจากการทำอิฐแล้ว ยังมีการผลิตกระเบื้องมุงหลังคาใช้เองในสวนบ้านแก้ว แนวทางนี้ช่วยลดค่าใช้จ่ายและปัญหาการขนส่งวัสดุ สะท้อนการจัดการอย่างประหยัดและการเรียนรู้ทักษะการผลิตวัสดุก่อสร้างภายในพื้นที่"
    },
    {
      heading:"เสื่อจันทบูรและพระราชกรณียกิจ",
      body:"สมเด็จพระนางเจ้ารำไพพรรณีทรงสนพระราชหฤทัยหัตถกรรมท้องถิ่น โดยเฉพาะการทอเสื่อจันทบูร ทรงส่งเสริมและพัฒนางานทอเสื่อให้มีคุณภาพและรูปแบบที่หลากหลายขึ้น ทำให้ภูมิปัญญาท้องถิ่นได้รับการต่อยอดและเป็นที่รู้จักกว้างขวาง"
    },
    {
      heading:"ผลิตภัณฑ์จากเสื่อจันทบูร",
      body:"การพัฒนาไม่ได้หยุดอยู่เพียงเสื่อสำหรับปูพื้น แต่มีการต่อยอดงานจักสานและงานเสื่อเป็นผลิตภัณฑ์ที่ใช้ประโยชน์ได้หลายรูปแบบ เพิ่มคุณค่าให้วัตถุดิบและฝีมือของชุมชน แนวคิดนี้สะท้อนการเชื่อมโยงภูมิปัญญาท้องถิ่นกับการสร้างอาชีพและรายได้"
    },
    {
      heading:"วังสวนบ้านแก้วกับการศึกษาของจันทบุรี",
      body:"วังสวนบ้านแก้วเป็นพื้นที่สำคัญต่อความทรงจำของชาวจันทบุรี และต่อมาพื้นที่มีความเกี่ยวข้องกับการพัฒนาสถาบันการศึกษา ซึ่งปัจจุบันคือมหาวิทยาลัยราชภัฏรำไพพรรณี การเรียนรู้วังสวนบ้านแก้วจึงเชื่อมโยงทั้งพระราชประวัติ ประวัติศาสตร์ท้องถิ่น ภูมิปัญญา และการศึกษา"
    },
    {
      heading:"เรียนรู้ประวัติศาสตร์จากสถานที่จริง",
      body:"เมื่อสำรวจวังสวนบ้านแก้ว นักเรียนสามารถใช้พระตำหนัก เรือนต่าง ๆ ภาพถ่าย รถยนต์พระที่นั่ง อิฐ ส บ ก และผลิตภัณฑ์เสื่อเป็นหลักฐานประกอบการศึกษา การเปรียบเทียบหลักฐานหลายประเภทช่วยให้เข้าใจพระราชกรณียกิจและพัฒนาการของสถานที่ได้ชัดเจนกว่าการจดจำข้อมูลเพียงอย่างเดียว"
    },
    {
      heading:"สรุป : มรดกของวังสวนบ้านแก้ว",
      body:"วังสวนบ้านแก้วสะท้อนพระราชจริยวัตรอันเรียบง่าย พระราชดำริด้านการพึ่งพาตนเอง การเกษตร การผลิตวัสดุก่อสร้าง และการส่งเสริมหัตถกรรมเสื่อจันทบูร เรื่องราวเหล่านี้เป็นส่วนสำคัญของประวัติศาสตร์ท้องถิ่นจันทบุรีและเป็นมรดกการเรียนรู้สำหรับคนรุ่นหลัง"
    }
  ]
};


let currentBookPage=0;
let bookReadState={visited:[],completed:false};
try{
  const saved=JSON.parse(localStorage.getItem(BOOK_SAVE_KEY)||"null");
  if(saved) bookReadState={...bookReadState,...saved};
}catch{}

function saveBookState(){
  localStorage.setItem(BOOK_SAVE_KEY,JSON.stringify(bookReadState));
  ui.bookReadCount.textContent=bookReadState.completed?1:0;
}

function createKnowledgeBookPin(){
  const root=new BABYLON.TransformNode("knowledgeBookPin",scene);
  // Build 076: move the knowledge marker beside the teacher so it is easy to find.
  root.position.set(12,0,39);

  const pedestal=cylinder("bookPedestal",2.2,.55,[0,.28,0],M.stoneLight);
  pedestal.parent=root;

  const left=box("bookLeft",[1.7,.22,2.2],[-.84,2.5,0],M.gold);
  left.parent=root;left.rotation.z=.15;left.rotation.x=-.1;
  const right=box("bookRight",[1.7,.22,2.2],[.84,2.5,0],M.gold);
  right.parent=root;right.rotation.z=-.15;right.rotation.x=-.1;

  const pageL=box("bookPageL",[1.5,.10,1.95],[-.78,2.64,.02],M.white);
  pageL.parent=root;pageL.rotation.z=.15;
  const pageR=box("bookPageR",[1.5,.10,1.95],[.78,2.64,.02],M.white);
  pageR.parent=root;pageR.rotation.z=-.15;

  const glow=BABYLON.MeshBuilder.CreateTorus("bookGlow",{diameter:4.2,thickness:.18,tessellation:28},scene);
  glow.parent=root;glow.position.y=2.5;glow.rotation.x=Math.PI/2;glow.material=M.markerYellow;

  root.metadata={left,right,pageL,pageR,glow};
  return root;
}

const knowledgeBookPin=createKnowledgeBookPin();
let nearKnowledgeBook=false;

function updateKnowledgeBookPin(){
  const t=performance.now()/1000;
  knowledgeBookPin.position.y=.25+Math.sin(t*2.1)*.18;
  knowledgeBookPin.rotation.y+=.006;
  const pulse=1+Math.sin(t*4)*.07;
  knowledgeBookPin.metadata.glow.scaling.set(pulse,pulse,pulse);
  knowledgeBookPin.metadata.glow.visibility=.55+.45*(.5+.5*Math.sin(t*4.5));
  nearKnowledgeBook=BABYLON.Vector3.Distance(player.root.position,knowledgeBookPin.position)<5;
}

function renderBookPage(){
  const page=bookContent.pages[currentBookPage];
  ui.bookHeading.textContent=page.heading;
  ui.bookBody.textContent=page.body;
  ui.bookProgress.textContent=`หน้า ${currentBookPage+1} / ${bookContent.pages.length}`;
  ui.bookPrev.disabled=currentBookPage===0;
  ui.bookNext.textContent=currentBookPage===bookContent.pages.length-1?"อ่านจบ":"หน้าถัดไป →";

  if(!bookReadState.visited.includes(currentBookPage)){
    bookReadState.visited.push(currentBookPage);
    saveBookState();
  }

  ui.bookReadStatus.textContent=bookReadState.completed
    ?"อ่านครบแล้ว ✓"
    :`อ่านแล้ว ${bookReadState.visited.length}/${bookContent.pages.length} หน้า`;
  ui.bookReadStatus.classList.toggle("complete",bookReadState.completed);
}

function openKnowledgeBook(){
  if(!teacherBriefing263){
    toast("👨‍🏫 กรุณาคุยกับครูและรับภารกิจก่อนศึกษาความรู้หรือทำแบบทดสอบ");
    return;
  }
  currentBookPage=0;
  ui.bookModal.classList.remove("hidden");
  renderBookPage();
}

function completeKnowledgeBook(){
  if(bookReadState.completed) return;
  bookReadState.completed=true;
  score+=20;
  saveBookState();
  saveEpisode();
  updateMission();
  toast("อ่านสมุดความรู้ครบแล้ว +20 คะแนน");
  ui.bookReadStatus.textContent="อ่านครบแล้ว ✓";
  ui.bookReadStatus.classList.add("complete");
}



const EXAM_SAVE_KEY="chanPhanKanStage5ExamV1";
const stageExamQuestions=[
  {q:"เหตุใดจึงมีการทำอิฐและเผาอิฐใช้เองที่สวนบ้านแก้ว?",choices:["เพื่อใช้เป็นอาวุธ","เพื่อประหยัดค่าใช้จ่ายและลดปัญหาการขนส่งวัสดุ","เพื่อส่งออกต่างประเทศเท่านั้น","เพื่อสร้างป้อมทหารฝรั่งเศส"],answer:1,explain:"การทำอิฐใช้เองช่วยประหยัดค่าใช้จ่ายและลดปัญหาการขนส่งวัสดุก่อสร้าง โดยอิฐสวนบ้านแก้วมีสัญลักษณ์ “ส บ ก”"},
  {q:"พระราชกรณียกิจใดเกี่ยวข้องกับภูมิปัญญาท้องถิ่นจันทบุรีในด่านนี้?",choices:["การสร้างทางรถไฟสายแรก","การทำเหมืองแร่ดีบุก","การส่งเสริมและพัฒนาการทอเสื่อจันทบูร","การสร้างเรือรบ"],answer:2,explain:"สมเด็จพระนางเจ้ารำไพพรรณีทรงส่งเสริมและพัฒนาการทอเสื่อจันทบูร ซึ่งเป็นหัตถกรรมสำคัญของจันทบุรี"},
  {q:"สมเด็จพระนางเจ้ารำไพพรรณีทรงมีความสำคัญต่อวังสวนบ้านแก้วอย่างไร?",choices:["ทรงใช้วังสวนบ้านแก้วเป็นสถานที่ประทับและพัฒนาพื้นที่เพื่อการเกษตรและหัตถกรรมท้องถิ่น","ทรงสร้างวังสวนบ้านแก้วเพื่อเป็นฐานทัพฝรั่งเศส","ทรงใช้พื้นที่นี้เป็นท่าเรือสินค้าระหว่างประเทศ","ทรงสร้างพื้นที่นี้เป็นโรงงานอุตสาหกรรมขนาดใหญ่"],answer:0,explain:"สมเด็จพระนางเจ้ารำไพพรรณีทรงใช้สวนบ้านแก้วเป็นที่ประทับ และทรงส่งเสริมการเกษตร การทำอิฐ และหัตถกรรมเสื่อจันทบูรในพื้นที่"}
];

let examState={passed:false,bestScore:0,attempts:0,lastScore:0};
try{
  const saved=JSON.parse(localStorage.getItem(EXAM_SAVE_KEY)||"null");
  if(saved) examState={...examState,...saved};
}catch{}

let examQuestionIndex=0;
let examCorrect=0;
let examSelected=null;
let examConfirmed=false;
let nearExamPin=false;

function saveExamState(){
  localStorage.setItem(EXAM_SAVE_KEY,JSON.stringify(examState));
  updateExamHud();
}

function updateExamHud(){
  if(!ui.examHudStatus) return;
  const card=ui.examHudStatus.closest(".exam-status-card");
  ui.examHudStatus.textContent=examState.passed
    ? `ผ่านแล้ว ${examState.bestScore}%`
    : "ยังไม่ผ่าน";
  card?.classList.toggle("passed",examState.passed);
}

function examPrerequisites(){
  return {
    book:!!bookReadState.completed,
    photos:foundPhotoPoints.size>=photoPoints.length,
    combat:(window.__cpkFruitKills305||0)>=3
  };
}

function createExamPin(){
  const root=new BABYLON.TransformNode("stageExamPin",scene);
  root.position.set(-10,0,-14);

  const base=cylinder("examPedestal",2.4,.6,[0,.3,0],M.stoneDark);
  base.parent=root;

  // ม้วนกระดาษข้อสอบ
  const paper=box("examScroll",[2.8,2.1,.22],[0,2.6,0],M.white);
  paper.parent=root;
  const rollTop=cylinder("examRollTop",.42,3.25,[0,3.66,0],M.gold,[0,0,Math.PI/2]);
  rollTop.parent=root;
  const rollBottom=cylinder("examRollBottom",.42,3.25,[0,1.55,0],M.gold,[0,0,Math.PI/2]);
  rollBottom.parent=root;

  const icon=BABYLON.MeshBuilder.CreatePlane("examIcon",{width:1.75,height:1.45,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene);
  icon.parent=root;icon.position.set(0,2.62,.15);icon.billboardMode=BABYLON.Mesh.BILLBOARDMODE_ALL;
  const tex=new BABYLON.DynamicTexture("examIconTex",{width:512,height:384},scene,true);
  tex.hasAlpha=true;
  const ctx=tex.getContext();
  ctx.clearRect(0,0,512,384);
  ctx.font="bold 220px Arial";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillStyle="#2d5691";ctx.fillText("✓",256,205);tex.update();
  const imat=new BABYLON.StandardMaterial("examIconMat",scene);
  imat.diffuseTexture=tex;imat.opacityTexture=tex;imat.emissiveColor=new BABYLON.Color3(.15,.35,.7);
  imat.disableLighting=true;imat.backFaceCulling=false;icon.material=imat;

  const glow=BABYLON.MeshBuilder.CreateTorus("examGlow",{diameter:4.6,thickness:.20,tessellation:28},scene);
  glow.parent=root;glow.position.y=2.55;glow.rotation.x=Math.PI/2;glow.material=M.markerYellow;

  root.metadata={paper,rollTop,rollBottom,icon,glow};
  return root;
}
const stageExamPin=createExamPin();

function updateExamPin(){
  const t=performance.now()/1000;
  stageExamPin.position.y=.25+Math.sin(t*2.3)*.2;
  stageExamPin.rotation.y+=.007;
  const ready=examPrerequisites();
  const enabled=ready.book&&ready.photos&&ready.combat;
  stageExamPin.metadata.glow.material=examState.passed?M.questBlue:(enabled?M.markerYellow:M.stoneLight);
  stageExamPin.metadata.glow.visibility=enabled||examState.passed ? .55+.45*(.5+.5*Math.sin(t*4.5)) : .25;
  nearExamPin=BABYLON.Vector3.Distance(player.root.position,stageExamPin.position)<5;
}

function renderExamQuestion(){
  const item=stageExamQuestions[examQuestionIndex];
  examSelected=null;examConfirmed=false;
  ui.examProgress.textContent=`ข้อ ${examQuestionIndex+1} / ${stageExamQuestions.length}`;
  ui.examQuestion.textContent=item.q;
  ui.examAnswers.innerHTML="";
  ui.examFeedback.classList.add("hidden");
  ui.examFeedback.textContent="";
  ui.examNext.disabled=true;
  ui.examNext.textContent="ยืนยันคำตอบ";

  item.choices.forEach((choice,index)=>{
    const btn=document.createElement("button");
    btn.className="exam-answer";
    btn.textContent=`${String.fromCharCode(65+index)}. ${choice}`;
    btn.onclick=()=>{
      if(examConfirmed)return;
      examSelected=index;
      [...ui.examAnswers.children].forEach(x=>x.classList.remove("selected"));
      btn.classList.add("selected");
      ui.examNext.disabled=false;
    };
    ui.examAnswers.appendChild(btn);
  });
}

function openStageExam(){
  if(!teacherBriefing263){
    toast("👨‍🏫 กรุณาคุยกับครูและรับภารกิจก่อนศึกษาความรู้หรือทำแบบทดสอบ");
    return;
  }
  const req=examPrerequisites();
  if(!req.book||!req.photos||!req.combat){
    const missing=[];
    if(!req.book)missing.push("อ่านสมุดความรู้ให้ครบ");
    if(!req.photos)missing.push(`ดูภาพสถานที่จริงให้ครบ ${photoPoints.length} จุด`);
    if(!req.combat)missing.push("กำจัดผลไม้เดินได้ให้ครบ 3 ตัว");
    toast(`ยังสอบไม่ได้: ${missing.join(" และ ")}`);
    return;
  }
  document.body.classList.add("exam-open178");
  examQuestionIndex=0;examCorrect=0;
  ui.quizModal.classList.remove("hidden");
  renderExamQuestion();
}


// Build 260 — FINAL JOURNEY REPORT
// ดึงคะแนนแบบทดสอบที่บันทึกไว้จากทั้งเกม และสร้างหน้าสรุปสำหรับนักเรียนแคปส่งครู
function buildFinalJourneyReport260(currentPercent){
  let main={};
  try{main=JSON.parse(localStorage.getItem(SAVE_KEY)||"{}")||{};}catch{}
  const progress=main.progress||{};
  const scores={...(progress.scores||{})};

  // ด่าน 7 ใช้ผลสอบล่าสุดที่เพิ่งผ่านเสมอ
  scores["7"]=currentPercent;

  // รองรับ build เก่าที่เคยเก็บด่าน 7 ด้วย index 3 โดยไม่ให้ทับคะแนนด่านอื่น
  const stageNames=[
    "ค่ายเนินวง","ป้อมไพรีพินาศ","คุกขี้ไก่","ตึกแดง",
    "ค่ายตากสิน","โรงเรียนเบญจมราชูทิศ","วังสวนบ้านแก้ว"
  ];

  // คะแนนแต่ละด่านเป็นร้อยละ จึงแปลงกลับเป็นจำนวนข้อจากจำนวนข้อสอบที่ตรวจพบ/มาตรฐาน 3 ข้อ
  const perStage=[];
  for(let stage=1;stage<=7;stage++){
    let pct=Number(scores[String(stage)]);
    if(stage===7)pct=currentPercent;
    if(!Number.isFinite(pct)) pct=null;
    const questionCount=stage===6?2:(stage===7?stageExamQuestions.length:3); // Build 290: 15 + 2 + 3 = 20 questions
    const correct=pct===null?null:Math.max(0,Math.min(questionCount,Math.round((pct/100)*questionCount)));
    perStage.push({stage,name:stageNames[stage-1],pct,questionCount,correct});
  }

  const available=perStage.filter(x=>x.pct!==null);
  const totalQuestions=available.reduce((s,x)=>s+x.questionCount,0);
  const totalCorrect=available.reduce((s,x)=>s+x.correct,0);
  const overall=totalQuestions?Math.round(totalCorrect/totalQuestions*100):currentPercent;

  const completedRaw=Array.isArray(progress.completed)?progress.completed:[];
  const passedCount=Math.max(
    available.filter(x=>x.pct>=70).length,
    Math.min(7,completedRaw.length)
  );

  const name=[student.firstName,student.lastName].filter(Boolean).join(" ")||"นักสำรวจ";
  ui.reportStudentName.textContent=name;
  ui.reportStudentRoom.textContent=student.room||"ม.3";
  ui.reportStudentNo.textContent=student.number||"-";
  ui.reportExamTotal.textContent=`${totalCorrect} / ${totalQuestions}`;
  ui.reportExamPercent.textContent=`${overall}%`;
  ui.reportPassedStages.textContent=`${Math.max(passedCount,7)} / 7`;
  ui.reportGameScore.textContent=String(Math.max(Number(progress.totalScore)||0,score));

  let praise,level;
  if(overall>=90){level="ยอดเยี่ยม";praise="ยอดเยี่ยมมาก! คุณเรียนรู้และใช้หลักฐานทางประวัติศาสตร์ได้อย่างโดดเด่น ครูภูมิใจในความตั้งใจของคุณ";}
  else if(overall>=80){level="ดีเยี่ยม";praise="ดีเยี่ยม! คุณผ่านการเดินทางทั้ง 7 ด่านด้วยความตั้งใจ และมีความเข้าใจประวัติศาสตร์จันทบุรีเป็นอย่างดี";}
  else if(overall>=70){level="ดีมาก";praise="ทำได้ดีมาก! ความพยายามของคุณพามาถึงด่านสุดท้ายแล้ว ขอให้รักษาความอยากรู้อยากเห็นและเรียนรู้ต่อไป";}
  else {level="สำเร็จภารกิจ";praise="ยินดีด้วยที่เดินทางมาถึงด่านสุดท้าย! ทุกความพยายามคือการเรียนรู้ ลองทบทวนหลักฐานอีกครั้งเพื่อพัฒนาคะแนนให้สูงขึ้น";}
  ui.reportLevel.textContent=level;
  ui.finalPraise.textContent=praise;

  ui.reportStageGrid.innerHTML="";
  perStage.forEach(x=>{
    const card=document.createElement("div");
    card.className="final-stage-item "+(x.pct!==null&&x.pct>=70?"passed":"");
    const result=x.pct===null?"บันทึกคะแนนเดิมไม่พบ":`${x.correct}/${x.questionCount} · ${Math.round(x.pct)}%`;
    card.innerHTML=`<span>ด่าน ${x.stage}</span><b>${x.name}</b><small>${result}</small>`;
    ui.reportStageGrid.appendChild(card);
  });

  // บันทึก snapshot สรุปผลไว้ใน localStorage เพื่อให้คะแนนไม่หายเมื่อกลับเมนู
  try{
    main.progress=main.progress||{};
    main.progress.scores=main.progress.scores||{};
    main.progress.scores["7"]=currentPercent;
    main.progress.finalReport={
      student:{firstName:student.firstName,lastName:student.lastName,room:student.room,number:student.number},
      totalCorrect,totalQuestions,overall,gameScore:Math.max(Number(progress.totalScore)||0,score),
      generatedAt:new Date().toISOString()
    };
    localStorage.setItem(SAVE_KEY,JSON.stringify(main));
  }catch(error){console.warn("final report save",error);}
}

function finishStageExam(){
  const percent=Math.round((examCorrect/stageExamQuestions.length)*100);
  examState.attempts++;
  examState.lastScore=percent;
  examState.bestScore=Math.max(examState.bestScore,percent);
  const passed=true; // Build 316: post-test is completed once; preserve actual score without forced retry
  if(passed) examState.passed=true;
  saveExamState();

  if(passed){
    const bonus=100;
    score+=bonus;
    quest=4;
    saveEpisode();

    try{
      const main=JSON.parse(localStorage.getItem(SAVE_KEY)||"null")||{};
      main.progress=main.progress||{};
      main.progress.completed=Array.isArray(main.progress.completed)?main.progress.completed:[];
      // Build 290 — Stage 7 must save as Stage 7 (old copied code incorrectly overwrote Stage 3)
      if(!main.progress.completed.includes(7)) main.progress.completed.push(7);
      main.progress.unlocked=Math.max(main.progress.unlocked||1,7);
      main.progress.currentStage=7;
      main.progress.scores=main.progress.scores||{};
      main.progress.scores["7"]=percent;
      main.progress.examAttempts=main.progress.examAttempts||{};
      main.progress.examAttempts["7"]=examState.attempts;
      main.progress.totalScore=Math.max(main.progress.totalScore||0,score);
      main.updatedAt=new Date().toISOString();
      localStorage.setItem(SAVE_KEY,JSON.stringify(main));
    }catch(error){console.warn(error)}

    updateMission();
    ui.quizModal.classList.add("hidden");
    document.body.classList.remove("exam-open178");
    buildFinalJourneyReport260(percent);
    ui.completeModal.classList.remove("hidden");
    window.GameSFX296?.playCelebration?.();
    toast("🏆 ยินดีด้วย! คุณผ่านด่านสุดท้ายและจบภารกิจจันท์ผ่านกาลแล้ว");
  }else{
    ui.examFeedback.textContent=`ได้ ${percent}% ยังไม่ผ่านเกณฑ์ 70% กรุณาทบทวนเนื้อหาแล้วสอบใหม่`;
    ui.examFeedback.classList.remove("hidden");
    ui.examNext.textContent="เริ่มสอบใหม่";
    ui.examNext.disabled=false;
    examConfirmed=true;
    ui.examNext.onclick=()=>{
      examQuestionIndex=0;examCorrect=0;
      ui.examNext.onclick=handleExamNext;
      renderExamQuestion();
    };
  }
}

function handleExamNext(){
  const item=stageExamQuestions[examQuestionIndex];
  if(!examConfirmed){
    if(examSelected===null)return;
    examConfirmed=true;
    const buttons=[...ui.examAnswers.children];
    buttons.forEach((btn,i)=>{
      if(i===item.answer)btn.classList.add("correct");
      else if(i===examSelected)btn.classList.add("wrong");
      btn.disabled=true;
    });
    if(examSelected===item.answer)examCorrect++;
    ui.examFeedback.textContent=(examSelected===item.answer?"ถูกต้อง — ":"ยังไม่ถูก — ")+item.explain;
    ui.examFeedback.classList.remove("hidden");
    ui.examNext.textContent=examQuestionIndex===stageExamQuestions.length-1?"ดูผลสอบ":"ข้อถัดไป";
    return;
  }

  if(examQuestionIndex<stageExamQuestions.length-1){
    examQuestionIndex++;
    renderExamQuestion();
  }else{
    finishStageExam();
  }
}

const camera=new BABYLON.ArcRotateCamera("camera",Math.PI/2,1.1,18,new BABYLON.Vector3(0,4.7,30),scene);
camera.attachControl(canvas,true);
camera.lowerRadiusLimit=9;camera.upperRadiusLimit=24;
camera.lowerBetaLimit=.65;camera.upperBetaLimit=1.4;
camera.wheelPrecision=45;camera.panningSensibility=0;camera.inertia=.72;
camera.inputs.attached.pointers.buttons=[0,1,2];

const keys={};
let playing=false;
let mobileMoveX=0;
let mobileMoveY=0;
let mobileRunActive=false;
let verticalVelocity=0;
let isGrounded=true;
window.addEventListener("keydown",e=>{
  const k=e.key.toLowerCase();
  if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(k)) e.preventDefault();
  keys[k]=true;
  if((k==="e"||e.code==="KeyE")&&!e.repeat) interact();
},{passive:false});
window.addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);
window.addEventListener("blur",()=>Object.keys(keys).forEach(k=>keys[k]=false));
canvas.addEventListener("pointerdown",()=>canvas.focus());

// Build 263 — ทุกครั้งที่เข้าด่าน ต้องคุยกับครูก่อนเริ่มสำรวจ
let teacherBriefing263=false;
let quest=0,score=0,nearTeacher=false,nearCannon=false;
try{
  const p=JSON.parse(localStorage.getItem(EPISODE_KEY)||"null");
  if(p){quest=p.quest||0;score=p.score||0;}
}catch{}

function saveEpisode(){
  localStorage.setItem(EPISODE_KEY,JSON.stringify({quest,score}));
  try{
    const main=JSON.parse(localStorage.getItem(SAVE_KEY)||"null");
    if(main){
      main.progress=main.progress||{};
      main.progress.currentStage=1;
      main.progress.totalScore=Math.max(main.progress.totalScore||0,score);
      main.updatedAt=new Date().toISOString();
      localStorage.setItem(SAVE_KEY,JSON.stringify(main));
    }
  }catch{}
}
function toast(text){
  ui.toast.textContent=text;ui.toast.classList.remove("hidden");
  clearTimeout(toast.t);toast.t=setTimeout(()=>ui.toast.classList.add("hidden"),2000);
}
function updateMission(){
  const missions=[
    "เดินไปพูดคุยกับครูนิรันต์",
    "สำรวจตึกแดง หนังสือ และภาพจริง",
    "อ่านสมุดความรู้และดูภาพจริง 4 จุดให้ครบ",
    "ไปยังหมุดม้วนกระดาษเพื่อทำแบบทดสอบ",
    "สอบผ่านแล้ว — ปลดล็อกด่านถัดไป"
  ];
  ui.missionText.textContent=missions[quest]||missions[4];
  ui.missionBar.style.width=`${Math.min(quest,4)*25}%`;
  ui.score.textContent=score;
}
function setDialog(text,buttonText,action){
  if(typeof text==="string" && text.includes('class="teacher-mission264"')){
    ui.dialogText.innerHTML=text;
  }else{
    ui.dialogText.textContent=text;
  }
  ui.dialogPrimary.textContent=buttonText;
  ui.dialogPrimary.onclick=action;
  ui.dialogModal.classList.remove("hidden");
}
function interact(){
  if(!playing)return;
  if(nearTeacher){
    teacherBriefing263=true;
    turnTeacherTowardPlayer();
    if(quest===0){
      setDialog(`<div class="teacher-mission264">
<div class="mission-intro264">ยินดีต้อนรับสู่ <b>วังสวนบ้านแก้ว</b> นักสำรวจทุกคน ก่อนเริ่มเล่นด่านนี้ นักเรียนต้องรับภารกิจจากครูและทำตามขั้นตอนให้ครบ</div>
<div class="mission-item264"><b>ภารกิจที่ 1 — สำรวจพื้นที่วังสวนบ้านแก้ว</b><span>เดินสำรวจประตู ป้อม แนวกำแพง และจุดสำคัญต่าง ๆ เพื่อทำความเข้าใจลักษณะของสถานที่</span></div>
<div class="mission-item264"><b>ภารกิจที่ 2 — ศึกษาสมุดความรู้</b><span>ค้นหาหมุดความรู้และอ่านประวัติ ความเป็นมา เหตุผลในการสร้าง และความสำคัญของวังสวนบ้านแก้วให้ครบ</span></div>
<div class="mission-item264"><b>ภารกิจที่ 3 — สำรวจหมุดภาพสถานที่จริง</b><span>ค้นหาหมุดภาพ เปิดดูภาพจริง และเปรียบเทียบกับฉากจำลอง 3 มิติ เพื่อสังเกตรายละเอียดของสถานที่</span></div>
<div class="mission-item264"><b>ภารกิจที่ 4 — ตามหาหลักฐานสำคัญ</b><span>สำรวจจุดต่าง ๆ และเก็บข้อมูลหรือหลักฐานที่เกมกำหนด เพราะข้อมูลเหล่านี้จะช่วยในการตอบคำถาม</span></div>
<div class="mission-item264"><b>ภารกิจที่ 5 — รับอาวุธและกำจัดผลไม้เดินได้</b><span>เมื่อได้รับอาวุธ ให้ตามหาผลไม้เดินได้ โจมตีจนพลังลดลง และตอบคำถามประวัติศาสตร์ให้ถูกต้องเพื่อกำจัดมัน</span></div>
<div class="mission-item264"><b>ภารกิจที่ 6 — ใช้ความรู้ตอบคำถาม</b><span>คำถามระหว่างภารกิจเกี่ยวข้องกับสมุดความรู้ ภาพจริง และสถานที่ในด่าน จึงควรอ่านและสังเกตให้ละเอียด</span></div>
<div class="mission-item264"><b>ภารกิจที่ 7 — ทำแบบทดสอบประจำด่าน</b><span>เมื่อศึกษาความรู้และทำภารกิจครบแล้ว ให้ไปยังจุดแบบทดสอบและตอบคำถามให้ผ่านเกณฑ์ที่กำหนด</span></div>
<div class="mission-item264"><b>ภารกิจที่ 8 — ผ่านด่านและเดินทางต่อ</b><span>เมื่อทำแบบทดสอบผ่าน ระบบจะบันทึกคะแนนและปลดล็อกด่านถัดไป</span></div>
<div class="mission-tip264">💡 อย่ารีบทำแบบทดสอบ สำรวจ อ่านข้อมูล และดูภาพจริงให้ครบ เพราะทุกอย่างในด่านคือเบาะแสสำหรับคำตอบ</div>
<div class="mission-ready264">พร้อมแล้ว กด <b>“รับภารกิจ”</b> แล้วเริ่มสำรวจได้เลยครับ</div>
</div>`,"รับภารกิจ",()=>{
        quest=1;score+=50;saveEpisode();updateMission();setTeacherQuestMarker("question");setTeacherMapPinState("question");ui.dialogModal.classList.add("hidden");toast("รับภารกิจแล้ว +50 คะแนน");setTimeout(turnTeacherBackToFort,450);
      });
    }else{
      setDialog(`<div class="teacher-mission264">
<div class="mission-intro264">ยินดีต้อนรับกลับสู่ <b>วังสวนบ้านแก้ว</b> ก่อนเริ่มสำรวจรอบนี้ นักเรียนต้องทบทวนภารกิจจากครูให้ครบก่อน</div>
<div class="mission-item264"><b>ภารกิจที่ 1 — สำรวจพื้นที่วังสวนบ้านแก้ว</b><span>เดินสำรวจประตู ป้อม แนวกำแพง และจุดสำคัญต่าง ๆ เพื่อทำความเข้าใจลักษณะของสถานที่</span></div>
<div class="mission-item264"><b>ภารกิจที่ 2 — ศึกษาสมุดความรู้</b><span>ค้นหาหมุดความรู้และอ่านประวัติ ความเป็นมา เหตุผลในการสร้าง และความสำคัญของวังสวนบ้านแก้วให้ครบ</span></div>
<div class="mission-item264"><b>ภารกิจที่ 3 — สำรวจหมุดภาพสถานที่จริง</b><span>ค้นหาหมุดภาพ เปิดดูภาพจริง และเปรียบเทียบกับฉากจำลอง 3 มิติ เพื่อสังเกตรายละเอียดของสถานที่</span></div>
<div class="mission-item264"><b>ภารกิจที่ 4 — ตามหาหลักฐานสำคัญ</b><span>สำรวจจุดต่าง ๆ และเก็บข้อมูลหรือหลักฐานที่เกมกำหนด เพราะข้อมูลเหล่านี้จะช่วยในการตอบคำถาม</span></div>
<div class="mission-item264"><b>ภารกิจที่ 5 — รับอาวุธและกำจัดผลไม้เดินได้</b><span>เมื่อได้รับอาวุธ ให้ตามหาผลไม้เดินได้ โจมตีจนพลังลดลง และตอบคำถามประวัติศาสตร์ให้ถูกต้องเพื่อกำจัดมัน</span></div>
<div class="mission-item264"><b>ภารกิจที่ 6 — ใช้ความรู้ตอบคำถาม</b><span>คำถามระหว่างภารกิจเกี่ยวข้องกับสมุดความรู้ ภาพจริง และสถานที่ในด่าน จึงควรอ่านและสังเกตให้ละเอียด</span></div>
<div class="mission-item264"><b>ภารกิจที่ 7 — ทำแบบทดสอบประจำด่าน</b><span>เมื่อศึกษาความรู้และทำภารกิจครบแล้ว ให้ไปยังจุดแบบทดสอบและตอบคำถามให้ผ่านเกณฑ์ที่กำหนด</span></div>
<div class="mission-item264"><b>ภารกิจที่ 8 — ผ่านด่านและเดินทางต่อ</b><span>เมื่อทำแบบทดสอบผ่าน ระบบจะบันทึกคะแนนและปลดล็อกด่านถัดไป</span></div>
<div class="mission-tip264">💡 อย่ารีบทำแบบทดสอบ สำรวจ อ่านข้อมูล และดูภาพจริงให้ครบ เพราะทุกอย่างในด่านคือเบาะแสสำหรับคำตอบ</div>
<div class="mission-ready264">ทบทวนครบแล้ว กด <b>“เริ่มสำรวจ”</b> เพื่อเริ่มภารกิจในรอบนี้ได้เลยครับ</div>
</div>`,"เริ่มสำรวจ",()=>{
        ui.dialogModal.classList.add("hidden");
        setTimeout(turnTeacherBackToFort,350);
      });
    }
  }

  if(!teacherBriefing263){
    toast("👨‍🏫 เด็ก ๆ ต้องคุยกับครูและรับภารกิจก่อน จึงจะเล่นเกมหรือศึกษาความรู้ในด่านนี้ได้");
    return;
  }
else if(nearExamPin){
    openStageExam();
  }else if(nearKnowledgeBook){
    openKnowledgeBook();
  }else if(nearPhotoPin){
    openPhotoPoint(activePhotoPin);
  }
}
ui.dialogClose.onclick=()=>{
  ui.dialogModal.classList.add("hidden");
  setTimeout(turnTeacherBackToFort,350);
};
ui.closeInfo.onclick=()=>ui.infoModal.classList.add("hidden");
ui.openQuiz.onclick=()=>{ ui.infoModal.classList.add("hidden"); };
ui.closeQuiz.onclick=()=>{
  ui.quizModal.classList.add("hidden");
  document.body.classList.remove("exam-open178");
};
ui.examNext.onclick=handleExamNext;
ui.closePhoto.onclick=()=>ui.photoModal.classList.add("hidden");
ui.closeBook.onclick=()=>ui.bookModal.classList.add("hidden");
ui.bookPrev.onclick=()=>{
  if(currentBookPage>0){
    currentBookPage--;
    renderBookPage();
  }
};
ui.bookNext.onclick=()=>{
  if(currentBookPage<bookContent.pages.length-1){
    currentBookPage++;
    renderBookPage();
  }else{
    completeKnowledgeBook();
    renderBookPage();
    // Build 076: เมื่อกด "อ่านครบแล้ว" ให้ปิดสมุดทันที
    ui.bookModal.classList.add("hidden");
    toast("อ่านสมุดความรู้ครบแล้ว ✓");
    showClaimStaff096();
  }
};

ui.backToMain.onclick=()=>location.href="../../index.html?resumeMusic=1";
ui.exploreMore.onclick=()=>ui.completeModal.classList.add("hidden");
ui.menuButton.onclick=()=>location.href="../../index.html?resumeMusic=1";
ui.mobileAction.onclick=interact;





// Build 112: กระโดดบนคอมด้วย Space หรือ Tab
function triggerJump096(){
  if(!playing)return;
  if(isGrounded){
    verticalVelocity=7.2;
    isGrounded=false;
    window.GameSFX296?.play("jump");
  }
}
window.addEventListener("keydown",e=>{
  if(e.repeat)return;
  if(e.code==="Space" || e.code==="Tab"){
    e.preventDefault();
    triggerJump096();
  }
});


// Build 112 — mobile viewport/orientation refresh
function refreshMobileViewport097(){
  document.documentElement.style.setProperty("--app-height",window.innerHeight+"px");
  try{engine.resize()}catch(e){}
}
window.addEventListener("resize",refreshMobileViewport097,{passive:true});
window.addEventListener("orientationchange",()=>{
  setTimeout(refreshMobileViewport097,150);
  setTimeout(refreshMobileViewport097,500);
},{passive:true});
if(window.visualViewport)visualViewport.addEventListener("resize",refreshMobileViewport097,{passive:true});

// =========================================================
// Build 112 — mobile fullscreen + landscape launcher
// =========================================================
const mobileLaunchGate098=document.getElementById("mobileLaunchGate");
const mobileLaunchButton098=document.getElementById("mobileLaunchButton");
const mobileLaunchHint098=document.getElementById("mobileLaunchHint");

function isTouchDevice098(){
  return (window.matchMedia&&window.matchMedia("(pointer:coarse)").matches) ||
         ("ontouchstart" in window) || navigator.maxTouchPoints>0;
}

async function requestMobileFullscreen098(){
  const target=document.documentElement;
  try{
    if(!document.fullscreenElement){
      if(target.requestFullscreen) await target.requestFullscreen({navigationUI:"hide"});
      else if(target.webkitRequestFullscreen) await target.webkitRequestFullscreen();
    }
  }catch(e){
    // Safari/iOS may reject fullscreen; continue with viewport mode.
  }

  try{
    if(screen.orientation && screen.orientation.lock){
      await screen.orientation.lock("landscape");
    }
  }catch(e){
    // Not supported on iOS Safari or browser policy; user can rotate after pressing.
  }
}

function resetMobileTouchLayers098(){
  document.body.classList.add("mobile-landscape-ready");
  document.body.classList.remove("mobile-launching");

  // Force all control hit areas to recalculate after rotate/fullscreen.
  if(ui && ui.mobileControls){
    ui.mobileControls.style.pointerEvents="none";
    void ui.mobileControls.offsetHeight;
    ui.mobileControls.style.pointerEvents="";
  }

  refreshMobileViewport097?.();
  try{engine.resize()}catch(e){}

  // Ensure camera look area is above canvas but below action buttons.
  if(ui?.lookZone){
    ui.lookZone.style.pointerEvents="auto";
    ui.lookZone.style.touchAction="none";
  }
  if(ui?.joystickZone){
    ui.joystickZone.style.pointerEvents="auto";
  }
}

let mobileLaunchStarted098=false;
async function startMobileLandscape098(){
  if(mobileLaunchStarted098)return;
  mobileLaunchStarted098=true;
  document.body.classList.add("mobile-launching");
  if(mobileLaunchButton098){
    mobileLaunchButton098.disabled=true;
    mobileLaunchButton098.textContent="กำลังเข้าโหมดเกม...";
  }

  await requestMobileFullscreen098();

  // Let browser settle the orientation/viewport before exposing controls.
  setTimeout(()=>{
    if(mobileLaunchGate098) mobileLaunchGate098.classList.add("hidden");
    resetMobileTouchLayers098();
  },260);

  setTimeout(resetMobileTouchLayers098,650);
  setTimeout(resetMobileTouchLayers098,1200);
}

if(mobileLaunchButton098){
  mobileLaunchButton098.addEventListener("click",startMobileLandscape098);
  mobileLaunchButton098.addEventListener("touchend",e=>{
    e.preventDefault();
    startMobileLandscape098();
  },{passive:false});
}

// Show launcher only on phones/tablets.
window.addEventListener("DOMContentLoaded",()=>{
  if(window.__cpkContinueMobile302&&isTouchDevice098()){
    mobileLaunchGate098?.classList.add("hidden");
    document.body.classList.add("mobile-landscape-ready");
    setTimeout(resetMobileTouchLayers098,100);
  }else if(isTouchDevice098()){
    mobileLaunchGate098?.classList.remove("hidden");
  }else{
    mobileLaunchGate098?.classList.add("hidden");
  }
});

// Any later orientation change gets a hard UI/engine refresh.
window.addEventListener("orientationchange",()=>{
  setTimeout(resetMobileTouchLayers098,180);
  setTimeout(resetMobileTouchLayers098,650);
},{passive:true});

if(screen.orientation){
  try{
    screen.orientation.addEventListener("change",()=>{
      setTimeout(resetMobileTouchLayers098,120);
      setTimeout(resetMobileTouchLayers098,520);
    });
  }catch(e){}
}

document.addEventListener("fullscreenchange",()=>{
  setTimeout(resetMobileTouchLayers098,120);
});
document.addEventListener("webkitfullscreenchange",()=>{
  setTimeout(resetMobileTouchLayers098,120);
});


// =========================================================
// Build 112 — TRUE MULTI-TOUCH CAMERA
// จอยซ้ายและการหมุนกล้องขวาทำงานพร้อมกันได้
// =========================================================
// Build 112 — FULL-SCREEN TWO-THUMB CAMERA
// นิ้วซ้ายกดจอยเดินค้าง + นิ้วอีกข้างลากหมุนได้ทั่วฉาก 3D
// ไม่มี dead-zone รอบตัวละคร
// =========================================================
const mobileCamera102={
  touchId:null,
  x:0,
  y:0
};

function gameplayReady102(){
  try{
    if(!playing)return false;
  }catch(e){return false;}

  const gate=document.getElementById("mobileLaunchGate");
  if(gate && !gate.classList.contains("hidden"))return false;

  // Only block camera while a real modal/overlay is open.
  if(document.querySelector(".modal:not(.hidden),.overlay:not(.hidden)"))return false;
  return true;
}

function touchIsOnControl102(x,y){
  const el=document.elementFromPoint(x,y);
  if(!el || !el.closest)return false;

  // IMPORTANT: HUD cards/minimap are NOT protected anymore.
  // A camera drag may start on top of them because they are non-interactive.
  // Only actual controls/buttons are excluded.
  return !!el.closest(
    ".joystick-zone,.mobile-actions,"+
    "#tgAttack096,#tgAttack097,#tgAttack098,#tgAttack099,#tgAttack100,#tgAttack101,#tgAttack102,"+
    ".menu-button,button,a,input,select,textarea,label,"+
    ".modal,.overlay,.mobile-launch-gate"
  );
}

function rotateCamera102(x,y){
  const dx=x-mobileCamera102.x;
  const dy=y-mobileCamera102.y;

  camera.alpha-=dx*.0125;
  camera.beta=Math.max(
    camera.lowerBetaLimit,
    Math.min(camera.upperBetaLimit,camera.beta+dy*.0085)
  );

  mobileCamera102.x=x;
  mobileCamera102.y=y;
}

// Capture globally, independent of the joystick finger.
// The joystick's own touch handlers stop propagation for the left thumb.
// A second finger anywhere else on the 3D view becomes the camera finger.
document.addEventListener("touchstart",e=>{
  if(!gameplayReady102())return;

  for(const t of e.changedTouches){
    if(mobileCamera102.touchId!==null)break;
    if(touchIsOnControl102(t.clientX,t.clientY))continue;

    mobileCamera102.touchId=t.identifier;
    mobileCamera102.x=t.clientX;
    mobileCamera102.y=t.clientY;
  }

  if(mobileCamera102.touchId!==null)e.preventDefault();
},{capture:true,passive:false});

document.addEventListener("touchmove",e=>{
  if(!gameplayReady102()){
    mobileCamera102.touchId=null;
    return;
  }

  let handled=false;
  for(const t of e.changedTouches){
    if(t.identifier===mobileCamera102.touchId){
      rotateCamera102(t.clientX,t.clientY);
      handled=true;
      break;
    }
  }
  if(handled)e.preventDefault();
},{capture:true,passive:false});

function releaseCameraTouch102(e){
  for(const t of e.changedTouches){
    if(t.identifier===mobileCamera102.touchId){
      mobileCamera102.touchId=null;
      break;
    }
  }
}
document.addEventListener("touchend",releaseCameraTouch102,{capture:true,passive:false});
document.addEventListener("touchcancel",releaseCameraTouch102,{capture:true,passive:false});

window.addEventListener("blur",()=>mobileCamera102.touchId=null);
window.addEventListener("orientationchange",()=>mobileCamera102.touchId=null,{passive:true});

// Pointer fallback only when browser does not emit Touch Events.
let cameraPointer102=null;
let cameraPointerX102=0,cameraPointerY102=0;

document.addEventListener("pointerdown",e=>{
  if(e.pointerType!=="touch" && e.pointerType!=="pen")return;
  if("ontouchstart" in window)return; // avoid duplicate stream
  if(!gameplayReady102())return;
  if(touchIsOnControl102(e.clientX,e.clientY))return;

  cameraPointer102=e.pointerId;
  cameraPointerX102=e.clientX;
  cameraPointerY102=e.clientY;
},{capture:true,passive:false});

document.addEventListener("pointermove",e=>{
  if(e.pointerId!==cameraPointer102)return;
  const dx=e.clientX-cameraPointerX102;
  const dy=e.clientY-cameraPointerY102;
  camera.alpha-=dx*.0125;
  camera.beta=Math.max(
    camera.lowerBetaLimit,
    Math.min(camera.upperBetaLimit,camera.beta+dy*.0085)
  );
  cameraPointerX102=e.clientX;
  cameraPointerY102=e.clientY;
  e.preventDefault();
},{capture:true,passive:false});

document.addEventListener("pointerup",e=>{
  if(e.pointerId===cameraPointer102)cameraPointer102=null;
},{capture:true,passive:false});
document.addEventListener("pointercancel",e=>{
  if(e.pointerId===cameraPointer102)cameraPointer102=null;
},{capture:true,passive:false});

function setupMobileControls(){
  if(!isTouchDevice) return;
  ui.mobileControls.classList.remove("hidden");

  let joyPointer=null;
  const maxRadius=42;

  const updateJoystick=(clientX,clientY)=>{
    const rect=ui.joystickZone.getBoundingClientRect();
    const centerX=rect.left+rect.width/2;
    const centerY=rect.top+rect.height/2-12;
    let dx=clientX-centerX;
    let dy=clientY-centerY;
    const length=Math.hypot(dx,dy);
    if(length>maxRadius){
      dx=dx/length*maxRadius;
      dy=dy/length*maxRadius;
    }
    mobileMoveX=dx/maxRadius;
    mobileMoveY=-dy/maxRadius;
    ui.joystickKnob.style.transform=`translate(${dx}px,${dy}px)`;
    ui.joystickKnob.classList.add("active");
  };

  const resetJoystick=()=>{
    joyPointer=null;
    mobileMoveX=0;
    mobileMoveY=0;
    ui.joystickKnob.style.transform="translate(0,0)";
    ui.joystickKnob.classList.remove("active");
  };

  ui.joystickZone.addEventListener("pointerdown",e=>{
    joyPointer=e.pointerId;
    try{ui.joystickZone.setPointerCapture(e.pointerId)}catch(_){}
    updateJoystick(e.clientX,e.clientY);
    e.preventDefault();
    e.stopPropagation();
  },{passive:false});

  ui.joystickZone.addEventListener("pointermove",e=>{
    if(e.pointerId===joyPointer){
      updateJoystick(e.clientX,e.clientY);
      e.preventDefault();
      e.stopPropagation();
    }
  },{passive:false});

  ui.joystickZone.addEventListener("pointerup",resetJoystick,{passive:false});
  ui.joystickZone.addEventListener("pointercancel",resetJoystick,{passive:false});
  ui.joystickZone.addEventListener("lostpointercapture",resetJoystick);

  // Build 112: touch fallback for iOS/iPad joystick
  let joyTouchId102=null;
  ui.joystickZone.addEventListener("touchstart",e=>{
    if(joyTouchId102!==null)return;
    const t=e.changedTouches[0];
    if(!t)return;
    joyTouchId102=t.identifier;
    updateJoystick(t.clientX,t.clientY);
    e.preventDefault();
    e.stopPropagation();
  },{passive:false});

  ui.joystickZone.addEventListener("touchmove",e=>{
    for(const t of e.changedTouches){
      if(t.identifier===joyTouchId102){
        updateJoystick(t.clientX,t.clientY);
        e.preventDefault();
        e.stopPropagation();
        break;
      }
    }
  },{passive:false});

  const endJoyTouch102=e=>{
    for(const t of e.changedTouches){
      if(t.identifier===joyTouchId102){
        joyTouchId102=null;
        resetJoystick();
        break;
      }
    }
  };
  ui.joystickZone.addEventListener("touchend",endJoyTouch102,{passive:false});
  ui.joystickZone.addEventListener("touchcancel",e=>{
    joyTouchId102=null;
    resetJoystick();
  },{passive:false});

  // Build 112: old lookZone system disabled.
  // Camera is controlled by the second finger globally.

  const runOn=e=>{mobileRunActive=true;e.preventDefault()};
  const runOff=e=>{mobileRunActive=false;e.preventDefault()};
  ui.mobileRun.addEventListener("pointerdown",runOn);
  ui.mobileRun.addEventListener("pointerup",runOff);
  ui.mobileRun.addEventListener("pointercancel",runOff);

  ui.mobileJump.addEventListener("pointerdown",e=>{
    triggerJump096();
    e.preventDefault();
  });
}

function clampWorld(pos){
  pos.x=Math.max(-60,Math.min(60,pos.x));
  pos.z=Math.max(-60,Math.min(62,pos.z));
}
const campObstacles=[
  // ป้อมอิฐแดงด้านซ้ายหลัง
  {minX:-50,maxX:-13,minZ:-38,maxZ:-26},
  // อาคารสีแดง/ส้มหลังคาจั่วฝั่งซ้าย — หมุนหน้าเข้าหาลานแล้ว
  {minX:-43,maxX:-23,minZ:-12,maxZ:22},
  // อาคารสีเหลืองด้านขวาหลัง
  {minX:16,maxX:46,minZ:-37,maxZ:-19},
  // ฐานพระบรมราชานุสาวรีย์เท่านั้น
  {minX:-3.8,maxX:3.8,minZ:-27.6,maxZ:-20.0}
];
function resolveTuekCollision(previousPosition){
  const p=player.root.position;
  for(const o of campObstacles){
    if(p.x>o.minX&&p.x<o.maxX&&p.z>o.minZ&&p.z<o.maxZ){
      p.x=previousPosition.x;p.z=previousPosition.z;break;
    }
  }
}

function update(){
  if(!playing)return;
  const dt=Math.min(engine.getDeltaTime()/1000,.04);

  // Build 285 — isolate optional systems so runtime errors cannot freeze movement/rendering
  try{updateNpcIdle(dt);}catch(error){console.warn("Stage7 NPC update",error);}
  try{updateEnvironmentAnimation();}catch(error){console.warn("Stage7 environment update",error);}
  try{drawMiniMap();}catch(error){console.warn("Stage7 minimap update",error);}

  if(teacherTurning){
    const diff=normalizeAngle(teacherTargetRotation-teacher.root.rotation.y);
    teacher.root.rotation.y+=diff*Math.min(1,dt*5.2);
    if(Math.abs(diff)<.02){
      teacher.root.rotation.y=teacherTargetRotation;
      teacherTurning=false;
    }
  }
  const running=keys.shift||mobileRunActive;
  const speed=(running?9.2:5.7)*dt;

  const forward=camera.target.subtract(camera.position);forward.y=0;forward.normalize();
  // Build 008: แกนขวาของกล้องที่ถูกต้อง
  const right=BABYLON.Vector3.Cross(BABYLON.Axis.Y,forward).normalize();
  let move=BABYLON.Vector3.Zero();
  if(keys.w||keys.arrowup)move.addInPlace(forward);
  if(keys.s||keys.arrowdown)move.subtractInPlace(forward);
  if(keys.a||keys.arrowleft)move.subtractInPlace(right);
  if(keys.d||keys.arrowright)move.addInPlace(right);

  if(Math.abs(mobileMoveY)>.05) move.addInPlace(forward.scale(mobileMoveY));
  if(Math.abs(mobileMoveX)>.05) move.addInPlace(right.scale(mobileMoveX));

  const moving296=move.lengthSquared()>0;
  window.GameSFX296?.setWalking(moving296 && isGrounded && !playerDead110,running);
  if(moving296){
    const previousPlayerPosition=player.root.position.clone();
    move.normalize();
    player.root.position.addInPlace(move.scale(speed));
    clampWorld(player.root.position);
    resolveTuekCollision(previousPlayerPosition);
    const angle=Math.atan2(move.x,move.z);
    let diff=angle-player.root.rotation.y;diff=Math.atan2(Math.sin(diff),Math.cos(diff));
    player.root.rotation.y+=diff*.22;
    const swing=Math.sin(performance.now()*(running?.018:.012))*(running?.75:.48);
    player.arms[0].rotation.x=swing;player.arms[1].rotation.x=-swing;
    player.legs[0].rotation.x=-swing;player.legs[1].rotation.x=swing;
  }else{
    [...player.arms,...player.legs].forEach(m=>m.rotation.x*=.78);
  }

  if(!isGrounded||verticalVelocity!==0){
    verticalVelocity-=18*dt;
    player.root.position.y+=verticalVelocity*dt;
    if(player.root.position.y<=0){
      player.root.position.y=0;
      verticalVelocity=0;
      isGrounded=true;
    }
  }

  const target=new BABYLON.Vector3(player.root.position.x,4.8+player.root.position.y,player.root.position.z);
  camera.target=BABYLON.Vector3.Lerp(camera.target,target,.12);

  nearTeacher=BABYLON.Vector3.Distance(player.root.position,teacher.root.position)<6.5;
  nearCannon=false; // Build 032: ปืนใหญ่เป็นจุดสำรวจเท่านั้น ไม่มีคำถามย่อย
  try{updateTeacherMapPin();}catch(error){console.warn("Stage7 teacher pin",error);}
  try{updatePhotoPins();}catch(error){console.warn("Stage7 photo pins",error);}
  try{updateKnowledgeBookPin();}catch(error){console.warn("Stage7 knowledge pin",error);}
  try{updateExamPin();}catch(error){console.warn("Stage7 exam pin",error);}

  if(quest===1 && player.root.position.z<-34){
    quest=2;score+=75;saveEpisode();updateMission();toast("สำรวจประตูค่ายสำเร็จ +75 คะแนน");
  }

  if(nearTeacher){
    ui.interactionPrompt.innerHTML='กด <b>E</b> เพื่อพูดคุยกับครู';
    ui.interactionPrompt.classList.remove("hidden");
  }else if(nearExamPin){
    const req=examPrerequisites();
    ui.interactionPrompt.innerHTML=req.book&&req.photos&&req.combat
      ? 'กด <b>E</b> เพื่อทำแบบทดสอบปลดล็อกด่าน'
      : 'แบบทดสอบยังล็อก — อ่านความรู้ ดูภาพจริง และกำจัดผลไม้เดินได้ให้ครบ';
    ui.interactionPrompt.classList.remove("hidden");
  }else if(nearKnowledgeBook){
    ui.interactionPrompt.innerHTML='กด <b>E</b> เพื่ออ่านสมุดความรู้';
    ui.interactionPrompt.classList.remove("hidden");
  }else if(nearPhotoPin){
    ui.interactionPrompt.innerHTML='กด <b>E</b> ที่หมุดรูปกล้องเพื่อดูภาพสถานที่จริง';
    ui.interactionPrompt.classList.remove("hidden");
  }else ui.interactionPrompt.classList.add("hidden");
}

ui.enterGame.onclick=()=>{
  ui.intro.classList.add("hidden");
  ui.hud.classList.remove("hidden");
  playing=true;

  // Build 285 — force camera/player/input into a clean playable state on Stage 7 entry
  try{
    keys={};
    mobileMoveX=0;
    mobileMoveY=0;
    mobileRunActive=false;
    const target=new BABYLON.Vector3(
      player.root.position.x,
      4.8+player.root.position.y,
      player.root.position.z
    );
    camera.target.copyFrom(target);
    camera.radius=Math.max(camera.lowerRadiusLimit||9,Math.min(camera.radius||18,18));
  }catch(error){console.warn("Stage7 enter recovery",error);}

  try{canvas.focus({preventScroll:true});}catch(_){try{canvas.focus();}catch(__){}}
  try{setupMobileControls();}catch(error){console.warn("Stage7 mobile controls",error);}
  try{refreshMobileViewport097();}catch(error){console.warn("Stage7 viewport refresh",error);}
};
setTimeout(()=>{ui.loading.classList.add("hidden");ui.intro.classList.remove("hidden")},1550);
updateMission();
ui.photoFoundCount.textContent=Math.min(foundPhotoPoints.size,photoPoints.length);
setTeacherQuestMarker(quest===0?"exclamation":"question");
setTeacherMapPinState(quest===0?"exclamation":"question");





// Build 223 — ใช้ระบบกระโดดจริงของด่าน 7 สำหรับ tap / click ด้วย
function triggerJump223(){ triggerJump096(); }

(function bindDirectTapJump223(){
  const c223=document.querySelector("canvas");
  if(!c223 || c223.dataset.directJump223==="1") return;
  c223.dataset.directJump223="1";
  let id223=null,x223=0,y223=0,t223=0,moved223=false;
  c223.addEventListener("pointerdown",e=>{
    if(e.pointerType==="mouse" && e.button!==0) return;
    id223=e.pointerId;x223=e.clientX;y223=e.clientY;t223=performance.now();moved223=false;
  },{passive:true});
  c223.addEventListener("pointermove",e=>{
    if(e.pointerId!==id223)return;
    if(Math.hypot(e.clientX-x223,e.clientY-y223)>18)moved223=true;
  },{passive:true});
  c223.addEventListener("pointerup",e=>{
    if(e.pointerId!==id223)return;
    const quick=!moved223 && performance.now()-t223<420;
    id223=null;
    if(quick) triggerJump223();
  },{passive:true});
  c223.addEventListener("pointercancel",()=>{id223=null;},{passive:true});
})();

engine.runRenderLoop(()=>{
  try{
    update();
  }catch(error){
    console.error("Stage7 update recovered",error);
  }
  try{
    scene.render();
  }catch(error){
    console.error("Stage7 render error",error);
  }
});
window.addEventListener("resize",()=>engine.resize());
document.addEventListener("touchmove",e=>{
  if(e.target?.closest?.("#photoModal .photo-card, #dialogModal #dialogText, #dialogModal .dialog-content"))return;
  if(playing)e.preventDefault();
},{passive:false});

  // Build 112 cleanup: the approved final composition has no fountain/water feature.
  scene.onBeforeRenderObservable.addOnce(()=>{
    scene.meshes.forEach(m=>{
      const n=(m.name||"").toLowerCase();
      if(n.includes("fountain") || n.includes("waterjet") || n.includes("pondwater") || n.includes("waterbasin")){
        m.setEnabled(false);
      }
    });
  });

  // BUILD 096 — RAMBHAI BARNI STATUE PASS
const TG096={
  weapon:false,
  kills:0,
  shadows:[],
  claimReady:false,
  attacking:false,
  staffRoot:null,
  rightArmBaseRot:null
};

// ---------- UI ----------
const tgStyle096=document.createElement("style");
tgStyle096.textContent=`
#tg096HUD{
 position:fixed;left:12px;bottom:76px;z-index:85;
 background:rgba(7,19,31,.90);color:#fff;padding:11px 14px;
 border:2px solid #d8b755;border-radius:13px;
 font:700 13px Tahoma,sans-serif;box-shadow:0 5px 18px #0008;
 max-width:290px
}
#tg096HUD b{color:#ffe17a}
#tg096Claim{
 display:none;margin-top:9px;padding:10px 14px;border:0;border-radius:10px;
 background:linear-gradient(#f3cf57,#b98720);color:#18120a;font-weight:900;
 cursor:pointer;width:100%
}
#tg096Q{
 display:none;position:fixed;inset:0;z-index:160;background:#000b;
 align-items:center;justify-content:center
}
#tg096Q .card{
 width:min(92vw,520px);background:#f6efd9;color:#2b2117;
 border:4px solid #75542e;border-radius:16px;padding:20px
}
#tg096Q button{
 display:block;width:100%;margin:8px 0;padding:12px;border:0;
 border-radius:10px;background:#4d3522;color:#fff;font-weight:800
}`;
document.head.appendChild(tgStyle096);

const tgHud096=document.createElement("div");
tgHud096.id="tg096HUD";
tgHud096.innerHTML=`
⚔️ <b>ภารกิจพิทักษ์กาลเวลา</b><br>
<span id="tg096Status">อ่านสมุดความรู้ให้ครบเพื่อปลดล็อกคทา</span>
<button id="tg096Claim">✨ รับคทาพิทักษ์กาลเวลา</button>`;
document.body.appendChild(tgHud096);

const tgQ096=document.createElement("div");
tgQ096.id="tg096Q";
tgQ096.innerHTML=`
<div class="card">
 <h3>📜 คำถามพิทักษ์หลักฐาน</h3>
 <div id="tg096QT"></div>
 <div id="tg096Answers"></div>
</div>`;
document.body.appendChild(tgQ096);

const tgAttack096=document.createElement("button");
tgAttack096.id="tgAttack096";
tgAttack096.innerHTML="⚔️<br><span>โจมตี</span>";
Object.assign(tgAttack096.style,{
  display:"none",position:"fixed",right:"26px",bottom:"92px",zIndex:"120",
  width:"92px",height:"92px",borderRadius:"50%",border:"3px solid #f3c95d",
  background:"radial-gradient(circle at 40% 35%,#6d2ca5,#24113c 68%)",
  color:"#fff",fontWeight:"900",fontSize:"17px",boxShadow:"0 0 18px #c779ff",
  cursor:"pointer",touchAction:"manipulation"
});
document.body.appendChild(tgAttack096);


function tgStatus096(t){
  const e=document.getElementById("tg096Status");
  if(e)e.textContent=t;
}


// ===== BUILD 165: THREE-WEAPON CHOICE =====
function showClaimStaff096(){
  if(TG096.weapon)return;
  TG096.claimReady=true;
  tgStatus096("อ่านข้อมูลครบแล้ว! เลือกอุปกรณ์ 1 ชนิดเพื่อเริ่มภารกิจ");
  const b=document.getElementById("tg096Claim");
  if(b){b.style.display="block";b.textContent="⚔️ เลือกอุปกรณ์";}
}

function openWeaponChoice159(){
  if(!TG096.claimReady||TG096.weapon)return;
  let old=document.getElementById("weaponChoice159"); if(old)old.remove();
  const ov=document.createElement("div");ov.id="weaponChoice159";
  ov.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(5,10,18,.86);display:flex;align-items:center;justify-content:center;padding:18px;font-family:system-ui,sans-serif";
  ov.innerHTML=`<div style="max-width:760px;width:100%;background:linear-gradient(180deg,#14233a,#0b1322);border:2px solid #d9ad52;border-radius:22px;padding:22px;color:white;box-shadow:0 18px 60px #000">
    <div style="font-size:27px;font-weight:900;text-align:center;color:#ffd978">เลือกอุปกรณ์ประจำตัว</div>
    <div style="text-align:center;opacity:.86;margin:6px 0 18px">เลือกได้ 1 ชนิด • พลังโจมตีเท่ากัน แตกต่างกันที่รูปลักษณ์และเอฟเฟกต์</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
      <button data-w="staff" style="padding:18px 8px;border-radius:16px;border:2px solid #62c8ff;background:#173450;color:white;font-size:18px;font-weight:800;cursor:pointer">🔮<br>คทาแห่งกาลเวลา<br><small style="font-weight:500">พลังแสงสีฟ้า</small></button>
      <button data-w="sword" style="padding:18px 8px;border-radius:16px;border:2px solid #ffd36a;background:#463719;color:white;font-size:18px;font-weight:800;cursor:pointer">⚔️<br>ดาบนักรบจันท์<br><small style="font-weight:500">คมดาบพลังทอง</small></button>
      <button data-w="bow" style="padding:18px 8px;border-radius:16px;border:2px solid #77e39b;background:#173d28;color:white;font-size:18px;font-weight:800;cursor:pointer">🏹<br>ธนูจันท์พิทักษ์<br><small style="font-weight:500">ธนูพลังงาน</small></button>
    </div>
    <div style="font-size:13px;opacity:.72;text-align:center;margin-top:15px">อุปกรณ์ทั้งหมดเป็นอุปกรณ์แฟนตาซีภายในเกม “จันท์ผ่านกาล”</div>
  </div>`;
  document.body.appendChild(ov);
  ov.querySelectorAll("button[data-w]").forEach(btn=>btn.onclick=()=>{const w=btn.dataset.w;ov.remove();grantWeapon159(w);});
}

const claim159=document.getElementById("tg096Claim");
if(claim159)claim159.onclick=openWeaponChoice159;

function grantWeapon159(type){
  if(TG096.weapon)return;
  TG096.weapon=true;TG096.weaponType=type;
  const claim=document.getElementById("tg096Claim");if(claim)claim.style.display="none";
  const rightArm=player.arms[1];
  TG096.rightArmBaseRot={x:rightArm.rotation.x,y:rightArm.rotation.y,z:rightArm.rotation.z};
  // Build 287 — ย้ายจุดจับอาวุธจากท่อนแขนลงมาอยู่กึ่งกลางมือ หลังเปลี่ยนเสื้อนักเรียนเป็นแขนสั้น
  const root=new BABYLON.TransformNode("ChosenWeapon159",scene);root.parent=rightArm;root.position.set(.34,-2.54,.48);root.rotation.set(Math.PI/2,0,-.18);
  function mat(n,c,e=null){const m=new BABYLON.StandardMaterial(n,scene);m.diffuseColor=new BABYLON.Color3(...c);if(e)m.emissiveColor=new BABYLON.Color3(...e);return m;}
  const wood=mat("WeaponWood159",[.35,.18,.055]),gold=mat("WeaponGold159",[.92,.58,.08],[.15,.07,.01]),silver=mat("WeaponSilver159",[.70,.76,.80],[.05,.06,.07]),blue=mat("WeaponBlue159",[.10,.58,1],[.08,.35,.75]),green=mat("WeaponGreen159",[.12,.55,.25],[.04,.18,.07]);
  function cyl(n,h,db,dt,y,ma){const m=BABYLON.MeshBuilder.CreateCylinder(n,{height:h,diameterBottom:db,diameterTop:dt,tessellation:12},scene);m.parent=root;m.position.y=y;m.material=ma;return m;}
  if(type==="staff"){
    cyl("StaffShaft159",3,.15,.15,-1.15,wood);cyl("StaffGrip159",.62,.23,.23,.12,gold);
    const ring=BABYLON.MeshBuilder.CreateTorus("StaffRing159",{diameter:.90,thickness:.10,tessellation:20},scene);ring.parent=root;ring.position.y=1;ring.rotation.x=Math.PI/2;ring.material=gold;
    const gem=BABYLON.MeshBuilder.CreateSphere("StaffGem159",{diameter:.52,segments:14},scene);gem.parent=root;gem.position.y=1;gem.material=blue;
    TG096.weaponName="คทาแห่งกาลเวลา";
  }else if(type==="sword"){
    root.rotation.set(Math.PI/2,0,-.10);
    cyl("SwordGrip159",.72,.20,.20,-.05,wood);
    const guard=BABYLON.MeshBuilder.CreateBox("SwordGuard159",{width:1.05,height:.14,depth:.18},scene);guard.parent=root;guard.position.y=.38;guard.material=gold;
    const blade=BABYLON.MeshBuilder.CreateBox("SwordBlade159",{width:.24,height:2.55,depth:.09},scene);blade.parent=root;blade.position.y=1.68;blade.material=silver;
    const tip=BABYLON.MeshBuilder.CreateCylinder("SwordTip159",{height:.42,diameterBottom:.34,diameterTop:.02,tessellation:4},scene);tip.parent=root;tip.position.y=3.15;tip.material=silver;
    TG096.weaponName="ดาบนักรบจันท์";
  }else{
    // BUILD 165 — ธนูทรงโค้งจริง ไม่ใช้ Torus วงกลม
    root.rotation.set(0,Math.PI/2,0);
    root.position.set(.42,-2.47,.58); // Build 287 — grip อยู่ตรงมือ ไม่คาอยู่ที่ท่อนแขน

    const bowFrame=BABYLON.MeshBuilder.CreateTube("GuardianBow161",{
      path:[
        new BABYLON.Vector3(-.18, 1.48,0),
        new BABYLON.Vector3(-.52, 1.10,0),
        new BABYLON.Vector3(-.69, .60,0),
        new BABYLON.Vector3(-.72, 0,0),
        new BABYLON.Vector3(-.69,-.60,0),
        new BABYLON.Vector3(-.52,-1.10,0),
        new BABYLON.Vector3(-.18,-1.48,0)
      ],
      radius:.085,tessellation:10,cap:BABYLON.Mesh.CAP_ALL
    },scene);
    bowFrame.parent=root; bowFrame.material=wood;

    const bowTrim=BABYLON.MeshBuilder.CreateTube("GuardianBowTrim161",{
      path:[
        new BABYLON.Vector3(-.13,1.42,.03),
        new BABYLON.Vector3(-.46,1.07,.03),
        new BABYLON.Vector3(-.61,.58,.03),
        new BABYLON.Vector3(-.64,0,.03),
        new BABYLON.Vector3(-.61,-.58,.03),
        new BABYLON.Vector3(-.46,-1.07,.03),
        new BABYLON.Vector3(-.13,-1.42,.03)
      ],radius:.035,tessellation:8,cap:BABYLON.Mesh.CAP_ALL
    },scene);
    bowTrim.parent=root; bowTrim.material=gold;

    // สายธนูเป็นรูป V มาบรรจบที่จุดง้าง
    const bowString=BABYLON.MeshBuilder.CreateLines("GuardianBowString161",{
      points:[
        new BABYLON.Vector3(-.18,1.48,0),
        new BABYLON.Vector3(.27,0,0),
        new BABYLON.Vector3(-.18,-1.48,0)
      ]
    },scene);
    bowString.parent=root; bowString.color=new BABYLON.Color3(.25,1,.42);

    const grip=BABYLON.MeshBuilder.CreateCylinder("GuardianBowGrip161",{
      height:.55,diameter:.20,tessellation:10
    },scene);
    grip.parent=root;grip.position.set(-.72,0,0);grip.material=gold;

    // ลูกศรที่พาดบนคันธนู (ตกแต่ง) ก่อนปล่อยลูกจริง
    // BUILD 165 — ลูกศรบนคันธนูสร้างเป็นชิ้นเดียว มีหัวลูกศรโผล่พ้นคันแน่นอน
    const heldArrow164=new BABYLON.TransformNode("GuardianHeldArrow164",scene);
    heldArrow164.parent=root;
    // แนวลูกศรพุ่งจากซ้ายไปขวาใน local X และยื่นพ้นคันธนูด้านหน้า
    heldArrow164.position.set(-.52,0,0);

    const readyArrow=BABYLON.MeshBuilder.CreateCylinder("GuardianReadyArrow164",{
      height:2.55,diameter:.045,tessellation:8
    },scene);
    readyArrow.parent=heldArrow164;
    readyArrow.rotation.z=-Math.PI/2;
    readyArrow.position.x=-.10;
    readyArrow.material=green;

    const readyHead=BABYLON.MeshBuilder.CreateCylinder("GuardianReadyHead164",{
      height:.42,diameterBottom:.28,diameterTop:.012,tessellation:8
    },scene);
    readyHead.parent=heldArrow164;
    readyHead.rotation.z=Math.PI/2;
    // ปลายหัวลูกศรอยู่เลยปลายก้านและเลยคันธนูอย่างชัดเจน
    readyHead.position.x=-1.58;
    readyHead.material=green;

    // หางลูกศรเรียบเล็ก ไม่เป็นก้อน
    const fletchMat=green;
    const fletchTop=BABYLON.MeshBuilder.CreateBox("GuardianFletchTop164",{width:.26,height:.10,depth:.18},scene);
    fletchTop.parent=heldArrow164;fletchTop.position.x=1.22;fletchTop.material=fletchMat;
    const fletchSide=BABYLON.MeshBuilder.CreateBox("GuardianFletchSide164",{width:.26,height:.18,depth:.10},scene);
    fletchSide.parent=heldArrow164;fletchSide.position.x=1.22;fletchSide.material=fletchMat;

    TG096.heldArrow164=heldArrow164;
    TG096.readyArrow161=readyArrow;
    TG096.readyHead161=readyHead;
    TG096.weaponName="ธนูจันท์พิทักษ์";
  }
  TG096.staffRoot=root;
  if(typeof tgAttack096!=="undefined")tgAttack096.style.display="block";
  tgStatus096("ได้รับ "+TG096.weaponName+" แล้ว • เข้าใกล้ผลไม้เดินได้และกดปุ่มโจมตี");
  toast("🏆 ได้รับ “"+TG096.weaponName+"”");
  spawnShadows096();
}

function grantStaff096(){ grantWeapon159("staff"); }

// ---------- ATTACK ----------
function animateAttack096(){
  if(TG096.attacking||!TG096.weapon)return;
  TG096.attacking=true;
  const arm=player.arms[1],base=TG096.rightArmBaseRot||{x:0,y:0,z:0};
  const ax=new BABYLON.Animation("WeaponSwingX159","rotation.x",60,BABYLON.Animation.ANIMATIONTYPE_FLOAT,BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT);
  const az=new BABYLON.Animation("WeaponSwingZ159","rotation.z",60,BABYLON.Animation.ANIMATIONTYPE_FLOAT,BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT);
  if(TG096.weaponType==="bow"){
    ax.setKeys([{frame:0,value:base.x},{frame:5,value:base.x-.62},{frame:12,value:base.x-.62},{frame:18,value:base.x-.18},{frame:24,value:base.x}]);
    az.setKeys([{frame:0,value:base.z},{frame:5,value:base.z+.28},{frame:12,value:base.z+.28},{frame:24,value:base.z}]);
  }else{
    ax.setKeys([{frame:0,value:base.x},{frame:6,value:base.x-1.05},{frame:11,value:base.x-.72},{frame:17,value:base.x+1.05},{frame:24,value:base.x}]);
    az.setKeys([{frame:0,value:base.z},{frame:5,value:base.z-.16},{frame:12,value:base.z+.38},{frame:24,value:base.z}]);
  }
  arm.animations=[ax,az];scene.beginAnimation(arm,0,24,false,1.75,()=>{arm.rotation.x=base.x;arm.rotation.y=base.y;arm.rotation.z=base.z;TG096.attacking=false;});
}

// ---------- WALKING DURIAN — CHANTHABURI FRUIT MONSTER ----------
const shadowDefs096=[
 // Build 259 — จุดเกิดทุเรียนทั้งหมดอยู่ในลาน/สวนเปิด ห่างจากตัวอาคาร
 {id:"green",x:-15,z:15,patrol:1.0,q:"เรือนใดเป็นหนึ่งในกลุ่มเรือนยุคแรกของสวนบ้านแก้ว?",a:["คุกขี้ไก่","เรือนเขียว","ตึกแดง แหลมสิงห์"],c:1,navRadius:3.0},
 {id:"red",x:15,z:15,patrol:1.0,q:"วังสวนบ้านแก้วเกี่ยวข้องอย่างสำคัญกับพระองค์ใด?",a:["สมเด็จพระเจ้าตากสินมหาราช","รัชกาลที่ 3","สมเด็จพระนางเจ้ารำไพพรรณี"],c:2,navRadius:3.0},
 {id:"palace",x:0,z:-12,patrol:1.0,q:"Landmark หลักของด่านวังสวนบ้านแก้วคืออาคารใด?",a:["ป้อมไพรีพินาศ","พระตำหนักเทา","ค่ายเนินวง"],c:1,navRadius:3.0}
];

const shadowCloth096=new BABYLON.StandardMaterial("ShadowCloth096",scene);
shadowCloth096.diffuseColor=new BABYLON.Color3(.045,.018,.075);
shadowCloth096.specularColor=new BABYLON.Color3(.14,.04,.20);

const shadowArmor096=new BABYLON.StandardMaterial("ShadowArmor096",scene);
shadowArmor096.diffuseColor=new BABYLON.Color3(.11,.035,.17);
shadowArmor096.specularColor=new BABYLON.Color3(.30,.08,.42);

const shadowPurple096=new BABYLON.StandardMaterial("ShadowPurple096",scene);
shadowPurple096.diffuseColor=new BABYLON.Color3(.25,.035,.38);
shadowPurple096.emissiveColor=new BABYLON.Color3(.13,.01,.22);

const shadowEye096=new BABYLON.StandardMaterial("ShadowEye096",scene);
shadowEye096.diffuseColor=new BABYLON.Color3(1,.08,.62);
shadowEye096.emissiveColor=new BABYLON.Color3(1,.03,.50);

function shBox096(name,size,pos,mat,parent){
  const m=BABYLON.MeshBuilder.CreateBox(name,{
    width:size[0],height:size[1],depth:size[2]
  },scene);
  m.position.set(...pos);m.material=mat;m.parent=parent;
  m.metadata={tgShadowRoot096:parent};
  shadow.addShadowCaster(m);return m;
}

function shSphere096(name,diam,pos,mat,parent,scale=null){
  const m=BABYLON.MeshBuilder.CreateSphere(name,{diameter:diam,segments:14},scene);
  m.position.set(...pos);m.material=mat;m.parent=parent;
  if(scale)m.scaling.set(...scale);
  m.metadata={tgShadowRoot096:parent};
  shadow.addShadowCaster(m);return m;
}

function createShadow096(d,index){
const r=new BABYLON.TransformNode("durian_poster158_"+d.id,scene);r.position.set(d.x,0,d.z);r.metadata={tg096:true,def:d,hp:3,homeX:d.x,homeZ:d.z,phase:index*2.1,defeated:false,dying:false};
function MAT(n,c){let m=new BABYLON.StandardMaterial(n+"_"+d.id,scene);m.diffuseColor=new BABYLON.Color3(...c);m.specularColor=new BABYLON.Color3(.035,.035,.035);return m;}const skin=MAT("skin158",[.40,.39,.10]),accent=MAT("accent158",[.62,.57,.14]),black=MAT("black158",[.015,.012,.008]),white=MAT("eye158",[.98,.95,.84]);
function R(m){m.parent=r;m.metadata={tgShadowRoot096:r};shadow.addShadowCaster(m);return m;}function B(n,w,h,de,x,y,z,ma){let m=BABYLON.MeshBuilder.CreateBox(n+"_"+d.id,{width:w,height:h,depth:de},scene);m.position.set(x,y,z);m.material=ma;return R(m);}function S(n,di,x,y,z,ma,sx=1,sy=1,sz=1){let m=BABYLON.MeshBuilder.CreateSphere(n+"_"+d.id,{diameter:di,segments:16},scene);m.position.set(x,y,z);m.scaling.set(sx,sy,sz);m.material=ma;return R(m);}function C(n,h,db,dt,x,y,z,ma,rx=0,ry=0,rz=0){let m=BABYLON.MeshBuilder.CreateCylinder(n+"_"+d.id,{height:h,diameterBottom:db,diameterTop:dt,tessellation:10},scene);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.material=ma;return R(m);}
// ทุเรียน: 5 พูอวบแยกชัด + หนามแน่นรอบพู
S("core",2.35,0,2.25,0,skin,.76,1.08,.72);for(let i=0;i<5;i++){let a=i*1.25664;S("pod"+i,2.25,Math.cos(a)*.76,2.30,Math.sin(a)*.68,skin,.70,1.20,.64);}
let k=0;[[1.12,.92,10],[1.48,1.18,12],[1.86,1.38,14],[2.25,1.52,16],[2.64,1.50,16],[3.02,1.34,14],[3.38,1.04,11],[3.66,.70,8]].forEach((q,row)=>{for(let i=0;i<q[2];i++){let a=i*6.283/q[2]+row*.17;C("thorn"+k++,.52,.29,.015,Math.cos(a)*q[1],q[0],Math.sin(a)*q[1],accent,Math.sin(a)*1.07,0,-Math.cos(a)*1.07);}});
let seam=MAT("seam",[.22,.23,.055]);[-.72,-.24,.24,.72].forEach((x,i)=>B("podSeam"+i,.065,2.55,.055,x,2.30,1.24,seam));C("stem",.72,.32,.22,0,4.02,0,accent);
S("eyeL",.25,-.31,2.53,1.48,white,1,.95,.30);S("eyeR",.25,.31,2.53,1.48,white,1,.95,.30);S("pupilL",.105,-.31,2.52,1.57,black);S("pupilR",.105,.31,2.52,1.57,black);B("smile",.34,.07,.055,0,2.27,1.52,black);
const armL=B("armL",.18,.62,.20,-1.42,1.98,0,skin),armR=B("armR",.18,.62,.20,1.42,1.98,0,skin),legL=B("legL",.24,.48,.27,-.35,.46,0,black),legR=B("legR",.24,.48,.27,.35,.46,0,black);B("footL",.40,.18,.46,-.35,.14,.14,black);B("footR",.40,.18,.46,.35,.14,.14,black);r.scaling.set(.92,.92,.92);r.metadata.legs=[legL,legR];r.metadata.arms=[armL,armR];TG096.shadows.push(r);
}
function spawnShadows096(){
  if(TG096.shadows.length)return;
  shadowDefs096.forEach(createShadow096);
}

// Build 112 — Durian Demon AI: patrol normally, chase student when nearby
scene.onBeforeRenderObservable.add(()=>{
  const t=performance.now()/1000;
  const pp=player.root.getAbsolutePosition();

  TG096.shadows.forEach((r,i)=>{
    if(!r||r.isDisposed()||r.metadata.defeated||r.metadata.dying)return;

    const d=r.metadata.def;
    const rp=r.getAbsolutePosition();
    const dx=pp.x-rp.x, dz=pp.z-rp.z;
    const dist=Math.hypot(dx,dz);

    // Detect student within 11 units. Stop just close enough to collide/attack.
    if(dist<11 && dist>1.45){
      const speed=scene.getEngine().getDeltaTime()/1000*1.65;
      const nx156=r.position.x+(dx/dist)*speed;
      const nz156=r.position.z+(dz/dist)*speed;
      const safeRadius156=d.navRadius||4.0;

      // Build 165: ผลไม้แต่ละตัวมีลานกลางแจ้งของตัวเอง
      // ไม่อนุญาตให้วิ่งออกจากลานไปทะลุอาคาร/กำแพง/สิ่งก่อสร้าง
      if(Math.hypot(nx156-r.metadata.homeX,nz156-r.metadata.homeZ)<=safeRadius156){
        r.position.x=nx156;
        r.position.z=nz156;
      }else{
        const hx=r.metadata.homeX-r.position.x;
        const hz=r.metadata.homeZ-r.position.z;
        const hl=Math.hypot(hx,hz)||1;
        r.position.x+=(hx/hl)*speed*.70;
        r.position.z+=(hz/hl)*speed*.70;
      }
      r.rotation.y=Math.atan2(dx,dz);
      r.metadata.chasing107=true;
    }else if(dist>=11){
      // Original patrol when player is far away.
      r.position.x=r.metadata.homeX+Math.sin(t*.72+r.metadata.phase)*d.patrol;
      r.position.z=r.metadata.homeZ+Math.cos(t*.58+r.metadata.phase)*d.patrol*.55;
      r.rotation.y=Math.atan2(
        Math.cos(t*.72+r.metadata.phase),
        -Math.sin(t*.58+r.metadata.phase)*.55
      );
      r.metadata.chasing107=false;
    }

    const walk=Math.sin(t*5.0+r.metadata.phase)*.30;
    r.metadata.legs[0].rotation.x=walk;
    r.metadata.legs[1].rotation.x=-walk;
    r.metadata.arms[0].rotation.x=-walk*.52;
    r.metadata.arms[1].rotation.x=walk*.52;
    r.position.y=.04+Math.abs(Math.sin(t*4.2+r.metadata.phase))*.045;

    r.getChildMeshes().forEach(m=>{
      if(m.material && m.material.name && m.material.name.includes("DurianEye")){
        m.material.emissiveColor=dist<11
          ?new BABYLON.Color3(1,.05,.01)
          :new BABYLON.Color3(.72,.035,.005);
      }
    });
  });
});

// ---------- DEATH: preserve the successful Build087 behavior ----------
function deathShadow096(r,done){
  if(!r||r.metadata.dying)return;
  r.metadata.dying=true;
  window.GameSFX296?.play("defeat");

  r.metadata.legs?.forEach(x=>x.rotation.x=0);

  const fall=new BABYLON.Animation(
    "ShadowFall096","rotation.z",60,
    BABYLON.Animation.ANIMATIONTYPE_FLOAT,
    BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT
  );
  fall.setKeys([
    {frame:0,value:r.rotation.z},
    {frame:10,value:.35},
    {frame:24,value:1.42}
  ]);

  const drop=new BABYLON.Animation(
    "ShadowDrop096","position.y",60,
    BABYLON.Animation.ANIMATIONTYPE_FLOAT,
    BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT
  );
  drop.setKeys([
    {frame:0,value:r.position.y},
    {frame:24,value:.22}
  ]);

  r.animations=[fall,drop];

  scene.beginAnimation(r,0,24,false,1.0,()=>{
    const meshes=r.getChildMeshes();
    let blink=0;
    const timer=setInterval(()=>{
      blink++;
      const visible=(blink%2===0);
      meshes.forEach(m=>m.visibility=visible?1:.18);

      if(blink>=10){
        clearInterval(timer);

        let alpha=1;
        const fade=setInterval(()=>{
          alpha-=.08;
          meshes.forEach(m=>m.visibility=Math.max(0,alpha));

          if(alpha<=0){
            clearInterval(fade);
            meshes.forEach(m=>m.dispose());
            r.metadata.defeated=true;
            r.dispose();
            if(done)done();
          }
        },55);
      }
    },120);
  });
}

function askShadow096(r){
  const d=r.metadata.def;
  document.getElementById("tg096QT").innerHTML="<b>"+d.q+"</b>";
  const wrap=document.getElementById("tg096Answers");
  wrap.innerHTML="";

  d.a.forEach((txt,i)=>{
    const b=document.createElement("button");
    b.textContent=txt;
    b.onclick=()=>{
      tgQ096.style.display="none";

      if(i===d.c){
        tgStatus096("ตอบถูก! ทุเรียนเดินได้กำลังหมดพลัง...");
        deathShadow096(r,()=>{
          TG096.kills++;
          window.__cpkFruitKills305=TG096.kills;
          tgStatus096("ฟื้นฟูหลักฐานแล้ว "+TG096.kills+"/3 จุด");
          toast("✨ ปราบทุเรียนเดินได้สำเร็จ! ปลดล็อกหลักฐานภาพจริง");

          if(TG096.kills===3){
            tgStatus096("ภารกิจสำเร็จ! หลักฐานทั้ง 3 จุดได้รับการฟื้นฟู • ไปทำแบบทดสอบ");
            toast("🏆 ภารกิจพิทักษ์กาลเวลาสำเร็จ");
          }
        });
      }else{
        r.metadata.hp=2;
        toast("❌ ยังไม่ถูก ทุเรียนเดินได้ฟื้นพลังบางส่วน");
        tgStatus096("ตอบไม่ถูก • กลับไปทบทวนความรู้แล้วลองอีกครั้ง");
      }
    };
    wrap.appendChild(b);
  });

  tgQ096.style.display="flex";
}


function nearestShadow096(maxDist=999){
  const pp=player.root.getAbsolutePosition();
  let best=null,bestD=maxDist;
  TG096.shadows.forEach(r=>{
    if(!r||r.isDisposed()||r.metadata.defeated||r.metadata.dying)return;
    const d=BABYLON.Vector3.Distance(pp,r.getAbsolutePosition());
    if(d<bestD){best=r;bestD=d;}
  });
  return {root:best,dist:bestD};
}

// ปุ่มโจมตีเป็น melee เท่านั้น:
// กดได้ทุกเมื่อเพื่อให้ตัวละครยก/เหวี่ยงคทา แต่จะโดนศัตรูเมื่อเดินเข้าใกล้
// BUILD 165 — กระสุนพลังงานของธนู
function fireBowProjectile161(target){
  if(!target||target.isDisposed())return;
  window.GameSFX296?.play("bow");

  const start=player.root.getAbsolutePosition().clone();
  start.y+=2.25;

  const end=target.getAbsolutePosition().clone();
  end.y+=2.15;

  const arrowRoot=new BABYLON.TransformNode("BowProjectile160",scene);
  arrowRoot.position.copyFrom(start);

  const shaftMat=new BABYLON.StandardMaterial("BowProjectileMat160",scene);
  shaftMat.diffuseColor=new BABYLON.Color3(.18,1,.35);
  shaftMat.emissiveColor=new BABYLON.Color3(.10,.70,.22);

  const shaft=BABYLON.MeshBuilder.CreateCylinder("BowProjectileShaft161",{
    height:1.20,diameter:.07,tessellation:8
  },scene);
  shaft.parent=arrowRoot;shaft.material=shaftMat;
  // กระบอก Babylon วางตามแกน Y จึงหมุนให้ลูกศรทอดตามแกน Z
  shaft.rotation.x=Math.PI/2;

  const head=BABYLON.MeshBuilder.CreateCylinder("BowProjectileHead161",{
    height:.30,diameterBottom:.22,diameterTop:.015,tessellation:6
  },scene);
  head.parent=arrowRoot;
  head.position.z=.72;
  head.rotation.x=-Math.PI/2;
  head.material=shaftMat;

  const tailMat=new BABYLON.StandardMaterial("BowProjectileTail161",scene);
  tailMat.diffuseColor=new BABYLON.Color3(.55,1,.65);
  tailMat.emissiveColor=new BABYLON.Color3(.15,.55,.22);

  const fletch1=BABYLON.MeshBuilder.CreateBox("BowFletchA161",{width:.22,height:.05,depth:.30},scene);
  fletch1.parent=arrowRoot;fletch1.position.z=-.62;fletch1.material=tailMat;
  const fletch2=BABYLON.MeshBuilder.CreateBox("BowFletchB161",{width:.05,height:.22,depth:.30},scene);
  fletch2.parent=arrowRoot;fletch2.position.z=-.62;fletch2.material=tailMat;

  // เส้นแสงตามหลังลูกศร
  const trail=BABYLON.MeshBuilder.CreateLines("BowTrail161",{
    points:[new BABYLON.Vector3(0,0,-1.35),new BABYLON.Vector3(0,0,-.35)]
  },scene);
  trail.parent=arrowRoot;trail.color=new BABYLON.Color3(.18,1,.35);

  // ให้หัวลูกศรหันไปหาเป้าหมายจริง
  const initialDir=end.subtract(start);
  if(initialDir.lengthSquared()>.0001){
    arrowRoot.setDirection(initialDir.normalize(),0,0,1);
  }

  const frames=18;
  let frame=0;
  const timer=setInterval(()=>{
    frame++;
    if(!target||target.isDisposed()||target.metadata?.dying){
      clearInterval(timer);arrowRoot.dispose();return;
    }
    const liveEnd=target.getAbsolutePosition().clone();liveEnd.y+=2.15;
    const p=BABYLON.Vector3.Lerp(start,liveEnd,Math.min(1,frame/frames));
    arrowRoot.position.copyFrom(p);
    const liveDir=liveEnd.subtract(p);
    if(liveDir.lengthSquared()>.0001){
      arrowRoot.setDirection(liveDir.normalize(),0,0,1);
    }

    if(frame>=frames){
      clearInterval(timer);
      arrowRoot.dispose();

      if(!target||target.isDisposed()||target.metadata.dying)return;
      target.metadata.hp--;
      tgStatus096("🏹 ยิงโดน! พลังผลไม้เดินได้ "+Math.max(0,target.metadata.hp)+"/3");

      const old=target.scaling.clone();
      target.scaling.set(old.x*1.07,old.y*.94,old.z*1.07);
      setTimeout(()=>{if(target&&!target.isDisposed()&&!target.metadata.dying)target.scaling.copyFrom(old);},120);

      if(target.metadata.hp<=0)askShadow096(target);
    }
  },22);
}

// โจมตีตามชนิดอาวุธ:
// ดาบ/คทา = ระยะใกล้เดิม, ธนู = ระยะไกลพร้อมกระสุนวิ่ง
function meleeAttack096(){
  if(!TG096.weapon||TG096.attacking||tgQ096.style.display==="flex")return;

  animateAttack096();

  if(TG096.weaponType==="bow"){
    const hit=nearestShadow096(15.0);
    if(!hit.root || hit.dist>15.0){
      tgStatus096("🏹 เป้าหมายอยู่นอกระยะธนู • เข้าใกล้อีกเล็กน้อยแล้วลองยิงใหม่");
      return;
    }

    // ซ่อนลูกศรที่พาดบนคันชั่วคราวให้เหมือนปล่อยออกไป
    if(TG096.heldArrow164)TG096.heldArrow164.setEnabled(false);
    fireBowProjectile161(hit.root);
    setTimeout(()=>{
      if(TG096.heldArrow164)TG096.heldArrow164.setEnabled(true);
    },480);
    return;
  }

  window.GameSFX296?.play("melee");
  const range160=TG096.weaponType==="staff"?5.8:4.8;
  const hit=nearestShadow096(range160);
  if(!hit.root || hit.dist>range160){
    tgStatus096(TG096.weaponType==="staff"
      ?"🔮 คทาอยู่นอกระยะ • เดินเข้าใกล้ผลไม้ก่อน"
      :"⚔️ ดาบอยู่นอกระยะ • ต้องเข้าใกล้ผลไม้ก่อน");
    return;
  }

  const r=hit.root;
  setTimeout(()=>{
    if(!r||r.isDisposed()||r.metadata.dying)return;
    r.metadata.hp--;
    tgStatus096("โจมตีโดน! พลังผลไม้เดินได้ "+Math.max(0,r.metadata.hp)+"/3");
    const old=r.scaling.clone();
    r.scaling.set(old.x*1.05,old.y*.96,old.z*1.05);
    setTimeout(()=>{if(r&&!r.isDisposed()&&!r.metadata.dying)r.scaling.copyFrom(old);},110);
    if(r.metadata.hp<=0)askShadow096(r);
  },155);
}

tgAttack096.onpointerdown=(e)=>{
  e.preventDefault();
  e.stopPropagation();
  meleeAttack096();
};

// การโจมตีใช้ปุ่มโจมตีเท่านั้น เพื่อให้เหมาะกับมือถือ
// ผู้เล่นยังหมุนกล้อง/เดินได้ตามระบบเดิม

// Returning player: show claim only, never auto-equip
setTimeout(()=>{
  try{
    const raw=localStorage.getItem("chanPhanKanSuanBanKaewBookV1")||"";
    if(/true|1/.test(raw))showClaimStaff096();
  }catch(e){}
},500);


/* =========================================================
   BUILD 110 — PLAYER HP / DAMAGE INSIDE GAME SCOPE
   ========================================================= */
const PLAYER_HP_MAX110=100;
let playerHP110=PLAYER_HP_MAX110;
let playerLastHit110=-99999;
let playerDead110=false;
let playerDeathTime110=0;
let playerLastDanger110=performance.now();
let playerLastRegen110=performance.now();
const PLAYER_REGEN_DELAY111=6500;   // 6.5 sec safe before healing
const PLAYER_REGEN_TICK111=2500;    // heal every 2.5 sec
const PLAYER_REGEN_AMOUNT111=5;     // +5 HP each tick


const hpWrap110=document.createElement("div");
hpWrap110.id="playerHp110";
hpWrap110.innerHTML='<div class="hp110-title">❤️ พลังชีวิต <b id="hpText110">100 / 100</b></div><div class="hp110-track"><div id="hpFill110"></div></div>';
document.body.appendChild(hpWrap110);
const hpFill110=document.getElementById("hpFill110");
const hpText110=document.getElementById("hpText110");

const gameOver110=document.createElement("div");
gameOver110.id="gameOver110";
gameOver110.innerHTML='<div class="gameOverCard110"><div class="skull110">💀</div><h2>ภารกิจล้มเหลว</h2><p>พลังชีวิตหมด<br>ลองวางแผนการต่อสู้อีกครั้ง</p><button id="restartStage110">🔄 เริ่มด่านใหม่</button></div>';
document.body.appendChild(gameOver110);
document.getElementById("restartStage110").onclick=()=>location.reload();

function updateHP110(){
  hpText110.textContent=playerHP110+" / "+PLAYER_HP_MAX110;
  hpFill110.style.width=playerHP110+"%";
  hpFill110.classList.toggle("danger110",playerHP110<=40);
}

function blinkStudent110(){
  const meshes=player.root.getChildMeshes(false);
  const originals=meshes.map(m=>({m,vis:m.visibility}));
  let count=0;

  const timer=setInterval(()=>{
    const dim=(count%2===0);
    originals.forEach(o=>{
      if(o.m&&!o.m.isDisposed())o.m.visibility=dim?.12:o.vis;
    });
    count++;

    if(count>=8){
      clearInterval(timer);
      originals.forEach(o=>{
        if(o.m&&!o.m.isDisposed())o.m.visibility=o.vis;
      });
    }
  },95);
}

function damageFeedback110(){
  blinkStudent110();

  const flash=document.createElement("div");
  flash.className="damageFlash110";
  document.body.appendChild(flash);
  setTimeout(()=>flash.remove(),280);

  const num=document.createElement("div");
  num.className="damageNumber110";
  num.textContent="-20 HP";
  document.body.appendChild(num);
  setTimeout(()=>num.remove(),850);
}


function healPlayer111(amount,label){
  if(playerDead110 || playerHP110>=PLAYER_HP_MAX110)return;
  const before=playerHP110;
  playerHP110=Math.min(PLAYER_HP_MAX110,playerHP110+amount);
  const gained=playerHP110-before;
  if(gained<=0)return;
  updateHP110();

  const msg=document.createElement("div");
  msg.className="healNumber111";
  msg.textContent="+"+gained+" HP"+(label?" • "+label:"");
  document.body.appendChild(msg);
  setTimeout(()=>msg.remove(),950);
}

function killPlayer110(now){
  playerDead110=true;
  playerDeathTime110=now;
  window.GameSFX296?.stopAll();
  window.GameSFX296?.play("defeat");

  try{
    player.root.rotationQuaternion=null;
    player.root.rotation.z=-Math.PI/2;
  }catch(e){}

  try{
    Object.keys(keys).forEach(k=>keys[k]=false);
    mobileMoveX=0;
    mobileMoveY=0;
  }catch(e){}
}

function hitPlayer110(enemy,now){
  if(playerDead110)return;
  if(now-playerLastHit110<2500)return;

  playerLastHit110=now;
  playerLastDanger110=now;
  playerLastRegen110=now;
  playerHP110=Math.max(0,playerHP110-20);

  updateHP110();
  damageFeedback110();

  // Knockback
  const pp=player.root.getAbsolutePosition();
  const ep=enemy.getAbsolutePosition();
  const dx=pp.x-ep.x;
  const dz=pp.z-ep.z;
  const len=Math.hypot(dx,dz)||1;

  player.root.position.x+=(dx/len)*.65;
  player.root.position.z+=(dz/len)*.65;

  if(playerHP110<=0){
    killPlayer110(now);
  }
}

// Build 112 — damage pauses during questions/dialogs; slow regeneration when safe.
scene.onBeforeRenderObservable.add(()=>{
  const now=performance.now();

  if(playerDead110){
    const elapsed=now-playerDeathTime110;
    if(elapsed>300){
      const visible=(Math.floor((elapsed-300)/150)%2)===0;
      player.root.getChildMeshes(false).forEach(m=>{
        if(!m.isDisposed())m.visibility=visible?1:.08;
      });
    }
    if(elapsed>1700){
      player.root.setEnabled(false);
      gameOver110.classList.add("show110");
    }
    return;
  }

  // Pause ALL combat damage while the historical question is open.
  const questionOpen111=(tgQ096 && tgQ096.style.display==="flex");
  if(questionOpen111){
    playerLastDanger110=now;
    playerLastRegen110=now;
    return;
  }

  if(!TG096.weapon || !TG096.shadows.length)return;

  const pp=player.root.getAbsolutePosition();
  let nearest111=999;

  TG096.shadows.forEach(enemy=>{
    if(!enemy || enemy.isDisposed() || !enemy.metadata)return;
    if(enemy.metadata.defeated || enemy.metadata.dying)return;

    const ep=enemy.getAbsolutePosition();
    const dx=pp.x-ep.x;
    const dz=pp.z-ep.z;
    const dist=Math.hypot(dx,dz);
    nearest111=Math.min(nearest111,dist);

    if(dist<=3.8){
      playerLastDanger110=now;
      hitPlayer110(enemy,now);
    }
  });

  // Safe-zone regeneration:
  // must be at least 7 units from every active monster and safe for 6.5 sec.
  if(nearest111<7){
    playerLastDanger110=now;
    playerLastRegen110=now;
  }else if(playerHP110<PLAYER_HP_MAX110 &&
           now-playerLastDanger110>=PLAYER_REGEN_DELAY111 &&
           now-playerLastRegen110>=PLAYER_REGEN_TICK111){
    playerLastRegen110=now;
    healPlayer111(PLAYER_REGEN_AMOUNT111,"ฟื้นฟู");
  }
});

// Build 112 — จุดฟื้นฟูแบบ Pickup: เดินผ่านแล้วเก็บทันที + สุ่มเกิดใหม่
const healStation112=new BABYLON.TransformNode("HealStation112",scene);

const HEAL_PICKUP_AMOUNT112=30;
const HEAL_RESPAWN_MS112=30000;
const HEAL_RADIUS112=2.15;

const healSpawnPoints112=[
  {x:6,   z:-4},
  {x:-13, z:8},
  {x:15,  z:10},
  {x:-7,  z:-15},
  {x:17,  z:-13},
  {x:-19, z:-4}
];

let healReady112=true;
let lastHealSpawnIndex112=-1;
let healRespawnTimer112=null;

const healBaseMat112=new BABYLON.StandardMaterial("HealBaseMat112",scene);
healBaseMat112.diffuseColor=new BABYLON.Color3(.08,.44,.24);
healBaseMat112.emissiveColor=new BABYLON.Color3(.02,.12,.05);

const healGlowMat112=new BABYLON.StandardMaterial("HealGlowMat112",scene);
healGlowMat112.diffuseColor=new BABYLON.Color3(.34,1,.55);
healGlowMat112.emissiveColor=new BABYLON.Color3(.10,.72,.24);

const healWhiteMat112=new BABYLON.StandardMaterial("HealWhiteMat112",scene);
healWhiteMat112.diffuseColor=new BABYLON.Color3(.92,1,.95);
healWhiteMat112.emissiveColor=new BABYLON.Color3(.10,.24,.13);

const healBase112=BABYLON.MeshBuilder.CreateCylinder("HealBase112",{diameter:1.55,height:.24,tessellation:12},scene);
healBase112.parent=healStation112;
healBase112.position.y=.12;
healBase112.material=healBaseMat112;

const healBox112=BABYLON.MeshBuilder.CreateBox("HealBox112",{width:.92,height:.92,depth:.92},scene);
healBox112.parent=healStation112;
healBox112.position.y=1.15;
healBox112.material=healGlowMat112;

const healPlusH112=BABYLON.MeshBuilder.CreateBox("HealPlusH112",{width:.62,height:.18,depth:.08},scene);
healPlusH112.parent=healStation112;
healPlusH112.position.set(0,1.15,-.50);
healPlusH112.material=healWhiteMat112;

const healPlusV112=BABYLON.MeshBuilder.CreateBox("HealPlusV112",{width:.18,height:.62,depth:.08},scene);
healPlusV112.parent=healStation112;
healPlusV112.position.set(0,1.15,-.50);
healPlusV112.material=healWhiteMat112;

const healRing112=BABYLON.MeshBuilder.CreateTorus("HealRing112",{diameter:1.45,thickness:.07,tessellation:24},scene);
healRing112.parent=healStation112;
healRing112.position.y=.36;
healRing112.rotation.x=Math.PI/2;
healRing112.material=healGlowMat112;

function chooseHealSpawn112(){
  let idx=0;
  if(healSpawnPoints112.length>1){
    do{
      idx=Math.floor(Math.random()*healSpawnPoints112.length);
    }while(idx===lastHealSpawnIndex112);
  }
  lastHealSpawnIndex112=idx;
  const p=healSpawnPoints112[idx];
  healStation112.position.set(p.x,0,p.z);
}

function spawnHealPickup112(){
  chooseHealSpawn112();
  healReady112=true;
  healStation112.setEnabled(true);
}

function collectHealPickup112(){
  if(!healReady112 || playerHP110>=PLAYER_HP_MAX110)return;

  healReady112=false;
  healStation112.setEnabled(false);

  healPlayer111(HEAL_PICKUP_AMOUNT112,"เก็บพลังชีวิต");
  tgStatus096("💚 เก็บพลังชีวิต +30 HP • จะเกิดใหม่ในอีก 30 วินาที");

  if(healRespawnTimer112)clearTimeout(healRespawnTimer112);
  healRespawnTimer112=setTimeout(()=>{
    spawnHealPickup112();
    tgStatus096("💚 จุดฟื้นฟูพลังชีวิตเกิดใหม่แล้ว");
  },HEAL_RESPAWN_MS112);
}

spawnHealPickup112();

scene.onBeforeRenderObservable.add(()=>{
  if(playerDead110 || !healReady112)return;

  const tt=performance.now()/1000;
  healBox112.rotation.y+=.025;
  healBox112.position.y=1.15+Math.sin(tt*2.6)*.11;
  healRing112.rotation.z+=.012;

  const pp=player.root.getAbsolutePosition();
  const hp=healStation112.getAbsolutePosition();
  const dx=pp.x-hp.x;
  const dz=pp.z-hp.z;

  if(dx*dx+dz*dz<=HEAL_RADIUS112*HEAL_RADIUS112){
    collectHealPickup112();
  }
});

updateHP110();



// BUILD 179 — PHONE FULLSCREEN LAUNCHER, copied from approved Stage 1 behavior
(function setupPhoneLauncher179(){
  const gate=document.getElementById("mobileLaunchGate");
  const btn=document.getElementById("mobileLaunchButton");
  if(!gate||!btn)return;

  function isPhone179(){
    const ua=navigator.userAgent||"";
    const uaPhone=/iPhone|iPod|Android.*Mobile|Windows Phone|IEMobile|Opera Mini/i.test(ua);
    const sw=Math.min(screen.width||innerWidth||9999,screen.height||innerHeight||9999);
    const coarse=(window.matchMedia&&window.matchMedia("(pointer:coarse)").matches)||navigator.maxTouchPoints>0;
    return uaPhone||(coarse&&sw<=600);
  }

  function resize179(){
    try{engine.resize();}catch(_){}
  }

  async function launch179(){
    btn.disabled=true;
    btn.textContent="กำลังเข้าโหมดเกม...";
    try{
      const el=document.documentElement;
      if(!document.fullscreenElement&&!document.webkitFullscreenElement){
        if(el.requestFullscreen)await el.requestFullscreen({navigationUI:"hide"});
        else if(el.webkitRequestFullscreen)await el.webkitRequestFullscreen();
      }
    }catch(_){}
    try{
      if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock("landscape");
    }catch(_){}
    gate.classList.add("hidden");
    document.body.classList.add("mobile-landscape-ready");
    setTimeout(resize179,100);
    setTimeout(resize179,500);
  }

  if(window.__cpkContinueMobile302&&isPhone179()){gate.classList.add("hidden");document.body.classList.add("mobile-landscape-ready");setTimeout(resize179,100);}
  else if(isPhone179())gate.classList.remove("hidden");
  else gate.classList.add("hidden");

  btn.addEventListener("click",launch179);
  btn.addEventListener("touchend",e=>{e.preventDefault();launch179();},{passive:false});
  window.addEventListener("resize",resize179,{passive:true});
  window.addEventListener("orientationchange",()=>setTimeout(resize179,180),{passive:true});
})();


// =========================================================
// BUILD 181 — Modal visibility controller
// Makes E / fruit mission / attack disappear while reading or taking exam.
// =========================================================
(function syncStudyModalUI181(){
  const book=document.getElementById("bookModal");
  const quiz=document.getElementById("quizModal");

  function sync181(){
    const bookOpen=!!book && !book.classList.contains("hidden");
    const examOpen=!!quiz && !quiz.classList.contains("hidden");
    document.body.classList.toggle("book-modal-open181",bookOpen);
    document.body.classList.toggle("exam-modal-open181",examOpen);
  }

  [book,quiz].forEach(el=>{
    if(!el)return;
    new MutationObserver(sync181).observe(el,{attributes:true,attributeFilter:["class"]});
  });

  sync181();
})();

})();


// Build 263 — แจ้งเตือนเมื่อเริ่มด่าน
try{
  ui.enterGame?.addEventListener("click",()=>{
    setTimeout(()=>toast("👨‍🏫 ก่อนเริ่มเล่น เด็ก ๆ ต้องคุยกับครูและรับภารกิจก่อนทุกครั้ง"),650);
  });
}catch(e){}


// =========================================================
// BUILD 290 — GLOBAL MOBILE/TABLET READING MODE FIX
// Fix: Build 289 could treat children inside a hidden modal as "visible",
// leaving HUD and controls hidden after entering a stage.
// =========================================================
(function build290ReadingMode(){
  const root=document.documentElement;

  // Only real top-level reading/dialog/exam overlays are watched.
  // A child inside a hidden modal can no longer activate reading mode.
  const overlaySelectors290=[
    "#dialogModal","#infoModal","#quizModal","#photoModal","#bookModal","#completeModal",
    "#teacherMission267","#singhaPhotoModal281",
    "#knowledgePin1Modal269","#knowledgePin2Modal278","#knowledgePin3Modal279",
    "#knowledgePin4Modal283","#knowledgePin5Modal282",
    "#stage6GateQuiz288","#modal","#finale"
  ];

  function trulyVisible290(el){
    if(!el || !el.isConnected) return false;
    if(el.closest(".hidden,[hidden]")) return false;
    const s=getComputedStyle(el);
    if(s.display==="none" || s.visibility==="hidden" || s.opacity==="0") return false;
    return true;
  }

  function sync290(){
    const open=overlaySelectors290.some(sel=>{
      const el=document.querySelector(sel);
      return trulyVisible290(el);
    });
    root.classList.toggle("b289-reading",open);
    root.classList.toggle("b290-reading",open);
  }

  const mo=new MutationObserver(sync290);
  mo.observe(document.documentElement,{
    subtree:true,attributes:true,
    attributeFilter:["class","style","hidden","aria-hidden"]
  });

  document.addEventListener("click",()=>requestAnimationFrame(sync290),true);
  document.addEventListener("touchend",()=>requestAnimationFrame(sync290),true);
  window.addEventListener("pageshow",()=>{root.classList.remove("b289-reading","b290-reading");sync290();});
  window.addEventListener("resize",sync290);

  // Safety recovery: on stage load, HUD must never stay hidden from a stale class.
  root.classList.remove("b289-reading","b290-reading");
  setTimeout(sync290,60);
  setInterval(sync290,500);
})();



// BUILD 308 — tablet mission touch scroll exemption
(function(){
  const missionText = document.getElementById("dialogText");
  if(!missionText) return;
  ["touchstart","touchmove","touchend","pointerdown","pointermove","pointerup"].forEach(type=>{
    missionText.addEventListener(type, e=>e.stopPropagation(), {passive:true});
  });
})();


// BUILD 318 — Final summary touch guard.
// Keep vertical swipe gestures inside the final report so game controls/global blockers do not swallow them.
(function build318FinalSummaryTouchGuard(){
  const modal=document.getElementById("completeModal");
  if(!modal) return;

  ["touchstart","touchmove","touchend","pointerdown","pointermove","pointerup"].forEach(type=>{
    modal.addEventListener(type,function(e){
      e.stopPropagation();
    },{passive:true});
  });
})();
