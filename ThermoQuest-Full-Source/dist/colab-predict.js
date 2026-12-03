import dataset from './data/colab-models.json' with {type:'json'};
export const COLAB_URL='https://colab.research.google.com/drive/1LRsSCTlzT7kSg3sop93it0ViWWMBxk6x?usp=sharing';
export const cycleKey=c=>({cooling:'refrigeration',heating:'heat_pump'}[c]||c);
export const cycleModel=c=>dataset.models[cycleKey(c)];
export function estimate(model,point){
 if(model.kind==='tree'){let i=0;while(model.left[i]!==-1)i=Math.fround(point[model.feature[i]])<=model.threshold[i]?model.left[i]:model.right[i];return model.value[i];}
 const [q,w]=point.map((v,i)=>(v-model.mean[i])/model.scale[i]);
 const terms=model.kind==='polynomial'?[q,w,q*q,q*w,w*w]:[q,w];
 return model.intercept+terms.reduce((s,v,i)=>s+v*model.coef[i],0);
}
export function compareModels(cycle,values){
 const model=cycleModel(cycle),{heat,workIn,workOut}=values;
 if(!model)throw Error('Select a cycle.');
 if(![heat,workIn,workOut].every((v,i)=>Number.isFinite(v)&&v>=model.ranges[i][0]&&v<=model.ranges[i][1]))throw Error('Keep the sliders within the dataset limits.');
 const net=model.power?workOut-workIn:workIn-workOut;
 if(net<=0||heat<=0||model.power&&net>=heat||cycleKey(cycle)==='heat_pump'&&heat<net)throw Error('Choose a valid heat and work balance.');
 const point=[heat,net],reference=model.power?net/heat:heat/net;
 const inside=point.every((v,i)=>v>=model.bounds[0][i]&&v<=model.bounds[1][i]);
 return {power:model.power,reference,inside,results:inside?model.estimators.map(m=>{const prediction=estimate(m,point);return {name:m.name,prediction,error:Math.abs(prediction-reference),mae:m.mae};}):[]};
}
