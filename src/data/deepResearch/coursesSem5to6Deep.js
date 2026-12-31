export const COURSES_SEM_5_6_DEEP = {
  SEN301: {
    whyInvented:
      'High-level architecture diagrams code mein aane ke baad aksar spaghetti ban jaate hain — unpredictable exceptions, global state mutations, aur silent crashes. Software Construction (McConnell’s Code Complete discipline) systematic defensive coding, modularity, assertions aur build-time verification gates enforce karti hai.',
    underTheHood:
      'Code CPU se zyada **Humans & Compilers** read karte hain! Cyclomatic Complexity ($M = E - N + 2P$ ya `decision points + 1`) measure karta hai ek function mein kitne independent execution paths hain: agar $M > 10$ ho toh nested branches dimagh se track karna impossible aur branch coverage tests double ho jaate hain. **Early Guard Clauses** aur **Pure Functions** (same input -> same output, zero external mutation) state-space explosion khatam kar dete hain.',
    stepByStepTrace: `[Deep Nesting M=7]: if (a) { if (b) { if (c) { work() } } }  <- Hard to read & test!
       │  (Apply Guard Clauses + Pure Extract)
       ▼
[Flat Early Returns]: if (!a) return errA; if (!b) return errB; if (!c) return errC; work();`,
    concepts: [
      {
        name: 'McCabe Cyclomatic Complexity & Guard Clauses',
        mentalModel: 'Har `if`, `&&`, `||`, `for`, `case` code ke andar ek naya chauraha (fork) banata hai — jitne zyada chaurahay, utne zyada bugs chup sakte hain.',
        howItWorks:
          'Formula $M = E - N + 2P$ Control Flow Graph par batata hai function ko 100% branch-test karne ke liye kam se kam kitne unit test cases chahiye. Guard Clauses invalid inputs ko top par return/throw kar ke indentation depth 1 par lock rakhte hain.',
        exampleTrace: '1 function with 4 nested ifs + 2 `&&` = M = 7 test paths -> split into 2 small helpers with M <= 3!',
      },
      {
        name: 'Fail-Fast Assertions & Non-Silent Error Handling',
        mentalModel: 'Car ka engine oil khatam hone par dashboard light chupane ke bajaye TURANT red alert bajana taake engine seize na ho.',
        howItWorks:
          'Silent fallback (`catch {}` ya missing default return) bug ko 3 layers aage data corruption banata hai jahan root cause dhoondhna impossible ho jata hai. Fail-fast boundaries invalid payloads par structured typed Error (`ValidationError`, `AuthError`) throw karti hain.',
        exampleTrace: 'Always preserve original cause: `throw new Error("Order failed", { cause: err })`.',
      },
    ],
    misconceptions: [
      {
        myth: 'Chota 1-line clever/nested ternary code zyada senior hota hai.',
        truth: 'Boring, readable, explicit code jise koi junior bhi 10 seconds mein bug-free modify kar sake — wahi senior engineering hai.',
      },
    ],
  },
  CEN303: {
    whyInvented:
      'Applications alag machines aur continents par chalti hain jahan physical cables packets drop ya corrupt karti hain. Internet Protocol Suite (TCP/IP, DNS, TLS, HTTP/2, QUIC HTTP/3) unreliable hardware wires ke upar reliable, encrypted, interoperable communication layer dene ke liye invent hua.',
    underTheHood:
      'Ek HTTPS API call ke peeche exact packet dance chalta hai: **1. DNS Lookup** (UDP port 53 -> IP address with TTL cache). **2. TCP 3-Way Handshake** (`SYN -> SYN-ACK -> ACK` = **1 RTT**; sequence numbers + sliding window guarantee ordered delivery). **3. TLS 1.3 Handshake** (`ClientHello + KeyShare -> ServerHello + Cert + Finished` = **1 RTT** symmetric AES-GCM encryption!). **4. HTTP/2 Multiplexing** ek hi TCP socket par parallel streams bhejta hai — lekin 1 TCP packet drop hone par **TCP Head-of-Line Blocking** saari streams rok deta hai! Isliye **HTTP/3 (QUIC over UDP)** TLS 1.3 ko transport mein bake karke **1-RTT (0-RTT resume)** aur independent packet recovery deta hai (mobile 4G par huge win!).',
    stepByStepTrace: `[HTTP/2 on TCP]: DNS (1 RTT) -> TCP SYN/ACK (1 RTT) -> TLS 1.3 (1 RTT) -> GET /api (1 RTT)
   ⚠️ Note: If 1 TCP packet drops -> ALL HTTP/2 streams pause until retransmit!

[HTTP/3 on QUIC/UDP]: QUIC + TLS 1.3 combined (1 RTT!) -> Independent Streams (Zero TCP HOL Block!)`,
    concepts: [
      {
        name: 'TCP vs UDP & QUIC (HTTP/3) Transport Mechanics',
        mentalModel: 'TCP = Registered Courier (har parcel ki receipt + missing parcel dobara bhejega). UDP = Fast Radio Broadcast (no receipt, zero wait!). QUIC = Smart multi-lane courier over UDP.',
        howItWorks:
          'TCP Congestion Control (AIMD) aur retransmission 100% accuracy dete hain, lekin packet loss par latency spikes dete hain. Video calls/Gaming lost old frame repeat nahi chahte (fresh frame chahiye -> UDP). HTTP/3 QUIC par har stream alag sequence track karta hai aur mobile Wi-Fi->4G switch par **Connection ID** se connection drop nahi hone deta!',
        exampleTrace: 'Mobile switching Wi-Fi -> Jazz 4G: TCP IP changes = socket drops! QUIC Connection ID = stays alive!',
      },
      {
        name: 'CORS Preflight (`OPTIONS`) & Same-Origin Policy Internals',
        mentalModel: 'Browser security guard check karta hai ke bahar ki site (`evil.com`) tumhare bank cookies ke saath request na bhej sake.',
        howItWorks:
          'Browser cross-origin `POST/PUT/DELETE` ya custom `Authorization`/`Content-Type: application/json` request bhejne se PEHLE automatically ek silent `OPTIONS` request bhejta hai. Agar server `Access-Control-Allow-Origin` aur `Access-Control-Allow-Methods` return na kare, toh browser JS tak response pahunchne hi nahi deta (even if server returned 200 in logs!).',
        exampleTrace: 'Console CORS error? Check DevTools Network -> `OPTIONS` preflight status + Response Headers!',
      },
      {
        name: 'HTTP Caching (`Cache-Control`, `ETag`, `304 Not Modified`)',
        mentalModel: 'Server ko bolna "Mere paas version `v42` cache hai — agar badla nahi toh bas `304` bol do, 2MB JSON dubara mat bhejo!"',
        howItWorks:
          '`Cache-Control: public, max-age=31536000, immutable` hashed JS/CSS ko 1 saal cache rakhta hai (0 network requests!). Dynamic JSON par `ETag` hash bhejne par unchanged data `304` tiny header mein validate ho jata hai.',
        exampleTrace: 'Vite builds `index-DyGNFGKt.js` -> safe for `immutable` forever cache because content changes hash!',
      },
    ],
    misconceptions: [
      {
        myth: 'CORS error frontend JavaScript `fetch()` config ka bug hota hai.',
        truth: 'CORS browser enforcement hai jiska fix **100% Backend HTTP Response Headers** (ya Vite/Next server proxy) mein hota hai.',
      },
    ],
  },
  ENG303: {
    whyInvented:
      'Oral agreements aur ad-hoc messages months baad bhool jaate hain, jisse architectural drift ("Yeh database aise kyun banaya tha?") aur client billing disputes hote hain. Technical & Business Writing engineering context ko durable institutional memory aur unambiguous SOW contracts mein preserve karti hai.',
    underTheHood:
      'Effective technical docs **Single Source of Truth** aur **Docs-as-Code** par chalti hain: **ADRs (Architecture Decision Records)** Context -> Decision -> Consequences lock karte hain taake 1 saal baad koi developer blindly decision reverse na kare. **OpenAPI / Swagger** machine-readable schemas docs aur runtime tests dono drive karte hain.',
    stepByStepTrace: `[Code Without ADR]: "Weird cache logic here, let's delete it!" -> Production outage!
[Code With ADR-003]: "Keep 60s ISR + webhook because CMS query takes 900ms" -> Safe evolution!`,
    concepts: [
      {
        name: 'Blameless Post-Mortems & ADRs',
        mentalModel: 'Insaan ko blame mat karo ("Ali ne galti ki") — system ki kamzori fix karo ("CI mein migration check missing tha").',
        howItWorks:
          'Incident ke baad 4 cheezein record hoti hain: Timeline, Root Cause (5 Whys), Blast Radius, aur Actionable System Guards (automated test, alert, permission check) taake woh exact bug dobara kisi insaan se bhi na ho sake.',
        exampleTrace: '5 Whys: Prod down -> Bad SQL -> No staging test -> No CI seed DB -> Add CI migration check!',
      },
    ],
    misconceptions: [
      {
        myth: 'Code khud self-documenting hota hai, comments aur READMEs ki zaroorat nahi.',
        truth: 'Code batata hai **WHAT & HOW**, lekin **WHY** (constraints, trade-offs, business reasons, setup env vars) sirf docs aur ADRs hi bata sakte hain.',
      },
    ],
  },
  SEN303: {
    whyInvented:
      'Complex distributed workflows mein random boolean flags (`isLoading`, `isPaid`, `isCancelled`) combinatorially explode ho kar impossible bug states banate hain, aur bina load modeling ke production servers peak traffic par collapse ho jaate hain.',
    underTheHood:
      '**Finite State Machines (FSM)** system ko finite explicit States + allowed Transition edges tak restrict karte hain — $2^n$ illegal boolean combinations mathematically impossible ho jaati hain! Capacity planning mein **Little’s Law** ($L = \lambda \cdot W$: Queue mein waiting requests = Arrival Rate × Average Processing Time) batata hai kab queue overflow aur timeout aayega!',
    stepByStepTrace: `Little's Law: Arrival λ = 50 req/sec, Avg DB wait W = 2 sec
  -> Concurrent active workers needed L = 50 × 2 = 100 connections!
  -> If DB Pool max = 20 -> 80 requests queue & timeout (504)!
  -> Fix: Optimize W from 2s -> 0.1s => L drops from 100 to ONLY 5!`,
    concepts: [
      {
        name: 'Little’s Law ($L = \\lambda W$) in Capacity & Pool Sizing',
        mentalModel: 'Agar har minute 10 gaadiyan toll plaza par aayein aur har gaadi 2 minute ruke, toh line mein hamesha 20 gaadiyan khadi hongi!',
        howItWorks:
          'Latency (`W`) badhne par concurrency (`L`) linearly badh kar connection pools, PHP-FPM workers aur Node memory exhaust kar deti hai. Slow query optimize karne se `W` girta hai aur throughput automatically recover hota hai.',
        exampleTrace: 'Reduce API time 10x (1000ms -> 100ms) = Same server handles 10x more traffic!',
      },
      {
        name: 'Deterministic Finite Automata (Statecharts in UI/Orders)',
        mentalModel: 'Traffic signal kabhi Red + Green ek saath nahi hota — sirf defined transitions chalti hain.',
        howItWorks:
          'State + Event -> Next State + Side Effect. React/TypeScript mein Discriminated Unions + Transition Map har invalid jump compile-time par ya runtime guard par rok dete hain.',
        exampleTrace: '`idle --(SUBMIT)--> submitting --(OK)--> confirmed` (ignores duplicate SUBMIT while in `submitting`!).',
      },
    ],
    misconceptions: [
      {
        myth: 'Server traffic handle karne ke liye sirf worker threads badha dena kaafi hai.',
        truth: 'Agar bottleneck downstream DB/API `W` hai, toh zyada app workers sirf DB par queue aur contention badha kar crash tez karenge (Little’s Law!).',
      },
    ],
  },
  SEN305: {
    whyInvented:
      'Real-world engineering infinite budget aur infinite compute par nahi hoti. Operations Research & Optimization constraints ke andar mathematically best trade-off (cost, latency, cache hit ratio, routing) nikalne ke liye invent hui.',
    underTheHood:
      'Caching & Resource Allocation mein **Zipf / Power-Law Distribution** aur **Pareto (80/20)** kaam karta hai: web traffic mein top ~10–20% hot keys/queries 80%+ requests banati hain! Isliye limited RAM cache (**LRU — Least Recently Used**, O(1) Doubly Linked List + HashMap!) almost poora traffic absorb kar leti hai. AI/Cloud FinOps mein tiered routing aur prompt prefix caching linear token waste khatam karte hain.',
    stepByStepTrace: `LRU Cache (Capacity 3):
  Access [A, B, C] -> Cache: [C(MRU), B, A(LRU)]
  Access [A]       -> Cache: [A(MRU), C, B(LRU)] (O(1) pointer move!)
  Insert [D]       -> Evicts LRU (B) -> Cache: [D, A, C]!`,
    concepts: [
      {
        name: 'LRU Cache Internals (HashMap + Doubly Linked List)',
        mentalModel: 'Desk par jo kitaab abhi parhi usay sabse upar rakho; jab desk bhar jaye toh sabse neeche wali purani kitaab hata do.',
        howItWorks:
          'Sirf Array se LRU slow $O(n)$ shift leta hai. **HashMap** O(1) mein node dhoondhta hai aur **Doubly Linked List** O(1) mein node ko head par move aur tail se evict karta hai — yeh Redis aur browser caches ka heart hai!',
        exampleTrace: 'Cache Hit Ratio = Hits / (Hits + Misses). Top 1,000 products cached -> 92% DB load gone!',
      },
    ],
    misconceptions: [
      {
        myth: 'Sab cheez unlimited time ke liye cache kar deni chahiye.',
        truth: 'Unbounded cache RAM leak karta hai (`OOM`) aur stale data bugs laata hai — hamesha **Max Capacity (LRU)** + **TTL / Explicit Invalidation** rakho.',
      },
    ],
  },
  SEN302: {
    whyInvented:
      'Human manual testing slow, boring aur error-prone hoti hai — har code change par poori app haath se click karna impossible hai. Software Quality Engineering systematic defect prevention, mathematical input partitioning, aur automated verification pipelines ke liye invent hui.',
    underTheHood:
      'Infinite possible inputs (`-∞` to `+∞`) sab test nahi ho sakte, isliye **Equivalence Partitioning** domain ko behavioral classes mein todta hai (e.g., Valid `[1..100]`, Below `<1`, Above `>100`), aur **Boundary Value Analysis** exact edge transitions (`0, 1, 2` aur `99, 100, 101`) test karta hai jahan `>` vs `>=` aur off-by-one bugs 90% baar baithte hain! **Mutation Testing** code mein artificial bugs (`+` -> `-`) daal kar check karta hai ke tumhare unit tests sach mein fail hote hain ya fake green hain!',
    stepByStepTrace: `Input Rule: qty in [1..50]
  Partitions: (-∞..0 Invalid) | (1..50 Valid) | (51..∞ Invalid)
  Exact Boundary Probes: [0, 1, 2] and [49, 50, 51] + [NaN, -1, null]`,
    concepts: [
      {
        name: 'Statement vs Branch vs Path Coverage',
        mentalModel: 'Ghar ke har kamre mein jhank lena = Statement coverage. Har darwaza khol kar AND band karke check karna = Branch coverage.',
        howItWorks:
          'Agar `if (isVip) discount = 20;` bina `else` ke likha hai aur test sirf `isVip = true` par chale, toh 100% Statement Coverage dikhega lekin `isVip = false` branch kabhi test nahi hui! Branch coverage har `true` aur `false` outcome verify karta hai.',
        exampleTrace: 'Test BOTH `if` entered AND `if` skipped paths for every conditional!',
      },
      {
        name: 'Test Doubles (Mock vs Stub vs Spy vs Fake)',
        mentalModel: 'Movie stunt double: asli actor (Stripe live card charge) ki jagah safe stunt dummy use karna tests mein.',
        howItWorks:
          'Stub fixed canned response deta hai (`return { ok: true }`). Fake lightweight working implementation hota hai (in-memory SQLite DB). Mock verify karta hai function exact arguments ke saath call hua (`expect(emailFn).toHaveBeenCalledTimes(1)`).',
        exampleTrace: 'Never call live Stripe or real SMTP in unit/CI tests — inject a PaymentStub/Fake!',
      },
    ],
    misconceptions: [
      {
        myth: '90% test coverage ka matlab app bug-free hai.',
        truth: 'Coverage sirf lines executed dikhata hai; agar assertions weak hon (`expect(res).toBeDefined()`) ya requirement hi missing ho toh bug phir bhi niklega.',
      },
    ],
  },
  CSC302: {
    whyInvented:
      'Networks open aur untrusted hain, aur software har user input par chalta hai. Security Engineering attackers ke data-vs-code confusion aur broken trust boundaries ko mathematically eliminate karne ke liye invent hui.',
    underTheHood:
      'Web vulnerabilities ki root cause ek hi hai: **Untrusted User Data ko Executable Code (SQL, HTML/JS, OS Shell, File Path) samajh lena!**\n1) **SQL Injection:** Raw concatenation mein user string SQL AST badal kar `UNION/OR` command ban jati hai. **Prepared Statements** database protocol ke zariye SQL Query Plan PEHLE compile karte hain aur user input ko sirf inert literal parameter slot mein bhejte hain!\n2) **XSS:** Unescaped `<script>` browser HTML parser mein executable JS ban jata hai — **Context-Aware Output Encoding** (`esc_html`, React auto-escaping) `<` ko `&lt;` literal text banata hai.\n3) **Password Hashing (`bcrypt/Argon2`):** Fast SHA-256 GPU 10 Billion hashes/sec tod sakta hai! `bcrypt` deliberate **Work Factor (Cost 10–12)** + unique **128-bit Random Salt** use karta hai taake Rainbow Tables aur GPU cracking useless ho jayein!',
    stepByStepTrace: `Raw SQL: "SELECT * FROM users WHERE name='" + input + "'"
  input = "' OR '1'='1" -> Parses as Boolean TRUE -> Dumps ALL users!

Prepared Statement:
  Step 1 (Compile Plan): SELECT * FROM users WHERE name = ?
  Step 2 (Bind Literal): ? = "' OR '1'='1" -> Searches literal weird string -> 0 matches (100% Safe!)`,
    concepts: [
      {
        name: 'Symmetric (AES) vs Asymmetric (RSA/ECDH) vs Keyed HMAC vs Adaptive Hashing',
        mentalModel: 'AES = Same chaabi se lock aur unlock (fast data encryption). RSA/ECDH = Public tala sab ke paas, Private chaabi sirf tumhare paas (TLS handshake!). bcrypt = One-way meat grinder with slow cost (passwords!).',
        howItWorks:
          'TLS 1.3 handshake mein server ki identity **Asymmetric Digital Signature** se verify hoti hai aur **ECDHE** se shared secret key banti hai; uske baad poora data **Symmetric AES-GCM / ChaCha20** par ultra-fast encrypt hota hai! JWT signature mein `HMAC-SHA256(header.payload, secret)` **Integrity** verify karta hai (Payload encrypted nahi hota — Base64 readable hai, sirf tampered hone par signature fail hota hai!).',
        exampleTrace: 'JWT payload anyone can decode with `atob()`! NEVER put secrets or passwords inside JWT claims!',
      },
      {
        name: 'CSRF vs XSS vs IDOR (Exact Attack Differences)',
        mentalModel: 'XSS = Chor tumhare ghar ke andar ghus kar script chalaye. CSRF = Chor tumhe fake link click karwaye taake tumhara browser apni bank cookie khud bhej de. IDOR = Tum valid token se `/invoice/99` badal kar `/invoice/98` dekho.',
        howItWorks:
          'CSRF rokne ke liye `SameSite=Lax/Strict` cookies + CSRF synchronizer/nonce token lagate hain. XSS rokne ke liye HTML escaping + Content Security Policy (CSP) + `HttpOnly` cookies. IDOR rokne ke liye har server DB query mein `WHERE id = ? AND owner_id = ?` enforce karte hain.',
        exampleTrace: 'WordPress Nonce = CSRF defense | `esc_html()` = XSS defense | `current_user_can()` = AuthZ/IDOR defense!',
      },
    ],
    misconceptions: [
      {
        myth: 'JWT token encrypted hota hai isliye usme sensitive data rakhna safe hai.',
        truth: 'Standard JWS JWT sirf Base64Url encoded + signed hota hai — koi bhi F12 DevTools ya jwt.io se poora payload parh sakta hai!',
      },
      {
        myth: 'SHA-256 ya MD5 passwords store karne ke liye strong hai.',
        truth: 'SHA-256/MD5 ultra-fast hashes hain jo modern GPUs billions per second crack kar lete hain; passwords ke liye ALWAYS `bcrypt` ya `Argon2id` use karo.',
      },
    ],
  },
  HSS301: {
    whyInvented:
      'Software society ke critical systems (hospitals, banks, privacy, copyrights) chala raha hai. Bina clear IP laws, open-source license boundaries aur professional accountability ke developers aur companies massive legal lawsuits aur ethical scandals mein phans jaate hain.',
    underTheHood:
      'Software licensing 2 opposite legal models par chalti hai: **Permissive (MIT, BSD, Apache 2.0)** sirf attribution maangti hai aur closed-source commercial resale allow karti hai. **Copyleft (GPL v2/v3)** legal requirement lagati hai ke agar tum GPL code modify/distribute karo (WordPress themes/plugins PHP!), toh tumhara derivative distributed code bhi GPL-licensed source ke saath hona chahiye! Aur **Work-for-Hire Contracts** default saari client IP employer/client ko transfer karte hain.',
    stepByStepTrace: `Open Source Package Check before "npm install":
  MIT / Apache 2.0 -> Safe for commercial closed-source SaaS!
  AGPL / GPL       -> Copyleft viral obligations if distributed/networked -> Check legal policy!`,
    concepts: [
      {
        name: 'Intellectual Property, NDA & Portfolio Boundaries',
        mentalModel: 'Client ke liye banaya ghar client ki property hai — tum uski photo permission se dikha sakte ho, uski master keys internet par nahi baant sakte.',
        howItWorks:
          'Private client repositories, API credentials, aur proprietary business logic ko public GitHub par upload karna breach of contract hai. Portfolio proof ke liye apne original open-source/personal projects (`BolEnglish`, `Degree2Dev`) aur anonymized architecture case studies build karo.',
        exampleTrace: 'Public GitHub = Personal original projects + Open-Source | Client work = Anonymized STAR case study!',
      },
    ],
    misconceptions: [
      {
        myth: 'GitHub par koi public code dikhe aur license file na ho toh woh free-for-all hai.',
        truth: 'NO LICENSE ka matlab copyright law ke mutabiq **All Rights Reserved** — bina explicit license (MIT/Apache) ke code legally copy nahi kar sakte!',
      },
    ],
  },
  SEN304: {
    whyInvented:
      'Early web static documents dikhane ke liye tha (`HTTP GET -> HTML`). Modern web apps ko rich interactivity, SEO, instant speed, security, aur offline reliability sab ek saath chahiye — Web Engineering browser engine internals, rendering models aur state architecture ko balance karti hai.',
    underTheHood:
      'Browser **Critical Rendering Path**: HTML bytes -> Tokenize -> **DOM** -> (`<script>` without `defer` parser rok deta hai!). CSS bytes -> **CSSOM** (**Render-Blocking!** Browser kuch paint nahi karta jab tak CSSOM complete na ho). DOM + CSSOM -> **Render Tree** (excludes `display: none`) -> **Layout/Reflow** (exact x,y,width,height) -> **Paint** (pixels) -> **Composite** (GPU merges layers). Sirf `transform` aur `opacity` animate karne se Layout & Paint skip ho kar seedha GPU Composite chalta hai! Aur **Service Worker** browser aur network ke beech ek programmable proxy thread ban kar `fetch` intercept aur CacheStorage offline serve karta hai.',
    stepByStepTrace: `HTML ─▶ DOM ─┐
             ├──▶ Render Tree ─▶ Layout (Geometry) ─▶ Paint (Pixels) ─▶ GPU Composite!
CSS  ─▶ CSSOM┘
  ⚠️ Animating 'width'/'top' triggers ALL 3: Layout + Paint + Composite (Jank!)
  ✅ Animating 'transform'/'opacity' skips Layout & Paint -> GPU Composite ONLY (60fps!)`,
    concepts: [
      {
        name: 'Critical Rendering Path & Render-Blocking Resources',
        mentalModel: 'Kitchen mein sabzi (HTML) kaat rahe ho lekin jab tak masale (CSS) na aayein aur gas check (`<script>`) na ho, khana serve nahi hota.',
        howItWorks:
          'Synchronous `<script src="...">` HTML parser ko pause kar deta hai kyunki JS `document.write` kar sakta hai — isliye modern scripts par `defer` ya `type="module"` lagate hain (parallel download + execute after DOM ready). Critical CSS small rakhne se **First Contentful Paint (FCP)** aur **LCP** seconds faster ho jaate hain.',
        exampleTrace: 'Tailwind purges unused CSS to ~9KB gzipped -> CSSOM builds in milliseconds!',
      },
      {
        name: 'Service Worker Proxy & Offline-First PWA Lifecycle',
        mentalModel: 'Browser ke andar baitha mini local server jo Wi-Fi band hone par bhi cache se files serve karta hai.',
        howItWorks:
          'Service Worker separate background thread par chalta hai (no direct DOM access!). Lifecycle: `Install` (precache hashed JS/CSS/HTML) -> `Activate` (delete old `CACHE_NAME` buckets + `clients.claim()`) -> `Fetch` (intercepts network calls: Cache-First for static hashed assets, Network-First with cache fallback for HTML navigation!).',
        exampleTrace: 'In `Degree2Dev`, Vite plugin injects exact `dist/assets/*` hashes into `sw.js` during build!',
      },
    ],
    misconceptions: [
      {
        myth: 'Service Worker `npm run dev` mein bhi har file cache karke offline chalata hai.',
        truth: 'Dev mode HMR modules dynamic hote hain isliye `main.jsx` checks `import.meta.env.PROD` — offline SW production `vite build` / HTTPS server par register hota hai!',
      },
    ],
  },
  SEN306: {
    whyInvented:
      'Foundation core sab ke liye same hoti hai, lekin industry roles specialize hote hain (Frontend/Architecture vs QA/Security vs Data/AI). SE Elective slots degree ko depth aur industry direction dene ke liye design kiye gaye hain.',
    underTheHood:
      'Har elective slot (`SEN306, 405, 407, 402, 404`) SMIU ke 16-Elective Pool se ek deep engineering lens deta hai — jahan core OOP/DSA/DB concepts concrete production patterns (GoF Hooks/Adapters, Boundary/Mutation Testing, SOA Contracts, Star Schema OLAP) mein convert hote hain.',
    stepByStepTrace: `[Core CS: OOP + DSA + DB] ──(+ Elective Specialization)──▶ [Production Pattern in Codebase]`,
    concepts: [
      {
        name: 'Turning Academic Electives into Portfolio Proof',
        mentalModel: 'Transcript par course naam likha hona claim hai; GitHub repo mein uska pattern dikhana proof hai.',
        howItWorks:
          'Har parhe hue elective se kam se kam 1 concrete artifact apne portfolio/FYP mein implement karo (e.g., Strategy pattern in checkout, GitHub Actions CI test gate, OpenAPI spec, security audit checklist).',
        exampleTrace: 'See all 16 SMIU Electives in the "16 Electives Lab" tab for full technical mechanics of each!',
      },
    ],
    misconceptions: [
      {
        myth: 'Electives sirf GPA boost karne ke filler courses hain.',
        truth: 'Interviewers aksar transcript par specialized electives dekh kar wahin se real architectural scenario poochte hain.',
      },
    ],
  },
  SEN308: {
    whyInvented:
      'Distributed networks aur third-party APIs inherently stochastic (unpredictable latency, packet loss, burst spikes) hote hain. Naive deterministic retries (`retry immediately`) cascading outages paida karte hain — Stochastic & Distributed Modeling resilience math deta hai.',
    underTheHood:
      'Jab 10,000 clients ek temporary glitch par fail hote hain aur sab exact `2000ms` par retry karte hain, toh **Synchronized Thundering Herd** server ko 10x traffic spike de kar permanently kill kar deta hai! **Full Jitter Exponential Backoff** (`sleep = random(0, min(cap, base * 2^attempt))`) retry probability ko evenly spread karke system recovery allow karta hai! Aur **Idempotency Tokens** + **Token Bucket Rate Limiting** duplicate side-effects aur resource exhaustion rokte hain.',
    stepByStepTrace: `No Jitter:  All 5,000 clients fail at t=0 -> ALL 5,000 hit server together at t=2s, 4s, 8s (CRASH!)
With Jitter: 5,000 retries spread smoothly across [0..2s], [0..4s], [0..8s] -> Server recovers smoothly!`,
    concepts: [
      {
        name: 'Token Bucket Rate Limiting & Circuit Breakers',
        mentalModel: 'Bucket mein har second 10 tokens girte hain (max capacity 20); jab bucket khali ho toh extra requests ko instant `429 Too Many Requests` bol kar server bacha lo.',
        howItWorks:
          'Token Bucket steady rate ke saath chote real user bursts allow karta hai without crashing DB. Circuit Breaker 3 states rakhta hai: `CLOSED` (normal) -> failure rate > 50% -> `OPEN` (instant fail without waiting 10s timeout!) -> cooldown -> `HALF-OPEN` (1 probe check).',
        exampleTrace: 'Downstream payment gateway down -> Circuit opens -> checkout shows instant COD fallback instead of 30s hang!',
      },
    ],
    misconceptions: [
      {
        myth: 'Retries hamesha success rate badhate hain.',
        truth: 'Bina backoff/jitter aur without skipping `4xx` errors ke retries dying backend par **Retry Storm** ban kar outage aur bada kar dete hain.',
      },
    ],
  },
};
