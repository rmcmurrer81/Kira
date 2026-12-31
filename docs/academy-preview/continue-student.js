// Continue a verified student checkpoint, without overwriting the earlier artifact.
// Uses the student's own edited update function.
'use strict';
const fs=require('fs'),E=require('./engine'),verify=require('./verify-student');
function extend(parent,update,method='mixed',passes=2){
 verify(parent);const cfg={...parent.config,method,passes};
 const rows=E.schedule(method,passes),rate=method==='no-update'?0:cfg.rate;let w=parent.after.slice();const trace=[];
 for(const row of rows){const before=w.slice();w=update(w,row,rate,cfg.freeze);trace.push({id:row.id,before,after:w.slice()})}
 const candidate={schema:2,model:parent.model,optimizer:parent.optimizer,config:cfg,parent,before:parent.after.slice(),after:w,trace};verify(candidate);return candidate;
}
if(require.main===module){const [input,output,method='mixed']=process.argv.slice(2);if(!input||!output)throw Error('Usage: node continue-student.js old.json new.json mixed');const candidate=extend(JSON.parse(fs.readFileSync(input,'utf8')),require('./student-trainer').myUpdate,method);fs.writeFileSync(output,JSON.stringify(candidate,null,2),{flag:'wx'});console.log('Verified continuation saved; original checkpoint unchanged.')}
module.exports=extend;
