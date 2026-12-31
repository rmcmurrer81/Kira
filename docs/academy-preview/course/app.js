(function(){'use strict';
const M=window.CourseModel,V=window.CourseVerify,C=window.CourseContent,$=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const button=(label,fn,parent,cls)=>{const b=el('button',label,cls);b.type='button';b.onclick=fn;parent.append(b);return b};
const para=(text,parent,cls)=>parent.append(el('p',text,cls));
const steps=['Explain','Worked example','Build with code','Practice'];
const defaults=[{x:2,mode:0},{x:3,mode:0,rate:.12},{epochs:12,rate:.12},{rounds:8,rate:.12,method:'mixed'},{rounds:8,rate:.12,method:'mixed'}];
let settings=defaults.map(x=>({...x})),ci=0,si=0,screen='welcome',visits=new Set(),executed=new Set(),reflections=new Map(),lastCheckpoint=null,lastRun=null,flowTimer=null,activeOutput=null,voiceOn=true,voicePaused=false,spokenText='',activeCopy='',voice=null;
try{voice=window.KiraArcadeVoice?.create({onStatus(message){if(screen==='classroom')$('voice-status').textContent=message}})}catch{}
function stopVoice(){try{voice?.stop?.()}catch{}}
function playVoice(manual=false){if(manual){voicePaused=false;setVoice()}if(!voiceOn||voicePaused||!spokenText)return;if(!voice?.supported){$('voice-status').textContent='Voice unavailable in this browser; read the transcript.';return}try{stopVoice();if(voice.enable()&&voice.speak(spokenText))$('voice-status').textContent='Teaching narration playing. Stop or mute any time.';else $('voice-status').textContent='Voice not available; read the transcript.'}catch{$('voice-status').textContent='Voice not available; read the transcript.'}}
function setVoice(){ $('voice-toggle').textContent=voiceOn?(voicePaused?'Voice stopped':'Voice on'):'Voice muted';$('voice-toggle').setAttribute('aria-pressed',String(voiceOn));$('voice-play').disabled=!voiceOn||!spokenText||!voice?.supported;$('voice-stop').disabled=!voice?.supported; }
function clearAnimation(){if(flowTimer!==null){clearTimeout(flowTimer);flowTimer=null}}
function showScreen(mode,gesture){clearAnimation();stopVoice();screen=mode;for(const [name,id] of [['welcome','welcome'],['classroom','course-room'],['project','project']]){$(id).hidden=name!==mode;$('menu-'+(name==='classroom'?'course':name)).setAttribute('aria-pressed',String(name===mode))}if(mode==='classroom')render(gesture);else{spokenText=mode==='welcome'?'Welcome to the free Kira Labs Coding Academy starter course. The full Academy is coming soon. Begin class one to learn how real code builds a small model from fresh weights.':'You have explored the starter course. Keep your own model code and any verified checkpoint. The full Academy is coming soon with planned Ada tutoring and guided projects.';if(mode==='project')projectRecap();setVoice();if(gesture&&voiceOn&&!voicePaused)playVoice()}if(window.matchMedia?.('(max-width:860px),(max-height:550px)')?.matches)window.scrollTo?.({top:0,behavior:'auto'})}
function fmt(v,d=4){return Number.isFinite(v)?v.toFixed(d):'—'}
function parseLine(source,name,min,max,integer=false){
  const m=source.match(new RegExp('^\\s*const\\s+'+name+'\\s*=\\s*([+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+))\\s*;?\\s*$'));
  if(!m)throw Error('Use one declaration: const '+name+' = a number;');
  const n=Number(m[1]);if(!Number.isFinite(n)||n<min||n>max||(integer&&!Number.isInteger(n)))throw Error(name+' must be '+(integer?'a whole number':'a number')+' from '+min+' to '+max+'.');return n;
}
const instruction=[
['x',-10,10,false,'Signal input x'],
['rate',0,.5,false,'Learning rate'],
['epochs',1,20,true,'Training epochs'],
['rounds',1,20,true,'Review rounds'],
['rounds',1,20,true,'Model review rounds']
];
function selectInput(parent,label,options,value,onChange){
 const l=el('label',label),s=el('select');for(const [name,val] of options){const o=el('option',name);o.value=String(val);s.append(o)}s.value=String(value);s.onchange=()=>onChange(s.value);l.append(s);parent.append(l);return s
}
function numberInput(parent,label,value,min,max,step,onChange){
 const l=el('label',label),input=el('input');input.type='number';input.min=String(min);input.max=String(max);input.step=String(step);input.value=String(value);input.oninput=()=>onChange(input.value);l.append(input);parent.append(l);return input
}
function copyButton(parent,source){const b=button('Copy code',async()=>{try{await navigator.clipboard.writeText(source());b.textContent='Copied'}catch{b.textContent='Select and copy the code text'}},parent);return b}
function sourceFns(index){switch(index){case 0:return [M.makeRows,M.freshWeights,M.features,M.predict,M.learn];case 1:return [M.loss,M.learn];case 2:return [M.train,M.evaluate];case 3:return [M.schedule,M.compare];default:return [M.checkpoint,M.restore,V.verify]}}
function declaration(index,s){let key=instruction[index][0];return 'const '+key+' = '+s[key]+';'}
function snippet(index,s,line){
 const prefix='const M = require("./model.js");\n';
 if(index===0)return prefix+line+'\nconst mode = '+s.mode+';\nconst row = M.makeRows([x], mode)[0];\nconst weights = M.freshWeights();\nconsole.log(row, M.predict(weights, row));\n// Preview one labeled lesson (Class 2 explains how):\nconst taught = M.learn(weights, row, 0.2);\nconsole.log(taught.after, M.predict(taught.after, row));';
 if(index===1)return prefix+line+'\nconst row = M.makeRows(['+s.x+'], '+s.mode+')[0];\nconst weights = M.freshWeights();\nconsole.log(M.learn(weights, row, rate));';
 if(index===2)return prefix+line+'\nconst rate = '+s.rate+';\nconst rows = M.repeat([...M.old, ...M.recent], epochs);\nconst trained = M.train(M.freshWeights(), rows, rate);\nconsole.log(M.evaluate(trained.weights, M.tests));';
 if(index===3)return prefix+line+'\nconst rate = '+s.rate+';\nfor (const method of ["blocked", "mixed", "new-only", "no-update"]) {\n  const r = M.compare(rate, rounds, method);\n  console.log(method, r.oldAfter.correct, r.newAfter.correct, r.oldAfter.loss);\n}';
 return prefix+'const V = require("./verify.js");\n'+line+'\nconst run = M.compare('+s.rate+', rounds, "'+s.method+'");\nconst saved = M.checkpoint(run);\nconst reloaded = JSON.parse(JSON.stringify(saved));\nconsole.log(V.verify(reloaded));';
}
function stats(parent,items){const box=el('div',undefined,'score-row');for(const [label,value] of items){const n=el('div',undefined,'stat');n.append(el('span',label),el('strong',String(value)));box.append(n)}parent.append(box)}
function weights(parent,values){for(let i=0;i<values.length;i++){const name=['bias','signal x','room context'][i],v=values[i],r=el('div',undefined,'weight-row'),t=el('div',undefined,'weight-track'),f=el('i');const pc=Math.min(48,Math.abs(v)*22);f.style.width=pc+'%';f.style.left=(v<0?50-pc:50)+'%';if(v<0)f.className='neg';t.append(f);r.append(el('span',name),t,el('strong',fmt(v)));parent.append(r)}}
function table(parent,headers,rows){let wrap=el('div',undefined,'table-wrap'),t=el('table'),h=el('thead'),tr=el('tr');headers.forEach(x=>{let v=el('th',x);v.scope='col';tr.append(v)});h.append(tr);t.append(h);let body=el('tbody');for(const row of rows){let r=el('tr');row.forEach(x=>r.append(el('td',String(x))));body.append(r)}t.append(body);wrap.append(t);parent.append(wrap)}
function resultBox(parent){const b=el('section',undefined,'result-box');b.setAttribute('aria-live','polite');parent.append(b);return b}
function runResult(index,s,box,save=false){
 box.replaceChildren();box.append(el('h3','Actual output from the local model'));
 if(index===0){const row=M.makeRows([s.x],s.mode)[0],w=M.freshWeights(),p=M.predict(w,row);stats(box,[['Input x',row.x],['Room',row.mode],['Label y',row.y],['Prediction',fmt(p,3)]]);para('Features = ['+M.features(row).join(', ')+'] · weights = [0, 0, 0]. Weights unchanged.',box,'row-list');weights(box,w);const taught=M.learn(w,row,.2),preview=el('section',undefined,'update-preview');preview.append(el('h3','Preview: one teaching step (rate 0.20)'));stats(preview,[['Probability before',fmt(p,6)],['Probability after',fmt(M.predict(taught.after,row),6)],['New weights',taught.after.map(v=>fmt(v,2)).join(', ')]]);para('Prediction alone leaves zero weights untouched. The separate M.learn call changes them using the label. Class 2 teaches the equation.',preview,'row-list');box.append(preview);return}
 if(index===1){const row=M.makeRows([s.x],s.mode)[0],r=M.learn(M.freshWeights(),row,s.rate);stats(box,[['Prediction before',fmt(r.p,3)],['Error',fmt(r.error,3)],['Loss before',fmt(r.beforeLoss)],['Loss after',fmt(r.afterLoss)]]);para('Gradient ['+r.gradient.map(x=>fmt(x,3)).join(', ')+'] · target '+r.y+' · rate '+s.rate,box,'row-list');weights(box,r.after);return}
 if(index===2){const rows=M.repeat([...M.old,...M.recent],s.epochs),r=M.train(M.freshWeights(),rows,s.rate),train=M.evaluate(r.weights,[...M.old,...M.recent]),test=M.evaluate(r.weights,M.tests);stats(box,[['Updates',rows.length],['Practice',train.correct+'/'+train.total],['Held out',test.correct+'/'+test.total],['Test loss',fmt(test.loss)]]);table(box,['Room','Reserved x','Target','P(on)','Decision'],test.rows.map(row=>[row.mode,row.x,row.y,fmt(row.p,3),row.pred]));para('Training x: −3, −1, 1, 3. Reserved x: −4, −2, 2, 4. Overlap: '+new Set(rows.map(r=>r.id).filter(id=>M.tests.some(t=>t.id===id))).size,box,'row-list');return}
 if(index===3){const methods=['blocked','mixed','new-only','no-update'],runs=methods.map(m=>M.compare(s.rate,s.rounds,m));table(box,['Schedule','Earlier','New','Earlier loss','New loss'],runs.map((r,i)=>[methods[i],r.oldAfter.correct+'/4',r.newAfter.correct+'/4',fmt(r.oldAfter.loss),fmt(r.newAfter.loss)]));const old=runs[0].oldBefore;para('Same earlier starting score '+old.correct+'/4. '+runs[0].trace.length+' update opportunities in every arm. Blocked and mixed use '+(runs[0].trace.length/2)+' old + '+(runs[0].trace.length/2)+' new examples.',box,'row-list');for(const [i,r] of runs.entries()){const w=el('div');w.append(el('span',methods[i]+' — previous correct '+r.oldAfter.correct+'/4, recent correct '+r.newAfter.correct+'/4'));const bar=el('div',undefined,'progress-bar'),f=el('i');f.style.width=String(r.all.correct/r.all.total*100)+'%';bar.append(f);w.append(bar);box.append(w)}return}
 const r=M.compare(s.rate,s.rounds,s.method),cp=M.checkpoint(r),cold=JSON.parse(JSON.stringify(cp)),reload=M.evaluate(M.restore(cold),M.tests),verified=V.verify(cold);
 stats(box,[['Earlier',r.oldAfter.correct+'/4'],['New',r.newAfter.correct+'/4'],['Reloaded',reload.correct+'/8'],['Updates',verified.updates||0]]);weights(box,r.weights);para(verified.valid?'✓ Independent replay verified this exact checkpoint.':'Verification failed: '+verified.reason,box,verified.valid?'passed':'failed');
 const controls=el('div',undefined,'run-controls');box.append(controls);
 if(save&&verified.valid){lastRun=r;lastCheckpoint=cp;button('Download checkpoint JSON',()=>saveCheckpoint(cp),controls,'primary')}
 button('Test a changed weight',()=>{const modified=JSON.parse(JSON.stringify(cp));modified.weights[0]+=.2;const v=V.verify(modified);para(v.valid?'Unexpected acceptance: inspect the verifier.':'✓ Modified weight was rejected: '+v.reason,box,v.valid?'failed':'passed')},controls);
}
function controls(parent,index,mode){
 const s=settings[index],box=el('section',undefined,'run-box');box.append(el('h3',mode==='practice'?'Try another bounded experiment':'Edit one runnable JavaScript line'));
 para('Only the numeric declaration below is interpreted; the browser executes the displayed model functions. This is a safe parameter editor, not an arbitrary code runner.',box,'small');
 const form=el('div',undefined,'run-controls'),l=el('label',instruction[index][4]),input=el('input');input.type='text';input.id='editable-line';input.setAttribute('aria-label','Editable JavaScript constant declaration');input.value=declaration(index,s);input.style.maxWidth='220px';input.style.width='100%';input.style.fontFamily='monospace';l.style.maxWidth='230px';l.append(input);form.append(l);
 function setNum(k,v,min,max){const n=Number(v);if(!Number.isFinite(n)||n<min||n>max)return;s[k]=n;update()}
 if(index===0||index===1){if(index===1)numberInput(form,'Signal x',s.x,-10,10,1,v=>setNum('x',v,-10,10));selectInput(form,'Room',[['Room 0','0'],['Room 1','1']],s.mode,v=>{s.mode=Number(v);update()})}
 if(index>=2)numberInput(form,'Rate',s.rate,0,.5,.01,v=>setNum('rate',v,0,.5));
 if(index===4)selectInput(form,'Schedule',[['Mixed','mixed'],['Blocked','blocked'],['New only','new-only'],['No update','no-update']],s.method,v=>{s.method=v;update()});
 box.append(form);const error=el('p','', 'failed');error.id='run-error';error.setAttribute('role','status');box.append(error);parent.append(box);
 const code=el('section',undefined,'code-card'),toolbar=el('div',undefined,'code-toolbar');toolbar.append(el('h3','Runnable code for this screen'));const sample=el('pre'),codeNode=el('code');sample.append(codeNode);copyButton(toolbar,()=>codeNode.textContent);code.append(toolbar,sample);if(mode==='build'){const det=el('details'),summary=el('summary','Read the actual model functions used here'),src=el('pre',undefined,'source-code');src.append(el('code',sourceFns(index).map(f=>f.toString()).join('\n\n')));det.append(summary,src);code.append(det);para('The sample imports model.js (and verify.js for Class 5). Download the full standalone source on Your project. To edit the algorithm itself, open the source in a local text editor.',code,'small')}parent.append(code);
 const result=resultBox(parent);activeOutput=result;para('Run the code to see the numbers calculated from your choices.',result,'small');
 function update(){codeNode.textContent=snippet(index,s,input.value)}
 input.oninput=update;update();
 button('Run code',()=>{try{const [name,min,max,integer]=instruction[index];s[name]=parseLine(input.value,name,min,max,integer);error.textContent='';update();runResult(index,s,result,true);executed.add(ci+':'+si);updateVisit()}catch(e){error.textContent=e.message;result.replaceChildren(el('p','Correct the highlighted declaration and try again. No model change was made.'))}},form,'primary')
}
function showExplain(parent,index,c){
 const f=el('figure',undefined,'art-card'),im=el('img');im.src='../assets/'+c.art;im.alt=c.alt;im.width=1200;im.height=675;f.append(im,el('figcaption','Original concept illustration · not measured output or a real operating system.'));parent.append(f);
 const concepts=[['Data row','Input x, room and label'],['Three weights','Start empty: zero values'],['Output','Probability, not a remembered answer']];
 const choices=[concepts,[['Guess','p from current weights'],['Feedback','Target gives training error'],['Update','Subtract rate × gradient']],[['Train','Repeat labeled practice rows'],['Stop','Freeze weights for evaluation'],['Test','Reserved x values']],[['Foundation','Same earlier weights'],['Review','Same budget, different order'],['Retest','Old and new together']],[['Build','Fresh model and code'],['Save','Exact weights + settings'],['Verify','Independent replay and reload']]][index];const stripe=el('div',undefined,'concept-strip');for(const [a,b] of choices){const n=el('div');n.append(el('strong',a),el('span',b));stripe.append(n)}parent.append(stripe);
}
function showWorked(parent,index,c){
 const box=el('section',undefined,'flow-box'),track=el('div',undefined,'flow-track'),detail=el('p','');detail.id='flow-detail';const controls=el('div',undefined,'flow-controls'),result=resultBox(parent);let stage=0,buttons=[];
 const names=[['Data','Features','Weighted sum','Prediction'],['Prediction','Target/error','Gradient','Update'],['Split','Training loop','Freeze weights','Evaluation'],['Foundation','Matched order','Controls','Compare'],['Train','Checkpoint','Reload','Verify']][index];
 function select(i){stage=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));detail.textContent=c.worked.steps[i];result.replaceChildren();if(i===3)runResult(index,defaults[index],result,false);else para('Continue the worked example to see the actual numerical result.',result,'small')}
 for(let i=0;i<4;i++){const b=el('button',undefined,'flow-node');b.type='button';b.append(el('span','STEP '+(i+1)),el('strong',names[i]));b.onclick=()=>{clearAnimation();select(i)};track.append(b);buttons.push(b)}
 box.append(track,detail,controls);button('Play worked example ▶',()=>{clearAnimation();select(0);function advance(){if(screen!=='classroom'||si!==1||ci!==index)return;if(stage<3){select(stage+1);flowTimer=setTimeout(advance,1100)}else flowTimer=null}flowTimer=setTimeout(advance,1100)},controls,'primary');button('Next example step',()=>{clearAnimation();select(Math.min(stage+1,3))},controls);parent.insertBefore(box,result);select(0)
}
function showReflection(parent,c,index){
 const box=el('section',undefined,'reflection-box');box.append(el('h3','Optional reflection'),el('p',c.practice.question));const feedback=el('p','');feedback.id='reflection-feedback';feedback.setAttribute('aria-live','polite');let buttons=[];for(const [i,label] of c.practice.choices.entries()){const b=button(label,()=>{reflections.set(index,i);buttons.forEach((x,j)=>x.setAttribute('data-answer',j===i?(i===c.practice.answer?'correct':'wrong'):'unselected'));feedback.textContent=(i===c.practice.answer?'✓ That matches the lesson. ':'Not quite; compare the explanation. ')+c.practice.why;updateVisit()},box);buttons.push(b)}box.append(feedback);parent.append(box);if(reflections.has(index))buttons[reflections.get(index)].click()
}
function updateVisit(){ $('visit-count').textContent=visits.size+' of 20 screens visited · '+executed.size+' experiments run';}
function render(gesture=false){
 clearAnimation();stopVoice();const c=C[ci],kind=['explain','worked','build','practice'][si],data=c[kind];visits.add(ci+':'+si);updateVisit();$('class-label').textContent='CLASS '+(ci+1)+' / 5 · '+c.title;$('screen-title').textContent=data.title;$('screen-intro').textContent=data.body;$('step-indicator').textContent='Class '+(ci+1)+' · Screen '+(si+1)+' of 4';$('back-step').disabled=ci===0&&si===0;$('next-step').textContent=si<3?'Next: '+steps[si+1].toLowerCase()+' →':ci<4?'Next class →':'Your project →';
 const cl=$('class-list'),st=$('step-list');cl.replaceChildren();st.replaceChildren();for(let i=0;i<C.length;i++){let b=button((i+1)+'. '+C[i].short,()=>{ci=i;si=0;render(true)},cl);b.setAttribute('aria-current',String(i===ci))}for(let i=0;i<steps.length;i++){let b=button((i+1)+'. '+steps[i],()=>{si=i;render(true)},st);b.setAttribute('aria-current',String(i===si))}
 const main=$('lesson-main'),g=$('guide-content');main.replaceChildren();g.replaceChildren();g.append(el('h3',si===0?'What you will understand':si===1?'Follow the demonstration':si===2?'Read the code line by line':'Practice, then reflect'));
 if(si===0){showExplain(main,ci,c);para(c.goal,g);const ul=el('ul');data.points.forEach(v=>ul.append(el('li',v)));g.append(ul);para('When you are ready, choose Worked example. No quiz before teaching.',g,'small')}
 if(si===1){showWorked(main,ci,c);const ul=el('ol');data.steps.forEach(v=>ul.append(el('li',v)));g.append(ul);para('Use Play worked example or click an individual step. Then move to code.',g,'small')}
 if(si===2){controls(main,ci,'build');for(const [code,exp] of data.lines){const title=el('code',code);g.append(title);para(exp,g)}para('Edit the one highlighted declaration. Run code, read the actual output, and try another value. The complete source is downloadable.',g,'small')}
 if(si===3){controls(main,ci,'practice');showReflection(g,c,ci);para('Try a new setting before moving forward. This is ungraded; a correct click does not prove mastery.',g,'small')}
 spokenText=data.spoken;$('voice-transcript').textContent=spokenText;$('voice-status').textContent=voiceOn?(voicePaused?'Narration stopped. Replay or unmute to resume.':voice?.supported?'Guide ready. Replay or mute as needed.':'Narration unavailable; read the transcript.'):'Voice muted. Read the transcript or turn voice on.';setVoice();if(gesture&&voiceOn&&!voicePaused)playVoice()
}
function saveCheckpoint(cp){const a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(cp,null,2)+'\n'],{type:'application/json'}));a.download='my-kira-course-model-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
function projectRecap(){ $('project-recap').textContent='You visited '+visits.size+' of 20 teaching screens and ran experiments on '+executed.size+' screens. This is not a grade or certification.';$('project-save').disabled=!lastCheckpoint;$('project-save-status').textContent=lastCheckpoint?'Last model has a verified checkpoint ready to download.':'Build a model in Class 5 before saving a checkpoint.';}
$('voice-toggle').onclick=()=>{voiceOn=!voiceOn;if(!voiceOn){stopVoice();$('voice-status').textContent='Voice muted.'}else {voicePaused=false;playVoice(true)}setVoice()};$('voice-play').onclick=()=>playVoice(true);$('voice-stop').onclick=()=>{voicePaused=true;stopVoice();setVoice();$('voice-status').textContent='Narration stopped. Replay or unmute to resume.'};
for(const id of ['enter-course','menu-course','return-course','skip-to-class'])$(id).onclick=e=>{e.preventDefault();showScreen('classroom',true)};
for(const id of ['menu-welcome','leave-class'])$(id).onclick=()=>showScreen('welcome',true);$('menu-project').onclick=()=>showScreen('project',true);
$('next-step').onclick=()=>{if(si<3){si++;render(true)}else if(ci<4){ci++;si=0;render(true)}else showScreen('project',true)};$('back-step').onclick=()=>{if(si>0){si--;render(true)}else if(ci>0){ci--;si=3;render(true)}};$('project-save').onclick=()=>{if(lastCheckpoint)saveCheckpoint(lastCheckpoint)};
window.CourseTeaching={parseLine};showScreen(location.hash==='#preview-complete'||location.hash==='#downloads'?'project':location.hash==='#course-room'?'classroom':'welcome',false);
})();
