import test from 'node:test';import assert from 'node:assert/strict';import {JSDOM} from 'jsdom';
import {startAdventure,inputKey} from '../dist/adventure.js';

test('Physical WASD keys work with Arabic and English keyboard layouts',()=>{assert.equal(inputKey({code:'KeyW',key:'ص'}),'w');assert.equal(inputKey({code:'KeyD',key:'ي'}),'d');assert.equal(inputKey({code:'Space',key:' '}),' ');assert.equal(inputKey({key:'ArrowUp'}),'arrowup');});

test('Factory loop survives multiple frames, moves with Arabic WASD/touch, pauses and resumes',async()=>{
 const dom=new JSDOM('<canvas id="factory" tabindex="0"></canvas><canvas id="minimap" width="252" height="252"></canvas><button id="view-toggle"></button><button id="jump"></button><button id="quality"></button><button id="interact"></button><button id="pause"></button><button id="toggle-map"></button><button data-key="w"></button>');
 const saved={window:globalThis.window,document:globalThis.document,requestAnimationFrame:globalThis.requestAnimationFrame,cancelAnimationFrame:globalThis.cancelAnimationFrame};Object.assign(globalThis,{window:dom.window,document:dom.window.document});
 let queue=new Map(),next=1,now=performance.now(),frames=[],statuses=[],disposeCount=0,qualities=[],stop;
 globalThis.requestAnimationFrame=callback=>{let id=next++;queue.set(id,callback);return id;};globalThis.cancelAnimationFrame=id=>queue.delete(id);
 const canvas=document.querySelector('#factory'),mapCanvas=document.querySelector('#minimap');canvas.setPointerCapture=()=>{};
 // Only the 2D minimap drawing API is stubbed. The 3D renderer is an injected scene
 // adapter so this test exercises the real simulation and input loop without a GPU.
 const context=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});mapCanvas.getContext=()=>context;Object.defineProperty(mapCanvas,'offsetParent',{get:()=>document.body});
 const advance=(n=1)=>{for(let i=0;i<n;i++){assert.ok(queue.size,'The animation loop stopped scheduling frames');let[id,callback]=queue.entries().next().value;queue.delete(id);now+=32;callback(now);}};
 const key=(type,code,key)=>window.dispatchEvent(new dom.window.KeyboardEvent(type,{code,key,bubbles:true,cancelable:true}));
 try{
  stop=startAdventure({canvas,mapCanvas,character:2,onInteract:()=>{},onComplete:()=>{},onAgent:()=>{},onStatus:s=>statuses.push(s),loadScene:async()=>({createFactoryScene:()=>({render:s=>frames.push({...s,bots:s.bots.map(b=>({...b}))}),setView:()=>{},setQuality:q=>qualities.push(q),dispose:()=>disposeCount++})})});
  await Promise.resolve();await Promise.resolve();
  // In v2 the first frame threw ReferenceError: stationColors is not defined
  // during minimap drawing, leaving a visible 3D frame but no next frame.
  advance(5);document.querySelector('#quality').click();document.querySelector('#quality').click();assert.deepEqual(qualities,['balanced','smooth']);assert.equal(frames.length,5);assert.equal(queue.size,1);
  let start=frames.at(-1);key('keydown','KeyW','ص');advance(6);key('keyup','KeyW','ص');let moved=frames.at(-1);assert.ok(Math.hypot(moved.px-start.px,moved.py-start.py)>.1);
  document.querySelector('#pause').click();let hold=frames.at(-1);key('keydown','KeyW','w');advance(3);assert.equal(frames.at(-1).px,hold.px);key('keyup','KeyW','w');document.querySelector('#pause').click();
  key('keydown','KeyS','س');advance(3);key('keyup','KeyS','س');assert.ok(frames.at(-1).px<moved.px);
  let beforeTouch=frames.at(-1);const touch=document.querySelector('[data-key="w"]');touch.setPointerCapture=()=>{};touch.onpointerdown({preventDefault(){},pointerId:1});advance(3);touch.onpointerup();assert.ok(frames.at(-1).px>beforeTouch.px);
  key('keydown','Space',' ');advance(2);key('keyup','Space',' ');assert.ok(frames.at(-1).jump>0);
  key('keydown','KeyW','ص');window.dispatchEvent(new dom.window.Event('blur'));let beforeBlur=frames.at(-1);advance(2);assert.equal(frames.at(-1).px,beforeBlur.px);
  assert.ok(statuses.length>=4&&statuses.length<frames.length,'HUD updates must be throttled independently from animation');for(let i=1;i<frames.length;i++)for(let j=0;j<4;j++)assert.ok(Math.hypot(frames[i].bots[j].x-frames[i-1].bots[j].x,frames[i].bots[j].y-frames[i-1].bots[j].y)<.15,'Robot movement must not teleport between cells');stop();stop=null;assert.equal(queue.size,0);assert.equal(disposeCount,1);
 }finally{stop?.();Object.assign(globalThis,saved);dom.window.close();}
});
