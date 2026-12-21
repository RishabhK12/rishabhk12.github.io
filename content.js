export const press = {
  rxmind: 'https://www.congressionalappchallenge.us/25-CO02/',
  rockies: 'https://www.3blmedia.com/news/arrow-electronics-honors-student-innovators-colorado-rockies-opening-day'
};

export const categories = ['All', 'AI & ML', 'Robotics', 'Software', 'Systems', 'Hardware'];
export const projects = [
  {
    id: 'cortex', featured:true, tags:['AI & ML','Software'], title: 'Cortex', category: 'AI / Information retrieval', year: '2026',
    summary: 'A shared search workspace that connects research questions to passages in papers, code, and datasets.',
    role: 'Co-founder and CTO', tools: 'Python, React, TypeScript, hybrid search, cross-encoder reranking',
    sections: [
      ['Finding the right passage', 'A lab can describe the same experiment in a paper, a code repository, and a set of notes. A researcher might remember the idea but forget the file name. Another might only know a variable name. I wanted both searches to work in the same place.'],
      ['Two ways into the same collection', 'I combined keyword search with vector retrieval. Keyword matches preserve identifiers and unusual terminology, while embeddings help find related passages that use different words.|A cross-encoder then reads the question together with each candidate passage to reorder the shortlist. That extra pass costs time, so it runs on candidates instead of the entire collection.'],
      ['Making answers inspectable', 'Feedback from researchers shaped the file browser and how we set up chat context. I linked generated answers back to passages so someone reading a claim could open its source and check it in context.'],
      ['Measuring search quality', 'Across three evaluation runs on a 293-file corpus, the expected result appeared in the first ten results for over 97% of queries. Median search latency ranged from 316 to 354 ms.|That measures retrieval. A generated answer can still misread a relevant document, so I also checked citation support and questions the collection couldn’t answer.']
    ]
  },
  {
    id: 'autonomy', featured:true, tags:['Robotics','Systems','Hardware'], title: 'FRC Autonomy', category: 'Robotics / Computer vision', year: '2022–2026',
    summary: 'Localizing a competition robot with AprilTags and wheel odometry, then guiding it through autonomous routines.',
    role: 'Programming lead, Highlanders FRC Team 4499', tools: 'OpenCV, AprilTags, Kalman filtering, Catmull–Rom splines',
    url: 'https://www.thebluealliance.com/team/4499/2025', link: 'Team and match videos',
    sections: [
      ['Where is the robot?', 'Wheel encoders tell us how far the wheels turned. If they slip, the robot’s estimate can drift even when the encoder readings look perfectly reasonable. A field camera observation gives us a second way to locate the robot.'],
      ['Combining motion and vision', 'I built an OpenCV pipeline that used AprilTags at known field locations. The position of a tag in the image, the camera mounting geometry, and the field map let us estimate where the robot was.|I fused those observations with wheel odometry using a Kalman filter. Between camera updates, the robot could keep tracking its motion. When a tag came into view, a trusted observation could correct accumulated drift.'],
      ['From waypoints to a routine', 'I used Catmull–Rom splines to draw smooth paths through waypoints. A state machine coordinated the sequence of maneuvers, giving us distinct steps to test when a routine failed.|Our team earned the Autonomous Award in the Newton Division at the 2025 FIRST Championship.'],
      ['Try it on the field', 'The <a href="/#sim">homepage simulator</a> illustrates the same ideas with a simplified motion model. Set a goal and watch the planned path turn solid as the robot moves. Use the controls below the field to toggle landmark readings and the uncertainty ellipse.']
    ]
  },
  {
    id: 'hexam', featured:true, tags:['Software','Systems'], title: 'Hexam', category: 'Algorithms / Full stack', year: '2026',
    summary: 'An exam scheduler that finds conflicts and spreads demanding exam loads across the week.',
    url: 'https://hexam-production.up.railway.app/', link:'Launch Hexam',
    role: 'Full-stack developer', tools: 'CP-SAT, Kempe chains, React, TypeScript',
    sections: [
      ['Two kinds of bad schedules', 'Two exams at the same time make a schedule impossible for a student. Three exams within 24 hours can be technically possible and still be a miserable experience. Hexam treats those as separate problems.'],
      ['Finding and improving a schedule', 'I used CP-SAT to reason about exam times and constraints. You can think of each exam as a node in a graph. Two exams are connected if a student takes both. Connected exams need different time slots.|A Kempe-chain move considers two slots at once. Swapping a connected group of exams between those slots can improve spacing without creating a new overlap along the edges of that group.'],
      ['Comparing the result', 'On the schedule I evaluated, Hexam eliminated all 30 existing conflicts and reduced the number of students with three exams in 24 hours by 70.1%.|I built a dashboard to compare the baseline and proposed schedules, inspect individual student impact, and export reports. An aggregate improvement can hide a worse week for one student, so that last level of detail matters.']
    ]
  },
  {
    id: 'synesthesia', featured:true, tags:['AI & ML','Hardware'], title: 'Synesthesia', category: 'Embedded ML / Accessibility', year: '2026',
    summary: 'An augmented reality prototype that turns nearby sounds into directional visual cues.',
    role: 'Co-developer, HackGT 13', tools: 'YAMNet, Raspberry Pi Pico, ESP32, Bluetooth Low Energy',
    url: 'https://devpost.com/software/synesthesia-b1p9r3', link: 'Watch the demo',
    video: 'h_FfwgutDfs',
    sections: [
      ['What happened, and where?', 'A visual alert for a knock is useful. Knowing which side of the room to look toward makes it more useful. At HackGT, my team and I built a prototype for deaf and hard-of-hearing users that pairs a sound label with a rough direction.'],
      ['Dividing the work', 'A Raspberry Pi Pico compares levels from three microphones. An ESP32 relays direction events to the phone over Bluetooth Low Energy. On the phone, YAMNet classifies sounds using the phone’s own microphone.|The app pairs the classification with a nearby direction event and renders a cue over the camera view. Only the direction data crosses the Bluetooth link. Audio stays local.'],
      ['When the microphones disagree', 'Echoes, overlapping sounds, and gain differences can make a loudness comparison misleading. We used ambient calibration and an ambiguity score to avoid showing a precise direction when the signal was unclear.|Synesthesia won first place in The Shipyard at HackGT 13. It remains a prototype, with room to improve how it handles multiple sound sources.']
    ]
  },
  {
    id:'rxmind', title:'RxMind', category:'Mobile / Applied AI', year:'2025–2026', tags:['AI & ML','Software'],
    summary:'A Flutter app that turns hospital discharge paperwork into a daily recovery plan with medication reminders.',
    role:'Co-developer, Colorado District 2 Congressional App Challenge winner',
    tools:'Flutter, Dart, OCR, language models',
    url:press.rxmind, link:'Read the award announcement',
    repo:'https://github.com/RishabhK12/RxMind', video:'eCtC4oT-2rg',
    sections:[
      ['The first day home','A discharge packet can put a medication schedule, exercises, and follow-up instructions on different pages. Our team wanted someone returning home to be able to answer a simpler question. What do I need to do today?'],
      ['From a page to a reminder','I built a pipeline that uses optical character recognition to extract the text from a scan. A language model then organizes the instructions into medications, timing, and follow-up tasks. The Flutter app uses those fields to schedule reminders.|The distinction between reading a page and interpreting it matters here. A misread number can change the meaning of an instruction. The original paperwork and the care team remain the sources of medical guidance.'],
      ['Sharing a plan','I implemented encrypted local storage and caregiver sharing so a family member could help with the plan. We tested the app with 12 users over 14 days. That was a usability test, with no claims about clinical outcomes.'],
      ['Congressional App Challenge','I built RxMind with Anvay Sharma, Advit Singh, and Shikhar Dey. Our team won the 2025 Congressional App Challenge in Colorado’s Second District.']
    ]
  },
  {
    id:'rubik-pi', title:'Rubik Pi 3', category:'Edge AI / Computer vision', year:'2025', tags:['AI & ML','Robotics','Systems','Hardware'],
    summary:'Running two AprilTag camera streams and an object detector on one board at over 40 frames per second each.',
    role:'Lead systems tester, Qualcomm Rubik Pi 3 Beta Program',tools:'C++, Python, AprilTags, quantized inference',
    sections:[
      ['A shared frame budget','A robot has to locate itself and recognize objects while it moves. I led testing for one of six teams in the Rubik Pi 3 beta program. We needed to know how well the board handled all three vision workloads at once.'],
      ['Finding the bottleneck','I used Python to profile our C++ vision pipeline and traced the slowdown to the object detector running on the CPU. The model was quantized, but unsupported operators prevented the compiler from targeting the neural processing unit (NPU).|I reconfigured the compiler so the detector could run on the NPU. That freed CPU capacity for the other camera workloads.'],
      ['Measuring the whole pipeline','With both 1280 × 800 AprilTag streams active alongside the detector, each workload sustained over 40 FPS. I report the rate per workload because a combined frame count could hide a slow camera.']
    ]
  }
];

export const experience = [
  {
    id:'cortex', company:'Cortex', role:'Co-founder &amp; CTO', date:'Sep 2026 – Present',
    body:'I build search and collaboration tools for research teams. We launched pilots with 10 labs.',
    detail:'I combined keyword and vector search with a cross-encoder to rank passages. I also redesigned the React workspace so researchers can choose files for a chat and trace an answer to the relevant passage.',
    tools:['Python','React','TypeScript','RAG'], url:'/projects/cortex/',link:'Explore Cortex'
  },
  {
    id:'validator', company:'Neaera Consulting', role:'Software Engineering Intern',date:'Summer 2026',
    body:'I built a Java library that 10 transportation agencies use to validate connected-vehicle messages.',
    detail:'Working with USDOT and Noblis, I built checks for message structure, traffic codes, and road geometry. A Spring Boot API and React editor show engineers where a message fails. I automated tests and publication to Maven Central with GitHub Actions.',
    tools:['Java','Spring Boot','React','GitHub Actions'],url:'https://central.sonatype.com/artifact/com.neaeraconsulting/timvalidator',link:'View Java library'
  },
  {
    id:'beta', company:'Qualcomm Rubik Pi 3 Beta Program',role:'Lead Systems Tester',date:'Aug – Dec 2025',
    body:'I led one of six teams evaluating the board for real-time robotics and computer vision.',
    detail:'I traced a performance issue to a quantized model falling back to the CPU. After I reconfigured the compiler for the neural processing unit, two camera streams and an object detector each sustained over 40 FPS while running together.',
    tools:['C++','Python','Edge inference'],url:'/projects/rubik-pi/',link:'Read the benchmark'
  },
  {
    id:'closures',company:'Neaera Consulting',role:'Software Engineering Intern',date:'Summer 2025',
    body:'I built services that keep Wyoming DOT road closures and roadside signs in sync.',
    detail:'A closure and its associated sign update need to succeed together. I saved both in one database transaction, used optimistic locking to catch stale edits, and streamed updates to connected clients over WebSockets.',
    tools:['Spring Boot','PostgreSQL','WebSockets','Keycloak']
  },
  {
    id:'signals',company:'Neaera Consulting',role:'Machine Learning Intern',date:'Summer 2024',
    body:'I built a mobile app for Colorado DOT that checks traffic signal messages against live camera footage.',
    detail:'I trained detection and classification models on more than 30,000 images. The models reached macro-F1 scores of 0.88 and 0.98 respectively, each on 4,500 held-out images. GPU inference and asynchronous frame processing kept end-to-end latency under 100 ms.',
    tools:['TensorFlow Lite','Flutter','Computer vision']
  }
];

export const leadership = [
  {
    id:'highlanders',company:'The Highlanders · FRC 4499',role:'Programming and Scouting Lead',date:'2022 – 2026',
    body:'I led software integration and testing on a team of more than 30 students. We earned the Autonomous Award in the Newton Division at the 2025 FIRST Championship.',
    detail:'I fused camera observations with wheel odometry to track our robot during matches. Off the field, I built a scouting app that more than 20 teams across four countries used to plan match strategy.',
    tools:['OpenCV','Python','React'],url:'/projects/autonomy/',link:'Explore the autonomy stack'
  },
  {
    id:'mentoring',company:'STEM outreach',role:'Robotics mentor and instructor',date:'2022 – Present',
    body:'I organized STEM camps at Colorado State University and led robot demonstrations reaching more than 3,000 people a year.',
    detail:'I taught robot programming to more than 15 middle school students and mentored teams that won two FIRST Tech Challenge Control Awards. In India, I ran two camps and wrote a programming curriculum used by two school districts.',
    tools:['FIRST Tech Challenge','Mentoring','Curriculum design']
  }
];
