import {Mesh} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// Bake fixed meshes into batches by material and vertex layout. Animated subtrees
// stay separate; shared screen/ring materials remain live for status updates.
export function batchStaticMeshes(scene,excludedRoots=[]){
 const excluded=new Set(excludedRoots),groups=new Map(),retired=[];scene.updateMatrixWorld(true);
 const visit=node=>{if(excluded.has(node))return;if(node.isMesh&&!Array.isArray(node.material)&&!node.isSkinnedMesh&&!node.morphTargetInfluences){const g=node.geometry;const attributes=Object.keys(g.attributes).sort().map(k=>k+':'+g.attributes[k].itemSize+':'+g.attributes[k].normalized).join(',');const key=node.material.uuid+'|'+node.castShadow+'|'+node.receiveShadow+'|'+!!g.index+'|'+attributes;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(node);}for(const child of node.children)visit(child);};visit(scene);
 let before=0,after=0;
 for(const nodes of groups.values()){before+=nodes.length;if(nodes.length<3){after+=nodes.length;continue;}const geometries=nodes.map(node=>node.geometry.clone().applyMatrix4(node.matrixWorld));const merged=mergeGeometries(geometries,false);geometries.forEach(g=>g.dispose());if(!merged){after+=nodes.length;continue;}merged.computeBoundingSphere();const batch=new Mesh(merged,nodes[0].material);batch.name='Static material batch';batch.castShadow=nodes[0].castShadow;batch.receiveShadow=nodes[0].receiveShadow;scene.add(batch);for(const node of nodes){node.removeFromParent();retired.push(node.geometry);}after++;}
 return{before,after,retired};
}
