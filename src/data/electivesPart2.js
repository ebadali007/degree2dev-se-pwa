export const ELECTIVES_PART_2 = [
  {
    id: 'sd-methodologies',
    num: 9,
    code: 'SENxxx',
    title: 'Software Development Methodologies',
    track: 'Management & Strategy',
    tagline: 'Scrum, Kanban, XP (Extreme Programming), TDD, DevOps & Shape Up — kab kaunsa workflow team ko 3x fast banata hai.',
    cvLink: 'Scrum Sprints, Kanban Maintenance Boards & Continuous Delivery',
    realityCheck:
      'Har company "Agile" bolti hai, lekin Product startup par **Scrum**, Agency support/bug-fix queue par **Kanban**, aur high-reliability engineering par **XP (TDD + Pair Programming + CI)** chalta hai! Galat methodology team par thopne se daily meetings hi saara din kha jati hain.',
    story: {
      title: 'Kahani: Support Team Par Forced 2-Week Scrum Laga Diya — Urgent Production Bugs 10 Din Wait Karne Lage!',
      narrative:
        'Ek maintenance & WordPress client agency mein daily urgent tickets aate the. Manager ne strict 2-week Scrum laga diya: "Sprint lock hai, koi naya ticket beech mein nahi aayega!" Clients bharak gaye! Jab team **Kanban (Continuous Flow + WIP Limit = 2)** par shift hui, toh urgent fixes turant pick hone lage bina artificial sprint borders ke!',
    },
    situations: [
      {
        situation: 'Team ke 5 devs ne ek saath 15 Jira tickets "In Progress" mein daal rakhe hain aur week end par EK bhi finish nahi hua!',
        whatHappens: 'Context switching se sab aadha adhoora rehta hai.',
        solution: 'Kanban **WIP Limit (Work-In-Progress)** lagao: Ek developer max 1–2 tickets In Progress rakh sakta hai — "Stop starting, start finishing!"',
      },
    ],
    examples: [
      {
        title: 'Example 1: Scrum vs Kanban vs XP Quick Selector',
        language: 'text',
        explanation: 'Team ke kaam ke nature ke mutabiq methodology select karo:',
        code: `Scrum  -> Fixed 1-2 week Sprints -> New Product Features & Predictable Roadmaps
Kanban -> Continuous Flow + WIP   -> Maintenance, Agency Support, Bug Triage
XP     -> TDD + Pair + Continuous -> High-risk complex core logic`,
      },
    ],
    interviewPrep: [
      {
        q: 'Scrum aur Kanban mein kya difference hai aur kab kaunsa better hai?',
        weakAnswer: 'Scrum mein board hota hai, Kanban mein bhi.',
        strongAnswer: 'Scrum fixed-length Sprints, defined roles (PO/SM/Dev) aur committed sprint backlog par chalta hai — product feature teams ke liye best. Kanban continuous flow hai with strict WIP limits aur zero forced sprint boundaries — support, DevOps aur unpredictable client request queues ke liye superior.',
      },
    ],
    quiz: [
      {
        q: 'Kanban board par "WIP Limit" lagane ka sabse bada faida kya hai?',
        options: [
          'Developers ko kaam kam milta hai',
          'Multitasking kam hoti hai, bottlenecks turant dikhte hain aur tickets jaldi "Done" hote hain',
          'Git branches delete hoti hain',
          'Bugs badhte hain',
        ],
        answerIndex: 1,
        explanation: 'WIP limits "Start finishing instead of starting everything" enforce karti hain.',
      },
    ],
  },
  {
    id: 'security-testing',
    num: 10,
    code: 'SENxxx',
    title: 'Software Security Testing & Code Assessment',
    track: 'Quality & Security',
    tagline: 'Code audit karne ka hacker-defensive art: Threat Modeling (STRIDE), SAST, DAST, Dependency Audits & Pentest Basics.',
    cvLink: 'Audit AI-generated PHP/Next.js code, `npm audit`, WordPress plugin security checks',
    realityCheck:
      'AI coding tools ke zamane mein **Code Assessment** sabse in-demand skill hai! Kyunki ChatGPT/Claude kabhi kabhar working code deta hai jisme **XSS, SSRF, Path Traversal, ya Weak Auth** chupi hoti hai. Security Testing elective tumhe code ko attacker ki aankh se parhna sikhata hai BEFORE hackers usay exploit karein!',
    story: {
      title: 'Kahani: `npm install` Kiya Ek Random Helper Package Aur Crypto Wallet Keys Leak Hone Lagin!',
      narrative:
        'Ek developer ne date formatting ke liye unknown 50-star npm package install kiya. Kuch weeks baad `npm audit` / dependency scan chalaya toh pata chala ek transitive sub-dependency `.env` variables read karne ki koshish kar rahi thi (**Supply Chain Attack**)! Lockfile discipline, `npm audit`, minimal dependencies aur SAST scanning ne project ko bacha liya.',
    },
    situations: [
      {
        situation: 'WordPress ya PHP mein user ko profile invoice PDF ya image upload/download karne deni hai.',
        whatHappens: 'Agar filename sanitize na ho toh attacker `?file=../../../../wp-config.php` daal kar DB password parh leta hai (**Path Traversal**)!',
        solution: 'Hamesha `basename()` + strict whitelist allowlist + safe storage path checks lagao!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Security Code Review Red-Flags Checklist',
        language: 'text',
        explanation: 'Har PR review ya AI output check karte waqt yeh 5 cheezein scan karo:',
        code: `1. Raw HTML injection: dangerouslySetInnerHTML / unescaped PHP echo -> Sanitize/Escape!
2. Raw SQL string interpolation: "WHERE id = " + id -> Parameterized Prepared Statements!
3. Missing AuthZ check: Logged-in user dusre user ki ID fetch kar sake -> Enforce ownership!
4. Path Traversal: fs.readFile(userPath) -> Use basename + strict allowlist!
5. Secret Leak: API keys in client JS / git commits -> Move to server .env & rotate!`,
      },
    ],
    interviewPrep: [
      {
        q: 'SAST aur DAST security testing mein kya difference hai?',
        weakAnswer: 'Dono hacking tools hain.',
        strongAnswer: 'SAST (Static Application Security Testing) bina app run kiye source code/AST scan karta hai (e.g., Semgrep, ESLint security rules, SonarQube) taake dev phase mein SQLi/secrets pakde jayein. DAST (Dynamic) running app par bahar se requests bhej kar runtime flaws (auth bypass, headers, XSS) test karta hai.',
      },
    ],
    quiz: [
      {
        q: 'URL parameter `?download=../../.env` ke zariye server ki secret file access karna kis vulnerability ki example hai?',
        options: ['CORS', 'Path Traversal (Directory Traversal)', 'CSS Grid Overflow', 'Memoization'],
        answerIndex: 1,
        explanation: 'Unsanitized file paths attacker ko unintended server directories browse karne dete hain.',
      },
    ],
  },
  {
    id: 'soa',
    num: 11,
    code: 'SENxxx',
    title: 'Service Oriented Architecture (SOA & APIs)',
    track: 'Architecture & Code',
    tagline: 'Applications ko interoperable Services (REST, GraphQL, Webhooks, ESB/Gateways, OpenAPI) ke zariye jorna.',
    cvLink: 'Headless WordPress REST API, Stripe/Shipping Webhooks & Next.js Backend Integration',
    realityCheck:
      'Jab tumhara **Next.js Frontend**, **WordPress Headless CMS**, **Stripe Payments**, aur **Courier Tracking API** ek saath mil kar ek store chalate hain — toh woh literal **Service-Oriented Architecture (SOA)** hai! Services independent hoti hain, clean contracts (OpenAPI/JSON schemas) ke zariye baat karti hain, aur ek fail ho toh circuit breaker poori app ko nahi girata.',
    story: {
      title: 'Kahani: Courier Tracking API Down Hui Aur Hamari Poori Website Hang Ho Gayi!',
      narrative:
        'Checkout aur My Orders page har load par Courier Partner ki external API synchronously wait karta tha (default no timeout = 60s hang!). Ek din Courier server slow hua aur hamara poora site thread pool jam ho gaya! SOA Resilience lagaya: **Strict 2.5s Timeout + Circuit Breaker + Cached Last Status** — jab Courier down hota hai, site instant fallback dikhati hai "Tracking temporarily delayed" aur baqi checkout 100% chalta rehta hai!',
    },
    situations: [
      {
        situation: 'Payment gateway payment complete hone par Webhook bhejta hai — kabhi kabhi network glitch par same webhook 3 baar aata hai.',
        whatHappens: '3 duplicate confirmation emails aur 3 baar inventory deduct ho jati hai!',
        solution: 'SOA **Idempotent Consumer** pattern lagao: har webhook `event_id` DB mein record karo; agar same `event_id` dobara aaye toh `200 OK` return karke ignore kar do!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Resilient Service Call with Timeout (AbortSignal)',
        language: 'javascript',
        explanation: 'External APIs par kabhi infinite wait mat karo:',
        code: `async function fetchShippingStatus(trackingId) {
  try {
    const res = await fetch(\`https://api.courier.pk/track/\${trackingId}\`, {
      signal: AbortSignal.timeout(2500), // Hard 2.5s timeout!
    });
    if (!res.ok) throw new Error("Upstream error");
    return await res.json();
  } catch {
    // Graceful Degradation instead of crashing the whole page!
    return { status: "Tracking temporarily unavailable", cached: true };
  }
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'Service-to-Service integration mein Circuit Breaker aur Graceful Degradation kya hote hain?',
        weakAnswer: 'Try catch lagana.',
        strongAnswer: 'Agar ek downstream service baar-baar fail ho rahi ho toh Circuit Breaker temporarily calls rok kar fast-fail karta hai (taake threads aur timeouts pile up na hon), aur Graceful Degradation user ko fallback/cached state dikhata hai taake baqi app zinda rahe.',
      },
    ],
    quiz: [
      {
        q: 'External Webhook (jaise Stripe `payment_intent.succeeded`) 2 baar receive hone par duplicate order na bane — is property ko kya kehte hain?',
        options: ['Recursion', 'Idempotency', 'Polymorphism', 'Overfitting'],
        answerIndex: 1,
        explanation: 'Idempotent operation ek se zyada baar chalne par bhi same single state change produce karta hai.',
      },
    ],
  },
  {
    id: 'verification-techniques',
    num: 12,
    code: 'SENxxx',
    title: 'Software Verification Techniques',
    track: 'Quality & Security',
    tagline: 'Static Analysis, Model Checking, Peer Code Reviews, Symbolic Checking & Formal Verification Pipelines.',
    cvLink: 'TypeScript Type Narrowing, PR Reviews, Linting AST Rules & Zero-Bug Checklists',
    realityCheck:
      'Testing code ko RUN karke bugs dhoondhti hai; **Verification Techniques** aksar code run kiye BINA (static analysis, type proofs, formal inspection) bugs pakarti hain — aur yeh 10x sasta aur deeper hota hai!',
    story: {
      title: 'Kahani: `user.profile.avatar` Production Par Crash Hua — Static Type Verification Ne 1 Second Mein Pakra!',
      narrative:
        'Plain JS mein `user.profile.avatar` likha tha — tests mein hamesha logged-in user tha isliye pass ho gaya. Production par guest user ke liye `profile` null tha aur crash! Jab TypeScript `strictNullChecks` (Static Verification) on kiya, toh compiler ne bina app chalaye sab 14 jagah red underline kar di jahan `profile` null ho sakta tha!',
    },
    situations: [
      {
        situation: 'Team mein PR code reviews sirf "Looks good to me (LGTM)" par approve ho rahe hain.',
        whatHappens: 'Subtle edge cases aur naming issues code mein ghus jaate hain.',
        solution: 'Structured Verification Checklist use karo: Null/Edge guards? Auth check? Query index? Error state? Cleanup?',
      },
    ],
    examples: [
      {
        title: 'Example 1: Static Type Verification Catching Null-Pointer Bugs Before Runtime',
        language: 'typescript',
        explanation: 'JavaScript vs TypeScript Strict Verification:',
        code: `interface User { name: string; profile?: { avatarUrl: string } }

function getAvatar(user: User): string {
  // return user.profile.avatarUrl; // <- TS Compile Error: 'user.profile' is possibly 'undefined'!
  return user.profile?.avatarUrl ?? "/default-avatar.png"; // Verified safe!
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'Static Analysis / Type Verification aur Dynamic Testing mein kya difference hai?',
        weakAnswer: 'Static code dekhta hai aur dynamic chalata hai.',
        strongAnswer: 'Static verification (TypeScript, ESLint, SAST, Formal Inspection) ALL code paths par bina execute kiye structural/type/security invariants check karti hai. Dynamic testing actual runtime execution aur integrations verify karti hai — dono mil kar strongest safety net banate hain.',
      },
    ],
    quiz: [
      {
        q: 'TypeScript `strictNullChecks` aur ESLint kis category ki verification techniques hain?',
        options: ['Dynamic Penetration Testing', 'Static Verification / Static Analysis', 'Load Testing', 'Database Sharding'],
        answerIndex: 1,
        explanation: 'Yeh code ko execute kiye bina AST aur type graph par flaws detect karte hain.',
      },
    ],
  },
  {
    id: 'data-warehouse',
    num: 13,
    code: 'SENxxx',
    title: 'Data Ware House (BI & Analytics Systems)',
    track: 'Data & AI',
    tagline: 'Analytics ka Engine: OLTP vs OLAP, ETL Pipelines, Star Schema (Facts & Dimensions) & Historical Trends.',
    cvLink: 'Web Application & Analytics Dashboard (Revenue trends, Cohort metrics, KPI Rollups)',
    realityCheck:
      'Ebad ki CV par **"Web Application & Analytics Dashboard"** featured project hai! Agar interviewer puche "Agar is dashboard par 50 million historical orders ki reporting dikhani ho toh normal MySQL `wp_posts` par kaise chalegi?" — toh **Data Warehouse (OLAP, ETL, Fact vs Dimension Tables)** tumhe pro architect banata hai!',
    story: {
      title: 'Kahani: "2024 Mein Karachi Electronics Ki Sales Kitni Thin?" — Product Price Change Ne Purani Reports Bigar Din!',
      narrative:
        'Normalized OLTP DB mein Jab Shirt ka category "Apparel" se "Menswear" badla, toh pichle saal ki historical reports kharab ho gayin! **Data Warehouse (Star Schema)** mein **Fact Table** (`fact_sales`: amount, qty, date_key, product_key) historical snapshot rakhti hai aur **Dimension Tables** (`dim_date`, `dim_product`, `dim_region`) slice-and-dice fast banati hain — saalon ka trend 20ms mein chart par render hota hai!',
    },
    situations: [
      {
        situation: 'Analytics dashboard mein multiple sources (WooCommerce Orders + Google Ads + Stripe Fees) ka combined profit chart dikhana hai.',
        whatHappens: 'Browser frontend par 3 APIs join karne se slow aur inconsistent numbers aate hain.',
        solution: 'Nightly/Hourly **ETL Pipeline** (Extract -> Transform currency/dates -> Load into Analytics Schema) banao taake dashboard clean single source se read kare!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Star Schema for E-Commerce Analytics Dashboard',
        language: 'sql',
        explanation: 'Fact table (numbers/events) surrounded by Dimension tables (who, what, where, when):',
        code: `-- FACT TABLE (Millions of measurable events)
-- fact_sales(sale_id, date_key, product_key, region_key, qty, revenue_paisas)

-- DIMENSION TABLES (Descriptive attributes for fast GROUP BY filters)
-- dim_date(date_key, full_date, month, quarter, is_eid_season)
-- dim_region(region_key, city, province)

SELECT d.month, r.city, SUM(f.revenue_paisas) / 100 AS total_pkr
FROM fact_sales f
JOIN dim_date d ON f.date_key = d.date_key
JOIN dim_region r ON f.region_key = r.region_key
GROUP BY d.month, r.city;`,
      },
    ],
    interviewPrep: [
      {
        q: 'OLTP Database aur OLAP Data Warehouse mein kya farq hai?',
        weakAnswer: 'Data warehouse bada database hota hai.',
        strongAnswer: 'OLTP (Online Transaction Processing) daily live reads/writes (checkout, user signup) ke liye normalized aur high-concurrency hoti hai. OLAP (Data Warehouse) denormalized Star/Snowflake schemas aur ETL pipelines use karti hai taake historical multi-source data par complex analytical aggregations super fast chalein.',
      },
    ],
    quiz: [
      {
        q: 'Star Schema mein `revenue_pkr` aur `units_sold` jaisi measurable numbers kis table mein store hoti hain?',
        options: ['Dimension Table', 'Fact Table', 'CSS File', 'JWT Cookie'],
        answerIndex: 1,
        explanation: 'Fact table numeric measurements/events rakhti hai jabke Dimension tables unke descriptive context (Date, City, Product).',
      },
    ],
  },
  {
    id: 'visual-programming',
    num: 14,
    code: 'SENxxx',
    title: 'Visual Programming',
    track: 'Architecture & Code',
    tagline: 'Event-Driven GUIs, Component Trees, Layout Managers, State Binding & Desktop/Web UI Foundations.',
    cvLink: 'React Event-Driven UI, JSX Visual Trees, Forms & Interactive Dashboards',
    realityCheck:
      'University mein Visual Programming aksar C# WinForms / WPF par parhate hain — students sochte hain yeh purani desktop cheez hai! Asal mein **Event Loops, Event Listeners (`onClick`), Two-Way Data Binding, Component Trees aur Layout Boxes** bilkul wahi mental model hain jo React, Flutter aur Next.js mein aaj bhi chalte hain!',
    story: {
      title: 'Kahani: Console Loop Se GUI Event Loop — "Mera Button Click Freeze Kyun Hua?"',
      narrative:
        'Jab developer ne console (`scanf`/`cin`) chorr kar pehli baar GUI form banaya aur `onClick` ke andar 10-second heavy file loop chala diya, poori window "Not Responding" ho gayi! Visual Programming sikhata hai ke har GUI (WinForms ho ya React Browser!) ek **Single UI Main Thread Event Loop** par chalta hai — heavy I/O hamesha Async/Background thread par chalao taake UI responsive rahe!',
    },
    situations: [
      {
        situation: 'Complex form mein checkbox tick karne par 3 dependent fields dikhni aur calculate honi chahiye.',
        whatHappens: 'Manual DOM manipulation (`document.getElementById(...).style.display`) se spaghetti bugs bante hain.',
        solution: 'Declarative Data-Binding (WPF/React style): UI ko State ka pure function banao (`{isEnabled && <TaxSection />}`)!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Imperative DOM Mutation vs Declarative Event-Driven UI (React)',
        language: 'jsx',
        explanation: 'Visual Programming evolution: manual UI steps se state-driven rendering:',
        code: `// Declarative Event-Driven State Binding
function InvoiceToggle() {
  const [includeTax, setIncludeTax] = useState(true);
  const total = includeTax ? 1170 : 1000;

  return (
    <label className="flex items-center gap-2">
      <input type="checkbox" checked={includeTax} onChange={(e) => setIncludeTax(e.target.checked)} />
      <span>Final Total: Rs. {total}</span>
    </label>
  );
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'Event-Driven Programming aur Procedural CLI execution mein kya difference hai?',
        weakAnswer: 'GUI mein buttons hote hain.',
        strongAnswer: 'Procedural CLI program top-to-bottom predetermined order mein chalta hai. Event-Driven GUI (Desktop ya React Browser) ek continuous Event Loop run karta hai jo user interactions, timers aur network callbacks par asynchronously handlers fire karta hai without blocking UI.',
      },
    ],
    quiz: [
      {
        q: 'GUI / Browser main UI thread par synchronous 5-second CPU loop chalane se kya hota hai?',
        options: [
          'UI aur zyada smooth ho jati hai',
          'UI event loop block hone se clicks, scrolling aur animations freeze ho jaate hain',
          'CSS compile ho jati hai',
          'Memory free hoti hai',
        ],
        answerIndex: 1,
        explanation: 'UI rendering aur event handling ek hi main thread share karte hain.',
      },
    ],
  },
  {
    id: 'data-mining',
    num: 15,
    code: 'SENxxx',
    title: 'Fundamentals of Data Mining',
    track: 'Data & AI',
    tagline: 'Bade data se hidden patterns nikalna: Classification, Clustering (K-Means), Association Rules & Anomaly Detection.',
    cvLink: 'E-Commerce "Frequently Bought Together", Customer Segmentation & Fraud Alerts',
    realityCheck:
      'Data Warehouse historical data store karta hai; **Data Mining** us data se paisa aur insights nikalti hai! Jab WooCommerce/Daraz dikhata hai *"Customers who bought Laptop Bag also bought Wireless Mouse"* (**Association Rules / Apriori**), ya VIP vs Churn-risk customers group karta hai (**K-Means Clustering**), toh yeh pure Data Mining hai!',
    story: {
      title: 'Kahani: Store Par "Frequently Bought Together" Feature Ne Average Order Value 28% Badha Di!',
      narrative:
        'Ek WooCommerce store sirf "Latest Products" dikhata tha. Ebad ne historical orders analyze karke dekha ke jo customers Phone Cover lete hain unmein se 42% Screen Protector bhi alag se search karte hain (**Support & Confidence**!). Jab product page par smart bundle dikhaya, toh Average Order Value 28% jump kar gayi!',
    },
    situations: [
      {
        situation: 'Analytics platform par suspicious fake orders / fraud pakarna hai without manually har order check kiye.',
        whatHappens: 'Fake COD orders dispatch karne se courier return charges badh jaate hain.',
        solution: 'Data Mining **Classification / Anomaly Detection**: past cancellation patterns (new IP + odd hour + 5 high-value items + unverified phone) par risk score calculate karo!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Association Rule Mining ("Bought Together" Confidence Calculator)',
        language: 'javascript',
        explanation: 'Market Basket Analysis sirf clear counting math hai:',
        code: `// 100 total orders:
// 40 orders contain "PhoneCase"
// 30 orders contain BOTH "PhoneCase" AND "ScreenGuard"
const support = 30 / 100;             // 0.30 (30% of all orders)
const confidence = 30 / 40;           // 0.75 -> 75% PhoneCase buyers also buy ScreenGuard!
// Rule: If Confidence >= 60%, show "Frequently Bought Together" bundle on product page!`,
      },
    ],
    interviewPrep: [
      {
        q: 'Supervised Classification aur Unsupervised Clustering mein kya farq hai? Real e-commerce example do.',
        weakAnswer: 'Dono AI algorithms hain.',
        strongAnswer: 'Classification (Supervised) mein pehle se labeled categories hoti hain — jaise past data se naya order "Fraud" vs "Legitimate" predict karna. Clustering (Unsupervised, e.g. K-Means) bina labels ke similar users ko natural groups mein baant-ti hai — jaise high-spend frequent buyers vs discount-only shoppers.',
      },
    ],
    quiz: [
      {
        q: 'Bina kisi pre-defined labels ke customers ko purchase behavior ke basis par 4 natural segments mein group karna kya kehlata hai?',
        options: ['SQL Normalization', 'Unsupervised Clustering', 'Encryption', 'Waterfall'],
        answerIndex: 1,
        explanation: 'Clustering unlabeled data mein hidden natural groups discover karti hai.',
      },
    ],
  },
  {
    id: 'game-developments',
    num: 16,
    code: 'SENxxx',
    title: 'Game Developments',
    track: 'Architecture & Code',
    tagline: 'Real-Time Simulation Engineering: Game Loop (Input -> Update -> Render), Delta Time, Physics, ECS & State Machines.',
    cvLink: '60fps Web Animations, Canvas/Interactive Games, Gamification (XP/Streaks in PWAs!)',
    realityCheck:
      'Game Development sirf games banane ke liye nahi — yeh **Real-Time Systems & State Architecture** ka masterclass hai! Tumhare BolEnglish aur Degree2Dev PWA mein **XP, Daily Streaks, Gamified Drills, 3D Flashcards aur smooth 60fps UI** chal rahi hai — aur Game Dev ka **Delta-Time Loop** aur **Entity-Component Architecture** React/Canvas interactive apps ko rock-solid banata hai!',
    story: {
      title: 'Kahani: 120Hz Gaming Monitor Par Character 2x Tez Bhaagne Laga Jabke 60Hz Par Normal Tha!',
      narrative:
        'Beginner developer ne likha `player.x += 5;` har frame mein! 60fps laptop par character 300px/sec chala, lekin 120fps monitor par **600px/sec** double speed bhaagne laga! Game Dev ka sabse pehla rule: **`deltaTime` (dt)** — movement ko frame count par nahi, actual elapsed seconds par multiply karo: `player.x += speedPerSec * dt`! Chahe 30Hz ho ya 144Hz, speed har device par exact same rahegi!',
    },
    situations: [
      {
        situation: 'Interactive Canvas app ya gamified learning exercise banani hai jo har phone aur monitor par same speed se chale.',
        whatHappens: 'Frame-rate dependent logic fast phones par unplayable ho jati hai.',
        solution: '`requestAnimationFrame(timestamp)` mein `dt = (timestamp - lastTime) / 1000` nikaal kar saare updates `dt` par scale karo!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Frame-Rate Independent Game Loop (`deltaTime`) in JS',
        language: 'javascript',
        explanation: 'Har real-time game aur smooth canvas simulation ka dil:',
        code: `let lastTime = performance.now();
let x = 0;
const SPEED_PX_PER_SEC = 180;

function gameLoop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.1); // Cap dt on tab switch!
  lastTime = now;

  // 1. Update physics/state independently of FPS
  x += SPEED_PX_PER_SEC * dt;
  // 2. Render frame
  drawPlayer(x);
  requestAnimationFrame(gameLoop);
}
requestAnimationFrame(gameLoop);`,
      },
    ],
    interviewPrep: [
      {
        q: 'Game loop mein `deltaTime` kyun use karte hain aur `Math.min(dt, 0.1)` cap kyun lagate hain?',
        weakAnswer: 'Smooth chalne ke liye.',
        strongAnswer: '`deltaTime` movement aur physics ko monitor refresh rate (60Hz vs 120Hz) se independent banata hai. Aur jab user browser tab switch karke 10 seconds baad wapas aaye toh huge `dt` spike se character deewar ke paar teleport na ho jaye — isliye max `dt` cap lagate hain.',
      },
    ],
    quiz: [
      {
        q: 'Agar animation `x += 4` per frame chal rahi ho bina `deltaTime` ke, toh 120Hz screen par 60Hz screen ke muqable animation kitni tez chalegi?',
        options: ['Aadhi speed (0.5x)', 'Same speed (1x)', 'Double speed (2x)', 'Bilkul nahi chalegi'],
        answerIndex: 2,
        explanation: '120 frames/sec mein 120 baar +4 add hoga vs 60 baar — isliye hamesha `dt` multiply karte hain.',
      },
    ],
  },
];
