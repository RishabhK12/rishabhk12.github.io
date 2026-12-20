import {field} from './render.js';
import {start,center,goal,plan,route,advance,bound,distance,clamp} from './motion.js';

const get=id=>document.getElementById(id);
const sim=get('sim'), canvas=sim.querySelector('canvas'), ctx=canvas.getContext('2d');
const dialog=document.querySelector('dialog');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const play=get('play');
const status=get('status');
let state,path,history,progress,duration,previous,frame,visible=false,clock=0;
const help=document.querySelector('#help span');
function label(el,text,d){
  el.title=text;
  el.setAttribute('aria-label',text);
  el.querySelector('path').setAttribute('d',d);
}
function running(isRunning){
  state.running=isRunning;
  label(play,isRunning?'Pause robot':progress===1?'Replay route':'Run route',isRunning?'M8 5v14M16 5v14':'M6 4 19 12 6 20Z');
  play.classList.toggle('playing',isRunning);
}
function reset(){
  path=route(center,goal,[516,518],[527,324]);
  history=route(start,center,[185,644],[178,297]).points;
  state={pos:center,goal,angle:.575,spin:0,trail:history,remaining:path.points,hover:null};
  progress=0;
  duration=3400;
  running(false);
  status.textContent='Field reset. Press play or choose a goal.';
  render();
}
function render(){
  state.time=clock;
  state.dark=document.documentElement.dataset.theme==='dark';
  state.beams=get('beams').checked;
  state.estimate=get('estimate').checked;
  field(ctx,state);
  if(dialog.open)get('pose').textContent=`X ${(state.pos[0]/100).toFixed(2)} m    Y ${((820-state.pos[1])/100).toFixed(2)} m    Heading ${Math.round((360-state.angle*180/Math.PI)%360)}°`;
}
function update(){
  const {pos,angle,i}=advance(path,progress*progress*(3-2*progress));
  state.spin-=distance(state.pos,pos)/19;
  state.pos=pos;
  state.angle=angle;
  state.remaining=[pos,...path.points.slice(i)];
  state.trail=[...history,...path.points.slice(0,i),pos];
  if(progress===1){
    running(false);
    status.textContent='Goal reached. Choose another point or replay.';
  }
}
function tick(now){
  frame=null;
  const dt=Math.min(64,now-(previous??now));
  if(dt>=(state.running?14:40)||previous===undefined){
    previous=now;
    if(!reduce.matches)clock+=dt;
    if(state.running){
      progress=Math.min(1,progress+dt/duration);
      update();
    }
    render();
  }
  wake();
}
function wake(){
  if(!frame && visible && !document.hidden && (state.running || (!reduce.matches && clock<4400)))frame=requestAnimationFrame(tick);
}
function drive(target){
  if(distance(target,state.pos)<3)return;
  history=[state.pos];
  path=plan(state.pos,target,state.angle);
  duration=clamp(path.length*8,900,5400);
  state.goal=target;
  state.hover=null;
  progress=reduce.matches?1:0;
  running(!reduce.matches);
  status.textContent='Driving toward selected goal.';
  update();render();wake();
}
play.onclick=()=>{
  if(progress===1){progress=0;update()}
  running(!state.running);
  status.textContent=state.running?'Robot moving.':'Robot paused.';
  render();wake();
};
get('reset').onclick=reset;
function point(e){
  const box=canvas.getBoundingClientRect();
  return bound([(e.clientX-box.left)*760/box.width,((e.clientY-box.top)*492/box.height-25)/.551]);
}
canvas.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return;
  state.hover=point(e);
  if(!frame)render();
});
canvas.onpointerleave=()=>{state.hover=null;render()};
canvas.onclick=e=>drive(point(e));
const hint=()=>{help.textContent=matchMedia('(pointer:coarse)').matches?'Tap to set a goal':'Click the field to set a goal'};
hint();
canvas.onfocus=()=>{if(canvas.matches(':focus-visible'))help.textContent='Arrows to aim · Enter to drive'};
canvas.onblur=hint;
canvas.onkeydown=e=>{
  const delta={ArrowUp:[0,-52],ArrowDown:[0,52],ArrowLeft:[-36,0],ArrowRight:[36,0]}[e.key];
  if(delta){
    e.preventDefault();
    state.hover=bound((state.hover||state.goal).map((v,i)=>v+delta[i]));
    status.textContent=`Target ${Math.round(state.hover[0])}, ${Math.round(820-state.hover[1])}. Enter to drive.`;
    render();
  } else if(e.key==='Enter'||e.key===' '){
    e.preventDefault();
    if(state.hover)drive(state.hover);else play.click();
  }
};
function resize(){
  const scale=Math.min(3,canvas.clientWidth*devicePixelRatio/760);
  if(!scale)return;
  canvas.width=Math.round(760*scale);canvas.height=Math.round(492*scale);
  ctx.setTransform(scale,0,0,scale,0,0);
  render();
}
get('expand').onclick=()=>{
  if(dialog.open){dialog.close();return}
  const holder=get('sim-container');
  holder.style.height=holder.offsetHeight+'px';
  dialog.append(sim);
  label(get('expand'),'Close simulation','M5 5l14 14M5 19 19 5');
  dialog.showModal();
  get('expand').focus();
  resize();
};
dialog.onclose=()=>{
  const holder=get('sim-container');
  holder.append(sim);
  holder.style.height='';
  label(get('expand'),'Expand simulation','M4 9V4h5m6 0h5v5m0 6v5h-5M4 15v5h5');
  get('expand').focus({preventScroll:true});resize();
};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
reset();
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(canvas);
document.addEventListener('visibilitychange',wake);
reduce.onchange=()=>{render();wake()};
get('beams').onchange=get('estimate').onchange=render;
window.addEventListener('themechange',render);
document.fonts.ready.then(render);
