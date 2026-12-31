/* Continue an earlier independently verified checkpoint; keep both files. */
'use strict';
const fs=require('node:fs'),M=require('./model.js'),V=require('./verify.js');
const [input,output,method='mixed',rate='.12',rounds='8']=process.argv.slice(2);
if(!input||!output){console.error('Usage: node continue.js earlier.json later.json mixed 0.12 8');process.exit(2)}
const prior=JSON.parse(fs.readFileSync(input,'utf8')),checked=V.verify(prior);
if(!checked.valid)throw Error('Earlier checkpoint failed verification: '+checked.reason);
const next=M.continueCheckpoint(prior,Number(rate),Number(rounds),method),result=V.verify(next);
if(!result.valid)throw Error('New checkpoint failed verification: '+result.reason);
fs.writeFileSync(output,JSON.stringify(next,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({earlier:{old:checked.old,new:checked.new,updates:checked.updates},later:{old:result.old,new:result.new,updates:result.updates},verified:true},null,2));
