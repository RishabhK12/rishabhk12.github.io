import {existsSync, mkdirSync, writeFileSync, cpSync, copyFileSync, rmSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {projects, experience} from './content.js';
import {cover} from './art.js';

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
  plus:'M4 12h16M12 4v16'
};
const icon = name => `<svg aria-hidden="true" class="i ${name}" viewBox="0 0 24 24"><path d="${icons[name]}"/></svg>`;
const button = (id,label,shape) => `<button class="tool" id="${id}" aria-label="${label}" title="${label}">${icon(shape)}</button>`;
const external = (url, label) => `<a class="textlink" href="${url}">${label} ${icon('arrow')}</a>`;
const sim = `<div id="sim-container"><section id="sim" aria-label="Robot navigation simulation">
  <noscript><img class="field-still" src="/assets/field.png" width="1520" height="984" alt="A rover follows a curved route between four landmarks."></noscript>
  <canvas width="760" height="492" tabindex="0" aria-label="Interactive robot field. Select a destination or move the target with arrow keys and press Enter to drive." aria-describedby="help">A robot follows a curved route using visual landmarks.</canvas>
  <div class="sim-controls"><span id="help">${icon('pointer')} <span>Click the field to set a goal</span></span>
  <div class="tools">${button('play','Run route','play')}${button('reset','Reset field','reset')}${button('expand','Expand simulation','expand')}</div></div>
  <div class="extras"><p class="mono" id="pose"></p><div class="checks"><label><input type="checkbox" checked id="beams"> Tag observations</label><label><input type="checkbox" checked id="estimate"> Position estimate</label></div>
  <p>The dashed line is the planned route. The blue ellipse shows uncertainty in the robot’s position. This is an illustration of localization, with simulated sensor readings.</p></div>
  <span class="sr" aria-live="polite" id="status"></span>
</section></div><dialog aria-label="Robot navigation simulator"></dialog>`;

function layout(path,title,description,body,resume) {
  return `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}">
<link rel="canonical" href="${origin+path}"><meta property="og:title" content="${title}">
<meta property="og:description" content="${description}"><meta property="og:url" content="${origin+path}">
<meta property="og:type" content="${path==='/'?'website':'article'}">
${path==='/'?'<meta property="og:image" content="https://rishabhkapoor.me/assets/field.png"><meta property="og:image:alt" content="Six-wheeled rover following a blue trajectory between AprilTag landmarks">':''}
<link rel="icon" href="/assets/rk.svg"><link rel="preload" href="/assets/space-grotesk/files/space-grotesk-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>try{if(localStorage.theme==='dark')document.documentElement.dataset.theme='dark'}catch{}</script>
<link rel="stylesheet" href="/assets/site.css"><script type="module" src="/assets/site.js"></script>
<noscript><style>canvas,.sim-controls,.tools,#theme,#menu,.video{display:none}#nav{display:flex;position:static;box-shadow:none;border:none;background:transparent;flex-wrap:wrap;padding:0;gap:14px}header.wrap{height:auto;min-height:90px;flex-wrap:wrap;gap:10px;padding:16px 0}#nav a{padding:0}.field-still{display:block;width:100%;height:auto}</style></noscript>
${path==='/'?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Rishabh Kapoor',url:origin,sameAs:[linkedin,github],affiliation:{'@type':'CollegeOrUniversity',name:'Georgia Institute of Technology'}})}</script>`:''}
</head><body id="top">
<a class="skip" href="#main">Skip to content</a>
<header class="wrap"><a class="brand" href="/" aria-label="Rishabh Kapoor home"><img src="/assets/rk.svg" width="48" height="32" alt=""></a>
<nav id="nav" aria-label="Main">
<a href="/#projects">Projects</a><a href="/#experience">Experience</a><a href="/#about">About</a>
${resume?external('/Rishabh-Kapoor.pdf','Resume'):''}</nav>
<div class="header-actions">${button('theme','Switch theme','moon')}<a class="contact" href="#contact">Get in touch ${icon('arrow')}</a>
<button class="tool" aria-label="Menu" id="menu" aria-controls="nav" aria-expanded="false">${icon('menu')}${icon('close')}</button></div></header>
<main class="wrap" id="main">${body}</main>
<footer id="contact"><div class="wrap"><div><h2>Get in touch<span>.</span></h2><p>Let’s talk about software, robotics, or working together.</p></div>
<div class="links">${external(linkedin,'LinkedIn')}${external(github,'GitHub')}${resume?`<a class="textlink" href="/Rishabh-Kapoor.pdf" download>Resume ${icon('down')}</a>`:''}</div>
<div class="bottom mono"><span>© ${new Date().getFullYear()} Rishabh Kapoor</span><a href="#top">Back to top ↑</a></div></div></footer></body></html>`;
}

function home(portrait) {
  return `<section class="hero" aria-labelledby="name">
    <div class="intro">${portrait?'<img class="portrait" src="/portrait.webp" width="88" height="88" alt="Rishabh Kapoor">':''}
    <div class="eyebrow mono">Georgia Tech <span>/</span> CS ’28</div>
    <h1 id="name">Rishabh<br>Kapoor<span>.</span></h1>
    <p>I build AI tools for researchers and software that helps robots see, plan, and move.</p>
    <div class="cta"><a class="primary" href="#projects">View projects ${icon('down')}</a>
    <a class="social" href="${github}" aria-label="GitHub">${icon('github')}</a><a class="social" href="${linkedin}" aria-label="LinkedIn">${icon('linkedin')}</a></div></div>
    ${sim}</section>
    <section class="block" id="projects"><div class="section-title"><h2>Selected work</h2><div class="tools" role="group" aria-label="Project layout">${button('grid','Grid view','grid')}${button('list','List view','list')}</div></div>
    <div class="projects">${projects.map(p=>`<a class="project" href="/projects/${p.id}/">
      <div class="cover">${cover(p.id)}</div>
      <div class="caption"><div class="mono">${p.category}</div><h3>${p.title} ${icon('arrow')}</h3><p>${p.summary}</p></div></a>`).join('')}</div></section>
    <section class="block split" id="experience"><h2>Experience</h2><div>${experience.map(e=>`<details><summary><span>${e.company}<small>${e.role}</small></span><span class="mono">${e.date}</span>${icon('plus')}</summary><p>${e.body}</p>${e.url?external(e.url,e.link):''}</details>`).join('')}</div></section>
    <section class="block split" id="about"><h2>About me</h2><div class="bio"><p>I’m a computer science student at Georgia Tech studying artificial intelligence and systems &amp; architecture. I grew up in Fort Collins, Colorado, where I spent four years building competition robots with the Highlanders.</p>
    <p>I still like working on problems where I can see what the software gets wrong. On the field, that might be a robot drifting off its path. At Cortex, it’s a search result that misses the one paper a researcher needs.</p>
    <p>I've also mentored FIRST Tech Challenge teams and taught programming at STEM camps in Colorado and India.</p>
    <h3>Selected honors</h3>
    <ul><li>HackGT 13 · First place, The Shipyard <span>2026</span></li><li>Congressional App Challenge · Colorado District 2 <span>2025</span></li><li>FIRST Championship · Newton Division Autonomous Award <span>2025</span></li></ul></div></section>`;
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
  page('/','Rishabh Kapoor — Software, AI and Robotics','Georgia Tech computer science student building AI search tools, autonomous robots and systems software. Explore selected engineering projects and experience.',home(optional('portrait.webp')));
  projects.forEach((p,i)=>{
    const next=projects[(i+1)%projects.length];
    page('/projects/'+p.id+'/',p.title+' — Rishabh Kapoor',p.summary,`<article>
    <a class="textlink" href="/#projects">${icon('back')} All projects</a>
    <div class="mono">${p.category} &nbsp; / &nbsp; ${p.year}</div><h1>${p.title}</h1><p class="lead">${p.summary}</p>
    ${p.video ? `<div class="video"><button data-demo="${p.video}" aria-label="Load Synesthesia demo on YouTube">${cover(p.id)}<span>${icon('play')} Play demo on YouTube</span></button></div>` : `<div class="cover">${cover(p.id)}</div>`}
    <div class="study"><aside><div class="mono">My role</div><p>${p.role}</p><div class="mono">Tools</div><p>${p.tools}</p>${p.url?external(p.url,p.link):''}</aside>
    <div>${p.sections.map(([title,content])=>`<section><h2>${title}</h2>${content.split('|').map(line=>`<p>${line}</p>`).join('')}</section>`).join('')}</div></div>
    <a class="next" href="/projects/${next.id}/"><span class="mono">Next project</span>${next.title} ${icon('right')}</a></article>`);
  });
  write('404.html',layout('/404.html','Page unavailable — Rishabh Kapoor','Return to the portfolio.', '<article><h1>Page not found</h1><a class="primary" href="/">Return home</a></article>',resume));
  write('sitemap.xml',`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(url=>`<url><loc>${url}</loc></url>`).join('')}</urlset>`);
  write('robots.txt', 'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
  write('.nojekyll','');
}
if (resolve(process.argv[1])===fileURLToPath(import.meta.url)) build();
