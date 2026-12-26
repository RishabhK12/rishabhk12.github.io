const page=document.querySelector('[data-robotics]');
const viewer=document.getElementById('fr-viewer');
const stage=viewer.querySelector('.fr-stage');
const caption=document.getElementById('fr-description');
const watch=viewer.querySelector('.fr-watch');
const [prev,next,close]=viewer.querySelectorAll('button');
const items=[...page.querySelectorAll('[data-media]')];
const wrap=(i,n)=>(i+n)%n;

for(const reel of page.querySelectorAll('.fr-reel')){
  const slides=[...reel.querySelector('.fr-frames').children];
  const controls=reel.querySelector('.fr-thumbs,.fr-years');
  const choices=controls.querySelectorAll('button');
  function move(i){
    slides.forEach((slide,index)=>{
      slide.hidden=index!==i;
      choices[index].setAttribute('aria-pressed',String(index===i));
    });
  }
  choices.forEach((button,i)=>button.onclick=()=>move(i));
  move(0);
  controls.hidden=false;
}

let group,index;
function clearMedia(){
  const video=stage.querySelector('video');
  if(video){
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  stage.replaceChildren();
  watch.hidden=true;
  watch.removeAttribute('href');
}
function show(i){
  clearMedia();
  index=wrap(i,group.length);
  const item=group[index];
  const video=item.dataset.media==='video';
  caption.textContent=video?item.querySelector('strong').textContent:item.querySelector('img').alt;
  const youtube=item.dataset.youtube;
  const media=document.createElement(youtube?'iframe':video?'video':'img');
  if(youtube){
    media.title=caption.textContent;
    media.allow='autoplay; fullscreen; picture-in-picture';
    media.referrerPolicy='strict-origin-when-cross-origin';
    media.src='https://www.youtube-nocookie.com/embed/'+youtube+'?autoplay=1&playsinline=1';
    watch.href=item.href;
    watch.hidden=false;
  }else if(video){
    media.controls=true;
    media.muted=true;
    media.playsInline=true;
    media.poster=item.querySelector('img').src;
    media.setAttribute('aria-label',caption.textContent);
  }else media.alt=caption.textContent;
  media.onerror=()=>{
    if(!media.isConnected)return;
    const link=document.createElement('a');
    link.href=item.href;
    link.target=item.target;
    link.rel=item.rel;
    link.textContent='Open original media';
    stage.replaceChildren(link);
  };
  if(!youtube)media.src=item.href;
  stage.append(media);
  if(!viewer.open)viewer.showModal();
  if(video&&!youtube)media.play().catch(()=>{}); // Native controls remain available.
}
const playable=items.filter(item=>location.protocol!=='file:'||!item.dataset.youtube);
for(const item of playable){
  item.setAttribute('aria-haspopup','dialog');
  item.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    const reel=item.closest('.fr-reel');
    group=playable.filter(other=>other.dataset.media===item.dataset.media && other.closest('.fr-reel')===reel);
    prev.hidden=next.hidden=group.length<2;
    show(group.indexOf(item));
  };
}
prev.onclick=()=>show(index-1);
next.onclick=()=>show(index+1);
close.onclick=()=>viewer.close();
viewer.onclose=clearMedia;
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
viewer.onkeydown=e=>{
  if(e.target.tagName==='VIDEO')return;
  if(e.key==='ArrowLeft')prev.click();
  if(e.key==='ArrowRight')next.click();
};

const demo=document.getElementById('shot-demo');
if(demo){
  const speed=demo.querySelector('#velocity'),correct=demo.querySelector('#correct');
  function update(){
    const velocity=Number(speed.value);
    const drift=velocity*.7;
    const correction=correct.checked?-drift:0;
    const miss=drift+correction;
    demo.querySelector('#speed').textContent=velocity+' m/s';
    demo.querySelector('#motion').setAttribute('transform','translate(220 0) scale('+Math.sign(velocity)+' 1) translate(-220 0)');
    demo.querySelector('#aim-ray').setAttribute('d','M220 188L'+(220+60*correction)+' 38');
    demo.querySelector('#flight-ray').setAttribute('d','M220 188L'+(220+60*miss)+' 38');
    demo.querySelector('#ball').setAttribute('cx',220+60*miss);
    demo.querySelector('#miss').textContent='Offset from center · '+Math.abs(miss).toFixed(2)+' m'+(miss<0?' left':miss>0?' right':'');
  }
  demo.querySelector('.fr-inputs').hidden=false;
  speed.oninput=correct.onchange=update;
  update();
}
const readiness=document.getElementById('readiness');
if(readiness){
  const checks=[...readiness.querySelectorAll('input')];
  const status=readiness.querySelector('[role=status]');
  readiness.querySelector('fieldset').hidden=false;
  readiness.onchange=()=>{
    const missing=['turret','hood','flywheels'].filter((_,i)=>!checks[i].checked);
    status.textContent=missing.length?'SHOOT · Waiting for '+missing.join(', '):'SHOOTING · Feeder running';
  };
}
