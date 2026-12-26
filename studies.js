import {orbits,evidence,calendar,chain,halo,arrayPlot,findings,road} from './assets/labs.js';

const options=(id,label,names)=>`<div class="choices interactive" role="group" aria-label="${label}" id="${id}">
  ${names.map((name,i)=>`<button aria-pressed="${i===0}">${name}</button>`).join('')}</div>`;
const slider=(id,label,min,max,value)=>`<label class="range interactive">${label}<input type="range" id="${id}" min="${min}" max="${max}" value="${value}"></label>`;
const plot=(id,html)=>`<div id="${id}" aria-live="polite" aria-atomic="true">${html}</div>`;
const tag=text=>`<div class="mono kicker">${text}</div>`;
const fold=(name,text)=>`<details><summary>${name}</summary><p>${text}</p></details>`;
const table=(title,labels,rows)=>`<table><caption>${title}</caption><thead><tr>${labels.map(l=>`<th scope="col">${l}</th>`).join('')}</tr></thead>
  <tbody>${rows.map(([k,...cols])=>`<tr><th scope="row">${k}</th>${cols.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const bars=(title,rows,max)=>`<div class="bars">${tag(title)}${rows.map(([label,n,value])=>`<div><span>${label}</span><i aria-hidden="true" style="--length:${100*n/max}%"></i><b>${value}</b></div>`).join('')}</div>`;
const flow=(label,stages)=>`<ol class="flow" aria-label="${label}">${stages.map(([name,note])=>`<li><strong>${name}</strong>${note}</li>`).join('')}</ol>`;

function cortex(){
  return {
    when:'Sep 2026 – Present',
    context:'Georgia Tech Startup Exchange · Genesis',
    lead:'A shared lab workspace where researchers search papers, code and past chats, then trace AI answers back to the source.',
    result:'I built Cortex from the file importers to the interactive map and deployed it on AWS. Ten labs are in the pilot program as of December 2026.',
    demo:'https://cortexspaces.com/start/',
    extra:['https://app.cortexspaces.com/','Sign in'],
    hero:`<figure class="photo">
      <a class="enlarge" href="/assets/studies/cortex-lab.png" id="lab-preview">
        <img src="/assets/studies/cortex-lab.png" width="1902" height="1021" alt="Cortex’s sample enzyme chemistry lab with 98 files and 44 chats grouped around topics beside a new conversation.">
        <span>Expand workspace ⤢</span>
      </a>
      <figcaption>In this sample lab, a researcher has added a chemistry topic and a reaction table to the chat.</figcaption>
      <dialog aria-label="Cortex workspace" id="workspace">
        <form method="dialog"><button type="button" id="zoom" aria-pressed="false">Zoom in</button><button autofocus>Close ×</button></form>
        <div tabindex="0" role="region" aria-label="Scrollable workspace screenshot"><img src="/assets/studies/cortex-lab.png" alt="Sample lab. The selected topic groups related papers and chats. The tray below the chat holds selected sources."></div>
      </dialog>
    </figure>`,
    body:`<section class="duo">
      <div>${tag('01 / Inside a lab')}<h2>Picking up someone else’s experiment</h2>
      <p>Imagine joining a lab and trying to reproduce a simulation. The paper names the solver. A script sets its tolerance. Only a conversation between two former lab members explains why they changed it.</p>
      <p>In Cortex, the team uploads papers, notebooks and code or syncs a shared folder. The map groups related files and conversations by topic. Drag the solver discussion and script into a new chat to see exactly which sources you’ve pinned.</p>
      <p>Ask about the tolerance and follow the citation back to the line that sets it. To try a different value, branch the discussion. Your teammate can bring the results back into the original thread.</p>
      ${fold('What can the rest of the lab see?','A researcher can search private work in a personal conversation. In a shared conversation, Cortex restricts retrieval to shared sources, even when the person asking has access to more.')}
      </div>
      <div class="instrument space">
      ${tag('Illustrative lab · Follow the evidence')}
      <div id="map">${orbits()}</div>
      ${options('trail','Evidence trail',['Topic','Discussion','Source'])}
      ${plot('trail-note','Fluid dynamics · A topic keeps its place on the map as the lab adds new work.')}
    </div>
    </section>
    <section>${tag('02 / Architecture')}<h2>How Cortex finds the evidence</h2>
    <p>A researcher can search for files directly or ask the AI to explain a result. Both start with the same search. To write an answer, Cortex takes one extra step. It selects the specific passages the model will see.</p>
    ${flow('Search pipeline',[
      ['Parse files','Keep page numbers, functions and row ranges.'],
      ['Rank passages','Match exact terms, metadata and meaning.'],
      ['Fuse ranks','Combine up to 50 hits per channel.'],
      ['Rerank','Score up to 30 pairs with a local cross-encoder.'],
      ['Build an answer','Pack passages and link each citation to its source.']
    ])}
    <div class="columns"><div><p>A search for the solver might include an exact variable name or just “when does the run stop?” I combined BM25 keyword search with metadata matches and MiniLM embeddings so both kinds of query work.</p>
    ${fold('Why combine ranks instead of scores?','A keyword score and a cosine similarity have different scales. Reciprocal rank fusion adds 1 / (60 + rank) across matching lists. Fourth in two lists scores 0.03125, ahead of first in just one at 0.01639. The cross-encoder only sees candidates that survive this cut.')}
    </div><div><p>The worker indexes files in the background. A researcher can search by keyword while embeddings are still being built. Before saving a result, the worker checks that the file version is still current.</p>
    ${fold('What fits in the model’s context?','For answers, Cortex combines winners from up to ten files with the top ten passages overall. After pinned material, it considers up to twelve retrieved passages. The context manifest records what was used and what was trimmed.')}
    </div></div></section>
    <section class="duo">
      <div>${tag('03 / Debugging the answer')}<h2>The right file, the wrong lines</h2>
      <p>In a benchmark, Cortex found the solver’s C file. The passage with the tolerance ranked seventh. Yet when I asked what the tolerance was, the model couldn’t answer.</p>
      <p>I’d kept only the highest-ranked passage from each file so a long paper couldn’t dominate search results. For answers, that rule meant setup code displaced the definition on line 76.</p>
      <p>I let the answer builder keep strong secondary passages too. A second bug counted bytes against a token budget and trimmed useful text. I fixed the estimate and recorded what made it into each request.</p>
      ${fold('How citations survive a new chat','Cortex stores cited sentences for reuse and follows references back to the original passages. If a source disappears or access changes, a later search excludes dependent memories. Opening the citation still matters. A valid reference alone can’t establish that the passage supports the claim.')}
      </div>
      <div class="panel">${tag('Interactive reconstruction · Fictional code')}
      <h3>What tolerance did the solver use?</h3>
      ${options('selection','Passage selection',['One per file','Include supporting lines'])}
      ${slider('budget','Passage limit',1,7,7)}
      <div id="evidence">${evidence()}</div>
      <small>Including supporting lines recovers the definition at a limit of seven passages. Cutting the limit to six excludes it again. The ranks here are illustrative.</small></div>
    </section>
    <section class="duo"><div>${tag('04 / Search benchmark')}<h2>How much reranking was worth it?</h2>
    <p>Reranking made every question more expensive. In a tuning run, scoring 30 candidates instead of 50 saved 168 ms. Both found an expected file in the top ten for all 34 eligible questions. At 20 candidates, one missed.</p>
    ${bars('Candidate sweep · Search time', [['50 candidates',737,'737 ms'],['30 candidates',569,'569 ms']],737)}
    </div><div>
    ${table('November 2026 · 293 files, 40 questions per run',['Answer configuration','Top-10 file hits','Median search'],[['GPT','33/34','316.3 ms'],['Sonnet','34/34','320.5 ms'],['Opus','33/34','354.3 ms']])}
    <small>Each run timed 40 in-process search requests, excluding generation and network time. Only 34 had expected files. The fictional lab suite informed tuning. The names identify answer configurations, with retrieval timed separately.</small>
    </div></section>
    <p class="takeaway"><strong>What I measure now</strong> Finding the right file is one checkpoint. The solver bug taught me to check whether the model actually received the right lines and whether its citation supports the answer.</p>`
  };
}

function hexam(p,video){
  return {
    when:'Nov 2026',
    context:'Georgia Tech · Campus Solutions Challenge',
    lead:'Hexam helps university schedulers rearrange finals and compare how each timetable changes students’ exam weeks.',
    result:'My teammates and I knew what it felt like to finish a night final and sit another the next morning. In a 1,000-student simulation, we cut the number facing three finals in under 24 hours from 187 to 56.',
    hero:`<div class="instrument planner" id="calendar-example">${tag('Synthetic schedules · Atlanta · Dec 2026')}
      ${options('student','Synthetic student',['Student A','Student B'])}
      ${plot('calendar',calendar())}
      ${options('schedule','Schedule',['Original matrix','Optimized'])}
      <small>Switch between timetables for each student. Each block is a 170-minute final. Lower scores mean fewer scheduling penalties.</small></div>`,
    body:`<section class="duo reverse" id="demo"><div>${tag('01 / The dashboard')}<h2>What can a scheduler change?</h2>
      <p>A final ending at 8:50 p.m. leaves just 11 hours and 10 minutes before an 8 a.m. exam. Could we give students longer breaks using the same 21 exam periods?</p>
      <p>Pin exams that have to stay put, forbid overlaps and decide how heavily to penalize short breaks or clusters of finals. Hexam searches for a schedule that satisfies those rules.</p>
      <p>I built the dashboard so a planner can compare runs, open an individual calendar like the ones above and export a report. If the constraints leave no solution, the planner can revisit them.</p>
      <a href="${p.submission}">Team submission ↗</a> &nbsp; <a href="https://www.youtube.com/watch?v=${p.video}">Watch on YouTube ↗</a></div>
      ${video(p)}
    </section>
    <section>${tag('02 / Building the dataset')}<h2>From a PDF to 1,000 exam weeks</h2>
      <div class="columns"><p>Georgia Tech’s Fall 2026 matrix assigns finals by class meeting time. A date printed once can span several rows. Reading the PDF as plain text loses that relationship, so our parser used the position of each entry on the page.</p>
      <p>We matched public course sections to the matrix, then generated 1,000 synthetic student schedules across 64 courses, excluding clashes in class times. Of 52 exam groups, five common groups stayed fixed and 47 could move.</p></div>
      ${fold('How we scored each calendar','Each overlapping pair costs 1,000 points, a break of 30 minutes or less costs 30 and a qualifying late-to-early pair costs 10. We charge each student once for three starts in under 24 hours (100 points) and once for four in under 48 (15 points). Strict solving forbids overlaps. These weights describe scheduling priorities. They don’t measure student stress.')}
    </section>
    <section class="duo reverse"><div>${tag('03 / Graph coloring')}<h2>One move pulls four exams along</h2>
      <p>Think of each period as a color. Each exam group is a dot, and a line connects groups that share students. Neighbors need different colors. With 52 groups and 792 edges, a single move often creates a conflict.</p>
      <p>Try moving A alone, then swap the chain. A Kempe chain follows every connection across two chosen periods. Swapping the whole component preserves the two-color rule. We still check fixed groups and score the resulting calendars.</p>
      <p>Pairs alone can’t tell us who has three exams in a day. We also indexed 974 distinct exam sets and updated only the affected rolling windows as exams moved.</p>
      </div><div class="panel">${tag('Try a Kempe swap · Precomputed scores')}
      ${plot('chain',chain())}${options('swap','Move exams',['Reset','Move A only','Swap chain'])}
      <small>A candidate evaluated from the saved schedule. The score covers all 1,000 students.</small></div>
    </section>
    <section>${tag('04 / Hybrid optimizer')}<h2>Where the score actually changed</h2>
    ${flow('Weighted penalty by stage',[
      ['68,800','Fall 2026 matrix'],
      ['37,225','CP-SAT repairs overlaps'],
      ['15,705','NumPy local search'],
      ['15,705','Final CP-SAT search'],
      ['Verified','Rescore each calendar']
    ])}
    <div class="columns"><div><p>In our saved November run, the weighted penalty dropped 77.17%. First, the CP-SAT solver in Google OR-Tools found a timetable without overlaps. We then tried small changes, including swaps like the one above.</p>
    <p>Local search used simulated annealing to escape dead ends. It produced the winning score in 27.3 seconds. The final solver spent another 92.1 seconds searching and returned a lower bound of 1,465. The schedule was feasible. Optimality remains open.</p>
    </div><div>${table('Separate comparison · Medians across three seeds',['Strategy','Penalty','Solver time'],[['Hybrid','16,910','10.042 s'],['Single pass','29,190','10.042 s'],['Two-phase','23,885','4.816 s']])}
    <small>Same cohort, one worker and a 10-second budget per trial. Hybrid scored best on every seed. Two-phase finished first each time.</small>
    </div></div>
    <a href="https://github.com/RishabhK12/Hexam/blob/d32c2dd/data/fall2026/precomputed_run.json">Inspect the saved November run ↗</a></section>
    <section>
      <div class="duo"><div>${tag('05 / Student impact')}<h2>Who got a harder week?</h2>
    <p>In the saved run, the number of students with three finals in under 24 hours fell from <strong>187 to 56</strong>. All 30 overlapping pairs disappeared. Still, 166 students got a higher penalty. For Student B, two fixed evening finals stay in place while two other exams move to the same Friday.</p>
      <p>Compare Student A and Student B in the <a href="#calendar-example">calendar above</a>. Their scores move in opposite directions. The next policy I’d test would limit how much worse any individual schedule can get.</p></div>
      <div class="people">${tag('One dot per synthetic student')}
      <svg viewBox="0 0 500 200" aria-hidden="true">${[433,401,166].map((n,j)=>`<path fill="${['var(--accent)','var(--muted)','var(--loss)'][j]}" d="${Array.from({length:n},(_,i)=>{
        const k=i+[0,433,834][j];return `M${k%50*10+2} ${Math.floor(k/50)*10+5}a3 3 0 1 0 6 0a3 3 0 1 0-6 0`;
      }).join('')}"/>`).join('')}</svg>
      <div class="legend"><b>433 improved</b><b>401 tied</b><b>166 worsened</b></div></div></div>
    ${fold('Does the result transfer to a new roster?','Reusing the saved mapping across ten new synthetic cohorts produced 11–24 overlapping pairs per cohort. Feasibility depends on who enrolls together. Rooms, staffing and accommodations would also need to be modeled for campus use.')}
    </section>`
  };
}

function synesthesia(p,video){
  const scenes=[
    ['name','Someone calls your name'],
    ['knock','A knock at the door'],
    ['scooter','A scooter approaches from behind']
  ];
  return {
    when:'Sep 25–27, 2026',
    context:'HackGT 13 · 1st place in The Shipyard',
    lead:'A wearable cap and an augmented reality display show Deaf and hard-of-hearing people what made a sound and where to look.',
    result:'I built the microphone array and its firmware to estimate direction. On the phone, I integrated a model that recognizes the sound. Our four-person team won the hardware track at Georgia Tech.',
    hero:`<figure class="photo"><a href="/assets/studies/cap-side.jpg"><img width="1400" height="788" src="/assets/studies/cap-side.jpg" alt="Side view of the prototype cap, with a microphone on the side and the wired electronics on its brim."></a>
      <figcaption>The HackGT prototype · Microphones spaced around the cap estimate where a sound came from.</figcaption>
    </figure>`,
    body:`<section>
      ${tag('01 / The experience')}<h2>What just happened behind me?</h2>
      <div class="columns"><p>A scooter can come up behind you before it enters your field of view. Someone calling your name can be just a few feet away and still be easy to miss.</p>
      <p>We took a cue from games that mark sounds at the edge of the screen. A label identifies the event. A glow points toward the source, leaving the center clear so you can keep looking ahead.</p></div>
      <div class="scenes">${scenes.map(([id,label])=>`<figure>
        <video controls muted playsinline preload="metadata" width="1286" height="600" aria-labelledby="scene-${id}" src="/assets/studies/ar-${id}.mp4"></video>
        <figcaption id="scene-${id}">${label}</figcaption>
      </figure>`).join('')}</div>
    </section>
    <section id="demo"><div class="duo reverse"><div>${tag('02 / The hardware')}<h2>Why put microphones on a cap?</h2>
      <p>I first tried estimating direction from the delay between two phone microphones. Claps on the left and right were easy to tell apart. Straight ahead and directly behind produced nearly the same delay.</p>
      <p>I mounted three analog microphones around a cap, 120° apart. A Raspberry Pi Pico compares how strongly each one responds. An ESP32 sends the estimate to the phone over Bluetooth.</p>
      <a href="https://www.youtube.com/watch?v=${p.video}">Watch the full demo ↗</a>
      </div><figure>${video(p,'/assets/studies/cap-front.jpg')}
        <figcaption>Front view of the cap with the processing boards on the brim. Play the demo to see it in use.</figcaption></figure></div>
      <details class="calibration"><summary>See the original phone measurements</summary>
        <div class="columns"><div><p>The front and rear medians were only 1.4 samples apart. A near-zero delay gave me little reason to choose one over the other.</p>
        <a href="https://github.com/RishabhK12/Synesthesia/tree/audio_classification">Explore the Android experiment ↗</a></div>
        <div class="delay">${tag('Median stereo lag · Samples')}
    ${[['Left',-25.9],['Rear',-.2],['Front',1.2],['Right',21.3]].map(([name,n])=>`<div>${name}<i style="--pos:${50+n*1.7}%"></i><b>${n>0?'+':''}${n}</b></div>`).join('')}
    <small>Four accepted claps per sector. These calibration readings describe the earlier phone experiment only.</small></div></div>
      </details>
    </section>
    <section class="duo"><div>${tag('03 / Sensor calibration')}<h2>Which microphone should I trust?</h2>
      <p>Two microphones had adjustable gain. The third adjusted itself. Picking the loudest one could tell me more about its electronics than where the sound came from.</p>
      <p>The Pico samples five seconds of quiet at startup. I also added a calibration step that compares each channel against the same steady sound. Each corrected level weights a vector along its microphone’s axis.</p>
      <p>Try changing the three microphone levels. The dot shows their sum divided by total weight. Inside the dashed ring, the votes cancel too much to use a bearing. Clipping at 5% also suppresses the angle.</p>
      ${fold('Why a rear pulse gets a smaller vote','The rear sensor only reports a threshold crossing. With analog evidence, its weight is 35% of the strongest channel at 180°. Alone, it triggers a possible rear alert. Separation R measures vector agreement, which can still be misleading in a reflective room.')}
    </div><div class="panel">${tag('Simulated microphone levels')}
      ${plot('vector',arrayPlot())}
      ${[0,120,240].map((axis,i)=>slider('mic'+i,axis+'°',0,100,i===1?100:0)).join('')}
      <div class="interactive switches"><label><input id="rear" type="checkbox"> Rear pulse</label><label><input id="clip" type="checkbox"> Clipped</label></div>
      <div class="interactive choices"><button id="equal">Equal levels</button><button id="restore">Reset</button></div>
      <small>R below 0.35 means direction is unresolved. Try equal levels, then add a rear pulse.</small></div>
    </section>
    <section>${tag('04 / Sensor fusion')}<h2>How a knock gets a direction</h2>
      <div class="fusion">
      ${flow('Classification path',[['Phone mic','0.97 s audio window'],['YAMNet','Local classification'],['Event filter','Sound label']])}
      ${flow('Direction path',[['Array','Three analog levels'],['Pico','Bearing over UART'],['ESP32','6-byte BLE event']])}
      <div><strong>Match by arrival</strong>Label + optional direction</div></div>
      <div class="columns"><div><p>The phone runs YAMNet in the browser using its own microphone. The cap sends just six bytes over Bluetooth, enough for the direction, signal quality and event metadata. No audio crosses that link.</p>
      ${fold('Turning 521 model labels into 52 cues','I mapped 259 of YAMNet’s labels into 52 environmental cues. A knock score of 0.50 triggers immediately at normal sensitivity. A weaker 0.20 needs a second qualifying window within 1.1 seconds. These thresholds govern when a cue appears.')}
      </div><div><p>When a single knock and bearing arrive within 1,800 ms, the display can add a direction to the label. If a bark and a siren compete for one reading, both labels can remain unlocated.</p>
      ${fold('Test the timing boundary','In a software test, a bearing followed by a knock at 1,800 ms paired successfully. At 1,801 ms the knock stayed unlocated and the next flush displayed the unused bearing separately. Those timestamps were injected. Device latency and angular error still need field measurements.')}
      </div></div></section>
    <section class="duo reverse"><div>${tag('05 / Interaction design')}<h2>When the direction is uncertain</h2>
      <p>I helped design the interface in Figma and used the phone camera to try it in a moving scene. As you turn toward a knock, its marker moves around the display. If the microphones disagree, the label stays and the whole rim lights up.</p>
      <p>Try the knock, turn 90°, then compare it with two sounds competing for one direction. The phone can also listen for your name through a separate local speech recognizer on supported devices.</p>
      <p><strong>What I’d test next</strong> In a noisy room, how often does the cue send someone looking the wrong way? I’d measure that alongside missed sounds and the time it takes the cue to appear.</p>
    </div><div class="instrument sound">${tag('Cue simulation · No sensors required')}
      <div class="stage">
      ${plot('phone',halo())}
      <div>${options('scene','Signal scenario',['Knock on right','No bearing','Bark + siren','Rear sensor only'])}
      <button class="turn interactive" id="turn">Turn 90° clockwise ↻</button></div></div>
      ${plot('cue','One knock matches a bearing to the right. Turn the phone to see the cue follow the source.')}
    </div></section>
    <section class="duo" id="hackgt"><div>${tag('06 / HackGT 13')}<h2>First place in The Shipyard</h2>
      <p>Our team of four won the hardware track at Georgia Tech. The question that got me started was whether I could tell a sound in front of me from one behind me. By the end of the weekend, we had a cap that could point someone toward a sound and a phone that could tell them what it was.</p>
      <a href="${p.url}">See our HackGT submission ↗</a>
    </div><figure class="photo"><a href="/assets/studies/hackgt-winners.webp"><img loading="lazy" width="1600" height="900" src="/assets/studies/hackgt-winners.webp" alt="The four of us on stage beneath the first-place announcement for Synesthesia at HackGT 13."></a></figure></section>`
  };
}

export const tim={
  id:'tim', title:'TIM Validator',role:'Software Engineering Intern',year:'Summer 2026',
  summary:'A Java library and Spring Boot API for checking connected vehicle messages, advisory phrases and road geometry.',
  tools:'Java, Spring Boot, JTS, Proj4J, Maven, JUnit',
  url:'https://central.sonatype.com/artifact/com.neaeraconsulting/timvalidator',link:'Maven Central',
  repo:'https://github.com/neaeraconsulting/tim-validator'
};
function validator(){
  return {
    when:'Summer 2026',
    context:'Neaera Consulting · Connected vehicles',
    lead:'A Java library and REST API that help transportation engineers check road advisories before sending them to connected vehicles.',
    result:'I built this validator for a USDOT project with Noblis. It flags errors in a Traveler Information Message (TIM), down to the field or road segment that needs attention. Try narrowing the highlighted corridor by a centimeter.',
    hero:`<div class="instrument highway" id="corridor">${tag('Corridor width · Try a 1 cm change')}
      ${plot('road',road())}
      ${slider('width','Width (cm)',100,850,400)}
      <div class="choices interactive" id="widths">${[300,399,400,401,500,801].map(n=>`<button value="${n}" aria-pressed="${n===400}">${(n/100).toFixed(2)} m</button>`).join('')}</div></div>`,
    body:`<section>${tag('01 / Validation pipeline')}<h2>Two encodings, one set of rules</h2>
    <div class="columns"><p>Imagine an agency preparing a work-zone notice. Its TIM describes what is happening, when the notice applies and which stretch of road it covers. Agencies can encode that information differently.</p>
    <p>An author can submit JSON from an editor. An integration engineer can send an encoded packet as hexadecimal data. I used an existing codec for the binary path. Both formats reach the same Java service, which developers can embed directly or call over HTTP.</p></div>
    <div class="inputs"><span>JER JSON → Jackson</span><span>UPER hex → Native codec → XML</span><strong>Typed TIM frame</strong></div>
    ${flow('Four rule stages',[['J2735 schema','Message type and structure'],['ITWG profile','Required fields and region rules'],['ITIS phrases','Numeric codes in order'],['Geometry','Anchor, path and boundaries']])}
    <a href="https://v2x-msg-editor.neaeraconsulting.com/tim">Open the related TIM editor ↗</a> &nbsp; <a href="https://github.com/neaeraconsulting/tim-validator/blob/develop/docs/validation-pipeline.md">Read the public pipeline guide ↗</a>
    </section>
    <section class="duo reverse" id="report"><div>${tag('02 / Reading a report')}<h2>Which part should I fix?</h2>
      <p>A successful HTTP request can return a rejected message. The report gives the engineer a severity, a field path and a reason for each finding, so they can correct the source and run the checks again.</p>
      <p>Take the work-zone notice. Remove the timestamp and it still fits the base standard, but it fails the stricter ITWG profile. Switch to plain text and the phrase checker warns that it has no numeric codes to inspect.</p>
      ${fold('Why the order of the codes matters','Two valid ITIS codes can form an unsupported phrase together. I checked the ordered sequence in each frame and reported failures across frames in one response. A warning can mean a check was skipped, so an engineer needs to see the findings even when a message passes.')}
    </div>
    <div class="panel report">${tag('Illustrative report · Work zone')}
      <div class="interactive switches">
        <label><input type="checkbox" id="timestamp" checked> Include timestamp</label>
        <label><input type="checkbox" id="text-only"> Text only</label>
      </div>
      ${plot('findings',findings())}
      <div class="choices interactive"><button id="repair">Set width to 3.99 m</button><button id="reset-report">Reset notice</button></div>
      <small>Changes also update the <a href="#corridor">road diagram</a>. All other fields are assumed valid.</small>
    </div></section>
    <section class="duo"><div>${tag('03 / Computational geometry')}<h2>The bend passes. The corridor fails.</h2>
    <p>The two arms of the road in the diagram are four meters apart. At 3.99 m wide, the corridor leaves a centimeter of daylight. At 4.00 m, its inside edges touch. Both right turns still pass their individual eight-meter limit.</p>
    <p>I used JTS to inspect the raw boundaries on each side and the polygon they enclose. A merged buffer can erase the fold that an engineer needs to see.</p>
    ${fold('Where the eight-meter limit comes from','For adjacent segments of lengths a and b meeting at interior angle θ, the width limit is 2 × min(a, b) × tan(θ/2). Here the shorter leg measures four meters and tan(45°) is one. This checks a single corner. Distant segments can still collide.')}
    </div><div>
    ${table('Synthetic U · Java service results',['Width','Turns','Whole corridor'],[
      ['3.00 m','Pass','Clear'],['3.99 m','Pass','1 cm gap'],['4.00 m','Pass','Self-contact'],['4.01 m','Pass','Invalid polygon'],['5.00 m','Pass','Invalid polygon'],['8.01 m','Fail','Corridor error']
    ])}
    <small>The service evaluated all four stages at these six widths. The slider uses the fixed U’s geometry and runs locally.</small>
    ${fold('From coordinates to a centerline','I accumulated scaled offsets, restarted at absolute points and wrapped changes in longitude across the date line. Proj4J projects the geographic points into a local plane in centimeters. The validator checks the anchor, repeated nodes and crossings before building the corridor.')}
    </div></section>
    <section class="duo"><div>${tag('04 / August 2026 internship snapshot')}<h2>162 test executions passed</h2>
    <p>I added automated tests for the library and API so a change to a rule could be checked in both places. Local Maven verification passed 156 library cases and six API cases. Library line and branch coverage exceeded the 80% and 60% gates.</p>
    ${bars('JaCoCo · Library only',[['Lines',88.02,'88.02%'],['Branches',75.59,'75.59%']],100)}
    </div><div>
    ${table('Local service time · Milliseconds',['Input','p50','p95','p99'],[['Small UPER','0.388','0.860','1.598'],['Small JER','0.186','0.447','0.853'],['Larger UPER','0.640','1.304','2.090'],['Larger JER','0.442','1.032','2.162']])}
    <small>One thread, one JVM, two valid messages in both encodings. Each case used 250 warmups and 1,000 timed calls. These snapshot measurements exclude HTTP and network time. The public 1.0.0 release on Maven Central differs from this snapshot.</small>
    </div></section>
    <p class="takeaway"><strong>Beyond one message</strong> A single packet can tell us whether its fields make sense together. To catch an inconsistent update, I’d compare it with the preceding packet and check how its identifier, timestamp and counter changed.</p>`
  };
}
export const studies={cortex,hexam,synesthesia,tim:validator};

export function study(p,next,icon,video){
  const data=studies[p.id](p,video);
  const internship=p.id==='tim';
  const links=[[p.url,p.link],p.repo?[p.repo,'View source']:data.extra];
  if(data.demo)links.unshift([data.demo,'Try the demo']);
  if(internship)links.push(['#report','Try a report']);
  if(p.video)links.push(['#demo','Team demo']);
  return `<article class="case ${p.id}" data-study="${p.id}">
    <a class="textlink" href="${internship?'/experience/#validator':'/projects/'}">${icon('back')} ${internship?'Neaera internship':'All projects'}</a>
    <div class="opening"><div class="pitch">${tag(data.context)}<h1>${p.title}<span>.</span></h1>
    <p class="headline">${data.lead}</p><p>${data.result}</p>
    <div class="actions">${links.map(([url,label],i)=>`<a class="${i?'textlink':'primary'}" href="${url}">${label} ${icon(url.startsWith('#')?'down':'arrow')}</a>`).join('')}</div></div>
    ${data.hero}</div>
    <div class="byline"><div><span class="mono">Role</span><b>${p.role}</b></div><div><span class="mono">When</span><b>${data.when}</b></div><div><span class="mono">Built with</span><div class="tags">${p.tools.split(', ').map(t=>`<span>${t}</span>`).join('')}</div></div></div>
    ${data.body}
    <a class="next" href="${internship?'/experience/#validator':'/projects/'+next.id+'/'}"><span class="mono">${internship?'Back to experience':'Next project'}</span>${internship?'Neaera Consulting':next.title} ${icon('right')}</a>
  </article>`;
}
