/* Student CLI. Uses only the published toy count engine. No network or native model. */
'use strict';
const fs=require('node:fs'),E=require('./engine');
const [schedule,path]=process.argv.slice(2);
if(!schedule||!path||!Object.hasOwn(E.schedules,schedule)){console.error('Usage: node export-audit.js balanced|mapHeavy|mopHeavy output.json');process.exit(2)}
try{const report=E.compare(schedule);fs.writeFileSync(path,JSON.stringify(report,null,2),{flag:'wx'});console.log('Saved '+schedule+' audit: '+report.presentations+' presentations, '+report.heldIds.length+' reserved rows. Verify independently with Python.')}catch(e){console.error(e.code==='EEXIST'?'Output already exists. Choose a new checkpoint filename.':e.message);process.exitCode=1}
