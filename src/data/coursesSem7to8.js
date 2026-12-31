export const COURSES_SEM_7_8 = [
  {
    code: 'SEN401',
    title: 'Software Project Management',
    semester: 7,
    credits: '3-0',
    preReq: 'SEN102',
    category: 'Core SE',
    tagline: 'Projects ko time, budget aur sanity ke saath ship karna: WBS, PERT/CPM, Agile Velocity, Risk Register & Estimation.',
    cvLink: 'Jira Sprint Planning, Agile Velocity, Story Points, Risk Mitigation & Freelance Milestones',
    realityCheck:
      'Tumhari CV mein **Jira**, **Slack**, **Loom**, **Agile** aur **on schedule delivery** likha hai — yeh sab SPM (`SEN401`) ke tools hain! Technical engineers tab senior aur Tech Lead bante hain jab woh sirf task code na karein balkay dependencies, critical path, scope risks aur realistic deadlines manage kar sakein.',
    whatYouActuallyLearned: [
      'Iron Triangle: Scope, Time, Cost (and Quality!) — teeno ko ek saath freeze nahi kar sakte',
      'WBS (Work Breakdown Structure): Bade vague goal ("Build E-Commerce") ko chote estimatable tasks mein todna',
      'Critical Path Method (CPM): Kaunse tasks delay hone par poori launch date delay hogi!',
      'Agile Scrum: Backlog, Story Points (relative effort, not hours!), Velocity, Burndown, Retrospectives',
      'Risk Management: Probability × Impact matrix + Mitigation plan BEFORE risk happens',
    ],
    story: {
      title: 'Kahani: Developer Ne Bola "Bas 2 Din Mein Ho Jayega!" — Aur Project 3 Hafte Late Hua!',
      narrative:
        'Client ko Stripe + Multi-vendor Payout chahiye tha. Junior ne estimate lagaya: "UI + checkout = 2 din!" Usne SPM ka **WBS aur External Dependency Risk** socha hi nahi: Merchant KYC verification mein 5 din lagte hain (Critical Path!), webhook local testing, error states, aur tax rules! Jab SPM style breakdown kiya: UI (1d), API & Webhook (2d), KYC Wait in parallel (Day 1 par submit!), QA & Staging (1d) — client pehle din se calm tha aur delivery time par hui!',
    },
    situations: [
      {
        situation: 'Manager Friday sham 5 baje bole: "Client ko Monday morning 2 naye features chahiye — budget same, deadline same!"',
        whatHappens: 'Team weekend par rush karke buggy, untested code merge karti hai aur quality toot jati hai.',
        solution: 'Iron Triangle rule dikhao: "Scope badhane par ya toh Time adjust hoga, ya Phase 2 mein koi lower-priority task swap hoga taake Monday release stable rahe."',
      },
      {
        situation: 'Team ke 2 tasks block ho rahe hain kyunki Payment API key abhi tak client ne nahi di.',
        whatHappens: 'Developer aakhri din tak baitha wait karta rehta hai.',
        solution: 'Critical Path & Dependency Management: Client dependency Day 1 par escalate karo aur tab tak Mock Payment Adapter interface ke peeche poora UI/DB build karke ready rakho!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Risk Register & WBS (Real Freelance / Agency Template)',
        language: 'text',
        explanation: 'Har project start mein 5 minute yeh table bana lo toh kabhi surprise nahi milega:',
        code: `RISK REGISTER:
1. Risk: Client delays API keys / copy -> Impact: High -> Mitigation: Start with mock data + request Day 1
2. Risk: Third-party WP plugin conflict -> Impact: Med  -> Mitigation: Test on staging branch first!
3. Risk: Scope creep mid-sprint         -> Impact: High -> Mitigation: Log to Phase 2 backlog + written SOW

CRITICAL PATH EXAMPLE:
[A: DB Schema 2d] -> [B: Order API 3d] -> [C: Checkout UI Integration 2d] = 7 days Critical Path!
[D: Footer CSS 1d] (Parallel slack = 6 days — delay hone par launch late nahi hogi!)`,
      },
    ],
    interviewPrep: [
      {
        q: 'Story Points aur Hours estimation mein kya farq hai? Agile teams Story Points kyun use karti hain?',
        weakAnswer: '1 story point = 1 ghanta.',
        strongAnswer: 'Hours person-dependent hote hain (senior 2 ghante mein karega, junior 8 ghante mein). Story Points relative complexity, effort aur uncertainty measure karte hain (Fibonacci 1, 2, 3, 5, 8) — team ki historical Velocity (points/sprint) phir naturally predict karti hai kitna kaam ek sprint mein fit hoga.',
      },
    ],
    quiz: [
      {
        q: 'Critical Path Method (CPM) mein agar kisi Critical Path task par 3 din ka delay aa jaye, toh kya hoga?',
        options: [
          'Kuch nahi hoga',
          'Poora project completion kam se kam 3 din delay ho jayega (zero slack!)',
          'Sirf CSS slow hogi',
          'Velocity double hogi',
        ],
        answerIndex: 1,
        explanation: 'Critical Path longest dependent chain hoti hai jisme zero slack/float hota hai.',
      },
    ],
  },
  {
    code: 'SEN403',
    title: 'Software Re-Engineering',
    semester: 7,
    credits: '3-0',
    preReq: 'SEN301',
    category: 'Core SE',
    tagline: 'Chalte hue purane "legacy" system ko bina tode modern banana: Reverse Engineering, Technical Debt & Strangler Fig.',
    cvLink: 'Old PHP/WordPress site ko Headless Next.js / Clean TypeScript par migrate karna',
    realityCheck:
      'Industry mein 80% kaam greenfield (zero se naya banana) NAHI hota — **Brownfield / Legacy code** ko samajhna, refactor karna, PHP 5/old WP ko PHP 8/Headless Next.js par migrate karna, aur Technical Debt utarna hota hai! **Software Re-Engineering (`SEN403`)** bilkul wahi skill hai jo agency & enterprise engineers ko high salary dilwati hai!',
    whatYouActuallyLearned: [
      'Forward Engineering (Requirements -> Design -> Code) vs Reverse Engineering (Legacy Code -> Design/Behavior samajhna)',
      'Software Re-Engineering = Reverse Engineering + Restructuring/Refactoring + Forward Engineering',
      'Technical Debt: Shortcuts ka interest rate — kab clean karna zaroori hai vs kab "Big Rewrite" trap hota hai!',
      'Strangler Fig Pattern: Purane system ko ek raat mein delete kiye bina piece-by-piece replace karna',
    ],
    story: {
      title: 'Kahani: "Poori 6-Saal Purani WordPress/PHP Site Scratch Se Rewrite Karenge" — Company Ka Sabse Bada Mistake!',
      narrative:
        'Ek company ka custom WordPress + PHP portal 6 saal purana aur messy tha. Naye lead ne bola "Sab delete karke 4 mahine mein Next.js mein naya likhte hain!" 6 mahine nikal gaye, purane system ke 50 undocumented edge cases (tax rules, legacy URLs, SEO rankings) naye mein miss ho gaye, aur business losses shuru ho gaye! Phir **Re-Engineering Strangler Fig Pattern** lagaya: Purana WP chalte rehne diya, pehle sirf Product Catalog pages Next.js proxy par shift kiye, phir Search, phir Checkout — har haftay zero downtime aur zero SEO drop ke saath!',
    },
    situations: [
      {
        situation: 'Tumhe kisi purane undocumented PHP/jQuery project ka bug fix aur upgrade mila hai.',
        whatHappens: 'Bina tests ke random lines badalne se ek fix 3 naye bugs paida karta hai.',
        solution: 'Re-Engineering Protocol: (1) Pehle Reverse Engineer karke critical flows samjho, (2) Characterization/Regression tests likho jo current behavior lock karein, (3) Small safe refactoring commits karo!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Strangler Fig Migration Pattern (Old WordPress -> Modern Next.js)',
        language: 'text',
        explanation: 'Big-Bang rewrite ke bajaye safe incremental re-engineering:',
        code: `Step 1: Nginx / Vercel Rewrite Proxy aage lagao -> 100% traffic abhi bhi Legacy WP par.
Step 2: /products/* route naye Next.js + Headless WP REST par point karo (SEO URLs preserved!).
Step 3: /checkout & /dashboard routes migrate karo with automated E2E tests.
Step 4: Jab 100% routes naye par shift ho jayein, purana PHP frontend safely retire kar do!`,
      },
    ],
    interviewPrep: [
      {
        q: 'Legacy messy codebase milne par Big-Bang Rewrite aur Strangler Fig Re-Engineering mein kya farq hai?',
        weakAnswer: 'Purana code delete karke naya likhna easy hota hai.',
        strongAnswer: 'Big-Bang rewrites aksar fail hote hain kyunki undocumented business rules miss hote hain aur jab tak rewrite chalta hai business features ruk jate hain. Re-Engineering (Strangler Fig + Characterization Tests) system ko incremental chunks mein bina downtime aur zero SEO/feature loss ke modernize karta hai.',
      },
    ],
    quiz: [
      {
        q: 'Purane legacy app ko ek saath band kiye bina feature-by-feature naye modern stack par shift karne ka architecture pattern kya kehlata hai?',
        options: ['Waterfall', 'Strangler Fig Pattern', 'Bubble Sort', 'Singleton'],
        answerIndex: 1,
        explanation: 'Strangler Fig pattern purane system ke gird naya system grow karta hai jab tak purana safely retire na ho jaye.',
      },
    ],
  },
  {
    code: 'SEN405',
    title: 'SE Elective – II (Architecture & Quality Depth)',
    semester: 7,
    credits: '3-0',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: 'Semester 7 Specialization Slot II — Production Architecture, SOA, Software Testing ya Formal Verification.',
    cvLink: 'Service-Oriented APIs, Testing Automation & Scalable System Design',
    realityCheck:
      '7th semester mein `SEN405` aur `SEN407` tumhare Final Year Project aur job readiness ke bilkul saath aate hain! SMIU ki Elective List ke saare 16 subjects (SOA, Software Architecture, Testing & QA, Security Testing, Formal Methods, Data Mining, Game Dev, etc.) isi app ke **Electives Lab** tab mein poori detail ke saath available hain.',
    whatYouActuallyLearned: [
      'Connecting specialized electives (Architecture / Testing / SOA) directly into FYP architecture',
      'Evaluating architectural tradeoffs (Latency vs Consistency vs Simplicity)',
      'Check Electives Lab for every individual SMIU elective deep-dive!',
    ],
    story: {
      title: 'Kahani: Elective Theory Ne FYP Viva Panel Ko 30 Seconds Mein Impress Kar Diya!',
      narrative:
        'Jab FYP viva mein panel ne pucha "Tumne apni backend services ko clean REST contracts mein kyun separate kiya?", toh doosre students "Sir React se call karne ke liye" bol kar ruk gaye. Ebad ne **Software Architecture & SOA (`SEN405` Elective track)** ka concept quote kiya: loose coupling, contract-first OpenAPI schemas, aur independent scaling. Panel ne turant full marks diye!',
    },
    situations: [
      {
        situation: '7th semester mein ho aur FYP ke saath job interview prep chal rahi hai.',
        whatHappens: 'Elective topics isolated theory lagte hain.',
        solution: 'Electives Lab se apne selected electives (jaise SOA, SQA, Design Patterns, Security Testing) khol kar unki code patterns directly apne FYP repo mein implement karo!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Applying Elective Depth into Your FYP & Portfolio',
        language: 'text',
        explanation: 'Har elective tumhare resume project mein ek verifiable engineering bullet point ban sakta hai:',
        code: `Design Patterns Elective -> Factory + Strategy pattern in TS payment/theme engine
SQA / Testing Elective   -> Vitest unit suite + GitHub Actions CI check on PR
SOA Elective             -> OpenAPI / Swagger typed REST contracts + Webhook decoupling
Security Assessment      -> OWASP checklist, input validation (Zod), CSRF/XSS protection`,
      },
    ],
    interviewPrep: [
      {
        q: 'Electives mein parhe concepts ko tum apne real projects mein kaise dikhate ho?',
        weakAnswer: 'Sirf slides parhi thin.',
        strongAnswer: 'Main architecture patterns (Factory/Observer), automated boundary tests, aur security code assessments ko direct apne React/Next.js/WordPress projects aur GitHub CI checks mein apply karta hoon.',
      },
    ],
    quiz: [
      {
        q: 'Apne Elective courses ko interview advantage mein badalne ka best tareeqa kya hai?',
        options: [
          'Sirf course title yaad rakhna',
          'Unke patterns/techniques ko apne GitHub/FYP projects mein implement karke demo dikhana',
          'Electives skip kar dena',
          'Sirf definitions ratna',
        ],
        answerIndex: 1,
        explanation: 'Working code + architectural reasoning kisi bhi transcript line ko undeniable proof mein badal deti hai.',
      },
    ],
  },
  {
    code: 'SEN407',
    title: 'SE Elective – III (Security, Data & Modern Systems)',
    semester: 7,
    credits: '3-0',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: 'Semester 7 Specialization Slot III — Security Testing, Data Warehousing, Data Mining ya Verification.',
    cvLink: 'Analytics Data Pipelines, Code Security Audits & Data-Driven Dashboards',
    realityCheck:
      'Analytics Dashboard projects (`Web Application & Analytics Dashboard` on Ebad’s CV!) aur enterprise backends mein yeh electives directly kaam aate hain: raw transactional tables (OLTP) se Analytics summaries (Data Warehouse / Aggregations) alag kaise rakhte hain aur code ki security vulnerabilities release se pehle kaise assess hoti hain.',
    whatYouActuallyLearned: [
      'OLTP (fast orders/checkout) vs OLAP (Analytics Dashboards & Data Warehouses)',
      'Static & Dynamic Security Code Assessment (SAST/DAST) — AI-generated code audit karna',
      'Full breakdowns available inside the dedicated 16-Elective Lab!',
    ],
    story: {
      title: 'Kahani: Analytics Dashboard Ki Heavy `GROUP BY` Query Ne Live Checkout Slow Kar Diya!',
      narrative:
        'Admin dashboard par har 10 seconds mein 6-month revenue charts refresh ho rahe the same MySQL `orders` table par jis par customers checkout kar rahe the — DB locks lagne lage! Data Warehousing / Analytics separation samjho: heavy reporting aggregations ko pre-computed summary tables, read replicas ya materialized views se serve karo taake live customer transactions kabhi block na hon!',
    },
    situations: [
      {
        situation: 'Analytics Dashboard par millions of rows ke charts fast dikhane hain.',
        whatHappens: 'Live `SUM/COUNT/JOIN` har page load par database CPU 100% kar deta hai.',
        solution: 'Daily/Hourly aggregated summary tables (OLAP Star-Schema concept) ya server-side caching (`revalidate`) use karo!',
      },
    ],
    examples: [
      {
        title: 'Example 1: OLTP vs OLAP Dashboard Optimization',
        language: 'sql',
        explanation: 'Live transactional table par heavy dashboard scan rokne ka tareeqa:',
        code: `-- Heavy live scan on every dashboard refresh (SLOW on 1M+ rows):
SELECT DATE(created_at), SUM(total_paisas) FROM orders GROUP BY DATE(created_at);

-- Pre-aggregated Daily Rollup Table (INSTANT <5ms read!):
SELECT stat_date, total_revenue_paisas, order_count
FROM daily_sales_summary
WHERE stat_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY);`,
      },
    ],
    interviewPrep: [
      {
        q: 'Heavy Analytics Dashboards live user database ko slow kyun kar sakte hain aur iska architecture fix kya hai?',
        weakAnswer: 'Database upgrade kar denge.',
        strongAnswer: 'OLTP transactional queries short indexed writes/reads hoti hain jabke OLAP dashboard aggregations millions of rows scan aur lock karti hain. Fix: Pre-aggregated rollup tables, caching layer (Redis/ISR), ya separate Read Replica / Data Warehouse use karna.',
      },
    ],
    quiz: [
      {
        q: 'Har dashboard load par 10 lakh `orders` rows par `SUM()` chalane ke bajaye kaunsa pattern scalable hai?',
        options: [
          'Browser mein 10 lakh rows download karke `Array.reduce()` chalana',
          'Pre-aggregated daily/hourly summary tables + server cache / read replica',
          'Page refresh band karna',
          'CSS animation lagana',
        ],
        answerIndex: 1,
        explanation: 'Pre-aggregation aur read replicas OLTP traffic ko protect karte hain aur charts ko milliseconds mein load karate hain.',
      },
    ],
  },
  {
    code: 'SEN409',
    title: 'Final Year Project - I',
    semester: 7,
    credits: '0-3',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: 'Proposal, SRS, System Architecture, Database Schema, UI Prototypes & Core MVP Proof-of-Concept.',
    cvLink: 'Capstone Portfolio Project Architecture & Documentation Defense',
    realityCheck:
      'FYP-I (0-3 credits) sirf binder print karwane ki formality nahi — yeh tumhari poori 4-saal ki degree ka **LIVE PROOF** hai! Companies fresh grads aur 8th-sem engineers se sabse pehle unka FYP puchti hain: "Problem kya thi? Architecture kyun yeh chuna? DB schema kaisa tha? Trade-offs kya the?"',
    whatYouActuallyLearned: [
      'Problem Selection: Real measurable pain point (not "Library Management System" clone!)',
      'FYP-I Deliverables: Proposal -> SRS (FR/NFR, Use Cases) -> Architecture & ER Diagram -> Working Prototype (30–40%)',
      'Supervisor & Jury Defense: Apne technical decisions numbers aur diagrams se justify karna',
    ],
    story: {
      title: 'Kahani: Fancy AI Buzzword FYP Rejected, Real Problem-Solving Prototype Praised!',
      narrative:
        'Ek group ne bina samjhe title rakha "Blockchain AI Quantum Smart City" — viva mein basic flow bhi nahi dikha sake! Ebad ne concrete real problem chuni: clear scope, clean ER diagram, TypeScript/Next.js + REST/DB prototype, aur user workflow demo. Panel ne bola: "Finally ek engineering project jo real duniya mein deploy ho sakta hai!"',
    },
    situations: [
      {
        situation: 'FYP Jury puchti hai: "Tumne is project mein Database SQL kyun chuna, NoSQL kyun nahi? Aur React/Next.js kyun?"',
        whatHappens: 'Student bolta hai "Sir mujhe sirf yahi aata tha."',
        solution: 'Engineering Tradeoff Answer do: "Hamare data mein strong relational integrity aur transactions hain (users/orders/records), isliye Relational SQL best fit hai. Frontend mein component reusability aur SSR/offline capabilities ke liye React/Next.js chuna."',
      },
    ],
    examples: [
      {
        title: 'Example 1: Winning FYP-I Documentation & Defense Checklist',
        language: 'markdown',
        explanation: 'Viva se pehle yeh 6 artifacts ready hon toh half battle jeet chuke:',
        code: `1. Problem Statement + Target User (1 crisp paragraph with real pain)
2. Functional (6-10 clear features) + Non-Functional Requirements (speed, security, offline)
3. System Architecture Diagram (Client -> API/Auth -> Services -> Database/Cache)
4. Normalized ER Diagram (Tables + PK/FK + Cardinality)
5. Interactive Figma/Live UI Prototype covering core user journey
6. Git Repo with clean commits + README`,
      },
    ],
    interviewPrep: [
      {
        q: 'FYP mein tumhara exact personal contribution kya tha? (Group projects mein sabse common trap!)',
        weakAnswer: 'Hum sab ne mil kar banaya.',
        strongAnswer: 'Apna exact ownership batao: e.g., "Maine system architecture, REST API integration, React/TS frontend components, state management aur deployment pipeline own ki, aur team ke saath schema aur testing finalize ki."',
      },
    ],
    quiz: [
      {
        q: 'FYP Jury jab puchti hai "Yeh technology kyun chuni?" toh sabse strong engineering answer kis par based hota hai?',
        options: [
          '"Sir YouTube par trending thi"',
          'Project ke functional/non-functional requirements aur clear technical trade-offs par',
          '"Dost ne suggest ki"',
          '"Bas easy thi"',
        ],
        answerIndex: 1,
        explanation: 'Requirements-driven technology choice maturity dikhati hai.',
      },
    ],
  },
  {
    code: 'SEN402',
    title: 'SE Elective – IV (Final Year Specialization)',
    semester: 8,
    credits: '3-0',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: '8th Semester Elective IV — Advanced SE Engineering, Methodologies, Verification ya Data Systems.',
    cvLink: 'Senior-level engineering habits: CI/CD, Verification, Architecture & Domain mastery',
    realityCheck:
      '8th Semester mein tum abhi is course ke daur mein ho! Yahan aakar saari pichli 7 semesters ki dots judti hain: Code likhna tum already jaante ho — ab baat hoti hai **Reliability, Verification, Methodologies aur Enterprise Architecture** ki. Electives Lab mein is slot ke har candidate subject ka complete guide dekho!',
    whatYouActuallyLearned: [
      'Deepening specialized knowledge in your final semester (Methods, Verification, SOA, Data Mining, etc.)',
      'Connecting theory straight into your graduation portfolio & technical interviews',
    ],
    story: {
      title: 'Kahani: 8th Semester Ke Last 3 Mahine — Degree Panic Se Confident Offer Letter Tak!',
      narrative:
        'Semester 8 shuru hote hi aksar students confuse hote hain: "FYP bhi chal raha hai, finals bhi hain, aur market mein React/Backend interviews pass kaise honge?" Jo student 8th semester ke electives + FYP ko interview prep ke saath jorr leta hai (har course ka 1 story + 1 real code pattern + 1 architecture tradeoff), woh graduation ke din tak already job-ready hota hai!',
    },
    situations: [
      {
        situation: 'Abhi 8th semester chal raha hai aur graduation se pehle SE fundamentals solidify karne hain.',
        whatHappens: 'Random YouTube tutorials dekhne se clarity nahi aati aur degree gap mehsoos hota hai.',
        solution: 'Is PWA ke 14-Day Rescue Roadmap par chalo: roz 1 core course + 1 CV skill code structure + 3 interview flashcards practice karo!',
      },
    ],
    examples: [
      {
        title: 'Example 1: 8th Semester Graduation Readiness Stack',
        language: 'text',
        explanation: 'Graduation par company tumse kya expect karti hai:',
        code: `1. Core CS Fluency: OOP + DSA (Big-O, Maps/Trees) + SQL Joins/Indexes + HTTP/Security
2. SE Process Fluency: Requirements clarity + Clean Architecture + Testing + Git workflows
3. Hands-on Stack Proof: Live deployed projects (BolEnglish, Degree2Dev, Analytics Dashboard, WooCommerce)`,
      },
    ],
    interviewPrep: [
      {
        q: '8th semester mein ho — fresher/junior role mein company tumhe kyun hire kare?',
        weakAnswer: 'Mujhe job ki zaroorat hai aur main mehnat karunga.',
        strongAnswer: 'Main BS Software Engineering complete kar raha hoon (full CS/SE foundation: DSA, DB, Architecture, SQA, Security) PLUS mere paas already 4+ years ka real React, Next.js, TypeScript, WordPress/PHP aur PWA shipping experience hai — mujhe zero se train nahi karna parega, Day 1 se contribute kar sakta hoon.',
      },
    ],
    quiz: [
      {
        q: '8th semester mein interview prep ka sabse high-leverage formula kya hai?',
        options: [
          'Sirf 500 MCQs ratna',
          'CS/SE core concepts (OOP, DSA, DB, HTTP, Architecture) ko apne real CV projects ke saath connect karke samajhna',
          'Sirf CSS frameworks seekhna',
          'Degree bhool jana',
        ],
        answerIndex: 1,
        explanation: 'Real shipped projects + solid CS/SE reasoning ka combo junior/mid interviews mein unbeatable hota hai.',
      },
    ],
  },
  {
    code: 'SEN404',
    title: 'SE Elective – V (Final Year Capstone Elective)',
    semester: 8,
    credits: '3-0',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: '8th Semester Elective V — Modern Tech Frontiers: Game Dev, Data Mining, Formal Methods ya Security Assessment.',
    cvLink: 'Performance Engineering, AI/Data Readiness & Production Polish',
    realityCheck:
      'Yeh 5th aur final SE Elective slot hai! Chahe tumne isme Data Mining liya ho, Game Development, Visual Programming, ya Software Security Testing — har ek domain tumhe alag problem-solving lens deta hai (real-time loops, pattern discovery, event-driven UI, ya threat modeling). Electives Lab mein sab available hain!',
    whatYouActuallyLearned: [
      'Cross-pollinating ideas from specialized domains into everyday full-stack apps',
      'Performance & Real-time thinking (Game loops -> 60fps UI; Data mining -> Analytics insights)',
    ],
    story: {
      title: 'Kahani: Game Loop Concept Ne Web Canvas Dashboard Ko 60fps Smooth Bana Diya!',
      narrative:
        'Ek developer ko interactive data visualization banani thi jisme 5,000 nodes smooth move karein. Normal React state har mouse move par re-render hoke 8fps par atak gaya! Game Development elective ka **Update-Render Loop + `requestAnimationFrame` + Offscreen Canvas** concept lagate hi dashboard 60fps makkhan chalne laga!',
    },
    situations: [
      {
        situation: 'Complex interactive UI (charts, drag-drop, animations) mein React re-renders lag kar rahe hain.',
        whatHappens: 'Har pixel move par `setState` poora tree re-render karta hai.',
        solution: 'Game Dev / Graphics rule: High-frequency animation state ko `useRef` + `requestAnimationFrame` ya CSS GPU transform mein rakho, React state mein sirf final committed values!',
      },
    ],
    examples: [
      {
        title: 'Example 1: 60fps `requestAnimationFrame` Pattern (Game Dev -> Web UI)',
        language: 'javascript',
        explanation: 'High-frequency updates ko React re-render cycle se bahar rakhna:',
        code: `let rafId = null;
function onPointerMove(e) {
  if (rafId) return; // Ek frame mein max 1 DOM update!
  rafId = requestAnimationFrame(() => {
    cardRef.current.style.transform = \`translate3d(\${e.clientX}px, \${e.clientY}px, 0)\`;
    rafId = null;
  });
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'React app mein high-frequency events (scroll, mousemove, resize) ko optimize karne ke liye kya techniques use karte ho?',
        weakAnswer: 'Bas `onScroll` lagate hain.',
        strongAnswer: 'Throttle/Debounce (`setTimeout`), `requestAnimationFrame` frame batching, `useRef` for mutable coordinates without triggering React reconciliation, aur CSS `transform/opacity` GPU compositing use karte hain.',
      },
    ],
    quiz: [
      {
        q: 'Scroll ya pointer-move par har millisecond `setState()` call karne ke bajaye smoothness ke liye kya use karna chahiye?',
        options: [
          '`while(true)` loop',
          '`requestAnimationFrame` / throttling + CSS GPU transforms',
          'Database INSERT har pixel par',
          'Page reload',
        ],
        answerIndex: 1,
        explanation: 'RAF browser ke ~16.6ms display refresh cycle ke saath sync hota hai aur unnecessary React renders bachata hai.',
      },
    ],
  },
  {
    code: 'SEN406',
    title: 'Final Year Project - II',
    semester: 8,
    credits: '0-3',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: 'Full Implementation, Automated Testing, Security Hardening, Deployment, Thesis & Final Jury Viva!',
    cvLink: 'Production Deployment, Live Demo, Benchmarking & Engineering Storytelling',
    realityCheck:
      'FYP-II (`SEN406`) graduation aur job market ke beech ka final bridge hai! Yahan prototype ko **Production-grade, Tested, Documented aur Live Deployed** system banana hota hai — jahan external examiner sirf UI nahi dekhta, woh edge cases tod kar check karta hai, security puchta hai, aur real-world metrics maangta hai!',
    whatYouActuallyLearned: [
      'Full System Integration: Frontend + Backend + Database + Auth + Error Handling + Offline/Performance',
      'Verification & Testing Report: Unit/Integration/UAT results with real test cases',
      'Deployment & Live URL: Vercel/Cloud hosting, Env secrets hygiene, Monitoring',
      'Final Defense & Thesis: Architecture rationale, limitations & future work honestly explain karna',
    ],
    story: {
      title: 'Kahani: External Examiner Ne Live Demo Mein Wi-Fi Band Kiya Aur Galat Input Daala — Ebad Ka App Nahi Gira!',
      narrative:
        'Aksar FYP viva mein external examiner jaan bujh kar blank form submit karta hai, SQL quote `\'` daalta hai, ya internet band kar deta hai! Pichle groups ke projects "White Screen Crash" ho gaye. Ebad ne **Defensive Construction (SEN301)**, **InfoSec Validation (CSC302)**, **Testing Boundaries (SEN302)** aur **PWA Offline Service Worker (SEN304)** lagaya tha — jab examiner ne Wi-Fi band kiya toh app offline mode mein smoothly chalti rahi! External ne khud pucha "Tum already kahan kaam kar rahe ho?"',
    },
    situations: [
      {
        situation: 'External Examiner viva mein puchta hai: "Tumhare system ki sabse badi limitation kya hai aur 10,000 users par kya tootega?"',
        whatHappens: 'Student bolta hai "Sir mera system 100% perfect hai koi flaw nahi!" — jo immature lagta hai.',
        solution: 'Honest senior-level answer do: "Abhi single-node DB par chalta hai; 10,000+ concurrent writes par hamain connection pooling, Redis read caching aur background job queues add karni hongi." Examiners yeh honesty love karte hain!',
      },
    ],
    examples: [
      {
        title: 'Example 1: FYP-II Production Readiness Pre-Viva Checklist',
        language: 'markdown',
        explanation: 'Viva se 48 ghante pehle yeh sab verify karo:',
        code: `[✓] Clean empty/loading/error states on EVERY screen
[✓] Input validation + Auth guards on server endpoints (zero trust!)
[✓] Production build (\`npm run build\`) with zero console errors
[✓] Live deployed HTTPS URL + offline backup / local production preview
[✓] Test cases table (FR-1..FR-N + boundary & negative cases passed)
[✓] 3-minute crisp live demo script (No long login typing — keep demo account ready!)`,
      },
    ],
    interviewPrep: [
      {
        q: 'Apne project mein sabse mushkil technical challenge kaunsa aaya aur kaise debug/solve kiya?',
        weakAnswer: 'CSS alignment mushkil thi.',
        strongAnswer: 'Concrete bug/architecture challenge batao: e.g., Offline PWA asset precaching across subpath deployments / N+1 API bottleneck / race condition in search filters — kaise root cause trace kiya (Network/DevTools/profiler), kya fix implement kiya, aur measurable result kya nikla.',
      },
    ],
    quiz: [
      {
        q: 'Jab external examiner pooche "Tumhare system ki limitations kya hain?" toh sabse smart response kya hai?',
        options: [
          '"Koi limitation nahi, 100% perfect hai"',
          'Current bottlenecks (e.g. scaling, single DB, offline sync scope) honestly batana + exact architectural upgrade path explain karna',
          '"Sir time kam tha"',
          '"Framework ka issue hai"',
        ],
        answerIndex: 1,
        explanation: 'Apne system ki scaling aur architectural boundaries jaanna true software engineering maturity dikhata hai.',
      },
    ],
  },
  {
    code: 'SEN408',
    title: 'University Elective – IV (Career, Entrepreneurship & Ethics Capstone)',
    semester: 8,
    credits: '3-0',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: 'University se bahar nikalne ki tayyari: Tech Entrepreneurship, Product Strategy, Career Growth & Lifelong Learning.',
    cvLink: 'Portfolio positioning, Remote Freelancing, Startup MVP & Continuous Engineering Growth',
    realityCheck:
      'Yeh tumhara akhri University Elective slot (`SEN408`) hai! Graduation ke baad degree syllabus khatam ho jata hai, lekin Software Engineering ek lifelong learning craft hai. Entrepreneurship, Product Thinking, Negotiation aur Portfolio Positioning samajh kar tum sirf job seeker nahi — high-value **Problem Solver & Builder** ban kar nikalte ho!',
    whatYouActuallyLearned: [
      'Tech Entrepreneurship & Product-Market Fit: Code tab value banata hai jab koi real problem solve ho',
      'Career Strategy: Portfolio proof (BolEnglish + Degree2Dev + Live Apps) > Blank Resume claims',
      'Salary & Contract Negotiation: Apni value data aur shipped outcomes se dikhana',
    ],
    story: {
      title: 'Kahani: 200 Applications Bheji Bina Response Ke — Phir 3 Focused Case Studies Ne 4 Interviews Dilwaye!',
      narrative:
        'Graduation ke qareeb students generic CV 200 companies ko bhejte hain aur reject hote hain. Jab Ebad ne apna portfolio polish kiya: **BolEnglish PWA** (real users & SLA research!), **Degree2Dev SE Mastery PWA** (full curriculum + code architecture!), **Analytics Dashboard** & **Custom WooCommerce Platform** — har project ke saath live link, GitHub README aur measurable engineering impact likha — recruiters khud LinkedIn par reach out karne lage!',
    },
    situations: [
      {
        situation: 'First full-time software engineering role ke liye salary/compensation ya scope discuss ho raha hai.',
        whatHappens: 'Imposter syndrome ki wajah se developer khud ko undervalue kar leta hai.',
        solution: 'Apne concrete proof points samne rakho: BS-SE degree foundation + 4 yrs hands-on React/Next.js/TS/WordPress/PHP/AI shipping track record + live deployed PWAs!',
      },
    ],
    examples: [
      {
        title: 'Example 1: High-Signal Portfolio Formula (Graduate -> Job-Ready)',
        language: 'text',
        explanation: 'Har recruiter 30 seconds mein yahi 3 cheezein dekhta hai:',
        code: `1. LIVE LINK: Ek click mein khulne wala fast mobile-friendly app (no "coming soon"!).
2. PROBLEM + ARCHITECTURE: 3 bullets jo batayein problem kya thi aur tumne kaise solve ki.
3. CLEAN GITHUB: Readable folder structure, meaningful commits, aur detailed README.md!`,
      },
    ],
    interviewPrep: [
      {
        q: 'Agle 1–2 saal mein tum khud ko as a Software Engineer kahan dekhte ho aur kaise grow karoge?',
        weakAnswer: 'Bas kisi badi company mein job chahiye.',
        strongAnswer: 'Main apni BS-SE fundamentals aur frontend/CMS production experience ko deep backend systems design, automated testing aur AI-assisted engineering ke saath combine karke ek strong Full-Stack Product Engineer banna chahta hoon jo end-to-end scalable systems own kar sake.',
      },
    ],
    quiz: [
      {
        q: 'Fresh graduate / early-career engineer ko interviews dilwane mein sabse zyada weight kis cheez ka hota hai?',
        options: [
          '100 certificates ki PDF',
          'Live deployed projects + clean GitHub repos + unke architecture/tradeoffs ko clearly explain karne ki ability',
          'CV par 50 random keywords bharna',
          'Sirf GPA number',
        ],
        answerIndex: 1,
        explanation: 'Demonstrated proof of building + explaining engineering decisions har recruiter ka top signal hai.',
      },
    ],
  },
];
