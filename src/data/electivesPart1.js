export const ELECTIVES_PART_1 = [
  {
    id: 'design-patterns',
    num: 1,
    code: 'SENxxx',
    title: 'Design Patterns',
    track: 'Architecture & Code',
    tagline: 'Repeated software problems ke battle-tested solutions (Creational, Structural, Behavioral — GoF).',
    cvLink: 'React Hooks/Context, WordPress Hooks (Observer!), API Adapters & Strategy Patterns',
    realityCheck:
      'Design Patterns koi fancy academic jargon nahi — tum pehle se WordPress `add_action` (**Observer**), React Context/Provider (**Dependency Injection**), aur Axios interceptors (**Decorator / Chain of Responsibility**) use kar rahe ho! Jab patterns ka naam aur intent samajh aa jaye, toh har team architecture problem 5 minute mein solve hota hai.',
    story: {
      title: 'Kahani: `NotificationService` Jisme Har Naya Channel (Email, SMS, WhatsApp, Slack) Code Tod Deta Tha!',
      narrative:
        'Jab bhi order place hota, code mein 4 hardcoded function calls thin: `sendEmail(); sendSms(); sendWhatsApp();`. Har baar naya channel add hota ya client bolta "SMS band kar do", core Checkout function edit karna parta! **Observer Pattern** lagaya: Checkout sirf ek event emit karta hai `eventBus.emit("ORDER_PAID", order)` — Email, SMS, WhatsApp listeners alag register hote hain (bilkul WordPress `do_action("woocommerce_payment_complete")` ki tarah!). Checkout zero touch aur infinite extensibility!',
    },
    situations: [
      {
        situation: 'Multiple discount strategies hain (Eid Flat 500, VIP 15%, First-Order 10%) aur har mahine nayi aati hai.',
        whatHappens: 'Giant `if/else` chain testing nightmare ban jati hai.',
        solution: '**Strategy Pattern** lagao: har discount ki apni small isolated function/object strategy map mein rakho (`strategies[code](subtotal)`).',
      },
      {
        situation: '3rd-party external API ka weird response format hai jo tumhare pooray UI mein phail raha hai.',
        whatHappens: 'External API field rename hone par 20 UI components toot jaate hain.',
        solution: '**Adapter Pattern** lagao: ek boundary mapper external shape ko tumhare clean internal interface mein translate kare.',
      },
    ],
    examples: [
      {
        title: 'Example 1: Strategy + Factory Pattern in TypeScript (Zero `if/else` Bloat)',
        language: 'typescript',
        explanation: 'Shipping fee calculation alag cities/tiers ke liye:',
        code: `type ShippingCalculator = (weightKg: number) => number;

const shippingStrategies: Record<string, ShippingCalculator> = {
  karachi_same_day: (kg) => 200 + kg * 40,
  nationwide_std: (kg) => 350 + kg * 80,
  free_vip: () => 0,
};

function getShippingFee(tier: string, weightKg: number): number {
  const strategy = shippingStrategies[tier] ?? shippingStrategies.nationwide_std;
  return strategy(weightKg);
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'Apne real React ya WordPress kaam mein kaunse Design Patterns dekhe ya use kiye hain?',
        weakAnswer: 'Singleton aur Factory naam sune hain.',
        strongAnswer: 'WordPress hooks (`add_action`/`add_filter`) pure **Observer / Publish-Subscribe** aur **Intercepting Filter** patterns hain. React mein Higher-Order Components/Custom Hooks **Decorator / Facade** ka kaam karte hain, aur backend/API mappers mein **Adapter** aur **Strategy** patterns use karta hoon.',
      },
    ],
    quiz: [
      {
        q: 'WordPress ka `add_action("save_post", callback)` aur JS `addEventListener` kis Design Pattern par based hain?',
        options: ['Singleton', 'Observer (Event-Driven)', 'Builder', 'Flyweight'],
        answerIndex: 1,
        explanation: 'Ek subject event broadcast karta hai aur multiple registered observers react karte hain without tight coupling.',
      },
    ],
  },
  {
    id: 'software-testing-qa',
    num: 2,
    code: 'SENxxx',
    title: 'Software Testing & Quality Assurance',
    track: 'Quality & Security',
    tagline: 'Test Design Techniques, Regression Suites, Test Plans, Automation & Defect Lifecycle.',
    cvLink: 'Automated Unit/Integration/E2E testing, Regression Prevention & QA Bug Triage',
    realityCheck:
      'Testing ka matlab sirf "click karke dekhna page khul raha hai" nahi! Jab ek developer ek bug fix karta hai aur doosri purani cheez toot jati hai (**Regression**), tab automated Regression Suite hero banti hai. Is elective mein Test Case Design, Mocking APIs, aur CI pipelines ki poori science hai.',
    story: {
      title: 'Kahani: Friday Evening Minor CSS Fix Ne Checkout Submit Button Tod Diya!',
      narrative:
        'Friday 6 PM ko designer ne footer padding fix ki — par ek z-index overlay invisible ho kar "Place Order" button ke upar baith gaya! Weekend par 0 orders aaye! Agar ek simple Playwright E2E smoke test ("user can click Place Order and reach confirmation") CI mein chalta, toh PR merge hone se pehle hi fail ho jata!',
    },
    situations: [
      {
        situation: 'Frontend test karna hai jabke backend API slow ya offline hai.',
        whatHappens: 'Tests network failure ki wajah se randomly fail hote hain (Flaky Tests!).',
        solution: '**Mocking / Stubbing**: `vi.fn()` ya MSW (Mock Service Worker) se predictable API JSON mock karo taake test fast aur deterministic chale!',
      },
    ],
    examples: [
      {
        title: 'Example 1: AAA Pattern (Arrange -> Act -> Assert) Unit Test',
        language: 'javascript',
        explanation: 'Har clean test 3 crisp parts mein likha jata hai:',
        code: `test("applies 10% VIP discount accurately", () => {
  // 1. Arrange
  const cart = [{ price: 1000, qty: 2 }];
  // 2. Act
  const finalTotal = computeTotal(cart, { isVip: true });
  // 3. Assert
  expect(finalTotal).toBe(1800);
});`,
      },
    ],
    interviewPrep: [
      {
        q: 'Smoke Testing, Sanity Testing aur Regression Testing mein kya farq hai?',
        weakAnswer: 'Sab bug dhoondhne ke liye hain.',
        strongAnswer: 'Smoke test build ke core critical flows check karta hai ("kya app zinda hai?"). Sanity test kisi specific fix ke baad us area ki quick verification hai. Regression suite ensure karta hai ke naye changes ne kisi purani working functionality ko break nahi kiya.',
      },
    ],
    quiz: [
      {
        q: 'Kisi naye feature merge hone ke baad purana working feature toot jaye toh usay kya kehte hain?',
        options: ['Syntax Error', 'Regression Bug', 'Load Balancing', 'Polymorphism'],
        answerIndex: 1,
        explanation: 'Existing working behavior ka break hona Regression kehlata hai, jise regression test suite pakarti hai.',
      },
    ],
  },
  {
    id: 'se-economics',
    num: 3,
    code: 'SENxxx',
    title: 'Software Engineering Economics',
    track: 'Management & Strategy',
    tagline: 'Code ko Paiso & ROI ki nazar se dekhna: Build vs Buy, COCOMO, ROI, Maintenance Cost & Cloud FinOps.',
    cvLink: 'Freelance Project Pricing, SaaS Build-vs-Buy & Tech Debt Cost justification',
    realityCheck:
      'Software banane ki asli cost Day 1 coding nahi — **70% cost Maintenance & Cloud/People time** mein lagti hai! SE Economics tumhe sikhati hai client/CTO ko business language mein convince karna: "Is 3-day refactor se agle 12 mahine har feature 2x fast ship hoga (ROI!)."',
    story: {
      title: 'Kahani: Free Open-Source Self-Host Vs $29/mo Managed Service — "Free" Cheez $4,000 Ki Par Gayi!',
      narrative:
        'Team ne $29/mo Auth service bachane ke liye 120 developer hours lagaye custom Auth server + email reset + 2FA maintain karne mein! $29/mo × 12 = $348/yr bachane ke chakkar mein $4,000+ engineering time aur 2 security bugs khaye! SE Economics (Opportunity Cost + TCO) yehi sikhata hai: core business logic khud banao, commodity infra buy/use karo!',
    },
    situations: [
      {
        situation: 'Manager bole: "Refactoring par 2 din waste mat karo, bas naye features banao!"',
        whatHappens: 'Technical debt badh kar velocity zero par aa jati hai.',
        solution: 'Economics language mein samjhao: "Abhi har naya feature messy code ki wajah se 2 extra din le raha hai (interest payment!). 2 din refactor karne se agle 6 mahine har sprint 40% fast hoga."',
      },
    ],
    examples: [
      {
        title: 'Example 1: Total Cost of Ownership (TCO) Build vs Buy Formula',
        language: 'text',
        explanation: 'Real technical leadership decision calculation:',
        code: `TCO(Build) = Dev Build Cost + QA + Hosting + Security Patches + Opportunity Cost (missed features)
TCO(Buy/SaaS) = Monthly Fee * Months + Integration Hours

Rule: Custom build sirf tab karo jab woh tumhara CORE competitive advantage ho!`,
      },
    ],
    interviewPrep: [
      {
        q: 'Total Cost of Ownership (TCO) aur Opportunity Cost software engineering decisions mein kaise use hote hain?',
        weakAnswer: 'Sirf server bill dekhna.',
        strongAnswer: 'Sirf license fee nahi, maintenance hours, security patching, downtime risk aur Opportunity Cost (un hours mein kaunsa revenue feature ban sakta tha) gin kar Build-vs-Buy aur Technical Debt decisions liye jaate hain.',
      },
    ],
    quiz: [
      {
        q: 'Software lifecycle mein aksar sabse bada hissa (60–75%) kis cheez par kharch hota hai?',
        options: ['Initial typing of v1 code', 'Ongoing Maintenance, Bug Fixes & Evolution', 'Logo design', 'Domain registration'],
        answerIndex: 1,
        explanation: 'Maintenance & evolution hamesha initial development se kai guna zyada cost leta hai.',
      },
    ],
  },
  {
    id: 'spm-elective',
    num: 4,
    code: 'SENxxx',
    title: 'Software Project Management (Advanced Track)',
    track: 'Management & Strategy',
    tagline: 'Multi-team coordination, Agile Scaling, Earned Value Management (EVM), Stakeholder Comms & Delivery Metrics.',
    cvLink: 'Jira Sprint Metrics, Remote Client Retainers & Lead/PM Career Track',
    realityCheck:
      'Core `SEN401` SPM ka deeper elective version: yahan Earned Value (`CPI`, `SPI`), Burn-up/Burn-down charts, Risk contingencies aur Distributed Remote Team leadership (async standups, Slack/Jira/Loom discipline) par mastery hoti hai!',
    story: {
      title: 'Kahani: Project "90% Complete" Rehta Tha Poore 4 Mahine Tak!',
      narrative:
        'Har weekly meeting mein dev bolta "Sir bas 90% done hai!" Kyunki "Done" ki koi definition nahi thi (tests? staging? mobile responsive? client UAT?). Definition of Done (DoD) + Story-level Burn-down lagane ke baad 0–100% progress real shippable features par track hone lagi!',
    },
    situations: [
      {
        situation: 'Remote team across US & Pakistan timezones mein daily blockers aa rahe hain.',
        whatHappens: '24 ghante ek chote sawal ke jawab ke wait mein zaya hote hain.',
        solution: 'Async-first SPM: Clear Jira tickets with Acceptance Criteria + Loom walkthroughs + overlapping handoff window!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Definition of Done (DoD) Checklist for Agile Sprints',
        language: 'markdown',
        explanation: 'Jab tak yeh 5 boxes tick na hon, ticket "Done" column mein nahi jata:',
        code: `- [ ] Code reviewed & merged cleanly to main
- [ ] Type-check & unit/smoke tests passing
- [ ] Mobile (375px) & Desktop responsive verified
- [ ] No console errors or exposed secrets
- [ ] Deployed to Preview/Staging URL with Loom/notes for QA`,
      },
    ],
    interviewPrep: [
      {
        q: 'Scrum mein "Definition of Done" (DoD) aur "Acceptance Criteria" mein kya farq hai?',
        weakAnswer: 'Dono ek hi cheez hain.',
        strongAnswer: 'Acceptance Criteria har individual user story ke specific functional conditions hote hain. Definition of Done poori team ka global quality standard hai jo HAR story par apply hota hai (code review, tests pass, responsive check, staging deploy).',
      },
    ],
    quiz: [
      {
        q: 'Team ke poore sprint standards (code review, tests, staging deploy) jo har ticket par lagte hain unhe kya kehte hain?',
        options: ['Definition of Done (DoD)', 'Wireframe', 'Schema Migration', 'DNS TTL'],
        answerIndex: 0,
        explanation: 'DoD poori team ki shared quality bar hoti hai taake "90% done" trap na ho.',
      },
    ],
  },
  {
    id: 'formal-methods',
    num: 5,
    code: 'SENxxx',
    title: 'Formal Methods',
    track: 'Architecture & Code',
    tagline: 'Math logic se zero-bug critical systems prove karna: Invariants, Pre/Post-conditions, State Specs & Type Systems.',
    cvLink: 'TypeScript Strict Exhaustiveness, Zod Schemas & Financial Invariants',
    realityCheck:
      'Log Formal Methods (Z-notation, TLA+) ko boring samajhte hain — lekin **TypeScript Strict Mode (`never` exhaustive checks), Design-by-Contract assertions, aur Financial Invariants** literal Formal Methods ka modern developer roop hain! Rocket guidance, bank ledgers aur distributed consensus math proofs se hi bug-free bante hain.',
    story: {
      title: 'Kahani: Naya Payment Status "disputed" Add Hua Aur Dashboard Crash Ho Gaya!',
      narrative:
        'Backend ne naya status `"disputed"` bheja. Frontend `switch(status)` mein sirf `"paid" | "pending"` handle tha — `"disputed"` par `undefined` badge crash ho gaya! TypeScript ke **Formal Exhaustive Check (`const _exhaustive: never = status`)** lagane se compiler ne code likhte waqt hi red error de kar pakar liya ke `"disputed"` handle nahi hua! Compile time par bug mar gaya!',
    },
    situations: [
      {
        situation: 'Wallet transfer function likhna hai jahan kisi bhi haal mein total money system mein kam ya zyada nahi hona chahiye.',
        whatHappens: 'Edge cases mein free money ban jati hai ya gayab ho jati hai.',
        solution: 'Formal Precondition (`amount > 0 && sender.balance >= amount`), Postcondition & Invariant (`sumBefore === sumAfter`) code assertions mein enforce karo!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Formal Exhaustive Checking & Invariants in TypeScript',
        language: 'typescript',
        explanation: 'Compile-time mathematical proof ke koi state miss nahi hui:',
        code: `type OrderState = "pending" | "paid" | "refunded";

function getBadgeLabel(state: OrderState): string {
  switch (state) {
    case "pending": return "Awaiting Payment";
    case "paid": return "Confirmed";
    case "refunded": return "Refunded";
    default: {
      const _never: never = state; // Agar naya state add hua toh TS compile ERROR dega!
      return _never;
    }
  }
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'Formal Methods kya hain aur everyday TypeScript/backend engineering mein inka kya practical role hai?',
        weakAnswer: 'Sirf mathematical symbols likhna.',
        strongAnswer: 'Formal methods mathematical specs se system properties/invariants prove karte hain. Everyday full-stack engineering mein yeh Design-by-Contract (pre/post-conditions), State Machines, aur TypeScript exhaustive union narrowing (`never`) ki shakal mein runtime bugs ko compile time par hi impossible banate hain.',
      },
    ],
    quiz: [
      {
        q: 'TypeScript `switch` block ke `default` branch mein `const check: never = value;` likhne ka kya faida hai?',
        options: [
          'Runtime par loop tez hota hai',
          'Agar union type mein naya member add ho toh compiler compile-time par hi missing case pakar leta hai',
          'CSS compile hoti hai',
          'Database migrate hota hai',
        ],
        answerIndex: 1,
        explanation: '`never` exhaustiveness check static type proof banata hai ke saare possible union cases handle kiye gaye hain.',
      },
    ],
  },
  {
    id: 'software-architecture',
    num: 6,
    code: 'SENxxx',
    title: 'Software Architecture (Advanced)',
    track: 'Architecture & Code',
    tagline: 'Bade systems ka structural design: Clean/Hexagonal Architecture, Event-Driven, CQRS, Caching & Scaling Patterns.',
    cvLink: 'Next.js Feature-Based Modules, Headless CMS & High-Traffic Caching Layers',
    realityCheck:
      'Design & Architecture (`CSC206`) ka deep upgrade! Jab app small se enterprise par jati hai (100K+ users), toh kaunsi architectural style choose karni hai — Layered, Hexagonal (Ports & Adapters), Event-Driven Queues, ya CDN + Redis Multi-layer Caching — yeh sab Architecture elective decide karta hai.',
    story: {
      title: 'Kahani: Order Email Slow Hone Ki Wajah Se Checkout 6 Seconds Lene Laga!',
      narrative:
        'User "Place Order" dabata toh server synchronously DB save karta -> PDF invoice generate karta -> SMTP email bhejta -> WhatsApp API call karta! Agar Gmail SMTP 4 second hang hota toh checkout page ghoomta rehta! **Event-Driven Architecture** lagaya: Checkout sirf Order save karke `ORDER_CREATED` job queue mein daal kar **80ms** mein "Thank You!" dikha deta hai; PDF aur Email background worker silently bhej dete hain!',
    },
    situations: [
      {
        situation: 'Slow third-party tasks (PDF generation, AI summary, bulk emails) user request block kar rahe hain.',
        whatHappens: 'HTTP timeout (504) aur frustrated users.',
        solution: 'Decouple via **Async Queue / Event-Driven Architecture** (BullMQ / SQS / Cron Worker)!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Multi-Layer Caching Architecture (Browser -> CDN -> Redis -> DB)',
        language: 'text',
        explanation: 'High-scale apps 95% traffic ko database tak pahunchne hi nahi detin:',
        code: `Request -> [1. Browser/SW Cache] (0ms offline!)
        -> [2. Vercel/Cloudflare Edge CDN] (~20ms static/ISR!)
        -> [3. Redis In-Memory Cache] (~2ms hot queries!)
        -> [4. Primary SQL Database] (only cache misses & writes!)`,
      },
    ],
    interviewPrep: [
      {
        q: 'Synchronous API call aur Asynchronous Event-Driven flow mein kab kaunsa choose karoge?',
        weakAnswer: 'Async hamesha fast hai.',
        strongAnswer: 'User ko turant immediate confirmation chahiye (login check, payment authorization, stock reservation) toh Synchronous. Heavy side effects (emails, PDF receipts, video processing, analytics ingestion) Asynchronous Queue par shift karte hain taake user latency fast aur failures retryable rahein.',
      },
    ],
    quiz: [
      {
        q: 'Checkout button dabane par PDF invoice aur welcome email bhejne ko Synchronous ke bajaye Background Queue mein kyun shift karte hain?',
        options: [
          'Taake user ko 5-second wait na karna pare aur SMTP failure se order confirm na ruke',
          'Taake DB delete ho jaye',
          'Taake CSS colors badlein',
          'Email band karne ke liye',
        ],
        answerIndex: 0,
        explanation: 'Non-critical side effects ko async queue mein rakhne se user latency aur system fault-isolation dramatically improve hoti hai.',
      },
    ],
  },
  {
    id: 'sqe-elective',
    num: 7,
    code: 'SENxxx',
    title: 'Software Quality Engineering (Advanced)',
    track: 'Quality & Security',
    tagline: 'Continuous Quality, Static Analysis, Mutation Testing, Quality Metrics (MTTR, Defect Density) & ISO/CMMI.',
    cvLink: 'ESLint/TypeScript Strict Gates, Sentry Error Tracking & Release Readiness',
    realityCheck:
      'Quality sirf QA tester ki zimedari nahi — **Quality Built-In** hoti hai! Is advanced SQE elective mein hum engineering quality metrics measure karte hain: **MTTR** (Mean Time to Recovery — production bug kitni jaldi fix hua), **Change Failure Rate** (kitne deploys production todte hain), aur automated CI quality gates.',
    story: {
      title: 'Kahani: Bug Production Par Aaya Aur Users Ne 3 Din Baad Bataya — Team Ko Pata Hi Nahi Tha!',
      narrative:
        'Bina observability aur quality gates ke ek subtle JS crash Safari users ke liye checkout tod raha tha — 3 din tak kisi ne email nahi ki bas sales 40% gir gayi! Error monitoring (Sentry) + CI Typecheck/Tests + Quality Gates lagate hi har error 30 seconds mein Slack alert dene laga aur MTTR 3 din se **15 minutes** par aa gaya!',
    },
    situations: [
      {
        situation: 'Team mein har release ke baad production hotfix lagana parta hai.',
        whatHappens: 'Developer burnout aur client trust loss.',
        solution: 'CI Quality Gate lagao: Pull Request tab tak merge nahi hogi jab tak `tsc --noEmit`, `eslint`, aur automated tests green na hon!',
      },
    ],
    examples: [
      {
        title: 'Example 1: GitHub Actions Quality Gate Workflow (`.github/workflows/ci.yml`)',
        language: 'yaml',
        explanation: 'Har PR par automated quality engineering:',
        code: `name: Quality Gate
on: [pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run lint
      - run: npm run build`,
      },
    ],
    interviewPrep: [
      {
        q: 'DORA metrics (Deployment Frequency, Lead Time, Change Failure Rate, MTTR) quality engineering mein kyun important hain?',
        weakAnswer: 'Lines of code count karne ke liye.',
        strongAnswer: 'Lines of code meaningless hain. DORA metrics batate hain team kitni tezi AND kitni safety ke saath real software ship kar rahi hai — high speed with low Change Failure Rate aur fast MTTR hi healthy engineering culture dikhata hai.',
      },
    ],
    quiz: [
      {
        q: 'Production incident aane se lekar uske recover hone tak ke average time ko kya kehte hain?',
        options: ['Big-O', 'MTTR (Mean Time To Recovery)', 'CLS', 'TCP TTL'],
        answerIndex: 1,
        explanation: 'MTTR batata hai monitoring, rollback aur debugging kitni fast hai jab kuch toot jaye.',
      },
    ],
  },
  {
    id: 'sre-elective',
    num: 8,
    code: 'SENxxx',
    title: 'Software Requirements Engineering (Advanced)',
    track: 'Management & Strategy',
    tagline: 'Goal-Oriented RE, Impact Mapping, Conflict Resolution, Prototyping & Formal Spec Validation.',
    cvLink: 'Discovery Workshops, High-Ticket Agency Scoping & AI Spec Engineering',
    realityCheck:
      'Advanced SRE mein baat "form mein kya fields hongi" se aage badh kar **Conflicting Stakeholders, Ambiguity Detection aur Domain Modeling** tak jati hai. Sales team bolti hai "1-click signup no verification!", Security bolti hai "2FA + KYC mandatory!" — dono ko balance kaise karna hai? Yahan seekhte hain!',
    story: {
      title: 'Kahani: Sales Aur Security Teams Ki Ladai — Aur Smart Requirement Compromise!',
      narrative:
        'Sales head bola: "Registration mein sirf email lo taake signups badhein!" Security head bola: "Bina phone OTP aur ID ke spam bots bhar jayenge!" Advanced SRE approach: **Progressive Trust Requirement** — Browse & cart zero signup par chalega (Sales happy!), aur Order Confirm / Payout par OTP verify hoga (Security happy!). Dono goals bina conflict ke solve ho gaye!',
    },
    situations: [
      {
        situation: 'Do departments ek hi product ke liye opposite requirements de rahe hain.',
        whatHappens: 'Developer beech mein phans kar aadha ek ka aur aadha doosre ka code likh deta hai.',
        solution: 'Root Goal nikalo ("Why do you need this?") — aksar goal conflict nahi hota, sirf unka proposed solution conflict kar raha hota hai!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Ambiguous Requirement -> Verifiable Spec Transformation',
        language: 'text',
        explanation: 'Spec review mein "fast, user-friendly, secure" jaise words RED FLAGS hain:',
        code: `AMBIGUOUS: "Search should be fast and handle typos nicely."
TESTABLE:  "Search triggers after 250ms debounce, tolerates 1-character typo on product titles, and returns top 20 results within P95 < 250ms."`,
      },
    ],
    interviewPrep: [
      {
        q: 'Jab do stakeholders conflicting requirements maangein toh tum kya process follow karte ho?',
        weakAnswer: 'Jo boss bole woh maan leta hoon.',
        strongAnswer: 'Main pehle dono se underlying business goal puchta hoon (not just requested UI), trade-offs (risk, cost, UX friction) quantify karta hoon, aur progressive/phased solution propose karta hoon jo core risk protect karte hue business conversion na roke.',
      },
    ],
    quiz: [
      {
        q: 'In mein se kaunsi requirement measurable aur testable (Non-ambiguous) hai?',
        options: [
          '"App should feel very fast"',
          '"Checkout page must achieve LCP <= 2.5s on simulated 4G mobile"',
          '"Design should look super modern"',
          '"Errors should be handled nicely"',
        ],
        answerIndex: 1,
        explanation: 'Specific threshold (`<= 2.5s`, `4G mobile`) requirement ko objectively testable banata hai.',
      },
    ],
  },
];
