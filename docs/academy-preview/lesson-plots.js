/* All plots use actual local model values returned by the existing learner. */
(function(){'use strict';
const NS='http://www.w3.org/2000/svg',color={teal:'#72e0d1',gold:'#f2cb82',ink:'#e9f5f8',muted:'#a5c4d4',grid:'#3b5a6e'};
const node=(tag,t)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;return n};
function svg(tag,attrs={},text){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;return e}
const lbl=(root,x,y,t,attrs={})=>root.append(svg('text',{x,y,fill:color.ink,'font-size':13,...attrs},t));
const line=(root,x1,y1,x2,y2,stroke=color.grid,attrs={})=>root.append(svg('line',{x1,y1,x2,y2,stroke,'stroke-width':1,...attrs}));
const rect=(root,x,y,w,h,fill)=>root.append(svg('rect',{x,y,width:Math.max(0,w),height:h,rx:4,fill}));
function frame(parent,title,description,w=610,h=245){const fig=node('figure');fig.className='model-plot';const cap=node('figcaption',title);fig.append(cap);const root=svg('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':description,preserveAspectRatio:'xMidYMid meet'});root.append(svg('title',{},title),svg('desc',{},description));fig.append(root);parent.append(fig);return {fig,root}}
function table(fig,headers,rows){const d=node('details');d.append(node('summary','View exact chart values'));const wrap=node('div');wrap.className='plot-table-wrap';const t=node('table'),head=node('thead'),tr=node('tr');headers.forEach(v=>{const a=node('th',v);a.scope='col';tr.append(a)});head.append(tr);t.append(head);const b=node('tbody');rows.forEach(values=>{const r=node('tr');values.forEach(v=>r.append(node('td',String(v))));b.append(r)});t.append(b);wrap.append(t);d.append(wrap);fig.append(d)}
function weights(parent,title,values,names){
 const {fig,root}=frame(parent,title,'Signed model weights; bars extend left for negative values and right for positive values.',610,216);
 const range=Math.max(.5,Math.ceil(Math.max(...values.map(Math.abs))*2)/2),left=190,right=575,mid=(left+right)/2,s=(right-left)/2/range;
 for(const f of [-1,-.5,0,.5,1]){const x=mid+f*(right-left)/2;line(root,x,24,x,176,f===0?color.ink:color.grid);lbl(root,x,196,(f*range).toFixed(2),{'text-anchor':'middle',fill:color.muted})}
 values.forEach((v,i)=>{const y=40+46*i;lbl(root,8,y+19,names[i]);rect(root,v<0?mid+v*s:mid,y,Math.abs(v)*s,28,v<0?color.gold:color.teal);lbl(root,12,y+34,v.toFixed(4),{'font-size':11,fill:color.muted})});
 lbl(root,390,214,'Signed weight value',{'text-anchor':'middle',fill:color.muted,'font-size':11});table(fig,['Parameter','Exact value'],values.map((v,i)=>[names[i],v.toPrecision(7)]));
}
function lossPair(parent,before,after){const {fig,root}=frame(parent,'What changed after one update?','Measured binary cross entropy for this example before and after one training step.',610,170);const max=Math.max(.01,before,after)*1.12,scale=380/max;for(let i=0;i<=4;i++){const x=150+i*95;line(root,x,15,x,125);lbl(root,x,145,(max*i/4).toFixed(2),{'text-anchor':'middle',fill:color.muted})}for(const [i,entry] of ['Before','After'].entries()){const v=[before,after][i],y=27+i*48;lbl(root,10,y+20,entry);rect(root,150,y,v*scale,26,i?color.teal:color.gold);lbl(root,Math.min(550,155+v*scale),y+20,v.toFixed(4),{fill:color.ink,'font-size':12})}table(fig,['State','Loss'],[['Before',before.toPrecision(7)],['After',after.toPrecision(7)]])}
function probability(parent,rows){const {fig,root}=frame(parent,'Reserved numeric examples: predicted probability','Probability of class 1 on untouched x values, shown by context. Circles represent context 0 and diamonds context 1. The dashed line marks 0.5.',610,325);const x=v=>75+(v+4)*475/8,y=v=>260-v*220;
 for(let i=0;i<=4;i++){let t=i/4;line(root,75,y(t),550,y(t),t===.5?color.gold:color.grid,t===.5?{'stroke-dasharray':'6 4'}:{});lbl(root,62,y(t)+4,t.toFixed(2),{'text-anchor':'end',fill:color.muted})}
 for(const v of [-4,-2,0,2,4]){line(root,x(v),40,x(v),260);lbl(root,x(v),282,v,{'text-anchor':'middle',fill:color.muted})}
 rows.forEach(r=>{const a=x(r.x),b=y(r.p);if(r.task===0)root.append(svg('circle',{cx:a,cy:b,r:6,fill:color.teal,stroke:'#0b1424','stroke-width':1.5}));else root.append(svg('path',{d:'M'+a+' '+(b-7)+' L'+(a+7)+' '+b+' L'+a+' '+(b+7)+' L'+(a-7)+' '+b+' Z',fill:color.gold,stroke:'#0b1424','stroke-width':1.5}))});
 lbl(root,75,18,'P(class 1)',{fill:color.muted});lbl(root,312,303,'Numeric input x',{'text-anchor':'middle',fill:color.muted});root.append(svg('circle',{cx:370,cy:16,r:5,fill:color.teal}),svg('path',{d:'M480 10l6 6-6 6-6-6Z',fill:color.gold}));lbl(root,383,20,'Context 0',{'font-size':11});lbl(root,492,20,'Context 1',{'font-size':11});
 table(fig,['Context','x','Target','Probability','Prediction'],rows.map(r=>[r.task,r.x,r.y,r.p.toPrecision(6),r.pred]));
}
function comparison(parent,entries){const {fig,root}=frame(parent,'Earlier versus new lessons: mean held-out loss','Lower loss is better. Each schedule has paired bars for old and new held-out examples. The full score table above reports accuracy separately.',610,290);const max=Math.max(.1,...entries.flatMap(([,r])=>[r.oldAfter.loss,r.newAfter.loss]))*1.06,scale=390/max;
 for(let i=0;i<=4;i++){const x=172+i*97.5;line(root,x,35,x,240);lbl(root,x,260,(max*i/4).toFixed(2),{'text-anchor':'middle',fill:color.muted})}
 entries.forEach(([m,r],i)=>{const y=45+i*48;lbl(root,8,y+22,m);rect(root,172,y,r.oldAfter.loss*scale,15,color.teal);rect(root,172,y+18,r.newAfter.loss*scale,15,color.gold)});
 rect(root,180,8,12,12,color.teal);lbl(root,199,19,'Old loss');rect(root,292,8,12,12,color.gold);lbl(root,311,19,'New loss');lbl(root,368,282,'Mean cross-entropy loss',{'text-anchor':'middle',fill:color.muted});table(fig,['Method','Old loss','New loss','Old correct','New correct'],entries.map(([m,r])=>[m,r.oldAfter.loss.toPrecision(7),r.newAfter.loss.toPrecision(7),r.oldAfter.correct+'/'+r.oldAfter.total,r.newAfter.correct+'/'+r.newAfter.total]));
}
function trace(parent,trace){const bins=[];for(let i=0;i<trace.length;i+=8){const group=trace.slice(i,i+8);bins.push({step:i+group.length,loss:group.reduce((s,r)=>s+r.lossBefore,0)/group.length})}if(!bins.length)return;
const {fig,root}=frame(parent,'Training loss through the new lesson sequence','Actual mean per-example pre-update loss in consecutive groups of eight updates. The plot describes training loss, not held-out performance.',610,290),max=Math.max(.01,...bins.map(r=>r.loss))*1.1,y=v=>235-v*195/max,x=i=>78+i*470/Math.max(1,bins.length-1);
 for(let i=0;i<=4;i++){const v=max*i/4;line(root,78,y(v),548,y(v));lbl(root,63,y(v)+4,v.toFixed(3),{'text-anchor':'end',fill:color.muted})}
 root.append(svg('polyline',{points:bins.map((v,i)=>x(i)+','+y(v.loss)).join(' '),fill:'none',stroke:color.teal,'stroke-width':3}));bins.forEach((v,i)=>{root.append(svg('circle',{cx:x(i),cy:y(v.loss),r:5,fill:color.gold,stroke:'#091725','stroke-width':1}));lbl(root,x(i),258,v.step,{'text-anchor':'middle',fill:color.muted,'font-size':11})});
 lbl(root,310,279,'Cumulative new-lesson updates',{'text-anchor':'middle',fill:color.muted});table(fig,['Updates completed','Group mean loss'],bins.map(r=>[r.step,r.loss.toPrecision(7)]));
}
window.LessonPlots={weights,lossPair,probability,comparison,trace};
})();
