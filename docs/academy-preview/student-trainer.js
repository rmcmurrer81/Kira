// Student-owned starter. Edit the two TODOs, then run: node student-trainer.js mixed
// No framework, pre-trained model, identity data, network, or GPU.
'use strict';
const E=require('./engine.js'),fs=require('fs');
function myPrediction(w,row){
 // TODO 1: sum the three weight × feature products, then apply sigmoid.
 throw Error('Complete TODO 1: prediction');
}
function myUpdate(w,row,rate,freeze=false){
 // TODO 2: calculate error = probability - target and subtract rate × error × feature.
 // Preserve shared weight (index 1) when freeze is true. Return a NEW array.
 throw Error('Complete TODO 2: update');
}
function train(w,rows,rate,freeze){const trace=[];for(const row of rows){const before=w.slice();w=myUpdate(w,row,rate,freeze);trace.push({id:row.id,before,after:w.slice()})}return {w,trace}}
function build({seed=29,rate=.12,passes=8,method='mixed',freeze=false}={}){
 const initial=E.initial(seed);const foundation=train(initial,Array.from({length:12},()=>E.old).flat(),rate,false);
 const next=train(foundation.w,E.schedule(method,passes),method==='no-update'?0:rate,freeze);
 return {schema:1,model:'three-weight-logistic',optimizer:'stateless SGD',config:{seed,rate,passes,method,freeze},initial,before:foundation.w,after:next.w,foundationTrace:foundation.trace,trace:next.trace};
}
if(require.main===module){const method=process.argv[2]||'mixed';if(method==='--help'){console.log('Edit the two TODOs; run node student-trainer.js mixed, then node verify-student.js my-checkpoint.json');process.exit(0)}const path=process.argv[3]||'my-checkpoint.json';fs.writeFileSync(path,JSON.stringify(build({method}),null,2),{flag:'wx'});console.log('Saved '+path+'; verify separately before using it. Existing files are never overwritten.')}
module.exports={myPrediction,myUpdate,build};
