export const COURSES_SEM_3_4 = [
  {
    code: 'CSC102',
    title: 'Data Structures & Algorithms',
    semester: 3,
    credits: '3-1',
    preReq: 'CSC104 (CS104)',
    category: 'CS & Systems',
    tagline: 'Data ko smartly store aur fast search/sort karne ka ilm — Big-O, Arrays, HashMaps, Stacks, Queues, Trees & Graphs.',
    cvLink: 'React state lookup optimization, Debounced search, Undo/Redo Stacks & Feed algorithms',
    realityCheck:
      'Interviewers ka favourite filter course! Lekin sirf LeetCode pass karne ke liye nahi — jab tumhare Analytics Dashboard mein 50,000 rows lag kar rahi hon aur nested `.find()` inside `.map()` page freeze kar de (`O(n^2)`), tab ek HashMap (`new Map()`, `O(n)`) 8 seconds ko 4 milliseconds mein badal deta hai!',
    whatYouActuallyLearned: [
      'Time & Space Complexity (Big-O): O(1), O(log n), O(n), O(n log n), O(n^2)',
      'Linear Structures: Arrays, Linked Lists, Stacks (LIFO - Browser History / Undo), Queues (FIFO - API Job Queues)',
      'HashMaps / Sets: O(1) instant lookup (dictionaries, caching, deduplication)',
      'Trees & Graphs: Binary Search Trees, Heaps (Priority Queue), BFS/DFS (nested categories, DOM tree, shortest path)',
      'Searching & Sorting: Binary Search, Merge Sort, Quick Sort',
    ],
    story: {
      title: 'Kahani: Dashboard Freeze Bug — 12 Seconds Se 3 Milliseconds Ka Safar!',
      narrative:
        'Ebad ke Analytics Dashboard mein 10,000 orders aur 3,000 customers aaye. Junior code har order ke liye `customers.find(c => c.id === order.customerId)` chala raha tha. 10,000 × 3,000 = 3 Crore comparisons — browser tab "Page Unresponsive" dikha kar hang ho jata! Senior ne bas `customers` ko pehle ek `Map` (Hash Table) mein dala (`O(n)`) aur phir har order ke liye `customerMap.get(order.customerId)` (`O(1)`) call kiya. Total operations 3 Crore se gir kar 13,000 par aa gaye — screen 3ms mein render hui! Yeh DSA ki asli taqat hai.',
    },
    situations: [
      {
        situation: 'React dashboard mein do bade arrays (Orders + Users ya Products + Categories) join karne par UI lag kar raha hai.',
        whatHappens: 'Nested loop (`array.map` ke andar `otherArray.find`) O(n*m) quadratic complexity banata hai.',
        solution: 'Ek lookup Map (`new Map(users.map(u => [u.id, u]))`) banao — total runtime O(n + m) linear ho jayega!',
      },
      {
        situation: 'WordPress ya React app mein unlimited depth wali Nested Categories / Comments tree render karni hai.',
        whatHappens: 'Hardcoded 2-level loops fail ho jate hain jab level 3 ya 4 aa jaye.',
        solution: 'Flat list ko Parent-ID HashMap se Tree mein convert karo (O(n)) aur Recursive DFS component se kisi bhi depth tak render karo.',
      },
    ],
    examples: [
      {
        title: 'Example 1: O(n^2) Slow Join vs O(n) HashMap Join (Production React/Node)',
        language: 'javascript',
        explanation: 'Real interview & dashboard killer pattern:',
        code: `// BAD: O(n * m) — 10,000 orders x 5,000 users = 50,000,000 ops!
const slowJoined = orders.map((o) => ({
  ...o,
  customer: users.find((u) => u.id === o.userId),
}));

// GOOD: O(n + m) — Sirf 15,000 ops!
const userById = new Map(users.map((u) => [u.id, u]));
const fastJoined = orders.map((o) => ({
  ...o,
  customer: userById.get(o.userId) ?? null,
}));`,
      },
      {
        title: 'Example 2: Stack (Undo/Redo) & Queue (Toast Notifications)',
        language: 'javascript',
        explanation: 'Stack = LIFO (last in, first out). Queue = FIFO (first in, first out):',
        code: `// Stack for Undo History (LIFO)
const historyStack = [];
historyStack.push({ text: "v1" });
historyStack.push({ text: "v2" });
const lastState = historyStack.pop(); // returns "v2"

// Queue for sequential Notification / API Jobs (FIFO)
const jobQueue = [];
jobQueue.push("Send Email #1");
jobQueue.push("Send Email #2");
const nextJob = jobQueue.shift(); // returns "Send Email #1"`,
      },
    ],
    interviewPrep: [
      {
        q: 'Array aur HashMap (Object/Map) mein kab kaunsa choose karoge?',
        weakAnswer: 'Array simple hai aur Map key-value hai.',
        strongAnswer: 'Ordered lists, index access ya sequential iteration ke liye Array use karte hain. Jab ID/slug se baar-baar search, deduplication ya caching karni ho toh HashMap/Set O(1) average lookup deta hai instead of Array ke O(n) linear scan.',
      },
      {
        q: 'BFS aur DFS mein kya farq hai aur real web engineering mein kahan lagte hain?',
        weakAnswer: 'BFS level by level aur DFS depth mein jata hai.',
        strongAnswer: 'BFS Queue use karta hai aur shortest unweighted path ya level-by-level UI rendering/sitemap crawling ke liye best hai. DFS Stack/Recursion use karta hai aur nested DOM trees, React component hierarchies, ya cycle detection (circular dependencies) mein use hota hai.',
      },
    ],
    quiz: [
      {
        q: '10,000 items ke array par `.find()` chalana inside a `.map()` of 10,000 items kis time complexity ka bug hai?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
        answerIndex: 3,
        explanation: 'Har iteration par poora inner array scan hone se quadratic O(n^2) complexity banti hai jo browser freeze kar sakti hai.',
      },
      {
        q: 'Browser ka "Back" button aur Code Editor ka "Ctrl+Z Undo" kis Data Structure par kaam karte hain?',
        options: ['Queue (FIFO)', 'Stack (LIFO)', 'Min-Heap', 'Linked Graph'],
        answerIndex: 1,
        explanation: 'Sabse aakhri action sabse pehle reverse/pop hota hai — yeh Stack (Last-In, First-Out) hai.',
      },
    ],
  },
  {
    code: 'SEN201',
    title: 'Software Requirements Engineering',
    semester: 3,
    credits: '3-0',
    preReq: 'SEN102',
    category: 'Core SE',
    tagline: 'Code likhne se pehle EXACT samajhna ke kya banana hai, kiske liye banana hai, aur "Done" kaisa dikhega.',
    cvLink: 'Client discovery, Scope control, User Stories, Acceptance Criteria & AI Prompt Specs',
    realityCheck:
      'Freelancing aur agencies mein 70% projects "coding fail" hone se nahi, **Scope Creep aur Unclear Requirements** se barbad hote hain! Aur AI coding tools (Cursor, Claude, Kiro) ke daur mein SRE sabse valuable skill ban gayi hai — kyunki Kiro/Claude ko clear Spec doge toh 10x perfect code niklega!',
    whatYouActuallyLearned: [
      'Requirements Elicitation: Interviews, Workshops, Prototyping, Observation (client jo bolta hai vs jo usay chahiye)',
      'Functional Requirements (System kya karega) vs Non-Functional Requirements (Speed, Security, Uptime, Accessibility)',
      'SRS Document & User Stories: "As a [role], I want [action], so that [benefit]" + Acceptance Criteria (Given/When/Then)',
      'Traceability Matrix, Prioritization (MoSCoW) aur Scope Creep control',
    ],
    story: {
      title: 'Kahani: "Simple Search Bar Bana Do" — Jisne 2 Ghante Ka Kaam 2 Hafte Ka Jhagra Bana Diya!',
      narrative:
        'Client ne bola: "Store par bas ek search bar laga do." Ebad ne title matching search bana di. Client bharak gaya: "SKU code se search kyun nahi hota? Typo tolerance kahan hai? Out-of-stock niche kyun nahi jaate? Aur load time 200ms se kam hona chahiye!" Galti kiski thi? Requirement Elicitation miss hui! Agar pehle hi 5-minute Acceptance Criteria likh kar approve karwa lete — SKU + Title search (Functional), <300ms response & debouncing (Non-Functional), out-of-scope: AI semantic search — toh na free ka kaam karna parta na client naraz hota.',
    },
    situations: [
      {
        situation: 'Freelance client har hafte bole: "Bas yeh chota sa button aur add kar do, 5 minute ka kaam hai."',
        whatHappens: 'Scope creep se budget khatam ho jata hai aur project kabhi finish nahi hota.',
        solution: 'MoSCoW + Change Request rule lagao: "Yeh new requirement original SRS/Scope mein nahi hai; isay Phase 2 backlog mein daal kar separate estimate de deta hoon."',
      },
      {
        situation: 'Kiro / Cursor / Claude AI ko feature banane bolna hai.',
        whatHappens: 'Vague prompt ("make a dashboard") se AI random unusable code banata hai.',
        solution: 'SRE style User Story + Functional/Non-Functional constraints + Edge Cases likho — AI bilkul senior engineer jaisa code dega!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Functional vs Non-Functional Requirements (Real Checkout)',
        language: 'markdown',
        explanation: 'Functional = Feature ("Kya"), Non-Functional = Quality Constraint ("Kitna Fast/Safe"):',
        code: `FUNCTIONAL REQUIREMENTS (FR):
- FR-1: User can apply 1 active promo code per order.
- FR-2: System deducts inventory stock atomically upon confirmed order.

NON-FUNCTIONAL REQUIREMENTS (NFR):
- Performance: Checkout API P95 latency <= 400ms under 500 concurrent users.
- Security: Card tokens handled via PCI-compliant iframe; zero card numbers in DB.
- Availability: 99.9% uptime during Eid sale peak; graceful fallback to COD.
- Usability: Checkout completable in <= 3 mobile screens.`,
      },
      {
        title: 'Example 2: Agile User Story + Given/When/Then Acceptance Criteria',
        language: 'text',
        explanation: 'QA aur Developer dono ke liye zero-doubt contract:',
        code: `Story: As a returning customer, I want to reorder my past order in 1 click so I save time.
Acceptance Criteria:
- GIVEN user is logged in and views Past Orders
- WHEN user clicks "Reorder" and all items are in stock
- THEN cart populates with those items at CURRENT live prices (not old prices!)
- AND if an item is out of stock, display a clear warning badge for that item.`,
      },
    ],
    interviewPrep: [
      {
        q: 'Functional aur Non-Functional Requirements mein kya farq hai? Examples do.',
        weakAnswer: 'Functional code hota hai aur non-functional extra cheezein.',
        strongAnswer: 'Functional requirements batate hain system KYA behavior karega (e.g., login with OTP, export CSV). Non-functional requirements system ki QUALITY constraints define karte hain (e.g., latency < 300ms, WCAG AA accessibility, 99.9% uptime, OWASP security). NFRs hi architecture decisions drive karte hain!',
      },
    ],
    quiz: [
      {
        q: '"System must handle 10,000 concurrent requests with response time under 300ms" kis type ki requirement hai?',
        options: [
          'Functional Requirement',
          'Non-Functional Requirement (Performance)',
          'Database Schema',
          'UI Color Theme',
        ],
        answerIndex: 1,
        explanation: 'Speed, scalability, security aur reliability Non-Functional Requirements (quality attributes) kehlate hain.',
      },
      {
        q: 'MoSCoW prioritization mein "M" aur "W" ka kya matlab hai?',
        options: [
          'Must-have aur Won’t-have (for now)',
          'Main aur Wait',
          'Model aur Window',
          'Manual aur Weekly',
        ],
        answerIndex: 0,
        explanation: 'Must-have, Should-have, Could-have, Won’t-have (this release) — MVP scope control ke liye use hota hai.',
      },
    ],
  },
  {
    code: 'SEN203',
    title: 'Human Computer Interaction',
    semester: 3,
    credits: '3-0',
    preReq: 'SEN102',
    category: 'Core SE',
    tagline: 'Insani dimagh aur aankhon ke mutabiq intuitive UI banana — Nielsen Heuristics, Fitts’s Law & Accessibility.',
    cvLink: 'React/Tailwind UX, Mobile thumb zones, WCAG Accessibility & Micro-interactions',
    realityCheck:
      'Agar tum Frontend / React / WordPress developer ho, toh HCI tumhari SUPERPOWER hai! Aam developer CSS colors lagata hai; HCI samajhne wala developer **Nielsen’s 10 Usability Heuristics, Fitts’s Law, Hick’s Law aur Accessibility (WCAG)** lagata hai taake user bina manual parhe khud app chala sake!',
    whatYouActuallyLearned: [
      'Nielsen’s 10 Usability Heuristics: Visibility of system status (loaders!), Error prevention, Consistency, Undo/Recovery',
      'Fitts’s Law: Target jitna bada aur thumb ke qareeb hoga, click utna fast aur accurate hoga (44px+ mobile buttons!)',
      'Hick’s Law: Options jitne zyada honge, decision lene mein utna time lagega',
      'Accessibility (a11y): Keyboard navigation, color contrast, screen-reader `aria-label`, semantic HTML',
    ],
    story: {
      title: 'Kahani: "Delete Account" Button Submit Ke Bilkul Saath Tha — Aur 20 Customers Ka Data Ur Gaya!',
      narrative:
        'Ek admin panel mein "Save Changes" aur "Delete User" dono ek hi size ke blue buttons side-by-side lage the, aur confirmation modal bhi nahi tha! Ek receptionist ne galti se "Delete" daba diya. HCI ke 2 rules toot rahe the: (1) Error Prevention (destructive action ko door rakho, red warning color do, aur confirmation modal lo), aur (2) Visibility of System Status (save ke baad koi toast feedback nahi tha toh log 3 baar dabate the). Sirf HCI heuristics fix karne se support tickets 80% gir gaye!',
    },
    situations: [
      {
        situation: 'User "Pay Now" dabata hai lekin network slow hai — screen par kuch hilta hi nahi 3 seconds tak.',
        whatHappens: 'User ko lagta hai click kaam nahi kiya, woh 4 baar aur tap karta hai = duplicate charges!',
        solution: 'Heuristic #1 (Visibility of System Status): Turant button disable karo aur spinner + "Processing payment..." dikhao!',
      },
      {
        situation: 'Mobile par bottom navigation ya action buttons itne chote aur corners mein hain ke angutha pahunchta hi nahi.',
        whatHappens: 'Mis-taps aur high bounce rate.',
        solution: 'Fitts’s Law apply karo: Minimum 44x44px touch targets (`min-h-11`), aur primary actions bottom thumb zone mein rakho (jaisa BolEnglish aur Degree2Dev karta hai!).',
      },
    ],
    examples: [
      {
        title: 'Example 1: HCI Principles Applied Directly in React + Tailwind',
        language: 'jsx',
        explanation: 'Dekho kaise Fitts’s Law + System Status + Error Prevention ek component mein dikhte hain:',
        code: `<button
  type="button"
  disabled={isDeleting}
  onClick={() => setConfirmModalOpen(true)} // Error Prevention!
  aria-label="Delete selected project"       // Accessibility (WCAG)
  className="min-h-11 px-4 rounded-xl bg-rose-600 text-white font-bold
             hover:bg-rose-700 disabled:opacity-50 focus-visible:ring-2"
>
  {isDeleting ? "Deleting..." : "Delete Project"} {/* System Status */}
</button>`,
      },
    ],
    interviewPrep: [
      {
        q: 'Fitts’s Law aur Hick’s Law UI design mein kya kehte hain?',
        weakAnswer: 'Buttons bade hone chahiye aur menus chote.',
        strongAnswer: 'Fitts’s Law kehta hai target acquire karne ka time distance aur target size par depend karta hai — isliye mobile CTAs minimum 44px aur thumb-zone mein hone chahiye. Hick’s Law kehta hai choices badhne se decision time logarithmically badhta hai — isliye dashboards mein filters group karo aur unnecessary choices hide rakho.',
      },
    ],
    quiz: [
      {
        q: 'Form submit par spinner aur "Saving..." text dikhana Nielsen ke kis Usability Heuristic ki example hai?',
        options: [
          'Aesthetic & Minimalist Design',
          'Visibility of System Status',
          'Flexibility & Efficiency',
          'Database Normalization',
        ],
        answerIndex: 1,
        explanation: 'System ko hamesha timely feedback ke through batana chahiye ke andar kya ho raha hai.',
      },
      {
        q: 'Destructive action ("Delete Account") se pehle confirmation dialog puchna kya kehlata hai?',
        options: ['Error Prevention', 'Hick’s Law', 'Pagination', 'Lazy Loading'],
        answerIndex: 0,
        explanation: 'Accidental irreversible mistakes ko hone se pehle rokna Error Prevention hai.',
      },
    ],
  },
  {
    code: 'MAT106',
    title: 'Probability and Statistics',
    semester: 3,
    credits: '3-0',
    preReq: 'None',
    category: 'Math & Science',
    tagline: 'Uncertainty aur Data se sahi faislay lena: Mean vs Median (P95!), A/B Testing, Variance & Bayes.',
    cvLink: 'Analytics Dashboards, P95 API Latency, A/B Conversion Tests & AI Confidence',
    realityCheck:
      'Agar tum Analytics Dashboard banate ho ya backend speed measure karte ho aur sirf `Average` (Mean) dikhate ho, toh tumhara dashboard JHOOTH bol raha ho sakta hai! Kyunki ek billionaire kamre mein aa jaye toh sabka "average income" croreon mein dikhega — jabke **Median & P95** sach batate hain! Aur E-commerce mein kaunsa checkout design zyada bikta hai yeh **A/B Testing (Hypothesis Testing)** se decide hota hai!',
    whatYouActuallyLearned: [
      'Descriptive Stats: Mean vs Median vs Mode, Standard Deviation (consistency vs wild spikes)',
      'Percentiles (P50, P95, P99): Real API latency SLA monitoring',
      'Probability & Bayes Theorem: Spam filters, Fraud detection, False Positives vs False Negatives',
      'Hypothesis Testing & A/B Tests: Statistical significance (p-value) — luck vs real improvement',
    ],
    story: {
      title: 'Kahani: "Average Load Time 200ms Hai, Phir Bhi Users Kyun Gaaliyan De Rahe Hain?"',
      narrative:
        'Dashboard par average API time 200ms dikh raha tha. Ebad ne jab histogram aur P95/P99 calculate kiya toh shock lag gaya: 90% requests 50ms mein chal rahi thin (cache hit!), lekin baqi 10% un-cached requests **4,500ms (4.5 seconds)** le rahi thin! Average mein woh 4.5s chup gaya, lekin har 10th customer frustrated ho raha tha. Jab se P95 latency track karna shuru kiya, real user pain samne aaya!',
    },
    situations: [
      {
        situation: 'Analytics Dashboard mein API response time ya Order value summarize karni hai jisme kuch extreme outliers hain.',
        whatHappens: 'Mean (Average) skew ho kar galat business picture dikhata hai.',
        solution: 'Median (P50) aur 95th Percentile (P95) calculate karo — outliers tumhare metrics ko jhoota nahi bana payenge.',
      },
      {
        situation: 'Client ne Button Blue se Green kiya aur 2 din mein 55% vs 50% conversion dekh kar bolta hai "Green jeet gaya!" (only 20 visitors!).',
        whatHappens: 'Chote sample size mein random noise par poori website badal di jati hai.',
        solution: 'Sample size aur Statistical Significance samjhao: kam data par variance high hota hai; A/B test ko sufficient sample size tak chalao.',
      },
    ],
    examples: [
      {
        title: 'Example 1: P50 / P95 Latency Calculator for Analytics Dashboards',
        language: 'javascript',
        explanation: 'Mean kyun dhoka deta hai aur Percentile sach kaise dikhata hai:',
        code: `const latenciesMs = [40, 45, 50, 52, 48, 55, 60, 42, 38, 4200];

const mean = latenciesMs.reduce((a, b) => a + b, 0) / latenciesMs.length;
// Mean = 467ms (Looks kinda okay-ish? No, hides the 4.2s disaster OR skews normal 48ms!)

const sorted = [...latenciesMs].sort((a, b) => a - b);
const p50 = sorted[Math.floor(sorted.length * 0.5)];  // ~50ms (typical user)
const p95 = sorted[Math.floor(sorted.length * 0.95)]; // 4200ms (worst 5% pain!)`,
      },
    ],
    interviewPrep: [
      {
        q: 'System monitoring mein Average ke bajaye P95 / P99 latency kyun dekhte hain?',
        weakAnswer: 'P95 modern metric hai.',
        strongAnswer: 'Average extreme slow requests (tail latency) ko hide kar deta hai. Agar 95% fast hon aur 5% users ko 5-second hang mile, toh high-value checkout pages fail hote hain — P95/P99 exactly woh worst-case real experience pakarta hai.',
      },
    ],
    quiz: [
      {
        q: 'Agar 9 requests 50ms lein aur 1 request 5,000ms le, toh kaunsa metric normal user experience accurately batayega?',
        options: ['Mean', 'Median (P50)', 'Sum', 'Range'],
        answerIndex: 1,
        explanation: 'Median outliers se affect nahi hota, jabke P95/P99 tail spikes pakarte hain.',
      },
    ],
  },
  {
    code: 'SEN2055',
    title: 'University Elective – II (Interdisciplinary Context)',
    semester: 3,
    credits: '3-0',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: 'Domain literacy & cross-functional awareness: Accounting/Finance, Organizational Behavior ya Communication Ethics.',
    cvLink: 'WooCommerce Tax/Ledger logic, SaaS Billing & Team dynamics',
    realityCheck:
      'SMIU course code `SEN2055` second University Elective slot hai. Jab tum e-commerce, ERP, CRM ya fintech banate ho, toh sirf `float` ya `number` likh dene se kaam nahi chalta — Financial Accounting (Debit/Credit, tax rounding in integer paisas/cents!) aur Organizational Behavior (team hierarchy, approval flows) jaise domains aane zaroori hain!',
    whatYouActuallyLearned: [
      'Financial & Domain Rules: Kyun money calculation floating-point `0.1 + 0.2 === 0.30000000000000004` mein nahi, integer cents/paisas mein hoti hai!',
      'Organizational Workflows: Approvals, Audits, Ledger immutability (record delete nahi, reversal entry banti hai)',
      'Cross-domain vocabulary: Stakeholders ki language mein baat karna',
    ],
    story: {
      title: 'Kahani: `0.1 + 0.2` Floating Point Bug Ne Monthly Invoice Balance Fail Kar Diya!',
      narrative:
        'Ek SaaS billing app mein developer ne prices JS `float` mein add kiye aur `total === expectedTotal` check kiya. Tax aur discounts jodne par `999.9999999999999 !== 1000` aa gaya aur payment reconciliation fail ho gayi! Finance/Accounting domain ki samajh wale engineer ne turant integer smallest unit (paisas / cents: `100000` instead of `1000.00`) aur immutable ledger entries lagayin — zero rounding mismatch!',
    },
    situations: [
      {
        situation: 'WooCommerce ya custom SaaS mein customer refund karta hai — developer order row DB se `DELETE` karne laga hai!',
        whatHappens: 'Audit trail aur financial history permanently tabah ho jati hai.',
        solution: 'Accounting/Domain rule: Financial records kabhi hard-delete nahi hote! Status `refunded` + negative credit-note/ledger entry banti hai.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Safe Money Math (Integer Cents/Paisas Pattern)',
        language: 'javascript',
        explanation: 'Kabhi bhi JavaScript floats par direct money calculate mat karo:',
        code: `// BAD: Binary floating-point error!
console.log(0.1 + 0.2); // 0.30000000000000004

// GOOD: Store money in integer cents/paisas
const pricePaisas = 19950; // Rs. 199.50
const taxPaisas = Math.round(pricePaisas * 0.17);
const totalPaisas = pricePaisas + taxPaisas;
const displayPkr = (totalPaisas / 100).toFixed(2);`,
      },
    ],
    interviewPrep: [
      {
        q: 'Database aur code mein paison (currency) ko float/double mein kyun nahi store karte?',
        weakAnswer: 'Decimal points lambe ho jaate hain.',
        strongAnswer: 'IEEE-754 binary floating-point decimals exact represent nahi kar sakta (`0.1 + 0.2 !== 0.3`), jisse financial rounding drift aata hai. Production systems SQL `DECIMAL(12,2)` ya integer minor units (cents/paisas) use karte hain.',
      },
    ],
    quiz: [
      {
        q: 'E-commerce aur Fintech apps mein financial values store karne ka safest tareeqa kaunsa hai?',
        options: [
          'JavaScript binary float directly',
          'Integer minor units (cents/paisas) ya SQL DECIMAL',
          'HTML text string bina format ke',
          'Math.random()',
        ],
        answerIndex: 1,
        explanation: 'Integer cents/paisas aur fixed-point DECIMAL rounding errors eliminate karte hain.',
      },
    ],
  },
  {
    code: 'CSC202',
    title: 'Operating Systems',
    semester: 4,
    credits: '3-1',
    preReq: 'CSC102',
    category: 'CS & Systems',
    tagline: 'Machine ke resources ka boss: Processes, Threads, Concurrency, Deadlocks, Virtual Memory & File Systems.',
    cvLink: 'Node.js Event Loop, Async JS, Docker containers, Server RAM/CPU limits & Race Conditions',
    realityCheck:
      'Jab server par do log ek saath akhri iPhone order karein aur dono ko confirm ho jaye (Stock = -1!), ya jab Node.js API ek heavy loop ki wajah se sab users ke liye freeze ho jaye — toh yeh OS ke **Concurrency, Race Conditions, Scheduling aur Memory Management** ke masle hain!',
    whatYouActuallyLearned: [
      'Process (isolated memory) vs Thread (shared memory inside process)',
      'CPU Scheduling (Round Robin, Priority) — kaise 1 CPU 100 apps ek saath chalata lagta hai',
      'Concurrency & Synchronization: Race Conditions, Mutex Locks, Semaphores & Deadlocks',
      'Memory Management: Stack vs Heap, Virtual Memory, Paging, Garbage Collection',
      'I/O & Blocking vs Non-blocking (why Node.js / Nginx handle huge concurrency)',
    ],
    story: {
      title: 'Kahani: Ek Flash Sale, Do Customers, Aur Ek Aakhri Laptop — Stock "-1" Kaise Hua?',
      narrative:
        'Raat 12:00:00.001 par Ali aur Sara dono ne same time "Buy Now" dabaya jab `stock = 1` tha. Thread 1 ne DB/memory se `stock = 1` parha. OS Scheduler ne context switch kiya Thread 2 par — usne bhi `stock = 1` parha! Dono ne check kiya `stock > 0` (TRUE!), dono ne minus 1 kiya aur dono ka order confirm ho gaya! Yeh classic **Race Condition (TOCTOU — Time-of-Check to Time-of-Use)** hai. Fix? Mutual Exclusion (Mutex / DB Atomic Lock: `UPDATE products SET stock = stock - 1 WHERE id = ? AND stock > 0`).',
    },
    situations: [
      {
        situation: 'Node.js/Express API par ek user CSV parse karne ka heavy synchronous loop chalata hai aur baqi sab users ka site hang ho jata hai.',
        whatHappens: 'Node.js single main event-loop thread par chalta hai; CPU-bound blocking task poori queue rok deta hai.',
        solution: 'OS Threads concept use karo: Heavy CPU work ko Worker Threads / Background Job Queue mein bhejo ya streaming async chunks use karo!',
      },
      {
        situation: 'Browser/Node app mein memory continuously badhti ja rahi hai aur tab crash ho jata hai ("Out of Memory").',
        whatHappens: 'Heap memory leak — uncleaned `setInterval`, unclosed event listeners ya growing global cache.',
        solution: 'React `useEffect` cleanup functions (`return () => clearInterval(id)`), WeakMap, aur bounded caches lagao taake Garbage Collector unused heap reclaim kar sake.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Race Condition vs Atomic Operation + Memory Cleanup',
        language: 'javascript',
        explanation: '1) React useEffect leak prevent karna (OS Memory hygiene), 2) Async race guard:',
        code: `// 1. OS Heap Leak Prevention in React
useEffect(() => {
  const controller = new AbortController(); // Cancel stale network request!
  fetch("/api/analytics", { signal: controller.signal })
    .then((r) => r.json())
    .then(setData)
    .catch((err) => {
      if (err.name !== "AbortError") setError(err);
    });

  return () => controller.abort(); // Cleanup on unmount!
}, [filter]);`,
      },
      {
        title: 'Example 2: Deadlock Conditions (4 Conditions Jo Ek Saath Aayein Toh System Freeze)',
        language: 'text',
        explanation: 'Coffman’s 4 Deadlock Conditions — kisi ek ko todo toh deadlock khatam:',
        code: `Thread A holds Lock(Orders) & waits for Lock(Inventory)
Thread B holds Lock(Inventory) & waits for Lock(Orders)
-> Result: Forever Freeze (Deadlock)!

Easy Engineering Fix (Break Circular Wait):
Hamesha locks ek FIXED alphabetical/ID order mein lo:
Dono threads pehle Lock(Inventory) lein, phir Lock(Orders)!`,
      },
    ],
    interviewPrep: [
      {
        q: 'Process aur Thread mein kya farq hai? Browser tabs aur Node.js kaise kaam karte hain?',
        weakAnswer: 'Process bada hota hai aur thread chota.',
        strongAnswer: 'Process ke paas apna isolated virtual address space aur resources hote hain — ek Chrome tab crash ho toh doosra safe rehta hai. Threads ek hi process ke andar rehte hain aur same Heap memory share karte hain, jisse communication fast hoti hai lekin synchronization (locks) zaroori hoti hai.',
      },
      {
        q: 'Race Condition kya hoti hai aur web apps mein kaise dikhti hai?',
        weakAnswer: 'Jab do code fast chalein.',
        strongAnswer: 'Jab output timing/interleaving par depend kare: jaise do concurrent checkouts same stock=1 parh lein, ya React mein fast typing ke dauran purani slow search API response nayi fast response ko overwrite kar de (isliye `AbortController` use karte hain!).',
      },
    ],
    quiz: [
      {
        q: 'React search bar mein user "re" phir "react" type kare aur purani "re" API response baad mein aa kar UI overwrite kar de — yeh kya hai?',
        options: [
          'Syntax Error',
          'Race Condition (solve with AbortController / ignore flag)',
          'Deadlock',
          'SQL Injection',
        ],
        answerIndex: 1,
        explanation: 'Async network responses ki arrival order guaranteed nahi hoti — cleanup mein stale request abort karna zaroori hai.',
      },
      {
        q: 'Deadlock se bachne ka sabse simple practical tareeqa kya hai?',
        options: [
          'RAM double karna',
          'Consistent lock ordering (Circular Wait todna)',
          'Infinite loop lagana',
          'CSS hide karna',
        ],
        answerIndex: 1,
        explanation: 'Agar har process resources ko same global order mein lock kare toh circular wait kabhi ban hi nahi sakta.',
      },
    ],
  },
  {
    code: 'CSC201',
    title: 'Database Systems',
    semester: 4,
    credits: '3-0',
    preReq: 'CSC102',
    category: 'CS & Systems',
    tagline: 'Data ki asli spine: Relational Modeling, Normalization, SQL Joins, Indexes, ACID Transactions & NoSQL tradeoffs.',
    cvLink: 'WordPress MySQL (`wp_posts`, `wp_postmeta`), WooCommerce Orders & Next.js/Postgres Backends',
    realityCheck:
      'UI aur frameworks har 3 saal mein badalte hain, **DATA forever rehta hai!** WordPress, WooCommerce, SaaS dashboards, Fintech — sab DB par khade hain. Agar schema ganda ho, Indexes missing hon, ya N+1 queries lag rahi hon, toh 10,000 users par site ghutne tek deti hai!',
    whatYouActuallyLearned: [
      'ERD Modeling & Keys: Primary Key, Foreign Key, Composite Key, Cardinality (1:1, 1:N, M:N junction tables)',
      'Normalization (1NF, 2NF, 3NF): Duplicate data aur Update/Delete anomalies khatam karna',
      'SQL Mastery: `INNER JOIN`, `LEFT JOIN`, `GROUP BY`, `HAVING`, Subqueries, Aggregations',
      'Performance: B-Tree Indexing (O(log n) vs Full Table Scan O(n)) aur N+1 Query Trap',
      'Transactions (ACID): Atomicity, Consistency, Isolation, Durability',
    ],
    story: {
      title: 'Kahani: WooCommerce Store Jo 20,000 Products Par 14 Seconds Load Lene Laga!',
      narrative:
        'Client ke store mein jab 200 products the toh site makkhan chalti thi. Jab 20,000 products aur 50,000 orders huye, toh Category Filter page 14 seconds mein khulne laga! Ebad ne `EXPLAIN` query chalayi aur dekha: (1) Custom meta query par index missing tha (Full Table Scan!), aur (2) Loop ke andar har product ke liye alag query chal rahi thi (**N+1 Problem**: 1 query products ke liye + 50 queries har product ki image/price ke liye!). Single `JOIN` / eager-loading + Index lagate hi load time 14s se **0.18s** par gir gaya!',
    },
    situations: [
      {
        situation: 'Naya database table design karna hai jahan ek Order mein multiple Products ho sakte hain aur ek Product multiple Orders mein aa sakta hai.',
        whatHappens: 'Log `orders` table mein comma-separated `"12,45,78"` product IDs daal dete hain (1NF violation!).',
        solution: 'Many-to-Many (M:N) relationship ke liye Junction Table (`order_items`: `order_id`, `product_id`, `qty`, `unit_price_snapshot`) banao!',
      },
      {
        situation: 'Bank transfer ya E-commerce order mein paise kat gaye lekin order create hone se pehle server crash ho gaya!',
        whatHappens: 'Partial state corrupt ho jata hai aur customer ke paise phans jate hain.',
        solution: 'SQL `BEGIN TRANSACTION ... COMMIT / ROLLBACK` (ACID Atomicity) use karo: ya toh dono operations succeed honge ya kuch bhi save nahi hoga!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Normalized E-Commerce Schema + High-Speed JOIN Query',
        language: 'sql',
        explanation: 'Order ke waqt `unit_price` snapshot save karna zaroori hai warna baad mein product price badalne par purani invoices change ho jayengi!',
        code: `CREATE TABLE customers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  customer_id INT NOT NULL,
  total_paisas INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_orders_customer (customer_id), -- Fast lookup!
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- Fast Analytical Query (No N+1!)
SELECT c.email, COUNT(o.id) AS total_orders, SUM(o.total_paisas) AS lifetime_spend
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.email
HAVING total_orders > 0;`,
      },
      {
        title: 'Example 2: ACID Transaction in PHP PDO (Safe Checkout)',
        language: 'php',
        explanation: 'Stock deduction aur order creation hamesha ek atomic transaction mein:',
        code: `<?php
$pdo->beginTransaction();
try {
    $stmt = $pdo->prepare("UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?");
    $stmt->execute([$qty, $productId, $qty]);
    if ($stmt->rowCount() === 0) {
        throw new Exception("Out of stock!");
    }
    $pdo->prepare("INSERT INTO orders (user_id, total) VALUES (?, ?)")->execute([$userId, $total]);
    $pdo->commit();
} catch (Throwable $e) {
    $pdo->rollBack(); // Kuch bhi aadha save nahi hoga!
    throw $e;
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'Database Indexing kaise kaam karti hai aur har column par index kyun nahi lagate?',
        weakAnswer: 'Index search fast karta hai, har jagah lagana chahiye.',
        strongAnswer: 'Index B-Tree structure maintain karta hai jo `SELECT/WHERE/JOIN` ko O(n) table scan se O(log n) par le aata hai. Lekin har `INSERT/UPDATE/DELETE` par DB ko saare indexes update karne parte hain aur extra disk/RAM lagti hai — isliye sirf high-cardinality queried columns (`FK`, `email`, `status+created_at`) par index lagate hain.',
      },
      {
        q: 'N+1 Query Problem kya hai aur kaise fix karte ho?',
        weakAnswer: 'Bahut saari queries chal jana.',
        strongAnswer: 'Jab list fetch karne ke liye 1 query chale aur phir har row ka related data lane ke liye loop mein N extra queries chalein (total N+1). Isko SQL `JOIN`, `WHERE id IN (...)` batching, ya WordPress mein `update_meta_cache` / eager loading se 1–2 queries mein fix karte hain.',
      },
    ],
    quiz: [
      {
        q: 'Ek table mein `product_ids = "3, 7, 12"` comma-separated store karna kis Normal Form ko violate karta hai?',
        options: ['1NF (First Normal Form - Atomic values)', '3NF', 'ACID Durability', 'TCP'],
        answerIndex: 0,
        explanation: '1NF kehta hai har cell mein single atomic value honi chahiye; repeating groups ko separate junction table mein rakhte hain.',
      },
      {
        q: 'ACID mein "A" (Atomicity) ki guarantee kya hai?',
        options: [
          'Queries hamesha fast chalengi',
          'Transaction ya toh 100% complete hoga ya 0% (all-or-nothing rollback)',
          'Data kabhi delete nahi hoga',
          'Sirf Admin login kar sakega',
        ],
        answerIndex: 1,
        explanation: 'Atomicity aadhe adhure updates (jaise paisa kata par order nahi bana) hone se bachati hai.',
      },
    ],
  },
  {
    code: 'CSC206',
    title: 'Software Design & Architecture',
    semester: 4,
    credits: '3-1',
    preReq: 'SEN201',
    category: 'Core SE',
    tagline: 'Spaghetti code se bachne ka map: Coupling, Cohesion, SOLID, Architectural Styles & UML.',
    cvLink: 'Next.js/React Component Architecture, Headless CMS Separation & Clean API Layers',
    realityCheck:
      'Yahi woh course hai jo ek "2-saal ke tutorial coder" ko "Senior Software Engineer" banata hai! Jab app choti ho toh sab ek file mein chal jata hai. Jaise hi 20 features aate hain, bad architecture mein ek jagah change karne par 5 screens toot jati hain (**High Coupling**). CSC206 sikhata hai software ko clean boundaries mein todna!',
    whatYouActuallyLearned: [
      'High Cohesion (ek module ek focused kaam kare) & Low Coupling (ek module badle toh doosre na tootein)',
      'SOLID Principles: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion',
      'Architectural Patterns: Layered (UI -> Service -> DB), MVC, Event-Driven, Microservices vs Modular Monolith, Headless',
      'UML Diagrams as thinking tools: Sequence Diagram (API flow), Class Diagram, Component Diagram',
    ],
    story: {
      title: 'Kahani: 900-Line Ka React Component Aur "Bas Ek WordPress Theme Change Karni Thi!"',
      narrative:
        'Ek agency project mein poori analytics logic, `fetch` API calls, CSV export math, aur 400 lines ka JSX ek hi `DashboardPage.jsx` mein likha tha. Client ne bola: "PDF export bhi chahiye aur mobile par alag layout do." Koi us file ko haath lagane ki himmat nahi kar raha tha kyunki sab kuch ek doosre se chipka hua tha! Jab Architecture apply kiya: `services/analyticsApi.ts` (Data layer), `hooks/useAnalytics.ts` (State/Logic layer), `utils/exporters.ts` (Pure formatting), aur dumb reusable UI components (`MetricCard.tsx`, `SalesChart.tsx`) alag kiye. Naya layout 2 ghante mein ready ho gaya bina API code chhere!',
    },
    situations: [
      {
        situation: 'Nayi app start karni hai — junior bol raha hai "Day 1 se 8 Microservices aur Kubernetes bana lete hain!"',
        whatHappens: 'Over-engineering se 2 mahine infrastructure debugging mein zaya ho jate hain aur feature zero banta hai.',
        solution: 'Architecture Principle: Start with a **Modular Monolith** (clean separated folders/modules inside Next.js or Laravel/Node). Jab koi ek module alag scale ya team maange, tab extract karo!',
      },
      {
        situation: 'Client bolta hai "Aaj WordPress backend hai, kal shayad Shopify ya custom Node API par shift karein — React frontend barbad na ho!"',
        whatHappens: 'Agar React components mein direct `wp.acf.xyz` fields hardcoded honge toh poora frontend rewrite karna parega.',
        solution: 'Dependency Inversion / Adapter Layer banao! React sirf tumhare clean `Product` TypeScript interface ko jane; ek mapper function WP JSON ko clean `Product` mein convert kare.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Tight Coupling ("Spaghetti") vs Clean Layered Architecture (React/TS)',
        language: 'typescript',
        explanation: 'Low Coupling + High Cohesion + Dependency Inversion in real React/TS code:',
        code: `// BAD: UI directly coupled to WordPress raw JSON shape & fetch logic
// { acf: { pkr_price: "2500" }, title: { rendered: "Shirt" } } directly inside JSX!

// GOOD: Clean Domain Model + Adapter + Custom Hook + Presentational UI
export interface Product {
  id: number;
  name: string;
  pricePkr: number;
}

// Adapter hides WordPress/WooCommerce/Shopify specifics
export function mapWpProduct(raw: any): Product {
  return {
    id: raw.id,
    name: raw.title?.rendered ?? "Untitled",
    pricePkr: Number(raw.acf?.pkr_price ?? 0),
  };
}`,
      },
      {
        title: 'Example 2: SOLID Principles in 5 One-Liners (Interview Ready)',
        language: 'text',
        explanation: 'Har principle ko 1 real web example se yaad rakho:',
        code: `S (Single Responsibility): API fetch, validation aur UI JSX ko alag files/functions rakho.
O (Open/Closed): Naya Payment gateway add karne ke liye purana Checkout if/else mat todo.
L (Liskov Substitution): Har child/implementation parent contract tode bina replace ho sake.
I (Interface Segregation): UserCard component ko poora 40-field User object nahi, sirf {name, avatar} do.
D (Dependency Inversion): High-level checkout logic concrete Stripe SDK par nahi, PaymentGateway interface par depend kare.`,
      },
    ],
    interviewPrep: [
      {
        q: 'High Cohesion aur Low Coupling ka kya matlab hai? Real project mein kaise dikhta hai?',
        weakAnswer: 'Code clean hona chahiye aur modules alag hone chahiye.',
        strongAnswer: 'High Cohesion ka matlab ek module/component ke andar sab cheezein ek hi purpose ki hon (e.g., AuthService sirf auth kare). Low Coupling ka matlab modules clean interfaces se baat karein taake DB/CMS change karne par React UI components na tootein.',
      },
      {
        q: 'Microservices aur Monolith mein kab kaunsa choose karoge?',
        weakAnswer: 'Microservices hamesha best hain kyunki Netflix use karta hai.',
        strongAnswer: 'Choti/medium teams aur startups ke liye Modular Monolith best hai (fast deploys, single DB transactions, simple debugging). Microservices tab chahiye jab teams alag-alag deploy karein ya kisi ek service (e.g. Video Transcoding) ko independently scale karna ho.',
      },
    ],
    quiz: [
      {
        q: 'Agar `OrderButton` ke andar SQL query, email sending, aur Tailwind HTML sab ek saath likha ho toh kaunsi property kharab hai?',
        options: [
          'Low Cohesion & High Coupling (Single Responsibility violation)',
          'High Cohesion',
          'Database Indexing',
          'Polymorphism',
        ],
        answerIndex: 0,
        explanation: 'Ek hi jagah unrelated responsibilities (UI + DB + Email) rakhna Low Cohesion aur High Coupling ki alamat hai.',
      },
      {
        q: 'WordPress raw API payload ko clean internal TypeScript `Product` type mein convert karne wala mapper function kis architecture benefit deta hai?',
        options: [
          'Vendor lock-in badhata hai',
          'UI ko external CMS format se decouple karta hai',
          'Bundle size 10x badhata hai',
          'CSS remove karta hai',
        ],
        answerIndex: 1,
        explanation: 'Adapter/Mapper UI ko CMS specifics se protect karta hai — kal backend badle toh sirf mapper update hota hai.',
      },
    ],
  },
  {
    code: 'MAT201',
    title: 'Linear Algebra',
    semester: 4,
    credits: '3-0',
    preReq: 'None',
    category: 'Math & Science',
    tagline: 'Vectors, Matrices, Dot Products & Transformations — CSS 3D transforms, Graphics, Search Rankings & AI/Embeddings.',
    cvLink: 'CSS `matrix()` / `transform`, AI Vector Search (RAG), Image Filters & Analytics',
    realityCheck:
      'Aaj kal har modern app mein **AI Search / Embeddings** (ChatGPT, RAG, semantic search) aur **CSS/GPU 2D/3D transforms** chal rahe hain. ChatGPT ya semantic search ko kaise pata chalta hai ke "WordPress Speed" aur "Core Web Vitals Optimization" milte julte topics hain? **Vector Dot Product / Cosine Similarity** — pure Linear Algebra!',
    whatYouActuallyLearned: [
      'Vectors: Cheezon ko numbers ki list mein represent karna (2D position, RGB color, ya AI word meaning!)',
      'Matrix Multiplication: Scale, Rotate, Translate ko ek operation mein combine karna (GPU & CSS `transform`)',
      'Dot Product & Cosine Similarity: Do vectors kitne similar hain (Recommendation engines & AI Search!)',
      'Eigenvalues/PCA: Data compression aur huge feature tables ko simplify karna',
    ],
    story: {
      title: 'Kahani: Keyword Search Fail Hui ("Laptop Bag" Search Kiya Aur "Notebook Sleeve" Nahi Dikha!) — Vector Similarity Ne Bachaya!',
      narrative:
        'SQL `LIKE "%laptop bag%"` sirf exact words match karti hai. Agar store mein product ka naam "MacBook Protective Sleeve" ho toh keyword search zero results dikhati! Modern AI search har product description ko ek Vector (embedding array of numbers) mein badalti hai, aur query ke saath **Cosine Similarity** (Linear Algebra dot product!) calculate karti hai — turant meaning ke hisaab se "MacBook Sleeve" top par aa jata hai!',
    },
    situations: [
      {
        situation: 'UI card ko smooth rotate + scale + move karna hai 60fps par.',
        whatHappens: 'Browser hardware GPU parallel matrix multiplication karta hai.',
        solution: 'CSS `transform: translate3d(...) scale(...) rotate(...)` GPU ke 4x4 transformation matrix par directly chalta hai — zero CPU layout lag!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Cosine Similarity in JavaScript (AI Recommendation / Search Engine Core)',
        language: 'javascript',
        explanation: 'Sirf 10 lines ki Linear Algebra jo modern AI Semantic Search chalati hai:',
        code: `function cosineSimilarity(vecA, vecB) {
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dot += vecA[i] * vecB[i];       // Dot product
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// Skill vectors: [Frontend, WordPress, AI]
const ebad = [0.95, 0.90, 0.85];
const job1 = [0.90, 0.85, 0.80]; // Frontend + CMS role -> ~0.999 match!
const job2 = [0.05, 0.00, 0.10]; // Hardware VHDL role -> low match`,
      },
    ],
    interviewPrep: [
      {
        q: 'Linear Algebra modern software engineering (especially AI apps & frontend graphics) mein kahan use hoti hai?',
        weakAnswer: 'Sirf matrix determinant nikalne mein.',
        strongAnswer: 'GPU graphics/CSS transforms 2D/3D matrix multiplication use karte hain, aur modern AI / LLM / RAG semantic search text ko high-dimensional vectors mein convert karke Cosine Similarity (dot product) se matching results dhoondhta hai.',
      },
    ],
    quiz: [
      {
        q: 'AI Semantic Search (RAG) do sentences ki similarity kis Linear Algebra operation se measure karta hai?',
        options: ['Bubble Sort', 'Dot Product / Cosine Similarity of Vectors', 'SQL Outer Join', 'Bubble Matrix'],
        answerIndex: 1,
        explanation: 'Vectors ke beech angle ka cosine (dot product divided by magnitudes) semantic closeness measure karta hai.',
      },
    ],
  },
  {
    code: 'SEN202',
    title: 'University Elective – III (Business & Management Lens)',
    semester: 4,
    credits: '3-0',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: 'Organization, Product Strategy & Leadership — kyun kuch features revenue late hain aur kuch sirf time waste.',
    cvLink: 'Client ROI, Feature Prioritization & Freelance Business Positioning',
    realityCheck:
      'Semester 4 ke is University Elective (`SEN202`) ka maqsad engineer ko business-aware banana hai. Company tumhe salary/contract sirf syntax likhne ke liye nahi deti — tumhare banaye hue feature se company ka **cost kam ho ya revenue badhe**, tab tum indispensable bante ho!',
    whatYouActuallyLearned: [
      'Cost vs Value thinking: Technical perfection vs Time-to-Market balance',
      'Stakeholder alignment: Designer, Marketing, Finance aur Engineering ke goals alag hote hain',
      'Operational efficiency: Repetitive manual kaam ko software se automate karna',
    ],
    story: {
      title: 'Kahani: Engineer Ne 15 Din Lagaye Custom CMS Likhne Mein Jabke Client Ko Kal Launch Karna Tha!',
      narrative:
        'Client ko 10-page marketing site aur WooCommerce checkout 1 hafte mein launch karni thi ad campaign ke liye. Developer ne bola "WordPress purana hai, main scratch se custom Node CMS likhunga!" 3 hafte nikal gaye aur ad campaign miss ho gayi. Business-aware engineer samajhta hai: CMS/agency project mein time-to-market aur client editing ease priority hai — WordPress/Headless ya proven UI kit use karke 5 din mein launch karna real business jeet hai!',
    },
    situations: [
      {
        situation: 'Startup founder bole: "Mere paas limited budget hai, pehle version mein kya banayein?"',
        whatHappens: 'Sare features ek saath lene se budget beech mein khatam ho jata hai.',
        solution: 'MVP (Minimum Viable Product) business mindset lagao: sirf core revenue/value loop launch karo, baqi nice-to-haves user feedback ke baad!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Build vs Buy / Custom vs CMS Tradeoff Matrix',
        language: 'text',
        explanation: 'Business engineering maturity yeh decision lene mein dikhti hai:',
        code: `Scenario                              -> Smart Business Choice
Standard E-Commerce + Client edits    -> WooCommerce + Custom Theme/Optimization
Real-time custom SaaS Analytics       -> React / Next.js + TypeScript + REST/DB
Auth / Payments                       -> Proven Gateways (Stripe/Clerk/Supabase) not custom crypto!`,
      },
    ],
    interviewPrep: [
      {
        q: 'Custom React/Next.js build aur WordPress/WooCommerce CMS ke beech business decision kaise loge?',
        weakAnswer: 'React hamesha better hai kyunki modern hai.',
        strongAnswer: 'Depend karta hai client need, budget aur team par: content-heavy marketing stores jahan non-tech team roz pages/products edit kare aur quick ROI chahiye wahan WordPress/WooCommerce ya Headless WP best hai; complex interactive apps, custom workflows aur SaaS dashboards mein React/Next.js + TS superior hai.',
      },
    ],
    quiz: [
      {
        q: 'Jab business ko 5 din mein market validation ke liye launch karna ho, toh sabse pehle kis cheez par focus hota hai?',
        options: [
          'Custom micro-kernel likhna',
          'MVP core value flow launch karke real user feedback lena',
          'Har table mein 10 unused indexes banana',
          '6 mahine tak sirf animations banana',
        ],
        answerIndex: 1,
        explanation: 'MVP (Minimum Viable Product) fastest validated learning aur time-to-market deta hai.',
      },
    ],
  },
];
