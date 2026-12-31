export const COURSES_SEM_1_2_DEEP = {
  SEN101: {
    whyInvented:
      'Early mechanical calculators aur punch-card machines har kaam ke liye alag hardware wire karwati thin. Von Neumann architecture (1945) ne Stored-Program Computer invent kiya — jahan DATA aur PROGRAM INSTRUCTIONS dono ek hi binary memory (RAM) mein rehte hain, aur ek hi machine infinite apps chala sakti hai.',
    underTheHood:
      'Jab tumhara code chalta hai, CPU Program Counter (PC) register se memory address uthata hai, Instruction Fetch -> Decode -> Execute (ALU) -> Memory Access -> Write-Back ke 5-stage pipeline se instructions chalata hai. RAM dynamic capacitors se banti hai (volatile, ~50–100ns access), SSD NAND flash gates se (non-volatile, ~100 microseconds), aur CPU ke andar L1/L2/L3 SRAM cache (~1–10ns) spatial locality ke zariye 64-byte cache lines fetch karta hai.',
    stepByStepTrace: `[Disk / SSD: index.js stored permanently]
       │  (OS loads program into RAM)
       ▼
[RAM: Program Instructions + Heap + Stack]
       │  (64-byte cache line pulled to L1 Cache)
       ▼
[CPU Pipeline: IF (Fetch PC) ─▶ ID (Decode opcode) ─▶ EX (ALU math) ─▶ WB (Register)]`,
    concepts: [
      {
        name: 'Binary, Hexadecimal & Two’s Complement',
        mentalModel: 'Transistors sirf ON (1) ya OFF (0) samajhte hain; Hexadecimal bas 4 binary bits ko 1 digit mein compact dikhane ka shortcut hai.',
        howItWorks:
          'CPU negative numbers alag subtraction circuit ke bajaye Two’s Complement mein store karta hai: positive binary ke saare bits flip karo aur +1 jodo. Isse hardware adder ek hi circuit se 5 + (-5) = 0 nikal leta hai! Aur IEEE-754 floats (Sign + Exponent + Mantissa) decimals approximate karte hain — isliye JS mein `0.1 + 0.2 !== 0.3`.',
        exampleTrace: '8-bit +5 = 0000 0101 -> Flip = 1111 1010 -> +1 = 1111 1011 (-5). Add: 00000101 + 11111011 = (1)0000 0000 = 0!',
      },
      {
        name: 'Memory Hierarchy (Registers -> L1/L2/L3 -> RAM -> SSD -> Network)',
        mentalModel: 'Table par rakha notebook (Registers), Desk drawer (RAM), Almirah (SSD), aur Dusre shehar ka warehouse (Network).',
        howItWorks:
          'CPU registers ~0.3ns mein read hote hain, L1 cache ~1ns, RAM ~100ns (100x slower!), SSD ~100,000ns (1,000x slower than RAM!), aur internet API call ~50,000,000ns! Har web performance trick (caching, memoization, CDN) is gap ko bridge karne ke liye bani hai.',
        exampleTrace: 'L1 hit = 1ns | RAM hit = 100ns | NVMe SSD = 100,000ns | Karachi->Europe API = 180,000,000ns.',
      },
      {
        name: 'Character Encoding (ASCII vs UTF-8)',
        mentalModel: 'Number-to-Letter dictionary taake `65` ko har machine "A" aur Urdu/Emoji ko sahi render kare.',
        howItWorks:
          'Purana ASCII sirf 7 bits (128 English chars) deta tha. UTF-8 variable-length encoding hai: English chars sirf 1 byte lete hain (ASCII compatible!), jabke Urdu/Arabic 2 bytes aur Emojis 4 bytes. Galat charset (`latin1` vs `utf8mb4`) hone par database mein `???` mojibake corruption aati hai!',
        exampleTrace: `'A' = 0x41 (1 byte) | 'ا' = 0xD8 0xA7 (2 bytes) | '🚀' = 0xF0 0x9F 0x9A 0x80 (4 bytes).`,
      },
    ],
    misconceptions: [
      {
        myth: 'Zyada RAM dalne se CPU fast ho jata hai.',
        truth: 'RAM sirf working space badhati hai taake OS SSD swap (thrashing) par na jaye; agar code O(n^2) CPU loop chala raha hai toh 64GB RAM bhi slow hi rahegi.',
      },
      {
        myth: 'UTF-8 har character ke liye fixed 4 bytes leta hai.',
        truth: 'UTF-8 variable-width (1 se 4 bytes) hai; ASCII characters sirf 1 byte lete hain, isliye web par yeh standard hai.',
      },
    ],
  },
  CSC103: {
    whyInvented:
      'Assembly language mein programmers ko khud CPU registers (`RAX`, `RBX`) aur raw memory addresses track karne parte the — ek variable shift hone par poora program crash hota tha. Structured Programming ne variables, scope, functions aur control flow de kar human logic ko safely machine code mein compile kiya.',
    underTheHood:
      'Har function call RAM ke Call Stack par ek Stack Frame push karta hai jisme arguments, local primitive variables, aur Return Address (caller mein wapas kahan lautna hai) save hota hai. Function `return` karte hi Stack Pointer (`RSP`) neeche move hota hai aur memory O(1) mein free ho jati hai! Jabke dynamic Objects/Arrays Heap mein bante hain aur variable stack par sirf unka Memory Address (Pointer/Reference) hold karta hai.',
    stepByStepTrace: `CALL main() -> [Stack Frame: price=100, cartPtr=0x7FA0]
                     │                              │
                     ▼                              ▼ (Heap)
CALL applyTax(cartPtr)                      0x7FA0: [{ item: "Shirt" }]
  └─ Frame pushed: [arg=0x7FA0, retAddr=main+12]
  └─ Mutates 0x7FA0 directly -> main() ALSO sees change!
  └─ return -> Frame popped instantaneously!`,
    concepts: [
      {
        name: 'Stack Frames vs Heap Allocation',
        mentalModel: 'Stack = plateon ka dher (LIFO, fast, auto-cleaned on return); Heap = bada godaam jahan objects address slip (pointer) ke zariye rehte hain.',
        howItWorks:
          'Primitive integers/booleans stack frame ke andar fixed size mein baithte hain. Arrays/Strings/Objects dynamic size ke hote hain isliye Heap par allocate hote hain aur unka 8-byte memory address stack variable mein store hota hai. Isliye `const arr = [1]; arr.push(2);` valid hai kyunki `const` sirf stack address lock karta hai, Heap content nahi!',
        exampleTrace: 'let x = 5 (Stack: 5) | const obj = { a: 1 } (Stack: 0x20B4 -> Heap at 0x20B4: { a: 1 }).',
      },
      {
        name: 'Short-Circuit Evaluation (`&&` & `||`)',
        mentalModel: 'Jab pehle check se hi result pakka ho jaye toh CPU agla hissa run hi nahi karta — crash se bachata hai!',
        howItWorks:
          '`A && B` mein agar `A` falsy hai toh `B` kabhi execute nahi hota. `A || B` mein agar `A` truthy hai toh `B` skip hota hai. React mein `{user && <Profile name={user.name} />}` isi optimization par chalta hai taake `null.name` TypeError na aaye.',
        exampleTrace: 'user = null -> `user && user.isAdmin` stops at `user`, NEVER touches `.isAdmin`!',
      },
      {
        name: 'Loop Invariants & Off-By-One Boundaries',
        mentalModel: '0-indexed array `[a, b, c]` ke 3 elements hain toh valid indexes `0, 1, 2` hain (`< length`, NEVER `<= length`!).',
        howItWorks:
          'Memory pointer `base + index * elementSize` calculate hota hai. Index `0` ka matlab `base + 0` offset! Agar `i <= arr.length` likha toh akhri step par `base + 3 * size` par garbage/undefined memory read hoti hai.',
        exampleTrace: 'arr = [10, 20, 30] -> length=3 -> i=0 (offset 0), i=1 (offset 1), i=2 (offset 2), stop at i=3.',
      },
    ],
    misconceptions: [
      {
        myth: '`const obj = {}` object ko immutable (unchangeable) bana deta hai.',
        truth: '`const` sirf variable binding (reference pointer) ko reassign hone se rokta hai (`obj = {}` error); andar ki Heap properties phir bhi mutate ho sakti hain jab tak `Object.freeze` ya copy na use ho.',
      },
      {
        myth: 'Recursion hamesha loop se slow ya behtar hoti hai.',
        truth: 'Har recursive call ek naya Stack Frame push karti hai (extra RAM + call overhead). Tree/graph traversal mein logic clean hota hai, lekin linear counts mein loop O(1) space leta hai.',
      },
    ],
  },
  ENG101: {
    whyInvented:
      'Software systems hazaron line specs, Jira tickets, aur RFCs par chalte hain. Natural language inherently ambiguous hoti hai ("Save fast", "User can delete") — structured technical composition ambiguous prose ko deterministic engineering specs mein badalne ke liye zaroori hai.',
    underTheHood:
      'Human working memory ek waqt mein ~4–7 chunks hold karti hai (Miller’s Law). BLUF (Bottom Line Up Front) aur Pyramid Principle conclusion pehle deta hai, phir supporting facts, jisse reader ka cognitive parse tree bina backtrack kiye O(1) intent samajh leta hai.',
    stepByStepTrace: `[Ambiguous]: "It doesn't work when I click it sometimes."
       │  (Apply Who + Where + Action + Expected vs Actual + Root Cause)
       ▼
[Deterministic]: "Guest users on iOS Safari 17 clicking 'Pay' see 422 because phone field trims '+92' prefix."`,
    concepts: [
      {
        name: 'Pronoun Antecedent Resolution (Zero Vague "It / This")',
        mentalModel: 'Code mein `x` ke bajaye `orderId` likhte ho — English specs mein bhi "it" ke bajaye exact noun likho!',
        howItWorks:
          'Sentence "If the API returns an error to the client, log it and retry it" mein do "it" hain (error ya request?). Specific nouns ("log the error response and retry the HTTP request once") bug-free implementation ensure karte hain.',
        exampleTrace: 'Vague: "Update the cart after checking it." -> Clear: "Recalculate cart subtotal after validating promoCode."',
      },
      {
        name: 'Logical Connectors (`unless`, `provided that`, `whereas`)',
        mentalModel: 'English words hi code ke `if / ! / && / ||` operators hote hain.',
        howItWorks:
          'Docs mein "`X` happens **unless** `Y`" ka exact Boolean matlab hai `if (!Y) do X`. "`X` **provided that** `Y`" ka matlab `if (Y) do X`. Ek word miss karne se opposite logic implement ho jata hai.',
        exampleTrace: '"Allow guest checkout unless cart contains digital license" === `if (!hasDigitalLicense) allowGuest()`.',
      },
    ],
    misconceptions: [
      {
        myth: 'Acchi English ka matlab heavy vocabulary aur lambe sentences likhna hai.',
        truth: 'Engineering English ka gold standard hai Clarity + Brevity: chote active-voice sentences jinke ek hi meaning nikal sakein.',
      },
    ],
  },
  MAT101: {
    whyInvented:
      'Algebra sirf static snapshots (`x = 5`) solve karta hai; real duniya (velocities, animations, ML loss curves, network throughput) continuously badalti hai. Calculus instantaneous rate of change (Derivative) aur continuous accumulation (Integral) compute karne ke liye invent hui.',
    underTheHood:
      'Computer continuous infinite decimals calculate nahi kar sakta, isliye woh Discrete Numerical Approximations (tiny steps `Δt`) chalata hai. Derivative slope batata hai (`(f(x+h) - f(x))/h`), jo AI neural network weights update karta hai (`w = w - lr * gradient`). Cubic-Bezier CSS animations parametric polynomial curves solve karti hain har 16.6ms frame par.',
    stepByStepTrace: `Loss Curve L(w) = (w - 10)^2
  Step 0: w = 0   -> slope dL/dw = -20  -> move right (+): w = 0 - 0.1(-20) = 2.0
  Step 1: w = 2.0 -> slope dL/dw = -16  -> move right (+): w = 2.0 + 1.6 = 3.6
  ... converges automatically toward minimum w = 10 (Slope = 0)!`,
    concepts: [
      {
        name: 'Derivative = Instantaneous Slope & Optimization Compass',
        mentalModel: 'Andhere mein pahaar se neeche utarne ke liye paon se dhalan (slope) mehsoos karke opposite side qadam rakhna = Gradient Descent!',
        howItWorks:
          'Agar function `f(x)` badh raha hai toh derivative positive hai; agar peak ya valley (minimum error!) par pahunch jaye toh derivative `0` hota hai. Har modern AI model (GPT, Claude, Image models) training ke dauran billions of parameters par yahi partial derivatives (Backpropagation) compute karta hai.',
        exampleTrace: 'Error = (predicted - actual)^2 -> derivative batata hai weight badhana hai ya ghatana.',
      },
      {
        name: 'Parametric Curves & Euclidean Distance in 2D UI',
        mentalModel: 'Screen pixels `(x, y)` Cartesian coordinate grid par hain — har hover, drag, zoom aur animation geometry hai.',
        howItWorks:
          'Do points `(x1, y1)` aur `(x2, y2)` ka distance Pythagoras theorem `dx^2 + dy^2` se nikalta hai. Smooth CSS curves `B(t)` parametric polynomials solve karti hain jahan `t` time 0 se 1 tak jata hai.',
        exampleTrace: 'Drag threshold check: `(dx*dx + dy*dy) > 25` (5px se zyada drag hua tabhi drag start karo!).',
      },
    ],
    misconceptions: [
      {
        myth: 'Software mein Calculus sirf NASA ya PhD researchers ke liye hai.',
        truth: 'Har smooth animation curve, chart hit-test, audio/video compression, physics engine aur AI/ML API peeche Calculus math par khada hai.',
      },
    ],
  },
  HSS101: {
    whyInvented:
      'Engineers jab society, laws aur local economic infrastructure ko ignore karke software banate hain toh products legally block ya commercially fail ho jaate hain. Constitutional literacy, local digital regulations aur socio-economic reality samajhne se technology actual awam ke kaam aati hai.',
    underTheHood:
      'Pakistani product architecture par 4 physical/regulatory factors direct asar daalte hain: (1) SBP Payment Rails (Raast IBFT, JazzCash/Easypaisa, COD verification vs international cards), (2) PECA Cyber Laws & PTA (data privacy, unauthorized scraping penalties), (3) Connectivity Variance (4G packet loss & load-shedding -> Offline-first PWAs & lightweight bundles), (4) Export & FBR Tax Rules.',
    stepByStepTrace: `[Tech Assumption]: Always-on 5G + Visa Card + English Only
       │  (Apply Local Socio-Economic Engineering Filter)
       ▼
[Production Design]: Offline Service Worker + COD/Raast/Wallets + Bilingual Roman Urdu UI -> 10x Adoption!`,
    concepts: [
      {
        name: 'Infrastructure-Aware Architecture (Offline-First & Low Bandwidth)',
        mentalModel: 'Software Karachi ki 4G aur load-shedding mein bhi bina atke chale — yahi asli local engineering empathy hai.',
        howItWorks:
          'Agar main JS bundle 4MB ho toh 3G par 12 seconds lagte hain. Code splitting, WebP compression, HTTP/3 QUIC resilience aur Service Worker local caching user ke data/battery dono bachati hai.',
        exampleTrace: 'Degree2Dev total gzipped JS+CSS ~220KB -> loads in <1s once and works 0KB offline afterwards!',
      },
      {
        name: 'Regulatory & Cyber Law Compliance (PECA, SBP, Privacy)',
        mentalModel: 'Har database table mein user ka CNIC, phone aur payment token legal zimmedari hai.',
        howItWorks:
          'Unauthorized data scraping, consent ke bina tracking, ya unencrypted PII store karna legal liability hai. Explicit consent, data minimization aur secure audit logs pehle din se architecture mein hone chahiye.',
        exampleTrace: 'Store hashed passwords + minimal PII + encrypted backups + clear Privacy Policy.',
      },
    ],
    misconceptions: [
      {
        myth: 'Global standards copy kar lena hi har Pakistani app ke liye best architecture hai.',
        truth: 'Architecture hamesha target users ke network, devices, payment habits aur local laws ke hisaab se adapt karni parti hai.',
      },
    ],
  },
  CEN101: {
    whyInvented:
      'Software koi jaadu nahi — har `1` aur `0` voltage pulse hai aur har Internet bit light pulse ya radio wave hai. Physical hardware limits (Dennard scaling end, CPU thermal wall, speed of light) samjhe bina developer high-performance, battery-friendly, distributed systems nahi bana sakta.',
    underTheHood:
      'CPU transistors switch karte waqt heat generate karte hain (`Dynamic Power ∝ C * V^2 * f`). Jab clock speed ~4–5 GHz ke paar jati hai toh silicon pighal sakta hai — isliye modern CPUs tez single core ke bajaye Multi-Core hote hain (Concurrency zaroori hui!). Fiber optic cable mein glass ka refractive index ~1.5 hai, toh light speed `c / 1.5 ≈ 200,000 km/s` hai — isliye latency ko network physics ke khilaf zero nahi kar sakte, sirf Edge CDN se distance kam karte hain!',
    stepByStepTrace: `Karachi Browser ───(12,000 km fiber @ 200,000 km/s)──▶ US-East Server
  1-way physics delay = 60ms | 1 RTT = 120ms (+ routers = ~220ms)
  TCP (1 RTT) + TLS 1.3 (1 RTT) + HTTP GET (1 RTT) = ~660ms BEFORE 1 byte renders!
  Fix: Edge CDN POP in Karachi/Dubai (~1,000 km) -> ~25ms!`,
    concepts: [
      {
        name: 'Speed of Light & Propagation Delay vs Bandwidth',
        mentalModel: 'Bandwidth = Highway ki lanes (kitni gaadiyan ek saath); Latency = Ek gaadi ko Karachi se Lahore pahunchne ka minimum time.',
        howItWorks:
          'Agar 1 Gbps fiber bhi lagwa lo tab bhi London server ko ping ~150ms lega kyunki light speed finite hai! Isliye sequential API waterfalls (`await a(); await b(); await c();`) latency 3x badhate hain, jabke `Promise.all` aur Edge Caching round-trips ghatate hain.',
        exampleTrace: '3 sequential calls * 200ms = 600ms | Parallel Promise.all = 200ms | Edge Cache = 20ms!',
      },
      {
        name: 'Thermal Throttling & Mobile Power Consumption (`P ∝ V^2 * f`)',
        mentalModel: 'CPU jitni zyada baar unnecessary wake-up aur layout paint karega, phone utna garam aur battery utni jaldi khatam hogi.',
        howItWorks:
          'Active JS `setInterval(..., 50)` polling ya CSS `box-shadow`/`top` animations har frame par CPU cores wake rakhti hain. Event-driven WebSockets/Push aur GPU-composited `transform/opacity` CPU ko idle sleep states mein rehne dete hain.',
        exampleTrace: 'Pause animations/polling via `document.visibilityState === "hidden"` saves huge mobile battery.',
      },
    ],
    misconceptions: [
      {
        myth: 'Internet speed (100 Mbps) badhane se API latency 1ms ho jati hai.',
        truth: 'Bandwidth throughput badhati hai (badi video jaldi download), lekin chote API requests ki latency physical distance (propagation delay) aur TCP/TLS round-trips par depend karti hai.',
      },
    ],
  },
  CSC104: {
    whyInvented:
      'Procedural C code mein global variables aur data structures poore program mein khule pare hote the — 50,000 lines ke baad ek function ka side effect doosre module ka data corrupt kar deta tha. OOP ne Data + usay mutate karne wale Methods ko ek boundary (`Object`) mein lock kiya aur Polymorphism ke zariye extensible architectures banaye.',
    underTheHood:
      'Memory mein ek Object sirf uske Instance Fields ka contiguous block + ek vtable / Prototype Pointer hota hai! Methods har object mein copy nahi hote — ek hi class `vtable` (C++/Java) ya `__proto__` (JS) share karte hain. Jab `gateway.pay()` call hota hai (Polymorphism), CPU runtime par object ke `vtable` pointer se exact subclass method (`Stripe.pay` vs `JazzCash.pay`) Dynamic Dispatch se call karta hai!',
    stepByStepTrace: `Stack Var: gateway ──▶ [Heap Object: JazzCashGateway]
                          ├─ merchantId: "M-99"
                          └─ vptr ──▶ [JazzCash vtable: pay -> 0x40F0]
Call gateway.pay(500):
  CPU reads vptr -> jumps to 0x40F0 WITHOUT any if/else branch!`,
    concepts: [
      {
        name: 'Dynamic Dispatch & Polymorphism (Why `if/else` Disappears)',
        mentalModel: 'Universal Remote control: "Power" button same signal deta hai, TV apni tarah on hota hai aur AC apni tarah.',
        howItWorks:
          'Compiler/Runtime caller ko sirf abstract interface/base type dikhata hai. Runtime par actual instance ka `vtable`/prototype pointer exact implementation run karta hai. Iska bada engineering benefit: Open/Closed Principle — naya payment/notifier add karne par caller code ki 1 line bhi change nahi hoti!',
        exampleTrace: 'notifiers.forEach(n => n.send(msg)); // Works for Email, SMS, WhatsApp, Slack without touching loop!',
      },
      {
        name: 'Encapsulation & Invariant Protection',
        mentalModel: 'Bank ATM machine: Tum andar ke cash box mein haath nahi daal sakte, sirf validated `withdraw(pin, amount)` button use kar sakte ho.',
        howItWorks:
          'Class ke fields ko `private` rakhne se bahar ka koi code invalid state (jaise `balance = -500`) nahi bana sakta. Saare business invariants class methods ke andar enforce hote hain.',
        exampleTrace: 'class Cart { #items = []; add(item) { if (item.qty <= 0) throw ...; } }',
      },
      {
        name: 'Composition Over Inheritance (Modern OOP Rule)',
        mentalModel: 'Inheritance = "Is-A" tight family tree (rigid). Composition = "Has-A" Lego blocks (plug and play!).',
        howItWorks:
          'Deep inheritance (`User -> PaidUser -> AdminPaidUser`) mein parent change hone par saare children toot-te hain (Fragile Base Class Problem). Composition mein chote focused behaviors (`<Card><Badge/></Card>` ya injected services) combine kiye jaate hain.',
        exampleTrace: 'OrderService HAS-A `PaymentGateway` + `Notifier` passed via constructor (Dependency Injection!).',
      },
    ],
    misconceptions: [
      {
        myth: 'OOP sirf Java/C++ mein classes likhne ka naam hai.',
        truth: 'OOP ek design mindset (Encapsulation + Message passing + Polymorphic contracts) hai — React component composition, TypeScript interfaces, aur Go interfaces sab isi principles par chalte hain.',
      },
    ],
  },
  ENG102: {
    whyInvented:
      'Complex software 1 dimagh mein fit nahi hota — stakeholders, designers, QA aur developers ke beech information loss sabse mehenga failure point hai. Presentation & structured communication frameworks information transfer ko crisp aur verifiable banate hain.',
    underTheHood:
      'Decision makers aur interviewers Cognitive Load Budget par kaam karte hain. Jab tum unordered details bolte ho toh unka working memory buffer bhar jata hai. STAR (Situation -> Task -> Action -> Result) aur Executive Summary First pattern listener ke brain ko pehle mental hook deta hai phir details attach karta hai.',
    stepByStepTrace: `[Unstructured]: "I used React and Redux and Axios and Tailwind and fixed the API..." (Listener lost!)
       │
       ▼
[STAR Structured]: Situation (Slow manual report) -> Task (Live dashboard) -> Action (React+TS+Memoization) -> Result (4hrs -> 10sec!)`,
    concepts: [
      {
        name: 'The Executive / Technical Ladder (Translating Depth by Audience)',
        mentalModel: 'Client ko "Car 2x tez aur half petrol leti hai" bolo; Tech Lead ko "N+1 index + Redis cache lagaya" bolo.',
        howItWorks:
          'Same engineering kaam ke 2 layers hote hain: Business Outcome (cost, speed, conversion, risk) aur Implementation Mechanism (DB index, SSR, memoization). Dono mix kar doge toh client confuse aur engineer unimpressed!',
        exampleTrace: 'To PM: "Checkout drop-off 18% kam hoga." | To Senior Dev: "Added idempotency key + optimistic lock."',
      },
      {
        name: 'Async-First Remote Communication (Slack / Loom / PRs)',
        mentalModel: 'Aisi update do ke samne wale ko dubara "matlab?" ya "kaunsa link?" na poochna pare.',
        howItWorks:
          'Har blocker message mein 3 cheezein rakho: (1) Kya try kiya aur exact error kya aaya, (2) Staging/Screenshot link, (3) Specific decision/unblock jo chahiye.',
        exampleTrace: '"Staging checkout returns 422 on Safari (screenshot attached). Should guest phone allow spaces or strip them?"',
      },
    ],
    misconceptions: [
      {
        myth: 'Interview mein saare buzzwords fast bolne se senior lagte hain.',
        truth: 'Buzzword-dumping red flag hota hai; senior engineers simple language mein WHY (tradeoff) aur WHAT HAPPENED explain karte hain.',
      },
    ],
  },
  MAT104: {
    whyInvented:
      'Continuous real numbers (`MAT101`) computers ke discrete ON/OFF states aur finite step algorithms ko describe nahi kar sakte. Boole, Cantor aur Euler ke Discrete Structures (Logic, Sets, Graphs, Combinatorics) software correctness aur algorithmic complexity ka direct mathematical foundation hain.',
    underTheHood:
      'Har CPU gate AND/OR/NOT Boolean algebra par chalta hai. Har SQL JOIN literally Relational Set Theory (`A ∩ B`, `A ∪ B`, `A - B`) hai jo query planner execute karta hai. Har Git history, npm dependency tree, aur HTML DOM ek Directed Graph / Tree hai jahan cycle hone par recursion infinite loop mein phans jati hai — isliye Git aur package managers DAG (Directed Acyclic Graph) invariants enforce karte hain!',
    stepByStepTrace: `Set A (Order Users) = {1, 2, 3}   Set B (VIP Users) = {2, 4}
  INNER JOIN -> A ∩ B = {2}
  LEFT JOIN  -> A = {1, 2 (VIP), 3 (NULL)}
  Anti-Join (Inactive users!) -> A - B = {1, 3}`,
    concepts: [
      {
        name: 'Propositional Logic & De Morgan’s Laws in Guard Clauses',
        mentalModel: 'Complex `!(A && B)` ko `!A || !B` mein todna auth aur permission bugs ko hamesha ke liye saaf kar deta hai.',
        howItWorks:
          'Predicate logic truth tables batate hain `!(A && B) ≡ (!A || !B)` aur `!(A || B) ≡ (!A && !B)`. Jab boolean condition uljhe, 2-variable Truth Table bana kar 4 rows check karne se 100% logic bugs pakre jaate hain.',
        exampleTrace: 'Block if NOT (loggedIn AND verified) === Block if (!loggedIn || !verified).',
      },
      {
        name: 'DAGs & Topological Sorting (Build Tools, Git, Course Pre-Reqs)',
        mentalModel: 'SMIU mein `CSC103 -> CSC104 -> CSC102 -> CSC201` ek Directed Acyclic Graph hai — pehle pre-req parhna parta hai!',
        howItWorks:
          'Agar package `A` ko `B` chahiye aur `B` ko `C`, toh Topological Sort exact install/build order `[C, B, A]` nikalta hai. Agar `A` ko `B` aur `B` ko `A` chahiye (Cycle!), toh Next.js/Vite/npm circular dependency error throw karta hai.',
        exampleTrace: 'Vite bundle order & Git commit parent pointers both enforce Acyclic property.',
      },
      {
        name: 'Pigeonhole Principle & Hash Collisions',
        mentalModel: 'Agar 10 kabootar aur 9 pinjre hon, toh kam se kam 1 pinjre mein 2 kabootar zaroor aayenge!',
        howItWorks:
          'Infinite possible strings (keys) ko finite memory buckets ya finite 160-bit hashes mein daloge toh theoretical collision possible hai — isliye HashMaps bucket collision chaining rakhte hain.',
        exampleTrace: '1,000 strings into 64 HashMap buckets -> guaranteed collisions -> linked/probed fallback needed.',
      },
    ],
    misconceptions: [
      {
        myth: 'Discrete Math sirf exam ke proof questions hain, coding se koi relation nahi.',
        truth: 'Boolean logic, SQL Joins (Sets), HashMaps (Functions), React Trees, aur Git/npm DAGs sab 100% Discrete Structures hain.',
      },
    ],
  },
  SEN102: {
    whyInvented:
      '1960s mein hardware bohot fast badh raha tha lekin bade software projects budget se 3x mehnge, saalon late aur crash-prone ban rahe the ("The 1968 NATO Software Crisis"). Software Engineering isliye invent hui taake software craftsmanship se predictable Engineering Discipline bane.',
    underTheHood:
      'Software ki unique physics hai: Brooks’s Law ("Adding people to a late project makes it later" kyunki communication channels n(n-1)/2 se badhte hain!), Conway’s Law (tumhari app ki architecture waisi hi banegi jaisa tumhari team communication structure hai!), aur Boehm’s Cost-of-Change Curve (Requirement defect fix = 1x cost, Production fix = 100x cost kyunki data migrations, support aur trust damage add hote hain!).',
    stepByStepTrace: `Communication Links = n(n-1)/2:
  2 devs  -> 1 link       (instant!)
  5 devs  -> 10 links     (manageable)
  20 devs -> 190 links!   (Bina modular architecture & docs ke chaos!)`,
    concepts: [
      {
        name: 'Brooks’s Law & Communication Overhead',
        mentalModel: '1 aurat 9 mahine mein bacha paida karti hai, lekin 9 auratein 1 mahine mein nahi kar saktin — kuch kaam parallel nahi hote!',
        howItWorks:
          'Late project mein 4 naye devs dalne se existing seniors ko unhe onboard/explain karne mein time dena parta hai aur merge conflicts O(n^2) badhte hain — delivery aur late ho jati hai. Solution: Scope trim karo ya modular independent interfaces do.',
        exampleTrace: '10 devs -> 45 communication channels. Split into 2 independent API-contract squads -> only 10 channels each!',
      },
      {
        name: 'SDLC Feedback Loop Length (Why Agile Beat Waterfall for Web)',
        mentalModel: 'Agar 6 mahine andhere mein gaadi chala kar aakhir mein dekhoge rasta sahi tha ya nahi, toh takkar pakki hai.',
        howItWorks:
          'Waterfall tab chalta hai jab requirements 100% deterministic hon (medical firmware, rocket control). Web/SaaS mein users khud tab tak exact requirement nahi jaante jab tak working UI click na karein — Agile chote 1–2 week feedback loops se wrong assumptions jaldi pakarta hai.',
        exampleTrace: 'Waterfall: Test at Month 6. Agile: Deploy working slice every 2 weeks & validate.',
      },
    ],
    misconceptions: [
      {
        myth: 'Software Engineering ka matlab bhari-bharkam 100-page Word documents likhna hai.',
        truth: 'SE ka asal maqsad Predictable, Maintainable, Safe Change hai — documentation sirf utni hi likhi jati hai jo team decisions aur contracts preserve kare.',
      },
    ],
  },
  HSS102: {
    whyInvented:
      'Technology amplifier hai: acchi niyat aur ethics ko bhi 1000x amplify karti hai aur lalach/fraud ko bhi! Professional engineering education moral anchor deti hai taake engineers user trust, data stewardship aur truthful reporting ko kabhi short-term profit par qurban na karein.',
    underTheHood:
      'Product engineering mein 3 ethical architecture pillars direct system design badalte hain: (1) Data Minimization & Amanah (jo data zaroori nahi collect hi mat karo; passwords hashed, traffic encrypted), (2) Anti-Deception / Zero Dark Patterns (honest countdowns, explicit opt-in consent, easy cancel/delete), (3) Fairness & Accessibility (screen readers, fair algorithms without bias).',
    stepByStepTrace: `[User Trust Loop]:
  Honest UI + Secure Data Handling -> Low Churn + Referrals -> Long-Term Sustainable Product!
  Deceptive Dark Patterns / Leaked Data -> 1-time click -> Brand Death & Legal Risk.`,
    concepts: [
      {
        name: 'Amanah in Engineering (Security & Privacy by Design)',
        mentalModel: 'User ne tumhe apna phone/email/card amanat diya hai — usay bechna ya bina security open chhorna khiyanat hai.',
        howItWorks:
          'Technical level par Amanah ka matlab hai: strict `.gitignore` secret hygiene, parameterized SQL, hashed passwords (`bcrypt/Argon2`), aur staging par fake/anonymized seed data use karna instead of real production customer dumps.',
        exampleTrace: 'Never copy production customer table to local laptop unmasked; anonymize PII first!',
      },
    ],
    misconceptions: [
      {
        myth: 'Client jo bole (even fake data ya privacy bypass) wahi karna professionalism hai.',
        truth: 'True professionalism client ko long-term legal/reputation nuksan se bachana aur ethical alternative build karna hai.',
      },
    ],
  },
  SEN104: {
    whyInvented:
      'Koi software vacuum mein nahi bikta — har app kisi human, psychological, economic ya organizational system ke andar chalti hai. University Electives engineering tunnel vision tod kar user behavior aur business economics ki samajh dete hain.',
    underTheHood:
      'Human attention aur decision-making Cognitive Load Theory (Intrinsic + Extraneous load) aur Loss Aversion par chalti hai. Agar checkout form mein 15 unfamiliar fields ek saath dikhengi toh user brain ka working memory overload ho kar tab band kar deta hai (Abandonment). Progressive disclosure aur clear microcopy extraneous cognitive load zero kar deti hain.',
    stepByStepTrace: `14-Field Wall -> High Cognitive Load -> 70% Drop-Off
3-Step Progressive Wizard (3-4 fields/step) + Auto-fill -> Low Friction -> 2x Completion!`,
    concepts: [
      {
        name: 'Cognitive Load & Progressive Disclosure in Product Design',
        mentalModel: 'Naye shehar ka poora 50-page map ek saath mat do — bas agle 2 turns dikhao!',
        howItWorks:
          'Advanced settings, edge-case filters aur detailed billing fields ko default collapsed ya secondary step mein rakhne se 90% normal users ke liye interface clean rehta hai, jabke power users ko 1 click mein sab mil jata hai.',
        exampleTrace: 'BolEnglish & Degree2Dev: List cards show title + tagline first; deep tabs reveal inside details!',
      },
    ],
    misconceptions: [
      {
        myth: 'Saare features aur buttons homepage par samne dikhane se user khush hota hai.',
        truth: 'Overcrowded UI decision paralysis (Hick’s Law) aur bounce rate badhata hai.',
      },
    ],
  },
};
