// Pure, deterministic examples rendered both at build time and in the browser.
const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');

// Fictional ranks and snippets. The definition is the second hit from solver.c.
const passages = [
  ['solver.c','161–240','Initialize the solver'],
  ['method.pdf','p. 8','Convergence criteria'],
  ['run.md','§ 2','Baseline mesh'],
  ['solver.c','81–160','Iteration loop'],
  ['method.pdf','p. 12','Residual plots'],
  ['run.md','§ 3','Output format'],
  ['solver.c','1–80','Relative tolerance']
];
export function selectPassages(includeMore, limit) {
  const files=new Set();
  return passages.flatMap(([file],i)=>{
    const first=!files.has(file);
    files.add(file);
    return first || includeMore ? [i+1] : [];
  }).slice(0,limit);
}
export function evidence(includeMore=false, limit=7) {
  const selected=selectPassages(includeMore,limit);
  const found=selected.includes(7);
  const reason=!includeMore?'Another passage won the file.': 'The definition fell outside the budget.';
  return `<ol class="passages">${passages.map(([file,line,topic],i)=>`<li class="${selected.includes(i+1)?'kept':''}">
    <span>0${i+1}</span><span>${file} <small>${line}</small></span><span>${topic}</span><span>${selected.includes(i+1)?'Kept':'Out'}</span></li>`).join('')}</ol>
    <div class="answer" role="status"><b>File found · ${found?'Answer supported':'Evidence missing'}</b>
    ${found?'The relative tolerance is 0.00001.':reason}</div>
    ${found?'<details><summary>Open citation [1] · solver.c</summary><code>76 &nbsp; const double rtol = 1e-5\u003b</code></details>':''}`;
}

export function orbits(active=0) {
  const nodes=[[135,134,'Topic','Fluid dynamics'],[320,73,'Discussion','Solver settings'],[459,186,'Source','solver.c']];
  const [x,y]=nodes[active];
  return `<svg viewBox="0 0 580 274" aria-hidden="true">
    <defs>
      <radialGradient id="sun"><stop stop-color="#fff"/><stop offset=".36" stop-color="#e6d6ff"/><stop offset="1" stop-color="#7754ee"/></radialGradient>
      <radialGradient id="planet" cx=".26" cy=".2" r=".86"><stop stop-color="#e9fcff"/><stop offset=".42" stop-color="#9893ff"/><stop offset="1" stop-color="#342277"/></radialGradient>
    </defs>
    <g fill="#eeeaff">${repeat(108,i=>`<circle cx="${i*263.3%580}" cy="${i*i*41.3%274}" r="${.45+i%4*.24}" opacity="${.23+i%5*.13}"/>`)}</g>
    <g fill="none" stroke="#c7baff" transform="translate(290 138) rotate(-14)">
      ${repeat(7,i=>`<ellipse rx="${82+i*48}" ry="${32+i*19}" opacity="${.44-i*.044}"/>`)}
      ${repeat(17,i=>`<circle cx="${(82+i%7*48)*Math.cos(2*i)}" cy="${(32+i%7*19)*Math.sin(2*i)}" r="${2+i%3}" fill="#d1c6ff"/>`)}
    </g>
    <path d="M135 134Q204 37 320 73Q439 81 459 186" stroke="#d9ceff" stroke-dasharray="5 5" fill="none"/>
    <circle cx="290" cy="138" r="16" fill="url(#sun)" class="light"/>
    <circle cx="${x}" cy="${y}" r="35" fill="none" stroke="#fff" stroke-width="1.5" class="light"/>
    ${nodes.map(([cx,cy,,name],i)=>`<g data-node="${i}" transform="translate(${cx} ${cy})"><circle r="44" fill="transparent"/><circle r="${i===active?25:14}" fill="url(#planet)"/>
    <text y="58" text-anchor="middle" font-size="19" font-weight="600" stroke="#1a163c" stroke-width="5" paint-order="stroke" fill="white">${name}</text></g>`).join('')}
  </svg>`;
}

// Each pair gives December day and zero-based exam period, indexed by exam alias.
const weeks=[
  [[[15,3],[16,0],[16,1],[17,1]],[[11,0],[10,2],[14,0],[17,3]]],
  [[[10,3],[11,3],[15,1],[16,2]],[[10,3],[11,3],[11,0],[11,2]]]
];
const times=['08:00','11:20','14:40','18:00'];
const dates=[10,11,14,15,16,17];
export function calendar(student=0,after=0){
  const week=weeks[student][after];
  const tight=student===after;
  const id=student?'B':'A';
  return `<div class="week" aria-label="December 2026, Atlanta time">
    <span>Dec</span>${dates.map(day=>`<span>${day}</span>`).join('')}
    ${times.map((time,i)=>`<span>${time}</span>${dates.map(day=>{
      const exam=week.findIndex(([d,t])=>d===day && t===i);
      return exam<0?'<i></i>':`<b class="exam e${exam}"><span class="sr">Dec ${day} at ${time}, exam </span>${id}${exam+1}</b>`;
    }).join('')}`).join('')}
    </div><div class="week-result"><b>${tight?'155':'0'} pts</b>${tight?'Three finals in under 24 hours. Only 11 h 10 min overnight.':'No overlaps, short breaks or rolling-window penalties.'}</div>`;
}

// A measured two-period candidate. Whole-cohort penalties are precomputed.
export function swap(state) {
  const periods=[0,1,0,1], edges=[[0,1,3],[1,2,1],[2,3,1]];
  const moving=new Set();
  const stack=state?[0]:[];
  while(stack.length){
    const exam=stack.pop();
    if(moving.has(exam))continue;
    moving.add(exam);
    if(state===2) for(const [a,b] of edges){
      if(a===exam)stack.push(b);
      if(b===exam)stack.push(a);
    }
  }
  for(const i of moving)periods[i]=1-periods[i];
  const clashes=edges.reduce((sum,[a,b,n])=>sum+(periods[a]===periods[b]?n:0),0);
  return {periods,edges,clashes};
}
export function chain(state=0){
  const {periods,edges,clashes}=swap(state);
  const x=i=>periods[i]?303:97;
  const y=i=>64+i*54;
  return `<svg viewBox="0 0 400 265" aria-hidden="true">
    <g text-anchor="middle" font-size="15" fill="currentColor"><text x="97" y="21">Dec 17 · 14:40</text><text x="303" y="21">Dec 11 · 11:20</text></g>
    <path d="M97 40V250M303 40V250" stroke="currentColor" opacity=".25" stroke-dasharray="3 5"/>
    ${edges.map(([a,b,n])=>`<path d="M${x(a)} ${y(a)}L${x(b)} ${y(b)}" stroke="${periods[a]===periods[b]?'#ff8369':'currentColor'}" stroke-width="${n*2}" opacity=".8"/>
      <text x="200" y="${y(a)+19}" text-anchor="middle" font-size="14" fill="currentColor">${n} shared</text>`).join('')}
    ${periods.map((p,i)=>`<g transform="translate(${x(i)} ${y(i)})"><circle r="21" fill="${p?'#ffd274':'#76ebce'}"/>
      <text y="6" text-anchor="middle" font-weight="700" font-size="19" fill="#102527">${'ABCD'[i]}</text></g>`).join('')}
  </svg><div class="verdict">${clashes?`${clashes} overlaps · A collides with B`:`0 overlaps · ${state?'20,465':'15,705'} points`}</div>
  <span class="sr">${periods.map((p,i)=>'ABCD'[i]+' on Dec '+(p?11:17)).join(', ')}.</span>${[
    'A and B share three students. B and C share one, as do C and D.',
    'Moving B would displace C, which would displace D. Try the full swap.',
    'Legal, but 4,760 points worse across the cohort. More students now face tight clusters.'
  ][state]}`;
}

export function vote(levels, rear, clipped){
  const [front,right,left]=levels;
  const back=rear ? 0.35*Math.max(...levels) : 0;
  const x=(right-left)*Math.sqrt(3)/2, y=front-(right+left)/2-back;
  const total=front+right+left+back;
  const separation=total?Math.hypot(x,y)/total:0;
  const bearing=(Math.atan2(x,y)*180/Math.PI+360)%360;
  return {bearing:!clipped && separation>=.35?bearing:null,separation,x:x/(total||1),y:y/(total||1)};
}
export function arrayPlot(levels=[0,100,0],rear=false,clipped=false){
  const {bearing,separation,x,y}=vote(levels,rear,clipped);
  const result=clipped?'Clipped':bearing===null?(rear && !Math.max(...levels)?'Rear only':'No bearing'):bearing.toFixed(1)+'°';
  return `<svg viewBox="-145 -142 290 279" aria-hidden="true">
    <circle r="100" stroke="currentColor" fill="none" opacity=".3"/><circle r="35" fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-dasharray="3 5"/>
    ${levels.map((v,i)=>`<g transform="rotate(${i*120})"><path d="M0 0V-100" stroke="currentColor" opacity=".3"/>
    <path d="M0 0V-${v}" stroke="#ff957b" stroke-width="11" opacity=".65"/>
    <text transform="translate(0 -116) rotate(${-i*120})" text-anchor="middle" fill="currentColor" font-size="16">${i*120}°</text></g>`).join('')}
    <path d="M0 0L${x*100} ${-y*100}" stroke="currentColor" stroke-width="3"/><circle cx="${x*100}" cy="${-y*100}" r="6" fill="currentColor"/>
  </svg><div class="verdict">${result} · R = ${separation.toFixed(3)}</div>`;
}
export function halo(mode=0,heading=0) {
  const angle=(90-heading+360)%360;
  const label=['Knocking','Knocking','Bark + siren','Rear activity'][mode];
  const note=mode===0?['Ahead','Right','Behind','Left'][angle/90]:mode===3?'Possible sound behind':'No direction';
  const stroke=mode===3?'#ffbf6b':'#73f4ff';
  const path=['M43 6H177','M214 72V245','M43 311H177','M6 72V245'][mode===3?2:angle/90];
  return `<svg viewBox="0 0 220 317" aria-hidden="true">
    <rect x="4" y="4" width="212" height="309" rx="35" fill="#0a1120" stroke="#88798f" stroke-width="2"/>
    <rect x="82" y="16" width="56" height="7" rx="4" fill="#343a50"/>
    <g stroke="${stroke}" fill="none" stroke-linecap="round">
    ${mode===0||mode===3?`<path class="light" d="${path}" stroke-width="7"/>`:'<rect x="7" y="7" width="206" height="303" rx="31" stroke-width="4" class="light"/>'}
    ${mode===0?`<g transform="translate(110 150) rotate(${angle})"><path d="M-9 -62L0 -72L9 -62" stroke-width="3"/></g>`:''}
    <g transform="translate(110 147)">${repeat(3,j=>repeat(9,i=>{
      const h=3+(22-j*4)*Math.sin(Math.PI*i/9)**2;
      return `<path d="M${-65+j*46+i*4.8} ${-h}v${2*h}" stroke-width="2.6"/>`;
    }))}</g></g>
    <g text-anchor="middle"><text x="110" y="216" font-size="22" font-weight="600" fill="white">${label}</text>
    <text x="110" y="241" fill="${stroke}" font-size="15">${note}</text></g>
  </svg><span class="sr">${label}. ${note}.</span>`;
}

export function clearance(cm){
  return {gap:400-cm,bends:cm<=800,valid:cm<400,measured:[300,399,400,401,500,801].includes(cm)};
}
// Illustrative findings for a single synthetic advisory, not a packet decoder.
export function findings(width=400,timestamp=true,textOnly=false){
  const {valid,gap,bends}=clearance(width);
  const issue=!bends?'Turn too wide':gap===0?'Edges touch':'Edges overlap';
  const rows=[
    ['J2735 structure','Pass'],
    ['ITWG profile',timestamp?'Pass':'Missing timestamp'],
    ['ITIS phrase',textOnly?'Warning · No codes to check':'Pass'],
    [`Geometry · ${(width/100).toFixed(2)} m`,valid?'Pass':issue]
  ];
  const result=!timestamp||!valid?'Rejected':textOnly?'Valid with a warning':'Valid';
  return `<h3>${result}</h3><dl>${rows.map(([name,value])=>`<div><dt>${name}</dt><dd class="${value==='Pass'?'ok':'issue'}">${value}</dd></div>`).join('')}</dl>`;
}

export function road(cm=400){
  const {gap,bends,valid,measured}=clearance(cm);
  // 24 SVG units per meter, with a separate 10x detail at the midpoint.
  const r=cm*.12;
  const offset=d=>`M110 ${120-d}H${350+d}V${216+d}H110`;
  const status=gap===0?'Contact':gap>0?gap+' cm clear':-gap+' cm overlap';
  const magnification=Math.abs(gap)<=2 ? 100 : Math.abs(gap)<=25 ? 10 : 1;
  const zoom=Math.max(-30,Math.min(30,gap*.12*magnification));
  return `<svg viewBox="0 0 560 336" aria-hidden="true">
    <defs><pattern id="gridlines" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#a9f6ff" opacity=".15" fill="none"/></pattern>
    <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0" stroke="#ffb669" stroke-width="3"/></pattern></defs>
    <rect width="560" height="336" fill="url(#gridlines)"/>
    <path d="${offset(0)}" stroke="#60d8ef" stroke-opacity=".24" stroke-width="${r*2}" fill="none"/>
    <g fill="none" stroke="#68ebff" stroke-width="2.4"><path d="${offset(r)}"/><path d="${offset(-r)}"/></g>
    ${gap<=0?`<rect x="110" y="${216-r}" width="${240-r}" height="${2*r-96}" fill="url(#hatch)"/><path d="M110 168H${350-r}" stroke="#ffb669" stroke-width="4"/>`:''}
    <path d="${offset(0)}" stroke="white" stroke-dasharray="11 7" stroke-width="2" fill="none"/>
    ${[[110,120],[350,120],[350,216],[110,216]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="${bends?'#fff':'#ffb669'}"/>`).join('')}
    <path d="M95 120H68V216H95" fill="none" stroke="#b5e4ef" stroke-width="2"/>
    <text x="52" y="174" fill="#d3efff" text-anchor="end" font-size="19">4 m</text>
    <circle cx="197" cy="168" r="17" fill="none" stroke="white" stroke-dasharray="3 4"/>
    <path d="M197 151V57H440" fill="none" stroke="white" stroke-dasharray="3 4"/>
    <g transform="translate(486 57)"><circle r="45" fill="#08213a" stroke="white"/>
    <path d="M-28 ${-zoom}h56M-28 ${zoom}h56" fill="none" stroke="${valid?'#68ebff':'#ffb669'}" stroke-width="2"/>
    ${zoom<0?`<rect x="-28" y="${zoom}" width="56" height="${-2*zoom}" fill="url(#hatch)"/>`:''}
    <text y="67" text-anchor="middle" fill="white" font-size="18">${Math.abs(gap)<=250?magnification+'× detail':'Overlap'}</text></g>
    </svg><div class="verdict">${(cm/100).toFixed(2)} m · ${status}</div>
    <div>Turns ${bends?'pass':'fail'} &nbsp; / &nbsp; Corridor ${valid?'passes':'fails'}</div>
    <small>${measured?'Verified test width':'Calculated width'} · Synthetic U model</small>`;
}
