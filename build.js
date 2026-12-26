import {existsSync, mkdirSync, readFileSync, writeFileSync, cpSync, copyFileSync, rmSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {projects, experience, leadership, categories, press} from './content.js';
import {study,studies,tim} from './studies.js';
import {cover} from './art.js';
import {roboticsPages,autonomy} from './robotics.js';

const origin = 'https://rishabhkapoor.me';
const linkedin = 'https://www.linkedin.com/in/rishabh-kap/';
const github = 'https://github.com/RishabhK12';
const icons = {
  down:'M12 4v16m-7-7 7 7 7-7', right:'M4 12h16m-7-7 7 7-7 7', back:'M20 12H4m7-7-7 7 7 7',
  arrow:'M5 19 19 5M6 5h13v13',
  sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon:'M20.6 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.6 14Z',
  linkedin:'M3 3h18v18H3ZM7.4 10v7m0-10v.1M11.5 17v-7m0 3a2.8 2.8 0 0 1 5.6 0v4',
  github:'M9 21.6v-3.2c0-.9.3-1.5.7-1.9-3.5-.4-6.4-1.8-6.4-6.4 0-1.4.5-2.7 1.5-3.7-.3-.9-.5-2.2.1-3.7 0 0 1.3-.4 4.2 1.5a14 14 0 0 1 5.8 0C17.8 2.3 19 2.7 19 2.7c.6 1.5.4 2.8.1 3.7 1 1 1.6 2.3 1.6 3.7 0 4.6-2.9 6-6.4 6.4.4.4.7 1 .7 1.9v3.2M9 19c-4.3 1.4-4.1-2-6.5-2.5',
  menu:'M3 8h18M3 16h18', close:'m5 5 14 14M5 19 19 5',
  play:'M6 4 19 12 6 20Z', pause:'M8 5v14M16 5v14',
  reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  expand:'M4 9V4h5m6 0h5v5m0 6v5h-5M4 15v5h5',
  pointer:'m4 3 6 17 2-7 7-2Z M13 13l7 7',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M3 5h18M3 12h18M3 19h18',
  plus:'M4 12h16M12 4v16', minus:'M4 12h16',
  document:'M14 2H5v20h14V7zM14 2v5h5M9 12h6m-6 4h4'
};
const icon = name => `<svg aria-hidden="true" class="i ${name}" viewBox="0 0 24 24"><path d="${icons[name]}"/></svg>`;
const button = (id,label,shape) => `<button class="tool" id="${id}" aria-label="${label}" title="${label}">${icon(shape)}</button>`;
const external = (url, label) => `<a class="textlink" href="${url}">${label} ${icon('arrow')}</a>`;
const resumeLink = `<a class="textlink" href="/resume/" data-resume>Resume ${icon('document')}</a>`;
const {links:resumeLinks}=JSON.parse(readFileSync('resume-links.json','utf8'));
const resumeSheet = `<div class="resume-sheet">
  <img loading="lazy" src="/assets/resume.svg" width="612" height="792" alt="Rishabh Kapoor’s resume. Open the PDF for selectable text.">
  ${resumeLinks.map(({href,label,bounds:[left,top,width,height]})=>{
    const target=href.startsWith('mailto:')?'':' target="_blank" rel="noopener"';
    const name=label==='GitHub'?'GitHub — '+href.split('/').pop():label;
    return `<a href="${href}"${target} aria-label="${name}" title="${name}" style="left:${left}%;top:${top}%;width:${width}%;height:${height}%"></a>`;
  }).join('\n')}
</div>`;
const resumeDialog = `<dialog id="resume" aria-labelledby="resume-title">
  <div class="resume-bar">
    <h2 id="resume-title">Resume</h2>
    <div class="tools" role="group" aria-label="Preview zoom">
      ${button('resume-out','Zoom out','minus')}
      <button id="resume-fit" title="Fit to width" aria-label="Fit to width">100%</button>
      ${button('resume-in','Zoom in','plus')}
    </div>
    <button id="resume-close" class="tool" aria-label="Close resume" autofocus>${icon('close')}</button>
  </div>
  <div class="resume-page" tabindex="0" role="region" aria-label="Resume preview">
    ${resumeSheet}
  </div>
  <div class="resume-actions">
    <a class="textlink" href="/Rishabh-Kapoor.pdf" target="_blank" rel="noopener">Open in new tab ${icon('arrow')}</a>
    <a class="primary" href="/Rishabh-Kapoor.pdf" download>Download PDF ${icon('down')}</a>
  </div>
</dialog>`;
const sim = `<div id="sim-container"><section id="sim" aria-label="Robot navigation simulation">
  <noscript><img class="field-still" src="/assets/field.png" width="1520" height="984" alt="A rover follows a curved route between four landmarks."></noscript>
  <canvas width="760" height="492" tabindex="0" aria-label="Interactive robot field. Select a destination or move the target with arrow keys and press Enter to drive." aria-describedby="help">A robot follows a curved route using visual landmarks.</canvas>
  <div class="sim-controls"><span id="help">${icon('pointer')} <span>Click the field to set a goal</span></span>
  <div class="tools">${button('play','Run route','play')}${button('reset','Reset field','reset')}${button('expand','Expand simulation','expand')}</div></div>
  <div class="extras"><p class="mono" id="pose"></p><div class="checks"><label><input type="checkbox" checked id="beams"> Tag observations</label><label><input type="checkbox" checked id="estimate"> Position estimate</label></div>
  <p>The dashed line shows the planned route. The blue ellipse shows uncertainty in the robot’s position. Sensor readings are simulated.</p></div>
  <span class="sr" aria-live="polite" id="status"></span>
</section></div><dialog id="sim-dialog" aria-label="Robot navigation simulator"></dialog>`;

function layout(path,title,description,body,resume) {
  const html=`<!DOCTYPE html>
<html lang="en" data-theme="dark"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}">
<link rel="canonical" href="${origin+path}"><meta property="og:title" content="${title}">
<meta property="og:description" content="${description}"><meta property="og:url" content="${origin+path}">
<meta property="og:type" content="${path==='/'?'website':'article'}">
${path==='/'?'<meta property="og:image" content="https://rishabhkapoor.me/assets/field.png"><meta property="og:image:alt" content="Six-wheeled rover following a blue trajectory between AprilTag landmarks">':''}
<link rel="icon" href="/assets/rk.svg"><link rel="preload" href="/assets/space-grotesk/files/space-grotesk-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>try{if(localStorage.theme==='light')document.documentElement.dataset.theme='light'}catch{}</script>
<link rel="stylesheet" href="/assets/site.css">${body.includes('data-study=')?'<link rel="stylesheet" href="/assets/studies.css">':''}${body.includes('data-robotics')?'<link rel="stylesheet" href="/assets/robotics.css">':''}<script type="module" src="/assets/site.js"></script>
<noscript><style>canvas,.sim-controls,.extras,.filters,.tools,#theme,#menu,.video{display:none}#nav{display:flex;position:static;box-shadow:none;border:none;background:transparent;flex-wrap:wrap;padding:0;gap:14px}header.wrap{height:auto;min-height:90px;flex-wrap:wrap;gap:10px;padding:16px 0}#nav a{padding:0}.field-still{display:block;width:100%;height:auto}</style></noscript>
${path==='/'?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Rishabh Kapoor',url:origin,sameAs:[linkedin,github],affiliation:{'@type':'CollegeOrUniversity',name:'Georgia Institute of Technology'}})}</script>`:''}
</head><body id="top">
<a class="skip" href="#main">Skip to content</a>
<header class="wrap"><a class="brand" href="/" aria-label="Rishabh Kapoor home"><img src="/assets/rk.svg" width="48" height="32" alt=""></a>
<nav id="nav" aria-label="Main">
${['Projects','Experience','Robotics','About'].map(name=>{
  const url='/'+name.toLowerCase()+'/';
  return `<a href="${url}"${path.startsWith(url)?' aria-current="'+(path===url?'page':'location')+'"':''}>${name}</a>`;
}).join('')}
${resume?'<a href="/resume/" data-resume>Resume</a>':''}</nav>
<div class="header-actions">${button('theme','Switch to light mode','sun')}<a class="contact" href="#contact">Get in touch ${icon('arrow')}</a>
<button class="tool" aria-label="Menu" id="menu" aria-controls="nav" aria-expanded="false">${icon('menu')}${icon('close')}</button></div></header>
<main class="wrap" id="main">${body}</main>
${resume?resumeDialog:''}
<footer id="contact"><div class="wrap"><div><h2>Get in touch<span>.</span></h2><p>Let’s talk about software, robotics, or working together.</p></div>
<div class="links">${external("mailto:rishabhkapoor@live.com",'Email')}${external(linkedin,'LinkedIn')}${external(github,'GitHub')}${resume?resumeLink:''}</div>
<div class="bottom mono"><span>© ${new Date().getFullYear()} Rishabh Kapoor</span><a href="#top">Back to top ↑</a></div></div></footer></body></html>`;
  // Apply this across all page templates, including when JavaScript is disabled.
  return html.replace(/<a\s[^>]*?\bhref="((?:https?:)?\/\/[^"]+)"[^>]*>/gi,(tag,href)=>{
    if(new URL(href,origin).origin===origin || /\s(?:target=|download\b)/i.test(tag))return tag;
    return tag.slice(0,-1)+' target="_blank" rel="noopener">';
  });
}

const layoutTools = `<div class="tools" role="group" aria-label="Project layout">${button('grid','Grid view','grid')}${button('list','List view','list')}</div>`;
const more = (href,text)=>`<a class="textlink more" href="${href}">${text} ${icon('right')}</a>`;
const portrait = `<img class="portrait" src="/assets/rishabh-kapoor.jpg" width="798" height="728" alt="Rishabh Kapoor">`;
const pageHeading = (name,intro)=>`<div class="page-heading"><h1>${name}<span>.</span></h1><p>${intro}</p></div>`;

const video=(p,poster)=>`<div class="video"><button data-demo="${p.video}" data-title="${p.title}" aria-label="Load ${p.title} demo on YouTube">${poster?`<img src="${poster}" alt="Front view of the cap and its electronics" width="1400" height="788">`:cover(p.id)}<span>${icon('play')} Play demo on YouTube</span></button></div>`;

function gallery(items,full=false){
  const h=full?'h2':'h3';
  return `<div class="projects">${items.map(p=>`<a class="project" href="/projects/${p.id}/" data-tags="${p.tags.join('|')}">
    <div class="cover">${cover(p.id)}</div>
    <div class="caption"><div class="mono">${p.category}${full?' · '+p.year:''}</div><${h}>${p.title} ${icon('arrow')}</${h}><p>${p.summary}</p>
    ${full?`<div class="tags">${p.tools.split(', ').slice(0,3).map(tool=>`<span>${tool}</span>`).join('')}</div>`:''}</div></a>`).join('')}</div>`;
}

function projectPage(){
  return `${pageHeading('Projects','From finding a paper in a lab archive to tracking a robot on the field.')}
    <section id="projects" aria-label="Project collection">
      <div class="section-title"><div class="filters" role="group" aria-label="Filter by discipline">
      ${categories.map((tag,i)=>`<button data-category="${tag}" aria-pressed="${i===0}">${tag}</button>`).join('')}</div>
      ${layoutTools}</div><span id="matches" class="sr" role="status"></span>
      ${gallery(projects,true)}
    </section>`;
}

function timeline(title,items){
  return `<section class="block split career"><h2>${title}</h2><div>
    ${items.map(e=>`<section class="position" id="${e.id}">
      <div class="mono">${e.date}</div><h3>${e.company}</h3>
      <div class="role">${e.role}</div><p>${e.body}</p><p>${e.detail}</p>
      <div class="tags">${e.tools.map(tool=>`<span>${tool}</span>`).join('')}</div>
      ${e.url?(e.url.startsWith('/')?more(e.url,e.link):external(e.url,e.link)):''}
    </section>`).join('')}</div></section>`;
}

function careerPage(){
  return `${pageHeading('Experience','I’ve worked on research tools, software for transportation agencies, and vision systems for robots.')}
    ${timeline('Engineering',experience)}
    ${timeline('Leadership &amp; service',leadership)}`;
}

function aboutPage(){
  const snapshot=(path,alt,caption)=>`<figure class="snapshot">
    <a href="/assets/${path}.webp"><img loading="lazy" src="/assets/${path}.webp" alt="${alt}"></a>
    <figcaption>${caption}</figcaption></figure>`;
  return `<section class="profile">
    <div class="bio"><div class="eyebrow mono">About me</div>
    <h1>I’m Rishabh<span>.</span></h1>
    <p>I grew up in Fort Collins, Colorado. I spent <a href="/robotics/">four years with the Highlanders</a>, first analyzing matches and later leading programming. One of my favorite problems was figuring out where the robot was when its wheels slipped and the cameras couldn’t see a landmark.</p>
    <p>I’m now studying computer science at Georgia Tech and building <a href="/projects/cortex/">Cortex</a>. I want researchers to be able to go straight from an answer to the passage that supports it.</p>
    ${more('/experience/','Explore my experience')}</div>${portrait}</section>
    <section class="block" id="campus"><h2>Life at Georgia Tech</h2>
      <div class="campus-photos">
        ${snapshot('studies/hackgt-winners','Our four-person team on stage under the first-place announcement for Synesthesia.','My teammates and I won the hardware track at HackGT 13 with <a href="/projects/synesthesia/">Synesthesia</a>.')}
        ${snapshot('about/mystery-planet','Our group around a circular table covered in puzzle pieces.','Solving puzzles together at Jane Street’s Mystery Planet.')}
        ${snapshot('about/campus','A moonlit lawn and the illuminated arches of Georgia Tech’s campus.','A quiet night on campus in Atlanta.')}
      </div>
    </section>
    <section class="block split" id="education"><h2>Education</h2><div class="bio"><h3>Georgia Institute of Technology</h3>
    <p>B.S. in Computer Science · May 2028<br>Artificial Intelligence and Systems &amp; Architecture</p>
    <p>I'm interested in how robots navigate with incomplete observations and how to evaluate search systems that work across text, code, and images.</p>
    <h3>Fossil Ridge High School</h3>
    <p>Salutatorian · Fort Collins, Colorado</p>
    <p>I played four years of varsity tennis, captained the team, and placed fourth at state.</p>
    <p>I served as an executive officer of the Science National Honor Society and was a member of Mu Alpha Theta, the National Honor Society, and the Computer Science Honors Society.</p></div></section>
    <section class="block" id="outside"><div class="split"><h2>Outside of class</h2><div class="bio">
      <p>When I'm back in Colorado, I like hiking and camping. Sometimes that means a trip to the Maroon Bells. Other times it's a hike close to home at Horsetooth.</p>
      <p>Alongside tennis, I trained in karate and earned my black belt. These days I like playing sand volleyball with friends. I’m also a Broncos fan, and I got to see Steph Curry play against the Nuggets in Denver.</p>
    </div></div>
    <div class="weekend-photos">
      ${snapshot('about/maroon-bells','A trail through wildflowers toward the snowcapped Maroon Bells.','Maroon Bells, Colorado')}
      ${snapshot('about/camping','A tent pitched among pine trees at dusk.','Camping at dusk')}
      ${snapshot('about/volleyball','A group playing volleyball on a sand court under floodlights.','Late-night volleyball')}
      ${snapshot('about/warriors-nuggets','A view across the basketball court from the stands in Denver.','Warriors vs. Nuggets')}
    </div></section>
    <section class="block split" id="outreach"><div><h2>Beyond the robot</h2>
      ${snapshot('about/rockies','Walking onto the field with Dinger, the Colorado Rockies mascot.',`Opening Day in Denver · <a href="${press.rockies}">Arrow Electronics</a>`)}
    </div><div class="bio">
      <p>I've <a href="/robotics/#impact">mentored FIRST Tech Challenge teams</a> and taught programming at camps in Colorado and India. Two school districts in India use a curriculum I wrote.</p>
      <p>One place I didn't expect robotics to take me was the pitcher's mound. After receiving the Colorado FIRST Innovation Scholarship Award, I threw the ceremonial first pitch at the Rockies' 2026 home opener.</p>
    </div></section>
    <section class="block split"><h2>In the news</h2><div class="press">
      <a href="${press.rockies}"><span class="mono">Arrow Electronics via 3BL · Apr 2026</span><strong>Robotics and the first pitch at Rockies Opening Day ${icon('arrow')}</strong></a>
      <a href="${press.rxmind}"><span class="mono">Congressional App Challenge · Jan 2026</span><strong>RxMind wins Colorado’s Second District ${icon('arrow')}</strong></a>
    </div></section>
    <section class="block split"><h2>Honors</h2><div class="bio"><ul>
      <li>HackGT 13 · First place, The Shipyard <span>2026</span></li>
      <li>Georgia Tech Startup Exchange · Genesis cohort <span>2026</span></li>
      <li>Colorado FIRST · Innovation Scholarship Award <span>2026</span></li>
      <li>Congressional App Challenge · Colorado District 2 <span>2025</span></li>
      <li>FIRST Championship · Newton Division Autonomous Award <span>2025</span></li>
      <li>International Computer Science Competition · Finalist <span>2025</span></li>
    </ul></div></section>`;
}

function home() {
  return `<section class="hero" aria-labelledby="name">
    <div class="intro"><div class="identity">${portrait}
    <div class="eyebrow mono">Georgia Tech <span>/</span> CS ’28</div></div>
    <h1 id="name">Rishabh<br>Kapoor<span>.</span></h1>
    <p>I build AI tools for researchers and software that helps robots see, plan, and move.</p>
    <div class="cta"><a class="primary" href="#projects">View projects ${icon('down')}</a>
    <a class="social" href="${github}" aria-label="GitHub">${icon('github')}</a><a class="social" href="${linkedin}" aria-label="LinkedIn">${icon('linkedin')}</a></div></div>
    ${sim}</section>
    <section class="block" id="projects"><div class="section-title"><h2>Selected work</h2>${layoutTools}</div>
    ${gallery(projects.filter(p=>p.featured))}
    ${more('/projects/','View all projects')}</section>
    <section class="block split" id="experience"><div><h2>Experience</h2>${more('/experience/','View full experience')}</div><div>${experience.map(e=>`<details><summary><span>${e.company}<small>${e.role}</small></span><span class="mono">${e.date}</span>${icon('plus')}</summary><p>${e.body}</p>${more('/experience/#'+e.id,'More about this role')}</details>`).join('')}</div></section>
    <section class="block split" id="about"><div><h2>About me</h2>${more('/about/','More about me')}</div><div class="bio">
    <p>I’m a computer science student at Georgia Tech studying artificial intelligence and systems &amp; architecture. I grew up in Fort Collins, Colorado, where I spent four years building competition robots with the Highlanders.</p>
    <p>I like problems where I can see what the software gets wrong. On the field, that might be a robot drifting off its path. At Cortex, it’s a search result that misses the one paper a researcher needs.</p>
    </div></section>`;
}

export function build() {
  const pages = [];
  const write = (file, content) => {mkdirSync(dirname('dist/'+file),{recursive:true}); writeFileSync('dist/'+file,content)};
  cpSync('assets','dist/assets',{recursive:true});
  const optional = file => {
    if (!existsSync('public/'+file)) {rmSync('dist/'+file,{force:true});return false}
    copyFileSync('public/'+file,'dist/'+file);
    return true;
  };
  const resume=optional('Rishabh-Kapoor.pdf');
  function page(path,title,description,body) {
    pages.push(origin+path);
    write(path.slice(1)+'index.html',layout(path,title,description,body,resume));
  }
  page('/','Rishabh Kapoor — Software, AI and Robotics','Georgia Tech computer science student building AI search tools, autonomous robots and systems software. Explore selected engineering projects and experience.',home());
  if(resume)page('/resume/','Resume — Rishabh Kapoor','View or download Rishabh Kapoor’s resume, including education, engineering experience, and projects.',
    `<noscript><h1>Resume</h1><a class="primary" href="/Rishabh-Kapoor.pdf">Open PDF</a>${resumeSheet}</noscript>`+home());
  page('/projects/','Projects — Rishabh Kapoor','Browse software, AI, robotics and hardware projects by Rishabh Kapoor.',projectPage());
  page('/experience/','Experience — Rishabh Kapoor','Engineering at Cortex and Neaera Consulting, Rubik Pi 3 testing, robotics leadership and STEM mentoring.',careerPage());
  page('/about/','About — Rishabh Kapoor','Georgia Tech computer science, Colorado robotics, STEM outreach, press coverage and honors.',aboutPage());
  for(const {path,title,description,render} of roboticsPages){
    page(path,title+' — Rishabh Kapoor',description,render(icon));
  }
  page('/experience/tim-validator/','TIM Validator — Rishabh Kapoor',tim.summary,study(tim,null,icon,video));
  projects.forEach((p,i)=>{
    const next=projects[(i+1)%projects.length];
    const detail=p.id==='autonomy'?autonomy(icon):studies[p.id]?study(p,next,icon,video):`<article>
    <a class="textlink" href="/projects/">${icon('back')} All projects</a>
    <div class="mono">${p.category} &nbsp; / &nbsp; ${p.year}</div><h1>${p.title}</h1><p class="lead">${p.summary}</p>
    ${p.video ? video(p) : `<div class="cover">${cover(p.id)}</div>`}
    <div class="study"><aside><div class="mono">My role</div><p>${p.role}</p><div class="mono">Tools</div><p>${p.tools}</p>${p.url?external(p.url,p.link):''}${p.repo?external(p.repo,'View source'):''}</aside>
    <div>${p.sections.map(([title,content])=>`<section><h2>${title}</h2>${content.split('|').map(line=>`<p>${line}</p>`).join('')}</section>`).join('')}</div></div>
    <a class="next" href="/projects/${next.id}/"><span class="mono">Next project</span>${next.title} ${icon('right')}</a></article>`;
    page('/projects/'+p.id+'/',p.title+' — Rishabh Kapoor',p.summary,detail);
  });
  write('404.html',layout('/404.html','Page unavailable — Rishabh Kapoor','Return to the portfolio.', '<article><h1>Page not found</h1><a class="primary" href="/">Return home</a></article>',resume));
  write('sitemap.xml',`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(url=>`<url><loc>${url}</loc></url>`).join('')}</urlset>`);
  write('robots.txt', 'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
  write('.nojekyll','');
  return pages.map(url=>new URL(url).pathname.slice(1));
}
if (resolve(process.argv[1])===fileURLToPath(import.meta.url)) build();
