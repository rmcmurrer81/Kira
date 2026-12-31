// Independently recompute every recorded update from the reserved reference fixture.
// Local self-study verifier, not tamper-proof and not a certification.
'use strict';
const fs=require('fs'),E=require('./engine.js'),assert=require('assert/strict');
const eq=(a,b)=>{assert.equal(a.length,b.length);a.forEach((v,i)=>assert.ok(Number.isFinite(v)&&Math.abs(v-b[i])<1e-10))};
function verify(c,depth=0){
 assert.ok(depth<20);assert.ok(c.schema===1||c.schema===2);assert.equal(c.model,'three-weight-logistic');assert.equal(c.optimizer,'stateless SGD');
 const cfg=c.config;assert.ok(Number.isInteger(cfg.seed)&&Number.isInteger(cfg.passes)&&cfg.passes>=1&&cfg.passes<=30);assert.ok(Number.isFinite(cfg.rate)&&cfg.rate>=0&&cfg.rate<=1);assert.equal(typeof cfg.freeze,'boolean');
 if(c.schema===1)eq(c.initial,E.initial(cfg.seed));
 function replay(start,rows,trace,rate,mask){assert.equal(trace.length,rows.length);let w=start.slice();for(let i=0;i<rows.length;i++){assert.equal(trace[i].id,rows[i].id);eq(trace[i].before,w);w=E.step(w,[rows[i]],rate,mask).after;eq(trace[i].after,w)}return w}
 let priorSteps=0,before;if(c.schema===2){const prior=verify(c.parent,depth+1);priorSteps=prior.replayedSteps;assert.equal(cfg.seed,c.parent.config.seed);assert.equal(cfg.freeze,c.parent.config.freeze);assert.equal(cfg.rate,c.parent.config.rate);before=c.parent.after.slice()}else{before=replay(c.initial,Array.from({length:12},()=>E.old).flat(),c.foundationTrace,cfg.rate,[true,true,true]);priorSteps=c.foundationTrace.length}eq(c.before,before);
 const after=replay(before,E.schedule(cfg.method,cfg.passes),c.trace,cfg.method==='no-update'?0:cfg.rate,[true,!cfg.freeze,true]);eq(c.after,after);
 const old=E.held.filter(r=>r.task===0),fresh=E.held.filter(r=>r.task===1),a=E.score(before,old),b=E.score(after,old),d=E.score(after,fresh);
 return {valid:true,oldBefore:a,oldAfter:b,newAfter:d,retained:a.rows.filter(r=>r.pred===r.y&&b.rows.find(q=>q.id===r.id).pred===r.y).length,priorCorrect:a.correct,reloaded:E.score(JSON.parse(JSON.stringify(c.after)),E.held),replayedSteps:priorSteps+c.trace.length};
}
if(require.main===module){try{console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(process.argv[2]||'my-checkpoint.json','utf8'))),null,2))}catch(e){console.error('Verification failed: '+e.message);process.exitCode=1}}
module.exports=verify;
