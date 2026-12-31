/* Independent verification: reconstruct training rows and equations without importing the learner. */
(function(root,factory){const V=factory();if(typeof module==='object'&&module.exports)module.exports=V;else root.CourseVerify=V})(globalThis,()=>{
'use strict';
function verify(saved){
  if(!saved||saved.schema!=='kira-course-1')return {valid:false,reason:'Unknown schema'};
  const validConfig=c=>c&&Number.isFinite(c.rate)&&c.rate>=0&&c.rate<=.5&&Number.isInteger(c.rounds)&&c.rounds>=1&&c.rounds<=20&&['mixed','blocked','new-only','no-update'].includes(c.method);
  if(!validConfig(saved.config))return {valid:false,reason:'Invalid configuration'};
  const history=saved.continuations||[];
  if(!Array.isArray(history)||history.length>16||!history.every(validConfig))return {valid:false,reason:'Invalid continuation history'};
  const old=[-3,-1,1,3].map(x=>({x,m:0,y:x>0?1:0})),fresh=[-3,-1,1,3].map(x=>({x,m:1,y:x<0?1:0}));
  const sequence=[];
  for(let i=0;i<12;i++)for(const row of old)sequence.push({row,rate:saved.config.rate});
  for(const config of [saved.config,...history]){
    const {rate,rounds,method}=config;let a=[],b=[];for(let i=0;i<rounds;i++){a=a.concat(old);b=b.concat(fresh)}
    let batch=[];if(method==='mixed'){for(let i=0;i<a.length;i++)batch.push(a[i],b[i]);}else if(method==='new-only')batch.push(...b,...b);else batch.push(...a,...b);
    for(const row of batch)sequence.push({row,rate:method==='no-update'?0:rate});
  }
  const w=[0,0,0],ids=[];
  for(const item of sequence){
    const row=item.row,p=1/(1+Math.exp(-(w[0]+w[1]*row.x+w[2]*row.x*row.m))),err=p-row.y,r=item.rate;
    w[0]-=r*err;w[1]-=r*err*row.x;w[2]-=r*err*row.x*row.m;ids.push(row.m+':'+row.x);
  }
  if(!Array.isArray(saved.weights)||saved.weights.length!==3||saved.weights.some((v,i)=>!Number.isFinite(v)||Math.abs(v-w[i])>1e-9))return{valid:false,reason:'Weights do not match independent training replay'};
  if(!Array.isArray(saved.trainingIds)||saved.trainingIds.length!==ids.length||ids.some((id,i)=>id!==saved.trainingIds[i]))return{valid:false,reason:'Unexpected or modified training sequence'};
  const scores=[0,0];for(const mode of [0,1])for(const x of [-4,-2,2,4]){const p=1/(1+Math.exp(-(w[0]+w[1]*x+w[2]*x*mode))),y=Number(mode===0?x>0:x<0);scores[mode]+=Number(Number(p>=.5)===y)}
  if(saved.metrics?.old!==scores[0]||saved.metrics?.new!==scores[1]||saved.metrics?.total!==8)return{valid:false,reason:'Reported scores do not match independent evaluation'};
  return {valid:true,old:scores[0],new:scores[1],heldOut:scores[0]+scores[1],total:8,updates:sequence.length,weights:w};
}
return {verify};
});
if(typeof module==='object'&&module.exports&&require.main===module){
 const fs=require('node:fs');const r=module.exports.verify(JSON.parse(fs.readFileSync(process.argv[2],'utf8')));console.log(JSON.stringify(r,null,2));if(!r.valid)process.exitCode=1;
}
