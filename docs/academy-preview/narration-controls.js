/* One click-driven narrator per preview page, using the unchanged Kira Arcade helper. */
(function(){'use strict';
const get=id=>document.getElementById(id);
const description='Optional browser narration uses the same gentle voice preference as the Arcade. Natural voices are preferred when installed; otherwise the browser selects an available English voice. Voice and availability depend on the browser or operating system. No microphone, account or live Ada.';
window.AcademyNarration={
 create(names){
  const groups=Object.fromEntries(names.map(name=>[name,{name,play:get(name+'-play'),stop:get(name+'-stop'),status:get(name==='lesson'?'narration-status':name+'-status'),transcript:get(name==='lesson'?'narration-transcript':name+'-transcript'),text:''}]));
  let active=null,voiceLabel='';
  const helper=window.KiraArcadeVoice?.create({onStatus(message){
   if(!active)return;
   if(message.includes('Narrating'))active.status.textContent='Narrating · '+voiceLabel+'. Stop or replay whenever you like.';
   else if(message.includes('could not play')||message.includes('unavailable'))active.status.textContent=message+'. Read the transcript below.';
   else if(message.includes('Sound on'))active.status.textContent='Voice ready · '+voiceLabel+'.';
   else active.status.textContent=message;
  }});
  const supported=Boolean(helper?.supported);
  function stopActive(){
   if(!active)return;
   const g=active;active=null;helper.stop();g.status.textContent='Narration stopped. Play / replay whenever you like.';
  }
  function set(name,text){
   const g=groups[name];if(!g)return;
   if(active===g)stopActive();g.text=text;g.transcript.textContent=text;
   g.status.textContent=supported?description:'Voice unavailable in this browser. The full transcript is below.';
   g.play.disabled=!supported;g.stop.disabled=!supported;
  }
  for(const g of Object.values(groups)){
   g.play.addEventListener('click',()=>{
    if(!supported||!g.text)return;stopActive();active=g;
    const voice=helper.chooseVoice();voiceLabel=voice?.name||'Browser English voice (voice name not available)';
    if(!helper.enable()){g.status.textContent='Voice unavailable in this browser. Read the transcript.';return}
    if(!helper.speak(g.text))g.status.textContent='Narration unavailable. Read the transcript.';
   });
   g.stop.addEventListener('click',()=>{if(active===g)stopActive();else g.status.textContent='This guide is stopped. Play / replay when ready.'});
  }
  return {set,stopActive,supported};
 }
};
})();
