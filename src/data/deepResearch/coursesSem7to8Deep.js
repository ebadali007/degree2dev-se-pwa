export const COURSES_SEM_7_8_DEEP = {
  SEN401: {
    whyInvented:
      'Brilliant programmers bhi projects fail kar dete hain jab unseen dependencies, optimistic guessing, aur unmanaged risks schedule aur budget kha jaate hain. Software Project Management scheduling math (CPM/PERT), effort calibration (COCOMO II) aur iterative empirical control (Scrum) deta hai.',
    underTheHood:
      'Human estimation **Planning Fallacy** (best-case yaad rakhna, integration/testing/bugfix time bhoolna) ka shikar hoti hai! **PERT Three-Point Estimation** `E = (Optimistic + 4×MostLikely + Pessimistic) / 6` skewed tail risk capture karta hai! **CPM (Critical Path Method)** Forward Pass (`ES/EF`) aur Backward Pass (`LS/LF`) se **Slack (`LF - EF`)** nikalta hai — jin tasks ka Slack = 0 ho woh Critical Path hain. Aur **COCOMO II** (`Effort = A × Size^E`) dikhata hai ke codebase size badhne par coordination exponent $E > 1$ ki wajah se effort non-linearly badhta hai!',
    stepByStepTrace: `PERT Example ("Add Payment + KYC"):
  Optimistic (O) = 2d | Most Likely (M) = 4d | Pessimistic (P) = 12d (KYC delay!)
  Expected E = (2 + 4*4 + 12) / 6 = 30 / 6 = 5 days (Std Dev σ = (12-2)/6 = 1.67d!)
  Safe Quote = 5 to 7 days (NOT naive 2 days!)`,
    concepts: [
      {
        name: 'PERT 3-Point Estimation & Planning Fallacy',
        mentalModel: 'Google Maps best-case "20 min" (empty road 3 AM) nahi, traffic variance mila kar realistic "35 min" batata hai.',
        howItWorks:
          'Coding sirf ~30% time leti hai; integration, edge cases, QA, code review, deploy fixes aur client feedback baqi 70% lete hain. PERT formula pessimistic tail ko weight de kar realistic confidence range deta hai.',
        exampleTrace: 'Quote 5–7 days with risk note instead of promising 2 days and failing Friday night.',
      },
      {
        name: 'Critical Path Slack & Dependency Decoupling',
        mentalModel: 'Biryani banane mein chawal bhigona (30m) aur masala bhunna (20m) parallel chal sakte hain; lekin chawal ubalne ke BAAD hi dum lag sakta hai (Critical Path!).',
        howItWorks:
          'External blocker (Client API keys, DNS access) ko Day 1 par Critical Path se decouple karne ke liye Adapter interface + Mock data par poora UI/backend build karo taake team kabhi idle na baithe.',
        exampleTrace: 'Mock `PaymentGateway` interface -> build entire checkout -> plug real Stripe keys in 15 mins when client sends them!',
      },
    ],
    misconceptions: [
      {
        myth: 'Agile ka matlab koi planning ya estimates nahi hote.',
        truth: 'Agile har 1–2 week sprint mein continuous re-planning aur empirical velocity tracking karta hai — yeh fixed 6-month guesswork se zyada disciplined hota hai.',
      },
    ],
  },
  SEN403: {
    whyInvented:
      'Production software kabhi khatam nahi hota — har business change ke saath code entropy (Lehman’s Law of Increasing Complexity) badhti hai jab tak purana system unmaintainable na ho jaye. Complete rewrites aksar fail hote hain; Software Re-Engineering chalte hue system ko safely transform karne ka science hai.',
    underTheHood:
      'Chikofsky & Cross Re-Engineering Model: `Forward Eng` (Spec -> Code), `Reverse Eng` (Legacy Code -> Abstract Call Graph / Data Model / Business Rules extraction bina change kiye), `Restructuring / Refactoring` (code behavior exact same rakhte hue internal structure improve karna). Safely refactor karne ke liye **Seams & Characterization Tests** (Michael Feathers) lagate hain: pehle current legacy outputs lock karne wale golden-master tests likho, phir **Strangler Fig** routing ke zariye routes piece-by-piece modern stack par move karo!',
    stepByStepTrace: `[Legacy PHP Monolith] ◀── Nginx / Edge Router ◀── Users
         │ (Step 1: Add Characterization Tests locking current behavior)
         ▼ (Step 2: Route /products/* -> New Next.js Service; /admin stays on PHP)
         ▼ (Step 3: 100% routes migrated -> Retire Legacy safely, ZERO downtime!)`,
    concepts: [
      {
        name: 'Lehman’s Laws of Software Evolution & Technical Debt',
        mentalModel: 'Ghar ki safai roz na karo toh kuch mahinon mein chalna mushkil ho jata hai; har shortcut pehle din free lagta hai lekin baad mein "interest" maangta hai.',
        howItWorks:
          'Technical Debt sirf messy formatting nahi — woh design shortcuts hain jo har naye feature ka time double karte hain. Smart engineering "Boy Scout Rule" follow karti hai: jis file ko touch karo usay pehle se thora clean chhoro, aur sirf active high-churn modules refactor karo (untouched working legacy code ko mat chhero!).',
        exampleTrace: 'High Churn + High Complexity file = Refactor NOW! | 0-Churn stable old file = Leave alone!',
      },
      {
        name: 'Characterization Tests & Safe Refactoring Seams',
        mentalModel: 'Purani car ke engine parts badalne se pehle exact dyno baseline record karna taake speed kam na ho.',
        howItWorks:
          'Legacy code mein docs galat ho sakte hain — sirf code hi sach bolta hai! Characterization test current output record karta hai (even quirks!) taake refactor karte hue koi undocumented edge case accidentally change na ho.',
        exampleTrace: 'Record legacy tax calculation outputs for 50 real invoices -> refactor into clean TS module -> assert 50/50 exact match!',
      },
    ],
    misconceptions: [
      {
        myth: 'Purana messy codebase hamesha scratch se delete karke naya likhna faster hota hai.',
        truth: 'Joel Spolsky’s famous rule: "Single worst strategic mistake is a ground-up rewrite" — tum saalon mein fix kiye hue hundreds of hidden edge-case bugs wapas create kar dete ho!',
      },
    ],
  },
  SEN405: {
    whyInvented:
      '7th semester mein generalist coding se aage badh kar System Architecture, SOA contracts aur Automated Quality specialization graduation projects aur industry interviews ke liye zaroori hoti hai.',
    underTheHood:
      'Real systems mein har design choice trade-offs ka triangle hota hai (CAP / Latency vs Consistency / Coupling vs Simplicity). Elective track tumhe un trade-offs ko numbers aur formal patterns se evaluate karna sikhata hai — detailed technical mechanics **16 Electives Lab** mein har elective ke andar diye gaye hain!',
    stepByStepTrace: `[Requirement] -> [Evaluate Trade-off: Latency vs Consistency vs Coupling] -> [Select Pattern from Electives Lab]`,
    concepts: [
      {
        name: 'Architectural Trade-Off Analysis (No Silver Bullet)',
        mentalModel: 'Sports car tez chalti hai par 10 logon ka saman nahi le ja sakti; Truck saman le jata hai par race nahi jeet-ta.',
        howItWorks:
          'Senior engineers "Best framework" nahi bolte — woh bolte hain "Is constraint mein X best hai kyunki Y trade-off acceptable hai." Electives Lab mein SOA, Architecture, SQA aur Design Patterns ke exact internal trade-offs dekho.',
        exampleTrace: 'Microservices give team autonomy (+) at the cost of network latency & distributed tracing complexity (-).',
      },
    ],
    misconceptions: [
      {
        myth: 'Koi ek architecture ya framework har project ke liye best hota hai.',
        truth: 'Har architectural decision context-dependent trade-off hota hai.',
      },
    ],
  },
  SEN407: {
    whyInvented:
      'Enterprise systems mein transactional safety (OLTP) aur analytical reporting (OLAP) ek hi database layout par load collide karte hain, aur AI-speed coding mein subtle security flaws chup jaate hain.',
    underTheHood:
      'OLTP tables row-oriented (`InnoDB 16KB pages`) hoti hain taake 1 order row milliseconds mein update ho. Analytical queries millions of rows par sirf 2 columns (`date`, `amount`) sum karti hain — **Columnar Storage / Pre-Aggregated Rollups / Star Schema** I/O 50x kam kar dete hain! Saath hi **SAST AST Analysis** bina app run kiye taint flow (`User Input -> Sink`) trace karke vulnerabilities pakarta hai.',
    stepByStepTrace: `[OLTP Row Store]: [id, name, email, address, bio, total...] -> Reads ALL columns even for SUM(total)!
[OLAP / Rollup]:  [date_key, total_paisas] -> Compact sequential scan -> 50x faster Analytics!`,
    concepts: [
      {
        name: 'Row Store (OLTP) vs Analytical Rollups / Columnar (OLAP)',
        mentalModel: 'Daily Register mein ek customer ki poori row ek saath likhi hoti hai; Annual Audit sirf "Date + Amount" column upar se neeche jorta hai.',
        howItWorks:
          'Agar Analytics Dashboard live transactional table par heavy `GROUP BY` chalaye toh lock contention aur buffer pool eviction se live checkout slow ho jata hai. Pre-computed rollups ya read replicas dono workloads isolate karte hain.',
        exampleTrace: 'Cron/Trigger updates `daily_revenue_summary` -> Dashboard queries 365 rows instead of 5,000,000!',
      },
    ],
    misconceptions: [
      {
        myth: 'Same `orders` table par live analytics charts chalana har scale par fine rehta hai.',
        truth: '100K+ rows par heavy aggregations Buffer Pool pollute karke live customer checkouts ko throttle kar deti hain.',
      },
    ],
  },
  SEN409: {
    whyInvented:
      'Courses alag-alag concepts parhate hain; Final Year Project-I poore 4 saal ke SRE, HCI, Architecture, Database aur SE planning ko EK coherent real-world system mein synthesize karne ka capstone milestone hai.',
    underTheHood:
      'Strong FYP-I architecture 4 synchronized artifacts par khadi hoti hai: (1) **Bounded Problem & Measurable NFRs** (exact target metrics), (2) **System Architecture & Trust Boundaries** (client, API gateway/auth, services, storage), (3) **Normalized ERD with Indexing Strategy** (query patterns pehle design karo, phir indexes!), (4) **Vertical Slice Prototype** (UI se real DB tak 1 complete end-to-end working flow, NOT just static Figma!).',
    stepByStepTrace: `[Horizontal Fake Progress]: 10 static UI screens with hardcoded JSON (0% backend working!)
[Vertical Engineering Slice]: Auth + 1 Core CRUD + Real DB + Error State + Test -> Prove Architecture Early!`,
    concepts: [
      {
        name: 'Vertical Slice Prototyping ("Tracer Bullet" Method)',
        mentalModel: 'Pehle poori building ka sirf ground floor aur plumbing/wiring complete karke check karna ke paani aur bijli sahi chal rahi hai.',
        howItWorks:
          'Horizontal approach (pehle 2 mahine sirf UI, phir API, phir DB) aakhri hafte integration hell laata hai! Vertical Slice Week 1 mein hi UI -> API -> Auth -> SQL DB end-to-end connect karke deployment aur schema risks khatam kar deta hai.',
        exampleTrace: 'FYP-I MVP: Login -> Create Record -> Persist in SQL -> Render Live List -> Deployed on Staging!',
      },
    ],
    misconceptions: [
      {
        myth: 'FYP-I mein sirf Word document aur static UI screens dikhana kaafi hota hai.',
        truth: 'Working vertical slice + normalized ERD + clear architectural tradeoffs jury ko 10x zyada impress aur fail-safe banate hain.',
      },
    ],
  },
  SEN402: {
    whyInvented:
      '8th semester specialization graduation se pehle engineers ko domain-level architectural reasoning aur production verification habits mein transition karta hai.',
    underTheHood:
      'Junior coder syntax fix karta hai; **Graduating Software Engineer** system ke **Failure Modes, Latency Budgets, Security Boundaries aur Maintainability Cost** ko pehle predict karta hai! Is slot ke exact specialized subjects (Verification, Methodologies, Architecture, SOA) **16 Electives Lab** mein deep-dive kiye gaye hain.',
    stepByStepTrace: `[Junior Lens]: "Code runs on my laptop -> Done!"
[Engineer Lens]: "Build passes + Edge cases tested + AuthZ enforced + P95 fast + Clean rollback plan -> Done!"`,
    concepts: [
      {
        name: 'Production Readiness Mental Checklist',
        mentalModel: 'Airplane takeoff se pehle pilot memory par trust nahi karta — structured pre-flight checklist chalata hai.',
        howItWorks:
          'Har feature merge se pehle 5 dimensions check hoti hain: Correctness (boundary tests), Security (AuthN/AuthZ/Input validation), Performance (queries/bundles), Observability (logs/error UI), aur Maintainability (clean modular diff).',
        exampleTrace: 'Run `npm run build` + test empty/error/offline states + review `git diff` before every deploy!',
      },
    ],
    misconceptions: [
      {
        myth: 'Graduation ke din ke baad learning khatam ho jati hai.',
        truth: 'BS-SE fundamentals permanent foundation dete hain jis par har naya framework (React 19, Next 15, AI agents) weeks mein seekha ja sakta hai.',
      },
    ],
  },
  SEN404: {
    whyInvented:
      'Capstone Elective V interactive real-time domains (Game Loops, Data Mining, Security Assessment) ko core SE ke saath blend karke creative systems thinking build karta hai.',
    underTheHood:
      'Real-time interactive systems (60Hz/120Hz displays, audio/animation engines) browser ke **VSync 16.67ms frame budget** mein kaam karte hain: JS execution + Style + Layout + Paint + Composite sab mil kar <16ms lena chahiye, warna frame drop ("jank") dikhta hai! `requestAnimationFrame` + `deltaTime` integration aur off-React mutable refs (`useRef`) is budget ko preserve karte hain.',
    stepByStepTrace: `60Hz Monitor = 16.6ms per frame budget!
  [Input] -> [Update state * dt (1ms)] -> [GPU Transform (2ms)] -> Frame hits VSync cleanly!`,
    concepts: [
      {
        name: '16.6ms Frame Budget & Decoupling Animation from React State',
        mentalModel: 'Har frame par poore kamre ka furniture dobara paint karne ke bajaye sirf GPU layer slide karna.',
        howItWorks:
          'Har mouse/scroll pixel par `setState()` React Fiber reconciliation run karwata hai. `requestAnimationFrame` + direct DOM `style.transform` via `useRef` animation ko React render cycle se bypass karke buttery 60–120fps deta hai.',
        exampleTrace: 'Store drag coordinates in `useRef`, commit to React `useState` only on `onPointerUp`!',
      },
    ],
    misconceptions: [
      {
        myth: 'Smooth animations sirf faster CPU/GPU hardware se aati hain.',
        truth: 'Layout thrashing (`offsetHeight` read followed by `style.top` write in loop!) high-end laptops par bhi frame drops laata hai.',
      },
    ],
  },
  SEN406: {
    whyInvented:
      'Prototypes happy-path par chalte hain; Production Systems adversarial inputs, network outages, concurrent writes aur external scrutiny ke samne khade rehte hain. FYP-II engineering rigor ko end-to-end verify karta hai.',
    underTheHood:
      'Production deployment mein **Twelve-Factor App** mechanics lagte hain: (1) Config/Secrets in Environment (zero hardcoded creds), (2) Build-Release-Run separation (`vite build` immutable bundle), (3) Stateless processes (session/data in DB/Redis/localStorage, RAM mein nahi!), (4) Graceful failure modes + Error Boundaries + Offline caching.',
    stepByStepTrace: `[Git Commit] -> [Immutable Build (vite build)] -> [Env Config Injected] -> [HTTPS + SW Offline + Monitoring]`,
    concepts: [
      {
        name: 'Twelve-Factor Statelessness & Config Separation',
        mentalModel: 'Same compiled app bundle bina code badle Staging aur Production dono par sirf `.env` variables change karke chal sake.',
        howItWorks:
          'Agar API URLs ya DB passwords code mein hardcoded hon, toh dev vs prod switching buggy hoti hai. Strict `import.meta.env` / `process.env` separation aur stateless request handling horizontal scaling easy banati hai.',
        exampleTrace: 'Degree2Dev uses relative `base: "./"` so exact same build runs on localhost, GitHub Pages, AND Vercel!',
      },
    ],
    misconceptions: [
      {
        myth: 'Viva mein sirf happy-path demo chal jaye toh engineering complete hai.',
        truth: 'Examiners aur real users hamesha invalid inputs, slow/offline networks aur edge boundaries test karte hain — defensive hardening zaroori hai.',
      },
    ],
  },
  SEN408: {
    whyInvented:
      'Technical competence bina market positioning aur continuous learning system ke invisible reh jati hai. Final University Elective graduates ko independent builders, problem solvers aur effective career communicators banata hai.',
    underTheHood:
      'Hiring aur freelancing **High-Trust Signal Filtering** par chalti hai: recruiters ke paas 100s of generic CVs aati hain jahan sab ne same buzzwords likhe hote hain. Live deployed HTTPS projects + clean Git architecture + concise **Technical Storytelling (Problem -> Constraints -> Architecture -> Measurable Result)** asymmetric proof banate hain jo resume screen bypass karwata hai.',
    stepByStepTrace: `[Generic CV]: "Knows React, PHP, SE" (Invisible noise!)
[High-Signal Proof]: Live Deployed PWAs (BolEnglish + Degree2Dev) + GitHub Code + Clear Architecture Defense -> Interviews!`,
    concepts: [
      {
        name: 'T-Shaped Engineer Profile (Depth + Breadth)',
        mentalModel: 'Ek vertical deep pillar (Full-Stack Web/CMS) + horizontal broad literacy across CS/SE (OS, DB, Networks, Security, AI).',
        howItWorks:
          'Depth tumhe Day-1 productive banati hai; Breadth (SMIU ke 42 courses!) tumhe debugging, architecture aur new tech adapt karne mein unstoppable banati hai.',
        exampleTrace: 'Deep Stack: React/Next/TS/WP/PHP + Broad Base: DSA, SQL, HTTP/Security, SE Process!',
      },
    ],
    misconceptions: [
      {
        myth: 'Pehle 100% sab kuch seekh loonga tabhi apply karunga.',
        truth: 'Software engineering infinite hai — core fundamentals + 2–3 shipped live projects ke saath apply karo aur real problems par seekhte jao!',
      },
    ],
  },
};
