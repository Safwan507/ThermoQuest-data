import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import data from '../dist/data/colab-models.json' with {type:'json'};
import {estimate,compareModels} from '../dist/colab-predict.js';
import {mlMarkup,bindMLAdvisor} from '../dist/ml-advisor.js';
test('All browser models match independent scikit-learn predictions for training, test and intermediate points',()=>{
 for(const model of Object.values(data.models))for(const fixture of model.checks)model.estimators.forEach((m,i)=>assert.ok(Math.abs(estimate(m,fixture.point)-fixture.predictions[i])<1e-10));
});
test('Bounded slider workflow predicts all three models for every cycle',()=>{
 const dom=new JSDOM('<main></main>'),root=dom.window.document.querySelector('main');
 try{for(const cycle of ['cooling','heating','rankine','brayton','otto','diesel']){
 root.innerHTML=mlMarkup(cycle);bindMLAdvisor(root,cycle);
 assert.equal(root.querySelectorAll('input[type=number]').length,0);
 const heat=root.querySelector('#ml-heat');heat.value=cycle==='cooling'||cycle==='heating'?'35':'175';heat.dispatchEvent(new dom.window.Event('input'));
 root.querySelector('#ml-form').dispatchEvent(new dom.window.Event('submit',{cancelable:true}));
 const text=root.querySelector('#ml-result').textContent;
 for(const label of ['Engineering value','Polynomial Regression','Linear Regression','Decision Tree','Test MAE'])assert.ok(text.includes(label));
 assert.doesNotMatch(text,/Nearest training|Weight|KNN/);
 heat.value='1000';assert.equal(Number(heat.value),Number(heat.max));
 if(cycle==='cooling'||cycle==='heating'){assert.ok(root.querySelector('#ml-workOut').disabled);assert.equal(root.querySelector('#ml-workOut').max,'0');}
 }}finally{dom.window.close();}
});
test('Direct out-of-range requests are rejected and physical reference remains correct',()=>{
 assert.throws(()=>compareModels('cooling',{heat:1000,workIn:12,workOut:0}),/dataset limits/);
 const r=compareModels('cooling',{heat:54,workIn:14,workOut:0});
 assert.equal(r.reference,54/14);assert.equal(r.results.length,3);
 assert.ok(r.results[0].error<r.results[1].error);
});
