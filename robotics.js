const github = 'https://github.com/HighlandersFRC/';
const team = 'https://www.thebluealliance.com/team/4499/';
const source26 = github+'2026-FRC/blob/main/2026-Robot/src/main/java/frc/robot/';
const source25 = github+'2025-Robot/blob/main/2025-Robot/src/main/java/frc/robot/';
const source24 = github+'FRC-2024/blob/main/2024-Robot/src/main/java/frc/robot/commands/';
const assets = '/assets/robotics/';
const kcmt='Kendrick Castillo Memorial Tournament';
const iri='Indiana Robotics Invitational';
// Team results only. Keep awards separate from playoff finishes.
const results={
  2023:{
    season:[
      ['Utah Regional','Winner','Excellence in Engineering Award'],
      ['Colorado Regional','Winner','Autonomous Award'],
      ['Rocket City Regional','Winner','Autonomous Award']
    ],
    offseason:[[kcmt,'Winner']]
  },
  2024:{
    season:[
      ['Green Country Regional',null,'FIRST Impact Award'],
      ['Colorado Regional','Finalist','Autonomous Award'],
      ['Rocket City Regional',null,'Quality Award']
    ],
    offseason:[[iri,'Winner'],['Chezy Champs',null,'Professionalism Award'],[kcmt,'Finalist']]
  },
  2025:{
    season:[
      ['Arkansas Regional','Finalist','Engineering Inspiration Award'],
      ['Colorado Regional','Winner','Industrial Design Award'],
      ['FIRST Championship · Newton Division',null,'Autonomous Award']
    ],
    offseason:[[kcmt,'Winner']]
  },
  2026:{
    season:[
      ['Pikes Peak Regional','Finalist','Engineering Inspiration Award'],
      ['Arkansas Regional','Winner','Industrial Design Award'],
      ['Denver Regional','Winner','FIRST Impact Award'],
      ['FIRST Championship · Milstein Division',null,'Engineering Inspiration Award']
    ],
    offseason:[[iri,'Winner'],[kcmt,'Winner']]
  }
};
// YouTube previews are local so visiting a page never loads a third-party player.
const films={
  'iceman-reveal':['Iceman robot reveal','2023','1:48','Zr2_x-HvMZU'],
  'iceman-build':['Building Iceman','2023','10:46','MsOyfDg5ssE'],
  'champs-23':['Iceman at the FIRST Championship','2023','1:40','a70p6TszCsg'],
  'champs-24':['FIRST Championship recap','2024','2:25','JJHUl7pdhZU'],
  'slider':['Slider robot reveal','2025','1:17','gWr8InFugSg'],
  'champs-25':['Slider at the FIRST Championship','2025','4:50','1wl4HEsWtZk'],
  'bumpers':['Behind the Bumpers','2025','7:27','71VJCdhQOJQ','FUN Robotics Network'],
  'chassis':['Pit Stop · Hexagon chassis','2026','1:16','brehHKvWREg','FUN Robotics Network'],
  'impact-23':['2023 FIRST Impact video','2023','2:50','7HDPCyqx5L8'],
  'impact-24':['2024 FIRST Impact video','2024','2:37','XNibD0FDvJY'],
  'impact-25':['2025 FIRST Impact video','2025','3:17','qaTfdFILWVg'],
  'impact-26':['2026 FIRST Impact video','2026','3:01','4YQs-_pF3fQ']
};
const clips = {
  ...films,
  'iceman':['Iceman’s three-piece routine','2023','0:17'],
  'auto-aim':['Automatic targeting test','2024','0:19'],
  'note-run':['Four-note practice run','2024','0:18'],
  'trap':['Climb and trap sequence','2024','0:19'],
  'two-cycle':['Two-cycle autonomous run','2026','0:25'],
  'moving-shot':['Shooting on the move','2026','0:21'],
  'field-shot':['Tracking the hub up close','2026','0:14'],
  'flywheel':['Sustained firing test','2026','0:10'],
  'auto-climb':['First automatic climb test','2026','0:10'],
  'reef-match':['Scoring on the reef','2025','0:23'],
  'floor-pickup':['Three-piece floor pickup routine','2025','0:15'],
  'feeder':['Three-piece feeder routine','2025','0:17'],
  'placement':['Early placement test','2025','0:12'],
  'detection':['The intake camera in PhotonVision','2025','0:09'],
  'climb':['Climbing onto the cage','2025','0:13']
};

function components(icon){
  const link=(href,label)=>`<a class="textlink" href="${href}">${label} ${icon(href.startsWith('https')?'arrow':href.startsWith('#')?'down':'right')}</a>`;
  const img=(id,alt,eager=false)=>`<img src="${assets+id}.webp" alt="${alt}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`;
  const photo=(id,caption,eager=false)=>`<a class="fr-photo" data-media="photo" href="${assets+id}.webp" aria-label="Enlarge photo. ${caption}">${img(id,caption,eager)}${icon('expand')}</a>`;
  const controlDiagram=(preview=false)=>`<a class="fr-diagram" ${preview?'href="/robotics/reefscape/#control"':'href="'+assets+'control-2025.webp" target="_blank" rel="noopener"'}>
    <img loading="lazy" width="1951" height="832" src="${assets}control-2025.webp" alt="Driver inputs and autonomous commands feed the superstructure and path follower. Both use robot state estimates from odometry and AprilTags.">
    <span class="textlink">${preview?'Explore the 2025 Reefscape control diagram':'Open full-size diagram in a new tab'} ${icon(preview?'right':'expand')}</span></a>`;
  const clip=(id,hero=false)=>{
    const [name,year,time,youtube,credit='Team 4499']=clips[id];
    const url=youtube?'https://www.youtube.com/watch?v='+youtube:assets+id+'.mp4';
    const playback=id==='iceman-reveal'?'target="_blank" rel="noopener"':
      youtube?`data-media="video" data-youtube="${youtube}"`:'data-media="video"';
    return `<a class="fr-film" ${playback} href="${url}" aria-label="Play ${name}, ${year}, ${time}${youtube?', YouTube':''}">
      ${img(id,'',hero)}<span class="fr-play">${icon('play')}</span>
      <span class="fr-film-title"><span><small class="mono">${year} / ${credit}${youtube?' · YouTube':''}</small><strong>${name}</strong></span><small class="mono">${time}</small></span>
    </a>`;
  };
  const reel=(items,impact=false)=>{
    const slides=items.map(item=>typeof item==='string'?{id:item,name:clips[item][0],year:clips[item][1]}:item);
    return `<div class="fr-reel" role="group" aria-label="${impact?'Team Impact videos':'Robot photos and videos'}">
      <div class="fr-frames">${slides.map(({id,caption},i)=>caption?photo(id,caption,i===0):clip(id,!impact&&i===0)).join('')}</div>
      <div class="${impact?'fr-years':'fr-thumbs'}" hidden>
        ${slides.map(({id,name,year,caption})=>`<button type="button" aria-label="Show ${name}" title="${name}">${impact?year:img(id,'')}${!impact&&!caption?icon('play'):''}</button>`).join('')}
      </div>
    </div>`;
  };
  const section=(id,label,title,body,media)=>`<section class="fr-pair" id="${id}"><div class="fr-copy">
    <div class="mono eyebrow">${label}</div><h2>${title}</h2>${body}</div><div>${media}</div></section>`;
  const wrap=body=>`<div data-robotics>${body}
    <dialog id="fr-viewer" aria-labelledby="fr-description">
      <div class="fr-stage"></div>
      <div class="fr-bar"><span id="fr-description"></span>
        <a class="fr-watch" target="_blank" rel="noopener" hidden>Watch on YouTube ${icon('arrow')}</a>
        <button class="tool" type="button" aria-label="Previous item">${icon('back')}</button>
        <button class="tool" type="button" aria-label="Next item">${icon('right')}</button>
        <button class="tool" type="button" aria-label="Close viewer" autofocus>${icon('close')}</button>
      </div>
    </dialog></div>`;
  const hero=(label,title,description,links,ids)=>`<div class="fr-top">
    <div><div class="mono eyebrow">${label}</div>
    <h1>${title}<span>.</span></h1><p>${description}</p><div class="fr-actions">${links.map(([url,text])=>link(url,text)).join('')}</div></div>
    ${ids.length===1?clip(ids[0],true):reel(ids)}</div>`;
  const back=`<a class="textlink fr-back" href="/robotics/">${icon('back')} Robotics</a>`;
  const gallery=(title,description,items)=>`<section class="fr-block"><h2>${title}</h2><p class="fr-intro">${description}</p><div class="fr-photos">${items.map(([id,text])=>photo(id,text)).join('')}</div></section>`;
  const record=(year,links)=>{
    const {season,offseason}=results[year];
    const events=(title,rows)=>`<div><h3 class="mono">${title}</h3><dl>${rows.map(([event,finish,award])=>
      `<div><dt>${event}</dt><dd>${finish?`<strong>${finish}</strong>`:''}${award||''}</dd></div>`).join('')}</dl></div>`;
    return `<section class="fr-block" id="results"><h2>Team results</h2>
      <div class="fr-results">${events('FIRST competition season',season)}${events('Offseason',offseason)}</div>
      <div class="fr-actions">${link(team+year,'All matches on The Blue Alliance')}${links.map(([url,label])=>link(url,label)).join('')}</div>
    </section>`;
  };
  return {wrap,link,img,clip,photo,reel,section,hero,back,gallery,record,controlDiagram};
}

function overview(icon){
  const {wrap,link,img,hero,section,photo,reel}=components(icon);
  const seasons=[
    ['rebuilt','2026','Rebuilt','moving-shot','A rotating turret kept the shooter aimed at the hub while the driver collected more balls.'],
    ['reefscape','2025','Reefscape','reef-match','Our robot had to pick up a hollow tube, turn it and slide it over a narrow branch, all on its own.'],
    ['crescendo','2024','Crescendo','trap-field','I used a rear camera to steer toward orange rings and worked on aiming the shooter from different positions.'],
    ['charged-up','2023','Charged Up','iceman-cover','I started in scouting, watching how robots picked up cones and cubes and where they could score them.']
  ];
  const events=Object.values(results).flatMap(r=>[...r.season,...r.offseason]);
  const wins=events.filter(([,finish])=>finish==='Winner').length;
  const programmingAwards=events.filter(([, ,award])=>award==='Autonomous Award').length;
  const chapters=[
    ['Shooting on the move','Trajectory prediction','/robotics/rebuilt/#aim'],
    ['Vision & localization','AprilTags and sensor fusion','/projects/autonomy/#localization'],
    ['Autonomous pathing','Splines and path followers','/projects/autonomy/#pathing'],
    ['Robot control','State machines and timing','/robotics/rebuilt/#control'],
    ['Polar Forecast','Scouting and match analysis','#scouting']
  ];
  return wrap(`${hero('The Highlanders / FRC 4499','Robotics',
    'I spent four seasons with the Highlanders in Fort Collins, Colorado. I started by analyzing matches and went on to lead the subteam that programmed our robots.',
    [['#seasons','Browse seasons'],['#engineering','Explore the engineering']],['two-cycle','floor-pickup','auto-aim','iceman'])}
  <dl class="fr-stats">${[[seasons.length,'Seasons'],[wins,'Team event wins'],[programmingAwards,'Programming Awards'],['20+','Teams using our scouting app']].map(([n,title])=>`<div><dt>${title}</dt><dd>${n}</dd></div>`).join('')}</dl>
  <section id="seasons" class="fr-block"><h2>Competition seasons</h2>
    <div class="fr-seasons">${seasons.map(([slug,year,name,pic,description])=>`<a href="/robotics/${slug}/">
      ${img(pic,'')}<div class="mono">${year} / ${year>=2025?'Programming lead':'Scouting lead'}</div><h3>${name} ${icon('arrow')}</h3><p>${description}</p>
    </a>`).join('')}</div>
  </section>
  <section id="engineering" class="fr-block fr-index">
    <div><h2>Engineering</h2><p>Follow a signal from the camera to the drivetrain, or see how we decided when a shot was ready.</p>
      ${photo('programmers','With the programming team and our 2026 robot.')}</div>
    <div>${chapters.map(([title,sub,url],i)=>`<a href="${url}"><span class="mono">0${i+1}</span><div>${title}<small>${sub}</small></div>${icon('right')}</a>`).join('')}</div>
  </section>
  ${section('scouting','Scouting & strategy','Polar Forecast',`
    <p>Three robots share one alliance score. How much did each contribute? I worked on Polar Forecast, our scouting app, to help teams answer that question before choosing alliance partners.</p>
    <p>Scouts logged individual actions from the stands. We combined their observations with official results using regression, then used a genetic algorithm to penalize estimates that broke the rules of the game.</p>
    <p>More than 20 teams across four countries used the app to plan match strategy.</p>
    <div class="fr-actions">${link(github+'PolarForecast/blob/main/API/GeneticPolar.py','Analysis code')}${link(github+'PolarForecast/commit/0aa276ebec9120b6f2f4a22631aec44dc7b6d9d6','My scouting interface')}</div>`,
    `<figure class="fr-panel"><figcaption>Average error per team</figcaption><p class="mono">Simulated matches / game pieces</p>
    ${[['Official scores only',3],['With scout observations',2.6],['Genetic algorithm',2.1],['After tuning',1.6]].map(([label,n])=>`<div class="fr-bar-chart">${label}<b>${n.toFixed(1)}</b><i style="width:${n/3*100}%"></i></div>`).join('')}
    <p>The team also cut average runtime from 130 seconds to 6 seconds in these tests.</p></figure>`)}
  ${section('leadership','Leadership & outreach','Explaining the robot',`
    <p>In the pits, I walked judges through how our robot made decisions. At the Colorado FIRST Mentor Workshop, I gave a computer vision talk to more than 200 attendees. I used AprilTags to explain how to estimate position and when to trust a camera reading.</p>
    ${link('https://www.youtube.com/@Highlanders4499/featured','Team 4499 on YouTube')}`,`<div class="fr-twins">${photo('judges','Talking through our robot design with judges in the pit.')}${photo('high-five','A high five on the competition field in 2026.')}</div>`)}
  ${section('impact','FIRST Impact / Team 4499','Community &amp; impact',`
    <p>I mentored two FIRST Tech Challenge teams and taught programming at camps in Colorado and India. Our annual FIRST Impact videos show how the Highlanders introduced more students to robotics.</p>
    ${link('/experience/#mentoring','Mentoring and outreach')}`,reel(['impact-26','impact-25','impact-24','impact-23'],true))}
  `);
}

const shotDemo=`<div class="fr-panel" id="shot-demo">
  <div class="mono">Top view / simplified shot model</div>
  <svg viewBox="0 0 440 230" role="img" aria-label="Aiming against the direction of travel cancels the sideways motion that the ball inherits from the robot.">
    <defs><pattern id="tiles" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="currentColor" opacity=".12"/></pattern></defs>
    <rect width="440" height="230" fill="url(#tiles)" rx="10"/>
    <circle cx="220" cy="38" r="24" fill="var(--soft)" stroke="currentColor"/><circle cx="220" cy="38" r="15" fill="none" stroke="currentColor"/>
    <path id="aim-ray" d="M220 188L136 38" stroke="var(--blue)" stroke-width="2.5" stroke-dasharray="6 5"/>
    <path id="flight-ray" d="M220 188L220 38" stroke="currentColor" stroke-width="2.5"/>
    <circle id="ball" cx="220" cy="38" r="7" fill="#facc3b" stroke="#88631b"/>
    <rect x="194" y="166" width="52" height="44" rx="7" fill="var(--solid)"/>
    <path id="motion" d="M255 188h48m-8 -7 8 7-8 7" fill="none" stroke="currentColor" stroke-width="3"/>
    <text x="220" y="193" text-anchor="middle" fill="white" font-family="var(--mono)" font-size="14">4499</text>
  </svg>
  <p>Dashed blue shows the aim. The solid line shows the ball’s path over the field.</p>
  <div class="fr-inputs" hidden>
    <label for="velocity">Sideways speed <output id="speed" for="velocity">2 m/s</output></label>
    <input id="velocity" type="range" min="-4" max="4" step=".25" value="2">
    <label><input type="checkbox" id="correct" checked> Compensate for motion</label>
    <p id="miss" aria-live="polite"></p>
  </div>
</div>`;

function rebuilt(icon){
  const {wrap,hero,back,section,link,clip,photo,gallery,record,controlDiagram}=components(icon);
  return wrap(`${back}${hero('2026 / Programming lead','Rebuilt',
    'Every stop to aim cost us time. We built Jester to collect yellow balls, turn and keep firing at the hub as it drove across the field.',
    [['#aim','Try the shot model'],[github+'2026-FRC','Robot code']],['moving-shot','two-cycle','chassis'])}
    ${section('aim','01 / Shooting on the move','Where should the turret aim?',`
      <p>If the robot drives right, the ball leaves the shooter moving right, too. Aiming straight at the hub sends it past the right edge. We had to aim left by just enough to cancel that motion.</p>
      <p>We tested shots at 30 cm intervals, recording flywheel speed, hood angle and time of flight. Correcting the aim changes the distance, which changes the flight time. Our shot calculator repeats that estimate until the two agree closely.</p>
      <p>The demo holds flight time at 0.7 seconds so you can isolate the effect of sideways speed.</p>
      ${link(source26+'tools/math/ShotCalculator.java#L123-L150','See the shot calculation')}`,shotDemo)}
    ${section('camera','02 / Localization','A camera that turns with the turret',`
      <p>Our turret camera could see an AprilTag, rotate away and only then deliver the image. Using the turret’s current angle would put the robot in the wrong place.</p>
      <p>I added a buffer of timestamped turret angles. When a frame arrived, I looked up the angle at capture time and used it to calculate where the camera had been relative to the chassis.</p>
      <p>We combined those measurements with wheel odometry running at 250 Hz. We gave distant tags and frames taken during fast turns less weight.</p>
      ${link(github+'2026-FRC/commit/48c4a33e1d06485a61a63d766c82efaff77180ac','My turret buffer change')}
      <details><summary>How did we measure the angle? ${icon('plus')}</summary>
      <p>Two encoders turned at different rates. For each possible turret position consistent with the first encoder, we predicted what the second should read. We picked the closest match, treating readings just above zero and just below a full turn as neighbors.</p>
      ${link(source26+'subsystems/shooter/ShooterIOComp.java#L241-L296','Turret angle solver')}</details>`,`<div class="fr-twins">${photo('turret','A close look inside the turret and ball feed mechanism.')}${photo('pit','Working on the 2026 robot between runs.')}</div>`)}
    ${section('control','03 / State machines','A trigger pull is a request',`
      <p>Pulling the trigger put the robot in <code>SHOOT</code>. The turret turned, the hood tilted and the flywheels spun up. The feeder waited until all three were within tolerance before the controller switched to <code>SHOOTING</code>.</p>
      <p>When the driver let go, the last ball could still be inside. We kept the flywheels spinning for another half second to finish the shot.</p>
      ${link(source26+'subsystems/Superstructure.java#L176-L202','Read the state transitions')}
      ${controlDiagram(true)}`,
      `<div class="fr-panel" id="readiness"><div class="mono">Shooting sequence / trigger held</div>
      <h3>Can the feeder start?</h3>
      <fieldset hidden><legend>Toggle each sensor condition</legend>
      ${['Turret on target','Hood at angle','Flywheels at speed'].map((name,i)=>`<label><input type="checkbox" ${i<2?'checked':''}> ${name}</label>`).join('')}</fieldset>
      <p role="status">SHOOT · Waiting for flywheel speed</p></div>`)}
    <section class="fr-block"><h2>Testing the mechanisms</h2><div class="fr-shorts">
      ${clip('field-shot')}${clip('flywheel')}${clip('auto-climb')}</div></section>
    ${gallery('From Pikes Peak to Denver','We made the finals at Pikes Peak, went 17–0 in Arkansas and won both the Denver Regional and the FIRST Impact Award in Denver.',[
      ['pikes-peak','Pikes Peak Regional finalists and Engineering Inspiration Award recipients.'],
      ['arkansas-26','The team after going 17–0 at the Arkansas Regional.'],
      ['denver','Our Denver Regional win and FIRST Impact Award.']
    ])}
    ${record(2026,[['/robotics/reefscape/','Previous season · Reefscape']])}`);
}

function reefscape(icon){
  const {wrap,hero,back,section,link,clip,photo,record,controlDiagram}=components(icon);
  return wrap(`${back}${hero('2025 / Programming lead','Reefscape',
    'In Reefscape, we scored by sliding white tubes called coral onto branches. My job was to help our robot, Slider, find the next tube, drive back to the reef and place it without a driver.',
    [['#pickup','Follow a cycle'],[github+'2025-Robot','Robot code']],['slider','reef-match','floor-pickup','feeder'])}
    ${section('pickup','01 / Game piece detection','Finding the next piece',`
      <p>Picking up from a feeder station gave us a predictable target. On the floor, the tube could be at an angle. The camera had to tell us where to approach it so the intake could pull it in.</p>
      <p>I worked on camera calibration, filtering pickup observations and adding states for ground pickup. The practice footage shows two ways to run a three-piece routine.</p>
      ${link('/projects/autonomy/#pathing','Compare the two routines')}`,clip('detection'))}
    ${section('placement','02 / Placement testing','A tight group in the wrong spot',`
      <p>We recorded the robot’s final position and heading across 33 placement attempts. It missed twice. Most positions fell inside a 5 × 5 cm square, but the cluster sat above and to the right of our target.</p>
      <p>That pattern told us the robot was consistently overshooting. I worked on the placement and the sequence of movements between the drive and the manipulator.</p>
      ${link(github+'2025-Robot/commit/c825855ab18224adc60dee64abf4809c6d3422b9','My placement and sequencing changes')}`,
      clip('placement'))}
    <section class="fr-block fr-copy" id="control">
      <div class="mono eyebrow">03 / State machines</div>
      <h2>How Slider coordinated a scoring cycle</h2>
      <p class="fr-control-intro">A driver could request a pickup with a button, or an autonomous routine could request it in code. Both went through the same controller, which we called the superstructure. Its state machine coordinated the intake, pivot and elevator while the path follower handled the drive.</p>
      ${controlDiagram()}
    </section>
    ${section('climb','04 / Endgame','Knowing when to pull up',`
      <p>At the end of the match the robot had to lift itself off the floor. An inductive sensor told us when the hook caught the metal cage. A single noisy reading could start the climb too soon.</p>
      <p>We waited for consecutive readings before retracting the climber and driving back. Watch the gap open under the wheels at the end of this test.</p>`,clip('climb'))}
    <section class="fr-block" id="slider"><h2>Slider in the pit and on the field</h2>
      <div class="fr-films">${clip('bumpers')}${clip('champs-25')}</div>
    </section>
    <section class="fr-block"><h2>At the competition</h2><p class="fr-intro">We reached the Arkansas finals, won the Colorado Regional and earned the Newton Division Autonomous Award at the FIRST Championship in Houston.</p>
      <div class="fr-mosaic">${photo('arkansas-25','Team 4499 after the Arkansas Regional finals.')}${photo('reefscape','Our 2025 robot in the pit, with the elevator and camera mast visible.')}${photo('blue-setup','Setting up on the blue alliance side.')}${photo('red-setup','Loading coral before a match on the red alliance.')}</div>
      <div class="fr-note">${photo('kcmt-25','Our team at the 2025 Kendrick Castillo Memorial Tournament.')}<p>In October, we captained the winning alliance at the Kendrick Castillo Memorial Tournament. We went 15–0, winning the first match of the finals by just two points.</p></div>
    </section>
    ${record(2025,[['/robotics/crescendo/','Previous season · Crescendo'],['/robotics/rebuilt/','Next season · Rebuilt']])}`);
}

function crescendo(icon){
  const {wrap,hero,back,section,link,clip,photo,gallery,record}=components(icon);
  return wrap(`${back}${hero('2024 / Scouting lead','Crescendo',
    'This year we played with orange rings called notes. I worked on both ends of a scoring cycle, steering the robot toward the next note and aiming the shooter at a goal called the speaker.',
    [['#tracking','Follow a note'],[github+'FRC-2024','Robot code']],['auto-aim','champs-24'])}
    ${section('tracking','01 / Autonomous pickup','Steering toward a note',`
      <p>A planned path could get us close to a note. If another robot had nudged it a few inches, the intake could still drive right past it.</p>
      <p>I used the rear camera to measure how far the note was from the center of the image. As the robot backed toward the note, a PID controller adjusted the turn rate to bring that angle toward zero.</p>
      <div class="fr-actions">${link(github+'FRC-2024/commit/2e61d701e67f7fc12e246c77bbd33c8b6979004a','My note tracking changes')}${link(source24+'MoveToPiece.java','Steering controller')}</div>`,clip('note-run'))}
    ${section('trap','02 / Endgame','Scoring while suspended',`
      <p>The trap was a small opening high on the stage. To score there, we had to lift the robot off the floor and move a note up the frame without dropping it.</p>
      <p>Our code passed the note into a carriage, raised the elevator and rotated the carriage into position. Watch the wheels lift off the carpet before the orange ring rises into view.</p>
      ${link(source24+'presets/TrapPreset.java','Trap command sequence')}`,clip('trap'))}
    ${gallery('Behind the glass','I spent part of the offseason at the driver station. Our alliance won the Indiana Robotics Invitational in July. In October we captained an alliance at the Kendrick Castillo Memorial Tournament and reached the finals.',[
      ['trap-field','Our 2024 robot suspended from the stage at the trap.'],
      ['iri-drive','Behind the glass at the Indiana Robotics Invitational.'],
      ['drive-team','Driving at the Kendrick Castillo Memorial Tournament.']
    ])}
    ${gallery('From Oklahoma to Indianapolis','The team earned the FIRST Impact Award at Green Country, took home the Autonomous Award in Colorado and won the Indiana Robotics Invitational with our alliance partners.',[
      ['green-country','The FIRST Impact Award at the Green Country Regional in Oklahoma.'],
      ['colorado-24','Colorado Regional finalists and Autonomous Award recipients.'],
      ['iri-24','Our winning alliance at the 2024 Indiana Robotics Invitational.']
    ])}
    ${record(2024,[['/robotics/charged-up/','Previous season · Charged Up'],['/robotics/reefscape/','Next season · Reefscape']])}`);
}

function chargedUp(icon){
  const {wrap,hero,back,section,link,photo,clip,record}=components(icon);
  return wrap(`${back}${hero('2023 / Scouting lead','Charged Up',
    'I joined the Highlanders as a scout. Our robot, Iceman, picked up cones and cubes and placed them on a scoring grid. From the stands, I tracked how other teams solved the same problem.',
    [['#scouting','Inside scouting'],[github+'2023-Iceman/tree/dev','Iceman code']],[
      {id:'iceman-cover',name:'Iceman practice field photo',caption:'Three Highlanders robots on the Charged Up practice field.'},
      'iceman-reveal','iceman'])}
    ${section('scouting','01 / Match strategy','What could we do together?',`
      <p>Three robots shared our side of the field and one score. To plan the opening seconds, we needed to know where each robot started, which pieces it went after and where its path might cross ours.</p>
      <p>In the practice clip, watch Iceman leave the grid to collect the purple cubes. Another robot going for the same cube could change the entire routine.</p>
      ${link('/robotics/#scouting','How we analyzed scouting data')}`,photo('utah-23','Iceman and the Highlanders with the Utah Regional winner banner.'))}
    <section class="fr-block" id="iceman"><h2>From the shop to the championship</h2>
      <div class="fr-films">${clip('iceman-build')}${clip('champs-23')}</div>
    </section>
    <section class="fr-block"><h2>Four wins with Iceman</h2>
      <p class="fr-intro">After wins in Utah, Colorado and Alabama, we returned for the offseason. We captained the winning alliance at the Kendrick Castillo Memorial Tournament and finished 15–0.</p>
      <div class="fr-wide">${photo('colorado-23','Our Colorado Regional win and Autonomous Award.')}
      ${photo('rocket-city-23','The winning alliance at the Rocket City Regional in Huntsville, Alabama.')}
      ${photo('kcmt-23','Our 2023 Kendrick Castillo Memorial Tournament win.')}</div>
    </section>
    ${record(2023,[['/robotics/crescendo/','Next season · Crescendo']])}`);
}

export function autonomy(icon){
  const {wrap,hero,back,section,link,clip,photo}=components(icon);
  return wrap(`${back}${hero('FRC 4499 / Vision & motion planning','Robotics',
    'Before the drivers take over, the robot has to find its way around the field. I led programming for the Highlanders and worked on localization, pickup and placement.',
    [['/#sim','Try the field simulator'],['/robotics/reefscape/','2025 season']],['floor-pickup','two-cycle'])}
    ${section('localization','01 / Vision & odometry','When the wheels slip',`
      <p>Our encoders measured how far the wheels turned. If the robot slid, the wheels could report a perfectly plausible distance while the robot drifted off course.</p>
      <p>I used OpenCV and AprilTags at known locations to estimate our position from camera images. A Kalman filter combined those fixes with wheel odometry. Nearby tags in a clear frame carried more weight than a distant tag at the edge of view.</p>
      <p>In 2026, one of those cameras moved every time the turret turned.</p>
      <div class="fr-actions">${link(github+'2024-Offseason/commit/989bdfaae3a7b9ade184167176b8252850949208','My multi-camera work')}${link('/robotics/rebuilt/#camera','The turret camera')}</div>`,
      photo('debugging','Reviewing position estimates in the Reefscape pit.'))}
    ${section('pathing','02 / Polar Pathing','From waypoints to a scoring run',`
      <p>In our earlier path editor I used Catmull-Rom splines to smooth corners. The later Polar Pathing tool used quintic Hermite splines, which let us set position, velocity and acceleration at the ends of each segment.</p>
      <p>A path also carried commands. For this feeder routine, a pickup controller could take over the drivetrain at the station, then return control to the path follower once the robot had the tube. The floor routine above needed camera observations to line up instead.</p>
      <div class="fr-actions">${link(github+'2024-Pathing-Tool/blob/main/pathing_tool/lib/Utils/quintic_hermite_spline.dart','Spline code')}${link(source25+'commands/PolarPathFollower.java','Path follower')}</div>`,clip('feeder'))}
    ${section('tracking','03 / Feedback','What if the robot falls behind?',`
      <p>A controller that chases the point scheduled for the current time can cut across a corner when the robot slows down. We switched to choosing a point ahead of our progress along the path. That gave us a way to trade speed against how tightly we followed a turn.</p>
      <p>Replaying recorded odometry against the planned path helped us see where the two diverged. The field simulator on my homepage illustrates how position estimates change during a run.</p>
      ${link('/#sim','Open the field simulator')}`,clip('reef-match'))}`);
}

export const roboticsPages=[
  {path:'/robotics/charged-up/',title:'2023 Charged Up',description:'My first season scouting for the Highlanders, a three-piece autonomous run with Iceman and four event wins.',render:chargedUp},
  {path:'/robotics/crescendo/',title:'2024 Crescendo',description:'Camera-guided pickup, automatic aiming and climbing with FRC 4499, including an offseason win in Indianapolis.',render:crescendo},
  {path:'/robotics/',title:'Robotics',description:'Four seasons with FRC Team 4499, from scouting to programming competition robots. Watch match footage and explore the software.',render:overview},
  {path:'/robotics/rebuilt/',title:'2026 Rebuilt',description:'Shooting while driving, timestamped turret vision and state machines on the Highlanders’ 2026 robot.',render:rebuilt},
  {path:'/robotics/reefscape/',title:'2025 Reefscape',description:'How Team 4499 tested autonomous pickup, placement and climbing during the 2025 FIRST Robotics Competition.',render:reefscape}
];
