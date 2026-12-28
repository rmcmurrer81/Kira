/* Shared enhancements. Everything essential remains visible without JavaScript. */
(() => {
  'use strict';
  const academyURL = new URL('coding-academy.html',document.currentScript?.src || document.baseURI);
  document.querySelectorAll('#primary-nav').forEach(links=>{
    if(Array.from(links.querySelectorAll('a')).some(a=>a.href===academyURL.href))return;
    const research=Array.from(links.querySelectorAll('a')).find(a=>a.pathname.endsWith('/research.html'));
    if(!research)return;
    const link=document.createElement('a');
    link.href=academyURL.href;
    link.textContent='Academy';
    research.before(link);
  });
  // Keep the shop available in the shared navigation on every current page.
  // The Support page also has static links and styles for the no-JS path.
  if (!document.querySelector('link[data-kira-shop-styles]')) {
    const styles = document.createElement('link');
    styles.rel = 'stylesheet';
    styles.href = new URL('shop.css?v=20260928', document.currentScript?.src || document.baseURI).href;
    styles.setAttribute('data-kira-shop-styles', '');
    document.head.appendChild(styles);
  }
  document.querySelector('.site-header')?.classList.add('shop-navigation');
  document.querySelectorAll('#primary-nav, .footlinks').forEach(links => {
    if (links.querySelector('a[href="https://shop.kiralabs.org/"], a[href="https://shop.kiralabs.org"]')) return;
    const shop = document.createElement('a');
    shop.href = 'https://shop.kiralabs.org/';
    shop.className = 'shop-link';
    shop.textContent = 'Shop';
    links.insertBefore(shop, links.querySelector('a.contact, a[href="contact.html"]'));
  });
  // Make the arcade discoverable on existing pages without editing every header.
  const arcadeUrl = new URL('arcade/', document.currentScript?.src || document.baseURI).href;
  const arcadePath = new URL(arcadeUrl).pathname;
  document.querySelectorAll('#primary-nav, .footlinks').forEach(links => {
    const linked = Array.from(links.querySelectorAll('a[href]')).some(a => {
      try {
        const u = new URL(a.href);
        return u.origin === new URL(arcadeUrl).origin && (u.pathname === arcadePath || u.pathname === arcadePath+'index.html');
      } catch { return false; }
    });
    if (linked) return;
    const a = document.createElement('a');
    a.href = arcadeUrl;
    a.className = 'arcade-link';
    a.textContent = 'Arcade';
    links.insertBefore(a, links.querySelector('a.shop-link, a.contact, a[href="contact.html"]') || null);
  });
  // Iris is already available from the floating launcher. The full-page guide
  // stays linked in the footer, not in the primary navigation.
  const irisUrl = new URL('iris.html', document.currentScript?.src || document.baseURI).href;
  document.querySelectorAll('#primary-nav a[href], .site-header nav a[href]').forEach(a => {
    if (a.href === irisUrl) a.remove();
  });
  document.querySelectorAll('.footlinks').forEach(links => {
    if (Array.from(links.querySelectorAll('a[href]')).some(a => a.href === irisUrl)) return;
    const a = document.createElement('a');
    a.href = irisUrl;
    a.textContent = 'Ask Iris';
    links.insertBefore(a, links.querySelector('a[href="contact.html"],a.contact') || null);
  });
  // The stand-alone business and investor pages use a different footer.
  document.querySelectorAll('.site-footer .footer-inner').forEach(footer => {
    if (Array.from(footer.querySelectorAll('a[href]')).some(a => a.href === irisUrl)) return;
    const a = document.createElement('a');
    a.href = irisUrl;
    a.textContent = 'Ask Iris';
    footer.appendChild(a);
  });
  // Contact is a message channel; Iris is a separate informational guide.
  document.querySelectorAll('.footlinks a[href="contact.html"]').forEach(a=>{
    if(a.textContent.includes('Iris')) a.textContent='Contact Robert';
  });
  document.body.classList.add('js');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  const close = () => { if (menu && nav) { menu.setAttribute('aria-expanded', 'false'); menu.textContent = 'Menu'; nav.classList.remove('open'); } };
  if (menu && nav) {
    menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); menu.textContent = open ? 'Close' : 'Menu'; });
    nav.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { close(); menu.focus(); } });
    window.matchMedia('(min-width: 1001px)').addEventListener('change', close);
  }
  document.querySelectorAll('img[data-existing-asset]').forEach(img => {
    const unavailable = () => {
      if (img.nextElementSibling?.classList.contains('media-unavailable')) return;
      img.hidden = true;
      const text = document.createElement('span'); text.className = 'media-unavailable';
      text.textContent = 'Image unavailable here. Open the original image to view this documented work.';
      img.insertAdjacentElement('afterend', text);
    };
    const handleFailure = () => {
      // The GitHub branch includes the original assets. The downloadable review
      // bundle can also view them from the current public site without changing it.
      if (!img.dataset.triedPublic && location.protocol === 'file:') {
        img.dataset.triedPublic = 'true'; img.src = 'https://kiralabs.org/' + img.dataset.existingAsset;
      } else unavailable();
    };
    img.addEventListener('error', handleFailure);
    if (img.complete && !img.naturalWidth) handleFailure();
  });
  document.querySelectorAll('img:not([data-existing-asset]):not([data-timeline-image])').forEach(img => {
    const failed = () => {
      if (img.closest('.brandmark')) { img.hidden = true; img.parentElement.textContent = 'K'; return; }
      if (img.dataset.failureShown) return;
      img.dataset.failureShown = 'true';
      const note = document.createElement('span'); note.className = 'asset-warning';
      note.textContent = 'Existing site image · connect to the internet to view';
      img.style.visibility = 'hidden'; img.insertAdjacentElement('afterend', note);
    };
    img.addEventListener('error', failed, {once:true});
    if (img.complete && !img.naturalWidth) failed();
  });

  // One original floating entrypoint on the public site; the dedicated Iris
  // page and its embedded view must never create a second/re-entrant widget.
  if (!/\/iris\.html$/i.test(location.pathname) && !document.getElementById('kira-iris-widget')) {
    const sharedScriptBase = document.currentScript?.src || document.baseURI;
    const widgetStyles = document.createElement('link');
    widgetStyles.rel = 'stylesheet';
    widgetStyles.href = new URL('iris-float.css?v=20261101.1', sharedScriptBase).href;
    widgetStyles.setAttribute('data-kira-iris-widget-styles', '');
    document.head.appendChild(widgetStyles);

    const widget = document.createElement('div');
    widget.className = 'kira-iris-widget';
    widget.id = 'kira-iris-widget';
    widget.innerHTML = `
      <button type="button" class="kira-iris-launcher" id="kira-iris-open"
        aria-haspopup="dialog" aria-controls="kira-iris-panel" aria-expanded="false"
        aria-label="Open Ask Iris, the Kira Labs website guide">
        <span class="kira-iris-mark" aria-hidden="true">I</span>
        <span class="kira-iris-launcher-label">Ask Iris</span>
      </button>
      <section id="kira-iris-panel" class="kira-iris-panel" role="dialog"
        aria-modal="false" aria-labelledby="kira-iris-panel-title" hidden>
        <div class="kira-iris-panel-head">
          <span class="kira-iris-mark" aria-hidden="true">I</span>
          <div class="kira-iris-panel-brand">
            <strong id="kira-iris-panel-title">Ask Iris</strong>
            <small>Kira Labs website guide</small>
          </div>
          <div class="kira-iris-panel-actions">
            <a class="kira-iris-full" aria-label="Open full Iris page" title="Open full Iris page" href="iris.html">↗</a>
            <button type="button" class="kira-iris-close" aria-label="Close Iris chat" title="Close Iris chat">×</button>
          </div>
        </div>
        <iframe class="kira-iris-frame" title="Iris interactive chat and published Kira Labs answers"></iframe>
        <div class="kira-iris-panel-foot">Published information · Not a message to Robert</div>
      </section>`;
    document.body.appendChild(widget);

    const launcher = widget.querySelector('#kira-iris-open');
    const panel = widget.querySelector('#kira-iris-panel');
    const closer = widget.querySelector('.kira-iris-close');
    const frame = widget.querySelector('.kira-iris-frame');
    widget.querySelector('.kira-iris-full').href = new URL('iris.html', sharedScriptBase).href;

    function closeIris(restoreFocus = true) {
      if (panel.hidden) return;
      panel.hidden = true;
      launcher.setAttribute('aria-expanded', 'false');
      if (restoreFocus) launcher.focus();
    }
    function openIris() {
      panel.hidden = false;
      launcher.setAttribute('aria-expanded', 'true');
      // Load once on first use; closing never discards the conversation.
      if (!frame.hasAttribute('src')) frame.src = new URL('iris.html?embed=1&v=20261101.2', sharedScriptBase).href;
      closer.focus();
    }
    launcher.addEventListener('click', () => panel.hidden ? openIris() : closeIris());
    closer.addEventListener('click', () => closeIris());
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) {
        event.preventDefault();
        closeIris();
      }
    });
    document.addEventListener('pointerdown', event => {
      if (!panel.hidden && !widget.contains(event.target)) closeIris(false);
    });
    window.addEventListener('message', event => {
      if (event.origin === location.origin && event.source === frame.contentWindow &&
          event.data?.type === 'kira-iris-close') closeIris();
    });
  }

  // Partner path: place Partners after Support on root AND nested pages.
  // Resolve URLs relative to this shared script instead of comparing raw hrefs.
  const partnerNav=document.getElementById('primary-nav');
  if(partnerNav){
    const source=document.currentScript?.src||document.baseURI;
    const partnerHref=new URL('partners.html',source).href;
    const supportHref=new URL('support.html',source).href;
    const existing=Array.from(partnerNav.querySelectorAll('a[href]')).some(a=>a.href===partnerHref);
    if(!existing){
      const supportLink=Array.from(partnerNav.querySelectorAll('a[href]')).find(a=>a.href===supportHref);
      const item=document.createElement('a');item.href=partnerHref;item.textContent='Partners';
      if(supportLink)supportLink.insertAdjacentElement('afterend',item);
      else partnerNav.appendChild(item);
    }
  }
})();

/* Kira Labs · project finder and reading paths. No network search or tracking. */
(()=>{
  const main=document.querySelector('main'), src=document.currentScript?.src;
  if(!main||!src||window.self!==window.top)return;
  const base=new URL('.',src),url=p=>new URL(p,base).href;
  const file=location.pathname.split('/').pop()||'index.html', page=file.replace('.html','');
  if(!document.querySelector('link[href*="labs.css"]')){
    const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href=url('field-guide.css');document.head.append(sheet)
  }
  const isArcade=location.pathname.includes('/arcade/'), report=location.pathname.includes('/reports/');
  if(isArcade&&!document.querySelector('.ar-hero')&&!/learn|first-game/.test(page))return;
  if(report)document.body.classList.add('kl28-report');
  const home=page==='index'&&!isArcade&&!!main.querySelector('.hl-hero');
  const path=isArcade?'arcade':page;
  const el=(tag,cls='',text='')=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text)x.textContent=text;return x};
  const btn=(cls,t)=>{let x=el('button',cls,t);x.type='button';return x};
  const catalog={
   brain:['NewBrain','How can a model learn from experience?','neural','newbrain.html','intelligence memory ai language'],
   writer:['Inside Study 247','Why understanding a question can still lead to a wrong answer','neural','newbrain.html#meaning-247','dictionary language intention'],
   compare:['NewBrain and LLMs','Compare language, memory and embodiment','optics','newbrain-comparison.html','models benchmark results'],
   lisa:['Lisa’s body','From the first printed parts to a connected frame','hand','companion-robotics.html','robotics robot humanoid ribs skull hardware cad'],
   paint:['One body, two environments','Slide between Lisa’s two painting studios','@lisa-sunflower-physical','one-body.html','digital twin Lisa sunflower RobotOS'],
   sound:['Lisa’s voice','Follow a sound from airflow to speech','sound','lisa-voice.html','audio listen talking'],
   eyes:['Vision and hearing','How can Lisa match a voice to a face?','eyes','vision-hearing.html','stereo camera depth microphones'],
   world:['Kira World','Explore a home, a city and the people inside','world','kira-world.html','virtual companions'],
   louvre:['Inside the Louvre','Visit the virtual gallery in Kira World','@kira-world-louvre-gallery-20261108.jpg','kira-world.html#development-screenshots-2026-11-08','museum paris tour art'],
   aster:['Aster’s workstation','Follow an unfinished draft across eight modes','aster','projects.html#aster-session','programming session'],
   academy:['Coding Academy','Build a model from your first line of code','school','coding-academy.html','learn course ada'],
   trial:['The Personhood Trials','Explore the proposed courtroom activity','@personhood-court','coding-academy.html#activities','philosophy rights classroom'],
   arcade:['Play in the Arcade','Games, puzzles and coding challenges','arcade','arcade/','learn games byte bolt'],
   lab:['Lab timeline','Find a milestone or let the timeline surprise you','journal','progress.html','history progress'],
   updates:['Lab notes','Browse the latest experiments and setbacks','journal','updates.html','news update archive'],
   research:['Research','Investigate the questions behind the prototypes','optics','research.html','science'],
   watch:['Watch the demos','Meet Lisa and Evelyn through the lab films','cinema','demos.html','film videos demonstrations'],
   films:['Video Studio','From storyboard to edited scene','cinema','video-studio.html','movie production'],
   evelyn:['Evelyn Hart','Explore the research library and avatar','library','evelyn-hart.html','history voice'],
   patients:['Patient Horizon','Explore a clinical simulation prototype','@patient-horizon-lung-concept-2026-10','patient-horizon.html','health medicine medical'],
   creator:['Person Creator','See how shared knowledge and personal history differ','@room-dec27','kira-world-person-creator.html','starter packs'],
   avatar:['Avatar Builder','See how a virtual body moves','hand','kira-world-avatar-builder.html','movement geometry'],
   apps:['Tools and apps','Discover the software collection','school','tools-apps.html','ShiftBrief Sarah travel bluebook'],
   evidence:['Evidence library','Read the test records and their limits','journal','evidence.html','benchmarks results'],
   projects:['All projects','See the full project collection','world','projects.html','list'],
   support:['Support the lab','See what your support makes possible','journal','support.html','donate'],
   about:['Meet Robert','The story behind Kira Labs','@robert-mcmurrer-portrait','about.html','founder'],
   iris:['Ask Iris','Find a topic with the website guide','optics','iris.html','assistant help'],
   contact:['Contact the lab','Get in touch with Robert','library','contact.html','email partnership'],
   invent:['IdeaForge','Follow an invention from idea to review','journal','tools-apps.html#ideaforge','invent designs'],
   builder:['HumanoidResearcher','Explore robotics research tools','hand','tools-apps.html#humanoidresearcher','robots'],
   book:['BlueBook','Look inside the BlueBook project','library','tools-apps.html#bluebook','maps'],
   health:['Healthspan Lab','Review the research scope','optics','tools-apps.html#healthspan','medical'],
   voice:['Voice Designer','Explore the voice design guide','sound','voice-designer-guide.html','audio'],
   robolab:['Watch Lisa’s story','See the companion robotics film','@lisa-sunflower-virtual','companion-robotics.html#lisa-progress-film','video movie'],
   motion:['Avatar movement','Watch a recorded sitting test','@room-dec27','kira-world-avatar-builder.html#ab-motion-demo','video demo'],
   reel:['Research films','Explore the video collection','cinema','research.html#watch-videos','video demonstrations'],
   shift:['ShiftBrief','Follow a shift handover','journal','shiftbrief.html','work'],
   sarah:['Sarah Travel','Explore the travel project','world','sarah-travel.html','tourism'],
   florence:['Florence Nightingale','Read the historical project plan','library','florence-nightingale.html','health history'],
   partners:['Partners','Explore collaboration with the lab','journal','partners.html','collaboration']
  };
  const asset=k=>{let p=catalog[k][2];return url('assets/'+(p.startsWith('@')?p.slice(1):'field-'+p)+(/\.(jpg|webp)$/.test(p)?'':'.webp'))};
  function card(k,small=false){
   let [title,desc]=catalog[k],a=el('a','kl28-card'),img=el('img'),body=el('span');
   a.href=url(catalog[k][3]);img.alt='';img.src=asset(k);img.loading='lazy';img.decoding='async';
   body.append(el('strong','',title),el('small','',desc));a.append(img,body,el('i','','↗'));a.lastChild.setAttribute('aria-hidden','true');return a
  }
  const dialog=el('dialog','kl28-finder'),search=el('input'),results=el('div','kl28-results'),close=btn('kl28-button','Close ×'),heading=el('div','kl28-line'),count=el('span','kl28-label');
  dialog.setAttribute('aria-label','Find a Kira Labs project');search.type='search';search.placeholder='Try “Lisa”, “games” or “voice”';search.setAttribute('aria-label','Search projects and topics');
  count.setAttribute('role','status');heading.append(count,close);dialog.append(heading,search,results);document.body.append(dialog);
  function filter(){const words=search.value.trim().toLowerCase().split(/\s+/);let keys=Object.keys(catalog).filter(k=>words.every(w=>catalog[k].join(' ').toLowerCase().includes(w)));count.textContent=keys.length+' destinations';results.replaceChildren(...keys.map(k=>card(k)));if(!keys.length)results.append(el('p','','No matches. Try “research” or “Kira World”.'));results.scrollTop=0}
  function open(){search.value='';filter();dialog.showModal();search.focus()}
  close.onclick=()=>dialog.close();search.oninput=filter;results.onclick=e=>{if(e.target.closest('a'))dialog.close()};
  dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()};
  search.onkeydown=e=>{if(e.key==='Enter')results.querySelector('a')?.click()};
  const finder=btn('kl28-find','Find a project');finder.setAttribute('aria-haspopup','dialog');finder.onclick=open;
  const row=document.querySelector('.site-header .navrow')||document.querySelector('.navrow');
  if(row){const f=btn('kl28-lens','');f.title='Find a project';f.setAttribute('aria-label',f.title);f.setAttribute('aria-haspopup','dialog');f.onclick=open;row.append(f)}
  function deck(title,keys,find=false){
    const d=el('aside','kl28-deck'),line=el('div','kl28-line'),g=el('div','kl28-grid');
    d.setAttribute('aria-label',title);line.append(el('h2','',title));if(find)line.append(finder);
    for(let k of keys)g.append(card(k));d.append(line,g);return d
  }
  if(home||page==='projects'){
   main.firstElementChild.after(deck(home?'Explore the lab':'Find your way around',['brain','lisa','world','arcade'],true))
  }
  const group=/evelyn|florence/.test(path)?'history':/newbrain|evidence|results|research|knowledge/.test(path)?'mind':/kira-world|avatar/.test(path)?'world':/voice|one-body|robot|vision/.test(path)?'robot':/academy|arcade|learn/.test(path)?'play':'general';
  const picks={
    history:['louvre','creator','watch','films','lab','brain'],mind:['compare','eyes','sound','writer','lisa','lab'],world:['paint','creator','avatar','louvre','brain','aster'],robot:['eyes','sound','paint','lisa','writer','world'],play:['academy','trial','arcade','brain','watch','apps'],general:['world','brain','lisa','watch','lab','academy']
  };
  const custom={index:['writer','aster','lab','watch','academy','louvre'],progress:['updates','watch','research'],projects:['evelyn','patients','apps','lab'],updates:['lab','evidence','watch'],about:['watch','projects','support','contact'],support:['projects','about','contact'],partners:['projects','contact','research'],contact:['about','support','partners'],privacy:['iris','knowledge','contact'].map(k=>k==='knowledge'?'evidence':k),'coding-academy':['brain','arcade','trial','aster'],arcade:['trial','academy','brain','films'],'patient-horizon':['evelyn','eyes','research','evidence'],'video-studio':['louvre','watch','world'],'lisa-voice':['eyes','brain','paint','lisa'],'newbrain':['sound','aster','compare','eyes','lab','watch'],'companion-robotics':['sound','eyes','paint','brain','lab'],'kira-world':['aster','paint','creator','louvre','avatar'],research:['writer','sound','eyes','evidence','lab'],'one-body':['lisa','eyes','world','brain'],iris:['projects','lab','updates']};
  let keys=(custom[path]||picks[group]).filter(k=>!url(catalog[k][3]).split('#')[0].endsWith('/'+file)||report);
  if(isArcade)keys=custom.arcade.slice();
  if(page==='demos')keys=['reel','motion','robolab','films'];
  if(page==='coding-academy')keys=['arcade','brain','watch','aster'];
  if(page==='tools-apps')keys=['aster','voice','academy','arcade'];
  if(page==='updates')keys=['lab','evidence','watch','research'];
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  function story(k){
    let a=card(k);a.className='kl28-story';
    const img=a.firstChild,still=img.src,visual=catalog[k][2];
    a.children[1].prepend(el('b','kl28-label','Connected project'));a.children[1].append(el('em','','Explore →'));
    if(['sound','neural'].includes(visual)){
      let played=false;
      const io=new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!motion.matches&&!played){played=true;img.src=still.replace('.webp','.gif');setTimeout(()=>img.src=still,4300);io.disconnect()}});
      io.observe(img)
    }
    return a
  }
  const settings={
    newbrain:'main>section.section.rule',updates:'main .reading-update',
    'kira-world-avatar-builder':'main>section[id^="avatar-"]',
    research:'main>section[id*="2026"],main>section[id$="oct28"]',
    evidence:'main>section[id*="2026"],main>section[id$="oct28"]',
    'companion-robotics':'main>section[id*="2026"],main>section[id^="lisa-r"],main>section[id^="lisa-service"]'
  };
  const selector=settings[page], items=selector?[...main.querySelectorAll(selector)].filter(x=>!x.querySelector('video,iframe,[data-video],.video-player')):[];
  if(items.length>5){
    const bar=el('aside','kl28-archive'),input=el('input'),status=el('span','kl28-label'),clear=btn('kl28-button','Clear'),line=el('div','kl28-line');
    input.type='search';input.placeholder='Search the archive';input.setAttribute('aria-label','Search this archive');status.setAttribute('role','status');
    line.append(input,clear);bar.append(status,el('h2','',page==='updates'?'Development notes':'Research archive'),line);
    items[0].before(bar);
    const rows=items.map((node,i)=>{
      const title=node.querySelector('h2,h3')?.textContent.trim()||node.id.replaceAll('-',' ')||'Research note '+(i+1),d=el('details','kl28-row'),s=el('summary'),label=node.querySelector('.eyebrow,.ev-kicker,.kw-eyebrow')?.textContent.trim()||'';
      if(page==='updates'){
        const text=title+' '+label,photo=el('img');
        photo.src=asset(/voice|speech/i.test(text)?'sound':/eye|hearing|depth|vision/i.test(text)?'eyes':/skull|ribs?|robot|spine|jaw|cad/i.test(text)?'lisa':/aster/i.test(text)?'aster':/academy|learn to code/i.test(text)?'academy':/world|avatar/i.test(text)?'world':/brain|model|language/i.test(text)?'brain':'lab');
        photo.loading='lazy';photo.alt='';s.append(photo);s.classList.add('kl28-illustrated')
      }
      s.append(el('span','',label.length<95?label:''),el('strong','',title.replace(/([.!?])([A-Z])/g,'$1 $2')));node.before(d);d.append(s,node);
      if(i===0&&page==='updates')d.open=true;
      return {node,d,terms:(node.textContent+' '+node.id).toLowerCase()}
    });
    let limit=10;
    const more=btn('kl28-button kl28-more','More entries ↓');rows.at(-1).d.after(more);
    function show(){
      let matches=0,words=input.value.toLowerCase().trim().split(/\s+/);
      rows.forEach(r=>{r.d.hidden=!words.every(w=>r.terms.includes(w))||++matches>limit});
      status.textContent=matches?Math.min(matches,limit)+' of '+matches+' entries':'No results. Try a shorter search.';
      more.hidden=matches<=limit
    }
    input.oninput=()=>{limit=10;show()};more.onclick=()=>{limit+=15;show()};clear.onclick=()=>{input.value='';input.oninput();input.focus()};
    function reveal(){
      const target=document.getElementById(location.hash.slice(1)),i=target?rows.findIndex(r=>r.node.contains(target)):-1;
      if(i<0)return;
      input.value='';limit=Math.max(limit,i+1);show();rows[i].d.open=true;
      requestAnimationFrame(()=>target.scrollIntoView({block:'start'}))
    }
    show();reveal();addEventListener('hashchange',reveal);
    if(keys.length>3&&page!=='updates')bar.before(story(keys.shift()));
  }
  if(report){
    const parts=[...main.querySelectorAll('section.transcript-page, section.report-page')];
    if(parts.length>6){
      parts.forEach((node,i)=>{
        const d=el('details','kl28-row'),title=node.querySelector('.report-eyebrow,h2')?.textContent||'Source page '+(i+1);
        const summary=el('summary');summary.append(el('strong','',title));d.append(summary);node.before(d);d.append(node);d.open=i===0
      });
      const revealPage=()=>{let n=document.getElementById(location.hash.slice(1));if(n?.closest('.kl28-row')){n.closest('.kl28-row').open=true;n.scrollIntoView()}};
      revealPage();addEventListener('hashchange',revealPage)
    }
    if(parts.length>=2)(parts[0].closest('details')||parts[0]).insertAdjacentElement('afterend',story(/evelyn/i.test(document.title)?'evelyn':'brain'));
    else if(main.children.length>3)main.children[Math.floor(main.children.length/2)].before(story(/evelyn/i.test(document.title)?'evelyn':'research'));
  }
  const sections=[...main.children].filter(s=>s.matches('section:not(.kl28-feature),.nb-viz,.ab-visual')&&!s.closest('.kl28-row'));
  if(!report&&page!=='progress'&&page!=='iris'&&sections.length>=4&&keys.length>=4){
    sections[Math.floor(sections.length*.55)].before(story(keys.shift()));
    if(sections.length>=8&&keys.length>=4)sections[Math.floor(sections.length*.83)].before(story(keys.shift()))
  }
  const breaks={
   about:['.kb-process-section','world'], 'coding-academy':['#ada','academy'],
   'companion-robotics':['#architecture','builder'], 'kira-world-avatar-builder':['#current-status','world'],
   newbrain:['.nb-viz-evidence','paint'],research:['#human-ai-wellbeing','patients'],
   'kira-world-person-creator':['#temporary-ai-creator','world'],
   'kira-world-tools':['#evidence','creator'], 'evelyn-conversation':['#evidence','sound'],
   'evelyn-library':['#evidence','louvre'], 'patient-horizon':['#evidence','health']
  };
  if(breaks[page]){
    const [at,k]=breaks[page],target=main.querySelector(at);
    if(target&&!target.closest('.kl28-row')&&!target.previousElementSibling?.matches('.kl28-story')){
       const f=el('figure','kl28-panorama'),img=el('img'),caption=el('figcaption'),a=el('a','',catalog[k][0]+' ↗');
       img.loading='lazy';img.src=asset(k);img.alt='';a.href=url(catalog[k][3]);caption.append('Concept art   /   ',a);f.append(img,caption);target.before(f)
    }
  }
  if(page!=='iris'&&!main.matches('.game')){
    const end=deck(report?'Explore the research':'Keep exploring',keys.slice(0,3),!home&&page!=='projects');
    end.querySelector('.kl28-grid').classList.add('kl28-three');
    main.after(end)
  }
})();
// Keep older dispatches available without a long uninterrupted column on phones.
(()=>{
  if(window.self!==window.top)return;
  function gather(selector,title,keep){
    const notes=[...document.querySelectorAll(selector)].slice(keep);
    if(notes.length<4)return;
    const box=document.createElement('details'),heading=document.createElement('summary');
    box.className='kl28-row';heading.textContent=title;
    box.style.paddingInline='0.75rem';
    notes[0].before(box);box.append(heading,...notes);
    function reveal(){const t=document.getElementById(location.hash.slice(1));if(t&&box.contains(t)){box.open=true;t.scrollIntoView()}}
    reveal();addEventListener('hashchange',reveal)
  }
  gather('#evidence>.hl-shell>p.hl-evidence-caveat','Browse October and November research notes',1);
  gather('.nb-viz-archive-link>div>p:not(.nb-eyebrow)','Read earlier NewBrain experiments',1);
})();
