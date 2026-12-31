"""Independent Python implementation of the fictional R37 count audit.
No JS engine, external libraries, native model or network.
"""
import json,sys
from pathlib import Path
from collections import Counter,defaultdict

TOKENS=['m','l','ap','op','amp','<STOP>']
WORDS={'clean':['m','op','<STOP>'],'navigate':['m','ap','<STOP>'],'light':['l','amp','<STOP>']}
PROMPTS={'clean':['The floor is wet.','Wipe up the puddle.','Dry the tiled room.','Remove the spilled water.'],'navigate':['Find the way to the station.','Plan a route to the park.','Choose a path to the library.','Find a road through town.'],'light':['Make the desk brighter.','Illuminate the corner.','Read at night.','Brighten the dark hall.']}
SCHEDULES={'balanced':{'clean':2,'navigate':2,'light':2},'mapHeavy':{'clean':1,'navigate':3,'light':2},'mopHeavy':{'clean':3,'navigate':1,'light':2}}
MODES=['copy','prefix','cue','global']

def require(c,msg):
    if not c: raise ValueError(msg)

def verify(audit):
    schedule=audit['schedule']
    require(schedule in SCHEDULES,'unknown schedule')
    all_rows=[{'id':f'{cue}-{i}','cue':cue,'sentence':s,'target':WORDS[cue]} for cue,ss in PROMPTS.items() for i,s in enumerate(ss)]
    practice=[r for r in all_rows if int(r['id'][-1])<2]
    held=[r for r in all_rows if int(r['id'][-1])>=2]
    require(audit['trainIds']==[r['id'] for r in practice],'practice split changed')
    require(audit['heldIds']==[r['id'] for r in held],'held split changed')
    require(audit['presentations']==12 and audit['tokenUpdates']==36,'budget changed')
    def key(mode,cue,step,previous):
        return (cue if mode=='cue' or (mode=='prefix' and step==0) else '*',step,previous)
    counts={m:defaultdict(Counter) for m in MODES if m!='copy'}
    for m,table in counts.items():
        for row in practice:
            previous='<START>'
            for step,token in enumerate(row['target']):
                table[key(m,row['cue'],step,previous)][token]+=SCHEDULES[schedule][row['cue']]
                previous=token
    lookup={r['sentence']:r['target'] for r in practice}
    def answer(m,row):
        if m=='copy':return lookup.get(row['sentence'],[]),[]
        out=[]; trace=[];previous='<START>'
        for step in range(3):
            table=counts[m].get(key(m,row['cue'],step,previous))
            if not table:
                trace.append({'step':step,'prev':previous,'selected':None,'counts':None});break
            denominator=sum(table.values())
            ranked=sorted(TOKENS,key=lambda x:(-table[x],TOKENS.index(x)))
            selected=ranked[0]
            trace.append({'step':step,'prev':previous,'selected':selected,'counts':[{'token':t,'count':table[t],'prob':table[t]/denominator} for t in ranked],'denominator':denominator,'tie':table[ranked[0]]==table[ranked[1]]})
            out.append(selected)
            if selected=='<STOP>':break
            previous=selected
        return out,trace
    summary={}
    row_checks=0; token_checks=0
    for split,rows in [('practice',practice),('held',held)]:
        summary[split]={}
        require(set(audit[split])==set(MODES),'mode set changed')
        for m in MODES:
            actual=audit[split][m];expected=[]
            for row in rows:
                out,trace=answer(m,row)
                expected.append({**row,'output':out,'trace':trace,'opening':bool(out) and out[0]==row['target'][0],'exact':out==row['target'],'stopped':bool(out) and out[-1]=='<STOP>'})
            require(actual['rows']==expected,f'{split} {m} row/trace mismatch')
            for name in ['opening','exact','stopped']:
                require(actual[name]==sum(int(r[name]) for r in expected),f'{split} {m} {name} total mismatch')
            require(actual['total']==len(rows),f'{split} {m} denominator mismatch')
            summary[split][m]=[actual['opening'],actual['exact'],actual['total']]
            row_checks+=len(expected);token_checks+=sum(len(r['trace']) for r in expected)
    return {'valid':True,'schedule':schedule,'row_checks':row_checks,'token_trace_checks':token_checks,'summary':summary}

if __name__=='__main__':
    try:
        if len(sys.argv)!=2:raise ValueError('Usage: python verify-audit.py saved-audit.json')
        print(json.dumps(verify(json.loads(Path(sys.argv[1]).read_text())),indent=2))
    except (ValueError,KeyError,TypeError,OSError) as e:
        print('Verification rejected: '+str(e),file=sys.stderr);sys.exit(1)
