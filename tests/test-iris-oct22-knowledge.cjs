'use strict';
/* Regression for Iris' public Oct 22 note extension. Run: node tests/test-iris-oct22-knowledge.cjs */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const docs=path.join(__dirname,'../docs');
const filename='knowledge/iris-projects-2026-11-29-4.json';
const priorNov111=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-11-1.json'),'utf8'));
const raw=fs.readFileSync(path.join(docs,filename),'utf8');
const activeFilename='knowledge/iris-projects-2026-11-30-1.json';
const activeRaw=fs.readFileSync(path.join(docs,activeFilename),'utf8');
const latestFilename='knowledge/iris-projects-2026-12-01-1.json';
const latestRaw=fs.readFileSync(path.join(docs,latestFilename),'utf8');
const chronologicalFilename='knowledge/iris-projects-2026-12-01-2.json';
const chronologicalRaw=fs.readFileSync(path.join(docs,chronologicalFilename),'utf8');
const groundingFilename='knowledge/iris-projects-2026-12-01-3.json';
const groundingRaw=fs.readFileSync(path.join(docs,groundingFilename),'utf8');
const transferFilename='knowledge/iris-projects-2026-12-01-4.json';
const transferRaw=fs.readFileSync(path.join(docs,transferFilename),'utf8');
const dec2Filename='knowledge/iris-projects-2026-12-02-1.json';
const dec2Raw=fs.readFileSync(path.join(docs,dec2Filename),'utf8');
const dec2bFilename='knowledge/iris-projects-2026-12-02-2.json';
const dec2bRaw=fs.readFileSync(path.join(docs,dec2bFilename),'utf8');
const dec3Filename='knowledge/iris-projects-2026-12-03-1.json';
const dec3Raw=fs.readFileSync(path.join(docs,dec3Filename),'utf8');
const dec4Filename='knowledge/iris-projects-2026-12-04-1.json';
const dec4Raw=fs.readFileSync(path.join(docs,dec4Filename),'utf8');
const dec4bFilename='knowledge/iris-projects-2026-12-04-2.json';
const dec4bRaw=fs.readFileSync(path.join(docs,dec4bFilename),'utf8');
const dec4cFilename='knowledge/iris-projects-2026-12-04-3.json';
const dec4cRaw=fs.readFileSync(path.join(docs,dec4cFilename),'utf8');
const dec5Filename='knowledge/iris-projects-2026-12-05-1.json';
const dec5Raw=fs.readFileSync(path.join(docs,dec5Filename),'utf8');
const dec5bFilename='knowledge/iris-projects-2026-12-05-2.json';
const dec5bRaw=fs.readFileSync(path.join(docs,dec5bFilename),'utf8');
const dec5cFilename='knowledge/iris-projects-2026-12-05-3.json';
const dec5cRaw=fs.readFileSync(path.join(docs,dec5cFilename),'utf8');
const dec5dFilename='knowledge/iris-projects-2026-12-05-4.json';
const dec5dRaw=fs.readFileSync(path.join(docs,dec5dFilename),'utf8');
const dec5eFilename='knowledge/iris-projects-2026-12-05-5.json';
const dec5eRaw=fs.readFileSync(path.join(docs,dec5eFilename),'utf8');
const dec5fFilename='knowledge/iris-projects-2026-12-05-6.json';
const dec5fRaw=fs.readFileSync(path.join(docs,dec5fFilename),'utf8');
const dec6Filename='knowledge/iris-projects-2026-12-06-1.json';
const dec6Raw=fs.readFileSync(path.join(docs,dec6Filename),'utf8');
const dec6bFilename='knowledge/iris-projects-2026-12-06-2.json';
const dec6bRaw=fs.readFileSync(path.join(docs,dec6bFilename),'utf8');
const dec6cFilename='knowledge/iris-projects-2026-12-06-3.json';
const dec6cRaw=fs.readFileSync(path.join(docs,dec6cFilename),'utf8');
const dec6dFilename='knowledge/iris-projects-2026-12-06-4.json';
const dec6dRaw=fs.readFileSync(path.join(docs,dec6dFilename),'utf8');
const dec6eFilename='knowledge/iris-projects-2026-12-06-5.json';
const dec6eRaw=fs.readFileSync(path.join(docs,dec6eFilename),'utf8');
const dec7Filename='knowledge/iris-projects-2026-12-07-1.json';
const dec7Raw=fs.readFileSync(path.join(docs,dec7Filename),'utf8');
const dec7bFilename='knowledge/iris-projects-2026-12-07-2.json';
const dec7bRaw=fs.readFileSync(path.join(docs,dec7bFilename),'utf8');
const dec7cFilename='knowledge/iris-projects-2026-12-07-3.json';
const dec7cRaw=fs.readFileSync(path.join(docs,dec7cFilename),'utf8');
const dec7dFilename='knowledge/iris-projects-2026-12-07-4.json';
const dec7dRaw=fs.readFileSync(path.join(docs,dec7dFilename),'utf8');
const dec16Filename='knowledge/iris-projects-2026-12-16-1.json';
const dec16Raw=fs.readFileSync(path.join(docs,dec16Filename),'utf8');
const dec22Filename='knowledge/iris-projects-2026-12-22-1.json';
const dec22Raw=fs.readFileSync(path.join(docs,dec22Filename),'utf8');
const currentFile='knowledge/iris-projects-2026-12-29-1.json';
const currentRaw=fs.readFileSync(path.join(docs,currentFile),'utf8');
const dec26Filename='knowledge/iris-projects-2026-12-26-1.json';
const dec26Raw=fs.readFileSync(path.join(docs,dec26Filename),'utf8');
const dec25Filename='knowledge/iris-projects-2026-12-25-1.json';
const dec25Raw=fs.readFileSync(path.join(docs,dec25Filename),'utf8');
const data=JSON.parse(raw);
const loader=fs.readFileSync(path.join(docs,'iris.js'),'utf8');
const moduleCode=fs.readFileSync(path.join(docs,'iris-projects.js'),'utf8');
const irisPage=fs.readFileSync(path.join(docs,'iris.html'),'utf8');
assert.ok(loader.includes("PROJECT_NOTES='"        +currentFile+"'"));
const expected=loader.match(/const PROJECT_SHA256='([a-f0-9]{64})'/)?.[1];
assert.ok(expected,'Iris integrity hash must be pinned');
assert.equal(createHash('sha256').update(currentRaw).digest('hex'),expected,'Iris public pack SHA-256 mismatch');
assert.ok(currentRaw.length<=Number(loader.match(/text\.length>(\d+)\)throw Error\('Project notes too large'/)[1]),'Active public pack must fit the production loader size limit');
assert.ok(irisPage.includes('iris.js?v=2026-12-29.1"'));
assert.ok(irisPage.includes('iris-projects.js?v=2026-12-29.1"'));
const iris=require('../docs/iris-projects.js');
// The Nov23 source audit and the fitted readers are different evaluations.
// Iris must distinguish project-model training from read-only and fabricated tests.
const nov23Source=data.projects.find(p=>p.id==='newbrain');
assert.ok(nov23Source.status.length<75000,'NewBrain reviewed Nov23 status exceeds bounded Iris facet');
assert.equal(iris.validate(data),data,'Current pinned public knowledge must be accepted by the Iris runtime');
assert.equal(nov23Source.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const n of ['128/384','298/384','247/4,032','56/384','260/384','268/4,032','455/1,920','425/1,920','420/1,920','415/1,920','9/64','2/64','5,504/5,504','64/64','2/12'])assert.ok(nov23Source.status.includes(n),'Nov23 latest source diagnostic missing '+n);
for(const [file,anchor] of [['newbrain.html','newbrain-intent-source-diagnostic-2026-11-23'],['updates.html','newbrain-intent-source-diagnostic-2026-11-23'],['reports/newbrain-intent-source-diagnostic-2026-11-23.html','joint-training'],['reports/newbrain-intent-source-diagnostic-2026-11-23.html','source-diagnostic'],['reports/newbrain-intent-source-diagnostic-2026-11-23.html','preparation'],['reports/newbrain-intent-source-diagnostic-2026-11-23.html','limits']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'),'Latest Nov23 anchor missing '+file+'#'+anchor);
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-intent-source-diagnostic-2026-11-23"'),'Latest timeline missing '+f);
assert.ok(fs.existsSync(path.join(docs,'knowledge/iris-projects-2026-11-23-3.json')),'Prior immutable Iris pack must be preserved');
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer.includes('455/1,920'),'Iris should mention new source correctness audit');
// Latest Nov23 item/scope results: real training distinct from source-only tests.
assert.equal(data.content_version,'2026-11-29.4');
assert.equal(nov23Source.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
assert.ok(fs.existsSync(path.join(docs,'knowledge/iris-projects-2026-11-23-4.json')));
for(const value of ['65→85/320','70→80/320','70→90/320','20→95/320','123 and 169','60→80/320','45→85/320','9→12/64','1→7/64','254/1,152','269/1,152','608-case','2/12'])assert.ok(nov23Source.status.includes(value),'item/scope result missing '+value);
for(const [file,anchor] of [['newbrain.html','newbrain-item-scope-review-2026-11-23'],['updates.html','newbrain-item-scope-review-2026-11-23'],['reports/newbrain-item-scope-review-2026-11-23.html','item-only'],['reports/newbrain-item-scope-review-2026-11-23.html','binary-override'],['reports/newbrain-item-scope-review-2026-11-23.html','guard'],['reports/newbrain-item-scope-review-2026-11-23.html','affirmative-scope'],['reports/newbrain-item-scope-review-2026-11-23.html','next-test'],['reports/newbrain-item-scope-review-2026-11-23.html','limits']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'),'Missing item report anchor '+file+'#'+anchor);
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-item-scope-review-2026-11-23"'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer.includes('20→95/320'));

// Separate November 23 residual and relationship study.
const laterNov23=data.projects.find(p=>p.id==='newbrain');
for(const v of ['144/384','136/384','266/384','262/384','327','136/198','7/7','2/12'])assert.ok(laterNov23.status.includes(v),'Later Nov23 status missing '+v);
assert.equal(laterNov23.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const [file,anchor] of [['newbrain.html','newbrain-absence-relationship-review-2026-11-23'],['updates.html','newbrain-absence-relationship-review-2026-11-23'],['reports/newbrain-absence-relationship-review-2026-11-23.html','trial'],['reports/newbrain-absence-relationship-review-2026-11-23.html','diagnosis'],['reports/newbrain-absence-relationship-review-2026-11-23.html','fixture'],['reports/newbrain-absence-relationship-review-2026-11-23.html','limits']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'),'Later Nov23 anchor missing '+file+'#'+anchor);
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-absence-relationship-review-2026-11-23"'));
// November 23: optional-year learned-field gate and separate supplied-intent fixture.
const latestNov23=data.projects.find(p=>p.id==='newbrain');
for(const value of ['0/64','32/64','48/64','24/64','32/128','48/128','512/512','6,016','96/384','144/384','288/384','256/384','28/128','184','2/12'])assert.ok(latestNov23.status.includes(value),'Nov23 optional-year/wording metric '+value);
for(const [file,id] of [['newbrain.html','newbrain-optional-year-reader-review-2026-11-23'],['updates.html','newbrain-optional-year-reader-review-2026-11-23'],['reports/newbrain-optional-year-reader-review-2026-11-23.html','reader'],['reports/newbrain-optional-year-reader-review-2026-11-23.html','fixture'],['reports/newbrain-optional-year-reader-review-2026-11-23.html','earlier-training'],['reports/newbrain-optional-year-reader-review-2026-11-23.html','limits']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+id+'"'),'Nov23 public anchor '+file+'#'+id);
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-optional-year-reader-review-2026-11-23"'));
assert.equal(iris.validate(data),data);
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer.includes('Year present 0/64'));
assert.equal(iris.validate(JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-22-7.json'),'utf8'))).content_version,'2026-11-22.7');

// November 22 query-switch and frozen two-axis transfer: failed synthetic qualification.
for(const v of ['192','2,304','3/384','1/384','0/384','6/128','71/128','2/384','3/384','382/384','383/384','1/64','6/64','121/192','407/4,032','458/4,032','2/12'])assert.ok(data.projects.find(p=>p.id==='newbrain').status.includes(v),'Latest query transfer metric '+v);
for(const [file,a] of [['newbrain.html','newbrain-joint-query-transfer-review-2026-11-22'],['updates.html','newbrain-joint-query-transfer-review-2026-11-22'],['reports/newbrain-query-transfer-review-2026-11-22.html','training'],['reports/newbrain-query-transfer-review-2026-11-22.html','transfer'],['reports/newbrain-query-transfer-review-2026-11-22.html','mechanism'],['reports/newbrain-query-transfer-review-2026-11-22.html','limits']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+a+'"'),'Missing query-transfer anchor '+file+'#'+a);
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-joint-query-transfer-review-2026-11-22"'));
assert.ok(fs.readFileSync(path.join(docs,'progress.html'),'utf8').includes('labs-data.js?v=2026-12-29.1'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer.includes('3/384'));
const prior225=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-22-5.json'),'utf8'));
assert.equal(iris.validate(prior225),prior225);
assert.equal(data.projects.length,13);
for(const v of ['0/256','15/16','14/16','0/96','0/512','45/48','4/48','0/192','20/48','2/12'])assert.ok(data.projects.find(p=>p.id==='newbrain').status.includes(v),'Lexical result missing '+v);
for(const [f,id] of [['newbrain.html','newbrain-native-lexical-role-review-2026-11-22'],['updates.html','newbrain-native-lexical-role-review-2026-11-22'],['reports/newbrain-native-lexical-role-review-2026-11-22.html','reviewed-scope'],['reports/newbrain-native-lexical-role-review-2026-11-22.html','context-study'],['reports/newbrain-native-lexical-role-review-2026-11-22.html','lexical-roles'],['reports/newbrain-native-lexical-role-review-2026-11-22.html','limits']])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+id+'"'),'New anchor '+f+'#'+id);
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-lexical-role-review-2026-11-22"'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer.includes('0/192'));

// November 22 Native generated-answer and observer-only rank diagnostic; preserve earlier pack.
const prevNov223=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-22-3.json'),'utf8'));
assert.equal(iris.validate(prevNov223),prevNov223);
assert.equal(prevNov223.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-competitive-selector-review-2026-11-22');
assert.equal(data.content_version,'2026-11-29.4');
const nativeNov224=data.projects.find(p=>p.id==='newbrain');
assert.equal(nativeNov224.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const n of ['0/144','43/48','23/48','123/128','62/64','61/64','0/128','46/48','38/48','48/48','36/48','2/12'])assert.ok(nativeNov224.status.includes(n),'Missing latest Native metric '+n);
for(const [file,id] of [['newbrain.html','newbrain-native-answer-emission-review-2026-11-22'],['updates.html','newbrain-native-answer-emission-review-2026-11-22'],['reports/newbrain-native-answer-emission-review-2026-11-22.html','native-generated'],['reports/newbrain-native-answer-emission-review-2026-11-22.html','first-decision'],['reports/newbrain-native-answer-emission-review-2026-11-22.html','segmentation'],['reports/newbrain-native-answer-emission-review-2026-11-22.html','prospective'],['reports/newbrain-native-answer-emission-review-2026-11-22.html','qualification']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+id+'"'),'Missing current Native anchor '+file+'#'+id);
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-answer-emission-review-2026-11-22"'));
const nativeNov224Answer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(nativeNov224Answer?.answer.includes('0/144')&&nativeNov224Answer.answer.includes('123/128')&&nativeNov224Answer.answer.includes('2/12'));
const prevNov224=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-22-4.json'),'utf8'));
assert.equal(iris.validate(prevNov224),prevNov224,'Preserve previous immutable Nov22.4 pack');
// Existing historical tests follow.
// Independent competitive trial and retained immutable previous pack.
const prevNov222=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-22-2.json'),'utf8'));
assert.equal(iris.validate(prevNov222),prevNov222);
assert.equal(prevNov222.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-statement-selector-review-2026-11-22');
const competitive=data.projects.find(p=>p.id==='newbrain');
assert.equal(competitive.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const v of ['49/224','40/224','33/224','36/160','60/160','61/160','0/64','3/64','1/64','0/32','65/80','2/12'])assert.ok(competitive.status.includes(v),'Latest competitive evidence '+v);
for(const [file,id] of [['newbrain.html','newbrain-competitive-selector-review-2026-11-22'],['updates.html','newbrain-competitive-selector-review-2026-11-22'],['reports/newbrain-competitive-selector-review-2026-11-22.html','reviewed-scope'],['reports/newbrain-competitive-selector-review-2026-11-22.html','frozen-results'],['reports/newbrain-competitive-selector-review-2026-11-22.html','replay-and-retention'],['reports/newbrain-competitive-selector-review-2026-11-22.html','qualification']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+id+'"'),'Missing current public anchor '+file+'#'+id);
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-competitive-selector-review-2026-11-22"'),'Missing latest timeline '+file);
const competitiveAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain selector result?','',[],null);
assert.ok(competitiveAnswer?.answer.includes('33/224')&&competitiveAnswer.answer.includes('61/160')&&competitiveAnswer.answer.includes('2/12'),'Latest Iris answer');
// Verify the prior November 22 immutable publication remains unchanged.
const prevNov221=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-22-1.json'),'utf8'));
assert.equal(iris.validate(prevNov221),prevNov221);
assert.equal(prevNov221.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-matched-selector-review-2026-11-22');
const laterStatic=data.projects.find(p=>p.id==='newbrain');
assert.equal(laterStatic.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const v of ['3/224','0/224','151/160','153/160','38/112','9/112','21/112','25/112','2,304','2/12'])assert.ok(laterStatic.status.includes(v),'Latest static metric '+v);
for(const [file,id] of [['newbrain.html','newbrain-statement-selector-review-2026-11-22'],['updates.html','newbrain-statement-selector-review-2026-11-22'],['reports/newbrain-statement-selector-review-2026-11-22.html','reviewed-scope'],['reports/newbrain-statement-selector-review-2026-11-22.html','frozen-results'],['reports/newbrain-statement-selector-review-2026-11-22.html','replay'],['reports/newbrain-statement-selector-review-2026-11-22.html','qualification']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+id+'"'),'Missing static review anchor '+file+'#'+id);
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-statement-selector-review-2026-11-22"'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain selector result?','',[],null)?.answer.includes('0/224'));
// Nov22 matched selector result and retained immutable Nov21.5.
const prev215=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-21-5.json'),'utf8'));
assert.equal(iris.validate(prev215),prev215);
assert.equal(prev215.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-typed-rank-review-2026-11-21');
const latest22=data.projects.find(p=>p.id==='newbrain');assert.equal(latest22.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const value of ['4/112','12/112','19/112','2/112','15/112','16/112','128/160','109/160','3,456','256','32','2/12'])assert.ok(latest22.status.includes(value),'Nov22 metric '+value);
for(const [file,id] of [['newbrain.html','newbrain-matched-selector-review-2026-11-22'],['updates.html','newbrain-matched-selector-review-2026-11-22'],['reports/newbrain-matched-selector-review-2026-11-22.html','reviewed-scope'],['reports/newbrain-matched-selector-review-2026-11-22.html','matched-results'],['reports/newbrain-matched-selector-review-2026-11-22.html','abstention'],['reports/newbrain-matched-selector-review-2026-11-22.html','qualification']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+id+'"'),'Missing Nov22 anchor '+file+'#'+id);
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-matched-selector-review-2026-11-22"'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain selector result?','',[],null)?.answer.includes('109/160'));
// New isolated-selector calibration, typed engineering scope and immutable older pack.
const priorNov213=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-21-3.json'),'utf8'));
assert.equal(iris.validate(priorNov213),priorNov213);
assert.equal(priorNov213.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-ranked-copy-review-2026-11-21');
const previousNov214=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-21-4.json'),'utf8'));
assert.equal(iris.validate(previousNov214),previousNov214);
assert.equal(previousNov214.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-factorized-qualification-2026-11-21');
const latestTyped=data.projects.find(p=>p.id==='newbrain');
assert.equal(latestTyped.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const n of ['3/224','1/224','155/160','158/160','11/624','4/624','90/96','92/96','0/288','2/12'])assert.ok(latestTyped.status.includes(n),'New synthetic selector metric missing '+n);
for(const [file,id] of [['newbrain.html','newbrain-typed-rank-review-2026-11-21'],['updates.html','newbrain-typed-rank-review-2026-11-21'],['reports/newbrain-typed-rank-review-2026-11-21.html','reviewed-scope'],['reports/newbrain-typed-rank-review-2026-11-21.html','fresh-successor'],['reports/newbrain-typed-rank-review-2026-11-21.html','rank-rejection'],['reports/newbrain-typed-rank-review-2026-11-21.html','source-only'],['reports/newbrain-typed-rank-review-2026-11-21.html','qualification']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+id+'"'),'Missing new report anchor '+file+'#'+id);
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-typed-rank-review-2026-11-21"'));
const newAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain selector result?','',[],null);
assert.ok(newAnswer?.answer.includes('3/224')&&newAnswer.answer.includes('11/624')&&newAnswer.answer.includes('2/12'),'New Iris answer does not report latest results');
const factorized=data.projects.find(p=>p.id==='newbrain');
assert.equal(factorized.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const n of ['2/224','39/224','158/160','98/160','10/224','89/224','0/64','2/64','4/64','256','2,048','2/12'])assert.ok(factorized.status.includes(n),'Missing selector metric '+n);
assert.ok(factorized.technical.includes('16/16')&&factorized.technical.includes('10/10')&&factorized.technical.includes('UNTRAINED'));
for(const [file,id] of [['newbrain.html','newbrain-factorized-qualification-2026-11-21'],['updates.html','newbrain-factorized-qualification-2026-11-21'],['reports/newbrain-factorized-selector-review-2026-11-21.html','reviewed-scope'],['reports/newbrain-factorized-selector-review-2026-11-21.html','calibration'],['reports/newbrain-factorized-selector-review-2026-11-21.html','source-ranking'],['reports/newbrain-factorized-selector-review-2026-11-21.html','typed-loss'],['reports/newbrain-factorized-selector-review-2026-11-21.html','qualification']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+id+'"'),'Missing new source anchor '+file+'#'+id);
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-factorized-qualification-2026-11-21"'));
const selectorAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain selector result?','',[],null);
assert.ok(selectorAnswer?.answer.includes('39/224')&&selectorAnswer.answer.includes('98/160')&&selectorAnswer.answer.includes('2/12'));

assert.equal(iris.validate(data),data,'Iris schema validation should succeed');
assert.equal(data.reviewed_on,'2026-11-29');
assert.equal(data.content_version,'2026-11-29.4');
// New November 21 ranked trial, lexical diagnostic and source-copy preflight.
const priorNov212=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-21-2.json'),'utf8'));
assert.equal(iris.validate(priorNov212),priorNov212,'Preserve previous immutable Nov21.2 pack');
const ranked=data.projects.find(p=>p.id==='newbrain');
assert.equal(ranked.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const q of ['0/128','21/32','32/32','28/32','65/80','49/80','52/80','4/384','1/384','0/192','3/3','627/627','12/12','2/12'])assert.ok(ranked.status.includes(q),'Missing ranked/lexical metric '+q);
for(const [p,a] of [['newbrain.html','newbrain-ranked-copy-review-2026-11-21'],['updates.html','newbrain-ranked-copy-review-2026-11-21'],['reports/newbrain-ranked-copy-review-2026-11-21.html','reviewed-scope'],['reports/newbrain-ranked-copy-review-2026-11-21.html','ranked-results'],['reports/newbrain-ranked-copy-review-2026-11-21.html','lexical-transfer'],['reports/newbrain-ranked-copy-review-2026-11-21.html','copy-prototype'],['reports/newbrain-ranked-copy-review-2026-11-21.html','qualification']])assert.ok(fs.readFileSync(path.join(docs,p),'utf8').includes('id="'+a+'"'),'Missing anchor '+p+'#'+a);
for(const p of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,p),'utf8').includes('"id": "newbrain-ranked-copy-review-2026-11-21"'));
const latestRanking=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain training result?','',[],null);
assert.ok(latestRanking?.answer.includes('0/128')&&latestRanking.answer.includes('4/384')&&latestRanking.answer.includes('2/12'),'Latest ranked failure not answered');
// November 21 inference-only diagnostic is new; the earlier November 21 pack stays immutable.
const priorNov211=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-21-1.json'),'utf8'));
assert.equal(iris.validate(priorNov211),priorNov211);
assert.equal(priorNov211.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-inverse-render-review-2026-11-21');
const binding=data.projects.find(p=>p.id==='newbrain');
assert.equal(binding.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const s of ['23/48','20/48','5/48','4/48','2/32','1/64','2/128','4/128','65/80','62/80','2/12'])assert.ok(binding.status.includes(s),'Binding diagnostic missing '+s);
for(const [f,id] of [['newbrain.html','newbrain-binding-diagnostics-2026-11-21'],['updates.html','newbrain-binding-diagnostics-2026-11-21'],['reports/newbrain-binding-diagnostics-review-2026-11-21.html','reviewed-scope'],['reports/newbrain-binding-diagnostics-review-2026-11-21.html','measured-results'],['reports/newbrain-binding-diagnostics-review-2026-11-21.html','qualification']])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+id+'"'),'Binding source anchor '+f+'#'+id);
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id==='newbrain-binding-diagnostics-2026-11-21'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "newbrain-binding-diagnostics-2026-11-21"'));
// New completed negative inverse review; earlier public pack is immutable.
const priorNov191=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-19-1.json'),'utf8'));
assert.equal(iris.validate(priorNov191),priorNov191);
assert.equal(priorNov191.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-position-diversity-review-2026-11-19');
const inverse=data.projects.find(p=>p.id==='newbrain');
assert.equal(inverse.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const v of ['22,800','24,848','2,048','4,096','63/64','64/64','36/64','9/64','24/64','14/64','16/48','28/48','65/80','2,304','384','Original12','2/12'])assert.ok(inverse.status.includes(v),'Latest result missing '+v);
assert.ok(inverse.limits.includes('all ten strict gates'));
for(const [page,fragment] of [['newbrain.html','newbrain-inverse-render-review-2026-11-21'],['updates.html','newbrain-inverse-render-review-2026-11-21'],['reports/newbrain-inverse-render-review-2026-11-21.html','reviewed-scope'],['reports/newbrain-inverse-render-review-2026-11-21.html','paired-results'],['reports/newbrain-inverse-render-review-2026-11-21.html','qualification'],['reports/newbrain-inverse-render-review-2026-11-21.html','boundaries']])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="'+fragment+'"'),'Source anchor '+page+'#'+fragment);
for(const page of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('newbrain-inverse-render-review-2026-11-21'));
const inverseAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain training result?','',[],null);
assert.ok(inverseAnswer?.answer.includes('14/64')&&inverseAnswer.answer.includes('24/64')&&inverseAnswer.answer.includes('2/12'),'Iris latest failed experiment answer');
// Nov 19 negative position trial and separate unrun inverse-render preparation.
const previousPack186=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-18-6.json'),'utf8'));
assert.equal(iris.validate(previousPack186),previousPack186);
assert.equal(previousPack186.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-query-context-review-2026-11-18');
const latestPosition=priorNov191.projects.find(p=>p.id==='newbrain');
assert.equal(latestPosition.source,'newbrain.html#newbrain-position-diversity-review-2026-11-19');
for(const val of ['20,752','22,800','2,048','26/48','29/48','69/128','78/128','49/64','54/64','368','12,288','384','UNRUN','Original12','2/12'])assert.ok(latestPosition.status.includes(val),'Nov19 evidence missing '+val);
assert.match(latestPosition.limits,/failed its ≥4-pair gain/);
for(const [f,id] of [['newbrain.html','newbrain-position-diversity-review-2026-11-19'],['updates.html','newbrain-position-diversity-review-2026-11-19'],['reports/newbrain-position-diversity-review-2026-11-19.html','reviewed-scope'],['reports/newbrain-position-diversity-review-2026-11-19.html','paired-results'],['reports/newbrain-position-diversity-review-2026-11-19.html','qualification'],['reports/newbrain-position-diversity-review-2026-11-19.html','next-study']])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+id+'"'),'Nov19 anchor missing '+f+'#'+id);
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id==='newbrain-position-diversity-review-2026-11-19'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "newbrain-position-diversity-review-2026-11-19"'));
const positionReply=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain training result?','',[],null);
assert.ok(positionReply?.answer.includes('26/48')&&positionReply.answer.includes('29/48')&&positionReply.answer.includes('2/12'),'Iris must answer newest trial');
// Nov18.6 previous controlled query-curriculum evidence, historic packs immutable.
const priorNov185=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-18-5.json'),'utf8'));
assert.equal(iris.validate(priorNov185),priorNov185);
assert.equal(priorNov185.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-focal-objective-review-2026-11-18');
const latestQuery=data.projects.find(p=>p.id==='newbrain');
assert.equal(latestQuery.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const z of ['18,704','20,752','2,048','19/32','13/32','14/16','8/16','8/32','29/32','5/16','seven of eight','112','35','147','Original12','2/12'])assert.ok(latestQuery.status.includes(z),'Missing latest query result '+z);
assert.match(latestQuery.limits,/seven of eight strict families failed/i);
for(const [f,a] of [['newbrain.html','newbrain-query-context-review-2026-11-18'],['updates.html','newbrain-query-context-review-2026-11-18'],['reports/newbrain-query-context-review-2026-11-18.html','reviewed-scope'],['reports/newbrain-query-context-review-2026-11-18.html','paired-results'],['reports/newbrain-query-context-review-2026-11-18.html','qualification'],['reports/newbrain-query-context-review-2026-11-18.html','source-access']])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+a+'"'),'Missing Nov18.6 anchor '+f+'#'+a);
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id==='newbrain-query-context-review-2026-11-18'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "newbrain-query-context-review-2026-11-18"'));
const newestResponse=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain training result?','',[],null);
assert.ok(newestResponse?.answer.includes('19/32')&&newestResponse.answer.includes('seven of eight'),'Iris latest query evidence unavailable');
// November 18.5 completed matched small-model focal trial, with failed qualification.
const priorNov184=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-18-4.json'),'utf8'));
assert.equal(iris.validate(priorNov184),priorNov184,'Keep Nov 18.4 JSON immutable and valid');
assert.equal(priorNov184.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-fact-order-diagnostic-2026-11-18');
const latestFocal=data.projects.find(p=>p.id==='newbrain');
assert.equal(latestFocal.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const x of ['2,048','4,096','16,656','18,704','78/128','73/128','54/128','20/32','22/32','9/24','11/24','two of seven','320','619,283','Original12','2/12'])assert.ok(latestFocal.status.includes(x),'Missing latest paired result '+x);
assert.match(latestFocal.limits,/two of seven/i);
for(const [file,anchor] of [['newbrain.html','newbrain-focal-objective-review-2026-11-18'],['updates.html','newbrain-focal-objective-review-2026-11-18'],['reports/newbrain-paired-focal-study-2026-11-18.html','reviewed-scope'],['reports/newbrain-paired-focal-study-2026-11-18.html','paired-results'],['reports/newbrain-paired-focal-study-2026-11-18.html','qualification']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'),'Missing focal anchor '+file+'#'+anchor);
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id==='newbrain-focal-objective-review-2026-11-18'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "newbrain-focal-objective-review-2026-11-18"'));
const focalReply=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain training result?','',[],null);
assert.ok(focalReply&&focalReply.answer.includes('19/32')&&focalReply.answer.includes('seven of eight'),'Iris failed to surface newest focal evidence');
// Older reviewed experiments and all preceding immutable packs remain in the loaded knowledge.
// November 18.4 fact-order result, zero-update diagnostic and metadata QA.
const priorNov183=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-18-3.json'),'utf8'));
assert.equal(iris.validate(priorNov183),priorNov183);
assert.equal(priorNov183.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-mixed-rehearsal-review-2026-11-18');
for(const z of ['2,048','14,608','16,656','32/48','22/48','15/48','21/48','39/128','30/32','147','112','35','2,415','96','Original12','2/12'])assert.ok(priorNov212.projects.find(p=>p.id==='newbrain').status.includes(z),'Prior Nov18 fact-order evidence preserved '+z);
for(const [p,a] of [['newbrain.html','newbrain-fact-order-diagnostic-2026-11-18'],['updates.html','newbrain-fact-order-diagnostic-2026-11-18'],['reports/newbrain-fact-order-provenance-review-2026-11-18.html','reviewed-scope'],['reports/newbrain-fact-order-provenance-review-2026-11-18.html','read-only'],['reports/newbrain-fact-order-provenance-review-2026-11-18.html','provenance']])assert.ok(fs.readFileSync(path.join(docs,p),'utf8').includes('id="'+a+'"'),'Missing Nov18.4 anchor '+p+'#'+a);
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(x=>x.id==='newbrain-fact-order-diagnostic-2026-11-18'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "newbrain-fact-order-diagnostic-2026-11-18"'));
// November 18.3 executed rehearsal review; November 18.2 remains immutable.
const priorNov182=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-18-2.json'),'utf8'));
assert.equal(iris.validate(priorNov182),priorNov182);
assert.equal(priorNov182.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-native-copy-continuation-2026-11-18');
const rehearsal=data.projects.find(p=>p.id==='newbrain');
assert.equal(rehearsal.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const term of ['2,048','1/16','16/16','26/48','30/48','10/48','11/48','1/32','3/32','5/32','1/24','41/64','45/64','Four of five','Original12','2/12'])assert.ok(rehearsal.status.includes(term),'Latest rehearsal evidence absent: '+term);
assert.match(rehearsal.limits,/no matched no-replay causal control/);
for(const [file,anchor] of [['newbrain.html','newbrain-mixed-rehearsal-review-2026-11-18'],['updates.html','newbrain-mixed-rehearsal-review-2026-11-18'],['reports/newbrain-mixed-rehearsal-review-2026-11-18.html','reviewed-scope'],['reports/newbrain-mixed-rehearsal-review-2026-11-18.html','measured-results'],['reports/newbrain-mixed-rehearsal-review-2026-11-18.html','limitations']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'),'Missing November 18.3 anchor '+file+'#'+anchor);
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(x=>x.id==='newbrain-mixed-rehearsal-review-2026-11-18'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "newbrain-mixed-rehearsal-review-2026-11-18"'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain training result?','',[],null).answer.includes('2,048'));
// November 18.2 closed study; November 18.1 remains immutable.
const priorNov181=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-18-1.json'),'utf8'));
assert.equal(iris.validate(priorNov181),priorNov181);
assert.equal(priorNov181.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-native-copy-study-2026-11-18');
const newestCopy=data.projects.find(p=>p.id==='newbrain');
for(const q of ['3,072','3/96','2/96','0/64','3/192','2/192','4/16','6/16','Original12','2/12'])assert.ok(newestCopy.status.includes(q),'November 18.2 missing '+q);
assert.match(newestCopy.limits,/not virgin independent testing/);
for(const [f,id] of [['newbrain.html','newbrain-native-copy-continuation-2026-11-18'],['updates.html','newbrain-native-copy-continuation-2026-11-18'],['reports/newbrain-native-copy-continuation-2026-11-18.html','reviewed-scope'],['reports/newbrain-native-copy-continuation-2026-11-18.html','outcomes'],['reports/newbrain-native-copy-continuation-2026-11-18.html','limitations']])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+id+'"'),'Missing new report anchor '+f+'#'+id);
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id==='newbrain-native-copy-continuation-2026-11-18'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "newbrain-native-copy-continuation-2026-11-18"'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain training result?','',[],null).answer.includes('3,072'));
// Nov 18: failed Native copying studies; preserve all prior immutable packs and baseline checks.
const priorNov172=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-17-2.json'),'utf8'));
assert.equal(iris.validate(priorNov172),priorNov172);
for(const x of ['640','960','0/96','0/64','0/32','9/16','4/16','10/96','2/12'])assert.ok(priorNov212.projects.find(p=>p.id==='newbrain').status.includes(x),'Prior Nov18 copy evidence preserved '+x);
for(const [f,a] of [['newbrain.html','newbrain-native-copy-study-2026-11-18'],['updates.html','newbrain-native-copy-study-2026-11-18'],['reports/newbrain-context-copy-study-2026-11-18.html','reviewed-scope'],['reports/newbrain-context-copy-study-2026-11-18.html','paired-curriculum-study']])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+a+'"'),'Nov18 missing anchor '+f+'#'+a);
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id==='newbrain-native-copy-study-2026-11-18'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "newbrain-native-copy-study-2026-11-18"'));
assert.ok(priorNov212.projects.find(p=>p.id==='newbrain').status.includes('0/96'),'Historical November 18 failed study must remain in immutable reviewed pack');
// Nov 17 ET / Nov 18 UTC: closed CUDA learning failure, frozen-S3 diagnostic and later untrained bridge gates.
const priorNov171=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-17-1.json'),'utf8'));
assert.equal(iris.validate(priorNov171),priorNov171,'Keep the previous November 17.1 pack immutable and valid');
assert.match(priorNov171.projects.find(p=>p.id==='newbrain').limits,/bridge remains unimplemented/);
assert.equal(iris.validate(priorNov111),priorNov111,'November 11 immutable knowledge remains valid');
const currentNative=data.projects.find(p=>p.id==='newbrain');
assert.equal(currentNative.source,'newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29');
for(const q of ['2,000','18/80','0/16','36/48','Original12','2/12','20 numerical','24 fixed finite-difference','untrained'])assert.ok(currentNative.status.includes(q),'Native status missing '+q);
assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-native-context-review-2026-11-17.html'),'utf8').includes('id="bridge-qualification-2026-11-17"'));
assert.match(currentNative.limits,/no optimizer training/);
assert.match(priorNov212.projects.find(p=>p.id==='newbrain').evidence,/34\/34 rerun/);
assert.match(priorNov212.projects.find(p=>p.id==='newbrain').technical,/fresh-process cold restor/i);
for(const [file,anchor] of [['newbrain.html','newbrain-native-context-continuation-2026-11-17'],['updates.html','newbrain-native-context-review-2026-11-17'],['reports/newbrain-native-context-review-2026-11-17.html','reviewed-scope']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'),'Missing new public anchor '+file+'#'+anchor);
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id==='newbrain-native-context-review-2026-11-17'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "newbrain-native-context-review-2026-11-17"'));
const nativeReply=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain training result?','',[],null);
assert.ok(nativeReply&&nativeReply.answer.includes('18/80'),'Iris did not surface closed Native failure');
const priorNov91=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-09-1.json'),'utf8'));
assert.equal(iris.validate(priorNov91),priorNov91,'Immutable November 9.1 pack must remain valid');
assert.equal(priorNov91.projects.find(p=>p.id==='world').source,'updates.html#kira-world-louvre-home-avatar-review-2026-11-09');
for(const [file,anchor] of [['updates.html','louvre-v66-walkthrough-2026-11-11'],['kira-world-notebook.html','louvre-walk-v66']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'),'Missing public V66 anchor '+file+'#'+anchor);
assert.match(data.projects.find(p=>p.id==='world').overview,/NOV11 PUBLIC RECORDED PREVIEW/);
assert.match(data.projects.find(p=>p.id==='world').limits,/not a public playable world/);
const priorNov82=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-08-2.json'),'utf8'));
assert.equal(iris.validate(priorNov82),priorNov82,'Immutable November 8.2 pack must remain valid');
for(const [id,ref] of [['world','updates.html#louvre-v66-walkthrough-2026-11-11'],['avatar-body','kira-world-avatar-builder.html#avatar-original-v2-review-2026-11-09'],['temporary-creator','updates.html#kira-world-louvre-home-avatar-review-2026-11-09']])assert.equal(data.projects.find(p=>p.id===id).source,ref,'November 9 current source '+id);
for(const [f,a] of [['updates.html','kira-world-louvre-home-avatar-review-2026-11-09'],['kira-world-home.html','home-world-development-review-2026-11-09'],['kira-world-notebook.html','louvre-development-review-2026-11-09'],['kira-world-avatar-builder.html','avatar-original-v2-review-2026-11-09'],['reports/kira-world-home-louvre-avatar-2026-11-09.html','reviewed-public-scope']])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+a+'"'),'Missing Nov9 public anchor '+f);
for(const id of ['kira-world-home-louvre-prototype-review-2026-11-09','avatar-original-v2-review-2026-11-09']){assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id===id),'Missing Nov9 progress '+id);assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "'+id+'"'),'Missing Nov9 visual timeline '+id)}
assert.match(data.projects.find(p=>p.id==='world').status,/9 review cameras/);
assert.match(data.projects.find(p=>p.id==='avatar-body').status,/no approved person/);
assert.match(data.projects.find(p=>p.id==='temporary-creator').status,/draft age\/body/);
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/Original12 accepted 2\/12/);
const priorNov81=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-08-1.json'),'utf8'));
assert.equal(iris.validate(priorNov81),priorNov81,'November 8.1 public pack must remain intact');
assert.equal(priorNov81.projects.find(p=>p.id==='world').source,'updates.html#kira-world-hardware-and-worldbuilding-2026-11-08');
assert.equal(priorNov81.projects.find(p=>p.id==='arcade').source,'reports/byte-bolt-learning-town-2026-11-06.html#verified-scope');
assert.match(data.projects.find(p=>p.id==='arcade').status,/69 Node checks passed/);
assert.match(data.projects.find(p=>p.id==='world').overview,/First-party Home World neighborhood/);
for(const [file,anchor] of [['updates.html','kira-world-prototype-screenshots-2026-11-08'],['updates.html','byte-bolt-audio-compatibility-2026-11-08'],['reports/byte-bolt-audio-compatibility-2026-11-08.html','verified-audio-scope'],['kira-world.html','development-screenshots-2026-11-08']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'),'Missing November 8.2 public source '+file+'#'+anchor);
for(const id of ['kira-world-prototype-screenshots-2026-11-08','byte-bolt-audio-compatibility-2026-11-08']){
 assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "'+id+'"'),'Picture timeline missing '+id);
 assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id===id),'Milestone data missing '+id);
}

const archivedNov71=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-07-1.json'),'utf8'));
assert.equal(iris.validate(archivedNov71),archivedNov71,'November 7 pack must stay valid and immutable');
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/27M proxy scored 8\/25/);
assert.match(data.projects.find(p=>p.id==='world').status,/5 rooms, 6 authored routes and 7 review cameras/);
assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="kira-world-hardware-and-worldbuilding-2026-11-08"'),'November 8 source anchor missing');
const priorV89=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-06-6.json'),'utf8'));
assert.equal(iris.validate(priorV89),priorV89,'Previous V89 public knowledge must remain readable');
assert.equal(priorV89.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-v89-development-2026-11-06');
assert.equal(priorV89.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-v89-staged-2026-11-06');
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').overview,/V14 got 5\/5 abstention/);
assert.match(data.projects.find(p=>p.id==='avatar-body').overview,/V95 REFERENCE RESEARCH/);
for(const [file,id] of [['newbrain.html','newbrain-fresh-v14-2026-11-07'],['kira-world-avatar-builder.html','avatar-reference-v95-2026-11-07'],['updates.html','newbrain-fresh-protocols-2026-11-07'],['updates.html','avatar-reference-fit-2026-11-07']]){
 assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+id+'"'),'Nov 7 update missing: '+id);
}
for(const id of ['newbrain-fresh-protocols-2026-11-07','avatar-reference-fit-2026-11-07']){
 assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id===id));
 assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "'+id+'"'));
}

const archivedNov65=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-06-5.json'),'utf8'));
assert.equal(iris.validate(archivedNov65),archivedNov65,'Preserve previous immutable pack');
assert.equal(archivedNov65.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-v68-component-verification-2026-11-06');
assert.equal(archivedNov65.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-v77-animation-export-2026-11-06');
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/8\/8 after teaching/);
assert.match(data.projects.find(p=>p.id==='avatar-body').status,/139,059 triangles/);
for(const [file,id] of [['newbrain.html','newbrain-v89-development-2026-11-06'],['kira-world-avatar-builder.html','avatar-v89-staged-2026-11-06'],['updates.html','newbrain-v89-bounded-evaluation-2026-11-06'],['updates.html','avatar-v89-staged-review-2026-11-06'],['reports/newbrain-avatar-v89-reviewed-2026-11-06.html','newbrain-v89'],['reports/newbrain-avatar-v89-reviewed-2026-11-06.html','avatar-v89']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+id+'"'),'Missing V89 public anchor '+id);
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id==='newbrain-v89-bounded-evaluation-2026-11-06'));
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id==='avatar-v89-staged-review-2026-11-06'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "newbrain-v89-bounded-evaluation-2026-11-06"'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "avatar-v89-staged-review-2026-11-06"'));
const archivedNov64=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-06-4.json'),'utf8'));
assert.equal(iris.validate(archivedNov64),archivedNov64,'Previous immutable knowledge preserved');
assert.equal(archivedNov64.projects.find(p=>p.id==='arcade').source,'reports/arcade-lobby-release-2026-11-06.html#what-changed');
assert.equal(data.projects.find(p=>p.id==='arcade').source,'reports/byte-bolt-audio-compatibility-2026-11-08.html#verified-audio-scope');
assert.match(data.projects.find(p=>p.id==='arcade').status,/59 passing Node regression groups/);
assert.match(data.projects.find(p=>p.id==='arcade').status,/22 authored projects/);
assert.ok(fs.readFileSync(path.join(docs,'reports/byte-bolt-learning-town-2026-11-06.html'),'utf8').includes('id="verified-scope"'));
assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="byte-bolt-learning-town-2026-11-06"'));
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id==='byte-bolt-learning-town-2026-11-06'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "byte-bolt-learning-town-2026-11-06"'));
const archivedNov63=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-06-3.json'),'utf8'));
assert.equal(iris.validate(archivedNov63),archivedNov63,'Preserve previous November 6.3 research pack');
assert.equal(archivedNov63.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-v68-recovery-2026-11-06');
assert.match(data.projects.find(p=>p.id==='avatar-body').status,/five genuinely changing authored animation clips/);
assert.match(data.projects.find(p=>p.id==='avatar-body').limits,/does not qualify full anatomy/);
assert.ok(fs.readFileSync(path.join(docs,'kira-world-avatar-builder.html'),'utf8').includes('id="avatar-v77-animation-export-2026-11-06"'));
assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="avatar-v77-animation-export-2026-11-06"'));
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id==='avatar-v77-animation-export-2026-11-06'));
assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "avatar-v77-animation-export-2026-11-06"'));
const archivedNov62=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-06-2.json'),'utf8'));
assert.equal(iris.validate(archivedNov62),archivedNov62,'Previous Nov 6.2 Iris pack must remain available');
assert.equal(archivedNov62.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-supporting-systems-2026-11-06');
assert.equal(archivedNov62.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-builder-v12-body-v9-2026-11-05');
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/84 authored checks/);
assert.match(data.projects.find(p=>p.id==='avatar-body').status,/memory-write protections restored/);
assert.ok(fs.readFileSync(path.join(docs,'newbrain.html'),'utf8').includes('id="newbrain-v68-component-verification-2026-11-06"'));
assert.ok(fs.readFileSync(path.join(docs,'kira-world-avatar-builder.html'),'utf8').includes('id="avatar-v68-recovery-2026-11-06"'));
for(const [id,article] of [['newbrain-v68-engineering-2026-11-06','newbrain-v68-engineering-2026-11-06'],['avatar-v68-engineering-2026-11-06','avatar-v68-engineering-2026-11-06']]){
 assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="'+article+'"'),'New Nov 6 update missing: '+article);
 assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id===id),'Nov 6 progress missing: '+id);
 assert.ok(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').includes('"id": "'+id+'"'),'Nov 6 picture milestone missing: '+id);
}
assert.ok(raw.length<205000,'Iris current pack must fit loader cap');
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/SEPARATE SMALL-DECODER EVIDENCE/);
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/69\/69 authored/);
assert.equal(priorNov111.projects.find(p=>p.id==='newbrain').source,'updates.html#kira-world-hardware-and-worldbuilding-2026-11-08');
assert.ok(fs.readFileSync(path.join(docs,'newbrain.html'),'utf8').includes('id="newbrain-supporting-systems-2026-11-06"'));
assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="newbrain-voice-hearing-restart-2026-11-06"'));
assert.match(data.projects.find(p=>p.id==='avatar-body').status,/FIT-STAGE ONLY/);
assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="newbrain-decoder-rehearsal-2026-11-05"'));
assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="avatar-head-v7-clearance-2026-11-05"'));
const priorNov53=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-05-3.json'),'utf8'));
assert.equal(iris.validate(priorNov53),priorNov53,'Preserve earlier immutable Nov 5.3 pack');
assert.equal(priorNov53.projects.find(p=>p.id==='arcade').source,'arcade/index.html#ar-games-title');
assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="arcade-lobby-release-2026-11-06"'));
assert.ok(fs.readFileSync(path.join(docs,'reports/arcade-lobby-release-2026-11-06.html'),'utf8').includes('id="what-changed"'));
assert.ok(JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8')).milestones.some(m=>m.id==='arcade-lobby-release-2026-11-06'));
const priorNov51=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-05-1.json'),'utf8'));
assert.equal(iris.validate(priorNov51),priorNov51,'November 5.1 historical pack remains valid');
assert.equal(priorNov51.projects.find(p=>p.id==='world').source,'kira-world.html#temporary-ai-creator');
assert.equal(data.projects.find(p=>p.id==='world').source,'updates.html#louvre-v66-walkthrough-2026-11-11');
assert.ok(fs.readFileSync(path.join(docs,'kira-world.html'),'utf8').includes('id="kw-hub-title"'),'Current Kira World source anchor missing');
const priorNov45=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-04-5.json'),'utf8'));
assert.equal(iris.validate(priorNov45),priorNov45,'Preserved immutable November 4.5 pack must validate');
assert.equal(priorNov45.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-v9-closed-2026-11-04');
assert.equal(priorNov45.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-builder-v11-body-v7-2026-11-04');
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/NOV05 V3 CLOSED\/FAILED/);
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/1\/15/);
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/0\/10/);
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/Original12 accepted 2\/12/);
assert.match(data.projects.find(p=>p.id==='avatar-body').status,/17 VIEWS AND REJECTED/);
assert.match(data.projects.find(p=>p.id==='avatar-body').status,/BODY V9 ACTUAL RUN FAILED/);
for(const [f,anchor] of [['newbrain.html','newbrain-v3-closed-2026-11-05'],['kira-world-avatar-builder.html','avatar-builder-v12-body-v9-2026-11-05'],['updates.html','newbrain-v3-closed-2026-11-05'],['updates.html','avatar-v12-body-v9-2026-11-05'],['reports/newbrain-avatar-continuation-2026-11-05.html','v3-learning-result'],['reports/newbrain-avatar-continuation-2026-11-05.html','avatar-v12-v9']]){
 assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+anchor+'"'),'Missing Nov5 source '+f+'#'+anchor);
}
const datedProgress=JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8'));
assert.equal(datedProgress.reviewed_on,'2026-12-30');
for(const id of ['newbrain-pathway-v3-closed-2026-11-05','avatar-v12-v9-rejected-2026-11-05'])assert.ok(datedProgress.milestones.some(m=>m.id===id),'Missing Nov5 timeline '+id);
const priorNov44=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-04-4.json'),'utf8'));
assert.equal(iris.validate(priorNov44),priorNov44,'Preserve previous Nov4.4 reviewed knowledge and original source anchors');
assert.equal(priorNov44.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-v9-pathway-study-2026-11-04');
assert.equal(priorNov44.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-builder-v8-v9-body-v5-2026-11-04');
for(const [id,src] of [['newbrain','newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29'],['avatar-body','kira-world-avatar-builder.html#avatar-original-v2-review-2026-11-09']]){
  assert.equal(data.projects.find(p=>p.id===id).source,src,'latest reviewed source for '+id);
  const [page,anchor]=src.split('#');
  assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="'+anchor+'"'),'Latest public research anchor missing '+id);
}
for(const id of ['newbrain-v9-closed-2026-11-04','avatar-v11-body-v7-2026-11-04'])assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="'+id+'"'),'Latest milestone missing '+id);
for(const id of ['v9-learning-result','avatar-v11-v7'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-avatar-continuation-2026-11-04.html'),'utf8').includes('id="'+id+'"'),'New public report anchor missing '+id);
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/V9 NATIVE LEARNING QUALIFICATION COMPLETED AND FAILED/);
assert.match(data.projects.find(p=>p.id==='avatar-body').status,/HEAD V11 ACTUALLY SOLVED/);
assert.match(data.projects.find(p=>p.id==='avatar-body').status,/Body V7 ACTUAL RUN FAILED/);
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/Original12 accepted 2\/12/);
assert.equal(data.projects.length,13);

const priorNov43=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-04-3.json'),'utf8'));
assert.equal(iris.validate(priorNov43),priorNov43,'Preserve archived Nov4.3 resource and head results');
assert.equal(priorNov43.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-v8v2-admission-2026-11-04');
assert.equal(priorNov43.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-builder-v6-v7-source-review-2026-11-04');
for(const [id,src] of [['newbrain','newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29'],['avatar-body','kira-world-avatar-builder.html#avatar-original-v2-review-2026-11-09']]){
  assert.equal(data.projects.find(p=>p.id===id).source,src);
  const [page,fragment]=src.split('#');
  assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="'+fragment+'"'),'Latest public source anchor missing '+id);
}
assert.match(priorNov44.projects.find(p=>p.id==='newbrain').status,/V9 NATIVE STUDY ACTIVE/);
assert.match(priorNov44.projects.find(p=>p.id==='avatar-body').status,/V8 REJECTED/);
assert.match(priorNov44.projects.find(p=>p.id==='avatar-body').status,/Body V5 allocation FAILED/);
for(const id of ['newbrain-v9-pathway-2026-11-04','avatar-v8-v9-body-v5-2026-11-04'])assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="'+id+'"'));
const priorNov42=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-04-2.json'),'utf8'));
assert.equal(iris.validate(priorNov42),priorNov42,'Prior Nov4.2 research pack preserved');
assert.equal(priorNov42.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-checkpoint-memory-repair-2026-11-04');
assert.equal(priorNov42.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-builder-original-v5-review-2026-11-04');
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/V8v2/);
assert.match(priorNov44.projects.find(p=>p.id==='avatar-body').status,/V6\/V7/);
assert.match(priorNov44.projects.find(p=>p.id==='avatar-body').status,/NOT EXECUTED/);
for(const id of ['newbrain-v8v2-source-review-2026-11-04','avatar-builder-v6-v7-2026-11-04'])assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="'+id+'"'));
const priorNov41=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-04-1.json'),'utf8'));
assert.equal(iris.validate(priorNov41),priorNov41,'Prior Nov4.1 knowledge still validates');
for(const [id,pathAndAnchor] of [['newbrain','newbrain.html#newbrain-v8v2-admission-2026-11-04'],['avatar-body','kira-world-avatar-builder.html#avatar-builder-v6-v7-source-review-2026-11-04']]){
  assert.equal(priorNov43.projects.find(p=>p.id===id).source,pathAndAnchor,'Archived Nov4.3 source must stay stable');
  const [page,anchor]=pathAndAnchor.split('#');
  assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="'+anchor+'"'),'New November 4 section missing '+id);
}
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/LATEST NOV04 CHECKPOINT SOURCE/);
assert.match(data.projects.find(p=>p.id==='avatar-body').status,/13 static review views/);
assert.match(data.projects.find(p=>p.id==='avatar-body').status,/REJECTED/);
for(const id of ['newbrain-checkpoint-memory-2026-11-04','avatar-v5-head-review-2026-11-04'])assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="'+id+'"'));
const priorNov32=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-03-2.json'),'utf8'));
assert.equal(iris.validate(priorNov32),priorNov32,'Preserve Circuitbound November 3.2 knowledge');
for(const [id,link] of [['newbrain','newbrain.html#newbrain-owned-record-prefix-2026-11-04'],['avatar-body','kira-world-avatar-builder.html#avatar-builder-regional-scheduler-2026-11-04']]){
  // Earlier links belong to the immutable Nov4.1 pack; the active Nov4.2 links are asserted above.
  assert.equal(priorNov41.projects.find(p=>p.id===id).source,link);
  assert.ok(fs.readFileSync(path.join(docs,link.split('#')[0]),'utf8').includes('id="'+link.split('#')[1]+'"'));
}
assert.ok(priorNov41.projects.find(p=>p.id==='newbrain').status.includes('nine invented metadata'),'Preserve exact prior Nov4.1 reader source test count');
assert.ok(priorNov111.projects.find(p=>p.id==='newbrain').evidence.includes('nine portable metadata/source groups'),'Current Nov4.2 reader evidence must remain available');
for(const term of ['0/6','Original12 accepted 2/12'])assert.ok(priorNov111.projects.find(p=>p.id==='newbrain').status.includes(term),'Missing latest NewBrain measured limits '+term);
assert.ok(data.projects.find(p=>p.id==='avatar-body').status.includes('V2 ten invented tests'));
for(const id of ['newbrain-record-reader-2026-11-04','avatar-regional-scheduler-2026-11-04'])assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="'+id+'"'));
const priorNov31=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-03-1.json'),'utf8'));
assert.equal(iris.validate(priorNov31),priorNov31,'Preserve prior 12-project research pack');
assert.equal(priorNov31.projects.length,12);
assert.equal(data.projects.length,13);
assert.equal(data.projects.find(p=>p.id==='arcade').source,'reports/byte-bolt-audio-compatibility-2026-11-08.html#verified-audio-scope');
for(const term of ['Circuitbound','33 animated scenes','10 beginner coding/electronics puzzles','four distinct endings'])assert.ok(data.projects.find(p=>p.id==='arcade').overview.includes(term));
assert.ok(fs.readFileSync(path.join(docs,'arcade/index.html'),'utf8').includes('id="ar-games-title"'));
assert.ok(fs.readFileSync(path.join(docs,'arcade/index.html'),'utf8').includes('href="circuitbound/"'));
assert.ok(fs.existsSync(path.join(docs,'arcade/circuitbound/index.html')));
const priorNov22=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-02-2.json'),'utf8'));
assert.equal(iris.validate(priorNov22),priorNov22,'Older Nov2.2 Iris pack is preserved');
assert.equal(data.projects.find(p=>p.id==='aster').source,'projects.html#aster-retention-review-2026-11-03');
assert.match(data.projects.find(p=>p.id==='aster').status,/59\/72/);
assert.match(data.projects.find(p=>p.id==='aster').status,/0\/24/);
assert.ok(fs.readFileSync(path.join(docs,'projects.html'),'utf8').includes('id="aster-retention-review-2026-11-03"'));
const priorNov21=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-02-1.json'),'utf8'));
assert.equal(iris.validate(priorNov21),priorNov21,'Prior Nov2.1 pack preserved');
for(const value of ['216 genuine teaching updates','72 full-generation calls','24/24','0/6','Original12 accepted 2/12','FAILED'])assert.ok(priorNov111.projects.find(p=>p.id==='newbrain').status.includes(value),'New fixed learning failure missing: '+value);
for(const [page,ref] of [['newbrain.html','newbrain-content-readout-qualification-2026-11-02'],['updates.html','newbrain-readout-completed-2026-11-02'],['reports/newbrain-content-readout-qualification-2026-11-02.html','readout-qualification-2026-11-02']])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="'+ref+'"'),'New public anchor missing '+page);

const priorNov12=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-01-2.json'),'utf8'));
assert.equal(iris.validate(priorNov12),priorNov12,'Preserve immutable Nov1.2 public pack');
assert.equal(priorNov12.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-native-adam-candidate-2026-11-01');
assert.equal(priorNov12.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-builder-profile-fields-2026-11-01');
for(const q of ['LATEST NOV02 SOURCE + NEGATIVE LEARNING','11 groups','37 negatives','79 unit passes','34 optional skips','0/6 direct','0/6 paraphrase','0/6 unfamiliar use','2/6 unsupported','Original12 accepted 2/12'])assert.ok(priorNov111.projects.find(p=>p.id==='newbrain').status.includes(q),'Missing Nov2 bounded NewBrain result '+q);
for(const q of ['LATEST NOV02 WORKSPACE','12 offline tests','Windows HTTP','GUI UNTESTED'])assert.ok(data.projects.find(p=>p.id==='avatar-body').status.includes(q),'Missing Nov2 Avatar workspace boundary '+q);
for(const [page,anchor] of [['newbrain.html','newbrain-readout-source-2026-11-02'],['kira-world-avatar-builder.html','avatar-builder-workspace-identity-2026-11-02'],['updates.html','research-review-2026-11-02'],['reports/newbrain-avatar-research-2026-11-02.html','newbrain-nov02-readout']])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="'+anchor+'"'),'Missing Nov2 public anchor '+page);

const priorNov1=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-01-1.json'),'utf8'));
assert.equal(iris.validate(priorNov1),priorNov1,'Immutable Nov1.1 pack must remain valid');
assert.equal(data.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-original-v2-review-2026-11-09');
assert.match(priorNov111.projects.find(p=>p.id==='newbrain').status,/OPT-IN ADAM/);
assert.match(data.projects.find(p=>p.id==='avatar-body').status,/round eyeballs.*EYELIDS/);
for(const [page,id] of [['newbrain.html','newbrain-native-adam-candidate-2026-11-01'],['kira-world-avatar-builder.html','avatar-builder-profile-fields-2026-11-01']])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="'+id+'"'),'New status section missing '+id);
const priorOct315=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-31-5.json'),'utf8'));
assert.equal(iris.validate(priorOct315),priorOct315,'Prior immutable Oct31.5 reviewed pack remains valid');
for(const x of ['LATEST NOV01 RETRIEVAL ONLY','800 calls','34/37','23/37','0/37','23/26','11/11','Original12 accepted 2/12'])assert.ok(priorNov111.projects.find(p=>p.id==='newbrain').status.includes(x),'Missing Nov1 result '+x);
assert.equal(priorNov111.projects.find(p=>p.id==='newbrain').source,'updates.html#kira-world-hardware-and-worldbuilding-2026-11-08');
for(const [page,anchor] of [['newbrain.html','newbrain-opt-in-context-selection-2026-11-01'],['updates.html','newbrain-historical-context-selection-2026-11-01'],['reports/newbrain-opt-in-historical-context-2026-11-01.html','historical-context-qualification']])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="'+anchor+'"'),'Missing Nov1 anchor '+page);
// The picture timeline uses a new Nov 6.3 cache key for the two new V68 research milestones.
assert.ok(fs.readFileSync(path.join(docs,'progress.html'),'utf8').includes('labs-data.js?v=2026-12-29.1'));
const priorOct314=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-31-4.json'),'utf8'));
assert.equal(iris.validate(priorOct314),priorOct314,'Preserve prior Oct31.4 immutable public pack');
for(const q of ['LATEST OCT31 EXECUTED MEMORY RETRIEVAL','25/30','0/30','24/30','Original12 accepted 2/12'])assert.ok(priorNov111.projects.find(p=>p.id==='newbrain').status.includes(q),'Missing latest retrieval result '+q);
for(const q of ['LATEST OCT31 EXECUTED ORIGINAL CONNECTED BODY','45,528','68 rest bones','REJECTED','UNRUN'])assert.ok(data.projects.find(p=>p.id==='avatar-body').status.includes(q),'Missing newest body review '+q);
for(const [page,anchor] of [['newbrain.html','newbrain-memory-retrieval-baseline-2026-10-31'],['kira-world-avatar-builder.html','avatar-builder-connected-neutral-body-review-2026-10-31'],['updates.html','newbrain-memory-and-avatar-body-2026-10-31'],['reports/newbrain-memory-retrieval-baseline-2026-10-31.html','retrieval-baseline'],['reports/avatar-connected-neutral-body-review-2026-10-31.html','body-rejection']])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="'+anchor+'"'),'Missing latest page anchor '+page);
const priorOct313=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-31-3.json'),'utf8'));
assert.equal(iris.validate(priorOct313),priorOct313,'Preserve prior Oct31.3 A116 and Source112 immutable pack');
for(const q of ['LATEST OCT31 NATIVE API AGREEMENT','TWO-RESTORE','ZERO updates','UNSCORED','Original12 remains 2/12'])assert.ok(priorNov111.projects.find(p=>p.id==='newbrain').status.includes(q),'Missing Oct31 API result '+q);
for(const q of ['LATEST OCT31 MOTION SOFTWARE','22/22 PURE SOFTWARE','NO actual body','No measured animation'])assert.ok(data.projects.find(p=>p.id==='avatar-body').status.includes(q),'Missing Oct31 software motion result '+q);
for(const [page,anchor] of [['newbrain.html','newbrain-native-api-agreement-2026-10-31'],['kira-world-avatar-builder.html','avatar-builder-motion-library-2026-10-31'],['updates.html','avatar-motion-and-newbrain-native-agreement-2026-10-31'],['reports/avatar-motion-software-boundary-2026-10-31.html','software-tests'],['reports/newbrain-native-api-path-agreement-2026-10-31.html','two-restores']])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="'+anchor+'"'),'Missing newly reviewed public anchor '+page);
const priorOct312=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-31-2.json'),'utf8'));assert.equal(iris.validate(priorOct312),priorOct312,'Preserve prior reviewed A108/Source109 release');
const priorOct311=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-31-1.json'),'utf8'));assert.equal(iris.validate(priorOct311),priorOct311,'Preserve prior Oct31.1 pack with original A108/Source109 findings');
const priorOct306=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-30-6.json'),'utf8'));assert.equal(iris.validate(priorOct306),priorOct306,'Preserve Oct30.6 A98 archive');
for(const q of ['LATEST OCT31 A108','rank 77','Original12 2/12'])assert.ok(priorOct312.projects.find(p=>p.id==='newbrain').status.includes(q),'Preserved A108 reviewed fact '+q);
for(const q of ['LATEST OCT31 A116','17','Zero nominations','Original12 accepted 2/12'])assert.ok(priorNov111.projects.find(p=>p.id==='newbrain').status.includes(q),'New A116 preexecution research missing '+q);
for(const q of ['LATEST OCT31 SOURCE109','UNRUN','128-point'])assert.ok(priorOct312.projects.find(p=>p.id==='avatar-body').status.includes(q),'Preserved Source109 fact '+q);
for(const q of ['LATEST OCT31 AVATAR SOURCE112','SIX','UNRUN','140,000'])assert.ok((data.projects.find(p=>p.id==='avatar-body').status+' '+data.projects.find(p=>p.id==='avatar-body').technical).includes(q),'New Source112 unrun camera note missing '+q);
for(const [page,anchor] of [['newbrain.html','newbrain-single-reply-a108-2026-10-31'],['kira-world-avatar-builder.html','avatar-builder-connected-head-torso-source109-2026-10-31'],['updates.html','newbrain-a108-first-token-2026-10-31'],['updates.html','avatar-source109-2026-10-31'],['reports/newbrain-native-reply-diagnostic-a108-2026-10-31.html','measured-diagnostic'],['reports/avatar-connected-head-torso-source109-2026-10-31.html','design']])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="'+anchor+'"'),'Missing published anchor '+page+'#'+anchor);
const priorOct305=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-30-5.json'),'utf8'));
assert.equal(iris.validate(priorOct305),priorOct305,'Preserve historical A94 evidence');
const priorOct304=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-30-4.json'),'utf8'));assert.equal(iris.validate(priorOct304),priorOct304,'Preserve A87/A92 report and 20/20 restart result');
const priorOct303=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-30-3.json'),'utf8'));
assert.equal(iris.validate(priorOct303),priorOct303,'Preserve immutable A75 review');
for(const [pagePath,anchor] of [['newbrain.html','newbrain-word-study-a87-a92-2026-10-30'],['updates.html','newbrain-word-study-a87-a92-2026-10-30'],['reports/newbrain-word-study-a87-a92-2026-10-30.html','results']])assert.ok(fs.readFileSync(path.join(docs,pagePath),'utf8').includes('id="'+anchor+'"'),'Missing A87 evidence anchor '+pagePath);
const priorOct302=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-30-2.json'),'utf8'));assert.equal(iris.validate(priorOct302),priorOct302,'Preserve measured Source72 software qualification');
const priorOct301=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-30-1.json'),'utf8'));
assert.equal(iris.validate(priorOct301),priorOct301,'Preserve prior October 30 original-core greeting review');
assert.equal(priorOct301.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-conversation-interface-2026-10-30');
const priorOct293=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-29-3.json'),'utf8'));assert.equal(iris.validate(priorOct293),priorOct293,'Preserved Oct29.3 measured A62/A60 review');
const priorOct292=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-29-2.json'),'utf8'));assert.equal(iris.validate(priorOct292),priorOct292,'Previous Oct29.2 archive/camera notes retained');
const priorOct291=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-29-1.json'),'utf8'));assert.equal(iris.validate(priorOct291),priorOct291,'Previous October 29.1 review remains valid');
const priorOct285=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-28-5.json'),'utf8'));assert.equal(iris.validate(priorOct285),priorOct285,'Previous October 28.5 review remains valid');
for(const fact of ['65 checks','6,324 vertices','nine measured','Seven female torso calls UNRUN'])assert.ok(priorOct285.projects.find(p=>p.id==='avatar-body').status.includes(fact),'Preserved October 28 body finding: '+fact);
for(const s of ['11/12','4/12','2 previously correct abstention controls lost','candidate NOT adopted'])assert.ok(priorOct285.projects.find(p=>p.id==='newbrain').status.includes(s),'Preserved verified Oct 27–28 outcome '+s);
for(const score of ['23/24','7/24','43/48','17 additional','288/288'])assert.ok(priorOct285.projects.find(p=>p.id==='newbrain').status.includes(score),'Preserved verified NB14 result '+score);
for(const id of ['world','avatar-body','evelyn'])assert.ok(data.projects.find(p=>p.id===id).evidence.includes('fundraising-film.html'),'Fundraising film must be covered by Iris: '+id);
const previousIris=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-27-1.json'),'utf8'));assert.equal(iris.validate(previousIris),previousIris,'Prior Oct27 knowledge must remain valid');
const priorOct284=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-28-4.json'),'utf8'));assert.equal(iris.validate(priorOct284),priorOct284,'Prior October 28.4 founder education and project notes retained');
const priorOct283=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-28-3.json'),'utf8'));assert.equal(iris.validate(priorOct283),priorOct283,'Prior October 28.3 knowledge retained');
const priorOct282=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-28-2.json'),'utf8'));assert.equal(iris.validate(priorOct282),priorOct282,'Prior October 28.2 knowledge retained');
const previousOct28=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-28-1.json'),'utf8'));assert.equal(iris.validate(previousOct28),previousOct28,'Prior Oct28.1 notes retained');
const knowledge={topics:[],sources:{},public_packs:null};
iris.prepare(knowledge,data);
const arcadeAnswer=iris.answer(knowledge,'Where can I play Circuitbound The Lantern Siege?','',[],null);
assert.equal(arcadeAnswer.id,'arcade');
assert.match(arcadeAnswer.answer,/https:\/\/kiralabs\.org\/arcade\/circuitbound\//);
const arcadeLimits=iris.answer(knowledge,'Does Circuitbound run NewBrain?','',[],null);
assert.equal(arcadeLimits.id,'arcade');
assert.match(arcadeLimits.answer,/not an autonomous NewBrain/i);
const ask=(q)=>{const response=iris.answer(knowledge,q,'',[],null);assert.ok(response&&response.answer,'No reviewed answer: '+q);return response;};

const v66Direct=ask('Where can I watch the Louvre V66 walkthrough, and is it a real museum reconstruction?');
assert.equal(v66Direct.id,'world');
assert.equal(v66Direct.facet,'public-video');
assert.match(v66Direct.answer,/kira-world-notebook\.html#louvre-walk-v66/);
assert.match(v66Direct.answer,/not footage from the real Louvre/);
assert.deepEqual(v66Direct.sources,['iris-current-world']);
const v66Overview=ask('What is the Louvre V66 walkthrough?');
assert.equal(v66Overview.facet,'public-video');
assert.match(v66Overview.answer,/not a publicly playable world/);


// Historical behavior is checked against its immutable November 11 context; the new pack answers latest results.
const historicalKnowledge={topics:[],sources:{},public_packs:null};
iris.prepare(historicalKnowledge,priorNov111);
const historicalAsk=q=>{const r=iris.answer(historicalKnowledge,q,'',[],null);assert.ok(r?.answer,'No archived answer: '+q);return r;};
const currentReadout=historicalAsk('What did the November 2 NewBrain content-state readout prove, and did Original12 improve?');
assert.equal(currentReadout.id,'newbrain');
assert.ok(['status','compound'].includes(currentReadout.facet));
assert.match(currentReadout.answer,/LATEST NOV02 SOURCE/);
assert.match(currentReadout.answer,/Original12 accepted 2\/12/);
const currentBody=ask('Was a full Evelyn body accepted on November 2, or just the Avatar Builder workspace launcher checked?');
assert.match(currentBody.answer,/LATEST NOV02 WORKSPACE/);
assert.match(currentBody.answer,/No new original body/);

const directA108=historicalAsk('What did NewBrain A108 establish, and did Original12 improve?');
assert.equal(directA108.id,'newbrain');assert.equal(directA108.facet,'status');assert.match(directA108.answer,/rank 77/);assert.match(directA108.answer,/Original12(?: accepted)? 2\/12/);
const directSource109=ask('Is the Source109 head torso connected body finished?');
assert.equal(directSource109.id,'avatar-body');assert.equal(directSource109.facet,'status');assert.match(directSource109.answer,/UNRUN/);
const edu=ask('What degree does Robert McMurrer have?');
assert.equal(edu.id,'robert');assert.equal(edu.facet,'education');
for(const fact of ['Bachelor of Science in Business','Marketing Certificate','University of Phoenix','March 2020'])assert.ok(edu.answer.includes(fact),'Founder education detail missing: '+fact);
assert.deepEqual(edu.sources,['iris-founder-education']);
const school=ask('Where did the Kira Labs founder attend university?');assert.equal(school.id,'robert');assert.ok(school.answer.includes('University of Phoenix'));
const followEdu=iris.answer(knowledge,'And his education?','robert',[],null);assert.equal(followEdu?.facet,'education');
const mistaken=iris.answer(knowledge,'What degree does Evelyn have?','',[],null);assert.notEqual(mistaken?.facet,'education','Must not attribute founder degree to Evelyn');
assert.equal(data.founder_education.source,'about.html#education');
assert.ok(fs.readFileSync(path.join(docs,'about.html'),'utf8').includes('id="education"'));
const founderKnowledge={topics:[{id:'robert',answer:'Robert founded Kira Labs.',sources:['about']}],sources:{about:{label:'About Robert',url:'about.html'}},bio:{short:'Robert founded Kira Labs.',expanded:'Robert founded Kira Labs.'},public_packs:null};
iris.prepare(founderKnowledge,data);
assert.ok(founderKnowledge.bio.short.includes('Bachelor of Science in Business'));
assert.ok(founderKnowledge.topics[0].answer.includes('undergraduate Marketing Certificate'));
const books=ask("What books are in Evelyn Hart's starter library?");
assert.equal(books.id,'evelyn');assert.equal(books.facet,'evidence');
for(const title of ['Dive into Deep Learning','Think Python','Think Bayes','The Time Machine','Frankenstein','Etiquette','Pride and Prejudice','Dracula','Notes on Nursing','Ada Lovelace'])assert.ok(books.answer.includes(title),title+' missing');
assert.ok(books.answer.includes('not read or released'));
const nb=ask('What are the latest NewBrain test results?');
assert.equal(nb.id,'newbrain');assert.equal(nb.facet,'status');
for(const q of ['OCTOBER 29','Actual47','Actual49','Actual51','Actual52','0/10 factual','1/12','2/12','UNRUN','checkpoint NOT adopted'])assert.ok(priorOct293.projects.find(p=>p.id==='newbrain').status.includes(q),'Preserved Oct29 previous NewBrain review '+q);
assert.ok(nb.sources.includes('iris-current-newbrain'));
assert.equal(priorNov111.projects.find(p=>p.id==='newbrain').source,'updates.html#kira-world-hardware-and-worldbuilding-2026-11-08');assert.equal(data.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-original-v2-review-2026-11-09');
assert.equal(priorOct313.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-a116-practice-eligibility-2026-10-31');assert.equal(priorOct313.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-builder-camera-source112-2026-10-31');
assert.equal(priorOct312.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-single-reply-a108-2026-10-31');assert.equal(priorOct312.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-builder-connected-head-torso-source109-2026-10-31');
assert.equal(priorOct305.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-continuation-a94-2026-10-30');
assert.equal(priorOct304.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-word-study-a87-a92-2026-10-30');
for(const q of ['LATEST OCT30 A94','501 tokens','256-token','No limit relaxation','UNRUN','2/12'])assert.ok(priorOct305.projects.find(p=>p.id==='newbrain').status.includes(q),'Archived A94 status missing '+q);
for(const q of ['LATEST OCT30 A98','22/22','29,977','265','A101','A103','UNRUN','0/6','20/20','2/12'])assert.ok(priorOct312.projects.find(p=>p.id==='newbrain').status.includes(q),'Preserved A98 outcome/limits '+q);
assert.equal(priorOct303.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-word-lesson-a75-2026-10-30');
assert.equal(priorOct302.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-open-language-source72-2026-10-30');
for(const q of ['LATEST OCT30 A87/A92','128 fixed','0/5 to 2/5','0/6','0/1','2/2 to 0/2','3/20','20/20','Source93','UNRUN','2/12'])assert.ok(priorOct304.projects.find(p=>p.id==='newbrain').status.includes(q),'Archived A87/A92 review missing '+q);
for(const q of ['LATEST OCT30 A75','300-vocabulary-entry','32,812','16 fixed FULL','0/3','0/1 to 1/1','9 fixed','19 total','2/12'])assert.ok(priorOct303.projects.find(p=>p.id==='newbrain').status.includes(q),'Preserved A75 archive missing '+q);
for(const q of ['SOURCE72 SOFTWARE QUALIFICATION','six software assertion groups','Original12 remains 2/12','no real conversation'])assert.ok(priorOct302.projects.find(p=>p.id==='newbrain').status.toLowerCase().includes(q.toLowerCase()),'Preserved Source72 status '+q);
for(const [pagePath,anchor] of [['newbrain.html','newbrain-open-language-source72-2026-10-30'],['updates.html','newbrain-source72-software-2026-10-30'],['reports/newbrain-language-source72-2026-10-30.html','software-qualification']])assert.ok(fs.readFileSync(path.join(docs,pagePath),'utf8').includes('id="'+anchor+'"'),'Source72 evidence anchor missing '+pagePath);
assert.equal(priorOct293.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-typed-input-host-2026-10-29');
for(const q of ['ACTUAL71','one generate','42-token','five whitespace-separated','73 software','46 expected','2/12','not a cognitive understanding score'])assert.ok(priorOct302.projects.find(p=>p.id==='newbrain').status.includes(q),'Preserved Oct30 original input rejection '+q);
assert.equal(priorOct292.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-diagnostic-custody-2026-10-29');
for(const q of ['LATEST A62','58 rejection','384 updates','108','216','122,485,745','host identity','scorer NEVER ran','Source63','UNRUN','2/12'])assert.ok(priorOct293.projects.find(p=>p.id==='newbrain').status.includes(q),'Preserved A62 unscored finding '+q);
assert.equal(priorOct291.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-mathematics-and-learning-2026-10-29');
for(const q of ['Actual53','Actual57','136 MiB','Source58','UNRUN','NO qualified answer set'])assert.ok(priorOct293.projects.find(p=>p.id==='newbrain').status.includes(q),'Preserved prior incomplete attempts '+q);
const historicalNB=priorOct285.projects.find(p=>p.id==='newbrain').status;
for(const q of ['6/12','10/24','23/24','43/48','11/12','candidate NOT adopted','17 additional','540','324','2/3','3/3','105/105','30/105','20 generations','UNSCORED','freshness guard','84,826','105-case','312,524','192/192','33/48','30/48'])assert.ok(historicalNB.includes(q),'Preserved earlier learning detail '+q);
const creators=ask('How does the Temporary AI Creator work?');
assert.equal(creators.id,'temporary-creator');assert.match(creators.answer,/Avatar Builder/);assert.match(creators.answer,/current generator/);
const renamed=ask('Why was Temporary Creator renamed Person Creator on October 24?');
assert.equal(renamed.id,'temporary-creator');
assert.equal(renamed.title.startsWith('Person Creator'),true);
assert.match(renamed.answer,/October 24, 2026/);
assert.match(renamed.answer,/not every person/i);
const newTitle=ask('What is Person Creator?');assert.equal(newTitle.id,'temporary-creator');assert.match(newTitle.answer,/not a working one-click/);
const prior24=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-24-1.json'),'utf8'));
assert.equal(iris.validate(prior24),prior24,'Previous October 24 project pack must remain valid');
const movies=ask('What movies and TV shows might Evelyn Hart discuss?');
assert.equal(movies.id,'evelyn');assert.equal(movies.facet,'how');assert.match(movies.answer,/Star Trek/);assert.match(movies.answer,/not watched/);
const body=ask('What is the latest Avatar Builder status?');
assert.equal(body.id,'avatar-body');assert.equal(body.facet,'status');
for(const q of ['OCTOBER 29','A45','A44','16,385 vertices','14 matched inspection images','174 localized','176 locked','REJECTED','UNRUN'])assert.ok(priorOct312.projects.find(p=>p.id==='avatar-body').status.includes(q),'Preserved A44/A45 review '+q);
assert.equal(priorOct306.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-builder-reference-bounds-2026-10-29');
assert.equal(priorOct292.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-builder-camera-transport-source-2026-10-29');
for(const q of ['LATEST A60','16,385','3,086','eight camera','12 mm','24 mm','Source61','Source63','UNRUN'])assert.ok(priorOct312.projects.find(p=>p.id==='avatar-body').status.includes(q),'Preserved A60 constraints '+q);
assert.equal(priorOct291.projects.find(p=>p.id==='avatar-body').source,'kira-world-avatar-builder.html#avatar-builder-a44-a45-2026-10-29');
for(const q of ['LATER OCTOBER 29','Camera-transport','UNRUN','No new anatomical geometry'])assert.ok(priorOct312.projects.find(p=>p.id==='avatar-body').status.includes(q),'Preserved older camera source '+q);
const historicalBody=priorOct285.projects.find(p=>p.id==='avatar-body').status;
for(const q of ['V9','V10','34 ordinary software methods','217','473','REJECTED','failed strict side camera','163-bone','13/28','38 facial observations','23/23','18 actual Blender static','unqualified','A15','12 actual inspected','16,385','6,324'])assert.ok(historicalBody.includes(q),'Preserved earlier body evidence '+q);
const approvedVoice=ask("Has Evelyn Hart's original voice been approved?");assert.equal(approvedVoice.id,'evelyn');assert.match(approvedVoice.answer,/approved/i);assert.match(approvedVoice.answer,/3.04/);
const prior265=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-26-5.json'),'utf8'));assert.equal(iris.validate(prior265),prior265,'Preserve previous pinned October 26.5 knowledge pack');
const prior264=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-26-4.json'),'utf8'));assert.equal(iris.validate(prior264),prior264,'Prior October 26.4 Iris pack still validates');
const prior262=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-26-2.json'),'utf8'));assert.equal(iris.validate(prior262),prior262,'Original October 26.2 pack valid');
const prior26=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-26-1.json'),'utf8'));assert.equal(iris.validate(prior26),prior26,'Earlier October 26 Iris pack should remain valid');
const priorVoicePack=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-24-2.json'),'utf8'));assert.equal(iris.validate(priorVoicePack),priorVoicePack);
const evelyn=ask('What is the current status of Evelyn Hart?');assert.equal(evelyn.id,'evelyn');assert.ok(evelyn.answer.includes('public'));assert.match(evelyn.answer,/58\.125/);assert.ok(evelyn.answer.includes('30-title library'));
const old=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-21-3.json'),'utf8'));assert.equal(iris.validate(old),old,'Preserved historical pack must remain valid');
const last4=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-23-4.json'),'utf8'));assert.equal(iris.validate(last4),last4,'October 23 historical pack must remain valid');
const last3=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-23-3.json'),'utf8'));assert.equal(iris.validate(last3),last3,'Preserved previous numerical-planning pack must remain valid');
const last23=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-23-2.json'),'utf8'));assert.equal(iris.validate(last23),last23,'Preserved previous October 23 pack must remain valid');
const previous22=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-22-3.json'),'utf8'));assert.equal(iris.validate(previous22),previous22,'Preserved 30-book October 22 pack must remain valid');
const previous=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-22-1.json'),'utf8'));assert.equal(iris.validate(previous),previous,'Preserved 22-book pack must remain valid');
assert.ok(fs.readFileSync(path.join(docs,'kira-world-avatar-builder.html'),'utf8').includes('id="avatar-builder-original-eye-2026-10-26"'));
for(const project of data.projects){const source=project.source.split('#')[0];assert.ok(fs.existsSync(path.join(docs,source)),'Missing public linked source '+source);}
assert.ok(moduleCode.includes('LEGACY_SOURCE'),'Historic project pack support missing');
const chatScript=fs.readFileSync(path.join(docs,'iris-chat-ui.js'),'utf8');
assert.ok(irisPage.includes('id="iris-chat-transcript"')&&irisPage.includes('iris-chat-ui.js')&&irisPage.includes('iris-chat-ui.css'));
assert.ok(chatScript.includes('MutationObserver')&&chatScript.includes("addMessage('iris'"));

for(const q of ['NB15','NB16','9/24','7/24','8/24','2/12'])assert.ok(priorOct284.projects.find(p=>p.id==='newbrain').status.includes(q),'Preserved historical Oct 27 NB check '+q);
for(const q of ['routing projection exactly zero','routing-only training','1/12','2/12','global','full adaptation'])assert.ok((priorOct285.projects.find(p=>p.id==='newbrain').status+' '+priorOct285.projects.find(p=>p.id==='newbrain').technical).includes(q),'Preserved Oct28 routing result '+q);
for(const q of ['14 saved fixed inspection views','3,086 vertices','8 targeted checks','REJECTED'])assert.ok(priorOct285.projects.find(p=>p.id==='avatar-body').status.includes(q),'Preserved Oct28 A41 result '+q);
for(const [f,anchor] of [
 ['newbrain.html','newbrain-mathematics-and-learning-2026-10-29'],
 ['kira-world-avatar-builder.html','avatar-builder-a44-a45-2026-10-29'],
 ['updates.html','newbrain-avatar-results-2026-10-29']]){
 assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+anchor+'"'),'Missing October29 measured web section '+f);
}
for(const [pagePath,id] of [['newbrain.html','newbrain-diagnostic-custody-2026-10-29'],['kira-world-avatar-builder.html','avatar-builder-camera-transport-source-2026-10-29'],['updates.html','newbrain-evidence-archive-2026-10-29']])assert.ok(fs.readFileSync(path.join(docs,pagePath),'utf8').includes('id="'+id+'"'),'Missing later Oct29 engineering note '+pagePath);
for(const [pagePath,id] of [['newbrain.html','newbrain-typed-input-host-2026-10-29'],['kira-world-avatar-builder.html','avatar-builder-reference-bounds-2026-10-29'],['updates.html','newbrain-avatar-late-2026-10-29']])assert.ok(fs.readFileSync(path.join(docs,pagePath),'utf8').includes('id="'+id+'"'),'Missing latest verified October29 note '+pagePath);
for(const [pagePath,anchor] of [['newbrain.html','newbrain-word-lesson-a75-2026-10-30'],['updates.html','newbrain-word-lesson-a75-2026-10-30'],['reports/newbrain-word-lesson-a75-2026-10-30.html','answers']])assert.ok(fs.readFileSync(path.join(docs,pagePath),'utf8').includes('id="'+anchor+'"'),'Missing reviewed A75 report section '+pagePath);
for(const [pagePath,anchor] of [['newbrain.html','newbrain-continuation-a94-2026-10-30'],['updates.html','newbrain-continuation-a94-2026-10-30']])assert.ok(fs.readFileSync(path.join(docs,pagePath),'utf8').includes('id="'+anchor+'"'),'A94 input extent report missing '+pagePath);
for(const [pagePath,anchor] of [['newbrain.html','newbrain-continuing-lesson-a98-2026-10-30'],['updates.html','newbrain-continuing-lessons-a98-2026-10-30'],['reports/newbrain-continuing-lesson-a98-2026-10-30.html','software-results'],['reports/newbrain-continuing-lesson-a98-2026-10-30.html','later-entry']])assert.ok(fs.readFileSync(path.join(docs,pagePath),'utf8').includes('id="'+anchor+'"'),'Missing A98 public anchor '+pagePath+'#'+anchor);
for(const [pagePath,fragment] of [['newbrain.html','newbrain-a116-practice-eligibility-2026-10-31'],['kira-world-avatar-builder.html','avatar-builder-camera-source112-2026-10-31'],['updates.html','newbrain-avatar-a116-source112-2026-10-31']])assert.ok(fs.readFileSync(path.join(docs,pagePath),'utf8').includes('id="'+fragment+'"'),'Missing dated A116/Source112 engineering update '+pagePath);
const timelineText=fs.readFileSync(path.join(docs,'labs-data.js'),'utf8');
for(const id of ['newbrain-six-group-rehearsal-2026-11-05','avatar-head-v7-clearance-2026-11-05']){
 assert.ok(timelineText.includes('"id": "'+id+'"'),'Current picture timeline missing '+id);
 assert.ok(datedProgress.milestones.some(m=>m.id===id),'Current progress timeline missing '+id);
}
assert.ok(timelineText.includes('"prepared_on": "2026-12-29"'),'Current picture timeline review date missing');
for(const id of ['newbrain-content-readout-boundary-2026-11-02','avatar-workspace-identity-2026-11-02'])assert.ok(timelineText.includes('"id": "'+id+'"'),'Nov2 picture timeline milestone missing: '+id);
const timelineData=JSON.parse(timelineText.replace(/^[\s\S]*?window\.KIRA_LABS_TIMELINE\s*=\s*/,'').replace(/;\s*$/,''));
assert.equal(timelineData.prepared_on,'2026-12-29');
for(const id of ['newbrain-v3-closed-negative-2026-11-05','avatar-v12-head-v9-body-failed-2026-11-05'])assert.equal(timelineData.milestones.find(m=>m.id===id)?.date,'2026-11-05','Missing Nov5 picture milestone '+id);
for(const id of ['newbrain-v9-fixed-study-failed-2026-11-04','avatar-v11-rejected-body-v7-2026-11-04'])assert.equal(timelineData.milestones.find(m=>m.id===id)?.date,'2026-11-04','Missing Nov4 picture milestone '+id);
for(const id of ['newbrain-content-mean-qualification-failed-2026-11-02','newbrain-content-readout-boundary-2026-11-02','avatar-workspace-identity-2026-11-02']){
 assert.equal(timelineData.milestones.find(m=>m.id===id)?.date,'2026-11-02','Missing dated milestone '+id);
}
assert.match(timelineData.milestones.find(m=>m.id==='newbrain-content-readout-boundary-2026-11-02').boundary,/does not prove semantic understanding/);
assert.match(timelineData.milestones.find(m=>m.id==='avatar-workspace-identity-2026-11-02').boundary,/not proof/);
assert.match(timelineData.milestones.find(m=>m.id==='newbrain-content-mean-qualification-failed-2026-11-02').body,/216 genuine teaching updates/);

const progress=JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8'));
assert.equal(progress.reviewed_on,'2026-12-30');
for(const milestone of ['avatar-motion-software-2026-10-31','newbrain-native-api-agreement-2026-10-31','newbrain-a108-native-reply-diagnostic-2026-10-31','avatar-source109-connection-2026-10-31'])assert.ok(progress.milestones.some(m=>m.id===milestone),'Missing Oct31 milestone '+milestone);
assert.ok(progress.milestones.some(m=>m.id==='newbrain-continuing-lesson-a98-persistence-2026-10-30'),'A98 timeline entry missing');
assert.ok(progress.milestones.some(m=>m.id==='newbrain-word-study-a87-a92-2026-10-30'),'A87/A92 dated milestone missing');
assert.ok(progress.milestones.some(m=>m.id==='newbrain-word-lesson-a75-restart-2026-10-30'),'A75 measured result missing on timeline');
for(const milestone of ['newbrain-routing-math-and-answer-tests-2026-10-29','avatar-builder-original-a44-a45-2026-10-29'])assert.ok(progress.milestones.some(m=>m.id===milestone),'Missing October29 Lab Timeline milestone '+milestone);
for(const milestone of ['newbrain-actual62-216-outputs-unscored-2026-10-29','avatar-reference-a60-constraint-rejection-2026-10-29'])assert.ok(progress.milestones.some(m=>m.id===milestone),'Missing evening actual evidence on timeline '+milestone);
assert.ok(progress.milestones.some(m=>m.id==='newbrain-ordinary-conversation-gate-2026-10-30'),'Missing October 30 ordinary input diagnostic on timeline');
for(const [pagePath,anchor] of [['newbrain.html','newbrain-conversation-interface-2026-10-30'],['updates.html','newbrain-ordinary-greeting-2026-10-30']])assert.ok(fs.readFileSync(path.join(docs,pagePath),'utf8').includes('id="'+anchor+'"'),'October30 evidence page missing '+pagePath);
for(const f of ['docs/newbrain.html','docs/kira-world-avatar-builder.html','docs/updates.html']){
 const content=fs.readFileSync(path.join(__dirname,'..',f),'utf8');
 assert.ok(content.includes('newbrain-routing-retention-2026-10-28')||content.includes('avatar-builder-a41-2026-10-28')||content.includes('newbrain-avatar-a41-review-2026-10-28'),f+' missing latest documented results');
}

for(const q of ['A16','31 head','three ear','26.48','128-point','UNBOUND'])assert.ok(previousOct28.projects.find(p=>p.id==='avatar-body').status.includes(q),'Preserved Oct 27 A16 history check '+q);
for(const q of ['full-sequence','NOT runtime-ready','NOT run'])assert.ok(priorOct285.projects.find(p=>p.id==='newbrain').status.includes(q),'Preserved source-only NewBrain qualifier: '+q);
for(const q of ['chin projection','submental floor','NOT run'])assert.ok(priorOct285.projects.find(p=>p.id==='avatar-body').status.includes(q),'Preserved unrun Avatar Builder source: '+q);
assert.ok(fs.readFileSync(path.join(docs,'updates.html'),'utf8').includes('id="next-original-core-and-head-candidates-2026-10-28"'));
const old266=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-10-26-6.json'),'utf8'));
assert.equal(iris.validate(old266),old266,'Oct 26.6 historical Iris pack remains valid');
for(const f of ['newbrain-transfer-replay-2026-10-27.html','avatar-head-ear-a16-2026-10-27.html'])assert.ok(fs.existsSync(path.join(docs,'reports',f)));
assert.ok(fs.readFileSync(path.join(docs,'newbrain.html'),'utf8').includes('id="newbrain-nb15-nb16-2026-10-27"'));
assert.ok(fs.readFileSync(path.join(docs,'kira-world-avatar-builder.html'),'utf8').includes('id="avatar-builder-a16-2026-10-27"'));

/* Current floating/full-page Iris contact instructions must not refer to a nearby form.
   Only the Contact page has that form. */
const contactPolicyNov1=require('../docs/iris-policy.js');
const contactKnowledgeNov1={topics:[],sources:{'iris-contact':{label:'Send Robert a message',url:'contact.html#direct-contact'}},iris_projects:{projects:[]}};
const contactReplyNov1=contactPolicyNov1.wrap({enrich:()=>({title:'Fallback',answer:'Fallback',sources:[]})},null)
  .enrich(contactKnowledgeNov1,'Send Robert a message','',[],null);
assert.equal(contactReplyNov1.title,'Send Robert a message');
assert.match(contactReplyNov1.answer,/Contact page/);
assert.match(contactReplyNov1.answer,/select “Send Robert a message”/);
assert.match(contactReplyNov1.answer,/not sent to Robert/);
assert.doesNotMatch(contactReplyNov1.answer,/beside this guide|next to (?:Iris|this guide)/i);
assert.deepEqual(contactReplyNov1.sources,['iris-contact']);
assert.ok(irisPage.includes('iris-policy.js?v=2026-11-01.2'));
assert.ok(irisPage.includes('href="contact.html#direct-contact"'));
assert.ok(fs.readFileSync(path.join(docs,'contact.html'),'utf8').includes('id="direct-contact"'));

/* NewBrain page visual-regression safety, November 6: real page, not mockup. */
const newBrainVisualHtml=fs.readFileSync(path.join(docs,'newbrain.html'),'utf8');
const newBrainVisualCss=fs.readFileSync(path.join(docs,'newbrain-redesign.css'),'utf8');
assert.ok(newBrainVisualHtml.includes('newbrain-redesign.css?v=2026-11-06.1'),'Visual stylesheet missing');
for(const anchor of ['nb-viz-features-heading','nb-viz-architecture-heading','nb-viz-timeline-heading','nb-viz-evidence-heading','newbrain-research-records','newbrain-v3-closed-2026-11-05','newbrain-v9-closed-2026-11-04','roadmap']){
  assert.ok(newBrainVisualHtml.includes('id="'+anchor+'"'),'Missing NewBrain visual/historical section: '+anchor);
}
for(const asset of ['newbrain-wave-ribbons.svg','newbrain-learning-layers.svg','newbrain-multimodal-concept.svg','animations/newbrain-card.gif','animations/newbrain-concept.gif']){
  assert.ok(fs.existsSync(path.join(docs,'assets',asset)),'Missing NewBrain visual asset '+asset);
}
assert.ok((newBrainVisualHtml.match(/<section/g)||[]).length>60,'Older detailed NewBrain research sections were lost');
assert.ok(newBrainVisualHtml.includes('Original12'),'Original12 limitation missing');
assert.ok(newBrainVisualHtml.includes('including wrong answers')||newBrainVisualHtml.includes('including incorrect replies'),'Restart failure boundary missing');
assert.ok(newBrainVisualHtml.includes('not a fully operational integrated system'),'Diagram must not overclaim runtime');
assert.ok(newBrainVisualHtml.includes('labs.js?v=20261101-iris-float4'),'Ask Iris launcher removed');
assert.ok(newBrainVisualCss.includes('prefers-reduced-motion:reduce'),'Reduced-motion fallback missing');
assert.ok(newBrainVisualCss.includes('max-width:540px'),'Narrow-screen fallback missing');

console.log('Iris October 26 Person Creator checks passed: integrity, 12 project sources, 30-book and historical library titles, bubble chat markup, research boundaries, Creator, movie plans, and legacy notes');

// Nov 23.6: matched verifier, separate frozen diagnostic, and unrun source preparation.
assert.ok(fs.existsSync(path.join(docs,'knowledge/iris-projects-2026-11-23-5.json')));
for(const value of ['96 CUDA updates','55/200','150/200','85 of 140','ownership 20/20','borrowing 0/20','51/96','2/12'])assert.ok(nov23Source.status.includes(value),'Missing request verifier '+value);
for(const [file,anchor] of [['newbrain.html','newbrain-request-verifier-review-2026-11-23'],['updates.html','newbrain-request-verifier-review-2026-11-23'],['reports/newbrain-request-verifier-review-2026-11-23.html','fit'],['reports/newbrain-request-verifier-review-2026-11-23.html','compatibility'],['reports/newbrain-request-verifier-review-2026-11-23.html','crossed']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-request-verifier-review-2026-11-23"'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer.includes('55/200'));

// Nov23.7: storage, direct recall and likelihood are distinct tests.
assert.ok(fs.existsSync(path.join(docs,'knowledge/iris-projects-2026-11-23-6.json')));
for(const value of ['0/30','0/12','7/8','30/30','0/8','80/160','90/160','87/87','2/12'])assert.ok(nov23Source.status.includes(value),'Missing memory result '+value);
assert.ok(raw.length<205000,'Iris public pack exceeds loader cap');
for(const [file,anchor] of [['newbrain.html','newbrain-native-memory-recall-review-2026-11-23'],['updates.html','newbrain-native-memory-recall-review-2026-11-23'],['reports/newbrain-native-memory-recall-review-2026-11-23.html','storage'],['reports/newbrain-native-memory-recall-review-2026-11-23.html','likelihood'],['reports/newbrain-native-memory-recall-review-2026-11-23.html','scope'],['reports/newbrain-native-memory-recall-review-2026-11-23.html','limits']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-memory-recall-review-2026-11-23"'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer.includes('0/30'));

// November 24: independent scope, Native decoder, and application control findings.
assert.ok(fs.existsSync(path.join(docs,'knowledge/iris-projects-2026-11-23-7.json')));
const previousNov23=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-23-7.json'),'utf8'));
assert.equal(iris.validate(previousNov23),previousNov23);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),previousNov23.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['54/96','30/96','42/96','96/192','54/192','60/192','360/648','90/648','198/648','0/64','13/16','16/16','65/80','62/80','53/80','6/9 to 9/9','7/7','2/12'])assert.ok(nov23Source.status.includes(v),'November 24 scope/recall result missing '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-request-scope-review-2026-11-24'],['updates.html','newbrain-request-scope-review-2026-11-24'],['reports/newbrain-request-scope-review-2026-11-24.html','scope'],['reports/newbrain-request-scope-review-2026-11-24.html','decoder'],['reports/newbrain-request-scope-review-2026-11-24.html','application'],['reports/newbrain-request-scope-review-2026-11-24.html','diagnostics'],['reports/newbrain-request-scope-review-2026-11-24.html','limits']])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-request-scope-review-2026-11-24"'));
const scopeNov24=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(scopeNov24?.answer.includes('54/192')&&scopeNov24.answer.includes('Both failed')&&scopeNov24.answer.includes('Original12 remains 2/12'));

// Later Nov24: immutable prior pack and separate exact endpoint, copy, onset and lookup outcomes.
const priorNov24=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-24-1.json'),'utf8'));
assert.equal(iris.validate(priorNov24),priorNov24);
assert.equal(priorNov24.content_version,'2026-11-24.1');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov24.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['1/64 vs 0/64','63/64 vs 64/64','18/64 both','0/72','96/96','36/36 supported','60/60 abstentions','12/12 snapshots','2/12'])assert.ok(nov23Source.status.includes(v),'Missing later Nov24 metric '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-owner-endpoint-review-2026-11-24'],['updates.html','newbrain-native-owner-endpoint-review-2026-11-24'],...['endpoint','source','onset','declared','limits'].map(a=>['reports/newbrain-native-owner-endpoint-review-2026-11-24.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-owner-endpoint-review-2026-11-24"'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer.includes('63/64 vs 64/64'));

// Nov24 scoped ownership: separate matched trials, read-only audit, untrained prototype.
for(const n of ['41/128','58/128','199/256','167/256','6/64','15/64','52 previously correct','16/17','14 fabricated','2/12'])assert.ok(data.projects.find(p=>p.id==='newbrain').status.includes(n),'Scoped ownership evidence missing '+n);
assert.ok(fs.existsSync(path.join(docs,'knowledge/iris-projects-2026-11-24-2.json')));
for(const [file,anchor] of [['newbrain.html','newbrain-native-scoped-ownership-review-2026-11-24'],['updates.html','newbrain-native-scoped-ownership-review-2026-11-24'],...['trial','second','audit','prototype','limits'].map(a=>['reports/newbrain-native-scoped-ownership-review-2026-11-24.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-scoped-ownership-review-2026-11-24"'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer.includes('58/128'));

// Nov24.4 source-count and token admission are separate stages.
const priorCountPack=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-24-3.json'),'utf8'));
assert.equal(iris.validate(priorCountPack),priorCountPack);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorCountPack.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['52/128','43/128','149/256','164/256','208/256','242/256','768/768','1,232 actual calls','zero model forwards','2/12'])assert.ok(nov23Source.status.includes(v),'Missing source-count result '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-source-count-review-2026-11-24'],['updates.html','newbrain-native-source-count-review-2026-11-24'],...['trial','support','audit','preparation','limits'].map(a=>['reports/newbrain-native-source-count-review-2026-11-24.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-source-count-review-2026-11-24"'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer.includes('43/128'));

// Nov24.5 matched query readout and retrospective attribution.
const priorReadoutPack=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-24-4.json'),'utf8'));
assert.equal(iris.validate(priorReadoutPack),priorReadoutPack);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorReadoutPack.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['49/128','48/128','39/128','173/256','145/256','6,144','26/28','2/12'])assert.ok(nov23Source.status.includes(v));
for(const [file,anchor] of [['newbrain.html','newbrain-native-query-readout-review-2026-11-24'],['updates.html','newbrain-native-query-readout-review-2026-11-24'],...['trial','audit','verification','limits'].map(a=>['reports/newbrain-native-query-readout-review-2026-11-24.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-query-readout-review-2026-11-24"'));
assert.ok(iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer.includes('49/128'));

// Nov24.6: frozen held rank transfer is distinct from calibration and answer release.
const priorHeldPack=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-24-5.json'),'utf8'));
assert.equal(iris.validate(priorHeldPack),priorHeldPack);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorHeldPack.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['288/288','154/288','128/128','148/288','102/128','250/416','55/128','26 false copies','120 CUDA updates','2/12'])assert.ok(nov23Source.status.includes(v),'Held rank result missing '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-held-copy-ranking-review-2026-11-24'],['updates.html','newbrain-native-held-copy-ranking-review-2026-11-24'],...['held','calibration','support','limits'].map(a=>['reports/newbrain-native-held-copy-ranking-review-2026-11-24.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-held-copy-ranking-review-2026-11-24"'));
const heldRankAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(heldRankAnswer?.answer.includes('288/288')&&heldRankAnswer.answer.includes('148/288')&&heldRankAnswer.answer.includes('2/12'));

// November 25 matched readout and separate follow-up preparation.
const priorNov25=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-24-6.json'),'utf8'));
assert.equal(iris.validate(priorNov25),priorNov25);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov25.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['320/320','255/320','74/320','176/320','205/288','231/288','144','243/484','0/28','13 previously correct','27 correct abstentions','608 held','2/12'])assert.ok(nov23Source.status.includes(v),'Nov25 result missing '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-matched-query-support-review-2026-11-25'],['updates.html','newbrain-native-matched-query-support-review-2026-11-25'],...['held','fit','diagnosis','next','limits'].map(a=>['reports/newbrain-native-matched-query-support-review-2026-11-25.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-matched-query-support-review-2026-11-25"'));
const nov25Answer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(nov25Answer?.answer.includes('320/320')&&nov25Answer.answer.includes('176/320')&&nov25Answer.answer.includes('2/12'));

// Nov25.2: separate support experiments and input admission, not adoption.
const previousSupportPack=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-25-1.json'),'utf8'));
assert.equal(iris.validate(previousSupportPack),previousSupportPack);
assert.equal(previousSupportPack.content_version,'2026-11-25.1');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),previousSupportPack.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['273/320','278/288','279/288','251/320','250/320','264/288','266/288','117 missed','640/640','1,216/1,216','2/12'])assert.ok(nov23Source.status.includes(v),'Missing support calibration result '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-support-calibration-review-2026-11-25'],['updates.html','newbrain-native-support-calibration-review-2026-11-25'],...['weighting','agreement','diagnosis','next','limits'].map(a=>['reports/newbrain-native-support-calibration-review-2026-11-25.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-support-calibration-review-2026-11-25"'));
const supportCalibrationAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(supportCalibrationAnswer?.answer.includes('273/320')&&supportCalibrationAnswer.answer.includes('279/288')&&supportCalibrationAnswer.answer.includes('2/12'));

// Nov25.3: qualified bounded component, not model adoption; separate sensitivity bank.
const visiblePrior=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-25-2.json'),'utf8'));
assert.equal(iris.validate(visiblePrior),visiblePrior);
assert.equal(visiblePrior.content_version,'2026-11-25.2');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),visiblePrior.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['351/384','357/384','184/192','190/192','167/192','192/192','133/192','60/96','73/96','312/384','179/192','35/44','30/36','13/32','2/12'])assert.ok(nov23Source.status.includes(v),'Missing visible-record result '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-visible-record-review-2026-11-25'],['updates.html','newbrain-native-visible-record-review-2026-11-25'],...['comparison','retention','sensitivity','limits'].map(a=>['reports/newbrain-native-visible-record-review-2026-11-25.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-visible-record-review-2026-11-25"'));
const visibleAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(visibleAnswer?.answer.includes('357/384')&&visibleAnswer.answer.includes('190/192')&&visibleAnswer.answer.includes('2/12'));

// Nov25.4: bounded structured gates, separate failed free and ranking outputs.
const recordPrior=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-25-3.json'),'utf8'));
assert.equal(iris.validate(recordPrior),recordPrior);
assert.equal(recordPrior.content_version,'2026-11-25.3');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),recordPrior.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['344/576','385/576','358/576','351/576','96/96','54/96','170/240','138/240','0/32','92/128','0/128','78/112','2/12'])assert.ok(nov23Source.status.includes(v),'Missing record selection result '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-record-selection-review-2026-11-25'],['updates.html','newbrain-native-record-selection-review-2026-11-25'],...['components','ranking','free','limits'].map(a=>['reports/newbrain-native-record-selection-review-2026-11-25.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-record-selection-review-2026-11-25"'));
const recordAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(recordAnswer?.answer.includes('385/576')&&recordAnswer.answer.includes('54/96')&&recordAnswer.answer.includes('2/12'));

// Nov25.5: a bounded rank pass is not fresh transfer or prose learning.
const prosePrior=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-25-4.json'),'utf8'));
assert.equal(iris.validate(prosePrior),prosePrior);
assert.equal(prosePrior.content_version,'2026-11-25.4');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),prosePrior.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['240/240','172/240','120/240','150/240','56/56','0/48','78/112','1/112','2/112','0/24','2/12'])assert.ok(nov23Source.status.includes(v),'Missing prose transfer result '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-prose-transfer-review-2026-11-25'],['updates.html','newbrain-native-prose-transfer-review-2026-11-25'],...["decision","rank","support","prose","learning","limits"].map(a=>['reports/newbrain-native-prose-transfer-review-2026-11-25.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-prose-transfer-review-2026-11-25"'));
const proseAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(proseAnswer?.answer.includes('240/240')&&proseAnswer.answer.includes('120/240')&&proseAnswer.answer.includes('1/112')&&proseAnswer.answer.includes('2/12'));

// Nov25.6: matched rehearsal and separate evidence-role tests do not qualify.
const scopePrior=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-25-5.json'),'utf8'));
assert.equal(iris.validate(scopePrior),scopePrior);
assert.equal(scopePrior.content_version,'2026-11-25.5');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),scopePrior.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['62/112','66/112','0/48','0/24','257/288','269/288','2/72','7/72','zero model forwards','2/12'])assert.ok(nov23Source.status.includes(v),'Missing new scope result '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-prose-evidence-review-2026-11-25'],['updates.html','newbrain-native-prose-evidence-review-2026-11-25'],...['rehearsal','roles','status','limits'].map(a=>['reports/newbrain-native-prose-evidence-review-2026-11-25.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-prose-evidence-review-2026-11-25"'));
const scopeAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(scopeAnswer?.answer.includes('269/288')&&scopeAnswer.answer.includes('66/112')&&scopeAnswer.answer.includes('2/12'));

// Nov26.1: matched source-role research failed all adoption gates.
const rolePrior=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-25-6.json'),'utf8'));
assert.equal(iris.validate(rolePrior),rolePrior);
assert.equal(rolePrior.content_version,'2026-11-25.6');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),rolePrior.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['194/360','198/360','802/3168','1980/3168','1778/3168','1876/3168','0/144','83/432','86/432','2/12'])assert.ok(nov23Source.status.includes(v),'Missing source-role result '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-source-role-review-2026-11-26'],['updates.html','newbrain-native-source-role-review-2026-11-26'],...["confirmation","structure","diagnosis","weighting","limits"].map(a=>['reports/newbrain-native-source-role-review-2026-11-26.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-source-role-review-2026-11-26"'));
const roleAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(roleAnswer?.answer.includes('1876/3168')&&roleAnswer.answer.includes('0/144')&&roleAnswer.answer.includes('2/12'));

// Nov26.2: conditional ranking is not an ordinary answer or qualified recall.
const requestPrior=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-26-1.json'),'utf8'));
assert.equal(iris.validate(requestPrior),requestPrior);
assert.equal(requestPrior.content_version,'2026-11-26.1');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),requestPrior.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['273/576','65/576','281/576','74/576','70/576','65/96','575/576','0/144','2/12'])assert.ok(nov23Source.status.includes(v),'Missing request result '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-request-availability-review-2026-11-26'],['updates.html','newbrain-native-request-availability-review-2026-11-26'],...['document','span','availability','diagnosis','limits'].map(a=>['reports/newbrain-native-request-availability-review-2026-11-26.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-request-availability-review-2026-11-26"'));
const requestAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(requestAnswer?.answer.includes('281/576')&&requestAnswer.answer.includes('70/576')&&requestAnswer.answer.includes('2/12'));

// Nov26.3: frozen-base detached role fitting, no held qualification or model adoption.
const detachedPrior=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-26-2.json'),'utf8'));
assert.equal(iris.validate(detachedPrior),detachedPrior);
assert.equal(detachedPrior.content_version,'2026-11-26.2');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),detachedPrior.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['559/720','514/720','4/144','0/192','313/336','432/432','203/336','0/144','2/12'])assert.ok(nov23Source.status.includes(v),'Missing detached role result '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-detached-role-review-2026-11-26'],['updates.html','newbrain-native-detached-role-review-2026-11-26'],...["source","evidence","validity","roles","wording","limits"].map(a=>['reports/newbrain-native-detached-role-review-2026-11-26.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-detached-role-review-2026-11-26"'));
const detachedAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(detachedAnswer?.answer.includes('559/720')&&detachedAnswer.answer.includes('0/192')&&detachedAnswer.answer.includes('2/12'));

// Nov26.4 and .5: preserve prior pack; distinguish actual read-only probe from untrained preflight.
const registryPrior=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-26-4.json'),'utf8'));
assert.equal(iris.validate(registryPrior),registryPrior);
assert.equal(registryPrior.content_version,'2026-11-26.4');
assert.equal(registryPrior.projects.find(p=>p.id==='newbrain').source,'newbrain.html#newbrain-native-report-comparisons-2026-11-26');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),registryPrior.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['0/48','128/128','0/128','0/64','2/32','60/64','504/504','72,119','3,024','zero optimizer updates','No model execution or training','2/12','8/96','19/96','9/96','13/96'])assert.ok(nov23Source.status.includes(v),'Missing registry or matched report result '+v);
for(const [f,a] of [['newbrain.html','newbrain-native-registry-review-2026-11-26'],['updates.html','newbrain-native-registry-review-2026-11-26'],...['attribution','probe','preflight','limits'].map(a=>['reports/newbrain-native-registry-review-2026-11-26.html',a])])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+a+'"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-registry-review-2026-11-26"'));
const registryAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(registryAnswer?.answer.includes('0/128')&&registryAnswer.answer.includes('0/64')&&registryAnswer.answer.includes('2/12'));

// Nov26.6: exact held name binding and calibration failed in both arms.
const clausePrior=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-26-5.json'),'utf8'));
assert.equal(iris.validate(clausePrior),clausePrior);
assert.equal(clausePrior.content_version,'2026-11-26.5');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),clausePrior.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['0/240','0/96','0/192','57/192','4/96','6/96','0/48','32/96','58/96','2/12'])assert.ok(nov23Source.status.includes(v),'Missing clause result '+v);
for(const [f,a] of [['newbrain.html','newbrain-native-clause-verifier-review-2026-11-26'],['updates.html','newbrain-native-clause-verifier-review-2026-11-26'],...['request','declaration','clause','limits'].map(a=>['reports/newbrain-native-clause-verifier-review-2026-11-26.html',a])])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+a+'"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-clause-verifier-review-2026-11-26"'));
const clauseAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(clauseAnswer?.answer.includes('0/240')&&clauseAnswer.answer.includes('0/96')&&clauseAnswer.answer.includes('2/12'));

// Nov26.7: one-word recovery with false acceptance, no qualified adoption.
const balancedPrior=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-26-6.json'),'utf8'));
assert.equal(iris.validate(balancedPrior),balancedPrior);
assert.equal(balancedPrior.content_version,'2026-11-26.6');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),balancedPrior.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['24/96','24/39','0/33','0/24','27/36','5,092','768','Zero training updates','2/12'])assert.ok(nov23Source.status.includes(v),'Missing balanced role result '+v);
for(const [f,a] of [['newbrain.html','newbrain-native-balanced-role-review-2026-11-26'],['updates.html','newbrain-native-balanced-role-review-2026-11-26'],...['fit','mask','rehearsal','limits'].map(a=>['reports/newbrain-native-balanced-role-review-2026-11-26.html',a])])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+a+'"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-native-balanced-role-review-2026-11-26"'));
const balancedAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(balancedAnswer?.answer.includes('24/96')&&balancedAnswer.answer.includes('27/36')&&balancedAnswer.answer.includes('2/12'));

// Nov27.1: rejected factored fit and crossed readout, not model promotion.
const factoredPrior=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-26-7.json'),'utf8'));
assert.equal(iris.validate(factoredPrior),factoredPrior);
assert.equal(factoredPrior.content_version,'2026-11-26.7');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),factoredPrior.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['0/60','9/96','2/96','15/96','36/36','0/33','4,608','2/12'])assert.ok(nov23Source.status.includes(v),'Missing factored boundary result '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-factored-boundary-review-2026-11-27'],['updates.html','newbrain-native-factored-boundary-review-2026-11-27'],...['fit','crossed','limits'].map(a=>['reports/newbrain-native-factored-boundary-review-2026-11-27.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-factored-boundary-review-2026-11-27"'));
const factoredAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(factoredAnswer?.answer.includes('15/96')&&factoredAnswer.answer.includes('0/60')&&factoredAnswer.answer.includes('2/12'));

// November 27.2: separate rejected training trials and frozen probe transfer.
const priorNov272=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-27-1.json'),'utf8'));
assert.equal(iris.validate(priorNov272),priorNov272);
assert.equal(priorNov272.content_version,'2026-11-27.1');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov272.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['2/84','76/84','12/36','18/36','36/36','0/24','0/36','24/36','6/36','2/12'])assert.ok(nov23Source.status.includes(v),'Missing frozen transfer evidence '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-frozen-role-transfer-review-2026-11-27'],['updates.html','newbrain-native-frozen-role-transfer-review-2026-11-27'],...['trials','diagnosis','probe','limits'].map(a=>['reports/newbrain-native-frozen-role-transfer-review-2026-11-27.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-frozen-role-transfer-review-2026-11-27"'));
const transferAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(transferAnswer?.answer.includes('76/84')&&transferAnswer.answer.includes('0/36')&&transferAnswer.answer.includes('2/12'));

// November 27.3: matched selection failures, read-only context diagnosis and disposable runtime, not a completed 128-update trial.
const priorNov273=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-27-2.json'),'utf8'));
assert.equal(iris.validate(priorNov273),priorNov273);
assert.equal(priorNov273.content_version,'2026-11-27.2');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov273.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['0/240','48/48','36/96','0/168','12/12','2/168','75-fold','12 total optimizer updates','128-update comparison','has not been executed','2/12'])assert.ok(nov23Source.status.includes(v),'Missing reviewed context-branch evidence '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-context-branch-review-2026-11-27'],['updates.html','newbrain-native-context-branch-review-2026-11-27'],...['trials','diagnosis','runtime','next','limits'].map(a=>['reports/newbrain-native-context-branch-review-2026-11-27.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-context-branch-review-2026-11-27"'));
const contextBranchAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(contextBranchAnswer?.answer.includes('0/240')&&contextBranchAnswer.answer.includes('12 total optimizer updates')&&contextBranchAnswer.answer.includes('has not been executed')&&contextBranchAnswer.answer.includes('2/12'));

// November 27.4: executed matched parser trials, label-assisted diagnostic, unrun source proposal.
const priorNov274=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-27-3.json'),'utf8'));
assert.equal(iris.validate(priorNov274),priorNov274);
assert.equal(priorNov274.content_version,'2026-11-27.3');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov274.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['16/336','7/336','95/96','87/96','92/96','0/96','288','336/336','2/408','5/408','Eleven inert source tests','2/12'])assert.ok(nov23Source.status.includes(v),'Missing reviewed parser evidence '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-request-boundary-review-2026-11-27'],['updates.html','newbrain-native-request-boundary-review-2026-11-27'],...['trials','diagnosis','next','limits'].map(a=>['reports/newbrain-native-request-boundary-review-2026-11-27.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-request-boundary-review-2026-11-27"'));
const parserAnswer274=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(parserAnswer274?.answer.includes('16/336')&&parserAnswer274.answer.includes('7/336')&&parserAnswer274.answer.includes('2/12'));

// November 27.5: rejected compact fit, attribution and untrained fresh corpus.
const priorNov275=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-27-4.json'),'utf8'));
assert.equal(iris.validate(priorNov275),priorNov275);
assert.equal(priorNov275.content_version,'2026-11-27.4');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov275.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['97/336','81/336','27/96','23/96','3,456','4,032','60,202','zero model calls and zero optimizer updates','2/12'])assert.ok(nov23Source.status.includes(v),'Missing compact evidence '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-compact-wording-review-2026-11-27'],['updates.html','newbrain-native-compact-wording-review-2026-11-27'],...['trials','diagnosis','next','limits'].map(a=>['reports/newbrain-native-compact-wording-review-2026-11-27.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-compact-wording-review-2026-11-27"'));
const compactAnswer275=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);
assert.ok(compactAnswer275?.answer.includes('97/336')&&compactAnswer275.answer.includes('81/336')&&compactAnswer275.answer.includes('2/12'));

// November 27.6: rejected wording and terminal-window trials; untrained width corpus.
const priorNov276=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-27-5.json'),'utf8'));
assert.equal(iris.validate(priorNov276),priorNov276);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov276.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['81/336','71/336','43/336','38/336','89/96','17 false candidate selections','128/128','56/56','2,304','zero model calls and zero optimizer updates','2/12'])assert.ok(nov23Source.status.includes(v),'Missing width evidence '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-width-qualification-review-2026-11-27'],['updates.html','newbrain-native-width-qualification-review-2026-11-27'],...['trials','diagnosis','next','limits'].map(a=>['reports/newbrain-native-width-qualification-review-2026-11-27.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-width-qualification-review-2026-11-27"'));
const answer276=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);assert.ok(answer276?.answer.includes('38/336')&&answer276.answer.includes('2/12'));

// November 28.1: rejected direction fit; zero-update proof and mock-only next experiment.
const priorNov281=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-27-6.json'),'utf8'));
assert.equal(iris.validate(priorNov281),priorNov281);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov281.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['0/32','0/16','8/16','64/64','0/64','0/2','1.889513e-09','120 held prompts','96 earlier controls','real fit has not been executed','2/12'])assert.ok(nov23Source.status.includes(v),'Missing reviewed direction evidence '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-direction-balanced-review-2026-11-28'],['updates.html','newbrain-native-direction-balanced-review-2026-11-28'],...['trials','implementation','next','limits'].map(a=>['reports/newbrain-native-direction-balanced-review-2026-11-28.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-direction-balanced-review-2026-11-28"'));
const answer281=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);assert.ok(answer281?.answer.includes('0/32')&&answer281.answer.includes('2/12'));

// November 28.2: matched wording results and source-only next study.
const priorNov282=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-28-1.json'),'utf8'));
assert.equal(iris.validate(priorNov282),priorNov282);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov282.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['46/48','12/48','10/24','48/72','1,296','65,520','14/14','Seven mock tests','zero tokenizer calls, model forwards or optimizer updates','2/12'])assert.ok(nov23Source.status.includes(v),'Missing matched wording evidence '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-matched-wording-review-2026-11-28'],['updates.html','newbrain-native-matched-wording-review-2026-11-28'],...['trials','diagnosis','next','limits'].map(a=>['reports/newbrain-native-matched-wording-review-2026-11-28.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-matched-wording-review-2026-11-28"'));
const answer282=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);assert.ok(answer282?.answer.includes('12/48')&&answer282.answer.includes('2/12'));

// November 28.3: executed uncertainty and request-set experiments, read-only and offline diagnostics.
const priorNov283=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-28-2.json'),'utf8'));
assert.equal(iris.validate(priorNov283),priorNov283);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov283.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['11/48, 8/48 and 8/48','12/48, 8/48 and 7/48','2/24','1,008','648-forward','288-forward','864 clause score vectors','zero newly correct qualified answers','2/12'])assert.ok(nov23Source.status.includes(v),'Missing November 28.3 result '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-request-intent-review-2026-11-28'],['updates.html','newbrain-native-request-intent-review-2026-11-28'],...['trials','diagnosis','offline','limits'].map(a=>['reports/newbrain-native-request-intent-review-2026-11-28.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-request-intent-review-2026-11-28"'));
const answer283=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);assert.ok(answer283?.answer.includes('7/48')&&answer283.answer.includes('2/12'));

// November 28.4: reviewed fresh extraction and matched ranking-margin trial, both rejected.
const priorNov284=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-28-3.json'),'utf8'));
assert.equal(iris.validate(priorNov284),priorNov284);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov284.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['0/144','48/48','129/144','143/144','27/48, 18/48 and 34/48','1,152','2/2','2/12'])assert.ok(nov23Source.status.includes(v),'Missing extraction evidence '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-extractor-ranking-review-2026-11-28'],['updates.html','newbrain-native-extractor-ranking-review-2026-11-28'],...['extraction','trials','next','limits'].map(a=>['reports/newbrain-native-extractor-ranking-review-2026-11-28.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-extractor-ranking-review-2026-11-28"'));
const answer284=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);assert.ok(answer284?.answer.includes('0/144')&&answer284.answer.includes('34/48')&&answer284.answer.includes('2/12'));

// November 28.5: frozen lexical transfer, no Native training or adoption.
const priorNov285=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-28-4.json'),'utf8'));
assert.equal(iris.validate(priorNov285),priorNov285);
assert.equal(priorNov285.content_version,'2026-11-28.4');
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov285.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['36/64','2/64','6/64','29/64','1/64','12/32, 11/32, 10/32 and 9/32','17/32','23/32','256 new synthetic prompts','zero training updates','2/12'])assert.ok(nov23Source.status.includes(v),'Missing lexical transfer evidence '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-lexical-transfer-review-2026-11-28'],['updates.html','newbrain-native-lexical-transfer-review-2026-11-28'],...['scale','replay','lexical','limits'].map(a=>['reports/newbrain-native-lexical-transfer-review-2026-11-28.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-lexical-transfer-review-2026-11-28"'));
const answer285=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);assert.ok(answer285?.answer.includes('17/32')&&answer285.answer.includes('2/12'));

// November 28.6: projection fit rejected; factorial preparation is not inference.
const priorNov286=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-28-5.json'),'utf8'));
assert.equal(iris.validate(priorNov286),priorNov286);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov286.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['0/64 exact supported answers','64/64 correct abstentions','36/96','128 gradient batches','16,640','256/256','No inference or training','2/12'])assert.ok(nov23Source.status.includes(v),'Missing candidate context evidence '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-candidate-context-review-2026-11-28'],['updates.html','newbrain-native-candidate-context-review-2026-11-28'],...['extraction','projection','attribution','preparation','limits'].map(a=>['reports/newbrain-native-candidate-context-review-2026-11-28.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-candidate-context-review-2026-11-28"'));
const answer286=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);assert.ok(answer286?.answer.includes('16,640')&&answer286.answer.includes('2/12'));

// November 29.1: cold replay failed behavior gate; corpus tokenization is not learning.
const priorNov291=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-28-6.json'),'utf8'));
assert.equal(iris.validate(priorNov291),priorNov291);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov291.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['4/24','6/8','2/8','0/4','64/128','48/64','576/576','2/12','No model forward or optimizer update'])assert.ok(nov23Source.status.includes(v),'Missing compact QA evidence '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-compact-qa-review-2026-11-29'],['updates.html','newbrain-native-compact-qa-review-2026-11-29'],...['replay','attribution','preparation','limits'].map(a=>['reports/newbrain-native-compact-qa-review-2026-11-29.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-compact-qa-review-2026-11-29"'));
const answer291=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null);assert.ok(answer291?.answer.includes('4/24')&&answer291.answer.includes('576/576')&&answer291.answer.includes('2/12'));

// November 29 typed attribute and wording cold review: failed qualification, supplied labels are diagnostics.
assert.ok(fs.existsSync(path.join(docs,'knowledge/iris-projects-2026-11-29-1.json')),'Prior immutable Iris pack must be preserved');
for(const v of ['22/192','64/192','54/192','44/128','48/128','192/192','64/64','3,523','2/12'])assert.ok(data.projects.find(p=>p.id==='newbrain').status.includes(v),'Typed attribute review missing '+v);
for(const [file,anchor] of [['newbrain.html','newbrain-native-typed-attribute-review-2026-11-29'],['updates.html','newbrain-native-typed-attribute-review-2026-11-29'],...['wording','typed','attribution','preparation','limits'].map(a=>['reports/newbrain-native-typed-attribute-review-2026-11-29.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-typed-attribute-review-2026-11-29"'));
const typedAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer;
for(const v of ['64/192','54/192','192/192','2/12'])assert.ok(typedAnswer?.includes(v),'Latest typed answer missing '+v);

// November 29.3: held relationship/field result and tokenizer-only preparation.
const priorNov292=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-29-2.json'),'utf8'));
assert.equal(iris.validate(priorNov292),priorNov292);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov292.projects.filter(p=>p.id!=='newbrain'));
for(const v of ['58/96','146/160','471/768','768/768','223 tokens','2/12'])assert.ok(data.projects.find(p=>p.id==='newbrain').status.includes(v));
for(const [file,anchor] of [['newbrain.html','newbrain-native-relationship-field-review-2026-11-29'],['updates.html','newbrain-native-relationship-field-review-2026-11-29'],...['cold','direction','attribution','preparation','limits'].map(a=>['reports/newbrain-native-relationship-field-review-2026-11-29.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-relationship-field-review-2026-11-29"'));
const relationshipAnswer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer;
for(const v of ['58/96','768/768','2/12'])assert.ok(relationshipAnswer?.includes(v));

// November 29.4: V2 cold results, attribution and unrun source proposal.
const priorNov293=JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-11-29-3.json'),'utf8'));
assert.equal(iris.validate(priorNov293),priorNov293);
assert.deepEqual(data.projects.filter(p=>p.id!=='newbrain'),priorNov293.projects.filter(p=>p.id!=='newbrain'));
for(const val of ['42/96','129/160','30/48','12/48','355','128 held wording pairs','2/12'])assert.ok(data.projects.find(p=>p.id==='newbrain').status.includes(val));
for(const [file,anchor] of [['newbrain.html','newbrain-native-short-typed-v2-review-2026-11-29'],['updates.html','newbrain-native-short-typed-v2-review-2026-11-29'],...["cold","attribution","preparation","limits"].map(a=>['reports/newbrain-native-short-typed-v2-review-2026-11-29.html',a])])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+anchor+'"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-short-typed-v2-review-2026-11-29"'));
const v2Answer=iris.answer({iris_projects:data,topics:[],sources:{}},'What is the latest NewBrain result?','',[],null)?.answer;
for(const val of ['42/96','129/160','12/48','2/12'])assert.ok(v2Answer?.includes(val),'Latest V2 answer missing '+val);

const active=iris.validate(JSON.parse(activeRaw));
assert.equal(active.content_version,'2026-11-30.1');
assert.deepEqual(active.projects.filter(p=>!['newbrain','companion-robotics'].includes(p.id)),data.projects.filter(p=>p.id!=='newbrain'));
const askNov30=q=>iris.answer({iris_projects:active,topics:[],sources:{}},q,'',[],null);
for(const [q,id,regex] of [
 ['What did the loan question reader show?','newbrain',/12 fabricated/],
 ['What did the NewBrain matched field fit show?','newbrain',/51\/80/],
 ['What is the latest progress on Lisa right eye?','companion-robotics',/unpowered/],
 ['Can the Lisa robot walk?','companion-robotics',/walking have not/],
 ['What is Kira World?','world',/Kira/],
 ['What private data does NewBrain store?','newbrain',/private/i]
]){
 const r=askNov30(q); assert.equal(r?.id,id,q); assert.match(r.answer,regex,q);
}
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "lisa-right-eye-fit-2026-11-30"'));

const latest=iris.validate(JSON.parse(latestRaw));
assert.equal(latest.content_version,'2026-12-01.1');
assert.deepEqual(latest.projects.filter(p=>p.id!=='newbrain'),active.projects.filter(p=>p.id!=='newbrain'));
const decAnswer=iris.answer({iris_projects:latest,topics:[],sources:{}},'What did the NewBrain capability guard show?','',[],null);
assert.equal(decAnswer?.id,'newbrain');
for(const v of ['112/128','54/64','3/8','2/12'])assert.ok(decAnswer.answer.includes(v),v);
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-capability-guard-review-2026-12-01"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-capability-guard-review-2026-12-01"'));
assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-capability-guard-review-2026-12-01.html'),'utf8').includes('id="comparison"'));

// December 1.2: separate chronological evaluations, scope pass and capability failure.
const chronological=iris.validate(JSON.parse(chronologicalRaw));
assert.equal(chronological.content_version,'2026-12-01.2');
assert.deepEqual(chronological.projects.filter(p=>p.id!=='newbrain'),latest.projects.filter(p=>p.id!=='newbrain'));
const chronologicalAsk=q=>iris.answer({iris_projects:chronological,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did the NewBrain scoped readout show?','What did NewBrain chronological loan stories show?']){const a=chronologicalAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['50/96','72/96','92/128','104/128','failed','2/12'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(chronologicalAsk('What did the NewBrain capability guard show?').answer.includes('112/128'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-chronological-scope-review-2026-12-01"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-chronological-scope-review-2026-12-01"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-chronological-scope-review-2026-12-01.html'),'utf8').includes('id="'+a+'"'));

// December 1.3: request-grounding and lender comparison, with separate negative evidence.
const grounding=iris.validate(JSON.parse(groundingRaw));
assert.equal(grounding.content_version,'2026-12-01.3');
assert.equal(grounding.reviewed_on,'2026-12-01');
assert.deepEqual(grounding.projects.filter(p=>p.id!=='newbrain'),chronological.projects.filter(p=>p.id!=='newbrain'));
const groundingAsk=q=>iris.answer({iris_projects:grounding,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain request grounding show?']){const a=groundingAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['64/96','90/96','88/128','96/128','0/32','2/12'])assert.ok(a.answer.includes(v),q+' '+v);}
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-request-grounding-review-2026-12-01"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-request-grounding-review-2026-12-01"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-request-grounding-review-2026-12-01.html'),'utf8').includes('id="'+a+'"'));

assert.ok(groundingAsk('What did NewBrain chronological loan stories show?').answer.includes('72/96'));
assert.ok(groundingAsk('What did NewBrain capability guard show?').answer.includes('112/128'));
assert.ok(groundingAsk('What did NewBrain administrative-year diagnosis show?').answer.includes('32/32'));

// December 1.4: separately qualified first-turn comparisons and source-only follow-up failure.
const transfer=iris.validate(JSON.parse(transferRaw));
assert.equal(transfer.content_version,'2026-12-01.4');
assert.equal(transfer.reviewed_on,'2026-12-01');
assert.deepEqual(transfer.projects.filter(p=>p.id!=='newbrain'),grounding.projects.filter(p=>p.id!=='newbrain'));
const transferAsk=q=>iris.answer({iris_projects:transfer,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain temporal transfer show?','What is the NewBrain loan episode diagnosis?']){const a=transferAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['124/160','160/160','32/32','60/96','2/12','source-only'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(transferAsk('What did NewBrain request grounding show?').answer.includes('90/96'));
assert.ok(transferAsk('What did NewBrain chronological loan stories show?').answer.includes('72/96'));
assert.ok(transferAsk('What did NewBrain capability guard show?').answer.includes('112/128'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-temporal-transfer-review-2026-12-01"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-temporal-transfer-review-2026-12-01"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-temporal-transfer-review-2026-12-01.html'),'utf8').includes('id="'+a+'"'));

// December 2.1: executed sequence tests, failed competing gate and transfer-role readout.
const dec2Pack=iris.validate(JSON.parse(dec2Raw));
assert.equal(dec2Pack.content_version,'2026-12-02.1');
assert.equal(dec2Pack.reviewed_on,'2026-12-02');
assert.deepEqual(dec2Pack.projects.filter(p=>p.id!=='newbrain'),transfer.projects.filter(p=>p.id!=='newbrain'));
const dec2Ask=q=>iris.answer({iris_projects:dec2Pack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain overlapping loan tests show?','What did NewBrain transfer role show?']){const a=dec2Ask(q);assert.equal(a?.id,'newbrain',q);for(const v of ['48/80','80/80','208/256','256/256','160/224','208/224','failed','0/32','32/32','0/24','24/24','2/12','source-only'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec2Ask('What did NewBrain temporal transfer show?').answer.includes('124/160'));
assert.ok(dec2Ask('What did NewBrain request grounding show?').answer.includes('90/96'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-loan-memory-review-2026-12-02"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-loan-memory-review-2026-12-02"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-loan-memory-review-2026-12-02.html'),'utf8').includes('id="'+a+'"'));

// December 2.2: reviewed historical source binding, saved-revision admission and protected results.
const dec2bPack=iris.validate(JSON.parse(dec2bRaw));
assert.equal(dec2bPack.content_version,'2026-12-02.2');
assert.equal(dec2bPack.reviewed_on,'2026-12-02');
assert.deepEqual(dec2bPack.projects.filter(p=>p.id!=='newbrain'),dec2Pack.projects.filter(p=>p.id!=='newbrain'));
const dec2bAsk=q=>iris.answer({iris_projects:dec2bPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain saved revision show?','What did NewBrain historical return show?']){const a=dec2bAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['0/32','32/32','0/24','24/24','36/36','40/40','2/12','not scored answers'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec2bAsk('What did NewBrain overlapping loan tests show?').answer.includes('256/256'));
assert.ok(dec2bAsk('What did NewBrain temporal transfer show?').answer.includes('124/160'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-saved-revision-review-2026-12-02"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-saved-revision-review-2026-12-02"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-saved-revision-review-2026-12-02.html'),'utf8').includes('id="'+a+'"'));

// December 3.1: separate offline fictional-profile, symbolic task and voice research.
const dec3Pack=iris.validate(JSON.parse(dec3Raw));
assert.equal(dec3Pack.content_version,'2026-12-03.1');
assert.equal(dec3Pack.reviewed_on,'2026-12-03');
assert.deepEqual(dec3Pack.projects.filter(p=>p.id!=='newbrain'),dec2bPack.projects.filter(p=>p.id!=='newbrain'));
const dec3Ask=q=>iris.answer({iris_projects:dec3Pack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain fictional identity show?','What did NewBrain virtual voice show?','What did NewBrain task learning show?']){const a=dec3Ask(q);assert.equal(a?.id,'newbrain',q);for(const v of ['23/23','20/20','12/12','132/132','0/2','0/4','2/12','failed'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec3Ask('What did NewBrain saved revision show?').answer.includes('36/36'));
assert.ok(dec3Ask('What did NewBrain overlapping loan tests show?').answer.includes('256/256'));
assert.ok(dec3Ask('What did NewBrain temporal transfer show?').answer.includes('124/160'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-person-regulation-review-2026-12-03"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-person-regulation-review-2026-12-03"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-person-regulation-review-2026-12-03.html'),'utf8').includes('id="'+a+'"'));

// December 4.1: new immutable pack and current answer paths.
const dec4Pack=iris.validate(JSON.parse(dec4Raw));
assert.equal(dec4Pack.content_version,'2026-12-04.1');
assert.equal(dec4Pack.reviewed_on,'2026-12-04');
assert.deepEqual(dec4Pack.projects.filter(p=>p.id!=='newbrain'),dec3Pack.projects.filter(p=>p.id!=='newbrain'));
assert.ok(dec4Raw.length<Number(loader.match(/text\.length>(\d+)\)throw Error\('Project notes too large'/)[1]));
const dec4Ask=q=>iris.answer({iris_projects:dec4Pack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain two-turn pilot show?','What did NewBrain explicit lender correction show?','What did NewBrain speech detection show?']){const a=dec4Ask(q);assert.equal(a?.id,'newbrain',q);for(const v of ['30/33','60/60','96/96','28/28','0/4','2/12'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec4Ask('What did NewBrain fictional identity show?').answer.includes('23/23'));
assert.ok(dec4Ask('What did NewBrain saved revision show?').answer.includes('36/36'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-person-turn-review-2026-12-04"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-person-turn-review-2026-12-04"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-person-turn-review-2026-12-04.html'),'utf8').includes('id="'+a+'"'));

// December 4.2: preserve the earlier answers and qualify the new public pack.
const dec4bPack=iris.validate(JSON.parse(dec4bRaw));
assert.equal(dec4bPack.content_version,'2026-12-04.2');
assert.equal(dec4bPack.reviewed_on,'2026-12-04');
assert.deepEqual(dec4bPack.projects.filter(p=>!['newbrain','companion-robotics'].includes(p.id)),dec4Pack.projects.filter(p=>!['newbrain','companion-robotics'].includes(p.id)));
assert.ok(dec4bRaw.length<Number(loader.match(/text\.length>(\d+)\)throw Error\('Project notes too large'/)[1]));
const dec4bAsk=q=>iris.answer({iris_projects:dec4bPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain shape recognition show?','What did NewBrain writer status show?']){const a=dec4bAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['18/30','21/30','29/30','0/48','2/12','failed'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec4bAsk('What did NewBrain two-turn pilot show?').answer.includes('30/33'));
assert.ok(dec4bAsk('What did NewBrain fictional identity show?').answer.includes('23/23'));
assert.ok(dec4bAsk('What did NewBrain saved revision show?').answer.includes('36/36'));
assert.ok(dec4bAsk('What is the latest progress on Lisa right eye?').answer.includes('18/30'));
for(const page of ['newbrain.html','updates.html','companion-robotics.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-vision-writer-review-2026-12-04"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-vision-writer-review-2026-12-04"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-vision-writer-review-2026-12-04.html'),'utf8').includes('id="'+a+'"'));

assert.ok(dec4bPack.projects.find(p=>p.id==='companion-robotics').limits.includes('observation-only camera test'));
assert.ok(fs.readFileSync(path.join(docs,'companion-robotics.html'),'utf8').includes('A powered axis must wait until independent Stop'));

// December 4.3: current immutable review and retained historical routing.
const dec4cPack=iris.validate(JSON.parse(dec4cRaw));
assert.equal(dec4cPack.content_version,'2026-12-04.3');
assert.equal(dec4cPack.reviewed_on,'2026-12-04');
assert.equal(dec4cPack.projects.length,14);
assert.deepEqual(dec4cPack.projects.filter(p=>!['newbrain','companion-robotics'].includes(p.id)),dec4bPack.projects.filter(p=>!['newbrain','companion-robotics'].includes(p.id)));
assert.ok(dec4cRaw.length<Number(loader.match(/text\.length>(\d+)\)throw Error\('Project notes too large'/)[1]));
const dec4cAsk=q=>iris.answer({iris_projects:dec4cPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain deliberate gaze show?','What did NewBrain writer status show?']){const a=dec4cAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['40/40','41/50','29/30','0/24','2/12','failed'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec4cAsk('What did NewBrain two-turn pilot show?').answer.includes('30/33'));
assert.ok(dec4cAsk('What did NewBrain fictional identity show?').answer.includes('23/23'));
assert.ok(dec4cAsk('What did NewBrain saved revision show?').answer.includes('36/36'));
for(const page of ['newbrain.html','updates.html','companion-robotics.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-gaze-memory-writer-review-2026-12-04"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-gaze-memory-writer-review-2026-12-04"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-gaze-memory-writer-review-2026-12-04.html'),'utf8').includes('id="'+a+'"'));

// December 5: immutable review, historical answers and dated public links.
const dec5Pack=iris.validate(JSON.parse(dec5Raw));
assert.equal(dec5Pack.content_version,'2026-12-05.1');
assert.equal(dec5Pack.reviewed_on,'2026-12-05');
assert.equal(dec5Pack.projects.length,14);
assert.deepEqual(dec5Pack.projects.filter(p=>!['newbrain','companion-robotics'].includes(p.id)),dec4cPack.projects.filter(p=>!['newbrain','companion-robotics'].includes(p.id)));
assert.ok(dec5Raw.length<Number(loader.match(/text\.length>(\d+)\)throw Error\('Project notes too large'/)[1]));
const dec5Ask=q=>iris.answer({iris_projects:dec5Pack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain writer status show?','What did NewBrain vocal folds show?']){const a=dec5Ask(q);assert.equal(a?.id,'newbrain',q);for(const v of ['4/24','0/48','319','2/12','failed'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec5Ask('What did NewBrain deliberate gaze show?').answer.includes('40/40'));
assert.ok(dec5Ask('What did NewBrain two-turn pilot show?').answer.includes('30/33'));
assert.ok(dec5Ask('What did NewBrain fictional identity show?').answer.includes('23/23'));
assert.ok(dec5Ask('What did NewBrain saved revision show?').answer.includes('36/36'));
for(const page of ['newbrain.html','updates.html','companion-robotics.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-writer-folds-review-2026-12-05"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-writer-folds-review-2026-12-05"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-writer-folds-review-2026-12-05.html'),'utf8').includes('id="'+a+'"'));

// December 5 second reviewed release; earlier packs remain immutable.
const dec5bPack=iris.validate(JSON.parse(dec5bRaw));
assert.equal(dec5bPack.content_version,'2026-12-05.2');
assert.equal(dec5bPack.reviewed_on,'2026-12-05');
assert.equal(dec5bPack.projects.length,14);
assert.deepEqual(dec5bPack.projects.filter(p=>!['newbrain','companion-robotics'].includes(p.id)),dec5Pack.projects.filter(p=>!['newbrain','companion-robotics'].includes(p.id)));
assert.ok(dec5bRaw.length<Number(loader.match(/text\.length>(\d+)\)throw Error\('Project notes too large'/)[1]));
const dec5bAsk=q=>iris.answer({iris_projects:dec5bPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain repair dialogue show?']){const a=dec5bAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['14.97','0/24','4/16','2/16','0/6','2/12'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec5bAsk('What did NewBrain deliberate gaze show?').answer.includes('40/40'));
for(const page of ['newbrain.html','updates.html','companion-robotics.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-repair-acoustic-review-2026-12-05"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-repair-acoustic-review-2026-12-05"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-repair-acoustic-review-2026-12-05.html'),'utf8').includes('id="'+a+'"'));

// December 5 third reviewed release; preserve prior packs and historical routes.
const dec5cPack=iris.validate(JSON.parse(dec5cRaw));
assert.equal(dec5cPack.content_version,'2026-12-05.3');
assert.equal(dec5cPack.reviewed_on,'2026-12-05');
assert.equal(dec5cPack.projects.length,14);
assert.deepEqual(dec5cPack.projects.filter(p=>p.id!=='newbrain'),dec5bPack.projects.filter(p=>p.id!=='newbrain'));
assert.ok(dec5cRaw.length<Number(loader.match(/text\.length>(\d+)\)throw Error\('Project notes too large'/)[1]));
const dec5cAsk=q=>iris.answer({iris_projects:dec5cPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain question switch show?','What did NewBrain full-claim gradient show?']){const a=dec5cAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['12/256','1/256','0/128','0/6','560','64 reserved','2/12'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec5cAsk('What did NewBrain repair dialogue show?').answer.includes('14.97'));
assert.ok(dec5cAsk('What did NewBrain deliberate gaze show?').answer.includes('40/40'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-relationship-gradient-review-2026-12-05"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-relationship-gradient-review-2026-12-05"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-relationship-gradient-review-2026-12-05.html'),'utf8').includes('id="'+a+'"'));

// December 5 fourth reviewed release, with historical routes preserved.
const dec5dPack=iris.validate(JSON.parse(dec5dRaw));
assert.equal(dec5dPack.content_version,'2026-12-05.4');
assert.equal(dec5dPack.reviewed_on,'2026-12-05');
assert.equal(dec5dPack.projects.length,14);
assert.deepEqual(dec5dPack.projects.filter(p=>p.id!=='newbrain'),dec5cPack.projects.filter(p=>p.id!=='newbrain'));
assert.ok(dec5dRaw.length<Number(loader.match(/text\.length>(\d+)\)throw Error\('Project notes too large'/)[1]));
const dec5dAsk=q=>iris.answer({iris_projects:dec5dPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain capacity comparison show?','What did NewBrain companion sandbox show?']){const a=dec5dAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['17/256','11/256','0/24','43/48','0/16','2/12','unrun'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec5dAsk('What did NewBrain question switch show?').answer.includes('560'));
assert.ok(dec5dAsk('What did NewBrain repair dialogue show?').answer.includes('14.97'));
assert.ok(dec5dAsk('What did NewBrain deliberate gaze show?').answer.includes('40/40'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-capacity-companion-review-2026-12-05"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-capacity-companion-review-2026-12-05"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-capacity-companion-review-2026-12-05.html'),'utf8').includes('id="'+a+'"'));

// December 5 fifth reviewed release.
const dec5ePack=iris.validate(JSON.parse(dec5eRaw));
assert.equal(dec5ePack.content_version,'2026-12-05.5');
assert.equal(dec5ePack.reviewed_on,'2026-12-05');
assert.equal(dec5ePack.projects.length,14);
assert.deepEqual(dec5ePack.projects.filter(p=>p.id!=='newbrain'),dec5dPack.projects.filter(p=>p.id!=='newbrain'));
const dec5eAsk=q=>iris.answer({iris_projects:dec5ePack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain companion baseline show?','What did NewBrain peer grounding show?']){const a=dec5eAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['24/24','36/36','77/161','75/75','2/12','unrun'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec5eAsk('What did NewBrain capacity comparison show?').answer.includes('17/256'));
assert.ok(dec5eAsk('What did NewBrain question switch show?').answer.includes('560'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-companion-replay-grounding-review-2026-12-05"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-companion-replay-grounding-review-2026-12-05"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-companion-replay-grounding-review-2026-12-05.html'),'utf8').includes('id="'+a+'"'));

// December 5 sixth reviewed release; preserve historical packs and routes.
const dec5fPack=iris.validate(JSON.parse(dec5fRaw));
assert.equal(dec5fPack.content_version,'2026-12-05.6');
assert.equal(dec5fPack.reviewed_on,'2026-12-05');
assert.equal(dec5fPack.projects.length,14);
assert.deepEqual(dec5fPack.projects.filter(p=>p.id!=='newbrain'),dec5ePack.projects.filter(p=>p.id!=='newbrain'));
assert.ok(dec5fRaw.length<Number(loader.match(/text\.length>(\d+)\)throw Error\('Project notes too large'/)[1]));
const dec5fAsk=q=>iris.answer({iris_projects:dec5fPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain native correction show?','What did NewBrain action bias show?']){const a=dec5fAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['0/16','0/9','26/168','38/120','71/120','64/64','0/24','2/12'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec5fAsk('What did NewBrain peer grounding show?').answer.includes('77/161'));
assert.ok(dec5fAsk('What did NewBrain capacity comparison show?').answer.includes('17/256'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-correction-choice-voice-review-2026-12-05"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-correction-choice-voice-review-2026-12-05"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-correction-choice-voice-review-2026-12-05.html'),'utf8').includes('id="'+a+'"'));

// December 6 virtual skill release; earlier packs remain immutable.
const dec6Pack=iris.validate(JSON.parse(dec6Raw));
assert.equal(dec6Pack.content_version,'2026-12-06.1');
assert.equal(dec6Pack.reviewed_on,'2026-12-06');
assert.equal(dec6Pack.projects.length,14);
assert.deepEqual(dec6Pack.projects.filter(p=>p.id!=='newbrain'),dec5fPack.projects.filter(p=>p.id!=='newbrain'));
const dec6Ask=q=>iris.answer({iris_projects:dec6Pack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain virtual skill learning show?','What did NewBrain recipe practice show?']){const a=dec6Ask(q);assert.equal(a?.id,'newbrain',q);for(const v of ['19.13','2.21','3.50','10/10','0/8','0/4','0/2','2/12','pending'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec6Ask('What did NewBrain native correction show?').answer.includes('26/168'));
assert.ok(dec6Ask('What did NewBrain peer grounding show?').answer.includes('77/161'));
assert.ok(dec6Ask('What did NewBrain capacity comparison show?').answer.includes('17/256'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-virtual-skill-learning-review-2026-12-06"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-virtual-skill-learning-review-2026-12-06"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-virtual-skill-learning-review-2026-12-06.html'),'utf8').includes('id="'+a+'"'));

// December 6 second reviewed release; preserve prior skill and correction routes.
const dec6bPack=iris.validate(JSON.parse(dec6bRaw));
assert.equal(dec6bPack.content_version,'2026-12-06.2');
assert.equal(dec6bPack.reviewed_on,'2026-12-06');
assert.equal(dec6bPack.projects.length,14);
assert.deepEqual(dec6bPack.projects.filter(p=>p.id!=='newbrain'),dec6Pack.projects.filter(p=>p.id!=='newbrain'));
const dec6bAsk=q=>iris.answer({iris_projects:dec6bPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain native recipe action show?','What did NewBrain rehearsal budget show?','What did NewBrain lip contact show?']){const a=dec6bAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['9/24','8/24','7/24','14/36','0/12','768/768','0.002889','2/12','pending'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec6bAsk('What did NewBrain virtual skill learning show?').answer.includes('19.13'));
assert.ok(dec6bAsk('What did NewBrain native correction show?').answer.includes('26/168'));
assert.ok(dec6bAsk('What did NewBrain peer grounding show?').answer.includes('77/161'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-native-recipe-retention-review-2026-12-06"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-native-recipe-retention-review-2026-12-06"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-native-recipe-retention-review-2026-12-06.html'),'utf8').includes('id="'+a+'"'));

// December 6 third immutable review: native routine grounding and corrected numerical preflight.
const dec6cPack=iris.validate(JSON.parse(dec6cRaw));
assert.equal(dec6cPack.content_version,'2026-12-06.3');
assert.equal(dec6cPack.reviewed_on,'2026-12-06');
assert.equal(dec6cPack.projects.length,14);
assert.deepEqual(dec6cPack.projects.filter(p=>p.id!=='newbrain'),dec6bPack.projects.filter(p=>p.id!=='newbrain'));
const dec6cAsk=q=>iris.answer({iris_projects:dec6cPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain routine grounding show?','What did NewBrain gradient preflight show?']){const a=dec6cAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['0/8','0/4','36/36','18/36','0/2','12/12','1,318,912','75/75','zero optimizer updates','unrun','2/12'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec6cAsk('What did NewBrain native recipe action show?').answer.includes('9/24'));
assert.ok(dec6cAsk('What did NewBrain virtual skill learning show?').answer.includes('19.13'));
assert.ok(dec6cAsk('What did NewBrain native correction show?').answer.includes('26/168'));
assert.ok(dec6cAsk('What did NewBrain peer grounding show?').answer.includes('77/161'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-routine-grounding-gradient-review-2026-12-06"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-routine-grounding-gradient-review-2026-12-06"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-routine-grounding-gradient-review-2026-12-06.html'),'utf8').includes('id="'+a+'"'));

// December 6 classroom and whole-reply review; retain all historical packs.
const dec6dPack=iris.validate(JSON.parse(dec6dRaw));
assert.equal(dec6dPack.content_version,'2026-12-06.4');
assert.equal(dec6dPack.projects.length,14);
assert.deepEqual(dec6dPack.projects.filter(p=>p.id!=='newbrain'),dec6cPack.projects.filter(p=>p.id!=='newbrain'));
const dec6dAsk=q=>iris.answer({iris_projects:dec6dPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain classroom show?','What did NewBrain whole reply show?']){const a=dec6dAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['0/9','0/2','0/6','1,835,008','9/9','75/75','zero weight updates','unrun','2/12'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.ok(dec6dAsk('What did NewBrain routine grounding show?').answer.includes('1,318,912'));
assert.ok(dec6dAsk('What did NewBrain native recipe action show?').answer.includes('9/24'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-classroom-whole-reply-review-2026-12-06"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-classroom-whole-reply-review-2026-12-06"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-classroom-whole-reply-review-2026-12-06.html'),'utf8').includes('id="'+a+'"'));

// December 6 fifth review: native lessons and passive voice.
const dec6ePack=iris.validate(JSON.parse(dec6eRaw));
assert.equal(dec6ePack.content_version,'2026-12-06.5');
assert.equal(dec6ePack.reviewed_on,'2026-12-06');
assert.equal(dec6ePack.projects.length,14);
assert.deepEqual(dec6ePack.projects.filter(p=>p.id!=='newbrain'),dec6dPack.projects.filter(p=>p.id!=='newbrain'));
const dec6eAsk=q=>iris.answer({iris_projects:dec6ePack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain offline lesson show?','What did NewBrain passive lip show?']){const a=dec6eAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['0/24','48/48','17 to 0','23 to 6','19 to 2','14,976','2/12'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.equal(dec6eAsk('What is NewBrain offline lesson privacy?').facet,'privacy');
assert.ok(dec6eAsk('What did NewBrain classroom show?').answer.includes('1,835,008'));
assert.ok(dec6eAsk('What did NewBrain routine grounding show?').answer.includes('1,318,912'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-lesson-passive-voice-review-2026-12-06"'));
for(const file of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('"id": "newbrain-lesson-passive-voice-review-2026-12-06"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-lesson-passive-voice-review-2026-12-06.html'),'utf8').includes('id="'+a+'"'));

// December 7: preserve the distinction between native read-only failures, mock infrastructure, and acoustic fixtures.
const dec7Pack=iris.validate(JSON.parse(dec7Raw));
assert.equal(dec7Pack.content_version,'2026-12-07.1');
assert.equal(dec7Pack.reviewed_on,'2026-12-07');
assert.equal(dec7Pack.projects.length,14);
assert.deepEqual(dec7Pack.projects.filter(p=>p.id!=='newbrain'),dec6ePack.projects.filter(p=>p.id!=='newbrain'));
const dec7Ask=q=>iris.answer({iris_projects:dec7Pack,topics:[],sources:{}},q,'',[],null);
for(const q of ["What is the latest NewBrain result?","What did NewBrain correction replay show?","What did NewBrain three-port acoustic ledger show?"]){const a=dec7Ask(q);assert.equal(a?.id,'newbrain',q);for(const v of ["0/8","0/4","12/12","33 source and mock checks","15 malformed inputs","36 continuation rows","2/12","remain unrun"])assert.ok(a.answer.includes(v),q+' '+v);}
assert.equal(dec7Ask('What is NewBrain correction replay privacy?').facet,'privacy');
assert.ok(dec7Ask('What did NewBrain offline lesson show?').answer.includes('48/48'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-correction-replay-three-port-review-2026-12-07"'));
for(const f of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('"id": "newbrain-correction-replay-three-port-review-2026-12-07"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-correction-replay-three-port-review-2026-12-07.html'),'utf8').includes('id="'+a+'"'));

const dec7bPack=iris.validate(JSON.parse(dec7bRaw));
assert.equal(dec7bPack.content_version,'2026-12-07.2');
assert.equal(dec7bPack.reviewed_on,'2026-12-07');
assert.deepEqual(dec7bPack.projects.filter(p=>p.id!=='newbrain'),dec7Pack.projects.filter(p=>p.id!=='newbrain'));
const dec7bAsk=q=>iris.answer({iris_projects:dec7bPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain permission comparison show?','What did NewBrain event scope show?']){const a=dec7bAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['0/24','1/24','17/36','0/30','360/360','91/91','16/16','0/8','2/12'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.equal(dec7bAsk('What is NewBrain permission privacy?').facet,'privacy');
assert.ok(dec7bAsk('What did NewBrain correction replay show?').answer.includes('12/12'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-permission-scope-startup-review-2026-12-07"'));
for(const page of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('"id": "newbrain-permission-scope-startup-review-2026-12-07"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-permission-scope-startup-review-2026-12-07.html'),'utf8').includes('id="'+a+'"'));

const dec7cPack=iris.validate(JSON.parse(dec7cRaw));
assert.equal(dec7cPack.content_version,'2026-12-07.3');
assert.equal(dec7cPack.reviewed_on,'2026-12-07');
assert.equal(dec7cPack.projects.length,14);
assert.deepEqual(dec7cPack.projects.filter(p=>p.id!=='newbrain'),dec7bPack.projects.filter(p=>p.id!=='newbrain'));
const dec7cAsk=q=>iris.answer({iris_projects:dec7cPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain dual-record tests show?','What did NewBrain known-family value tests show?']){const a=dec7cAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['0/48','4/48','9/36','48/48','111/128','65/128','67/128','2/12','no model promoted'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.equal(dec7cAsk('What is NewBrain dual-record privacy?').facet,'privacy');
assert.ok(dec7cAsk('What did NewBrain permission comparison show?').answer.includes('1/24'));
assert.ok(dec7cAsk('What did NewBrain correction replay show?').answer.includes('12/12'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-dual-record-value-review-2026-12-07"'));
for(const page of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('"id": "newbrain-dual-record-value-review-2026-12-07"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-dual-record-value-review-2026-12-07.html'),'utf8').includes('id="'+a+'"'));

const dec7dPack=iris.validate(JSON.parse(dec7dRaw));
assert.equal(dec7dPack.content_version,'2026-12-07.4');
assert.equal(dec7dPack.reviewed_on,'2026-12-07');
assert.equal(dec7dPack.projects.length,14);
assert.deepEqual(dec7dPack.projects.filter(p=>p.id!=='newbrain'),dec7cPack.projects.filter(p=>p.id!=='newbrain'));
const dec7dAsk=q=>iris.answer({iris_projects:dec7dPack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is the latest NewBrain result?','What did NewBrain final-block training show?']){const a=dec7dAsk(q);assert.equal(a?.id,'newbrain',q);for(const v of ['0/24','15/36','30/36','24/24','7/112','6/36','2/12','Neither candidate qualified'])assert.ok(a.answer.includes(v),q+' '+v);}
assert.equal(dec7dAsk('What is NewBrain final-block privacy?').facet,'privacy');
assert.ok(dec7dAsk('What did NewBrain dual-record tests show?').answer.includes('111/128'));
for(const page of ['newbrain.html','updates.html'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('id="newbrain-native-preservation-review-2026-12-07"'));
for(const page of ['labs-data.js','progress-data.json'])assert.ok(fs.readFileSync(path.join(docs,page),'utf8').includes('"id": "newbrain-native-preservation-review-2026-12-07"'));
for(const a of ['comparison','details','limits'])assert.ok(fs.readFileSync(path.join(docs,'reports/newbrain-native-preservation-review-2026-12-07.html'),'utf8').includes('id="'+a+'"'));

// December 10: both timeline data sources retain the new reviewed milestones.
for (const file of ['labs-data.js','progress-data.json']) {
  const source=fs.readFileSync(path.join(docs,file),'utf8');
  for(const id of ['robotos-architecture-2026-12-10','lisa-mouth-p02-hold-2026-12-10','humanoid-charging-systems-2026-12-10','newbrain-dialogue-habit-review-2026-12-09','newbrain-board-learning-review-2026-12-09']) assert.ok(source.includes('"id": "'+id+'"'), 'Missing December milestone '+id);
}
assert.ok(fs.readFileSync(path.join(docs,'progress.html'),'utf8').includes('data-project="Robotics"'));

// RobotOS source-backup review, December 10.
for(const f of ['companion-robotics.html','updates.html','labs-data.js','progress-data.json']) {
 const body=fs.readFileSync(path.join(docs,f),'utf8');
 assert.ok(body.includes('9976f999dd11255def10517b5bbca8d19b582836'));
 assert.ok(body.includes('91 test methods'));
 assert.ok(!body.includes('was empty when reviewed December 10'));
}

// December 16: preserve earlier packs; test current public research answers and timeline parity.
const dec16Pack=iris.validate(JSON.parse(dec16Raw));
assert.equal(dec16Pack.content_version,'2026-12-16.1');
assert.equal(dec16Pack.reviewed_on,'2026-12-16');
assert.deepEqual(dec16Pack.projects.filter(p=>!['newbrain','companion-robotics'].includes(p.id)),dec7dPack.projects.filter(p=>!['newbrain','companion-robotics'].includes(p.id)));
const dec16Ask=q=>iris.answer({iris_projects:dec16Pack,topics:[],sources:{}},q,'',[],null);
for(const [q,id,values] of [["What is the latest NewBrain result?","newbrain",["13/16","18/24","38/48","0/48","10,908"]],["What did NewBrain practical transfer show?","newbrain",["15/48","24/48","42/96","58/96"]],["What is the latest Lisa voice result?","companion-robotics",["8/8","0/8"]],["What is the Lisa pelvis update?","companion-robotics",["81","23.37","HOLD"]],["What is the Lisa torso update?","companion-robotics",["53/53","35/35","HOLD"]],["What is the Lisa footwear update?","companion-robotics",["6/24","18/24","HOLD"]],["What is the RobotOS update?","companion-robotics",["offline","not a physics simulator"]],["Can Lisa dance?","companion-robotics",["HOLD","No physical locomotion"]]]){const a=dec16Ask(q);assert.equal(a?.id,id,q);for(const v of values)assert.ok(a.answer.includes(v),q+' missing '+v);}
assert.equal(dec16Ask('What is NewBrain privacy?').facet,'privacy');
const dec16Progress=JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8'));
const dec16Timeline=JSON.parse(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').split('window.KIRA_LABS_TIMELINE = ')[1].trim().replace(/;$/,''));
for(const [id,page] of [["newbrain-corrected-facts-review-2026-12-16","newbrain.html"],["newbrain-practical-transfer-review-2026-12-16","newbrain.html"],["lisa-native-voice-repeatability-2026-12-16","companion-robotics.html"],["lisa-pelvis-fit-review-2026-12-16","companion-robotics.html"],["lisa-torso-biomimetic-review-2026-12-15","companion-robotics.html"],["lisa-legs-feet-r03-r04-review-2026-12-14","companion-robotics.html"],["robotos-virtual-neck-replay-2026-12-10","companion-robotics.html"]]){assert.equal(dec16Progress.milestones.filter(m=>m.id===id).length,1);assert.deepEqual(dec16Progress.milestones.find(m=>m.id===id),dec16Timeline.milestones.find(m=>m.id===id));for(const f of [page,'updates.html'])assert.ok(fs.readFileSync(path.join(docs,f),'utf8').includes('id="'+id+'"'),f+' missing '+id);}

// December 22: immutable earlier packs and bounded current evidence remain available.
const dec22Pack=iris.validate(JSON.parse(dec22Raw));
assert.equal(dec22Pack.reviewed_on,'2026-12-22');
assert.equal(dec22Pack.content_version,'2026-12-22.1');
assert.deepEqual(dec22Pack.projects.filter(p=>!['newbrain','companion-robotics','ideaforge','world'].includes(p.id)),dec16Pack.projects.filter(p=>!['newbrain','companion-robotics','ideaforge','world'].includes(p.id)));
const dec22Ask=q=>iris.answer({iris_projects:dec22Pack,topics:[],sources:{}},q,'',[],null);
for(const [q,id,values] of [["What is the latest NewBrain result?","newbrain",["4/4","0/8","10,908"]],["What is the latest Lisa camera update?","companion-robotics",["180","HOLD"]],["What is the Lisa pelvis update?","companion-robotics",["16","HOLD"]],["What is the latest Lisa voice result?","companion-robotics",["0/4","No new audio"]],["What is the latest IdeaForge print layout update?","ideaforge",["brim","not rotation"]],["What is the Kira World future roadmap?","world",["Future exploration only","not"]]]){const a=dec22Ask(q);assert.equal(a?.id,id,q);for(const v of values)assert.ok(a.answer.includes(v),q+' missing '+v);}
assert.equal(dec22Ask('What is NewBrain privacy?').facet,'privacy');
const dec22Progress=JSON.parse(fs.readFileSync(path.join(docs,'progress-data.json'),'utf8'));
const dec22Timeline=JSON.parse(fs.readFileSync(path.join(docs,'labs-data.js'),'utf8').split('window.KIRA_LABS_TIMELINE = ')[1].trim().replace(/;$/,''));
for(const [id,f] of [["newbrain-preference-recall-review-2026-12-21","newbrain.html"],["lisa-native-voice-acoustic-review-2026-12-21","companion-robotics.html"],["lisa-camera-integration-review-2026-12-21","companion-robotics.html"],["lisa-body-interface-review-2026-12-21","companion-robotics.html"],["kira-world-family-roadmap-2026-12-21","kira-world.html"],["ideaforge-print-layout-review-2026-12-20","knowledge.html"]]){assert.equal(dec22Progress.milestones.filter(m=>m.id===id).length,1);assert.deepEqual(dec22Progress.milestones.find(m=>m.id===id),dec22Timeline.milestones.find(m=>m.id===id));for(const file of [f,'updates.html'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('id="'+id+'"'),file+' missing '+id);}

// Academy preview only: no release or learner data.
const dec25Pack=iris.validate(JSON.parse(dec25Raw));
assert.equal(dec25Pack.projects.length,15);
assert.deepEqual(dec25Pack.projects.filter(p=>p.id!=='coding-academy'),dec22Pack.projects);
const dec25Ask=q=>iris.answer({iris_projects:dec25Pack,topics:[],sources:{}},q,'',[],null);
for(const q of ['What is Kira Labs Coding Academy?','Who is Ada?','Can I download Coding Academy?','Is Ada NewBrain in Coding Academy?'])assert.ok(dec25Ask(q)?.answer,'Missing Academy answer: '+q);
assert.match(dec25Ask('Can I download Coding Academy?').answer,/not available|not released|no public|not yet/i);
for(const file of ['index.html','projects.html','updates.html','sitemap.xml'])assert.ok(fs.readFileSync(path.join(docs,file),'utf8').includes('coding-academy.html'),'Academy link missing '+file);
for(const f of ['labs-data.js','progress-data.json']){
  const timeline=fs.readFileSync(path.join(docs,f),'utf8');
  for(const id of ['coding-academy-preview-2026-12-25','academy-personhood-2026-12-26','academy-labs-2026-12-26','newbrain-study-188','lisa-service-238','vision-207','aster-motion','lisa-r318','creator-dec27'])
    assert.ok(timeline.includes('"id": "'+id+'"'),f+' missing milestone '+id);
}
for(const f of ['academy-classroom-r19-20261225.webp','academy-notepad-r19-20261225.webp'])assert.ok(fs.existsSync(path.join(docs,'assets',f)));

const dec26Pack=iris.validate(JSON.parse(dec26Raw));
const dec26Ask=q=>iris.answer({iris_projects:dec26Pack,topics:[],sources:{}},q,'',[],null);
for(const [q,pattern] of [
  ['What makes a person in the Academy philosophy lesson?',/self-awareness and consciousness/],
  ['What does Star Trek have to do with Coding Academy?',/Data/],
  ['What is lesson 36?',/classifiers/],
  ['How many milestones are in Coding Academy?',/38/],
  ['Can I download Coding Academy?',/no public|not available|not released|not yet/i],
  ['Latest NewBrain progress?',/26 broad/],
  ['Latest Lisa native voice update?',/four combinations/],
  ['Latest Aster progress?',/36 possible/]
])assert.match(dec26Ask(q)?.answer||'',pattern,q);

const dec26archive=iris.validate(JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-12-26-4.json'),'utf8')));
for(const [q,re] of [['Latest Aster progress?',/verified backup/],['Latest Lisa native voice update?',/beep/],['Latest NewBrain progress?',/30 of 32/]])assert.match(iris.answer({iris_projects:dec26archive,topics:[],sources:{}},q,'',[],null).answer,re);
const earlier207=iris.validate(JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-12-27-1.json'),'utf8')));
for(const [q,re] of [['Latest NewBrain progress?',/14 of 18/],['Latest Lisa native voice update?',/0\/14/],['How is NewBrain vision and hearing progressing?',/0\.36 cm/]])assert.match(iris.answer({iris_projects:earlier207,topics:[],sources:{}},q,'',[],null).answer,re);
const earlier210=iris.validate(JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-12-27-2.json'),'utf8')));
for(const [q,re] of [['Latest NewBrain progress?',/110 of 128/],['Latest Lisa native voice update?',/4 of 12/],['How is NewBrain vision and hearing progressing?',/383 of 384/]])assert.match(iris.answer({iris_projects:earlier210,topics:[],sources:{}},q,'',[],null).answer,re);
const newest=iris.validate(JSON.parse(currentRaw));
for(const [q,pattern] of [['Latest NewBrain progress?',/11 and 15 of those 20/],['Latest Aster progress?',/24 test checks/],['Latest Lisa native voice update?',/555/],['How is NewBrain vision and hearing progressing?',/672 of 768/],['Lisa R407?',/140 solid/],['Starter packs?',/95 reference/]]) assert.match(iris.answer({iris_projects:newest,topics:[],sources:{}},q,'',[],null)?.answer||'',pattern,q);
const dec28Archive=iris.validate(JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-12-28-1.json'),'utf8')));
assert.match(iris.answer({iris_projects:dec28Archive,topics:[],sources:{}},'Latest NewBrain progress?','',[],null).answer,/448 of 448/);
for(const question of ['What did Study 303 show?','NewBrain forgetting','Latest NewBrain progress?']){
  const a=iris.answer({iris_projects:newest,topics:[],sources:{}},question,'',[],null);
  for(const value of [/11 and 15 of those 20/,/20 and 23 of 64/,/missed the eight ordinary questions/,/no candidate was promoted/,/study303-learning/])assert.match(a.answer,value,question);
}
const currentNotes=iris.validate(JSON.parse(fs.readFileSync(path.join(docs,'knowledge/iris-projects-2026-12-27-3.json'),'utf8')));
const ask183=q=>iris.answer({iris_projects:currentNotes,topics:[],sources:{}},q,'',[],null)?.answer||'';
for(const [q,pattern] of [
 ['What did NewBrain Study 188 find?',/30 of 32/],
 ["How does Lisa's digital twin work?",/one-body\.html/],
 ['What is the one body plan?',/physical calibration/],
 ['Lisa R339?',/R337/],
 ['Latest NewBrain progress?',/60 correct assisted/],
 ['Compare NewBrain to other LLMs',/newbrain-comparison/],
 ['What did Study 210 find?',/64 of 64/],
 ['Lisa R323?',/106/],
 ['Latest HumanoidResearcher progress?',/arXiv/],
 ['How is NewBrain vision and hearing progressing?',/18 of 18/],
 ["How does Lisa's voice work?",/lisa-voice\.html/],
 ['Latest Lisa native voice update?',/4 of 10/],
 ['Latest Aster progress?',/121/],
 ['What did NewBrain Study 186 find?',/32\/32/],
 ['What did NewBrain Study 183 find?',/48\/48/],
 ['What is Vision Lab?',/calibrated cameras/],
 ['What are the Personhood Trials?',/six exhibits/],
 ['What makes a person?',/Picard/],
 ['Latest Lisa native voice update?',/0 of 2 complete sentences/],
 ['Latest Aster progress?',/Engineering/],
 ['Latest Bluebook progress?',/map pin/]
])assert.match(ask183(q),pattern,q);
