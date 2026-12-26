import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,existsSync} from 'node:fs';
import {build} from './build.js';
import {projects, categories, experience, press} from './content.js';
import {route,plan,advance,goal,center,distance,bound} from './assets/motion.js';
import {selectPassages,evidence,calendar,swap,chain,vote,halo,clearance,findings,road} from './assets/labs.js';

test('static routes, anchors and local assets resolve',()=>{
  const pages=[...build().map(folder=>'/'+folder),'/404.html'];
  const source=path=>readFileSync('dist'+path+(path.endsWith('/')?'index.html':''),'utf8');
  for(const path of pages){
    const html=source(path);
    const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(ids.length,new Set(ids).size,path);
    assert.ok(html.includes('rel="canonical" href="https://rishabhkapoor.me'+path+'"'));
    assert.match(html,/<html lang="en" data-theme="dark">/);
    assert.equal(html.match(/href="\/resume\/" data-resume/g)?.length,2,path);
    const popup=html.match(/<dialog id="resume"[^>]*>(.*?)<\/dialog>/s)?.[1]??'';
    assert.match(popup,/<img loading="lazy" src="\/assets\/resume\.svg"/);
    assert.match(popup,/href="\/Rishabh-Kapoor\.pdf" target="_blank" rel="noopener"/);
    assert.match(popup,/href="\/Rishabh-Kapoor\.pdf" download/);
    for(const [tag,href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>/g)){
      const url=new URL(href,'https://rishabhkapoor.me'+path);
      if(['http:','https:'].includes(url.protocol) && url.origin!=='https://rishabhkapoor.me'){
        assert.match(tag,/ target="_blank"/,path+' '+href);
        assert.match(tag,/ rel="noopener"/,path+' '+href);
        assert.equal(tag.match(/ target=/g).length,1,href);
      }else if(href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('/') && href.endsWith('/')){
        assert.doesNotMatch(tag,/ target=/,href);
      }
    }
    assert.doesNotMatch(html,/undefined|�|file:\/\/|tel:|\.tex\b/);
    for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
      const {pathname,hash,origin}=new URL(url,'https://rishabhkapoor.me'+path);
      if(origin!=='https://rishabhkapoor.me')continue;
      assert.ok(existsSync('dist'+pathname),url);
      if(hash)assert.ok(source(pathname).includes('id="'+hash.slice(1)+'"'),url);
    }
  }
  for(const [,url] of source('/assets/site.css').matchAll(/url\(([^)]+)\)/g))assert.ok(existsSync('dist/assets/'+url));
});

test('resume preview matches the downloadable PDF',()=>{
  const hash=createHash('sha256').update(readFileSync('public/Rishabh-Kapoor.pdf')).digest('hex');
  const preview=readFileSync('assets/resume.svg','utf8');
  assert.ok(preview.includes('<svg ') && preview.includes('PDF SHA-256: '+hash),'Run npm run resume after replacing the PDF');
  const map=JSON.parse(readFileSync('resume-links.json','utf8'));
  assert.equal(map.hash,hash);
  const html=readFileSync('dist/resume/index.html','utf8');
  const sheet=html.match(/<dialog id="resume".*?<div class="resume-sheet">(.*?)<\/div>/s)[1];
  assert.ok(map.links.length>0);
  assert.equal(sheet.match(/<a href=/g).length,map.links.length);
  for(const {href,bounds:[x,y,w,h]} of map.links){
    assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=100 && y+h<=100);
    const target=href.startsWith('mailto:')?'':' target="_blank" rel="noopener"';
    assert.ok(sheet.includes(`href="${href}"${target} aria-label="`),href);
  }
  assert.ok(readFileSync('dist/sitemap.xml','utf8').includes('/resume/</loc>'));
});

test('homepage stays curated while the new pages expose the full portfolio',()=>{
  const home=readFileSync('dist/index.html','utf8');
  const gallery=readFileSync('dist/projects/index.html','utf8');
  const about=readFileSync('dist/about/index.html','utf8');
  const jobs=readFileSync('dist/experience/index.html','utf8');
  assert.equal((home.match(/class="project"/g)||[]).length,4);
  assert.ok(home.includes('/assets/rishabh-kapoor.jpg'));
  for(const path of ['projects','about','experience']){
    assert.ok(home.includes('href="/'+path+'/"'));
    assert.ok(readFileSync('dist/sitemap.xml','utf8').includes('/'+path+'/</loc>'));
  }
  for(const p of projects){
    assert.ok(gallery.includes('href="/projects/'+p.id+'/"'));
    assert.equal(home.includes('href="/projects/'+p.id+'/"'),!!p.featured);
    assert.ok(p.tags.every(t=>categories.includes(t)));
  }
  for(const t of categories.slice(1))assert.ok(projects.some(p=>p.tags.includes(t)));
  for(const e of experience)assert.ok(jobs.includes('id="'+e.id+'"'));
  for(const url of Object.values(press))assert.ok(about.includes(url));
  assert.ok(readFileSync('dist/projects/rxmind/index.html','utf8').includes(press.rxmind));
  assert.ok(readFileSync('dist/projects/hexam/index.html','utf8').includes('https://hexam-production.up.railway.app/'));
});

test('About and Synesthesia share the HackGT photo and keep gallery images off the homepage',()=>{
  const about=readFileSync('dist/about/index.html','utf8');
  const project=readFileSync('dist/projects/synesthesia/index.html','utf8');
  for(const page of [about,project]){
    assert.match(page,/<img [^>]*loading="lazy"[^>]*src="\/assets\/studies\/hackgt-winners\.webp"[^>]*alt="[^"]+"/);
  }
  assert.match(about,/id="campus".*?href="\/projects\/synesthesia\/"/s);
  assert.match(project,/id="hackgt".*?First place in The Shipyard/s);
  for(const name of ['campus','maroon-bells','volleyball','rockies']){
    assert.ok(about.includes('src="/assets/about/'+name+'.webp"'));
  }
  assert.doesNotMatch(readFileSync('dist/index.html','utf8'),/assets\/about\/|hackgt-winners/);
});

test('technical pages render without scripts and TIM is discoverable from the internship',()=>{
  const read=path=>readFileSync('dist/'+path,'utf8');
  assert.match(read('experience/index.html'),/id="validator"[\s\S]*?href="\/experience\/tim-validator\/"/);
  assert.doesNotMatch(read('index.html'),/10 transportation agencies|studies\.css/);
  for(const [route,example] of [
    ['projects/cortex','Evidence missing'],['projects/hexam','155 pts'],
    ['projects/synesthesia','120.0°'],['experience/tim-validator','Corridor fails']
  ]){
    const page=read(route+'/index.html');
    assert.ok(read('sitemap.xml').includes('/'+route+'/</loc>'));
    assert.ok(page.includes(example));
    assert.match(page,/class="flow"/);
    assert.match(page,/aria-live="polite"/);
    assert.doesNotMatch(page,/Portfolio-Resources|Portfolio-Brief|<iframe|[A-Z]:\\Users/i);
  }
});

test('project media is local, user-initiated and scoped to the matching page',()=>{
  const study=id=>readFileSync('dist/projects/'+id+'/index.html','utf8');
  const syn=study('synesthesia');
  for(const id of ['name','knock','scooter']){
    const video=syn.match(new RegExp('<video [^>]*aria-labelledby="scene-'+id+'"[^>]*>'))?.[0];
    assert.ok(video?.includes('src="/assets/studies/ar-'+id+'.mp4"'));
    assert.match(video,/controls muted playsinline preload="metadata"/);
    assert.doesNotMatch(video,/autoplay/);
    assert.ok(syn.includes('id="scene-'+id+'"'));
  }
  for(const angle of ['front','side'])assert.ok(syn.includes('/assets/studies/cap-'+angle+'.jpg'));
  assert.match(study('cortex'),/href="\/assets\/studies\/cortex-lab\.png"/);
  assert.doesNotMatch(readFileSync('dist/index.html','utf8'),/assets\/studies\//);
});

test('project cards share lightweight covers and the simulated Hexam comparison',()=>{
  for(const path of ['','projects/']){
    const page=readFileSync('dist/'+path+'index.html','utf8');
    for(const id of ['cortex','autonomy','synesthesia',...(path?['rxmind']:[])]){
      assert.ok(page.includes('src="/assets/covers/'+id+'.webp"'));
    }
    assert.match(page,/3 in 24 hours decreased from 187 to 56/);
  }
});

test('the 2026 state machine links to the full Reefscape control diagram',()=>{
  const page=season=>readFileSync('dist/robotics/'+season+'/index.html','utf8').split('id="control"')[1].split('</section>')[0];
  assert.ok(page('rebuilt').includes('href="/robotics/reefscape/#control"'));
  for(const season of ['reefscape','rebuilt'])assert.ok(page(season).includes('src="/assets/robotics/control-2025.webp"'));
  assert.ok(page('reefscape').includes('href="/assets/robotics/control-2025.webp"'));
});

test('robotics seasons and autonomy share a local, on-demand media viewer',()=>{
  const html=route=>readFileSync('dist/'+route+'index.html','utf8');
  const sitemap=readFileSync('dist/sitemap.xml','utf8');
  const hub=html('robotics/');
  assert.match(html(''),/href="\/robotics\/"/);
  assert.match(html('experience/'),/href="\/robotics\/"/);
  assert.doesNotMatch(html(''),/robotics\.css|\/assets\/robotics\//);
  for(const route of ['robotics/','robotics/rebuilt/','robotics/reefscape/','robotics/crescendo/','robotics/charged-up/','projects/autonomy/']){
    const page=html(route);
    assert.ok(sitemap.includes('/'+route+'</loc>'));
    assert.match(page,/id="fr-viewer"/);
    assert.match(page,/data-media="video" href="\/assets\/robotics\/.+?\.mp4"/);
    assert.doesNotMatch(page,/<video|autoplay|Portfolio-Resources|\.mov"/i);
    for(const [,file] of page.matchAll(/href="(\/assets\/robotics\/[^"]+\.mp4)"/g)){
      const data=readFileSync('dist'+file);
      assert.equal(data.toString('ascii',4,8),'ftyp');
      assert.ok(data.indexOf('moov')>0 && data.indexOf('moov')<data.indexOf('mdat'));
      assert.ok(page.includes(file.replace('.mp4','.webp')));
    }
  }
  assert.match(hub,/href="\/robotics\/rebuilt\/#control"/);
  assert.match(hub,/href="\/robotics\/reefscape\/"/);
  assert.match(html('robotics/rebuilt/'),/id="shot-demo"/);
  assert.match(html('robotics/reefscape/'),/33 placement attempts/);
});

test('Fossil Ridge education lists honors and athletics without dates',()=>{
  const about=readFileSync('dist/about/index.html','utf8');
  const school=about.split('<h3>Fossil Ridge High School</h3>')[1].split('</section>')[0];
  assert.doesNotMatch(school,/\b(?:19|20)\d{2}\b/);
  assert.match(school,/Salutatorian.*varsity tennis.*executive officer of the Science National Honor Society.*Mu Alpha Theta.*National Honor Society.*Computer Science Honors Society/s);
  assert.equal(about.match(/varsity tennis/gi).length,1);
});

test('Charged Up opens on the season card photo and keeps both videos',()=>{
  const hub=readFileSync('dist/robotics/index.html','utf8');
  const page=readFileSync('dist/robotics/charged-up/index.html','utf8');
  assert.match(hub,/href="\/robotics\/charged-up\/">\s*<img src="\/assets\/robotics\/iceman-cover\.webp"/);
  assert.match(page,/class="fr-frames"><a class="fr-photo".*?iceman-cover\.webp.*?iceman-reveal\.webp.*?iceman\.mp4/s);
});

test('all four seasons include team results and distinguish offseason wins from finals',()=>{
  const read=path=>readFileSync('dist/robotics/'+path+'index.html','utf8');
  const hub=read('');
  assert.match(hub,/Team event wins<\/dt><dd>11<\/dd>/);
  assert.match(hub,/Programming Awards<\/dt><dd>4<\/dd>/);
  assert.match(hub,/lead the subteam that programmed our robots/);
  assert.doesNotMatch(hub,/\d+ regional · \d+ offseason|Autonomous Awards/);
  for(const [slug,wins] of [['charged-up',1],['crescendo',1],['reefscape',1],['rebuilt',2]]){
    assert.ok(hub.includes('href="/robotics/'+slug+'/"'));
    const offseason=read(slug+'/').split('>Offseason</h3>')[1];
    assert.equal(offseason.match(/<strong>Winner<\/strong>/g)?.length,wins);
  }
  const crescendo=read('crescendo/');
  assert.match(crescendo,/Chezy Champs<\/dt><dd>Professionalism Award/);
  assert.match(crescendo,/Kendrick Castillo Memorial Tournament<\/dt><dd><strong>Finalist/);
  assert.ok(read('charged-up/').includes('kcmt-23.webp'));
});

test('robotics films use local previews and direct YouTube fallbacks before playback',()=>{
  const byPage={
    '':['4YQs-_pF3fQ','qaTfdFILWVg','XNibD0FDvJY','7HDPCyqx5L8'],
    'charged-up/':['Zr2_x-HvMZU','MsOyfDg5ssE','a70p6TszCsg'],
    'crescendo/':['JJHUl7pdhZU'],
    'reefscape/':['gWr8InFugSg','71VJCdhQOJQ','1wl4HEsWtZk'],
    'rebuilt/':['brehHKvWREg']
  };
  for(const [route,ids] of Object.entries(byPage)){
    const page=readFileSync('dist/robotics/'+route+'index.html','utf8');
    assert.doesNotMatch(page,/<iframe|src="https:\/\/(?:[^"]*youtube|i\.ytimg)/);
    assert.deepEqual([...page.matchAll(/href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]+)"/g)].map(m=>m[1]),ids);
    if(!route)assert.match(page,/class="fr-years"[^>]*>.*2026.*2025.*2024.*2023/s);
  }
});

test('TIM sample reports errors independently and preserves skipped-check warnings',()=>{
  assert.match(findings(),/Rejected[\s\S]+Edges touch/);
  assert.match(findings(399),/<h3>Valid<\/h3>/);
  assert.match(findings(399,true,true),/Valid with a warning[\s\S]+No codes to check/);
  assert.match(findings(401,false,true),/Rejected[\s\S]+Missing timestamp[\s\S]+No codes to check[\s\S]+Edges overlap/);
  assert.match(findings(801),/Turn too wide/);
});

test('Cortex keeps file hits separate from support and respects the passage limit',()=>{
  assert.deepEqual(selectPassages(false,7),[1,2,3]);
  assert.deepEqual(selectPassages(true,7),[1,2,3,4,5,6,7]);
  assert.match(evidence(true,7),/Open citation/);
  assert.doesNotMatch(evidence(true,6),/Open citation/);
  assert.match(evidence(true,6),/File found · Evidence missing/);
});

test('Hexam calendars have opposite outcomes and a legal swap can cost more',()=>{
  assert.match(calendar(0,0),/155 pts/);
  assert.match(calendar(0,1),/>0 pts/);
  assert.match(calendar(1,0),/>0 pts/);
  assert.match(calendar(1,1),/155 pts/);
  assert.equal(swap(1).clashes,3);
  assert.deepEqual(swap(2).periods,[1,0,1,0]);
  assert.equal(swap(2).clashes,0);
  assert.match(chain(2),/20,465/);
});

test('Synesthesia handles uncertain bearings, rear votes and rotation',()=>{
  assert.equal(vote([0,1,0]).bearing,120);
  assert.equal(vote([0,1,0],true).bearing.toFixed(2),'134.46');
  assert.equal(vote([1,1,1],true).separation.toFixed(3),'0.104');
  assert.equal(vote([1,1,1],true).bearing,null);
  assert.equal(vote([0,0,0],true).bearing,null);
  assert.equal(vote([1,0,0],false,true).bearing,null);
  assert.match(halo(0,90),/Ahead/);
  assert.match(halo(2),/No direction/);
});

test('TIM distinguishes measured presets from calculated widths and tests exact contact',()=>{
  for(const cm of [300,399,400,401,500,801]){
    const {measured,bends,valid}=clearance(cm);
    assert.ok(measured);
    assert.equal(bends,cm!==801);
    assert.equal(valid,[300,399].includes(cm));
  }
  assert.equal(clearance(800).bends,true);
  assert.match(road(399),/1 cm clear/);
  assert.match(road(400),/Contact/);
  assert.match(road(401),/1 cm overlap/);
  assert.match(road(402),/Calculated width/);
});

test('initial route and retargeting stay within the field and finish at the chosen point',()=>{
  const paths=[route(center,goal,[516,518],[527,324])];
  for(let i=0;i<72;i++){
    const b=bound([380+380*Math.sin(i),430+420*Math.cos(i)]);
    paths.push(plan(center,b,i/3),plan(b,center,-i/5));
  }
  for(const path of paths){
    assert.deepEqual(advance(path,0).pos,path.points[0]);
    assert.ok(distance(advance(path,1).pos,path.points.at(-1))<1e-7);
    for(let i=0;i<=50;i++){
      const {pos,angle}=advance(path,i/50);
      assert.ok(Number.isFinite(angle));
      assert.ok(distance(bound(pos),pos)<1e-7);
    }
  }
});

test('simulation responds to clicks, keys, pause, replay, expand and reduced motion',async()=>{
  const noop=()=>{};
  const gradient={addColorStop:noop};
  const ctx=new Proxy({createRadialGradient:()=>gradient},{get:(obj,key)=>obj[key]??noop});
  const listeners={};
  const elements={};
  function el(id){
    return elements[id]??=( {
      checked:true,style:{},dataset:{},classList:{toggle:noop},
      setAttribute(key,value){this[key]=value},
      querySelector:el,append:noop,focus:noop,click(){this.onclick()},
      showModal(){this.open=true},close(){this.open=false;this.onclose()},
      getContext:()=>ctx,clientWidth:760,getBoundingClientRect:()=>({left:0,top:0,width:760,height:492}),
      addEventListener(name,fn){listeners[name]=fn}
    });
  }
  const reduce={matches:false};
  let next;
  Object.assign(globalThis,{
    document:{getElementById:el,querySelector:el,documentElement:el('root'),addEventListener:noop,fonts:{ready:Promise.resolve()}},
    window:{addEventListener:noop},matchMedia:()=>reduce,devicePixelRatio:1,
    ResizeObserver:class{observe(){}},IntersectionObserver:class{constructor(cb){cb([{isIntersecting:true}])} observe(){}},
    requestAnimationFrame(fn){next=fn;return 1}
  });
  await import('./assets/sim.js');
  const canvas=el('canvas'),play=el('play');
  assert.equal(play.title,'Run route');
  assert.match(el('pose').textContent,/Heading/);
  const startPose=el('pose').textContent;
  canvas.onclick({clientX:110,clientY:170});
  assert.equal(play.title,'Pause robot');
  play.click();assert.equal(play.title,'Run route');
  play.click();
  for(let i=0;i<100&&play.title==='Pause robot';i++)next(i*60);
  assert.equal(play.title,'Replay route');
  assert.notEqual(el('pose').textContent,startPose);
  play.click();assert.equal(play.title,'Pause robot');
  el('reset').click();assert.equal(play.title,'Run route');
  el('expand').click();assert.ok(el('sim-dialog').open);
  reduce.matches=true;
  canvas.onkeydown({key:'ArrowDown',preventDefault:noop});
  canvas.onkeydown({key:'Enter',preventDefault:noop});
  assert.match(el('status').textContent,/Goal reached/);
  el('expand').click();assert.equal(el('sim-dialog').open,false);
});
