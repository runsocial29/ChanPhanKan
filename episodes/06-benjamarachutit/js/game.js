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
  const STAGE_ID=6;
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

(()=>{
const scene=new THREE.Scene(); scene.background=new THREE.Color(0xb7d7d1); scene.fog=new THREE.Fog(0xb7d7d1,42,105);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,220);
const renderer=new THREE.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,1.7)); renderer.setSize(innerWidth,innerHeight); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; document.querySelector('#game').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xfff1cf,0x52664c,1.05)); const sun=new THREE.DirectionalLight(0xffe4a8,1.20); sun.position.set(-18,30,16); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); scene.add(sun);
const M=(c,r=.82)=>new THREE.MeshStandardMaterial({color:c,roughness:r});

const SAVE_KEY116="chanPhanKanBuild003";
let student116={firstName:"",lastName:"",number:"",room:"",gender:"boy"};
try{
  const save116=JSON.parse(localStorage.getItem(SAVE_KEY116)||"null");
  if(save116?.student)student116={...student116,...save116.student};
}catch(e){}

function mesh(g,m,x=0,y=0,z=0,parent=scene){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
function box(x,y,z,c,px=0,py=0,pz=0,parent=scene){return mesh(new THREE.BoxGeometry(x,y,z),M(c),px,py,pz,parent)}
function cyl(rt,rb,h,c,x,y,z,parent=scene,n=10){return mesh(new THREE.CylinderGeometry(rt,rb,h,n),M(c),x,y,z,parent)}
// terrain + historical paths
box(96,.35,76,0x6d925b,0,-.2,0); box(12,.08,50,0xb79c72,0,.02,12); box(70,.08,7,0xc4ad84,0,.025,25);
for(let i=-42;i<=42;i+=4){ box(3.5,.04,1.2,0xa18c6d,i,.06,25); }
// shrubs and trees
function tree(x,z,s=1){
  const g=new THREE.Group();scene.add(g);g.position.set(x,0,z);
  const leafDark=M(0x315a31),leafMid=M(0x46733b),leafLight=M(0x506e43);

  const trunk=box(.82*s,5.0*s,.82*s,0x67462d,0,2.5*s,0,g);
  trunk.castShadow=true;

  function branch(px,py,pz,w,h,d,rz=0,ry=0){
    const b=box(w*s,h*s,d*s,0x5a3b27,px*s,py*s,pz*s,g);
    b.rotation.z=rz;b.rotation.y=ry;b.castShadow=true;return b;
  }
  branch(-.62,4.55,0,.42,2.15,.42,.70,.15);
  branch(.72,4.45,.06,.42,2.10,.42,-.72,-.18);
  branch(0,5.00,-.35,.38,1.75,.38,.10,.75);
  branch(-.15,5.15,.42,.34,1.55,.34,-.05,-.72);

  function leafBlock(px,py,pz,w,h,d,mat){
    const m=mesh(new THREE.BoxGeometry(w*s,h*s,d*s),mat,px*s,py*s,pz*s,g);
    m.castShadow=true;m.receiveShadow=true;return m;
  }

  leafBlock(-1.55,5.30,.15,2.7,1.25,2.25,leafDark);
  leafBlock( 1.45,5.35,-.05,2.8,1.35,2.35,leafMid);
  leafBlock( 0.00,5.55,.75,2.8,1.20,2.00,leafLight);
  leafBlock( 0.00,5.55,-.95,2.5,1.25,1.90,leafDark);
  leafBlock(-.95,6.25,-.15,2.7,1.35,2.20,leafMid);
  leafBlock(1.05,6.35,.18,2.6,1.40,2.15,leafDark);
  leafBlock(0,6.40,.95,2.15,1.20,1.75,leafLight);
  leafBlock(-.55,7.15,0,2.25,1.25,1.95,leafDark);
  leafBlock(.75,7.20,.10,2.15,1.20,1.85,leafMid);
  leafBlock(.05,7.75,0,1.80,1.05,1.60,leafLight);
  leafBlock(-2.05,6.05,-.25,1.35,1.05,1.35,leafLight);
  leafBlock(2.05,6.05,.10,1.35,1.00,1.30,leafLight);
}
[[-34,-13,1.2],[-26,14,1],[-35,23,1.15],[34,-12,1.1],[27,15,.95],[37,24,1.15],[-18,-20,.85],[19,-21,.9]].forEach(v=>tree(...v));
function bush(x,z,scale=1){
  const g=new THREE.Group();scene.add(g);g.position.set(x,0,z);
  const dark=M(0x486f39),mid=M(0x5f8446),light=M(0x587348);

  function leaf(px,py,pz,w,h,d,mat){
    const m=mesh(new THREE.BoxGeometry(w*scale,h*scale,d*scale),mat,px*scale,py*scale,pz*scale,g);
    m.castShadow=true;m.receiveShadow=true;return m;
  }

  // compact trimmed shrub — low, asymmetrical, no huge cubes
  leaf(-.34,.33,0,.82,.52,.72,dark);
  leaf(.34,.36,.02,.86,.58,.74,mid);
  leaf(0,.66,-.02,.72,.36,.66,light);
}
// Build 133 Rollback — อาคารเรียนหลังแรก อิงภาพประวัติศาสตร์
const school=new THREE.Group(); scene.add(school);

const oldWood=0x6c4b34, oldWoodDark=0x463126, oldWoodMid=0x8b6748;
const plaster=0xe5dcc5, plasterShade=0xc8bda5;
const windowDark=0x314141, roofColor=0x5b5148, roofEdge=0x3f3832;
const stepColor=0x81715f;

// หลังคาปั้นหยาทรงยาว มีสันกลางยาวเหมือนภาพเก่า
function hippedRoof117(w,d,y,z,parent){
  // Build 133 Rollback — indexed hipped-roof geometry
  // 4 eave corners + 2 ridge endpoints
  const hh=2.15;
  const ri=d*.34;

  const vertices=new Float32Array([
    -w/2, 0, -d/2,   // 0 front-left eave
     w/2, 0, -d/2,   // 1 front-right eave
     w/2, 0,  d/2,   // 2 back-right eave
    -w/2, 0,  d/2,   // 3 back-left eave
    -w/2+ri, hh, 0,  // 4 left ridge
     w/2-ri, hh, 0   // 5 right ridge
  ]);

  // Correct winding for four roof planes:
  // front trapezoid, back trapezoid, left hip, right hip
  const indices=[
    0,1,5,  0,5,4,
    3,4,5,  3,5,2,
    0,4,3,
    1,2,5
  ];

  const geom=new THREE.BufferGeometry();
  geom.setAttribute('position',new THREE.BufferAttribute(vertices,3));
  geom.setIndex(indices);
  geom.computeVertexNormals();

  const mat=new THREE.MeshStandardMaterial({
    color:roofColor,
    roughness:.94,
    side:THREE.DoubleSide,
    flatShading:false
  });

  const roof=new THREE.Mesh(geom,mat);
  roof.position.set(0,y,z);
  roof.castShadow=true;
  roof.receiveShadow=true;
  parent.add(roof);

  // Build 133 Rollback: subtle roof tile rows to avoid a flat single-color roof.
  const rowCount=9;
  for(let i=1;i<rowCount;i++){
    const t=i/rowCount;
    const zFront=z-d/2 + (d/2)*t;
    const zBack=z+d/2 - (d/2)*t;
    const yRow=y + hh*t*.88;
    const rowW=w - (2*ri*t);
    box(Math.max(2,rowW),.045,.07,0x75685c,0,yRow,zFront,parent);
    box(Math.max(2,rowW),.045,.07,0x75685c,0,yRow,zBack,parent);
  }

  // ridge + eave trim
  box(w-2*ri,.13,.15,roofEdge,0,y+hh+.03,z,parent);
  box(w+.44,.13,.15,roofEdge,0,y-.04,z-d/2-.07,parent);
  box(w+.44,.13,.15,roofEdge,0,y-.04,z+d/2+.07,parent);

  // side fascia, improves silhouette from oblique angles
  const sideLen=Math.hypot(ri,d/2);
  const sideAngle=Math.atan2(hh,sideLen);
  const leftMidX=-w/2+ri/2;
  const rightMidX=w/2-ri/2;
  box(sideLen,.12,.14,roofEdge,leftMidX,y+hh/2,z-d/4,parent).rotation.z=sideAngle;
  box(sideLen,.12,.14,roofEdge,rightMidX,y+hh/2,z-d/4,parent).rotation.z=-sideAngle;

  return roof;
}
// ฐานอาคารต่ำและยาว
box(31.4,.52,8.2,0xb4a991,0,.68,-12,school);
box(31.8,.22,8.7,stepColor,0,.31,-12,school);

// ตัวอาคารด้านหลังระเบียง
box(30.4,3.55,4.45,plaster,0,3.05,-13.45,school);

// ระเบียงด้านหน้าเต็มแนว
box(30.8,.26,2.80,oldWoodMid,0,1.42,-9.72,school);
box(31.0,.22,.22,oldWoodDark,0,5.42,-8.54,school);

// เสาระเบียงถี่สม่ำเสมอ
for(let x=-14.2;x<=14.21;x+=2.58){
  box(.23,3.90,.23,oldWood,x,3.39,-8.72,school);
  box(.36,.30,.36,oldWoodDark,x,1.49,-8.72,school);
}

// ช่องหน้าต่างยาว
const wx=[-12.1,-9.35,-6.60,-3.85,3.85,6.60,9.35,12.1];
for(const x of wx){
  box(1.52,2.00,.14,oldWood,x,3.30,-11.13,school);
  box(1.27,1.75,.18,windowDark,x,3.30,-10.99,school);
  box(.07,1.72,.20,plasterShade,x,3.30,-10.87,school);
  box(1.24,.07,.20,plasterShade,x,3.30,-10.87,school);
}

// ประตูคู่กลาง
box(3.08,3.03,.25,oldWoodDark,0,3.02,-11.08,school);
box(1.25,2.66,.14,0x57402f,-.70,3.01,-10.91,school);
box(1.25,2.66,.14,0x57402f,.70,3.01,-10.91,school);

// Build 133 Rollback — ราวระเบียงลายกากบาท X อิงภาพประวัติศาสตร์จริง
function railX121(a,b,z){
  const panelW=2.45;
  const railYLow=1.72;
  const railYHigh=2.42;
  const railH=railYHigh-railYLow;

  // top and bottom rails
  box(b-a,.12,.12,oldWoodDark,(a+b)/2,railYLow,z,school);
  box(b-a,.13,.13,oldWoodDark,(a+b)/2,railYHigh,z,school);

  for(let x=a;x<b-.05;x+=panelW){
    const right=Math.min(x+panelW,b);
    const w=right-x;
    const mid=(x+right)/2;

    // vertical posts separating each X panel
    box(.10,railH+.12,.10,oldWood, x, (railYLow+railYHigh)/2,z,school);
    if(right>=b-.05) box(.10,railH+.12,.10,oldWood,right,(railYLow+railYHigh)/2,z,school);

    // X diagonals
    const diagLen=Math.hypot(w,railH);
    const ang=Math.atan2(railH,w);

    const d1=box(diagLen,.09,.09,oldWood,mid,(railYLow+railYHigh)/2,z-.01,school);
    d1.rotation.z=ang;

    const d2=box(diagLen,.09,.09,oldWood,mid,(railYLow+railYHigh)/2,z+.01,school);
    d2.rotation.z=-ang;
  }
}
railX121(-14.1,-2.35,-8.47);
railX121(2.35,14.1,-8.47);

// หลังคาหลัก
hippedRoof117(33.0,10.25,5.34,-12,school);

// หน้าจั่วกลาง
const shp=new THREE.Shape();
shp.moveTo(-2.55,0); shp.lineTo(0,1.66); shp.lineTo(2.55,0); shp.lineTo(-2.55,0);
const gable117=new THREE.Mesh(new THREE.ShapeGeometry(shp),M(plaster));
gable117.position.set(0,5.37,-7.47); gable117.castShadow=true; school.add(gable117);

function gbeam117(x,y,w,r=0){
  const b=box(w,.14,.13,oldWoodDark,x,y,-7.31,school); b.rotation.z=r; return b;
}
const ga=Math.atan2(1.66,2.55);
gbeam117(-1.25,6.16,3.05,ga); gbeam117(1.25,6.16,3.05,-ga); gbeam117(0,5.40,5.15,0);

// มุขกลางยื่นหน้า
hippedRoof117(6.4,3.25,5.07,-8.52,school);
for(const x of [-2.12,2.12]){
  box(.32,3.62,.32,oldWood,x,3.30,-7.90,school);
  box(.45,.28,.45,oldWoodDark,x,1.50,-7.90,school);
}

// บันไดกลางและทางเดิน
for(let i=0;i<4;i++)box(5.55-i*.34,.20,1.00,stepColor,0,1.20-i*.23,-7.22+i*.66,school);
box(3.85,.07,21.0,0xb3a68f,0,.05,2.20);

// Build 133 Rollback — ป้ายโรงเรียนใช้ภาพป้ายจริงที่ผู้ใช้ส่ง
const realSignTex119=new THREE.TextureLoader().load('assets/school-sign-transparent.png');
realSignTex119.colorSpace=THREE.SRGBColorSpace;
realSignTex119.anisotropy=8;
const realSignMat119=new THREE.MeshBasicMaterial({
  map:realSignTex119,
  transparent:true,
  alphaTest:.08,
  depthWrite:true,
  toneMapped:false
});
const realSign119=mesh(
  new THREE.PlaneGeometry(5.65,1.78),
  realSignMat119,
  0,6.42,-6.86,school
);
// Build 133 Rollback — ธงชาติไทย 5 แถบ แดง-ขาว-น้ำเงิน-ขาว-แดง
const flagX120=-9.5,flagZ120=-4.1;
// Build 234 — เสาธงมีฐานยกสูง + สิงห์ศิลา 3D คู่ข้างเสาธง
const flagStone234=0x6f665a;
const flagStoneDark234=0x4b443d;
const lionStone234=0x57493f;
const lionStoneLight234=0x6f5c4d;

// ฐานเสาธงแบบขั้น 3 ระดับ
box(4.8,.32,4.8,flagStoneDark234,flagX120,.16,flagZ120);
box(3.8,.30,3.8,flagStone234,flagX120,.47,flagZ120);
box(2.8,.26,2.8,0x8b8176,flagX120,.75,flagZ120);
cyl(.62,.72,.58,0x9a9085,flagX120,1.03,flagZ120);

// ยกเสาธงขึ้นให้เริ่มจากบนฐาน
cyl(.07,.10,9.0,0xd7d6d1,flagX120,5.28,flagZ120);

// Build 236 — ปรับโมเดลสิงห์ศิลาใหม่ ให้ใกล้ภาพจริงมากขึ้น
// ทิศหน้าเริ่มต้นของโมเดลคือ +Z = หันออกจากอาคารเรียน / ทิศเดียวกับด้านหน้าป้ายโรงเรียน
function stoneLion236(name,x,z,faceDir=0){
  const root=new THREE.Group();
  root.name=name;
  root.position.set(x,0,z);
  root.rotation.y=faceDir;
  scene.add(root);

  const stoneMat236=new THREE.MeshStandardMaterial({
    color:0x5b4c41,
    roughness:.98,
    metalness:0
  });
  const stoneLight236=new THREE.MeshStandardMaterial({
    color:0x756457,
    roughness:.98,
    metalness:0
  });
  const stoneDark236=new THREE.MeshStandardMaterial({
    color:0x382f2a,
    roughness:.98,
    metalness:0
  });
  const toothMat236=new THREE.MeshStandardMaterial({
    color:0xb6aa98,
    roughness:1,
    metalness:0
  });

  function addBox(n,w,h,d,mat,x,y,z,rx=0,ry=0,rz=0){
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
    m.name=n; m.position.set(x,y,z); m.rotation.set(rx,ry,rz);
    m.castShadow=true; m.receiveShadow=true; root.add(m); return m;
  }
  function addSphere(n,r,mat,x,y,z,sx=1,sy=1,sz=1){
    const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,10),mat);
    m.name=n; m.position.set(x,y,z); m.scale.set(sx,sy,sz);
    m.castShadow=true; m.receiveShadow=true; root.add(m); return m;
  }
  function addCyl(n,rt,rb,h,mat,x,y,z,rx=0,ry=0,rz=0){
    const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,12),mat);
    m.name=n; m.position.set(x,y,z); m.rotation.set(rx,ry,rz);
    m.castShadow=true; m.receiveShadow=true; root.add(m); return m;
  }
  function addTorus(n,R,tube,mat,x,y,z,rx=0,ry=0,rz=0){
    const m=new THREE.Mesh(new THREE.TorusGeometry(R,tube,8,18),mat);
    m.name=n; m.position.set(x,y,z); m.rotation.set(rx,ry,rz);
    m.castShadow=true; root.add(m); return m;
  }

  // ฐานหินเตี้ยเหมือนของจริง
  addBox(name+"Base",2.35,.24,2.65,stoneDark236,0,.12,0);
  addBox(name+"BaseTop",2.10,.12,2.40,stoneLight236,0,.30,0);

  // ลำตัวสิงห์นั่ง: อกสูง เอวคอด สะโพกใหญ่
  addSphere(name+"Torso",.92,stoneMat236,0,1.53,.05,.78,1.20,.80);
  addSphere(name+"Chest",.72,stoneLight236,0,2.08,.43,.90,1.18,.63);
  addSphere(name+"Hip",.78,stoneMat236,0,1.26,-.55,1.00,.88,1.02);

  // ขาหน้าตรง แข็งแรง
  addCyl(name+"ForeLegL",.24,.30,1.48,stoneLight236,-.44,.92,.55);
  addCyl(name+"ForeLegR",.24,.30,1.48,stoneLight236,.44,.92,.55);
  addSphere(name+"FrontPawL",.34,stoneMat236,-.44,.34,.72,1.08,.56,1.28);
  addSphere(name+"FrontPawR",.34,stoneMat236,.44,.34,.72,1.08,.56,1.28);

  // ขาหลังพับนั่ง
  addSphere(name+"ThighL",.50,stoneMat236,-.58,.82,-.47,.85,1.05,1.08);
  addSphere(name+"ThighR",.50,stoneMat236,.58,.82,-.47,.85,1.05,1.08);
  addSphere(name+"RearPawL",.35,stoneMat236,-.58,.34,-.25,1.12,.58,1.25);
  addSphere(name+"RearPawR",.35,stoneMat236,.58,.34,-.25,1.12,.58,1.25);

  // คอหนาและหัวทรงเหลี่ยมแบบสิงห์ศิลา
  addSphere(name+"Neck",.70,stoneMat236,0,2.58,.12,.92,1.06,.85);
  addSphere(name+"HeadCore",.76,stoneLight236,0,3.18,.18,1.00,.94,.88);

  // แผงขนด้านข้างและด้านหลังหัว
  addSphere(name+"ManeL",.47,stoneMat236,-.57,3.17,.00,.82,1.28,.72);
  addSphere(name+"ManeR",.47,stoneMat236,.57,3.17,.00,.82,1.28,.72);
  addSphere(name+"ManeTop",.49,stoneMat236,0,3.76,.02,1.18,.68,.70);

  // สันแผงขนเป็นปุ่ม/กลีบหิน
  for(let i=-3;i<=3;i++){
    addSphere(name+"ManeCurl"+i,.15,stoneLight236,i*.17,3.72-Math.abs(i)*.035,.34,1.05,.70,.55);
  }
  for(let i=0;i<4;i++){
    addSphere(name+"SideCurlL"+i,.13,stoneLight236,-.69,3.43-i*.23,.30,1,.78,.58);
    addSphere(name+"SideCurlR"+i,.13,stoneLight236,.69,3.43-i*.23,.30,1,.78,.58);
  }

  // ปากกว้างยื่นออก ลักษณะเด่นของสิงห์ศิลาโรงเรียน
  addSphere(name+"UpperMuzzle",.51,stoneMat236,0,3.10,.78,1.18,.55,.72);
  addBox(name+"UpperLip",1.20,.22,.42,stoneLight236,0,2.98,1.00);
  addBox(name+"LowerJaw",1.16,.34,.50,stoneDark236,0,2.77,.92);

  // ฟันสองแถวให้เห็นชัด
  for(let i=-3;i<=3;i++){
    addBox(name+"UpperTooth"+i,.10,.16,.11,toothMat236,i*.15,2.96,1.20);
    addBox(name+"LowerTooth"+i,.10,.14,.10,toothMat236,i*.15,2.82,1.18);
  }

  // จมูกและรูจมูก
  addSphere(name+"Nose",.22,stoneDark236,0,3.16,1.19,1.25,.70,.60);
  addSphere(name+"NostrilL",.055,new THREE.MeshBasicMaterial({color:0x171310}),-.09,3.17,1.35,1,1,.5);
  addSphere(name+"NostrilR",.055,new THREE.MeshBasicMaterial({color:0x171310}),.09,3.17,1.35,1,1,.5);

  // ตาโปนกลมแบบของจริง
  addSphere(name+"EyeSocketL",.23,stoneMat236,-.29,3.38,.82,1.10,1.10,.72);
  addSphere(name+"EyeSocketR",.23,stoneMat236,.29,3.38,.82,1.10,1.10,.72);
  addSphere(name+"EyeL",.115,new THREE.MeshStandardMaterial({color:0x241f1b,roughness:1}),-.29,3.40,1.00,1,1,.48);
  addSphere(name+"EyeR",.115,new THREE.MeshStandardMaterial({color:0x241f1b,roughness:1}),.29,3.40,1.00,1,1,.48);

  // คิ้วหนาโค้ง
  addTorus(name+"BrowL",.24,.065,stoneMat236,-.29,3.49,.95,Math.PI/2,0,.12);
  addTorus(name+"BrowR",.24,.065,stoneMat236,.29,3.49,.95,Math.PI/2,0,-.12);

  // หู
  addSphere(name+"EarL",.23,stoneMat236,-.61,3.57,.23,.72,1.06,.48);
  addSphere(name+"EarR",.23,stoneMat236,.61,3.57,.23,.72,1.06,.48);

  // ลายเกล็ดหน้าอกเป็นแถวโค้ง
  for(let row=0;row<5;row++){
    const count=4+row;
    for(let col=0;col<count;col++){
      const xx=(col-(count-1)/2)*.20;
      const yy=2.38-row*.19;
      const width=.085;
      addSphere(name+"ChestScale"+row+"_"+col,width,stoneLight236,xx,yy,.95,1.05,.72,.45);
    }
  }

  // เส้นโค้งรอบอก/สร้อยแกะสลัก
  addTorus(name+"ChestArc1",.55,.055,stoneDark236,0,2.38,.79,Math.PI/2,0,0);
  addTorus(name+"ChestArc2",.43,.045,stoneDark236,0,2.20,.85,Math.PI/2,0,0);

  // หางโค้งขึ้นด้านหลัง
  const tailPts=[
    new THREE.Vector3(.62,1.05,-.78),
    new THREE.Vector3(.98,1.40,-.95),
    new THREE.Vector3(1.00,1.82,-.70),
    new THREE.Vector3(.78,2.18,-.48)
  ];
  const tailGeo=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts),18,.115,8,false);
  const tail=new THREE.Mesh(tailGeo,stoneMat236);
  tail.name=name+"Tail"; tail.castShadow=true; root.add(tail);
  addSphere(name+"TailTip",.19,stoneLight236,.76,2.18,-.46,.95,1.10,.90);

  // ทำให้สัดส่วนใกล้สิงห์จริง: สูงประมาณ 3 หน่วยกว่า ไม่ใหญ่เกินฉาก
  root.scale.set(.82,.82,.82);
  return root;
}

// สิงห์ศิลาคู่ข้างเสาธง:
// หันหลังให้อาคารเรียน และหันหน้าออกไปทางเดียวกับด้านหน้าป้ายโรงเรียน (+Z)
stoneLion236("StoneLionLeft236",flagX120-3.25,flagZ120+.10,0);
stoneLion236("StoneLionRight236",flagX120+3.25,flagZ120+.10,0);

const flagW120=3.10, unit120=.30;
const flagCenterX120=flagX120+flagW120/2+.08;
const flagCenterY120=8.18;

function stripe120(y,h,color){
  const m=box(flagW120,h,.065,color,flagCenterX120,y,flagZ120);
  m.castShadow=true;return m;
}

// total ratio 1:1:2:1:1
stripe120(flagCenterY120+unit120*2.5,unit120,0xd9272e);
stripe120(flagCenterY120+unit120*1.5,unit120,0xf7f4ed);
stripe120(flagCenterY120,unit120*2,0x243b87);
stripe120(flagCenterY120-unit120*1.5,unit120,0xf7f4ed);
stripe120(flagCenterY120-unit120*2.5,unit120,0xd9272e);
// Build 133 Rollback — สวนหน้าอาคารแบบโปร่ง เป็นแถว ไม่รก
const gardenPoints121=[
  // two rows bordering the central path
  [-4.4,-2.5,.85],[4.4,-2.5,.85],
  [-4.6,1.2,.80],[4.6,1.2,.80],
  [-4.7,5.0,.78],[4.7,5.0,.78],
  [-4.9,8.8,.76],[4.9,8.8,.76],

  // near building, but keep stairs visible
  [-8.0,-5.0,.78],[8.0,-5.0,.78],
  [-11.2,-5.2,.72],[11.2,-5.2,.72],

  // outer garden accents
  [-10.5,4.5,.68],[10.5,4.5,.68],
  [-13.2,9.5,.66],[13.2,9.5,.66]
];
gardenPoints121.forEach(v=>bush(v[0],v[1],v[2]));

// low hedge strips beside approach path
function hedge121(x,z,len,alongZ=false){
  const matA=M(0x4b733d),matB=M(0x536f43);
  const count=Math.max(2,Math.floor(len/1.15));
  for(let i=0;i<count;i++){
    const t=(i/(count-1)-.5)*len;
    const px=alongZ?x:x+t;
    const pz=alongZ?z+t:z;
    const m=mesh(new THREE.BoxGeometry(.95,.56,.78),i%2?matA:matB,px,.34,pz);
    m.castShadow=true;m.receiveShadow=true;
  }
}
hedge121(-2.95,4.5,15.5,true);
hedge121(2.95,4.5,15.5,true);

// Build 142 — ป้ายหน้าโรงเรียนเบญจมราชูทิศแทนเสาคู่เดิม
// อ้างอิงป้ายจริง: พื้นดำ ตัวอักษรทอง กรอบปูนสีอ่อน ฐานขั้นบันได
// ไม่มีเสาโล่งสองต้น และไม่มีกระถางต้นไม้หน้าป้าย
function frontSchoolSign142(x,z){
  const g=new THREE.Group(); scene.add(g); g.position.set(x,0,z);
  const stone=0xd2c8b3, stoneShade=0xa99f8b, blackStone=0x101311, gold=0xd7a72e;

  // ฐานกว้างแบบป้ายจริง
  box(14.6,.22,2.25,stoneShade,0,.11,0,g);
  box(13.9,.28,1.92,stone,0,.36,0,g);
  box(13.2,.28,1.58,stoneShade,0,.64,0,g);

  // แผงป้ายดำและกรอบซ้าย-ขวาที่เป็นส่วนเดียวกับป้าย
  box(11.7,3.55,.42,blackStone,0,2.72,0,g);
  box(.58,4.30,.70,stone,-6.15,2.53,0,g);
  box(.58,4.30,.70,stone, 6.15,2.53,0,g);
  box(12.65,.46,.70,stone,0,4.47,0,g);

  // ยอดกลางทรงไทยแบบเรียบ เพื่อให้ silhouette ใกล้ป้ายจริง
  box(4.65,.55,.70,stone,0,4.86,0,g);
  const crown=new THREE.Shape();
  crown.moveTo(-2.20,0); crown.lineTo(-1.55,.35); crown.lineTo(-.78,1.02);
  crown.lineTo(0,1.72); crown.lineTo(.78,1.02); crown.lineTo(1.55,.35); crown.lineTo(2.20,0); crown.lineTo(-2.20,0);
  const crownMesh=new THREE.Mesh(new THREE.ShapeGeometry(crown),M(stone));
  crownMesh.position.set(0,5.12,.02); crownMesh.castShadow=true; g.add(crownMesh);

  // ข้อความบนป้าย ใช้ CanvasTexture เพื่อให้คมชัดและคงพื้นดำจริง
  const c=document.createElement('canvas'); c.width=2048; c.height=700;
  const ctx=c.getContext('2d');
  ctx.clearRect(0,0,c.width,c.height);
  ctx.fillStyle='#101311'; ctx.fillRect(0,0,c.width,c.height);
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillStyle='#d7a72e';
  ctx.font='700 112px "Noto Sans Thai", Tahoma, sans-serif';
  ctx.fillText('โรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี',1024,280);
  ctx.font='700 64px Georgia, serif';
  ctx.fillText('BENCHAMARACHUTHIT SCHOOL CHANTHABURI',1024,455);
  // Build 146 — เอาสัญลักษณ์มงกุฎเดิมออก ใช้ตราพระเกี้ยวจริงของโรงเรียนแทน
  const tex=new THREE.CanvasTexture(c); tex.colorSpace=THREE.SRGBColorSpace; tex.anisotropy=8;
  const face=new THREE.Mesh(new THREE.PlaneGeometry(11.45,3.32),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));
  face.position.set(0,2.72,.225); g.add(face);

  // Build 146 — ตราพระเกี้ยวจริงของโรงเรียน วางกึ่งกลางยอดป้าย
  const crestTex142=new THREE.TextureLoader().load('./assets/school-crest-real.png');
  crestTex142.colorSpace=THREE.SRGBColorSpace;
  crestTex142.anisotropy=8;
  const crestMat142=new THREE.MeshBasicMaterial({
    map:crestTex142, transparent:true, alphaTest:.04,
    side:THREE.DoubleSide, toneMapped:false
  });
  const crestReal142=new THREE.Mesh(new THREE.PlaneGeometry(.92,1.55),crestMat142);
  crestReal142.position.set(0,5.47,.40);
  g.add(crestReal142);

  // ธงเหลืองและธงชาติไทยบนยอดกรอบป้าย
  function flagPole142(px,isThai){
    cyl(.035,.035,2.15,0xb7b2a5,px,5.55,.05,g,8);
    if(isThai){
      const fc=document.createElement('canvas'); fc.width=360; fc.height=240;
      const f=fc.getContext('2d');
      f.fillStyle='#d9272e';f.fillRect(0,0,360,40);f.fillRect(0,200,360,40);
      f.fillStyle='#ffffff';f.fillRect(0,40,360,40);f.fillRect(0,160,360,40);
      f.fillStyle='#243a73';f.fillRect(0,80,360,80);
      const ft=new THREE.CanvasTexture(fc);ft.colorSpace=THREE.SRGBColorSpace;
      const fm=new THREE.Mesh(new THREE.PlaneGeometry(1.15,.76),new THREE.MeshBasicMaterial({map:ft,side:THREE.DoubleSide,toneMapped:false}));
      fm.position.set(px+.58,6.20,.05);g.add(fm);
    }else{
      const fm=mesh(new THREE.PlaneGeometry(1.05,.68),M(0xe2c54c),px+.53,6.18,.05,g); fm.material.side=THREE.DoubleSide;
    }
  }
  flagPole142(-5.55,false); flagPole142(5.55,true);
  return g;
}
frontSchoolSign142(-11.0,19.5); // Build 146 — ย้ายป้ายไปทางซ้ายและเข้าใกล้อาคารเพื่อไม่ขวางทางเข้า
// Build 134 — ลานสักการะพระบรมรูปรัชกาลที่ 5 (เอกลักษณ์เบญจมราชูทิศ)
// วางในสนามด้านซ้ายของแนวทางเดินกลาง เพื่อไม่บังอาคารเรียน/ครู/หลักฐาน
function ramaVShrine134(x,z){
  const g=new THREE.Group(); scene.add(g); g.position.set(x,0,z);
  const granite=0xb9b8b0, graniteLight=0xd0cec4, graniteDark=0x777872;
  const bronze=0x4b4a45, bronzeDark=0x30312f;

  // ลานและขั้นบันไดหิน — ไม่มีดอกไม้ตามแบบที่ตกลง
  box(10.6,.16,7.8,0xa8a59b,0,.08,0,g);
  box(8.8,.28,5.9,graniteDark,0,.22,-.25,g);
  for(let i=0;i<4;i++) box(8.1-i*.55,.24,1.05,graniteLight,0,.36+i*.20,2.25-i*.52,g);

  // ฐานอนุสาวรีย์
  box(5.5,.42,2.75,granite,0,.62,-.65,g);
  box(4.7,.34,2.30,graniteLight,0,.99,-.68,g);
  box(3.55,1.55,1.72,granite,0,1.90,-.75,g);
  box(3.90,.20,1.95,graniteLight,0,2.72,-.75,g);

  // แผ่นตราด้านหน้าฐานแบบนูนต่ำ
  const crest=cyl(.34,.34,.10,bronzeDark,0,1.92,.14,g,16); crest.rotation.x=Math.PI/2;
  box(.14,.62,.12,bronzeDark,0,1.88,.20,g);
  box(.52,.10,.12,bronzeDark,0,1.60,.20,g);

  // ฉากหินทรงซุ้มไทยด้านหลังพระบรมรูป
  box(5.35,5.15,.52,granite,0,5.05,-1.38,g);
  box(6.65,2.45,.52,granite,0,3.65,-1.38,g);
  // ยอดซุ้มแหลม ใช้ ShapeGeometry เพื่อให้เงารูปทรงใกล้ภาพจริง
  const arch=new THREE.Shape();
  arch.moveTo(-2.68,0); arch.lineTo(-2.05,1.18); arch.lineTo(-1.10,1.88);
  arch.lineTo(0,3.08); arch.lineTo(1.10,1.88); arch.lineTo(2.05,1.18); arch.lineTo(2.68,0); arch.lineTo(-2.68,0);
  const archMesh=new THREE.Mesh(new THREE.ShapeGeometry(arch),M(granite));
  archMesh.position.set(0,6.45,-1.10); archMesh.castShadow=true; archMesh.receiveShadow=true; g.add(archMesh);
  // เส้นกรอบซุ้มชั้นใน
  box(3.85,.11,.12,graniteDark,0,7.03,-.80,g);
  const trimL=box(2.20,.11,.12,graniteDark,-1.02,7.83,-.80,g); trimL.rotation.z=.72;
  const trimR=box(2.20,.11,.12,graniteDark,1.02,7.83,-.80,g); trimR.rotation.z=-.72;

  // Build 135 — ใช้ภาพพระบรมรูปรัชกาลที่ 5 จริงที่ผู้ใช้จัดเตรียม
  // ตัดพื้นหลังสีขาวออกเป็น PNG โปร่งใส แล้ววางแทนโมเดล voxel เดิม
  const ramaVTex135=new THREE.TextureLoader().load('assets/rama-v-real-statue.png');
  ramaVTex135.colorSpace=THREE.SRGBColorSpace;
  ramaVTex135.anisotropy=8;
  const ramaVMat135=new THREE.MeshBasicMaterial({
    map:ramaVTex135,
    transparent:true,
    alphaTest:.06,
    depthWrite:true,
    toneMapped:false,
    side:THREE.DoubleSide
  });
  const ramaVReal135=new THREE.Mesh(
    new THREE.PlaneGeometry(2.12,4.72),
    ramaVMat135
  );
  ramaVReal135.position.set(0,5.00,-.18);
  ramaVReal135.castShadow=false;

  // Build 141 — ให้ภาพพระบรมรูปหันเข้าหากล้องเฉพาะแกน Y
  // คงแนวตั้งเดิมไว้ จึงไม่เอียงตามมุมก้ม/เงยของกล้อง
  const ramaVCamPos136=new THREE.Vector3();
  const ramaVWorldPos136=new THREE.Vector3();
  ramaVReal135.onBeforeRender=function(renderer,scene,camera){
    camera.getWorldPosition(ramaVCamPos136);
    this.getWorldPosition(ramaVWorldPos136);
    const dx=ramaVCamPos136.x-ramaVWorldPos136.x;
    const dz=ramaVCamPos136.z-ramaVWorldPos136.z;
    this.rotation.y=Math.atan2(dx,dz);
    this.rotation.x=0;
    this.rotation.z=0;
  };
  g.add(ramaVReal135);

  // โคม/ยอดประดับสองข้างของฐาน
  for(const sx of [-2.55,2.55]){
    cyl(.18,.24,.72,bronzeDark,sx,1.60,-.15,g,12);
    const fin=cyl(.08,.30,.55,bronzeDark,sx,2.20,-.15,g,10); fin.rotation.z=0;
  }
  return g;
}
// Build 146 — ย้ายฐานพระบรมรูปรัชกาลที่ 5 ไปฝั่งขวาของลานตามตำแหน่งที่ผู้ใช้เลือก
ramaVShrine134(23.0,6.2); // Build 146 — ขยับไปฝั่งขวาใกล้ต้นไม้

// Build 133 Rollback — ตัวละครมาตรฐานจันท์ผ่านกาล
function person(x,z,opt={}){
  const g=new THREE.Group();
  const teacher=!!opt.teacher;
  const historical=!!opt.historical;
  const gender=opt.gender||"boy";

  const skin=opt.skin||0xd59b70;
  const skinLight=0xe4ad7e;
  const white=0xf2f1eb, shirtShadow=0xd7d7d1;
  const brown=0x68421f, brownDark=0x3e2817;
  const blue=0x1c4c82, black=0x080a0c, dark=0x15191b;
  const khaki=0xa98a56, khakiDark=0x70583a, gold=0xe4ae29;
  const oldShirt=0xe9dfc9, oldLower=0x4d4136;

  const shirt=teacher?khaki:(historical?oldShirt:white);
  const lower=teacher?khakiDark:(historical?oldLower:(gender==="girl"?blue:brown));
  const shoes=(gender==="girl"||teacher)?black:brownDark;

  function p(n,w,hh,d,px,py,pz,color){
    const m=box(w,hh,d,color,px,py,pz,g);
    m.name=n;
    return m;
  }

  // torso / uniform
  p("Torso",2.72,3.42,1.52,0,4.82,0,shirt);
  p("ShirtFront",2.20,2.80,.09,0,4.86,.80,teacher?khaki:shirtShadow);
  for(let i=0;i<3;i++)p("Button"+i,.13,.13,.08,0,5.70-i*.70,.87,dark);
  p("Pocket",.72,.58,.11,.70,5.24,.87,teacher?khakiDark:white);
  p("NameTag",.57,.16,.12,-.70,5.43,.88,teacher?gold:dark);

  // BJ badge for present-day player
  if(!teacher&&!historical){
    p("BJBadgeBase",.82,.44,.08,-.68,5.14,.93,white);
    const badge=document.createElement("canvas");
    badge.width=256;badge.height=128;
    const ctx=badge.getContext("2d");
    ctx.clearRect(0,0,256,128);
    ctx.font="bold 70px Tahoma";
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillStyle="#18396f";
    ctx.fillText("บ.จ.",128,68);
    const tex=new THREE.CanvasTexture(badge);
    const plane=mesh(new THREE.PlaneGeometry(.76,.38),new THREE.MeshBasicMaterial({map:tex,transparent:true}),-.68,5.14,.985,g);
    plane.rotation.y=0;
  }

  // belt
  p("Belt",2.76,.34,1.57,0,3.24,0,teacher?khakiDark:brownDark);
  p("Buckle",.40,.32,.11,0,3.24,.85,gold);

  // head + layered hair
  p("Head",2.48,2.48,2.28,0,7.65,0,skinLight);
  p("HairTop",2.58,.68,2.38,0,8.72,-.02,dark);
  p("HairFront",2.58,.62,.38,0,8.30,1.10,dark);
  p("HairSideL",.38,1.38,2.28,-1.20,8.12,-.02,dark);
  p("HairSideR",.38,1.38,2.28,1.20,8.12,-.02,dark);
  p("HairBack",2.38,1.20,.36,0,8.13,-1.10,dark);

  if(!teacher&&gender==="girl"&&!historical){
    p("LongHairBack",2.42,3.35,.46,0,6.85,-1.10,dark);
    p("LongHairL",.48,2.75,2.18,-1.18,6.95,-.05,dark);
    p("LongHairR",.48,2.75,2.18,1.18,6.95,-.05,dark);
  }

  // face
  p("EyeWhiteL",.48,.45,.11,-.55,7.80,1.17,0xf8f8f8);
  p("EyeWhiteR",.48,.45,.11,.55,7.80,1.17,0xf8f8f8);
  p("EyeL",.20,.28,.12,-.55,7.78,1.23,black);
  p("EyeR",.20,.28,.12,.55,7.78,1.23,black);
  p("Mouth",.52,.13,.11,0,7.14,1.18,brownDark);

  // Build 286 — นักเรียนปัจจุบันใช้เสื้อแขนสั้น; ครู/นักเรียนอดีตคงรูปแบบเดิม
  let armL,armR;
  if(!teacher&&!historical){
    armL=p("ArmL",.78,1.20,.84,-1.73,5.76,0,shirt);
    armR=p("ArmR",.78,1.20,.84,1.73,5.76,0,shirt);
    p("ForearmL286",.72,1.86,.78,-1.73,4.28,0,skinLight);
    p("ForearmR286",.72,1.86,.78,1.73,4.28,0,skinLight);
  }else{
    armL=p("ArmL",.74,3.03,.80,-1.73,4.84,0,shirt);
    armR=p("ArmR",.74,3.03,.80,1.73,4.84,0,shirt);
  }
  p("HandL",.76,.74,.82,-1.73,3.32,0,skinLight);
  p("HandR",.76,.74,.82,1.73,3.32,0,skinLight);

  let legL,legR;
  if(teacher){
    p("TeacherWaist",2.72,.78,1.58,0,2.93,0,khakiDark);
    legL=p("LegL",1.00,2.85,1.04,-.68,1.55,0,khaki);
    legR=p("LegR",1.00,2.85,1.04,.68,1.55,0,khaki);
    p("ShoeL",1.12,.60,1.46,-.68,.28,.22,black);
    p("ShoeR",1.12,.60,1.46,.68,.28,.22,black);
    // epaulettes (ครูไม่ใส่แว่น)
    p("ShoulderL",.82,.20,.88,-1.04,6.43,0,gold);
    p("ShoulderR",.82,.20,.88,1.04,6.43,0,gold);
  }else if(historical){
    // นักเรียนอดีต ใช้ชุดเรียบและกางเกงเข้ม แยกจากผู้เล่นที่ย้อนเวลา
    p("OldWaist",2.66,.90,1.54,0,2.86,0,oldLower);
    legL=p("LegL",.92,2.20,.94,-.66,1.28,0,skinLight);
    legR=p("LegR",.92,2.20,.94,.66,1.28,0,skinLight);
    p("ShoeL",1.08,.55,1.40,-.66,.28,.20,brownDark);
    p("ShoeR",1.08,.55,1.40,.66,.28,.20,brownDark);
  }else if(gender==="girl"){
    p("SkirtWaist",2.68,.66,1.56,0,2.96,0,blue);
    p("SkirtFront",2.92,1.68,1.08,0,2.18,.18,blue);
    p("SkirtBack",2.82,1.64,.36,0,2.20,-.70,blue);
    legL=p("LegL",.88,1.62,.92,-.66,1.05,0,skinLight);
    legR=p("LegR",.88,1.62,.92,.66,1.05,0,skinLight);
    p("SockL",.94,.72,.98,-.66,.56,0,white);
    p("SockR",.94,.72,.98,.66,.56,0,white);
    p("ShoeL",1.12,.60,1.46,-.66,.28,.22,black);
    p("ShoeR",1.12,.60,1.46,.66,.28,.22,black);
  }else{
    p("ShortsWaist",2.72,1.10,1.58,0,2.83,0,brown);
    p("ShortsL",1.10,1.45,1.08,-.68,2.15,0,brown);
    p("ShortsR",1.10,1.45,1.08,.68,2.15,0,brown);
    legL=p("LegL",.90,1.55,.94,-.68,1.12,0,skinLight);
    legR=p("LegR",.90,1.55,.94,.68,1.12,0,skinLight);
    p("SockL",.96,.66,1.00,-.68,.60,0,white);
    p("SockR",.96,.66,1.00,.68,.60,0,white);
    p("ShoeL",1.12,.60,1.46,-.68,.28,.22,brownDark);
    p("ShoeR",1.12,.60,1.46,.68,.28,.22,brownDark);
  }

  // กระเป๋านักเรียนปัจจุบัน
  if(!teacher&&!historical){
    const bag=0x0a0b0e, edge=0x1b1e24;
    p("Backpack",1.62,1.92,.52,0,5.18,-.86,bag);
    p("BackpackTop",1.42,.36,.56,0,6.05,-.88,edge);
    p("BackpackPocket",1.18,.72,.22,0,4.90,-1.17,edge);
    p("BagStrapL",.16,1.68,.12,-.56,5.42,-.64,edge);
    p("BagStrapR",.16,1.68,.12,.56,5.42,-.64,edge);
    p("BagHandle",.58,.12,.14,0,6.28,-.84,edge);
  }


  // =========================================================
  // BUILD 189 — THREE.JS RIG FOLLOW FIX (STAGE 6)
  // Object3D.attach() รักษาตำแหน่งโลกเดิม แต่ทำให้ส่วนปลายตามแขน/ขา
  // =========================================================
  g.updateMatrixWorld(true);

  function attachMovingPart189(childName,parentPart){
    if(!parentPart)return;
    const child=g.getObjectByName(childName);
    if(!child)return;
    parentPart.attach(child);
  }

  attachMovingPart189("HandL",armL);
  attachMovingPart189("HandR",armR);
  attachMovingPart189("ForearmL286",armL);
  attachMovingPart189("ForearmR286",armR);
  attachMovingPart189("SockL",legL);
  attachMovingPart189("SockR",legR);
  attachMovingPart189("ShoeL",legL);
  attachMovingPart189("ShoeR",legR);

  g.position.set(x,0,z);
  g.userData={arms:[armL,armR],legs:[legL,legR],teacher,historical,gender};
  scene.add(g);
  return g;
}

const player=person(0,18,{gender:student116.gender||"boy"});

player.scale.set(.42,.42,.42);

// Build 223 — ระบบกระโดดจริงของด่าน 6
const groundY223=player.position.y;
let verticalVelocity223=0;
let isGrounded223=true;
function triggerJump223(){
  if(isGrounded223){
    verticalVelocity223=7.2;
    isGrounded223=false;
    window.GameSFX296?.play("jump");
  }
}
window.addEventListener('keydown',e=>{
  if(e.repeat)return;
  if(e.code==='Space' || e.code==='Tab'){
    e.preventDefault();
    triggerJump223();
  }
},true);


// NPC ครูและนักเรียนในอดีต — แตกต่างจากผู้เล่นปัจจุบัน
// Build 133 Rollback — เหลือ NPC ครูเพียงคนเดียว
// ครูอยู่สนามด้านขวา ห่างจากตัวอาคาร และเดินวนสั้น ๆ
const teacherNPC=person(10.5,8.8,{teacher:true});
teacherNPC.scale.set(.38,.38,.38);
teacherNPC.rotation.y=-.45;
teacherNPC.userData.patrolOrigin={x:10.5,z:8.8};
teacherNPC.userData.patrolPhase=0;

const npcs=[teacherNPC];

let teacherQuestAccepted125=false;
// evidence content grounded in supplied book pages
const evidence=[
 {p:[3,0,8.8],title:'จากวัดกลางสู่โรงเรียนเบญจมราชูทิศ',year:'พัฒนาการการศึกษาในเมืองจันทบุรี',photo:'assets/photos/pin1-first-school-2489.jpg',text:'หมุดความรู้แบบ 5 หน้าเกี่ยวกับพระกรณียกิจของสมเด็จพระมหาสมณเจ้า กรมพระยาวชิรญาณวโรรส วัดกลาง และพัฒนาการของโรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี',q:'พื้นที่ใดเป็นฐานสำคัญในระยะแรกของการจัดการศึกษาโรงเรียน?',a:['วัดกลาง','ค่ายตากสิน','ตึกแดง'],ok:0},
 {p:[9,0,-2],title:'กิจการลูกเสือของโรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี',year:'กองลูกเสือกองจันทบุรีที่ 1 • สมัยรัชกาลที่ 6',photo:'assets/photos/pin2-first-chanthaburi-scouts.jpg',text:'หมุดความรู้แบบ 5 หน้าเกี่ยวกับการกำเนิดและพัฒนากิจการลูกเสือของโรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี การฝึกระเบียบวินัย การเดินทางไกล การบำเพ็ญประโยชน์ และเหตุการณ์สำคัญในสมัยรัชกาลที่ 6',q:'กองลูกเสือกองแรกของมณฑลจันทบุรีคือกองใด?',a:['กองลูกเสือกองจันทบุรีที่ 1 (เบญจมราชูทิศ)','กองลูกเสือกรุงเทพที่ 1','กองลูกเสือระยองที่ 1'],ok:0},
 {p:[-14,0,12],title:'พระบรมวงศานุวงศ์ทรงพระกรุณาต่อโรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี',year:'พ.ศ. 2461 และ พ.ศ. 2464',photo:'assets/photos/pin4-burachat-chaiyakon.jpg',text:'หลักฐานพระกรุณาธิคุณของพระบรมวงศานุวงศ์ 2 พระองค์ ผู้พระราชทานทุนทรัพย์เพื่อบำรุงการศึกษาของโรงเรียนในระยะแรก',q:'พระบรมวงศานุวงศ์ทั้งสองพระองค์ทรงสนับสนุนโรงเรียนในด้านใด?',a:['พระราชทานทุนทรัพย์เพื่อบำรุงการศึกษา','พระราชทานเรือรบ','สร้างทางรถไฟในโรงเรียน'],ok:0},
 {p:[4.15,0,-5.65],title:'อาคารเรียนหลังแรกของโรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี',year:'พ.ศ. 2455–2456 • หลักฐานป้ายโรงเรียนกว่า 100 ปี',photo:'assets/photos/pin3-first-building-discovered-2557.jpg',text:'หมุดความรู้ใหม่บริเวณบันไดหน้าอาคารโรงเรียน เล่าเรื่องอาคารเรียนถาวรหลังแรก การพระราชทานนามโรงเรียน การค้นพบภาพถ่าย พ.ศ. 2557 และการอนุรักษ์ป้ายโรงเรียนเดิม',q:'อาคารเรียนหลังแรกเริ่มใช้เป็นอาคารเรียนในปีใด?',a:['พ.ศ. 2454','พ.ศ. 2456','พ.ศ. 2557'],ok:1},
 {p:[18.5,0,7.5],title:'มรดกทรงคุณค่าของโรงเรียน',year:'พระพุทธเบญจมราชูทิศสถิตบัลลังก์ • โต๊ะเรียนเกียรติยศ',photo:'assets/photos/pin5-buddha-front.jpg',text:'หมุดความรู้เกี่ยวกับพระพุทธรูปประจำโรงเรียน โต๊ะเรียนเกียรติยศ และการอนุรักษ์จัดสร้างโต๊ะเกียรติยศจำลอง',q:'โต๊ะเรียนเกียรติยศเดิมเกี่ยวข้องกับสิ่งใด?',a:['เครื่องสังเค็ดในงานพระบรมศพ รัชกาลที่ 5','อุปกรณ์กีฬา','เครื่องมือเกษตร'],ok:0}
];
// Build 281 — หมุดชมภาพจริง “สิงห์ศิลาคู่ฟ้าเหลือง” (ไม่คิดคะแนน/ไม่รวมภารกิจ)
const singhaPhotoPin281={p:[-5.8,0,-1.0],title:'สิงห์ศิลาคู่ฟ้าเหลือง'};
let singhaPhotoMarker281=null;
function createSinghaPhotoMarker281(){
  const g=new THREE.Group();
  const base=cyl(.50,.64,.16,0x284f72,0,.09,0,g);
  const frame=box(1.20,.92,.12,0x16344f,0,1.00,0,g);
  const glow=mesh(new THREE.TorusGeometry(.82,.07,8,24),
    new THREE.MeshStandardMaterial({color:0x62c9ff,emissive:0x258ac7,emissiveIntensity:1.5}),
    0,1.00,.05,g);
  glow.rotation.y=Math.PI/2;
  g.position.set(...singhaPhotoPin281.p);
  g.userData={photoOnly281:true,glow};
  scene.add(g);
  singhaPhotoMarker281=g;
}
createSinghaPhotoMarker281();

// Build 288 — จุดแบบทดสอบผ่านด่าน 6 (ไม่รวมในหลักฐาน 5 หมุด)
const stage6GateQuizPin288={p:[-8.8,0,7.2],title:'แบบทดสอบประจำหน่วย ด่าน 6'};
let stage6GateQuizMarker288=null;
function createStage6GateQuizMarker288(){
  const g=new THREE.Group();
  cyl(.60,.74,.20,0x1c4e70,0,.10,0,g);
  box(1.40,1.05,.14,0xe2b83e,0,1.08,0,g);
  const glow=mesh(new THREE.TorusGeometry(.95,.085,8,26),
    new THREE.MeshStandardMaterial({color:0x69d6ff,emissive:0x238fc4,emissiveIntensity:1.6}),
    0,1.08,.05,g);
  glow.rotation.y=Math.PI/2;
  g.position.set(...stage6GateQuizPin288.p);
  g.userData={stage6GateQuiz288:true,glow};
  scene.add(g); stage6GateQuizMarker288=g;
}
createStage6GateQuizMarker288();

let found=new Set(),markers=[];
function evidenceMarker(e,i){const g=new THREE.Group();const base=cyl(.55,.7,.18,0x6f563d,0,.1,0,g); const frame=box(1.35,1.05,.12,0x4e3729,0,1.05,0,g); const glow=mesh(new THREE.TorusGeometry(.9,.08,8,24),new THREE.MeshStandardMaterial({color:0xe6bd55,emissive:0xd69b20,emissiveIntensity:1.4}),0,1.05,.05,g); glow.rotation.y=Math.PI/2; g.position.set(...e.p);g.userData={i,glow};scene.add(g);markers.push(g)} evidence.forEach(evidenceMarker);
let keys={},yaw=0,pitch=.28,drag=null;

// Build 133 Rollback — robust keyboard movement
// ใช้ทั้ง e.code และ e.key และฟังใน capture phase เพื่อไม่ให้ UI/Browser กลืน WASD
function setMoveKey115(e,on){
  const code=e.code||'';
  const key=(e.key||'').toLowerCase();

  if(code==='KeyW'||key==='w')keys.w=on;
  if(code==='KeyA'||key==='a')keys.a=on;
  if(code==='KeyS'||key==='s')keys.s=on;
  if(code==='KeyD'||key==='d')keys.d=on;

  if((code==='KeyE'||key==='e')&&on){
    interact();
  }

  if(['KeyW','KeyA','KeyS','KeyD','KeyE','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(code)){
    e.preventDefault();
  }
}

window.addEventListener('keydown',e=>setMoveKey115(e,1),true);
window.addEventListener('keyup',e=>setMoveKey115(e,0),true);
document.addEventListener('keydown',e=>setMoveKey115(e,1),true);
document.addEventListener('keyup',e=>setMoveKey115(e,0),true);

window.addEventListener('blur',()=>{keys={};joy.x=0;joy.y=0});

renderer.domElement.setAttribute('tabindex','0');
renderer.domElement.addEventListener('pointerdown',e=>{
  try{renderer.domElement.focus({preventScroll:true})}catch(_){renderer.domElement.focus()}
if(e.pointerType==='touch'&&e.clientX<innerWidth*.34)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture?.(e.pointerId)});
renderer.domElement.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;yaw-=(e.clientX-drag.x)*.006;pitch=Math.max(.06,Math.min(.72,pitch+(e.clientY-drag.y)*.004));drag.x=e.clientX;drag.y=e.clientY});renderer.domElement.addEventListener('pointerup',e=>{if(drag?.id===e.pointerId)drag=null});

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

// Build 263 — ต้องคุยกับครูก่อนทุกครั้งที่เข้าด่าน
let teacherBriefing263=false;


// Build 267 — ครูนิรันต์: รายการภารกิจมาตรฐาน 8 ข้อ
const teacherMission267=document.getElementById("teacherMission267");
const teacherMissionBody267=document.getElementById("teacherMissionBody267");
const teacherMissionAccept267=document.getElementById("teacherMissionAccept267");
const teacherMissionClose267=document.getElementById("teacherMissionClose267");
function openTeacherMission267(){
  const returning=teacherBriefing263;
  const intro=returning
    ?`ยินดีต้อนรับกลับสู่ <b>โรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี</b> ด่านนี้เป็นด่านสำรวจ ไม่มีศัตรูและไม่มีการต่อสู้ ก่อนเริ่มสำรวจรอบนี้ให้ทบทวนภารกิจจากครูให้ครบ`
    :`ยินดีต้อนรับสู่ <b>โรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี</b> ด่านนี้นักเรียนจะรับบทเป็น <b>นักสำรวจประวัติศาสตร์</b> ไม่มีศัตรูและไม่มีการต่อสู้ ภารกิจคือสำรวจและศึกษาหลักฐานของโรงเรียนให้ครบ`;

  teacherMissionBody267.innerHTML=`<div class="teacher-mission264">
<div class="mission-intro264">${intro}</div>
<div class="mission-item264"><b>ภารกิจที่ 1 — สำรวจพื้นที่โรงเรียน</b><span>เดินสำรวจโรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี และสังเกตสถานที่สำคัญภายในด่านอย่างละเอียด</span></div>
<div class="mission-item264"><b>ภารกิจที่ 2 — ศึกษาหมุดความรู้</b><span>ค้นหาหมุดความรู้และอ่านเรื่องราวทางประวัติศาสตร์ของโรงเรียนให้ครบ เพื่อใช้เป็นข้อมูลในการตอบคำถาม</span></div>
<div class="mission-item264"><b>ภารกิจที่ 3 — สำรวจหมุดภาพและหลักฐานจริง</b><span>เปิดชมภาพจริงและหลักฐานทางประวัติศาสตร์ที่พบในด่าน เปรียบเทียบกับฉากจำลอง 3 มิติ และสังเกตรายละเอียดสำคัญ</span></div>
<div class="mission-item264"><b>ภารกิจที่ 4 — เรียนรู้มรดกสำคัญของโรงเรียน</b><span>ศึกษาร่องรอยและหลักฐานที่เกี่ยวข้องกับอาคารเรียนหลังแรก ป้ายโรงเรียน สิงห์ศิลา พระพุทธรูปประจำโรงเรียน โต๊ะเรียนเกียรติยศ และบุคคลสำคัญที่เกี่ยวข้องกับโรงเรียน</span></div>
<div class="mission-item264"><b>ภารกิจที่ 5 — รวบรวมความรู้จากการสำรวจ</b><span>อ่านข้อมูลและชมภาพให้ครบถ้วน เพราะหลักฐานแต่ละจุดจะช่วยให้นักเรียนเข้าใจประวัติศาสตร์ของโรงเรียนและเตรียมพร้อมสำหรับแบบทดสอบประจำด่าน</span></div>
<div class="mission-item264"><b>ภารกิจที่ 6 — ทำแบบทดสอบประจำด่าน 2 ข้อ</b><span>เมื่อสำรวจและศึกษาหลักฐานครบแล้ว ให้ไปยังจุดแบบทดสอบและตอบคำถามทั้ง 2 ข้อให้ผ่านเกณฑ์ที่กำหนด</span></div>
<div class="mission-item264"><b>ภารกิจที่ 7 — ผ่านด่านและเดินทางสู่ด่านสุดท้าย</b><span>เมื่อทำแบบทดสอบผ่าน ระบบจะบันทึกคะแนนและปลดล็อกด่านที่ 7 “วังสวนบ้านแก้ว”</span></div>
<div class="mission-tip264">💡 ด่านนี้เน้นการสำรวจและเรียนรู้จากหลักฐาน ไม่มีภารกิจกำจัดผลไม้เดินได้หรือการต่อสู้ อย่ารีบทำแบบทดสอบ ควรอ่านข้อมูลและดูภาพจริงให้ครบก่อน</div>
<div class="mission-ready264">${returning?`ทบทวนครบแล้ว กด <b>“เริ่มสำรวจ”</b> เพื่อกลับไปสำรวจต่อได้เลยครับ`:`พร้อมแล้ว กด <b>“รับภารกิจ”</b> แล้วเริ่มสำรวจประวัติศาสตร์ของโรงเรียนได้เลยครับ`}</div>
</div>`;

  teacherMissionAccept267.textContent=returning?"เริ่มสำรวจ":"รับภารกิจ";
  teacherMission267.classList.remove("hidden");
  teacherMissionAccept267.onclick=()=>{
    teacherBriefing263=true;
    teacherQuestAccepted125=true;
    missionText.textContent='สำรวจและศึกษาหลักฐานประวัติศาสตร์ของโรงเรียนให้ครบ';
    teacherMission267.classList.add("hidden");
    showToast('👨‍🏫 ครูนิรันต์: รับภารกิจแล้ว เริ่มสำรวจได้');
  };
}
teacherMissionClose267.onclick=()=>teacherMission267.classList.add("hidden");


// =========================================================
// BUILD 269 — KNOWLEDGE PIN 1: FROM WAT KLANG TO BENJAMARACHUTIT
// =========================================================
const knowledgePin1Modal269=document.getElementById("knowledgePin1Modal269");
const knowledgePin1Content269=document.getElementById("knowledgePin1Content269");
const knowledgePin1Quiz269=document.getElementById("knowledgePin1Quiz269");
const knowledgePin1PageLabel269=document.getElementById("knowledgePin1PageLabel269");
const knowledgePin1ProgressBar269=document.getElementById("knowledgePin1ProgressBar269");
const knowledgePin1Prev269=document.getElementById("knowledgePin1Prev269");
const knowledgePin1Next269=document.getElementById("knowledgePin1Next269");
const knowledgePin1Close269=document.getElementById("knowledgePin1Close269");

const knowledgePin1Pages269=[
  {
    heading:"พระกรณียกิจด้านพระศาสนาและการศึกษา",
    image:"assets/photos/pin1-vajiranana-rama6-2447.jpg",
    caption:"สมเด็จพระมหาสมณเจ้า กรมพระยาวชิรญาณวโรรส ทรงฉายพระรูปร่วมกับพระบาทสมเด็จพระมงกุฎเกล้าเจ้าอยู่หัว ขณะทรงผนวชเป็นพระภิกษุ พ.ศ. 2447",
    body:`<p>สมเด็จพระมหาสมณเจ้า กรมพระยาวชิรญาณวโรรส ทรงมีพระกรณียกิจสำคัญด้านพระพุทธศาสนาและการศึกษา ทรงส่งเสริมการศึกษาพระปริยัติธรรม ควบคู่กับความรู้ที่จำเป็น และทรงมีบทบาทในการวางระบบการศึกษาของคณะสงฆ์ให้มีระเบียบและทันสมัยยิ่งขึ้น</p>
    <p>ตั้งแต่ประมาณ พ.ศ. 2441 พระองค์ทรงมีบทบาทด้านการศึกษาในหัวเมือง โดยใช้ <b>“วัด”</b> ซึ่งเป็นแหล่งเรียนรู้ดั้งเดิมของชุมชน เป็นฐานในการขยายโอกาสทางการศึกษาไปสู่ประชาชนอย่างกว้างขวาง</p>`
  },
  {
    heading:"จุดเริ่มต้นที่วัดกลาง",
    image:"assets/photos/pin1-wat-klang-before-restoration.jpg",
    caption:"อุโบสถวัดกลางก่อนการบูรณะ — พื้นที่สำคัญที่สัมพันธ์กับจุดเริ่มต้นของการจัดการศึกษาในโรงเรียน",
    body:`<p>โรงเรียนตัวอย่าง (ชาย) ประจำมณฑลจันทบุรี ใช้พื้นที่ของ <b>วัดกลาง</b> เป็นสถานที่จัดการเรียนการสอน ตามแนวทางในสมัยนั้นที่นิยมใช้วัดเป็นศูนย์กลางการศึกษา</p>
    <p>ใน พ.ศ. 2455 มีการพิจารณาใช้พื้นที่และเสนาสนะของวัดกลางเป็นสถานที่เรียน ก่อนจะมีการสร้างอาคารเรียนถาวรขึ้นในบริเวณเดียวกัน</p>`
  },
  {
    heading:"การเปลี่ยนพื้นที่วัดกลางให้เป็นสถานศึกษา",
    image:"assets/photos/pin1-wat-klang-before-restoration.jpg",
    caption:"พื้นที่วัดกลางมีบทบาทสำคัญในช่วงเปลี่ยนผ่านจากพื้นที่ทางศาสนาสู่พื้นที่เพื่อการศึกษา",
    body:`<p>เมื่อจำนวนนักเรียนเพิ่มขึ้น พื้นที่เดิมไม่เพียงพอ โรงเรียนจึงใช้ทั้งศาลาการเปรียญและกุฏิของวัดกลางเป็นสถานที่เรียนเพิ่มเติม</p>
    <p>ต่อมาใน <b>พ.ศ. 2462</b> มีการจัดพื้นที่วัดกลางเพื่อประโยชน์ทางการศึกษาอย่างเต็มที่ ทั้งการปรับพื้นที่เป็นสนาม จัดพื้นที่ประชุมและสวดมนต์ ตลอดจนสร้างอาคารเรียนเพิ่มเติมเพื่อรองรับนักเรียน</p>`
  },
  {
    heading:"พัฒนาสู่โรงเรียนเบญจมราชูทิศ",
    image:"assets/photos/pin1-first-school-2489.jpg",
    caption:"อาคารเรียนหลังแรกและสนามโรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี เมื่อ พ.ศ. 2489",
    body:`<p>พื้นที่ซึ่งเคยเป็นศูนย์กลางทางศาสนาค่อย ๆ พัฒนาเป็นพื้นที่ทางการศึกษา และสะท้อนการขยายการศึกษาแบบสมัยใหม่จากส่วนกลางสู่หัวเมือง</p>
    <div class="knowledgeTimeline269"><span>วัด</span><b>→</b><span>ศูนย์กลางการศึกษา</span><b>→</b><span>โรงเรียนประจำมณฑล</span><b>→</b><span>โรงเรียนเบญจมราชูทิศ</span></div>
    <p>ภาพถ่าย พ.ศ. 2489 เป็นหลักฐานสำคัญที่ช่วยให้เห็นพัฒนาการทางกายภาพของโรงเรียนในอดีตอย่างชัดเจน</p>`
  },
  {
    heading:"สิ่งที่นักเรียนควรจำ",
    image:"assets/photos/pin1-first-school-2489.jpg",
    caption:"หลักฐานภาพถ่ายช่วยเชื่อมโยงเรื่องราวจากวัดกลางสู่พัฒนาการของโรงเรียนเบญจมราชูทิศ",
    body:`<p>การกำเนิดและพัฒนาโรงเรียนเบญจมราชูทิศไม่ได้เกิดขึ้นอย่างโดดเดี่ยว แต่เป็นส่วนหนึ่งของการปฏิรูปและขยายการศึกษาไทยในหัวเมือง ซึ่ง <b>วัดและคณะสงฆ์เป็นฐานสำคัญ</b></p>
    <div class="knowledgeHighlight269">สมเด็จพระมหาสมณเจ้า กรมพระยาวชิรญาณวโรรส ทรงมีคุณูปการต่อพระพุทธศาสนา การศึกษาคณะสงฆ์ และการขยายการศึกษาของประชาชนในหัวเมือง</div>
    <p>การศึกษาประวัติของวัดกลางจึงช่วยให้เราเข้าใจรากฐานและพัฒนาการของโรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี ได้ชัดเจนยิ่งขึ้น</p>`
  }
];

let knowledgePin1Page269=0;
let knowledgePin1QuizDone269=false;

function renderKnowledgePin1Page269(){
  const p=knowledgePin1Pages269[knowledgePin1Page269];
  knowledgePin1Quiz269.classList.add("hidden");
  knowledgePin1Content269.classList.remove("hidden");
  knowledgePin1PageLabel269.textContent=`หน้า ${knowledgePin1Page269+1} / ${knowledgePin1Pages269.length}`;
  knowledgePin1ProgressBar269.style.width=`${((knowledgePin1Page269+1)/knowledgePin1Pages269.length)*100}%`;
  knowledgePin1Content269.innerHTML=`
    <div class="knowledgePage269">
      <div class="knowledgeImageWrap269">
        <img src="${p.image}" alt="${p.heading}">
        <div class="knowledgeCaption269">${p.caption}</div>
      </div>
      <div class="knowledgeText269">
        <h3>${p.heading}</h3>
        ${p.body}
      </div>
    </div>`;
  knowledgePin1Content269.scrollTop=0;
  knowledgePin1Prev269.disabled=knowledgePin1Page269===0;
  knowledgePin1Prev269.textContent="← ก่อนหน้า";
  knowledgePin1Next269.textContent=knowledgePin1Page269===knowledgePin1Pages269.length-1?"ตอบคำถาม →":"ถัดไป →";
}

function showKnowledgePin1Quiz269(){
  knowledgePin1Content269.classList.add("hidden");
  knowledgePin1Quiz269.classList.remove("hidden");
  knowledgePin1PageLabel269.textContent="คำถามสรุปหมุดที่ 1";
  knowledgePin1ProgressBar269.style.width="100%";
  knowledgePin1Prev269.disabled=false;
  knowledgePin1Prev269.textContent="← กลับไปอ่าน";
  knowledgePin1Next269.disabled=true;
  knowledgePin1Next269.textContent="บันทึกความรู้";

  knowledgePin1Quiz269.innerHTML=`
    <h3>📝 คำถามสรุปความรู้</h3>
    <p><b>พื้นที่ใดเป็นฐานสำคัญในระยะแรกของการจัดการศึกษา ซึ่งต่อมาพัฒนาสัมพันธ์กับโรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี?</b></p>
    <button class="kq269" data-ok="1">ก. วัดกลาง</button>
    <button class="kq269" data-ok="0">ข. ตึกแดง</button>
    <button class="kq269" data-ok="0">ค. ค่ายตากสิน</button>
    <div id="knowledgePin1Feedback269" class="knowledgePin1Feedback269">เลือกคำตอบที่ถูกต้องเพื่อบันทึกหมุดความรู้</div>`;

  knowledgePin1Quiz269.querySelectorAll(".kq269").forEach(btn=>{
    btn.onclick=()=>{
      if(knowledgePin1QuizDone269)return;
      const feedback=document.getElementById("knowledgePin1Feedback269");
      if(btn.dataset.ok==="1"){
        btn.classList.add("correct");
        feedback.textContent="✓ ถูกต้อง — วัดกลางเป็นฐานสำคัญของการจัดการศึกษาในระยะแรก";
        knowledgePin1QuizDone269=true;
        knowledgePin1Next269.disabled=false;
      }else{
        btn.classList.add("wrong");
        feedback.textContent="ยังไม่ถูก ลองทบทวนเนื้อหาเกี่ยวกับวัดกลางอีกครั้ง";
      }
    };
  });
}

function openKnowledgePin1Modal269(){
  if(!teacherBriefing263){
    showToast("👨‍🏫 กรุณาคุยกับครูและรับภารกิจก่อนศึกษาความรู้");
    return;
  }
  knowledgePin1Page269=0;
  knowledgePin1QuizDone269=false;
  knowledgePin1Modal269.classList.remove("hidden");
  knowledgePin1Modal269.setAttribute("aria-hidden","false");
  renderKnowledgePin1Page269();
}

function closeKnowledgePin1Modal269(){
  knowledgePin1Modal269.classList.add("hidden");
  knowledgePin1Modal269.setAttribute("aria-hidden","true");
}

knowledgePin1Close269.onclick=closeKnowledgePin1Modal269;
knowledgePin1Prev269.onclick=()=>{
  if(!knowledgePin1Quiz269.classList.contains("hidden")){
    knowledgePin1Page269=knowledgePin1Pages269.length-1;
    renderKnowledgePin1Page269();
    return;
  }
  if(knowledgePin1Page269>0){
    knowledgePin1Page269--;
    renderKnowledgePin1Page269();
  }
};
knowledgePin1Next269.onclick=()=>{
  if(!knowledgePin1Quiz269.classList.contains("hidden")){
    if(!knowledgePin1QuizDone269)return;
    if(!found.has(0)){
      found.add(0);
      markers[0].visible=false;
      count.textContent=`${found.size} / ${evidence.length}`;
      score.textContent=Math.round(found.size*(100/evidence.length));
      missionText.textContent=found.size===evidence.length
        ?"หลักฐานครบแล้ว! เส้นเวลาของเบญจมราชูทิศได้รับการฟื้นคืน"
        :"ค้นหาหลักฐานชิ้นถัดไป • ฟังเสียงจากอดีตให้ครบ";
      showToast("✓ บันทึกหมุดความรู้ที่ 1 แล้ว +25 คะแนน");
      if(found.size===evidence.length)setTimeout(requestStage6GateQuiz288,700);
    }
    closeKnowledgePin1Modal269();
    return;
  }
  if(knowledgePin1Page269<knowledgePin1Pages269.length-1){
    knowledgePin1Page269++;
    renderKnowledgePin1Page269();
  }else{
    showKnowledgePin1Quiz269();
  }
};






// =========================================================
// BUILD 281 — PHOTO-ONLY PIN: สิงห์ศิลาคู่ฟ้าเหลือง
// =========================================================
const singhaPhotoModal281=document.getElementById("singhaPhotoModal281");
const singhaPhotoImg281=document.getElementById("singhaPhotoImg281");
const singhaPhotoCaption281=document.getElementById("singhaPhotoCaption281");
const singhaPhotoCount281=document.getElementById("singhaPhotoCount281");
const singhaPhotoPrev281=document.getElementById("singhaPhotoPrev281");
const singhaPhotoNext281=document.getElementById("singhaPhotoNext281");
const singhaPhotoClose281=document.getElementById("singhaPhotoClose281");
const singhaPhotos281=[
 {src:"assets/singha-photo-1.jpg",caption:"สิงห์ศิลาคู่ฟ้าเหลืองบริเวณหน้าเสาธง โรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี"},
 {src:"assets/singha-photo-2.jpg",caption:"ภาพในอดีตแสดงสิงห์ศิลาคู่บริเวณเสาธงของโรงเรียน"},
 {src:"assets/singha-photo-3.jpg",caption:"ภาพจริงสิงห์ศิลา โรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี"},
 {src:"assets/singha-photo-4.jpg",caption:"ภาพจริงสิงห์ศิลาอีกมุมหนึ่ง โรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี"}
];
let singhaPhotoIndex281=0;
function renderSinghaPhoto281(){
 const x=singhaPhotos281[singhaPhotoIndex281];
 singhaPhotoImg281.src=x.src; singhaPhotoImg281.alt=x.caption;
 singhaPhotoCaption281.textContent=x.caption;
 singhaPhotoCount281.textContent=`ภาพ ${singhaPhotoIndex281+1} / ${singhaPhotos281.length}`;
}
function openSinghaPhoto281(){
 if(!teacherBriefing263){showToast("👨‍🏫 กรุณารับภารกิจจากครูนิรันต์ก่อนชมภาพจริง");return}
 singhaPhotoIndex281=0; renderSinghaPhoto281();
 singhaPhotoModal281.classList.remove("hidden"); singhaPhotoModal281.setAttribute("aria-hidden","false");
}
function closeSinghaPhoto281(){singhaPhotoModal281.classList.add("hidden");singhaPhotoModal281.setAttribute("aria-hidden","true")}
singhaPhotoClose281.onclick=closeSinghaPhoto281;
singhaPhotoPrev281.onclick=()=>{singhaPhotoIndex281=(singhaPhotoIndex281-1+singhaPhotos281.length)%singhaPhotos281.length;renderSinghaPhoto281()};
singhaPhotoNext281.onclick=()=>{singhaPhotoIndex281=(singhaPhotoIndex281+1)%singhaPhotos281.length;renderSinghaPhoto281()};
singhaPhotoModal281.addEventListener("click",e=>{if(e.target===singhaPhotoModal281)closeSinghaPhoto281()});

// =========================================================
// BUILD 277 — DIRECT KNOWLEDGE PIN PROXIMITY PROMPT
// แสดง prompt จาก "ระยะจริงถึงหมุด" โดยตรง และไม่ซ่อนเพราะสถานะภารกิจ
// =========================================================
const knowledgeEPrompt277=document.getElementById("knowledgeEPrompt275");
const stage6Tip277=document.getElementById("tip");
const stage6EButtonSmall277=document.querySelector("#eBtn small");

function updateKnowledgePrompt277(){
  if(!knowledgeEPrompt277 || !player || !Array.isArray(evidence)) return;

  // Build 280 — เมื่อกำลังอ่านเอกสารความรู้ ให้ซ่อน prompt กด E ทั้งหมด
  const readingKnowledge280=[
    document.getElementById("knowledgePin1Modal269"),
    document.getElementById("knowledgePin2Modal278"),
    document.getElementById("knowledgePin3Modal279"),
    document.getElementById("knowledgePin5Modal282"),
    document.getElementById("knowledgePin4Modal283"),
    document.getElementById("singhaPhotoModal281"),
    document.getElementById("stage6GateQuiz288"),
    document.getElementById("modal")
  ].some(el=>el && !el.classList.contains("hidden"));

  if(readingKnowledge280){
    knowledgeEPrompt277.classList.add("hidden");
    knowledgeEPrompt277.style.display="none";
    if(stage6Tip277){
      stage6Tip277.textContent="WASD เดิน • ลากเมาส์หมุนกล้อง • E ตรวจสอบหลักฐาน";
      stage6Tip277.classList.remove("knowledge-near277");
    }
    if(stage6EButtonSmall277) stage6EButtonSmall277.textContent="สำรวจ";
    return;
  }

  let nearestIndex=-1;
  let nearestDistance=Infinity;

  for(let i=0;i<evidence.length;i++){
    if(found.has(i)) continue;
    const e=evidence[i];
    const dx=player.position.x-e.p[0];
    const dz=player.position.z-e.p[2];
    const d=Math.hypot(dx,dz);
    if(d<nearestDistance){
      nearestDistance=d;
      nearestIndex=i;
    }
  }

  const photoDistance281=singhaPhotoMarker281
    ? Math.hypot(player.position.x-singhaPhotoPin281.p[0],player.position.z-singhaPhotoPin281.p[2])
    : Infinity;
  const nearPhoto281=photoDistance281<=5.2;
  const gateQuizDistance288=stage6GateQuizMarker288
    ? Math.hypot(player.position.x-stage6GateQuizPin288.p[0],player.position.z-stage6GateQuizPin288.p[2])
    : Infinity;
  const nearGateQuiz288=gateQuizDistance288<=5.4;
  const near=nearGateQuiz288 || nearPhoto281 || (nearestIndex>=0 && nearestDistance<=6.2);

  if(near){
    const accepted=!!teacherBriefing263;
    const msg=accepted
      ? (nearGateQuiz288 ? (found.size===evidence.length ? "📝 กด E เพื่อทำแบบทดสอบประจำด่าน 6" : `📚 ศึกษาหลักฐานให้ครบก่อนทำแบบทดสอบ (${found.size}/${evidence.length})`) : (nearPhoto281 ? "📷 กด E เพื่อชมภาพจริง" : "📖 กด E เพื่ออ่านความรู้"))
      : "👨‍🏫 กรุณารับภารกิจจากครูนิรันต์ก่อน แล้วกลับมากด E เพื่อศึกษาหลักฐาน";

    knowledgeEPrompt277.textContent=msg;
    knowledgeEPrompt277.classList.remove("hidden");
    knowledgeEPrompt277.style.display="block";

    if(stage6Tip277){
      stage6Tip277.textContent=msg;
      stage6Tip277.classList.add("knowledge-near277");
    }
    if(stage6EButtonSmall277){
      stage6EButtonSmall277.textContent=accepted ? (nearGateQuiz288 ? "ทำแบบทดสอบ" : (nearPhoto281 ? "ชมภาพจริง" : "อ่านความรู้")) : "รับภารกิจก่อน";
    }
  }else{
    knowledgeEPrompt277.classList.add("hidden");
    knowledgeEPrompt277.style.display="none";

    if(stage6Tip277){
      stage6Tip277.textContent="WASD เดิน • ลากเมาส์หมุนกล้อง • E ตรวจสอบหลักฐาน";
      stage6Tip277.classList.remove("knowledge-near277");
    }
    if(stage6EButtonSmall277) stage6EButtonSmall277.textContent="สำรวจ";
  }
}

// เรียกแบบอิสระจาก animation loop เพื่อให้แถบไม่หายแม้ฉากบางส่วนมี error
setInterval(updateKnowledgePrompt277,100);

function interact(){
  const td=Math.hypot(
    player.position.x-teacherNPC.position.x,
    player.position.z-teacherNPC.position.z
  );

  if(td<4.6){
    openTeacherMission267();
    return;
  }

  if(!teacherBriefing263){
    showToast('👨‍🏫 เด็ก ๆ ต้องคุยกับครูและรับภารกิจก่อน จึงจะเล่นเกมหรือศึกษาความรู้ในด่านนี้ได้');
    return;
  }

  const singhaD281=Math.hypot(
    player.position.x-singhaPhotoPin281.p[0],
    player.position.z-singhaPhotoPin281.p[2]
  );
  if(singhaD281<4.2){
    openSinghaPhoto281();
    return;
  }

  const gateQuizD288=Math.hypot(
    player.position.x-stage6GateQuizPin288.p[0],
    player.position.z-stage6GateQuizPin288.p[2]
  );
  if(gateQuizD288<4.3){
    openStage6GateQuiz288();
    return;
  }

  let best=-1,d=3.7;
  evidence.forEach((x,i)=>{
    const dd=Math.hypot(player.position.x-x.p[0],player.position.z-x.p[2]);
    if(dd<d&&!found.has(i)){best=i;d=dd}
  });

  if(best>=0)openEvidence(best);
  else showToast('เข้าใกล้ครูเพื่อรับภารกิจ หรือเข้าใกล้หลักฐานที่มีวงแสงสีทอง แล้วกด E');
}

// =========================================================
// BUILD 278 — KNOWLEDGE PIN 2: SCOUT HISTORY
// =========================================================
const knowledgePin2Modal278=document.getElementById("knowledgePin2Modal278");
const knowledgePin2Content278=document.getElementById("knowledgePin2Content278");
const knowledgePin2Quiz278=document.getElementById("knowledgePin2Quiz278");
const knowledgePin2PageLabel278=document.getElementById("knowledgePin2PageLabel278");
const knowledgePin2ProgressBar278=document.getElementById("knowledgePin2ProgressBar278");
const knowledgePin2Prev278=document.getElementById("knowledgePin2Prev278");
const knowledgePin2Next278=document.getElementById("knowledgePin2Next278");
const knowledgePin2Close278=document.getElementById("knowledgePin2Close278");

const knowledgePin2Pages278=[
  {
    heading:"พระบาทสมเด็จพระมงกุฎเกล้าเจ้าอยู่หัวกับกิจการลูกเสือ",
    image:"assets/photos/pin2-rama6.jpg",
    caption:"พระบาทสมเด็จพระรามาธิบดี ศรีสินทรมหาวชิราวุธ พระมงกุฎเกล้าเจ้าอยู่หัว",
    body:`<p>กิจการลูกเสือเป็นพระราชกรณียกิจสำคัญใน <b>พระบาทสมเด็จพระมงกุฎเกล้าเจ้าอยู่หัว รัชกาลที่ 6</b> โดยทรงมุ่งให้เยาวชนมีความพร้อมทั้งด้านร่างกาย สติปัญญา จิตใจ และศีลธรรม</p>
    <p>แนวคิดสำคัญคือการสร้างเยาวชนให้เป็นพลเมืองที่ดี มีความรับผิดชอบ มีระเบียบวินัย รู้จักเสียสละ และมีส่วนสร้างความมั่นคงให้แก่สังคมและประเทศชาติ</p>`
  },
  {
    heading:"กองลูกเสือกองแรกของมณฑลจันทบุรี",
    image:"assets/photos/pin2-first-chanthaburi-scouts.jpg",
    caption:"กองลูกเสือกองแรกของมณฑลจันทบุรี ถ่ายภาพบริเวณด้านหน้าอาคารเรียนหลังแรกของโรงเรียน",
    body:`<p>กิจการลูกเสือของโรงเรียนเริ่มจากการจัดตั้ง <b>กองลูกเสือกองจันทบุรีที่ 1 (เบญจมราชูทิศ)</b> ในช่วง พ.ศ. 2454–2455 นับเป็นกองลูกเสือกองแรกของมณฑลจันทบุรี</p>
    <p>ลูกเสือในระยะแรกมีเครื่องแบบและเครื่องหมายตามลำดับชั้น ตั้งแต่ลูกเสือตรี โท เอก ไปจนถึงนายหมู่ และใช้ <b>สีไพล</b> ซึ่งเป็นสีพระราชทานประจำกองลูกเสือมณฑล</p>`
  },
  {
    heading:"การฝึกระเบียบวินัยและการเดินทางไกล",
    image:"assets/photos/pin2-first-chanthaburi-scouts.jpg",
    caption:"กิจการลูกเสือของโรงเรียนได้รับการพัฒนาอย่างต่อเนื่องทั้งด้านการฝึกและการสร้างระเบียบวินัย",
    body:`<p>ช่วง พ.ศ. 2456–2461 โรงเรียนมีการส่งครูไปเรียนวิชาผู้กำกับลูกเสือที่กรุงเทพมหานคร และจัดกิจกรรมฝึกระเบียบวินัย การเดินทางไกล และการแรมคืน</p>
    <p>เส้นทางสำคัญ ได้แก่ การเดินทางไป <b>วัดพลับ ตำบลบางกะจะ</b> ระยะทางประมาณ 17.5 กิโลเมตร และการเดินทางไกลไปถึง <b>อำเภอขลุง</b> ระยะทางประมาณ 29 กิโลเมตร เพื่อฝึกความอดทน ความสามัคคี และความรับผิดชอบ</p>`
  },
  {
    heading:"การบำเพ็ญประโยชน์และช่วยเหลือสังคม",
    image:"assets/photos/pin2-scout-service-fruit-1.jpg",
    caption:"กิจกรรมบำเพ็ญประโยชน์ นำผลไม้จากประเพณีตักบาตรผลไม้ในพิธีไหว้ครู แบ่งปันให้กับผู้ป่วยและผู้ยากไร้ ปฏิบัติสืบมาจวบปัจจุบัน",
    body:`<p>กิจกรรมลูกเสือไม่ได้มีเพียงการฝึกระเบียบวินัย แต่ยังให้ความสำคัญกับ <b>การบำเพ็ญประโยชน์และการช่วยเหลือผู้อื่น</b></p>
    <p>ตัวอย่างที่สืบทอดมาจนถึงปัจจุบัน คือ <b>การนำผลไม้จากประเพณีตักบาตรผลไม้ในพิธีไหว้ครู</b> ไปแบ่งปันให้แก่ผู้ป่วยและผู้ยากไร้ สะท้อนคุณค่าของการเสียสละ การแบ่งปัน และจิตสาธารณะ</p>`
  },
  {
    heading:"กิจกรรมสำคัญและคุณค่าที่สืบทอด",
    image:"assets/photos/pin2-scout-service-fruit-2.jpg",
    caption:"กิจกรรมบำเพ็ญประโยชน์ นำผลไม้จากประเพณีตักบาตรผลไม้ในพิธีไหว้ครู แบ่งปันให้กับผู้ป่วยและผู้ยากไร้ ปฏิบัติสืบมาจวบปัจจุบัน",
    body:`<p>เดือนมกราคม พ.ศ. 2457 กองลูกเสือมณฑลจันทบุรีเข้าร่วมถวายพระพรชัยมงคลและฝึกประลองยุทธ์ โดยได้รับพระราชกระแสชมเชยด้านความเข้มแข็ง ความร่าเริง มารยาท วินัย และความสามัคคี</p>
    <p>วันที่ 27–28 กันยายน พ.ศ. 2457 ลูกเสือจัดละครพูดเรื่อง <b>“เรื่องเข้าใจผิด”</b> เพื่อสมทบทุนสร้างเรือรบหลวง หลังหักค่าใช้จ่ายสามารถบริจาคได้ <b>214 บาท</b> และในเดือนมีนาคม พ.ศ. 2465 กิจการลูกเสือมณฑลจันทบุรียังมีโอกาสรับเสด็จรัชกาลที่ 6 เมื่อเสด็จตรวจราชการมณฑลจันทบุรี ณ อำเภอแหลมสิงห์</p>
    <div class="knowledgeHighlight269">มรดกสำคัญของกิจการลูกเสือ คือ ระเบียบวินัย ความอดทน ความสามัคคี การเสียสละ การบำเพ็ญประโยชน์ และความรับผิดชอบต่อส่วนรวม</div>`
  }
];

let knowledgePin2Page278=0;
let knowledgePin2QuizDone278=false;

function renderKnowledgePin2Page278(){
  const p=knowledgePin2Pages278[knowledgePin2Page278];
  knowledgePin2Quiz278.classList.add("hidden");
  knowledgePin2Content278.classList.remove("hidden");
  knowledgePin2PageLabel278.textContent=`หน้า ${knowledgePin2Page278+1} / ${knowledgePin2Pages278.length}`;
  knowledgePin2ProgressBar278.style.width=`${((knowledgePin2Page278+1)/knowledgePin2Pages278.length)*100}%`;
  knowledgePin2Content278.innerHTML=`
    <div class="knowledgePage269">
      <div class="knowledgeImageWrap269">
        <img src="${p.image}" alt="${p.heading}">
        <div class="knowledgeCaption269">${p.caption}</div>
      </div>
      <div class="knowledgeText269">
        <h3>${p.heading}</h3>
        ${p.body}
      </div>
    </div>`;
  knowledgePin2Content278.scrollTop=0;
  knowledgePin2Prev278.disabled=knowledgePin2Page278===0;
  knowledgePin2Prev278.textContent="← ก่อนหน้า";
  knowledgePin2Next278.disabled=false;
  knowledgePin2Next278.textContent=knowledgePin2Page278===knowledgePin2Pages278.length-1?"ตอบคำถาม →":"ถัดไป →";
}

function showKnowledgePin2Quiz278(){
  knowledgePin2Content278.classList.add("hidden");
  knowledgePin2Quiz278.classList.remove("hidden");
  knowledgePin2PageLabel278.textContent="คำถามสรุปหมุดที่ 2";
  knowledgePin2ProgressBar278.style.width="100%";
  knowledgePin2Prev278.disabled=false;
  knowledgePin2Prev278.textContent="← กลับไปอ่าน";
  knowledgePin2Next278.disabled=true;
  knowledgePin2Next278.textContent="บันทึกความรู้";
  knowledgePin2Quiz278.innerHTML=`
    <h3>📝 คำถามสรุปความรู้</h3>
    <p><b>กองลูกเสือกองแรกของมณฑลจันทบุรีที่เกี่ยวข้องกับโรงเรียนเบญจมราชูทิศ คือกองใด?</b></p>
    <button class="kq269" data-ok="0">ก. กองลูกเสือจันทบุรีที่ 2 (เวฬุสนาการ)</button>
    <button class="kq269" data-ok="1">ข. กองลูกเสือกองจันทบุรีที่ 1 (เบญจมราชูทิศ)</button>
    <button class="kq269" data-ok="0">ค. กองจันทบุรีที่ 3 (โรงเรียนตัวอย่างประจำจังหวัดระยอง)</button>
    <div id="knowledgePin2Feedback278" class="knowledgePin1Feedback269">เลือกคำตอบที่ถูกต้องเพื่อบันทึกหมุดความรู้</div>`;
  knowledgePin2Quiz278.querySelectorAll(".kq269").forEach(btn=>{
    btn.onclick=()=>{
      if(knowledgePin2QuizDone278)return;
      const feedback=document.getElementById("knowledgePin2Feedback278");
      if(btn.dataset.ok==="1"){
        btn.classList.add("correct");
        feedback.textContent="✓ ถูกต้อง — กองลูกเสือกองจันทบุรีที่ 1 (เบญจมราชูทิศ) เป็นกองลูกเสือกองแรกของมณฑลจันทบุรี";
        knowledgePin2QuizDone278=true;
        knowledgePin2Next278.disabled=false;
      }else{
        btn.classList.add("wrong");
        feedback.textContent="ยังไม่ถูก ลองทบทวนหน้าที่กล่าวถึงการเริ่มต้นกิจการลูกเสือของโรงเรียน";
      }
    };
  });
}

function openKnowledgePin2Modal278(){
  if(!teacherBriefing263){
    showToast("👨‍🏫 กรุณาคุยกับครูและรับภารกิจก่อนศึกษาความรู้");
    return;
  }
  knowledgePin2Page278=0;
  knowledgePin2QuizDone278=false;
  knowledgePin2Modal278.classList.remove("hidden");
  knowledgePin2Modal278.setAttribute("aria-hidden","false");
  renderKnowledgePin2Page278();
}
function closeKnowledgePin2Modal278(){
  knowledgePin2Modal278.classList.add("hidden");
  knowledgePin2Modal278.setAttribute("aria-hidden","true");
}
knowledgePin2Close278.onclick=closeKnowledgePin2Modal278;
knowledgePin2Prev278.onclick=()=>{
  if(!knowledgePin2Quiz278.classList.contains("hidden")){
    knowledgePin2Page278=knowledgePin2Pages278.length-1;
    renderKnowledgePin2Page278();
    return;
  }
  if(knowledgePin2Page278>0){knowledgePin2Page278--;renderKnowledgePin2Page278();}
};
knowledgePin2Next278.onclick=()=>{
  if(!knowledgePin2Quiz278.classList.contains("hidden")){
    if(!knowledgePin2QuizDone278)return;
    if(!found.has(1)){
      found.add(1);
      markers[1].visible=false;
      count.textContent=`${found.size} / ${evidence.length}`;
      score.textContent=Math.round(found.size*(100/evidence.length));
      missionText.textContent=found.size===evidence.length
        ?"หลักฐานครบแล้ว! เส้นเวลาของเบญจมราชูทิศได้รับการฟื้นคืน"
        :"ค้นหาหลักฐานชิ้นถัดไป • ฟังเสียงจากอดีตให้ครบ";
      showToast("✓ บันทึกหมุดความรู้ที่ 2 แล้ว +25 คะแนน");
      if(found.size===evidence.length)setTimeout(requestStage6GateQuiz288,700);
    }
    closeKnowledgePin2Modal278();
    return;
  }
  if(knowledgePin2Page278<knowledgePin2Pages278.length-1){
    knowledgePin2Page278++;
    renderKnowledgePin2Page278();
  }else{
    showKnowledgePin2Quiz278();
  }
};



// =========================================================
// BUILD 279 — NEW KNOWLEDGE PIN: FIRST SCHOOL BUILDING
// =========================================================
const knowledgePin3Modal279=document.getElementById("knowledgePin3Modal279");
const knowledgePin3Content279=document.getElementById("knowledgePin3Content279");
const knowledgePin3Quiz279=document.getElementById("knowledgePin3Quiz279");
const knowledgePin3PageLabel279=document.getElementById("knowledgePin3PageLabel279");
const knowledgePin3ProgressBar279=document.getElementById("knowledgePin3ProgressBar279");
const knowledgePin3Prev279=document.getElementById("knowledgePin3Prev279");
const knowledgePin3Next279=document.getElementById("knowledgePin3Next279");
const knowledgePin3Close279=document.getElementById("knowledgePin3Close279");

const knowledgePin3Pages279=[
 {heading:"จากวัดกลางสู่อาคารเรียนถาวรหลังแรก",image:"assets/photos/pin3-first-building-discovered-2557.jpg",caption:"ภาพอาคารเรียนหลังแรกที่เพิ่งค้นพบเมื่อปี 2557",body:`<p>โรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี จัดตั้งขึ้นเมื่อ <b>6 กันยายน พ.ศ. 2454</b> ระยะแรกยังไม่มีอาคารเรียนของตนเอง จึงใช้ศาลาการเปรียญและกุฏิของวัดกลางเป็นสถานที่เรียน</p><p>กลางปี พ.ศ. 2455 ข้าราชการและประชาชนชาวมณฑลจันทบุรีร่วมบริจาคทรัพย์สร้างอาคารเรียนถาวรหลังแรก เพื่ออุทิศถวายเป็นพระราชกุศลแด่ <b>พระบาทสมเด็จพระจุลจอมเกล้าเจ้าอยู่หัว รัชกาลที่ 5</b></p>`},
 {heading:"ลักษณะของอาคารเรียนหลังแรก",image:"assets/photos/pin3-first-building-discovered-2557.jpg",caption:"ภาพอาคารเรียนหลังแรกช่วยให้เห็นรูปแบบสถาปัตยกรรมและบริเวณด้านหน้าโรงเรียน",body:`<p>อาคารเป็น <b>ทรงปั้นหยา ชั้นเดียว มีมุขกลางและเฉลียง 3 ด้าน</b> กว้าง 6 วา ยาว 12 วา ยกพื้นประมาณ 1.20 เมตร และมีบันไดขึ้น 3 ด้าน</p><p>ตัวอาคารทาสีฟ้า ใช้ไม้ตะเคียนเป็นหลัก กรอบหน้าต่างไม้สัก เครื่องบนและพื้นไม้ยาง มีรางน้ำรอบอาคาร และมุงหลังคากระเบื้องซีเมนต์</p>`},
 {heading:"พื้นที่เรียนและการพระราชทานนาม",image:"assets/photos/pin3-first-building-discovered-2557.jpg",caption:"อาคารเรียนถาวรหลังแรกเป็นจุดสำคัญของพัฒนาการโรงเรียนในระยะแรก",body:`<p>ภายในมีห้องเรียน 4 ห้อง ห้องพักครู 1 ห้อง และโถงประชุม รองรับนักเรียนประมาณ <b>150 คน</b> ค่าใช้จ่ายก่อสร้างรวม <b>1,161 บาท 77 สตางค์</b> และเริ่มใช้เป็นอาคารเรียนใน <b>พ.ศ. 2456</b></p><p>ปีเดียวกัน รัชกาลที่ 6 ทรงพระกรุณาโปรดเกล้าฯ พระราชทานนามโรงเรียนว่า <b>“เบญจมราชูทิศ”</b> และวันที่ 22 ตุลาคม พ.ศ. 2456 มีพิธีเปิดสนามโรงเรียน</p>`},
 {heading:"ภาพประวัติศาสตร์ที่ค้นพบใน พ.ศ. 2557",image:"assets/photos/pin3-first-building-discovered-2557.jpg",caption:"ภาพอาคารเรียนหลังแรกที่เพิ่งค้นพบเมื่อปี 2557",body:`<p>เมื่ออาคารชำรุดจึงเลิกใช้งานและถูกรื้อถอน ทำให้หลักฐานภาพถ่ายในระยะแรกเหลืออยู่น้อยมาก</p><p>ต่อมาใน <b>พ.ศ. 2557</b> พบภาพอาคารเรียนหลังแรกจากหนังสือชีวประวัติของ <b>พลเรือตรีแชน ปัจจุสานนท์ ศิษย์เก่าหมายเลขประจำตัว 40</b> ภาพนี้ทำให้เห็นตัวอาคาร นักเรียน ป้ายโรงเรียน และสิงห์ศิลาบริเวณด้านหน้าได้ชัดเจนขึ้น</p>`},
 {heading:"ป้ายโรงเรียน — หลักฐานที่ยังคงอยู่",image:"assets/photos/pin3-first-sign-wall.jpg",caption:"ภาพป้ายอาคารเรียนหลังแรก ครั้งหนึ่งเคยประดับไว้บริเวณกำแพงโรงเรียน",body:`<p>แม้อาคารเรียนหลังแรกจะถูกรื้อถอนไปแล้ว แต่ <b>ป้ายโรงเรียนเบญจมราชูทิศป้ายแรก</b> ยังคงเป็นหลักฐานสำคัญมานานกว่า 100 ปี</p><p>ป้ายเป็นสี่เหลี่ยมผืนผ้าปลายมน ด้านบนเป็นครึ่งวงกลม มีดาว 10 ดวงและตราประจำสถาบัน บัญชีค่าก่อสร้างระบุว่าป้ายมีราคา <b>33 บาท</b> หลังการรื้ออาคาร ป้ายถูกย้ายและใช้งานในหลายตำแหน่งของโรงเรียน</p>`},
 {heading:"จากป้ายเดิมสู่มรดกของโรงเรียน",image:"assets/photos/pin3-first-sign-museum.jpg",caption:"ภาพป้ายอาคารเรียนหลังแรก ผ่านวันเวลา 114 ปี อย่างสง่างาม อนุรักษ์เก็บรักษาให้ยั่งยืนนาน ณ ห้องพิทักษ์จุลมงกุฎ อาคารเกียรติภูมิของโรงเรียน",body:`<p>ป้ายเคยย้ายไปติดหน้าอาคารเรียนหลังที่ 2 เหนือซุ้มโรงเรียน เก็บรักษาใต้ตึกวิทยาศาสตร์ และได้รับการบูรณะหลายครั้ง รวมทั้งเคยนำมาใช้จัดแสดงในกิจกรรมของโรงเรียน</p><div class="knowledgeImageWrap269" style="margin-top:10px"><img src="assets/photos/pin3-first-sign-event.jpg" alt="ป้ายโรงเรียนในกิจกรรมของโรงเรียน"><div class="knowledgeCaption269">ภาพป้ายอาคารเรียนหลังแรก ครั้งหนึ่งเคยได้ใช้ในงานศิลปหัตถกรรมนักเรียนหรืองานผลผลิตฯ</div></div><p>ใน <b>พ.ศ. 2561</b> ป้ายได้รับการบูรณะอีกครั้ง ก่อนนำเข้าเก็บรักษาเป็นการถาวรภายใน <b>ห้องพิพิธภัณฑ์จุลมกุฎ อาคารเกียรติภูมิ</b> เพื่อเป็นหลักฐานแห่งเกียรติยศและความภาคภูมิใจของสถาบัน</p>`}
];
let knowledgePin3Page279=0,knowledgePin3QuizDone279=false;
function renderKnowledgePin3Page279(){
 const p=knowledgePin3Pages279[knowledgePin3Page279];
 knowledgePin3Quiz279.classList.add("hidden");knowledgePin3Content279.classList.remove("hidden");
 knowledgePin3PageLabel279.textContent=`หน้า ${knowledgePin3Page279+1} / ${knowledgePin3Pages279.length}`;
 knowledgePin3ProgressBar279.style.width=`${((knowledgePin3Page279+1)/knowledgePin3Pages279.length)*100}%`;
 knowledgePin3Content279.innerHTML=`<div class="knowledgePage269"><div class="knowledgeImageWrap269"><img src="${p.image}" alt="${p.heading}"><div class="knowledgeCaption269">${p.caption}</div></div><div class="knowledgeText269"><h3>${p.heading}</h3>${p.body}</div></div>`;
 knowledgePin3Content279.scrollTop=0;knowledgePin3Prev279.disabled=knowledgePin3Page279===0;knowledgePin3Next279.disabled=false;
 knowledgePin3Next279.textContent=knowledgePin3Page279===knowledgePin3Pages279.length-1?"ตอบคำถาม →":"ถัดไป →";
}
function showKnowledgePin3Quiz279(){
 knowledgePin3Content279.classList.add("hidden");knowledgePin3Quiz279.classList.remove("hidden");knowledgePin3PageLabel279.textContent="คำถามสรุปหมุดใหม่";knowledgePin3ProgressBar279.style.width="100%";
 knowledgePin3Prev279.disabled=false;knowledgePin3Next279.disabled=true;knowledgePin3Next279.textContent="บันทึกความรู้";
 knowledgePin3Quiz279.innerHTML=`<h3>📝 คำถามสรุปความรู้</h3><p><b>อาคารเรียนถาวรหลังแรกของโรงเรียนเบญจมราชูทิศเริ่มใช้เป็นอาคารเรียนในปีใด?</b></p><button class="kq269" data-ok="0">ก. พ.ศ. 2454</button><button class="kq269" data-ok="1">ข. พ.ศ. 2456</button><button class="kq269" data-ok="0">ค. พ.ศ. 2557</button><div id="knowledgePin3Feedback279" class="knowledgePin1Feedback269">เลือกคำตอบที่ถูกต้องเพื่อบันทึกหมุดความรู้</div>`;
 knowledgePin3Quiz279.querySelectorAll(".kq269").forEach(btn=>btn.onclick=()=>{if(knowledgePin3QuizDone279)return;const f=document.getElementById("knowledgePin3Feedback279");if(btn.dataset.ok==="1"){btn.classList.add("correct");f.textContent="✓ ถูกต้อง — อาคารเรียนถาวรหลังแรกเริ่มใช้เป็นอาคารเรียนใน พ.ศ. 2456";knowledgePin3QuizDone279=true;knowledgePin3Next279.disabled=false}else{btn.classList.add("wrong");f.textContent="ยังไม่ถูก ลองทบทวนหน้าที่กล่าวถึงการเริ่มใช้อาคารเรียน"}});
}
function openKnowledgePin3Modal279(){if(!teacherBriefing263){showToast("👨‍🏫 กรุณาคุยกับครูและรับภารกิจก่อนศึกษาความรู้");return}knowledgePin3Page279=0;knowledgePin3QuizDone279=false;knowledgePin3Modal279.classList.remove("hidden");knowledgePin3Modal279.setAttribute("aria-hidden","false");renderKnowledgePin3Page279()}
function closeKnowledgePin3Modal279(){knowledgePin3Modal279.classList.add("hidden");knowledgePin3Modal279.setAttribute("aria-hidden","true")}
knowledgePin3Close279.onclick=closeKnowledgePin3Modal279;
knowledgePin3Prev279.onclick=()=>{if(!knowledgePin3Quiz279.classList.contains("hidden")){knowledgePin3Page279=knowledgePin3Pages279.length-1;renderKnowledgePin3Page279();return}if(knowledgePin3Page279>0){knowledgePin3Page279--;renderKnowledgePin3Page279()}};
knowledgePin3Next279.onclick=()=>{if(!knowledgePin3Quiz279.classList.contains("hidden")){if(!knowledgePin3QuizDone279)return;if(!found.has(3)){found.add(3);markers[3].visible=false;count.textContent=`${found.size} / ${evidence.length}`;score.textContent=found.size*20;missionText.textContent=found.size===evidence.length?"หลักฐานครบแล้ว! เส้นเวลาของเบญจมราชูทิศได้รับการฟื้นคืน":"ค้นหาหลักฐานชิ้นถัดไป • ฟังเสียงจากอดีตให้ครบ";showToast("✓ บันทึกหมุดความรู้ใหม่แล้ว +20 คะแนน");if(found.size===evidence.length)setTimeout(requestStage6GateQuiz288,700)}closeKnowledgePin3Modal279();return}if(knowledgePin3Page279<knowledgePin3Pages279.length-1){knowledgePin3Page279++;renderKnowledgePin3Page279()}else showKnowledgePin3Quiz279()};

function openEvidence(i){
  if(i===0){
    openKnowledgePin1Modal269();
    return;
  }
  if(i===1){
    openKnowledgePin2Modal278();
    return;
  }
  if(i===2){
    openKnowledgePin4Modal283();
    return;
  }
  if(i===3){
    openKnowledgePin3Modal279();
    return;
  }
  if(i===4){
    openKnowledgePin5Modal282();
    return;
  }
  if(!teacherBriefing263){
    showToast('👨‍🏫 กรุณาคุยกับครูและรับภารกิจก่อนศึกษาหลักฐาน');
    return;
  }const e=evidence[i],m=document.querySelector('#modal');year.textContent=e.year;title.textContent=e.title;photo.src=e.photo;text.textContent=e.text;quiz.innerHTML='<b>'+e.q+'</b>'+e.a.map((a,n)=>`<button class="answer" data-n="${n}">${a}</button>`).join('');quiz.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(+b.dataset.n===e.ok){found.add(i);markers[i].visible=false;count.textContent=`${found.size} / ${evidence.length}`;score.textContent=Math.round(found.size*(100/evidence.length));m.classList.add('hidden');missionText.textContent=found.size===evidence.length?'หลักฐานครบแล้ว! เส้นเวลาของเบญจมราชูทิศได้รับการฟื้นคืน':'ค้นหาหลักฐานชิ้นถัดไป • ฟังเสียงจากอดีตให้ครบ';showToast('✓ บันทึกหลักฐานแล้ว +25 คะแนน');if(found.size===evidence.length)setTimeout(requestStage6GateQuiz288,700)}else{b.classList.add('wrong');b.textContent='✕ ลองอีกครั้ง — '+b.textContent}}, {once:true});m.classList.remove('hidden')}
// =========================================================
// BUILD 283 — FINAL KNOWLEDGE PIN: ROYAL FAMILY SUPPORT
// =========================================================
const knowledgePin4Modal283=document.getElementById("knowledgePin4Modal283");
const knowledgePin4Content283=document.getElementById("knowledgePin4Content283");
const knowledgePin4Quiz283=document.getElementById("knowledgePin4Quiz283");
const knowledgePin4PageLabel283=document.getElementById("knowledgePin4PageLabel283");
const knowledgePin4ProgressBar283=document.getElementById("knowledgePin4ProgressBar283");
const knowledgePin4Prev283=document.getElementById("knowledgePin4Prev283");
const knowledgePin4Next283=document.getElementById("knowledgePin4Next283");
const knowledgePin4Close283=document.getElementById("knowledgePin4Close283");
let knowledgePin4Page283=0,knowledgePin4QuizDone283=false;
const knowledgePin4Pages283=[
 {heading:"พระกรุณาธิคุณต่อโรงเรียนเบญจมราชูทิศ",image:"assets/photos/pin4-burachat-chaiyakon.jpg",caption:"พระเจ้าบรมวงศ์เธอ พระองค์เจ้าบุรฉัตรไชยากร กรมพระกำแพงเพชรอัครโยธิน",body:`<p>โรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี กำเนิดขึ้นจากความกตัญญูกตเวทีของชาวจันทบุรีที่มีต่อ <b>พระบาทสมเด็จพระจุลจอมเกล้าเจ้าอยู่หัว</b> และได้รับพระมหากรุณาธิคุณจาก <b>พระบาทสมเด็จพระมงกุฎเกล้าเจ้าอยู่หัว</b> พระราชทานนามโรงเรียนและทรงอนุมัติการจัดสร้างโรงเรียน</p><p>เมื่อโรงเรียนมีอายุครบ 9 รอบ หรือ 108 ปี ใน พ.ศ. 2562 ได้ค้นพบเอกสารสำคัญที่แสดงว่า ยังมีพระบรมวงศานุวงศ์อีก 2 พระองค์ที่ทรงมีพระกรุณาธิคุณต่อการศึกษาของมณฑลจันทบุรีและโรงเรียนในระยะแรก</p>`},
 {heading:"กรมพระกำแพงเพชรอัครโยธิน — พระราชทาน 20 บาท",image:"assets/photos/pin4-burachat-chaiyakon.jpg",caption:"พระเจ้าบรมวงศ์เธอ พระองค์เจ้าบุรฉัตรไชยากร กรมพระกำแพงเพชรอัครโยธิน",body:`<p>ใน <b>พ.ศ. 2461</b> ขณะทรงดำรงตำแหน่งผู้บัญชาการกรมรถไฟหลวง ได้ทรงพระกรุณา <b>พระราชทานเงินจำนวน 20 บาท</b> แก่โรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี เพื่อใช้เป็นทุนบำรุงการศึกษา</p><p>หลักฐานปรากฏใน <b>ราชกิจจานุเบกษา</b> เกี่ยวกับผู้บริจาคทรัพย์และสิ่งของเพื่อบำรุงการศึกษาของมณฑลจันทบุรี สะท้อนถึงพระกรุณาธิคุณที่มีต่อการศึกษาในท้องถิ่น</p>`},
 {heading:"กรมหลวงนครราชสีมา — พระราชทาน 80 บาท",image:"assets/photos/pin4-asdang-dechawut.jpg",caption:"สมเด็จพระอนุชาธิราช เจ้าฟ้าอัษฎางค์เดชาวุธ กรมหลวงนครราชสีมา",body:`<p>ใน <b>พ.ศ. 2464</b> ได้เสด็จประพาสมณฑลจันทบุรีและเสด็จทรงเยี่ยมโรงเรียน พร้อมทั้ง <b>พระราชทานเงินส่วนพระองค์จำนวน 80 บาท</b> สำหรับบำรุงโรงเรียนเบญจมราชูทิศ โดยกระทรวงศึกษาธิการนำเงินดังกล่าวมาใช้ให้เกิดประโยชน์แก่โรงเรียนตามพระประสงค์</p><p>หลักฐานทั้งสองกรณีแสดงว่าโรงเรียนได้รับพระมหากรุณาธิคุณและพระกรุณาธิคุณอย่างต่อเนื่อง ทั้งการพระราชทานนาม การสนับสนุนการจัดตั้ง การเสด็จเยี่ยม และการพระราชทานทุนทรัพย์ ซึ่งมีส่วนสำคัญต่อรากฐานการศึกษาของโรงเรียนและมณฑลจันทบุรี</p>`}
];
function renderKnowledgePin4Page283(){const p=knowledgePin4Pages283[knowledgePin4Page283];knowledgePin4Quiz283.classList.add("hidden");knowledgePin4Content283.classList.remove("hidden");knowledgePin4PageLabel283.textContent=`หน้า ${knowledgePin4Page283+1} / ${knowledgePin4Pages283.length}`;knowledgePin4ProgressBar283.style.width=`${((knowledgePin4Page283+1)/knowledgePin4Pages283.length)*100}%`;knowledgePin4Content283.innerHTML=`<div class="knowledgePage269"><div class="knowledgeImageWrap269"><img src="${p.image}" alt="${p.heading}"><div class="knowledgeCaption269">${p.caption}</div></div><div class="knowledgeText269"><h3>${p.heading}</h3>${p.body}</div></div>`;knowledgePin4Content283.scrollTop=0;knowledgePin4Prev283.disabled=knowledgePin4Page283===0;knowledgePin4Next283.disabled=false;knowledgePin4Next283.textContent=knowledgePin4Page283===knowledgePin4Pages283.length-1?"ตอบคำถาม →":"ถัดไป →";}
function showKnowledgePin4Quiz283(){knowledgePin4Content283.classList.add("hidden");knowledgePin4Quiz283.classList.remove("hidden");knowledgePin4PageLabel283.textContent="คำถามสรุปหมุดสุดท้าย";knowledgePin4ProgressBar283.style.width="100%";knowledgePin4Prev283.disabled=false;knowledgePin4Next283.disabled=true;knowledgePin4Next283.textContent="บันทึกความรู้";knowledgePin4Quiz283.innerHTML=`<h3>📝 คำถามสรุปความรู้</h3><p><b>พระบรมวงศานุวงศ์ทั้งสองพระองค์ทรงสนับสนุนโรงเรียนเบญจมราชูทิศในด้านใด?</b></p><button class="kq269" data-ok="1">ก. พระราชทานทุนทรัพย์เพื่อบำรุงการศึกษา</button><button class="kq269" data-ok="0">ข. พระราชทานเรือรบให้โรงเรียน</button><button class="kq269" data-ok="0">ค. สร้างทางรถไฟภายในโรงเรียน</button><div id="knowledgePin4Feedback283" class="knowledgePin1Feedback269">เลือกคำตอบที่ถูกต้องเพื่อบันทึกหมุดความรู้</div>`;knowledgePin4Quiz283.querySelectorAll(".kq269").forEach(btn=>btn.onclick=()=>{if(knowledgePin4QuizDone283)return;const f=document.getElementById("knowledgePin4Feedback283");if(btn.dataset.ok==="1"){btn.classList.add("correct");f.textContent="✓ ถูกต้อง — ทั้งสองพระองค์ทรงพระกรุณาพระราชทานทุนทรัพย์เพื่อบำรุงการศึกษาของโรงเรียน";knowledgePin4QuizDone283=true;knowledgePin4Next283.disabled=false}else{btn.classList.add("wrong");f.textContent="ยังไม่ถูก ลองทบทวนหลักฐาน พ.ศ. 2461 และ พ.ศ. 2464"}});}
function openKnowledgePin4Modal283(){if(!teacherBriefing263){showToast("👨‍🏫 กรุณาคุยกับครูและรับภารกิจก่อนศึกษาความรู้");return}knowledgePin4Page283=0;knowledgePin4QuizDone283=false;knowledgePin4Modal283.classList.remove("hidden");knowledgePin4Modal283.setAttribute("aria-hidden","false");renderKnowledgePin4Page283();}
function closeKnowledgePin4Modal283(){knowledgePin4Modal283.classList.add("hidden");knowledgePin4Modal283.setAttribute("aria-hidden","true");}
knowledgePin4Close283.onclick=closeKnowledgePin4Modal283;
knowledgePin4Prev283.onclick=()=>{if(!knowledgePin4Quiz283.classList.contains("hidden")){knowledgePin4Page283=knowledgePin4Pages283.length-1;renderKnowledgePin4Page283();return}if(knowledgePin4Page283>0){knowledgePin4Page283--;renderKnowledgePin4Page283();}};
knowledgePin4Next283.onclick=()=>{if(!knowledgePin4Quiz283.classList.contains("hidden")){if(!knowledgePin4QuizDone283)return;if(!found.has(2)){found.add(2);markers[2].visible=false;count.textContent=`${found.size} / ${evidence.length}`;score.textContent=Math.round(found.size*(100/evidence.length));missionText.textContent=found.size===evidence.length?"หลักฐานครบแล้ว! เส้นเวลาของเบญจมราชูทิศได้รับการฟื้นคืน":"ค้นหาหลักฐานชิ้นถัดไป • ฟังเสียงจากอดีตให้ครบ";showToast("✓ บันทึกหมุดพระกรุณาธิคุณแล้ว");if(found.size===evidence.length)setTimeout(requestStage6GateQuiz288,700)}closeKnowledgePin4Modal283();return}if(knowledgePin4Page283<knowledgePin4Pages283.length-1){knowledgePin4Page283++;renderKnowledgePin4Page283()}else showKnowledgePin4Quiz283();};
knowledgePin4Modal283.addEventListener("click",e=>{if(e.target===knowledgePin4Modal283)closeKnowledgePin4Modal283()});

// =========================================================
// BUILD 282 — REPLACE OLD TEACHER-SIDE PIN WITH 5-PAGE HERITAGE PIN
// =========================================================
const knowledgePin5Modal282=document.getElementById("knowledgePin5Modal282");
const knowledgePin5Content282=document.getElementById("knowledgePin5Content282");
const knowledgePin5Quiz282=document.getElementById("knowledgePin5Quiz282");
const knowledgePin5PageLabel282=document.getElementById("knowledgePin5PageLabel282");
const knowledgePin5ProgressBar282=document.getElementById("knowledgePin5ProgressBar282");
const knowledgePin5Prev282=document.getElementById("knowledgePin5Prev282");
const knowledgePin5Next282=document.getElementById("knowledgePin5Next282");
const knowledgePin5Close282=document.getElementById("knowledgePin5Close282");
let knowledgePin5Page282=0,knowledgePin5QuizDone282=false;
const knowledgePin5Pages282=[
 {heading:"พระพุทธเบญจมราชูทิศสถิตบัลลังก์ — ความเป็นมา",image:"assets/photos/pin5-buddha-front.jpg",caption:"พระพุทธเบญจมราชูทิศสถิตบัลลังก์",body:`<p>โรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี ก่อตั้งเมื่อ <b>6 กันยายน พ.ศ. 2454</b> โดยระยะแรกใช้พื้นที่วัดกลางเป็นที่ตั้งโรงเรียน ภายใน “ห้องครูใหญ่” เคยประดิษฐานพระพุทธรูปองค์หนึ่งมาเป็นเวลานาน แต่ไม่ปรากฏหลักฐานความเป็นมาที่ชัดเจน</p><p>พ.ศ. 2553 ได้อัญเชิญพระพุทธรูปมาประดิษฐาน ณ อาคารเกียรติภูมิ ต่อมาเมื่อโรงเรียนครบรอบ 100 ปี พ.ศ. 2554 ได้จัดสร้าง <b>เบญจปฎลสุวรรณฉัตร หรือฉัตรทองคำ 5 ชั้น</b> พร้อมฐานไม้สักปิดทองคำ และใน พ.ศ. 2556 ถวายพระนามว่า <b>“พระพุทธเบญจมราชูทิศสถิตบัลลังก์”</b></p>`},
 {heading:"พุทธลักษณะและสถานที่ประดิษฐาน",image:"assets/photos/pin5-buddha-side-back.jpg",caption:"พระพุทธรูปในมุมด้านข้างและด้านหลัง",body:`<p>เป็นพระพุทธรูป <b>ปางมารวิชัย</b> หล่อด้วยโลหะไม่ทราบชนิด ลงรักปิดทอง ประดิษฐานเหนือรัตนบัลลังก์ไม้แกะสลัก 3 ชั้น ประดับกระจกสีเขียว มีลวดลายดอกไม้ ลายกระจัง และพุ่มข้าวบิณฑ์</p><p>องค์พระสูงจากยอดเกศถึงฐานเดิมประมาณ <b>54.5 เซนติเมตร</b> และจากยอดฉัตรถึงฐานไม้สักปิดทองประมาณ <b>73 เซนติเมตร</b> ปัจจุบันประดิษฐาน ณ ห้องสถานศาสนกิตติ์ ชั้น 2 อาคารเกียรติภูมิ และอัญเชิญเป็นพระประธานในพิธีไหว้ครูทุกปีการศึกษา</p>`},
 {heading:"โต๊ะเรียนเกียรติยศ — เครื่องสังเค็ด",image:"assets/photos/pin5-honor-bench.jpg",caption:"ม้านั่งของชุดโต๊ะเรียนเกียรติยศ",body:`<p>โต๊ะเรียนหรือ <b>“โต๊ะเกียรติยศ”</b> มีความสำคัญในฐานะ <b>เครื่องสังเค็ด</b> หรือสิ่งของที่จัดสร้างเพื่อถวายเป็นสาธารณกุศลในงานพระบรมศพพระบาทสมเด็จพระจุลจอมเกล้าเจ้าอยู่หัว พ.ศ. 2453</p><p>รายงานกระทรวงธรรมการ พ.ศ. 2454 ระบุว่า โรงเรียนเบญจมราชูทิศ มณฑลจันทบุรี ได้รับพระราชทาน <b>โต๊ะเรียน 4 สำรับ นาฬิกาตู้ 1 เรือน และพระบรมรูปสมเด็จพระพุทธเจ้าหลวง 1 พระรูป</b></p>`},
 {heading:"ลักษณะของโต๊ะเกียรติยศ",image:"assets/photos/pin5-honor-desk-set.jpg",caption:"ชุดโต๊ะและม้านั่งเกียรติยศ",body:`<p>โต๊ะทำจากไม้เซาะร่อง มีลวดลายประณีต ประกอบด้วยโต๊ะ 1 ตัวและม้านั่ง 1 ตัว พื้นโต๊ะเปิดเพื่อเก็บอุปกรณ์การเรียนได้ ส่วนม้านั่งมีพนักพิงแกะสลัก</p><p>บริเวณด้านหน้าโต๊ะและม้านั่งมีแผ่นดีบุกรูปสี่เหลี่ยมผืนผ้า ตรงกลางยกนูนเป็นวงกลม ประดิษฐาน <b>พระปรมาภิไธย จปร</b> ด้านล่างจารึก <b>ร.ศ. 129</b></p>`},
 {heading:"อนุรักษ์ความทรงจำ — โต๊ะเกียรติยศจำลอง",image:"assets/photos/pin5-honor-desk.jpg",caption:"โต๊ะเกียรติยศจำลองที่จัดสร้างเพื่ออนุรักษ์ประวัติศาสตร์ของโรงเรียน",body:`<p>พลเรือตรี แชน ปัจจุสานนท์ บันทึกว่า นักเรียนที่สอบได้ <b>อันดับ 1</b> จะได้นั่งโต๊ะเกียรติยศที่มีตรา จปร และตั้งอยู่ด้านหน้าชั้นเรียนใกล้โต๊ะครู ถือเป็นเกียรติและแรงจูงใจด้านการเรียน</p><p>เมื่อโต๊ะเดิมชำรุดหรือสูญหายไปตามกาลเวลา ในวาระโรงเรียนครบ <b>9 รอบ 108 ปี พ.ศ. 2562</b> จึงจัดสร้างโต๊ะเกียรติยศจำลอง โดยศึกษาหลักฐานทางประวัติศาสตร์และได้รับความอนุเคราะห์ข้อมูลจากมูลนิธิพระบรมราชานุสรณ์พระบาทสมเด็จพระมงกุฎเกล้าเจ้าอยู่หัวฯ และวชิราวุธวิทยาลัย เพื่อรักษามรดกของสถาบันให้คนรุ่นหลัง</p>`}
];
function renderKnowledgePin5Page282(){
 knowledgePin5Modal282.classList.remove("pin5QuizPage316");
 const p=knowledgePin5Pages282[knowledgePin5Page282];
 knowledgePin5Content282.innerHTML=`<h3>${p.heading}</h3><div class="knowledgeImageWrap269"><img src="${p.image}" alt="${p.caption}"><div class="knowledgeCaption269">${p.caption}</div></div>${p.body}`;
 knowledgePin5PageLabel282.textContent=`หน้า ${knowledgePin5Page282+1} / ${knowledgePin5Pages282.length}`;
 knowledgePin5ProgressBar282.style.width=`${((knowledgePin5Page282+1)/knowledgePin5Pages282.length)*100}%`;
 knowledgePin5Prev282.disabled=knowledgePin5Page282===0;
 knowledgePin5Next282.textContent=knowledgePin5Page282===knowledgePin5Pages282.length-1?'ทำแบบทดสอบ →':'ถัดไป →';
}
function openKnowledgePin5Modal282(){
 if(!teacherBriefing263){showToast('👨‍🏫 กรุณาคุยกับครูและรับภารกิจก่อนศึกษาหลักฐาน');return;}
 knowledgePin5Page282=0;knowledgePin5QuizDone282=false;knowledgePin5Quiz282.classList.add('hidden');knowledgePin5Content282.classList.remove('hidden');
 knowledgePin5Modal282.classList.remove('hidden');knowledgePin5Modal282.setAttribute('aria-hidden','false');renderKnowledgePin5Page282();
}
function closeKnowledgePin5Modal282(){
 knowledgePin5Modal282.classList.remove("pin5QuizPage316");knowledgePin5Modal282.classList.add('hidden');knowledgePin5Modal282.setAttribute('aria-hidden','true');}
function showKnowledgePin5Quiz282(){
 knowledgePin5Modal282.classList.add("pin5QuizPage316");
 knowledgePin5Content282.classList.add('hidden');knowledgePin5Quiz282.classList.remove('hidden');knowledgePin5PageLabel282.textContent='แบบทดสอบ';knowledgePin5ProgressBar282.style.width='100%';knowledgePin5Prev282.disabled=true;knowledgePin5Next282.textContent='บันทึกหลักฐาน';
 knowledgePin5Quiz282.innerHTML=`<b>โต๊ะเรียนเกียรติยศของโรงเรียนเบญจมราชูทิศมีความสำคัญทางประวัติศาสตร์ในฐานะใด?</b><button class="answer" data-ok="1">เครื่องสังเค็ดที่เกี่ยวเนื่องกับงานพระบรมศพ รัชกาลที่ 5</button><button class="answer">โต๊ะสำหรับประชุมครูในสมัยแรก</button><button class="answer">โต๊ะที่จัดสร้างขึ้นครั้งแรกใน พ.ศ. 2562</button>`;
 knowledgePin5Quiz282.querySelectorAll('.answer').forEach(b=>b.onclick=()=>{if(b.dataset.ok){knowledgePin5QuizDone282=true;knowledgePin5Quiz282.querySelectorAll('.answer').forEach(x=>x.disabled=true);b.textContent='✓ ถูกต้อง — '+b.textContent;b.classList.add('correct');knowledgePin5Next282.disabled=false;}else{b.classList.add('wrong');b.textContent='✕ ลองอีกครั้ง — '+b.textContent;}});
 knowledgePin5Next282.disabled=true;
}
knowledgePin5Prev282.onclick=()=>{if(knowledgePin5Page282>0){knowledgePin5Page282--;renderKnowledgePin5Page282();}};
knowledgePin5Next282.onclick=()=>{if(!knowledgePin5Quiz282.classList.contains('hidden')){if(!knowledgePin5QuizDone282)return;if(!found.has(4)){found.add(4);markers[4].visible=false;count.textContent=`${found.size} / ${evidence.length}`;score.textContent=Math.round(found.size*(100/evidence.length));missionText.textContent=found.size===evidence.length?'หลักฐานครบแล้ว! เส้นเวลาของเบญจมราชูทิศได้รับการฟื้นคืน':'ค้นหาหลักฐานชิ้นถัดไป • ฟังเสียงจากอดีตให้ครบ';showToast('✓ บันทึกมรดกของโรงเรียนแล้ว');if(found.size===evidence.length)setTimeout(requestStage6GateQuiz288,700)}closeKnowledgePin5Modal282();return;}if(knowledgePin5Page282<knowledgePin5Pages282.length-1){knowledgePin5Page282++;renderKnowledgePin5Page282();}else showKnowledgePin5Quiz282();};
knowledgePin5Close282.onclick=closeKnowledgePin5Modal282;
knowledgePin5Modal282.addEventListener('click',e=>{if(e.target===knowledgePin5Modal282)closeKnowledgePin5Modal282();});


// =========================================================
// BUILD 288 — STAGE 6 PASSAGE TEST: 2 QUESTIONS
// =========================================================
const stage6GateQuiz288=document.getElementById("stage6GateQuiz288");
const stage6GateBody288=document.getElementById("stage6GateBody288");
const stage6GateProgressText288=document.getElementById("stage6GateProgressText288");
const stage6GateProgressBar288=document.getElementById("stage6GateProgressBar288");
const stage6GateClose288=document.getElementById("stage6GateClose288");
const stage6GateQuestions288=[
  {
    q:"ข้อ 1 โรงเรียนเบญจมราชูทิศ จังหวัดจันทบุรี เริ่มก่อตั้งเมื่อวันที่ 6 กันยายน พ.ศ. 2454 ในระยะแรกใช้สถานที่ใดจัดการเรียนการสอน ก่อนมีอาคารเรียนถาวรหลังแรก?",
    choices:[
      "ศาลาการเปรียญและกุฏิของวัดกลาง",
      "อาคารเกียรติภูมิ",
      "ค่ายตากสิน",
      "ศาลากลางมณฑลจันทบุรี"
    ],
    ok:0,
    explain:"ถูกต้อง — ระยะแรกโรงเรียนอาศัยศาลาการเปรียญและกุฏิของวัดกลางเป็นสถานที่จัดการเรียนการสอน ก่อนสร้างอาคารเรียนถาวรหลังแรก"
  },
  {
    q:"ข้อ 2 เพราะเหตุใดโรงเรียนจึงจัดสร้าง “โต๊ะเกียรติยศจำลอง” ขึ้นใหม่เมื่อโรงเรียนมีอายุครบ 9 รอบ 108 ปี ใน พ.ศ. 2562?",
    choices:[
      "เพื่อใช้แทนโต๊ะครูทุกห้องเรียน",
      "เพื่อใช้เป็นโต๊ะประชุมของฝ่ายบริหาร",
      "เพื่ออนุรักษ์และถ่ายทอดประวัติศาสตร์ของโต๊ะเกียรติยศเดิมที่ชำรุดหรือสูญหายให้คนรุ่นหลัง",
      "เพื่อใช้จัดแสดงสินค้าในงานโรงเรียน"
    ],
    ok:2,
    explain:"ถูกต้อง — โต๊ะเดิมชำรุดหรือสูญหายไปตามกาลเวลา จึงจัดสร้างโต๊ะจำลองจากหลักฐานทางประวัติศาสตร์ เพื่อรักษาความทรงจำและมรดกของสถาบัน"
  }
];
let stage6GateIndex288=0,stage6GateAnswered288=false,stage6GatePassed288=false,stage6GateCorrect316=0;
function requestStage6GateQuiz288(){
  if(stage6GatePassed288){completeTimeLine();return;}
  showToast("📝 ศึกษาหลักฐานครบแล้ว ไปทำแบบทดสอบประจำด่าน 6 จำนวน 2 ข้อ");
}
function openStage6GateQuiz288(){
  if(!teacherBriefing263){showToast("👨‍🏫 กรุณารับภารกิจจากครูนิรันต์ก่อนทำแบบทดสอบ");return;}
  if(found.size<evidence.length){
    showToast(`📚 ต้องศึกษาหลักฐานให้ครบก่อน (${found.size}/${evidence.length})`);
    return;
  }
  if(stage6GatePassed288){showToast("✓ คุณผ่านแบบทดสอบประจำด่าน 6 แล้ว");return;}
  stage6GateIndex288=0;stage6GateAnswered288=false;stage6GateCorrect316=0;
  stage6GateQuiz288.classList.remove("hidden");stage6GateQuiz288.setAttribute("aria-hidden","false");
  renderStage6GateQuestion288();
}
function closeStage6GateQuiz288(){stage6GateQuiz288.classList.add("hidden");stage6GateQuiz288.setAttribute("aria-hidden","true")}
function renderStage6GateQuestion288(){
  const item=stage6GateQuestions288[stage6GateIndex288];
  stage6GateAnswered288=false;
  stage6GateProgressText288.textContent=`ข้อ ${stage6GateIndex288+1} / ${stage6GateQuestions288.length}`;
  stage6GateProgressBar288.style.width=`${((stage6GateIndex288+1)/stage6GateQuestions288.length)*100}%`;
  const order=item.choices.map((text,i)=>({text,i})).sort(()=>Math.random()-.5);
  stage6GateBody288.innerHTML=`<div class="stage6Question288">${item.q}</div><div class="stage6Answers288"></div><div class="stage6GateFeedback288">เลือกคำตอบที่ถูกต้อง</div><button class="stage6GateNext288" type="button" disabled>${stage6GateIndex288===stage6GateQuestions288.length-1?"ผ่านด่าน 6 →":"ข้อถัดไป →"}</button>`;
  const box=stage6GateBody288.querySelector(".stage6Answers288");
  const feedback=stage6GateBody288.querySelector(".stage6GateFeedback288");
  const next=stage6GateBody288.querySelector(".stage6GateNext288");
  order.forEach((x,n)=>{
    const b=document.createElement("button");b.type="button";b.className="stage6Answer288";
    b.textContent=`${["ก.","ข.","ค.","ง."][n]} ${x.text}`;
    b.onclick=()=>{
      if(stage6GateAnswered288)return;
      stage6GateAnswered288=true;
      if(x.i===item.ok){
        stage6GateCorrect316++;
        b.classList.add("correct");
        feedback.textContent="✓ "+item.explain;
      }else{
        b.classList.add("wrong");
        feedback.textContent="คำตอบนี้ยังไม่ถูก — บันทึกคำตอบแล้ว ไปข้อถัดไปเพื่อดูผลจริงหลังเรียน";
        [...box.querySelectorAll("button")].forEach(v=>{
          const label=(v.textContent||"").replace(/^[ก-ง]\.\s*/,"");
          if(label===item.choices[item.ok])v.classList.add("correct");
        });
      }
      box.querySelectorAll("button").forEach(v=>v.disabled=true);
      next.disabled=false;
    };
    box.appendChild(b);
  });
  next.onclick=()=>{
    if(!stage6GateAnswered288)return;
    if(stage6GateIndex288<stage6GateQuestions288.length-1){
      stage6GateIndex288++;renderStage6GateQuestion288();
    }else{
      stage6GatePassed288=true;closeStage6GateQuiz288();
      try{
        const SAVE_KEY="chanPhanKanBuild003";
        const main=JSON.parse(localStorage.getItem(SAVE_KEY)||"null")||{};
        main.progress=main.progress||{};
        main.progress.stage6GateQuiz={passed:true,correct:stage6GateCorrect316,total:2};
        main.progress.scores=main.progress.scores||{};
        main.progress.scores["6"]=Math.round((stage6GateCorrect316/2)*100);
        main.updatedAt=new Date().toISOString();
        localStorage.setItem(SAVE_KEY,JSON.stringify(main));
      }catch(err){console.warn("Stage 6 quiz save skipped",err);}
      showToast(`🎉 ทำแบบทดสอบครบ 2 ข้อ — ได้ ${stage6GateCorrect316}/2 ผ่านด่าน 6`);
      setTimeout(completeTimeLine,650);
    }
  };
}
stage6GateClose288.onclick=closeStage6GateQuiz288;
stage6GateQuiz288.addEventListener("click",e=>{if(e.target===stage6GateQuiz288)closeStage6GateQuiz288()});

function showToast(t){const el=document.querySelector('#toast');el.textContent=t;el.classList.add('show');clearTimeout(showToast.t);showToast.t=setTimeout(()=>el.classList.remove('show'),1800)}
function completeTimeLine(){
  // Build 288: ต้องศึกษาหลักฐานครบและตอบคำถามประจำด่าน 6 ถูกครบ 2 ข้อ
  if(!stage6GatePassed288){requestStage6GateQuiz288();return;}
  // หลักฐานครบ + แบบทดสอบผ่าน = ปลดล็อกด่าน 7
  try{
    const SAVE_KEY="chanPhanKanBuild003";
    const main=JSON.parse(localStorage.getItem(SAVE_KEY)||"null")||{};
    main.progress=main.progress||{};
    main.progress.completed=Array.isArray(main.progress.completed)?main.progress.completed:[];
    if(!main.progress.completed.includes(6)) main.progress.completed.push(6);
    main.progress.unlocked=7;
    main.progress.currentStage=7;
    main.progress.scores=main.progress.scores||{};
    if(!Number.isFinite(Number(main.progress.scores["6"]))) main.progress.scores["6"]=Math.round((stage6GateCorrect316/2)*100);
    main.updatedAt=new Date().toISOString();
    localStorage.setItem(SAVE_KEY,JSON.stringify(main));
  }catch(err){console.warn("Stage 6 progress save skipped",err);}
  const f=document.querySelector('#finale');
  f.classList.remove('hidden');
  window.GameSFX296?.playCelebration?.();
  setTimeout(()=>f.classList.add('restored'),120);
}
document.querySelector('#close').onclick=()=>modal.classList.add('hidden');document.querySelector('#start').onclick=()=>{intro.classList.add('hidden');setTimeout(()=>{try{renderer.domElement.focus({preventScroll:true})}catch(_){renderer.domElement.focus()}},80);document.querySelector('#timeflash').classList.add('go');setTimeout(()=>document.querySelector('#timeflash').classList.remove('go'),1600)};document.querySelector('#finalClose').onclick=()=>finale.classList.add('hidden');
document.querySelector('#nextStage270_6').onclick=()=>{
  // Build 305 — preserve mobile fullscreen/landscape while handing off to Stage 7.
  navigatingToStage7_284=true;
  try{
    renderer.setAnimationLoop?.(null);
    renderer.renderLists?.dispose?.();
    renderer.dispose?.();
    renderer.forceContextLoss?.();
  }catch(err){console.warn('Build 284 renderer cleanup skipped',err);}
  const target='../07-suan-ban-kaew/index.html?from=stage6&b=305&t='+Date.now();
  window.cpkContinueToNextStage305(target);
};document.querySelector('#eBtn').addEventListener('pointerdown',e=>{e.stopPropagation();interact()});
let joy={x:0,y:0,id:null};const j=document.querySelector('#joy'),knob=j.querySelector('i');function joyMove(e){let r=j.getBoundingClientRect(),x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2),d=Math.hypot(x,y),max=38;if(d>max){x*=max/d;y*=max/d}joy.x=x/max;joy.y=y/max;knob.style.transform=`translate(${x}px,${y}px)`}j.onpointerdown=e=>{e.stopPropagation();joy.id=e.pointerId;j.setPointerCapture(e.pointerId);joyMove(e)};j.onpointermove=e=>{if(joy.id===e.pointerId)joyMove(e)};j.onpointerup=e=>{joy={x:0,y:0,id:null};knob.style.transform=''};

const inputDebug122=document.createElement('div');
inputDebug122.id='inputDebug122';
inputDebug122.textContent='🎮 WASD พร้อมใช้งาน';
document.body.appendChild(inputDebug122);
let inputDebugTimer115=null;
function showInput122(txt){
  inputDebug122.textContent=txt;
  inputDebug122.classList.add('active');
  clearTimeout(inputDebugTimer115);
  inputDebugTimer115=setTimeout(()=>inputDebug122.classList.remove('active'),700);
}
window.addEventListener('keydown',e=>{
  if(['KeyW','KeyA','KeyS','KeyD'].includes(e.code))showInput122('🎮 รับคำสั่ง '+e.code.replace('Key',''));
},true);

let navigatingToStage7_284=false;
const clock=new THREE.Clock();function loop(){
// Build 133 Rollback — Historical Color Tone Fix
// ลดความแสบตาและสีเหลือง โดยไม่แตะระบบเดิน กล้อง หรือ collision
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
if ("outputColorSpace" in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;

// ฟ้าอมเทาอ่อนและหมอกระยะไกล ช่วยให้ฉากกลมกลืนกับด่านเก่า
scene.background = new THREE.Color(0xbfd6dd);
scene.fog = new THREE.Fog(0xbfd6dd, 58, 125);



if(!navigatingToStage7_284) requestAnimationFrame(loop);let dt=Math.min(clock.getDelta(),.04),
mx=(keys.d?1:0)-(keys.a?1:0)+joy.x,
mz=(keys.s?1:0)-(keys.w?1:0)+joy.y;

// Build 223 — อัปเดตแรงกระโดด/แรงโน้มถ่วงโดยตรง
if(!isGrounded223 || verticalVelocity223!==0){
  verticalVelocity223-=18*dt;
  player.position.y+=verticalVelocity223*dt;
  if(player.position.y<=groundY223){
    player.position.y=groundY223;
    verticalVelocity223=0;
    isGrounded223=true;
  }
}


const moving296=Math.abs(mx)+Math.abs(mz)>.08;
window.GameSFX296?.setWalking(moving296 && isGrounded223,false);
if(moving296){let len=Math.hypot(mx,mz);mx/=len;mz/=len;let sy=Math.sin(yaw),cy=Math.cos(yaw),vx=mx*cy+mz*sy,vz=-mx*sy+mz*cy;{
  // Build 141 — Free Walk Mode: ปิด collision ด่าน 6 ทั้งหมด
  const stage6MoveSpeed307=window.__stage6RunHeld307?8.1:5.4;
  player.position.x += vx*stage6MoveSpeed307*dt;
  player.position.z += vz*stage6MoveSpeed307*dt;
}player.position.x=Math.max(-42,Math.min(42,player.position.x));player.position.z=Math.max(-25,Math.min(31,player.position.z));player.rotation.y=Math.atan2(vx,vz);
const walk116=Math.sin(performance.now()/85)*.42;
if(player.userData.legs){player.userData.legs[0].rotation.x=walk116;player.userData.legs[1].rotation.x=-walk116}
if(player.userData.arms){player.userData.arms[0].rotation.x=-walk116*.55;player.userData.arms[1].rotation.x=walk116*.55}
}else{
if(player.userData.legs){player.userData.legs[0].rotation.x*=.72;player.userData.legs[1].rotation.x*=.72}
if(player.userData.arms){player.userData.arms[0].rotation.x*=.72;player.userData.arms[1].rotation.x*=.72}
}
markers.forEach((m,i)=>{if(!found.has(i)){m.userData.glow.rotation.z+=dt*1.4;m.position.y=.08+Math.sin(performance.now()/420+i)*.08}});// Build 133 Rollback — ครูเดินวนเบา ๆ รอบจุดประจำ
{
  const n=teacherNPC;
  const now125=performance.now()/1000;
  const o=n.userData.patrolOrigin;

  // elliptical patrol, only a few units from original position
  const targetX=o.x+Math.sin(now125*.42)*2.1;
  const targetZ=o.z+Math.sin(now125*.84)*.95;

  const dx=targetX-n.position.x;
  const dz=targetZ-n.position.z;
  const len=Math.hypot(dx,dz);

  if(len>.02){
    const speed=.38*dt;
    n.position.x+=(dx/len)*Math.min(speed,len);
    n.position.z+=(dz/len)*Math.min(speed,len);
    n.rotation.y=Math.atan2(dx,dz);

    const w=Math.sin(performance.now()/180)*.16;
    if(n.userData.legs){
      n.userData.legs[0].rotation.x=w;
      n.userData.legs[1].rotation.x=-w;
    }
    if(n.userData.arms){
      n.userData.arms[0].rotation.x=-w*.45;
      n.userData.arms[1].rotation.x=w*.45;
    }
  }
}
let dist=9.2,cp=new THREE.Vector3(player.position.x+Math.sin(yaw)*dist*Math.cos(pitch),player.position.y+3.2+Math.sin(pitch)*dist,player.position.z+Math.cos(yaw)*dist*Math.cos(pitch));camera.position.lerp(cp,.13);camera.lookAt(player.position.x,1.55,player.position.z);
updateKnowledgePrompt277();
renderer.render(scene,camera)}loop();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)})
// =========================================================
// BUILD 181 — Stage 6 phone fullscreen + modal touch behavior
// =========================================================
(function stage6MobileStandard181(){
  const gate=document.getElementById("mobileLaunchGate");
  const btn=document.getElementById("mobileLaunchButton");
  const modal6=document.getElementById("modal");

  function isPhone181(){
    const ua=navigator.userAgent||"";
    const uaPhone=/iPhone|iPod|Android.*Mobile|Windows Phone|IEMobile|Opera Mini/i.test(ua);
    const sw=Math.min(screen.width||innerWidth||9999,screen.height||innerHeight||9999);
    const coarse=(matchMedia&&matchMedia("(pointer:coarse)").matches)||navigator.maxTouchPoints>0;
    return uaPhone||(coarse&&sw<=600);
  }

  function syncModal181(){
    document.body.classList.toggle("stage6-modal-open181",
      !!modal6 && !modal6.classList.contains("hidden"));
  }

  if(modal6){
    new MutationObserver(syncModal181).observe(modal6,{attributes:true,attributeFilter:["class"]});
    syncModal181();
  }

  async function launch181(){
    if(!btn)return;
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
    gate?.classList.add("hidden");
    setTimeout(()=>{
      renderer.setSize(innerWidth,innerHeight);
      camera.aspect=innerWidth/innerHeight;
      camera.updateProjectionMatrix();
    },150);
  }

  if(gate){
    if(window.__cpkContinueMobile302&&isPhone181()){gate.classList.add("hidden");document.body.classList.add("mobile-landscape-ready");}
    else if(isPhone181())gate.classList.remove("hidden");
    else gate.classList.add("hidden");
  }
  btn?.addEventListener("click",launch181);
  btn?.addEventListener("touchend",e=>{e.preventDefault();launch181();},{passive:false});

  window.addEventListener("orientationchange",()=>setTimeout(()=>{
    renderer.setSize(innerWidth,innerHeight);
    camera.aspect=innerWidth/innerHeight;
    camera.updateProjectionMatrix();
  },180),{passive:true});
})();

})();





// Build 263 — แจ้งเตือนตอนเริ่มด่าน 6
setTimeout(()=>{
  if(!teacherBriefing263) showToast('👨‍🏫 ก่อนเริ่มเล่น เด็ก ๆ ต้องคุยกับครูและรับภารกิจก่อนทุกครั้ง');
},1200);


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


// =========================================================
// BUILD 307 — exact Stage 6 requested fixes only
// =========================================================
(function build307Stage6ExactFix(){
  const mission=document.getElementById('teacherMission267');
  const body=document.getElementById('teacherMissionBody267');
  const runBtn=document.getElementById('stage6RunBtn307');
  const jumpBtn=document.getElementById('stage6JumpBtn307');

  function syncMission307(){
    const open=!!mission && !mission.classList.contains('hidden');
    document.body.classList.toggle('stage6-teacher-mission-open307',open);
  }
  if(mission){
    new MutationObserver(syncMission307).observe(mission,{attributes:true,attributeFilter:['class']});
    syncMission307();
  }

  // Keep finger drag inside the mission body for scrolling, not game controls.
  if(body){
    ['pointerdown','pointermove','pointerup','touchstart','touchmove','touchend'].forEach(type=>{
      body.addEventListener(type,e=>e.stopPropagation(),{passive:true});
    });
  }

  // Stage 6 run: only active while the run button is held.
  window.__stage6RunHeld307=false;
  if(runBtn){
    const on=e=>{ e.preventDefault(); e.stopPropagation(); window.__stage6RunHeld307=true; runBtn.classList.add('active'); };
    const off=e=>{ if(e){e.preventDefault();e.stopPropagation();} window.__stage6RunHeld307=false; runBtn.classList.remove('active'); };
    runBtn.addEventListener('pointerdown',on,{passive:false});
    runBtn.addEventListener('pointerup',off,{passive:false});
    runBtn.addEventListener('pointercancel',off,{passive:false});
    runBtn.addEventListener('pointerleave',off,{passive:false});
  }

  // Stage 6 jump: use the existing real jump function.
  if(jumpBtn){
    jumpBtn.addEventListener('pointerdown',e=>{
      e.preventDefault();
      e.stopPropagation();
      triggerJump223();
    },{passive:false});
  }
})();


// BUILD 308 — Stage 6 mission/prompt synchronization only
(function build308Stage6MissionPromptSync(){
  const mission = document.getElementById("teacherMission267");
  const prompt = document.getElementById("knowledgeEPrompt275");
  if(!mission) return;

  function sync308(){
    const open = !mission.classList.contains("hidden");
    document.body.classList.toggle("stage6-teacher-mission-open308", open);
    if(open && prompt) prompt.classList.add("hidden");
  }
  new MutationObserver(sync308).observe(mission,{attributes:true,attributeFilter:["class"]});
  sync308();
})();


// BUILD 311 — Touch scrolling only inside Stage 6 knowledge pin 5.
(function build311Pin5TouchShield(){
  const content=document.getElementById("knowledgePin5Content282");
  if(!content) return;
  ["touchstart","touchmove","touchend","pointerdown","pointermove","pointerup"].forEach(type=>{
    content.addEventListener(type,e=>e.stopPropagation(),{passive:true});
  });
})();
