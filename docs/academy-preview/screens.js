/* Screen navigation hides panels without remounting or resetting the live learner. */
(function(){'use strict';const get=id=>document.getElementById(id),modes={welcome:'welcome',classroom:'classroom',closing:'preview-complete'};
function display(mode,focus=true){if(!modes[mode])return;window.PublicNarration.stop();for(const [name,id] of Object.entries(modes))get(id).hidden=name!==mode;for(const name of Object.keys(modes))get('menu-'+name).setAttribute('aria-pressed',String(name===mode));if(focus){const target=mode==='classroom'?get('title'):mode==='welcome'?get('start-lessons'):get('return-classroom');target.focus({preventScroll:true});}if(window.matchMedia('(max-width:860px),(max-height:560px)').matches)window.scrollTo({top:0,behavior:'auto'});}
window.AcademyScreens={show:display};
for(const name of Object.keys(modes))get('menu-'+name).onclick=()=>display(name);
for(const id of ['start-lessons','return-classroom','skip-classroom'])get(id).onclick=e=>{e.preventDefault();display('classroom')};
get('sidebar-menu').onclick=()=>display('welcome');get('class-project').onclick=()=>display('closing');
const initial=location.hash==='#preview-complete'||location.hash==='#downloads'?'closing':location.hash==='#classroom'?'classroom':'welcome';display(initial,false);
})();
