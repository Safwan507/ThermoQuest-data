// Shared, deterministic engineering and agent logic. No trained ML model.
export const TEAM=[['Amjad Al Faidi','451400483'],['Hashim Al Saidalani','451400324'],['Mohammed Alshehri','451400125'],['Ebrahim Fawaz Alrohaili','451401251']];
export const CYCLES={
 cooling:{name:'Vapor-compression refrigeration',short:'Refrigeration',icon:'❄',parts:['Compressor','Condenser','Expansion valve','Evaporator'],description:'Remove heat from a cold space using work.',equation:'COP = QL / Win; QH = QL + Win'},
 heating:{name:'Heat pump',short:'Heat pump',icon:'☀',parts:['Compressor','Condenser','Expansion valve','Evaporator'],description:'Deliver useful heat to a warm space.',equation:'COP = QH / Win; QL = QH − Win'},
 rankine:{name:'Rankine cycle',short:'Rankine',icon:'♨',parts:['Pump','Boiler','Turbine','Condenser'],description:'Convert heat supplied to water and steam into net work.',equation:'Wnet = Wt − Wp; η = Wnet / Qin'},
 brayton:{name:'Brayton cycle',short:'Brayton',icon:'✦',parts:['Compressor','Heater','Turbine','Cooler'],description:'A closed air-standard model of gas-turbine power.',equation:'Wnet = Wt − Wc; η = Wnet / Qin'},
 otto:{name:'Otto cycle',short:'Otto',icon:'⚙',parts:['Compression','Heat addition (V constant)','Expansion','Heat rejection (V constant)'],description:'Ideal spark-ignition cycle; heat addition at constant volume.',equation:'η = 1 − 1 / r^(γ−1)'},
 diesel:{name:'Diesel cycle',short:'Diesel',icon:'⚒',parts:['Compression','Heat addition (P constant)','Expansion','Heat rejection (V constant)'],description:'Ideal compression-ignition cycle; heat addition at constant pressure.',equation:'η = 1 − (ρ^γ−1) / [r^(γ−1) γ (ρ−1)]'}
};
export const MISSIONS=[
 {id:0,title:'The cold-store rescue',cycle:'cooling',place:'Frost Harbor',goal:'Deliver at least 30 kW of cooling with COP ≥ 3.5.',fields:[['q','Cooling load QL','kW',10,60,1,24],['w','Compressor input Win','kW',5,20,.5,10]],reference:{q:30,w:8},target:30,eff:3.5},
 {id:1,title:'Warm up the village',cycle:'heating',place:'Sunrise Village',goal:'Deliver at least 60 kW of heating with COP ≥ 4.5.',fields:[['q','Heating load QH','kW',20,100,1,45],['w','Compressor input Win','kW',5,25,.5,15]],reference:{q:60,w:12},target:60,eff:4.5},
 {id:2,title:'Bring the steam plant online',cycle:'rankine',place:'Steamworks',goal:'Produce at least 50 kW net power with thermal efficiency ≥ 30%.',fields:[['q','Heat supplied Qin','kW',100,300,5,200],['out','Turbine output Wt','kW',30,150,5,60],['w','Pump input Wp','kW',5,30,1,15]],reference:{q:200,out:80,w:10},target:50,eff:.30},
 {id:3,title:'Power the energy island',cycle:'brayton',place:'Turbine Summit',goal:'Produce at least 65 kW net power with thermal efficiency ≥ 33%.',fields:[['q','Heat supplied Qin','kW',100,400,5,250],['out','Turbine output Wt','kW',60,250,5,120],['w','Compressor input Wc','kW',10,100,5,60]],reference:{q:200,out:120,w:50},target:65,eff:.33}
];
export function initialInputs(m){return Object.fromEntries(m.fields.map(f=>[f[0],f[6]]));}
export function metrics(c,v){if(c==='cooling')return{useful:v.q,cop:v.q/v.w,qin:v.q,qout:v.q+v.w,win:v.w,wout:0,net:-v.w};if(c==='heating')return{useful:v.q,cop:v.q/v.w,qin:v.q-v.w,qout:v.q,win:v.w,wout:0,net:-v.w};let net=v.out-v.w;return{useful:net,eta:net/v.q,qin:v.q,qout:v.q-net,win:v.w,wout:v.out,net};}
export function evaluate(m,v,connected=true){
 for(const [key,label,,lo,hi] of m.fields)if(!Number.isFinite(v[key])||v[key]<lo||v[key]>hi)return{ok:false,message:`${label} must be between ${lo} and ${hi}.`};
 const x=metrics(m.cycle,v);if(x.qin<0||x.qout<0||x.eta>=1)return{ok:false,message:'Invalid energy balance: heat rejection must be nonnegative and thermal efficiency below 100%.'};
 if(!connected)return{ok:false,message:'Complete one closed, unbranched loop in the correct component order.'};
 const p=x.cop??x.eta;return{ok:x.useful>=m.target-1e-9&&p>=m.eff-1e-9,message:x.useful<m.target?'Increase the useful cooling, heating or net power.':p<m.eff?'Useful output is sufficient. Improve COP or efficiency.':'Target achieved. Your station is ready!',metrics:x};
}
export function recommend(goal,source){if(goal==='cooling')return{cycle:'cooling',rule:'R1: IF goal = cooling THEN recommend refrigeration.'};if(goal==='heating')return{cycle:'heating',rule:'R2: IF goal = heating THEN recommend a heat pump.'};const map={steam:'rankine',gas:'brayton',spark:'otto',diesel:'diesel'};if(!map[source])throw Error('Choose a supported power source.');return{cycle:map[source],rule:`R3: IF goal = power AND source = ${source} THEN recommend ${CYCLES[map[source]].short}.`};}
// Illustrative given enthalpies, not a steam-property table or pressure solver.
export const STEAM_CASES=[
 {name:'Case A · baseline',h:[200,210,3000,2200],note:'Given states: h1=200, h2=210, h3=3000, h4=2200 kJ/kg.'},
 {name:'Case B · higher turbine inlet enthalpy',h:[200,210,3200,2300],note:'Given states: h1=200, h2=210, h3=3200, h4=2300 kJ/kg.'},
 {name:'Case C · larger turbine enthalpy drop',h:[200,210,3200,2100],note:'Given states: h1=200, h2=210, h3=3200, h4=2100 kJ/kg.'}
];
export function advisorMetrics(c,v){
 if(c==='rankine'){let[h1,h2,h3,h4]=STEAM_CASES[v.caseIndex??0].h;return{...metrics(c,{q:v.flow*(h3-h2),out:v.flow*(h3-h4),w:v.flow*(h2-h1)}),basis:STEAM_CASES[v.caseIndex??0].note};}
 if((c==='heating'&&v.q<v.w)||v.w<=0)throw Error('Heating output must be at least work input, and work input must be positive.');
 if(c==='cooling'||c==='heating')return{...metrics(c,{q:v.q,w:v.w}),basis:'Specified heat/work energy-accounting model. Temperature and refrigerant properties are not calculated.'};
 const gamma=1.4,cp=1.005,a=(gamma-1)/gamma;
 if(c==='brayton'){let t2=v.t1*v.r**a,t4=v.t3/v.r**a; if(v.t3<=t2)throw Error('Turbine inlet temperature must exceed compressor outlet temperature.');return{...metrics(c,{q:cp*(v.t3-t2),out:cp*(v.t3-t4),w:cp*(t2-v.t1)}),t2,t4,basis:'Ideal air-standard Brayton: γ=1.4, cp=1.005 kJ/(kg·K), isentropic compressor/turbine. Energies in kJ/kg.'};}
 const eta=c==='otto'?1-1/v.r**(gamma-1):1-(v.rho**gamma-1)/(v.r**(gamma-1)*gamma*(v.rho-1));
 return{eta,qin:v.q,qout:v.q*(1-eta),net:v.q*eta,basis:'Ideal air-standard closed cycle, γ=1.4. Energies in kJ/kg. Gross compression/expansion work is not resolved.'};
}
export function neighbors(i,w,h){let x=i%w,y=Math.floor(i/w);return[[x-1,y],[x+1,y],[x,y-1],[x,y+1]].filter(([a,b])=>a>=0&&a<w&&b>=0&&b<h).map(([a,b])=>b*w+a);}
export function pathfind(start,goal,w,h,blocked=new Set(),algorithm='bfs'){
 if(blocked.has(goal))return[];let open=[start],came=new Map(),g=new Map([[start,0]]),seen=new Set();const dist=i=>Math.abs(i%w-goal%w)+Math.abs(Math.floor(i/w)-Math.floor(goal/w));
 while(open.length){if(algorithm==='astar')open.sort((a,b)=>(g.get(a)+dist(a))-(g.get(b)+dist(b)));let cur=open.shift();if(cur===goal){let p=[cur];while(came.has(cur)){cur=came.get(cur);p.unshift(cur);}return p;}if(seen.has(cur))continue;seen.add(cur);for(let n of neighbors(cur,w,h)){if(blocked.has(n)||seen.has(n))continue;let cost=g.get(cur)+1;if(!g.has(n)||cost<g.get(n)){g.set(n,cost);came.set(n,cur);open.push(n);}}}return[];
}
export function validateLoop(tiles,w=7,h=5){
 let ids=Object.keys(tiles).map(Number),parts=ids.filter(i=>tiles[i].kind==='part');if(parts.length!==4)return{ok:false,message:'Place all four components.'};
 if(new Set(parts.map(i=>tiles[i].order)).size!==4)return{ok:false,message:'Use each component once.'};
 const links=i=>neighbors(i,w,h).filter(n=>tiles[n]);if(ids.some(i=>links(i).length!==2))return{ok:false,message:'Every component and pipe needs exactly two neighbors. Remove branches and close open ends.'};
 let start=parts.find(i=>tiles[i].order===0),first=links(start);for(let next of first){let prev=start,cur=next,visited=new Set([start]),order=[0];while(cur!==start&&!visited.has(cur)){visited.add(cur);if(tiles[cur].kind==='part')order.push(tiles[cur].order);let ns=links(cur);let after=ns.find(n=>n!==prev);prev=cur;cur=after;}if(cur===start&&visited.size===ids.length&&order.join(',')==='0,1,2,3')return{ok:true,message:'Closed loop, correct component order.'};}
 return{ok:false,message:'The loop must visit the four components in cycle order, without extra disconnected loops.'};
}
export function utilityChoice({energy,playerDistance,stationDistance,stationValue}){const scores={recharge:(1-energy)*12-2,sabotage:stationValue*5-stationDistance*.6,chase:5-playerDistance*.7};let action=Object.keys(scores).reduce((a,b)=>scores[a]>=scores[b]?a:b);return{action,scores};}
export function agentDecision(kind,s,state={}){
 if(kind==='reflex')return{action:s.visible?'chase':'patrol',target:s.visible?s.player:s.patrol,state:{},reason:s.visible?'IF player visible THEN chase.':'IF no player visible THEN patrol. No memory.'};
 if(kind==='model'){let memory=s.visible?s.player:state.lastSeen;return{action:s.visible?'chase':memory!=null?'search':'patrol',target:memory??s.patrol,state:{lastSeen:memory===s.self&&!s.visible?null:memory},reason:s.visible?'Update internal state: last known player position.':memory!=null?'Player hidden. Search stored last-seen position.':'No stored player position. Patrol.'};}
 if(kind==='goal')return{action:'sabotage',target:s.station,state:{},reason:'Goal: disable the next station. Plan a shortest path using BFS.'};
 let u=utilityChoice(s);return{...u,target:u.action==='recharge'?s.charger:u.action==='chase'?s.player:s.station,state:{},reason:`Choose maximum utility: ${Object.entries(u.scores).map(([k,v])=>k+' '+v.toFixed(1)).join(' · ')}`};
}

export function energyRequirements(c){return c==='cooling'||c==='heating'?['workin','heatout',null,'heatin']:['workin','heatin','workout','heatout'];}
export function validateEnergy(tiles,cycle){const req=energyRequirements(cycle),labels={workin:'work input',workout:'work output',heatin:'heat input',heatout:'heat output'};for(let order=0;order<4;order++){const t=Object.values(tiles).find(t=>t.kind==='part'&&t.order===order);if(!t)return{ok:false,message:'Place all components before connecting energy.'};if((t.energy||null)!==req[order])return{ok:false,message:req[order]?`Attach ${labels[req[order]]} to ${CYCLES[cycle].parts[order]}. Choose its energy tool, then tap the component.`:`Remove the energy connection from ${CYCLES[cycle].parts[order]}; this ideal component has no heat or work transfer.`};}return{ok:true,message:'Energy connections correct.'};}
