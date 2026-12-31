/* Kira Labs Coding Academy: original, dependency-free educational model.
   A fictional game signal classifier, not a production control or language model. */
(function(root,factory){const M=factory();if(typeof module==='object'&&module.exports)module.exports=M;else root.CourseModel=M})(globalThis,()=>{
'use strict';
const trainValues=[-3,-1,1,3],testValues=[-4,-2,2,4];
function makeRows(values,mode){
  return values.map(x=>({id:mode+':'+x,x,mode,y:Number(mode===0 ? x>0 : x<0)}));
}
function freshWeights(){return [0,0,0];}
function features(row){return [1,row.x,row.x*row.mode];}
function predict(weights,row){
  const values=features(row);
  const z=values.reduce((sum,value,i)=>sum+value*weights[i],0);
  return 1/(1+Math.exp(-z));
}
function loss(p,y){
  const q=Math.max(1e-12,Math.min(1-1e-12,p));
  return -(y*Math.log(q)+(1-y)*Math.log(1-q));
}
function learn(weights,row,rate){
  const p=predict(weights,row);
  const error=p-row.y;
  const gradient=features(row).map(value=>error*value);
  const after=weights.map((value,i)=>value-rate*gradient[i]);
  return {before:weights.slice(),p,y:row.y,error,gradient,after,beforeLoss:loss(p,row.y),afterLoss:loss(predict(after,row),row.y)};
}
function train(weights,rows,rate){
  let next=weights.slice();
  const trace=[];
  for(const row of rows){
    const update=learn(next,row,rate);
    next=update.after;
    trace.push({id:row.id,before:update.before,after:next.slice(),loss:update.beforeLoss});
  }
  return {weights:next,trace};
}
function evaluate(weights,rows){
  const predictions=rows.map(row=>{
    const p=predict(weights,row);
    return {...row,p,pred:Number(p>=0.5),loss:loss(p,row.y)};
  });
  return {correct:predictions.filter(row=>row.pred===row.y).length,total:rows.length,loss:predictions.reduce((sum,row)=>sum+row.loss,0)/rows.length,rows:predictions};
}
const old=makeRows(trainValues,0),recent=makeRows(trainValues,1),tests=makeRows(testValues,0).concat(makeRows(testValues,1));
function repeat(rows,n){return Array.from({length:n},()=>rows).flat();}
function schedule(method,rounds){
  const a=repeat(old,rounds),b=repeat(recent,rounds);
  if(method==='mixed')return a.flatMap((row,i)=>[row,b[i]]);
  if(method==='blocked'||method==='no-update')return [...a,...b];
  if(method==='new-only')return [...b,...b];
  throw Error('Unknown schedule');
}
function settings(rate,rounds,method){
  if(!Number.isFinite(rate)||rate<0||rate>0.5)throw Error('Rate must be between 0 and 0.5');
  if(!Number.isInteger(rounds)||rounds<1||rounds>20)throw Error('Rounds must be 1–20');
  if(!['mixed','blocked','new-only','no-update'].includes(method))throw Error('Unknown schedule');
}
function compare(rate=.12,rounds=8,method='mixed'){
  settings(rate,rounds,method);
  const base=train(freshWeights(),repeat(old,12),rate);
  const sequence=schedule(method,rounds);
  const run=train(base.weights,sequence,method==='no-update'?0:rate);
  return {config:{rate,rounds,method},initial:freshWeights(),before:base.weights,weights:run.weights,trainingIds:base.trace.concat(run.trace).map(row=>row.id),baseTrace:base.trace,trace:run.trace,oldBefore:evaluate(base.weights,tests.filter(r=>r.mode===0)),oldAfter:evaluate(run.weights,tests.filter(r=>r.mode===0)),newAfter:evaluate(run.weights,tests.filter(r=>r.mode===1)),all:evaluate(run.weights,tests)};
}
function checkpoint(run){
  return {schema:'kira-course-1',config:run.config,continuations:[],weights:run.weights.slice(),trainingIds:run.trainingIds.slice(),metrics:{old:run.oldAfter.correct,new:run.newAfter.correct,total:run.all.total}};
}
function restore(saved){
  if(saved.schema!=='kira-course-1'||!Array.isArray(saved.weights)||saved.weights.length!==3||!saved.weights.every(Number.isFinite))throw Error('Invalid checkpoint');
  return saved.weights.slice();
}

function continueCheckpoint(saved,rate=.12,rounds=8,method='mixed'){
  settings(rate,rounds,method);
  const prior=restore(saved),history=saved.continuations||[];
  if(!Array.isArray(history)||history.length>=16||!Array.isArray(saved.trainingIds))throw Error('Invalid or full continuation history');
  const sequence=schedule(method,rounds),next=train(prior,sequence,method==='no-update'?0:rate);
  const old=evaluate(next.weights,tests.filter(r=>r.mode===0)),recent=evaluate(next.weights,tests.filter(r=>r.mode===1));
  return {schema:'kira-course-1',config:{...saved.config},continuations:[...history,{rate,rounds,method}],weights:next.weights,trainingIds:[...saved.trainingIds,...next.trace.map(x=>x.id)],metrics:{old:old.correct,new:recent.correct,total:8}};
}
return {trainValues,testValues,old,recent,tests,continueCheckpoint,makeRows,freshWeights,features,predict,loss,learn,train,evaluate,repeat,schedule,compare,checkpoint,restore};
});
if(typeof module==='object'&&module.exports&&require.main===module){
  const fs=require('node:fs'),M=module.exports;
  const method=process.argv[2]||'mixed',rate=Number(process.argv[3]??.12),rounds=Number(process.argv[4]??8),file=process.argv[5];
  const run=M.compare(rate,rounds,method),saved=M.checkpoint(run);
  console.log(JSON.stringify({weights:saved.weights,old:run.oldAfter.correct+'/4',new:run.newAfter.correct+'/4',heldOut:run.all.correct+'/8'},null,2));
  if(file){fs.writeFileSync(file,JSON.stringify(saved,null,2)+'\n',{flag:'wx'});console.log('Saved '+file);}
}
