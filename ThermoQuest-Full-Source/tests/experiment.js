// Deterministic navigation comparison, independent of the animated UI.
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {pathfind} from '../dist/core.js';
import {createFactory} from '../dist/adventure.js';
let f=createFactory(),targets=[...f.stations,f.charger],rows=[];
for(let closed of [false,true])for(let start of targets)for(let goal of targets){if(start===goal)continue;let blocked=new Set([...f.walls,...(closed?f.crushers:[])]);let record={crushers_closed:closed,start,goal};for(let alg of ['bfs','astar']){let begin=performance.now(),route;for(let i=0;i<50;i++)route=pathfind(start,goal,18,18,blocked,alg);record[alg+'_mean_ms']=(performance.now()-begin)/50;record[alg+'_steps']=route.length?route.length-1:-1;assert.ok(route.length);for(let i=1;i<route.length;i++){assert.ok(!blocked.has(route[i]));let a=route[i-1],b=route[i];assert.equal(Math.abs(a%18-b%18)+Math.abs(Math.floor(a/18)-Math.floor(b/18)),1);}}assert.equal(record.bfs_steps,record.astar_steps);rows.push(record);}
let columns=Object.keys(rows[0]);writeFileSync(new URL('../data/navigation-results.csv',import.meta.url),columns.join(',')+'\n'+rows.map(r=>columns.map(k=>r[k]).join(',')).join('\n')+'\n');
console.log(JSON.stringify({cases:rows.length,all_routes_valid:true,all_shortest_lengths_match:true,mean_bfs_ms:rows.reduce((s,r)=>s+r.bfs_mean_ms,0)/rows.length,mean_astar_ms:rows.reduce((s,r)=>s+r.astar_mean_ms,0)/rows.length,warning:'Local timings only; not a general performance claim.'},null,2));
