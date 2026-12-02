import * as THREE from 'three';
import { TrackballControls } from 'three/addons/controls/TrackballControls.js';
import { generate } from './model';
import { localizedBonds } from './localized';
import { updateElectronic, renderElectronic } from './electronic-view';
import './style.css';
import { applyLanguage, t } from './i18n';
applyLanguage();
const $ = <T extends HTMLElement=HTMLElement>(id:string) => document.getElementById(id) as T;
const input=(id:string)=> $<HTMLInputElement>(id);
const val=(id:string)=>Number(input(id).value);
const stage=$('stage');
const workspace=document.querySelector('main')!;
for(const panel of ['controls','electronic'] as const){
 $('workspace-'+panel).onclick=()=>{
  workspace.dataset.panel=panel;
  for(const id of ['controls','electronic'])$('workspace-'+id).setAttribute('aria-pressed',String(id===panel));
 };
}
const controlPanel=$('control-panel');
for(const tab of ['geometry','bonding'] as const){
 $('control-'+tab).onclick=()=>{
  controlPanel.dataset.controlTab=tab;
  for(const id of ['geometry','bonding'])$('control-'+id).setAttribute('aria-pressed',String(id===tab));
 };
}
const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b111b);
const camera=new THREE.PerspectiveCamera(42,1,.01,100);
let renderer:THREE.WebGLRenderer;
try{renderer=new THREE.WebGLRenderer({antialias:true});}catch(e){$('error').textContent=t('webgl');throw e;}
renderer.setPixelRatio(Math.min(devicePixelRatio,2));stage.appendChild(renderer.domElement);
const controls=new TrackballControls(camera,renderer.domElement);
// Trackball rotation has no polar-angle clamp and preserves camera roll.
controls.rotateSpeed=2.5;controls.zoomSpeed=1.2;controls.panSpeed=.8;controls.staticMoving=true;
controls.minDistance=.12;controls.maxDistance=60;
let autoRotate=false,interacting=false,lastFrameTime:number|undefined;
const spinAxis=new THREE.Vector3(0,1,0);
controls.addEventListener('start',()=>{interacting=true;});
controls.addEventListener('end',()=>{interacting=false;});
scene.add(new THREE.HemisphereLight(0xcce8ff,0x374052,2.2));
const light=new THREE.DirectionalLight(0xffffff,2.5);light.position.set(4,5,7);scene.add(light);
const fill=new THREE.DirectionalLight(0x78c9ff,1.3);fill.position.set(-4,0,-4);scene.add(fill);
const group=new THREE.Group();scene.add(group);
const sphere=new THREE.SphereGeometry(.043,14,10),rod=new THREE.CylinderGeometry(.015,.015,1,9),lobe=new THREE.SphereGeometry(1,12,8);
const carbon=new THREE.MeshStandardMaterial({color:0xc1d3e3,roughness:.36,metalness:.13});
const bondMat=new THREE.MeshStandardMaterial({color:0x718da6,roughness:.55});
const seamMat=new THREE.MeshStandardMaterial({color:0xffa65a,roughness:.55});
const orbitalMats=[0x53b7ff,0xed7bc6].map(color=>new THREE.MeshStandardMaterial({color,transparent:true,opacity:.45,depthWrite:false,roughness:.6}));
const doubleMat=new THREE.MeshStandardMaterial({color:0xffd77d,roughness:.55});
const doubleRod=new THREE.CylinderGeometry(.012,.012,1,9);
const cloudGroup=new THREE.Group();scene.add(cloudGroup);
const cloudMeshes:THREE.Mesh[]=[];
// Two smooth semi-transparent envelopes per side, not an electron-density solver.
const cloudLayers=[{offset:.073,opacity:.14},{offset:.112,opacity:.075}];
for(const side of [-1,1])for(const layer of cloudLayers){
 const geo=new THREE.PlaneGeometry(1,1,128,24);const mat=new THREE.MeshBasicMaterial({color:0x62d6bb,transparent:true,opacity:layer.opacity,side:THREE.DoubleSide,depthWrite:false});
 const mesh=new THREE.Mesh(geo,mat);mesh.userData.offset=side*layer.offset;mesh.frustumCulled=false;cloudGroup.add(mesh);cloudMeshes.push(mesh);
}
const highlight=new THREE.Mesh(new THREE.SphereGeometry(.057,18,12),new THREE.MeshBasicMaterial({color:0x76f9d4,wireframe:true}));highlight.visible=false;scene.add(highlight);
let model=generate(10,5,3),atoms:THREE.InstancedMesh,bonds:THREE.InstancedMesh,seams:THREE.InstancedMesh,orbitals:THREE.InstancedMesh[]=[],doubleBonds:THREE.InstancedMesh;
let bondingMode:'deloc'|'local'='deloc';let matchOpen=new Set<number>(),matchClosed=new Set<number>();
let positions:THREE.Vector3[]=[], selected=-1,rolling=false,start=0,from=0;
const dummy=new THREE.Object3D(),up=new THREE.Vector3(0,1,0),zaxis=new THREE.Vector3(0,0,1);
function make(geo:THREE.BufferGeometry,mat:THREE.Material,count:number){const mesh=new THREE.InstancedMesh(geo,mat,Math.max(1,count));mesh.count=count;mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);mesh.frustumCulled=false;group.add(mesh);return mesh;}
function rebuild(reset=false){
  rolling=false;$('play').textContent=t('play');
  input('m').max=input('n').value;if(val('m')>val('n'))input('m').value=input('n').value;
  model=generate(val('n'),val('m'),val('len'));
  for(const obj of [...group.children]){group.remove(obj);if(obj instanceof THREE.InstancedMesh)obj.dispose();}
  atoms=make(sphere,carbon,model.atoms.length);
  bonds=make(rod,bondMat,model.bonds.filter(e=>!e.seam).length);
  seams=make(rod,seamMat,model.bonds.filter(e=>e.seam).length);
  orbitals=orbitalMats.map(mat=>make(lobe,mat,model.atoms.length));
  matchOpen=localizedBonds(model.atoms.length,model.bonds,false);matchClosed=localizedBonds(model.atoms.length,model.bonds,true);
  doubleBonds=make(doubleRod,doubleMat,2*Math.max(matchOpen.size,matchClosed.size));
  positions=model.atoms.map(()=>new THREE.Vector3());selected=-1;highlight.visible=false;
  $('nv').textContent=String(model.n);$('mv').textContent=String(model.m);$('lenv').textContent=model.length.toFixed(2);
  $('diam').textContent=(2*model.R).toFixed(3)+' nm';$('angle').textContent=model.angle.toFixed(1)+'°';$('count').textContent=String(model.atoms.length);
  $('structure').textContent='('+model.n+', '+model.m+')  '+model.type;
  updateGeometry();updateElectronic(model.n,model.m);if(reset)resetView();
}
function resetView(){const span=Math.max(model.length,model.C,1);controls.target.set(0,0,0);camera.up.set(0,1,0);camera.position.set(span*.68,span*.36,span*1.35);controls.update();}
function position(u:number,v:number,f:number,out:THREE.Vector3){const q=u-model.C/2,k=2*Math.PI*f/model.C;if(f<1e-7)return out.set(q,v-model.length/2,0);const t=k*q;return out.set(Math.sin(t)/k,v-model.length/2,-2*Math.sin(t/2)**2/k+f*model.R);}
function normalAt(u:number,f:number,out=new THREE.Vector3()){const angle=2*Math.PI*f*(u/model.C-.5);return out.set(Math.sin(angle),0,Math.cos(angle));}
function updateCloud(f:number){
 const visible=bondingMode==='deloc'&&input('showCloud').checked;cloudGroup.visible=visible;if(!visible)return;
 const p=new THREE.Vector3(),n=new THREE.Vector3();
 for(const mesh of cloudMeshes){const geo=mesh.geometry,coords=geo.getAttribute('position'),uv=geo.getAttribute('uv');
  for(let j=0;j<coords.count;j++){const u=uv.getX(j)*model.C,v=uv.getY(j)*model.length;position(u,v,f,p).addScaledVector(normalAt(u,f,n),mesh.userData.offset);coords.setXYZ(j,p.x,p.y,p.z);}
  coords.needsUpdate=true;
 }
}
function updateMode(){
 const deloc=bondingMode==='deloc';$('mode-deloc').setAttribute('aria-pressed',String(deloc));$('mode-local').setAttribute('aria-pressed',String(!deloc));$('deloc-options').hidden=!deloc;
 $('mode-note').textContent=t(deloc?'delocNote':'localNote');$('orbital-legend').hidden=!deloc||!input('showPi').checked;$('cloud-legend').hidden=!deloc||!input('showCloud').checked;$('double-legend').hidden=deloc;
}
function updateGeometry(){
  const f=val('roll')/100,closed=f>=.999999;
  $('rollv').textContent=Math.round(f*100)+'%';
  for(let i=0;i<model.atoms.length;i++){
    const p=model.atoms[i],pos=position(p.u,p.v,f,positions[i]);dummy.position.copy(pos);dummy.quaternion.identity();dummy.scale.setScalar(1);dummy.updateMatrix();atoms.setMatrixAt(i,dummy.matrix);
    if(bondingMode==='deloc'&&input('showPi').checked){
      const normal=normalAt(p.u,f);
      for(let j=0;j<2;j++){dummy.position.copy(pos).addScaledVector(normal,j===0?.078:-.078);dummy.quaternion.setFromUnitVectors(zaxis,normal);dummy.scale.set(.045,.045,.069);dummy.updateMatrix();orbitals[j].setMatrixAt(i,dummy.matrix);}
    }
  }
  let ib=0,is=0,idouble=0,visibleEdges=0;
  const match=closed?matchClosed:matchOpen;
  for(const [edgeIndex,e] of model.bonds.entries()){if(e.seam&&!closed)continue;const a=positions[e.a],b=positions[e.b],d=new THREE.Vector3().subVectors(b,a);
    visibleEdges++;
    dummy.position.copy(a).add(b).multiplyScalar(.5);dummy.quaternion.setFromUnitVectors(up,d.clone().normalize());dummy.scale.set(1,d.length(),1);
    if(bondingMode==='local'&&match.has(edgeIndex)){
      // Place the two rods tangentially to the sheet, perpendicular to the bond.
      const n=normalAt(model.atoms[e.a].u,f).add(normalAt(model.atoms[e.b].u,f)).normalize();
      const offset=new THREE.Vector3().crossVectors(d,n).normalize().multiplyScalar(.018);
      const center=dummy.position.clone();for(const sign of [-1,1]){dummy.position.copy(center).addScaledVector(offset,sign);dummy.updateMatrix();doubleBonds.setMatrixAt(idouble++,dummy.matrix);}
    }else{dummy.updateMatrix();(e.seam?seams:bonds).setMatrixAt(e.seam?is++:ib++,dummy.matrix);}
  }
  seams.count=is;bonds.count=ib;doubleBonds.count=idouble;doubleBonds.visible=input('showBonds').checked&&bondingMode==='local';
  atoms.visible=input('showAtoms').checked;bonds.visible=input('showBonds').checked;seams.visible=bonds.visible;
  seams.material=input('showSeam').checked?seamMat:bondMat;
  for(const o of orbitals)o.visible=bondingMode==='deloc'&&input('showPi').checked;
  for(const o of [atoms,bonds,seams,doubleBonds,...orbitals]){o.instanceMatrix.needsUpdate=true;o.boundingSphere=null;o.boundingBox=null;}
  $('bondCount').textContent=String(visibleEdges);updateCloud(f);updateMode();updateSelection();
}
function updateSelection(){
  const box=$('selection');highlight.visible=selected>=0&&atoms.visible;
  if(selected<0){box.textContent=t('select');return;}
  const p=positions[selected];highlight.position.copy(p);
  const ids=model.bonds.filter(e=>(!e.seam||val('roll')===100)&&(e.a===selected||e.b===selected)).map(e=>e.a===selected?e.b:e.a);
  const vs=ids.map(i=>positions[i].clone().sub(p)),angles:string[]=[];
  for(let i=0;i<vs.length;i++)for(let j=i+1;j<vs.length;j++)angles.push((vs[i].angleTo(vs[j])*180/Math.PI).toFixed(1)+'°');
  box.textContent='C #'+(selected+1)+' / '+t('neighbors')+': '+ids.length+'\n'+t('bondLengths')+': '+(vs.map(v=>v.length().toFixed(4)+' nm').join(' / ')||'—')+'\n'+t('bondAngles')+': '+(angles.join(' / ')||'—');box.style.whiteSpace='pre-line';
}
for(const id of ['n','m','len'])input(id).addEventListener('input',()=>rebuild());
for(const id of ['showAtoms','showBonds','showPi','showCloud','showSeam'])input(id).addEventListener('change',updateGeometry);
$('mode-deloc').onclick=()=>{bondingMode='deloc';input('showCloud').checked=true;updateGeometry();};
$('mode-local').onclick=()=>{bondingMode='local';updateGeometry();};
function setRoll(v:number){input('roll').value=String(v);updateGeometry();}
function stop(){rolling=false;$('play').textContent=t('play');}
input('roll').addEventListener('input',()=>{stop();updateGeometry();});
$('flat').onclick=()=>{stop();setRoll(0);};$('tube').onclick=()=>{stop();setRoll(100);};
$('play').onclick=()=>{if(rolling){stop();return;}if(val('roll')===100)setRoll(0);from=val('roll');start=performance.now();rolling=true;$('play').textContent=t('pause');};
$('reset').onclick=resetView;$('spin').onclick=()=>{autoRotate=!autoRotate;$('spin').setAttribute('aria-pressed',String(autoRotate));};
document.querySelectorAll<HTMLButtonElement>('[data-n]').forEach(btn=>btn.onclick=()=>{input('n').value=btn.dataset.n!;input('m').max=btn.dataset.n!;input('m').value=btn.dataset.m!;rebuild(true);});
let down={x:0,y:0};const ray=new THREE.Raycaster();
renderer.domElement.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};});
renderer.domElement.addEventListener('pointerup',e=>{if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>5||!atoms.visible)return;
  const r=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height),camera);
  const hit=ray.intersectObject(atoms)[0];selected=hit?.instanceId??-1;updateSelection();
});
const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();controls.handleResize();};
new ResizeObserver(resize).observe(stage);
rebuild(true);resize();
for(const lang of ['en','ja'] as const)$('lang-'+lang).onclick=()=>{applyLanguage(lang);$('play').textContent=t(rolling?'pause':'play');updateMode();updateSelection();renderElectronic();};
renderer.setAnimationLoop((time)=>{if(rolling){const t=Math.min(1,(time-start)/2400),smooth=t*t*(3-2*t);setRoll(from+(100-from)*smooth);if(t===1)stop();}const dt=lastFrameTime===undefined?0:Math.min(.05,Math.max(0,(time-lastFrameTime)/1000));lastFrameTime=time;
  if(autoRotate&&!interacting){const angle=2*Math.PI*.65/60*dt;camera.position.sub(controls.target).applyAxisAngle(spinAxis,angle).add(controls.target);camera.up.applyAxisAngle(spinAxis,angle);}
  controls.update();renderer.render(scene,camera);});
