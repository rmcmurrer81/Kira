(()=>{
 const figure=document.querySelector('.paint-loop'),video=figure.querySelector('video'),button=figure.querySelector('button');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let enabled=!reduced.matches, visible=false;
 function sync(){
   if(enabled && visible && !document.hidden) video.play().catch(()=>{button.textContent='Play animation'});
   else video.pause();
 }
 video.onplaying=()=>button.textContent='Pause animation';
 video.onpause=()=>button.textContent='Play animation';
 button.onclick=()=>{enabled=video.paused;sync()};
 button.hidden=false;
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',()=>{enabled=!reduced.matches;sync()});
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(video);
})();