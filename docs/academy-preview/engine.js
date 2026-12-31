(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.LearningStudio=api})(globalThis,()=>{
'use strict';
const names=['bias','shared feature','context feature'];
const trainX=[-3,-1,1,3], testX=[-4,-2,2,4];
function rows(xs,task){return xs.map(x=>({id:task+':'+x,x,task,y:Number(task===0?x>0:x<0)}))}
const old=rows(trainX,0),fresh=rows(trainX,1),held=rows(testX,0).concat(rows(testX,1));
const copy=w=>w.slice(), features=r=>[1,r.x,r.x*r.task];
function predict(w,r){const z=features(r).reduce((a,x,i)=>a+x*w[i],0);return 1/(1+Math.exp(-z))}
function loss(w,r){const p=Math.max(1e-12,Math.min(1-1e-12,predict(w,r)));return -(r.y*Math.log(p)+(1-r.y)*Math.log(1-p))}
function step(w,batch,rate=0.12,mask=[true,true,true]){
 if(!Array.isArray(batch)||!batch.length||!Number.isFinite(rate)||rate<0||rate>1)throw Error('Invalid update');
 const grad=[0,0,0];
 for(const r of batch){const e=predict(w,r)-r.y;features(r).forEach((x,i)=>grad[i]+=e*x/batch.length)}
 return {before:copy(w),gradient:grad,after:w.map((v,i)=>mask[i]?v-rate*grad[i]:v),lossBefore:batch.reduce((s,r)=>s+loss(w,r),0)/batch.length};
}
function score(w,data){return {correct:data.filter(r=>Number(predict(w,r)>=.5)===r.y).length,total:data.length,loss:data.reduce((s,r)=>s+loss(w,r),0)/data.length,rows:data.map(r=>({...r,p:predict(w,r),pred:Number(predict(w,r)>=.5)}))}}
function initial(seed=29){let n=seed>>>0;return names.map(()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return (n/4294967296-.5)*.2})}
function train(w,sequence,rate,mask){const trace=[];for(const row of sequence){const s=step(w,[row],rate,mask);w=s.after;trace.push({id:row.id,...s})}return {w,trace}}
const repeat=(a,n)=>Array.from({length:n},()=>a).flat();
function baseline(seed=29,rate=.12){return train(initial(seed),repeat(old,12),rate).w}
function schedule(method,passes=8){const a=repeat(old,passes),b=repeat(fresh,passes);if(method==='blocked')return a.concat(b);if(method==='mixed')return a.flatMap((r,i)=>[r,b[i]]);if(method==='new-only')return b.concat(b);if(method==='no-update')return a.concat(b);throw Error('Unknown method')}
function run({seed=29,rate=.12,passes=8,method='mixed',freeze=false}={}){
 if(!Number.isInteger(passes)||passes<1||passes>30)throw Error('Invalid passes');
 const start=initial(seed),foundation=train(start,repeat(old,12),rate),w0=foundation.w,seq=schedule(method,passes);
 const {w,trace}=train(w0,seq,method==='no-update'?0:rate,[true,!freeze,true]);
 const previous=held.filter(r=>r.task===0),novel=held.filter(r=>r.task===1);
 const oldBefore=score(w0,previous),oldAfter=score(w,previous);
 const retained=oldBefore.rows.filter(r=>r.pred===r.y&&oldAfter.rows.find(q=>q.id===r.id).pred===r.y).length;
 return {config:{seed,rate,passes,method,freeze},initial:start,foundationTrace:foundation.trace,before:w0,after:w,trace,updates:seq.length,oldBefore,oldAfter,newBefore:score(w0,novel),newAfter:score(w,novel),retained,priorCorrect:oldBefore.correct,train:score(w,old.concat(fresh)),restart:score(JSON.parse(JSON.stringify(w)),held)};
}
return {names,old,fresh,held,features,initial,predict,loss,step,score,baseline,schedule,run};
});
