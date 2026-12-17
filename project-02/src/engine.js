// Reusable deterministic three.js route-trace engine.
// Topic-specific copy, route, nodes, camera keys and effect windows live in ../config.json.
import * as THREE from 'three';

const C = await (await fetch('/config.json')).json();
const W = C.meta.width, H = C.meta.height;
const clamp = (v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp = (a,b,u)=>a+(b-a)*u;
const smooth = u=>{u=clamp(u);return u*u*u*(u*(u*6-15)+10)};
const fadeWindow=(t,a,b,f=.55)=>clamp(Math.min((t-a)/f,(b-t)/f));
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rng = mulberry32(C.meta.seed);
const V3 = a=>new THREE.Vector3(...a);

const renderer = new THREE.WebGLRenderer({canvas:document.querySelector('#gl'),antialias:true,powerPreference:'high-performance'});
renderer.setSize(W,H,false); renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setClearColor(C.palette.background,1);
const scene = new THREE.Scene();
scene.background = new THREE.Color(C.palette.background);
scene.fog = new THREE.FogExp2(0x03070d,.0017);
const camera = new THREE.PerspectiveCamera(46,W/H,.1,1400);

const accent = new THREE.Color(C.palette.accent);
const matLine = new THREE.LineBasicMaterial({color:0x91a9bd,transparent:true,opacity:.46});
const matDim = new THREE.LineBasicMaterial({color:0x33475d,transparent:true,opacity:.5});
const matAccent = new THREE.LineBasicMaterial({color:accent,transparent:true,opacity:.92});
const matDark = new THREE.MeshLambertMaterial({color:0x142638});
const matDark2 = new THREE.MeshLambertMaterial({color:0x1a3045});
scene.add(new THREE.HemisphereLight(0x9dbbd2,0x0a1420,1.25));
const keyLight=new THREE.DirectionalLight(0xd8ecf7,2.3); keyLight.position.set(-90,150,90); scene.add(keyLight);
const rimLight=new THREE.DirectionalLight(0x1b7d76,.85); rimLight.position.set(100,45,-130); scene.add(rimLight);

const routeCurve = new THREE.CatmullRomCurve3(C.route.map(V3),false,'centripetal',.5);
const routeSamples = routeCurve.getSpacedPoints(360);
const distToRoute=(x,z)=>Math.min(...routeSamples.map(p=>Math.hypot(p.x-x,p.z-z)));

// ---------- real city data (see data/SOURCES.md) ----------
// Buildings, roads, rails and water are real surveyed geometry from
// data/city.json. Only the communication route, nodes, windows lighting and
// traffic particles are a conceptual overlay.
const CITY = await (await fetch('/data/city.json')).json();
const RC = C.realCity;
const cosR=Math.cos(RC.rotation||0), sinR=Math.sin(RC.rotation||0);
function tx(p){ // [xMetersEast, zMetersSouth] -> scene units
  const x=(p[0]-(RC.centerMeters?.[0]||0))*RC.scaleXZ, z=(p[1]-(RC.centerMeters?.[1]||0))*RC.scaleXZ;
  return [x*cosR-z*sinR+(RC.offset?.[0]||0), x*sinR+z*cosR+(RC.offset?.[1]||0)];
}
const cityCounts={buildings:0,roads:0,rails:0,water:0,roadSegments:0};
let buildingCount=0, windowCount=0;
const roadSegments=[];
{
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshBasicMaterial({color:0x02060b}));
  ground.rotation.x=-Math.PI/2; ground.position.y=-.05; scene.add(ground);

  const lineGeo=pts=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));return g};
  // Water first, flat dark teal polygons.
  {
    const pos=[];
    for(const w of CITY.water||[]){
      const p=w.p.map(tx); if(p.length<3) continue;
      const contour=p.map(q=>new THREE.Vector2(q[0],q[1]));
      let faces=[]; try{faces=THREE.ShapeUtils.triangulateShape(contour,[])}catch(e){}
      for(const f of faces) for(const i of f) pos.push(p[i][0],.02,p[i][1]);
      cityCounts.water++;
    }
    if(pos.length) scene.add(new THREE.Mesh(lineGeo(pos),new THREE.MeshBasicMaterial({color:0x06222c,side:THREE.DoubleSide})));
  }
  // Roads by class, then rails brighter with a faint accent underlay.
  const roadPts={major:[],minor:[],path:[]};
  for(const r of CITY.roads||[]){
    const p=r.p.map(tx); cityCounts.roads++;
    const bucket=roadPts[r.c]||roadPts.minor;
    for(let i=0;i<p.length-1;i++){bucket.push(p[i][0],.06,p[i][1],p[i+1][0],.06,p[i+1][1]);
      if(r.c!=='path') roadSegments.push([p[i],p[i+1]]);}
  }
  cityCounts.roadSegments=roadSegments.length;
  const roadStyle={major:[0x7e9cb4,1],minor:[0x42617c,.9],path:[0x274058,.75]};
  for(const k of ['path','minor','major']) if(roadPts[k].length)
    scene.add(new THREE.LineSegments(lineGeo(roadPts[k]),new THREE.LineBasicMaterial({color:roadStyle[k][0],transparent:true,opacity:roadStyle[k][1]})));
  {
    const pts=[];
    for(const r of CITY.rails||[]){const p=r.p.map(tx);cityCounts.rails++;
      for(let i=0;i<p.length-1;i++) pts.push(p[i][0],.12,p[i][1],p[i+1][0],.12,p[i+1][1]);}
    if(pts.length){
      scene.add(new THREE.LineSegments(lineGeo(pts),new THREE.LineBasicMaterial({color:0x14665a,transparent:true,opacity:.55})));
      scene.add(new THREE.LineSegments(lineGeo(pts.map((v,i)=>i%3===1?.18:v)),new THREE.LineBasicMaterial({color:0xa9c4d6,transparent:true,opacity:.9})));
    }
  }

  // Extruded real footprints, merged into one geometry with vertex colours.
  const pos=[],nor=[],col=[],edges=[],windows=[],winColors=[];
  const cTmp=new THREE.Color();
  for(const b of CITY.buildings||[]){
    let p=b.p.map(tx);
    if(p.length>1 && Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<.01) p=p.slice(0,-1);
    if(p.length<3) continue;
    // Skip only geometry far outside the framed area; count what is drawn.
    const cx=p.reduce((s,q)=>s+q[0],0)/p.length, cz=p.reduce((s,q)=>s+q[1],0)/p.length;
    if(Math.abs(cx)>(RC.keepX||230)||cz<(RC.keepZMin||-260)||cz>(RC.keepZMax||240)) continue;
    const h=Math.max(.7,(b.h||8)*RC.scaleY);
    buildingCount++;
    const tall=clamp(h/42);
    const v=1.15+rng()*.7+tall*.6;
    cTmp.setRGB(.055*v,.095*v,.15*v);
    const contour=p.map(q=>new THREE.Vector2(q[0],q[1]));
    let faces=[]; try{faces=THREE.ShapeUtils.triangulateShape(contour,[])}catch(e){}
    for(const f of faces){
      const A=p[f[0]],B=p[f[1]],Cc=p[f[2]];
      const up=(B[1]-A[1])*(Cc[0]-A[0])-(B[0]-A[0])*(Cc[1]-A[1]);
      const idx=up<0?[f[0],f[2],f[1]]:f;
      for(const i of idx){pos.push(p[i][0],h,p[i][1]);nor.push(0,1,0);col.push(cTmp.r*1.5,cTmp.g*1.5,cTmp.b*1.5)}}
    for(let i=0;i<p.length;i++){
      const a=p[i], d=p[(i+1)%p.length];
      let nx=d[1]-a[1], nz=-(d[0]-a[0]); const L=Math.hypot(nx,nz)||1; nx/=L; nz/=L;
      if(((a[0]+d[0])/2-cx)*nx+((a[1]+d[1])/2-cz)*nz<0){nx=-nx;nz=-nz}
      const quad=[[a,0],[d,0],[d,h],[a,0],[d,h],[a,h]];
      for(const [q,y] of quad){pos.push(q[0],y,q[1]);nor.push(nx,0,nz);col.push(cTmp.r,cTmp.g,cTmp.b)}
      edges.push(a[0],h,a[1],d[0],h,d[1]);
      if(h>7) edges.push(a[0],0,a[1],a[0],h,a[1]);
    }
    // Decorative lit windows sampled on the real facade edges (not survey data).
    const want=Math.min(46,Math.floor(h*(1.1+rng()*1.4)));
    for(let k=0;k<want && windows.length/3<(C.city.maxWindows||28000);k++){
      const i=Math.floor(rng()*p.length), a=p[i], d=p[(i+1)%p.length];
      if(Math.hypot(d[0]-a[0],d[1]-a[1])<.8) continue;
      const u=.12+rng()*.76;
      let wx=lerp(a[0],d[0],u), wz=lerp(a[1],d[1],u);
      const ox=wx-cx, oz=wz-cz, L=Math.hypot(ox,oz)||1;
      wx+=ox/L*.05; wz+=oz/L*.05;
      const floors=Math.max(1,Math.floor(h/1.25));
      windows.push(wx,(1+Math.floor(rng()*floors))*(h/(floors+1)),wz);
      if(rng()<.09) winColors.push(.05,.85,.72); else {const s=.4+rng()*.6;winColors.push(s*.72,s*.84,s)}
    }
  }
  cityCounts.buildings=buildingCount;
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  scene.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  scene.add(new THREE.LineSegments(lineGeo(edges),new THREE.LineBasicMaterial({color:0x9db6ca,transparent:true,opacity:.68})));
  windowCount=windows.length/3;
  const wg=lineGeo(windows); wg.setAttribute('color',new THREE.Float32BufferAttribute(winColors,3));
  scene.add(new THREE.Points(wg,new THREE.PointsMaterial({size:.42,vertexColors:true,transparent:true,opacity:.92,sizeAttenuation:true})));
}

// Additive glow sprites: cheap bloom-like halation that survives SwiftShader.
const glowTexture=(()=>{
  const c=document.createElement('canvas'); c.width=c.height=128;
  const x=c.getContext('2d'); const gr=x.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.25,'rgba(120,255,230,.55)');
  gr.addColorStop(.6,'rgba(32,227,194,.16)'); gr.addColorStop(1,'rgba(32,227,194,0)');
  x.fillStyle=gr; x.fillRect(0,0,128,128);
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t;
})();
function glowSprite(size,opacity=.8,color=0x20e3c2){
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTexture,color,transparent:true,opacity,blending:THREE.AdditiveBlending,depthWrite:false}));
  s.scale.setScalar(size); return s;
}

// Faint data arcs and airborne particles.
{
  const pts=[];
  for(let i=0;i<76;i++){
    const a=new THREE.Vector3((rng()-.5)*220,4+rng()*18,150-rng()*330);
    const b=a.clone().add(new THREE.Vector3((rng()-.5)*95,0,(rng()-.5)*95));
    const mid=a.clone().lerp(b,.5); mid.y+=12+rng()*24;
    const curve=new THREE.QuadraticBezierCurve3(a,mid,b), s=curve.getPoints(18);
    for(let j=0;j<s.length-1;j++) pts.push(s[j].x,s[j].y,s[j].z,s[j+1].x,s[j+1].y,s[j+1].z);
  }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
  scene.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x2d5563,transparent:true,opacity:.24})));
  const dust=[]; for(let i=0;i<1700;i++) dust.push((rng()-.5)*280,3+rng()*90,170-rng()*370);
  const dg=new THREE.BufferGeometry(); dg.setAttribute('position',new THREE.Float32BufferAttribute(dust,3));
  scene.add(new THREE.Points(dg,new THREE.PointsMaterial({color:0x6f8ca3,size:.22,transparent:true,opacity:.5})));
}

// Moving street traffic on real road segments (pure function of time).
const traffic=(()=>{const lanes=[];
  const segs=roadSegments.filter(([p,q])=>Math.hypot(q[0]-p[0],q[1]-p[1])>2.5);
  for(let i=0;i<C.city.trafficPoints && segs.length;i++){
    const seg=segs[Math.floor(rng()*segs.length)];
    lanes.push({a:seg[0],b:seg[1],phase:rng(),speed:.05+rng()*.12,dir:rng()<.5?-1:1});
  }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(lanes.length*3),3));
  const p=new THREE.Points(g,new THREE.PointsMaterial({color:0xb9d5e4,size:.46,transparent:true,opacity:.85}));
  scene.add(p); return {lanes,g};
})();
function circle(radius,y=0,seg=72,mat=matAccent){
  const pts=[]; for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(a)*radius,y,Math.sin(a)*radius))}
  return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),mat);
}
function boxLines(w,h,d,mat=matLine){
  const e=new THREE.EdgesGeometry(new THREE.BoxGeometry(w,h,d)); return new THREE.LineSegments(e,mat);
}
function addBox(group,w,h,d,x,y,z,mat=matDark2,line=matLine){
  const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat); b.position.set(x,y,z); group.add(b);
  const l=boxLines(w,h,d,line); l.position.copy(b.position); group.add(l); return b;
}
function makeNode(node){
  const g=new THREE.Group(); g.position.copy(V3(node.position)); g.userData.node=node;
  g.add(circle(8.5,.12,72,new THREE.LineBasicMaterial({color:accent,transparent:true,opacity:.48})));
  g.add(circle(10.5,.1,72,matDim));
  if(node.type==='terminal'){
    addBox(g,5,11,1.2,0,5.5,0,matDark2,matAccent); addBox(g,3.7,7.6,.25,0,6,.78,new THREE.MeshBasicMaterial({color:0x0a2a2b}),matAccent);
    for(let i=0;i<5;i++) g.add(circle(2+i*1.25,12.5+i*.25,56,matAccent));
  } else if(node.type==='station'){
    addBox(g,18,2,7,0,1,0); addBox(g,14,2.4,3.2,0,3.2,2.2,matDark2,matAccent);
    for(let x=-8;x<=8;x+=2.65){const pts=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI;pts.push(new THREE.Vector3(x,2+Math.sin(a)*7,Math.cos(a)*5.4))}g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),matLine))}
    for(const z of [-5.4,5.4]){const pts=[new THREE.Vector3(-9,2,z),new THREE.Vector3(9,2,z)];g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),matAccent))}
  } else if(node.type==='airport'){
    const runway=new THREE.Mesh(new THREE.PlaneGeometry(7,34),new THREE.MeshBasicMaterial({color:0x0a1622}));
    runway.rotation.x=-Math.PI/2; runway.rotation.z=.38; runway.position.y=.16; g.add(runway);
    for(let i=-7;i<=7;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.35,1.7),new THREE.MeshBasicMaterial({color:0xc8dbe8}));p.rotation.x=-Math.PI/2;p.rotation.z=.38;p.position.set(Math.sin(.38)*i*2.1,.22,Math.cos(.38)*i*2.1);g.add(p)}
    addBox(g,2,15,2,-8,7.5,-5); addBox(g,5,2.4,5,-8,16,-5,matDark2,matAccent);
  } else if(node.type==='tower'){
    addBox(g,8,27,8,0,13.5,0); addBox(g,5,4,5,0,29,0,matDark2,matAccent);
    const pts=[];for(let y=3;y<27;y+=2.2)for(let x=-3;x<=3;x+=1.5)if(rng()<.72)pts.push(x,y,4.06);
    const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
    g.add(new THREE.Points(wg,new THREE.PointsMaterial({color:0xd4e6f0,size:.42})));
  } else if(node.type==='wifi'){
    const mast=new THREE.Mesh(new THREE.CylinderGeometry(.18,.34,19,8),new THREE.MeshBasicMaterial({color:0x9db4c6}));mast.position.y=9.5;g.add(mast);
    addBox(g,4.6,5,4.6,0,2.5,0);
    g.userData.rings=[];
    for(let i=0;i<4;i++){const r=circle(3+i*2.6,18.5,72,new THREE.LineBasicMaterial({color:0xe8f1f7,transparent:true,opacity:.8}));r.rotation.x=.22;g.add(r);g.userData.rings.push(r)}
    const core=new THREE.Mesh(new THREE.OctahedronGeometry(1.15),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true}));core.position.y=19;g.add(core);g.userData.core=core;
  } else if(node.type==='gateway'){
    for(let i=0;i<5;i++){const r=circle(4.2+i*1.15,0,72,matAccent);r.position.set(0,11,-5+i*2.5);r.rotation.x=Math.PI/2;g.add(r)}
    addBox(g,2,11,2,-7,5.5,0);addBox(g,2,11,2,7,5.5,0);
  } else if(node.type==='core'){
    addBox(g,10,31,10,0,15.5,0);addBox(g,6,22,6,-9,11,3);addBox(g,6,18,6,9,9,2);
    const core=new THREE.Mesh(new THREE.OctahedronGeometry(3.2),new THREE.MeshBasicMaterial({color:accent,wireframe:true}));core.position.y=36;g.add(core);g.userData.core=core;
    for(let i=0;i<3;i++){const r=circle(6+i*2.2,36,80,matAccent);r.rotation.x=.5+i*.38;r.rotation.z=i*.5;g.add(r)}
  } else if(node.type==='checkpoint'){
    addBox(g,5.5,17,5.5,0,8.5,0,matDark2,matAccent);
    const core=new THREE.Mesh(new THREE.OctahedronGeometry(1.7),new THREE.MeshBasicMaterial({color:0xe8f1f7,wireframe:true}));core.position.y=20;g.add(core);g.userData.core=core;
    g.add(circle(5,20,64,matAccent));
  }
  const gl=glowSprite(15,.4); gl.position.y=13; g.add(gl);
  scene.add(g); return g;
}
const nodeGroups=C.nodes.map(makeNode);

// ---------- route, tunnel and packet ----------
const routeGlow=new THREE.Mesh(new THREE.TubeGeometry(routeCurve,260,.52,8,false),
  new THREE.MeshBasicMaterial({color:accent,transparent:true,opacity:.13,depthWrite:false}));
const routeCore=new THREE.Mesh(new THREE.TubeGeometry(routeCurve,260,.15,6,false),
  new THREE.MeshBasicMaterial({color:0x7ff5dd,transparent:true,opacity:.94}));
scene.add(routeGlow,routeCore);
{
  const pts=[]; for(let i=0;i<=180;i++){const p=routeCurve.getPointAt(i/180);pts.push(p.x,p.y,p.z)}
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
  scene.add(new THREE.Points(g,new THREE.PointsMaterial({map:glowTexture,color:0x20e3c2,size:5.2,transparent:true,opacity:.34,blending:THREE.AdditiveBlending,depthWrite:false,sizeAttenuation:true})));
}

const tunnelPts=[]; for(let i=0;i<=80;i++) tunnelPts.push(routeCurve.getPointAt(lerp(C.effects.tunnelFrom,C.effects.tunnelTo,i/80)));
const tunnelCurve=new THREE.CatmullRomCurve3(tunnelPts);
const tunnelGeo=new THREE.TubeGeometry(tunnelCurve,200,2.35,12,false);
const tunnelIndexCount=tunnelGeo.index.count;
const tunnel=new THREE.Mesh(tunnelGeo,new THREE.MeshBasicMaterial({color:accent,transparent:true,opacity:.065,side:THREE.DoubleSide,depthWrite:false}));
scene.add(tunnel);
const ringCount=112;
const tunnelRings=new THREE.InstancedMesh(new THREE.TorusGeometry(2.38,.035,5,42),
  new THREE.MeshBasicMaterial({color:0x39f0d0,transparent:true,opacity:.78}),ringCount);
scene.add(tunnelRings);
const ringData=[];
for(let i=0;i<ringCount;i++){
  const p=lerp(C.effects.tunnelFrom,C.effects.tunnelTo,i/(ringCount-1));
  ringData.push({p,pos:routeCurve.getPointAt(p),tan:routeCurve.getTangentAt(p).normalize()});
}

const packet=new THREE.Group();
const packetCore=new THREE.Mesh(new THREE.SphereGeometry(.62,20,14),new THREE.MeshBasicMaterial({color:0xeafffa}));
const packetShell=new THREE.Mesh(new THREE.OctahedronGeometry(1.35),new THREE.MeshBasicMaterial({color:accent,wireframe:true,transparent:true,opacity:.95}));
const packetHalo=new THREE.Mesh(new THREE.SphereGeometry(1.9,20,14),new THREE.MeshBasicMaterial({color:accent,transparent:true,opacity:.11,depthWrite:false}));
packet.add(packetHalo,packetCore,packetShell,glowSprite(11,.95));
packet.traverse(o=>{if(o.material){o.material.depthTest=false;o.renderOrder=20}}); scene.add(packet);
const trailGeo=new THREE.BufferGeometry(); trailGeo.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(90*3),3));
const trail=new THREE.Points(trailGeo,new THREE.PointsMaterial({color:0x39f0d0,size:.55,transparent:true,opacity:.9}));
scene.add(trail);

// ---------- interpolation ----------
function keyValue(keys,t){
  if(t<=keys[0][0]) return keys[0][1];
  for(let i=0;i<keys.length-1;i++) if(t<=keys[i+1][0]){
    let u=(t-keys[i][0])/(keys[i+1][0]-keys[i][0]); u=lerp(u,smooth(u),.3); return lerp(keys[i][1],keys[i+1][1],u);
  }
  return keys.at(-1)[1];
}
function catmull(p0,p1,p2,p3,u){
  const u2=u*u,u3=u2*u;
  return new THREE.Vector3(
    .5*((2*p1.x)+(-p0.x+p2.x)*u+(2*p0.x-5*p1.x+4*p2.x-p3.x)*u2+(-p0.x+3*p1.x-3*p2.x+p3.x)*u3),
    .5*((2*p1.y)+(-p0.y+p2.y)*u+(2*p0.y-5*p1.y+4*p2.y-p3.y)*u2+(-p0.y+3*p1.y-3*p2.y+p3.y)*u3),
    .5*((2*p1.z)+(-p0.z+p2.z)*u+(2*p0.z-5*p1.z+4*p2.z-p3.z)*u2+(-p0.z+3*p1.z-3*p2.z+p3.z)*u3));
}
function cameraAt(t){
  const k=C.camera; let i=k.length-2;
  for(let j=0;j<k.length-1;j++) if(t<=k[j+1].t){i=j;break}
  let u=clamp((t-k[i].t)/(k[i+1].t-k[i].t)); u=lerp(u,smooth(u),.38);
  const get=(j,f)=>V3(k[clamp(j,0,k.length-1)][f]);
  return {pos:catmull(get(i-1,'pos'),get(i,'pos'),get(i+1,'pos'),get(i+2,'pos'),u),
          look:catmull(get(i-1,'look'),get(i,'look'),get(i+1,'look'),get(i+2,'look'),u),
          fov:lerp(k[i].fov,k[i+1].fov,u)};
}

// ---------- DOM HUD ----------
const $=s=>document.querySelector(s);
const labelEls=C.nodes.map(n=>{
  const el=document.createElement('div'); el.className='node-label';
  el.innerHTML=`<span class="name">${n.label}</span><div class="sub">${n.sub}</div><div class="pin"></div>`;
  $('#labels').appendChild(el); return el;
});
let currentScene=-1;
function setScene(s,i){
  if(i===currentScene) return; currentScene=i;
  $('#kicker').textContent=s.kicker;
  $('#title').innerHTML=s.title.map(x=>`<span class="line">${x}</span>`).join('');
  $('#subtitle').innerHTML=s.subtitle.map(x=>`<div>${x}</div>`).join('');
  $('#sceneNo').textContent=`${s.index} / ${String(C.scenes.length).padStart(2,'0')}`;
  $('#checkItems').innerHTML=(s.checklist||[]).map(x=>`<div class="item"><span class="box"></span>${x}</div>`).join('');
}
function project(p){
  const v=p.clone().project(camera);
  return {x:(v.x*.5+.5)*W,y:(-v.y*.5+.5)*H,behind:v.z>1||v.z<-1};
}

window.renderAt=(t)=>{
  t=clamp(t,0,C.meta.duration);
  const cam=cameraAt(t);
  // A whisper of handheld-free drift; deterministic and small enough not to break framing.
  cam.pos.x+=Math.sin(t*.42)*.55; cam.pos.y+=Math.sin(t*.31+1.2)*.35;
  const progress=keyValue(C.packet,t);
  // Keep the searched-for packet in frame during the low flight, while the
  // opening and closing aerials remain authored wide shots.
  const packetPos=routeCurve.getPointAt(progress);
  const focus=packetPos.clone().add(routeCurve.getTangentAt(progress).multiplyScalar(C.cameraLookAhead||20));
  focus.y+=2; cam.look.lerp(focus,keyValue(C.cameraFollow||[[0,0]],t));
  camera.position.copy(cam.pos); camera.fov=cam.fov; camera.lookAt(cam.look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);

  packet.position.copy(packetPos);
  packetShell.rotation.set(t*1.7,t*2.3,t*.7);
  packetHalo.scale.setScalar(1+Math.sin(t*5.2)*.13);
  const tp=trailGeo.attributes.position;
  for(let i=0;i<90;i++){const p=routeCurve.getPointAt(Math.max(0,progress-i*.00135));tp.setXYZ(i,p.x,p.y,p.z)}
  tp.needsUpdate=true;

  const reveal=keyValue(C.effects.tunnelReveal,t);
  const tunnelU=clamp((reveal-C.effects.tunnelFrom)/(C.effects.tunnelTo-C.effects.tunnelFrom));
  tunnelGeo.setDrawRange(0,Math.floor(tunnelIndexCount*tunnelU/3)*3);
  tunnel.visible=tunnelU>.002;
  const m=new THREE.Matrix4(), q=new THREE.Quaternion(), zAxis=new THREE.Vector3(0,0,1);
  ringData.forEach((r,i)=>{
    const on=r.p<=reveal ? 1 : 0.0001;
    const pulse=1+Math.max(0,Math.sin(t*4-i*.42))*.035;
    q.setFromUnitVectors(zAxis,r.tan);
    m.compose(r.pos,q,new THREE.Vector3(on*pulse,on*pulse,on)); tunnelRings.setMatrixAt(i,m);
  });
  tunnelRings.instanceMatrix.needsUpdate=true;

  const risk=fadeWindow(t,...C.effects.riskWindow,.7);
  const checkpoints=fadeWindow(t,...C.effects.checkpointWindow,.8);
  nodeGroups.forEach((g,i)=>{
    const n=C.nodes[i];
    if(g.userData.core){g.userData.core.rotation.y=t*.8+i;g.userData.core.rotation.x=Math.sin(t*.7+i)*.35}
    if(n.type==='wifi') g.userData.rings.forEach((r,j)=>{
      const wave=((t*.34+j*.25)%1); r.scale.setScalar(.72+wave*.72);
      r.material.opacity=(.18+risk*.72)*(1-wave*.72);
      r.position.x=risk*Math.sin(t*13+j)*.18; // duplicate-looking instability, without a second accent colour
    });
    if(n.type==='checkpoint'){const s=.25+.75*checkpoints;g.scale.set(1,s,1);g.visible=checkpoints>.01}
  });

  const pos=traffic.g.attributes.position;
  traffic.lanes.forEach((l,i)=>{
    let u=(l.phase+t*l.speed*l.dir)%1; if(u<0)u+=1;
    pos.setXYZ(i,lerp(l.a[0],l.b[0],u),.35,lerp(l.a[1],l.b[1],u));
  });
  pos.needsUpdate=true;

  let si=C.scenes.findIndex(s=>t>=s.start&&t<s.end); if(si<0) si=C.scenes.length-1;
  const s=C.scenes[si]; setScene(s,si);
  const local=t-s.start, remain=s.end-t;
  const titleIn=smooth(local/.65), titleOut=si===C.scenes.length-1?1:clamp(remain/.45);
  const titleO=Math.min(titleIn,titleOut);
  $('#titleBlock').style.opacity=titleO;
  $('#titleBlock').style.transform=`translateY(${(1-titleIn)*34}px)`;
  $('#subtitle').style.opacity=Math.min(smooth(local/.32),si===C.scenes.length-1?1:clamp(remain/.25));
  $('#checklist').style.opacity=s.checklist?Math.min(smooth((local-.45)/.6),clamp(remain/.4)):0;
  $('#checklist').style.transform=`translateX(${(1-smooth((local-.45)/.6))*28}px)`;
  $('#bar').style.width=`${t/C.meta.duration*100}%`;
  $('#pathPct').textContent=String(Math.round(progress*100)).padStart(2,'0');
  $('#alt').textContent=String(Math.round(camera.position.y)).padStart(3,'0');

  C.nodes.forEach((n,i)=>{
    const el=labelEls[i];
    const o=Math.max(0,...n.show.map(w=>fadeWindow(t,w[0],w[1],.6)));
    const p=project(V3(n.labelAt));
    const inFrame=!p.behind&&p.x>150&&p.x<W-150&&p.y>300&&p.y<1360&&!(p.y<720&&p.x<700); // never fight the headline
    el.style.opacity=inFrame?o:0;
    el.style.transform=`translate(${p.x}px,${p.y}px) translate(-50%,-100%)`;
  });
  const rp=project(packet.position);
  $('#reticle').style.left=`${rp.x}px`; $('#reticle').style.top=`${rp.y}px`;
  $('#reticle').style.opacity=rp.behind?0:.72;
  $('#reticle').style.transform=`rotate(${t*18}deg) scale(${1+Math.sin(t*3)*.06})`;

  renderer.render(scene,camera);
  return {t,progress,scene:si+1,camera:camera.position.toArray()};
};
window.__stats={buildingCount,windowCount,cityCounts,cityMeta:CITY.meta,trafficPoints:C.city.trafficPoints,tunnelRings:ringCount,config:C.meta};
window.renderAt(0);
window.__ready=true;
