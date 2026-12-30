from pathlib import Path
import json
import time
import os
BASE_URL=os.environ.get('KIRA_QA_BASE','http://127.0.0.1:8765/').rstrip('/')+'/'
MODE_SUFFIX='-live' if 'kiralabs.org' in BASE_URL else ''
from playwright.sync_api import sync_playwright

out=Path("qa/visual-review")
out.mkdir(exist_ok=True,parents=True)
pages=["index.html","kira-world.html","kira-world-avatar-builder.html","kira-world-home.html","kira-world-notebook.html","about.html","contact.html","companion-robotics.html","newbrain.html","evelyn-release.html","evelyn-help-preview.html","neurotechnology.html"]
report=[]
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,args=["--no-sandbox"])
    for device,viewport in [("desktop",{"width":1440,"height":900}),("wide",{"width":1980,"height":900}),("tablet",{"width":980,"height":844}),("mobile",{"width":390,"height":844})]:
        context=browser.new_context(viewport=viewport,device_scale_factor=1)
        for name in pages:
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda err: errors.append(str(err)))
            page.goto(BASE_URL+name+"?visual_qa=20261020-final-4",wait_until="domcontentloaded",timeout=45000)
            page.wait_for_timeout(750)
            path=out/(name.replace(".html","")+"-"+device+MODE_SUFFIX+".jpg")
            page.screenshot(path=str(path),quality=87,type="jpeg",full_page=False)
            geometry=page.evaluate("""() => {
              const sel=['.xf-hero','.xf-hero-copy','.xf-hero-visual','.xf-hero-visual>img','.xf-display','.xf-world-panorama','.xf-section','.xf-card-grid','.hl-hero','.hl-hero-photo','.hl-evidence','.hl-programs'];
              const result={}; for(const s of sel){const e=document.querySelector(s); if(!e)continue; const r=e.getBoundingClientRect();result[s]={x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)};}
              result.scrollWidth=document.documentElement.scrollWidth;
              result.viewportWidth=innerWidth;
              result.researchPillCircles=[...document.querySelectorAll('.hl-research-ribbon .hl-pillar-mark')].map(el=>{const b=el.getBoundingClientRect();return {x:Math.round(b.x*10)/10, y:Math.round(b.y*10)/10, w:Math.round(b.width*10)/10, h:Math.round(b.height*10)/10};});
              result.heroImgNaturalWidth=document.querySelector('.xf-hero-visual img')?.naturalWidth;
              result.heroImgNaturalHeight=document.querySelector('.xf-hero-visual img')?.naturalHeight;
              const heroImg=document.querySelector('.kw-avatar-page .ab-character-portrait img, .kw-detail .kw-hero-art img');
              result.kiraTopicHero=heroImg ? {naturalWidth:heroImg.naturalWidth,naturalHeight:heroImg.naturalHeight,src:heroImg.getAttribute('src'),fit:getComputedStyle(heroImg).objectFit,position:getComputedStyle(heroImg).objectPosition} : null;
              result.kiraPortraitRoutes=[...document.querySelectorAll('.kw-detail .kw-route img[src*="evelyn-hart-holographic"]')].map(img=>({src:img.getAttribute('src'),fit:getComputedStyle(img).objectFit}));
              if(document.querySelector('.neuro')){
                const roadmap=document.querySelector('.nt-roadmap-grid'), mobile=document.querySelector('.nt-map-mobile'), visual=document.querySelector('.nt-roadmap-map svg'),hero=document.querySelector('.neuro-hero img');
                // Measure actual rendered SVG text extents in screen CSS pixels; hidden mobile diagram is tested separately.
                const screenBox=el=>{const b=el.getBBox(),m=el.getScreenCTM();const pts=[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>new DOMPoint(x,y).matrixTransform(m));return {left:Math.min(...pts.map(q=>q.x)),right:Math.max(...pts.map(q=>q.x)),top:Math.min(...pts.map(q=>q.y)),bottom:Math.max(...pts.map(q=>q.y))}};
                const visible=getComputedStyle(visual).display!=='none';
                const headingRects=visible?[...document.querySelectorAll('#roadmap-column-headings>text')].map(el=>({text:el.textContent,...screenBox(el)})).sort((a,b)=>a.left-b.left):[];
                const headingMinGap=headingRects.length===4?Math.min(...headingRects.slice(1).map((b,i)=>b.left-headingRects[i].right)):null;
                const headingRowGap=headingRects.length===4?screenBox(visual.querySelector('circle')).top-Math.max(...headingRects.map(x=>x.bottom)):null;
                result.neuroRoadmap={headingRects,headingMinGap,headingRowGap,cards:roadmap?.children.length||0,columns:getComputedStyle(roadmap).gridTemplateColumns,
                mobileDiagram:getComputedStyle(mobile).display!== 'none',desktopDiagram:getComputedStyle(visual).display!== 'none',
                heroLoaded:hero?.naturalWidth>0,anchors:[...document.querySelectorAll('.nt-roadmap-nav a')].every(a=>document.querySelector(a.hash)),
                cardWidths:[...roadmap.children].map(c=>Math.round(c.getBoundingClientRect().width)),hasKira:!!document.querySelector('#kira-labs-embodiment'),hasIris:!!document.querySelector('#kira-iris-open')};
              }
              return result;
            }""")
            report.append({"page":name,"device":device,"geometry":geometry,"errors":errors,"screenshot":str(path)})
            if name=="index.html":
                circles=geometry.get("researchPillCircles",[])
                if len(circles)!=5:
                    raise RuntimeError(f"Homepage expected five research circles, got {len(circles)}")
                if device=="tablet":
                    for a,b in [(0,3),(1,4)]:
                        if abs(circles[a]["x"]-circles[b]["x"])>1:
                            raise RuntimeError(f"Research circle alignment drift at {device}: {a+1} vs {b+1}: {circles}")
                if geometry["scrollWidth"]>geometry["viewportWidth"]+1:
                    raise RuntimeError(f"Unexpected horizontal overflow on {device}: {geometry}")
            if name in ("kira-world-avatar-builder.html","kira-world-home.html","kira-world-notebook.html"):
                art=geometry.get("kiraTopicHero")
                if not art or not art["naturalWidth"]:
                    raise RuntimeError(f"{name} {device}: topic hero asset did not load: {art}")
                if name=="kira-world-notebook.html" and art["naturalWidth"]<1600:
                    raise RuntimeError(f"Notebook art too low resolution for desktop: {art}")
                if name=="kira-world-notebook.html" and art["fit"]!="contain":
                    raise RuntimeError(f"Notebook full scene crops a person's face: {art}")
                if name=="kira-world-avatar-builder.html" and art["fit"]!="contain":
                    raise RuntimeError(f"Avatar hero framing could crop head: {art}")
                if any(item["fit"]!="contain" for item in geometry["kiraPortraitRoutes"]):
                    raise RuntimeError(f"Related Avatar Builder route crops portrait: {geometry['kiraPortraitRoutes']}")
                if geometry["scrollWidth"]>geometry["viewportWidth"]+1:
                    raise RuntimeError(f"{name} {device}: horizontal overflow {geometry}")
            if name=="neurotechnology.html":
                g=geometry.get("neuroRoadmap")
                if not g or g["cards"]!=6 or not g["heroLoaded"] or not g["anchors"] or not g["hasKira"] or not g["hasIris"]:
                    raise RuntimeError(f"Neurotechnology roadmap missing expected content: {g}")
                if geometry["scrollWidth"]>geometry["viewportWidth"]+1 or errors:
                    raise RuntimeError(f"Neurotechnology page overflow or JS error: {device} {geometry} {errors}")
                if device=="mobile" and (not g["mobileDiagram"] or g["desktopDiagram"] or len(g["columns"].split())!=1):
                    raise RuntimeError(f"Mobile roadmap is not single column: {g}")
                if device!="mobile" and (g["mobileDiagram"] or not g["desktopDiagram"]):
                    raise RuntimeError(f"Desktop roadmap diagram visibility: {g}")
                if device!="mobile":
                    if len(g["headingRects"])!=4 or g["headingMinGap"]<8 or g["headingRowGap"]<4:
                        raise RuntimeError(f"Overlapping roadmap column headings or inadequate spacing ({device}): {g}")
                    page.locator('.nt-roadmap-map svg').scroll_into_view_if_needed()
                    page.wait_for_timeout(180)
                    page.screenshot(path=str(out/("neurotechnology-"+device+MODE_SUFFIX+"-roadmap-diagram.jpg")),quality=90,type="jpeg",full_page=False)
                elif g["headingRects"]:
                    raise RuntimeError(f"Desktop roadmap headings unexpectedly visible on mobile: {g}")

                kira=page.locator('#kira-labs-embodiment img')
                kira.scroll_into_view_if_needed()
                page.wait_for_timeout(350)
                if not kira.evaluate('(img)=>img.complete && img.naturalWidth > 0'):
                    raise RuntimeError(f"Previously published Kira research art failed to load: {device}")
                page.screenshot(path=str(out/("neurotechnology-"+device+MODE_SUFFIX+"-kira-research.jpg")),quality=87,type="jpeg",full_page=False)
                page.locator('#roadmap-remote').scroll_into_view_if_needed()
                page.wait_for_timeout(180)
                page.screenshot(path=str(out/("neurotechnology-"+device+MODE_SUFFIX+"-roadmap.jpg")),quality=87,type="jpeg",full_page=False)
            print(f"{name} {device}: {path}, hero {geometry.get('.xf-hero')}, media {geometry.get('.xf-hero-visual')}, overflow={geometry['scrollWidth']-geometry['viewportWidth']}")
            if name in ("index.html","kira-world.html","about.html"):
                page.evaluate("window.scrollTo(0, Math.min(520, document.body.scrollHeight - innerHeight))")
                page.wait_for_timeout(180)
                second=out/(name.replace(".html","")+"-"+device+MODE_SUFFIX+"-below-hero.jpg")
                page.screenshot(path=str(second),quality=87,type="jpeg",full_page=False)
                print("Below-hero screenshot:",second)
            page.close()
        context.close()
    browser.close()
(out/"geometry.json").write_text(json.dumps(report,indent=2))
