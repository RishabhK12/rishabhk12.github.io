import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {build} from './build.js';
import {projects} from './content.js';
import {route,plan,advance,goal,center,distance,bound} from './assets/motion.js';

test('static routes, anchors and local assets resolve',()=>{
  build();
  const pages=['/',...projects.map(p=>'/projects/'+p.id+'/'),'/404.html'];
  const source=path=>readFileSync('dist'+path+(path.endsWith('/')?'index.html':''),'utf8');
  for(const path of pages){
    const html=source(path);
    const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(ids.length,new Set(ids).size,path);
    assert.ok(html.includes('rel="canonical" href="https://rishabhkapoor.me'+path+'"'));
    assert.doesNotMatch(html,/undefined|�|file:\/\/|mailto:|tel:/);
    for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
      const {pathname,hash,origin}=new URL(url,'https://rishabhkapoor.me'+path);
      if(origin!=='https://rishabhkapoor.me')continue;
      assert.ok(existsSync('dist'+pathname),url);
      if(hash)assert.ok(source(pathname).includes('id="'+hash.slice(1)+'"'),url);
    }
  }
  for(const [,url] of source('/assets/site.css').matchAll(/url\(([^)]+)\)/g))assert.ok(existsSync('dist/assets/'+url));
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
  canvas.onclick({clientX:110,clientY:170});
  assert.equal(play.title,'Pause robot');
  play.click();assert.equal(play.title,'Run route');
  play.click();
  for(let i=0;i<100&&play.title==='Pause robot';i++)next(i*60);
  assert.equal(play.title,'Replay route');
  play.click();assert.equal(play.title,'Pause robot');
  el('reset').click();assert.equal(play.title,'Run route');
  el('expand').click();assert.ok(el('dialog').open);
  reduce.matches=true;
  canvas.onkeydown({key:'ArrowDown',preventDefault:noop});
  canvas.onkeydown({key:'Enter',preventDefault:noop});
  assert.match(el('status').textContent,/Goal reached/);
  el('expand').click();assert.equal(el('dialog').open,false);
});
