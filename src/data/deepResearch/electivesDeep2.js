export const ELECTIVES_DEEP_2 = {
  'sd-methodologies': {
    whyInvented:
      'Ek hi team process har kaam par fit nahi hota: predictable product roadmap par Kanban unorganized lagta hai aur fast-changing agency support queue par rigid 2-week Scrum sprints bottleneck ban jaate hain.',
    underTheHood:
      'Methodologies **Batch Size** aur **Queue Theory** par farq karti hain: Waterfall massive batch size (6 months) rakhta hai toh feedback latency max hoti hai. Scrum fixed cadence batches (1–2 weeks) rakhta hai. **Kanban** continuous flow (`Cycle Time`, `WIP Limits`) chalata hai taake work-in-progress kam rehne se average completion time Little’s Law ($L = \lambda W \implies W = L / \lambda$) ke mutabiq tezi se gire!',
    stepByStepTrace: `Little's Law on Jira Board:
  10 devs doing 30 tickets simultaneously (L = 30) @ 3 done/wk => Avg ticket takes 10 WEEKS!
  Enforce WIP Limit = 1 ticket/dev (L = 10) @ 3 done/wk => Avg ticket finishes in 3.3 WEEKS (3x faster!)`,
    concepts: [
      {
        name: 'WIP Limits & Cycle Time Physics',
        mentalModel: 'Highway par ek saath bohot zyada gaadiyan ghus jayein toh traffic jam sab ko slow kar deta hai; entry control rakhne se sab tez pahunchte hain.',
        howItWorks:
          'Context switching developer ke brain ka ~20–30% productivity loss karti hai har baar jab woh Ticket A chorr kar Ticket B pakarta hai. WIP limit force karti hai ke naya ticket lene se pehle PR review aur existing ticket merge/finish karo!',
        exampleTrace: 'Board Rule: "Review column maxed at 3 -> Stop coding new tasks and review teammates’ PRs first!"',
      },
    ],
    misconceptions: [
      {
        myth: 'Daily Standup ka matlab manager ko status report dena hai.',
        truth: 'Standup team sync hai: "Aaj kya merge ho raha hai aur kaun kahan blocked hai taake hum mil kar unblock karein?"',
      },
    ],
  },
  'security-testing': {
    whyInvented:
      'Development ke dauran functional tests sirf check karte hain app valid user ke liye chalti hai — woh yeh nahi check karte ke attacker weird inputs, forged headers ya malicious files bhej kar app ko break kar sakta hai ya nahi.',
    underTheHood:
      'Security Assessment **STRIDE Threat Modeling** (`Spoofing, Tampering, Repudiation, Info Disclosure, Denial of Service, Elevation of Privilege`) + **Taint Analysis** par chalti hai! Static SAST tools Source -> Sanitizer -> Sink graph trace karte hain: agar `req.query.file` (Source) bina `path.basename` / allowlist check (Sanitizer) ke `fs.readFile` (Sink) mein jaye, toh Path Traversal flag hota hai! Dynamic DAST live server par malformed payloads aur auth-token swaps fire karta hai.',
    stepByStepTrace: `[Taint Graph]: req.body.html (Untrusted Source)
                  ├── Passed through DOMPurify? ──Yes──▶ Safe!
                  └── Directly into innerHTML?  ──NO!──▶ SAST Flags High-Severity XSS!`,
    concepts: [
      {
        name: 'Taint Analysis (Sources -> Sanitizers -> Sinks)',
        mentalModel: 'Gande paani (Untrusted Source) ko peene ke nal (Sink) mein bhejne se pehle hamesha Filter Plant (Sanitizer) se guzarna zaroori hai.',
        howItWorks:
          'Sources: `req.body`, `$_GET`, URL hash, DB strings from external users, LLM outputs! Sinks: SQL execution, HTML DOM injection, `exec()`, File path read, Redirect URLs. Har Source->Sink path par context-specific Sanitizer lagana code audit ka heart hai.',
        exampleTrace: 'AI-generated LLM markdown displayed in UI? Treat LLM output as untrusted Source -> sanitize before render!',
      },
    ],
    misconceptions: [
      {
        myth: 'HTTPS SSL certificate lagane se website hack nahi ho sakti.',
        truth: 'HTTPS sirf wire par traffic encrypt karta hai — agar tumhara SQL, AuthZ ya XSS broken hai toh attacker encrypted HTTPS tunnel ke andar hi attack payload bhej dega!',
      },
    ],
  },
  soa: {
    whyInvented:
      'Monolithic applications mein jab multiple clients (Web, Mobile iOS/Android, Partner Webhooks, CMS) alag stacks par chalte hain toh tight binary coupling kaam rok deti hai. SOA interoperable contracts, loose coupling aur fault-isolated services deta hai.',
    underTheHood:
      'Service integration mein **Partial Failure** reality hai: ek local function call kabhi network timeout nahi deta, lekin service call 3 tarah fail hoti hai: (1) Request pahunchi hi nahi, (2) Pahunchi aur execute hui par response lost ho gaya (Duplicate Risk!), (3) Downstream slow hokar upstream thread pool jam kar de! Isliye SOA **Contract-First Schemas (OpenAPI)**, **Timeouts**, **Idempotency Keys**, aur **Outbox Pattern** use karta hai.',
    stepByStepTrace: `Payment Webhook Arrives (event_id = "evt_991")
  └─ DB Check: INSERT INTO processed_events (id) VALUES ("evt_991") ON CONFLICT DO NOTHING
     ├── Inserted (1 row) -> Process order & send email ONCE!
     └── Duplicate (0 rows)-> Return 200 OK immediately without re-charging/re-emailing!`,
    concepts: [
      {
        name: 'Network Fallacies & Idempotent Consumers',
        mentalModel: 'Lift ka button 5 baar dabao tab bhi lift 1 hi baar aati hai — woh Idempotent hai!',
        howItWorks:
          'At-least-once delivery webhooks aur client retries ke zamane mein duplicate messages aana guaranteed hai. Unique `idempotency_key` ko DB unique constraint ke saath atomic check karne se duplicate side effects 100% zero ho jaate hain.',
        exampleTrace: 'Store `(idempotency_key UNIQUE, response_json)` -> return cached response on duplicate retry!',
      },
    ],
    misconceptions: [
      {
        myth: 'REST JSON aur SOAP XML alag cheezein hain, SOA sirf purana SOAP hai.',
        truth: 'SOA ek architectural paradigm hai (independent contract-driven services); aaj REST + OpenAPI + Webhooks + gRPC sab modern SOA ke roop hain.',
      },
    ],
  },
  'verification-techniques': {
    whyInvented:
      'Runtime testing code ke sirf un paths ko check karti hai jo test inputs chalate hain — rare corner paths (null pointer inside rare catch branch, memory leak after 1M requests) aksar skip hote hain. Static Verification poore program graph ko mathematically verify karti hai.',
    underTheHood:
      'Compiler & Static Verifiers code ko **CFG (Control Flow Graph)** + **SSA (Static Single Assignment)** mein convert karke **Control-Flow & Data-Flow Analysis** chalate hain: har variable branch par track hota hai ke woh `string | null` mein se kis narrowed subset mein hai! **Model Checking** finite state spaces ko exhaustively explore karke deadlocks aur unreachable assertions dhoondhta hai.',
    stepByStepTrace: `function f(x: string | null) {
  if (!x) return "empty"; // Flow graph eliminates 'null' on fall-through!
  return x.toUpperCase(); // Verifier PROVES x is strictly 'string' here!
}`,
    concepts: [
      {
        name: 'Control-Flow Type Narrowing & Reachability Proofs',
        mentalModel: 'Traffic checkpost par invalid gaadiyan rok di gayin — checkpost ke aage sirf valid gaadiyan hi aa sakti hain!',
        howItWorks:
          'TypeScript, Kotlin aur Rust compilers literally data-flow theorem provers hain: `if (x === null) return;` ya `typeof x === "number"` ke baad compiler har path par narrowed invariant prove karta hai.',
        exampleTrace: 'Enable `"strict": true` + `"noUncheckedIndexedAccess": true` in `tsconfig.json` for array bounds safety!',
      },
    ],
    misconceptions: [
      {
        myth: 'Static analysis sirf code formatting (semicolons/spaces) check karti hai.',
        truth: 'Formatting Prettier ka kaam hai; Static Verification deep type safety, null-safety, unreachable code, aur security dataflows prove karti hai.',
      },
    ],
  },
  'data-warehouse': {
    whyInvented:
      'Normalized OLTP databases (10+ tables joined) historical multi-year Business Intelligence queries par paralyze ho jaate hain aur product prices/categories edit hone par pichle saal ki sales reports corrupt ho jati hain.',
    underTheHood:
      'Ralph Kimball’s **Dimensional Modeling (Star Schema)**: Center mein huge **Fact Table** (`fact_sales` — numeric measurements + immutable transaction-time prices + foreign keys) aur charon taraf denormalized **Dimension Tables** (`dim_date`, `dim_product`, `dim_customer`)! **SCD Type 2 (Slowly Changing Dimensions)** purani product category history rows (`valid_from`, `valid_to`) preserve karta hai! **ETL/ELT** data extract -> clean/normalize -> batch load karta hai taake BI dashboards sub-second SQL rollups run karein.',
    stepByStepTrace: `         [dim_date]
              │
[dim_region]──┼──[FACT_SALES: qty, revenue_paisas]──[dim_product]
              │
        [dim_customer]`,
    concepts: [
      {
        name: 'Star Schema & Slowly Changing Dimensions (SCD Type 2)',
        mentalModel: 'Agar 2024 mein ek product "Electronics" mein tha aur 2026 mein "Accessories" mein move hua, toh 2024 ki report mein woh 2024 ke category mein hi rehna chahiye!',
        howItWorks:
          'Normalized OLTP row overwrite karne par purani history change ho jati hai. SCD Type 2 update ke waqt purani dimension row par `is_current = false, valid_to = today` mark karke nayi row insert karta hai, aur Fact rows immutable transaction snapshot points hold karti hain.',
        exampleTrace: 'Analytics Dashboard always saves historical price & category snapshot at purchase time!',
      },
    ],
    misconceptions: [
      {
        myth: 'Har database table ko hamesha strict 3NF normalized rakhna chahiye.',
        truth: 'OLTP writes ke liye 3NF best hai; OLAP Analytics Warehouses intentional controlled denormalization (Star Schema) se joins kam aur reads 20x fast karte hain.',
      },
    ],
  },
  'visual-programming': {
    whyInvented:
      'Early text terminals sequential prompts par rukte the ("Enter name -> Press Enter"). Modern GUI systems mein user kisi bhi button, slider ya tab ko kisi bhi order mein click kar sakta hai — Event-Driven Programming aur Reactive Data Binding is non-linear interaction model ke liye invent hui.',
    underTheHood:
      'Har GUI framework (WinForms, WPF, Browser DOM, React) **Single-Threaded UI Event Loop + Message Pump** chalata hai! OS mouse clicks/keystrokes **Event Queue** mein push karta hai; UI thread ek infinite loop (`while (getMessage) dispatch()`) mein ek-ek event pick karke handler run karta hai aur invalidated bounding rects repaint karta hai. **Observer-Based Data Binding** (MVVM / React State) manual DOM/widget sync bugs (`textBox.Text = ...` bhool jana) ko state -> view projection se replace karta hai!',
    stepByStepTrace: `User Click -> OS Event Queue -> UI Event Loop picks event -> Calls handler()
  -> Handler updates Model/State -> Dirty View nodes re-evaluated -> GPU Repaints window!`,
    concepts: [
      {
        name: 'Imperative Widget Mutation vs Declarative Reactive Binding',
        mentalModel: 'Imperative = Chef ko har step bolna ("gas jala, chammach hila, namak daal"). Declarative = Recipe state de dena ("UI = f(state)"), framework khud sync rakhe!',
        howItWorks:
          'Imperative GUI mein 5 buttons same label update karte hain toh ek jagah state mismatch bug banta hai. Declarative binding mein single source of truth state rehti hai aur framework automatically dependent UI widgets sync karta hai.',
        exampleTrace: 'WPF `INotifyPropertyChanged` / React `useState` both implement reactive state->UI projection!',
      },
    ],
    misconceptions: [
      {
        myth: 'Visual Programming sirf drag-and-drop tools ya purana C# WinForms hai.',
        truth: 'React, Flutter, SwiftUI aur Jetpack Compose sab Visual Programming ke Event Loop + Reactive Binding + Layout Tree concepts ka modern evolution hain!',
      },
    ],
  },
  'data-mining': {
    whyInvented:
      'Data Warehouses terabytes of logs store kar lete hain lekin human analysts manually millions of rows mein hidden associations, fraud anomalies aur customer clusters nahi dhoondh sakte — Data Mining algorithmic statistics se actionable patterns automatically discover karti hai.',
    underTheHood:
      '3 Core Algorithms:\n1) **Association Rules (Apriori)**: Support $P(A \\cap B)$, Confidence $P(B|A)$, aur **Lift** $= \\frac{P(B|A)}{P(B)}$! (Sirf high confidence dhoka de sakti hai agar product B pehle hi har koi khareedta ho — `Lift > 1.0` sach batata hai ke A aur B sach mein correlated hain!).\n2) **K-Means Clustering**: Random $K$ centroids pick karo -> har point ko nearest Euclidean centroid assign karo -> centroids ka mean update karo -> converge!\n3) **Decision Trees / Classification**: Information Gain (Entropy drop) se best splitting feature chunte hain.',
    stepByStepTrace: `Market Basket Trap Check (Lift!):
  90% shoppers buy Milk anyway; 70% Bread buyers buy Milk -> Confidence = 70%,
  BUT Lift = 0.70 / 0.90 = 0.77 (< 1.0 -> Bread actually doesn't boost Milk! Don't bundle!)
  Mobile Case -> Screen Guard: Confidence = 65%, Overall Screen Guard = 10% -> Lift = 6.5x (GOLD BUNDLE!)`,
    concepts: [
      {
        name: 'Confidence Trap vs Lift Metric in Recommendations',
        mentalModel: 'Agar 90% log dukaan par doodh lete hain, toh har item ke saath doodh bikna "recommendation insight" nahi hai — Lift check karo!',
        howItWorks:
          'Lift = Confidence(A->B) / Support(B). `Lift > 1` matlab A lene par B lene ka chance baseline se sach mein badhta hai. E-commerce recommendation widgets isi Lift ratio par products rank karte hain.',
        exampleTrace: 'Only recommend bundle where `Support >= 2%`, `Confidence >= 40%`, and `Lift >= 1.5`!',
      },
    ],
    misconceptions: [
      {
        myth: 'Data Mining ke liye hamesha heavy Deep Learning GPU chahiye.',
        truth: 'Tabular business problems (churn, recommendations, segmentation) mein Apriori, K-Means, Logistic Regression aur XGBoost fast, interpretable aur superior results dete hain.',
      },
    ],
  },
  'game-developments': {
    whyInvented:
      'Normal web apps user click par wait karti hain; Games aur Real-Time Simulations har 16.6ms (60fps) par physics, AI, collisions, audio aur rendering simultaneously chalati hain — ek bhi Garbage Collection pause ya frame-dependent math poora experience tod deta hai.',
    underTheHood:
      'Real-time simulation **Fixed-Timestep Accumulator + Delta-Time Interpolation** chalata hai (`while (accumulator >= FIXED_DT) { stepPhysics(FIXED_DT); accumulator -= FIXED_DT; }`) taake physics collisions different monitor FPS par exact deterministic rahein! Memory performance ke liye OOP deep inheritance ke bajaye **ECS (Entity-Component-System)** contiguous SoA (Structure-of-Arrays) mein positions rakhta hai taake CPU L1 Cache 10,000 objects ek pass mein process kare + **Object Pooling** GC frame drops rokta hai!',
    stepByStepTrace: `Fixed-Timestep Simulation Loop:
  dt = clamp(now - last, max=0.1s)
  accumulator += dt
  while (accumulator >= 1/60s):
    stepPhysics(1/60s)      // Deterministic collisions!
    accumulator -= 1/60s
  render(alpha = accumulator / (1/60s)) // Smooth 120Hz interpolation!`,
    concepts: [
      {
        name: 'Object Pooling & Zero-GC Frame Loops',
        mentalModel: 'Bullet fire hone par har baar naya memory object create/destroy karne ke bajaye 100 pre-allocated bullets ka pool reuse karna.',
        howItWorks:
          'Agar 60fps loop har frame mein naye objects `new Bullet()` Heap par allocate kare, toh kuch seconds baad Garbage Collector stop-the-world pause maar kar visible stutter paida karega. Object Pooling (`active = false` mark karke reuse) allocations zero rakhta hai!',
        exampleTrace: 'Reuse array/particle slots in Canvas animations instead of pushing/filtering thousands of objects every frame!',
      },
    ],
    misconceptions: [
      {
        myth: 'Simple `requestAnimationFrame` deltaTime har physics/collision game ke liye kaafi hota hai.',
        truth: 'Agar tab lag ho aur `dt` bada ho jaye toh fast bullet player ke paar tunnel kar sakti hai — physics fixed timestep (`1/60s`) par step karni chahiye!',
      },
    ],
  },
};
