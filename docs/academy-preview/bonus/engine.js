/* Tiny frequency-trained conditional decoder. Invented three-token segmentation; not NewBrain tokenizer. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PrefixLab=api})(globalThis,()=>{
'use strict';
const TOKENS=['m','l','ap','op','amp','<STOP>'];
const cueWords={clean:['m','op','<STOP>'],navigate:['m','ap','<STOP>'],light:['l','amp','<STOP>']};
const prompts={clean:['The floor is wet.','Wipe up the puddle.','Dry the tiled room.','Remove the spilled water.'],navigate:['Find the way to the station.','Plan a route to the park.','Choose a path to the library.','Find a road through town.'],light:['Make the desk brighter.','Illuminate the corner.','Read at night.','Brighten the dark hall.']};
function dataset(){const all=Object.entries(prompts).flatMap(([cue,ss])=>ss.map((sentence,i)=>({id:cue+'-'+i,cue,sentence,target:cueWords[cue].slice()})));return {train:all.filter(r=>Number(r.id.at(-1))<2),held:all.filter(r=>Number(r.id.at(-1))>=2)}}
const schedules={balanced:{clean:2,navigate:2,light:2},mapHeavy:{clean:1,navigate:3,light:2},mopHeavy:{clean:3,navigate:1,light:2}};
function key(mode,cue,step,prev){const detail=mode==='cue'||(mode==='prefix'&&step===0)?cue:'*';return [detail,step,prev].join('|')}
function fit(schedule='balanced',mode='cue'){
 if(!schedules[schedule]||!['cue','prefix','global'].includes(mode))throw Error('Unknown schedule/mode');
 const records=new Map(),d=dataset();let presentations=0,updates=0;
 for(const r of d.train)for(let n=0;n<schedules[schedule][r.cue];n++){presentations++;let prev='<START>';r.target.forEach((token,step)=>{let k=key(mode,r.cue,step,prev),v=records.get(k)||Object.fromEntries(TOKENS.map(t=>[t,0]));v[token]++;records.set(k,v);updates++;prev=token})}
 return {mode,schedule,presentations,updates,records};
}
function infer(m,input){
 let prev='<START>',out=[],trace=[];
 for(let step=0;step<3;step++){
  const counts=m.records.get(key(m.mode,input.cue,step,prev));
  if(!counts){trace.push({step,prev,selected:null,counts:null});break}
  const total=Object.values(counts).reduce((a,b)=>a+b,0);
  const ranking=TOKENS.map(token=>({token,count:counts[token],prob:counts[token]/total})).sort((a,b)=>b.count-a.count||TOKENS.indexOf(a.token)-TOKENS.indexOf(b.token));
  const selected=ranking[0].token;trace.push({step,prev,selected,counts:ranking,denominator:total,tie:ranking[0].count===ranking[1].count});out.push(selected);if(selected==='<STOP>')break;prev=selected;
 }
 return {tokens:out,trace};
}
const equal=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function word(tokens){return tokens.filter(x=>x!=='<STOP>').join('')||'(no answer)'}
function compare(schedule='balanced'){
 const d=dataset(),models=Object.fromEntries(['prefix','cue','global'].map(m=>[m,fit(schedule,m)]));const lookup=new Map(d.train.map(r=>[r.sentence,r.target.slice()]));
 const evaluate=rows=>Object.fromEntries(['copy','prefix','cue','global'].map(mode=>{
  const results=rows.map(r=>{const actual=mode==='copy'?{tokens:lookup.get(r.sentence)?.slice()||[],trace:[]}:infer(models[mode],{cue:r.cue,sentence:r.sentence});return {id:r.id,cue:r.cue,sentence:r.sentence,target:r.target.slice(),output:actual.tokens,trace:actual.trace,opening:actual.tokens[0]===r.target[0],exact:equal(actual.tokens,r.target),stopped:actual.tokens.at(-1)==='<STOP>'}});
  return [mode,{total:rows.length,opening:results.filter(x=>x.opening).length,exact:results.filter(x=>x.exact).length,stopped:results.filter(x=>x.stopped).length,rows:results}];
 }));
 return {schedule,trainIds:d.train.map(r=>r.id),heldIds:d.held.map(r=>r.id),presentations:models.cue.presentations,tokenUpdates:models.cue.updates,practice:evaluate(d.train),held:evaluate(d.held)};
}
return {TOKENS, cueWords,prompts,schedules,dataset,fit,infer,compare,word};
});
