import {orbits,evidence,calendar,chain,halo,arrayPlot,findings,road} from './labs.js';

const get=id=>document.getElementById(id);
const value=id=>Number(get(id).value);
function choices(id,select){
  const buttons=Array.from(get(id).querySelectorAll('button'));
  buttons.forEach((btn,i)=>btn.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',b===btn));
    select(i);
  });
}

function cortex(){
  const workspace=get('workspace');
  const zoom=get('zoom');
  if(workspace.showModal){
    get('lab-preview').onclick=event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      workspace.showModal();
    };
    zoom.onclick=()=>{
      const large=workspace.classList.toggle('large');
      zoom.setAttribute('aria-pressed',large);
      zoom.textContent=large?'Fit image':'Zoom in';
    };
    workspace.onclose=()=>{if(workspace.classList.contains('large'))zoom.click()};
  }
  const notes=[
    'Fluid dynamics · A topic keeps its place on the map as the lab adds new work.',
    'Solver settings · A new researcher opens an earlier discussion about convergence.',
    'solver.c · The citation leads back to the tolerance definition on line 76.'
  ];
  choices('trail',i=>{
    get('map').innerHTML=orbits(i);
    get('trail-note').textContent=notes[i];
  });
  // The labeled buttons below the drawing provide the same actions by keyboard.
  get('map').onclick=event=>{
    const node=event.target.closest('[data-node]');
    if(node)get('trail').children[node.dataset.node].click();
  };
  let supporting=false;
  function update(){
    get('evidence').innerHTML=evidence(supporting,value('budget'));
    get('budget').parentElement.firstChild.textContent='Passage limit · '+value('budget');
  }
  choices('selection',i=>{supporting=!!i;update()});
  get('budget').oninput=update;
  update();
}

function hexam(){
  let student=0,after=0;
  const draw=()=>get('calendar').innerHTML=calendar(student,after);
  choices('student',i=>{student=i;draw()});
  choices('schedule',i=>{after=i;draw()});
  choices('swap',i=>get('chain').innerHTML=chain(i));
}

function synesthesia(){
  const notes=[
    'One knock matches a bearing to the right. Turn the phone to see the cue follow the source.',
    'The phone recognizes a knock. Without a reliable angle, the whole rim lights up.',
    'Two labels compete for one bearing. The display leaves both directions unresolved.',
    'A threshold sensor fired alone. The lower glow suggests activity behind you without assigning an angle.'
  ];
  let heading=0;
  choices('scene',i=>{
    heading=0;
    get('phone').innerHTML=halo(i);
    get('cue').textContent=notes[i];
    get('turn').disabled=i!==0;
  });
  get('turn').onclick=()=>{
    heading=(heading+90)%360;
    get('phone').innerHTML=halo(0,heading);
    get('cue').textContent=`Phone heading ${heading}° · The simulated knock stays at 90° as you turn.`;
  };
  const inputs=[0,1,2].map(i=>get('mic'+i));
  function update(){
    get('vector').innerHTML=arrayPlot(inputs.map(el=>Number(el.value)),get('rear').checked,get('clip').checked);
  }
  for(const input of [...inputs,get('rear'),get('clip')])input.oninput=update;
  get('equal').onclick=()=>{
    inputs.forEach(el=>el.value=100);
    update();
  };
  get('restore').onclick=()=>{
    inputs.forEach((el,i)=>el.value=i===1?100:0);
    get('rear').checked=get('clip').checked=false;
    update();
  };
}
function tim(){
  const presets=Array.from(get('widths').children);
  const width=get('width');
  const update=()=>{
    get('road').innerHTML=road(value('width'));
    report();
    width.setAttribute('aria-valuetext',width.value+' centimeters');
    presets.forEach(b=>b.setAttribute('aria-pressed',b.value===width.value));
  };
  const timestamp=get('timestamp'),textOnly=get('text-only');
  const report=()=>get('findings').innerHTML=findings(value('width'),timestamp.checked,textOnly.checked);
  timestamp.onchange=textOnly.onchange=report;
  get('repair').onclick=()=>{width.value=399;update()};
  get('reset-report').onclick=()=>{
    timestamp.checked=true;
    textOnly.checked=false;
    width.value=400;
    update();
  };
  width.oninput=update;
  presets.forEach(b=>b.onclick=()=>{width.value=b.value;update()});
}
const article=document.querySelector('[data-study]');
({cortex,hexam,synesthesia,tim})[article.dataset.study]();
article.classList.add('ready');
