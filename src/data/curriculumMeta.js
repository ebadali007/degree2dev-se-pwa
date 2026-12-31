export const CURRICULUM_META = {
  university: 'Sindh Madressatul Islam University (SMIU), Karachi',
  program: 'BS Software Engineering',
  sourceUrl: 'https://www.smiu.edu.pk/software-engineering/bs-software-engineering',
  studentName: 'Ebad Ali',
  studentBatch: '2023 – 2027 (8th Semester)',
  duration: '4 Years',
  semestersCount: 8,
  totalCourses: 42,
  totalCreditHours: 130,
  creditBreakdown: [
    { format: '2-0 × 2', total: 4, meaning: '2 theory-only humanities/general courses (2 hrs/week each)' },
    { format: '2-1 × 2', total: 6, meaning: '2 courses with 2 hrs theory + 3 hrs lab (ICT, Software Construction)' },
    { format: '3-0 × 30', total: 90, meaning: '30 core, math, management & elective theory courses' },
    { format: '3-1 × 6', total: 24, meaning: '6 heavy coding/systems lab courses (PF, OOP, DSA, OS, Arch, Networks)' },
    { format: 'FYP 2 × 3', total: 6, meaning: 'Final Year Project I & II (0-3 each = hands-on capstone build)' },
  ],
  creditNotationNote:
    'SMIU table mein "3-1" ka matlab hota hai: 3 credit hours Theory lecture + 1 credit hour Practical Lab (jo actually 3 ghante lab hoti hai). Total 4 credit hours!',
};

export const BIG_PICTURE_STORY = {
  title: 'Software Engineering Actually Hai Kya? ("Order Biryani" Ki 1-Tap Kahani)',
  subtitle: 'Dekho ek single mobile button click karne mein tumhare poore 8 semesters ek saath kaise kaam karte hain!',
  intro:
    'Ebad, sabse pehle yeh darr dimagh se nikaal do ke tumne 7 semesters kuch nahi seekha. Asal masla yeh hai ke university teachers ne har course ko alag-alag dabbe (exam paper) mein parhaya — kisi ne yeh nahi dikhaya ke ye saare 42 courses mil kar EK HI cheez banate hain: reliable, scalable software! Chalo dekhte hain jab Karachi ka koi user Raat 9 baje Food App par "Order Now" dabata hai toh piche tumhare 8 semesters kaise zinda hote hain:',
  stages: [
    {
      step: 1,
      courseCode: 'SEN201 & SEN203',
      courseTitle: 'Requirements (SRE) + HCI',
      whatHappens: 'Button wahan kyun hai aur user ko kya chahiye?',
      story:
        'Product launch se pehle SRE (SEN201) ne decide kiya ke "Checkout 3 taps se zyada nahi hona chahiye aur Cash on Delivery mandatory hai." HCI (SEN203) ne Fitts’s Law aur Hick’s Law laga kar "Order Now" button thumb ke bilkul neeche green color mein rakha taake confused user bhaag na jaye.',
    },
    {
      step: 2,
      courseCode: 'SEN304 & CV Skills',
      courseTitle: 'Web Engineering (React / Next.js / TS)',
      whatHappens: 'Screen par UI react karta hai aur payload tayar hota hai',
      story:
        'Tumhara banaya hua React + TypeScript component click handle karta hai, button ko disable karta hai taake double-tap se 2 orders na lag jayein (idempotency!), aur clean JSON body `{ itemId: 42, qty: 2 }` banata hai.',
    },
    {
      step: 3,
      courseCode: 'CEN303 & CSC302',
      courseTitle: 'Computer Networks + Info Security',
      whatHappens: 'Data hawa/fiber se safely server tak pahunchta hai',
      story:
        'DNS domain ko IP mein badalta hai, TLS/HTTPS packet encrypt karta hai taake Saddar ke public Wi-Fi par koi token chori na kare (CSC302), aur TCP guaranteed delivery pakka karta hai (CEN303). Server JWT verify karta hai aur Rate Limiter bot attacks rokta hai.',
    },
    {
      step: 4,
      courseCode: 'CSC206, CSC104 & CSC102',
      courseTitle: 'Design & Architecture + OOP + DSA',
      whatHappens: 'Clean code structure aur tez algorithms decision lete hain',
      story:
        'Backend par Layered Architecture (Controller -> Service -> Repository, CSC206) request receive karta hai. OOP (CSC104) har payment method (JazzCash, Card, COD) ko ek polymorphic interface se chalata hai. DSA (CSC102) Graph/Dijkstra se nearest rider dhoondhta hai aur HashMap se O(1) mein restaurant status check karta hai.',
    },
    {
      step: 5,
      courseCode: 'CSC201 & CSC202',
      courseTitle: 'Database Systems + Operating Systems',
      whatHappens: 'Order permanently save hota hai aur CPU threads handle karte hain',
      story:
        'Database Systems (CSC201) ACID Transaction chalata hai: ya toh stock minus hoga AUR order save hoga, ya dono rollback honge — aadha adhoora data kabhi nahi bachega! Operating Systems (CSC202) Linux server par thousands of concurrent requests ko threads, event loops aur RAM pages mein schedule karta hai.',
    },
    {
      step: 6,
      courseCode: 'SEN302, SEN401 & SEN403',
      courseTitle: 'Quality Eng + Project Mgmt + Re-Engineering',
      whatHappens: 'Bug-free release, team delivery aur 2 saal baad scaling',
      story:
        'Deploy se pehle Quality Engineering (SEN302) automated tests chala kar Eid-rush crash rokti hai. SPM (SEN401) sprint estimates aur risk handle karta hai. Aur 2 saal baad jab app slow ho jaye, toh Software Re-Engineering (SEN403) purane messy code ko zero downtime ke saath clean microservices mein refactor karti hai!',
    },
  ],
};

export const DEGREE_TO_CV_BRIDGE = [
  {
    cvSkill: 'React.js / Next.js & HTML5/CSS3',
    smiuCourses: ['SEN203 (HCI)', 'SEN304 (Web Engineering)', 'CSC206 (Design & Arch)', 'SEN301 (Construction)'],
    truth:
      'Jab tum React mein component architecture banate ho, props/state flow set karte ho aur mobile-first responsive UI banate ho — tum actually HCI heuristics, Modular Design (Coupling/Cohesion) aur Web Engineering apply kar rahe ho!',
  },
  {
    cvSkill: 'TypeScript & JavaScript ES6+',
    smiuCourses: ['CSC103 (PF)', 'CSC104 (OOP)', 'CSC102 (DSA)', 'MAT104 (Discrete Structures)'],
    truth:
      'TypeScript interfaces/generics wahi static type safety hain jo C++/Java OOP mein hoti hai. React `map/filter/reduce`, tree/DOM traversal, aur search algorithms pure DSA aur Discrete Logic hain!',
  },
  {
    cvSkill: 'WordPress, WooCommerce & PHP',
    smiuCourses: ['CSC201 (Database Systems)', 'SEN304 (Web Engineering)', 'SEN403 (Re-Engineering)', 'CSC302 (Info Security)'],
    truth:
      'WordPress MySQL tables (`wp_posts`, `wp_postmeta`) Relational DB + EAV pattern hain. `add_action`/`add_filter` Observer Design Pattern hai! Nonce/escaping SQLi & XSS Security hai. Purani PHP theme upgrade karna Re-Engineering hai!',
  },
  {
    cvSkill: 'REST APIs & Headless CMS',
    smiuCourses: ['CEN303 (Computer Networks)', 'CSC206 (Architecture)', 'SEN301 (Construction)', 'Elective: SOA'],
    truth:
      'REST APIs literally HTTP protocol (CEN303), Client-Server & Service-Oriented Architecture (CSC206/SOA), aur JSON serialization contracts (SEN301) ka practical roop hain.',
  },
  {
    cvSkill: 'AI Tools (Claude, Cursor, Antigravity, Kiro, ChatGPT)',
    smiuCourses: ['SEN201 (Requirements Eng)', 'SEN302 (Quality Eng)', 'ENG303 (Tech Writing)', 'SEN401 (PM)'],
    truth:
      'AI coding tools mein jeet uski hoti hai jo requirements clear likh sake (SRE), architecture design kar sake (CSC206), aur AI ke generated code mein bugs/security holes pakar sake (SQE + InfoSec)!',
  },
  {
    cvSkill: 'Git, GitHub, Jira, Slack, Loom, Agile',
    smiuCourses: ['SEN102 (Software Eng)', 'SEN401 (SPM)', 'HSS301 (Professional Practice)', 'ENG102 / ENG303'],
    truth:
      'Jira sprints aur Agile standups pure SEN102/SEN401 process models hain. Git DAG (Directed Acyclic Graph) Discrete Math hai. Loom demos aur client updates Communication & Technical Writing hain!',
  },
];

export const RESCUE_ROADMAP = [
  {
    day: 1,
    title: 'Big Picture + Computing Roots',
    focus: 'SEN101, CSC103 (PF), CSC104 (OOP) + JavaScript Code Anatomy',
    mission: 'Samjho code memory mein kaise chalta hai (stack/heap, variables, functions, OOP 4 pillars) aur JS ka Event Loop.',
    targetType: 'course',
    targetId: 'CSC104',
  },
  {
    day: 2,
    title: 'Logic, Math & Data Structures',
    focus: 'MAT104 (Discrete), CSC102 (DSA) + TypeScript Type Thinking',
    mission: 'Big-O complexity, Arrays vs HashMaps vs Trees, aur kyun TypeScript bugs ko compile time par hi maar deta hai.',
    targetType: 'course',
    targetId: 'CSC102',
  },
  {
    day: 3,
    title: 'Databases & SQL Mastery',
    focus: 'CSC201 (Database Systems) + PHP PDO / WordPress Meta Queries',
    mission: 'Normalization (1NF-3NF), Primary/Foreign Keys, Joins, Indexing, aur N+1 query problem solve karna.',
    targetType: 'course',
    targetId: 'CSC201',
  },
  {
    day: 4,
    title: 'OS, Networks & Security Triad',
    focus: 'CSC202 (OS), CEN303 (Networks), CSC302 (InfoSec) + REST APIs',
    mission: 'Process vs Thread, TCP/HTTP/DNS flow, JWT vs Sessions, OWASP Top 10 (XSS, CSRF, SQLi) prevent karna.',
    targetType: 'course',
    targetId: 'CEN303',
  },
  {
    day: 5,
    title: 'Software Lifecycle & Requirements',
    focus: 'SEN102 (SE), SEN201 (SRE), SEN203 (HCI) + HTML5/CSS3/Tailwind',
    mission: 'SDLC models, Functional vs Non-Functional Requirements, SRS, UI heuristics aur CSS Grid/Flexbox internals.',
    targetType: 'course',
    targetId: 'SEN201',
  },
  {
    day: 6,
    title: 'Architecture, Patterns & Clean Code',
    focus: 'CSC206 (Design & Arch), SEN301 (Construction), Design Patterns + React.js',
    mission: 'SOLID principles, Low Coupling / High Cohesion, Factory/Observer/Strategy patterns aur React Hooks architecture.',
    targetType: 'course',
    targetId: 'CSC206',
  },
  {
    day: 7,
    title: 'Web Engineering & Modern Full-Stack',
    focus: 'SEN304 (Web Eng) + Next.js App Router & WordPress/WooCommerce',
    mission: 'SSR vs CSR vs ISR, SEO, Core Web Vitals, WordPress Hook lifecycle aur Headless CMS REST integrations.',
    targetType: 'skill',
    targetId: 'nextjs',
  },
  {
    day: 8,
    title: 'Quality, Testing & Re-Engineering',
    focus: 'SEN302 (SQE), SEN403 (Re-Engineering) + Automated Debugging',
    mission: 'Verification vs Validation, Testing Pyramid, Equivalence Partitioning, Technical Debt aur safe refactoring.',
    targetType: 'course',
    targetId: 'SEN302',
  },
  {
    day: 9,
    title: 'Project Mgmt, Ethics & FYP Defense',
    focus: 'SEN401 (SPM), HSS301 (Professional Practice), FYP I & II + Git/Agile',
    mission: 'Scrum velocity, Critical Path Method, Risk register, Engineering ethics aur FYP viva ko industry level par defend karna.',
    targetType: 'course',
    targetId: 'SEN401',
  },
  {
    day: 10,
    title: 'Math, Science & Supporting Courses Decoded',
    focus: 'MAT101, MAT106, MAT201, CEN101, ENG & Electives',
    mission: 'Samjho Calculus, Linear Algebra, Stats, Physics aur SE Electives (Data Mining, SOA, Game Dev) real tech mein kahan lagte hain.',
    targetType: 'electives',
    targetId: 'software-architecture',
  },
  {
    day: 11,
    title: 'AI-Assisted Engineering Mastery',
    focus: 'Claude, Cursor, Antigravity, Kiro, ChatGPT + Spec-Driven Workflows',
    mission: 'AI se 5x fast ship karna bina "AI slop" ya security bugs create kiye — context engineering & manual review.',
    targetType: 'skill',
    targetId: 'ai-tools',
  },
  {
    day: 12,
    title: 'Production Situations Simulator',
    focus: '16 Real-World Crisis & Client Scenarios',
    mission: 'Server 504, Checkout bug, Slow DB, Infinite React re-render, aur Scope creep situations solve karo.',
    targetType: 'arena',
    targetId: 'situations',
  },
  {
    day: 13,
    title: 'CV Projects Defense Workshop',
    focus: 'Analytics Dashboard + WooCommerce Store + BolEnglish/Degree2Dev PWAs',
    mission: 'Har CV project par 90-second STAR pitch aur deep technical follow-up answers tayyar karo.',
    targetType: 'arena',
    targetId: 'projects',
  },
  {
    day: 14,
    title: 'Full Mock Interview & Viva Blitz',
    focus: '36 SRS Flashcards + Mixed Quizzes',
    mission: 'Zero-to-Offer readiness test pass karo aur weak topics ko bookmark karke revise karo!',
    targetType: 'arena',
    targetId: 'flashcards',
  },
];
