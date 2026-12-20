export const projects = [
  {
    id: 'cortex', title: 'Cortex', category: 'AI / Information retrieval', year: '2026',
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
    id: 'autonomy', title: 'FRC Autonomy', category: 'Robotics / Computer vision', year: '2022–2026',
    summary: 'Localizing a competition robot with AprilTags and wheel odometry, then guiding it through autonomous routines.',
    role: 'Programming lead, Highlanders FRC Team 4499', tools: 'OpenCV, AprilTags, Kalman filtering, Catmull–Rom splines',
    url: 'https://www.thebluealliance.com/team/4499/2025', link: 'Team and match videos',
    sections: [
      ['Where is the robot?', 'Wheel encoders tell us how far the wheels turned. If they slip, the robot’s estimate can drift even when the encoder readings look perfectly reasonable. A field camera observation gives us a second way to locate the robot.'],
      ['Combining motion and vision', 'I built an OpenCV pipeline that used AprilTags at known field locations. The position of a tag in the image, the camera mounting geometry, and the field map let us estimate where the robot was.|I fused those observations with wheel odometry using a Kalman filter. Between camera updates, the robot could keep tracking its motion. When a tag came into view, a trusted observation could correct accumulated drift.'],
      ['From waypoints to a routine', 'I used Catmull–Rom splines to draw smooth paths through waypoints. A state machine coordinated the sequence of maneuvers, giving us distinct steps to test when a routine failed.|Our team earned the Autonomous Award in the Newton Division at the 2025 FIRST Championship.'],
      ['Try it on the field', 'The <a href="/#sim">homepage simulator</a> illustrates the same ideas with a simplified motion model. Set a goal and watch the planned path turn solid as the robot moves. Expand the field to toggle landmark readings and the uncertainty ellipse.']
    ]
  },
  {
    id: 'hexam', title: 'Hexam', category: 'Algorithms / Full stack', year: '2026',
    summary: 'An exam scheduler that finds conflicts and spreads demanding exam loads across the week.',
    role: 'Full-stack developer', tools: 'CP-SAT, Kempe chains, React, TypeScript',
    sections: [
      ['Two kinds of bad schedules', 'Two exams at the same time make a schedule impossible for a student. Three exams within 24 hours can be technically possible and still be a miserable experience. Hexam treats those as separate problems.'],
      ['Finding and improving a schedule', 'I used CP-SAT to reason about exam times and constraints. You can think of each exam as a node in a graph. Two exams are connected if a student takes both. Connected exams need different time slots.|A Kempe-chain move considers two slots at once. Swapping a connected group of exams between those slots can improve spacing without creating a new overlap along the edges of that group.'],
      ['Comparing the result', 'On the schedule I evaluated, Hexam eliminated all 30 existing conflicts and reduced the number of students with three exams in 24 hours by 70.1%.|I built a dashboard to compare the baseline and proposed schedules, inspect individual student impact, and export reports. An aggregate improvement can hide a worse week for one student, so that last level of detail matters.']
    ]
  },
  {
    id: 'synesthesia', title: 'Synesthesia', category: 'Embedded ML / Accessibility', year: '2026',
    summary: 'An augmented reality prototype that turns nearby sounds into directional visual cues.',
    role: 'Co-developer, HackGT 13', tools: 'YAMNet, Raspberry Pi Pico, ESP32, Bluetooth Low Energy',
    url: 'https://devpost.com/software/synesthesia-b1p9r3', link: 'Watch the demo',
    video: 'h_FfwgutDfs',
    sections: [
      ['What happened, and where?', 'A visual alert for a knock is useful. Knowing which side of the room to look toward makes it more useful. At HackGT, my team and I built a prototype for deaf and hard-of-hearing users that pairs a sound label with a rough direction.'],
      ['Dividing the work', 'A Raspberry Pi Pico compares levels from three microphones. An ESP32 relays direction events to the phone over Bluetooth Low Energy. On the phone, YAMNet classifies sounds using the phone’s own microphone.|The app pairs the classification with a nearby direction event and renders a cue over the camera view. Only the direction data crosses the Bluetooth link. Audio stays local.'],
      ['When the microphones disagree', 'Echoes, overlapping sounds, and gain differences can make a loudness comparison misleading. We used ambient calibration and an ambiguity score to avoid showing a precise direction when the signal was unclear.|Synesthesia won first place in The Shipyard at HackGT 13. It remains a prototype, with room to improve how it handles multiple sound sources.']
    ]
  }
];

export const experience = [
  {company:'Cortex', role:'Co-founder &amp; CTO', date:'Sep 2026 – Present', body:'I build search and collaboration tools for research teams. My work spans the React workspace, retrieval pipeline, and evaluations for source-backed answers.', url:'/projects/cortex/',link:'Read the case study'},
  {company:'Neaera Consulting', role:'Software Engineering Intern',date:'Summer 2026',body:'I developed a Java validator for connected-vehicle Traveler Information Messages, published it to Maven Central, and built a Spring Boot API and web editor to help developers find errors in messages.',url:'https://central.sonatype.com/artifact/com.neaeraconsulting/timvalidator',link:'View the Java library'},
  {company:'Neaera Consulting',role:'Software Engineering Intern',date:'Summer 2025',body:'I built Spring Boot and PostgreSQL services for a road closure application, using WebSockets to keep connected clients in sync as conditions changed.'},
  {company:'Neaera Consulting',role:'Machine Learning Intern',date:'Summer 2024',body:'I trained traffic light detection and classification models and integrated them into a mobile app. I moved inference onto the GPU and processed images asynchronously to keep the interface responsive.'}
];
