const get = id=>document.getElementById(id);
const root=document.documentElement;
const shape=(el,name,d)=>{
  const svg=el.querySelector('svg');
  svg.setAttribute('class','i '+name);
  svg.firstElementChild.setAttribute('d',d);
};
function label(el,text){
  el.title=text;
  el.setAttribute('aria-label',text);
}
function theme(){
  const dark=root.dataset.theme==='dark';
  label(get('theme'),dark?'Switch to light mode':'Switch to dark mode');
  shape(get('theme'),dark?'sun':'moon',dark?'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5':'M20.6 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.6 14Z');
}
theme();
get('theme').onclick=()=>{
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.theme=root.dataset.theme}catch{}
  theme();
  window.dispatchEvent(new Event('themechange'));
};
const menu=get('menu');
function toggleNav(open){
  menu.setAttribute('aria-expanded',String(open));
  get('nav').classList.toggle('open',open);
}
menu.onclick=()=>toggleNav(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleNav(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){toggleNav(false);menu.focus()}
});
if(get('projects')){
  function layout(mode){
    document.querySelector('.projects').classList.toggle('rows',mode==='list');
    for(const id of ['grid','list'])get(id).setAttribute('aria-pressed',String(id===mode));
  }
  layout('grid');
  for(const id of ['grid','list'])get(id).onclick=()=>layout(id);
  const filters=Array.from(document.querySelectorAll('[data-category]'));
  const cards=Array.from(document.querySelectorAll('[data-tags]'));
  function filter(tag){
    let count=0;
    for(const card of cards){
      card.hidden=tag!=='All' && !card.dataset.tags.split('|').includes(tag);
      if(!card.hidden)count++;
    }
    for(const f of filters)f.setAttribute('aria-pressed',String(f.dataset.category===tag));
    get('matches').textContent=`${count} ${count===1?'project':'projects'} shown`;
  }
  if(filters.length){
    const url=new URL(location.href);
    const active=url.searchParams.get('category');
    filter(filters.some(f=>f.dataset.category===active)?active:'All');
    for(const f of filters)f.onclick=()=>{
      const tag=f.dataset.category;
      filter(tag);
      if(location.protocol!=='file:'){
        if(tag==='All')url.searchParams.delete('category');
        else url.searchParams.set('category',tag);
        url.hash=location.hash;
        history.replaceState(null,'',url);
      }
    };
  }
}
if(get('sim'))import('./sim.js');
if(document.querySelector('[data-robotics]'))import('./robotics.js');
if(document.querySelector('[data-study]'))import('./studies.js');
const demo=document.querySelector('[data-demo]');
if(demo)demo.onclick=()=>{
  const id=demo.dataset.demo;
  if(location.protocol==='file:'){
    location.href='https://www.youtube.com/watch?v='+id;
    return;
  }
  const video=document.createElement('iframe');
  video.title=demo.dataset.title+' prototype demonstration';
  video.allow='autoplay; fullscreen; picture-in-picture';
  video.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1';
  demo.replaceWith(video);
  video.focus();
};
