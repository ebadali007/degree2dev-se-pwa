export const COURSES_SEM_3_4_DEEP = {
  CSC102: {
    whyInvented:
      'Faster CPU har saal mil jaate hain, lekin galat Algorithm $O(n^2)$ 10 lakh records par fast CPU ko bhi ghanton hang kar deta hai! Data Structures & Algorithms isliye invent huye taake data RAM/Cache mein aise arrange ho ke search, insert aur path-finding data badhne ke bawajood millisecond scale par rahe.',
    underTheHood:
      'Memory mein **Array** contiguous bytes hain (`address = base + index * size`) — isliye `arr[99999]` **O(1)** hai aur sequential loop CPU **L1 Cache Spatial Locality** (64-byte cache lines) se blazing fast chalta hai! **HashMap** key ko deterministic Hash Function se integer banata hai, `hash % capacity` se bucket index nikalta hai (**O(1) average**), collisions handle karta hai, aur Load Factor (`> 0.75`) cross hone par capacity double karke rehash karta hai! **Trees/B-Trees** sorted hierarchy se har step par aadhi space cut karte hain ($O(\log n)$).',
    stepByStepTrace: `HashMap lookup userMap.get("ali_42"):
  1. hash("ali_42") -> 84920195
  2. bucketIndex = 84920195 % 16 -> Bucket #3
  3. Jump directly to RAM Bucket[3] -> Compare key === "ali_42" -> Return value! (1 step vs 100,000!)`,
    concepts: [
      {
        name: 'Asymptotic Growth (Why O(n) vs O(n^2) Destroys Production)',
        mentalModel: '100 items par koi farq nahi dikhta; 100,000 items par O(n) 0.001s leta hai aur O(n^2) 2+ ghante!',
        howItWorks:
          'Big-O constants ignore karke scaling rate measure karta hai jab n 10x badhe. O(1) same rehta hai. O(log n) 1 billion items par sirf ~30 steps leta hai! O(n^2) mein n 10x badhne par kaam 100x badh jata hai — yahi wajah hai ke `.find()` inside `.map()` dev laptop (50 rows) par fast aur production (20,000 rows) par crash karta hai.',
        exampleTrace: 'n=10,000: O(log n) ≈ 13 ops | O(n) = 10,000 ops | O(n^2) = 100,000,000 ops!',
      },
      {
        name: 'Hash Tables & Load Factor Internals',
        mentalModel: 'Library mein har kitaab line se dhoondhne ke bajaye title ke first-letter shelf par seedha jana.',
        howItWorks:
          'Hash function same input ke liye hamesha same number deta hai. Bucket collision hone par linked list ya open addressing use hoti hai. Jab map 75% bhar jaye toh naya 2x array allocate hokar entries re-distribute hoti hain (amortized O(1)).',
        exampleTrace: 'Set / Map deduplication: O(n) total instead of O(n^2) `includes()` inside loop!',
      },
      {
        name: 'Stack, Queue, Priority Queue (Heap) & Graph Traversals',
        mentalModel: 'Stack = Undo history; Queue = Fair ticket line; Min-Heap = Hospital ER jahan critical patient pehle aaye.',
        howItWorks:
          'Binary Heap array ke andar parent i aur children 2i+1, 2i+2 store karta hai taake minimum/maximum element hamesha root par O(1) mein mile aur insert/pop O(log n) mein ho (Dijkstra shortest path & OS schedulers!). BFS Queue se level-by-level shortest unweighted path dhoondhta hai; DFS Recursion/Stack se deep tree branches explore karta hai.',
        exampleTrace: 'DOM Tree & React Fiber reconciliation = DFS traversal | Shortest friend hops = BFS.',
      },
    ],
    misconceptions: [
      {
        myth: 'Linked List hamesha Array se fast hoti hai.',
        truth: 'Modern CPUs par Array contiguous RAM aur L1 Cache prefetching ki wajah se traversal aur random access mein aksar Linked List se 10x fast hota hai!',
      },
      {
        myth: 'O(n log n) aur O(n^2) mein thora hi farq hota hai.',
        truth: '100,000 items par n log n ~1.6 million ops leta hai (~5ms), jabke n^2 10 billion ops (~30+ seconds)!',
      },
    ],
  },
  SEN201: {
    whyInvented:
      'Software failures ki #1 wajah coding bugs nahi, Requirements Failure hai ("Client kuch aur samjha, developer ne kuch aur banaya"). Requirements Engineering natural language wishes ko verifiable, unambiguous, prioritized Engineering Contracts mein convert karne ke liye invent hui.',
    underTheHood:
      'Requirements engineering 4 deterministic phases mein chalti hai: Elicitation (discovering tacit/unstated assumptions — client jo bolna bhool gaya!) -> Analysis & Negotiation (detecting contradictions & conflicts between NFRs like Security vs Latency) -> Specification (FRS/User Stories + quantifiable Acceptance Criteria) -> Validation & Traceability (every requirement maps directly to a Design component and Test Case!).',
    stepByStepTrace: `Vague Request ("Fast Checkout")
   │  [Elicitation + NFR Quantification]
   ▼
FR-1: Promo code applies once per cart
NFR-1: P95 Checkout API <= 350ms, Idempotent against double-tap
   │  [Traceability Matrix]
   ▼
Test-ID TC-104 (Boundary & Double-Click Verified!)`,
    concepts: [
      {
        name: 'Tacit Knowledge & Unstated Assumptions',
        mentalModel: 'Client bolta hai "Login bana do" — woh assume karta hai "Forgot Password + Email validation" khud samjho!',
        howItWorks:
          'Users apna daily domain knowledge obvious samajh kar bolte nahi (Tacit Knowledge). Prototypes, edge-case questions ("Agar coupon expire ho aur cart edit ho toh kya ho?") aur workflow walkthroughs yeh hidden requirements bahar laate hain.',
        exampleTrace: '"Search bar" elicitation unlocks: SKU search + debounce + empty state + out-of-stock sorting!',
      },
      {
        name: 'Quantifiable Non-Functional Requirements (Quality Attributes)',
        mentalModel: 'Functional = Car chalegi. Non-Functional = 120 km/h speed, ABS brakes, 18 km/L fuel average.',
        howItWorks:
          'NFRs directly architecture decide karte hain! Agar NFR bole "99.99% uptime" toh single server nahi chalega (load balancer + replicas chahiye); agar bole "100% offline in rural areas" toh pure cloud SaaS fail hoga (PWA + local DB chahiye!).',
        exampleTrace: 'NFR: "Works offline on load-shedding" -> Architecture choice: Service Worker + localStorage!',
      },
    ],
    misconceptions: [
      {
        myth: 'Client jo exact UI maange wohi likh dena Requirement Gathering hai.',
        truth: 'Client aksar symptom/solution guess karta hai; SRE engineer root business problem nikal kar better, simpler solution propose karta hai.',
      },
    ],
  },
  SEN203: {
    whyInvented:
      'Early software engineers sirf apni memory ke mutabiq cryptic CLI commands aur cluttered forms banate the — normal users ghaltiyan karte aur system ko blame dete the. Don Norman aur Jakob Nielsen ne Cognitive Psychology ko UI engineering se jorr kar HCI banaya.',
    underTheHood:
      'Insani aankh aur dimagh 2 systems par kaam karte hain: Fitts’s Law (MT = a + b * log2(2D / W)) jahan target tak pahunchne ka time distance D aur target width W par depend karta hai — chote corner buttons high error rate dete hain! Hick-Hyman Law (RT = a + b * log2(n + 1)) jahan har extra ungrouped option decision time logarithmically badhata hai! Aur Perceptual Feedback Thresholds: 0.1s = instant feel, 1.0s = user notices delay (spinner chahiye!), 10s = attention lost!',
    stepByStepTrace: `User taps "Pay":
  0ms   -> UI disables button + shows spinner (0.1s instant feedback threshold!)
  800ms -> Skeleton / Progress status keeps user calm (<1s flow)
  Error -> Inline clear recovery message near field (NOT generic "Error 500"!)`,
    concepts: [
      {
        name: 'Fitts’s Law & Mobile Thumb Ergonomics',
        mentalModel: 'Bade target ko qareeb rakhoge toh aankh band karke bhi sahi tap hoga; 12px icon corner mein hamesha miss hoga.',
        howItWorks:
          'Mobile par 75%+ log one-handed thumb use karte hain — bottom center natural reach mein hai, top-left hardest reach hai! Minimum 44x44px tap targets (`min-h-11`) aur `gap-2` spacing accidental mis-taps khatam karti hain.',
        exampleTrace: 'Primary mobile nav at bottom (`fixed bottom-0`) + primary CTA full-width `min-h-12`.',
      },
      {
        name: 'WCAG Accessibility & Semantic Affordance',
        mentalModel: 'Accessible UI sirf blind users ke liye nahi — dhoop mein mobile dekhne wale aur keyboard power-users sab ke liye better hoti hai.',
        howItWorks:
          'Color contrast >= 4.5:1 text readability ensure karta hai; sirf color se error mat dikhao (icon + text bhi do for colorblind users!). Native `<button>` aur `<label>` keyboard Tab/Enter aur Screen Reader ARIA semantics free mein dete hain.',
        exampleTrace: 'Error state: Red border + Alert icon + explicit message `"Password must be 8+ chars"`.',
      },
    ],
    misconceptions: [
      {
        myth: 'UI design ka matlab sirf sundar colors aur animations lagana hai.',
        truth: 'Good UI = Zero confusion, zero accidental mistakes (Error Prevention), aur fast task completion.',
      },
    ],
  },
  MAT106: {
    whyInvented:
      'Real-world software systems deterministic nahi hote — traffic spikes, hardware failures, network jitter aur user behavior mein randomness hoti hai. Probability & Statistics noisy data se sach nikalne aur luck vs genuine causal improvement distinguish karne ke liye invent hui.',
    underTheHood:
      'Computer metrics aksar Right-Skewed (Long Tail) hote hain (zyada requests 40ms leti hain, kuch outliers 5,000ms!). Arithmetic Mean outliers se distort ho jata hai, jabke Order Statistics (Percentiles P50/P95/P99) exact distribution dikhate hain! Bayes’ Theorem P(A|B) = P(B|A)P(A)/P(B) base rate bias correct karta hai (e.g. spam/fraud classifiers mein false-positive panic rokna). A/B Testing (Z-test / Chi-Square) sample variance check karke p < 0.05 par batata hai change actually better hai ya pure random chance.',
    stepByStepTrace: `95 requests = 50ms  |  5 requests = 4,000ms
  Mean (Average) = 247ms (Hides 4s failures AND inflates normal 50ms!)
  Median (P50)   = 50ms  (True typical experience)
  P95 Latency    = 4,000ms (Catches exact SLA pain!)`,
    concepts: [
      {
        name: 'Tail Latency (P95 / P99) & Why Averages Lie',
        mentalModel: 'Agar 1 page load par 10 microservices call hon aur har ek ka P95 slow ho, toh almost har user ko slow page milega!',
        howItWorks:
          'Agar kisi page mein 20 independent API/asset calls hon aur har ek ka 1% chance slow hone ka ho, toh probability ke at least EK call slow ho = 1 - 0.99^20 ≈ 18.2% users affected! Isliye distributed systems P99 tail latency monitor karte hain.',
        exampleTrace: 'Track P50, P95, P99 buckets (`le=50ms, 200ms, 1000ms`) in analytics instead of single average!',
      },
      {
        name: 'A/B Testing & Statistical Significance',
        mentalModel: '10 coin toss mein 7 heads aa jana lucky streak hai; 10,000 toss mein 5,500 heads real bias hai.',
        howItWorks:
          'Peeking early at A/B test results on small traffic (`n=50`) causes huge false-positive rate. Minimum sample size + confidence interval ensure karta hai tum real UX win ship kar rahe ho.',
        exampleTrace: 'Control: 500/10,000 (5.0%) vs Variant B: 610/10,000 (6.1%) -> p < 0.01 (Statistically real win!).',
      },
    ],
    misconceptions: [
      {
        myth: 'Average (Mean) best summary number hai har dashboard chart ke liye.',
        truth: 'Latency, salaries, aur order values skewed hoti hain — hamesha Median (P50) + P95/P99 dikhana chahiye.',
      },
    ],
  },
  SEN2055: {
    whyInvented:
      'Tech projects jab finance, accounting, inventory ya organizational workflows mein deploy hote hain toh binary floating math aur naive CRUD deletes legal/audit disasters create karte hain — domain literacy engineer ko domain-safe schemas banana sikhati hai.',
    underTheHood:
      'IEEE-754 64-bit float `0.1` ko exact base-2 mein store nahi kar sakta (`0.0001100110011...` infinite repeating binary!). Isliye financial systems Fixed-Point Integer Minor Units (paisas/cents) aur Double-Entry Immutable Ledgers use karte hain — jahan row kabhi overwrite/delete nahi hoti, balkay adjustment transaction append hoti hai taake audit sum hamesha balance rahe!',
    stepByStepTrace: `Immutable Double-Entry Ledger:
  Tx #1: Order Paid     -> User Wallet: -250000 paisas | Merchant Escrow: +250000
  Tx #2: Partial Refund -> Merchant Escrow: -50000   | User Wallet: +50000
  Sum across all entries ALWAYS = 0 (Zero missing paisa!)`,
    concepts: [
      {
        name: 'Immutable Event Ledgers vs Mutable Balances',
        mentalModel: 'Bank passbook mein purani entry eraser se mita kar balance nahi badalte — nayi entry neeche likhte hain!',
        howItWorks:
          'Agar sirf `balance = balance - 500` overwrite karoge aur koi bug aaye toh pata hi nahi chalega paise kahan gaye. Append-only ledger (`credit/debit` rows) complete auditability aur reconciliation deta hai.',
        exampleTrace: 'Never `DELETE FROM orders` for refunds; create a `refund_transactions` entry linked to `order_id`.',
      },
    ],
    misconceptions: [
      {
        myth: '`Number(price.toFixed(2))` JavaScript mein money math ko exact bana deta hai.',
        truth: 'Har intermediate operation ke beech binary float rounding error accumulate ho sakta hai — store & compute in integer cents/paisas or SQL DECIMAL.',
      },
    ],
  },
  CSC202: {
    whyInvented:
      'Early computers par ek waqt mein sirf 1 program poora hardware hold karta tha. Operating Systems invent kiye gaye taake multiple apps safely CPU, RAM aur Disk share karein bina ek doosre ki memory overwrite ya crash kiye.',
    underTheHood:
      'Har Process ko OS ek isolated Virtual Address Space deta hai: MMU hardware Page Table (4-level tree in RAM) + TLB (Translation Lookaside Buffer) cache ke zariye Virtual Page -> Physical RAM Frame translate karta hai! Process context switch par registers + TLB/ASID switch hone ka overhead lagta hai, jabke Threads same page table aur Heap share karte hain (sirf apna Stack & Registers rakhte hain). Lekin shared Heap par bina Atomic/Mutex synchronization ke Race Conditions (lost updates) aur Circular Wait Deadlocks bante hain!',
    stepByStepTrace: `Virtual Address (Process A: 0x00401000)
   ├──▶ [TLB Cache Hit?] ──Yes──▶ Physical Frame 0x89F01000 (~0.5ns!)
   └──No──▶ [Walk 4-Level OS Page Table in RAM] -> Update TLB -> RAM Access!`,
    concepts: [
      {
        name: 'Virtual Memory, Page Tables & Why Process Isolation Matters',
        mentalModel: 'Har app ko lagta hai poora 128TB RAM usi ka hai — OS secret map (Page Table) se usay asli physical RAM slots par map karta hai.',
        howItWorks:
          'Virtual memory ki wajah se Chrome Tab A agar pointer bug se crash ho, toh Tab B ya Windows kernel ki physical memory touch hi nahi kar sakta (Segmentation Fault par OS sirf Tab A kill karta hai!). Copy-on-Write (`fork` in PHP-FPM/Linux) parent aur child processes ko same RAM pages share karne deta hai jab tak koi write na kare.',
        exampleTrace: 'PHP-FPM master loads OPcache once -> child workers share read-only memory pages via Linux CoW!',
      },
      {
        name: 'Concurrency Races & Atomic/Mutex Synchronization',
        mentalModel: 'Do clerks ek hi register par `read 1 -> add 1 -> write` ek saath karein toh 1 update ghoom jata hai.',
        howItWorks:
          '`stock = stock - 1` 3 separate CPU instructions hain: Load -> Sub -> Store! Context switch Load aur Store ke beech ho jaye toh lost-update bug hota hai. Hardware CAS (Compare-And-Swap) atomic instructions, Mutex Locks, ya DB atomic `WHERE stock >= qty` isay serialize karte hain.',
        exampleTrace: 'Atomic SQL: `UPDATE items SET stock = stock - 1 WHERE id = 5 AND stock > 0` -> check `rowCount === 1`.',
      },
      {
        name: 'Context Switch Cost & Asynchronous Non-Blocking I/O',
        mentalModel: '10,000 threads banana 10,000 workers ko har millisecond chair swap karwana hai; Event Loop (`epoll`/`kqueue`) ek smart manager hai jo sirf ready events pick karta hai.',
        howItWorks:
          'Traditional blocking servers har user connection par 1 OS thread (1–8MB stack + context switch overhead) banate the — 10,000 users par server RAM khatam (C10K Problem). Linux `epoll` / macOS `kqueue` (Node.js/Nginx) OS kernel se ek hi thread mein thousands of non-blocking sockets monitor karte hain!',
        exampleTrace: 'Nginx / Node.js handle 50,000 idle/IO sockets with minimal RAM vs 50,000 OS threads!',
      },
    ],
    misconceptions: [
      {
        myth: 'Zyada threads add karne se program hamesha linear tez hota hai.',
        truth: 'Threads agar CPU cores se zyada hon ya shared lock par ladh rahe hon (Lock Contention + Context Switching + Cold L1/TLB), toh program ulta SLOW ho jata hai!',
      },
    ],
  },
  CSC201: {
    whyInvented:
      'Flat files (CSV/JSON) mein concurrent edits par files corrupt hoti thin, search har baar full disk scan leti thi, aur schema change par saare app scripts toot jaate the. Edgar Codd (1970) ne Relational Model + ACID Transactions diya taake structural independence, fast B+Tree indexing aur crash-safe concurrency mile.',
    underTheHood:
      'InnoDB / Postgres storage engines data ko 16KB (MySQL) / 8KB (Postgres) Pages mein read/write karte hain aur hot pages RAM Buffer Pool mein cache rakhte hain. Clustered Index ek B+Tree hai jahan interior nodes high fanout (~1,000 pointers/page) rakhte hain aur leaf pages actual rows + next-leaf pointers rakhti hain — 3–4 hops mein 100 Million rows search! MVCC (Multi-Version Concurrency Control) har row par `DB_TRX_ID` aur Undo Log pointer (`DB_ROLL_PTR`) rakhta hai taake readers writers ko block kiye bina consistent snapshot (`REPEATABLE READ`) dekhein, jabke locking writes Next-Key Locks (Record + Gap Lock) se Phantom Reads rokte hain!',
    stepByStepTrace: `[B+Tree Root 16KB Page] (Keys: 1..100M)
         │  (1st hop)
         ▼
[Internal 16KB Page] (1,000 child pointers)
         │  (2nd hop)
         ▼
[Leaf 16KB Page] <-> [Next Leaf Page] (Actual sorted rows + MVCC DB_TRX_ID & Undo Ptr!)`,
    concepts: [
      {
        name: '16KB Pages, High Fanout B+Tree & Why Indexes Break',
        mentalModel: 'Kitaab ke aakhir mein alphabetical Index se exact page #412 kholna vs Page 1 se 800 tak har lafz parhna.',
        howItWorks:
          'Index tabhi kaam karta hai jab column SARGable (Search ARGument-able) ho — matlab index ke sorted order se range match ho sake! Agar tum `WHERE YEAR(created_at) = 2026` ya `LIKE "%shirt%"` (leading wildcard!) likho, toh DB index use nahi kar sakta aur Full Table Scan karta hai! Leftmost Prefix Rule: `(city, created_at)` composite index `WHERE city = "KHI"` par chalega, sirf `WHERE created_at > ...` par nahi!',
        exampleTrace: 'BAD: `WHERE YEAR(created_at) = 2026` (Index skipped!)\nGOOD: `WHERE created_at >= "2026-01-01" AND created_at < "2027-01-01"` (B+Tree Range Scan!)',
      },
      {
        name: 'MVCC, Read Views & Isolation Anomalies',
        mentalModel: 'Photocopy snapshot: Jab tum report parhna shuru karte ho, doosra clerk nayi edits Undo Log mein alag likhta rehta hai taake tumhare samne numbers na hil jayein.',
        howItWorks:
          '4 Anomalies: Dirty Read (uncommitted data parhna), Non-Repeatable Read (same row dobara parhne par badal gayi), Phantom Read (range query mein nayi rows aa gayin), Lost Update. MVCC old row versions Undo Log mein rakh kar readers ko bina lock ke consistent snapshot deta hai; InnoDB locking writes par Gap Locks lagata hai taake range ke beech nayi phantom row insert na ho.',
        exampleTrace: 'Use `SELECT ... FOR UPDATE` inside `BEGIN/COMMIT` when deducting wallet/stock to prevent read-skew!',
      },
      {
        name: 'Normalization (1NF–3NF) & Update/Delete Anomalies',
        mentalModel: 'Ek hi customer ka phone number 50 order rows mein repeat karne ke bajaye 1 `customers` row mein rakho.',
        howItWorks:
          '1NF: Atomic columns (no `"a,b,c"`). 2NF: Har non-key column poori Primary Key par depend kare (no partial dependency). 3NF: Koi non-key column doosre non-key column par depend na kare ("The key, the whole key, and nothing but the key!"). Isse Update Anomaly (1 jagah phone badla, 49 jagah purana reh gaya) khatam hoti hai.',
        exampleTrace: 'Order row keeps `price_at_purchase` (historical snapshot fact!), NOT `customer_phone` (dimension!).',
      },
    ],
    misconceptions: [
      {
        myth: '`SELECT *` sirf network bytes thori si zyada bhejta hai, speed par koi farq nahi.',
        truth: 'Covering Index scan (`SELECT id, email` jab index `(email, id)` ho) sirf Index B+Tree se jawab de deta hai bina heavy main table heap page read kiye — `SELECT *` Index-Only Scan tod deta hai!',
      },
      {
        myth: 'SQL `JOIN` hamesha slow hota hai, multiple simple queries faster hoti hain.',
        truth: 'Database engine Hash Join / Index Nested-Loop Join RAM mein microsecond speed par karta hai; loop mein N+1 alag queries bhejna network round-trips ki wajah se 100x slow hota hai.',
      },
    ],
  },
  CSC206: {
    whyInvented:
      'Chota script jab multi-year app banta hai toh "Big Ball of Mud" ban jata hai — ek file mein change karne se unrelated screens toot jati hain (Fragility & Rigidity). Software Design & Architecture boundaries, contracts aur dependency direction enforce karne ke liye invent hui.',
    underTheHood:
      'Architecture ka core law hai Dependency Rule: High-level business rules (Order Pricing, Eligibility) kabhi low-level volatility (WordPress DB schema, Tailwind UI, Stripe SDK v12 vs v14) par directly depend na karein! Jab tum Interface / Port beech mein rakhte ho (Hexagonal / Clean / Layered Architecture), toh dependency arrow ulta ghoom jata hai (Dependency Inversion) — DB ya CMS badalne par core business rules ki 1 line bhi recompile/break nahi hoti!',
    stepByStepTrace: `[UI / Next.js] ──calls──▶ [Application UseCase / Service] ◀──implements── [WP/SQL Adapter]
                                      │
                             Depends ONLY on clean
                             Domain Interface (Product, Order)!`,
    concepts: [
      {
        name: 'Coupling vs Cohesion & Change Blast Radius',
        mentalModel: 'Smartphone mein charger port standard USB-C (Low Coupling) aur battery andar sealed module (High Cohesion) hai — naya charger lene par poora phone todna nahi parta.',
        howItWorks:
          'Agar 2 functions har baar saath change hote hain (jaise `formatPrice` aur `PriceBadge`), unhe saath rakho (High Cohesion). Agar UI component SQL columns ya raw CMS field names (`acf.xyz`) janta hai (Tight Coupling), toh backend rename poora frontend tod dega — Adapter/DTO boundary lagao.',
        exampleTrace: 'Boundary Mapper: `wpJson -> mapWpProduct() -> Product` isolates all 25 UI components from WP changes.',
      },
      {
        name: 'SOLID Principles as Practical Engineering Guards',
        mentalModel: 'SOLID ratne ke 5 words nahi — 5 simple checks hain jo Spaghetti code ko modular rakhte hain.',
        howItWorks:
          'SRP = ek file/module ek hi actor/reason to change rakhe. OCP = Strategy/Plugin map se extensions allow karo bina purana core `if/else` badle. DIP = Concrete `fetch`/SDK ko thin adapter ke peeche chupao taake tests mein easily mock ho sake.',
        exampleTrace: 'Testing impossible because component calls `Stripe.charge()` directly? Inject `paymentClient` interface (DIP)!',
      },
    ],
    misconceptions: [
      {
        myth: 'Clean Architecture ka matlab har chote 2-file app mein 15 folders aur 10 interfaces banana hai.',
        truth: 'Over-engineering bhi bad design hai! Complexity tab add karo jab real boundary change ya team scaling need ho — Start Modular Monolith, extract interfaces at external boundaries (DB, APIs, UI).',
      },
    ],
  },
  MAT201: {
    whyInvented:
      'Multiple variables ke systems aur multi-dimensional spaces (3D coordinates, pixel grids, AI semantic meanings) ko ek-ek variable karke solve karna impossible hota hai. Linear Algebra ek compact matrix operation mein millions of simultaneous transformations aur similarity calculations parallel GPU par chalati hai.',
    underTheHood:
      'Modern GPUs aur AI TPUs literally Matrix Multiplication Engines (Tensor Cores) hain! Ek 2D/3D UI transform (translate + rotate + scale) ek 4x4 Homogeneous Transformation Matrix mein multiply hokar single pass mein GPU vertex shader par run hota hai! Isi tarah LLM Embeddings text ko 1,536-dimensional vector `[0.021, -0.44, ...]` mein map karte hain — do vectors ka Dot Product normalized by magnitudes (Cosine Similarity) batata hai ke do sentences ka semantic meaning kitna qareeb hai!',
    stepByStepTrace: `Query: "WooCommerce checkout slow"  ──▶ Vec A = [0.8, 0.9, 0.1]
Doc 1: "Optimize cart SQL queries"    ──▶ Vec B = [0.7, 0.8, 0.2]
Doc 2: "Install gaming GPU driver"    ──▶ Vec C = [0.1, 0.0, 0.9]
Dot(A, B) / (|A||B|) = 0.98 (Semantic Hit!)  |  Dot(A, C) = 0.14 (Irrelevant!)`,
    concepts: [
      {
        name: 'Vector Space Embeddings & Cosine Similarity (How AI Search Works)',
        mentalModel: 'Har concept ko multi-axis map par ek teer (arrow) ki tarah rakhna — milte julte meanings ke arrows ek hi direction mein point karte hain.',
        howItWorks:
          'Euclidean distance length par affect hota hai (lamba article vs chota tweet), lekin Cosine Similarity sirf angle cos(theta) measure karta hai (1 = same direction/meaning, 0 = unrelated, -1 = opposite). Isse Vector Databases (Pinecone, pgvector) milliseconds mein RAG context dhoondhte hain.',
        exampleTrace: 'Cosine("React hooks", "useEffect cleanup") ≈ 0.86 even though exact words match nahi karte!',
      },
      {
        name: 'Matrix Transformations in CSS & GPU Rendering',
        mentalModel: 'Rotate, Scale aur Move ko 3 alag math steps ki jagah 1 single 4x4 matrix mein combine karna.',
        howItWorks:
          'Matrix multiplication associative hai: T * R * S pehle se 1 matrix M mein multiply ho kar har vertex/pixel par parallel apply hota hai — isliye CSS `transform: translate3d(...) rotate(...) scale(...)` CPU Layout skip karke GPU par 120fps chalta hai.',
        exampleTrace: 'CSS `matrix(a, b, c, d, tx, ty)` literally 2D affine matrix `[a c tx; b d ty; 0 0 1]` hai!',
      },
    ],
    misconceptions: [
      {
        myth: 'Matrices sirf determinant aur Gauss elimination exams ke liye hoti hain.',
        truth: 'Har CSS GPU transform, image blur convolution filter, 3D WebGL scene, aur ChatGPT/RAG vector search 100% matrix & dot-product math hai.',
      },
    ],
  },
  SEN202: {
    whyInvented:
      'Purely technical teams aksar aise technically impressive features bana deti hain jo business revenue ya user workflow ko koi value nahi dete ("Building the wrong thing fast"). Product & Management literacy technical tradeoffs ko business ROI ke saath align karti hai.',
    underTheHood:
      'Har engineering choice mein Build vs Buy vs Reuse aur Cost of Delay formula hota hai: agar ek custom feature banane mein 4 weeks lagen jabke SaaS/WordPress plugin se $30/mo par 1 day mein launch ho kar market validation mil sakti hai, toh custom code likhna Negative ROI hai unless woh feature tumhari company ka core proprietary moat ho!',
    stepByStepTrace: `[Feature Idea] -> Is it Core Differentiator?
                  ├── YES -> Custom Engineering (Next.js / TS / Proprietary Engine)
                  └── NO  -> Buy / Proven Open-Source (WooCommerce / Stripe / Auth)`,
    concepts: [
      {
        name: 'MVP & Cost of Delay (Shipping Value Early)',
        mentalModel: 'Pehle skateboard banao (chalta hai!), phir cycle, phir car — pehle din sirf 1 wheel aur 1 engine banaoge toh customer kuch use nahi kar payega.',
        howItWorks:
          'Value sirf SHIPPED software se milti hai, unfinished local branches se nahi! Minimum Viable Product core end-to-end loop live karta hai taake real user behavior se agle sprint ka decision data par ho, guesswork par nahi.',
        exampleTrace: 'Launch with Cash-on-Delivery + 1 Courier in Week 1 -> add 4 gateways after first 100 real orders!',
      },
    ],
    misconceptions: [
      {
        myth: 'Har feature 100% scratch se custom likhna best engineer ki nishani hai.',
        truth: 'Best engineer jaanta hai kya khud likhna hai aur kya proven tools (WordPress, Stripe, Vite, Zod) se compose karna hai.',
      },
    ],
  },
};
