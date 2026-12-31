export const COURSES_SEM_5_6 = [
  {
    code: 'SEN301',
    title: 'Software Construction and Development',
    semester: 5,
    credits: '2-1',
    preReq: 'CSC206',
    category: 'Core SE',
    tagline: 'Architecture ko clean, defensive, testable production code mein badalne ka craft: Clean Code, Logging, Refactoring & Tooling.',
    cvLink: 'Production React/TS/PHP coding standards, ESLint, Error Handling, Logging & Modular Files',
    realityCheck:
      'Design & Architecture (CSC206) naksah banata hai; **Software Construction (SEN301)** woh eent-patthar lagata hai taake deewar mazboot bane! Variable naming, Defensive Programming, Input Validation, Error Handling (silent catch mat karo!), Debugging strategies, Build tools (Vite/Webpack) aur Code Reviews sab SEN301 hai!',
    whatYouActuallyLearned: [
      'Clean Code Craft: Meaningful names, small single-purpose functions, shallow nesting (Early Returns)',
      'Defensive Programming: Assertions, Input sanitization, Never trusting external API/user input',
      'Error Handling & Observability: Meaningful error messages, structured logs, graceful UI Error Boundaries',
      'Build & Construction Pipelines: Linters (ESLint), Formatters (Prettier), Typecheck, Bundlers (Vite)',
    ],
    story: {
      title: 'Kahani: `try { saveOrder() } catch (e) {}` — Woh Empty Catch Block Jisne Hafte Bhar Sab Ko Pagal Rakha!',
      narrative:
        'Production par kuch orders save hi nahi ho rahe the lekin koi error dikh nahi raha tha! Ebad ne 3 din waste kiye. Akhir ek line mili: `try { await createOrder(); } catch (err) { /* ignore */ }`. Payment token expire ho raha tha aur empty `catch` block ne error nigal kar user ko "Success" dikha diya! SEN301 ka golden rule: **Kabhi error chupao mat** — ya toh recover karo ya properly log + user ko clear actionable feedback do!',
    },
    situations: [
      {
        situation: 'Ek function mein 5 nested `if` blocks hain (`if (user) { if (cart) { if (paid) { ... } } }`) — arrow code ban gaya.',
        whatHappens: 'Koi naya developer code parhte waqt logic bhool jata hai aur bug daal deta hai.',
        solution: 'Guard Clauses / Early Returns lagao: har invalid case par turant `return` ya `throw` kar do, happy path bilkul flat rehta hai!',
      },
      {
        situation: 'External REST API kabhi string bhejti hai, kabhi `null`, kabhi missing field — frontend `Cannot read properties of undefined` par crash ho jata hai.',
        whatHappens: 'White screen of death on production!',
        solution: 'Defensive Construction: React ErrorBoundary + runtime validation / default fallbacks (`data?.items ?? []`) + strict TypeScript parsing!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Arrow Nesting vs Defensive Early-Return Construction',
        language: 'javascript',
        explanation: 'Ek hi logic, lekin SEN301 clean construction mein 10x readable aur bug-proof:',
        code: `// BAD: Deep Arrow Nesting + Silent Error
function submitOrder(user, cart) {
  if (user) {
    if (cart && cart.length > 0) {
      if (user.isVerified) {
        return placeOrder(user, cart);
      }
    }
  }
}

// GOOD: SEN301 Guard Clauses + Explicit Error Context
function submitOrderClean(user, cart) {
  if (!user) throw new Error("AuthError: Login required to place order");
  if (!user.isVerified) throw new Error("VerificationError: Verify phone first");
  if (!Array.isArray(cart) || cart.length === 0) {
    throw new Error("ValidationError: Cart cannot be empty");
  }
  return placeOrder(user, cart);
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'Defensive Programming kya hai aur production frontend/backend mein kaise apply karte ho?',
        weakAnswer: 'Try catch lagana.',
        strongAnswer: 'Defensive programming ka principle hai "never trust external input or assumptions". Iska matlab boundary validation (API payload/forms), guard clauses, non-silent error handling, React Error Boundaries, SQL prepared statements, aur safe fallbacks lagana taake unexpected data app ko crash na kare.',
      },
    ],
    quiz: [
      {
        q: 'Empty `catch (e) {}` block production code mein kyun dangerous anti-pattern hai?',
        options: [
          'App ko fast karta hai',
          'Errors aur failures ko chupa deta hai jisse silent data loss aur blind debugging hoti hai',
          'CSS tod deta hai',
          'TypeScript disable karta hai',
        ],
        answerIndex: 1,
        explanation: 'Silent failures root cause ko hide kar dete hain; errors hamesha handle, recover, ya log hone chahiye.',
      },
    ],
  },
  {
    code: 'CEN303',
    title: 'Computer Networks',
    semester: 5,
    credits: '3-1',
    preReq: 'None',
    category: 'CS & Systems',
    tagline: 'Data ka global safar: OSI/TCP-IP Layers, DNS, IP, TCP vs UDP, HTTP/HTTPS, CORS, Cookies & CDNs.',
    cvLink: 'REST API debugging, CORS errors, HTTPS/SSL, Caching Headers & Vercel Edge',
    realityCheck:
      'Web Developer ho aur agar `CORS error`, `502 Bad Gateway`, `504 Gateway Timeout`, `429 Too Many Requests`, ya `DNS propagation` dekh kar ghabra jaate ho — toh CEN303 uska ilaj hai! Internet par har single API call, image aur WebSocket packet TCP/IP aur HTTP layers se guzarta hai.',
    whatYouActuallyLearned: [
      'TCP/IP & OSI Model: Physical -> Data Link (MAC) -> Network (IP) -> Transport (TCP/UDP) -> Application (HTTP/DNS)',
      'DNS Resolution: `api.example.com` -> IP address lookup + TTL caching',
      'TCP (3-way handshake, reliable, ordered — HTTP/DB) vs UDP (fast, no retry — Live Video/Zoom/Gaming)',
      'HTTP/HTTPS Anatomy: Methods, Headers, Status Codes (2xx, 3xx, 4xx, 5xx), TLS Encryption, Caching & CORS',
    ],
    story: {
      title: 'Kahani: "Postman Par API Chal Rahi Hai, React Browser Mein CORS Error Kyun Aa Raha Hai?!"',
      narrative:
        'Ebad ne PHP REST API banayi aur Postman mein test ki — `200 OK`! Jaise hi React app (`localhost:5173`) se `fetch()` kiya, red console error aaya: `Blocked by CORS policy: No Access-Control-Allow-Origin`. Junior dev 4 ghante React code badalta raha! Networking samjho: Postman ek native tool hai, browser nahi — **CORS** browser ki security policy hai (Application Layer HTTP headers)! Server ko `OPTIONS` preflight request par `Access-Control-Allow-Origin` header bhejna hota hai. 2 lines PHP/Node header lagte hi API chal padi!',
    },
    situations: [
      {
        situation: 'Site par `502 Bad Gateway` vs `504 Gateway Timeout` vs `404` vs `429` error aaya hai — kahan debug karoge?',
        whatHappens: 'Developer galat jagah (React frontend) mein bug dhoondhta rehta hai.',
        solution: 'HTTP Status Codes network radar hain: `4xx` = Client/Request mistake (`401` unauthenticated, `403` forbidden, `429` rate limit). `502` = Reverse proxy/Nginx ko backend se invalid reply mila (PHP/Node crashed!). `504` = Backend ZINDA hai lekin response deadline (30s) mein jawab nahi de saka (slow SQL query!).',
      },
      {
        situation: 'Live chat ya multiplayer dashboard banana hai — har 1 second polling lagane se server crash ho raha hai.',
        whatHappens: 'Har HTTP poll naye headers + overhead khata hai.',
        solution: 'Persistent TCP connection **WebSockets** (full-duplex) ya **SSE (Server-Sent Events)** use karo jahan server khud real-time push kare!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Complete HTTP Request / Response Lifecycle & Status Radar',
        language: 'http',
        explanation: 'DevTools Network tab mein jo dikhta hai woh bilkul yehi HTTP text structure hai:',
        code: `// Browser -> Server (Request)
POST /api/v1/orders HTTP/1.1
Host: api.store.pk
Authorization: Bearer eyJhbGciOi...
Content-Type: application/json

{"productId": 102, "qty": 1}

// Server -> Browser (Response)
HTTP/1.1 201 Created
Cache-Control: no-store
Access-Control-Allow-Origin: https://store.pk

{"orderId": "ORD-8821", "status": "confirmed"}`,
      },
    ],
    interviewPrep: [
      {
        q: 'TCP aur UDP mein kya difference hai aur modern web mein kahan use hote hain?',
        weakAnswer: 'TCP slow aur reliable hai, UDP fast aur unreliable.',
        strongAnswer: 'TCP 3-way handshake, sequence numbers aur packet retransmission deta hai — jahan 100% accuracy chahiye wahan TCP lagta hai (REST APIs, Web pages, SQL DB). UDP handshake/retransmission skip karta hai — jahan 1 dropped frame chalega par delay nahi (Zoom/Loom calls, live gaming, DNS, HTTP/3 QUIC).',
      },
      {
        q: 'CORS kya hai aur Postman par kyun nahi aata jabke Browser mein aata hai?',
        weakAnswer: 'CORS ek server bug hai.',
        strongAnswer: 'CORS (Cross-Origin Resource Sharing) browser ki Same-Origin security enforcement hai taake koi malicious website user ke cookies ke saath doosre origin ki API call na kar sake. Server ko explicitly allowed origins, methods aur headers response mein batane hote hain.',
      },
    ],
    quiz: [
      {
        q: 'Nginx / Cloudflare par `504 Gateway Timeout` ka sabse common matlab kya hota hai?',
        options: [
          'URL spelling galat hai',
          'Upstream backend server waqt par response nahi de saka (e.g. slow DB/external API)',
          'HTML CSS broken hai',
          'User password galat hai',
        ],
        answerIndex: 1,
        explanation: '504 ka matlab proxy wait karte karte timeout limit cross kar gayi — aksar heavy unindexed queries ya hung external calls ki wajah se.',
      },
      {
        q: 'Browser `POST` request with `Authorization` header bhejne se pehle server ko kaunsi preflight check bhejta hai?',
        options: ['GET', 'OPTIONS', 'DELETE', 'HEAD'],
        answerIndex: 1,
        explanation: 'Non-simple cross-origin requests se pehle browser `OPTIONS` preflight bhej kar server ki CORS permission check karta hai.',
      },
    ],
  },
  {
    code: 'ENG303',
    title: 'Technical and Business Writing',
    semester: 5,
    credits: '3-0',
    preReq: 'ENG102',
    category: 'Humanities & Comms',
    tagline: 'READMEs, API Docs, Architectural Decision Records (ADRs), Freelance Proposals & Bug Reports jo kaam dilwayein.',
    cvLink: 'GitHub READMEs (BolEnglish!), Upwork/Client Proposals, API Docs & Post-mortems',
    realityCheck:
      'GitHub par 2 projects same code ke hon — ek mein khali code hai, doosre mein BolEnglish jaisa crisp `README.md` (Architecture, Problem Solved, Setup, Screenshots, Live Demo) hai. Recruiter kisko interview call karega? **100% doosre wale ko!** Aur Freelancing mein accha Technical Proposal hi $500 ka client $3,000 mein convert karta hai.',
    whatYouActuallyLearned: [
      'README & Documentation Design: Problem -> Solution -> Tech Stack -> Architecture -> Setup -> Usage',
      'ADRs (Architecture Decision Records): Kyun Next.js chuna vs WordPress — 6 mahine baad team ko wajah pata ho',
      'Business Proposals & SOW (Statement of Work): Scope, Milestones, Out-of-Scope, Payment terms',
      'Incident Post-Mortems (Blameless): Kya hua -> Root cause -> Action items',
    ],
    story: {
      title: 'Kahani: Do Freelancers — Ek Ne Likha "I Can Do It Cheap", Doosre Ne SOW Proposal Bheja!',
      narrative:
        'Client ko WooCommerce speed optimization chahiye thi. 30 bidders ne likha "Sir I am expert WordPress developer 5 yrs experience hire me." Ebad ne ENG303 style structured response bheja: 3-point audit of client’s live site (uncompressed hero images, render-blocking scripts, 18 active plugins), 3-step fix plan (WebP + Redis/Page Cache + Critical CSS), timeline (4 days), aur expected Core Web Vitals result. Client ne bina bargain kiye hire kar liya!',
    },
    situations: [
      {
        situation: 'Apne GitHub project ko portfolio ke liye publish karna hai (jaisa BolEnglish ya Degree2Dev).',
        whatHappens: 'Default Vite README chhor dene se recruiters ko samajh hi nahi aata tumne kya engineering ki.',
        solution: 'Problem statement, research/methodology, module list, tech stack, local setup, PWA/deployment instructions aur CV snippet likho!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Architecture Decision Record (ADR) Mini Template',
        language: 'markdown',
        explanation: 'Senior engineers bade decisions is 4-line template mein save karte hain:',
        code: `# ADR-002: Choose Next.js App Router + Headless WordPress
**Status:** Accepted
**Context:** Marketing team needs familiar WP editor, but site needs <1s LCP and custom interactive calculator.
**Decision:** Use WordPress as Headless CMS via REST/GraphQL + Next.js ISR frontend on Vercel.
**Consequences:** (+) Instant global edge speed & clean React UI. (-) Need webhook to revalidate ISR cache on WP publish.`,
      },
    ],
    interviewPrep: [
      {
        q: 'Ek acchi GitHub README ya API documentation mein kya hona zaroori hai?',
        weakAnswer: 'Bas `npm install` likh dein.',
        strongAnswer: 'Problem summary, key features/architecture overview, exact setup commands (env vars included), API request/response examples, aur testing/deployment steps taake koi bhi naya developer 5 minute mein project chala aur samajh sake.',
      },
    ],
    quiz: [
      {
        q: 'Statement of Work (SOW) mein "Out of Scope" section likhna kyun bohot zaroori hota hai?',
        options: [
          'Page lamba karne ke liye',
          'Client expectations clear karne aur free extra work (scope creep) rokne ke liye',
          'Code fast run karne ke liye',
          'SEO badhane ke liye',
        ],
        answerIndex: 1,
        explanation: 'Explicitly batana ke kya included NAHI hai future misunderstandings aur unpaid work bachata hai.',
      },
    ],
  },
  {
    code: 'SEN303',
    title: 'SE Supporting – I (Modeling, Simulation & Systems Thinking)',
    semester: 5,
    credits: '3-0',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: 'Production par fail hone se pehle system ko simulate aur model karna — Queuing, Load Modeling & State Machines.',
    cvLink: 'Capacity planning, Checkout State Machines & API Load Testing',
    realityCheck:
      'SMIU ke SE Supporting courses (`SEN303`, `SEN305`, `SEN308`) HEC BS-SE track ke mutabiq Modeling/Simulation, Computation, Operations/Economics aur Applied Systems ko cover karte hain. Real company mein bina model kiye 1 lakh users par app launch karna jaisa bina test kiye bridge par truck chalana hai! State Machines aur Load Simulation pehle hi bottleneck dikha dete hain.',
    whatYouActuallyLearned: [
      'System Modeling: Entities, States, Transitions (Order: Pending -> Paid -> Shipped -> Delivered — invalid jumps blocked!)',
      'Queuing Theory (Little’s Law): Server par kitne requests queue mein wait kar rahe hain vs worker speed',
      'Simulation: Traffic spikes simulate karke server crash points pehle dhoondhna',
    ],
    story: {
      title: 'Kahani: Order Status "Delivered" Se Wapas "Pending" Kaise Chala Gaya?!',
      narrative:
        'Ek delivery app mein bug aaya ke rider ne "Delivered" mark kiya aur webhook retry ne status wapas "Processing" kar diya! Kyun? Developer ne sirf string column rakha tha, koi **Finite State Machine** transition rule nahi tha! Supporting systems modeling sikhata hai ke har order valid transitions table follow kare (`Paid -> Shipped -> Delivered` allowed; `Delivered -> Pending` FORBIDDEN!).',
    },
    situations: [
      {
        situation: 'Black Friday / Eid Sale se pehle check karna hai ke server 2,000 concurrent users jhel sakta hai ya nahi.',
        whatHappens: 'Sirf 1 user ke saath local browser par test karke launch kar dete hain aur site 10:01 par down ho jati hai.',
        solution: 'Load Simulation tool (k6 / Artillery) se virtual users simulate karo aur CPU/DB latency curve dekho!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Finite State Machine (FSM) Order Transition Guard in TypeScript',
        language: 'typescript',
        explanation: 'Impossible UI/DB states ko code se hamesha ke liye block karne ka pattern:',
        code: `const ALLOWED_TRANSITIONS = {
  pending: ["paid", "cancelled"],
  paid: ["shipped", "refunded"],
  shipped: ["delivered"],
  delivered: [], // Terminal state — wapas pending nahi ja sakta!
  cancelled: [],
  refunded: [],
};

function transitionOrder(currentStatus, nextStatus) {
  const allowed = ALLOWED_TRANSITIONS[currentStatus] || [];
  if (!allowed.includes(nextStatus)) {
    throw new Error(\`Invalid transition: \${currentStatus} -> \${nextStatus}\`);
  }
  return nextStatus;
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'State Machine UI/Backend mein kyun use karte hain instead of random boolean flags (`isLoading`, `isError`, `isSuccess`)?',
        weakAnswer: 'State machine fancy hoti hai.',
        strongAnswer: '3 booleans mil kar $2^3 = 8$ combinations banate hain jisme impossible states (`isLoading=true` AND `isError=true`) ban sakti hain. Explicit State Machine (`idle | loading | success | error`) sirf valid transitions allow karta hai aur race-condition bugs khatam karta hai.',
      },
    ],
    quiz: [
      {
        q: 'Agar `status` ko 4 alag booleans (`isPending, isPaid, isShipped, isDone`) mein rakhein toh sabse bada risk kya hai?',
        options: [
          'CSS break hogi',
          'Impossible/contradictory combinations (`isPaid=true` & `isPending=true`) ban sakti hain',
          'Font load nahi hoga',
          'Git commit fail hoga',
        ],
        answerIndex: 1,
        explanation: 'Explicit Finite State Machine ya discriminated union ek waqt mein sirf ek valid state allow karta hai.',
      },
    ],
  },
  {
    code: 'SEN305',
    title: 'SE Supporting – II (Operations Research & Optimization / Economics)',
    semester: 5,
    credits: '3-0',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: 'Constraints ke andar BEST decision lena: Delivery routing, Resource allocation, Caching vs Server Cost tradeoffs.',
    cvLink: 'Cloud cost optimization, Delivery/Booking scheduling & AI token cost optimization',
    realityCheck:
      'Har project mein resources limited hote hain: limited server RAM, limited cloud budget, limited riders, limited LLM API tokens! SE Supporting II sikhata hai ke constraints ke andar optimal outcome kaise nikalte hain — chahe woh Delivery Rider assignment ho ya Vercel/LLM API cost 70% kam karna!',
    whatYouActuallyLearned: [
      'Optimization Mindset: Objective function (maximize speed / minimize cost) + Constraints (budget, latency)',
      'Greedy vs Optimal Allocation: Caching hotspots (80/20 Pareto rule: 20% queries 80% traffic laati hain)',
      'Cloud & API Cost Engineering: AI prompt caching, model routing (simple task = fast/cheap model, complex = smart model)',
    ],
    story: {
      title: 'Kahani: Client Ka Monthly OpenAI/Claude Bill $1,800 Se Gir Kar $210 Kaise Hua?',
      narrative:
        'Ek startup har FAQ aur spam check ke liye sabse mehnga flagship LLM call kar raha tha aur har baar poora 10-page system prompt bhejta tha. Optimization analysis (80/20 rule!) lagaya: (1) Exact repeated queries ko Redis/local cache se serve kiya, (2) Simple classification cheap/fast model ko di aur sirf complex reasoning flagship model ko, (3) Prompt size 60% trim kiya. Cost $1,800 se $210 par aa gayi aur response 3x fast ho gaya!',
    },
    situations: [
      {
        situation: 'Site par 1,000 API endpoints hain lekin budget sirf 2 optimize karne ka hai.',
        whatHappens: 'Developer random low-traffic admin page optimize karta rehta hai.',
        solution: 'Pareto Principle (80/20) + Profiling lagao: sabse zyada hit hone wale 3 endpoints (`GET /products`, `/search`, `/checkout`) optimize karo — 80% server load wahin se kam hoga!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Model Routing & Caching Cost Optimizer (AI Workflow)',
        language: 'javascript',
        explanation: 'Smart engineering optimization in AI-assisted apps:',
        code: `async function smartAiRespond(query, complexity) {
  const cacheKey = query.trim().toLowerCase();
  if (responseCache.has(cacheKey)) {
    return responseCache.get(cacheKey); // $0 cost, 1ms latency!
  }
  const model = complexity === "simple" ? "fast-mini" : "flagship-pro";
  return callAiModel(model, query);
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'Agar tumhara cloud ya API bill achanak 5x badh jaye toh optimize karne ka step-by-step process kya hoga?',
        weakAnswer: 'Sasta server le lenge.',
        strongAnswer: 'Pehle telemetry/logs se top 20% cost-driving endpoints ya queries identify karunga (Pareto rule), phir un par caching, pagination, payload compression, debounce/rate-limiting aur model/query optimization apply karke before/after metrics verify karunga.',
      },
    ],
    quiz: [
      {
        q: 'Performance optimization mein Pareto Principle (80/20 rule) kya kehta hai?',
        options: [
          '80% comments likho, 20% code',
          'Aksar ~80% performance bottlenecks ~20% high-traffic code/queries mein hote hain — pehle unhe measure karke fix karo',
          '20% users ko block kar do',
          '80% CSS delete kar do',
        ],
        answerIndex: 1,
        explanation: 'Blind optimization waste hota hai; profiling se top hotspots pakarna highest ROI deta hai.',
      },
    ],
  },
  {
    code: 'SEN302',
    title: 'Software Quality Engineering',
    semester: 6,
    credits: '3-0',
    preReq: 'SEN102',
    category: 'Core SE',
    tagline: 'Users ke bajaye CODE khud bugs pakre: Verification vs Validation, Testing Pyramid, Boundary Testing & CI.',
    cvLink: 'Jest/Vitest Unit Tests, Playwright E2E, Code Review checklists & AI-generated code verification',
    realityCheck:
      'Agar tumhara "testing strategy" sirf itna hai ke "browser khol kar 2 clicks kiye, sahi lag raha hai", toh AI coding ke zamane mein tumhara code production mein tootega! **Quality Engineering** tumhe sikhata hai: Verification ("Are we building the product right?") vs Validation ("Are we building the RIGHT product?"), Equivalence Partitioning, Boundary Values, aur Testing Pyramid!',
    whatYouActuallyLearned: [
      'QA vs QC vs Testing: Process improvement (QA) vs Defect detection (QC/Testing)',
      'Verification (Specs/Code Reviews/Unit Tests) vs Validation (UAT/Real User Needs)',
      'Testing Pyramid: Unit Tests (fast, many) -> Integration Tests -> End-to-End (E2E, critical paths)',
      'Black-Box Techniques: Equivalence Partitioning & Boundary Value Analysis (18, 17, 19 check karo!)',
      'White-Box Coverage: Statement, Branch (`if` AND `else` dono!), Path coverage',
    ],
    story: {
      title: 'Kahani: `age > 18` Likha Jabke Rule `age >= 18` Tha — Boundary Value Analysis Ne Pakra!',
      narrative:
        'Ek bank onboarding app mein test likha gaya: `testAge(25) -> allowed`, `testAge(12) -> blocked`. Sab test pass! Launch wale din exact 18 saal ke hazaron students account nahi khol pa rahe the kyunki developer ne `>` likh diya tha `>=` ki jagah! **Boundary Value Analysis (BVA)** bolta hai bugs hamesha edges par chupte hain: `17, 18, 19` aur `0, -1, max` test karo! Ek extra boundary test ne lakhon ka reputation loss bacha liya.',
    },
    situations: [
      {
        situation: 'AI tool (Cursor/Claude) ne 200 lines ka checkout function likh kar diya aur bola "All done!"',
        whatHappens: 'Bina test kiye merge karne par subtle edge-case bugs (tax=0, empty cart, negative qty) production mein aa jaate hain.',
        solution: 'SEN302 Testing Checklist lagao: Unit tests likho with Equivalence classes (normal, empty, invalid/negative, boundary max) + branch coverage!',
      },
      {
        situation: 'Startup mein time kam hai — har chote button ke liye slow browser E2E tests likhna mushkil hai.',
        whatHappens: 'Tests 30 minute lete hain aur team unhe skip karna shuru kar deti hai.',
        solution: 'Testing Pyramid follow karo: Business math & pure utils par fast **Unit tests** (milliseconds!), API/DB par **Integration tests**, aur sirf top 3 revenue flows (Signup, Cart, Checkout) par **E2E tests**!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Boundary Value Analysis + Equivalence Partitioning Test Suite',
        language: 'javascript',
        explanation: 'Discount valid only for order total between Rs. 500 and Rs. 10,000 inclusive:',
        code: `// Equivalence Partitions: [<500 Invalid], [500..10000 Valid], [>10000 Invalid]
// Boundary Values to Test: 499, 500, 501, 9999, 10000, 10001, -10, NaN

test("Discount boundaries", () => {
  expect(isCouponEligible(499)).toBe(false);   // Just below min
  expect(isCouponEligible(500)).toBe(true);    // Exact min boundary
  expect(isCouponEligible(10000)).toBe(true);  // Exact max boundary
  expect(isCouponEligible(10001)).toBe(false); // Just above max
  expect(isCouponEligible(-50)).toBe(false);   // Negative guard
});`,
      },
    ],
    interviewPrep: [
      {
        q: 'Verification aur Validation mein kya farq hai? (Har interview ka classic sawal!)',
        weakAnswer: 'Dono testing ki types hain.',
        strongAnswer: 'Verification checks "Are we building the product right?" — code, specs aur standards match check karna (reviews, static analysis, unit tests). Validation checks "Are we building the RIGHT product?" — kya real user ki actual problem solve ho rahi hai (UAT, E2E beta tests).',
      },
      {
        q: '100% code coverage hone ke baad bhi production mein bug kyun aa sakta hai?',
        weakAnswer: 'Compiler mistake ki wajah se.',
        strongAnswer: 'Code coverage sirf batata hai ke line execute hui, yeh nahi batata ke assertions sahi the ya missing requirements/boundary edge cases check huye! Agar empty-array handler likha hi nahi gaya toh 100% coverage ke bawajood bug aayega.',
      },
    ],
    quiz: [
      {
        q: '"Are we building the RIGHT product for the user?" kis quality concept ki definition hai?',
        options: ['Verification', 'Validation', 'Refactoring', 'Minification'],
        answerIndex: 1,
        explanation: 'Validation real user needs aur expectations ke mutabiq final product ko evaluate karta hai.',
      },
      {
        q: 'Testing Pyramid ke base (sabse zyada count) aur top (sabse kam count) par kya hota hai?',
        options: [
          'Base: E2E, Top: Unit',
          'Base: Fast Unit Tests, Middle: Integration, Top: Critical E2E Tests',
          'Sirf Manual Clicking',
          'Base: CSS tests, Top: SQL',
        ],
        answerIndex: 1,
        explanation: 'Unit tests fast aur saste hain isliye sabse zyada; E2E slow aur brittle hote hain isliye sirf critical flows par.',
      },
    ],
  },
  {
    code: 'CSC302',
    title: 'Information Security',
    semester: 6,
    credits: '3-0',
    preReq: 'None',
    category: 'CS & Systems',
    tagline: 'CIA Triad, Hashing vs Encryption, Auth (JWT/Sessions), aur OWASP Top 10 (SQLi, XSS, CSRF, IDOR) se bachao.',
    cvLink: 'WordPress Nonces/Escaping, PHP PDO Prepared Statements, Next.js Auth & API Keys Safety',
    realityCheck:
      'WordPress + PHP + React/REST developer ke liye yeh LIFE-SAVING course hai! Internet par har roz hazaron WordPress/PHP/Next.js sites hack hoti hain kyunki devs `$_GET["id"]` direct SQL mein daal dete hain (SQLi), `dangerouslySetInnerHTML` mein unescaped HTML chala dete hain (XSS), ya `.env` API key React frontend mein daal dete hain!',
    whatYouActuallyLearned: [
      'CIA Triad: Confidentiality (Encryption), Integrity (Hashing/HMAC), Availability (DDoS/Rate Limiting)',
      'Encoding (Base64 - reversible!) vs Encryption (AES/TLS - secret key!) vs Hashing (bcrypt/SHA256 - one-way!)',
      'Authentication vs Authorization (AuthN = Tum kaun ho? AuthZ = Kya tum yeh action kar sakte ho?)',
      'OWASP Top 10: SQL Injection, XSS, CSRF, Broken Access Control (IDOR), Exposed Secrets',
    ],
    story: {
      title: 'Kahani: URL Mein `?order_id=105` Badal Kar `104` Kiya Aur Doosre Customer Ka Ghar Ka Address Dikha!',
      narrative:
        'Ek courier app mein jab user apna receipt URL kholta tha: `/api/orders/105`, toh server check nahi karta tha ke `order 105` isi logged-in user ka hai ya nahi — woh bas JWT verify karke `SELECT * FROM orders WHERE id = 105` chala deta! Kisi ne `104, 103, 102` chalaya aur poore shehar ke orders leak ho gaye! Yeh **IDOR (Broken Object Level Authorization — OWASP #1)** hai! Fix? Har query mein `AND user_id = :authenticatedUserId` mandatory lagao!',
    },
    situations: [
      {
        situation: 'WordPress/PHP mein custom search form ya DB query likhni hai.',
        whatHappens: 'Direct string concatenation `"SELECT * FROM users WHERE name = \'" . $_GET["q"] . "\'"` se attacker `\' OR 1=1 --` daal kar poora DB dump kar leta hai.',
        solution: 'HAMESHA Parameterized / Prepared Statements (`$wpdb->prepare(...)` in WordPress, `$pdo->prepare(...)` in PHP) use karo!',
      },
      {
        situation: 'AI/OpenAI ya Stripe Secret Key Next.js app mein use karni hai.',
        whatHappens: 'Agar `NEXT_PUBLIC_OPENAI_KEY` likh diya toh client JS bundle mein har user F12 DevTools se key chura lega aur bill tum par aayega!',
        solution: 'Secret keys SIRF Server Routes / Server Actions mein rakho (`process.env.STRIPE_SECRET_KEY`, bina `NEXT_PUBLIC_`)!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Vulnerable vs Secure PHP / WordPress / SQL Code',
        language: 'php',
        explanation: 'SQL Injection, XSS aur IDOR ko sirf 3 lines mein hamesha ke liye block karo:',
        code: `<?php
// 1. SQL INJECTION FIX (Always Prepared Statements!)
$stmt = $pdo->prepare("SELECT id, total FROM orders WHERE id = ? AND user_id = ?");
$stmt->execute([$orderId, $loggedInUserId]); // AuthZ IDOR bhi fix ho gaya!

// 2. XSS FIX in WordPress / PHP HTML Output (Always Escape Output!)
echo '<h1>' . esc_html($userProvidedTitle) . '</h1>';
echo '<a href="' . esc_url($profileUrl) . '">Profile</a>';

// 3. PASSWORD HASHING (NEVER MD5 or plain text!)
$hash = password_hash($plainPassword, PASSWORD_BCRYPT);`,
      },
    ],
    interviewPrep: [
      {
        q: 'Encryption aur Hashing mein kya difference hai? Passwords ke liye kaunsa use karte hain?',
        weakAnswer: 'Dono password chupate hain.',
        strongAnswer: 'Encryption two-way hai — key se wapas original data decrypt ho sakta hai (HTTPS TLS, private messages). Hashing one-way mathematical fingerprint hai — wapas original nahi nikalta. Passwords HAMESHA salted adaptive hashing (`bcrypt` / `Argon2`) se store karte hain taake DB leak hone par bhi passwords recover na hon.',
      },
      {
        q: 'Authentication (AuthN) aur Authorization (AuthZ) aur IDOR kya hain?',
        weakAnswer: 'AuthN login hai, AuthZ permission hai.',
        strongAnswer: 'AuthN verify karta hai user kaun hai (401 agar fail). AuthZ check karta hai kya yeh user specific resource access kar sakta hai (403 agar fail). Agar AuthN pass ho lekin resource ownership check miss ho toh **IDOR** vulnerability banti hai.',
      },
    ],
    quiz: [
      {
        q: 'User login hai (`401` nahi), lekin woh URL mein `/orders/99` daal kar kisi doosre user ka order dekh sakta hai. Yeh kaunsi vulnerability hai?',
        options: ['CSS Injection', 'Broken Access Control / IDOR', 'DDoS', 'CORS'],
        answerIndex: 1,
        explanation: 'Object-level ownership verify na karna Broken Access Control (IDOR) hai — OWASP Top 10 ka #1 risk.',
      },
      {
        q: 'Next.js mein Stripe Secret Key ya OpenAI API Key kahan rakhni chahiye?',
        options: [
          '`NEXT_PUBLIC_API_KEY` mein taake React component access kare',
          'Server-only environment variables (`process.env.SECRET_KEY`) jo sirf Route Handlers / Server Actions par chalein',
          'GitHub README mein',
          'localStorage mein',
        ],
        answerIndex: 1,
        explanation: '`NEXT_PUBLIC_` variables client JS bundle mein bake ho jaate hain aur koi bhi inspect kar sakta hai.',
      },
    ],
  },
  {
    code: 'HSS301',
    title: 'Professional Practice',
    semester: 6,
    credits: '3-0',
    preReq: 'None',
    category: 'Humanities & Comms',
    tagline: 'Tech laws, IP & Contracts, Open-Source Licenses, ACM/IEEE Ethics, Freelance NDA & Career Professionalism.',
    cvLink: 'Client contracts, MIT/GPL WordPress licenses, Data Privacy & Remote work integrity',
    realityCheck:
      'Bohot se talented Pakistani developers legal/licensing traps mein phans jaate hain! Client ka code GitHub public repo par daal diya (NDA breach!), WordPress GPL rules ignore kiye, ya bina written contract ke kaam shuru karke payment phanswa li. HSS301 tumhe legally & ethically bulletproof engineer banata hai!',
    whatYouActuallyLearned: [
      'ACM / IEEE Software Engineering Code of Ethics (Public interest first!)',
      'Intellectual Property (IP), Copyright, NDAs & Work-for-Hire contracts',
      'Open-Source Licenses: MIT/Apache (permissive — BolEnglish/React) vs GPL (copyleft — WordPress themes/plugins!)',
      'Whistleblowing & Professional accountability when management pushes unsafe/insecure releases',
    ],
    story: {
      title: 'Kahani: Client Ne Payment Rok Di Aur Bola "Tumne Mera Code Public GitHub Par Daala!"',
      narrative:
        'Ek developer ne US client ka custom SaaS dashboard banaya aur portfolio ke liye poora private repo public GitHub par push kar diya (jisme client ke branding assets aur internal formulas the!). Client ne legal notice bheja aur baqi payment cancel kar di! Professional Practice rule: Client Work-for-Hire code client ki IP hoti hai. Portfolio mein sirf **apne personal projects** (jaise BolEnglish & Degree2Dev) ya client ki written permission se anonymized case study dikhate hain!',
    },
    situations: [
      {
        situation: 'Manager bole: "Auth check aur SSL baad mein lagayenge, client demo ke liye abhi live kar do with real user data!"',
        whatHappens: 'Real customer data breach hone par company aur developer dono ki credibility khatam.',
        solution: 'Professional Ethics: Seed data / fake test records par staging demo karo — kabhi live PII without security deploy mat karo!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Open-Source Licenses Every Dev Must Know',
        language: 'text',
        explanation: 'Portfolio aur client work mein kaunsa license safe hai:',
        code: `MIT / Apache 2.0 (Permissive): Free to use, modify, sell commercially (React, Next.js, Tailwind, Vite).
GPL v2/v3 (Copyleft): Derivatives MUST also share source under GPL (Linux, WordPress core & WP plugins!).
Proprietary / NDA: Client owns 100% IP — never upload client source to public GitHub!`,
      },
    ],
    interviewPrep: [
      {
        q: 'MIT aur GPL open-source license mein kya difference hai, especially WordPress vs React projects mein?',
        weakAnswer: 'Dono free code ke licenses hain.',
        strongAnswer: 'MIT permissive license hai — aap code proprietary closed-source commercial project mein bhi use kar sakte hain bas copyright notice rakh kar. GPL copyleft hai — agar aap GPL code distribute/derive karte hain (jaise WordPress themes/plugins) toh derivative PHP code bhi GPL compatible hona chahiye.',
      },
    ],
    quiz: [
      {
        q: 'Client ke paid private project ka source code bina permission public GitHub par portfolio ke liye upload karna kyun galat hai?',
        options: [
          'GitHub slow ho jata hai',
          'Intellectual Property (IP) / NDA breach aur client trust ki khilaf warzi hai',
          'React compile nahi hoga',
          'MIT license mandatory hai',
        ],
        answerIndex: 1,
        explanation: 'Paid client code client ki IP hoti hai; portfolio ke liye khud ke public projects (jaise BolEnglish, Degree2Dev) ya anonymized screenshots use karein.',
      },
    ],
  },
  {
    code: 'SEN304',
    title: 'Web Engineering',
    semester: 6,
    credits: '3-0',
    preReq: 'None',
    category: 'Core SE',
    tagline: 'HTML/DOM, HTTP Lifecycle, CSR vs SSR vs SSG vs ISR, State, Caching, SEO & Core Web Vitals.',
    cvLink: '100% Core Alignment: React, Next.js, WordPress, HTML5, CSS3, Tailwind & REST APIs!',
    realityCheck:
      'Yeh course tumhara HOME TURF hai! Lekin sirf React hooks ya WP themes lagane se upar uth kar **Web Engineering** samjho: Browser HTML ko CSSOM + Render Tree mein kaise badalta hai, CSR vs SSR vs SSG vs ISR trade-offs kya hain, Web Storage vs Cookies security kya hai, aur LCP/CLS/INP (Core Web Vitals) kaise optimize hote hain!',
    whatYouActuallyLearned: [
      'Critical Rendering Path: HTML -> DOM + CSS -> CSSOM -> Render Tree -> Layout -> Paint -> Composite',
      'Rendering Models: Static (SSG), Server-Side (SSR / PHP / Next.js), Client-Side (CSR / React SPA), ISR',
      'State & Persistence: URL Params, Cookies (HttpOnly!), localStorage, SessionStorage, Service Workers (PWA!)',
      'Performance & Technical SEO: Core Web Vitals (LCP, INP, CLS), Semantic HTML, Schema/Meta tags, Code Splitting',
    ],
    story: {
      title: 'Kahani: React SPA Ki Traffic Google Par Zero Kyun Thi Jabke Competitor Ki PHP/Next Site #1 Thi?',
      narrative:
        'Ek e-commerce brand ne apni fast WordPress site chorr kar poora store pure Client-Side React SPA mein banaya. 2 mahine baad Google Search traffic 70% gir gayi aur WhatsApp par product link share karne par blank preview aane laga! Kyun? Kyunki CSR mein initial HTML sirf `<div id="root"></div>` tha aur JS execute hone se pehle dynamic OpenGraph meta tags aur product text exist hi nahi karte the! Fix? **Next.js SSR / ISR** lagaya taake server se pehle hi hydrated semantic HTML + dynamic `<meta>` tags aayein — SEO traffic wapas record high par pahunchi!',
    },
    situations: [
      {
        situation: 'Auth session token store karna hai — developer `localStorage.setItem("token", jwt)` kar raha hai.',
        whatHappens: 'Agar site par koi ek bhi XSS script lag jaye (kisi third-party plugin se), toh `localStorage` JS se turant chori ho jata hai!',
        solution: 'Sensitive Auth tokens ko **`HttpOnly; Secure; SameSite=Lax` Cookies** mein rakho taake JavaScript `document.cookie` se padh hi na sake!',
      },
      {
        situation: 'Lighthouse report mein CLS (Cumulative Layout Shift) bohot kharab aa raha hai.',
        whatHappens: 'Images ya banners bina width/height ke load hote hain toh padhte waqt page neeche jump karta hai aur user galat button daba deta hai.',
        solution: 'Images par explicit `width`/`height` ya `aspect-ratio` reserve rakho aur skeletons use karo taake CLS < 0.1 rahe!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Rendering Strategies Comparison (CSR vs SSR vs SSG vs ISR)',
        language: 'text',
        explanation: 'Har Next.js / Web Eng interview mein 100% pucha jane wala comparison:',
        code: `CSR (React Vite SPA): Browser downloads empty HTML + JS -> fetches API -> renders.
  Best for: Authenticated Dashboards, Offline PWAs (BolEnglish, Degree2Dev!).
SSR (Next.js Dynamic / PHP): Server fetches DB on EVERY request -> sends full HTML.
  Best for: Personalized user feeds, real-time stock/cart prices, private portals.
SSG (Static Site Gen): Built ONCE at deploy time -> served from CDN in <20ms.
  Best for: Blogs, Documentation, Marketing landing pages.
ISR (Incremental Static Regen): Static CDN speed + auto-revalidates in background every N sec!
  Best for: E-commerce Product Catalogs, News portals (10,000+ pages!).`,
      },
    ],
    interviewPrep: [
      {
        q: 'CSR, SSR, SSG aur ISR mein kab kaunsa choose karoge?',
        weakAnswer: 'SSR fast hota hai aur CSR slow.',
        strongAnswer: 'Authenticated apps/dashboards aur offline PWAs mein CSR best hai kyunki SEO zaroori nahi aur local state rich hota hai. Real-time user-specific SEO pages mein SSR lagta hai. Content jo kam badalta hai us par SSG, aur large e-commerce catalogs par jahan CDN speed + periodic fresh prices chahiye wahan Next.js ISR ideal hai.',
      },
      {
        q: 'Core Web Vitals (LCP, INP, CLS) kya hain aur kaise improve karte ho?',
        weakAnswer: 'Google speed score hai.',
        strongAnswer: 'LCP (Largest Contentful Paint <= 2.5s) main hero content load speed hai (fix: Next/Image WebP, preload hero, SSR/CDN). INP (Interaction to Next Paint <= 200ms) click responsiveness hai (fix: code splitting, debounce, avoid main-thread blocking). CLS (Cumulative Layout Shift <= 0.1) visual stability hai (fix: explicit image aspect ratios & font swap).',
      },
    ],
    quiz: [
      {
        q: 'Auth JWT token ko `localStorage` ke bajaye `HttpOnly` cookie mein rakhne ka sabse bada security faida kya hai?',
        options: [
          'Cookie zyada MB store karti hai',
          'JavaScript (`document.cookie`) usay read nahi kar sakta, isliye XSS attack se token chori nahi hota',
          'Offline PWA fast chalta hai',
          'CORS error nahi aata',
        ],
        answerIndex: 1,
        explanation: '`HttpOnly` flag browser ko instruction deta hai ke yeh cookie sirf HTTP requests mein jaye, JS runtime usay access na kare.',
      },
      {
        q: '10,000 products wale E-commerce store ke product pages ke liye CDN speed + fresh price updates dono ke liye Next.js mein kaunsa model best hai?',
        options: ['CSR only', 'ISR (Incremental Static Regeneration)', 'GIF animations', 'Inline CSS'],
        answerIndex: 1,
        explanation: 'ISR static CDN cache se instant response deta hai aur background mein specified interval ya webhook par page regenerate kar deta hai.',
      },
    ],
  },
  {
    code: 'SEN306',
    title: 'SE Elective – I (Specialization Track Entry)',
    semester: 6,
    credits: '3-0',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: 'Core SE ke upar pehli specialized depth: Design Patterns / SQA / Visual Programming / Architecture.',
    cvLink: 'GoF Patterns in React/PHP, Automated QA & Visual UI Engineering',
    realityCheck:
      'SMIU mein `SEN306` (Sem 6), `SEN405` & `SEN407` (Sem 7), aur `SEN402` & `SEN404` (Sem 8) woh **5 SE Elective slots** hain jahan students SMIU ki official 16-Elective list mein se subjects lete hain! Agar tumne inhe random pass kiya hai, toh is app ke **Electives Lab** mein un tamam 16 electives ko detail se cover kiya gaya hai taake tumhara koi bhi elective blind spot na rahe!',
    whatYouActuallyLearned: [
      'Semester 6 mein pehla specialized engineering angle: usually Design Patterns, Software Architecture ya Visual Programming',
      'Core foundations (OOP, DSA, SE) ko specialized domain mein apply karna',
      'Electives Lab mein is slot ke saare 16 SMIU official electives detail se dekho!',
    ],
    story: {
      title: 'Kahani: Elective Choose Kiya Bas "Sir Easy Marking Karte Hain" Dekh Kar — Interview Mein Wahin Se Sawal Aaya!',
      narrative:
        'Aksar students seniors se puch kar easy elective le lete hain aur bhool jaate hain. Jab interview mein interviewer transcript par "Design Patterns" ya "Visual Programming / SOA" dekh kar 1 real scenario puchta hai, toh student blank ho jata hai! Jabke agar tumne jo bhi elective parha uska 1 core pattern + 1 real project use-case yaad rakha ho, toh transcript tumhari STRENGTH ban jati hai!',
    },
    situations: [
      {
        situation: 'Interviewer tumhari SMIU transcript dekh kar puchta hai: "Tumne yeh SE Elective parha hai — iska real web/app development mein kya kaam hai?"',
        whatHappens: 'Student bolta hai "Sir sirf paper diya tha yaad nahi."',
        solution: 'Electives Lab tab kholo aur apna har parha hua elective 2-minute real story + code pattern ke saath pakka kar lo!',
      },
    ],
    examples: [
      {
        title: 'Example 1: How SMIU’s 5 Elective Slots Map to Career Roles',
        language: 'text',
        explanation: 'Dekho kis role ke liye kaunse SMIU electives goldmine hain:',
        code: `Full-Stack / Frontend Dev -> Design Patterns, Software Architecture, Visual Programming, SQA
Backend / Cloud Dev       -> Service Oriented Architecture (SOA), Verification, Security Testing
Data / AI Engineer        -> Data Warehouse, Fundamentals of Data Mining, Formal Methods
Tech Lead / PM            -> SE Economics, Software Project Mgmt, SRE, Methodologies`,
      },
    ],
    interviewPrep: [
      {
        q: 'Apni degree ke SE Electives se sabse zyada practical cheez kaunsi seekhi jo tumhare CV stack mein kaam aati hai?',
        weakAnswer: 'Bas normal theory parhi thi.',
        strongAnswer: 'Design Patterns aur Software Architecture ne mujhe scalable React hooks/state patterns aur modular CMS structures design karna sikhaya, aur Testing/Security Assessment ne AI-assisted workflow ke baad code quality verify karne ka discipline diya.',
      },
    ],
    quiz: [
      {
        q: 'SMIU BS-SE curriculum mein total kitne SE Elective slots (`SEN306, 405, 407, 402, 404`) hain?',
        options: ['2', '3', '5', '8'],
        answerIndex: 2,
        explanation: 'Sem 6 mein 1 (`SEN306`), Sem 7 mein 2 (`SEN405, SEN407`), aur Sem 8 mein 2 (`SEN402, SEN404`) — total 5 SE Electives!',
      },
    ],
  },
  {
    code: 'SEN308',
    title: 'SE Supporting – III (Applied Computing / Stochastic & Distributed Modeling)',
    semester: 6,
    credits: '3-0',
    preReq: 'None',
    category: 'Electives & FYP',
    tagline: 'Randomness, Retries, Rate Limits, Distributed Resilience & Data-Driven Systems.',
    cvLink: 'Exponential Backoff API retries, Idempotency Keys & Real-world Reliability',
    realityCheck:
      'Real internet reliable nahi hai! API calls fail hoti hain, Wi-Fi drop hota hai, third-party payment webhooks 2 baar aa jaate hain. SE Supporting III (Stochastic / Distributed Systems modeling) sikhata hai ke jab network aur failures random hon toh **Exponential Backoff with Jitter** aur **Idempotency** se system rock-solid kaise rehta hai!',
    whatYouActuallyLearned: [
      'Stochastic failures: Real systems mein failures random spikes aur bursts mein aate hain',
      'Thundering Herd Problem: 5,000 log exact 5 seconds baad retry karein toh server phir gir jata hai -> Jitter solves it!',
      'Idempotency: Ek hi request 2 baar chal jaye toh bhi customer ka card 1 hi baar charge ho',
    ],
    story: {
      title: 'Kahani: Fixed 2-Second Retry Loop Ne Apna Hi Server Crash Kar Diya (Thundering Herd)!',
      narrative:
        'Ek mobile app mein developer ne likha: "Agar API fail ho toh exact 2 seconds baad retry karo." Ek minor 3-second glitch se 10,000 users ki request fail hui — aur 2 seconds baad 10,000 devices ne EK HI MILLISECOND par dobara attack kar diya! Server recover hone ke bajaye DDoS jaisa crash ho gaya! Fix? **Exponential Backoff + Random Jitter** (`2s, 4s, 8s + random ms`) — stochastic modeling ne server bacha liya!',
    },
    situations: [
      {
        situation: 'Payment API timeout ho gayi — frontend ya webhook retry karne laga hai.',
        whatHappens: 'Bina idempotency ke customer ke 2 baar paise kat jate hain.',
        solution: 'Har checkout attempt ko ek unique UUID `Idempotency-Key` do taake server retry par duplicate charge na kare, sirf pehla result wapas de!',
      },
    ],
    examples: [
      {
        title: 'Example 1: Fetch with Exponential Backoff + Random Jitter',
        language: 'javascript',
        explanation: 'Production API resilience pattern — 12 lines jo transient failures gracefully handle karti hain:',
        code: `async function fetchWithRetry(url, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url);
      if (res.ok || res.status < 500) return res; // 4xx retry mat karo!
    } catch (err) {
      if (attempt === retries) throw err;
    }
    const baseDelay = Math.pow(2, attempt) * 400;
    const jitter = Math.random() * 250; // Spread load randomly!
    await new Promise((r) => setTimeout(r, baseDelay + jitter));
  }
}`,
      },
    ],
    interviewPrep: [
      {
        q: 'API retry karte waqt Exponential Backoff + Jitter kyun lagate hain, aur `4xx` errors par retry kyun nahi karte?',
        weakAnswer: 'Taake bar bar try kare.',
        strongAnswer: 'Constant immediate retry dying server ko DDoS kar deta hai (Thundering Herd). Exponential backoff server ko recover hone ka time deta hai aur random jitter clients ko spread karta hai. `400/401/403/404` client errors hain jo retry se fix nahi honge — sirf `5xx/429/network timeouts` retry karte hain.',
      },
    ],
    quiz: [
      {
        q: 'Retry delay mein random Jitter add karne ka main purpose kya hai?',
        options: [
          'Code slow karna',
          'Saare failed clients ek hi exact millisecond par server ko dobara hit na karein (Thundering Herd rokna)',
          'CSS animation smooth karna',
          'Database delete karna',
        ],
        answerIndex: 1,
        explanation: 'Random jitter retry spikes ko time window par spread karke server recovery possible banata hai.',
      },
    ],
  },
];
