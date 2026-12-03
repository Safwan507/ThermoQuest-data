import * as THREE from 'three';
export const ROBOT_DESIGNS={
 reflex:{tier:1,name:'REACTOR · Simple Reflex',color:0xff6464,description:'A reactive rolling sphere with one optical sensor.'},
 model:{tier:2,name:'RECALL · Model-Based',color:0xa598ff,description:'A tracked robot with a memory pack and scanning head.'},
 goal:{tier:3,name:'PATHFINDER · Goal-Based',color:0xffc44e,description:'A biped with a route projector and articulated arms.'},
 utility:{tier:4,name:'OPTIMUS · Utility-Based',color:0x54e2be,description:'An armored decision robot with battery modules, radar and utility display.'}
};
export function buildRobot(kind){
 const d=ROBOT_DESIGNS[kind];if(!d)throw Error('Unknown robot type');const root=new THREE.Group();root.name=d.name;
 const steel=new THREE.MeshStandardMaterial({color:0xc8d6dc,metalness:.65,roughness:.3}),dark=new THREE.MeshStandardMaterial({color:0x142a38,metalness:.5,roughness:.4}),accent=new THREE.MeshStandardMaterial({color:d.color,metalness:.35,roughness:.3}),glow=new THREE.MeshStandardMaterial({color:d.color,emissive:d.color,emissiveIntensity:1.4}),rubber=new THREE.MeshStandardMaterial({color:0x10202a,roughness:.85});let anim=[];
 const add=(geo,mat,x=0,y=0,z=0,parent=root)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;};const box=(w,h,l,mat,x,y,z,parent)=>add(new THREE.BoxGeometry(w,h,l),mat,x,y,z,parent);const sphere=(r,mat,x,y,z)=>add(new THREE.SphereGeometry(r,24,16),mat,x,y,z);const cyl=(r,h,mat,x,y,z)=>add(new THREE.CylinderGeometry(r,r,h,20),mat,x,y,z);
 if(kind==='reflex'){
  sphere(.65,steel,0,.78,0);let belt=add(new THREE.TorusGeometry(.66,.065,10,40),accent,0,.78,0);belt.rotation.x=Math.PI/2;
  sphere(.27,dark,0,.87,.57);sphere(.16,glow,0,.88,.78);cyl(.045,.27,dark,0,1.51,0);sphere(.085,glow,0,1.69,0);anim.push({mesh:belt,type:'roll'});
 }else if(kind==='model'){
  box(1.3,.45,1.15,dark,0,.43,0);for(let x of [-.66,.66]){let track=box(.24,.45,1.5,rubber,x,.3,0);for(let z of [-.48,0,.48]){let w=cyl(.22,.26,steel,x,.32,z);w.rotation.z=Math.PI/2;anim.push({mesh:w,type:'wheel'});}}
  box(.85,.66,.75,accent,0,.96,0);box(.68,.6,.34,dark,0,1.08,-.55);for(let i=0;i<3;i++)box(.5,.06,.04,glow,0,.95+i*.13,-.74);
  let head=new THREE.Group();root.add(head);head.position.y=1.6;box(.95,.42,.6,steel,0,0,0,head);box(.72,.16,.04,dark,0,.02,.32,head);for(let x of [-.22,.22])box(.15,.08,.05,glow,x,.02,.35,head);let antenna=cyl(.035,.44,dark,.4,1.98,-.2);sphere(.07,glow,.4,2.23,-.2);anim.push({mesh:head,type:'scan'});
 }else{
  const u=kind==='utility';let torso=new THREE.Group();root.add(torso);torso.position.y=1.55;
  box(u?1.12:.92,.85,.62,u?steel:accent,0,0,0,torso);box(.64,.4,.08,dark,0,.04,.36,torso);for(let i=0;i<(u?3:1);i++)box(.42-i*.08,.055,.025,glow,0,-.08+i*.12,.415,torso);
  for(let side of [-1,1]){let leg=new THREE.Group();leg.position.set(side*.32,.91,0);root.add(leg);box(.32,.63,.38,dark,0,-.28,0,leg);box(.36,.25,.44,accent,0,-.62,.02,leg);box(.42,.2,.7,rubber,0,-.84,.13,leg);anim.push({mesh:leg,type:'leg',phase:side});let arm=new THREE.Group();arm.position.set(side*(u?.78:.65),1.83,0);root.add(arm);sphere(.22,accent,side*(u?.78:.65),1.83,0);box(.27,.63,.3,steel,0,-.4,0,arm);box(.32,.23,.38,dark,0,-.81,.04,arm);anim.push({mesh:arm,type:'arm',phase:side});}
  box(.72,.47,.6,steel,0,2.27,0);box(.6,.18,.06,dark,0,2.3,.33);for(let x of [-.16,.16])box(.13,.08,.035,glow,x,2.3,.375);box(.44,.09,.04,accent,0,2.08,.33);
  if(u){
   for(let x of [-.45,.45]){cyl(.19,.8,dark,x,1.55,-.5);cyl(.14,.57,glow,x,1.55,-.51);box(.51,.24,.72,accent,x*1.7,1.98,0);}
   let radar=add(new THREE.TorusGeometry(.36,.035,8,28),glow,0,2.82,-.15);radar.rotation.x=-.5;anim.push({mesh:radar,type:'radar'});cyl(.035,.4,steel,0,2.6,-.15);
   let halo=add(new THREE.TorusGeometry(.95,.018,6,48),glow,0,.04,0);halo.rotation.x=Math.PI/2;root.userData.utilityHalo=halo;
  }else{let projector=add(new THREE.ConeGeometry(.16,.5,16),glow,.67,1.05,.14);projector.rotation.x=-Math.PI/2;}
 }
 root.userData={...root.userData,kind,tier:d.tier,anim};return root;
}
export function animateRobot(model,time,moving=true){for(const a of model.userData.anim){if(a.type==='roll')a.mesh.rotation.z=time*2;if(a.type==='wheel')a.mesh.rotation.x=time*3;if(a.type==='scan')a.mesh.rotation.y=Math.sin(time*1.2)*.5;if(a.type==='radar')a.mesh.rotation.y=time;if(a.type==='leg'||a.type==='arm')a.mesh.rotation.x=moving?Math.sin(time*5)*.28*a.phase*(a.type==='arm'?-1:1):0;}}
