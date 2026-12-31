export const COURSES_SEM_1_2 = [
  {
    code: 'SEN101',
    title: 'Introduction to Info. & Comm. Technologies',
    semester: 1,
    credits: '2-1',
    preReq: 'None',
    category: 'CS & Systems',
    tagline: 'Hardware, binary, internet aur computing ecosystems ka pehla naksah (map).',
    cvLink: 'Vercel servers, browsers, DNS, Git & cloud basics',
    realityCheck:
      'Log isay "bas MS Word aur CPU/RAM ki definition" samajh kar bhool jaate hain. Asal mein yeh course batata hai ke jab tumhara Next.js ya WordPress code Vercel/cPanel par chalta hai, toh CPU, RAM, Disk, Browser aur Network aapas mein kaise baat karte hain!',
    whatYouActuallyLearned: [
      'Binary (0/1), Bits vs Bytes, aur CPU Fetch-Decode-Execute cycle',
      'Volatile RAM vs Non-Volatile SSD/HDD — kyun browser reload par state urr jati hai aur localStorage mein save rehti hai',
      'Hardware-Software stack: OS, Drivers, Application Layer, aur Client-Server communication',
      'Productivity & Internet basics: DNS, IP addresses, HTTP URLs, Cloud vs Local hosting',
    ],
    story: {
      title: 'Kahani: Client Ne Kaha "Mere Laptop Par Website Fast Hai, Live Server Par Crash Kyun?"',
      narrative:
        'Bilal ne apni pehli WordPress site banayi aur client ko video call par dikhayi — sab mast chal raha tha. Jaise hi client ne shared hosting par 500 users ke saath launch kiya, website "500 Memory Exhausted" de kar gir gayi. Bilal confuse ho gaya ke "mere laptop mein 16GB RAM thi toh sahi chali, server par kya hua?" Senior engineer ne SEN101 ki basic cheez yaad dilayi: tumhara code CPU cores aur limited 512MB RAM process limit ke andar chalta hai! Har unoptimized image aur PHP loop RAM kha raha tha. Us din Bilal samjha ke ICT sirf definition nahi, har software ke neeche chalne wali machine ka hisaab hai.',
    },
    situations: [
      {
        situation: 'Client bole: "Mera data browser band karne par bhi gayab na ho, lekin server par bhi na bhejna."',
        whatHappens: 'Agar tum RAM (JS variables) aur Disk Storage (localStorage / IndexedDB) ka farq nahi samjhte, toh refresh par user ka sara data urr jayega.',
        solution: 'RAM temporary memory hai (power/tab off = clean). Permanent local persistence ke liye browser disk storage APIs (`localStorage`, `IndexedDB`, Service Worker Cache) use karte hain — bilkul BolEnglish aur Degree2Dev PWA ki tarah!',
      },
      {
        situation: 'Interview mein puchein: "URL browser mein type karne ke baad page screen par aane tak hardware/network mein kya hota hai?"',
        whatHappens: 'Ratta marne wale students sirf "server response bhejta hai" bol kar phans jaate hain.',
        solution: 'Explain karo: Browser DNS se IP leta hai -> TCP connection banta hai -> Server RAM/CPU par HTML/JS bundle process ya serve karta hai -> Browser CPU DOM parse karta hai -> GPU pixels screen par paint karta hai.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Binary aur Memory Units Real App Sizing Mein',
        language: 'text',
        explanation: 'Dekho kaise ICT ke bytes/KB/MB web performance aur Core Web Vitals par asar daalte hain:',
        code: `1 Bit      = 0 ya 1 (ek switch)
1 Byte     = 8 Bits (ek ASCII character, e.g. 'A' = 01000001)
1 KB       = 1,024 Bytes (choti JSON API response)
1 MB       = 1,024 KB (ek uncompressed photo = 3 MB -> Mobile par slow!)

Real Rule:
Agar 100 KB ka WebP image use karo instead of 3 MB PNG:
3,000 KB / 100 KB = 30x faster download on Pakistani 4G!`,
      },
      {
        title: 'Example 2: Stack of Computing Layers (Hardware se React tak)',
        language: 'text',
        explanation: 'Tumhara code kisi jadoo par nahi chalta — har layer neeche wali par depend karti hai:',
        code: `[ Layer 5: User App ]   -> React / Next.js / WordPress UI
[ Layer 4: Runtime ]    -> Chrome V8 Engine / Node.js / PHP-FPM
[ Layer 3: OS Kernel ]  -> Windows / Linux (RAM & CPU scheduler)
[ Layer 2: Firmware ]   -> BIOS / UEFI & Device Drivers
[ Layer 1: Silicon ]    -> CPU Logic Gates, RAM Chips, SSD Flash`,
      },
    ],
    interviewPrep: [
      {
        q: 'RAM aur Storage (SSD/HDD) mein practical software engineering difference kya hai?',
        weakAnswer: 'RAM fast hoti hai aur SSD mein files save hoti hain.',
        strongAnswer: 'RAM volatile aur nanosecond-fast working memory hai jahan running app ka state, call stack aur heap objects rehte hain. SSD non-volatile persistent storage hai. Isliye caching (Redis/in-memory state) RAM mein hoti hai jabke user records DB disk par store hote hain.',
      },
      {
        q: 'Compiler aur Interpreter mein kya farq hai? JS aur PHP kaise chalte hain?',
        weakAnswer: 'Compiler ek saath aur interpreter line by line code chalata hai.',
        strongAnswer: 'Traditional compiler (C++) poora source code machine binary mein convert karke execute karta hai. Modern JS (Chrome V8) aur PHP 8+ JIT (Just-In-Time) compilation use karte hain — pehle interpret/bytecode banta hai aur hot loops ko runtime par native machine code mein compile kar diya jata hai.',
      },
    ],
    quiz: [
      {
        q: 'Browser tab band karne par React `useState` ka data kyun gayab ho jata hai jabke `localStorage` ka rehta hai?',
        options: [
          '`useState` volatile RAM memory mein hota hai, `localStorage` persistent disk storage mein',
          '`useState` sirf internet par chalta hai',
          '`localStorage` CPU registers use karta hai',
          'React state har 10 second baad khud delete hota hai',
        ],
        answerIndex: 0,
        explanation: 'JavaScript runtime variables RAM mein allocate hote hain jo tab close hote hi OS reclaim kar leta hai, jabke `localStorage` browser ke disk database mein persist rehta hai.',
      },
      {
        q: 'SMIU curriculum mein `2-1` credit hours ka kya matlab hai?',
        options: [
          '2 assignments aur 1 quiz',
          '2 hours Theory lecture + 1 credit practical Lab (usually 3 lab hours/week)',
          '2 midterms aur 1 final',
          'Sirf 1 credit hour total',
        ],
        answerIndex: 1,
        explanation: 'First digit Theory credit hours batata hai aur second digit Practical Lab credit hours.',
      },
    ],
  },
  {
    code: 'CSC103',
    title: 'Programming Fundamentals',
    semester: 1,
    credits: '3-1',
    preReq: 'None',
    category: 'CS & Systems',
    tagline: 'Coding ki asli ABCD: Variables, Control Flow, Functions, Arrays, Pointers & Problem Solving.',
    cvLink: 'JavaScript, TypeScript aur PHP logic ka 100% foundation',
    realityCheck:
      'Agar PF weak reh jaye toh developer syntax Google kar leta hai lekin logic nahi bana pata — loops nesting, edge cases, recursion, scope, aur memory references mein phans jata hai. Har framework (React/Next/PHP) upar se fancy lagta hai, andar sab PF hi hai!',
    whatYouActuallyLearned: [
      'Variables, Data Types, Operators & Type Coercion (kahan memory box banta hai)',
      'Control Flow (`if/else`, `switch`) aur Iteration (`for`, `while`, nested loops)',
      'Functions, Parameters vs Arguments, Return values, Call Stack & Variable Scope',
      'Arrays, Strings, Pass-by-Value vs Pass-by-Reference (Pointers/References)',
    ],
    story: {
      title: 'Kahani: Discount Code Bug Jisne Store Ko Rs. 4 Lakh Ka Nuksan Diya!',
      narrative:
        'Karachi ke ek clothing store par Eid sale chal rahi thi. Junior developer ne PHP mein discount logic likha: `if ($total > 5000) { $discount = 500; } else if ($total > 10000) { $discount = 1500; }`. Jo customer 12,000 ki shopping karta usay bhi sirf 500 discount mil raha tha, aur ek aur jagah `=` (assignment) likh diya `==` ki jagah jisse har order free discount mein chala gaya! Senior ne code dekha aur hans kar bola: "Yeh React ya WordPress ka bug nahi, Semester 1 Programming Fundamentals ka Order-of-Conditions aur Assignment vs Comparison bug hai!" Condition sequence hamesha sabse strict (`> 10000`) pehle check hoti hai aur strict equality (`===`) use ki jati hai.',
    },
    situations: [
      {
        situation: 'React mein `cart.push(item)` karne ke baad UI update nahi ho raha!',
        whatHappens: 'Developer ko lagta hai React kharab hai.',
        solution: 'PF ka Pass-by-Reference concept lagta hai! Array memory reference hold karta hai. `cart.push()` same memory address mutate karta hai toh React samajhta hai state change hi nahi hui. `[...cart, item]` naya reference banata hai!',
      },
      {
        situation: 'Function ke andar variable change kiya lekin bahar purani value hi mil rahi hai ya unexpected mutate ho gayi.',
        whatHappens: 'Side effects aur bugs production mein aa jate hain.',
        solution: 'Scope (Local vs Global vs Block) aur Immutability samjho. Pure functions likho jo input parameters mutate na karein balkay naya result `return` karein.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Pass-by-Value vs Pass-by-Reference (C++ PF -> JS/React Bridge)',
        language: 'javascript',
        explanation: 'Dekho kaise primitive copy hota hai lekin object/array address share karta hai:',
        code: `// Primitive (Value copy hoti hai)
let priceA = 1000;
let priceB = priceA;
priceB = 1500;
console.log(priceA); // 1000 (unchanged!)

// Object / Array (Memory reference copy hota hai)
const orderA = { item: "Biryani", qty: 1 };
const orderB = orderA; // same memory reference!
orderB.qty = 5;
console.log(orderA.qty); // 5!! (Bug agar dhyan na diya)

// Safe immutable copy (Modern JS/React way):
const orderSafe = { ...orderA, qty: 2 };`,
      },
      {
        title: 'Example 2: Edge-Case Safe Function Design (Null, Empty & Boundary Checks)',
        language: 'javascript',
        explanation: 'Exam code sirf happy path chalaata hai; production code pehle invalid input guards check karta hai (Early Return pattern):',
        code: `function calculateDiscountedTotal(items, couponPercent = 0) {
  if (!Array.isArray(items) || items.length === 0) return 0;
  if (couponPercent < 0 || couponPercent > 90) {
    throw new Error("Invalid coupon range");
  }

  let subtotal = 0;
  for (const item of items) {
    const qty = Math.max(0, Number(item.qty) || 0);
    const price = Math.max(0, Number(item.price) || 0);
    subtotal += qty * price;
  }

  return Math.round(subtotal * (1 - couponPercent / 100));
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'Pass-by-Value aur Pass-by-Reference mein kya farq hai? JavaScript mein objects kaise pass hote hain?',
        weakAnswer: 'Value mein value jati hai aur reference mein pointer jata hai.',
        strongAnswer: 'Pass-by-value mein variable ki copy function ko milti hai toh original safe rehta hai. JavaScript technically pass-by-value hi hai, lekin objects/arrays ke case mein jo value pass hoti hai woh us object ka memory reference (address) hota hai — isliye property mutate karne par original object change ho jata hai.',
      },
      {
        q: 'Recursion kya hai aur kab loop se better ya risky hoti hai?',
        weakAnswer: 'Function khud ko call kare toh recursion hai.',
        strongAnswer: 'Recursion mein function smaller subproblem par khud ko call karta hai jab tak Base Case hit na ho. Tree/nested menu rendering (WordPress categories, comment threads, file trees) mein recursion bohot clean hoti hai, lekin agar Base Case missing ho ya depth bohot zyada ho toh Call Stack overflow ho jata hai — wahan iterative loop safe rehta hai.',
      },
    ],
    quiz: [
      {
        q: 'Agar `if (score >= 50) grade="C"; else if (score >= 80) grade="A";` likha jaye aur `score = 92` ho, toh output kya hoga?',
        options: ['"A"', '"C"', 'Error', 'Both A and C'],
        answerIndex: 1,
        explanation: 'Pehli condition `92 >= 50` true ho jati hai toh `else if` kabhi execute hi nahi hota! Specific/strict conditions hamesha upar rakhte hain.',
      },
      {
        q: 'Recursion mein "Stack Overflow" crash kab hota hai?',
        options: [
          'Jab array khali ho',
          'Jab base case missing ho ya kabhi reachable na ho',
          'Jab `const` variable use kiya ho',
          'Jab loop 10 baar chale',
        ],
        answerIndex: 1,
        explanation: 'Har recursive call RAM ke Call Stack par naya frame push karti hai; base case ke bina stack full ho kar crash kar jata hai.',
      },
    ],
  },
  {
    code: 'ENG101',
    title: 'English Composition & Comprehension',
    semester: 1,
    credits: '3-0',
    preReq: 'None',
    category: 'Humanities & Comms',
    tagline: 'Documentation, PR descriptions, error logs aur foreign clients ko samajhne ki base skill.',
    cvLink: 'Remote Freelance client clarity, PRs & Slack writing',
    realityCheck:
      'Software Engineering mein 80% kaam code LIKHNA nahi, code aur requirements PARHNA aur likh kar samjhana hota hai. Agar documentation ya Jira ticket ka ek sentence galat samajh liya toh 3 din ka galat feature ban jata hai!',
    whatYouActuallyLearned: [
      'Paragraph structure: Topic sentence -> Supporting evidence -> Concise conclusion',
      'Reading comprehension: Technical docs, RFCs aur stack traces se exact requirement nikalna',
      'Grammar clarity: Ambiguity khatam karna ("it/this" vague pronouns avoid karna)',
      'Active vs Passive voice: Bug reports aur commit messages ko crisp banana',
    ],
    story: {
      title: 'Kahani: Ek Ambiguous Email Jisme 2 Hafte Ka Galat Feature Bana!',
      narrative:
        'Remote US client ne Slack par likha: "When users submit the form, we shouldn’t allow duplicate emails unless they already started checkout, or reset the form." Ebad ne jaldi mein parh kar har existing user ko checkout par block kar diya. Client call par bola: "Read the clause carefully — `unless` checkout already started!" Us din samajh aaya ke English comprehension grammar ka test nahi, requirement bugs pakarne ka radar hai.',
    },
    situations: [
      {
        situation: 'GitHub PR ya Jira ticket par senior developer ko explain karna hai ke tumne code kyun badla.',
        whatHappens: 'Agar likho "fixed bug", toh reviewer ko poora diff dekhna parta hai aur merge delay hota hai.',
        solution: 'Topic sentence + Cause + Fix + Verification format mein likho: "Fixes duplicate checkout orders by disabling submit while `isSubmitting` is true and adding an idempotency key."',
      },
      {
        situation: 'Official React / Next.js documentation parh rahe ho aur koi subtle warning miss ho jati hai.',
        whatHappens: 'Docs ke "Note / Caveat" sentences miss karne se production hydration ya security bugs aate hain.',
        solution: 'Conditional words (`unless`, `provided that`, `whereas`, `deprecated in favor of`) highlight karke parhne ki aadat dalo.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Vague vs Engineering-Grade Comprehension Writing',
        language: 'text',
        explanation: 'Dekho ek simple sentence kaise ambiguity khatam karta hai:',
        code: `WEAK (Ambiguous):
"The API failed because it was slow and we changed it."
(Kaunsa 'it'? API, database, ya frontend? Kya change kiya?)

STRONG (ENG101 Engineering Clarity):
"The /api/orders endpoint timed out after 10s because the products query lacked an index on category_id. Adding the B-Tree index reduced response time from 4,200ms to 45ms."`,
      },
      {
        title: 'Example 2: Bug Report Template (Clear Composition)',
        language: 'markdown',
        explanation: 'Har remote team is structured clarity ki wajah se senior rating deti hai:',
        code: `**Context:** WooCommerce checkout on mobile Safari.
**Expected:** Clicking "Pay Now" redirects once to Stripe.
**Actual:** Rapid double-tap triggers two POST requests.
**Root Cause:** Submit button remained enabled during pending fetch.
**Fix:** Added disabled state + request lock.`,
      },
    ],
    interviewPrep: [
      {
        q: 'Remote foreign team ke saath asynchronous communication mein sabse zaroori writing rule kya hai?',
        weakAnswer: 'English acchi honi chahiye.',
        strongAnswer: 'Zero ambiguity aur high signal-to-noise ratio: context pehle likho, specific nouns use karo instead of vague pronouns, aur clear next action / blocker mention karo taake timezone difference mein 24 ghante waste na hon.',
      },
      {
        q: 'Technical docs parhte waqt comprehension kaise improve karte ho?',
        weakAnswer: 'Google Translate use karta hoon.',
        strongAnswer: 'Main pehle mental model (problem kya solve ho rahi hai) dekhta hoon, phir constraints/edge cases (`unless`, `only on server`, `deprecated`) aur code contract (inputs/outputs) par focus karta hoon.',
      },
    ],
    quiz: [
      {
        q: 'Remote client ke liye sabse behtar Slack message kaunsa hai?',
        options: [
          '"Sir bug hai check karlen"',
          '"Issue fixed, please check"',
          '"Checkout failed on Safari due to missing CORS header on staging; added origin rule and verified 200 OK. Ready for QA."',
          '"Code is not working properly"',
        ],
        answerIndex: 2,
        explanation: 'Clear cause, exact action taken, aur verification status ek hi message mein dene se follow-up back-and-forth khatam ho jata hai.',
      },
      {
        q: 'Documentation mein "Caveat: Runs only on Server Components" ka matlab kya hai?',
        options: [
          'Browser aur server dono par chalega',
          'Sirf server par chalega; client component mein import karne par error aayega',
          'Optional feature hai',
          'Sirf CSS ke liye hai',
        ],
        answerIndex: 1,
        explanation: 'Conditional constraints docs ka sabse critical hissa hote hain jo runtime errors bachate hain.',
      },
    ],
  },
  {
    code: 'MAT101',
    title: 'Calculus & Analytical Geometry',
    semester: 1,
    credits: '3-0',
    preReq: 'None',
    category: 'Math & Science',
    tagline: 'Rate of change (Derivatives), Accumulation (Integrals) aur 2D/3D Coordinates — animations, AI & physics ki math.',
    cvLink: 'CSS cubic-bezier easing, Scroll animations, Analytics slopes & AI optimization',
    realityCheck:
      'Har student poochta hai: "Integration aur differentiation CRUD app mein kahan kaam aati hai?" CRUD form mein directly nahi dikhti, lekin jab tum CSS `cubic-bezier` animation curve banate ho, Analytics Dashboard par revenue growth rate dikhate ho, canvas/SVG chart draw karte ho, ya AI model train hota hai (Gradient Descent = derivative!), toh piche Calculus hi hota hai!',
    whatYouActuallyLearned: [
      'Limits & Continuity: Continuous curves vs abrupt jumps (animations & sensor smoothing)',
      'Derivatives (dy/dx): Instantaneous rate of change — growth speed, velocity, aur Gradient Descent optimization',
      'Integrals: Area under curve — total data transferred over time, total revenue from rate charts',
      'Analytical Geometry: 2D/3D points, distance formula, slopes — mouse hit-testing, chart tooltips, maps',
    ],
    story: {
      title: 'Kahani: Analytics Dashboard Par "Smooth Curve & Growth Slope" Kaise Nikala?',
      narrative:
        'Ebad ke Analytics Dashboard project mein client ne kaha: "Mujhe daily sales graph mein sirf bars nahi, ek smooth trend slope aur mouse hover par nearest point highlight chahiye, aur card animation natural feel ho (na linear robotic)." Linear animation robot jaisi lagti hai kyunki uska derivative constant hota hai. Cubic-Bezier easing curve calculus ki tangent slopes se acceleration/deceleration banati hai! Aur chart hover par cursor se nearest data point find karne ke liye Analytical Geometry ka Euclidean Distance formula `sqrt((x2-x1)^2 + (y2-y1)^2)` lagta hai!',
    },
    situations: [
      {
        situation: 'UI mein interactive chart ya canvas par user ke mouse ke sabse qareeb wala data point highlight karna hai.',
        whatHappens: 'Agar coordinate geometry na aaye toh bounding boxes guess karne par galat tooltip khulta hai.',
        solution: 'Analytical geometry ka distance formula `dx*dx + dy*dy` (squared distance, fast without sqrt!) laga kar exact nearest point mil jata hai.',
      },
      {
        situation: 'AI / Machine Learning ya Recommendation engine seekhna chahte ho.',
        whatHappens: 'Log "Gradient Descent" aur "Loss minimization" sun kar dar jaate hain.',
        solution: 'Gradient literally multi-variable derivative hai jo batata hai error kam karne ke liye weights kis direction mein move karein — pahaar se neeche utarne ka rasta!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Analytical Geometry — Nearest Chart Point Finder (React/Canvas)',
        language: 'javascript',
        explanation: 'Dashboard charts mein hover tooltip ke liye geometry distance calculation:',
        code: `function findNearestPoint(mouseX, mouseY, chartPoints) {
  let nearest = null;
  let minDistSq = Infinity;

  for (const pt of chartPoints) {
    const dx = pt.x - mouseX;
    const dy = pt.y - mouseY;
    const distSq = dx * dx + dy * dy; // Pythagoras (Analytical Geometry)
    if (distSq < minDistSq) {
      minDistSq = distSq;
      nearest = pt;
    }
  }
  return nearest;
}`,
      },
      {
        title: 'Example 2: Derivative Intuition — Growth Acceleration & Gradient Descent',
        language: 'javascript',
        explanation: 'Derivative = slope = kitni tezi se cheez badh/ghat rahi hai:',
        code: `// Analytics Dashboard: Daily Users Rate of Change
const usersDay1 = 120;
const usersDay2 = 180; // rate = +60/day
const usersDay3 = 210; // rate = +30/day (growth slow ho rahi hai even though users badh rahe!)

// Optimization (AI Gradient Descent intuition):
// Cost function f(x) = (x - 10)^2 -> derivative f'(x) = 2*(x - 10)
let x = 0;
const learningRate = 0.1;
for (let step = 0; step < 5; step++) {
  const slope = 2 * (x - 10);
  x = x - learningRate * slope; // slope ke opposite move = minimum!
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'Software engineering mein Calculus (derivatives/geometry) ka real practical use kahan hota hai?',
        weakAnswer: 'Sirf exams aur math paper mein.',
        strongAnswer: '2D/3D graphics, CSS/Canvas bezier animations, data visualization hit-testing (analytical geometry), rate-of-change KPIs, physics engines, aur Machine Learning mein Gradient Descent optimization sab Calculus par chalte hain.',
      },
      {
        q: 'Distance compare karte waqt `dx*dx + dy*dy` kyun prefer karte hain instead of `Math.sqrt(...)`?',
        weakAnswer: 'Chota code lagta hai.',
        strongAnswer: 'Square root monotonic function hai aur CPU cycles zyada leta hai. Sirf minimum distance compare karne ke liye squared distance exact same order deta hai aur real-time 60fps hover/game loops mein fast rehta hai.',
      },
    ],
    quiz: [
      {
        q: 'Analytics dashboard par agar total users badh rahe hon lekin growth slope (derivative) kam ho rahi ho, toh iska kya matlab hai?',
        options: [
          'Users kam ho rahe hain',
          'Growth ki speed slow ho rahi hai (early warning signal!)',
          'Database crash ho gaya hai',
          'Server down hai',
        ],
        answerIndex: 1,
        explanation: 'First derivative positive hai (abhi bhi growth hai) lekin uski value ghat rahi hai (second derivative negative = deceleration).',
      },
      {
        q: 'CSS `transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1)` kis math concept par based hai?',
        options: ['SQL Joins', 'Parametric curves & tangent slopes (Calculus/Geometry)', 'Binary trees', 'HTTP headers'],
        answerIndex: 1,
        explanation: 'Bezier curves parametric polynomials aur control point tangents se smooth velocity curves banati hain.',
      },
    ],
  },
  {
    code: 'HSS101',
    title: 'Pakistan Studies',
    semester: 1,
    credits: '2-0',
    preReq: 'None',
    category: 'Humanities & Comms',
    tagline: 'Local context, constitutional governance, regulatory laws aur Pakistani tech market ki samajh.',
    cvLink: 'Local fintech/e-commerce compliance (SBP, PECA, FBR, Tax/Payments)',
    realityCheck:
      'Log sochte hain SE degree mein Pakistan Studies kyun hai? First, HEC degree accreditation ke liye citizen & constitutional literacy mandatory hai. Second, jab tum Karachi mein WooCommerce store par JazzCash/Easypaisa, FBR POS integration, ya PECA cyber law compliant SaaS banate ho, toh Pakistani legal, economic aur regional context samajhna engineer ki duty hoti hai!',
    whatYouActuallyLearned: [
      'Constitutional & Governance framework: Law kaise bante hain aur regulatory bodies (SBP, PTA, PSEB) kaise operate karti hain',
      'Pakistan ki economic geography: Urban vs Rural connectivity, 4G/fiber constraints aur local market realities',
      'Civic responsibility & Tech ecosystem: IT exports, freelancing policies aur digital infrastructure challenges',
    ],
    story: {
      title: 'Kahani: Silicon Valley Style App Jo Karachi Ke Local Market Mein Fail Ho Gayi!',
      narrative:
        'Ek startup ne US model copy karke sirf Credit Card subscription + 12MB heavy web bundle launch kiya. Pakistan mein credit card penetration bohot kam thi aur Tier-2 cities mein load-shedding + slow 3G/4G tha. Team ne Jab local socioeconomic realities samjhi: Cash-on-Delivery / Raast / JazzCash add kiya, PWA offline-first banaya (jaisa BolEnglish hai!), aur English ke saath Roman Urdu UX diya — tabs user adoption 10x jump kar gayi!',
    },
    situations: [
      {
        situation: 'Local Pakistani e-commerce client ke liye payment gateway aur invoice system banana hai.',
        whatHappens: 'Sirf Stripe tutorial dekh kar implement karne se local users pay hi nahi kar paate.',
        solution: 'Pakistan digital ecosystem (Raast, IBFT, JazzCash, Safepay, COD verification, FBR tax rules) aur local bandwidth constraints design mein pehle din se include karo.',
      },
      {
        situation: 'Client bole "Competitor ka data scrape karke user numbers WhatsApp par blast kar do."',
        whatHappens: 'Bina legal awareness ke developer illegal data breach mein phans sakta hai.',
        solution: 'Local cyber laws (PECA - Prevention of Electronic Crimes Act) aur consent compliance ke mutabiq strictly refuse karo aur ethical opt-in growth build karo.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Localization Architecture — Global vs Pakistani User Needs',
        language: 'text',
        explanation: 'Local engineering context software architecture decisions badal deta hai:',
        code: `US Assumption               -> Pakistani Reality -> Engineering Solution
Always-on 100Mbps Fiber     -> Load shedding / 3G -> PWA Offline Caching (SW)
Credit Card Only            -> COD + Mobile Wallet -> Multi-gateway Adapter Pattern
English-only jargon         -> Roman Urdu comfort  -> Bilingual Microcopy UI
Desktop-first dashboard     -> 85%+ Mobile traffic -> Mobile-first responsive CSS`,
      },
    ],
    interviewPrep: [
      {
        q: 'Product engineering mein local context aur cultural/regulatory understanding kyun zaroori hai?',
        weakAnswer: 'Code sab jagah ek jaisa hota hai.',
        strongAnswer: 'Code syntax universal hota hai, lekin product design local infrastructure, payment rails, connectivity, language aur regulatory laws (jaise SBP/PECA/GDPR) ke mutabiq adapt karna parta hai — warna technically clean software bhi market mein fail ho jata hai.',
      },
    ],
    quiz: [
      {
        q: 'Pakistani audience ke liye educational/e-commerce web app banate waqt PWA offline support + Roman Urdu UX kyun game-changer hai?',
        options: [
          'Sirf CSS color change hota hai',
          'Intermittent internet, mobile-first users aur language comprehension barriers solve hote hain',
          'Isse database ki zaroorat nahi rehti',
          'Server free ho jata hai',
        ],
        answerIndex: 1,
        explanation: 'Real-world users ke network, device aur language constraints samajh kar engineering karna hi successful product engineering hai.',
      },
    ],
  },
  {
    code: 'CEN101',
    title: 'Applied Physics',
    semester: 1,
    credits: '3-0',
    preReq: 'None',
    category: 'Math & Science',
    tagline: 'Electricity, semiconductors, optics aur waves — silicon chips, fiber internet, sensors aur thermal limits ki science.',
    cvLink: 'Hardware performance, Fiber latency, Mobile battery/sensor apps & IoT',
    realityCheck:
      'Software hawaa mein nahi chalta — woh electrons, transistors (semiconductors) aur photons (fiber optics) par chalta hai! Applied Physics batati hai ke CPU clock speed ek limit se upar kyun nahi ja sakti (heat!), mobile app battery kyun choos leti hai, aur Karachi se Frankfurt data bhejne mein speed-of-light latency minimum kyun lagti hai!',
    whatYouActuallyLearned: [
      'Electricity & Semiconductors: Voltage, Current, Resistance aur Transistors (0/1 logic gates ka physical base)',
      'Electromagnetism & Optics: Fiber optic light pulses vs Wi-Fi radio waves (CEN303 Networking ka physical layer)',
      'Energy, Heat & Power (P = V*I): Heavy JS loops / animations mobile CPU garam aur battery drain kyun karte hain',
      'Sensors & Kinematics: Accelerometer, Gyroscope, Touch capacitive screens',
    ],
    story: {
      title: 'Kahani: "Mera React Animation Phone Garam Kar Raha Hai Aur Europe API Slow Kyun Hai?"',
      narrative:
        'Ebad ne ek fancy dashboard par 100ms polling + non-stop CSS box-shadow blur animation lagayi. Mobile users complain karne lage ke phone garam ho kar battery 20% drain ho rahi hai. Aur Europe hosted API har call par minimum 180ms le rahi thi. Physics samjho: (1) Har unnecessary CPU/GPU wake-up electric power heat mein convert karta hai — `requestAnimationFrame` + GPU-composited `transform/opacity` energy bachate hain! (2) Karachi se Frankfurt fiber distance ~6,000+ km hai; light in glass fiber (~200,000 km/s) ko round-trip physical minimum ~60-120ms lagna hi hai — physics ko code se beat nahi kar sakte, sirf Edge CDN / Caching (Vercel Edge) se server user ke qareeb la sakte ho!',
    },
    situations: [
      {
        situation: 'App overseas server par fast hai lekin Pakistan se har API call slow lagti hai.',
        whatHappens: 'Developer code optimize karta rehta hai lekin network latency 180ms se kam nahi hoti.',
        solution: 'Speed of light in optical fiber physical limit hai! Solution: Edge Caching / CDN (Vercel Edge, Cloudflare) use karo taake data physical distance kam travel kare.',
      },
      {
        situation: 'Mobile web app scrolling janky hai aur phone battery drain kar rahi hai.',
        whatHappens: 'CSS `top/left/width` animate karne se har frame par CPU layout recalculate karta hai.',
        solution: 'GPU-accelerated `transform` & `opacity` use karo aur background timers pause karo jab tab hidden ho (`document.visibilityState`).',
      },
    ],
    examples: [
      {
        title: 'Example 1: Speed of Light Latency vs Edge CDN (Real Physics Math)',
        language: 'text',
        explanation: 'Kyun Next.js + Vercel Edge Networks itna bada farq daalte hain:',
        code: `Speed of light in fiber ≈ 200,000 km/sec (glass refractive index ~1.5)
Karachi -> US East server ≈ 12,000 km (round trip = 24,000 km)
Physical minimum round-trip = 24,000 / 200,000 = 120ms (+ routers = ~220ms)
For TCP + TLS + HTTP = 3 round trips -> ~650ms BEFORE server even sends HTML!

With Edge CDN (Karachi/Dubai POP ≈ 1,200 km):
Round trip drops to ~15-30ms -> Instant-feeling app!`,
      },
    ],
    interviewPrep: [
      {
        q: 'Physics ke laws (power/latency) web ya mobile software performance par kya impact daalte hain?',
        weakAnswer: 'Koi farq nahi parta, software alag hai.',
        strongAnswer: 'Physical latency (speed of light in fiber) batati hai ke caching/CDN kyun zaroori hai instead of sirf code micro-optimization. Isi tarah CPU power dissipation batati hai ke polling, unthrottled scroll listeners aur CPU-heavy layouts mobile battery drain kyun karte hain.',
      },
    ],
    quiz: [
      {
        q: 'Karachi se US server par 3 sequential API calls bhejne par 700ms+ delay kyun aata hai even if server fast ho?',
        options: [
          'JavaScript slow language hai',
          'Speed of light over physical fiber distance + sequential round-trips (Latency)',
          'HTML heavy hota hai',
          'CSS load nahi hoti',
        ],
        answerIndex: 1,
        explanation: 'Physical distance aur sequential round-trips latency create karte hain — isliye `Promise.all` parallel calls aur Edge CDN use kiye jaate hain.',
      },
    ],
  },
  {
    code: 'CSC104',
    title: 'Object Oriented Programming',
    semester: 2,
    credits: '3-1',
    preReq: 'CSC103',
    category: 'CS & Systems',
    tagline: 'Bade software ko real-world objects mein todna: Encapsulation, Abstraction, Inheritance & Polymorphism.',
    cvLink: 'TypeScript Classes/Interfaces, PHP OOP (WP_Query, WooCommerce WC_Product) & React Architecture',
    realityCheck:
      'University mein sabne `class Dog extends Animal { bark() }` ratta lagaya, isliye kisi ko samajh nahi aaya OOP kyun zaroori hai! Real production mein jab 50 developers ek app par kaam karte hain, toh OOP prevent karta hai ke ek file ka change poori app tod de. WordPress ka `WP_Query`, WooCommerce ka `WC_Order`, TypeScript classes/interfaces aur backend Services sab OOP par khade hain!',
    whatYouActuallyLearned: [
      'Classes vs Objects (Blueprint vs Ghar): Constructor, Properties, Methods',
      'Encapsulation: Data ko private rakhna taake bahar se koi invalid value na daale (getters/setters)',
      'Abstraction: Complexity chupa kar simple interface dena (jaise `payment.pay(amount)`)',
      'Inheritance & Composition: Code reuse (aur kyun modern React/TS "Composition over Inheritance" prefer karta hai!)',
      'Polymorphism: Ek hi method call, alag-alag behavior (JazzCash vs Stripe vs COD)',
    ],
    story: {
      title: 'Kahani: 15 Jagah `if (gateway === "jazzcash")` Likha Aur Naya Payment Add Karne Mein Sab Toot Gaya!',
      narrative:
        'Ebad ke WooCommerce / Custom Store mein pehle sirf Cash on Delivery tha. Phir JazzCash aaya, phir Stripe, phir Sadapay. Har file mein `if/else` bhar gaya. Jab NayaPay add karne ki baari aayi toh 12 files mein changes karne pare aur checkout bug aa gaya! Senior engineer ne OOP lagaya: ek `PaymentGateway` interface banaya jisme sirf `charge(amount)` aur `refund(txId)` method tha. Har gateway apni alag class bana: `StripeGateway`, `JazzCashGateway`, `CodGateway`. Ab checkout sirf `gateway.charge(order.total)` bolta hai — naya gateway add karne ke liye purana checkout code touch hi nahi karna parta! Yehi Polymorphism + Open/Closed Principle hai.',
    },
    situations: [
      {
        situation: 'App mein 4 alag export formats (PDF, CSV, Excel, JSON) support karne hain aur client bol raha hai har month naya format aayega.',
        whatHappens: 'Bina OOP polymorphism ke ek giant `switch` function 800 lines ka monster ban jata hai.',
        solution: 'Ek common interface (`ReportExporter`) banao aur har format ki alag class/module banao. Caller ko farq hi nahi parta andar PDF ban raha hai ya CSV!',
      },
      {
        situation: 'Kisi junior ne `user.balance = -5000` direct set kar diya aur wallet minus mein chala gaya!',
        whatHappens: 'Public mutable state ne business rule tod diya.',
        solution: 'Encapsulation lagao! `balance` ko `private` (`#balance` in JS/TS ya `private $balance` in PHP) rakho aur sirf `deposit(amt)` / `withdraw(amt)` methods allow karo jo validation check karein.',
      },
    ],
    examples: [
      {
        title: 'Example 1: OOP 4 Pillars Ek Real Payment System Mein (TypeScript)',
        language: 'typescript',
        explanation: 'Dekho Dog/Cat chorr kar real E-Commerce OOP code kaisa dikhta hai:',
        code: `// 1. ABSTRACTION: Contract define karo
interface PaymentGateway {
  pay(amountPkr: number): Promise<{ success: boolean; txId: string }>;
}

// 2. ENCAPSULATION: Internal state protect karo
class WalletAccount {
  private balancePkr = 0; // Bahar se direct change nahi ho sakta

  deposit(amount: number) {
    if (amount <= 0) throw new Error("Amount must be positive");
    this.balancePkr += amount;
  }

  getBalance(): number {
    return this.balancePkr;
  }
}

// 3. POLYMORPHISM: Ek hi interface, alag implementation
class StripeGateway implements PaymentGateway {
  async pay(amountPkr: number) {
    return { success: true, txId: "stripe_" + Date.now() };
  }
}

class JazzCashGateway implements PaymentGateway {
  async pay(amountPkr: number) {
    return { success: true, txId: "jc_" + Date.now() };
  }
}

// Checkout function ko farq nahi parta kaunsa gateway hai!
async function processCheckout(gateway: PaymentGateway, total: number) {
  return gateway.pay(total);
}`,
      },
      {
        title: 'Example 2: PHP OOP WordPress / Custom Backend Pattern',
        language: 'php',
        explanation: 'Tumhari CV mein PHP + WooCommerce hai — dekho WooCommerce andar se OOP kaise use karta hai:',
        code: `<?php
abstract class BaseNotifier {
    abstract public function send(string $to, string $message): bool;
}

class EmailNotifier extends BaseNotifier {
    public function send(string $to, string $message): bool {
        return wp_mail($to, 'Order Update', $message);
    }
}

class WhatsAppNotifier extends BaseNotifier {
    public function send(string $to, string $message): bool {
        // Call WhatsApp Cloud API
        return true;
    }
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'Encapsulation aur Abstraction mein kya difference hai? Log aksar confuse ho jaate hain.',
        weakAnswer: 'Dono data chupane ke liye hote hain.',
        strongAnswer: 'Abstraction DESIGN level par batata hai "kya karna hai" aur implementation details hide karta hai (jaise PaymentGateway interface sirf `pay()` dikhata hai). Encapsulation DATA PROTECTION level par fields aur methods ko ek class mein bundle karke direct unauthorized access rokta hai (`private` balance + validation method).',
      },
      {
        q: 'React mein classes kam aur Composition zyada kyun use hoti hai ("Composition over Inheritance")?',
        weakAnswer: 'React mein hooks aaye hain isliye.',
        strongAnswer: 'Deep Inheritance (`BaseCard -> ProductCard -> DiscountedCard -> FeaturedDiscountedCard`) brittle hierarchy banati hai. Composition mein chote reusable pieces (`<Card><Badge/><Price/></Card>` ya object delegates) combine karte hain — zyada flexible, zero tight coupling!',
      },
    ],
    quiz: [
      {
        q: 'Agar `CheckoutService` bina code badle `Stripe`, `JazzCash` aur `COD` sab ke saath kaam kar raha hai kyunki teeno `pay()` method implement karte hain, toh yeh kaunsa pillar hai?',
        options: ['Encapsulation', 'Polymorphism', 'Compilation', 'Recursion'],
        answerIndex: 1,
        explanation: 'Polymorphism ("many forms") caller ko ek unified interface ke zariye multiple implementations chalane deta hai.',
      },
      {
        q: 'Class property ko `private` rakh kar sirf validated methods ke through change karne ko kya kehte hain?',
        options: ['Inheritance', 'Polymorphism', 'Encapsulation', 'Overloading'],
        answerIndex: 2,
        explanation: 'Encapsulation internal state ko protect karta hai aur invariants enforce karta hai.',
      },
    ],
  },
  {
    code: 'ENG102',
    title: 'Communication & Presentation Skills',
    semester: 2,
    credits: '3-0',
    preReq: 'ENG101',
    category: 'Humanities & Comms',
    tagline: 'Clients, interviews, Loom videos aur technical demos mein apna kaam confidence se sell aur explain karna.',
    cvLink: 'Loom async demos, Freelance discovery calls, Interview storytelling & FYP Viva',
    realityCheck:
      'Tech market ka sabse bada sach: do developers same coding skill ke hon, toh job/project HAMESHA usay milta hai jo apni thinking clearly communicate kar sake! Tumhari CV mein **Loom**, **Slack**, **Remote Freelance** aur **Client Collaboration** already hai — yeh course usi ko sharpen karta hai.',
    whatYouActuallyLearned: [
      'Audience adaptation: Technical lead se architecture bolo, non-technical client se business value/ROI bolo',
      'STAR Interview Framework: Situation -> Task -> Action -> Result',
      'Async Video / Loom structure: Problem -> Demo -> Code trade-off -> Next step (in under 3 mins)',
      'Active listening & clarifying questions before writing code',
    ],
    story: {
      title: 'Kahani: Better Coder Rejected, Clear Communicator Hired!',
      narrative:
        'Ek remote interview mein Candidate A se pucha gaya "Dashboard kaise banaya?" Usne 5 minute tak bina ruke "useEffect useState Tailwind axios" bol diya — interviewer bore aur confused ho gaya. Ebad ne STAR approach use ki: "Client ko manual Excel reports mein 4 ghante lagte the (Situation). Mujhe real-time analytics dashboard banana tha (Task). Maine React + TypeScript mein modular chart components, memoized filters aur clean REST error boundaries banayin (Action). Reporting time 4 ghante se 10 seconds par aa gaya (Result)." Offer Ebad ko mila!',
    },
    situations: [
      {
        situation: 'Non-technical client bole: "Yeh React/TypeScript/Headless CMS kya hota hai? Mujhe bas sasti simple WordPress site chahiye."',
        whatHappens: 'Agar tum "Virtual DOM aur Type Safety" sunaoge toh client confuse ho kar bhaag jayega.',
        solution: 'Business impact mein translate karo: "Agar simple informational site hai toh WordPress best & budget-friendly hai. Agar fast app-like speed aur custom dashboard chahiye toh Next.js use karte hain taake Google SEO aur mobile conversion badhe."',
      },
      {
        situation: 'Interview mein koi sawal nahi aata — bilkul blank ho gaye!',
        whatHappens: 'Silent rehna ya galat bluff marna turant fail karwa deta hai.',
        solution: 'Honest structured answer do: "Is exact API ka syntax mujhe abhi yaad nahi, lekin architecture level par iska flow aise kaam karta hai... Aur main docs se 5 minute mein verify kar leta hoon." Senior engineers honesty + reasoning pasand karte hain!',
      },
    ],
    examples: [
      {
        title: 'Example 1: 60-Second Loom / Demo Script (Freelance Gold)',
        language: 'text',
        explanation: 'Har feature complete karne ke baad client ko yeh 4-step Loom bhejo:',
        code: `1. [0:00-0:20] GOAL: "Hi [Name], here is the updated WooCommerce AJAX search you requested."
2. [0:20-1:15] LIVE DEMO: Type query -> show instant dropdown -> show mobile view.
3. [1:15-1:45] EDGE CASES: "I also added debouncing (300ms) so fast typing doesn't overload the server, plus an empty-state fallback."
4. [1:45-2:00] NEXT STEP: "Let me know if you want category tags added next. Otherwise ready to deploy!"`,
      },
    ],
    interviewPrep: [
      {
        q: '"Tell me about yourself" — SMIU 8th sem + 4 yrs freelance ko kaise pitch karein?',
        weakAnswer: 'My name is Ebad, I study at SMIU and I know React and WordPress.',
        strongAnswer: 'Main Software Engineering final-year student hoon aur pichle 4 saal se production web apps aur custom WordPress/WooCommerce platforms build kar raha hoon. Meri strength modern frontend architecture (React, Next.js, TypeScript, Tailwind) ko real CMS/REST API backends aur AI-assisted workflows ke saath fast aur reliable tareeqe se ship karna hai.',
      },
    ],
    quiz: [
      {
        q: 'Interview mein kisi project ko explain karne ka sabse strong structure kaunsa hai?',
        options: [
          'Sirf libraries ke naam ginwana',
          'STAR (Situation -> Task -> Action -> Result)',
          'Sirf CSS colors batana',
          '5 minute bina ruke syntax sunana',
        ],
        answerIndex: 1,
        explanation: 'STAR framework interviewer ko turant samjhata hai ke problem kya thi, tumhara role kya tha, kya engineering decision liya aur kya impact nikla.',
      },
    ],
  },
  {
    code: 'MAT104',
    title: 'Discrete Structures',
    semester: 2,
    credits: '3-0',
    preReq: 'None',
    category: 'Math & Science',
    tagline: 'Computer science ka asli mathematical skeleton: Logic, Sets, Relations, Graphs, Trees & Proofs.',
    cvLink: 'Boolean conditionals, SQL Joins (Sets), React Component Tree, Git Graph (DAG) & Permissions',
    realityCheck:
      'Calculus continuous cheezon (waves/slopes) ke liye hai, lekin Computer discrete (0/1, steps, nodes) par chalta hai! Isliye Discrete Structures poori Software Engineering ki sabse important math hai: har `&& / ||`, SQL `INNER/LEFT JOIN` (Set theory!), Git commit history (DAG!), Role-Based Access Control (Relations!), aur Social Networks (Graphs!) sab MAT104 hain!',
    whatYouActuallyLearned: [
      'Propositional Logic & Truth Tables: De Morgan’s Laws — complex `if (!(a && b))` bugs solve karna',
      'Set Theory: Union, Intersection, Difference — exact SQL Joins & Array filtering',
      'Functions & Relations: One-to-Many / Many-to-Many mappings, Hashing',
      'Graphs & Trees: Directed Acyclic Graphs (Git, Next.js build deps), Trees (HTML DOM, React Fiber)',
      'Big-O Proof & Induction: Recursion aur algorithm runtime verify karna',
    ],
    story: {
      title: 'Kahani: De Morgan’s Law Bug Jisne Free Users Ko Admin Panel Dikha Diya!',
      narrative:
        'Ek developer ko condition likhni thi: "Agar user NOT logged in ho YA role NOT admin ho, toh block kar do." Usne jaldi mein likha `if (!(isLoggedIn && isAdmin))` ki jagah `if (!isLoggedIn && !isAdmin)`. Result? Logged-in normal user (`isLoggedIn=true, isAdmin=false`) ke liye `!isLoggedIn` false ho gaya aur `&&` ki wajah se poori condition false — normal user admin page mein ghus gaya!! De Morgan’s Law (`!(A && B) === !A || !B`) bolta hai ke AND ko negate karne par OR banta hai! Discrete Logic ki ek line na samajhne se security breach ho gaya.',
    },
    situations: [
      {
        situation: 'Complex form validation ya access control rule likhte waqt nested `if` aur `!` ulajh rahe hain.',
        whatHappens: 'Edge cases mein wrong users ko access mil jata hai ya valid users block ho jaate hain.',
        solution: '2-row Truth Table banao ya De Morgan’s Law apply karke positive early returns likho (`if (!user) return deny; if (!user.isAdmin) return deny;`).',
      },
      {
        situation: 'App mein "Mutual Friends" ya "Related Categories / Product Breadcrumbs" dikhane hain.',
        whatHappens: 'Loops mein $O(n^2)$ brute force code slow ho jata hai.',
        solution: 'Mutual items = Set Intersection (`new Set` -> O(1) lookup). Categories/Menus = Tree/Graph traversal (BFS/DFS)!',
      },
    ],
    examples: [
      {
        title: 'Example 1: De Morgan’s Laws & Set Operations in JavaScript',
        language: 'javascript',
        explanation: 'Discrete Logic aur Set Theory directly production code mein:',
        code: `// 1. De Morgan's Law in Auth Guard:
// Safe access ONLY if (isLoggedIn && isAdmin)
// Block condition = !(isLoggedIn && isAdmin) === (!isLoggedIn || !isAdmin)
function canAccessAdmin(user) {
  if (!user?.isLoggedIn || user.role !== "admin") {
    return false; // Clear, bug-free!
  }
  return true;
}

// 2. Set Theory: Common tags / Mutual skills (O(n) using Set)
const jobTags = ["react", "typescript", "nextjs", "tailwind"];
const cvTags = new Set(["react", "php", "typescript", "wordpress"]);
const matchingSkills = jobTags.filter((tag) => cvTags.has(tag)); // Intersection: ["react", "typescript"]`,
      },
      {
        title: 'Example 2: Graphs & Trees Jo Tum Roz Use Karte Ho',
        language: 'text',
        explanation: 'Discrete graphs sirf exam diagrams nahi — tumhari roz ki tools hain:',
        code: `HTML DOM / React Virtual DOM -> Rooted Tree (Parent -> Children nodes)
Git Commit History           -> Directed Acyclic Graph (DAG: parent pointers, no cycles)
npm / package.json deps      -> Dependency Graph (Topological Sort sets install order!)
Google Maps / Rider route    -> Weighted Graph (Shortest path = Dijkstra)`,
      },
    ],
    interviewPrep: [
      {
        q: 'Discrete Mathematics software development mein kahan use hoti hai?',
        weakAnswer: 'Sirf truth tables yaad karne mein.',
        strongAnswer: 'Boolean logic & De Morgan’s laws complex auth/validation bugs rokte hain; Set Theory SQL joins aur fast deduplication chalati hai; Trees DOM/React/indexes banate hain; aur DAGs Git history, build pipelines aur dependency resolution run karte hain.',
      },
    ],
    quiz: [
      {
        q: 'De Morgan’s Law ke mutabiq `!(isVerified && hasPaid)` kis ke barabar hai?',
        options: [
          '`!isVerified && !hasPaid`',
          '`!isVerified || !hasPaid`',
          '`isVerified || hasPaid`',
          '`isVerified && !hasPaid`',
        ],
        answerIndex: 1,
        explanation: 'Negation andar le jane par `&&` flip ho kar `||` ban jata hai: dono mein se ek bhi missing ho toh condition fail hogi.',
      },
      {
        q: 'Git commits aur package dependencies kis Discrete Structure ki real-world example hain?',
        options: ['Stack', 'Directed Acyclic Graph (DAG)', 'Hash Table', 'Matrix'],
        answerIndex: 1,
        explanation: 'Har commit ya package apne ancestors ki taraf directed edge rakhta hai aur cycle nahi bana sakta — isliye yeh DAG hai.',
      },
    ],
  },
  {
    code: 'SEN102',
    title: 'Software Engineering',
    semester: 2,
    credits: '3-0',
    preReq: 'None',
    category: 'Core SE',
    tagline: 'Coding vs Software Engineering ka asal farq: Process, SDLC, Teamwork, Cost of Change & Maintainability.',
    cvLink: 'Agile/Scrum workflows, Jira sprints & production lifecycle',
    realityCheck:
      'Yeh tumhari degree ka TITLE course hai! Programming = ek insaan laptop par code likhe jo aaj chal jaye. **Software Engineering** = aise systematic processes, architecture aur quality rules lagana ke **10 logon ki team 5 saal tak** software ko bina tode badha sake aur client budget/time mein deliver ho!',
    whatYouActuallyLearned: [
      'Programming vs Software Engineering (solo script vs scalable maintained product)',
      'SDLC Phases: Requirements -> Design -> Implementation -> Testing -> Deployment -> Maintenance',
      'Process Models: Waterfall (fixed govt/medical), Agile/Scrum (fast changing web/SaaS), Spiral (high-risk), Incremental',
      'Cost of Change Curve: Requirement phase mein bug fix = $1, Design = $10, Production = $1000!',
    ],
    story: {
      title: 'Kahani: "Sirf Code Likho" Mindset Ne 3 Mahine Ki Mehnat Waste Kar Di!',
      narrative:
        'Do freelancers ko ek Logistics Portal mila. Team A ne bina kuch plan kiye Day 1 se coding shuru kar di — "Agile kar rahe hain, fast banayenge!" 2 mahine baad pata chala client ko multi-branch inventory chahiye thi jo unke DB schema mein fit hi nahi hoti, tests zero the, aur ek screen fix karne par doosri toot jati thi. Team B ne pehle 1 hafta Requirements & Prototype (SEN102) client se sign karwaya, phir 2-week Sprints mein tested modules deliver kiye. Team B on-time launch hui — Team A rewrite karti reh gayi. Yeh hai Coding vs Software Engineering!',
    },
    situations: [
      {
        situation: 'Interviewer puche: "Tumne already 4 saal kaam kiya hai, phir BS Software Engineering degree tumhe ek normal coder se kaise alag banati hai?"',
        whatHappens: 'Student ghabra kar bolta hai "bas degree paper ke liye hai."',
        solution: 'Bolo: "Coding sirf syntax likhna hai. Software Engineering mujhe poora lifecycle — requirement ambiguity pakarna, scalable architecture choose karna, risk/cost estimate karna, automated quality gates lagana aur legacy systems ko safely evolve karna sikhati hai."',
      },
      {
        situation: 'Client ke requirements fixed aur legally regulated hain (jaise Hospital/Bank) vs startup jahan har week pivot hota hai.',
        whatHappens: 'Galat SDLC model choose karne se ya toh flexibility marti hai ya compliance fail hoti hai.',
        solution: 'Fixed, high-regulation projects mein Waterfall / V-Model (har phase verified sign-off). Evolving web/SaaS products mein Agile Scrum / Incremental sprints!',
      },
    ],
    examples: [
      {
        title: 'Example 1: SDLC Models Decision Matrix',
        language: 'text',
        explanation: 'Interview mein yeh table yaad ho toh har process question clear:',
        code: `Model        | Kab Use Karein                     | Kab Avoid Karein
-------------|------------------------------------|-------------------------
Waterfall    | Clear fixed specs, compliance/govt | Startup / changing UI
V-Model      | Safety-critical (medical/aviation) | Rapid MVP experiments
Agile/Scrum  | Web/SaaS, evolving client feedback | Zero client availability
Spiral       | High-risk R&D / huge budget        | Small 2-week agency site`,
      },
    ],
    interviewPrep: [
      {
        q: 'Coding aur Software Engineering mein kya difference hai?',
        weakAnswer: 'Dono ek hi cheez hain, SE mein documentation zyada hoti hai.',
        strongAnswer: 'Programming ek problem ka code solution likhna hai. Software Engineering "programming integrated over time and teams" hai — jisme requirements clarity, architecture tradeoffs, testing, maintainability, security aur predictable delivery shamil hoti hai.',
      },
      {
        q: 'Agile mein log bolte hain "No documentation, just code" — kya yeh sahi hai?',
        weakAnswer: 'Haan Agile mein docs nahi hote.',
        strongAnswer: 'Bilkul galat myth hai! Agile Manifesto kehta hai "Working software over comprehensive documentation" — iska matlab documentation ZERO karna nahi, balkay bloat ke bajaye lightweight, high-value docs (ADRs, API specs, README, acceptance criteria) rakhna hai.',
      },
    ],
    quiz: [
      {
        q: 'Ek bug ko fix karne ki cost sabse KAM kab hoti hai?',
        options: [
          'Production launch ke baad',
          'QA testing phase mein',
          'Requirements & Design phase mein',
          'Maintenance phase mein',
        ],
        answerIndex: 2,
        explanation: 'Requirement/Design mein ek line change karne mein 5 minute lagte hain; production mein wohi bug DB migration, downtime aur customer loss laata hai.',
      },
      {
        q: 'Ek fintech startup jis ke features har 2 hafte baad user feedback se badalte hain, uske liye kaunsa model best hai?',
        options: ['Pure Waterfall', 'Agile / Iterative Sprints', 'Big Bang', 'No process'],
        answerIndex: 1,
        explanation: 'Iterative sprints fast feedback loops aur working increments har 1–2 weeks mein dete hain.',
      },
    ],
  },
  {
    code: 'HSS102',
    title: 'Islamic Studies',
    semester: 2,
    credits: '2-0',
    preReq: 'None',
    category: 'Humanities & Comms',
    tagline: 'Amanat (data trust), Adl (fairness), Sidq (honest metrics) aur halal/ethical technology design.',
    cvLink: 'User privacy, Ethical AI, Dark-pattern refusal & Client honesty',
    realityCheck:
      'Tech mein sabse dangerous insaan woh hota hai jiske paas power (code) ho lekin ethics na hon! Dark patterns (hidden fees, fake countdown timers), user passwords plaintext rakhna, client ko fake hours bill karna, ya piracy scripts bechna — HSS102 + Professional Practice insaan ko trustworthy engineer banate hain jo long-term career aur barakah dono kamata hai.',
    whatYouActuallyLearned: [
      'Amanah (Trust): User ka personal data, passwords aur client IP tumhare paas amanat hai',
      'Sidq & Transparency: Honest timelines, realistic bug reporting aur zero deceptive UX (no dark patterns)',
      'Adl (Justice & Fairness): Inclusive accessibility, unbiased algorithms aur fair team credit',
    ],
    story: {
      title: 'Kahani: Client Ne Kaha "Fake Urgency Timer Lagao — 2 Left In Stock Even When 500 Available!"',
      narrative:
        'Ek e-commerce store owner ne bola checkout par har product ke neeche red text dikhao "Only 1 left! 14 people viewing right now" using `Math.random()`. Ebad ne politely samjhaya ke fake data (deceptive dark pattern) se temporary clicks milenge lekin jab customer pakar lega toh brand trust hamesha ke liye khatam hoga — uski jagah REAL low-stock alert (`stock <= 5`) aur real verified customer reviews lagaye. Conversion bhi badhi aur customer complaints bhi zero ho gayin!',
    },
    situations: [
      {
        situation: 'Freelance client pooche: "Is feature mein kitna time lagega?" jabke tumhe 3 din lagne hain par tumhe darr hai kaam na chala jaye.',
        whatHappens: 'Galat promise ("kal ho jayega") se tension, sloppy code aur trust breakage hoti hai.',
        solution: 'Honest & transparent estimation do with clear breakdown — long-term clients honesty par hi repeat work aur referrals dete hain.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Ethical vs Dark-Pattern Engineering Choices',
        language: 'text',
        explanation: 'Real UI decisions mein integrity kaise dikhti hai:',
        code: `Dark Pattern (Unethical)            -> Ethical Engineering
Hidden auto-renew checkbox          -> Explicit opt-in with clear pricing
Fake "14 people watching" randomizer-> Real inventory count or honest social proof
Impossible "Delete Account" maze    -> One-click clear data deletion & privacy`,
      },
    ],
    interviewPrep: [
      {
        q: 'Agar product manager bole aisa tracking ya dark pattern add karo jo user consent ke khilaf ho, toh kya karoge?',
        weakAnswer: 'Jo manager bolega chup chaap kar doonga.',
        strongAnswer: 'Main respectfully data/trust aur legal compliance risks (GDPR/brand churn) raise karunga aur alternative ethical UX propose karunga jo business goal bhi poora kare bina user ko dhoka diye.',
      },
    ],
    quiz: [
      {
        q: 'User passwords aur personal CNIC/phone data ko plaintext ke bajaye hash/encrypt karke rakhna kis engineering value ki misaal hai?',
        options: ['Amanat / Data Stewardship & Security Ethics', 'Premature Optimization', 'UI Styling', 'Waterfall Model'],
        answerIndex: 0,
        explanation: 'User data protect karna sirf technical task nahi balkay moral aur professional trust (Amanat) hai.',
      },
    ],
  },
  {
    code: 'SEN104',
    title: 'University Elective – I (Broadening Foundation)',
    semester: 2,
    credits: '3-0',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: 'Tech se bahar ki duniya samajhna: Economics, Management, Psychology ya Languages taake tum product bana sako, sirf code nahi.',
    cvLink: 'User behavior understanding, Client pricing & Product mindset',
    realityCheck:
      'SMIU curriculum mein 4 University Electives (`SEN104`, `SEN2055`, `SEN202`, `SEN408`) isliye rakhe jaate hain kyunki Software har industry (Finance, Health, Education, Retail, Psychology) ke liye banta hai! Ek engineer jo sirf syntax janta hai woh ticket taker rehta hai; jo business, human behavior aur domain samajhta hai woh Product Engineer banta hai.',
    whatYouActuallyLearned: [
      'Domain empathy: Software khud apna maqsad nahi, kisi human ya business problem ka tool hai',
      'Typical SMIU/HEC University Electives: Principles of Management, Psychology, Microeconomics, Marketing, Foreign Language / Entrepreneurship',
      'Translating non-tech problems into technical requirements',
    ],
    story: {
      title: 'Kahani: Psychology & Business Insight Ne Ek Simple Form Ki Sales 2x Kar Di!',
      narrative:
        'Ebad ne ek clinic booking site banayi. Pehle form mein 14 fields ek saath thi — 70% patients form band kar dete the. University Elective mein parhe "Cognitive Load & Progressive Disclosure" ka concept yaad aaya: form ko 3 chote steps mein toda (Step 1: Doctor & Date, Step 2: Name & Phone, Step 3: Confirm). Completion rate 30% se 68% par chala gaya bina backend ki ek line badle!',
    },
    situations: [
      {
        situation: 'Freelance client se website pricing decide karni hai ya business ROI samjhana hai.',
        whatHappens: 'Developer sirf "kitne pages hain" hisaab se sasta rate bata deta hai.',
        solution: 'Business/Economics lens lagao: Client ko kitna revenue ya time saving milegi? Value-based scope (pages + integrations + SEO + maintenance) define karo.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Multidisciplinary Skills -> Better Software Decisions',
        language: 'text',
        explanation: 'Dekho University Electives directly product decisions improve karte hain:',
        code: `Psychology   -> Cognitive load kam rakhna -> Progressive multi-step forms
Economics    -> ROI & Build vs Buy -> Kab custom code likhein vs WooCommerce/SaaS use karein
Management   -> Delegation & deadlines -> Realistic sprint commitments
Marketing    -> SEO & Conversion funnels -> Semantic HTML, fast LCP, clear CTAs`,
      },
    ],
    interviewPrep: [
      {
        q: 'Non-CS University Electives ek Software Engineer ko kaise help karte hain?',
        weakAnswer: 'Sirf GPA badhane ke liye hote hain.',
        strongAnswer: 'Software humesha kisi business ya human domain ke liye banta hai. Management, psychology aur economics ki samajh mujhe better UX decisions, clear client ROI communication aur Build-vs-Buy tradeoffs mein edge deti hai.',
      },
    ],
    quiz: [
      {
        q: 'Ek 14-field booking form ko 3 chote steps mein todna kis psychological/HCI principle par based hai?',
        options: ['SQL Normalization', 'Cognitive Load Reduction & Progressive Disclosure', 'Polymorphism', 'TCP Handshake'],
        answerIndex: 1,
        explanation: 'Users ek saath zyada fields dekh kar overwhelmed ho jate hain; steps mein todne se cognitive load kam hota hai.',
      },
    ],
  },
];
