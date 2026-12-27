(()=>{
const slider=document.querySelector('#blend');
const view=slider.closest('figure');
function draw(){
  const pct=Number(slider.value);
  view.style.setProperty('--split',pct+'%');
  slider.setAttribute('aria-valuetext',pct+'% Kira World, '+(100-pct)+'% physical goal');
  view.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.split)===pct)));
}
slider.addEventListener('input',draw);
view.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{slider.value=b.dataset.split;draw()}));
view.querySelectorAll('[hidden]').forEach(el=>el.hidden=false);
view.classList.add('enhanced');
draw();
})();
